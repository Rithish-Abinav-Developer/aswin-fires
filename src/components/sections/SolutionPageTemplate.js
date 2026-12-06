import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { solutions } from "@/data/solutions";
import { projectsBySystem } from "@/data/projects";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import DataTable from "@/components/ui/DataTable";
import Accordion from "@/components/ui/Accordion";
import CtaBand from "@/components/ui/CtaBand";
import Icon from "@/components/ui/Icon";
import ProjectGrid from "./ProjectGrid";
import styles from "./SolutionPageTemplate.module.css";

/** One template for all five solution pages, filled from /data/solutions. */
export default function SolutionPageTemplate({ solution }) {
  const index = solutions.findIndex((s) => s.slug === solution.slug);
  const others = solutions.filter((s) => s.slug !== solution.slug);
  const related = projectsBySystem(solution.systemKey).slice(0, 3);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: solution.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <PageHeader
        image={solution.heroImage}
        alt={solution.heroAlt}
        eyebrow={`Solutions · ${String(index + 1).padStart(2, "0")}`}
        title={solution.h1}
        subheading={solution.intro}
        crumbs={[{ label: "Solutions", href: "/solutions" }, { label: solution.cardTitle }]}
      />

      <section className="section">
        <div className={`container ${styles.layout}`}>
          {/* Sticky side nav to the other solutions (desktop) */}
          <aside className={styles.side} aria-label="Other solutions">
            <div className={styles.sideInner}>
              <p className={styles.sideHead}>Other solutions</p>
              <ul>
                {others.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/solutions/${s.slug}`} className={styles.sideLink}>
                      <Icon name={s.icon} size={18} />
                      <span>{s.cardTitle}</span>
                      <ArrowRight size={15} aria-hidden="true" className={styles.sideArrow} />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/solutions" className={`link-u ${styles.all}`}>
                All solutions
              </Link>
            </div>
          </aside>

          <div className={styles.main}>
            {/* Hero image */}
            <figure className={styles.feature}>
              <div className={styles.featureMedia} data-aos="clip">
                <Image src={solution.featureImage} alt={solution.featureAlt} fill sizes="(max-width: 1100px) 100vw, 70vw" className={styles.featureImg} />
              </div>
            </figure>

            {/* Systems we deliver */}
            <div className={styles.block}>
              <SectionHeading eyebrow={solution.cardTitle} heading={solution.systems.heading} />
              {solution.systems.type === "table" ? (
                <DataTable columns={solution.systems.columns} rows={solution.systems.rows} caption={solution.systems.heading} />
              ) : (
                <ul className={styles.cards}>
                  {solution.systems.items.map((it, i) => (
                    <li key={it.title} className={`card ${styles.sysCard}`} data-aos="fade-up" data-aos-delay={Math.min((i % 3) * 100, 600)}>
                      <span className={styles.sysIcon}>
                        <Icon name={it.icon} size={24} />
                      </span>
                      <h3 className="h3">{it.title}</h3>
                      <p className="muted">{it.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Page-specific sections */}
            {solution.sections.map((sec) =>
              sec.type === "statement" ? (
                <div key={sec.heading} className={`${styles.block} ${styles.statement}`} data-aos="fade-up">
                  <p className="eyebrow">{sec.heading}</p>
                  <p className={styles.statementText}>{sec.text}</p>
                </div>
              ) : (
                <div key={sec.heading} className={styles.block}>
                  <h2 className={`h3 ${styles.blockHead}`} data-aos="fade-up">
                    {sec.heading}
                  </h2>
                  <ul className={styles.chips}>
                    {sec.items.map((c, i) => (
                      <li key={c} className={styles.chip} data-aos="zoom-in" data-aos-delay={Math.min(i * 60, 600)}>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}

            {/* Our scope */}
            {solution.scope && (
              <div className={styles.block}>
                <h2 className={`h3 ${styles.blockHead}`} data-aos="fade-up">
                  Our scope
                </h2>
                {solution.scope.style === "steps" ? (
                  <ol className={styles.steps}>
                    {solution.scope.items.map((s, i) => (
                      <li key={s} data-aos="fade-up" data-aos-delay={Math.min((i % 4) * 100, 600)}>
                        <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className={styles.chips}>
                    {solution.scope.items.map((c, i) => (
                      <li key={c} className={styles.chip} data-aos="zoom-in" data-aos-delay={Math.min(i * 60, 600)}>
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Why Aswin for … */}
            {solution.why && (
              <div className={`${styles.block} ${styles.why} grain`} data-aos="fade-up">
                <h2 className="h2">{solution.why.heading}</h2>
                <ul>
                  {solution.why.points.map((p) => (
                    <li key={p}>
                      <Check size={20} aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Site photos */}
            {solution.gallery.length > 0 && (
              <div className={styles.block}>
                <h2 className={`h3 ${styles.blockHead}`} data-aos="fade-up">
                  From our sites
                </h2>
                <ul className={styles.gallery}>
                  {solution.gallery.map((g, i) => (
                    <li key={g.src} className={styles.gItem} data-aos="fade-up" data-aos-delay={Math.min((i % 4) * 100, 600)}>
                      <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 50vw, 25vw" className={styles.gImg} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="section section--dark grain">
          <div className="container">
            <SectionHeading eyebrow="Related projects" heading={`${solution.cardTitle} in the field`} />
            <ProjectGrid projects={related} />
            <p className={styles.more}>
              <Link href="/projects" className="link-u">
                View all projects <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section">
        <div className="container grid12">
          <div className="col-4">
            <SectionHeading eyebrow={solution.faqHeading || "FAQs"} heading="Questions we often hear" />
          </div>
          <div className="col-8">
            <Accordion items={solution.faqs} />
          </div>
        </div>
      </section>

      <CtaBand heading={solution.cta.heading} text={solution.cta.text} buttons={solution.cta.buttons} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
