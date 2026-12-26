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
  path: "/neighborhoods/inspirada",
  title: "Inspirada Real Estate | Henderson Resort Living",
  description:
    "Find Inspirada homes with a local expert. Dr. Jan Duffy specializes in Henderson's resort-style community.",
  keywords: [
    "Berkshire Hathaway HomeServices Inspirada",
    "Inspirada homes for sale",
    "Inspirada Henderson",
    "Henderson master planned",
    "resort style community",
  ],
});

export default function InspiradaPage() {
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
              Inspirada Real Estate
            </h1>
            <HeadingPhoto path="/neighborhoods/inspirada" />

            <p className="text-xl text-slate-600">
              2,000-acre Henderson campus, 30–40 minutes from the office. Tour it with Dr. Jan Duffy.
            </p>
            <div className="mt-8">
              <CtaActions variant="onLight" />
            </div>
            <div className="mt-8">
              <RealScoutSearch />
            </div>
          </div>

          <OfficeProximity path="/neighborhoods/inspirada" />
          <UniqueInterior path="/neighborhoods/inspirada" />
          <LeftoverBand path="/neighborhoods/inspirada" />

          {/* Market Stats */}
          <section
            className="mb-16 bg-blue-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto"
            data-market-snapshot="/neighborhoods/inspirada"
          >
            <h2 className="scroll-mt-32 text-2xl font-bold mb-2 text-center">
              ZIP 89044 home sales, November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              ZIP 89044, which includes Inspirada · Source: Rechat market data, November 2026
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$478,250</div>
                <div className="text-slate-300 text-sm">Median Sale Price</div>
                <div className="text-slate-400 text-xs mt-1">Homes sold in November</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">28</div>
                <div className="text-slate-300 text-sm">Homes Sold</div>
                <div className="text-slate-400 text-xs mt-1">In November 2026</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">248</div>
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
              ZIP 89044 also takes in Anthem-area neighborhoods outside Inspirada, so ask us for Inspirada sales on their own.
            </p>
          </section>

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <NeighborhoodLifestyle path="/neighborhoods/inspirada" />
              <p>
                <strong>Inspirada</strong> is a 2,000-acre Henderson campus.
                Pools, slides, cabanas, and trail mileage are in the HOA packet.
                Do not stack this with a Summerlin gate afternoon.
              </p>
              <p>
                The community's amenity package rivals many resorts. Multiple
                pools feature water slides, splash pads, and cabanas. Miles of
                walking and biking trails wind through the community, connecting
                to neighborhood parks and gathering spaces. Sports courts,
                fitness facilities, and a town-center calendar sit on this
                campus. Amenities are listed in the HOA packet and confirmed the
                week you tour — not as a slogan.
              </p>
              <p>
                Dr. Jan Duffy provides free buyer representation on Inspirada
                new construction purchases. With multiple builders offering
                homes in the community, navigating options can be overwhelming.
                She helps buyers compare builders, negotiate upgrades, and avoid
                common new construction pitfalls. For resales, she identifies
                properties where previous owners made smart upgrade decisions,
                delivering better value than comparable new construction.
              </p>

              <CommunityHighlights path="/neighborhoods/inspirada" />

              <NamedCampuses path="/neighborhoods/inspirada" />

              <NeighborhoodCommute path="/neighborhoods/inspirada" />

              <NeighborhoodAmenities path="/neighborhoods/inspirada" />

              <VillageDetails path="/neighborhoods/inspirada" />

              <p className="mt-8">
                In November 2026, 28 homes sold in ZIP 89044, which includes Inspirada, at a median price of $478,250, and 248 homes were for sale. Source: Rechat market data, November 2026. For the whole Las Vegas Valley, Las Vegas REALTORS® reported a $476,000 single-family median for November 2026, down 2.7% from a year earlier, with nearly a 7-month supply of homes.
              </p>
              <p>
                Choosing Dr. Jan Duffy for your Inspirada purchase means working
                with agents who understand the community's various
                neighborhoods, which builders offer the best quality, and which
                lots provide the best value. Dr. Jan Duffy has helped dozens of
                buyers find their Inspirada homes, and that experience
                translates into better outcomes for buyers navigating this
                popular community.
              </p>
            </div>
          </section>

          <ExpertQuote path="/neighborhoods/inspirada" />
          <NeighborhoodFaqs path="/neighborhoods/inspirada" />

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Walk the Town Center pool before any Inspirada model
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Inspirada amenity centers and builder rows are a 30–40 minute
              south Henderson block. Dr. Jan sequences Toll Brothers, Lennar,
              and resale in one trip.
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
