import { P, stock } from "@/lib/media";
import { siteConfig } from "./siteConfig";
import { ctas } from "./navigation";

// Solutions hub (Page 3)
export const solutionsHub = {
  seo: {
    title: "Fire Protection Solutions | Hydrant, Sprinkler, Alarm, Suppression",
    description:
      "Explore Aswin's fire protection solutions: water-based firefighting, fire alarm, gas suppression, passive fire protection and security systems, designed to NFPA and NBC.",
  },
  eyebrow: "Solutions",
  h1: "Fire protection solutions for every hazard",
  subheading:
    "Five solution families, one engineering team, and complete accountability from design to maintenance.",
  heroImage: P("sprinkler systems.jpg"),
  heroAlt: "Automatic sprinkler head discharging water over flames",
  intro:
    "Every building and plant carries a different fire risk. A hospital ward, a server room, a transformer yard and a commercial kitchen each need a different response. We assess the hazard, select the right technology and engineer a system that meets code and fits the way your facility operates.",
  cta: {
    heading: "Not sure which system you need?",
    text: "Our engineers will visit your site, assess the hazards and recommend the right combination of systems, at no cost.",
    buttons: [ctas.siteSurvey],
  },
};

const scopeListing = siteConfig.componentListing
  ? `Supply of ${siteConfig.componentListing} components`
  : "Supply of components";

// The five solution pages (Pages 3a–3e). Order = sitemap order.
export const solutions = [
  {
    slug: "water-based-firefighting",
    systemKey: "water",
    icon: "Droplets",
    title: "Water-Based Firefighting Systems",
    cardTitle: "Water-Based Firefighting",
    oneLiner: "Hydrants, sprinklers, MVWS/HVWS, deluge, foam and fire pump rooms.",
    hubDescription:
      "Fire hydrant and wet riser systems, automatic sprinklers, MVWS and HVWS water spray, deluge, water curtains, foam systems, water mist and fire pump rooms.",
    exploreLabel: "Explore water-based systems",
    seo: {
      title: "Fire Hydrant, Sprinkler & MVWS Systems in Chennai | Aswin Fire",
      description:
        "Design, installation and commissioning of fire hydrant, sprinkler, MVWS/HVWS, deluge, foam and pump room systems to NFPA, FM, UL and NBC standards.",
    },
    h1: "Water-based firefighting systems",
    intro:
      "Water remains the most effective way to control and extinguish fires in most occupancies. We design complete water-based systems, from the fire water tank and pump house to the last sprinkler head, and commission them to perform at full design pressure.",
    heroImage: P("pump room ...JPG"),
    heroAlt: "Fire pump room with diesel and electric fire pumps and red-painted pipework",
    featureImage: P("pump room - borg warner1.JPG"),
    featureAlt: "Commissioned fire pump house with red pipework and pump sets",
    systems: {
      heading: "Systems we deliver",
      type: "table",
      columns: ["System", "What it does", "Typical applications"],
      rows: [
        ["Fire hydrant & wet riser", "Hydrant valves, hose reels, wet risers and down-comers give firefighters pressurised water on every floor", "High-rises, hospitals, malls, factories"],
        ["Yard hydrant", "External ring main with hydrants and water monitors around a site", "Plants, warehouses, campuses"],
        ["Automatic sprinkler", "Heat-activated sprinkler heads control a fire at its origin, automatically", "Offices, hotels, hospitals, warehouses"],
        ["MVWS (medium velocity water spray)", "Spray nozzles cool exposed surfaces and control fires", "LPG bullets, fuel tanks, cable galleries"],
        ["HVWS (high velocity water spray)", "High-velocity spray extinguishes oil fires", "Transformers, switchyards, power stations"],
        ["Deluge & water curtain", "Open-nozzle systems that release water over a whole area at once", "Hazardous areas, separation between zones"],
        ["Foam systems (medium & high expansion)", "Foam blankets smother flammable-liquid fires", "Fuel storage, chemical plants, hangars"],
        ["Water mist", "Fine droplets cool and smother with minimal water", "Heritage sites, machinery spaces, kitchens"],
        ["Coal yard sprinkler", "Sprinkler and spray protection for coal storage and handling", "Thermal power and cement plants"],
        ["Fire pump house", "Electric, diesel and jockey pumps, controllers and hydro-pneumatic systems", "Every water-based installation"],
      ],
    },
    sections: [],
    scope: {
      style: "steps",
      items: [
        "Hazard classification and code review (NBC, NFPA 13/14/15/20, TAC)",
        "Hydraulic calculations and pipe sizing",
        "Pump selection and pump-room layout",
        "Shop drawings and BOQ",
        scopeListing,
        "Fabrication, erection and pressure testing",
        "Commissioning, flow tests and handover documentation",
        "AMC and periodic testing",
      ],
    },
    why: {
      heading: "Why Aswin for water-based systems",
      points: [
        "Experience from high-rise hospitals to switchyards and coal yards",
        "In-house design and installation teams, so nothing is lost between drawing and site",
        "Systems tested to full design flow and pressure before handover",
      ],
    },
    gallery: [
      { src: P("Fire Tank.jpeg"), alt: "Steel fire water storage tank beside a pump house" },
      { src: P("Fire Water Tank(1).jpg"), alt: "Fire water tank with access ladder and pipework" },
      { src: P("Fire Water Tanks(1).JPG"), alt: "Twin fire water tanks under construction" },
      { src: P("Fire tank Water - 700  KL(1).jpg"), alt: "700 KL fire water storage tank" },
      { src: P("foam tranformer.jpg"), alt: "Water spray system discharging around a transformer" },
      { src: P("foam tranformer 1.jpg"), alt: "HVWS discharge test on a power transformer" },
      { src: P("Site demo 5.jpg"), alt: "Water spray discharge test outside a building" },
      { src: P("Site demo 6.jpg"), alt: "Engineers witnessing a hydrant flow test" },
    ],
    faqs: [
      { q: "Is a sprinkler system mandatory for my building?", a: "It depends on the building's height, occupancy and floor area under the National Building Code and local fire service rules. Our engineers can confirm the requirement during a site survey." },
      { q: "What is the difference between MVWS and HVWS?", a: "MVWS uses medium-velocity spray mainly to cool and control fires on tanks and vessels. HVWS uses high-velocity spray to extinguish oil fires, typically on transformers." },
      { q: "Do you provide fire pump rooms as a complete package?", a: "Yes. We design, supply, install and commission complete pump houses, including pumps, controllers, piping and valves." },
    ],
    cta: {
      heading: "Need a hydrant, sprinkler or spray system?",
      buttons: [ctas.requestQuote, ctas.talkEngineer, ctas.whatsapp],
    },
  },
  {
    slug: "fire-detection-alarm",
    systemKey: "detection",
    icon: "BellRing",
    title: "Fire Detection & Alarm Systems",
    cardTitle: "Fire Detection & Alarm",
    oneLiner: "Conventional and addressable alarm, beam detectors and PA / voice evacuation.",
    hubDescription:
      "Conventional and analogue addressable fire alarm, networked panels, beam and aspirating detection, public address and voice evacuation.",
    exploreLabel: "Explore detection systems",
    seo: {
      title: "Addressable Fire Alarm Systems in Chennai | Aswin Fire",
      description:
        "Conventional and addressable fire alarm, beam detection, PA and voice evacuation systems, designed, installed and maintained by Aswin Fire across South India.",
    },
    h1: "Fire detection & alarm systems",
    intro:
      "The first minutes of a fire decide its outcome. Our detection and alarm systems find fire and smoke early, alert occupants clearly and tell responders exactly where to go.",
    heroImage: P("Fire alram.jpg"),
    heroAlt: "Addressable fire alarm control panel with detectors and manual call point",
    featureImage: P("Fire alar,m system - parle.jpg"),
    featureAlt: "Installed fire alarm control panel on site",
    systems: {
      heading: "Systems we deliver",
      type: "list",
      items: [
        { title: "Conventional fire alarm systems", text: "Zone-based detection for small and medium buildings, simple and economical.", icon: "BellRing" },
        { title: "Analogue addressable fire alarm systems", text: "Each detector reports its exact location, with fewer false alarms and faster response; suited to hospitals, IT parks and high-rises.", icon: "Target" },
        { title: "Networked fire alarm systems", text: "Multiple panels across buildings or campuses linked to one control room.", icon: "Radio" },
        { title: "Beam detectors", text: "Smoke detection for atriums, warehouses and large open spaces.", icon: "Eye" },
        ...(siteConfig.aspiratingDetectionConfirmed
          ? [{ title: "Aspirating smoke detection (air sampling / VESDA)", text: "Very early warning for data centres and clean rooms.", icon: "Fan" }]
          : []),
        { title: "Manual call points, hooters and strobes", text: "Clear audible and visual warning for every occupant.", icon: "Siren" },
        { title: "Public address & voice evacuation", text: "Integrated with the fire alarm for zoned, orderly evacuation.", icon: "Megaphone" },
      ],
    },
    sections: [
      {
        type: "statement",
        heading: "Integration",
        text: "Our alarm systems can trigger sprinkler and suppression releases, shut down HVAC, release access-controlled doors, recall lifts and connect to the building management system.",
      },
    ],
    scope: {
      style: "chips",
      items: [
        "Detector layout to NFPA 72 / IS 2189 and NBC",
        "Cabling and containment",
        "Panel programming and cause-and-effect matrix",
        "Testing of every device",
        "Operator training",
        "AMC",
      ],
    },
    why: null,
    gallery: [
      { src: P("Fire alarm -Photos (1).png"), alt: "Fire alarm manual call points, hooters and panel" },
      { src: P("fire alarm-system-500x500.jpg"), alt: "Fire alarm panel with detectors and sounders" },
      { src: P("Fira larm.jpg"), alt: "Fire alarm control panel with smoke detectors" },
      { src: P("beam detector 1.jpg"), alt: "Optical beam smoke detector with reflector" },
      { src: P("Smoke Detctor.jpg"), alt: "Photoelectric smoke detector" },
      { src: P("speaker.JPG"), alt: "Ceiling speaker for public address and voice evacuation" },
    ],
    faqs: [
      { q: "Conventional or addressable: which do I need?", a: "Conventional suits smaller buildings with few zones. Addressable is recommended for large or complex buildings, where pinpointing the exact device saves critical time." },
      { q: "Can you upgrade our existing fire alarm system?", a: "Yes. We audit the current system and recommend a phased upgrade that reuses cabling where possible." },
    ],
    cta: {
      heading: "Plan your fire alarm system with our engineers.",
      buttons: [ctas.requestQuote],
    },
  },
  {
    slug: "gas-suppression-systems",
    systemKey: "suppression",
    icon: "Wind",
    title: "Gas & Special Suppression Systems",
    cardTitle: "Gas & Special Suppression",
    oneLiner: "FM-200, Inergen, CO2, clean agent, kitchen and panel suppression.",
    hubDescription:
      "FM-200, Inergen, Sapphire / Novec 1230, CO2 flooding, kitchen hood suppression and panel suppression for spaces where water would cause damage.",
    exploreLabel: "Explore suppression systems",
    seo: {
      title: "FM-200, Inergen & CO2 Gas Suppression Systems | Aswin Fire",
      description:
        "Clean agent, inert gas, CO2, kitchen and panel fire suppression systems for data centres, control rooms, hospitals and industry. Design, installation and AMC.",
    },
    h1: "Gas & special suppression systems",
    intro:
      "Some spaces cannot be protected with water: server rooms, control rooms, electrical panels, archives and commercial kitchens. Our gas and special suppression systems put out fires in seconds without damaging the equipment, records or operations they protect.",
    heroImage: stock.serverRoom,
    heroAlt: "Server room with rows of racks protected by a clean-agent system",
    featureImage: P("Fm 200 - parle.jpg"),
    featureAlt: "FM-200 suppression cylinder installed with release panel",
    systems: {
      heading: "Systems we deliver",
      type: "table",
      columns: ["System", "Agent / technology", "Best for"],
      rows: [
        ["Clean agent suppression", "FM-200 (HFC-227ea), Novec 1230 / Sapphire", "Data centres, server and UPS rooms, control rooms"],
        ["Inert gas suppression", "Inergen (nitrogen, argon, CO2 blend)", "Occupied critical spaces, archives, museums"],
        ["CO2 flooding", "High-pressure carbon dioxide", "Unoccupied electrical rooms, turbines, generator enclosures"],
        ["Kitchen hood suppression", "ANSUL R-102 wet chemical", "Hotel, hospital and restaurant kitchens"],
        ["Panel / direct suppression", "Tube-based detection and local release", "Electrical panels, CNC machines, battery cabinets"],
      ],
    },
    sections: [
      {
        type: "chips",
        heading: "Specialist applications",
        items: ["Aviation", "Data centres", "Control rooms", "Hospitals", "Museums", "Offshore platforms", "Power plants", "Telecom facilities"],
      },
    ],
    scope: {
      style: "steps",
      items: [
        "Hazard and enclosure assessment",
        "Agent quantity calculation",
        "Room integrity (door fan) testing",
        "Detection and release control",
        "Installation and pipe network",
        "Commissioning",
        "Cylinder weighing, refilling and AMC",
      ],
    },
    why: {
      heading: "Why Aswin for suppression",
      points: [
        "Specialised in suppression systems from reputed suppliers, including Inergen and Sapphire",
        "Experience protecting hospitals, IT and telecom facilities",
        "Agent calculations and documentation ready for consultant and insurer review",
      ],
    },
    gallery: [
      { src: P("kichen suprsn system.jpg"), alt: "Kitchen hood wet chemical suppression discharge" },
      { src: P("kitchen-fire-suppression-system.jpg"), alt: "Kitchen suppression cylinder and release unit" },
      { src: P("fm 200 3.jpg"), alt: "Bank of FM-200 clean agent cylinders" },
      { src: P("fm4.jpg"), alt: "Inert gas cylinders on a manifold rack" },
    ],
    faqs: [
      { q: "Is FM-200 or Inergen safe for people in the room?", a: "Both are designed for use in normally occupied spaces when applied at the correct concentration. CO2 systems are for unoccupied areas only and need lock-out safeguards." },
      { q: "How often should a gas suppression system be serviced?", a: "We recommend inspections at least every six months, plus cylinder weight and pressure checks as specified by the manufacturer." },
    ],
    cta: {
      heading: "Protect your critical rooms without water damage.",
      buttons: [ctas.requestQuote],
    },
  },
  {
    slug: "passive-fire-protection",
    systemKey: "passive",
    icon: "Layers",
    title: "Passive Fire Protection",
    cardTitle: "Passive Fire Protection",
    oneLiner: "Fire-retardant coatings, cable sealants and fire barriers.",
    hubDescription:
      "Fire-retardant coatings, cable and opening sealants, and fire barriers that slow the spread of fire and smoke.",
    exploreLabel: "Explore passive protection",
    seo: {
      title: "Passive Fire Protection, Fire Retardant Coatings & Sealants | Aswin",
      description:
        "Fire-retardant cable coatings, fire sealants and fire barriers that contain fire and smoke in power plants, hospitals and commercial buildings.",
    },
    h1: "Passive fire protection",
    intro:
      "Active systems fight fire; passive protection stops it spreading. By sealing openings, coating cables and creating fire-rated barriers, we keep a fire confined to where it starts, buying time for people to escape and for active systems to work.",
    heroImage: stock.cableTrays,
    heroAlt: "Cable trays and red service pipes routed along a concrete ceiling",
    featureImage: stock.substation,
    featureAlt: "Substation with transformers and cable routes",
    systems: {
      heading: "What we provide",
      type: "list",
      items: [
        { title: "Fire-retardant cable coatings", text: "Prevent fire from travelling along cable trays and galleries.", icon: "Cable" },
        { title: "Fire sealants and penetration seals", text: "Seal cable, pipe and duct openings through fire-rated walls and floors.", icon: "ShieldCheck" },
        { title: "Fire barriers and compartmentation", text: "Fire-rated boards, wraps and barriers that maintain compartment integrity.", icon: "BrickWall" },
        ...(siteConfig.fireRatedDoorsConfirmed
          ? [{ title: "Fire-rated doors and dampers", text: "Fire-rated doors and dampers for compartment openings.", icon: "DoorOpen" }]
          : []),
      ],
    },
    sections: [
      {
        type: "chips",
        heading: "Where it matters most",
        items: ["Power stations and switchyards", "Cable galleries and substations", "Hospitals and high-rise buildings", "Data centres", "Industrial plants"],
      },
    ],
    scope: {
      style: "steps",
      items: [
        "Survey of openings and cable routes",
        "Product selection to rated performance",
        "Application by trained crews",
        "Inspection records and photo documentation for audits",
      ],
    },
    why: null,
    gallery: [],
    faqHeading: "FAQ",
    faqs: [
      { q: "Do I need passive protection if I already have sprinklers?", a: "Usually, yes. Most buildings need both: sprinklers control the fire, while passive protection keeps fire and smoke from spreading through openings and cables." },
    ],
    cta: {
      heading: "Get a passive fire protection survey.",
      buttons: [ctas.requestQuote],
    },
  },
  {
    slug: "security-elv-systems",
    systemKey: "security",
    icon: "Cctv",
    title: "Security & ELV Systems",
    cardTitle: "Security & ELV",
    oneLiner: "CCTV, access control, turnstiles, boom barriers and intrusion alarms.",
    hubDescription:
      "CCTV surveillance, access control, turnstiles, flap barriers, boom barriers and wired / wireless intrusion alarms with remote monitoring.",
    exploreLabel: "Explore security systems",
    seo: {
      title: "CCTV, Access Control & Security Systems in Chennai | Aswin Fire",
      description:
        "Integrated CCTV, access control, turnstiles, boom barriers and intrusion alarm systems with remote monitoring, from the team that protects your building from fire.",
    },
    h1: "Security & ELV systems",
    intro:
      "Safety covers more than fire. We integrate surveillance, access control and intrusion detection with your fire systems, so one partner looks after the protection of your people, assets and premises.",
    heroImage: stock.cctvRoom,
    heroAlt: "Security operator monitoring CCTV camera feeds in a control room",
    featureImage: stock.turnstiles,
    featureAlt: "Row of entrance turnstiles controlling access",
    systems: {
      heading: "Systems we deliver",
      type: "list",
      items: [
        { title: "CCTV surveillance", text: "High-definition IP and analogue cameras, recording, and integrated video management.", icon: "Cctv" },
        { title: "Access control", text: "Card, biometric and PIN access for doors and restricted areas.", icon: "LockKeyhole" },
        { title: "Entrance control", text: "Turnstiles, flap barriers, wicket gates and boom barriers for people and vehicles.", icon: "DoorOpen" },
        { title: "Intrusion & security alarms", text: "Wired and wireless systems with web-based remote monitoring.", icon: "ShieldAlert" },
        { title: "Public address", text: "Paging, background music and emergency announcements.", icon: "Megaphone" },
      ],
    },
    sections: [
      {
        type: "statement",
        heading: "Integrated with fire safety",
        text: "Access-controlled doors release automatically on fire alarm, and cameras can be linked to alarm events for faster verification.",
      },
    ],
    scope: null,
    why: null,
    gallery: [
      { src: P("metal detectors 2.JPG"), alt: "Door-frame metal detector for entrance screening" },
      { src: P("metal detectors.JPG"), alt: "Hand-held metal detector with charging unit" },
      { src: stock.cardReader, alt: "Card reader beside a secured door" },
    ],
    faqHeading: "FAQ",
    faqs: [
      { q: "Can you integrate security with our existing fire alarm?", a: "In most cases, yes. We assess compatibility and design the interface during the site survey." },
    ],
    cta: {
      heading: "Secure your premises with one integrated partner.",
      buttons: [ctas.requestQuote],
    },
  },
];

export const getSolution = (slug) => solutions.find((s) => s.slug === slug);

/** Filter keys used on Projects (System filter). */
export const systemFilters = [
  { key: "all", label: "All" },
  { key: "water", label: "Water-based" },
  { key: "detection", label: "Detection" },
  { key: "suppression", label: "Suppression" },
  { key: "passive", label: "Passive" },
  { key: "security", label: "Security" },
];

/** Solutions menu (desktop mega menu + mobile drawer): the five solution pages, then AMC last. */
export const solutionsMenu = [
  ...solutions.map((s) => ({ href: `/solutions/${s.slug}`, title: s.cardTitle, line: s.oneLiner, icon: s.icon })),
  { href: "/amc-maintenance", title: "AMC & Maintenance", line: "Inspection, testing, refilling, training and breakdown support.", icon: "Wrench" },
];
