import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const offsets = {
  left: (d) => ({ x: -d }),
  right: (d) => ({ x: d }),
  bottom: (d) => ({ y: d }),
  none: () => ({}),
};

function resolveOrigin(origin, isDesktop) {
  if (typeof origin === "string") return origin;
  return isDesktop ? origin.desktop : origin.mobile;
}

export default function initScrollAnimations(targets, defaults) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767.98px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    ({ conditions }) => {
      const { isDesktop, reduceMotion } = conditions;

      // No motion: just show everything.
      if (reduceMotion) {
        gsap.set(".reveal", { autoAlpha: 1 });
        return;
      }

      targets.forEach(({ name, delay = 0, origin = "bottom" }) => {
        const offset =
          offsets[resolveOrigin(origin, isDesktop)] ?? offsets.none;

        gsap.utils.toArray(`[data-reveal="${name}"]`).forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            ...offset(defaults.distance),
            duration: defaults.duration,
            ease: defaults.ease,
            delay,
            scrollTrigger: { trigger: el, start: defaults.start, once: true },
          });
        });
      });
    },
  );

  // Fonts and images change the layout after load; recalculate trigger positions.
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
