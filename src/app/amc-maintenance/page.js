import Image from "next/image";
import { Check } from "lucide-react";
import { amcPage } from "@/data/amc";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";
import { P } from "@/lib/media";
import styles from "./amc.module.css";

export const metadata = pageMeta(amcPage.seo, "/amc-maintenance", amcPage.heroImage);

export default function AmcPage() {
  const a = amcPage;
  return (
    <>
      <PageHeader image={a.heroImage} alt={a.heroAlt} eyebrow={a.eyebrow} title={a.h1} subheading={a.intro} crumbs={[{ label: "AMC & Maintenance" }]} />

      {/* What our AMC covers */}
      <section className="section">
        <span className="section-num">01</span>
        <div className="container">
          <SectionHeading eyebrow="Coverage" heading={a.coversHeading} highlight="covers" />
          <ul className={styles.checklist}>
            {a.covers.map((c, i) => (
              <li key={c} data-aos="fade-up" data-aos-delay={Math.min((i % 3) * 100, 600)}>
                <span className={styles.check}>
                  <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AMC plans */}
      <section className="section section--dark grain">
        <span className="section-num">02</span>
        <div className="container">
          <SectionHeading eyebrow="Plans" heading={a.plansHeading} />
          <ul className={styles.plans}>
            {a.plans.map((p, i) => (
              <li key={p.name} className={`${styles.plan} ${p.highlight ? styles.featured : ""}`} data-aos="fade-up" data-aos-delay={i * 100}>
                <span className={styles.planNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.planName}>{p.name}</h3>
                <div className={styles.best}>
                  <span>Best for</span>
                  <p>{p.bestFor}</p>
                </div>
                {p.includes && (
                  <ul className={styles.includes}>
                    {p.includes.map((x) => (
                      <li key={x}>
                        <Check size={16} aria-hidden="true" /> {x}
                      </li>
                    ))}
                  </ul>
                )}
                <Button href="/get-a-quote" label="Request AMC Quote" variant={p.highlight ? "white" : "light"} className={styles.planBtn} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other services */}
      <section className="section">
        <span className="section-num">03</span>
        <div className="container">
          <SectionHeading eyebrow="Beyond AMC" heading={a.servicesHeading} />
          <ul className={styles.services}>
            {a.services.map((s, i) => (
              <li key={s.title} className={`card ${styles.service}`} data-aos="zoom-in" data-aos-delay={Math.min(i * 100, 600)}>
                <span className={styles.sIcon}>
                  <Icon name={s.icon} size={24} />
                </span>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* Training & product demonstration photos */}
        <div className={styles.strip} aria-label="Training and product demonstrations">
          <Marquee duration={80} label="Training and product demonstration photos">
            {a.trainingGallery.map((g) => (
              <figure key={g.src} className={styles.shot}>
                <Image src={g.src} alt={g.alt} fill sizes="320px" className={styles.shotImg} />
              </figure>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Takeover split banner */}
      <section className={styles.takeover}>
        <div className={styles.toMedia} data-aos="fade-right">
          <Image src={P("Site demo 2.jpg")} alt="Hydrant jet test on site" fill sizes="(max-width: 860px) 100vw, 50vw" className={styles.toImg} />
          <div className="tint" />
        </div>
        <div className={`${styles.toBody} grain`}>
          <h2 className="h2" data-aos="fade-up">
            {a.takeover.heading}
          </h2>
          <p className="lead" data-aos="fade-up" data-aos-delay="100">
            {a.takeover.text}
          </p>
          <div data-aos="fade-up" data-aos-delay="150">
            <Button href="/get-a-quote" label="Request AMC Quote" variant="white" />
          </div>
        </div>
      </section>

      <CtaBand heading={a.cta.heading} text={a.cta.text} buttons={a.cta.buttons} />
    </>
  );
}
