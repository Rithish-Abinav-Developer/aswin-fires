import { technologyPartners } from "@/data/about";
import { siteConfig } from "@/data/siteConfig";
import styles from "./PartnerLogos.module.css";

/** Typographic partner tiles (ANSUL, Inergen, Sapphire – no logo files available). */
export default function PartnerLogos() {
  return (
    <div>
      <ul className={styles.row}>
        {technologyPartners.map((p, i) => (
          <li key={p.name} className={styles.tile} data-aos="fade-up" data-aos-delay={i * 100}>
            <span className={styles.name}>{p.name}</span>
            {p.origin && <span className={styles.origin}>{p.origin}</span>}
            <span className={styles.note}>{p.note}</span>
          </li>
        ))}
      </ul>
      {siteConfig.authorisedBrandsLine && <p className={styles.line}>{siteConfig.authorisedBrandsLine}</p>}
    </div>
  );
}
