// Admin sign-in. The GitHub key is the real lock (only the shop owner's key can save to the repository).
// The password protects that key on THIS device: it is stored encrypted (AES-GCM, key derived from the
// password with PBKDF2) and is only decrypted in memory after the right email + password.
const STORE = "aura-admin-v1";
const ITER = 250000;

const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function deriveKey(password, salt) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

export const hasAccount = () => { try { return !!localStorage.getItem(STORE); } catch { return false; } };
export const savedEmail = () => { try { const r = JSON.parse(localStorage.getItem(STORE) || "{}"); return r.name || r.email || ""; } catch { return ""; } };

export async function createAccount(email, password, token) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(token));
  localStorage.setItem(STORE, JSON.stringify({ name: email.trim(), email: email.trim().toLowerCase(), salt: b64(salt), iv: b64(iv), ct: b64(ct) }));
}

// returns the key, or throws "email" / "password"
export async function unlock(email, password) {
  let rec;
  try { rec = JSON.parse(localStorage.getItem(STORE) || "null"); } catch { rec = null; }
  if (!rec) throw new Error("none");
  if (rec.email !== email.trim().toLowerCase()) throw new Error("email");
  try {
    const key = await deriveKey(password, unb64(rec.salt));
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(rec.iv) }, key, unb64(rec.ct));
    return new TextDecoder().decode(pt);
  } catch {
    throw new Error("password");
  }
}

export function resetDevice() { try { localStorage.removeItem(STORE); localStorage.removeItem("aura-admin-draft"); } catch { /* ignore */ } }
