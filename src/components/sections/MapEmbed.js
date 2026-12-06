import { siteConfig } from "@/data/siteConfig";
import styles from "./MapEmbed.module.css";

/** Full-width Google Maps iframe of the Saidapet office, styled dark/greyscale. */
export default function MapEmbed() {
  return (
    <div className={styles.wrap}>
      <iframe
        src={siteConfig.mapEmbedUrl}
        title={`Map: ${siteConfig.name}, ${siteConfig.address.full}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={styles.map}
      />
      <div className={styles.pin}>
        <span className={styles.dot} />
        <p>
          <strong>{siteConfig.brand}</strong>
          {siteConfig.address.line1}, {siteConfig.address.locality}, {siteConfig.address.city}
        </p>
      </div>
    </div>
  );
}
