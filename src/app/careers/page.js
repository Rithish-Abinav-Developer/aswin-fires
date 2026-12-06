import { careersPage } from "@/data/careers";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { ApplicationForm } from "@/components/sections/QuoteForm";
import styles from "./careers.module.css";

export const metadata = pageMeta(careersPage.seo, "/careers", careersPage.heroImage);

export default function CareersPage() {
  const c = careersPage;
  return (
    <>
      <PageHeader image={c.heroImage} alt={c.heroAlt} eyebrow={c.eyebrow} title={c.h1} subheading={c.intro} crumbs={[{ label: "Careers" }]} />

      <section className="section section--dark grain">
        <div className="container">
          <SectionHeading eyebrow="Roles" heading="Who we are looking for" />
          <ul className={styles.roles}>
            {c.roles.map((r, i) => (
              <li key={r.title} className={`glass ${styles.role}`} data-aos="fade-up" data-aos-delay={i * 100}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.icon}>
                  <Icon name={r.icon} size={26} />
                </span>
                <h3 className="h3">{r.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container grid12">
          <div className="col-4">
            <SectionHeading eyebrow="Apply" heading="Send us your CV" highlight="your CV" />
          </div>
          <div className="col-8">
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
