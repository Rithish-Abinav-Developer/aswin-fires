"use client";

import styles from "./FilterTabs.module.css";

/** Pill filter buttons. options: [{ key, label, count? }] */
export default function FilterTabs({ label, options, value, onChange, dark }) {
  return (
    <div className={`${styles.group} ${dark ? styles.dark : ""}`} role="group" aria-label={label}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.pills}>
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            className={`${styles.pill} ${value === o.key ? styles.active : ""}`}
            aria-pressed={value === o.key}
            onClick={() => onChange(o.key)}
          >
            {o.label}
            {typeof o.count === "number" && <span className={styles.count}>{o.count}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
