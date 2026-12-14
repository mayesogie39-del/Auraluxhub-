// Rebuilds the students lookup page (students/index.html) from one or more CSVs of Google Form responses.
//
//   node tools/students/build.mjs old-form.csv new-form.csv ...
//
// Students who appear in more than one sheet (same email) are merged into one record; when two sheets
// disagree, the LATER file wins, so list the newest sheet last. Each student's details are locked with a key
// made from their email + the last 3 characters of their MATRIC number, so the published page holds only scrambled
// data. A DE/JAM registration number never opens anything; a student with no matric number yet sees a please-wait
// message until a sheet that contains their matric number is built.
// The CSVs are never published: keep them outside git.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash, pbkdf2Sync, randomBytes, createCipheriv } from "node:crypto";

const IT = 300000; // must match the number the page expects (it is stored inside the page too)
const alnum = (s) => String(s).normalize("NFKD").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
const normEmail = (s) => String(s).trim().toLowerCase();
const last3 = (s) => alnum(s).slice(-3);
const tidy = (s) => String(s || "").trim().replace(/\s+/g, " ");
// A plain number up to 10 digits is a matric number; anything longer or with letters is a DE/JAM registration number.
const isMatric = (s) => /^\d{1,10}$/.test(alnum(s));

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

const files = process.argv.slice(2);
if (!files.length) { console.error("Usage: node tools/students/build.mjs sheet1.csv [sheet2.csv ...]"); process.exit(1); }

const students = []; const byEmail = new Map(); const byNum = new Map(); let rowsRead = 0, merged = 0;
const okMail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
for (const file of files) {
  const [header, ...data] = parseCSV(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  const find = (re) => header.findIndex((h) => re.test(h));
  const need = (i, label) => { if (i < 0) { console.error(`${file}: could not find the "${label}" column. Columns found: ${header.join(" | ")}`); process.exit(1); } return i; };
  const iTime = find(/timestamp/i);
  const iMails = header.map((h, i) => (/user\s*name|e-?mail/i.test(h) ? i : -1)).filter((i) => i >= 0); // every email column; the first is the main one
  need(iMails.length ? 0 : -1, "Username / Email");
  const iGender = find(/gender|sex/i);
  const iNum = need(find(/matric|reg/i), "Matric / DE Reg number");
  const iFull = find(/full\s*name/i), iFirst = find(/first\s*name/i), iLast = find(/last\s*name|surname/i), iMid = find(/middle\s*name/i);
  if (iFull < 0 && (iFirst < 0 || iLast < 0)) need(-1, "Full name (or First + Last name)");
  const iPhone = find(/phone/i), iWa = find(/whats\s*app/i);
  const cell = (r, i) => (i >= 0 ? tidy(r[i]) : "");
  const seenHere = new Set();
  for (const r of data) {
    const num = cell(r, iNum);
    const mails = [...new Set(iMails.map((i) => normEmail(cell(r, i))).filter(okMail))];
    if (!mails.length || !num) { console.warn(`${file}: skipped a row with no usable email or number`); continue; }
    if (seenHere.has(mails[0])) { console.error(`${file}: two rows use the same email (${mails[0]}). Remove one and try again.`); process.exit(1); }
    seenHere.add(mails[0]); rowsRead++;
    // Same student if they share any email OR the same matric number with a student already read.
    const key = isMatric(num) ? alnum(num) : "";
    const hits = [...new Set([...mails.map((m) => byEmail.get(m)), key ? byNum.get(key) : undefined].filter((x) => x !== undefined))];
    if (hits.length > 1) {
      // Two records that share an email are the same person (e.g. a student whose matric number has since been issued).
      // Merge them, unless they carry two different matric numbers: then stop, because they are different people.
      const matrics = new Set(hits.map((h) => students[h].d.matric).filter(Boolean).map(alnum));
      if (matrics.size > 1) { console.error(`${file}: row ${rowsRead} joins two students who have different matric numbers. Fix the sheets and try again.`); process.exit(1); }
      const [keep, ...rest] = hits;
      for (const h of rest) {
        for (const m of students[h].mails) { students[keep].mails.add(m); byEmail.set(m, keep); }
        students[keep].d = { ...students[h].d, ...students[keep].d };
        for (const c of students[h].codes || []) (students[keep].codes ||= new Set()).add(c);
        for (const [k, v] of byNum) if (v === h) byNum.set(k, keep);
        students[h] = null; merged++;
      }
    }
    const hit = hits[0];
    const s = hit !== undefined ? students[hit] : { mails: new Set(), d: {} };
    if (hit === undefined) students.push(s);
    const idx = students.indexOf(s);
    mails.forEach((m) => { s.mails.add(m); byEmail.set(m, idx); });
    if (key) byNum.set(key, idx);
    const name = iFull >= 0 ? cell(r, iFull) : [cell(r, iLast), cell(r, iFirst), cell(r, iMid)].filter(Boolean).join(" ").toUpperCase();
    const set = (k, v) => { if (v) s.d[k] = v; };
    const shown = normEmail(cell(r, iMails[iMails.length - 1]));
    set("name", name); set("email", okMail(shown) ? shown : mails[0]);
    set("gender", cell(r, iGender).replace(/^./, (c) => c.toUpperCase()).replace(/(?<=.)./g, (c) => c.toLowerCase()));
    set(isMatric(num) ? "matric" : "reg", num);
    if (isMatric(num)) (s.codes ||= new Set()).add(last3(num)); // a student who gave two matric numbers can open the page with either
    set("phone", cell(r, iPhone)); set("whatsapp", cell(r, iWa)); set("submitted", cell(r, iTime));
  }
}

const recs = {}; let n = 0, multi = 0;
for (const s of students.filter(Boolean)) {
  // Only the MATRIC number opens a student's details. Students with no matric number yet get a "please wait" record.
  const codes = s.d.matric ? [...new Set([last3(s.d.matric), ...(s.codes || [])])] : [];
  if (!codes.length) multi++;
  for (const m of s.mails) {
    const id = createHash("sha256").update("xenia|id|" + m).digest("hex");
    if (recs[id]) { console.error(`Two different students share the email ${m}. Fix the sheets and try again.`); process.exit(1); }
    if (!codes.length) { recs[id] = { pending: true }; continue; }
    recs[id] = codes.map((code) => {
      const salt = randomBytes(16), iv = randomBytes(12);
      const key = pbkdf2Sync(m + "|" + code, salt, IT, 32, "sha256");
      const ci = createCipheriv("aes-256-gcm", key, iv);
      const ct = Buffer.concat([ci.update(Buffer.from(JSON.stringify(s.d))), ci.final(), ci.getAuthTag()]); // the browser expects ciphertext + tag
      return { s: salt.toString("base64"), iv: iv.toString("base64"), ct: ct.toString("base64") };
    });
  }
  n++;
}
const template = readFileSync(new URL("./template.html", import.meta.url), "utf8");
writeFileSync(new URL("../../students/index.html", import.meta.url), template.replace("__DATA__", JSON.stringify({ it: IT, recs })));
console.log(`Done: ${rowsRead} form rows merged into ${n} students (${merged} records joined because they shared an email) (${multi} have no matric number yet and will see a please-wait message). Now commit students/index.html and push.`);
