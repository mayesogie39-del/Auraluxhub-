import { useEffect, useRef, useState } from "react";
import SubPage from "./SubPage.jsx";
import { prepPhoto } from "../../lib/image.js";
import { naira } from "../../lib/whatsapp.js";
import { BackIcon, UploadIcon, ChevronIcon, LayersIcon, TagIcon, RulerIcon, ShapesIcon, PlusIcon, CloseIcon, CheckIcon, TrashIcon } from "../../components/Icons.jsx";
import Img from "../../components/Img.jsx";

const DRAFT = "aura-admin-draft";
const EMPTY = { name: "", category: "", price: "", oldPrice: "", size: "", variants: [], featured: false };

function Row({ Icon, label, value, required, onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center gap-4 border-b border-line py-4 text-left">
      <Icon className="h-5 w-5 shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-mute">{label}</span>
        <span className={`block truncate text-[1.05rem] font-bold ${required ? "text-danger" : ""}`}>{value}</span>
      </span>
      <ChevronIcon className="h-5 w-5 shrink-0 text-mute" />
    </button>
  );
}

export default function ProductForm({ product, categories, preview, busy, progress, onSave, onCancel, onDelete }) {
  const editing = !!product;
  const [f, setF] = useState(() => {
    if (product) return { name: product.name, category: product.category, price: String(product.price), oldPrice: product.oldPrice ? String(product.oldPrice) : "", size: product.size || "", variants: [...(product.variants || [])], featured: !!product.featured };
    try { return { ...EMPTY, ...(JSON.parse(localStorage.getItem(DRAFT) || "null") || {}) }; } catch { return EMPTY; }
  });
  const [photo, setPhoto] = useState(null); // { base64, preview }
  const [sub, setSub] = useState(null);     // which field page is open
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(!editing);
  const file = useRef(null);

  // "Draft auto-saved on this device" for new products
  useEffect(() => {
    if (editing) return;
    try { localStorage.setItem(DRAFT, JSON.stringify(f)); } catch { /* ignore */ }
  }, [f, editing]);

  const set = (k, v) => setF((cur) => ({ ...cur, [k]: v }));

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    try { setPhoto(await prepPhoto(file)); } catch (err) { setError(err.message); }
  };

  const submit = () => {
    setError("");
    if (!editing && !photo) return setError("Add a photo of the product.");
    if (!f.name.trim()) return setError("Enter the product name.");
    if (!f.category.trim()) return setError("Choose a category.");
    if (!(Number(f.price) > 0)) return setError("Enter the price.");
    if (f.oldPrice && Number(f.oldPrice) <= Number(f.price)) return setError("The old price must be higher than the price, or leave it empty.");
    onSave({ ...f, name: f.name.trim(), category: f.category.trim(), size: f.size.trim(), price: Number(f.price), oldPrice: Number(f.oldPrice) || 0 }, photo);
  };

  const shown = photo?.preview || preview;

  return (
    <div className="mx-auto max-w-xl page" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 7rem)" }}>
      <header className="flex items-center gap-3 border-b border-line px-4 pb-3" style={{ paddingTop: "calc(env(safe-area-inset-top) + .75rem)" }}>
        <button onClick={onCancel} aria-label="Back" className="grid h-9 w-9 place-items-center"><BackIcon className="h-5 w-5" /></button>
        <div>
          <h1 className="text-[1.35rem] font-extrabold leading-tight">{editing ? "Edit product" : "Add new product"}</h1>
          <p className="flex items-center gap-1.5 text-xs text-mute">
            {editing ? <span>{product.id}</span> : <><CheckIcon className="h-3.5 w-3.5" /> Draft auto-saved on this device</>}
          </p>
        </div>
      </header>

      <div className="px-4 pt-5">
        {/* photo */}
        <input ref={file} type="file" accept="image/*" className="hidden" onChange={pick} />
        <button type="button" onClick={() => file.current?.click()}
          className={`relative grid w-full place-items-center overflow-hidden rounded-3xl border-[1.5px] border-dashed border-mute/50 ${shown || editing ? "aspect-square" : "py-10"}`}>
          {photo ? (
            <img src={photo.preview} alt="Chosen photo" className="absolute inset-0 h-full w-full object-cover" />
          ) : editing ? (
            preview ? <img src={preview} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <Img id={product.id} alt="" className="absolute inset-0 h-full w-full" />
          ) : (
            <span className="text-center">
              <UploadIcon className="mx-auto h-9 w-9" style={{ color: "var(--accent-text)" }} />
              <span className="mt-2 block text-lg font-extrabold">Add photo</span>
              <span className="mx-auto mt-1 block max-w-[17rem] text-sm text-mute">Tap to choose a clear picture. It shows as a square in the shop.</span>
            </span>
          )}
          {(photo || editing) && <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white">{photo ? "Change photo" : "Replace photo"}</span>}
        </button>

        {/* name */}
        <label className="mt-6 block">
          <span className="text-[13px] text-mute">Name <span className="text-danger">*</span></span>
          <input value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Nubiance Anti-Dark Spot Body Lotion" maxLength={120}
            className="mt-1 w-full border-b border-line bg-transparent py-3 text-[1.1rem] font-bold outline-none placeholder:font-medium placeholder:text-mute/70 focus:border-ink" />
        </label>

        <div className="mt-1">
          <Row Icon={LayersIcon} label="Category" value={f.category || "Required"} required={!f.category} onClick={() => setSub("category")} />
          <Row Icon={TagIcon} label="Price" value={f.price ? naira(f.price) : "Required"} required={!f.price} onClick={() => setSub("price")} />
          <Row Icon={TagIcon} label="Old price (shows a discount badge)" value={f.oldPrice ? `${naira(f.oldPrice)} (was)` : "None (optional)"} onClick={() => setSub("oldPrice")} />
          <Row Icon={RulerIcon} label="Size" value={f.size || "Not set (optional)"} onClick={() => setSub("size")} />
          <Row Icon={ShapesIcon} label="Options (scents, types)" value={f.variants.length ? `${f.variants.length} option${f.variants.length > 1 ? "s" : ""}` : "None yet (optional)"} onClick={() => setSub("variants")} />
        </div>

        <button type="button" role="switch" aria-checked={f.featured} onClick={() => set("featured", !f.featured)} className="flex w-full items-center gap-4 border-b border-line py-4 text-left">
          <ShapesIcon className="h-5 w-5 shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] text-mute">Show in "Featured Products" on the home page</span>
            <span className="block text-[1.05rem] font-bold">{f.featured ? "Yes" : "No"}</span>
          </span>
          <span className={`relative h-7 w-12 rounded-full transition-colors ${f.featured ? "bg-brand" : "bg-mute/40"}`}><span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${f.featured ? "left-[22px]" : "left-0.5"}`} /></span>
        </button>

        {editing && (
          <button type="button" onClick={onDelete} className="mt-6 flex items-center gap-2 text-sm font-bold text-danger"><TrashIcon className="h-4 w-4" /> Delete this product</button>
        )}
        {error && <p role="alert" className="mt-5 text-sm font-semibold text-danger">{error}</p>}
      </div>

      {/* bottom actions */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-page px-4 pt-3" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + .75rem)" }}>
        <div className="mx-auto flex max-w-xl gap-3">
          <button onClick={onCancel} disabled={busy} className="btn btn-outline">Cancel</button>
          <button onClick={submit} disabled={busy} className="btn btn-primary flex-1">{busy ? progress || "Saving…" : editing ? "Save changes" : "Save to shop"}</button>
        </div>
      </div>

      {sub === "category" && <CategoryPage value={f.category} categories={categories} onBack={() => setSub(null)} onPick={(c) => { set("category", c); setSub(null); }} />}
      {sub === "price" && <PricePage value={f.price} onBack={() => setSub(null)} onSave={(v) => { set("price", v); setSub(null); }} />}
      {sub === "oldPrice" && <PricePage title="Old price" hint="The price before the discount. Leave it empty for no discount." value={f.oldPrice} optional onBack={() => setSub(null)} onSave={(v) => { set("oldPrice", v); setSub(null); }} />}
      {sub === "size" && <SizePage value={f.size} onBack={() => setSub(null)} onSave={(v) => { set("size", v); setSub(null); }} />}
      {sub === "variants" && <VariantsPage value={f.variants} onBack={() => setSub(null)} onSave={(v) => { set("variants", v); setSub(null); }} />}
    </div>
  );
}

function CategoryPage({ value, categories, onBack, onPick }) {
  const [text, setText] = useState("");
  const add = () => { const t = text.trim(); if (t) onPick(t); };
  return (
    <SubPage title="Category" hint="Where the product appears in the shop" onBack={onBack} onSave={add} saveLabel="Use this new category" saveDisabled={!text.trim()}>
      <div role="radiogroup" aria-label="Category">
        {categories.map((c) => (
          <button key={c} role="radio" aria-checked={value === c} onClick={() => onPick(c)} className="flex w-full items-center justify-between border-b border-line py-3.5 text-left">
            <span className="font-semibold">{c}</span>
            <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${value === c ? "border-ink" : "border-mute/60"}`}>{value === c && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}</span>
          </button>
        ))}
      </div>
      <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">Or add a new category</p>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Hair Care" maxLength={40} className="field mt-2" />
    </SubPage>
  );
}

function PricePage({ value, onBack, onSave, title = "Price", hint = "In naira", optional = false }) {
  const [v, setV] = useState(value);
  return (
    <SubPage title={title} hint={hint} onBack={onBack} onSave={() => onSave(v)} saveDisabled={!optional && !(Number(v) > 0)}>
      <p className="text-[2.4rem] font-extrabold leading-none">{v ? naira(v) : "₦0"}</p>
      <input autoFocus inputMode="numeric" value={v} onChange={(e) => setV(e.target.value.replace(/\D/g, "").slice(0, 9))} placeholder="Type the price, e.g. 15000" className="field mt-5" aria-label="Price in naira" />
    </SubPage>
  );
}

function SizePage({ value, onBack, onSave }) {
  const [v, setV] = useState(value);
  return (
    <SubPage title="Size" hint="Optional" onBack={onBack} onSave={() => onSave(v)}>
      <input autoFocus value={v} onChange={(e) => setV(e.target.value)} placeholder="e.g. 500 ml" maxLength={30} className="field" aria-label="Size" />
      <div className="mt-4 flex flex-wrap gap-2">
        {["30 ml", "50 ml", "100 ml", "200 ml", "500 ml", "1000 ml"].map((s) => (
          <button key={s} onClick={() => setV(s)} className="rounded-full border border-line px-3.5 py-2 text-xs font-bold">{s}</button>
        ))}
      </div>
      {v && <button onClick={() => setV("")} className="mt-5 text-sm font-semibold text-mute underline">Clear size</button>}
    </SubPage>
  );
}

function VariantsPage({ value, onBack, onSave }) {
  const [list, setList] = useState(value);
  const [text, setText] = useState("");
  const add = () => { const t = text.trim(); if (t && !list.includes(t)) setList([...list, t]); setText(""); };
  return (
    <SubPage title="Options" hint="Scents, types or colours the customer can choose" onBack={onBack} onSave={() => { onSave(text.trim() && !list.includes(text.trim()) ? [...list, text.trim()] : list); }}>
      <div className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} placeholder="e.g. Vanilla & Oat Milk" maxLength={60} className="field" aria-label="New option" />
        <button onClick={add} aria-label="Add option" className="btn btn-primary !px-4"><PlusIcon className="h-5 w-5" /></button>
      </div>
      <ul className="mt-4">
        {list.map((o) => (
          <li key={o} className="flex items-center justify-between border-b border-line py-3">
            <span className="font-semibold">{o}</span>
            <button onClick={() => setList(list.filter((x) => x !== o))} aria-label={`Remove ${o}`} className="text-mute"><CloseIcon className="h-5 w-5" /></button>
          </li>
        ))}
      </ul>
      {!list.length && <p className="mt-6 text-sm text-mute">No options. Leave it empty if the product has just one version.</p>}
    </SubPage>
  );
}
