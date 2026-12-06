import Link from "next/link";
import { Clock, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import styles from "./TopBar.module.css";

/** Slim desktop-only bar above the navbar. */
export default function TopBar({ hidden }) {
  const office = siteConfig.phones.office[0];
  return (
    <div className={`${styles.bar} ${hidden ? styles.hidden : ""}`}>
      <div className={`${styles.inner}`}>
        <div className={styles.items}>
          <a href={office.href} className="link-u">
            <Phone size={13} aria-hidden="true" /> {office.display}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="link-u">
            <Mail size={13} aria-hidden="true" /> {siteConfig.email}
          </a>
          {siteConfig.workingHours && (
            <span>
              <Clock size={13} aria-hidden="true" /> {siteConfig.workingHours}
            </span>
          )}
        </div>
        <Link href="/get-a-quote?type=survey" className={`link-u ${styles.survey}`}>
          Free site survey →
        </Link>
      </div>
    </div>
  );
}
