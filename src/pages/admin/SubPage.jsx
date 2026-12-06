import { BackIcon } from "../../components/Icons.jsx";

// A full-screen page for one field (like Levromart's rows): back arrow, title, content, one Save button at the bottom.
export default function SubPage({ title, hint, onBack, onSave, saveLabel = "Save", saveDisabled = false, children }) {
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-page page" role="dialog" aria-label={title}>
      <header className="flex items-center gap-3 border-b border-line px-4 pb-3" style={{ paddingTop: "calc(env(safe-area-inset-top) + .75rem)" }}>
        <button onClick={onBack} aria-label="Back" className="grid h-9 w-9 place-items-center"><BackIcon className="h-5 w-5" /></button>
        <div>
          <h2 className="text-lg font-extrabold leading-tight">{title}</h2>
          {hint && <p className="text-xs text-mute">{hint}</p>}
        </div>
      </header>
      <div className="flex-1 overflow-y-auto px-4 py-5">{children}</div>
      <div className="border-t border-line bg-page px-4 pt-3" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + .75rem)" }}>
        <button onClick={onSave} disabled={saveDisabled} className="btn btn-primary w-full">{saveLabel}</button>
      </div>
    </div>
  );
}
