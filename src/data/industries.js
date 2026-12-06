import { P, stock } from "@/lib/media";
import { ctas } from "./navigation";

// Page 4 – Industries. `tile` = short label used on the Home tiles.
export const industriesPage = {
  seo: {
    title: "Fire Protection for Hospitals, Industry & Commercial Buildings | Aswin",
    description:
      "Industry-specific fire protection for healthcare, power, manufacturing, IT, hospitality, oil & gas, residential and government facilities across South India.",
  },
  eyebrow: "Industries",
  h1: "Fire protection engineered for your industry",
  intro:
    "Every sector has its own hazards, codes and operating realities. We have protected hospitals, power plants, IT campuses, hotels and factories, and we design each system around how your facility actually runs.",
  heroImage: P("HVWS -siemens2.JPG"),
  heroAlt: "HVWS pipework installed around a power transformer",
  cta: {
    heading: "Don't see your industry?",
    text: "Our engineers protect facilities of every kind.",
    buttons: [ctas.talkSpecialist, ctas.whatsapp],
  },
};

export const industries = [
  {
    id: "healthcare",
    icon: "HeartPulse",
    title: "Healthcare & hospitals",
    tile: "Healthcare",
    image: stock.hospital,
    alt: "Hospital lobby and reception area",
    text: "Hospitals cannot simply evacuate. Patients on life support, operating theatres and ICUs need fire protection that detects early, contains fire and keeps critical areas running.",
    systems: ["Addressable fire alarm", "Sprinklers", "Hydrants", "Clean-agent suppression for data and imaging rooms", "Kitchen suppression", "Passive protection"],
    clients: ["Apollo Hospitals (multiple sites)", "CMC Vellore", "Homi Bhabha Cancer Hospital (Varanasi)"],
  },
  {
    id: "power",
    icon: "Zap",
    title: "Power, utilities & cement",
    tile: "Power & Utilities",
    image: P("HVWS -siemens.JPG"),
    alt: "High velocity water spray pipework around a transformer",
    text: "Transformers, switchyards, cable galleries, coal yards and fuel stores carry high-energy fire risks that need fast, heavy-duty protection.",
    systems: ["HVWS for transformers", "MVWS", "Deluge", "Coal yard sprinklers", "Foam systems", "CO2 flooding", "Fire-retardant cable coatings"],
    clients: [],
  },
  {
    id: "manufacturing",
    icon: "Factory",
    title: "Manufacturing & automotive",
    tile: "Manufacturing & Cement",
    image: stock.factory,
    alt: "Engineers working on an automotive production line",
    text: "Production lines, paint shops, stores and utilities need protection that matches each process and keeps downtime low.",
    systems: ["Yard hydrants", "Sprinklers", "Foam", "Panel suppression", "Fire alarm"],
    clients: ["TVS Motor", "Brakes India"],
  },
  {
    id: "it",
    icon: "Server",
    title: "IT, data centres & commercial offices",
    tile: "IT, Data Centres & Commercial",
    image: stock.dataCentre,
    alt: "Rows of server racks in a data centre",
    text: "Data and uptime are the business. Server rooms need suppression that leaves no residue; office floors need reliable detection and sprinklers.",
    systems: ["FM-200 / Inergen / Novec suppression", "Early-warning smoke detection", "Addressable alarm", "Sprinklers", "Access control and CCTV"],
    clients: ["TCS", "Oracle", "Siemens", "HDFC", "Bank of Baroda"],
  },
  {
    id: "hospitality",
    icon: "Hotel",
    title: "Hospitality, malls & entertainment",
    tile: "Hospitality & Retail",
    image: stock.hotel,
    alt: "Modern hotel lobby with lounge seating",
    text: "Hotels, malls and multiplexes host large crowds and busy kitchens, where safe, fast evacuation is critical.",
    systems: ["Sprinklers", "Hydrants", "Voice evacuation", "Kitchen hood suppression", "CCTV"],
    clients: ["Hyatt Regency Chennai", "Vijay TV"],
  },
  {
    id: "oil-gas",
    icon: "Fuel",
    title: "Oil, gas, chemicals & pharma",
    tile: "Oil, Gas & Chemicals",
    image: stock.refinery,
    alt: "Industrial refinery with storage tanks and pipework",
    text: "Flammable liquids and gases demand engineered foam, spray and suppression systems built to strict standards.",
    systems: ["MVWS for LPG bullets and tanks", "Foam systems", "Deluge", "Water monitors", "Fire tenders"],
    clients: [],
  },
  {
    id: "residential",
    icon: "Building2",
    title: "Residential, infrastructure & warehousing",
    tile: "Residential & Infrastructure",
    image: stock.residential,
    alt: "Modern high-rise residential towers",
    text: "High-rise residences, IT parks and warehouses need code-compliant systems that pass fire NOC and are easy to maintain.",
    systems: ["Wet risers", "Hydrants", "Sprinklers", "Fire alarm", "Pump rooms"],
    clients: [],
  },
  {
    id: "government",
    icon: "Landmark",
    title: "Government, education & telecom",
    tile: "Government & Education",
    image: stock.campus,
    alt: "University campus building",
    text: "Public buildings, campuses and telecom sites need dependable protection with full documentation.",
    systems: ["Fire alarm", "Hydrants", "Gas suppression for telecom shelters", "Extinguishers"],
    clients: ["Vodafone"],
  },
];

export const getIndustry = (id) => industries.find((i) => i.id === id);
