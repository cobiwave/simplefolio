import initScrollAnimations from "./scripts/scrollAnimations";
import initTiltAnimation from "./scripts/tiltAnimation";
import { revealTargets, defaults } from "./data/animationConfig";

initScrollAnimations(revealTargets, defaults);
initTiltAnimation();
