"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import styles from "./Accordion.module.css";

/** FAQ accordion: one item open at a time, smooth height via CSS grid rows. */
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <div className={styles.list}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-b${i}`;
        const panelId = `${baseId}-p${i}`;
        return (
          <div key={item.q} className={`${styles.item} ${isOpen ? styles.open : ""}`} data-aos="fade-up" data-aos-delay={Math.min(i * 100, 600)}>
            <h3 className={styles.h}>
              <button
                id={btnId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.q}>{item.q}</span>
                <span className={styles.icon} aria-hidden="true">
                  <Plus size={22} />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className={styles.panel}>
              <div className={styles.panelInner}>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
