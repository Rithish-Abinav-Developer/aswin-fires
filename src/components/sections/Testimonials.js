import { siteConfig } from "@/data/siteConfig";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Testimonials.module.css";

/** Client testimonials – renders nothing while siteConfig.testimonials is empty. */
export default function Testimonials({ heading = "What our clients say", eyebrow = "Testimonials" }) {
  const items = siteConfig.testimonials;
  if (!items?.length) return null;
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={eyebrow} heading={heading} />
        <ul className={styles.grid}>
          {items.map((t, i) => (
            <li key={t.name} className={styles.item} data-aos="fade-up" data-aos-delay={Math.min(i * 100, 600)}>
              <blockquote className={styles.quote}>“{t.quote}”</blockquote>
              <p className={styles.who}>
                <strong>{t.name}</strong>
                {[t.role, t.organisation].filter(Boolean).join(", ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
