"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { setLenis } from "@/lib/lenis";

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Site-wide Lenis smooth scrolling. One instance for the app's lifetime (the root layout never
 * remounts); destroyed on unmount and whenever the user switches on "reduce motion".
 * Touch scrolling stays native (syncTouch off), so mobile keeps its own momentum.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis = null;

    const create = () => {
      lenis = new Lenis({
        autoRaf: true,
        duration: 1.15,
        easing: easeOutExpo,
        smoothWheel: true,
        syncTouch: false,
        // honours html scroll-padding-top (fixed header) and each target's scroll-margin-top
        anchors: true,
        stopInertiaOnNavigate: true,
        // nested scroll areas (modal text column, mobile menu, sliders) keep native scrolling
        prevent: (node) => node.closest?.("[role=dialog], [data-lenis-prevent]") != null,
      });
      setLenis(lenis);
    };
    const destroy = () => {
      lenis?.destroy();
      lenis = null;
      setLenis(null);
    };
    const apply = () => {
      if (mq.matches) destroy();
      else if (!lenis) create();
    };

    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      destroy();
    };
  }, []);

  return null;
}
