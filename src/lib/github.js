import { REPO_OWNER, REPO_NAME, BRANCH, DATA_PATH } from "./config.js";

const API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`;

export class GitHubError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

// UTF-8 safe base64 helpers (names, ₦ signs and emoji must survive)
export const toBase64 = (text) => {
  const bytes = new TextEncoder().encode(text);
  let bin = ""; bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
};
export const fromBase64 = (b64) => {
  const bin = atob(b64.replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

function explain(status, body) {
  if (status === 401) return "GitHub rejected the key. It may have expired or been copied wrongly. Reset this device and enter the key again.";
  if (status === 403) return "GitHub says this key is not allowed to do that. Make sure the key has \"Contents: Read and write\" for the Auraluxhub- repository.";
  if (status === 404) return "GitHub can't find the shop files with this key. Check that the key was made for the Auraluxhub- repository.";
  if (status === 409 || status === 422) return "The shop changed while saving. Please try again.";
  if (status === 0) return "No internet connection. Check your data and try again.";
  return body?.message ? `GitHub said: ${body.message}` : `GitHub error ${status}`;
}

async function call(token, path, opts = {}) {
  let res;
  try {
    res = await fetch(`${API}${path}`, {
      ...opts,
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28", ...(opts.body ? { "Content-Type": "application/json" } : {}) },
    });
  } catch {
    throw new GitHubError(explain(0), 0);
  }
  let body = null;
  try { body = await res.json(); } catch { /* no body */ }
  if (!res.ok) throw new GitHubError(explain(res.status, body), res.status);
  return body;
}

const enc = (path) => path.split("/").map(encodeURIComponent).join("/");

export async function getFile(token, path) {
  try { return await call(token, `/contents/${enc(path)}?ref=${BRANCH}&t=${Date.now()}`); }
  catch (e) { if (e.status === 404) return null; throw e; }
}

export async function putFile(token, path, base64, message, sha) {
  return call(token, `/contents/${enc(path)}`, { method: "PUT", body: JSON.stringify({ message, content: base64, branch: BRANCH, ...(sha ? { sha } : {}) }) });
}

export async function deleteFile(token, path, message) {
  const f = await getFile(token, path);
  if (!f) return;
  await call(token, `/contents/${enc(path)}`, { method: "DELETE", body: JSON.stringify({ message, sha: f.sha, branch: BRANCH }) });
}

export async function readProducts(token) {
  const f = await getFile(token, DATA_PATH);
  if (!f) return { list: [], sha: null };
  return { list: JSON.parse(fromBase64(f.content)), sha: f.sha };
}

// Changes the product list safely: reads the newest copy, applies the change, saves. Retries once on a clash.
export async function updateProducts(token, change, message) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const { list, sha } = await readProducts(token);
    const next = change(list);
    try {
      await putFile(token, DATA_PATH, toBase64(JSON.stringify(next, null, 2) + "\n"), message, sha);
      return next;
    } catch (e) {
      if (attempt === 1 || (e.status !== 409 && e.status !== 422)) throw e;
    }
  }
}

export async function savePhoto(token, id, base64Jpeg, message) {
  const path = `img/${id}.jpg`;
  const existing = await getFile(token, path);
  await putFile(token, path, base64Jpeg, message, existing?.sha);
}

export async function checkKey(token) {
  const repo = await call(token, "");           // can the key see the shop repository?
  const f = await getFile(token, DATA_PATH);    // can it read the product list?
  return { repo: repo.full_name, hasData: !!f };
}
