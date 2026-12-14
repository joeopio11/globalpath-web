export interface SolutionItem {
  slug: string;
  title: string;
  shortTitle: string;
  kicker: string;
  headline: string;
  summary: string;
  description: string;
  homeImage?: string;
  pageImage: string;
  featured: boolean;
  iconName: "wifi" | "gauge" | "radio" | "network" | "camera" | "headset";
  included: string[];
  chosenBy: string[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: "business-internet",
    title: "Business Internet",
    shortTitle: "Business Internet",
    kicker: "BUSINESS INTERNET",
    headline: "Fast, reliable and unlimited internet for your business.",
    summary: "Fast, reliable and unlimited internet for your business.",
    description:
      "Flat-priced, unlimited shared packages from 15 Mbps upward. Every site is surveyed first, and your router is supplied, configured and handed over with a walkthrough.",
    homeImage: "/media/connect/business.jpg",
    pageImage: "/media/solutions/business-internet.jpg",
    featured: true,
    iconName: "wifi",
    included: [
      "Unlimited monthly data at a flat price",
      "Shared packages from 15 to 50 Mbps",
      "Router supplied, configured and handed over",
      "Site survey before installation",
      "24/7 local support included",
    ],
    chosenBy: [
      "Offices and shopfronts",
      "Clinics and health centres",
      "Schools and training centres",
      "NGOs and civil society",
    ],
  },
  {
    slug: "dedicated-internet",
    title: "Dedicated Internet",
    shortTitle: "Dedicated Internet",
    kicker: "DEDICATED INTERNET",
    headline: "Guaranteed bandwidth for critical operations.",
    summary: "Guaranteed bandwidth for critical operations.",
    description:
      "Unshared capacity reserved for one organisation alone from 10 Mbps up to 100 Mbps, sized from measured usage rather than rough estimates.",
    homeImage: "/media/connect/dedicated.jpg",
    pageImage: "/media/solutions/dedicated-internet.jpg",
    featured: true,
    iconName: "gauge",
    included: [
      "Bandwidth reserved for you alone",
      "From 10 Mbps up to 100 Mbps",
      "Predictable performance at peak hours",
      "Sized from measured usage, not estimates",
      "Priority fault response",
    ],
    chosenBy: [
      "Banks and microfinance",
      "Hospitals and referral facilities",
      "Enterprises and manufacturers",
      "Government offices",
    ],
  },
  {
    slug: "enterprise-wifi",
    title: "Enterprise Wi-Fi",
    shortTitle: "Enterprise Wi-Fi",
    kicker: "ENTERPRISE WI-FI",
    headline: "Seamless connectivity across your premises.",
    summary: "Seamless connectivity across your premises.",
    description:
      "Surveyed floorplans, deliberate access point placement and channel planning, separated guest and internal traffic, and testing under realistic load.",
    homeImage: "/media/connect/wifi.jpg",
    pageImage: "/media/solutions/enterprise-wifi.jpg",
    featured: true,
    iconName: "radio",
    included: [
      "Full site survey and coverage plan",
      "Access point placement and channel planning",
      "Separate guest and internal networks",
      "Captive portal for guest access",
      "Tested under realistic load, not empty rooms",
    ],
    chosenBy: [
      "Hotels and lodges",
      "Universities and campuses",
      "Conference venues",
      "Large offices and warehouses",
    ],
  },
  {
    slug: "network-design",
    title: "Network Design",
    shortTitle: "Network design",
    kicker: "NETWORK DESIGN",
    headline: "Custom network architecture for your organisation.",
    summary: "Structured cabling, switching, VLANs and multi-site routing.",
    description:
      "Structured cabling, patching, switching, VLANs, routing between sites, security segmentation and as-built documentation delivered at handover.",
    pageImage: "/media/solutions/network-design.jpg",
    featured: false,
    iconName: "network",
    included: [
      "Structured cabling and patching",
      "Switch, VLAN and routing design",
      "Multi-site and branch interconnect",
      "Network segmentation for security",
      "As-built documentation on handover",
    ],
    chosenBy: [
      "New premises and fit-outs",
      "Multi-branch organisations",
      "Campuses and estates",
      "Organisations replacing ad-hoc networks",
    ],
  },
  {
    slug: "cctv-surveillance",
    title: "CCTV & Surveillance",
    shortTitle: "CCTV & surveillance",
    kicker: "CCTV & SURVEILLANCE",
    headline: "Smart IP surveillance over reliable networks.",
    summary: "IP cameras integrated with reserved network bandwidth.",
    description:
      "IP cameras specified and integrated with your network so video bandwidth is reserved and remote viewing works reliably without choking office traffic.",
    pageImage: "/media/solutions/cctv-surveillance.jpg",
    featured: false,
    iconName: "camera",
    included: [
      "IP camera specification and siting",
      "Network video recorder setup and storage sizing",
      "Bandwidth reserved for video traffic",
      "Secure remote viewing on your devices",
      "Recording verified before handover",
    ],
    chosenBy: [
      "Retail and fuel stations",
      "Hotels and hospitality",
      "Warehouses and yards",
      "Offices and institutions",
    ],
  },
  {
    slug: "support-monitoring",
    title: "Support & Monitoring",
    shortTitle: "Support & monitoring",
    kicker: "SUPPORT & MONITORING",
    headline: "24/7 monitoring and expert technical support.",
    summary: "Proactive monitoring and 24/7 Ugandan engineering support.",
    description:
      "Proactive fault detection and local Ugandan engineers who know your site directly, trained to resolve problems rather than merely log ticket numbers.",
    pageImage: "/media/solutions/support-monitoring.jpg",
    featured: false,
    iconName: "headset",
    included: [
      "Continuous connection monitoring",
      "Proactive contact when we detect a fault",
      "24/7 phone and WhatsApp support",
      "Local engineers who know your site",
      "Escalation to engineers, not a queue",
    ],
    chosenBy: [
      "Every Globalpath customer",
      "Organisations without in-house IT",
      "Multi-site operations",
      "Critical services",
    ],
  },
];

export const WHY_GLOBALPATH_PILLARS = [
  {
    badge: "Unlimited monthly data",
    title: "Unlimited, at a flat price",
    description:
      "No monthly bundles, no data allowance, and no sudden speed drop halfway through the month.",
  },
  {
    badge: "World-class network standard",
    title: "Built to international standard",
    description:
      "Engineered to international network standards with dependable routing and wireless equipment.",
  },
  {
    badge: "100% Ugandan owned",
    title: "Ugandan owned and run",
    description:
      "Formed and run by Ugandans with offices in Lira and Gulu and active branches across 11 districts.",
  },
  {
    badge: "24/7 local support",
    title: "Support that answers",
    description:
      "Phone and WhatsApp answered round the clock by engineers trained to resolve rather than log.",
  },
  {
    badge: "Survey before every install",
    title: "Designed around your premises",
    description:
      "An engineer checks line of sight, signal and cable routes free of charge before you commit.",
  },
  {
    badge: "End to end single accountable team",
    title: "One provider, whole stack",
    description:
      "Internet connectivity, Enterprise Wi-Fi, structured cabling and CCTV from one team.",
  },
];
