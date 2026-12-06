import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import Icon from "@/components/ui/Icon";
import styles from "./SolutionCards.module.css";

/** The 5 solution cards: first is a large featured card with an image. */
export default function SolutionCards() {
  const [featured, ...rest] = solutions;
  return (
    <div className={styles.grid}>
      <Link href={`/solutions/${featured.slug}`} className={`card ${styles.featured}`} data-aos="fade-up">
        <div className={`card-media ${styles.media}`}>
          <Image src={featured.featureImage} alt={featured.featureAlt} fill sizes="(max-width: 960px) 100vw, 50vw" className={styles.img} />
          <div className="overlay" />
        </div>
        <div className={styles.featuredBody}>
          <span className={styles.iconLg}>
            <Icon name={featured.icon} size={28} />
          </span>
          <span className={styles.num}>01</span>
          <h3 className={`h3 ${styles.title}`}>{featured.cardTitle}</h3>
          <p className={styles.line}>{featured.oneLiner}</p>
          <span className={`link-u ${styles.explore}`}>
            Explore <ArrowRight size={16} aria-hidden="true" />
          </span>
        </div>
      </Link>
      {rest.map((s, i) => (
        <Link key={s.slug} href={`/solutions/${s.slug}`} className={`card ${styles.card}`} data-aos="fade-up" data-aos-delay={Math.min((i + 1) * 100, 600)}>
          <div className={styles.top}>
            <span className={styles.icon}>
              <Icon name={s.icon} size={24} />
            </span>
            <span className={styles.numSm}>{String(i + 2).padStart(2, "0")}</span>
          </div>
          <h3 className={`h3 ${styles.title}`}>{s.cardTitle}</h3>
          <p className={`muted ${styles.line}`}>{s.oneLiner}</p>
          <span className={`link-u ${styles.explore}`}>
            Explore <ArrowRight size={16} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
