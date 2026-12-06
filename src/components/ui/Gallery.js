"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Gallery.module.css";

/**
 * Image gallery: main image over a blurred backdrop, thumbnails, arrows, swipe and keyboard arrows.
 * `fill` makes it stretch to its parent's height (used by the two-column project popup).
 */
export default function Gallery({ images, note, fill = false }) {
  const [i, setI] = useState(0);
  const touch = useRef(null);
  const n = images.length;
  const go = (d) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea, select")) return;
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [n]);

  const img = images[i];
  return (
    <div
      className={`${styles.gallery} ${fill ? styles.fill : ""}`}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className={styles.stage}>
        <Image key={`bg-${img.src}`} src={img.src} alt="" fill sizes="10vw" className={styles.blur} />
        <Image key={img.src} src={img.src} alt={img.alt} fill sizes={fill ? "(max-width: 1023px) 100vw, 720px" : "(max-width: 760px) 100vw, 1240px"} className={styles.main} quality={85} />
        {n > 1 && (
          <>
            <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous photo">
              <ChevronLeft size={22} />
            </button>
            <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => go(1)} aria-label="Next photo">
              <ChevronRight size={22} />
            </button>
          </>
        )}
        <p className={styles.caption} aria-live="polite">
          <span>
            {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          {img.alt}
          {note && <em> · {note}</em>}
        </p>
      </div>
      {n > 1 && (
        <ul className={styles.thumbs} aria-label="Photos">
          {images.map((t, k) => (
            <li key={t.src}>
              <button
                type="button"
                className={`${styles.thumb} ${k === i ? styles.on : ""}`}
                onClick={() => setI(k)}
                aria-label={`Show photo ${k + 1}: ${t.alt}`}
                aria-current={k === i}
              >
                <Image src={t.src} alt="" fill sizes="96px" className={styles.thumbImg} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
