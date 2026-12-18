# Simplefolio

One-page developer portfolio template. Static site: Vite 8 + Tailwind CSS 4 + GSAP 3 (ScrollTrigger) + Lenis (smooth scroll), vanilla JS, no framework. Deployed on Netlify. Many people fork it, so the code must stay simple to read and edit by hand.

## Commands

- `pnpm run dev`: dev server at http://localhost:5173
- `pnpm run build`: production build into `dist/`
- `pnpm run preview`: serve `dist/` at http://localhost:4173
- `pnpm run format`: Prettier, including Tailwind class sorting. CI runs `prettier --check .` and fails on unformatted files.

Node 24 (`.nvmrc`, pinned in `package.json` `engines`) and pnpm (version pinned in `package.json` `packageManager`; `pnpm-lock.yaml` is the lockfile). Netlify reads `.nvmrc` and `netlify.toml`, so changing the Node version or output folder affects deploys.

## Structure

- `index.html` (repo root): all page content. Users edit it following the `Todo` comments and the README; keep those comments.
- `src/styles.css`: the only stylesheet. `@theme` tokens (colors, fonts, fluid type scale `text-caption`/`text-heading`/`text-display`), the `link-underline` utility, base styles, and button components (`.btn`, `.btn-brand` on light backgrounds, `.btn-light` on dark ones).
- `src/main.js`: entry point.
- `src/data/animationConfig.js`: shared motion settings (`motion`: duration, ease, stagger, trigger start), per-element reveal settings (`reveals`), keyed by `data-reveal`, and Lenis options (`smoothScroll`, or `false` to turn it off).
- `src/scripts/scrollAnimations.js`: GSAP ScrollTrigger + SplitText reveals (one timeline per `data-reveal-group`) and Lenis smooth scroll, driven by GSAP's ticker. In-page `#id` links glide via `lenis.scrollTo` and then focus their target.
- `src/assets/`: images referenced from HTML as `/src/assets/...`, so Vite hashes them. `avatar-placeholder.svg` (4:5) and `project-placeholder.svg` (16:10) are the template's placeholders.
- `public/`: files linked with `<a href>` (e.g. `/assets/resume.pdf`). Vite does not process `<a href>`, so these must live here.

## Conventions

- Style with Tailwind utilities in `index.html` first. Add to `src/styles.css` only what utilities cannot express cleanly (pseudo-elements, multi-part components).
- No Sass/SCSS and no other CSS files. Colors and fonts come only from `@theme` tokens (`bg-paper`, `text-ink`, `text-muted`...): no hard-coded hex values in HTML.
- Tailwind v4 syntax: CSS-first config, no `tailwind.config.js`; `bg-linear-*` gradients; arbitrary properties like `lg:[clip-path:...]`.
- Layout is mobile-first, on a 12-column grid from `lg:` up. Sections share the same pattern: a small `(0N) Label` `<h2>` in the first 3 columns and a `text-heading` statement in the other 9. Images are square-cornered; buttons are pills. Dark sections (`#contact`, footer) carry `on-dark` so focus rings switch to light.
- Animations: mark elements with `data-reveal="<name>"` and add `<name>` to `reveals` in `animationConfig.js` with an `effect` (`up`, `stagger`, `words`, `image`) and a `delay`. Everything enters from below. Elements inside one `data-reveal-group` play as one timeline when the group reaches `motion.start`; `delay` is relative to the previous element's start. Don't call GSAP from elsewhere. `.js [data-reveal]` starts hidden (the class `js` is set by an inline script in `<head>`); GSAP reveals with `autoAlpha`. Animations start after `document.fonts.ready` so SplitText splits at the final font.
- Always respect `prefers-reduced-motion`: the reveal code shows everything at once and Lenis is not started. Touch screens keep native scroll. Boxes with their own scroll need `data-lenis-prevent`.
- Accessibility: keep visible `:focus-visible` styles, `aria-label` on icon-only links, `alt` text and `width`/`height` on images.
- Icons are inline SVGs (Font Awesome Free, CC BY 4.0; keep the attribution comment in the footer).

## Verifying a change

1. `pnpm run build` passes with no warnings, and `pnpm exec prettier --check .` passes.
2. `pnpm run preview` and check the page in a browser at ~390px, ~820px and ~1280px wide: every section shows, reveals fire once on scroll, `/assets/resume.pdf` opens, no console errors.
