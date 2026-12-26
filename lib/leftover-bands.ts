/**
 * Unique leftover H2 interiors — not swapped Premier / Core Services /
 * Why Active Adults / Local Expert templates.
 * Fair Housing: square footage, amenities, named campuses, commute minutes.
 * Dated 2026-09-15.
 */

export type LeftoverPin = {
  name: string;
  note: string;
  /** Internal route rendered as a labeled link, never as raw text. */
  href?: string;
};

export type LeftoverCopy = {
  h2: string;
  body: string;
  pins: LeftoverPin[];
};

export const leftoverBands: Record<string, LeftoverCopy[]> = {
  "/": [
    {
      h2: "Call or book a call from this homepage",
      body: "Named campuses and commute minutes beat a slogan row.",
      pins: [
        {
          name: "Reviews",
          note: "Read client reviews on her Realtor.com profile.",
        },
        {
          name: "Book a call",
          note: "Pick a time on Dr. Jan's calendar. Mon–Fri 9am–6pm, Sat 10am–4pm, Sunday by appointment.",
        },
        {
          name: "Two-ZIP clock",
          note: "Summerlin first, Henderson second. We do not tour twelve ZIPs in one day.",
        },
        {
          name: "License on the card",
          note: "",
        },
      ],
    },
    {
      h2: "Call Dr. Jan from this homepage — Summerlin or Henderson first",
      body: "Live MLS is RealScout. We sequence the first loop with you.",
      pins: [
        {
          name: "Buyer file",
          note: "Lender letter, then two ZIPs. Palo Verde and Coronado commutes mapped by address.",
          href: "/buyers",
        },
        {
          name: "Listing file",
          note: "APN at the desk, then photos at the house.",
          href: "/sellers",
        },
        {
          name: "55+ packet",
          note: "Occupancy rules before any clubhouse. Sun City Summerlin is 10–15 minutes.",
          href: "/55-plus-communities",
        },
        {
          name: "California inbound",
          note: "Net sheet vs ZIP targets, then a three-day itinerary.",
          href: "/buyers/california-relocator",
        },
      ],
    },
  ],
  "/55-plus-communities/sun-city-anthem": [
    {
      h2: "Anthem Center 64,000 sq ft, then Liberty, Independence, and Heritage by elevation",
      body: "Sun City Anthem is 30–35 minutes from the office. Occupancy rules are reviewed at the desk before the Henderson drive. Do not mix this with a Summerlin 55+ morning.",
      pins: [
        {
          name: "Anthem Center",
          note: "About 64,000 sq ft: indoor and outdoor pools, fitness, tennis, pickleball, restaurant. First stop on this Henderson clock.",
        },
        {
          name: "Liberty",
          note: "Original phase near Anthem Center. Ask us for current list prices. Confirm the week you tour.",
        },
        {
          name: "Independence",
          note: "Mid-elevation streets. Published band often $450K–$700K. McCullough Range views vary by lot — measure from the listing.",
        },
        {
          name: "Heritage",
          note: "Larger lots and custom product. Published band $700K–$1.2M.",
        },
      ],
    },
  ],
  "/55-plus-communities": [
    {
      h2: "Occupancy packets at the office, then one rec campus — not a slogan grid",
      body: "HOPA occupancy is reviewed at the office before we drive. Sun City Summerlin is 10–15 minutes. Anthem campuses are 30–35. Nevada has no state income tax; HOA dues still apply.",
      pins: [
        {
          name: "HOA-maintained exteriors",
          note: "Packet lists what the HOA paints and what you maintain. We read it at the desk, then walk one rec building.",
        },
        {
          name: "Named rec square footage",
          note: "Anthem Center is about 64,000 sq ft. Sun City Summerlin has four rec campuses. Trilogy is clubhouse-scale. Pick one afternoon.",
        },
        {
          name: "Clubs and rec programming",
          note: "Club lists sit in the packet. We do not sell a calendar caption. Confirm current clubs the week you tour.",
        },
        {
          name: "Guard lists vs open streets",
          note: "Heritage at Stonebridge is a staffed gate. Sun City Summerlin is not one gate. Ask which applies before the showing clock.",
        },
      ],
    },
    {
      h2: "25,000+ 55+ homes, $280K–$1.2M published bands, HOA $140–$350 — packet at the office",
      body: "Occupancy rules are reviewed at the office before any clubhouse. Pick one west campus or one Henderson campus.",
      pins: [
        {
          name: "West first",
          note: "Sun City Summerlin 10–15 minutes. Trilogy and Heritage 12–18. Same west clock as the office.",
        },
        {
          name: "Henderson second",
          note: "Anthem Center, Solera, Del Webb at Lake Las Vegas are 30–45 minutes. Do not stack with Summerlin the same morning.",
        },
        {
          name: "North loop",
          note: "Sun City Aliante is 20–25 minutes. Craig Road employers first if you still work.",
        },
        {
          name: "HOA packet",
          note: "Dues bands on this page are $140–$350. Confirm the week you tour.",
        },
      ],
    },
    {
      h2: "Pick one 55+ campus, then book its rec building",
      body: "The card grid is a menu. The decision is a drive. Named rec square footage and commute minutes beat a slogan row.",
      pins: [
        {
          name: "Sun City Summerlin",
          note: "Four rec campuses. 7,700+ homes. 10–15 minutes from the office.",
        },
        {
          name: "Trilogy / Heritage",
          note: "Clubhouse-scale vs staffed gate. Downtown Summerlin retail on the same west hop.",
        },
        {
          name: "Anthem / Solera / Del Webb",
          note: "Henderson 55+ block. Anthem Center about 64,000 sq ft. Lake campus is a longer east clock.",
        },
        {
          name: "Aliante",
          note: "42,000 sq ft rec and 18-hole course on the north loop. Not a Summerlin swap.",
        },
      ],
    },
  ],
  "/buyers/luxury-homes-las-vegas": [
    {
      h2: "Ridges gate, MacDonald Strip view, or Lake Las Vegas shoreline — pick the first clock",
      body: "This URL is buyer luxury search. Gate codes stay off group texts. The /luxury-homes hub is listing-or-search intake.",
      pins: [
        {
          name: "The Ridges",
          note: "15–20 minutes to the guardhouse. Bear's Best, Falcon Ridge, Azure, Talon Ridge, Silver Ridge, Eagle Hills. Published bands $1.5M–$10M+.",
        },
        {
          name: "MacDonald Highlands / Ascaya",
          note: "Henderson elevated lots and DragonRidge. Strip-view streets are timed on an east afternoon, not stacked with Ridges gates.",
        },
        {
          name: "Southern Highlands",
          note: "25–35 minutes via I-15 south. Robert Trent Jones Jr. card 74.1 / 140. Harry Reid International (LAS) is the airport name.",
        },
        {
          name: "Lake Las Vegas / high-rise",
          note: "Lake Las Vegas is 35–45 minutes. Waldorf Astoria and Veer are lock-and-leave product — HOA and rental caps checked at the desk.",
        },
      ],
    },
    {
      h2: "ZIP 89135, which includes The Ridges: $1,000,000 median, 35 sold in November 2026 — dated at this desk",
      body: "Numbers on this URL are a snapshot, not a CMA for one lot. Gate lists stay off group texts.",
      pins: [
        {
          name: "$1,000,000 median",
          note: "ZIP 89135, November 2026. Source: Rechat market data. Your street can differ. We will not invent a lot price.",
        },
        {
          name: "35 homes sold",
          note: "ZIP 89135, November 2026. Source: Rechat market data. Offer language is written at the office, not from a rank.",
        },
        {
          name: "45 days on market",
          note: "Median for homes sold in ZIP 89135 in November 2026. Source: Rechat market data.",
        },
        {
          name: "Proof of funds",
          note: "Valley-wide, 26.7% of November 2026 buyers paid cash (Las Vegas REALTORS®). Proof of funds is reviewed at the desk before the gate block.",
        },
      ],
    },
  ],
  "/luxury-homes": [
    {
      h2: "Drone, floor plans, and paid placement — initialed before listing day",
      body: "Marketing is a punch list at the office, not a slogan. HOA drone rules and gate vendor lists are confirmed before photographer day.",
      pins: [
        {
          name: "Photography scoped in writing",
          note: "Drone, twilight, and floor plans are named on the listing agreement. Social stays off until you initial the set.",
        },
        {
          name: "Off-market window",
          note: "Private showing blocks are booked from the office. Addresses stay off unsecured threads.",
        },
        {
          name: "Buyer search vs listing hub",
          note: "Buyer-only search lives at /buyers/luxury-homes-las-vegas. This page is listing or search intake for either side.",
        },
        {
          name: "Paid placement punch list",
          note: "Syndication is scoped before go-live. We do not promise a portal we cannot name.",
        },
      ],
    },
    {
      h2: "ZIP 89135: $1,000,000 median, 35 sold, 320 for sale — November 2026 on this hub",
      body: "Source: Rechat market data, November 2026. A Ridges CMA is not a MacDonald Highlands CMA. ",
      pins: [
        {
          name: "$1,000,000 median",
          note: "ZIP 89135, which includes The Ridges, November 2026. Confirm the week you list or search.",
        },
        {
          name: "35 homes sold",
          note: "ZIP 89135, November 2026. Your gate file can differ. We will not invent a lot price.",
        },
        {
          name: "320 homes for sale",
          note: "Active listings in ZIP 89135, November 2026. Filter square footage before you screenshot 40 cards.",
        },
        {
          name: "45 days on market",
          note: "Median for homes sold in ZIP 89135, November 2026. Well-priced files move faster.",
        },
      ],
    },
  ],
  "/security-policy": [
    {
      h2: "Lockbox, showing logs, and wire instructions stay at the office — not unsecured email",
      body: "Report security@heyberkshire.com or call Dr. Jan. Desk reply within 48 hours. We do not collect listing keys by open email.",
      pins: [
        {
          name: "security@heyberkshire.com",
          note: "Written reports. Include steps to reproduce. Do not send listing keys or wire changes on this thread.",
        },
        {
          name: "Phone",
          note: "",
        },
        {
          name: "48-hour desk reply",
          note: "Hours: Mon–Fri 9am–6pm, Sat 10am–4pm, Sunday by appointment.",
        },
        {
          name: "Las Vegas REALTOR®",
          note: "Dr. Jan Duffy, licensed since 2008 · 35 years in Las Vegas. Showing access questions stay with Dr. Jan.",
        },
      ],
    },
    {
      h2: "Turnstile, CSP, TLS 1.3, and Fair Housing — measures named on this URL",
      body: "This is the desk list, not a slogan. Cloudflare Turnstile, rate limits, CSP, HTTPS, and TLS 1.3 are named here. Call Dr. Jan if a message claiming to be Dr. Jan changes wiring details.",
      pins: [
        {
          name: "Protection",
          note: "Turnstile, Upstash rate limits, CSP headers, HTTPS, input sanitization.",
        },
        {
          name: "Monitoring",
          note: "Sentry, Vercel Analytics, automated scans. Alerts are reviewed at the office.",
        },
        {
          name: "Data",
          note: "TLS 1.3, access controls, audit logs. Listing keys are not stored on this form.",
        },
        {
          name: "Compliance named",
          note: "Fair Housing Act, Nevada brokerage rules, WCAG 2.1.",
        },
      ],
    },
    {
      h2: "Vercel, Cloudflare Images, RealScout, Calendly — vendors named, keys stay off email",
      body: "Hosting is Vercel. Still delivery is imagedelivery.net (hosted Images) with git copies in /public/images. MLS is RealScout. Scheduling is Calendly. CRM is Follow Up Boss.",
      pins: [
        {
          name: "Vercel",
          note: "Gray-cloud DNS. Do not orange-cloud this hostname.",
        },
        {
          name: "Cloudflare Images",
          note: "Hosted delivery, not /cdn-cgi/image/ on the Vercel origin.",
        },
        {
          name: "RealScout + Calendly",
          note: "Live MLS and appointments. Native FUB sync — we do not duplicate it.",
        },
        {
          name: "Responsible disclosure",
          note: "Good-faith reports get a 48-hour reply. Credit if you ask.",
        },
      ],
    },
    {
      h2: "Padlock on heyberkshire.com — phishing stays off this file",
      body: "Confirm the domain and HTTPS before you send documents. Email homes@heyberkshire.com. Do not change wiring from a text that is not this number.",
      pins: [
        {
          name: "Correct domain",
          note: "heyberkshire.com with the padlock.",
        },
        {
          name: "Out of scope",
          note: "Public MLS cards, DoS, and third-party vendor bugs are not this desk's vuln list.",
        },
        {
          name: "Documents",
          note: "homes@heyberkshire.com. Never listing keys or off-platform wire instructions.",
        },
        {
          name: "Walk-in",
          note: "Bring the question to the office.",
        },
      ],
    },
  ],
  "/services": [
    {
      h2: "Buyer, listing, 55+, and relocation desks — pick the file type first",
      body: "Each service meeting starts with a call to Dr. Jan so MLS, showing routes, and paperwork share one start.",
      pins: [
        {
          name: "Buyer representation",
          note: "Lender letter and two-ZIP tours. RealScout holds live MLS.",
          href: "/buyers",
        },
        {
          name: "Listing and CMA",
          note: "Comps at the desk, then photos at the house.",
          href: "/sellers",
        },
        {
          name: "55+ occupancy",
          note: "HOPA rules before any clubhouse. Sun City Summerlin is 10–15 minutes.",
          href: "/55-plus-communities",
        },
        {
          name: "California inbound",
          note: "Net proceeds vs ZIP targets, then a three-day itinerary.",
          href: "/buyers/california-relocator",
        },
      ],
    },
    {
      h2: "Investor math, new-construction registration, and 55+ packets — not a second slogan grid",
      body: "Specialized files still start with a call to Dr. Jan. Builder registration happens before any model row. HOA rental caps are checked before you fly in.",
      pins: [
        {
          name: "Investment",
          note: "Rent comps and HOA rental rules before the area drive.",
          href: "/investment-properties",
        },
        {
          name: "New construction",
          note: "Register Dr. Jan at the office before Skye Canyon, Inspirada, or Cadence models.",
          href: "/new-construction",
        },
        {
          name: "Relocation calendar",
          note: "Summerlin day, Henderson day, 55+ or builder day — not four I-15 crossings.",
          href: "/relocation",
        },
        {
          name: "Valuation",
          note: "Bring the APN. We do not price from a Zestimate screenshot.",
          href: "/home-valuation",
        },
      ],
    },
  ],
  "/listings": [
    {
      h2: "Village cards with November 2026 medians — commute minutes from the office",
      body: "This hub is inventory. Neighborhood pages hold named campuses and parks. Filter here, then call Dr. Jan. We will not tour twelve ZIPs in one afternoon.",
      pins: [
        {
          name: "Summerlin $445K–$1M",
          note: "10–15 minutes. November 2026 medians in ZIP 89134 to 89144 (Rechat market data). Palo Verde High School commute mapped by address.",
        },
        {
          name: "Henderson $472K",
          note: "25–35 minutes via I-215 east. November 2026 city median (Rechat market data). Parks and rec campuses compared by acreage, not a slogan.",
        },
        {
          name: "The Ridges (ZIP 89135) $1M",
          note: "15–20 minutes to the guardhouse. November 2026 ZIP median (Rechat market data). Gate list from the office.",
        },
        {
          name: "North Las Vegas $408K",
          note: "November 2026 city median (Rechat market data). Aliante rec first. Legacy High School commute at ccsd.net/zoning. Not a Summerlin swap.",
        },
      ],
    },
    {
      h2: "$476K median, 7,753 homes for sale, 69.2% sold within 60 days — Las Vegas valley, November 2026, not your street CMA",
      body: "Las Vegas valley figures for November 2026 from Las Vegas REALTORS®. Offer math lives on /buyers. ",
      pins: [
        {
          name: "$476K median",
          note: "Single-family, valley-wide, down 2.7% from a year ago. Village pages carry their own dated figures.",
        },
        {
          name: "69.2% sold within 60 days",
          note: "Valley-wide. Priced-right files move faster. Filter beds, baths, and square footage first.",
        },
        {
          name: "7,753 homes for sale",
          note: "Single-family homes without offers, up 10.2% from a year ago. Live MLS is on this URL. Save two addresses, then book.",
        },
        {
          name: "Nearly a 7-month supply",
          note: "Up from five months a year ago: more choice and more room to negotiate. We will not invent a list price.",
        },
      ],
    },
  ],
  "/why-berkshire-hathaway": [
    {
      h2: "Who does the work at the office",
      body: "Ask who photographs, who writes remarks, who negotiates. Dr. Jan Duffy, on site at the office. Dr. Duffy Group career sales: $127M+.",
      pins: [
        {
          name: "Brokerage on the contract",
          note: "Samples are reviewed before you sign.",
        },
        {
          name: "Referral desk",
          note: "Inbound California and outbound states are briefed from the office. Local showings still start here.",
        },
        {
          name: "Closed-file street comps",
          note: "Ask for recent closes on your street. We will not invent a price.",
        },
        {
          name: "Meet the agent page",
          note: "License card, photos, and office hours are on the About page. The work is the agent.",
          href: "/about",
        },
      ],
    },
    {
      h2: "Who photographs YOUR listing at the office",
      body: "The file is this desk. Ask for listing-marketing samples at the office before you sign.",
      pins: [
        {
          name: "Parent on the letterhead",
          note: "A brand name is not a CMA for your street.",
        },
        {
          name: "This file at the office",
          note: "Who photographs, who writes remarks, who negotiates — named before photographer day.",
        },
        {
          name: "$127M+ team career sales",
          note: "Volume cited on this site. Ask for recent closes on YOUR street. We will not invent a price.",
        },
        {
          name: "Las Vegas REALTOR®",
          note: "Dr. Jan Duffy, licensed since 2008 · 35 years in Las Vegas.",
        },
      ],
    },
  ],
  "/new-construction": [
    {
      h2: "Register at the office, then one builder corridor — Toll, Lennar, KB, or Shea",
      body: "Most Las Vegas and Henderson builders require your agent on the first visit. Register Dr. Jan Duffy at the office before Skye Canyon, Inspirada, or Cadence.",
      pins: [
        {
          name: "Toll Brothers",
          note: "Mesa Ridge, Reverence, Inspirada, Lake Las Vegas, The Ridges. Design-studio credits change weekly — confirm the week you register.",
        },
        {
          name: "Lennar",
          note: "Cadence, Inspirada, Valley Vista, Skye Hills. Rate-buydown flyers expire. Do not rely on last month's sheet.",
        },
        {
          name: "KB Home",
          note: "North Las Vegas and southwest Built to Order rows. Registration first, models second.",
        },
        {
          name: "Shea / Pulte / Taylor Morrison",
          note: "Trilogy, Inspirada, Cadence, Mountains Edge. One corridor per afternoon.",
        },
      ],
    },
    {
      h2: "Toll, Lennar, KB, Shea — one builder row per afternoon after the office registration",
      body: "The card grid is a menu. Registration happens before any model. Builder incentives change often — confirm the week you tour.",
      pins: [
        {
          name: "Northwest rows",
          note: "Skye Canyon and Skye Hills after this desk. Do not walk a model unescorted.",
        },
        {
          name: "South Henderson rows",
          note: "Inspirada and Cadence on an east clock. 25–35 minutes from",
        },
        {
          name: "Southwest rows",
          note: "Mountains Edge and similar corridors. One afternoon, not four I-15 crossings.",
        },
        {
          name: "Incentive flyers",
          note: "Rate buydowns and design-studio credits expire. Last month's sheet is not this week's.",
        },
      ],
    },
    {
      h2: "Five builder clocks: register, models, design studio, framing walk, punch list — from the office",
      body: "The sequence is written at the office. Most builders require Dr. Jan on visit one. Call Dr. Jan before Skye Canyon, Inspirada, or Cadence.",
      pins: [
        {
          name: "Register first",
          note: " Agent on the first visit or you may lose cooperating representation.",
        },
        {
          name: "One model row",
          note: "Compare included vs upgrades at one corridor. Do not stack northwest and Henderson the same morning.",
        },
        {
          name: "Design studio",
          note: "Credits and lot premiums are negotiated after registration, not at the model desk.",
        },
        {
          name: "Walkthroughs",
          note: "Framing, pre-drywall, and punch list are scheduled from this file.",
        },
      ],
    },
    {
      h2: "Rate buydown, design-studio credit, lot premium — negotiated after registration, not at the model desk",
      body: "Builder credits belong on the contract, not a lobby flyer. Register Dr. Jan at the office first.",
      pins: [
        {
          name: "Closing-cost and rate credits",
          note: "Builder offers change month to month. Ask us for the current offer before you register.",
        },
        {
          name: "Design-studio dollars",
          note: "$50K+ upgrade credits cited here expire. Prioritize flooring and appliances before extras.",
        },
        {
          name: "Lot premium",
          note: "Corner and view lots are a line item. We do not invent a premium. Ask for the current sheet.",
        },
        {
          name: "Warranty and solar",
          note: "Extended warranty, solar, and garage packages are named on the addendum.",
        },
      ],
    },
  ],
  "/google-business": [
    {
      h2: "Maps, hours, and reviews on this URL must match the Business Profile",
      body: "Name, address, and office line (702) 500-1955 match GBP. Inconsistent NAP is a Maps ranking leak.",
      pins: [
        {
          name: "Call",
          note: "Use the Call button on this page.",
        },
        {
          name: "Book a call",
          note: "Pick a time on Dr. Jan's calendar.",
        },
        {
          name: "View Google Reviews",
          note: "Review schema and the GBP reviews link stay on this page so Maps and the website agree.",
        },
        {
          name: "Hours",
          note: "Mon–Fri 9am–6pm, Sat 10am–4pm, Sunday by appointment. If GBP hours change, this page updates the same day.",
        },
      ],
    },
    {
      h2: "office hours and the Maps pin on one URL",
      body: "This About band is for Google Business Profile alignment. Who, what, and where live here so GBP and heyberkshire.com do not drift.",
      pins: [
        {
          name: "Who",
          note: "Dr. Jan Duffy, Dr. Duffy Group career sales: $127M+.",
        },
        {
          name: "What",
          note: "Buyer, listing, 55+ occupancy, California inbound, and new-construction registration. MLS is RealScout. Scheduling is Calendly.",
        },
        {
          name: "Where",
          note: "Summerlin 10–15 minutes. Henderson 25–35 via I-215 east.",
        },
        {
          name: "Hours",
          note: "Mon–Fri 9am–6pm, Sat 10am–4pm, Sunday by appointment. Match GBP the same day hours change.",
        },
      ],
    },
    {
      h2: "Mon–Fri 9am–6pm, Sat 10am–4pm at the office — Sunday by appointment",
      body: "Hours on this URL must match Google Business. Walk-ins welcome during posted hours. ",
      pins: [
        {
          name: "Monday–Friday",
          note: "9am–6pm.",
        },
        {
          name: "Saturday",
          note: "10am–4pm. Showing blocks can start here and continue to the listing.",
        },
        {
          name: "Sunday",
          note: "By appointment. Call Dr. Jan for a window.",
        },
        {
          name: "GBP match",
          note: "If hours change on Google, this page updates the same day. Inconsistent hours leak Maps ranking.",
        },
      ],
    },
    {
      h2: "Book a call and Google Reviews on this URL",
      body: "Book a call, View Google Reviews, and Call are the actions on this page.",
      pins: [
        {
          name: "Book a call",
          note: "Pick a time on Dr. Jan's calendar.",
        },
        {
          name: "View Google Reviews",
          note: "Review schema and the GBP reviews link stay on this page.",
        },
        {
          name: "Call",
          note: "Call Dr. Jan, the same line listed on Google.",
        },
        {
          name: "Address line",
          note: "Same as the footer NAP.",
        },
      ],
    },
  ],
  "/sellers": [
    {
      h2: "Photographer, remarks, and comps scoped at the office before go-live",
      body: "Listing files start with a call to Dr. Jan. Photos and MLS remarks wait until the walkthrough. We do not promise a portal we cannot name.",
      pins: [
        {
          name: "Syndication punch list",
          note: "MLS plus named channels are initialed before live. Social stays off until you approve the set.",
        },
        {
          name: "Street comps, not a Zestimate",
          note: "Bring the APN. The November 2026 valley median is $476,000; your street is a different file.",
        },
        {
          name: "Offer terms at the desk",
          note: "Inspection, appraisal, and occupancy dates are drafted before you leave the office.",
        },
        {
          name: "Net sheet",
          note: "HOA, title, and payoff lines are written here.",
        },
      ],
    },
    {
      h2: "CMA at the desk, photos at the house, then MLS — that is the listing clock",
      body: "The selling sequence is dated at the office. We do not skip the walkthrough.",
      pins: [
        {
          name: "Valuation",
          note: "Comps at the office before photographer day.",
          href: "/home-valuation",
        },
        {
          name: "Prep punch list",
          note: "Paint, repairs, and staging are named in writing. We do not sell a caption.",
        },
        {
          name: "Photography and MLS",
          note: "Drone rules and HOA vendor lists confirmed before the shoot. Then MLS go-live.",
        },
        {
          name: "Contract to close",
          note: "Inspections and appraisal language live on the file.",
        },
      ],
    },
    {
      h2: "Move-up, downsize, probate, or outbound sale — open the matching seller URL",
      body: "/sellers/move-up, /sellers/downsizing, /sellers/divorce-probate, and /sellers/relocation are separate clocks from the office.",
      pins: [
        {
          name: "Move-up",
          note: "Sale and next purchase share one west-valley start. Contingent vs cash is a numbers talk.",
        },
        {
          name: "Downsize",
          note: "List the larger home or tour Sun City Summerlin the same afternoon.",
        },
        {
          name: "Divorce or probate",
          note: "Court orders and lockbox rules at the office, not the lobby. Private slot required.",
        },
        {
          name: "Outbound relocation",
          note: "Las Vegas closing dates lined up with the next city. Destination agent briefed from this desk.",
        },
      ],
    },
    {
      h2: "Photo set, MLS remarks, HOA vendor list, and showing calendar — initialed at the office",
      body: "What you get when you list is a punch list, not a slogan. We do not promise a portal we cannot name.",
      pins: [
        {
          name: "Photography",
          note: "Interior, exterior, and drone rules confirmed with the HOA before shoot day.",
        },
        {
          name: "MLS remarks",
          note: "Square footage, HOA dues, and occupancy dates beat a caption. Attribution stays on the listing.",
        },
        {
          name: "Paid placement",
          note: "Channels you initial. Social stays off until you approve the set.",
        },
        {
          name: "Showing calendar",
          note: "Lockbox and occupancy windows written at the desk.",
        },
      ],
    },
    {
      h2: "The November 2026 valley median ($476,000) is not your CMA — bring the APN to the office",
      body: "Send the address through the home valuation page. We will not invent your number from a metro headline. Valley median cited on this site: $476,000 (Las Vegas REALTORS®, November 2026).",
      pins: [
        {
          name: "MLS comps",
          note: "Recent closes on your street, not a portal average.",
        },
        {
          name: "Condition and HOA",
          note: "Interiors and packets are walked, then written.",
        },
        {
          name: "No obligation to list",
          note: "Valuation first. Listing paperwork is a separate appointment.",
        },
        {
          name: "Dated CMA",
          note: "DOM and inventory move. The sheet is dated the day we pull it.",
        },
      ],
    },
  ],
  "/sellers/downsizing": [
    {
      h2: "List the larger house, then one 55+ rec campus — same afternoon from the office",
      body: "Sun City Summerlin is 10–15 minutes from the office. Occupancy rules are reviewed before the clubhouse. Do not guess at square footage you have not walked.",
      pins: [
        {
          name: "Sun City Summerlin",
          note: "Four rec campuses. Confirm the week you tour.",
        },
        {
          name: "Sun City Anthem",
          note: "30–35 minutes. Anthem Center about 64,000 sq ft. Separate Henderson clock.",
        },
        {
          name: "Heritage at Stonebridge",
          note: "Staffed gate. Packet lists HOA-maintained exteriors.",
          href: "/55-plus-communities/heritage-stonebridge",
        },
        {
          name: "Del Webb Lake Las Vegas",
          note: "35–45 minutes. 320-acre lake. Do not stack with a Summerlin 55+ morning.",
        },
      ],
    },
    {
      h2: "55+ rec campus, single-story, or condo sq ft — next file at the office",
      body: "Sun City Summerlin is 10–15 minutes from the office. Occupancy rules before the clubhouse. Published 55+ band on this page: $375K–$650K.",
      pins: [
        {
          name: "55+ rec",
          note: "Named rec square footage in the packet.",
          href: "/55-plus-communities",
        },
        {
          name: "Single-story resale",
          note: "No stairs. Yard size measured from the listing, not a caption.",
        },
        {
          name: "Condo",
          note: "HOA dues and rental rules in writing. Confirm the week you tour.",
        },
        {
          name: "Same afternoon",
          note: "List the larger house, then one campus.",
        },
      ],
    },
    {
      h2: "HOA $140–$250, $500K exclusion, guest-room counts — sheet at the office",
      body: "Numbers on this page are examples, not your tax file. CPA for gains above the exclusion. We will not invent your net.",
      pins: [
        {
          name: "HOA dues",
          note: "55+ cited here $140–$250/month. Packet lists what is painted.",
        },
        {
          name: "Capital gains",
          note: "$500,000 married exclusion if you qualify. Confirm with a CPA.",
        },
        {
          name: "Guest room",
          note: "Count bedrooms on the next plan. Measure furniture at the model.",
        },
        {
          name: "Rec vs open streets",
          note: "Club lists vs a smaller resale yard. Pick one clock.",
        },
      ],
    },
    {
      h2: "CMA, occupancy packet, then one rec walk — four steps from the office",
      body: "The sequence is dated at the office. We do not skip the walkthrough.",
      pins: [
        {
          name: "CMA",
          note: "APN at the office. The November 2026 valley median of $476,000 is not your number.",
        },
        {
          name: "Occupancy packet",
          note: "HOPA and guest ages in writing before any clubhouse.",
        },
        {
          name: "One rec building",
          note: "Sun City Summerlin 10–15 minutes. Anthem is a separate east clock.",
        },
        {
          name: "List or wait",
          note: "Written at the desk.",
        },
      ],
    },
  ],
  "/sellers/move-up": [
    {
      h2: "2015–2021 purchase equity is a CMA at the office, not a slogan",
      body: "If you bought in that window, bring the APN. We will not invent a gain. Valley-wide, 69.2% of homes sold within 60 days in November 2026.",
      pins: [
        {
          name: "Centennial Hills to Summerlin",
          note: "Palo Verde High School commute mapped by next address at ccsd.net/zoning.",
        },
        {
          name: "Inspirada to Southern Highlands",
          note: "Robert Trent Jones Jr. card 74.1 / 140.",
        },
        {
          name: "Two stops on tour days",
          note: "Current house and next ZIP share the office as the start.",
        },
        {
          name: "Contingent vs non-contingent",
          note: "Written at the desk before you list.",
        },
      ],
    },
    {
      h2: "Sq ft, lot, and the next APN — upgrade paths dated at the office",
      body: "Centennial Hills to Summerlin is a Palo Verde High School commute mapped by next address. We do not invent the gain on a 2015–2021 purchase.",
      pins: [
        {
          name: "Centennial to Summerlin",
          note: "Published next band on this page often $650K+. Confirm the week you tour.",
        },
        {
          name: "Green Valley to MacDonald Ranch",
          note: "Henderson clock. Coronado High School minutes at ccsd.net/zoning.",
        },
        {
          name: "Inspirada to Southern Highlands",
          note: "Robert Trent Jones Jr. card 74.1 / 140. Gate lists from this desk.",
        },
        {
          name: "Two files",
          note: "Current APN and next ZIP share",
        },
      ],
    },
    {
      h2: "List this APN and date the next one on one office calendar",
      body: "Sale and purchase share one clock at the office. Contingency language is written before you list.",
      pins: [
        {
          name: "Current listing",
          note: "Photos, lockbox, and showing logs from this desk.",
        },
        {
          name: "Next purchase",
          note: "Buyer-agency paperwork before any model row.",
        },
        {
          name: "Occupancy dates",
          note: "Written so two closings do not collide.",
        },
        {
          name: "Phone",
          note: "",
        },
      ],
    },
    {
      h2: "Contingent, bridge, or cash-gap — pick one file type at the office",
      body: "Three timing packets, not a slogan. Valley-wide, 69.2% of homes sold within 60 days in November 2026.",
      pins: [
        {
          name: "Sale contingent",
          note: "Written at the desk. Not every seller will wait.",
        },
        {
          name: "Bridge or HELOC",
          note: "Lender letter first. We will not invent a rate.",
        },
        {
          name: "Same-day close",
          note: "Requires both files dated. Do not stack a Henderson luxury afternoon.",
        },
        {
          name: "Rent-back",
          note: "30–60 days if negotiated. Occupancy in writing.",
        },
      ],
    },
    {
      h2: "Equity from this sale, then the next loan — lenders named at the office",
      body: "Bridge, HELOC, or sale-contingent offers are different packets. Bring the APN. We will not invent a payment.",
      pins: [
        {
          name: "Bridge loan",
          note: "Short window. Lender letter before you write.",
        },
        {
          name: "HELOC",
          note: "Often 30–45 days to open. Date it before listing photos.",
        },
        {
          name: "Sale contingency",
          note: "Offer language at this desk, not a group text.",
        },
        {
          name: "Rent-back",
          note: "Occupancy after close.",
        },
      ],
    },
  ],
  "/sellers/relocation": [
    {
      h2: "Las Vegas sale calendar plus a named agent in the next city",
      body: "Outbound files start with a call to Dr. Jan. Destination agents are briefed from the office so two closings do not collide.",
      pins: [
        {
          name: "Remote listing",
          note: "Photos, lockbox, and showing logs run from this desk. Addresses stay off group texts.",
        },
        {
          name: "50,000-agent desk, local file",
          note: "Destination intro is an office call. Local showings still start here until you leave.",
        },
        {
          name: "Two-contract calendar",
          note: "Bring both drafts. Occupancy dates are written before you fly.",
        },
        {
          name: "Phone",
          note: "",
        },
      ],
    },
    {
      h2: "Listing photos, lockbox, and showing logs run from the office",
      body: "You can leave. The Las Vegas file stays at the office. Addresses stay off group texts.",
      pins: [
        {
          name: "Remote listing",
          note: "Photos and lockbox from this desk while you start the next city.",
        },
        {
          name: "Showing logs",
          note: "Dated. We do not post occupancy gossip.",
        },
        {
          name: "Destination agent",
          note: "The intro is an office call, not a cold transfer.",
        },
        {
          name: "Two closings",
          note: "Occupancy dates written before you fly.",
        },
      ],
    },
    {
      h2: "Job-start date first — 30/60/90 listing windows at this desk",
      body: "The listing window is dated from the office, not a caption. Valley-wide, 69.2% of homes sold within 60 days in November 2026.",
      pins: [
        {
          name: "30 days",
          note: "Priced to current comps. Confirm the week you list.",
        },
        {
          name: "60 days",
          note: "Buffer for a job-start that slipped. Occupancy in writing.",
        },
        {
          name: "90 days",
          note: "Two-contract calendar. Destination closing does not collide.",
        },
        {
          name: "Remote close",
          note: "E-sign and remote notary routed from this file.",
        },
      ],
    },
    {
      h2: "California, Texas, Arizona destination desks — intro from the office",
      body: "Outbound is a named agent in the next city, briefed from the office. We do not invent a destination inventory count.",
      pins: [
        {
          name: "California",
          note: "Net sheet vs Nevada PITI. If inbound instead, use the California relocation guide.",
          href: "/buyers/california-relocator",
        },
        {
          name: "Texas or Arizona",
          note: "Destination intro from this desk. Local showings still start here until you leave.",
        },
        {
          name: "Two-contract calendar",
          note: "Bring both drafts. Occupancy dates before you fly.",
        },
        {
          name: "Phone",
          note: "",
        },
      ],
    },
    {
      h2: "CMA, listing window, remote closing — six steps dated at the office",
      body: "The sequence is written at the office. We do not skip the CMA because the job-start is next month.",
      pins: [
        {
          name: "CMA",
          note: "APN at this desk. The November 2026 valley median of $476,000 is not your number.",
        },
        {
          name: "Photos and lockbox",
          note: "Can run after you leave. Logs stay here.",
        },
        {
          name: "Offers",
          note: "Dated and routed. Occupancy in writing.",
        },
        {
          name: "Remote close",
          note: "Title and e-sign from this file.",
        },
      ],
    },
    {
      h2: "Inbound files: named ZIP, then a dated CMA at the office",
      body: "If the file is inbound, start with a call to Dr. Jan. One ZIP per afternoon. Named campuses at ccsd.net/zoning by address.",
      pins: [
        {
          name: "Summerlin",
          note: "10–15 minutes. Palo Verde High School commute mapped by listing.",
        },
        {
          name: "Henderson",
          note: "25–35 minutes. Coronado High School minutes by address.",
        },
        {
          name: "New construction",
          note: "Register Dr. Jan before any model row.",
          href: "/new-construction",
        },
        {
          name: "Video intake",
          note: "Virtual street walk before you fly.",
        },
      ],
    },
  ],
  "/sellers/divorce-probate": [
    {
      h2: "Court orders, lockbox rules, and showing logs at the office — not the lobby",
      body: "Confidential review is by appointment at the office. Letters testamentary or court orders come with you.",
      pins: [
        {
          name: "Divorce file",
          note: "Neutral process. Both attorneys on the written showing rules. No lobby briefings.",
        },
        {
          name: "Probate / estate",
          note: "Executor documents before the first lockbox. HOA contacts listed on the file.",
        },
        {
          name: "Access",
          note: "Preferred showing window in writing. We do not post occupancy gossip.",
        },
        {
          name: "Offers",
          note: "Documented, dated, and routed to counsel.",
        },
      ],
    },
    {
      h2: "Court dates, two signatures, and one listing file at the office",
      body: "Confidential review is by appointment at the office. We do not brief the lobby.",
      pins: [
        {
          name: "Divorce file",
          note: "Both attorneys on the written showing rules.",
        },
        {
          name: "Probate / estate",
          note: "Letters testamentary before the first lockbox.",
        },
        {
          name: "Access",
          note: "Preferred showing window in writing.",
        },
        {
          name: "Marketing",
          note: "Remarks omit occupancy gossip.",
        },
      ],
    },
    {
      h2: "Nevada community property and probate windows — APN at the office",
      body: "State rules are a packet, not a caption. Bring the court order or letters testamentary. We will not invent a timeline.",
      pins: [
        {
          name: "Community property",
          note: "Two signatures when required. Counsel on the file.",
        },
        {
          name: "Probate window",
          note: "Executor documents before MLS. HOA contacts listed.",
        },
        {
          name: "Court-ordered sale",
          note: "Order in the folder. Occupancy and lockbox rules written.",
        },
        {
          name: "Phone",
          note: "",
        },
      ],
    },
    {
      h2: "Separate showings, one MLS file, dated notes — not a group text",
      body: "The process is documented at the office. Offers route to counsel. We do not post occupancy details.",
      pins: [
        {
          name: "Showing window",
          note: "Written. Separate if the order requires it.",
        },
        {
          name: "One MLS file",
          note: "Remarks omit private facts. Photos from this desk.",
        },
        {
          name: "Offers",
          note: "Dated, documented, routed. No lobby briefings.",
        },
        {
          name: "Close",
          note: "Title and disbursement per the order.",
        },
      ],
    },
    {
      h2: "50,000-agent letterhead, then this file stays confidential at the office",
      body: "Documentation standards are followed on every file. The file still sits at",
      pins: [
        {
          name: "Paper trail",
          note: "Dated notes for counsel. We do not invent a valuation.",
        },
        {
          name: "Attorney referrals",
          note: "Named after the file type is chosen. Not a slogan.",
        },
        {
          name: "Lockbox rules",
          note: "Written showing window. Occupancy stays off marketing.",
        },
        {
          name: "Phone",
          note: "",
        },
      ],
    },
  ],
  "/relocation": [
    {
      h2: "No state income tax is a line item — then one Summerlin or Henderson clock",
      body: "Inbound math starts with a call to Dr. Jan. Housing prices 40–60% below many California coastal cities is a comparison, not a guarantee.",
      pins: [
        {
          name: "Nevada tax line",
          note: "No state income tax. HOA dues and property tax still apply. Run the sheet at the desk.",
        },
        {
          name: "Price comparison",
          note: "November 2026 valley median: $476,000 (Las Vegas REALTORS®). Confirm the week you tour.",
        },
        {
          name: "Trailheads and rec acres",
          note: "Golf and hiking are compared by acreage and minutes from the office, not a slogan.",
        },
        {
          name: "Employers",
          note: "Sports, healthcare, and tech briefs are dated. We will not invent a job count.",
        },
      ],
    },
    {
      h2: "Utility setup, HOA packets, and one inbound ZIP — punch list at the office",
      body: "Relocation is a dated list, not a caption. We do not tour twelve ZIPs the day you land.",
      pins: [
        {
          name: "HOA packet",
          note: "Dues, rental caps, and occupancy rules before the first drive.",
        },
        {
          name: "One ZIP",
          note: "Summerlin 10–15 minutes. Henderson 25–35. Pick one afternoon.",
        },
        {
          name: "Utility start dates",
          note: "Written after the occupancy date, not before the APN is known.",
        },
        {
          name: "Phone",
          note: "",
        },
      ],
    },
    {
      h2: "Palo Verde, Coronado, Arbor View — campus minutes at ccsd.net/zoning by address",
      body: "Named campuses and drive times, not ratings. Zoning is mapped by street the week you tour.",
      pins: [
        {
          name: "Summerlin",
          note: "Palo Verde High School and West Career & Tech Academy minutes from the listing.",
        },
        {
          name: "Henderson",
          note: "Coronado High School and Green Valley High School commute by address.",
        },
        {
          name: "Northwest",
          note: "Arbor View High School on the Centennial clock from the office.",
        },
        {
          name: "ccsd.net/zoning",
          note: "Confirm the week you write. We will not invent a zone.",
        },
      ],
    },
  ],
  "/market-report": [
    {
      h2: "November 2026 area medians — then a CMA on YOUR APN at the office",
      body: "Las Vegas valley, November 2026 (Las Vegas REALTORS®): $476,000 median, 7,753 single-family homes for sale, nearly a 7-month supply. The area cards below are November 2026 Rechat market data and are not a substitute for one address.",
      pins: [
        {
          name: "ZIP 89135 $1,000,000",
          note: "Summerlin South, 35 sold, 45 days on market, November 2026 (Rechat). 10–15 minutes from the office.",
        },
        {
          name: "Henderson $472,375",
          note: "238 sold, 37 days on market, November 2026 (Rechat). 25–35 minutes via I-215 east.",
        },
        {
          name: "North Las Vegas $408,000",
          note: "133 sold, 35 days on market, November 2026 (Rechat). Aliante rec first. Not a Summerlin swap.",
        },
        {
          name: "$1M+ streets",
          note: "Ask us for recent sales above $1 million. Gate lists from the office. Confirm the week you tour.",
        },
      ],
    },
    {
      h2: "Rates, 7,753 homes for sale, and a 7-month supply — dated at the office, not a caption",
      body: "Las Vegas valley, November 2026 figures on this page. Apply it to one APN at the office. California inbound is a net-sheet talk, not a slogan.",
      pins: [
        {
          name: "California inbound",
          note: "No Nevada state income tax is a line item.",
          href: "/buyers/california-relocator",
        },
        {
          name: "New construction",
          note: "Register Dr. Jan at the office before any model row.",
          href: "/new-construction",
        },
        {
          name: "$1M+ streets",
          note: "The Ridges and Southern Highlands. Gate lists from this desk.",
        },
        {
          name: "Your APN",
          note: "The $476,000 valley median is not a CMA.",
        },
      ],
    },
  ],
  "/investment-properties": [
    {
      h2: "HOA rental caps and rent comps at the office before any area drive",
      body: "Cap-rate review happens at the office. Then one ZIP cluster: North Las Vegas, Henderson, or southwest. We check rental rules before you fly in.",
      pins: [
        {
          name: "No state income tax",
          note: "Nevada line item. HOA and property tax still apply. Run the sheet at the desk.",
        },
        {
          name: "North Las Vegas $408K",
          note: "November 2026 city median (Rechat market data). Confirm rent comps the week you tour.",
        },
        {
          name: "Henderson $472K",
          note: "Separate east clock. HOA rental caps kill deals — packet first.",
        },
        {
          name: "1031 calendar",
          note: "Identification windows are dated. Bring the relinquished APN.",
        },
      ],
    },
    {
      h2: "November 2026 medians: NLV $408K, Henderson $472K — cap rates at the office",
      body: "Table figures on this page are November 2026 medians (Rechat market data), not your deal. Confirm rent comps the week you tour.",
      pins: [
        {
          name: "North Las Vegas",
          note: "November 2026 median $408,000 (Rechat). Aliante rec first if that is the brief.",
        },
        {
          name: "Henderson",
          note: "November 2026 median $472,375 (Rechat). HOA rental caps in the packet before the east clock.",
        },
        {
          name: "Southwest cluster",
          note: "Mountains Edge and Southern Highlands product are different files.",
        },
        {
          name: "No invented yield",
          note: "Cap rate is dated the day we pull rents.",
        },
      ],
    },
    {
      h2: "Rental-cap packets and property-manager referrals — initialed at the office",
      body: "What you get is a punch list: rent comps, HOA rules, 1031 window. We do not promise a portal we cannot name.",
      pins: [
        {
          name: "Rent comps",
          note: "Street-level, not a valley average.",
        },
        {
          name: "HOA rental cap",
          note: "Packet before you fly. Caps kill deals.",
        },
        {
          name: "1031 window",
          note: "45-day identification. Bring the relinquished APN.",
        },
        {
          name: "Manager referral",
          note: "Named after the file type is chosen.",
        },
      ],
    },
    {
      h2: "Cash-flow, 1031 identification, or multi-unit — pick the file type at the office",
      body: "Buy-and-hold, value-add, or short-term rules are different packets. Short-term occupancy is a HOA and city rule, not a caption.",
      pins: [
        {
          name: "Buy and hold",
          note: "Lease math and HOA rental rules first.",
        },
        {
          name: "Value-add",
          note: "Permits and condition walked. We will not invent a after-repair number.",
        },
        {
          name: "Short-term",
          note: "HOA and municipal rules in writing before any listing photo.",
        },
        {
          name: "One ZIP",
          note: "Do not stack NLV and Henderson the same inbound morning.",
        },
      ],
    },
    {
      h2: "DOM, rent comps, and HOA rental rules — dated the day we pull them",
      body: "Metrics without an APN are a snapshot. Bring target cap rate and cash-to-close to",
      pins: [
        {
          name: "Cap rate",
          note: "Rent minus expenses over price. Dated that week.",
        },
        {
          name: "Cash-on-cash",
          note: "Depends on down payment. Run the sheet at the desk.",
        },
        {
          name: "Sales pace",
          note: "Valley-wide, 69.2% of homes sold within 60 days in November 2026. Your ZIP differs.",
        },
        {
          name: "HOA rules",
          note: "Rental caps and lease minimums.",
        },
      ],
    },
    {
      h2: "North Las Vegas, Henderson, or southwest — one ZIP cluster per inbound afternoon",
      body: "Do not tour twelve ZIPs the day you land. Occupancy and rental packets at the office first.",
      pins: [
        {
          name: "NLV $408K",
          note: "November 2026 city median (Rechat market data). Confirm rents that week.",
        },
        {
          name: "Henderson $472K",
          note: "25–35 minutes via I-215 east. Separate clock.",
        },
        {
          name: "Southwest",
          note: "Mountains Edge vs Southern Highlands square footage. Measure from the listing.",
        },
        {
          name: "1031 overlay",
          note: "Identification window dated. Bring the relinquished APN.",
        },
      ],
    },
  ],
  "/home-valuation": [
    {
      h2: "Zestimate screenshots stay in the parking lot — comps are pulled at the office",
      body: "Bring the APN to the office. AVMs miss interiors and HOA packets. A 10% miss on a $476,000 home is $47,600 — we will not invent your number.",
      pins: [
        {
          name: "MLS comps",
          note: "Recent closes on your street, not a portal average.",
        },
        {
          name: "Interior and HOA",
          note: "Condition, permits, and HOA rules are walked, then written.",
        },
        {
          name: "Buyer demand that week",
          note: "DOM and inventory move. The CMA is dated the day we pull it.",
        },
        {
          name: "No obligation to list",
          note: "Valuation first. Listing paperwork is a separate appointment.",
        },
      ],
    },
    {
      h2: "Square footage, named campuses, HOA dues, a 7-month valley supply — comps at the office",
      body: "School-zone slogans are not a CMA. Palo Verde, Coronado, Arbor View, and Legacy High School minutes are mapped by address at ccsd.net/zoning. Valley supply in November 2026: nearly seven months (Las Vegas REALTORS®).",
      pins: [
        {
          name: "ZIP and commute",
          note: "Summerlin 10–15 minutes from the office. Henderson 25–35. Not a caption premium.",
        },
        {
          name: "Beds, baths, square footage",
          note: "Layout and first-floor primary suites are listing facts. Confirm the week you price.",
        },
        {
          name: "Kitchens, HVAC, roof",
          note: "Condition is walked. We will not invent a dollar-per-upgrade from a blog average.",
        },
        {
          name: "Lot and views",
          note: "Measure from the file. Pool and lot size vary by APN.",
        },
      ],
    },
  ],
  "/buyers/first-time-buyers": [
    {
      h2: "FHA 3.5% at $498,257, VA 0% down, or a builder credit — pick the file type",
      body: "Lender letter is reviewed at the office before the first two-ZIP tour. 2026 FHA limit cited on this page: $498,257. Confirm with your lender the week you write.",
      pins: [
        {
          name: "FHA",
          note: "3.5% down. Limit $498,257 on this page for 2026. Credit floors are lender-specific.",
        },
        {
          name: "VA",
          note: "Zero-down files for eligible veterans. Entitlement reviewed before models.",
        },
        {
          name: "Conventional / down-payment programs",
          note: "Nevada and Clark County flyers expire. Do not rely on last month's PDF.",
        },
        {
          name: "Builder registration",
          note: "Register Dr. Jan at the office before any model row.",
          href: "/new-construction",
        },
      ],
    },
    {
      h2: "NLV from $350K, Centennial, or Green Valley — one ZIP, named campuses, commute minutes",
      body: "First-purchase tours start with a call to Dr. Jan. Legacy High School, Arbor View, and Coronado High School commutes are mapped at ccsd.net/zoning by address.",
      pins: [
        {
          name: "North Las Vegas",
          note: "Published band $350K–$450K on this page. New-construction rows after registration.",
        },
        {
          name: "Centennial Hills",
          note: "Northwest clock from the office. Arbor View High School commute by street.",
        },
        {
          name: "Green Valley",
          note: "Henderson. Coronado High School commute mapped by address. 25–35 minutes.",
        },
        {
          name: "Do not tour twelve ZIPs",
          note: "One ZIP per afternoon. Seller-paid buyer-broker fee is typical here — confirm on the listing.",
        },
      ],
    },
    {
      h2: "$1,800 rent vs $1,900 PITI on a $400K / 3.5% FHA file — run the sheet at the office",
      body: "Figures on this page are a worked example, not your payment. 2026 FHA limit: $498,257. Lender letter before the first showing.",
      pins: [
        {
          name: "Rent column",
          note: "$1,800/month cited here. Five-year rent spend on this page: $108,000 with $0 equity.",
        },
        {
          name: "Buy column",
          note: "$1,900/month PITI on a $400K / 3.5% down example. Equity line on this page: $600+/month.",
        },
        {
          name: "FHA 3.5%",
          note: "Limit $498,257 for 2026 on this URL. Confirm with your lender the week you write.",
        },
        {
          name: "Then two ZIPs",
          note: "North Las Vegas, Centennial Hills, or Green Valley. Named campuses by address.",
        },
      ],
    },
  ],
  "/contact": [
    {
      h2: "Office hours and (702) 500-1955",
      body: "Dr. Duffy Group career sales: $127M+. Book a call and Google Reviews stay on this URL.",
      pins: [
        {
          name: "Call or text Dr. Jan",
          note: "Dr. Jan answers this line.",
        },
        {
          name: "homes@heyberkshire.com",
          note: "Documents only. Do not send listing keys by unsecured email.",
        },
        {
          name: "Las Vegas office",
          note: "Brokerage and license are in the footer.",
        },
        {
          name: "Hours",
          note: "Mon–Fri 9am–6pm, Sat 10am–4pm, Sunday by appointment. Call or text to set a time to meet.",
        },
      ],
    },
    {
      h2: "Call the client line or email Homes@HeyBerkshire.com from this URL",
      body: "Skip a second form if you already have the number. Email homes@heyberkshire.com. Calendly is the appointment column on this page.",
      pins: [
        {
          name: "Phone",
          note: "(702) 500-1955. Same-day reply on the number you left.",
        },
        {
          name: "Email",
          note: "homes@heyberkshire.com. Typical reply within two hours during posted hours.",
        },
        {
          name: "Calendly column",
          note: "Phone consult, showing, or the office meeting. Bring photo ID and target ZIPs.",
        },
      ],
    },
  ],
  "/market-insights": [
    {
      h2: "37% California in-migration, 0% NV state income tax, $1B+ data-center spend — apply at the office",
      body: "Figures on this page are not a CMA for your APN. We apply them at the office, then drive one ZIP.",
      pins: [
        {
          name: "37% California buyers",
          note: "Cited on this page as a share of Las Vegas buyers. Confirm the week you write.",
        },
        {
          name: "0% Nevada state income tax",
          note: "Tax fact. HOA dues and property tax still apply. Run the sheet at the desk.",
        },
        {
          name: "$1B+ data-center investment",
          note: "Henderson corridor jobs. Commute minutes are mapped by address, not a slogan.",
        },
        {
          name: "45M annual visitors",
          note: "Hospitality demand is a metro input. Your listing still needs comps.",
        },
      ],
    },
    {
      h2: "Switch, AWS, and Google power campuses in Henderson — 25–35 minutes from the office",
      body: "Data-center jobs are an east-valley clock from the office. Summerlin is a separate west loop. Do not stack both in one afternoon.",
      pins: [
        {
          name: "Henderson corridor",
          note: "Google, Amazon Web Services, Switch, and related operators cited on this page.",
        },
        {
          name: "25–35 minute drive",
          note: "From the office to Henderson listings. Confirm traffic the morning you tour.",
        },
        {
          name: "Fiber and power",
          note: "Infrastructure notes belong in the briefing. Square footage and HOA dues still decide the offer.",
        },
        {
          name: "Remote-pay files",
          note: "California paycheck vs Nevada tax line is a net-sheet item.",
          href: "/buyers/california-relocator",
        },
      ],
    },
    {
      h2: "Bay Area and LA net sheets vs Summerlin or Henderson ZIP — video intake from the office",
      body: "California remains the top inbound source cited on this page. $250K+ average equity is a snapshot, not your proceeds. Four-hour drive or about a one-hour flight to most of California.",
      pins: [
        {
          name: "37% inbound share",
          note: "Cited here for Las Vegas buyers from California. Confirm with current MLS notes.",
        },
        {
          name: "$250K+ equity snapshot",
          note: "Average cited on this page. Your net is a California close plus Nevada purchase math.",
        },
        {
          name: "Bay Area and LA",
          note: "Primary source markets named on this URL. We time Summerlin vs Henderson before a tour week.",
        },
        {
          name: "CA tax line vs NV",
          note: "California state income tax bands cited here at 9.3%–13.3%. Nevada has no state income tax. HOA still applies.",
        },
      ],
    },
    {
      h2: "Allegiant Stadium, Summerlin medical corridor, Nevada film credits — one employer clock at the desk",
      body: "Diversification is three separate drives. Pick one employer cluster before we leave the office.",
      pins: [
        {
          name: "Allegiant Stadium district",
          note: "West Las Vegas hospitality and sports jobs. Not a Summerlin village swap.",
        },
        {
          name: "Medical corridors",
          note: "Henderson and Summerlin hospital campuses. Commute minutes mapped by address at the desk.",
        },
        {
          name: "Nevada film incentives",
          note: "Production and studio notes are dated. Confirm current credits the week you underwrite.",
        },
        {
          name: "One cluster per afternoon",
          note: "Do not tour stadium, hospital, and studio ZIPs in one loop.",
        },
      ],
    },
    {
      h2: "Henderson Inspirada, Summerlin Ridges, Aliante rec, Mountains Edge trails — ZIP notes",
      body: "Outlook copy on this page is a snapshot. Price trends are not a CMA. Named villages and commute minutes beat a caption.",
      pins: [
        {
          name: "Henderson",
          note: "Inspirada, MacDonald Highlands, Green Valley Ranch. 25–35 minutes from the office.",
        },
        {
          name: "Summerlin",
          note: "The Ridges, Paseos, Downtown Summerlin. 10–15 minutes. Palo Verde High School commute by street.",
        },
        {
          name: "North Las Vegas",
          note: "Aliante rec campus. Published entry bands live on /neighborhoods/north-las-vegas. Confirm the week you tour.",
        },
        {
          name: "Mountains Edge",
          note: "Exploration Peak trails. Southwest clock. Square footage vs new-construction rows after registration.",
        },
      ],
    },
    {
      h2: "Apply 2026 forces to one APN: buyer letter or listing CMA at the office",
      body: "Inventory is wider than 2021–2023 on this page, but well-priced homes still move. Builder credits belong on /new-construction after you register Dr. Jan.",
      pins: [
        {
          name: "Buyer letter first",
          note: "Pre-approval before a two-ZIP tour. RealScout holds live MLS. We sequence the drives.",
        },
        {
          name: "Henderson vs west Summerlin",
          note: "Job-corridor clocks are separate. Pick one afternoon.",
        },
        {
          name: "Builder credits",
          note: "Rate buydowns expire. Register at the office before any model row.",
        },
        {
          name: "Listing CMA",
          note: "Overpriced files sit. Correctly priced files sell first. Bring the APN.",
        },
      ],
    },
  ],
  "/market-update": [
    {
      h2: "$476,000 median, 1,602 sold, 7,753 without offers — Las Vegas Valley, November 2026",
      body: "Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®. The single-family median was down 2.7% from a year earlier. We will not price your house from a metro headline.",
      pins: [
        {
          name: "$476,000 median",
          note: "Single-family, down 2.7% from a year earlier. Condos and townhomes: $263,500, down 13.3%.",
        },
        {
          name: "1,602 homes sold",
          note: "Single-family sales in November 2026. 26.7% of buyers paid cash. Volume is not your offer strategy.",
        },
        {
          name: "7,753 without offers",
          note: "Single-family homes without offers, up 10.2% from a year earlier. 2,779 condos and townhomes, up 6.4%. Inventory still needs your ZIP filter.",
        },
        {
          name: "Nearly a 7-month supply",
          note: "Five months a year earlier. 69.2% of homes and 59.8% of condos sold within 60 days. Bring the APN to",
        },
      ],
    },
    {
      h2: "ZIP 89135, which includes The Ridges: $1,000,000 median in November 2026 — one Summerlin gate file",
      body: "35 homes sold and 320 for sale in ZIP 89135 in November 2026. Source: Rechat market data. Gate lists stay off group texts. Call Dr. Jan from the office.",
      pins: [
        {
          name: "The Ridges",
          note: "15–20 minutes to the guardhouse from the office. Confirm the list that morning.",
        },
        {
          name: "320 homes for sale",
          note: "Active listings in ZIP 89135, November 2026. Views vary by lot — measure from the file.",
        },
        {
          name: "45 days on market",
          note: "Median for homes sold in ZIP 89135, November 2026. Not a promise for the next Ridges listing.",
        },
        {
          name: "California inbound demand",
          note: "Buyers moving from California still need a letter. Your buyer still needs a letter.",
        },
      ],
    },
    {
      h2: "69.2% sold within 60 days, 26.7% cash — write the offer or list price at the office",
      body: "Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®. 59.8% of condos and townhomes sold within 60 days. A metro balance is not a CMA. Bring the address.",
      pins: [
        {
          name: "Buyer clock",
          note: "Nearly a 7-month supply gives buyers more room to negotiate. Lender letter before the first showing.",
        },
        {
          name: "Seller clock",
          note: "Near-ask closes when priced to comps. Overpricing costs days.",
        },
        {
          name: "Inventory",
          note: "Homes without offers were up 10.2% from a year earlier. Re-check the week you list.",
        },
        {
          name: "Paperwork",
          note: "RealScout holds the saved search.",
        },
      ],
    },
    {
      h2: "Pre-approval first, or list priced to comps — pick the file type",
      body: "Buyers: letter, then two ZIPs. Sellers: comps at the desk, then photos. With nearly a 7-month supply valley-wide in November 2026, buyers have more room to negotiate (Las Vegas REALTORS®).",
      pins: [
        {
          name: "Get the letter",
          note: "FHA, VA, or conventional compared at the office so the first appointment has a number.",
        },
        {
          name: "Price to comps",
          note: "Homes priced to the CMA are the ones that sell first. We will not invent your number.",
        },
        {
          name: "Photos and HOA packet",
          note: "Presentation is a punch list. HOA dues beat a caption.",
        },
        {
          name: "Do not wait for a slogan season",
          note: "Inventory changes month to month. Confirm the week you act.",
        },
      ],
    },
    {
      h2: "ZIP 89135 $1M vs Henderson $472,375 vs ZIP 89178 $469,750 — November 2026",
      body: "Source: Rechat market data, November 2026. ZIP codes do not match neighborhood lines exactly. Two clocks from the office — not twelve ZIPs.",
      pins: [
        {
          name: "ZIP 89135 $1,000,000",
          note: "Summerlin South. 35 sold, 45 days on market. 10–15 minutes from the office.",
        },
        {
          name: "Henderson $472,375",
          note: "238 sold, 37 days on market, down 6.5% from a year earlier. 25–35 minutes. Separate east afternoon.",
        },
        {
          name: "North Las Vegas $408,000",
          note: "133 sold, 35 days on market, down 4.0% from a year earlier.",
        },
        {
          name: "ZIP 89178 $469,750",
          note: "Includes Mountains Edge. 23 sold, 37 days on market. Southwest clock. Square footage vs new-construction after registration.",
        },
      ],
    },
  ],
  "/neighborhoods": [
    {
      h2: "Open Summerlin or Green Valley first — 10–15 vs 25–35 minutes from the office",
      body: "The card grid is a menu. The decision is a drive. Named campuses and commute minutes are on each community page — not a slogan row.",
      pins: [
        {
          name: "Summerlin",
          note: "10–15 minutes. Red Rock trailheads and Downtown Summerlin on the same west clock.",
        },
        {
          name: "Green Valley / Henderson",
          note: "25–35 minutes. Tree canopy age and Coronado High School commute by address.",
        },
        {
          name: "The Ridges vs Southern Highlands",
          note: "Gate list vs I-15 south loop. Do not stack both on day one.",
        },
        {
          name: "North Las Vegas / Centennial Hills",
          note: "Aliante rec vs Arbor View High School commute. Read the village page, then book.",
        },
      ],
    },
    {
      h2: "Two-ZIP tour, named-campus commute minutes, RealScout match — book from the office",
      body: "Area tours start with a call to Dr. Jan. We map Palo Verde, Coronado, Arbor View, and Legacy High School minutes at ccsd.net/zoning by address.",
      pins: [
        {
          name: "Area tours",
          note: "One west loop or one Henderson loop. Parking, trees, and rec campuses — not a caption.",
        },
        {
          name: "Named campuses",
          note: "Commute minutes by street. Enrollment contacts belong on the campus page, not a rating slogan.",
        },
        {
          name: "RealScout match",
          note: "Live MLS filters at the desk. We do not duplicate RealScout AI recommendations.",
        },
        {
          name: "Then drive",
          note: "Pick the village page, then Calendly.",
        },
      ],
    },
  ],
  "/neighborhoods/the-ridges": [
    {
      h2: "900 homesites on 793 acres — Bear's Best, Falcon Ridge, Azure, Talon Ridge from the office",
      body: "Gate lists are confirmed at the office before the 15–20 minute drive. ZIP 89135, which includes The Ridges, had a $1,000,000 median and 35 sales in November 2026 (Rechat market data). Architectural guidelines vary by village — compare lot elevation and golf access at the desk.",
      pins: [
        {
          name: "Bear's Best",
          note: "Golf-club streets on this ridge plat. Membership rules are in the packet the week you tour.",
        },
        {
          name: "Falcon Ridge / Azure",
          note: "Two villages, two elevations. Do not stack both with a Henderson loop the same morning.",
        },
        {
          name: "Talon Ridge / Silver Ridge",
          note: "Ridge-top lots vs interior streets. Photography and access are scheduled, not improvised.",
        },
        {
          name: "Eagle Hills",
          note: "Sixth village on this 793-acre plat.",
        },
      ],
    },
  ],
  "/neighborhoods/summerlin": [
    {
      h2: "Downtown Summerlin vs Red Rock from the office",
      body: "The snapshot on this URL is not a CMA for your street. Palo Verde High School commute minutes by address at the office. 10–15 minute west-valley clock.",
      pins: [
        {
          name: "Downtown Summerlin",
          note: "Retail and dining on the same west clock. Park once, then fan to village streets.",
        },
        {
          name: "Red Rock trailheads",
          note: "Scenic Drive sits west of the villages. Measure from the listing, not a valley average.",
        },
        {
          name: "Palo Verde High School",
          note: "Named campus commute by street at ccsd.net/zoning. Enrollment contacts stay on the campus page.",
        },
        {
          name: "The Trails / Pueblo",
          note: "Typical first two villages from the office. Red Rock Country Club is a separate golf-street block.",
        },
      ],
    },
  ],
  "/neighborhoods/southern-highlands": [
    {
      h2: "I-15 south golf-and-ridge from the office",
      body: "Southern Highlands is 25–35 minutes via I-15 south from the office. Robert Trent Jones Jr. scorecard 74.1 / 140 is on this page — HOA and golf membership rules are confirmed the week you tour.",
      pins: [
        {
          name: "Clubhouse / fairways",
          note: "Championship golf and ridge-top custom homes. Group them in one south-valley block.",
        },
        {
          name: "Cactus / I-15",
          note: "Typical Strip drive about 15 minutes once you are on I-15. Do not add a Ridges gate the same morning.",
        },
        {
          name: "Janet Lundahl Elementary",
          note: "Named CCSD campus by address. Commute minutes at the desk, not a rating slogan.",
        },
        {
          name: "Harry Reid International (LAS)",
          note: "Airport clock from this south plat.",
        },
      ],
    },
  ],
  "/neighborhoods/skye-canyon": [
    {
      h2: "Skye Center then Floyd Lamb after the office registration",
      body: "Builder registration happens at the office before any northwest model row. Then Skye Center, splash pad, and Floyd Lamb Park sit on a 20–25 minute 215 clock.",
      pins: [
        {
          name: "Skye Center",
          note: "Resort pool, splash pad, and sports courts. Walk the rec campus before plan rows.",
        },
        {
          name: "Floyd Lamb Park",
          note: "Immediately west of the villages. Trailheads are a separate stop from the model desk.",
        },
        {
          name: "Builder registration",
          note: "Toll, Lennar, or KB — register Dr. Jan before the first model. Credits are negotiated after registration.",
        },
        {
          name: "215 Beltway",
          note: "Northwest clock from the office. Do not add an Inspirada south-Henderson loop the same afternoon.",
        },
      ],
    },
  ],
  "/neighborhoods/centennial-hills": [
    {
      h2: "Arbor View High School commute from the office",
      body: "Centennial Hills is 15–20 minutes via US-95 from the office. Mountain-view lots near Centennial Hills Park vs closer-in streets toward the hospital campus — compare square footage, not a slogan.",
      pins: [
        {
          name: "Centennial Hills Park",
          note: "About 120 acres on this northwest loop. Start here when the brief includes trails.",
        },
        {
          name: "Arbor View High School",
          note: "Named campus commute by street at ccsd.net/zoning. Enrollment contacts stay on the campus page.",
        },
        {
          name: "Centennial Center",
          note: "Retail on the same US-95 clock. Park once, then fan to listing streets.",
        },
        {
          name: "Mountain View Hospital",
          note: "Hospital pin on this northwest run.",
        },
      ],
    },
  ],
  "/neighborhoods/green-valley": [
    {
      h2: "1988 canopy and The District from the office",
      body: "Green Valley is 25–35 minutes via I-215 east from the office. Founded in 1988: 35-year street trees and larger lots than most newer Henderson villages. The District is the tour midpoint.",
      pins: [
        {
          name: "The District",
          note: "Green Valley Ranch retail midpoint. Park once, then fan to golf-course HOAs and interior streets.",
        },
        {
          name: "Green Valley High School",
          note: "Named campus commute by address. Do not swap this with a Summerlin Palo Verde clock.",
        },
        {
          name: "Coronado High School",
          note: "Second named Henderson campus on this page. Minutes at ccsd.net/zoning by street.",
        },
        {
          name: "35-year trees",
          note: "Canopy age is the comparison vs Inspirada rec campuses.",
        },
      ],
    },
  ],
  "/neighborhoods/henderson": [
    {
      h2: "two Henderson villages per afternoon from the office",
      body: "Green Valley, Anthem, Inspirada, Water Street, and Lake Las Vegas are not interchangeable. From the office we pick two contrasting villages on a 25–35 minute east run.",
      pins: [
        {
          name: "Green Valley",
          note: "1988 canopy and The District. Compare before stacking Inspirada.",
          href: "/neighborhoods/green-valley",
        },
        {
          name: "Inspirada",
          note: "2,000-acre Town Center rec. Builder registration still starts with a call to Dr. Jan.",
        },
        {
          name: "Water Street",
          note: "Henderson downtown grid. Different HOA and parking than a golf-course village.",
        },
        {
          name: "Lake Las Vegas",
          note: "320-acre lake and shoreline golf. 35–45 minutes — do not add a Summerlin gate the same morning.",
        },
      ],
    },
  ],
  "/neighborhoods/inspirada": [
    {
      h2: "Town Center rec on a 2,000-acre Henderson plat from the office",
      body: "Inspirada is 30–40 minutes from the office. Tours hit the central park, amenity center, and zero-entry pool in one south Henderson run. Builder registration still starts at this desk.",
      pins: [
        {
          name: "Town Center",
          note: "Pools and rec campus. Walk the building before any plan row.",
        },
        {
          name: "St. Rose / Eastern",
          note: "South Henderson commute pins. Measure from the listing, not a valley average.",
        },
        {
          name: "Zero-entry pool",
          note: "Amenity acreage on this plat. Square footage and HOA dues are the comparison points.",
        },
        {
          name: "Builder registration",
          note: "Register Dr. Jan before the first Inspirada model.",
        },
      ],
    },
  ],
  "/neighborhoods/north-las-vegas": [
    {
      h2: "Aliante rec vs Craig Road from the office",
      body: "North Las Vegas is 20–25 minutes via US-95 / I-15 from the office. Aliante recreation, Craig Road employment corridors, and new-construction villages are sequenced together — not mixed with a Henderson afternoon.",
      pins: [
        {
          name: "Aliante rec",
          note: "Golf and rec campus next to the retail strip. First stop when the ZIP is North Las Vegas.",
        },
        {
          name: "Legacy High School",
          note: "Named campus commute by street at ccsd.net/zoning. Enrollment contacts stay on the campus page.",
        },
        {
          name: "Craig Road",
          note: "Employment corridor timed to the actual facility — not a valley average.",
        },
        {
          name: "I-15 / US-95",
          note: "North clock from the office. Entry bands on this page often $350K–$450K for newer product.",
        },
      ],
    },
  ],
  "/neighborhoods/mountains-edge": [
    {
      h2: "Exploration Peak then I-15/Blue Diamond from the office",
      body: "Mountains Edge is 20–30 minutes via the southwest Beltway from the office. Trailheads at Exploration Peak and tile-roof resale streets fit a single southwest loop. Strip about 15–20 minutes; Harry Reid International (LAS) about 20 minutes.",
      pins: [
        {
          name: "Exploration Peak",
          note: "Trailhead first so you see the recreation campus, then listing streets.",
        },
        {
          name: "I-15",
          note: "Strip clock about 15–20 minutes from many streets. Confirm the listing, not a caption.",
        },
        {
          name: "Blue Diamond",
          note: "Southwest arterial on this loop. Do not stack with a Centennial Hills northwest morning.",
        },
        {
          name: "Harry Reid International (LAS)",
          note: "Airport about 20 minutes from this southwest plat.",
        },
      ],
    },
  ],
  "/about": [
    {
      h2: "Ridges $1M+ files, Toll Brothers registration, Sun City packets, CA net sheets — one desk",
      body: "Pick a file type at the office. We do not route you through a call center.",
      pins: [
        {
          name: "Residential resale",
          note: "Single-family, condo, and townhome files across Las Vegas and Henderson. Square footage and HOA dues first.",
        },
        {
          name: "$1M+ and new construction",
          note: "The Ridges, MacDonald Highlands, Southern Highlands. Toll Brothers, Lennar, Century — register Dr. Jan before models.",
        },
        {
          name: "55+ occupancy packets",
          note: "Sun City Summerlin, Sun City Anthem, Del Webb at Lake Las Vegas. HOPA rules at the desk, then one rec campus.",
        },
        {
          name: "Investment and California inbound",
          note: "Rental caps and CA net sheets. Nevada has no state income tax — HOA still applies.",
          href: "/buyers/california-relocator",
        },
      ],
    },
    {
      h2: "Client reviews for Dr. Jan Duffy",
      body: "Read client reviews on her Realtor.com profile.",
      pins: [
        {
          name: "View Google Reviews",
          note: "The link is in the footer on every page.",
        },
        {
          name: "Dated files",
          note: "Dr. Duffy Group career sales: $127M+.",
        },
        {
          name: "Hours",
          note: "Mon–Fri 9am–6pm, Sat 10am–4pm, Sunday by appointment.",
        },
        {
          name: "Call",
          note: "",
        },
      ],
    },
  ],
  "/buyers/california-relocator": [
    {
      h2: "0% NV income tax vs CA 9.3%–13.3% — $25,000+ on a $250K W-2 at the office",
      body: "Run the net sheet at the office before you fly. Nevada has no state income tax. HOA, property tax, and insurance still apply.",
      pins: [
        {
          name: "0% NV state income tax",
          note: "Line item vs CA 9.3%–13.3%. Confirm with your CPA. We will not invent a refund.",
        },
        {
          name: "40–60% lower published prices",
          note: "November 2026 valley median: $476,000 (Las Vegas REALTORS®). Village figures are on their own pages.",
        },
        {
          name: "$150K+ five-year example",
          note: "On a $200K income cited on this URL. Your W-2 can differ. Sheet at this desk.",
        },
        {
          name: "$25,000+ on a $250K W-2",
          note: "Annual state-tax example on this page. Property tax and HOA still apply.",
        },
      ],
    },
    {
      h2: "$1.2M CA 1,800 sq ft vs $700K Summerlin 3,000 sq ft — net sheet at this desk",
      body: "California proceeds vs Las Vegas ZIP targets are compared at the office or by video. We will not invent a sale price on either side.",
      pins: [
        {
          name: "$1.2M / 1,800 sq ft CA",
          note: "Example on this URL: 3BR/2BA. Confirm YOUR net with the California listing agent.",
        },
        {
          name: "$700K / 3,000 sq ft Summerlin",
          note: "4BR/3BA example plus cash left. 10–15 minutes from",
        },
        {
          name: "$550K Henderson 4BR",
          note: "25–35 minutes via I-215 east. Square footage vs Inspirada new rows after registration.",
        },
        {
          name: "$450K new construction",
          note: "Register Dr. Jan at the office before any model.",
          href: "/new-construction",
        },
      ],
    },
    {
      h2: "Summerlin 10–15 min, Henderson 25–35, Ridges 15–20 — three inbound clocks from the office",
      body: "Pick one west afternoon or one east afternoon. Palo Verde High School and Coronado High School commutes are mapped by address at ccsd.net/zoning.",
      pins: [
        {
          name: "Summerlin",
          note: "10–15 minutes. Downtown Summerlin retail, 150+ parks, Red Rock Canyon. ZIP 89135 median $1,000,000 in November 2026 (Rechat).",
        },
        {
          name: "Henderson / Inspirada",
          note: "25–35 minutes. 2,000-acre Inspirada campus and named rec. ZIP 89044 median $478,250 in November 2026 (Rechat).",
        },
        {
          name: "The Ridges",
          note: "15–20 minutes to the guardhouse. Published bands $1.5M–$10M+. Gate list from the office.",
        },
        {
          name: "Three-day inbound week",
          note: "Day 1 Summerlin, Day 2 Henderson, Day 3 55+ or builder after registration. Harry Reid International (LAS).",
        },
      ],
    },
    {
      h2: "Video net sheet at the office, then a three-day inbound week — not a tax slogan",
      body: "Bring California proceeds and a target ZIP. Nevada has no state income tax; HOA still applies. ",
      pins: [
        {
          name: "Video intake",
          note: "Net sheet before you buy a ticket. We do not tour twelve ZIPs on day one.",
        },
        {
          name: "Harry Reid International (LAS)",
          note: "Airport name on this file. Direct flights to SFO, LAX, SJC are a calendar item, not a caption.",
        },
        {
          name: "Two-ZIP tour",
          note: "Summerlin then Henderson, or Ridges gate first if the brief is $1.5M+.",
        },
        {
          name: "Phone",
          note: "",
        },
      ],
    },
  ],
  "/buyers": [
    {
      h2: "November 2026 buyer snapshot: $476K valley median, 7,753 homes for sale, nearly a 7-month supply — then two ZIPs",
      body: "Las Vegas valley figures for November 2026 from Las Vegas REALTORS®. Summerlin and Henderson medians live on their community pages. Lender letter at the office before the first showing.",
      pins: [
        {
          name: "$476K median",
          note: "Single-family, valley-wide, down 2.7% from a year ago. Not a CMA for your offer.",
        },
        {
          name: "7,753 homes for sale",
          note: "Up 10.2% from a year ago. Filter beds, baths, and square footage in RealScout. Do not screenshot 40 cards.",
        },
        {
          name: "69.2% sold within 60 days",
          note: "Valley-wide. Well-priced files move faster. Letter in hand before we drive.",
        },
        {
          name: "More room to negotiate",
          note: "Nearly a 7-month supply vs five a year ago. Your ZIP can differ.",
        },
      ],
    },
  ],
  "/faq": [
    {
      h2: "Accordion closed? Call Dr. Jan or book Calendly at the office",
      body: "FAQ copy is the desk version of the same questions. Bring a ZIP and a pre-approval. The office is about 10 minutes from most Summerlin villages.",
      pins: [
        {
          name: "Live Q&A",
          note: "Named campuses and commute minutes replace slogans.",
        },
        {
          name: "Calendly",
          note: "Phone, showing, or the office meeting. Photo ID and target ZIPs.",
        },
        {
          name: "Email",
          note: "homes@heyberkshire.com for documents. Do not send listing keys by unsecured email.",
        },
      ],
    },
  ],
  "/55-plus-communities/sun-city-summerlin": [
    {
      h2: "7,700 homes, four rec campuses, 10–15 minutes from the office",
      body: "Highland Falls, Palm Valley, and Eagle Crest are three courses. Mountain Shadows, Sun Shadows, Pinnacle, and Desert Vista are four rec buildings. HOA cited on this page: $155–$195. Age-restriction rules at the office first.",
      pins: [
        {
          name: "Mountain Shadows",
          note: "Rec campus walk before you pick a street. Same west clock as the office.",
        },
        {
          name: "Highland Falls",
          note: "Original golf campus. Published band on this page starts near $320K. Confirm the week you tour.",
        },
        {
          name: "Eagle Crest",
          note: "Newer plan rows on this campus. Do not tour all three courses in one afternoon.",
        },
        {
          name: "Mountain View Hospital",
          note: "Adjacent pin. Commute minutes mapped from the listing, not a valley average.",
        },
      ],
    },
  ],
  "/55-plus-communities/trilogy-summerlin": [
    {
      h2: "Shea clubhouse, spa, and plan rows — 12–18 minutes from the office",
      body: "Trilogy sits on the office side of the valley. Downtown Summerlin retail is a short hop after the clubhouse. HOA cited on this page: $250–$350. Register before walking models.",
      pins: [
        {
          name: "Clubhouse restaurant",
          note: "On-site dining is a HOA amenity you pay for. Walk it before any plan row.",
        },
        {
          name: "Spa and fitness",
          note: "Square footage is clubhouse-scale, not a four-building Sun City rec campus.",
        },
        {
          name: "Shea plans",
          note: "About 800+ homes on this page. Open floor plans are listing facts — confirm the week you tour.",
        },
        {
          name: "Do not add Anthem",
          note: "Henderson 55+ is a separate east clock.",
        },
      ],
    },
  ],
  "/55-plus-communities/heritage-stonebridge": [
    {
      h2: "Staffed gate, 1,100+ homes, Downtown Summerlin retail — 12–18 minutes from the office",
      body: "Guest lists are booked from the office so arrival is not improvised. Published band on this page: $400K–$750K. HOA $175–$220. This is not a 7,700-home campus.",
      pins: [
        {
          name: "Staffed gate",
          note: "We put you on the list that morning. Gate codes stay off group texts.",
        },
        {
          name: "Clubhouse",
          note: "Smaller rec building than Sun City Summerlin. Walk it before you pick a street.",
        },
        {
          name: "Downtown Summerlin",
          note: "Retail on the same west hop as the office. Not a Henderson add-on.",
        },
        {
          name: "Occupancy packet",
          note: "Age-restriction and guest rules at the desk.",
        },
      ],
    },
  ],
  "/55-plus-communities/solera-anthem": [
    {
      h2: "1,200-home Henderson campus, staffed gate — 30–35 minutes from the office",
      body: "All residents must be 55+ here — confirm the HOA occupancy rule in writing. Published band on this page: $380K–$650K. HOA $170–$210. Compare Sun City Anthem on the same east clock only if that is the brief.",
      pins: [
        {
          name: "Occupancy in writing",
          note: "This campus is all-55+. Packet at the office before the drive.",
        },
        {
          name: "Clubhouse and pool",
          note: "Boutique rec, not Anthem Center's 64,000 sq ft. Walk one building.",
        },
        {
          name: "Staffed gate",
          note: "Guest list from the office. Do not mix with a Summerlin 55+ morning.",
        },
        {
          name: "Anthem parks",
          note: "Nearby parks are on this Henderson clock.",
        },
      ],
    },
  ],
  "/55-plus-communities/sun-city-aliante": [
    {
      h2: "42,000 sq ft rec, 18-hole course, 2,800+ homes — 20–25 minutes north from the office",
      body: "Golf and rec sit next to the Aliante retail strip. Occupancy rules at the office before the north loop. Do not add Henderson the same day.",
      pins: [
        {
          name: "42,000 sq ft rec",
          note: "Pools, fitness, tennis, pickleball. Walk the building before fairway vs interior lots.",
        },
        {
          name: "18-hole course",
          note: "Winds through the campus. Resident rates are in the packet — confirm the week you tour.",
        },
        {
          name: "Aliante retail",
          note: "Adjacent strip. Craig Road and I-15 commutes mapped if you still work.",
        },
        {
          name: "North Vista Hospital",
          note: "Hospital pin on this north clock.",
        },
      ],
    },
  ],
  "/55-plus-communities/del-webb-lake-las-vegas": [
    {
      h2: "$400K–$900K, pickleball, 320-acre lake — 35–45 minutes from the office",
      body: "Del Webb at Lake Las Vegas is a 2016-to-present 55+ campus. Occupancy at the office before the Henderson drive. HOA cited on this page: $200–$280. Do not stack with a Summerlin 55+ morning.",
      pins: [
        {
          name: "320-acre lake",
          note: "Shoreline and golf are on this east-Henderson clock. Measure from the listing.",
        },
        {
          name: "Pickleball and rec",
          note: "Walk the rec building before any plan row. About 1,800+ homes on this page.",
        },
        {
          name: "2016+ construction",
          note: "Newer product than 1989 Sun City Summerlin. Confirm HOA packet the week you tour.",
        },
        {
          name: "East clock only",
          note: "35–45 minutes from the office.",
        },
      ],
    },
  ],
};
