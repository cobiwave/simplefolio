# Simplefolio ⚡️ [![GitHub](https://img.shields.io/github/license/cobiwave/simplefolio?color=blue)](https://github.com/cobiwave/simplefolio/blob/master/LICENSE.md) ![GitHub stars](https://img.shields.io/github/stars/cobiwave/simplefolio) ![GitHub forks](https://img.shields.io/github/forks/cobiwave/simplefolio)

## A minimal portfolio template for Developers!

<h2 align="center">
  <img src="https://github.com/cobiwave/gatsby-simplefolio/blob/master/examples/example.gif" alt="Simplefolio" width="600px" />
  <br>
</h2>

## Features

⚡️ Modern UI design + scroll reveal animations with GSAP\
⚡️ One page layout\
⚡️ Styled with Tailwind CSS v4, no Sass needed\
⚡️ Fully responsive and accessible (keyboard focus, reduced motion)\
⚡️ Valid HTML5 & CSS3\
⚡️ Built with Vite\
⚡️ Well organized documentation

To view the demo: **[click here](https://the-simplefolio.netlify.app/)**

---

## Why do you need a portfolio? ☝️

- Professional way to showcase your work
- Increases your visibility and online presence
- Shows you’re more than just a resume

## Getting Started 🚀

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes. See deployment for notes on how to deploy the project on a live system.

### Prerequisites 📋

You'll need [Git](https://git-scm.com) and [Node.js](https://nodejs.org/en/download/) 22 or higher (which comes with [npm](http://npmjs.com)) installed on your computer. If you use [nvm](https://github.com/nvm-sh/nvm), run `nvm use` to switch to the version in `.nvmrc`.

---

## How To Use 🔧

From your command line, first clone Simplefolio:

```bash
# Clone the repository
$ git clone https://github.com/cobiwave/simplefolio

# Move into the repository
$ cd simplefolio

# Remove the current origin repository
$ git remote remove origin
```

Then install the dependencies and start the development server:

```bash
# Install dependencies
$ npm install

# Start the development server
$ npm run dev
```

Once your server has started, go to `http://localhost:5173/` to see the portfolio locally. Changes to the HTML, CSS and JS reload instantly.

Other commands:

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the development server                   |
| `npm run build`   | Build the production site into `dist/`         |
| `npm run preview` | Serve the production build locally to check it |
| `npm run format`  | Format all files with Prettier                 |

<h2 align="center">
  <img src="https://github.com/cobiwave/gatsby-simplefolio/blob/master/examples/example.png" alt="Simplefolio" width="100%">
</h2>

---

## Project structure

```
index.html                  # All the content of your portfolio
public/assets/resume.pdf    # Your resume (files linked with <a> go in public/)
src/
├── assets/                 # Images: profile picture, project screenshots, favicon
├── styles.css              # Tailwind import, theme colors and fonts, button styles
├── main.js                 # Entry point
├── data/animationConfig.js # Which elements animate on scroll, and how
└── scripts/                # Scroll animations (GSAP) and tilt effect
```

## Template Instructions:

### Step 1 - STRUCTURE

Open `index.html` and put your information. Look for the `Todo` comments. There are 5 sections:

### (1) Hero Section

- In the `<h1>`, put your custom portfolio title. The `text-gradient` class paints text with the theme gradient.
- In the `<a>`, put your custom button label.

```html
<h1 class="reveal ..." data-reveal="hero-title">
  Hi, my name is <span class="text-gradient">Your Name</span>
  <br />
  I'm the Unknown Developer.
</h1>
<p class="reveal" data-reveal="hero-cta">
  <a class="btn btn-brand ..." href="#about">Know more</a>
</p>
```

### (2) About Section

- In the `<img>`, set `src` to your profile picture. Put the picture inside `src/assets/` and reference it as `/src/assets/your-picture.jpg`.
- In the `<p>` tags, write about yourself. Two paragraphs work best, three at most.
- Put your resume at `public/assets/resume.pdf`. The "View Resume" button already links to `/assets/resume.pdf`.

```html
<img
  class="w-full max-w-xs rounded-2xl ..."
  src="/src/assets/profile.jpg"
  alt="Profile picture"
/>
...
<p class="mb-4 max-w-prose text-lg leading-relaxed">
  This is where you can describe about yourself...
</p>
...
<a class="btn btn-light" href="/assets/resume.pdf" target="_blank">
  View Resume
</a>
```

### (3) Projects Section

- Each project is an `<article>`. Copy one to add a project, delete one to remove it.
- In the `<h3>`, put your project title, and in the `<p>`, its description.
- In the "See Live" `<a>`, put your project URL. In the "Source Code" `<a>`, put your repository URL.
- In the image `<a>`, put your project URL again, and set the `<img>` `src` to your screenshot inside `src/assets/`. Recommended size: 1366 x 767.

```html
<article class="grid items-center gap-10 lg:grid-cols-12">
  <div class="reveal text-left lg:col-span-5" data-reveal="project-text">
    <h3 class="...">Project Title</h3>
    <p class="...">Describe the project...</p>
    <div class="flex flex-wrap items-center gap-4">
      <a class="btn btn-brand" href="#!" target="_blank">See Live</a>
      <a class="..." href="#!" target="_blank">Source Code</a>
    </div>
  </div>
  <div class="reveal lg:col-span-7" data-reveal="project-image">
    <a class="block rounded-2xl" href="#!" target="_blank">
      <div
        class="js-tilt ..."
        data-tilt
        data-tilt-max="4"
        data-tilt-glare="true"
      >
        <img class="block w-full" src="/src/assets/project.jpg" alt="..." />
      </div>
    </a>
  </div>
</article>
```

### (4) Contact Section

- In the `<p>`, write a call-to-action message.
- In the `<a>`, put your email address in `href` (keep the `mailto:` prefix).

```html
<div class="reveal" data-reveal="contact">
  <p class="...">[Put your call to action here]</p>
  <a class="btn btn-light ..." href="mailto:example@email.com"
    >Call to Action</a
  >
</div>
```

### (5) Footer Section

- Put your social media URLs in the `href` of each `<a>` inside the `<ul>`.
- Icons are inline SVGs. To add a different network, copy an `<li>`, change its `aria-label`, and replace the `<svg>` with the icon you want, for example from [Font Awesome](https://fontawesome.com/search?o=r&ic=free&s=brands) or [Simple Icons](https://simpleicons.org/). Keep `fill="currentColor"` so it stays white.

```html
<li>
  <a class="..." href="#!" target="_blank" aria-label="GitHub">
    <svg
      class="size-7"
      viewBox="0 0 512 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="..." />
    </svg>
  </a>
</li>
```

### Step 2 - STYLES

Change the color theme of the website (choose 2 colors to create a gradient).

Open `src/styles.css` and change `--color-primary` and `--color-secondary` in the `@theme` block. Every gradient, button and accent uses them. If you want some gradient inspiration, check [UI Gradients](https://uigradients.com/#BrightVault).

```css
@theme {
  --color-primary: #02aab0;
  --color-secondary: #00cdac;
  --color-ink: #272341; /* headings */
  --color-body: #4b4763; /* project descriptions */
  --color-night: #24212f; /* footer */
  ...
}
```

To change the font, update `--font-sans` in the same block and the Google Fonts `<link>` in `index.html`.

Everything else is styled with [Tailwind CSS](https://tailwindcss.com/docs) classes directly in `index.html`.

### Step 3 - ANIMATIONS (optional)

Elements with the `reveal` class fade in when you scroll to them, using [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Their `data-reveal` attribute links them to a setting in `src/data/animationConfig.js`, where you can change the delay and the direction each one comes from:

```js
{ name: "project-image", delay: 0.3, origin: { desktop: "right", mobile: "bottom" } },
```

Visitors who turn on "reduce motion" in their system settings see all content right away, without animations.

---

## Deployment 📦

Once you finish your setup, you need to put your website online!

I highly recommend [Netlify](https://netlify.com) because it is super easy. Import your repository and Netlify reads the build settings from `netlify.toml` (`npm run build`, publishing `dist/`) and the Node version from `.nvmrc`.

Any static host works too: run `npm run build` and upload the `dist/` folder.

## Others versions 👥

[Gatsby Simplefolio](https://github.com/cobiwave/gatsby-simplefolio) by [Jacobo Martinez](https://github.com/cobiwave)\
[Ember.js Simplefolio](https://github.com/sernadesigns/simplefolio-ember) by [Michael Serna](https://github.com/sernadesigns)

## Technologies used 🛠️

- [Vite](https://vite.dev/) - Build tool and dev server
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework
- [GSAP + ScrollTrigger](https://gsap.com/) - Scroll animations
- [Vanilla-tilt.js](https://micku7zu.github.io/vanilla-tilt.js/) - Tilt effect on project images
- [Font Awesome Free](https://fontawesome.com/) - Social icons (CC BY 4.0)

## Authors

- **Jacobo Martinez** - [https://github.com/cobiwave](https://github.com/cobiwave)

## Status

[![Netlify Status](https://api.netlify.com/api/v1/badges/3a029bfd-575c-41e5-8249-c864d482c2e5/deploy-status)](https://app.netlify.com/sites/the-simplefolio/deploys)

## License 📄

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details

## Acknowledgments 🎁

I was motivated to create this project because I wanted to contribute on something useful for the dev community, thanks to [ZTM Community](https://github.com/zero-to-mastery) and [Andrei](https://github.com/aneagoie)
