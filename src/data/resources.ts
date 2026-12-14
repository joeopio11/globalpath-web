export interface ResourceGuide {
  slug: string;
  title: string;
  readTime: string;
  category: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const RESOURCE_GUIDES: ResourceGuide[] = [
  {
    slug: "shared-or-dedicated",
    title: "Shared or dedicated: how to choose without overspending",
    readTime: "7 min read",
    category: "Choosing a package",
    summary:
      "What contention actually means on a business connection, when shared capacity saves you money, and three signs it is time to step up to dedicated bandwidth.",
    sections: [
      {
        heading: "What contention actually means",
        body: "On a shared package, multiple subscribers draw from a shared regional pool sized for typical office bursts. On a dedicated circuit, your stated Mbps is reserved solely for your organisation around the clock without peak-hour contention.",
      },
      {
        heading: "Shared is the right answer more often than providers admit",
        body: "Most offices, schools, clinics and shops do not saturate a link continuously. A well-configured shared package from Bronze (15 Mbps) through Gold Upgrade (50 Mbps) delivers dependable performance for everyday browsing, cloud apps and video calls at a lower flat monthly fee.",
      },
      {
        heading: "Three signs you have outgrown shared",
        body: "Consider Platinum (100 Mbps Dedicated) or a custom dedicated line if you run real-time core banking or hospital EMR systems where brief peak jitter interrupts critical work, if live broadcasts or multi-branch VPNs require strict symmetry, or if dozens of heavy cloud users operate simultaneously all day.",
      },
      {
        heading: "The question to ask any provider",
        body: "Ask whether bandwidth is unlimited every month without a fair-usage threshold where speeds quietly drop, and whether an engineer actually checks line of sight on site before quoting.",
      },
      {
        heading: "What we do at survey stage",
        body: "Before recommending shared or dedicated capacity, a Globalpath engineer inspects your premises, reviews your active applications and user count, and writes an itemised proposal with no hidden obligations.",
      },
    ],
  },
  {
    slug: "sizing-your-connection",
    title: "How to size a business connection properly",
    readTime: "8 min read",
    category: "Choosing a package",
    summary:
      "A practical arithmetic method for sizing organisational bandwidth by concurrent workload rather than guessing from staff headcount.",
    sections: [
      {
        heading: "Step one: count concurrent users, not staff",
        body: "Fifty staff working across shifts or offline workshops place far less demand on your router than twenty staff holding simultaneous video meetings. Start with the busiest hour of your working week.",
      },
      {
        heading: "Step two: assign realistic per-activity figures",
        body: "Email and web software consume bursts of 1–2 Mbps per active user, HD video calls need 2–4 Mbps sustained both ways, cloud backups and large media transfers can pull 10 Mbps+ each, and guest Wi-Fi needs explicit per-device limits.",
      },
      {
        heading: "Step three: do the arithmetic, then add headroom",
        body: "Sum the concurrent peak activities rather than multiplying every desk in the building, then add roughly 30% headroom so routine operating system updates never stall interactive calls.",
      },
      {
        heading: "Step four: check the upload separately",
        body: "Remote CCTV viewing, cloud server syncing and live streaming depend on upload stability just as much as download speed. Always verify upload needs alongside download numbers.",
      },
      {
        heading: "What this method will not tell you",
        body: "Raw Mbps numbers alone will not fix poor indoor Wi-Fi coverage through thick concrete walls or congested reception routers. That is why our site survey inspects both external link feasibility and internal premises layout.",
      },
    ],
  },
  {
    slug: "office-wifi-that-works",
    title: "Why office Wi-Fi fails, and how to design it so it does not",
    readTime: "9 min read",
    category: "Wi-Fi",
    summary:
      "The four mistakes that make a fast internet line feel unusable indoors — and how structured access point placement and VLAN isolation solve them.",
    sections: [
      {
        heading: "Mistake one: the router lives where the cable arrived",
        body: "Outdoor wireless or fibre links usually terminate near a roof mast, reception corner or utility cupboard. Leaving one router there forces every laptop through multiple masonry walls.",
      },
      {
        heading: "Mistake two: one access point for a floor that needs three",
        body: "Boosting transmit power on a single device does not solve return signal from laptops and phones. Multiple lower-power wired access points placed across rooms deliver clean two-way speed.",
      },
      {
        heading: "Mistake three: everything on 2.4 GHz",
        body: "The 2.4 GHz band only has three non-overlapping channels and suffers heavy interference in towns and hotels. Proper 5 GHz channel planning keeps nearby access points from talking over one another.",
      },
      {
        heading: "Mistake four: guests and staff on the same network",
        body: "Visitors, conference attendees or students should always sit on an isolated guest VLAN with optional captive portal and rate limits, protecting internal accounting, clinical or office devices.",
      },
      {
        heading: "How to test coverage honestly",
        body: "An empty-room speedtest beside the router means nothing. Test roaming, video calls and throughput across the furthest office, guest room or classroom with real client devices connected.",
      },
      {
        heading: "What a proper design involves",
        body: "Our Enterprise Wi-Fi process starts with a floorplan survey, hardwired Cat6 runs to ceiling access points, channel planning, separate SSIDs/VLANs and handover testing under realistic load.",
      },
    ],
  },
  {
    slug: "cctv-network-planning",
    title: "Planning a CCTV system that still works in six months",
    readTime: "8 min read",
    category: "CCTV",
    summary:
      "Avoiding the common pitfalls of IP surveillance installations: storage shortfalls, exposed exterior cabling, and unbudgeted upload bandwidth.",
    sections: [
      {
        heading: "The failure modes, in order of frequency",
        body: "Most troubled CCTV setups fail within months because exterior cables were left unprotected in sun and rain, cheap power supplies burn out, or NVR storage fills up quietly after just a few days.",
      },
      {
        heading: "Sizing storage properly",
        body: "Calculate terabytes from actual camera count, resolution, frame rate, codec (such as H.265) and exact retention days required — whether 14, 30 or 60 days — before buying drives.",
      },
      {
        heading: "Bandwidth, if you record or view off-site",
        body: "Local NVR recording stays inside your LAN, while remote phone or head-office viewing consumes upload capacity. Reserve dedicated video traffic rules so remote monitoring never starves office laptops.",
      },
      {
        heading: "Remote access, done safely",
        body: "Avoid exposing raw camera or NVR ports openly to the internet without credentials and segmentation. Put surveillance hardware on its own protected network segment with controlled access.",
      },
      {
        heading: "What to verify before you sign off",
        body: "Check daytime and night-time camera angles, confirm playback across multiple days on the NVR, verify backup power handover, and test remote viewing off-site before signing completion.",
      },
    ],
  },
];
