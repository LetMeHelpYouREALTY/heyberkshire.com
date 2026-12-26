/**
 * Unique FAQ interiors for remaining desk/support pages: contact, BHHS
 * brand, listings search, GBP/Maps, and the three market URLs.
 * Questions are desk/tour/NAP intent, not swapped generic templates.
 * January 2026 figures already published on these pages stay in answers
 * only. Fair Housing: named campuses and commute minutes, no "best
 * area" or "desirable." Dated 2026-09-15.
 */

export type SupportFaqItem = {
  q: string;
  a: string;
};

export type SupportFaqCopy = {
  h2: string;
  items: [SupportFaqItem, SupportFaqItem, SupportFaqItem, SupportFaqItem];
};

export const supportFaqs: Record<string, SupportFaqCopy> = {
  "/": {
    h2: "Desk hours, RealScout, then the first drive — home FAQ",
    items: [
      {
        q: "Where does a same-day Summerlin-then-Henderson tour actually start?",
        a: "With a call to Dr. Jan. Summerlin first (10–15 minutes), Henderson second (25–35 minutes via I-215 east).",
      },
      {
        q: "Is the live MLS search on this homepage or on /listings?",
        a: "RealScout widgets appear here and on /listings. Matching stays in RealScout; we sequence the drive from this desk. Agent ID QWdlbnQtMjI1MDUw. Call Dr. Jan after you save a list.",
      },
      {
        q: "What hours can I reach Dr. Jan?",
        a: "Monday–Friday 9am–6pm, Saturday 10am–4pm, Sunday by appointment. You can book a call from any page.",
      },
      {
        q: "Are buyer-broker fees posted as a number on the homepage?",
        a: "No. Buyer representation is typically paid by the listing side when the listing agreement allows it. Seller commission is negotiated in writing. Call Dr. Jan for a cost walkthrough before you sign.",
      },
    ],
  },
  "/contact": {
    h2: "Walk-in, Calendly, or call — how the office actually answers",
    items: [
      {
        q: "Can I walk into the office without a Calendly hold?",
        a: "Yes during posted hours: Monday–Friday 9am–6pm, Saturday 10am–4pm, Sunday by appointment. Call or text Dr. Jan if you are already in the parking lot.",
      },
      {
        q: "What do I bring to a first desk meeting?",
        a: "Photo ID, lender contact if you have one, and target ZIPs. We map commute minutes before the first tour. Email homes@heyberkshire.com for documents — do not send listing keys by unsecured email.",
      },
      {
        q: "How fast do you reply to a call or text vs email?",
        a: "Call or text Dr. Jan for the fastest reply during posted hours. This page last published a typical two-hour window for calls, texts, and emails during business hours.",
      },
      {
        q: "Is the first consultation billed?",
        a: "No. Desk time at the office is not billed as a consulting hour. Buyer-broker and listing compensation are written later, not at the door.",
      },
    ],
  },
  "/why-berkshire-hathaway": {
    h2: "Who photographs, who writes remarks, who answers at this desk",
    items: [
      {
        q: "Where do I see listing samples before I sign?",
        a: "With a call to Dr. Jan. Brand questions are answered on-site: referral network, photography samples, and who actually answers the phone.",
      },
      {
        q: "How long has Dr. Jan Duffy been in real estate?",
        a: "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas and is a Las Vegas REALTOR®.",
      },
      {
        q: "Is commission here higher than other Las Vegas brokerages?",
        a: "No posted rate on this page. Commission is negotiated in writing at the listing or buyer-broker appointment. We walk every cost at the office.",
      },
      {
        q: "Can an agent in another city brief this office on my outbound or inbound move?",
        a: "Yes. Destination and origin agents are briefed from this desk so both contracts share a calendar. Named campuses and commute minutes are mapped here, not as slogans.",
      },
    ],
  },
  "/listings": {
    h2: "Save the MLS list here, then sequence the drive from the office",
    items: [
      {
        q: "Is this page the live MLS search or a buyer-process explainer?",
        a: "Live MLS search. RealScout widgets on this URL use agent ID QWdlbnQtMjI1MDUw. Buyer-process copy lives at /buyers. Filter beds, baths, and square footage, save the list, then call Dr. Jan.",
      },
      {
        q: "What housing supply does this page show for November 2026?",
        a: "Las Vegas REALTORS® reported nearly a seven-month supply valley-wide in November 2026, up from five months a year earlier. That gives buyers more homes to choose from; it does not predict how one street will sell. Confirm live MLS the week you tour.",
      },
      {
        q: "How do we sequence Summerlin vs Henderson after I save results?",
        a: "Summerlin first (10–15 minutes from the office), Henderson second (25–35 minutes via I-215 east). We will not tour 12 ZIPs in one day. Named campuses we time by street: Palo Verde High School, Coronado High School. No ratings.",
      },
      {
        q: "Where are HOA dues checked before I write an offer from this search?",
        a: "At the office or on the listing packet before the offer. This page last published HOA ranges from about $25/month for basic maintenance to $400+/month for guard-gated product, with many streets in a $50–$150 band. Confirm the packet for the APN — not this range.",
      },
    ],
  },
  "/google-business": {
    h2: "Maps, GBP, and this URL must show the same NAP",
    items: [
      {
        q: "Which phone number do I call?",
        a: "Office and client line: (702) 500-1955. Hours: Monday–Friday 9am–6pm, Saturday 10am–4pm, Sunday by appointment.",
      },
      {
        q: "How do I leave a Google review that actually helps the Maps listing?",
        a: "Use the View Google Reviews button on this page. Mention the transaction type and the street or village you toured — not a protected-class slogan. Call Dr. Jan if you cannot find the listing.",
      },
      {
        q: "Do GBP posts and photos on Google match this website?",
        a: "They should. This URL exists so Maps, GBP, and the website say the same name, address, hours, and office line. If a post or photo is off, tell the desk.",
      },
      {
        q: "Can I book a call and a same-day desk visit from this page?",
        a: "Yes. Book a call, Call, and Reviews buttons are on this URL and in the footer. Walk-ins during posted hours start with a call to Dr. Jan. Call or text Dr. Jan if you are already in the parking lot.",
      },
    ],
  },
  "/market-report": {
    h2: "November 2026 valley numbers vs a CMA on your APN — report FAQ",
    items: [
      {
        q: "Is the dark stats band a live quote for my address?",
        a: "No. Bring the APN to the office. The report shows Las Vegas valley figures for November 2026. The decision needs your address.",
      },
      {
        q: "What median prices does this report show?",
        a: "Las Vegas REALTORS® reported a valley-wide median single-family price of $476,000 for November 2026, down 2.7% from a year ago, and a median condo and townhome price of $263,500, down 13.3%. Those are valley figures, not a CMA on one APN.",
      },
      {
        q: "What supply and selling-time figures does this report show?",
        a: "Nearly a seven-month supply valley-wide in November 2026, with 69.2% of homes and 59.8% of condos and townhomes sold within 60 days (Las Vegas REALTORS®). Confirm live MLS the week you list or offer.",
      },
      {
        q: "What conventional-rate range did this report last publish?",
        a: "Rates move week to week, so we do not quote one here. Confirm with the lender we introduce.",
      },
    ],
  },
  "/market-insights": {
    h2: "Five forces on this page vs comps for your ZIP — insights FAQ",
    items: [
      {
        q: "Where are these 2026 forces applied to a specific ZIP?",
        a: "With a call to Dr. Jan. California inbound demand, data-center hiring, no state income tax, new-construction inventory, and mortgage-rate ranges are briefing notes — not a forecast letter.",
      },
      {
        q: "What valley median does this site show for November 2026?",
        a: "Las Vegas REALTORS® reported a $476,000 median single-family price valley-wide for November 2026, with 69.2% of homes sold within 60 days. That is a valley figure. We will not invent a 2027 price. Bring the address.",
      },
      {
        q: "Does California equity stretch the same in every Las Vegas ZIP?",
        a: "No. Prior copy put typical California housing and living costs about 40–60% higher than comparable Las Vegas product, with inbound demand showing up more in Summerlin, Henderson, and luxury villages than in every ZIP equally. Still a CMA per APN.",
      },
      {
        q: "How do I get a ZIP-level read instead of the valley average?",
        a: "Book the desk or call Dr. Jan. We map commute minutes, HOA dues, and recent comps for the villages you name — Palo Verde High School vs Coronado High School by street, not ratings.",
      },
    ],
  },
  "/market-update": {
    h2: "November 2026 valley figures vs your APN — market-update FAQ",
    items: [
      {
        q: "What month does this update cover, and where do I get recent comps?",
        a: "This update covers November 2026 figures from Las Vegas REALTORS®, released December 8, 2026. Call Dr. Jan for recent comps in your ZIP. Desk:",
      },
      {
        q: "What valley figures did November 2026 show?",
        a: "A $476,000 single-family median, down 2.7% from a year earlier, with 1,602 single-family homes sold (Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®). A one-month move is noise until it stacks. We compare your home to the last 90 days of sold comps before you set a list price.",
      },
      {
        q: "What did Summerlin, Henderson, and North Las Vegas show in November 2026?",
        a: "ZIP 89135 (Summerlin South): $1,000,000 median, 45 days on market. City of Henderson: $472,375 median, 37 days. City of North Las Vegas: $408,000 median, 35 days. Source: Rechat market data, November 2026. Not a live quote on your APN.",
      },
      {
        q: "Is the inbox signup on this page a blast, or can it attach to my listing?",
        a: "If you want the update applied to a listing, send the APN to the desk. Do not treat a monthly bump as an automatic list-now order.",
      },
    ],
  },
};
