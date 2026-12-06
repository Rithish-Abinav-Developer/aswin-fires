import { MapPin } from "lucide-react";
import { regionalPresence } from "@/data/clients";
import styles from "./RegionalPresence.module.css";

/** State cards with the cities served in each. */
export default function RegionalPresence() {
  return (
    <ul className={styles.grid}>
      {regionalPresence.map((r, i) => (
        <li key={r.state} className={styles.card} data-aos="fade-up" data-aos-delay={Math.min((i % 3) * 100, 600)}>
          <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className={styles.state}>
            <MapPin size={18} aria-hidden="true" /> {r.state}
          </h3>
          {r.cities.length > 0 && <p className={styles.cities}>{r.cities.join(" · ")}</p>}
        </li>
      ))}
    </ul>
  );
}
