# Keyblocks Strategy Consulting — React website

React 18 + Vite + React Router version of the Keyblocks website (9 pages, 3D WebGL hero, AI waves, animations, forms).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build & deploy (Hostinger)
```bash
npm run build      # outputs dist/
```
Upload the **contents of `dist/`** to `public_html`. `dist/` already includes:
- `.htaccess` — sends every route (/about, /services …) to the React app
- `form-handler.php` — emails all forms to info@keyblocksstrategy.com (edit `$to` / `$from` at the top)

A ready-built `dist/` is included in this zip, so you can upload it without building.

## Project structure
```
src/
  App.jsx                 routes, page titles/meta, active menu, scroll, starts/stops effects per page
  main.jsx                entry (BrowserRouter + global CSS)
  components/Header.jsx   preloader, header, mega menus, mobile menu
  components/Footer.jsx   footer, WhatsApp + back-to-top buttons
  pages/*.jsx             Home, About, Strategy, Services, Products, Results, Careers, Contact, BookAppointment, NotFound
  data/seo.js             title + meta description per route
  effects/
    lifecycle.js          ties every listener/timer/animation/observer to the current page and cleans up on navigation
    main.js               menus, reveal animations, counters, accordions, tabs, forms, careers modal, newsletter
    homeAI.js             CSS 3D blocks, hero motion, connected hub lines, panels, before/after chart, sliders, globe, cursor
    webgl.js              Three.js hero (3D key blocks + AI particle waves) and CTA wave shader
  styles/style.css        base theme, header, mega menu, footer, forms
  styles/home-ai.css      3D theme and all section styles
public/                   logo, favicon, .htaccess, form-handler.php
```

## Editing content
- Text, images and sections: edit the page files in `src/pages/`. Markup uses the same CSS classes as the static site.
- Menu and footer links: `src/components/Header.jsx` and `Footer.jsx`.
- Page titles / SEO descriptions: `src/data/seo.js`.
- 3D hero blocks on each page: the `data-blocks` attribute on `<canvas id="glHero">` — `[x, y, z, colour, label]` per block
  (colours: `red`, `black`, `white`). The CSS fallback cubes are the `.cube` elements inside `#heroStage`.
- Internal links are plain `<a href="/about">` — App.jsx turns them into client-side navigation automatically.

## Notes
- Three.js is bundled from npm (no CDN). If WebGL is unavailable, pages fall back to CSS 3D blocks and 2D canvas effects.
- Stock photos load from images.unsplash.com — download them into `public/assets/img/` (and update the `src` paths) or replace with Keyblocks photos before launch.
- Fonts: Google Fonts (Bricolage Grotesque, Instrument Serif, DM Sans), linked in `index.html`.
