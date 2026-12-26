/**
 * Unique FAQ interiors per neighborhood path.
 * Questions are tour/campus/commute intent, not a city-swapped median-price
 * template. January 2026 prices already published on these pages stay in
 * answers only. Fair Housing: no ratings, "good area," or celebrity targeting.
 * Dated 2026-09-15.
 */

export type NeighborhoodFaqItem = {
  q: string;
  a: string;
};

export type NeighborhoodFaqCopy = {
  h2: string;
  items: [
    NeighborhoodFaqItem,
    NeighborhoodFaqItem,
    NeighborhoodFaqItem,
    NeighborhoodFaqItem,
  ];
};

export const neighborhoodFaqs: Record<string, NeighborhoodFaqCopy> = {
  "/neighborhoods": {
    h2: "Which two villages should we time from the office first?",
    items: [
      {
        q: "Which Las Vegas neighborhoods should I compare first?",
        a: "Start with commute from the office, then HOA dues and home size. Summerlin villages are typically 10–15 minutes. Green Valley is a 25–35 minute I-215 east run. November 2026 medians (Rechat market data): City of Henderson $472,375, City of North Las Vegas $408,000, ZIP 89135 in Summerlin $1,000,000.",
      },
      {
        q: "Can Dr. Jan Duffy tour more than one village in a day?",
        a: "Yes. Call Dr. Jan to book a clustered tour. The office is at the office. We pair a west-valley loop with one east or northwest block so you are not recrossing the valley twice.",
      },
      {
        q: "Do these neighborhood pages use live MLS data?",
        a: "Each neighborhood page includes a RealScout search widget fed by live MLS. Listings update throughout the day; confirm status with Dr. Jan Duffy before writing an offer.",
      },
      {
        q: "Do you publish school ratings on these pages?",
        a: "No. We publish named campuses and drive times, then confirm the listing street at ccsd.net/zoning. Palo Verde High School leads Summerlin pages. Coronado High School or Green Valley High School leads Henderson pages. Arbor View High School or Shadow Ridge High School leads northwest pages.",
      },
    ],
  },
  "/neighborhoods/summerlin": {
    h2: "Summerlin questions we actually answer before we leave the office",
    items: [
      {
        q: "How long is a Summerlin village tour from the office?",
        a: "Most Summerlin streets are 10–15 minutes from the office. We typically start in The Trails or Pueblo, time Palo Verde High School on Pavilion Center Drive, then add Red Rock Canyon Scenic Drive on the west end of the same loop.",
      },
      {
        q: "What did homes sell for in Summerlin in November 2026?",
        a: "In November 2026, the median sale price was $444,944 in ZIP 89134 (Summerlin North), $1,000,000 in ZIP 89135 (Summerlin South), $730,000 in ZIP 89138 (Summerlin West) and $785,000 in ZIP 89144. Source: Rechat market data, November 2026. The Summerlin boundary does not match these ZIP codes exactly, so ask us for recent sales in the village you want.",
      },
      {
        q: "How long did Summerlin homes take to sell in November 2026?",
        a: "In November 2026, the median days on market for homes sold was 45 in ZIP 89134, 45 in ZIP 89135, 42 in ZIP 89138 and 47 in ZIP 89144. Source: Rechat market data, November 2026.",
      },
      {
        q: "What makes a Summerlin loop different from a Henderson day?",
        a: "Summerlin is a west-valley loop: 150+ parks, 150+ miles of trails, Palo Verde High School, and Red Rock trailheads. Henderson is a 25–35 minute I-215 east run with Green Valley High School or Coronado High School timed by street. Call Dr. Jan to book one afternoon, not two slogans.",
      },
    ],
  },
  "/neighborhoods/the-ridges": {
    h2: "Ridges gate-list questions — not a copied Summerlin FAQ",
    items: [
      {
        q: "Do Ridges showings start at the gate or at the office?",
        a: "Both. Gate lists and off-market windows are confirmed at the office. The drive to the guardhouse is typically 15–20 minutes. We do not text estate addresses on unsecured threads.",
      },
      {
        q: "What did homes sell for in The Ridges in November 2026?",
        a: "The Ridges is inside ZIP 89135, where the median sale price was $1,000,000 in November 2026, with 35 homes sold across the whole ZIP code. Source: Rechat market data, November 2026. Ask us for recent sales inside The Ridges itself.",
      },
      {
        q: "How many home sites and villages are on a Ridges showing sheet?",
        a: "About 900 home sites across six villages, with 24/7 guard-gated check-in and architectural guidelines. We sequence gate windows from the office so you are not sitting in valley traffic between ridge streets.",
      },
      {
        q: "Is Henderson Executive Airport on the Ridges commute map?",
        a: "Yes. The prior Ridges table put HND at about 12 miles / 18 minutes. Harry Reid International (LAS) is a separate 18 mile / about 25 minute row. Downtown Summerlin is about 8 minutes from the gates after the ridge loop.",
      },
    ],
  },
  "/neighborhoods/southern-highlands": {
    h2: "I-15 south questions: clubhouse, Harry Reid, and the office",
    items: [
      {
        q: "How far is Southern Highlands from the office versus Harry Reid?",
        a: "The office run is 25–35 minutes via I-15 south from the office. Once you are on I-15, Harry Reid International was previously published at about 10 miles / 15 minutes off-peak. The Strip was about 8 miles / 12 minutes off-peak. Call Dr. Jan to keep golf and ridge streets in one south-valley block.",
      },
      {
        q: "What did homes sell for in Southern Highlands in November 2026?",
        a: "Southern Highlands is inside ZIP 89141, where the median sale price was $497,450 in November 2026, with 26 homes sold across the whole ZIP code. Source: Rechat market data, November 2026. Ask us for recent sales inside Southern Highlands itself.",
      },
      {
        q: "Do we tour the golf clubhouse and ridge lots the same afternoon?",
        a: "Yes. Southern Highlands Golf Club (Robert Trent Jones Jr. course, private membership and clubhouse dining) is the first stop on the showing sheet. Fairway vs ridge-top lots are compared on the same I-15 block so you are not recrossing the valley.",
      },
      {
        q: "Is every Southern Highlands street zoned to Coronado High School?",
        a: "No. Coronado High School is a Henderson campus. Named southwest campuses on this page include Liberty High School, Sierra Vista High School, and Janet Lundahl Elementary. Confirm the listing street at ccsd.net/zoning before we write an offer.",
      },
    ],
  },
  "/neighborhoods/skye-canyon": {
    h2: "Skye Canyon registration, Floyd Lamb, and the 2027 elementary",
    items: [
      {
        q: "Do I register at the office before walking Skye Canyon models?",
        a: "Yes. Builder registration happens at the office first. The 215 northwest run is typically 20–25 minutes. Then we walk model rows and adjacent resales without a second freeway hop.",
      },
      {
        q: "What did homes sell for in Skye Canyon in November 2026?",
        a: "Skye Canyon is inside ZIP 89166, where the median sale price was $532,000 in November 2026, with 30 homes sold across the whole ZIP code. Source: Rechat market data, November 2026. Ask us for recent sales inside Skye Canyon itself.",
      },
      {
        q: "What is Skye Center, and how close is Floyd Lamb Park?",
        a: "Skye Center is a 15-acre amenity campus with resort-style pools, fitness, sports courts, and event lawn. Floyd Lamb Park is adjacent — about 5 minutes on the prior commute table. Trails connect the villages to that park pin.",
      },
      {
        q: "When did CCSD break ground on the Skye Canyon elementary?",
        a: "The Las Vegas Sun reported 2026-06-24 groundbreaking at North Shaumber Road and Skye Canyon Park Drive, planned to open August 2027. Until then, northwest tours map Shadow Ridge High School by listing address at ccsd.net/zoning.",
      },
    ],
  },
  "/neighborhoods/centennial-hills": {
    h2: "US-95 questions: park loop, Arbor View, and the office",
    items: [
      {
        q: "Is Centennial Hills a US-95 loop from the office or a 215 hop?",
        a: "US-95 from the office is typically 15–20 minutes. We compare mountain-view lots near Centennial Hills Park with closer-in streets toward the hospital campus, then map Arbor View High School by address.",
      },
      {
        q: "What did homes sell for in Centennial Hills in November 2026?",
        a: "Centennial Hills is inside ZIP 89149, where the median sale price was $564,888 in November 2026, with 37 homes sold across the whole ZIP code. Source: Rechat market data, November 2026. Ask us for recent sales inside Centennial Hills itself.",
      },
      {
        q: "What retail sits on the same loop as Centennial Hills Park?",
        a: "Centennial Center (Target, Costco, dining) is on the same northwest loop as the park. Downtown Summerlin was previously published at about 6 miles / 12 minutes off-peak from Centennial streets — a west-valley retail comparison without driving to The District.",
      },
      {
        q: "Is John R. Hummel Elementary on this Centennial Hills map?",
        a: "No. Hummel sits in the southwest valley. This page maps Arbor View High School, Centennial High School, and Ernest Becker Middle School by listing street at ccsd.net/zoning.",
      },
    ],
  },
  "/neighborhoods/green-valley": {
    h2: "The District midpoint — Green Valley questions that are not a Summerlin FAQ",
    items: [
      {
        q: "Do Green Valley tours meet at The District or at the office?",
        a: "Either. The office run is 25–35 minutes via I-215 east from the office. The District at Green Valley Ranch is the practical midpoint for listing tours. Call Dr. Jan and we will pick the start that saves a freeway hop.",
      },
      {
        q: "What did homes sell for in Green Valley in November 2026?",
        a: "Green Valley is inside ZIP 89014, where the median sale price was $400,000 in November 2026, with 27 homes sold across the whole ZIP code and a median of 28 days on market. Source: Rechat market data, November 2026. Ask us for recent sales inside Green Valley itself.",
      },
      {
        q: "What can newer Henderson villages not copy from Green Valley?",
        a: "Founded in 1988: 35-year-old street trees, larger lots than most newer villages, golf, The District retail, and Green Valley High School as a named campus. Typical Strip commute from many streets is 15–25 minutes. Harry Reid International was previously about 7 miles / 12 minutes off-peak.",
      },
      {
        q: "Is every Green Valley street zoned to Coronado High School?",
        a: "No. Green Valley High School and Elise L. Wolff Elementary sit inside the map we drive. Coronado High School is the south-Henderson comparison when the listing sits closer to Inspirada or Anthem. Confirm the APN at ccsd.net/zoning.",
      },
    ],
  },
  "/neighborhoods/henderson": {
    h2: "Two-village Henderson days from one west-valley start",
    items: [
      {
        q: "Can we compare two Henderson villages in one afternoon from the office?",
        a: "Yes. From the office we pick two contrasting villages as a 25–35 minute east run so you compare 35-year-old trees vs new rec campuses in one day.",
      },
      {
        q: "What did homes sell for in Henderson in November 2026?",
        a: "In November 2026, the median sale price in the City of Henderson was $472,375, down 6.5% from a year earlier, with 238 homes sold. Source: Rechat market data, November 2026. Prices vary widely by village, so ask us for recent sales on the streets you want.",
      },
      {
        q: "Which Henderson villages do you actually sequence?",
        a: "Green Valley (mature trees, The District), Inspirada (town center and rec campus), MacDonald Highlands (custom estates), Anthem (recreation campuses), and Lake Las Vegas (waterfront). Each has its own commute and HOA — they are not interchangeable.",
      },
      {
        q: "Which named high schools do Henderson tours map?",
        a: "Coronado High School, Green Valley High School, Foothill High School, and Basic Academy. Vanderburg and Wolff are Green Valley-area elementaries we time in 89012/89014. No ratings — campus names and drive times only, then ccsd.net/zoning.",
      },
    ],
  },
  "/neighborhoods/inspirada": {
    h2: "Inspirada rec campus vs Green Valley trees — same east day",
    items: [
      {
        q: "Is Inspirada a same-day add-on after Green Valley from the office?",
        a: "Yes. Inspirada is 30–40 minutes from the office. Green Valley was previously about 5 miles / 10 minutes from Inspirada streets. Tours hit the central park and amenity campus, then The District if you want 35-year-old trees the same afternoon.",
      },
      {
        q: "What did homes sell for in Inspirada in November 2026?",
        a: "Inspirada is inside ZIP 89044, where the median sale price was $478,250 in November 2026, with 28 homes sold across the whole ZIP code. Source: Rechat market data, November 2026. Ask us for recent sales inside Inspirada itself.",
      },
      {
        q: "What is on the Inspirada amenity campus besides the pools?",
        a: "Resort-style pools with water features, 10+ miles of walking trails, multiple parks, sports courts, and the town center. Builder registration still starts at the west-valley office before model rows.",
      },
      {
        q: "Which campuses do you time on an Inspirada showing sheet?",
        a: "Inspirada Elementary (built with the master plan) and Coronado High School are the names we map most often. Foothill High School is the east comparison. Wright Elementary is a southwest Las Vegas campus and is not an Inspirada default. Confirm at ccsd.net/zoning.",
      },
    ],
  },
  "/neighborhoods/north-las-vegas": {
    h2: "Aliante rec, Craig Road jobs, and the office — not a downtown FAQ",
    items: [
      {
        q: "Is Aliante sequenced with Craig Road from the office?",
        a: "Yes. North Las Vegas is 20–25 minutes via US-95 / I-15 from the office. Aliante recreation is the north anchor; Craig Road employment corridors and new-construction villages are sequenced on the same tour.",
      },
      {
        q: "What did homes sell for in North Las Vegas in November 2026?",
        a: "In November 2026, the median sale price in the City of North Las Vegas was $408,000, down 4.0% from a year earlier, with 133 homes sold. Source: Rechat market data, November 2026. Ask us for recent sales on the streets you want.",
      },
      {
        q: "Which builders and villages are on a north-tour showing sheet?",
        a: "Lennar, KB Home, Richmond American, and Century Communities appear on recent north-valley sheets. Villages we group include Aliante, Tule Springs, Valley Vista, and Camino Al Norte. Register Dr. Jan as buyer agent at the office before models.",
      },
      {
        q: "Which named campuses do North Las Vegas tours map?",
        a: "Canyon Springs High School, Legacy High School, and Aliante Elementary by listing address. Mabel Hoggard Elementary is a downtown magnet, not an NLV zoned default. Nellis-area streets can pull different feeders — ccsd.net/zoning first.",
      },
    ],
  },
  "/neighborhoods/mountains-edge": {
    h2: "Exploration Peak first — southwest FAQ that is not a Summerlin clone",
    items: [
      {
        q: "Do Mountains Edge tours start at Exploration Peak or at the office?",
        a: "The office first (20–30 minutes via the southwest Beltway), then Exploration Peak Park as the trailhead pin on the same showing block. Southern Highlands Golf Club is about 5 miles / 10 minutes if you want a southwest golf comparison the same day.",
      },
      {
        q: "What did homes sell for in Mountains Edge in November 2026?",
        a: "Mountains Edge is inside ZIP 89178, where the median sale price was $469,750 in November 2026, with 23 homes sold across the whole ZIP code. Source: Rechat market data, November 2026. Ask us for recent sales inside Mountains Edge itself.",
      },
      {
        q: "What are the published Strip and Harry Reid times from Mountains Edge?",
        a: "Unique-interior facts on this site: Strip about 15–20 minutes, airport about 20 minutes via I-215 / I-15. The prior table put Harry Reid International at about 12 miles / 18 minutes off-peak. We re-time the listing street before we leave.",
      },
      {
        q: "Which named campuses sit on the Mountains Edge loop?",
        a: "Sierra Vista High School, Liberty High School, and Mark L. Stuckey Elementary. Del E. Webb Middle School is a Henderson campus — we only add it when CCSD shows that street. Confirm at ccsd.net/zoning.",
      },
    ],
  },
};
