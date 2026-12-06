"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonRow } from "@/components/ui/Button";
import styles from "./HeroSlider.module.css";

const AUTOPLAY_MS = 6000;
const subscribeMotion = (cb) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Full-screen hero slider (no library): crossfade + Ken Burns, line-by-line headline reveal,
 * 6s autoplay driven by the progress-line animation (so hover pauses both), arrows, swipe, keys.
 */
export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const [moved, setMoved] = useState(false); // after the first change, drop the preloader offset
  const reduced = useSyncExternalStore(subscribeMotion, getReduced, () => false);
  const touch = useRef(null);
  const total = slides.length;

  const go = useCallback(
    (i) => {
      setMoved(true);
      setIndex((i + total) % total);
    },
    [total]
  );
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touch.current = null;
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  return (
    <section
      className={`${styles.hero} grain on-dark`}
      style={moved ? { "--pl": "0s" } : undefined}
      aria-roledescription="carousel"
      aria-label="Highlights"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
    >
      {slides.map((s, i) => {
        const active = i === index;
        const Heading = i === 0 ? "h1" : "h2";
        return (
          <div
            key={s.image}
            className={`${styles.slide} ${active ? styles.active : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
            aria-hidden={!active}
            inert={!active}
          >
            <div className={styles.media}>
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="100vw"
                quality={75}
                className={styles.img}
                preload={i === 0}
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className={styles.shade} />
              <div className="tint" />
            </div>
            <div className={`container ${styles.content}`}>
              <p className={`eyebrow ${styles.eyebrow}`}>{s.eyebrow}</p>
              <Heading className={`h-hero ${styles.headline}`}>
                {s.headline.map((line, l) => (
                  <span key={line} className={styles.line}>
                    <span style={{ "--d": `${0.25 + l * 0.12}s` }} className={l === s.accentLine ? "accent" : ""}>
                      {line}
                    </span>
                  </span>
                ))}
              </Heading>
              <div className={styles.lower}>
                <p className={`lead ${styles.text}`}>{s.text}</p>
                <ButtonRow buttons={s.buttons} first="primary" rest="light" className={styles.ctas} />
              </div>
            </div>
          </div>
        );
      })}

      <div className={`container ${styles.controls}`}>
        <div className={styles.counter} aria-live="polite">
          <span className={styles.current}>{String(index + 1).padStart(2, "0")}</span>
          <span className={styles.sep}>/</span>
          <span>{String(total).padStart(2, "0")}</span>
        </div>
        <div className={styles.progress}>
          {slides.map((s, i) => (
            <button key={s.image} type="button" className={styles.track} onClick={() => go(i)} aria-label={`Go to slide ${i + 1}`} aria-current={i === index}>
              <span
                key={i === index ? `on-${index}` : "off"}
                className={`${styles.fill} ${i === index ? styles.running : ""} ${i < index ? styles.done : ""}`}
                style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                onAnimationEnd={i === index && !reduced ? next : undefined}
              />
            </button>
          ))}
        </div>
        <div className={styles.arrows}>
          <button type="button" onClick={prev} aria-label="Previous slide">
            <ArrowLeft size={20} />
          </button>
          <button type="button" onClick={next} aria-label="Next slide">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <a href="#after-hero" className={styles.scroll} aria-label="Scroll to content">
        <span>Scroll</span>
        <span className={styles.scrollLine} />
      </a>
    </section>
  );
}
