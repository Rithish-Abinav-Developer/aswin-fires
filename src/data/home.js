import { P } from "@/lib/media";
import { siteConfig } from "./siteConfig";
import { ctas } from "./navigation";

// Page 1 – Home
const years = siteConfig.yearsExperience;

export const homePage = {
  seo: {
    title: "Fire Protection Company in Chennai | Aswin Fire System",
    description:
      "Design, supply, installation and AMC of fire hydrant, sprinkler, fire alarm, MVWS and gas suppression systems for hospitals, industry and commercial buildings across South India.",
  },

  // Hero banners 1–3. `eyebrow` lines with unconfirmed values are composed at runtime.
  banners: [
    {
      eyebrow: ["Fire protection engineering", "Chennai", siteConfig.foundedYear ? `Since ${siteConfig.foundedYear}` : null]
        .filter(Boolean)
        .join(" · "),
      headline: ["Fire protection", "engineered for", "critical facilities"],
      accentLine: 2,
      text: "We design, supply, install and maintain code-compliant fire and life-safety systems for hospitals, power plants, data centres and industry across South India.",
      buttons: [ctas.getQuote, ctas.siteSurvey],
      image: P("pump room ....JPG"),
      alt: "Commissioned fire pump room with diesel and electric pumps",
    },
    {
      eyebrow: "Design · Supply · Install · Commission · Maintain",
      headline: ["One accountable", "partner for complete", "fire safety"],
      accentLine: 2,
      text: "From site survey to annual maintenance, our engineers deliver hydrant, sprinkler, fire alarm and gas suppression systems built to NFPA, FM, UL and NBC standards.",
      buttons: [ctas.requestQuote, ctas.exploreSolutions],
      image: P("Site demo 5.jpg"),
      alt: "Water spray discharge test during commissioning",
    },
    {
      eyebrow: "Trusted by 60+ leading organizations",
      headline: years
        ? ["Protecting people,", "assets and operations", `for over ${years} years`]
        : ["Protecting people,", "assets and", "operations"],
      accentLine: years ? 2 : 2,
      text: "Hospitals, IT campuses, factories and hotels across 9+ states rely on Aswin Fire for fire protection systems that perform when it matters.",
      buttons: [ctas.getQuote, ctas.viewProjects],
      image: P("Site Erection.jpg"),
      alt: "Fire pump and pipework erection on site",
    },
  ],

  trustLabel: "Trusted by leading hospitals, enterprises and industries",

  // Key numbers: years/projects only appear once set in siteConfig.
  keyNumbers: [
    years ? { value: years, suffix: "+", label: "years", text: "of fire protection engineering" } : null,
    siteConfig.projectsCount
      ? { value: siteConfig.projectsCount, suffix: "+", label: "projects", text: "designed, installed and commissioned" }
      : null,
    { value: siteConfig.clientsCount, suffix: "+", label: "clients", text: `across ${siteConfig.sectorsCount} sectors` },
    { value: siteConfig.sectorsCount, suffix: "", label: "sectors", text: "served by one engineering team" },
    { value: siteConfig.statesCount, suffix: "+", label: "states", text: "served across India" },
    // TODO: fourth card – currently a copy of the "states" card; the client will supply its content.
    { value: siteConfig.years, suffix: "+", label: "years ", text: "of fire protection engineering" },
  ].filter(Boolean),

  whatWeDo: {
    eyebrow: "What we do",
    heading: "Complete fire and life-safety solutions under one roof",
    intro:
      "We design every system to NFPA, FM, UL and National Building Code of India standards, using equipment from trusted international manufacturers.",
  },

  whyAswin: {
    eyebrow: "Why Aswin",
    heading: "Why facility heads and consultants choose Aswin",
    reasons: [
      { title: "One accountable partner", text: "Site survey, design, supply, installation, testing, commissioning, handover and AMC, all under one contract." },
      { title: "Specialists in critical environments", text: "Hospitals, data centres, control rooms, power plants and switchyards, where downtime is not an option." },
      { title: "Engineered to code", text: "Designs follow NFPA, FM, UL and NBC India, with documentation ready for fire NOC and audits." },
      { title: "Proven international products", text: "Systems from leading global manufacturers, including ANSUL, Inergen and Sapphire suppression lines." },
    ],
  },

  industries: {
    eyebrow: "Industries we protect",
    heading: "Fire protection built around your industry",
    cta: ctas.seeIndustries,
  },

  featured: {
    eyebrow: "Featured projects",
    heading: "Recent work",
    cta: ctas.viewAllProjects,
  },

  process: {
    eyebrow: "How we work",
    heading: "From site survey to lifetime support",
    steps: [
      { title: "Site survey & risk assessment", text: "We study the occupancy, hazards and applicable codes." },
      { title: "Design & drawings", text: "Hydraulic calculations, layouts and BOQ prepared to standard." },
      { title: "Approvals", text: "Documentation support for fire NOC and consultant review." },
      { title: "Supply & installation", text: "Certified products installed by our own supervised teams." },
      { title: "Testing & commissioning", text: "Full performance tests witnessed with the client." },
      { title: "Training & handover", text: "Operator training, manuals and as-built drawings." },
      { title: "AMC & support", text: "Scheduled maintenance and breakdown response." },
    ],
  },

  partners: {
    eyebrow: "Partners & certifications",
    heading: "Trusted products, certified processes",
  },

  testimonialsHeading: "What our clients say",

  closing: {
    heading: "Planning a new facility or upgrading your fire safety?",
    text: "Talk to our engineers for a free site survey and a detailed, code-compliant proposal.",
  },
};
