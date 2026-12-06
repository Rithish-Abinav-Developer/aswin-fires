// Shared handle to the page's Lenis instance (created by <SmoothScroll />). Everything here falls
// back to native scrolling when Lenis is off (reduced motion) or not mounted yet.
let instance = null;

export const setLenis = (lenis) => {
  instance = lenis;
};
export const getLenis = () => instance;

/** Freeze page scrolling while an overlay (modal, mobile menu) is open. */
export const pauseScroll = () => instance?.stop();
export const resumeScroll = () => instance?.start();

/**
 * Scroll to a pixel offset, element or selector. Element targets respect the root
 * scroll-padding-top (fixed header) and their own scroll-margin-top, with or without Lenis.
 */
export function scrollToTarget(target, { immediate = false } = {}) {
  if (instance) {
    instance.scrollTo(target, { immediate, force: true });
    return;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = immediate || reduced ? "instant" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior, block: "start" });
}
