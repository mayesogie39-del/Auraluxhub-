import { useState } from "react";
import { waLink, BUSINESS_NAME } from "../lib/whatsapp.js";

export default function Reviews() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const msg = `Review for ${BUSINESS_NAME}\nName: ${name}\nRating: ${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating}/5)\n\n${text}`;
    window.open(waLink(msg), "_blank", "noopener");
    setName("");
    setText("");
    setRating(5);
  };

  return (
    <section id="reviews" className="scroll-mt-20 bg-rose-50/50 px-4 py-14">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-xl shadow-brand-600/5 ring-1 ring-rose-100 sm:p-8">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900">Leave a review</h2>
        <p className="mt-2 text-center text-slate-600">Your review goes straight to us on WhatsApp.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-2xl border border-rose-100 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
          />
          <div className="flex items-center justify-center gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setRating(n)}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                className={`text-3xl transition ${n <= rating ? "text-amber-400" : "text-slate-200"}`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            required
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Your review"
            className="w-full rounded-2xl border border-rose-100 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
          />
          <button className="w-full rounded-full bg-brand-600 py-3.5 font-semibold text-white transition hover:bg-brand-700">
            Send review on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
