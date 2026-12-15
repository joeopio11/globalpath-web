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
    audience: "Small office supporting 5 to 7 workers",
    ctaLabel: "Order Silver",
  },
  {
    slug: "silver-upgrade",
    name: "Silver Upgrade",
    tierDot: "silver",
    speedLabel: "30",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 320,000",
    billingPeriod: "per month",
    audience: "Small/Medium office supporting 8 to 10 workers",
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
    audience: "Medium office supporting 11 to 16 workers",
    ctaLabel: "Order Gold Upgrade",
  },
  {
    slug: "platinum",
    name: "Platinum",
    tierDot: "platinum",
    speedLabel: "100",
    unitLabel: "Mbps",
    type: "Shared",
    priceLabel: "UGX 750,000",
    billingPeriod: "per month",
    audience: "Medium/Large office supporting 25 to 35 workers",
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

export interface WifiVoucherPackage {
  slug: string;
  name: string;
  backendPackageName: string;
  validityLabel: string;
  backendValidity: string;
  speedLabel: string;
  dataCap: string;
  deviceLimit: string;
  priceAmount: number;
  priceLabel: string;
  badge?: string;
}

export const WIFI_VOUCHER_PACKAGES: WifiVoucherPackage[] = [
  {
    slug: "12-hours",
    name: "12 Hours Pass",
    backendPackageName: "12 Hours Package",
    validityLabel: "12 Hours",
    backendValidity: "12 Hours",
    speedLabel: "Auto",
    dataCap: "Unlimited",
    deviceLimit: "1 Device",
    priceAmount: 600,
    priceLabel: "UGX 600",
  },
  {
    slug: "24-hours",
    name: "24 Hours Pass",
    backendPackageName: "24 Hours Package",
    validityLabel: "24 Hours",
    backendValidity: "1 Day",
    speedLabel: "Auto",
    dataCap: "Unlimited",
    deviceLimit: "1 Device",
    priceAmount: 1000,
    priceLabel: "UGX 1,000",
    badge: "Most popular",
  },
  {
    slug: "30-days",
    name: "30 Days Pass",
    backendPackageName: "30 Days Package",
    validityLabel: "30 Days",
    backendValidity: "30 Days",
    speedLabel: "Auto",
    dataCap: "Unlimited",
    deviceLimit: "1 Device",
    priceAmount: 25000,
    priceLabel: "UGX 25,000",
    badge: "Best value",
  },
];

const REMOVED_ON_BUSINESS_PACKAGES = new Set([
  "bronze",
  "bronze-upgrade",
  "gold",
]);

const BUSINESS_PACKAGE_LABELS: Record<
  string,
  Pick<InternetPackage, "slug" | "name" | "tierDot" | "ctaLabel">
> = {
  silver: {
    slug: "bronze",
    name: "BRONZE",
    tierDot: "bronze",
    ctaLabel: "Order Bronze",
  },
  "silver-upgrade": {
    slug: "silver",
    name: "SILVER",
    tierDot: "silver",
    ctaLabel: "Order Silver",
  },
  "gold-upgrade": {
    slug: "gold",
    name: "GOLD",
    tierDot: "gold",
    ctaLabel: "Order Gold",
  },
  platinum: {
    slug: "platinum",
    name: "PLATINUM",
    tierDot: "platinum",
    ctaLabel: "Order Platinum",
  },
  custom: {
    slug: "custom",
    name: "CUSTOM",
    tierDot: "custom",
    ctaLabel: "Get a quote",
  },
};

export function getBusinessPackages(includeCustom = true): InternetPackage[] {
  return INTERNET_PACKAGES.filter(
    (pkg) =>
      !REMOVED_ON_BUSINESS_PACKAGES.has(pkg.slug) &&
      (includeCustom || pkg.tierDot !== "custom")
  ).map((pkg) => ({
    ...pkg,
    ...BUSINESS_PACKAGE_LABELS[pkg.slug],
  }));
}

export const PACKAGE_INCLUSIONS = [
  "Unlimited monthly data",
  "Router supplied and configured",
  "Free site survey before you commit",
  "24/7 local support and monitoring",
];

export const INSTALLATION_NOTE =
  "One-off installation: UGX 150,000 for a medium organisation, UGX 250,000 for a large organisation. Includes survey, cabling, router and handover.";
