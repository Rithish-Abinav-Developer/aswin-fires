import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { solutions, solutionsHub } from "@/data/solutions";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import CtaBand from "@/components/ui/CtaBand";
import Icon from "@/components/ui/Icon";
import styles from "./solutions.module.css";

export const metadata = pageMeta(solutionsHub.seo, "/solutions", solutionsHub.heroImage);

export default function SolutionsPage() {
  const s = solutionsHub;
  return (
    <>
      <PageHeader image={s.heroImage} alt={s.heroAlt} eyebrow={s.eyebrow} title={s.h1} subheading={s.subheading} crumbs={[{ label: "Solutions" }]} />

      <section className="section">
        <div className="container">
          <p className={styles.statement} data-aos="fade-up">
            {s.intro}
          </p>
        </div>
      </section>

      <section className={styles.families} aria-label="Solution families">
        {solutions.map((sol, i) => (
          <article key={sol.slug} className={`${styles.row} ${i % 2 ? styles.flip : ""} ${i % 2 ? "section--dark grain" : ""}`}>
            <div className={styles.media} data-aos={i % 2 ? "fade-left" : "fade-right"}>
              <Image src={sol.featureImage} alt={sol.featureAlt} fill sizes="(max-width: 960px) 100vw, 50vw" className={styles.img} />
              <div className="tint" />
            </div>
            <div className={styles.body}>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.icon}>
                <Icon name={sol.icon} size={26} />
              </span>
              <h2 className={`h2 ${styles.title}`} data-aos="fade-up">
                {sol.title}
              </h2>
              <p className={`lead ${styles.desc}`} data-aos="fade-up" data-aos-delay="100">
                {sol.hubDescription}
              </p>
              <Link href={`/solutions/${sol.slug}`} className={`link-u ${styles.explore}`} data-aos="fade-up" data-aos-delay="150">
                {sol.exploreLabel} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <CtaBand heading={s.cta.heading} text={s.cta.text} buttons={s.cta.buttons} />
    </>
  );
}
