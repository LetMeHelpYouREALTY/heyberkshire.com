/**
 * Unique /faq hub categories. Each category has its own H2 and questions
 * that are desk/tour/NAP intent, not city-name swaps. January 2026 figures
 * already published on this page stay in answers only. Fair Housing: named
 * campuses and commute minutes, no "best area" or "best investment."
 * Dated 2026-09-15.
 */

import type { FaqHubCategoryId } from "@/lib/media";

export type FaqHubItem = {
  q: string;
  a: string;
};

export type FaqHubCategory = {
  id: FaqHubCategoryId;
  h2: string;
  items: FaqHubItem[];
};

export const faqHubCategories: FaqHubCategory[] = [
  {
    id: "bhhs",
    h2: "Dr. Jan Duffy at the office — not a national slogan",
    items: [
      {
        q: "Where do I see local listing samples before I pick an agent?",
        a: "With a call to Dr. Jan. Photography, remarks, and who answers the phone are shown here.",
      },
      {
        q: "How long has Dr. Jan Duffy been in real estate?",
        a: "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas.",
      },
      {
        q: "Which cities does this office actually tour?",
        a: "Las Vegas, Henderson, North Las Vegas, and Clark County streets we can time from the office. Specialized pages exist for Summerlin, The Ridges, Skye Canyon, Southern Highlands, Green Valley, and Inspirada.",
      },
      {
        q: "Is commission posted as a higher rate on this site?",
        a: "No. Commission is negotiated in writing at the appointment. We walk every cost at the office.",
      },
    ],
  },
  {
    id: "buying",
    h2: "Pre-approval, registration, and first-tour routing — buyer questions",
    items: [
      {
        q: "How long from offer acceptance to keys did this page last publish?",
        a: "Typically 30–45 days. Cash can close in about 7–14 days when title is clean. Timeline still depends on financing, inspections, and contingencies.",
      },
      {
        q: "Do I need a pre-approval before the first the office meeting?",
        a: "A letter helps on competitive streets, but the first desk meeting can start without it. We introduce local lenders from this office.",
      },
      {
        q: "What down-payment types did this hub last publish?",
        a: "FHA 3.5%, conventional typically 3–20%, VA 0% for eligible veterans. Nevada assistance exists for qualified first-time buyers — confirm current program amounts with the lender. Not a live quote.",
      },
      {
        q: "Do I register Dr. Jan before walking a builder model?",
        a: "Yes. Most Las Vegas and Henderson builders require your agent on the first visit. Start at the office, then the model row.",
      },
    ],
  },
  {
    id: "selling",
    h2: "CMA at the desk, then photos at the house — selling questions",
    items: [
      {
        q: "Where is a listing CMA pulled before photography is booked?",
        a: "At the office, then we walk the house. Overpriced homes sit. We price to recent closes.",
      },
      {
        q: "How quickly did Las Vegas valley homes sell in November 2026?",
        a: "69.2% of homes and 59.8% of condos and townhomes sold within 60 days, per Las Vegas REALTORS®. Those are valley figures, not a guarantee. Confirm live MLS the week you list.",
      },
      {
        q: "What listing prep does this desk actually assign?",
        a: "A checklist per house: repairs, paint if comps need it, then professional photography. Staging is a tactic, not a slogan.",
      },
      {
        q: "How is a listing marketed once photos are done?",
        a: "Professional photography, virtual tours, MLS syndication, referral network exposure, and paid digital. Scope is set at the office before the photographer is booked.",
      },
    ],
  },
  {
    id: "investment",
    h2: "Rent comps and HOA rental caps before the investor drive",
    items: [
      {
        q: "Where are rent comps and HOA rental caps reviewed?",
        a: "At the office before you fly in. HOA rental caps kill deals. Then we tour North Las Vegas, Henderson, or southwest ZIP clusters.",
      },
      {
        q: "What cash-on-cash range did this hub last publish?",
        a: "Prior copy put typical Las Vegas rentals around 5–8% cash-on-cash. That is not a live quote on a specific APN. Bring target cap rate and cash-to-close to the desk.",
      },
      {
        q: "Do you work 1031 identification windows from this office?",
        a: "Yes. We work with qualified intermediaries and the 45-day identification window.",
      },
    ],
  },
  {
    id: "relocating",
    h2: "Three-day inbound itinerary questions — Summerlin, then Henderson",
    items: [
      {
        q: "Can this office coordinate the origin-city sale with this office?",
        a: "Yes. Origin and destination agents are briefed from the office so both contracts share a calendar.",
      },
      {
        q: "Which named campuses do we time on Day 1 vs Day 2?",
        a: "Day 1 Summerlin: Palo Verde High School commute checks. Day 2 Henderson: Coronado High School or Green Valley High School by street. Confirm the listing address at ccsd.net/zoning. No ratings.",
      },
      {
        q: "What Nevada vs California cost facts did this hub last publish?",
        a: "Prior copy put Las Vegas housing and living costs below many California metros, with no Nevada state income tax. Property tax and insurance still apply. Confirm with your tax advisor — not this snapshot.",
      },
    ],
  },
  {
    id: "working",
    h2: "How to reach Dr. Jan Duffy — working-with FAQ",
    items: [
      {
        q: "What license and brokerage is Dr. Jan with?",
        a: "Dr. Jan Duffy, Las Vegas REALTOR®, Berkshire Hathaway HomeServices Nevada Properties, License S.0197614.LLC.",
      },
      {
        q: "Which number do I call?",
        a: " Email homes@heyberkshire.com. Address:",
      },
      {
        q: "What closed-volume snapshot did this hub last publish?",
        a: "This page last published $127M+ in Dr. Duffy Group career sales and 500+ team sales. Ask the desk for current production — do not treat that snapshot as a live ranking.",
      },
    ],
  },
];

export const faqHubAllItems = faqHubCategories.flatMap((category) =>
  category.items.map((item) => ({ question: item.q, answer: item.a })),
);
