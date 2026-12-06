import { Clock, Mail, MapPin, Phone, Smartphone, UserRound } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import Button from "@/components/ui/Button";
import styles from "./ContactCard.module.css";

/** Glass contact card: company, address, phones, MD, email, hours (if set), WhatsApp. */
export default function ContactCard() {
  const { phones, address } = siteConfig;
  return (
    <aside className={`glass grain ${styles.card}`} aria-label="Contact details">
      <h2 className={styles.company}>{siteConfig.name}</h2>
      <ul className={styles.list}>
        <li>
          <MapPin size={20} aria-hidden="true" />
          <div>
            <span className={styles.k}>Address</span>
            <address>{address.full}</address>
          </div>
        </li>
        <li>
          <Phone size={20} aria-hidden="true" />
          <div>
            <span className={styles.k}>Office</span>
            {phones.office.map((p) => (
              <a key={p.href} href={p.href} className="link-u">
                {p.display}
              </a>
            ))}
          </div>
        </li>
        <li>
          <Smartphone size={20} aria-hidden="true" />
          <div>
            <span className={styles.k}>Mobile</span>
            <a href={phones.mobile.href} className="link-u">
              {phones.mobile.display}
            </a>
          </div>
        </li>
        <li>
          <UserRound size={20} aria-hidden="true" />
          <div>
            <span className={styles.k}>Managing Director</span>
            <span>{phones.md.name}</span>
            <a href={phones.md.href} className="link-u">
              {phones.md.display}
            </a>
          </div>
        </li>
        <li>
          <Mail size={20} aria-hidden="true" />
          <div>
            <span className={styles.k}>Email</span>
            <a href={`mailto:${siteConfig.email}`} className="link-u">
              {siteConfig.email}
            </a>
          </div>
        </li>
        {siteConfig.workingHours && (
          <li>
            <Clock size={20} aria-hidden="true" />
            <div>
              <span className={styles.k}>Working hours</span>
              <span>{siteConfig.workingHours}</span>
            </div>
          </li>
        )}
      </ul>
      <Button href={siteConfig.whatsappUrl} label="Chat with us" whatsapp className={styles.wa} />
    </aside>
  );
}
