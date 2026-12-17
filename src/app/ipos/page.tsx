import { prisma } from "@/lib/prisma";
import { IPOsView } from "@/components/markets/IPOsView";

export const dynamic = "force-dynamic";

interface IPOCardData {
  company: string;
  issueSize: string;
  priceBand: string;
  dates: string;
  status: "Open" | "Upcoming" | "Recently Closed" | "Listed";
  gmp: string;
  gainEst: string;
  subscription: string;
  exchange: "NSE & BSE Mainboard" | "BSE SME" | "NSE Emerge";
  closeDate: string;
}

const VALID_IPOS: IPOCardData[] = [
  // ── Currently Open for Bidding (Mid-December 2026) ──────────────
  {
    company: "Carlsberg India Ltd",
    issueSize: "₹4,500 Cr",
    priceBand: "₹404 - ₹425",
    dates: "Dec 17 - Dec 21, 2026",
    status: "Open",
    gmp: "+₹90 (21.2%)",
    gainEst: "+21.18%",
    subscription: "Bidding Open (Day 1)",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-21",
  },
  {
    company: "Sillverton Industries Ltd",
    issueSize: "₹615 Cr",
    priceBand: "₹68 - ₹72",
    dates: "Dec 16 - Dec 18, 2026",
    status: "Open",
    gmp: "+₹6 (8.3%)",
    gainEst: "+8.33%",
    subscription: "Bidding Open (Day 2)",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-18",
  },
  {
    company: "Svatantra Microfin Ltd",
    issueSize: "₹1,450 Cr",
    priceBand: "₹104 - ₹110",
    dates: "Dec 16 - Dec 18, 2026",
    status: "Open",
    gmp: "+₹1 (0.9%)",
    gainEst: "+0.91%",
    subscription: "Bidding Open (Day 2)",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-18",
  },
  {
    company: "APPL Containers Ltd",
    issueSize: "₹820 Cr",
    priceBand: "₹774 - ₹819",
    dates: "Dec 17 - Dec 21, 2026",
    status: "Open",
    gmp: "+₹26 (3.2%)",
    gainEst: "+3.17%",
    subscription: "Bidding Open (Day 1)",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-21",
  },
  {
    company: "Ujin Pharma Ltd",
    issueSize: "₹490 Cr",
    priceBand: "₹145 - ₹153",
    dates: "Dec 17 - Dec 21, 2026",
    status: "Open",
    gmp: "+₹5 (3.3%)",
    gainEst: "+3.27%",
    subscription: "Bidding Open (Day 1)",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-21",
  },
  {
    company: "Hotel Polo Towers Ltd",
    issueSize: "₹380 Cr",
    priceBand: "₹255 - ₹268",
    dates: "Dec 17 - Dec 21, 2026",
    status: "Open",
    gmp: "+₹11 (4.1%)",
    gainEst: "+4.10%",
    subscription: "Bidding Open (Day 1)",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-21",
  },
  {
    company: "Dasra Healthcare Ltd",
    issueSize: "₹42.8 Cr",
    priceBand: "₹184 - ₹194",
    dates: "Dec 15 - Dec 17, 2026",
    status: "Open",
    gmp: "+₹35 (18.0%)",
    gainEst: "+18.04%",
    subscription: "Final Day Bidding",
    exchange: "BSE SME",
    closeDate: "2026-12-17",
  },
  {
    company: "Meta Tech Ventures Ltd",
    issueSize: "₹28.5 Cr",
    priceBand: "₹77 (Fixed)",
    dates: "Dec 15 - Dec 17, 2026",
    status: "Open",
    gmp: "+₹8 (10.4%)",
    gainEst: "+10.39%",
    subscription: "Final Day Bidding",
    exchange: "NSE Emerge",
    closeDate: "2026-12-17",
  },

  // ── Upcoming IPOs (Late December 2026) ──────────────────────────
  {
    company: "Supreet Chemicals Ltd",
    issueSize: "₹540 Cr",
    priceBand: "₹134 - ₹142",
    dates: "Dec 22 - Dec 24, 2026",
    status: "Upcoming",
    gmp: "+₹22 (15.5%)",
    gainEst: "+15.49%",
    subscription: "Opens Dec 22",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-24",
  },
  {
    company: "Sagar Defence Engineering Ltd",
    issueSize: "₹410 Cr",
    priceBand: "₹93 - ₹98",
    dates: "Dec 22 - Dec 24, 2026",
    status: "Upcoming",
    gmp: "+₹19 (19.4%)",
    gainEst: "+19.39%",
    subscription: "Opens Dec 22",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-24",
  },
  {
    company: "Krishna Buildspace Ltd",
    issueSize: "₹620 Cr",
    priceBand: "₹129 - ₹136",
    dates: "Dec 22 - Dec 24, 2026",
    status: "Upcoming",
    gmp: "+₹9 (6.6%)",
    gainEst: "+6.62%",
    subscription: "Opens Dec 22",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-24",
  },
  {
    company: "Ecofuel Systems India Ltd",
    issueSize: "₹56.4 Cr",
    priceBand: "₹102 - ₹108",
    dates: "Dec 21 - Dec 23, 2026",
    status: "Upcoming",
    gmp: "+₹14 (13.0%)",
    gainEst: "+12.96%",
    subscription: "Opens Dec 21",
    exchange: "BSE SME",
    closeDate: "2026-12-23",
  },
  {
    company: "Neptune Holidays Ltd",
    issueSize: "₹34.2 Cr",
    priceBand: "₹68 - ₹72",
    dates: "Dec 21 - Dec 23, 2026",
    status: "Upcoming",
    gmp: "+₹5 (6.9%)",
    gainEst: "+6.94%",
    subscription: "Opens Dec 21",
    exchange: "NSE Emerge",
    closeDate: "2026-12-23",
  },

  // ── Recently Closed (Within Past 10 Days: Dec 08 – Dec 16, 2026) ─
  {
    company: "Oravel Stays Ltd (OYO)",
    issueSize: "₹6,650 Cr",
    priceBand: "₹128 - ₹135",
    dates: "Closed Dec 15, 2026",
    status: "Recently Closed",
    gmp: "+₹16 (11.9%)",
    gainEst: "+11.85%",
    subscription: "4.82x",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-15",
  },
  {
    company: "Atomberg Technologies Ltd",
    issueSize: "₹1,240 Cr",
    priceBand: "₹285 - ₹301",
    dates: "Closed Dec 15, 2026",
    status: "Recently Closed",
    gmp: "+₹48 (15.9%)",
    gainEst: "+15.95%",
    subscription: "19.45x",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-15",
  },
  {
    company: "Lalbaba Engineering Ltd",
    issueSize: "₹680 Cr",
    priceBand: "₹190 - ₹200",
    dates: "Closed Dec 14, 2026",
    status: "Recently Closed",
    gmp: "+₹24 (12.0%)",
    gainEst: "+12.00%",
    subscription: "8.14x",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-14",
  },
  {
    company: "InCred Holdings Ltd",
    issueSize: "₹1,850 Cr",
    priceBand: "₹342 - ₹360",
    dates: "Closed Dec 11, 2026",
    status: "Recently Closed",
    gmp: "+₹31 (8.6%)",
    gainEst: "+8.61%",
    subscription: "6.35x",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-11",
  },
  {
    company: "Veritas Finance Ltd",
    issueSize: "₹1,120 Cr",
    priceBand: "₹218 - ₹230",
    dates: "Closed Dec 11, 2026",
    status: "Recently Closed",
    gmp: "+₹18 (7.8%)",
    gainEst: "+7.83%",
    subscription: "5.27x",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-11",
  },
  {
    company: "Milestone Gears Ltd",
    issueSize: "₹740 Cr",
    priceBand: "₹162 - ₹171",
    dates: "Closed Dec 10, 2026",
    status: "Recently Closed",
    gmp: "+₹14 (8.2%)",
    gainEst: "+8.19%",
    subscription: "4.60x",
    exchange: "NSE & BSE Mainboard",
    closeDate: "2026-12-10",
  },
];

export default async function IPOsPage() {
  // Filter out closed IPOs older than 10 days from current date
  const now = new Date();
  const tenDaysAgoMs = now.getTime() - 10 * 24 * 60 * 60 * 1000;
  const filteredIpos = VALID_IPOS.filter((ipo) => {
    if (ipo.status !== "Recently Closed") return true;
    return new Date(ipo.closeDate).getTime() >= tenDaysAgoMs;
  });

  const events = await prisma.event.findMany({
    orderBy: { date: "asc" },
  });

  const ipoArticles = await prisma.article.findMany({
    where: {
      status: "APPROVED",
      category: "IPO",
      deletedAt: null,
    },
    take: 6,
    orderBy: { publishAt: "desc" },
  });

  const serializedArticles = ipoArticles.map((a) => ({
    id: a.id,
    slug: a.slug,
    category: a.category,
    sentiment: a.sentiment,
    isBreaking: a.isBreaking,
    publishAt: a.publishAt,
    title: a.title,
    summary: a.summary,
  }));

  return <IPOsView ipos={filteredIpos} events={events} articles={serializedArticles} />;
}
