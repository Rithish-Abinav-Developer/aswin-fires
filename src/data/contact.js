import { P } from "@/lib/media";
import { siteConfig } from "./siteConfig";
import { ctas } from "./navigation";

// Page 9 – Contact / Get a Quote
export const contactPage = {
  seo: {
    title: "Contact Aswin Fire System | Get a Fire Protection Quote, Chennai",
    description:
      "Request a quote or free site survey for fire hydrant, sprinkler, alarm or suppression systems. Call 044-2381 4027 or message us on WhatsApp.",
  },
  eyebrow: "Contact",
  h1: "Let's talk about your fire safety requirements",
  intro: `Tell us about your project and our engineers will get back to you${
    siteConfig.responseTime ? ` within ${siteConfig.responseTime}` : ""
  }. For urgent breakdowns, call us directly.`,
  heroImage: P("pump room - borg.jpg"),
  heroAlt: "Fire pump room with diesel and electric pumps",
  serviceCoverageHeading: "Service coverage",
  quickLinks: [ctas.siteSurvey, ctas.requestAmcQuote, ctas.companyProfile, ctas.careers],
};

// Quote form (from the doc's field table)
export const quoteForm = {
  heading: "Request a quote",
  systemOptions: [
    "Water-based firefighting",
    "Fire alarm",
    "Gas suppression",
    "Passive protection",
    "Security & ELV",
    "Fire vehicles / equipment",
    "AMC",
    "Not sure",
  ],
  projectTypes: ["New installation", "Upgrade / retrofit", "AMC / service", "Equipment supply"],
  uploadNote: "PDF, DWG, XLS; max 10 MB",
  consent: "I agree to be contacted about my enquiry.",
  submitLabel: "Send Enquiry",
};

// Home closing CTA short form
// Contact page form (the Get a Quote page keeps the full quote form)
export const contactForm = {
  heading: "Send us a message",
  fields: { name: "Name", email: "Email", phone: "Phone number", location: "Location", message: "Message" },
  submitLabel: "Send Message",
};

export const callbackForm = {
  fields: ["Name", "Phone", "Company", "Requirement", "Message"],
  submitLabel: "Request a Call Back",
};
