import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Words start this far below their mask (% of their height). Over 100 so the
// glyphs don't peek out through the mask's bottom padding (.split-word-mask).
const MASK_OFFSET = 120;

// Each effect adds one element's animation to its group's timeline.
// Wrappers whose children do the moving are made visible right after their
// children get their hidden start state, so nothing flashes.
function createEffects(motion) {
  return {
    up(tl, el, position) {
      tl.from(el, { autoAlpha: 0, y: motion.distance }, position);
    },

    stagger(tl, el, position) {
      tl.from(
        el.children,
        { autoAlpha: 0, y: motion.distance, stagger: motion.stagger.items },
        position,
      );
      gsap.set(el, { autoAlpha: 1 });
    },

    words(tl, el, position) {
      const split = SplitText.create(el, {
        type: "words",
        mask: "words",
        wordsClass: "split-word",
      });
      tl.from(
        split.words,
        { yPercent: MASK_OFFSET, stagger: motion.stagger.words },
        position,
      );
      gsap.set(el, { autoAlpha: 1 });
    },

    image(tl, el, position) {
      tl.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" },
        position,
      );
      const img = el.querySelector("img");
      if (img) tl.from(img, { scale: 1.2, clearProps: "transform" }, "<");
      gsap.set(el, { autoAlpha: 1 });
    },
  };
}

// Smooth wheel scrolling on top of the native scroll (sticky, scrollbar and
// find-in-page keep working). Touch screens keep their native scroll.
// Lenis runs on GSAP's ticker, so there is one animation loop for both.
// Returns a cleanup function.
function initSmoothScroll({ jump, ...options }) {
  const lenis = new Lenis(options);
  const jumpEase = gsap.parseEase(jump.ease);
  const raf = (time) => lenis.raf(time * 1000);

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0); // no jump after a slow frame

  // In-page links (href="#about") glide to their target, then move focus to it
  // like a native jump would. "#!" placeholders are left alone.
  function onClick(event) {
    const link = event.target.closest('a[href^="#"]');
    const id = link?.getAttribute("href").slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    history.pushState(null, "", `#${id}`);
    lenis.scrollTo(target, {
      duration: jump.duration,
      easing: jumpEase,
      onComplete: () => {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      },
    });
  }
  document.addEventListener("click", onClick);

  return () => {
    document.removeEventListener("click", onClick);
    gsap.ticker.remove(raf);
    gsap.ticker.lagSmoothing(500, 33); // GSAP's default
    lenis.destroy();
  };
}

// Groups elements by their closest data-reveal-group (or by themselves).
function groupByTrigger(elements) {
  const groups = new Map();
  for (const el of elements) {
    const trigger = el.closest("[data-reveal-group]") ?? el;
    if (!groups.has(trigger)) groups.set(trigger, []);
    groups.get(trigger).push(el);
  }
  return groups;
}

export default function initScrollAnimations(reveals, motion, smoothScroll) {
  const effects = createEffects(motion);
  const mm = gsap.matchMedia();

  // No motion: just show everything.
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set("[data-reveal]", { autoAlpha: 1 });
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const stopSmoothScroll = smoothScroll && initSmoothScroll(smoothScroll);

    const elements = gsap.utils.toArray("[data-reveal]");

    for (const [trigger, group] of groupByTrigger(elements)) {
      const tl = gsap.timeline({
        defaults: { duration: motion.duration, ease: motion.ease },
        scrollTrigger: { trigger, start: motion.start, once: true },
      });

      group.forEach((el, i) => {
        const name = el.dataset.reveal;
        const settings = reveals[name];
        if (!settings) console.warn(`animationConfig.js has no "${name}"`);
        const { effect = "up", delay = 0 } = settings ?? {};

        // The first element waits `delay` from the start of the timeline; the
        // others, `delay` after the previous element started.
        const position = i === 0 ? delay : `<${delay}`;
        effects[effect](tl, el, position);
      });
    }

    return () => stopSmoothScroll?.();
  });

  // Fonts and images change the layout after load; recalculate trigger positions.
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
