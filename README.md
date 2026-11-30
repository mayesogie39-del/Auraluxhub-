# Aura Luxe Hub

A redesigned storefront for Aura Luxe Hub (skincare, body care and fragrance, Lagos).
Built with React, Vite and Tailwind CSS. Orders and reviews go to WhatsApp.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
```

## Edit things

- Products and prices: `src/data/products.js`
- WhatsApp number and address: `src/lib/whatsapp.js`
- Colours (green main, red for prices): `src/index.css`
- Home banners: `src/pages/Home.jsx`
- Pages: Home, Shop, Product, Cart, Reviews, Contact (`src/pages`)

## Deploy

Netlify: build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
