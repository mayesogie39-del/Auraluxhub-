import { useCallback, useEffect, useRef, useState } from "react";
import AdminGate from "./AdminGate.jsx";
import ProductForm from "./ProductForm.jsx";
import Img from "../../components/Img.jsx";
import { readProducts, updateProducts, savePhoto, deleteFile } from "../../lib/github.js";
import { naira } from "../../lib/whatsapp.js";
import { PlusIcon, SearchIcon, LockIcon, ChevronIcon, EyeIcon } from "../../components/Icons.jsx";

const IDLE_MS = 15 * 60 * 1000;

const nextId = (list) => {
  const max = list.reduce((m, p) => Math.max(m, parseInt(String(p.id).replace(/\D/g, ""), 10) || 0), 0);
  return `p${String(max + 1).padStart(2, "0")}`;
};

export default function Admin() {
  const [auth, setAuth] = useState(null); // { token, email }
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [view, setView] = useState({ name: "list" }); // list | form
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [notice, setNotice] = useState("");
  const [previews, setPreviews] = useState({});
  const timer = useRef(null);

  const lock = useCallback(() => { setAuth(null); setList([]); setView({ name: "list" }); }, []);

  // sign out after 15 minutes of no use
  useEffect(() => {
    if (!auth) return;
    const bump = () => { clearTimeout(timer.current); timer.current = setTimeout(lock, IDLE_MS); };
    bump();
    ["pointerdown", "keydown", "scroll"].forEach((e) => window.addEventListener(e, bump, { passive: true }));
    return () => { clearTimeout(timer.current); ["pointerdown", "keydown", "scroll"].forEach((e) => window.removeEventListener(e, bump)); };
  }, [auth, lock]);

  const load = useCallback(async (token) => {
    setLoading(true); setLoadError("");
    try { const r = await readProducts(token); setList(r.list); }
    catch (e) { setLoadError(e.message); }
    finally { setLoading(false); }
  }, []);

  const onUnlocked = (token, email) => { setAuth({ token, email }); load(token); };

  useEffect(() => { document.getElementById("root")?.scrollTo(0, 0); }, [view.name]);

  const flash = (m) => { setNotice(m); setTimeout(() => setNotice(""), 6000); };

  const save = async (fields, photo) => {
    const editing = view.product;
    setBusy(true); setProgress("");
    try {
      const fresh = await readProducts(auth.token);
      const id = editing ? editing.id : nextId(fresh.list);
      const v = photo ? Date.now().toString(36) : editing?.v || "";
      if (photo) { setProgress("Uploading photo…"); await savePhoto(auth.token, id, photo.base64, `admin: photo for ${fields.name}`); }
      setProgress("Saving product…");
      const record = { id, category: fields.category, name: fields.name, size: fields.size, price: fields.price, ...(fields.oldPrice ? { oldPrice: fields.oldPrice } : {}), variants: fields.variants, ...(fields.featured ? { featured: true } : {}), ...(v ? { v } : {}) };
      const next = await updateProducts(auth.token, (cur) => {
        const i = cur.findIndex((p) => p.id === id);
        if (i >= 0) { const copy = [...cur]; copy[i] = record; return copy; }
        return [...cur, record];
      }, `admin: ${editing ? "update" : "add"} ${fields.name}`);
      setList(next);
      if (photo) setPreviews((p) => ({ ...p, [id]: photo.preview }));
      if (!editing) { try { localStorage.removeItem("aura-admin-draft"); } catch { /* ignore */ } }
      setView({ name: "list" });
      flash(editing ? "Saved. The shop shows the change in about a minute." : "Added. The new product shows in the shop in about a minute.");
    } catch (e) {
      window.alert(e.message || "Couldn't save. Please try again.");
    } finally { setBusy(false); setProgress(""); }
  };

  const remove = async () => {
    const p = view.product;
    if (!window.confirm(`Delete "${p.name}" from the shop? This can't be undone.`)) return;
    setBusy(true); setProgress("Deleting…");
    try {
      const next = await updateProducts(auth.token, (cur) => cur.filter((x) => x.id !== p.id), `admin: delete ${p.name}`);
      try { await deleteFile(auth.token, `img/${p.id}.jpg`, `admin: remove photo of ${p.name}`); } catch { /* photo cleanup is optional */ }
      setList(next);
      setView({ name: "list" });
      flash("Deleted. It disappears from the shop in about a minute.");
    } catch (e) {
      window.alert(e.message || "Couldn't delete. Please try again.");
    } finally { setBusy(false); setProgress(""); }
  };

  if (!auth) return <AdminGate onUnlocked={onUnlocked} />;

  const categories = Array.from(new Set(list.map((p) => p.category)));

  if (view.name === "form") {
    return (
      <ProductForm key={view.product?.id || "new"} product={view.product} categories={categories} preview={view.product ? previews[view.product.id] : null}
        busy={busy} progress={progress} onSave={save} onCancel={() => !busy && setView({ name: "list" })} onDelete={remove} />
    );
  }

  const s = q.trim().toLowerCase();
  const shown = [...list].reverse().filter((p) => !s || p.name.toLowerCase().includes(s) || p.category.toLowerCase().includes(s)); // newest first

  return (
    <div className="mx-auto max-w-xl page" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 6rem)" }}>
      <header className="px-4 pb-4" style={{ paddingTop: "calc(env(safe-area-inset-top) + 1rem)" }}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-[1.6rem] font-bold italic leading-none">Aura</p>
            <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[.34em] text-mute">Shop admin</p>
          </div>
          <div className="flex items-center gap-1">
            <a href="./#/" target="_blank" rel="noreferrer" aria-label="Open the shop" className="grid h-10 w-10 place-items-center"><EyeIcon className="h-5 w-5" /></a>
            <button onClick={lock} aria-label="Lock admin" className="grid h-10 w-10 place-items-center"><LockIcon className="h-5 w-5" /></button>
          </div>
        </div>
        <p className="mt-3 truncate text-xs text-mute">Signed in as {auth.email}</p>
      </header>

      <div className="px-4">
        <div className="grid grid-cols-3 divide-x divide-line border-y border-line text-center">
          <div className="py-3"><p className="text-xl font-extrabold">{list.length}</p><p className="text-[11px] text-mute">Products</p></div>
          <div className="py-3"><p className="text-xl font-extrabold">{categories.length}</p><p className="text-[11px] text-mute">Categories</p></div>
          <div className="py-3"><p className="text-xl font-extrabold">{list.length ? naira(Math.round(list.reduce((t, p) => t + p.price, 0) / list.length)) : "₦0"}</p><p className="text-[11px] text-mute">Average price</p></div>
        </div>

        {notice && <p role="status" className="mt-4 rounded-2xl px-4 py-3 text-sm font-semibold" style={{ background: "color-mix(in srgb, var(--ok) 14%, transparent)", color: "var(--ok)" }}>{notice}</p>}

        <button onClick={() => setView({ name: "form" })} className="btn btn-primary mt-5 w-full"><PlusIcon className="h-5 w-5" /> Add new product</button>

        <div className="relative mt-4">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your products" className="field !rounded-full !pl-11" aria-label="Search your products" />
        </div>

        {loading && <p className="py-10 text-center text-sm text-mute">Loading your products…</p>}
        {loadError && (
          <div className="py-8 text-center">
            <p className="text-sm font-semibold text-danger">{loadError}</p>
            <button onClick={() => load(auth.token)} className="btn btn-outline mt-4 !min-h-10">Try again</button>
          </div>
        )}

        <ul className="mt-2">
          {shown.map((p) => (
            <li key={p.id}>
              <button onClick={() => setView({ name: "form", product: p })} className="flex w-full items-center gap-3 border-b border-line py-3 text-left">
                {previews[p.id]
                  ? <img src={previews[p.id]} alt="" className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
                  : <Img id={p.id} alt="" className="h-14 w-14 shrink-0 rounded-2xl" />}
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-1 block text-[14px] font-semibold">{p.name}</span>
                  <span className="block truncate text-xs text-mute">{p.category}{p.size ? ` · ${p.size}` : ""}{p.variants?.length ? ` · ${p.variants.length} options` : ""}</span>
                  <span className="block text-sm font-extrabold">{naira(p.price)}</span>
                </span>
                <ChevronIcon className="h-4 w-4 shrink-0 text-mute" />
              </button>
            </li>
          ))}
        </ul>
        {!loading && !loadError && shown.length === 0 && <p className="py-10 text-center text-sm text-mute">{list.length ? "No products match." : "No products yet. Add your first one."}</p>}
      </div>
    </div>
  );
}
