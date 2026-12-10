import { useState } from "react";
import { waLink, BUSINESS_NAME } from "../lib/whatsapp.js";
import { StarIcon, BackIcon } from "../components/Icons.jsx";
import { href } from "../lib/router.js";

export default function Reviews() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const submit = (e) => {
    e.preventDefault();
    window.open(waLink(`Review for ${BUSINESS_NAME}\nName: ${name}\nRating: ${rating}/5 stars\n\n${text}`), "_blank", "noopener");
    setName(""); setText(""); setRating(5);
  };
  return (
    <div className="px-4 pt-4" style={{ paddingBottom: "calc(var(--nav-h) + var(--safe-b) + 2rem)" }}>
      <div className="flex items-center gap-3 pt-1">
        <a href={href("/contact")} aria-label="Back" className="grid h-9 w-9 place-items-center rounded-full border border-line"><BackIcon className="h-5 w-5" /></a>
        <h1 className="text-[1.4rem] font-bold">Leave a review</h1>
      </div>
      <p className="mt-2 text-sm text-mute">Your review goes straight to us on WhatsApp.</p>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="field" />
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star${n > 1 ? "s" : ""}`} className={n <= rating ? "text-badge" : "text-mute/40"}>
              <StarIcon className="h-9 w-9" fill={n <= rating ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
        <textarea required rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Your review" className="field" />
        <button className="btn btn-primary w-full">Send review on WhatsApp</button>
      </form>
    </div>
  );
}
