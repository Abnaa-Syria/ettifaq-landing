# Ettifaq landing page

Marketing site for the Ettifaq app, served at https://ettifaq-kw.com. Arabic-first (RTL), built with React, Vite, Tailwind v4 and Motion.

## Commands

```
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run preview    # serve dist/
npm run lint
```

## Where things live

- `src/content/site.ts`: all copy, section data, store links and contact details. Store links and contacts are `null` until they are provided; a null store link shows "قريباً" and a null contact is hidden.
- `src/sections/`: one file per page section.
- `src/components/`: navbar, footer, phone frame, shared pieces.
- `src/assets/screens/`: real app screens, rendered from the mobile app's golden tests (`mobile/test/goldens/images`) and converted to WebP.
- `index.html`: SEO and link-preview tags (Open Graph, Twitter, JSON-LD).
- `public/og-image.jpg`: the link-preview image (1200×630). To change it, edit `og/og.html`, then run `bash og/render.sh` (needs Chrome and Python with Pillow).
- `deploy/`: nginx config, deploy script and the server guide (`deploy/DEPLOY.md`).
