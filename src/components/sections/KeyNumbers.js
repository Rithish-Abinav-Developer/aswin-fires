import Counter from "@/components/ui/Counter";
import styles from "./KeyNumbers.module.css";

/** Animated counters in glass cards (years/projects only when set in siteConfig). */
export default function KeyNumbers({ items }) {
  return (
    <section className={`section section--tight section--dark grain ${styles.wrap}`} aria-label="Key numbers">
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.grid}`} style={{ "--n": items.length }}>
        {items.map((item, i) => (
          <div key={`${item.label}-${i}`} className={`glass ${styles.card}`} data-aos="fade-up" data-aos-delay={Math.min(i * 100, 600)}>
            <p className={styles.value}>
              <Counter value={item.value} suffix={item.suffix} />
            </p>
            <p className={styles.label}>{item.label}</p>
            <p className={styles.text}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
