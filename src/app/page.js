import { homePage } from "@/data/home";
import { featuredProjects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";
import HeroSlider from "@/components/sections/HeroSlider";
import TrustStrip from "@/components/sections/TrustStrip";
import KeyNumbers from "@/components/sections/KeyNumbers";
import SolutionCards from "@/components/sections/SolutionCards";
import WhyAswin from "@/components/sections/WhyAswin";
import IndustryTiles from "@/components/sections/IndustryTiles";
import ProjectGrid from "@/components/sections/ProjectGrid";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import PartnerLogos from "@/components/sections/PartnerLogos";
import CertificateCards from "@/components/sections/CertificateCards";
import Testimonials from "@/components/sections/Testimonials";
import { CallbackForm } from "@/components/sections/QuoteForm";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/ui/CtaBand";
import styles from "./home.module.css";

export const metadata = pageMeta(homePage.seo, "/", homePage.banners[0].image);

export default function HomePage() {
  const h = homePage;
  return (
    <>
      <HeroSlider slides={h.banners} />
      <TrustStrip label={h.trustLabel} />
      <KeyNumbers items={h.keyNumbers} />

      {/* What we do */}
      <section className="section">
        <span className="section-num">01</span>
        <div className="container">
          <SectionHeading eyebrow={h.whatWeDo.eyebrow} heading={h.whatWeDo.heading} highlight="under one roof" intro={h.whatWeDo.intro}>
            <div className={styles.headingCta} data-aos="fade-up" data-aos-delay="200">
              <Button href="/solutions" label="Explore Our Solutions" variant="secondary" />
            </div>
          </SectionHeading>
          <SolutionCards />
        </div>
      </section>

      <WhyAswin eyebrow={h.whyAswin.eyebrow} heading={h.whyAswin.heading} reasons={h.whyAswin.reasons} number="02" />

      {/* Industries */}
      <section className="section">
        <span className="section-num">03</span>
        <div className="container">
          <div className={styles.split}>
            <SectionHeading eyebrow={h.industries.eyebrow} heading={h.industries.heading} highlight="your industry" />
            <div data-aos="fade-left">
              <Button href={h.industries.cta.href} label={h.industries.cta.label} variant="secondary" />
            </div>
          </div>
          <IndustryTiles />
        </div>
      </section>

      {/* Featured projects */}
      <section className="section section--dark grain">
        <span className="section-num">04</span>
        <div className="container">
          <div className={styles.split}>
            <SectionHeading eyebrow={h.featured.eyebrow} heading={h.featured.heading} />
            <div data-aos="fade-left">
              <Button href={h.featured.cta.href} label={h.featured.cta.label} variant="light" />
            </div>
          </div>
          <ProjectGrid projects={featuredProjects} />
        </div>
      </section>

      {/* How we work */}
      <section className="section">
        <span className="section-num">05</span>
        <div className="container">
          <SectionHeading eyebrow={h.process.eyebrow} heading={h.process.heading} highlight="lifetime support" />
          <ProcessTimeline steps={h.process.steps} />
        </div>
      </section>

      {/* Partners & certifications */}
      <section className="section section--soft">
        <span className="section-num">06</span>
        <div className="container">
          <SectionHeading eyebrow={h.partners.eyebrow} heading={h.partners.heading} highlight="certified processes" />
          <PartnerLogos />
          <h3 className={`h3 ${styles.subhead}`} data-aos="fade-up">
            Completion certificates from our clients
          </h3>
          <CertificateCards />
        </div>
      </section>

      <Testimonials heading={h.testimonialsHeading} />

      {/* Closing CTA band with call-back form */}
      <CtaBand heading={h.closing.heading} text={h.closing.text}>
        <CallbackForm />
      </CtaBand>
    </>
  );
}
