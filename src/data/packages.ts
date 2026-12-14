export type PackageType = "Shared" | "Dedicated" | "Shared or dedicated";

export interface InternetPackage {
  slug: string;
  name: string;
  tierDot: "bronze" | "silver" | "gold" | "platinum" | "custom";
  speedLabel: string;
  unitLabel: string;
  type: PackageType;
  priceLabel: string;
  billingPeriod: string;
  audience: string;
  recommended?: boolean;
  ctaLabel: string;
}

export const INTERNET_PACKAGES: InternetPackage[] = [
  {
    slug: "bronze",
    name: "Bronze",
    tierDot: "bronze",
    speedLabel: "15",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 180,000",
    billingPeriod: "per month",
    audience: "Homes, shops and small offices",
    ctaLabel: "Order Bronze",
  },
  {
    slug: "bronze-upgrade",
    name: "Bronze Upgrade",
    tierDot: "bronze",
    speedLabel: "20",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 230,000",
    billingPeriod: "per month",
    audience: "Small offices and busy households",
    ctaLabel: "Order Bronze Upgrade",
  },
  {
    slug: "silver",
    name: "Silver",
    tierDot: "silver",
    speedLabel: "25",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 280,000",
    billingPeriod: "per month",
    audience: "Growing offices",
    ctaLabel: "Order Silver",
  },
  {
    slug: "silver-upgrade",
    name: "Silver Upgrade",
    tierDot: "silver",
    speedLabel: "30",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 300,000",
    billingPeriod: "per month",
    audience: "Offices on cloud software and calls",
    recommended: true,
    ctaLabel: "Order Silver Upgrade",
  },
  {
    slug: "gold",
    name: "Gold",
    tierDot: "gold",
    speedLabel: "40",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 350,000",
    billingPeriod: "per month",
    audience: "Schools, clinics and hotels",
    ctaLabel: "Order Gold",
  },
  {
    slug: "gold-upgrade",
    name: "Gold Upgrade",
    tierDot: "gold",
    speedLabel: "50",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 400,000",
    billingPeriod: "per month",
    audience: "Larger premises with guest Wi-Fi",
    ctaLabel: "Order Gold Upgrade",
  },
  {
    slug: "platinum",
    name: "Platinum",
    tierDot: "platinum",
    speedLabel: "100",
    unitLabel: "Mbps",
    type: "Dedicated",
    priceLabel: "UGX 750,000",
    billingPeriod: "per month",
    audience: "Organisations that cannot share bandwidth",
    ctaLabel: "Order Platinum",
  },
  {
    slug: "custom",
    name: "Custom Speed",
    tierDot: "custom",
    speedLabel: "Any",
    unitLabel: "speed",
    type: "Shared or dedicated",
    priceLabel: "Quoted",
    billingPeriod: "after a free survey",
    audience: "Anything the packages do not cover",
    ctaLabel: "Get a quote",
  },
];

export const PACKAGE_INCLUSIONS = [
  "Unlimited monthly data",
  "Router supplied and configured",
  "Free site survey before you commit",
  "24/7 local support and monitoring",
];

export const INSTALLATION_NOTE =
  "One-off installation: UGX 150,000 for a medium organisation, UGX 250,000 for a large organisation. Includes survey, cabling, router and handover.";
