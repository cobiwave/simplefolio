# Simplefolio

One-page developer portfolio template. Static site: Vite 8 + Tailwind CSS 4 + GSAP 3 (ScrollTrigger), vanilla JS, no framework. Deployed on Netlify. Many people fork it, so the code must stay simple to read and edit by hand.

## Commands

- `npm run dev`: dev server at http://localhost:5173
- `npm run build`: production build into `dist/`
- `npm run preview`: serve `dist/` at http://localhost:4173
- `npm run format`: Prettier, including Tailwind class sorting. CI runs `prettier --check .` and fails on unformatted files.

Node 22+ (`.nvmrc`). Netlify reads `.nvmrc` and `netlify.toml`, so changing the Node version or output folder affects deploys.

## Structure

- `index.html` (repo root): all page content. Users edit it following the `Todo` comments and the README; keep those comments.
- `src/styles.css`: the only stylesheet. `@theme` tokens (colors, font), `@utility` helpers (`bg-brand`, `text-gradient`), base styles, and button components (`.btn`, `.btn-brand`, `.btn-light`).
- `src/main.js`: entry point.
- `src/data/animationConfig.js`: reveal animation settings, keyed by `data-reveal`.
- `src/scripts/scrollAnimations.js`: GSAP ScrollTrigger reveals. `src/scripts/tiltAnimation.js`: vanilla-tilt.
- `src/assets/`: images referenced from HTML as `/src/assets/...`, so Vite hashes them.
- `public/`: files linked with `<a href>` (e.g. `/assets/resume.pdf`). Vite does not process `<a href>`, so these must live here.

## Conventions

- Style with Tailwind utilities in `index.html` first. Add to `src/styles.css` only what utilities cannot express cleanly (pseudo-elements, multi-part components).
- No Sass/SCSS and no other CSS files. Colors and fonts come only from `@theme` tokens (`text-primary`, `bg-night`...): no hard-coded hex values in HTML.
- Tailwind v4 syntax: CSS-first config, no `tailwind.config.js`; `bg-linear-*` gradients; arbitrary properties like `lg:[clip-path:...]`.
- Layout is mobile-first. The diagonal section cuts (`clip-path`) and overlapping negative margins on `#about`, `#projects` and `#contact` apply from `lg:` up and depend on each other: change them together.
- Animations: mark elements with `class="reveal" data-reveal="<name>"` and add `<name>` to `animationConfig.js`. Don't call GSAP from elsewhere. `.js .reveal` starts hidden (the class `js` is set by an inline script in `<head>`); GSAP reveals with `autoAlpha`.
- Always respect `prefers-reduced-motion`: the reveal code shows everything at once, and tilt is skipped.
- Accessibility: keep visible `:focus-visible` styles, `aria-label` on icon-only links, `alt` text and `width`/`height` on images.
- Icons are inline SVGs (Font Awesome Free, CC BY 4.0; keep the attribution comment in the footer).

## Verifying a change

1. `npm run build` passes with no warnings, and `npx prettier --check .` passes.
2. `npm run preview` and check the page in a browser at ~390px, ~820px and ~1280px wide: every section shows, reveals fire once on scroll, tilt works on project images, `/assets/resume.pdf` opens, no console errors.
