import { Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import styles from "./FloatingButtons.module.css";

/** Bottom-right WhatsApp (pulsing) and Call buttons on every page. */
export default function FloatingButtons() {
  return (
    <div className={styles.wrap}>
      <a href={siteConfig.phones.mobile.href} className={`${styles.btn} ${styles.call}`} aria-label={`Call ${siteConfig.phones.mobile.display}`}>
        <Phone size={20} aria-hidden="true" />
      </a>
      <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.wa}`} aria-label="Chat with us on WhatsApp">
        <WhatsAppIcon size={24} />
      </a>
    </div>
  );
}
