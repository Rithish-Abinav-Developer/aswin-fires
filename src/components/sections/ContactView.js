import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactPage } from "@/data/contact";
import { siteConfig } from "@/data/siteConfig";
import PageHeader from "@/components/ui/PageHeader";
import QuoteForm, { ContactForm } from "./QuoteForm";
import ContactCard from "./ContactCard";
import MapEmbed from "./MapEmbed";
import styles from "./ContactView.module.css";

/**
 * Shared page body for /contact and /get-a-quote.
 * Contact: short contact form with the map directly below it (left column), contact card right.
 * Get a Quote: full quote form, contact card right, full-width map below.
 */
export default function ContactView({ focusForm = false, crumb = "Contact", variant = "quote" }) {
  const isContact = variant === "contact";
  const c = contactPage;
  return (
    <>
      <PageHeader image={c.heroImage} alt={c.heroAlt} title={c.h1} subheading={c.intro} crumbs={[{ label: crumb }]} />

      <section className="section">
        <div className={`container ${styles.cols}`}>
          <div className={styles.form}>
            {isContact ? (
              <>
                <ContactForm />
                <div className={styles.map}>
                  <MapEmbed inline />
                </div>
              </>
            ) : (
              <QuoteForm focusOnMount={focusForm} />
            )}
          </div>
          <ContactCard />
        </div>
      </section>

      {!isContact && <MapEmbed />}

      <section className="section section--tight section--dark grain">
        <div className={`container ${styles.coverage}`}>
          <h2 className="h3">{c.serviceCoverageHeading}</h2>
          <p className={styles.coverageText}>{siteConfig.serviceCoverage}</p>
        </div>
      </section>

      <nav className={styles.quick} aria-label="Quick links">
        <ul>
          {c.quickLinks.map((l) => (
            <li key={l.label}>
              <Link href={l.href}>
                <span>{l.label}</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
