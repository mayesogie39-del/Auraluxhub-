// Skincare advisor for the Aura chat. It reads what the customer writes, works out
// their skin concerns, skin type and budget, and picks matching products from the
// real catalogue. It runs entirely in the browser (no server, no API key).
import { products } from "../data/products.js";
import { naira } from "./whatsapp.js";

const has = (text, words) => words.some((w) => text.includes(w));

const CONCERNS = [
  { id: "darkspots", label: "dark spots and uneven tone", words: ["dark spot", "dark-spot", "pigment", "discolo", "uneven", "marks", "scars", "brighten", "glow", "whiten", "even tone", "dull"],
    match: /dark.spot|brighten|whiten|kojic|vitamin c|glycolic|azelaic|turmeric|glutathione|unifying|mela|lactic|pha|glow/i,
    tip: "Use a brightening serum or toner at night, moisturise every day, and never skip sunscreen in the morning, because sun makes dark spots return." },
  { id: "acne", label: "breakouts and oily skin", words: ["acne", "pimple", "breakout", "blemish", "oily", "oil control", "pores", "blackhead", "greasy"],
    match: /oil control|azelaic|aha|pha|lactic|glycolic|foaming cleanser|salicylic/i,
    tip: "Cleanse gently twice a day, use an exfoliating toner or acid a few nights a week, and keep moisturiser light. Don't pick at spots." },
  { id: "dry", label: "dry or tight skin", words: ["dry", "dryness", "flaky", "hydrat", "moistur", "dehydrat", "tight", "rough"],
    match: /hyaluronic|ceramide|moistur|shea|butter|lipikar|eucerin|repair|hydrat|bio-lipid|ha moisturizing/i,
    tip: "Apply hydrating products on damp skin and lock them in with a rich moisturiser or body butter right after bathing." },
  { id: "sensitive", label: "sensitive or irritated skin", words: ["sensitive", "redness", "irritat", "barrier", "sore", "stings", "itch"],
    match: /ceramide|azelaic|soothing|lipikar|eucerin|repair|bio-lipid|centella/i,
    tip: "Keep to a short, gentle routine, introduce one new product at a time, and patch-test on your inner arm first." },
  { id: "aging", label: "fine lines and ageing", words: ["wrinkle", "aging", "ageing", "fine line", "anti-age", "anti age", "firm", "mature"],
    match: /age|collagen|retinol|aha|rejuvenate|elastin/i,
    tip: "Use a collagen or retinol product at night and sunscreen every morning. Results come with steady use over weeks." },
  { id: "sun", label: "sun protection", words: ["sun", "spf", "uv", "sunscreen", "sun block", "sunblock"],
    match: /\bspf\b|\buv\b/i,
    tip: "Apply sunscreen as the last step of your morning routine, and reapply if you're outdoors for long." },
  { id: "body", label: "body care", words: ["body", "lotion", "butter", "legs", "arms", "elbow", "knee", "stretch", "skin tone body"],
    cats: ["Body Lotion", "Body Wash", "Body Oil"],
    tip: "Moisturise right after bathing while skin is slightly damp, and use a brightening body lotion daily for an even tone." },
  { id: "deo", label: "deodorant and body odour", words: ["sweat", "odor", "odour", "deodorant", "underarm", "armpit", "roll-on", "roll on", "antiperspirant"],
    cats: ["Deodorant"], tip: "Apply deodorant to clean, dry skin." },
  { id: "fragrance", label: "fragrance", words: ["perfume", "fragrance", "scent", "smell", "body mist", "cologne", "oud"],
    cats: ["Fragrance"], tip: "Spray on pulse points such as the wrists and neck, and don't rub them together." },
  { id: "cleanse", label: "cleansers", words: ["cleanse", "face wash", "wash my face", "cleanser"], cats: ["Cleanser"],
    tip: "Cleanse morning and night with lukewarm water, and pat your face dry." },
  { id: "toner", label: "toners", words: ["toner"], cats: ["Toner"], tip: "Apply toner after cleansing, before your serum." },
  { id: "serum", label: "serums and treatments", words: ["serum", "treatment", "ampoule", "peel"], cats: ["Serum & Treatment"], tip: "Apply serum on clean skin, before moisturiser." },
  { id: "moisturiser", label: "face moisturisers", words: ["face cream", "face moisturiser", "face moisturizer"], cats: ["Face Moisturiser"], tip: "Moisturise morning and night." },
];

const SKIN_TYPES = {
  oily: ["oily", "greasy", "shiny"],
  dry: ["dry", "flaky", "tight"],
  sensitive: ["sensitive", "irritat"],
  combination: ["combination", "combo"],
};

const SEVERE = ["eczema", "psoriasis", "infection", "pus", "bleeding", "rash all", "allergic reaction", "swelling", "cancer", "mole changed"];

export function parseBudget(text) {
  const m = text.match(/(?:under|below|less than|within|max(?:imum)?|budget(?: of| is)?|up to|₦|n)\s*([\d,.]+)\s*(k|thousand)?/i)
    || text.match(/([\d,.]+)\s*(k|thousand)\b/i);
  if (!m) return null;
  let v = parseFloat(m[1].replace(/,/g, ""));
  if (!isFinite(v)) return null;
  if (m[2]) v *= 1000;
  return v >= 500 ? v : null;
}

function productsFor(c, budget) {
  let list = products.filter((p) => (c.cats ? c.cats.includes(p.category) : c.match.test(p.name)));
  if (c.cats && c.match) list = list.filter((p) => c.match.test(p.name));
  if (budget) list = list.filter((p) => p.price <= budget);
  return list;
}

const uniq = (arr) => Array.from(new Map(arr.map((p) => [p.id, p])).values());
const byCat = (cat, budget) => products.filter((p) => p.category === cat && (!budget || p.price <= budget)).sort((a, b) => a.price - b.price);

function routine(budget, type) {
  const skincare = (cat, pref) => {
    const list = byCat(cat, budget);
    if (!list.length) return null;
    if (pref) { const hit = list.find((p) => pref.test(p.name)); if (hit) return hit; }
    return list[Math.min(1, list.length - 1)];
  };
  const prefCleanser = type === "oily" ? /oil control/i : /ceramide foaming/i;
  const steps = [
    ["Morning", "Cleanser", skincare("Cleanser", prefCleanser)],
    ["Morning", "Toner", skincare("Toner", type === "dry" ? /hyaluronic|ceramide/i : /brighten|vitamin c/i)],
    ["Morning", "Sunscreen", skincare("Sun Care")],
    ["Night", "Serum", skincare("Serum & Treatment", type === "sensitive" ? /azelaic|centella/i : /dark spot|brighten/i)],
    ["Night", "Moisturiser", skincare("Face Moisturiser")],
  ].filter((s) => s[2]);
  return steps;
}

export const STARTERS = [
  "Build me a skincare routine",
  "Help with dark spots",
  "I have dry skin",
  "Oily skin and breakouts",
  "Best body lotion for glowing skin",
  "Perfumes under ₦5,000",
];

export function reply(input) {
  const text = input.toLowerCase().trim();
  const budget = parseBudget(text);
  const budgetNote = budget ? ` within ${naira(budget)}` : "";

  if (!text) return { text: "Tell me about your skin and I'll suggest products from our shop.", products: [] };

  if (has(text, SEVERE)) {
    return {
      text: "That sounds like it needs a professional. For severe, painful or worsening skin problems please see a dermatologist or doctor first. Once you have their advice, I'm happy to suggest gentle products to support your skin.",
      products: [],
    };
  }

  if (/^(hi|hello|hey|good (morning|afternoon|evening)|howdy|yo)\b/.test(text) && text.length < 25) {
    return { text: "Hello, I'm Aura, your skincare guide. Tell me your skin type or concern (dark spots, dryness, breakouts, body care) and I'll recommend products from our shop. You can also add a budget, like \"under ₦10,000\".", products: [] };
  }

  if (has(text, ["deliver", "shipping", "ship ", "pickup", "pick up", "wholesale", "bulk", "pay", "payment", "order", "location", "address", "where are you", "open"])) {
    return {
      text: "We take orders on WhatsApp: add items to your cart and check out, and we'll confirm payment and delivery with you in the chat. We're at 19, Allison Str., by Allison Market, off Ikorodu Garage, Lagos. For wholesale prices, message us directly.",
      products: [], whatsapp: true,
    };
  }

  if (has(text, ["thank", "thanks", "thx"])) {
    return { text: "You're welcome. Ask me anything else about your skin, or add your picks to the cart and check out on WhatsApp.", products: [] };
  }

  let type = null;
  for (const [k, words] of Object.entries(SKIN_TYPES)) if (has(text, words)) { type = k; break; }

  if (has(text, ["routine", "regimen", "steps", "full skincare", "skincare plan"])) {
    const steps = routine(budget, type);
    if (!steps.length) return { text: `I couldn't find a full routine${budgetNote}. Try a higher budget or tell me one concern to start with.`, products: [] };
    const lines = steps.map(([when, label, p]) => `${when}: ${label}`).join("\n");
    const total = steps.reduce((s, x) => s + x[2].price, 0);
    return {
      text: `Here's a simple routine${type ? ` for ${type} skin` : ""}${budgetNote}. Morning: cleanse, tone, then sunscreen. Night: cleanse, treat with a serum, then moisturise. Together this comes to about ${naira(total)}.\n\n${lines}\n\nPatch-test new products and introduce them one at a time.`,
      products: steps.map((s) => s[2]),
    };
  }

  const found = CONCERNS.filter((c) => has(text, c.words));
  if (type && !found.length) {
    const c = CONCERNS.find((x) => x.id === (type === "oily" ? "acne" : type === "dry" ? "dry" : type === "sensitive" ? "sensitive" : "dry"));
    found.push(c);
  }

  if (found.length) {
    const main = found.slice(0, 2);
    let picks = uniq(main.flatMap((c) => productsFor(c, budget)));
    picks.sort((a, b) => a.price - b.price);
    picks = picks.slice(0, 5);
    const label = main.map((c) => c.label).join(" and ");
    if (!picks.length) {
      return { text: `I couldn't find ${label} products${budgetNote}. Try a slightly higher budget, or message us on WhatsApp and we'll help you find something.`, products: [], whatsapp: true };
    }
    const tips = main.map((c) => c.tip).filter(Boolean).join(" ");
    return {
      text: `For ${label}${budgetNote}, here are my top picks from our shop. ${tips}`,
      products: picks,
    };
  }

  // A product name or brand mentioned directly
  const direct = products.filter((p) => p.name.toLowerCase().includes(text) || text.split(/\s+/).filter((w) => w.length > 3).some((w) => p.name.toLowerCase().includes(w)));
  if (direct.length && direct.length < 12) {
    return { text: `Here's what I found in our shop${budgetNote}:`, products: direct.filter((p) => !budget || p.price <= budget).slice(0, 5) };
  }

  return {
    text: "I can help with dark spots, dry or oily skin, breakouts, sensitive skin, ageing, sunscreen, body care, deodorants and fragrance. What's your main skin concern? You can also say \"routine\" for a full plan, and add a budget like \"under ₦10,000\".",
    products: [],
  };
}
