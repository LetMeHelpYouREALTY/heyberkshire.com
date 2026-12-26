import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  TrendingUp,
  DollarSign,
  Building,
  BarChart,
  CheckCircle,
  Calculator,
} from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CtaActions from "@/components/sections/CtaActions";
import OfficeProximity from "@/components/sections/OfficeProximity";
import UniqueInterior from "@/components/sections/UniqueInterior";
import ExpertQuote from "@/components/sections/ExpertQuote";
import HeadingPhoto from "@/components/sections/HeadingPhoto";
import IntentFaqs from "@/components/sections/IntentFaqs";
import LeftoverBand from "@/components/sections/LeftoverBand";

export const metadata: Metadata = pageMetadata({
  path: "/investment-properties",
  title: "Las Vegas Investment Properties | Dr. Jan Duffy, REALTOR®",
  description:
    "Invest in Las Vegas real estate with Dr. Jan Duffy. Rental properties, ROI analysis, 1031 exchanges. No state income tax.",
  keywords: [
    "Las Vegas investment property",
    "Las Vegas rental property",
    "Henderson real estate investing",
    "Nevada investment homes",
    "1031 exchange Las Vegas",
    "cash flow properties Las Vegas",
  ],
});

const investmentAreas = [
  { area: "City of North Las Vegas", medianPrice: "$408,000", sold: "133" },
  { area: "City of Henderson", medianPrice: "$472,375", sold: "238" },
  { area: "ZIP 89178 (Enterprise, Mountains Edge)", medianPrice: "$469,750", sold: "23" },
  { area: "ZIP 89135 (Summerlin South)", medianPrice: "$1,000,000", sold: "35" },
  { area: "ZIP 89149 (Centennial Hills)", medianPrice: "$564,888", sold: "37" },
];

export default function InvestmentPropertiesPage() {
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
              Las Vegas Investment Properties
            </h1>
            <HeadingPhoto path="/investment-properties" />

            <p className="text-xl text-slate-600">
              No state income tax and a wide range of rental homes to compare. Discover why investors choose Las Vegas—with guidance from
              Dr. Jan Duffy.
            </p>
            <div className="mt-8">
              <CtaActions variant="onLight" />
              <OfficeProximity path="/investment-properties" />
              <UniqueInterior path="/investment-properties" />
            </div>
          </div>

          <LeftoverBand path="/investment-properties" />

          <LeftoverBand path="/investment-properties" slot={1} />

          <section className="mb-16 max-w-6xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-lg">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Area</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Median Sale Price</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Homes Sold</th>
                  </tr>
                </thead>
                <tbody>
                  {investmentAreas.map((area, index) => (
                    <tr key={area.area} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-6 py-4 font-medium text-slate-900">{area.area}</td>
                      <td className="px-6 py-4 text-slate-700">{area.medianPrice}</td>
                      <td className="px-6 py-4 text-slate-700">{area.sold}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-slate-500 text-sm mt-4">
              Home sales in November 2026, all home types. Source: Rechat market data, November 2026. Rents, cap rates and returns depend on the property, so ask us for current rent comps on any home you are considering.
            </p>
          </section>

          <ExpertQuote path="/investment-properties" />

          <LeftoverBand path="/investment-properties" slot={2} />

          <section className="mb-16 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Property identification based on your criteria",
                "Cash flow and ROI analysis",
                "Neighborhood appreciation research",
                "Rental market comparisons",
                "1031 exchange coordination",
                "Property management referrals",
                "Multi-family opportunity sourcing",
                "Fix-and-flip opportunity identification",
                "Portfolio building strategy",
                "Out-of-state investor support",
              ].map((service) => (
                <div
                  key={service}
                  className="flex items-center bg-white p-4 rounded-sm border border-slate-200"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">{service}</span>
                </div>
              ))}
            </div>
          </section>

          <LeftoverBand path="/investment-properties" slot={3} />

          <section className="mb-16 bg-blue-600 text-white rounded-sm p-8 md:p-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-700 rounded-sm p-6">
                <h3 className="font-bold text-lg mb-2">Buy & Hold Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Long-term wealth building through rental income and
                  appreciation. Ideal for passive investors seeking steady cash
                  flow.
                </p>
              </div>
              <div className="bg-blue-700 rounded-sm p-6">
                <h3 className="font-bold text-lg mb-2">Fix & Flip</h3>
                <p className="text-blue-200 text-sm">
                  Value-add opportunities for active investors. We identify
                  underpriced properties with renovation potential.
                </p>
              </div>
              <div className="bg-blue-700 rounded-sm p-6">
                <h3 className="font-bold text-lg mb-2">Short-Term Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Vacation rental opportunities in tourist-friendly areas.
                  Higher yields with active management.
                </p>
              </div>
            </div>
          </section>

          <LeftoverBand path="/investment-properties" slot={4} />

          <section className="mb-16 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white border border-slate-200 rounded-sm p-6">
                <Calculator className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Cap Rate (Capitalization Rate)
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Net Operating Income ÷ Property Value. Higher cap rates typically mean more HOA or
                  vacancy variables — we date them at the office.
                </p>
                <div className="bg-ivory rounded p-3 text-sm">
                  <strong>Example:</strong> A $485K home renting at
                  $2,300/mo = ~4.5% cap rate
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-sm p-6">
                <TrendingUp className="h-8 w-8 text-green-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Cash-on-Cash Return
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Annual cash flow ÷ Cash invested. With a 25% down payment and a loan, leverage can raise cash-on-cash returns, and it raises risk too.
                </p>
                <div className="bg-ivory rounded p-3 text-sm">
                  <strong>Example:</strong> $121K down on $485K property with
                  $400/mo net = 4% cash-on-cash
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-sm p-6">
                <BarChart className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Total Return
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Cash flow + appreciation + loan paydown + tax benefits. Returns depend on the property, the loan and what prices do next. In November 2026 the Las Vegas Valley single-family median was $476,000, down 2.7% from a year earlier (Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®).
                </p>
                <div className="bg-ivory rounded p-3 text-sm">
                  <strong>Note:</strong> Tax benefits include depreciation,
                  mortgage interest, and expense deductions
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-sm p-6">
                <DollarSign className="h-8 w-8 text-amber-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Price-to-Rent Ratio
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Property price ÷ Annual rent. A lower ratio means the rent covers more of the price.
                </p>
                <div className="bg-ivory rounded p-3 text-sm">
                  <strong>Example:</strong> $385K ÷ $23,400/year = 16.5 ratio
                </div>
              </div>
            </div>
          </section>

          <LeftoverBand path="/investment-properties" slot={5} />

          <section className="mb-16 bg-ivory rounded-sm p-8 md:p-12 max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white rounded-sm p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  North Las Vegas
                </h3>
                <p className="text-slate-600 mb-4">
                  <strong>$408,000 median sale price in November 2026</strong>{" "} (Source: Rechat market data, November 2026). Growing population as Amazon,
                  Fanatics, and other employers expand. Compare commute times to
                  named campuses such as Legacy High School.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Entry:</span> $350K-$450K
                  </div>
                  <div>
                    <span className="font-medium">Rent:</span> Ask for current rent comps
                  </div>
                  <div>
                    <span className="font-medium">Tenant Pool:</span> Warehouse,
                    logistics, and service employees
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-sm p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  Henderson
                </h3>
                <p className="text-slate-600 mb-4">
                  <strong>Lower vacancy and longer leases on this page.</strong>{" "}
                  Commute times to named campuses such as Coronado High School.
                  Compare rent comps against price before you buy.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Entry:</span> $450K-$600K
                  </div>
                  <div>
                    <span className="font-medium">Rent:</span> Ask for current rent comps
                  </div>
                  <div>
                    <span className="font-medium">Tenant Pool:</span> Office,
                    medical, and hospitality workers
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-sm p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  Summerlin
                </h3>
                <p className="text-slate-600 mb-4">
                  <strong>ZIP 89135 median sale price $1,000,000 in November 2026</strong>{" "} (Source: Rechat market data, November 2026). Higher prices but longer lease terms and very low vacancy.
                  Downtown Summerlin amenities and Palo Verde High School
                  commute.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Entry:</span> $550K-$800K
                  </div>
                  <div>
                    <span className="font-medium">Rent:</span> Ask for current rent comps
                  </div>
                  <div>
                    <span className="font-medium">Tenant Pool:</span>{" "}
                    Executives, tech workers, medical professionals
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 1031 Exchange Section */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              1031 identification window dated at the office — bring the APN
            </h2>
            <div className="bg-white border border-slate-200 rounded-sm p-8">
              <p className="text-slate-700 mb-6">
                A 1031 exchange lets you defer capital gains taxes by
                reinvesting proceeds from a sold investment property into a
                "like-kind" replacement property. Las Vegas is a popular
                destination for 1031 exchanges due to no state income tax,
                strong cash flow, and appreciation potential.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">
                    Key Deadlines
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>45 days:</strong> Identify replacement
                        properties
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>180 days:</strong> Close on replacement property
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Day 1:</strong> Begin with qualified
                        intermediary
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">
                    180-day clock, identified APNs, Nevada tax line
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        No state income tax on rental income — HOA and property
                        tax still apply
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        Appreciation is dated against comps, not a caption
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        Cash flow is dated against the rent roll at the office
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <p className="text-slate-600 text-sm">
                Dr. Jan works with qualified intermediaries and can help
                identify replacement properties within the 45-day window. Her
                referral network is invaluable for clients exchanging into or
                out of Las Vegas.
              </p>
            </div>
          </section>
          <IntentFaqs path="/investment-properties" />

          {/* CTA */}
          <section className="text-center bg-blue-900 text-white rounded-sm p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Bring the APN and rent roll to the office
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Get expert guidance on Las Vegas investment properties from Dr.
              Jan Duffy.
            </p>
            <CtaActions variant="onDark" />
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>
      <RealScoutListings />
    </>
  );
}
