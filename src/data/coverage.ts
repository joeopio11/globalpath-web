export interface BranchLocation {
  slug: string;
  name: string;
  district: string;
  listSubtitle: string;
  region: "Northern" | "Eastern";
  role: "Head office" | "Regional office" | "Branch";
  overlayNote: string;
  alsoCovers?: string[];
  /** Exact 600x615 SVG circle & label coordinates from globalpath-web */
  pinX: number;
  pinY: number;
  labelX: number;
  labelY: number;
  officeAddress?: string;
  phone?: string;
}

export const ACTIVE_BRANCHES: BranchLocation[] = [
  {
    slug: "jinja",
    name: "Jinja",
    district: "Jinja District",
    listSubtitle: "Jinja District · also Njeru",
    region: "Eastern",
    role: "Branch",
    overlayNote:
      "Service available across Jinja and Njeru. Free site survey before any commitment.",
    alsoCovers: ["Njeru"],
    pinX: 390.41,
    pinY: 402.56,
    labelX: 402.41,
    labelY: 406.56,
    officeAddress: "Igar Plaza, Main Street, Jinja City",
  },
  {
    slug: "iganga",
    name: "Iganga",
    district: "Iganga District",
    listSubtitle: "Iganga District",
    region: "Eastern",
    role: "Branch",
    overlayNote:
      "Service available in Iganga. Free site survey before any commitment.",
    pinX: 416.86,
    pinY: 384.07,
    labelX: 428.86,
    labelY: 388.07,
  },
  {
    slug: "mbale",
    name: "Mbale",
    district: "Mbale District",
    listSubtitle: "Mbale District",
    region: "Eastern",
    role: "Branch",
    overlayNote:
      "Service available in Mbale. Free site survey before any commitment.",
    pinX: 487.55,
    pinY: 336.73,
    labelX: 499.55,
    labelY: 340.73,
  },
  {
    slug: "kumi",
    name: "Kumi",
    district: "Kumi District",
    listSubtitle: "Kumi District",
    region: "Eastern",
    role: "Branch",
    overlayNote:
      "Service available in Kumi. Free site survey before any commitment.",
    pinX: 463.64,
    pinY: 296.23,
    labelX: 475.64,
    labelY: 300.23,
  },
  {
    slug: "soroti",
    name: "Soroti",
    district: "Soroti District",
    listSubtitle: "Soroti District",
    region: "Eastern",
    role: "Branch",
    overlayNote:
      "Service available in Soroti. Free site survey before any commitment.",
    pinX: 431.11,
    pinY: 273.52,
    labelX: 443.11,
    labelY: 277.52,
  },
  {
    slug: "apac",
    name: "Apac",
    district: "Apac District",
    listSubtitle: "Apac District",
    region: "Northern",
    role: "Branch",
    overlayNote:
      "Service available in Apac. Free site survey before any commitment.",
    pinX: 323.75,
    pinY: 247.39,
    labelX: 335.75,
    labelY: 251.39,
  },
  {
    slug: "lira",
    name: "Lira",
    district: "Lira District",
    listSubtitle: "Head office · Lira District",
    region: "Northern",
    role: "Head office",
    overlayNote:
      "Globalpath head office and branch. Free site survey before any commitment.",
    pinX: 359.98,
    pinY: 220.01,
    labelX: 371.98,
    labelY: 224.01,
    officeAddress: "Juba Road, Lira City West",
    phone: "+256 393 248 554",
  },
  {
    slug: "kitgum",
    name: "Kitgum",
    district: "Kitgum District",
    listSubtitle: "Kitgum District",
    region: "Northern",
    role: "Branch",
    overlayNote:
      "Service available in Kitgum. Free site survey before any commitment.",
    pinX: 358.67,
    pinY: 117.17,
    labelX: 370.67,
    labelY: 121.17,
  },
  {
    slug: "gulu",
    name: "Gulu",
    district: "Gulu District",
    listSubtitle: "Regional office · Gulu District",
    region: "Northern",
    role: "Regional office",
    overlayNote:
      "Globalpath regional office and branch. Free site survey before any commitment.",
    pinX: 299.9,
    pinY: 167.54,
    labelX: 311.9,
    labelY: 171.54,
    officeAddress: "Housing Finance Building, 3rd Floor, Acholi Road, Gulu City",
    phone: "+256 393 247 852",
  },
  {
    slug: "adjumani",
    name: "Adjumani",
    district: "Adjumani District",
    listSubtitle: "Adjumani District",
    region: "Northern",
    role: "Branch",
    overlayNote:
      "Service available in Adjumani. Free site survey before any commitment.",
    pinX: 249.06,
    pinY: 107.22,
    labelX: 261.06,
    labelY: 111.22,
  },
  {
    slug: "arua",
    name: "Arua",
    district: "Arua District",
    listSubtitle: "Arua District",
    region: "Northern",
    role: "Branch",
    overlayNote:
      "Service available in Arua. Free site survey before any commitment.",
    pinX: 161.1,
    pinY: 142.99,
    labelX: 173.1,
    labelY: 146.99,
  },
];

export const UPCOMING_DISTRICTS_BY_REGION: Record<
  "Eastern" | "Northern" | "Central" | "Western",
  string[]
> = {
  Eastern: [
    "Amuria",
    "Budaka",
    "Bududa",
    "Bugiri",
    "Bugweri",
    "Bukedea",
    "Bukwo",
    "Bulambuli",
    "Busia",
    "Butaleja",
    "Butebo",
    "Buyende",
    "Kaberamaido",
    "Kalaki",
    "Kaliro",
    "Kamuli",
    "Kapchorwa",
    "Kapelebyong",
    "Katakwi",
    "Kibuku",
    "Kween",
    "Luuka",
    "Manafwa",
    "Mayuge",
    "Namayingo",
    "Namisindwa",
    "Namutumba",
    "Ngora",
    "Pallisa",
    "Serere",
    "Sironko",
    "Tororo",
  ],
  Northern: [
    "Abim",
    "Agago",
    "Alebtong",
    "Amolatar",
    "Amudat",
    "Amuru",
    "Dokolo",
    "Kaabong",
    "Karenga",
    "Koboko",
    "Kole",
    "Kotido",
    "Kwania",
    "Lamwo",
    "Madi-Okollo",
    "Maracha",
    "Moroto",
    "Moyo",
    "Nabilatuk",
    "Nakapiripirit",
    "Napak",
    "Nebbi",
    "Nwoya",
    "Obongi",
    "Omoro",
    "Otuke",
    "Oyam",
    "Pader",
    "Pakwach",
    "Terego",
    "Yumbe",
    "Zombo",
  ],
  Central: [
    "Buikwe",
    "Bukomansimbi",
    "Butambala",
    "Buvuma",
    "Gomba",
    "Kalangala",
    "Kalungu",
    "Kampala",
    "Kasanda",
    "Kayunga",
    "Kiboga",
    "Kyankwanzi",
    "Kyotera",
    "Luweero",
    "Lwengo",
    "Lyantonde",
    "Masaka",
    "Mityana",
    "Mpigi",
    "Mubende",
    "Mukono",
    "Nakaseke",
    "Nakasongola",
    "Rakai",
    "Sembabule",
    "Wakiso",
  ],
  Western: [
    "Buhweju",
    "Buliisa",
    "Bundibugyo",
    "Bunyangabu",
    "Bushenyi",
    "Hoima",
    "Ibanda",
    "Isingiro",
    "Kabale",
    "Kabarole",
    "Kagadi",
    "Kakumiro",
    "Kamwenge",
    "Kanungu",
    "Kasese",
    "Kazo",
    "Kibaale",
    "Kikuube",
    "Kiruhura",
    "Kiryandongo",
    "Kisoro",
    "Kitagwenda",
    "Kyegegwa",
    "Kyenjojo",
    "Masindi",
    "Mbarara",
    "Mitooma",
    "Ntoroko",
    "Ntungamo",
    "Rubanda",
    "Rubirizi",
    "Rukiga",
    "Rukungiri",
    "Rwampara",
    "Sheema",
  ],
};

export interface CoverageLookupEntry {
  slug: string;
  label: string;
  district: string;
  region: string;
  available: boolean;
  role?: string;
  note?: string;
}

export const ALL_COVERAGE_ENTRIES: CoverageLookupEntry[] = [
  ...ACTIVE_BRANCHES.flatMap((branch) => {
    const base: CoverageLookupEntry = {
      slug: branch.slug,
      label: branch.name,
      district: branch.district,
      region: `${branch.region} Region`,
      available: true,
      role: branch.role,
      note: branch.overlayNote,
    };
    const aliases: CoverageLookupEntry[] = (branch.alsoCovers ?? []).map((alias) => ({
      slug: branch.slug,
      label: alias,
      district: `Served via ${branch.name} branch`,
      region: `${branch.region} Region`,
      available: true,
      role: branch.role,
      note: branch.overlayNote,
    }));
    return [base, ...aliases];
  }),
  ...(Object.entries(UPCOMING_DISTRICTS_BY_REGION) as Array<
    [keyof typeof UPCOMING_DISTRICTS_BY_REGION, string[]]
  >).flatMap(([region, districts]) =>
    districts.map((district) => ({
      slug: district.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      label: district,
      district: `${district} District`,
      region: `${region} Region`,
      available: false,
      note: "Not yet covered by a branch — register your interest for rollout updates.",
    }))
  ),
];
