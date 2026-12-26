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
import NeighborhoodParks from "@/components/sections/NeighborhoodParks";
import CommunityHighlights from "@/components/sections/CommunityHighlights";
import NeighborhoodLifestyle from "@/components/sections/NeighborhoodLifestyle";
import NeighborhoodFaqs from "@/components/sections/NeighborhoodFaqs";
import ExpertQuote from "@/components/sections/ExpertQuote";
import LeftoverBand from "@/components/sections/LeftoverBand";
import RealScoutSearch from "@/components/realscout/RealScoutSearch";

export const metadata: Metadata = pageMetadata({
  path: "/neighborhoods/mountains-edge",
  title: "Mountains Edge Real Estate | Southwest Las Vegas",
  description:
    "Find Mountains Edge homes with a local expert. Dr. Jan Duffy specializes in this southwest Las Vegas community.",
  keywords: [
    "Berkshire Hathaway HomeServices Mountains Edge",
    "Mountains Edge homes for sale",
    "Mountains Edge Las Vegas",
    "southwest Las Vegas homes",
    "affordable Las Vegas",
  ],
});

export default function MountainsEdgePage() {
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
              Mountains Edge Real Estate
            </h1>
            <HeadingPhoto path="/neighborhoods/mountains-edge" />

            <p className="text-xl text-slate-600">
              Exploration Peak then I-15/Blue Diamond, 20–30 minutes from the
              office. Tour it with Dr. Jan Duffy.
            </p>
            <div className="mt-8">
              <CtaActions variant="onLight" />
            </div>
            <div className="mt-8">
              <RealScoutSearch />
            </div>
          </div>

          <OfficeProximity path="/neighborhoods/mountains-edge" />
          <UniqueInterior path="/neighborhoods/mountains-edge" />
          <LeftoverBand path="/neighborhoods/mountains-edge" />

          {/* Market Stats */}
          <section
            className="mb-16 bg-blue-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto"
            data-market-snapshot="/neighborhoods/mountains-edge"
          >
            <h2 className="scroll-mt-32 text-2xl font-bold mb-2 text-center">
              ZIP 89178 home sales, November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              ZIP 89178, which includes Mountains Edge · Source: Rechat market data, November 2026
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$469,750</div>
                <div className="text-slate-300 text-sm">Median Sale Price</div>
                <div className="text-slate-400 text-xs mt-1">Homes sold in November</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">23</div>
                <div className="text-slate-300 text-sm">Homes Sold</div>
                <div className="text-slate-400 text-xs mt-1">In November 2026</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">209</div>
                <div className="text-slate-300 text-sm">Homes for Sale</div>
                <div className="text-slate-400 text-xs mt-1">Active listings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">37 Days</div>
                <div className="text-slate-300 text-sm">Median Days on Market</div>
                <div className="text-slate-400 text-xs mt-1">Homes sold in November</div>
              </div>
            </div>
            <p className="text-slate-300 text-sm text-center max-w-3xl mx-auto mt-8">
              ZIP 89178 also takes in neighborhoods outside Mountains Edge, so ask us for Mountains Edge sales on their own.
            </p>
          </section>

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <NeighborhoodLifestyle path="/neighborhoods/mountains-edge" />
              <p>
                <strong>Mountains Edge</strong> delivers what many Las Vegas
                buyers are seeking: master-planned community amenities at prices
                significantly below Summerlin or Henderson. This 3,500-acre
                community in southwest Las Vegas offers mountain views,
                exceptional parks, and modern homes—without the premium prices
                of Summerlin or The Ridges. Dr. Jan Duffy helps value-conscious
                buyers discover Mountains Edge's potential.
              </p>
              <p>
                The community's crown jewel is Exploration Peak Park—120 acres
                of open space that stands as the Las Vegas Valley's largest
                park. From the park's summit, residents enjoy panoramic views of
                the Las Vegas Strip, surrounding mountains, and the desert floor
                stretching to the horizon. It's a daily reminder that Mountains
                Edge offers something special: the combination of suburban
                convenience with genuine connection to Southern Nevada's natural
                beauty.
              </p>
              <p>
                Dr. Jan Duffy serves Mountains Edge buyers with the same
                commitment to excellence she brings to the valley's luxury
                markets. She understands that value doesn't mean compromise—it
                means finding the right home at the right price. For buyers
                priced out of Summerlin or Henderson, Mountains Edge is compared
                by square footage, HOA dues, and minutes from the office — not
                as a swapped Summerlin caption.
              </p>

              <CommunityHighlights path="/neighborhoods/mountains-edge" />

              <NamedCampuses path="/neighborhoods/mountains-edge" />

              <NeighborhoodCommute path="/neighborhoods/mountains-edge" />

              <NeighborhoodAmenities path="/neighborhoods/mountains-edge" />

              <NeighborhoodParks path="/neighborhoods/mountains-edge" />

              <p className="mt-8">
                In November 2026, 23 homes sold in ZIP 89178, which includes Mountains Edge, at a median price of $469,750, and 209 homes were for sale. Source: Rechat market data, November 2026. For the whole Las Vegas Valley, Las Vegas REALTORS® reported a $476,000 single-family median for November 2026, down 2.7% from a year earlier, with nearly a 7-month supply of homes.
              </p>
              <p>
                Working with Dr. Jan Duffy in Mountains Edge means getting
                honest guidance about where the community offers the best value.
                Dr. Jan Duffy helps buyers identify neighborhoods with the
                strongest appreciation potential, homes with the best views, and
                properties that represent genuine value rather than superficial
                appeal. That expertise—combined with a commitment to client
                service—ensures Mountains Edge buyers make informed decisions.
              </p>
            </div>
          </section>

          <ExpertQuote path="/neighborhoods/mountains-edge" />
          <NeighborhoodFaqs path="/neighborhoods/mountains-edge" />

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Walk Exploration Peak before you compare prices
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Mountains Edge and Exploration Peak listings sit 20–30 minutes
              southwest on the Beltway. Value comps versus Summerlin are
              reviewed before you leave the office.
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
