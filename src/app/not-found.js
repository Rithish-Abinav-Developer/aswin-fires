import Button from "@/components/ui/Button";
import styles from "./status.module.css";

export const metadata = {
  title: { absolute: "Page Not Found | Aswin Fire System" },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className={`${styles.wrap} grain`}>
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow">Error 404</p>
        <h1 className="h1">
          This page has <span className="accent">left the building</span>.
        </h1>
        <p className={`lead ${styles.text}`}>The page you are looking for doesn&apos;t exist or has moved. Let&apos;s get you back to safety.</p>
        <div className="btn-row">
          <Button href="/" label="Back to home" />
          <Button href="/contact" label="Contact us" variant="light" />
        </div>
      </div>
      <p className={styles.ghost} aria-hidden="true">
        404
      </p>
    </section>
  );
}
