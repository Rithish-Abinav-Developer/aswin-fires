"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

/**
 * Initialises AOS once and refreshes it on every route change.
 * AOS writes classes onto every [data-aos] element, so it must not start until React has finished
 * hydrating the server HTML (otherwise the server/client className diff is a hydration mismatch).
 * Hydration work runs as scheduler tasks, so an idle callback fires only once it is done.
 */
export default function AOSInit() {
  const pathname = usePathname();
  const ready = useRef(false);

  useEffect(() => {
    const start = () => {
      AOS.init({
        duration: 900,
        once: true,
        easing: "ease-out-cubic",
        offset: 100,
        disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
      ready.current = true;
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 250);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Client-side navigations render fresh DOM (no hydration), so a refresh is safe once AOS is running.
    if (!ready.current) return;
    const id = requestAnimationFrame(() => AOS.refreshHard());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
