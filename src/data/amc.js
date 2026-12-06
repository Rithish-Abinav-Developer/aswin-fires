import { P } from "@/lib/media";
import { siteConfig } from "./siteConfig";
import { ctas } from "./navigation";

// Page 7 – AMC & Maintenance
const freq = siteConfig.amcVisitFrequency;
const br = siteConfig.breakdownResponse;

export const amcPage = {
  seo: {
    title: "Fire Fighting AMC & Maintenance Services in Chennai | Aswin Fire",
    description:
      "Annual maintenance contracts for fire hydrant, sprinkler, fire alarm and suppression systems. Inspection, testing, refilling, training and breakdown support.",
  },
  eyebrow: "AMC & Maintenance",
  h1: "Fire system AMC & maintenance",
  intro:
    "A fire system that has not been maintained is a system you cannot trust. Our annual maintenance contracts keep your hydrants, sprinklers, alarms and suppression systems ready to perform, inspection-ready and compliant.",
  heroImage: P("pump room(1).JPG"),
  heroAlt: "Technician checking a diesel fire pump during maintenance",
  coversHeading: "What our AMC covers",
  covers: [
    freq ? `Scheduled preventive maintenance visits (${freq})` : "Scheduled preventive maintenance visits",
    "Fire pump performance testing and diesel engine checks",
    "Hydrant, hose and valve inspection",
    "Sprinkler and alarm valve testing",
    "Fire alarm device testing and panel health checks",
    "Gas suppression cylinder weighing and pressure checks",
    "Extinguisher inspection, refilling and hydro-testing",
    "Service reports and records for audits and fire NOC renewal",
    br ? `Breakdown response within ${br.within} in ${br.area}` : "Breakdown response",
  ],
  plansHeading: "AMC plans",
  // TODO: confirm plan names, visit frequency and response times; fill `includes` to show them.
  plans: [
    { name: "Essential", bestFor: "Small buildings, single system", includes: null },
    { name: "Comprehensive", bestFor: "Multi-system buildings", includes: null },
    { name: "Critical Care", bestFor: "Hospitals, data centres, plants", includes: null, highlight: true },
  ],
  servicesHeading: "Other services",
  services: [
    { icon: "ClipboardCheck", title: "Fire safety audits", text: "Compliance review against NBC and local rules, with a prioritised action list." },
    { icon: "Wrench", title: "System upgrades & retrofits", text: "Modernising old panels, pumps and pipework." },
    { icon: "GraduationCap", title: "Operator & fire-warden training", text: "Hands-on training for your staff, including free product demonstrations." },
    { icon: "FileText", title: "Fire NOC documentation support", text: "Drawings and records for approvals and renewals." },
  ],
  // Photos from training sessions and product demonstrations
  trainingGallery: [
    { src: P("site demo10.jpg"), alt: "Hydrant jet demonstration on a campus field" },
    { src: P("site demo11.jpg"), alt: "Trainee handling a branch pipe under supervision" },
    { src: P("site demo12.jpg"), alt: "Fire-warden training with a hose line" },
    { src: P("site demo13.jpg"), alt: "Long-range water jet during training" },
    { src: P("site demo14.jpg"), alt: "Hoses laid out during a drill" },
    { src: P("site demo.jpg"), alt: "Hose reel cabinet briefing for staff" },
    { src: P("site demo2.jpg"), alt: "Technicians coupling a hose to a branch pipe" },
    { src: P("site demo3.jpg"), alt: "Branch pipe nozzle on a hose" },
    { src: P("site demo4.jpg"), alt: "Instructor guiding a trainee on a hose line" },
    { src: P("site demo5.jpg"), alt: "Water jet arcing across a training ground" },
    { src: P("site demo6.jpg"), alt: "High-pressure jet demonstration" },
    { src: P("site demo7.jpg"), alt: "Hydrant flow trial beside a building" },
    { src: P("site demo8.jpg"), alt: "Branch pipe resting on grass after a drill" },
    { src: P("site demo9.jpg"), alt: "Two trainees operating a hose line" },
    { src: P("Site demo 1.jpg"), alt: "Engineers briefing staff before a demonstration" },
    { src: P("Site demo 2.jpg"), alt: "Hydrant jet demonstration outdoors" },
    { src: P("Site demo 3.jpg"), alt: "Water jet test near a building" },
    { src: P("Site demo 4.jpg"), alt: "Hose trial beneath a covered walkway" },
    { src: P("demo -.png"), alt: "Engineers watching a water jet test" },
    { src: P("site comissioning.jpg"), alt: "Fire officials and engineers at a pump room commissioning" },
  ],
  takeover: {
    heading: "We maintain systems we didn't install",
    text: "Took over a building with an existing system? We audit it, bring it up to standard and take over maintenance.",
  },
  cta: {
    heading: "Is your AMC due for renewal?",
    text: "Get a free inspection.",
    buttons: [ctas.requestAmcQuote, ctas.whatsapp],
  },
};
