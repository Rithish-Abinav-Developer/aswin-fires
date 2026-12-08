import { siteConfig, downloadHref } from "./siteConfig";

// Every CTA label from the content doc mapped to its route (see CTA rule).
const office = siteConfig.phones.office[0].href;
export const ctas = {
  getQuote: { label: "Get a Quote", href: "/get-a-quote" },
  requestQuote: { label: "Request a Quote", href: "/get-a-quote" },
  requestAmcQuote: { label: "Request AMC Quote", href: "/get-a-quote" },
  sendEnquiry: { label: "Send an Enquiry", href: "/get-a-quote" },
  startConversation: { label: "Start a Conversation", href: "/get-a-quote" },
  siteSurvey: { label: "Book a Free Site Survey", href: "/get-a-quote?type=survey" },
  talkEngineer: { label: "Talk to an Engineer", href: office },
  talkTeam: { label: "Talk to Our Team", href: office },
  talkSpecialist: { label: "Talk to a Specialist", href: office },
  whatsapp: { label: "WhatsApp Us", href: siteConfig.whatsappUrl, whatsapp: true },
  exploreSolutions: { label: "Explore Our Solutions", href: "/solutions" },
  viewProjects: { label: "View Our Projects", href: "/projects" },
  viewAllProjects: { label: "View all projects", href: "/projects" },
  viewCaseStudies: { label: "View Case Studies", href: "/projects" },
  seeIndustries: { label: "See all industries", href: "/industries" },
  companyProfile: { label: "Download Company Profile", href: downloadHref(siteConfig.companyProfilePdf) },
  productCatalogue: { label: "Download Product Catalogue", href: downloadHref(siteConfig.productCataloguePdf) },
  careers: { label: "Careers", href: "/careers" },
};

// Home is reached via the logo; Clients now lives on the Projects page; AMC sits in the Solutions menu.
export const mainNav = [
  { label: "About Us", href: "/about" },
  { label: "Solutions", href: "/solutions", mega: "solutions", also: ["/amc-maintenance"] },
  { label: "Industries", href: "/industries", mega: "industries" },
  { label: "Projects", href: "/projects" },
  { label: "Products & Equipment", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Products", href: "/products" },
  { label: "AMC", href: "/amc-maintenance" },
  { label: "Clients", href: "/clients" },
  { label: "Careers", href: "/careers" },
];

