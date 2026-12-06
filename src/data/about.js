import { stock } from "@/lib/media";
import { siteConfig } from "./siteConfig";
import { ctas } from "./navigation";

// Page 2 – About Us
const since = siteConfig.foundedYear;

export const aboutPage = {
  seo: {
    title: "About Aswin Fire System | Fire Protection Engineers, Chennai",
    description: since
      ? `Since ${since}, Aswin Fire System has designed, supplied, installed and maintained fire protection systems for hospitals, industry and enterprises across South India.`
      : "Aswin Fire System designs, supplies, installs and maintains fire protection systems for hospitals, industry and enterprises across South India.",
  },
  eyebrow: "About Us",
  h1: "Engineering fire safety you can rely on",
  subheading:
    "A Chennai-headquartered fire protection system integrator, trusted by clients, consultants and authorities for more than a decade.",
  heroImage: stock.teamPPE,
  heroAlt: "Engineering team in hard hats and safety vests on site",

  whoWeAre: {
    eyebrow: "Who we are",
    heading: "A fire protection, safety and security system integrator",
    paragraphs: [
      `Aswin Fire System Pvt. Ltd. (formerly Aswin Engineers) is a fire protection, safety and security system integrator headquartered in Chennai. ${
        since ? `Since ${since}, we have` : "We have"
      } designed, supplied, installed, tested and commissioned fire protection systems for hospitals, IT campuses, hotels, factories, power plants and public infrastructure.`,
      "We source our equipment from select international manufacturers and engineer every system to NFPA, FM, UL and National Building Code of India requirements. Our work spans Tamil Nadu, Andhra Pradesh, Telangana, Karnataka, Kerala, Puducherry, Gujarat, Odisha and Uttar Pradesh.",
      "Today we are a trusted name among end clients such as industry and facility owners, as well as MEP consultants, architects and fire officials, for systems that perform when it matters.",
    ],
  },

  mdMessage: {
    eyebrow: "Message from the Managing Director",
    quote:
      "Fire protection is not a product you buy once; it is a responsibility you carry for the life of a building. At Aswin, we design every system as if our own families worked inside it, and we stay with our clients long after handover.",
    name: "Ashok Kumar",
    role: "Managing Director",
    // TODO: add 1–2 personal lines on the company's journey (appended to the quote when set).
    journey: null,
  },

  vision: "To be South India's most trusted fire protection engineering partner for critical facilities.",
  mission:
    "To offer the right products, professional installation, rigorous testing and responsive service, so that every system we deliver performs at peak efficiency and every client is fully protected.",

  values: [
    { title: "Safety first", text: "Every decision starts with the safety of people and property." },
    { title: "Engineering integrity", text: "We design to code, never to the lowest common denominator." },
    { title: "Accountability", text: "One team owns the project from survey to AMC." },
    { title: "Responsiveness", text: "When a system needs attention, we are there." },
  ],

  engineering: {
    heading: "What sets our engineering apart",
    columns: ["Stage", "What we do"],
    rows: [
      ["Design engineering", "Site surveys, hazard analysis, hydraulic calculations, computer-aided design and BOQs"],
      ["Execution", "Skilled installation teams, quality supervision, testing and commissioning to standard"],
      ["After-sales service", "Operator training, preventive maintenance, breakdown analysis and AMC"],
    ],
  },

  teamHeading: "Our team",
  certificationsHeading: "Certifications & registrations",
  partnersHeading: "Technology partners",
  standardsHeading: "Standards we follow",
  standards: ["NFPA", "FM Global", "UL", "National Building Code of India (NBC 2016)", "TAC", "IS standards", "OISD for oil & gas"],

  cta: {
    heading: "Want to know more about Aswin?",
    text: "Get our company profile or speak directly with our team.",
    buttons: [ctas.companyProfile, ctas.talkTeam, ctas.whatsapp],
  },
};

// Technology partners (real names from the doc; rendered as typographic tiles).
export const technologyPartners = [
  { name: "ANSUL", origin: "USA", note: "Kitchen & special hazard suppression" },
  { name: "Inergen", origin: null, note: "Inert gas suppression" },
  { name: "Sapphire", origin: null, note: "Clean agent suppression" },
];
