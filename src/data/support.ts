export type FaqCategory =
  | "All"
  | "Packages"
  | "Installation"
  | "Coverage"
  | "Billing"
  | "Support"
  | "Solutions";

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "All">;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  "All",
  "Packages",
  "Installation",
  "Coverage",
  "Billing",
  "Support",
  "Solutions",
];

export const FAQS: FaqItem[] = [
  {
    id: "unlimited-meaning",
    category: "Packages",
    featuredOnHome: true,
    question: "What does “unlimited” actually mean?",
    answer:
      "Every Globalpath package includes unlimited monthly data with no bundles, no data allowance, and no threshold where your speed drops halfway through the month. You pay one flat monthly rate in UGX.",
  },
  {
    id: "shared-vs-dedicated",
    category: "Packages",
    featuredOnHome: true,
    question: "What is the difference between shared and dedicated?",
    answer:
      "Shared packages (Bronze through Gold Upgrade, 15 to 50 Mbps) share regional distribution capacity and suit most offices, schools, clinics and homes. Dedicated internet (Platinum 100 Mbps and custom dedicated lines) reserves unshared capacity solely for your organisation at peak hours.",
  },
  {
    id: "installation-cost",
    category: "Installation",
    featuredOnHome: true,
    question: "How much is installation, and what does it include?",
    answer:
      "One-off installation is USh 150,000 for a medium organisation and USh 250,000 for a large organisation. It includes the free site survey, cabling, supplied router configuration, live testing and a walkthrough with your team.",
  },
  {
    id: "cover-my-town",
    category: "Coverage",
    featuredOnHome: true,
    question: "Do you cover my town?",
    answer:
      "Service is available across 11 branch locations today: Jinja (also Njeru), Iganga, Mbale, Kumi, Soroti, Apac, Lira, Kitgum, Gulu, Adjumani and Arua. Enter your town in our coverage checker or register your location if your district is coming soon.",
  },
  {
    id: "choose-package",
    category: "Packages",
    question: "How do I choose the right package?",
    answer:
      "Bronze (15 Mbps) and Bronze Upgrade (20 Mbps) suit homes, shops and small offices; Silver (25 Mbps) and Silver Upgrade (30 Mbps) suit growing offices on cloud software and calls; Gold (40–50 Mbps) fits schools, clinics, hotels and larger premises; Platinum (100 Mbps Dedicated) serves organisations that cannot share bandwidth.",
  },
  {
    id: "free-survey",
    category: "Installation",
    question: "What happens during the free site survey?",
    answer:
      "An engineer visits your premises free of charge, checks line of sight and cable routes, agrees equipment placement with you, and builds a written proposal from what they saw. If we cannot deliver a reliable service there, we say so.",
  },
  {
    id: "connection-time",
    category: "Installation",
    question: "How quickly can you connect us?",
    answer:
      "Enquiries receive a same-day response, written proposals follow within 2 working days of the site survey, and installation is scheduled directly with your team.",
  },
  {
    id: "multi-site",
    category: "Coverage",
    question: "Can you connect multiple branches across towns?",
    answer:
      "Yes. We design multi-site and branch-interconnect networks across our active footprint and quote tailored Custom Speed packages per site.",
  },
  {
    id: "payment-methods",
    category: "Billing",
    question: "How do we pay our monthly bill?",
    answer:
      "Pay your subscription online with mobile money or card through our payment portal, or via bank transfer, and download invoices and receipts any time.",
  },
  {
    id: "flat-billing",
    category: "Billing",
    question: "Are there any surprises on the monthly invoice?",
    answer:
      "No. The monthly figure you agree is the figure you are invoiced every month. Any non-standard hardware or civil works identified during the free survey are priced separately upfront for approval.",
  },
  {
    id: "support-hours",
    category: "Support",
    question: "When can we reach technical support?",
    answer:
      "Technical support is available 24/7 by phone (+256 393 248 554 in Lira or +256 393 247 852 in Gulu) and WhatsApp. Physical offices are open Monday to Saturday.",
  },
  {
    id: "proactive-monitoring",
    category: "Support",
    question: "Do you monitor connections continuously?",
    answer:
      "Yes. From day one, your connection is monitored continuously by engineers in Uganda who know your site directly and contact you proactively if a fault appears.",
  },
  {
    id: "slow-line-vs-wifi",
    category: "Support",
    question: "Why might Wi-Fi feel slow in rooms far from the router?",
    answer:
      "Thick concrete walls attenuate wireless signals indoors even when the internet line itself is full speed. We can survey your building and deploy hardwired Enterprise Wi-Fi access points across floors.",
  },
  {
    id: "router-included",
    category: "Solutions",
    question: "Is a router included with our package?",
    answer:
      "Yes. Every internet package includes a router supplied, configured and walked through with your team at handover.",
  },
  {
    id: "add-cctv",
    category: "Solutions",
    question: "Can Globalpath also install CCTV and indoor cabling?",
    answer:
      "Yes. We deliver IP CCTV & surveillance, structured network cabling, switching, VLAN design and Enterprise Wi-Fi under one accountable team.",
  },
  {
    id: "home-internet-faq",
    category: "Solutions",
    question: "Do you offer internet for homes and home offices?",
    answer:
      "Yes. Households and home offices run on the same reliable network, starting with Bronze (15 Mbps, USh 180,000/month) and installation from USh 150,000.",
  },
];
