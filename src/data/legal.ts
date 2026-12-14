import { SITE } from "./site";

export interface LegalDocument {
  slug: string;
  navTitle: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: {
    code: string;
    heading: string;
    body: string;
  }[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: "privacy",
    navTitle: "Privacy policy",
    title: "Privacy policy",
    lastUpdated: "Under review — see note below",
    intro:
      "How Globalpath Telecom handles personal and organisational details shared through enquiries, site surveys, subscriptions and support requests.",
    sections: [
      {
        code: "01",
        heading: "Note before publication",
        body: "This policy describes how Globalpath Telecom processes enquiry and customer service details in Uganda. Contact details below remain open for any privacy questions or corrections.",
      },
      {
        code: "02",
        heading: "Information we collect",
        body: "When you complete our contact form, check town coverage, subscribe to monthly network notes, or communicate with our team by phone, email or WhatsApp, we collect your name, email address, phone number, premises location and service enquiry notes.",
      },
      {
        code: "03",
        heading: "How we use your details",
        body: "We use your information to confirm coverage availability, schedule free engineering site surveys, prepare written service proposals, provision connectivity, process monthly billing and deliver 24/7 technical support.",
      },
      {
        code: "04",
        heading: "Legal basis",
        body: "We process customer and enquiry information to take steps requested prior to entering into a service agreement, fulfil active connectivity contracts, and comply with applicable Ugandan communications laws.",
      },
      {
        code: "05",
        heading: "Sharing of information",
        body: "We do not sell customer data. Access is limited to Globalpath Telecom engineers, operations staff and billing processors strictly necessary to deliver your service.",
      },
      {
        code: "06",
        heading: "Network monitoring & technical logs",
        body: "To keep connections reliable, our operations team monitors link health, uptime and router diagnostics proactively. Technical telemetry is used solely for fault resolution and service quality.",
      },
      {
        code: "07",
        heading: "Data retention",
        body: "Customer billing, survey and support records are kept only for as long as needed to support your service and satisfy statutory record-keeping requirements.",
      },
      {
        code: "08",
        heading: "Your rights",
        body: `You may request access to, correction of, or deletion of enquiry details held about you by writing to ${SITE.email} or calling ${SITE.offices.lira.phone}.`,
      },
      {
        code: "09",
        heading: "Security",
        body: "We maintain administrative and technical safeguards around customer account systems, billing portals and survey documentation.",
      },
      {
        code: "10",
        heading: "Changes",
        body: "Updates to this policy are published on this page with a revised update note.",
      },
    ],
  },
  {
    slug: "terms",
    navTitle: "Terms of service",
    title: "Terms of service",
    lastUpdated: "Under review — see note below",
    intro:
      "Standard terms governing site surveys, installation fees, monthly unlimited packages, support commitments and billing with Globalpath Telecom.",
    sections: [
      {
        code: "01",
        heading: "Note before publication",
        body: "These terms summarise standard commercial and residential service arrangements provided by Globalpath Telecom in Uganda.",
      },
      {
        code: "02",
        heading: "Free site survey & proposal",
        body: "Every new installation begins with a free engineering site survey. Written proposals itemise the selected monthly package, standard installation fee and any non-standard civil or mast items separately prior to approval.",
      },
      {
        code: "03",
        heading: "Installation fees & handover",
        body: "Standard one-off installation is UGX 150,000 for medium organisations and UGX 250,000 for large organisations, covering survey, cabling, supplied router configuration, testing and handover.",
      },
      {
        code: "04",
        heading: "Monthly packages & unlimited usage",
        body: "Published internet packages carry unlimited monthly data at a flat UGX rate. Shared tiers draw from managed regional capacity; Dedicated tiers reserve unshared capacity for your organisation.",
      },
      {
        code: "05",
        heading: "Billing & payments",
        body: "Subscriptions are billed monthly and can be paid via Mobile Money, card or bank transfer through our payment portal.",
      },
      {
        code: "06",
        heading: "Equipment & premises care",
        body: "Outdoor radios, cabling and supplied routers installed at your premises must remain accessible for scheduled maintenance or fault troubleshooting.",
      },
      {
        code: "07",
        heading: "Support & maintenance",
        body: "Globalpath Telecom provides 24/7 monitoring and technical support via phone and WhatsApp from our Ugandan engineering team.",
      },
      {
        code: "08",
        heading: "Suspensions & cancellation",
        body: "Package upgrades, downgrades or service cancellations may be coordinated directly with our team in Lira or Gulu.",
      },
      {
        code: "09",
        heading: "Governing law",
        body: "These terms are governed by the laws of the Republic of Uganda.",
      },
    ],
  },
  {
    slug: "acceptable-use",
    navTitle: "Acceptable use",
    title: "Acceptable use policy",
    lastUpdated: "Under review — see note below",
    intro:
      "Rules protecting network reliability, security and lawful operation for all Globalpath Telecom subscribers.",
    sections: [
      {
        code: "01",
        heading: "Note before publication",
        body: "This acceptable use policy applies to all business, enterprise, institutional and home subscribers on Globalpath Telecom networks.",
      },
      {
        code: "02",
        heading: "Lawful use",
        body: "Connections may not be used for unlawful activity under Ugandan law, intellectual property infringement, fraud or harassment.",
      },
      {
        code: "03",
        heading: "Network & security abuse",
        body: "Port scanning, denial-of-service attacks, malware distribution, phishing or attempts to bypass network authentication are strictly prohibited.",
      },
      {
        code: "04",
        heading: "Resale & unauthorised rebroadcasting",
        body: "Customer packages are licensed for the surveyed premises and may not be resold or rebroadcast externally without a wholesale or partnership agreement.",
      },
      {
        code: "05",
        heading: "Unlimited fair operation",
        body: "All packages include unlimited monthly data with no usage cap, provided traffic originates from legitimate organisational or household use rather than automated abuse.",
      },
      {
        code: "06",
        heading: "Reporting abuse",
        body: `Suspected network abuse or security incidents can be reported immediately to ${SITE.email} or ${SITE.offices.lira.phone}.`,
      },
    ],
  },
  {
    slug: "accessibility",
    navTitle: "Accessibility",
    title: "Accessibility statement",
    lastUpdated: "Reviewed at build",
    intro:
      "Globalpath Telecom's commitment to making information on connectivity, pricing and coverage clear and accessible across devices and assistive tools.",
    sections: [
      {
        code: "01",
        heading: "What has been implemented",
        body: "Pages use semantic landmark regions, clear focus outlines in cyan, dark ocean-navy contrast against white text, keyboard-operable comboboxes, expandable accordions and responsive mobile navigation.",
      },
      {
        code: "02",
        heading: "Known limitations",
        body: "Interactive coverage map graphics pair visual SVG pins with a full keyboard-navigable branch list and text search input so every user can verify coverage without relying solely on visual map pins.",
      },
      {
        code: "03",
        heading: "How we test",
        body: "Layouts and interactive widgets are verified across desktop and mobile viewports with keyboard navigation and screen-reader-friendly ARIA roles and labels.",
      },
      {
        code: "04",
        heading: "Reporting a barrier",
        body: `If you experience any difficulty accessing information or requesting service, please email ${SITE.email} or call ${SITE.offices.lira.phone}.`,
      },
    ],
  },
];
