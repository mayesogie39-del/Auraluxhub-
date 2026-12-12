// Rebuilds the students lookup page (students/index.html) from a CSV of the Google Form responses.
//
//   node tools/students/build.mjs path/to/responses.csv
//
// Each student's details are locked with a key made from their registered email + the last 3 characters of
// their matric number, so the published page holds only scrambled data. The CSV itself is never published:
// keep it on your computer and do not commit it.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash, pbkdf2Sync, randomBytes, createCipheriv } from "node:crypto";

const IT = 300000; // must match the number the page expects (it is stored inside the page too)
const alnum = (s) => String(s).normalize("NFKD").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
const normEmail = (s) => String(s).trim().toLowerCase();
const last3 = (s) => alnum(s).slice(-3);

function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

const file = process.argv[2];
if (!file) { console.error("Usage: node tools/students/build.mjs path/to/responses.csv"); process.exit(1); }
const text = readFileSync(file, "utf8").replace(/^﻿/, "");
const [header, ...data] = parseCSV(text);
const col = (re, label) => { const i = header.findIndex((h) => re.test(h)); if (i < 0) { console.error(`Could not find the "${label}" column. Columns found: ${header.join(" | ")}`); process.exit(1); } return i; };
const iTime = col(/timestamp/i, "Timestamp"), iMail = col(/user\s*name|e-?mail/i, "Username / Email"), iName = col(/full\s*name|^(?!.*user)(?=.*name)/i, "Full name"), iGender = col(/gender|sex/i, "Gender"), iMatric = col(/matric/i, "Matric number");

const recs = {}; let n = 0;
for (const r of data) {
  const email = (r[iMail] || "").trim(), matric = (r[iMatric] || "").trim();
  if (!email || !matric) { console.warn("Skipped a row with no email or matric number"); continue; }
  const id = createHash("sha256").update("xenia|id|" + normEmail(email)).digest("hex");
  if (recs[id]) { console.error(`Two rows use the same email (${email}). Remove one and try again.`); process.exit(1); }
  const salt = randomBytes(16), iv = randomBytes(12);
  const key = pbkdf2Sync(normEmail(email) + "|" + last3(matric), salt, IT, 32, "sha256");
  const ci = createCipheriv("aes-256-gcm", key, iv);
  const plain = Buffer.from(JSON.stringify({
    name: (r[iName] || "").split(/\s+/).filter(Boolean).join(" "), matric, email,
    gender: (r[iGender] || "").trim().replace(/^./, (c) => c.toUpperCase()).replace(/(?<=.)./g, (c) => c.toLowerCase()), submitted: (r[iTime] || "").trim(),
  }));
  const ct = Buffer.concat([ci.update(plain), ci.final(), ci.getAuthTag()]); // the browser expects ciphertext + tag
  recs[id] = { s: salt.toString("base64"), iv: iv.toString("base64"), ct: ct.toString("base64") }; n++;
}
const template = readFileSync(new URL("./template.html", import.meta.url), "utf8");
writeFileSync(new URL("../../students/index.html", import.meta.url), template.replace("__DATA__", JSON.stringify({ it: IT, recs })));
console.log(`Done: ${n} students locked into students/index.html. Now commit and push it.`);
