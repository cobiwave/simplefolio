// Reveal-on-scroll settings. Mark an element with data-reveal="<name>" and
// add <name> to `reveals` below.
//
// Elements inside the same data-reveal-group play as one sequence when the
// group scrolls into view. An element outside any group plays on its own.
//
// Every effect enters from below:
//   "up"       fades in while rising
//   "stagger"  its children rise one after another
//   "words"    each word rises from behind a mask (for headings)
//   "image"    wipes up from the bottom edge while the image settles from a zoom
//
// delay: seconds after the previous element of its group starts. For the first
// element of a group, seconds after the group enters the viewport.

export const motion = {
  duration: 1.2,
  ease: "expo.out", // fast start, long soft landing
  start: "top 75%", // when the group's top reaches 75% of the viewport height
  distance: 24, // px that "up" and "stagger" elements rise
  stagger: {
    words: 0.08, // between words of a "words" reveal
    items: 0.1, // between children of a "stagger" reveal
  },
};

// Smooth wheel scrolling (Lenis). Set to `false` to use the browser's own.
// Off for touch screens and for people who prefer reduced motion.
export const smoothScroll = {
  lerp: 0.1, // share of the remaining distance covered each frame: lower is smoother
  // In-page links (#about, #top): a fixed-length glide that starts and ends soft.
  jump: { duration: 1.4, ease: "power3.inOut" },
};

export const reveals = {
  "hero-title": { effect: "words", delay: 0.2 },
  "hero-cta": { effect: "up", delay: 0.5 },

  "section-label": { effect: "up" },
  "section-intro": { effect: "words", delay: 0.2 },

  "about-image": { effect: "image" },
  "about-text": { effect: "stagger", delay: 0.3 },

  "project-image": { effect: "image" },
  "project-text": { effect: "stagger", delay: 0.3 },

  "contact-cta": { effect: "up", delay: 0.5 },
};
