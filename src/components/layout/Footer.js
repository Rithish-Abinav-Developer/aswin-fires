import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { solutions } from "@/data/solutions";
import { companyLinks } from "@/data/navigation";
import Logo from "@/components/ui/Logo";
import { BackToTop, CurrentYear } from "./FooterClient";
import styles from "./Footer.module.css";

/** Dark footer with giant wordmark, link columns, contacts, standards strip. */
export default function Footer() {
  const { phones, address } = siteConfig;
  return (
    <footer className={`${styles.footer} grain`}>
      <div className="container">
        <div className={styles.cols}>
          <div className={styles.about}>
            <Logo />
            <p className={styles.blurb}>
              {siteConfig.name} (formerly {siteConfig.formerly}) is a fire protection, safety and security system integrator headquartered in Chennai.
            </p>
            <p className={styles.coverage}>{siteConfig.serviceCoverage}</p>
          </div>

          <nav aria-label="Solutions">
            <h2 className={styles.colHead}>Solutions</h2>
            <ul className={styles.list}>
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className="link-u">
                    {s.cardTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className={styles.colHead}>Company</h2>
            <ul className={styles.list}>
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-u">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.colHead}>Contact</h2>
            <address className={styles.address}>
              <strong>{siteConfig.name}</strong>
              <br />
              {address.full}
            </address>
            <ul className={styles.list}>
              <li>
                Office:{" "}
                {phones.office.map((p, i) => (
                  <span key={p.href}>
                    <a href={p.href} className="link-u">
                      {p.display}
                    </a>
                    {i < phones.office.length - 1 ? ", " : ""}
                  </span>
                ))}
              </li>
              <li>
                Mobile:{" "}
                <a href={phones.mobile.href} className="link-u">
                  {phones.mobile.display}
                </a>
              </li>
              <li>
                MD, {phones.md.name}:{" "}
                <a href={phones.md.href} className="link-u">
                  {phones.md.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="link-u">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.strip}>
          <ul className={styles.standards} aria-label="Standards we design to">
            {siteConfig.standards.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <BackToTop className={styles.top} />
        </div>

        <div className={styles.bottom}>
          <p>
            © <CurrentYear /> {siteConfig.name}
          </p>
          <p>Fire protection engineering · Chennai</p>
        </div>
      </div>
      <p className={styles.wordmark} aria-hidden="true">
        ASWIN FIRE
      </p>
    </footer>
  );
}
