import { projects, projectsPage } from "@/data/projects";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import CtaBand from "@/components/ui/CtaBand";
import ProjectGrid from "@/components/sections/ProjectGrid";

export const metadata = pageMeta(projectsPage.seo, "/projects", projectsPage.heroImage);

export default function ProjectsPage() {
  const p = projectsPage;
  return (
    <>
      <PageHeader image={p.heroImage} alt={p.heroAlt} eyebrow={p.eyebrow} title={p.h1} subheading={p.intro} crumbs={[{ label: "Projects" }]} />
      <section className="section">
        <div className="container">
          <ProjectGrid projects={projects} filters layout="masonry" />
        </div>
      </section>
      <CtaBand heading={p.cta.heading} text={p.cta.text} buttons={p.cta.buttons} />
    </>
  );
}
