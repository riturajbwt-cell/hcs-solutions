export const imageTransitionDuration = 960;

export const photoEntrance = {
  opening: "motion-safe:animate-hero-opening",
  forward: "motion-safe:animate-hero-wipe-forward [--hero-image-shift:3%]",
  backward: "motion-safe:animate-hero-wipe-backward [--hero-image-shift:-3%]",
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}
