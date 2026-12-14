export interface ProjectCase {
  sector: string;
  title: string;
  summary: string;
  deliverables: string[];
  result: string;
}

export interface IndustryProfile {
  slug: string;
  name: string;
  summary: string;
  solutions: string[];
  needs: string[];
}

export const SECTOR_PROJECTS: ProjectCase[] = [
  {
    sector: "Education",
    title: "Campus-wide Wi-Fi for a higher education institution",
    summary:
      "Multi-building wireless and backbone network separating labs, offices and student access.",
    deliverables: [
      "Full campus survey and RF coverage plan",
      "Structured cabling between academic blocks",
      "Managed access points with separated VLANs",
      "24/7 monitoring and local engineer handover",
    ],
    result:
      "Consistent campus connectivity across lecture halls, library and administration.",
  },
  {
    sector: "Healthcare",
    title: "Dedicated connectivity for a referral health facility",
    summary:
      "Unshared dedicated link supporting medical records, laboratory transfers and reliable wireless.",
    deliverables: [
      "Reserved dedicated bandwidth circuit",
      "Clinical vs. visitor network isolation",
      "Indoor wireless across key wards and offices",
      "Priority fault response and proactive monitoring",
    ],
    result:
      "Predictable peak-hour performance for clinical systems with unlimited monthly usage.",
  },
  {
    sector: "Hospitality",
    title: "Guest Wi-Fi and surveillance for a hotel",
    summary:
      "Reliable room and lobby Wi-Fi paired with IP surveillance across reception and grounds.",
    deliverables: [
      "Floorplan-surveyed Enterprise Wi-Fi",
      "Guest captive portal isolated from front-desk systems",
      "IP CCTV cameras with sized NVR storage",
      "Reserved bandwidth for remote camera viewing",
    ],
    result:
      "Steady evening guest streaming alongside protected POS operations and recorded security.",
  },
  {
    sector: "Banks & microfinance",
    title: "Multi-branch network for a financial institution",
    summary:
      "Dedicated branch links and structured rack architecture for uninterrupted branch operations.",
    deliverables: [
      "Dedicated unshared branch connections",
      "Structured patching, VLANs and routing",
      "Standardised equipment across locations",
      "Direct 24/7 escalation to local engineers",
    ],
    result:
      "Reliable teller and branch uptime backed by one accountable engineering team.",
  },
  {
    sector: "Corporate",
    title: "Network fit-out for new commercial premises",
    summary:
      "Structured cabling, switching, Enterprise Wi-Fi and unlimited internet ready before move-in.",
    deliverables: [
      "Pre-move survey and cabling design",
      "Wall ports, patch panel and managed switching",
      "Business or Dedicated internet link",
      "As-built documentation on handover",
    ],
    result:
      "Organised racks, labelled outlets and verified throughput across every desk on day one.",
  },
  {
    sector: "Manufacturing",
    title: "Coverage and surveillance across a warehouse and yard",
    summary:
      "Wireless extension and IP CCTV connecting commercial offices, stores and gates.",
    deliverables: [
      "Office-to-yard wireless interconnect",
      "Weather-protected IP surveillance installation",
      "Priority routing for ERP and dispatch terminals",
      "Continuous monitoring and field support",
    ],
    result:
      "Clear yard visibility and dependable ERP connectivity across every shift.",
  },
];

export const ENGINEERING_HABITS = [
  {
    step: "01",
    title: "Survey first, always",
    description:
      "We verify line of sight, cable routes and wall layout on site before issuing any quote.",
  },
  {
    step: "02",
    title: "One team, whole scope",
    description:
      "Internet link, indoor Wi-Fi, structured cabling and CCTV built together with zero finger-pointing.",
  },
  {
    step: "03",
    title: "Tested before handover",
    description:
      "Speeds, roaming and camera recording are tested live in front of your team before we leave.",
  },
  {
    step: "04",
    title: "Documented for whoever comes next",
    description:
      "Clean racks, labelled ports and clear handover documentation for your team.",
  },
];

export const INDUSTRIES: IndustryProfile[] = [
  {
    slug: "education",
    name: "Education",
    summary: "Schools, colleges and universities balancing administration, labs and student Wi-Fi.",
    solutions: ["Business & Dedicated Internet", "Enterprise Wi-Fi", "Network Design"],
    needs: [
      "Unlimited monthly data for e-learning and research",
      "Separate VLANs for staff, labs and students",
      "Multi-block campus wireless coverage",
      "Predictable flat UGX monthly budgeting",
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Clinics, diagnostic labs and referral hospitals running patient records online.",
    solutions: ["Dedicated Internet", "Business Internet", "Support & Monitoring"],
    needs: [
      "Consistent uptime for EMR and pharmacy systems",
      "Unshared capacity during busy clinic hours",
      "Separated guest Wi-Fi from clinical devices",
      "24/7 Ugandan engineer response",
    ],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    summary: "Hotels, lodges and conference venues where guest connectivity shapes reviews.",
    solutions: ["Enterprise Wi-Fi", "Business Internet", "CCTV & Surveillance"],
    needs: [
      "Seamless Wi-Fi across rooms and conference halls",
      "Captive guest portal separated from POS and billing",
      "Capacity for evening streaming peaks",
      "Integrated reception, gate and yard CCTV",
    ],
  },
  {
    slug: "corporate",
    name: "Corporate",
    summary: "Commercial offices, consultancies and regional branches on cloud tools and calls.",
    solutions: ["Business Internet", "Network Design", "Enterprise Wi-Fi"],
    needs: [
      "Smooth cloud software and daily video conferencing",
      "Structured cabling and tidy rack infrastructure",
      "Clear flat monthly pricing in UGX",
      "Direct phone and WhatsApp access to engineers",
    ],
  },
  {
    slug: "government",
    name: "Government",
    summary: "District administrations, agencies and public institutions requiring dependable links.",
    solutions: ["Dedicated Internet", "Network Design", "Support & Monitoring"],
    needs: [
      "Reserved capacity for public systems and portals",
      "Written proposals after free on-site surveys",
      "Departmental network segmentation",
      "Accountable Ugandan-owned engineering support",
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary: "Factories, agro-processors, depots and fuel stations spanning offices and yards.",
    solutions: ["Dedicated Internet", "CCTV & Surveillance", "Network Design"],
    needs: [
      "Links reaching offices, stores, weighbridges and gates",
      "Integrated perimeter and yard IP CCTV",
      "Reliable ERP and inventory sync across shifts",
      "Weather-protected outdoor cabling and mounting",
    ],
  },
  {
    slug: "banks-microfinance",
    name: "Banks & microfinance",
    summary: "Financial institutions requiring predictable, uncontended branch connectivity.",
    solutions: ["Dedicated Internet", "Network Design", "Support & Monitoring"],
    needs: [
      "Dedicated unshared bandwidth with priority response",
      "Multi-branch connectivity across active districts",
      "Network segmentation for teller and ATM terminals",
      "Continuous 24/7 proactive NOC monitoring",
    ],
  },
  {
    slug: "ngos-civil-society",
    name: "NGOs & civil society",
    summary: "Humanitarian and community organisations operating regional offices across Uganda.",
    solutions: ["Business Internet", "Dedicated Internet", "Enterprise Wi-Fi"],
    needs: [
      "Strong footprint across Northern and Eastern Uganda",
      "Unlimited data for reporting, cloud sync and calls",
      "Transparent published UGX pricing and invoices",
      "Free engineering survey prior to any commitment",
    ],
  },
];
