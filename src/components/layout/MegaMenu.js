import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { P } from "@/lib/media";
import styles from "./MegaMenu.module.css";

/** Solutions mega-menu and Industries dropdown (desktop). */
export default function MegaMenu({ type, open, onNavigate, onMouseEnter }) {
  return (
    <div className={`${styles.panel} ${open ? styles.open : ""}`} onMouseEnter={onMouseEnter} hidden={!open}>
      <div className={styles.inner}>
        {type === "solutions" ? (
          <>
            <ul className={styles.solutions}>
              {solutions.map((s, i) => (
                <li key={s.slug} style={{ "--i": i }}>
                  <Link href={`/solutions/${s.slug}`} className={styles.sol} onClick={onNavigate}>
                    <span className={styles.icon}>
                      <Icon name={s.icon} size={22} />
                    </span>
                    <span>
                      <span className={styles.title}>{s.cardTitle}</span>
                      <span className={styles.line}>{s.oneLiner}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className={styles.feature}>
              <Image src={P("pump room - borg warner1.JPG")} alt="" fill sizes="320px" className={styles.featureImg} />
              <div className="overlay" />
              <div className={styles.featureText}>
                <p className={styles.featureHead}>Not sure which system you need?</p>
                <Button href="/get-a-quote?type=survey" label="Book a Free Site Survey" onClick={onNavigate} />
              </div>
            </div>
          </>
        ) : (
          <>
            <ul className={styles.industries}>
              {industries.map((ind, i) => (
                <li key={ind.id} style={{ "--i": i }}>
                  <Link href={`/industries#${ind.id}`} className={styles.ind} onClick={onNavigate}>
                    <Icon name={ind.icon} size={18} />
                    <span>{ind.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/industries" className={`link-u ${styles.all}`} onClick={onNavigate}>
              See all industries <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
