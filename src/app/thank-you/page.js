import { Check } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import Button from "@/components/ui/Button";
import styles from "../status.module.css";

export const metadata = {
  title: { absolute: "Thank You | Aswin Fire System" },
  description: "Thank you for contacting Aswin Fire System.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <section className={`${styles.wrap} grain`}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.badge} aria-hidden="true">
          <Check size={40} strokeWidth={2.5} />
        </span>
        <p className="eyebrow">Enquiry received</p>
        <h1 className="h1">
          Thank <span className="accent">you</span>.
        </h1>
        <p className={`lead ${styles.text}`}>
          Our engineers will review your requirement and get in touch. For urgent breakdowns, call us directly on{" "}
          <a href={siteConfig.phones.office[0].href} className="link-u">
            {siteConfig.phones.office[0].display}
          </a>
          .
        </p>
        <div className="btn-row">
          <Button href="/" label="Back to home" />
          <Button href={siteConfig.whatsappUrl} label="WhatsApp Us" whatsapp variant="light" />
        </div>
      </div>
      <p className={styles.ghost} aria-hidden="true">
        THANK YOU
      </p>
    </section>
  );
}
