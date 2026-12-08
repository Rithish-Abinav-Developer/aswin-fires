import Image from "next/image";
import Marquee from "@/components/ui/Marquee";
import SectionHeading from "@/components/ui/SectionHeading";
import { trustLogos } from "@/data/clients";
import styles from "./TrustStrip.module.css";

/**
 * Two rows of continuously scrolling client logos (all files in "client logos").
 * Home: a left-aligned body-text label. Projects page: pass `heading` for a section heading.
 */
export default function TrustStrip({ label, heading, id }) {
  const half = Math.ceil(trustLogos.length / 2);
  return (
    <section id={id} className={styles.strip} aria-label={heading || label}>
      <div className={`container ${styles.head}`}>
        {heading ? (
          <SectionHeading heading={heading} className={styles.heading} />
        ) : (
          <div className={styles.labelRow}>
            <p className={styles.label} data-aos="fade-up">
              {label}
            </p>
            <span className={styles.count} data-aos="fade-up" data-aos-delay="100">
              60+ organisations · 20 sectors · 9+ states
            </span>
          </div>
        )}
      </div>
      <div className={styles.rows}>
        <Marquee duration={90} label="Client logos">
          {trustLogos.slice(0, half).map((l) => (
            <Tile key={l.logo} logo={l} />
          ))}
        </Marquee>
        <Marquee duration={100} reverse>
          {trustLogos.slice(half).map((l) => (
            <Tile key={l.logo} logo={l} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Tile({ logo }) {
  return (
    <div className={styles.tile}>
      <Image src={logo.logo} alt={logo.name} fill sizes="180px" className={styles.logo} />
    </div>
  );
}
