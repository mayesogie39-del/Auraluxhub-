# Briefing for Claude (read this first)

You are helping the owner of **Aura Luxe Hub**, a skincare shop in Lagos, and the person who asks you for things is **not a developer**.
Explain in plain words, show results, and never leave them with a technical step to do by hand.
Full details are in `docs/HANDOVER.md`. This file is the short version.

## What lives in this repo

| What | Where | Live address |
|---|---|---|
| The shop app (React + Tailwind PWA, 59 products, WhatsApp cart) | `src/`, `site.html`, `data/products.json`, `img/` | https://mayesogie39-del.github.io/Auraluxhub-/ |
| Shop admin (add/edit/delete products) | `src/pages/admin/` | `#/admin` on the shop address |
| MBBS DE students lookup page (Xenia branding) | `students/index.html` (generated) | https://mbbs-de-details.vercel.app |
| Tool that rebuilds the students page from a CSV | `tools/students/` | - |

Short links `aura-luxe-hub.vercel.app` and `mbbs-de-details.vercel.app` are Vercel "forwarders" to the GitHub Pages addresses above. Content never lives on Vercel.

## The golden rules

1. **Always `git pull --ff-only origin main` before you start and before you push.** The admin page commits products straight to `main` at any time.
2. **Never hand-edit the root `index.html`, `assets/`, `icons/`, `ui/`, `sw.js`, `aura.webmanifest`.** They are generated. Edit `src/`, `site.html` and `public/`, then run `npm run publish:pages` and commit the generated files too.
3. **Commands:** `npm ci` (first time), `npm run dev` (preview), `npm run publish:pages` (build + copy to repo root).
4. **GitHub Pages is the host.** After a push it takes 1-3 minutes to go live. Check with a fresh `?x=123` on the address; the CDN caches old answers.
5. **Light mode only.** Burgundy `#7a0f2e` brand, Poppins + Playfair Display, Lucide icons only, **no emojis**, flat design (product cards have no box).
6. The page scrolls inside `#root` (not the window): use `document.getElementById("root")` for scroll code. Images use `relative z-[1]`, so overlays on images need `z-[2]`.
7. Routes are hash routes (`#/shop`, `#/product/p12`, `#/cart`, `#/wishlist`, `#/account`, `#/aura`, `#/reviews`, `#/admin`).
8. When you change the service worker (`public/sw.js`), bump its `VERSION`. When you change an app icon or the manifest, **use new file names**, because phones cache old ones.
9. The user's phones often show stale versions. Tell them to fully close and reopen the app.

## Safety (important)

- **Never** put a GitHub key, password, or any secret in a file, commit, or chat message.
- **Never** commit the students spreadsheet (`*.csv`) or anything with student names, emails or matric numbers in plain text. `.gitignore` already blocks `tools/students/*.csv`.
- Do not buy domains, create paid resources, or delete Vercel projects/repos unless the owner clearly asks.
- Do not rewrite git history or force-push.
- Be honest about what you could not test (anything on a real iPhone/Android, WhatsApp previews).

## Common jobs

- **Update the students list:** `docs/HANDOVER.md` section 6 and `tools/students/README.md`.
- **Add or change a product:** easiest through the admin page; or edit `data/products.json` plus `img/pNN.jpg`, then `npm run publish:pages`.
- **Change wording/design:** edit in `src/`, test with `npm run dev`, publish with `npm run publish:pages`, commit, pull, push.
