import { projects, projectsPage } from "@/data/projects";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import SiteCta from "@/components/sections/SiteCta";
import TrustStrip from "@/components/sections/TrustStrip";
import ProjectGrid from "@/components/sections/ProjectGrid";

export const metadata = pageMeta(projectsPage.seo, "/projects", projectsPage.heroImage);

export default function ProjectsPage() {
  const p = projectsPage;
  return (
    <>
      <PageHeader image={p.heroImage} alt={p.heroAlt} title={p.h1} subheading={p.intro} crumbs={[{ label: "Projects" }]} />
      <TrustStrip heading={p.clientsHeading} />
      <section className="section">
        <div className="container">
          <ProjectGrid projects={projects} heading={p.listingHeading} layout="masonry" />
        </div>
      </section>
      <SiteCta />
    </>
  );
}
