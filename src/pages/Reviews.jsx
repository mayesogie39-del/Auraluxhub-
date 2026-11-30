import { useState } from "react";
import { waLink, BUSINESS_NAME } from "../lib/whatsapp.js";
import { StarIcon } from "../components/Icons.jsx";

export default function Reviews() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const msg = `Review for ${BUSINESS_NAME}\nName: ${name}\nRating: ${rating}/5 stars\n\n${text}`;
    window.open(waLink(msg), "_blank", "noopener");
    setName(""); setText(""); setRating(5);
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <div className="rounded-3xl bg-white p-6 shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100 sm:p-8">
        <h1 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">Leave a review</h1>
        <p className="mt-2 text-center text-slate-500">Your review goes straight to us on WhatsApp.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-leaf-500 focus:outline-none" />
          <div className="flex items-center justify-center gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                className={`transition ${n <= rating ? "text-leaf-500" : "text-slate-200"}`}><StarIcon className="h-9 w-9" fill="currentColor" strokeWidth={1.5} /></button>
            ))}
          </div>
          <textarea required rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Your review"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-leaf-500 focus:outline-none" />
          <button className="w-full rounded-full bg-leaf-500 py-3.5 font-semibold text-white shadow-lg shadow-leaf-500/30 hover:bg-leaf-600">Send review on WhatsApp</button>
        </form>
      </div>
    </div>
  );
}
