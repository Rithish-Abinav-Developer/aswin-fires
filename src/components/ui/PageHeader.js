import Image from "next/image";
import Breadcrumb from "./Breadcrumb";
import styles from "./PageHeader.module.css";

/** Inner-page hero: dark image overlay, breadcrumb, eyebrow, H1, sub-heading. */
export default function PageHeader({ image, alt = "", eyebrow, title, subheading, crumbs, children }) {
  return (
    <header className={`${styles.header} grain on-dark`}>
      {image && (
        <div className={styles.media}>
          <Image src={image} alt={alt} fill preload sizes="100vw" className={styles.img} quality={75} />
          <div className="overlay" />
          <div className="tint" />
        </div>
      )}
      <div className={`container ${styles.inner}`}>
        {crumbs && <Breadcrumb items={crumbs} />}
        <div className={styles.text}>
          {eyebrow && (
            <p className="eyebrow" data-aos="fade-up">
              {eyebrow}
            </p>
          )}
          <h1 className={`h1 ${styles.title}`} data-aos="fade-up" data-aos-delay="50">
            {title}
          </h1>
          {subheading && (
            <p className={`lead ${styles.sub}`} data-aos="fade-up" data-aos-delay="150">
              {subheading}
            </p>
          )}
          {children}
        </div>
      </div>
      <div className={styles.rule} aria-hidden="true" />
    </header>
  );
}
