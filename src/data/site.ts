export const SITE = {
  name: "Globalpath Telecom",
  shortName: "Globalpath",
  tagline: "Global-standard internet. Built for Uganda.",
  description:
    "Consistent, high-quality connectivity designed to international standards—backed by rapid local maintenance so Ugandan businesses can compete anywhere.",
  email: "info@globalpath.net",
  supportHours: "Support available 24/7 · Offices Mon–Sat",
  portalUrl: "https://globalpath.net/globalpathbilling0/subscription_portal.php",
  offices: {
    lira: {
      label: "Head office — Lira",
      shortLabel: "Lira office",
      city: "Lira",
      phone: "+256 393 248 554",
      telHref: "tel:+256393248554",
      address: "Juba Road, Lira City West",
      shortAddress: "Juba Road, Lira City West",
      hours: "Support available 24/7 · Offices Mon–Sat",
    },
    gulu: {
      label: "Regional office — Gulu",
      shortLabel: "Gulu office",
      city: "Gulu",
      phone: "+256 393 247 852",
      telHref: "tel:+256393247852",
      address: "Housing Finance Building, 3rd Floor, Acholi Road, Gulu City",
      shortAddress: "Housing Finance Building, 3rd Floor, Acholi Road, Gulu City",
      hours: "Support available 24/7 · Offices Mon–Sat",
    },
    jinja: {
      label: "Regional office — Jinja",
      shortLabel: "Jinja office",
      city: "Jinja",
      address: "Igar Plaza, Main Street, Jinja City",
      shortAddress: "Igar Plaza, Main Street, Jinja City",
      hours: "Support available 24/7 · Offices Mon–Sat",
    },
  },
  social: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/globalpathnetwork/",
      id: "facebook",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/global-path-networks",
      id: "linkedin",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/globalpathnetwok/",
      id: "instagram",
    },
    {
      name: "X",
      href: "https://twitter.com/globalpath_ug",
      id: "x",
    },
  ],
  metrics: [
    {
      value: "Global",
      label: "Quality standard",
      detail:
        "Stable, low-latency links built to match international business benchmarks—not throttled halfway through the month.",
      icon: "globe" as const,
    },
    {
      value: "24/7",
      label: "Rapid fault response",
      detail:
        "No endless call-centre queues. Local engineers in Lira, Gulu, and Jinja monitor your link 24/7 and respond fast on the ground.",
      icon: "headset" as const,
    },
    {
      value: "11",
      label: "Expanding coverage",
      detail:
        "Bringing enterprise-grade connectivity to 11 active branches and growing business corridors across Uganda.",
      icon: "map-pin" as const,
    },
    {
      value: "Unlimited",
      label: "Predictable pricing",
      detail:
        "True unlimited business data at a flat monthly rate in UGX, verified with a free engineering site survey before you commit.",
      icon: "infinity" as const,
    },
  ],
  deliverySteps: [
    {
      step: 1,
      code: "01",
      title: "Enquiry",
      timing: "Same day",
      description:
        "Tell us where you are and what your organisation does. We confirm whether we can reach your premises and what is realistic there.",
    },
    {
      step: 2,
      code: "02",
      title: "Site survey",
      timing: "Free of charge",
      description:
        "An engineer visits, checks line of sight and cable routes, and agrees equipment placement with you. The quote is built from what we saw.",
    },
    {
      step: 3,
      code: "03",
      title: "Proposal",
      timing: "Within 2 working days",
      description:
        "A written proposal with the package, the installation fee and anything non-standard priced separately. Nothing is charged without your approval.",
    },
    {
      step: 4,
      code: "04",
      title: "Installation",
      timing: "Scheduled with you",
      description:
        "We install, cable and configure, then test the connection in front of you and walk your team through the equipment before leaving.",
    },
    {
      step: 5,
      code: "05",
      title: "Ongoing support",
      timing: "24/7, from day one",
      description:
        "Your connection is monitored continuously. Support is a phone call or WhatsApp message away, answered by people who know your site.",
    },
  ],
  clients: [
    {
      name: "Arua Regional Referral Hospital",
      image: "/clients/arua-rrh.jpg",
      imagePosition: "object-[center_32%]",
    },
    {
      name: "Lira Regional Referral Hospital",
      image: "/clients/lira-rrh.jpg",
      imagePosition: "object-center",
    },
    {
      name: "Ophthalmic Clinical Officers' Training School (OCOTS) Jinja",
      image: "/clients/ocots-jinja-logo.png",
      imagePosition: "object-center",
      isLogo: true,
    },
    {
      name: "St. Joseph’s Hospital Kitgum",
      image: "/clients/st-josephs-kitgum.jpg",
      imagePosition: "object-center",
    },
    {
      name: "Akii-Bua Olympic Stadium Lira",
      image: "/clients/akii-bua-stadium-lira.jpg",
      imagePosition: "object-center",
    },
  ],
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/256393248554?text=${encodeURIComponent(message)}`;
}
