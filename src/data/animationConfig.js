// Reveal-on-scroll settings for every element with class="reveal".
//
// Each entry matches elements by their data-reveal attribute.
//   delay:   seconds to wait once the element enters the viewport
//   origin:  where the element comes from: "left", "right", "bottom" or "none" (fade only).
//            Use { desktop, mobile } to pick a different origin below 768px.

export const defaults = {
  duration: 1,
  distance: 30, // px travelled from the origin
  ease: "expo.out",
  start: "top 85%", // when the element's top reaches 85% of the viewport height
};

export const revealTargets = [
  {
    name: "hero-title",
    delay: 0.3,
    origin: { desktop: "left", mobile: "bottom" },
  },
  {
    name: "hero-cta",
    delay: 0.6,
    origin: { desktop: "left", mobile: "bottom" },
  },
  { name: "section-title", delay: 0.1, origin: "none" },
  { name: "about-image", delay: 0.2, origin: "bottom" },
  {
    name: "about-info",
    delay: 0.4,
    origin: { desktop: "left", mobile: "bottom" },
  },
  {
    name: "project-text",
    delay: 0.1,
    origin: { desktop: "left", mobile: "bottom" },
  },
  {
    name: "project-image",
    delay: 0.3,
    origin: { desktop: "right", mobile: "bottom" },
  },
  { name: "contact", delay: 0.2, origin: "bottom" },
];
