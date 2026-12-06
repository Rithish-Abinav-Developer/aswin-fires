import { L, P } from "@/lib/media";
import { ctas } from "./navigation";

// Page 8 – Clients
export const clientsPage = {
  seo: {
    title: "Our Clients | Hospitals, IT, Industry & Hospitality | Aswin Fire",
    description:
      "Apollo Hospitals, CMC Vellore, Hyatt Regency, TCS, Oracle, Siemens and 60+ organisations trust Aswin Fire to protect their people and facilities.",
  },
  eyebrow: "Clients",
  h1: "Trusted by 60+ organisations across India",
  intro:
    "Hospitals, global technology companies, banks, manufacturers and hotels rely on Aswin to design, install and maintain their fire protection systems. Many have worked with us for years.",
  heroImage: P("Site demo 6.jpg"),
  heroAlt: "Engineers and client staff during a hydrant flow demonstration",
  trustLabel: "Trusted by leading hospitals, enterprises and industries",
  cta: {
    heading: "Join the organisations that trust Aswin.",
    text: "See what we have built, or tell us what you need protected.",
    buttons: [ctas.viewCaseStudies, ctas.getQuote],
  },
};

export const sectorTabs = [
  { key: "all", label: "All" },
  { key: "healthcare", label: "Healthcare" },
  { key: "it", label: "IT / ITES" },
  { key: "banking", label: "Banking & financial" },
  { key: "engineering", label: "Engineering & automotive" },
  { key: "hospitality", label: "Hospitality & media" },
  { key: "telecom", label: "Telecom" },
  { key: "others", label: "Others" },
];

// Sector table from the doc (bracketed "[others]" entries removed).
export const sectorTable = {
  columns: ["Sector", "Clients"],
  rows: [
    ["Healthcare", "Apollo Hospitals (multiple sites), CMC Vellore, Homi Bhabha Cancer Hospital (Varanasi)"],
    ["IT / ITES", "TCS, Oracle"],
    ["Banking & financial", "HDFC Cards, Bank of Baroda"],
    ["Engineering & automotive", "Siemens, TVS Motor, Brakes India"],
    ["Hospitality & media", "Hyatt Regency Chennai, Vijay TV"],
    ["Telecom", "Vodafone"],
  ],
};
export const otherSectors = [
  "Cement & power",
  "Chemicals & pharma",
  "Petroleum",
  "Infrastructure",
  "Residential",
  "Retail",
  "Warehousing",
  "Government",
  "Education",
];

const c = (name, file, sector) => ({ name, logo: L(file), sector });

// Every file in seed-assets/client logos, matched to a sector by name.
export const clientLogos = [
  c("Apollo Speciality Hospital", "apollo speciality.jpg", "healthcare"),
  c("CMC Vellore", "cmc.jpg", "healthcare"),
  c("CMC Vellore – Dr. Paul Brand Centre", "cmc.png", "healthcare"),
  c("Vee Care Hospital", "v care.jpg", "healthcare"),
  c("B. Braun", "b braun.jpg", "healthcare"),
  c("Johnson & Johnson", "j&j.JPG", "healthcare"),
  c("Karpagam College of Pharmacy", "karpagam medical college.jpg", "healthcare"),
  c("Zoho", "zoho.png", "it"),
  c("Kumaran Systems", "kumaran systems.jpg", "it"),
  c("Justdial", "just dial.jpg", "it"),
  c("TE Software", "te software.JPG", "it"),
  c("Bank of Baroda", "BOB.jpg", "banking"),
  c("Siemens", "siemens.jpg", "engineering"),
  c("Brakes India", "brakes india.gif", "engineering"),
  c("TVS Electronics", "tvs electronics.JPG", "engineering"),
  c("Harita", "Harita.JPG", "engineering"),
  c("Tube Investments of India", "Tube investments of india logo.png", "engineering"),
  c("BorgWarner", "BorgWarner.svg.png", "engineering"),
  c("Schwing Stetter", "schwing stetter.jpg", "engineering"),
  c("Shriram EPC", "shriram epc.jpg", "engineering"),
  c("IVRCL", "ivrcl.jpg", "engineering"),
  c("Tata Projects", "tata Project logo.png", "engineering"),
  c("Taoka", "taoka.JPG", "engineering"),
  c("SPEL Semiconductor", "spel.JPG", "engineering"),
  c("Halda – Rayala Corporation", "halda.jpg", "engineering"),
  c("ETA", "eta.png", "engineering"),
  c("BKR Grand Hotel", "BKR.png", "hospitality"),
  c("Park Plaza", "park plaza.jpg", "hospitality"),
  c("The Pride Hotel", "pride hotel.jpg", "hospitality"),
  c("Harrisons", "harrison.jpg", "hospitality"),
  c("Quality Inn Sabari", "sabari inn.jpg", "hospitality"),
  c("Sabari", "sabari.jpg", "hospitality"),
  c("Wonderla", "wonderla.png", "hospitality"),
  c("Mayajaal", "mayajall.jpg", "hospitality"),
  c("Andhra Club", "andhra club.jpg", "hospitality"),
  c("MVRC Hall", "mvrc hall.JPG", "hospitality"),
  c("Vijay TV", "vijay tv.jpg", "hospitality"),
  c("Raj TV", "raj tv.jpg", "hospitality"),
  c("Mentor Media", "mentor.JPG", "hospitality"),
  c("Vodafone", "vodafone.jpg", "telecom"),
  c("Hutch", "hutch.jpg", "telecom"),
  c("Indus", "indus.jpg", "telecom"),
  c("C-DOT Alcatel Research Centre", "cdot alcatel.jpg", "telecom"),
  c("Aster", "aster.JPG", "telecom"),
  c("Parle Agro", "Parle_Agro_Logo.png", "others"),
  c("Hatsun Agro Product", "hatsun hap-logo.png", "others"),
  c("Asian Paints", "asian paints.jpg", "others"),
  c("Madura Coats", "madura coats.jpg", "others"),
  c("Ramco Cement", "ramco.jpg", "others"),
  c("Zuari Cement", "zuari cement.jpg", "others"),
  c("SPIC Pharma", "spic.jpg", "others"),
  c("Vinkem", "vinkem.JPG", "others"),
  c("Pon Pure Chemicals Group", "Pon pure group.png", "others"),
  c("Sara Lee", "saralee.JPG", "others"),
  c("Hirdaramani Group", "regency.JPG", "others"),
  c("Steel Shoppe", "steel shopee logo.jpeg", "others"),
  c("Star Boxes", "star boxes.jpg", "others"),
  c("Kenmore", "kenmore.jpg", "others"),
  c("Bhoomi & Buildings", "bhoomi.jpg", "others"),
  c("Baashyaam", "bashyam.png", "others"),
  c("Antony Associates", "anto.jpg", "others"),
  c("Blue Dart", "Blue dart.jpg", "others"),
  c("Jet Airways", "jet airways.jpg", "others"),
  c("American International School Chennai", "american school.JPG", "others"),
  c("Karpagam University", "karpagam university.jpg", "others"),
  c("Karunya University", "karunya.JPG", "others"),
  c("Villgro", "villgro.JPG", "others"),
];

// Named clients from the doc without a logo file: shown as text.
export const textClients = [
  { name: "Hyatt Regency Chennai", sector: "hospitality" },
  { name: "TCS", sector: "it" },
  { name: "Oracle", sector: "it" },
  { name: "HDFC Cards", sector: "banking" },
  { name: "TVS Motor", sector: "engineering" },
  { name: "Homi Bhabha Cancer Hospital", sector: "healthcare" },
];

// Home trust strip: the doc's named logos first, then everything else.
const trustFirst = ["Apollo Speciality Hospital", "CMC Vellore", "Siemens", "Bank of Baroda", "Brakes India", "Vodafone"];
export const trustLogos = [
  ...trustFirst.map((n) => clientLogos.find((l) => l.name === n)),
  ...clientLogos.filter((l) => !trustFirst.includes(l.name)),
];

export const regionalPresence = [
  { state: "Tamil Nadu", cities: ["Chennai", "Coimbatore", "Madurai", "Hosur", "Sriperumbudur", "Cuddalore", "Kodaikanal"] },
  { state: "Andhra Pradesh", cities: ["Nellore", "Vizag", "Rajahmundry", "Sri City"] },
  { state: "Telangana", cities: ["Hyderabad"] },
  { state: "Karnataka", cities: ["Bengaluru", "Mysuru"] },
  { state: "Kerala", cities: ["Kochi"] },
  { state: "Puducherry", cities: [] },
  { state: "Gujarat", cities: [] },
  { state: "Odisha", cities: [] },
  { state: "Uttar Pradesh", cities: ["Varanasi"] },
];
