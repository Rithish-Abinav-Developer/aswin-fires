import styles from "./Marquee.module.css";

/** CSS infinite marquee (content duplicated once), pauses on hover. */
export default function Marquee({ children, duration = 60, reverse, label }) {
  return (
    <div className={styles.marquee} aria-label={label} role={label ? "region" : undefined} style={{ "--dur": `${duration}s` }}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
