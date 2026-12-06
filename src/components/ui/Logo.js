import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import styles from "./Logo.module.css";

/**
 * Brand logo. Uses siteConfig.logo when available (on a white badge if the file has a white
 * background); otherwise renders the typographic mark (logo.jpg is not in seed-assets yet).
 */
export default function Logo({ size = "md", className = "" }) {
  if (siteConfig.logo) {
    return (
      <span className={`${styles.badge} ${styles[size]} ${siteConfig.logoHasWhiteBackground ? styles.white : ""} ${className}`}>
        <Image src={siteConfig.logo} alt={siteConfig.name} width={180} height={60} className={styles.img} />
      </span>
    );
  }
  return (
    <span className={`${styles.logo} ${styles[size]} ${className}`}>
      <LogoMark className={styles.mark} />
      <span className={styles.words}>
        <span className={styles.name}>ASWIN FIRE</span>
        <span className={styles.sub}>System Pvt. Ltd.</span>
      </span>
    </span>
  );
}

/** Flame-in-square brand mark (also used for the favicon). */
export function LogoMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="6" fill="#d91d1d" />
      <path
        d="M24.6 8.5c1 5.2-2.3 7.8-4.6 10.6-2.2 2.7-3.6 5-3.6 8.4 0 4.9 3.6 9 8 9.3-2.3-1.4-3.6-3.6-3.2-6.2.4-2.6 2.6-4.1 3.7-6.6 2.6 2 4.8 5 4.4 8.6-.2 1.6-.9 3-2.1 4.2 4.6-.7 7.8-4.6 7.8-9.3 0-5.2-3-8.4-5.3-11-2-2.2-3.8-4.6-5.1-8z"
        fill="#fff"
      />
    </svg>
  );
}
