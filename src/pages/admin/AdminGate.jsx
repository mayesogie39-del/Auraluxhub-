import { useState } from "react";
import { hasAccount, savedEmail, createAccount, unlock, resetDevice } from "../../lib/adminAuth.js";
import { checkKey } from "../../lib/github.js";
import { KEY_HELP_URL, REPO_OWNER, REPO_NAME } from "../../lib/config.js";
import { LockIcon, KeyIcon, ShieldIcon, ChevronDownIcon } from "../../components/Icons.jsx";

function Brand() {
  return (
    <div className="text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: "var(--accent)" }}><LockIcon className="h-6 w-6" /></span>
      <p className="mt-4 font-display text-[1.9rem] font-bold italic leading-none">Aura</p>
      <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[.34em] text-mute">Shop admin</p>
    </div>
  );
}

const Field = ({ label, ...p }) => (
  <label className="block">
    <span className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">{label}</span>
    <input {...p} className="field" />
  </label>
);

export default function AdminGate({ onUnlocked }) {
  const setup = !hasAccount();
  const [email, setEmail] = useState(savedEmail());
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const signIn = async (e) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const token = await unlock(email, password);
      onUnlocked(token, savedEmail() || email.trim());
    } catch (err) {
      setError(err.message === "email" ? "That username isn't the one saved on this device." : "Wrong password. Please try again.");
    } finally { setBusy(false); }
  };

  const create = async (e) => {
    e.preventDefault();
    setError("");
    if (email.trim().length < 2) return setError("Enter a username or email.");
    if (password.length < 6) return setError("Choose a password with at least 6 characters.");
    if (password !== confirm) return setError("The two passwords don't match.");
    if (!key.trim()) return setError("Paste your GitHub key.");
    setBusy(true);
    try {
      const token = key.trim();
      await checkKey(token);
      await createAccount(email, password, token);
      onUnlocked(token, email.trim());
    } catch (err) {
      setError(err.message || "Couldn't check that key.");
    } finally { setBusy(false); }
  };

  const reset = () => {
    if (window.confirm("Reset admin on this device? You'll need to enter your GitHub key again.")) { resetDevice(); window.location.reload(); }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5 py-10 page" style={{ paddingTop: "calc(env(safe-area-inset-top) + 2.5rem)" }}>
      <Brand />
      <h1 className="mt-8 text-center text-[1.5rem] font-extrabold">{setup ? "Set up admin" : "Welcome back"}</h1>
      <p className="mt-1 text-center text-sm text-mute">
        {setup ? "One-time setup on this phone. Only the shop owner's GitHub key can save products." : "Sign in to add and edit products."}
      </p>

      <form onSubmit={setup ? create : signIn} className="mt-7 space-y-4">
        <Field label="Username or email" type="text" autoComplete="username" autoCapitalize="none" autoCorrect="off" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your username" required />
        <Field label={setup ? "Choose a password" : "Password"} type="password" autoComplete={setup ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={setup ? "At least 6 characters" : "Your password"} required />
        {setup && (
          <>
            <Field label="Repeat password" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Type it again" required />
            <Field label="GitHub key" type="password" autoComplete="off" value={key} onChange={(e) => setKey(e.target.value)} placeholder="github_pat_…" required />
            <details className="group rounded-2xl border border-line px-4 py-3 text-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
                <span className="flex items-center gap-2"><KeyIcon className="h-4 w-4" /> How do I get the key?</span>
                <ChevronDownIcon className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-mute">
                <li>Sign in to GitHub as <b className="text-ink">{REPO_OWNER}</b> (the account that owns {REPO_NAME}).</li>
                <li>Open the key page: <a href={KEY_HELP_URL} target="_blank" rel="noreferrer" className="font-bold text-accent underline">make a new key</a>.</li>
                <li>Name it <b className="text-ink">Aura admin</b>. Under "Repository access" choose <b className="text-ink">Only select repositories</b> and pick <b className="text-ink">{REPO_NAME}</b>.</li>
                <li>Under "Repository permissions" set <b className="text-ink">Contents</b> to <b className="text-ink">Read and write</b>.</li>
                <li>Tap <b className="text-ink">Generate token</b>, copy it (it starts with <code>github_pat_</code>) and paste it above.</li>
              </ol>
            </details>
          </>
        )}
        {error && <p role="alert" className="text-sm font-semibold text-danger">{error}</p>}
        <button disabled={busy} className="btn btn-primary w-full">{busy ? (setup ? "Checking your key…" : "Signing in…") : setup ? "Save and sign in" : "Sign in"}</button>
      </form>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-mute"><ShieldIcon className="h-4 w-4" /> Your key is stored on this phone, locked with your password.</p>
      {!setup && <button onClick={reset} className="mt-4 text-center text-xs font-semibold text-mute underline">Forgot password? Reset this device</button>}
    </div>
  );
}
