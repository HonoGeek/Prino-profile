# Prino profile

Single-page profile built with React and Vite: a 3D rotating ASCII portrait and a website price menu.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

Deploy the `dist/` folder to Netlify, Vercel, Cloudflare Pages or any static host.

## Edit

- `src/data.js`: prices, WhatsApp number, RWF exchange rate, the ASCII portrait and the PRINO wordmark
- `src/App.jsx`: bio text, links, page layout
- `src/Portrait.jsx`: the 3D rotation (speed is `dt * 0.18`, scroll turn is `scrollY * 0.003`)
- `src/styles.css`: colors and layout (dark and light themes are at the top)
