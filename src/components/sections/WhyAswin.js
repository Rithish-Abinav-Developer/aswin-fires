import { Highlight } from "@/components/ui/SectionHeading";
import styles from "./WhyAswin.module.css";

/** Sticky heading left, numbered reason rows right. */
export default function WhyAswin({ eyebrow, heading, reasons, number }) {
  return (
    <section className="section section--dark grain">
      {number && <span className="section-num">{number}</span>}
      <div className={`container grid12 ${styles.wrap}`}>
        <div className={`col-5 ${styles.left}`}>
          <div className={styles.sticky}>
            <p className="eyebrow" data-aos="fade-up">
              {eyebrow}
            </p>
            <h2 className="h2" data-aos="fade-up">
              <Highlight text={heading} words="choose Aswin" />
            </h2>
          </div>
        </div>
        <ol className={`col-7 ${styles.rows}`}>
          {reasons.map((r, i) => (
            <li key={r.title} className={styles.row} data-aos="fade-left" data-aos-delay={Math.min(i * 100, 600)}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className={`h3 ${styles.title}`}>{r.title}</h3>
                <p className={styles.text}>{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
