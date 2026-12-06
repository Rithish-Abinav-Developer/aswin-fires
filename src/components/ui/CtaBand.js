import { ButtonRow } from "./Button";
import styles from "./CtaBand.module.css";

/** Full-width accent band used for every "CTA band" in the content doc. */
export default function CtaBand({ heading, text, buttons = [], children }) {
  return (
    <section className={`${styles.band} grain`} aria-label={heading}>
      <div className={styles.ring} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 className={`h2 ${styles.heading}`} data-aos="fade-up">
            {heading}
          </h2>
          {text && (
            <p className={`lead ${styles.text}`} data-aos="fade-up" data-aos-delay="100">
              {text}
            </p>
          )}
        </div>
        <div className={styles.side} data-aos="fade-left" data-aos-delay="150">
          {buttons.length > 0 && <ButtonRow buttons={buttons} first="white" rest="light" />}
          {children}
        </div>
      </div>
    </section>
  );
}
