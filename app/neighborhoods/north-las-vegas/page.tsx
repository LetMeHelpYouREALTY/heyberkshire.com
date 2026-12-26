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
  path: "/neighborhoods/north-las-vegas",
  title: "North Las Vegas Real Estate | Affordable Homes",
  description:
    "Find North Las Vegas homes with a local expert. Named campuses and commute minutes from the office.",
  keywords: [
    "Berkshire Hathaway HomeServices North Las Vegas",
    "North Las Vegas homes for sale",
    "affordable homes Las Vegas",
    "first time home buyer Las Vegas",
    "new construction North Las Vegas",
  ],
});

export default function NorthLasVegasPage() {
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
              North Las Vegas Real Estate
            </h1>
            <HeadingPhoto path="/neighborhoods/north-las-vegas" />

            <p className="text-xl text-slate-600">
              Aliante rec vs Craig Road,
              20–25 minutes from the office with Dr. Jan Duffy.
            </p>
            <div className="mt-8">
              <CtaActions variant="onLight" />
            </div>
            <div className="mt-8">
              <RealScoutSearch />
            </div>
          </div>

          <OfficeProximity path="/neighborhoods/north-las-vegas" />
          <UniqueInterior path="/neighborhoods/north-las-vegas" />
          <LeftoverBand path="/neighborhoods/north-las-vegas" />

          {/* Market Stats */}
          <section
            className="mb-16 bg-blue-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto"
            data-market-snapshot="/neighborhoods/north-las-vegas"
          >
            <h2 className="scroll-mt-32 text-2xl font-bold mb-2 text-center">
              North Las Vegas home sales, November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              City of North Las Vegas · Source: Rechat market data, November 2026
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$408,000</div>
                <div className="text-slate-300 text-sm">Median Sale Price</div>
                <div className="text-slate-400 text-xs mt-1">Down 4.0% from a year earlier</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">133</div>
                <div className="text-slate-300 text-sm">Homes Sold</div>
                <div className="text-slate-400 text-xs mt-1">In November 2026</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">974</div>
                <div className="text-slate-300 text-sm">Homes for Sale</div>
                <div className="text-slate-400 text-xs mt-1">Active listings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">35 Days</div>
                <div className="text-slate-300 text-sm">Median Days on Market</div>
                <div className="text-slate-400 text-xs mt-1">Homes sold in November</div>
              </div>
            </div>
            <p className="text-slate-300 text-sm text-center max-w-3xl mx-auto mt-8">
              Prices vary by neighborhood and home age, so ask us for the numbers for the streets you are considering.
            </p>
          </section>

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <NeighborhoodLifestyle path="/neighborhoods/north-las-vegas" />
              <p>
                <strong>North Las Vegas</strong> has undergone a remarkable
                transformation over the past decade. What was once considered a
                distant suburb is now a thriving city with new master-planned
                communities, major employers, and infrastructure improvements
                that make it an inventory band to compare at the office. Dr. Jan
                Duffy compares listings, named campuses, and
                commute minutes on this north clock.
              </p>
              <p>
                In November 2026 the median sale price was $408,000 in the City of North Las Vegas and $472,375 in the City of Henderson (Source: Rechat market data, November 2026). North Las Vegas listings are compared by square footage and commute, not a caption. And with no Nevada state income tax, more of a paycheck can go toward the monthly payment.
              </p>
              <p>
                Dr. Jan Duffy provides the same expert service in North Las
                Vegas as she does in the valley's luxury markets. She helps
                compare square footage, named campuses, and financing files on
                this north clock. For new construction—where builders' sales
                agents represent the builder, not you—she provides free buyer
                representation that can save thousands in upgrades and
                negotiations.
              </p>

              <CommunityHighlights path="/neighborhoods/north-las-vegas" />

              <VillageDetails path="/neighborhoods/north-las-vegas" />

              <NamedCampuses path="/neighborhoods/north-las-vegas" />

              <NeighborhoodCommute path="/neighborhoods/north-las-vegas" />

              <NeighborhoodAmenities path="/neighborhoods/north-las-vegas" />

              <VillageDetails path="/neighborhoods/north-las-vegas" slot={1} />

              <p className="mt-8">
                In November 2026, 133 homes sold in the City of North Las Vegas at a median price of $408,000, down 4.0% from a year earlier, and 974 homes were for sale. Source: Rechat market data, November 2026. For the whole Las Vegas Valley, Las Vegas REALTORS® reported a $476,000 single-family median for November 2026, down 2.7% from a year earlier, with nearly a 7-month supply of homes.
              </p>
              <p>
                Working with Dr. Jan Duffy in North Las Vegas means getting
                honest guidance about which neighborhoods offer the best value,
                which builders have the best reputations, and which areas are
                poised for the strongest appreciation. Dr. Jan Duffy won't push
                you toward a more expensive area when North Las Vegas fits your
                needs—that integrity is what sets this service apart from
                agencies focused solely on commission.
              </p>
            </div>
          </section>

          <ExpertQuote path="/neighborhoods/north-las-vegas" />
          <NeighborhoodFaqs path="/neighborhoods/north-las-vegas" />

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start at Aliante rec, then Craig Road — one north loop
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              North Las Vegas and Aliante new-construction villages are 20–25
              minutes via US-95/I-15. Dr. Jan groups Craig Road
              employment-corridor stops into one north loop.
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
