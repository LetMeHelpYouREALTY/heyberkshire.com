// Site Configuration - HeyBerkshire.com
// Berkshire Hathaway HomeServices Nevada Properties

import { bioFacts, careerVolumeLine, experienceLine } from "./bio-facts";

export const siteConfig = {
  name: "HeyBerkshire",
  fullName: "Berkshire Hathaway HomeServices Nevada Properties",
  tagline: "Private Client Real Estate Advisory",
  /** Full brand line for titles and OG: Berkshire Hathaway HomeServices Nevada Properties | Private Client Real Estate Advisory */
  brandLine:
    "Berkshire Hathaway HomeServices Nevada Properties | Private Client Real Estate Advisory",
  brandName: "Berkshire Hathaway HomeServices",
  shortName: "BHHS",
  url: "https://www.heyberkshire.com",
  description:
    "Expert real estate services in Las Vegas and Henderson, NV. Buy, sell, or invest with Dr. Jan Duffy, your trusted agent.",
};

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: bioFacts.license.number,
  phone: "(702) 500-1955",
  phoneFormatted: "(702) 500-1955",
  phoneTel: "tel:+17025001955",
  officePhone: "(702) 500-1955",
  officePhoneTel: "tel:+17025001955",
  email: "homes@heyberkshire.com",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

/**
 * Where the license number, office street address, and legal brokerage name
 * may appear on a page. Visible copy is footer-only. JSON-LD still reads the
 * canonical values from lib/contact.ts and lib/bio-facts.ts.
 */
export const identityVisibility = {
  licenseNumber: "footer",
  officeAddress: "footer",
  brokerageLegalName: "footer",
} as const;

export const officeInfo = {
  name: "Berkshire Hathaway HomeServices Nevada Properties",
  address: {
    city: "Las Vegas",
    state: "NV",
  },
  phone: "(702) 500-1955",
  phoneTel: "tel:+17025001955",
};

// Market Statistics — Las Vegas valley, November 2026 (released Dec 8, 2026)
// Source: Las Vegas REALTORS®, https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf
// Valley-wide figures only. Do not present them as one community's market.
export const marketStats = {
  lastUpdated: "December 2026",
  lasVegas: {
    period: "November 2026",
    source: "Las Vegas REALTORS®",
    sourceUrl:
      "https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf",
    medianPrice: 476000,
    medianPriceFormatted: "$476,000",
    priceChange: "Down 2.7% from a year ago",
    condoMedianPriceFormatted: "$263,500",
    soldWithin60DaysPct: 69.2,
    singleFamilyForSale: 7753,
    singleFamilyForSaleChange: "Up 10.2% from a year ago",
    totalSales: 1602,
    cashSalesPct: 26.7,
    monthsSupply: "Nearly 7",
    monthsSupplyYearAgo: "Five months a year ago",
  },
  henderson: {
    medianPrice: 485000,
    medianPriceFormatted: "$485,000",
    yearOverYearChange: "+5.1%",
    daysOnMarket: 24,
    activeListings: 1280,
  },
  summerlin: {
    medianPrice: 625000,
    medianPriceFormatted: "$625,000",
    yearOverYearChange: "+6.8%",
    daysOnMarket: 22,
    luxuryMedian: 1200000,
    luxuryMedianFormatted: "$1.2M",
  },
  luxury: {
    medianPrice: 1200000,
    medianPriceFormatted: "$1.2M",
    activeListings: 890,
    daysOnMarket: 45,
    pricePerSqFt: 385,
  },
};

// Agent Stats
export const agentStats = {
  servingSince: bioFacts.careerStartYear,
  transactionsClosed: bioFacts.career.transactionsClosed,
  volumeClosed: bioFacts.career.volumeDisplay,
  // Verified on Realtor.com, Oct 29 2026. Not emitted as AggregateRating JSON-LD
  // (Google treats a business's own rating markup as self-serving).
  averageRating: 5.0,
  reviewCount: 50,
  reviewSourceName: "Realtor.com",
  reviewSourceUrl:
    "https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1",
};

// Value Propositions
export const valuePropositions = {
  main: "When you work with a Berkshire Hathaway HomeServices agent, you're backed by a name synonymous with trust, ethical standards, and financial strength—the same principles that built Warren Buffett's empire.",
  trust:
    "Berkshire Hathaway HomeServices is the only real estate brand backed by Warren Buffett's Berkshire Hathaway Inc. This means unmatched financial stability, ethical standards, and a global referral network of 50,000+ agents.",
  expertise: `${experienceLine} with ${careerVolumeLine}, Dr. Jan Duffy combines deep local market knowledge with personalized service.`,
};

// Neighborhoods served
export const neighborhoods = [
  {
    name: "Summerlin",
    slug: "summerlin",
    description:
      "Master-planned community with 150+ parks, trails, and Red Rock Canyon access",
    medianPrice: "$625,000",
    highlights: [
      "Red Rock views",
      "150+ parks",
      "150+ miles of trails",
      "Golf courses",
    ],
  },
  {
    name: "Henderson",
    slug: "henderson",
    description:
      "Nevada's second-largest city with parks, trails, and master-planned villages",
    medianPrice: "$485,000",
    highlights: [
      "Lake Las Vegas",
      "Green Valley",
      "Walking trails",
      "Recreation centers",
    ],
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description: "Henderson community with mature landscaping",
    medianPrice: "$520,000",
    highlights: ["Golf courses", "Walking trails", "Shopping", "Parks"],
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    description: "Ultra-luxury guard-gated community in Summerlin",
    medianPrice: "$2.5M",
    highlights: [
      "Celebrity homes",
      "Custom estates",
      "Bear's Best Golf",
      "Strip views",
    ],
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description: "Master-planned luxury community with championship golf",
    medianPrice: "$750,000",
    highlights: [
      "Golf community",
      "Guard-gated",
      "Mountain views",
      "Luxury amenities",
    ],
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description: "Rapidly growing area with affordable new construction",
    medianPrice: "$385,000",
    highlights: [
      "New construction",
      "Affordable",
      "Growing area",
      "Parks and trails",
    ],
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    description: "Newer master-planned community in northwest Las Vegas",
    medianPrice: "$550,000",
    highlights: [
      "New homes",
      "Mountain views",
      "Modern amenities",
      "Community rec centers",
    ],
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    description: "Northwest Las Vegas community with mountain proximity",
    medianPrice: "$495,000",
    highlights: ["Mountain access", "Parks", "Shopping", "Recreation centers"],
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    description: "Henderson master-planned community with resort-style living",
    medianPrice: "$525,000",
    highlights: [
      "Resort pools",
      "Walking trails",
      "New construction",
      "Town center",
    ],
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    description: "Southwest Las Vegas master-planned community",
    medianPrice: "$475,000",
    highlights: [
      "Mountain views",
      "Parks",
      "Growing area",
      "Affordable luxury",
    ],
  },
];

// Services offered
export const services = [
  {
    name: "Home Buying",
    slug: "buyers",
    description:
      "Expert guidance through every step of the home buying process",
    icon: "Home",
  },
  {
    name: "Home Selling",
    slug: "sellers",
    description:
      "Maximize your home's value with professional marketing and negotiation",
    icon: "TrendingUp",
  },
  {
    name: "Luxury Homes",
    slug: "luxury-homes",
    description: "Specialized expertise in Las Vegas luxury real estate",
    icon: "Star",
  },
  {
    name: "New Construction",
    slug: "new-construction",
    description: "Free buyer representation for new home purchases",
    icon: "Building",
  },
  {
    name: "Investment Properties",
    slug: "investment-properties",
    description: "Strategic consulting for rental and investment opportunities",
    icon: "DollarSign",
  },
  {
    name: "Relocation",
    slug: "relocation",
    description: "Comprehensive relocation assistance for moves to Las Vegas",
    icon: "Truck",
  },
  {
    name: "Home Valuation",
    slug: "home-valuation",
    description: "Free property valuations using current market data",
    icon: "Calculator",
  },
  {
    name: "Market Analysis",
    slug: "market-report",
    description: "In-depth Las Vegas real estate market insights",
    icon: "BarChart",
  },
];

// Expert quotes from Dr. Jan Duffy
export const expertQuotes = {
  market: `"The Las Vegas market remains strong heading into 2026. We're seeing continued demand from California relocators and remote workers, but the days of 20 offers on every listing are behind us. Buyers finally have some negotiating power."`,
  buyers: `"My job isn't just to show you houses—it's to make sure you don't overpay, that you understand what you're buying, and that you're protected through every step of the transaction."`,
  sellers: `"Pricing your home correctly from day one is the single most important factor in selling to the comps. Overpriced homes sit, and every day on market costs you money."`,
  luxury: `"Luxury buyers expect discretion, market expertise, and flawless execution. In this price range, one wrong move can cost hundreds of thousands of dollars."`,
  investment: `"Las Vegas rental yields are among the best in the country right now. But you need to know which neighborhoods are appreciating and which have peaked."`,
  relocation: `"Moving to a new city is stressful enough. I handle everything from neighborhood tours to campus commute times to contractor referrals so you can focus on your new beginning."`,
  newConstruction: `"Builders have sales agents who work for them, not you. Having your own representation costs you nothing but can save you tens of thousands in upgrades and negotiations."`,
  valueProposition: `"When clients ask why they should choose a Berkshire Hathaway HomeServices agent, I tell them: you're not just getting me—you're getting a global network of 50,000 agents, world-class marketing, and a brand that's synonymous with trust."`,
};

// Common FAQs
export const commonFAQs = {
  general: [
    {
      question: "Why should I choose a Berkshire Hathaway HomeServices agent?",
      answer:
        "Berkshire Hathaway HomeServices is the only real estate brand backed by Warren Buffett's Berkshire Hathaway Inc. This means unmatched financial stability, ethical standards, and a global referral network of 50,000+ agents. When you're making the biggest purchase of your life, that trust matters.",
    },
    {
      question: "What areas does Dr. Jan Duffy cover?",
      answer:
        "Dr. Jan Duffy serves Las Vegas, Henderson, North Las Vegas, and surrounding areas, with day-to-day work in Summerlin, The Ridges, Skye Canyon, Southern Highlands, Green Valley, and Henderson's master-planned communities.",
    },
    {
      question: "How do Berkshire Hathaway HomeServices agents get paid?",
      answer:
        "Commission structures are negotiable. Dr. Jan Duffy offers transparent pricing and will walk you through all costs before you sign anything. For buyers, our services are typically free as commissions are paid by the seller.",
    },
    {
      question: "What is Dr. Jan Duffy's experience in Las Vegas real estate?",
      answer:
        "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas, backed by $127M+ in Dr. Duffy Group career sales and 500+ team sales. Her expertise spans residential, luxury, investment, and new construction properties throughout Southern Nevada.",
    },
  ],
  buying: [
    {
      question: "How long does the home buying process take in Las Vegas?",
      answer:
        "Typically 30-45 days from offer acceptance to closing. Cash purchases can close in as little as 7-14 days. The timeline depends on financing, inspections, and other contingencies.",
    },
    {
      question: "Do I need a pre-approval before looking at homes?",
      answer:
        "Yes, a pre-approval letter is essential. It shows sellers you're serious and gives you a clear budget. Dr. Jan can connect you with trusted local lenders who offer competitive rates.",
    },
    {
      question: "How much do I need for a down payment?",
      answer:
        "Down payment requirements vary: FHA loans require 3.5%, conventional loans typically 3-20%, and VA/USDA loans may require 0% down. Dr. Jan can connect you with lenders who specialize in various loan programs.",
    },
  ],
  selling: [
    {
      question: "What is my home worth in today's Las Vegas market?",
      answer:
        "Home values depend on location, condition, size, and recent comparable sales. Dr. Jan provides free, comprehensive home valuations using current MLS data and her expertise as a REALTOR® licensed since 2008 · 35 years in Las Vegas.",
    },
    {
      question: "How long will it take to sell my home?",
      answer:
        "In November 2026, 69.2% of homes across the Las Vegas valley sold within 60 days (Las Vegas REALTORS®). Luxury homes may take longer. With nearly a seven-month supply, pricing strategy is crucial—overpriced homes can sit for months.",
    },
    {
      question: "What do I need to do to prepare my home for sale?",
      answer:
        "Dr. Jan provides a personalized preparation checklist for every listing. Generally, decluttering, minor repairs, fresh paint, and professional photography are the highest-ROI improvements.",
    },
  ],
};
