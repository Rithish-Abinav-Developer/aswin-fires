import styles from "./SectionHeading.module.css";

/**
 * Eyebrow + H2 + optional intro. `highlight` = words of the heading to colour in accent.
 * `as` lets a page use h1/h3 where the heading order requires it.
 */
export default function SectionHeading({ eyebrow, heading, intro, highlight, as: Tag = "h2", align = "left", className = "", children }) {
  return (
    <div className={`${styles.wrap} ${align === "center" ? styles.center : ""} ${className}`}>
      {eyebrow && (
        <p className="eyebrow" data-aos="fade-up">
          {eyebrow}
        </p>
      )}
      {heading && (
        <Tag className={`h2 ${styles.heading}`} data-aos="fade-up">
          <Highlight text={heading} words={highlight} />
        </Tag>
      )}
      {intro && (
        <p className={`lead muted ${styles.intro}`} data-aos="fade-up" data-aos-delay="100">
          {intro}
        </p>
      )}
      {children}
    </div>
  );
}

/** Wraps the given phrase (string) inside text in an accent span. */
export function Highlight({ text, words, outline }) {
  if (!words || !text.includes(words)) return text;
  const [before, after] = text.split(words);
  return (
    <>
      {before}
      <span className={outline ? "outline-text" : "accent"}>{words}</span>
      {after}
    </>
  );
}
