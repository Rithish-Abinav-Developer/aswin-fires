import Image from "next/image";
import { aboutPage } from "@/data/about";
import { siteConfig } from "@/data/siteConfig";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import DataTable from "@/components/ui/DataTable";
import SiteCta from "@/components/sections/SiteCta";
import CertificateCards from "@/components/sections/CertificateCards";
import PartnerLogos from "@/components/sections/PartnerLogos";
import styles from "./about.module.css";

export const metadata = pageMeta(aboutPage.seo, "/about", aboutPage.heroImage);

export default function AboutPage() {
  const a = aboutPage;
  const md = a.mdMessage;
  return (
    <>
      <PageHeader image={a.heroImage} alt={a.heroAlt} title={a.h1} subheading={a.subheading} crumbs={[{ label: "About Us" }]} />

      {/* Who we are */}
      <section className="section">
        <span className="section-num">01</span>
        <div className="container grid12">
          <div className="col-5">
            <SectionHeading heading={a.whoWeAre.heading} highlight="system integrator" />
          </div>
          <div className={`col-7 ${styles.who}`}>
            <p className={styles.lede} data-aos="fade-up">
              {a.whoWeAre.paragraphs[0]}
            </p>
            {a.whoWeAre.paragraphs.slice(1).map((p) => (
              <p key={p.slice(0, 24)} className="muted" data-aos="fade-up" data-aos-delay="100">
                {p}
              </p>
            ))}
            <div data-aos="fade-up" data-aos-delay="150">
              <p className={styles.chipsHead}>Where we work · {siteConfig.statesCount} states</p>
              <ul className="tag-list">
                {siteConfig.states.map((s) => (
                  <li key={s} className={`tag ${styles.stateChip}`}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Message from the MD */}
      <section className="section section--dark grain">
        <div className={`container grid12 ${styles.md}`}>
          <div className={`col-5 ${styles.portraitCol}`} data-aos="fade-right">
            <div className={styles.portraitFrame}>
              <div className={`${styles.portrait} reveal-img`} data-aos="clip">
                {siteConfig.founderImage ? (
                  <Image src={siteConfig.founderImage} alt={`Portrait of Mr. ${md.name}, ${md.role}`} fill sizes="(max-width: 960px) 90vw, 40vw" className={styles.portraitImg} />
                ) : (
                  <div className={styles.monogram} role="img" aria-label={`Mr. ${md.name}, ${md.role}`}>
                    <span>AK</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className={`col-7 ${styles.quoteCol}`}>
            <blockquote className={styles.quote} data-aos="fade-up" data-aos-delay="100">
              <span className={styles.mark} aria-hidden="true">
                “
              </span>
              <p>
                {md.quote}
                {md.journey ? ` ${md.journey}` : ""}
              </p>
              <footer className={styles.sign}>
                <cite>
                  <strong>{md.name}</strong>, {md.role}
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className={styles.vm} aria-label="Vision and mission">
        <div className={`${styles.panel} ${styles.vision}`} data-aos="fade-right">
          <h2 className={styles.vmLabel}>Our vision</h2>
          <p className={styles.vmText}>{a.vision}</p>
        </div>
        <div className={`${styles.panel} ${styles.mission} grain`} data-aos="fade-left">
          <h2 className={styles.vmLabel}>Our mission</h2>
          <p className={styles.vmText}>{a.mission}</p>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <span className="section-num">02</span>
        <div className="container">
          <SectionHeading heading="Our values" />
          <ul className={styles.values}>
            {a.values.map((v, i) => (
              <li key={v.title} className={`card ${styles.value}`} data-aos="zoom-in" data-aos-delay={Math.min(i * 100, 600)}>
                <span className={styles.vNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{v.title}</h3>
                <p className="muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Engineering */}
      <section className="section section--soft">
        <span className="section-num">03</span>
        <div className="container grid12">
          <div className="col-5">
            <SectionHeading heading={a.engineering.heading} highlight="apart" />
          </div>
          <div className="col-7">
            <DataTable columns={a.engineering.columns} rows={a.engineering.rows} caption={a.engineering.heading} />
          </div>
        </div>
      </section>

      {/* Team – hidden while empty */}
      {siteConfig.team.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading heading={a.teamHeading} />
            <ul className={styles.team}>
              {siteConfig.team.map((m) => (
                <li key={m.name} className="card">
                  {m.image && (
                    <div className={`card-media ${styles.teamImg}`}>
                      <Image src={m.image} alt={m.name} fill sizes="25vw" style={{ objectFit: "cover" }} />
                    </div>
                  )}
                  <div className={styles.teamBody}>
                    <h3 className="h3">{m.name}</h3>
                    <p>{m.role}</p>
                    {m.qualification && <p className="muted">{m.qualification}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Certifications */}
      <section id="certifications" className="section">
        <span className="section-num">04</span>
        <div className="container">
          <SectionHeading heading={a.certificationsHeading} highlight="registrations" />
          {siteConfig.certificationBadges.length > 0 && (
            <ul className={`tag-list ${styles.badges}`}>
              {siteConfig.certificationBadges.map((b) => (
                <li key={b} className="tag tag--accent">
                  {b}
                </li>
              ))}
            </ul>
          )}
          <CertificateCards />
        </div>
      </section>

      {/* Partners + standards */}
      <section className="section section--dark grain">
        <span className="section-num">05</span>
        <div className="container">
          <SectionHeading heading={a.partnersHeading} />
          <PartnerLogos />
          <div className={styles.standards}>
            <h2 className={`h3 ${styles.stdHead}`} data-aos="fade-up">
              {a.standardsHeading}
            </h2>
            <ul className={styles.pills}>
              {a.standards.map((s, i) => (
                <li key={s} className={styles.pill} data-aos="zoom-in" data-aos-delay={Math.min(i * 80, 600)}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SiteCta />
    </>
  );
}
