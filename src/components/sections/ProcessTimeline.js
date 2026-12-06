"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./ProcessTimeline.module.css";

/**
 * "How we work" steps as a horizontal slider: native scroll-snap track (swipe / trackpad / keyboard)
 * with arrow buttons and a progress bar. The track stays inside its container; its scrollbar is hidden.
 */
export default function ProcessTimeline({ steps }) {
  const trackRef = useRef(null);
  const [state, setState] = useState({ atStart: true, atEnd: false, progress: 0 });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const x = Math.abs(el.scrollLeft);
    setState({ atStart: x <= 2, atEnd: x >= max - 2, progress: max > 0 ? x / max : 1 });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // ResizeObserver fires once on observe, which also sets the initial arrow state
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [update]);

  const slide = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width : el.clientWidth * 0.8;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className={styles.slider}>
      <ol ref={trackRef} className={styles.track} tabIndex={0} aria-label="How we work, step by step">
        {steps.map((s, i) => (
          <li key={s.title} className={styles.step} data-aos="fade-up" data-aos-delay={Math.min(i * 100, 600)}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.dot} aria-hidden="true" />
            <h3 className={`h3 ${styles.title}`}>{s.title}</h3>
            <p className={`muted ${styles.text}`}>{s.text}</p>
          </li>
        ))}
      </ol>

      <div className={styles.controls}>
        <div className={styles.bar} aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(state.progress, 0.08)})` }} />
        </div>
        <div className={styles.arrows}>
          <button type="button" onClick={() => slide(-1)} disabled={state.atStart} aria-label="Previous steps">
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => slide(1)} disabled={state.atEnd} aria-label="Next steps">
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
