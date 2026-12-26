import RealScoutListings from "@/components/realscout/RealScoutListings";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CtaActions from "@/components/sections/CtaActions";
import HeadingPhoto from "@/components/sections/HeadingPhoto";
import OfficeProximity from "@/components/sections/OfficeProximity";
import UniqueInterior from "@/components/sections/UniqueInterior";
import NamedCampuses from "@/components/sections/NamedCampuses";
import NeighborhoodCommute from "@/components/sections/NeighborhoodCommute";
import NeighborhoodAmenities from "@/components/sections/NeighborhoodAmenities";
import CommunityHighlights from "@/components/sections/CommunityHighlights";
import VillageDetails from "@/components/sections/VillageDetails";
import NeighborhoodLifestyle from "@/components/sections/NeighborhoodLifestyle";
import NeighborhoodFaqs from "@/components/sections/NeighborhoodFaqs";
import ExpertQuote from "@/components/sections/ExpertQuote";
import LeftoverBand from "@/components/sections/LeftoverBand";
import RealScoutSearch from "@/components/realscout/RealScoutSearch";

export const metadata: Metadata = pageMetadata({
  path: "/neighborhoods/the-ridges",
  title: "The Ridges Real Estate | Las Vegas Luxury Real Estate",
  description:
    "Find The Ridges homes with a local expert. Guard-gated Summerlin ridge lots, 15–20 minutes from the office.",
  keywords: [
    "Berkshire Hathaway HomeServices The Ridges",
    "The Ridges homes for sale",
    "The Ridges Summerlin",
    "luxury homes Las Vegas",
    "guard gated Summerlin",
  ],
});

export default function TheRidgesPage() {
  return (
    <>
      <main id="main-content" className="pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Dr. Jan Duffy, REALTOR®
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              The Ridges Real Estate
            </h1>
            <HeadingPhoto path="/neighborhoods/the-ridges" />

            <p className="text-xl text-slate-600">
              Guard-gated ridge lots, 15–20 minutes from the office. Tour it with Dr. Jan Duffy.
            </p>
            <div className="mt-8">
              <CtaActions variant="onLight" />
            </div>
            <div className="mt-8">
              <RealScoutSearch />
            </div>
          </div>

          <OfficeProximity path="/neighborhoods/the-ridges" />
          <UniqueInterior path="/neighborhoods/the-ridges" />
          <LeftoverBand path="/neighborhoods/the-ridges" />

          {/* Market Stats */}
          <section
            className="mb-16 bg-blue-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto"
            data-market-snapshot="/neighborhoods/the-ridges"
          >
            <h2 className="scroll-mt-32 text-2xl font-bold mb-2 text-center">
              ZIP 89135 home sales, November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              ZIP 89135, which includes The Ridges · Source: Rechat market data, November 2026
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$1,000,000</div>
                <div className="text-slate-300 text-sm">Median Sale Price</div>
                <div className="text-slate-400 text-xs mt-1">Homes sold in November</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">35</div>
                <div className="text-slate-300 text-sm">Homes Sold</div>
                <div className="text-slate-400 text-xs mt-1">In November 2026</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">320</div>
                <div className="text-slate-300 text-sm">Homes for Sale</div>
                <div className="text-slate-400 text-xs mt-1">Active listings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">45 Days</div>
                <div className="text-slate-300 text-sm">Median Days on Market</div>
                <div className="text-slate-400 text-xs mt-1">Homes sold in November</div>
              </div>
            </div>
            <p className="text-slate-300 text-sm text-center max-w-3xl mx-auto mt-8">
              ZIP 89135 covers much of Summerlin South, not just The Ridges. These figures are for the whole ZIP code, so ask us for recent sales inside The Ridges.
            </p>
          </section>

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <NeighborhoodLifestyle path="/neighborhoods/the-ridges" />
              <p>
                <strong>The Ridges</strong> sits in Summerlin along the
                foothills of Red Rock Canyon: 900 homesites across 793 acres, a
                staffed gate, and ridge-top lots with Strip, mountain, and
                desert views. When buyers compare ridge-top lots to Downtown
                Summerlin retail, they start with Dr. Jan Duffy so gate lists
                and showing windows are confirmed from the office.
              </p>
              <p>
                Six villages—Bear&apos;s Best, Falcon Ridge, Azure, Talon Ridge,
                Silver Ridge, and Eagle Hills—share architectural guidelines.
                Square footage, lot elevation, and golf-club access vary by
                village. Compare those numbers at the office, the office instead
                of a slogan. Photography and access are scheduled, not
                improvised.
              </p>
              <p>
                Dr. Jan Duffy understands that luxury transactions require gate
                lists, photography scoped in writing, and addresses kept off
                group texts. The office connects Ridges appointments from the
                office — typically 15–20 minutes to the guardhouse.
              </p>

              <CommunityHighlights path="/neighborhoods/the-ridges" />

              <VillageDetails path="/neighborhoods/the-ridges" />

              <NeighborhoodCommute path="/neighborhoods/the-ridges" />

              <NeighborhoodAmenities path="/neighborhoods/the-ridges" />

              <NamedCampuses path="/neighborhoods/the-ridges" />

              <p className="mt-8">
                In November 2026, 35 homes sold in ZIP 89135, which includes The Ridges and much of Summerlin South, at a median price of $1,000,000, and 320 homes were for sale. Source: Rechat market data, November 2026. For the whole Las Vegas Valley, Las Vegas REALTORS® reported a $476,000 single-family median for November 2026, down 2.7% from a year earlier, with nearly a 7-month supply of homes.
              </p>
              <p>
                Working with Dr. Jan Duffy in The Ridges means working with
                agents who schedule gate lists, photography, and off-market
                windows from the office. Dr. Jan Duffy coordinates access with
                architects, designers, and property managers when the brief
                includes those vendors. When the list price is measured in
                millions, the paperwork is handled at the office.
              </p>
            </div>
          </section>

          <ExpertQuote path="/neighborhoods/the-ridges" />
          <NeighborhoodFaqs path="/neighborhoods/the-ridges" />

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Put your name on a Ridges gate list from the office
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Book a confidential Ridges gate tour. Estate showings are
              sequenced from the office so you are not sitting in
              valley traffic between villages.
            </p>
            <CtaActions variant="onDark" />
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>
      <RealScoutListings />
    </>
  );
}
