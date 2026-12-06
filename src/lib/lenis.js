// Shared handle to the page's Lenis instance (created by <SmoothScroll />). Everything here falls
// back to native scrolling when Lenis is off (reduced motion) or not mounted yet.
let instance = null;

export const setLenis = (lenis) => {
  instance = lenis;
};
export const getLenis = () => instance;

/**
 * Page scroll lock for overlays (modal, mobile drawer). Counted, so nested/overlapping overlays
 * can't unlock each other early. Stops Lenis and locks native scrolling (body overflow propagates
 * to the viewport), compensating for the scrollbar width so the page doesn't shift.
 */
let locks = 0;
let saved = null;
export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  const body = document.body;
  const sbw = window.innerWidth - document.documentElement.clientWidth;
  saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
  body.style.overflow = "hidden";
  if (sbw > 0) body.style.paddingRight = `${sbw}px`;
  instance?.stop();
}
export function unlockScroll() {
  if (locks === 0) return;
  locks -= 1;
  if (locks > 0) return;
  const body = document.body;
  body.style.overflow = saved?.overflow ?? "";
  body.style.paddingRight = saved?.paddingRight ?? "";
  saved = null;
  instance?.start();
}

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
