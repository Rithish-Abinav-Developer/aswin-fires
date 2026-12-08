import { clientsPage, otherSectors, sectorTable } from "@/data/clients";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import DataTable from "@/components/ui/DataTable";
import SiteCta from "@/components/sections/SiteCta";
import LogoWall from "@/components/sections/LogoWall";
import RegionalPresence from "@/components/sections/RegionalPresence";
import Testimonials from "@/components/sections/Testimonials";
import styles from "./clients.module.css";

export const metadata = pageMeta(clientsPage.seo, "/clients", clientsPage.heroImage);

export default function ClientsPage() {
  const c = clientsPage;
  return (
    <>
      <PageHeader image={c.heroImage} alt={c.heroAlt} title={c.h1} subheading={c.intro} crumbs={[{ label: "Clients" }]} />

      <section className="section">
        <span className="section-num">01</span>
        <div className="container">
          <SectionHeading heading={c.trustLabel} />
          <LogoWall />
        </div>
      </section>

      <section className="section section--soft">
        <span className="section-num">02</span>
        <div className="container grid12">
          <div className="col-4">
            <SectionHeading heading="Clients across sectors" />
          </div>
          <div className="col-8">
            <DataTable columns={sectorTable.columns} rows={sectorTable.rows} caption="Named clients by sector" />
            <div className={styles.others} data-aos="fade-up">
              <p className={styles.othersHead}>Also serving</p>
              <ul className="tag-list">
                {otherSectors.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark grain">
        <span className="section-num">03</span>
        <div className="container">
          <SectionHeading heading="Nine states, one engineering team" highlight="one engineering team" />
          <RegionalPresence />
        </div>
      </section>

      <Testimonials />

      <SiteCta />
    </>
  );
}
