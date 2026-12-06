import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { industries, industriesPage } from "@/data/industries";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import CtaBand from "@/components/ui/CtaBand";
import Icon from "@/components/ui/Icon";
import styles from "./industries.module.css";

export const metadata = pageMeta(industriesPage.seo, "/industries", industriesPage.heroImage);

export default function IndustriesPage() {
  const p = industriesPage;
  return (
    <>
      <PageHeader image={p.heroImage} alt={p.heroAlt} eyebrow={p.eyebrow} title={p.h1} subheading={p.intro} crumbs={[{ label: "Industries" }]} />

      {/* Quick index */}
      <nav className={styles.index} aria-label="Industries on this page">
        <ul className="container">
          {industries.map((ind, i) => (
            <li key={ind.id}>
              <a href={`#${ind.id}`}>
                <span>{String(i + 1).padStart(2, "0")}</span> {ind.tile}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {industries.map((ind, i) => {
        const count = projects.filter((pr) => pr.industry === ind.id).length;
        const dark = i % 2 === 1;
        return (
          <section key={ind.id} id={ind.id} className={`section ${dark ? "section--dark grain" : ""} ${styles.industry}`} aria-labelledby={`${ind.id}-title`}>
            <span className="section-num">{String(i + 1).padStart(2, "0")}</span>
            <div className={`container ${styles.grid} ${dark ? styles.flip : ""}`}>
              <div className={styles.media} data-aos={dark ? "fade-left" : "fade-right"}>
                <Image src={ind.image} alt={ind.alt} fill sizes="(max-width: 960px) 100vw, 45vw" className={styles.img} />
                <div className="tint" />
                <span className={styles.badge}>
                  <Icon name={ind.icon} size={26} />
                </span>
              </div>
              <div className={styles.body}>
                <h2 id={`${ind.id}-title`} className="h2" data-aos="fade-up">
                  {ind.title}
                </h2>
                <p className="lead" data-aos="fade-up" data-aos-delay="100">
                  {ind.text}
                </p>
                <div data-aos="fade-up" data-aos-delay="150">
                  <h3 className={styles.label}>Typical systems</h3>
                  <ul className="tag-list">
                    {ind.systems.map((s) => (
                      <li key={s} className="tag tag--accent">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                {ind.clients.length > 0 && (
                  <div data-aos="fade-up" data-aos-delay="200">
                    <h3 className={styles.label}>Clients include</h3>
                    <ul className={styles.clients}>
                      {ind.clients.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <Link href={count ? `/projects?industry=${ind.id}` : "/projects"} className={`link-u ${styles.link}`}>
                  {count ? `View related projects (${count})` : "View our projects"} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand heading={p.cta.heading} text={p.cta.text} buttons={p.cta.buttons} />
    </>
  );
}
