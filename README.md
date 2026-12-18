# Simplefolio ⚡️ [![GitHub](https://img.shields.io/github/license/cobiwave/simplefolio?color=blue)](https://github.com/cobiwave/simplefolio/blob/master/LICENSE.md) ![GitHub stars](https://img.shields.io/github/stars/cobiwave/simplefolio) ![GitHub forks](https://img.shields.io/github/forks/cobiwave/simplefolio)

## A minimal portfolio template for Developers!

<h2 align="center">
  <img src="https://github.com/cobiwave/simplefolio/blob/master/examples/example.gif" alt="Simplefolio" width="600px" />
  <br>
</h2>

To view the demo: **[click here](https://the-simplefolio.netlify.app/)**

## Features

⚡️ Editorial one-page design in black and white\
⚡️ Scroll animations with GSAP: every element rises into view, in sequence\
⚡️ Styled with Tailwind CSS v4: no Sass, no config file\
⚡️ Fully responsive, from phones to large screens\
⚡️ Accessible: keyboard focus styles, image `alt` text, reduced-motion support\
⚡️ Built with Vite: instant reload while you edit, small production build\
⚡️ No framework: plain HTML, CSS and JavaScript you can read and change

## Why do you need a portfolio? ☝️

- Professional way to showcase your work
- Increases your visibility and online presence
- Shows you're more than just a resume

---

## Getting Started 🚀

### Prerequisites 📋

Install these on your computer first:

- [Git](https://git-scm.com), to download the project.
- [Node.js](https://nodejs.org/en/download/) 24. The exact version is in the `.nvmrc` file. If you use [nvm](https://github.com/nvm-sh/nvm), run `nvm install` and then `nvm use` inside the project folder to switch to it.
- [pnpm](https://pnpm.io/installation). The version is in the `packageManager` field of `package.json`; with Node's Corepack you can run `corepack enable` to get it automatically.

To check that they are installed, run `git --version`, `node --version` and `pnpm --version` in your terminal.

### Installation 🔧

1. Get your own copy of the code. Either click **Fork** on [GitHub](https://github.com/cobiwave/simplefolio) and clone your fork, or clone this repository and disconnect it from the original:

   ```bash
   git clone https://github.com/cobiwave/simplefolio
   cd simplefolio
   git remote remove origin
   ```

2. Install the dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser. Every time you save a file, the page reloads with your changes.

### Commands

| Command            | What it does                                                |
| ------------------ | ----------------------------------------------------------- |
| `pnpm run dev`     | Start the development server at `http://localhost:5173`     |
| `pnpm run build`   | Build the final site into the `dist/` folder                |
| `pnpm run preview` | Serve the `dist/` folder at `http://localhost:4173` to test |
| `pnpm run format`  | Format every file with Prettier                             |

---

## Project Structure 📁

```
index.html                  # All the content of your portfolio: edit this first
public/
└── assets/resume.pdf       # Your resume (files opened with a link go in public/)
src/
├── assets/                 # Images: your photo, project screenshots, favicon
├── styles.css              # Colors, fonts, text sizes and button styles
├── main.js                 # Entry point: starts the animations
├── data/animationConfig.js # Which elements animate, and how
└── scripts/                # The animation code (GSAP)
```

Most of your work happens in `index.html`. Look for the `Todo` comments: each one marks something to replace with your own information.

---

## Make It Yours ✏️

### Step 1 - Content

Open `index.html`. The page has 5 sections, in this order:

#### (1) Hero

The first screen. Replace `Your Name` with your name and `the Unknown Developer` with your title.

```html
<h1 class="..." data-reveal="hero-title">
  Hi, my name is Your Name
  <br />
  I'm the Unknown Developer.
</h1>
<p data-reveal="hero-cta">
  <a class="btn btn-brand text-lg" href="#about">Know more</a>
</p>
```

#### (2) About

- Replace the big sentence under "About me" with one sentence that sums you up.
- Write about yourself in the two `<p>` tags next to the photo. Two or three short paragraphs work best.
- Replace the photo (see [Images](#images) below).
- Replace `public/assets/resume.pdf` with your resume, keeping the same name. The "View Resume" button already links to it.

```html
<img
  class="aspect-4/5 w-full object-cover"
  src="/src/assets/avatar-placeholder.svg"
  alt="Profile picture"
  width="1200"
  height="1500"
  loading="lazy"
/>
```

#### (3) Projects

Each project is one `<article>`. To add a project, copy a whole `<article>` (from `<!-- Notice -->` to `<!-- /END Project -->`) and paste it below. To remove one, delete it.

In each project, change:

- The year, the title in the `<h3>` and the description in the `<p>`.
- The tools you used, one per `<li>`.
- The `href` of "See Live" (your live site) and "Source Code" (your repository). The image links to your live site too, so change its `href` as well.
- The screenshot (see [Images](#images) below) and its `alt` text.

```html
<article class="..." data-reveal-group>
  <a class="..." href="#!" target="_blank" data-reveal="project-image">
    <img src="/src/assets/project-placeholder.svg" alt="..." ... />
  </a>
  <div class="..." data-reveal="project-text">
    <p class="...">2026</p>
    <h3 class="...">Project Title</h3>
    <p class="text-muted">Describe the project...</p>
    <ul class="...">
      <li>HTML</li>
      <li>Tailwind CSS</li>
    </ul>
    <div class="...">
      <a class="btn btn-brand" href="#!" target="_blank">See Live</a>
      <a class="link-underline ..." href="#!" target="_blank">Source Code</a>
    </div>
  </div>
</article>
```

Tip for the description: be specific. Say what the project does, what you built, which tools you used and what you learned, in about 280 characters.

#### (4) Contact

Write your call to action in the big `<p>`, and put your email address in the button's `href`. Keep the `mailto:` at the start, so the button opens the visitor's email app.

```html
<p class="text-heading ..." data-reveal="section-intro">
  [Put your call to action here]
</p>
<p class="..." data-reveal="contact-cta">
  <a class="btn btn-light text-lg" href="mailto:example@email.com"
    >Call to Action</a
  >
</p>
```

#### (5) Footer

Put your profile URLs in the `href` of each social link. To add another network, copy an `<li>`, change its `aria-label` (screen readers read it out loud), and replace the `<svg>` with the icon you want from [Font Awesome](https://fontawesome.com/search?o=r&ic=free&s=brands) or [Simple Icons](https://simpleicons.org/). Keep `fill="currentColor"` so the icon takes the text color.

```html
<li>
  <a class="..." href="#!" target="_blank" aria-label="GitHub">
    <svg
      class="size-5"
      viewBox="0 0 512 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="..." />
    </svg>
  </a>
</li>
```

Once you finish, delete the "Fork" and "Star" GitHub buttons at the bottom of the footer, and the `buttons.github.io` script in the `<head>`. Both are marked with a `Todo`.

#### Page title and SEO

At the top of `index.html`, inside `<head>`, change the `<title>`, the `keywords` and the `description`. They are what people see in the browser tab and in search results.

### Images

Put your images in `src/assets/` and point the `src` of each `<img>` to them, for example `/src/assets/me.jpg`. Vite optimizes everything in that folder when you build.

| Image              | Ratio          | Recommended size                          |
| ------------------ | -------------- | ----------------------------------------- |
| Your photo         | 4:5 (portrait) | 1200 × 1500 px                            |
| Project screenshot | 16:10          | 1600 × 1000 px, or 2880 × 1800 for retina |

- Images with a different ratio are cropped to fit, so crop them yourself to choose what stays.
- Update the `width` and `height` attributes to your image's real size. The browser uses them to reserve space, so the page doesn't jump while images load.
- Prefer `.webp` or `.jpg` and keep each image under ~300 KB. [Squoosh](https://squoosh.app/) compresses and converts images for free.
- Write an `alt` that describes the image, for people who use screen readers.
- Until you have your own images, the template shows gray placeholders with the expected ratio.

### Step 2 - Styles

Colors, fonts and text sizes live in the `@theme` block at the top of `src/styles.css`:

```css
@theme {
  --color-paper: #f4f4f1; /* page background */
  --color-ink: #111111; /* text, dark sections */
  --color-muted: #6e6e6a; /* secondary text */
  --color-line: #d6d6d0; /* dividers */
  --color-placeholder: #e3e3de; /* behind images while they load */

  --font-sans: "Inter Tight", ui-sans-serif, system-ui, sans-serif;
  ...
}
```

- **Colors:** change the hex values. Each `--color-*` becomes a Tailwind class: `--color-ink` gives you `text-ink`, `bg-ink`, `border-ink`...
- **Fonts:** pick a font on [Google Fonts](https://fonts.google.com/), replace the font name in `--font-sans`, and replace the Google Fonts `<link>` in the `<head>` of `index.html` with the one Google gives you.
- **Text sizes:** `text-caption`, `text-heading` and `text-display` grow with the screen width. Change their `clamp(min, preferred, max)` values to make them smaller or bigger.

Everything else is styled with [Tailwind CSS](https://tailwindcss.com/docs) classes directly in `index.html`. For example, `md:text-left` means "align left from medium screens up".

### Step 3 - Animations (optional)

When you scroll, elements rise into view one after another, using [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). An element animates when it has a `data-reveal` attribute; its value is a name defined in `src/data/animationConfig.js`:

```js
export const reveals = {
  "project-image": { effect: "image" },
  "project-text": { effect: "stagger", delay: 0.3 },
  ...
};
```

- **`effect`** is how the element comes in:
  - `up`: fades in while rising.
  - `stagger`: its children rise one after another.
  - `words`: each word rises from behind a mask (for big titles).
  - `image`: the image is revealed from the bottom up while it zooms out slightly.
- **`delay`** is in seconds. Elements inside the same `data-reveal-group` play as one sequence when the group scrolls into view, and `delay` counts from the moment the previous one started. Above, a project's text starts 0.3 seconds after its image.

To animate a new element, add `data-reveal="your-name"` to it in `index.html` and add `"your-name": { effect: "up" }` to `reveals`. The `motion` object in the same file sets the speed, easing and spacing shared by all animations.

Visitors who turn on "reduce motion" in their system settings see all the content right away, without animations.

---

## Deployment 📦

Once your portfolio is ready, put it online.

### Netlify (recommended)

1. Push your project to a GitHub repository.
2. Sign in to [Netlify](https://www.netlify.com/), click **Add new site → Import an existing project** and choose your repository.
3. Click **Deploy**. Netlify reads the build settings from `netlify.toml` (`pnpm run build`, publishing `dist/`) and the Node version from `.nvmrc`, so there is nothing to configure.

Every time you push to your main branch, Netlify publishes the new version.

### Any other host

Run `pnpm run build` and upload the contents of the `dist/` folder to any static host (GitHub Pages, Vercel, Cloudflare Pages, an S3 bucket...). Run `pnpm run preview` first to check the final site locally.

### About the included GitHub Actions workflow

`.github/workflows/ci.yml` installs the dependencies with pnpm, checks the formatting with Prettier and builds the site on every push to `main` and on every pull request. It does not deploy anything: Netlify (or your host) publishes the site. If you rename your main branch, update `branches` in that file.

---

## Technologies Used 🛠️

- [Vite](https://vite.dev/): build tool and development server
- [Tailwind CSS v4](https://tailwindcss.com/): utility-first CSS framework
- [GSAP](https://gsap.com/) with ScrollTrigger and SplitText: scroll animations
- [Inter Tight](https://fonts.google.com/specimen/Inter+Tight): font, from Google Fonts
- [Font Awesome Free](https://fontawesome.com/): social icons (CC BY 4.0)
- [Prettier](https://prettier.io/): code formatting

## Other Versions 👥

- [Gatsby Simplefolio](https://github.com/cobiwave/gatsby-simplefolio) by [Jacobo Martinez](https://github.com/cobiwave)
- [Ember.js Simplefolio](https://github.com/sernadesigns/simplefolio-ember) by [Michael Serna](https://github.com/sernadesigns)

## Author

- **Jacobo Martinez** - [https://github.com/cobiwave](https://github.com/cobiwave)

## Status

[![Netlify Status](https://api.netlify.com/api/v1/badges/3a029bfd-575c-41e5-8249-c864d482c2e5/deploy-status)](https://app.netlify.com/sites/the-simplefolio/deploys)

## License 📄

This project is licensed under the MIT License. See the [LICENSE.md](LICENSE.md) file for details.

## Acknowledgments 🎁

I was motivated to create this project because I wanted to contribute on something useful for the dev community, thanks to [ZTM Community](https://github.com/zero-to-mastery) and [Andrei](https://github.com/aneagoie).
