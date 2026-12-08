// Global company settings. Values set to null/[] are UNCONFIRMED in the content
// document. Any line, stat or section that depends on them stays hidden until filled in.

export const siteConfig = {
  name: "Aswin Fire System Pvt. Ltd.",
  brand: "Aswin Fire",
  formerly: "Aswin Engineers",
  tagline: "Fire protection engineering · Chennai",
  // TODO: confirm the production domain (doc suggests info@aswinfire.in).
  siteUrl: "https://aswinfire.in",

  // TODO: "logo.jpg" was not found in seed-assets. Add it to /public/seed-assets and set
  // e.g. logo: "/seed-assets/logo.jpg". Until then a typographic logo is shown.
  logo: null,
  logoHasWhiteBackground: true,

  // TODO: seed-assets/Founder/main-founder.jpg was not found. When added, set
  // founderImage: "/seed-assets/Founder/main-founder.jpg".
  founderImage: null,

  // ── Unconfirmed figures (hidden while null) ───────────────────────────
  foundedYear: null, // TODO: e.g. 2005 → shows "Since 2005"
  yearsExperience: null, // TODO: e.g. 20 → "20+ years" stat and hero line
  projectsCount: null, // TODO: e.g. 500 → "500+ projects" stat
  responseTime: null, // TODO: e.g. "2 working hours" (contact intro)
  workingHours: null, // TODO: e.g. "Mon–Sat, 9:30 am – 6:30 pm"

  // Confirmed figures
  clientsCount: 60,
  sectorsCount: 20,
  statesCount: 9,
  years:16,
  // ── Contact ───────────────────────────────────────────────────────────
  phones: {
    office: [
      { display: "044-2381 4027", href: "tel:+914423814027" },
      { display: "044-2381 4018", href: "tel:+914423814018" },
    ],
    mobile: { display: "+91 98417 33414", href: "tel:+919841733414" },
    md: { name: "Mr. Ashok Kumar", display: "+91 94443 85793", href: "tel:+919444385793" },
  },
  email: "aswinfire@gmail.com",
  // TODO: switch to the recommended domain address once it is live.
  emailAlternative: "info@aswinfire.in",
  whatsappUrl: "https://wa.me/919841733414",
  address: {
    line1: "57, 1st Floor, Jones Road",
    locality: "Saidapet",
    city: "Chennai",
    postalCode: "600 015",
    region: "Tamil Nadu",
    country: "IN",
    full: "57, 1st Floor, Jones Road, Saidapet, Chennai – 600 015, Tamil Nadu",
  },
  mapEmbedUrl:
    "https://maps.google.com/maps?q=57%20Jones%20Road%2C%20Saidapet%2C%20Chennai%20600015&t=&z=16&ie=UTF8&iwloc=&output=embed",
  serviceCoverage:
    "Chennai and all of Tamil Nadu, Andhra Pradesh, Telangana, Karnataka, Kerala and Puducherry, with projects delivered in Gujarat, Odisha and Uttar Pradesh.",
  states: [
    "Tamil Nadu",
    "Andhra Pradesh",
    "Telangana",
    "Karnataka",
    "Kerala",
    "Puducherry",
    "Gujarat",
    "Odisha",
    "Uttar Pradesh",
  ],
  standards: ["NFPA", "FM Global", "UL", "NBC 2016"],

  // ── Downloads (CTAs fall back to /contact while null) ─────────────────
  privacyPolicyUrl: null, // TODO: privacy policy page for the quote-form consent link
  companyProfilePdf: null, // TODO: add company profile PDF
  productCataloguePdf: null, // TODO: add product catalogue PDF

  // ── Unconfirmed offers & content blocks ───────────────────────────────
  fireRatedDoorsConfirmed: false, // TODO: passive page "Fire-rated doors and dampers"
  aspiratingDetectionConfirmed: false, // TODO: detection page "Aspirating smoke detection (VESDA)"
  componentListing: null, // TODO: e.g. "UL/FM-listed" → "Supply of UL/FM-listed components"
  amcVisitFrequency: null, // TODO: e.g. "monthly / quarterly"
  breakdownResponse: null, // TODO: e.g. { within: "4 hours", area: "Chennai" }
  authorisedBrandsLine: null, // TODO: e.g. "Authorised to supply and install ANSUL and Inergen."
  partnerBrands: [], // TODO: authorised brand names/logos for the Products page
  certificationBadges: [], // TODO: e.g. ["ISO 9001:2015", "Fire licence no. …", "MSME / Udyam"]
  testimonials: [], // TODO: { quote, name, role, organisation }
  team: [], // TODO: { name, role, qualification, experience, image }
};

/** "Since 2005" or null */
export const sinceLabel = () => (siteConfig.foundedYear ? `Since ${siteConfig.foundedYear}` : null);

/** Download CTA target: the PDF when available, otherwise the contact page. */
export const downloadHref = (pdf) => pdf || "/contact";
