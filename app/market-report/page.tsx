import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  Home,
  DollarSign,
  BarChart,
} from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CtaActions from "@/components/sections/CtaActions";
import OfficeProximity from "@/components/sections/OfficeProximity";
import UniqueInterior from "@/components/sections/UniqueInterior";
import HeadingPhoto from "@/components/sections/HeadingPhoto";
import SupportFaqs from "@/components/sections/SupportFaqs";
import ExpertQuote from "@/components/sections/ExpertQuote";
import LeftoverBand from "@/components/sections/LeftoverBand";

export const metadata: Metadata = pageMetadata({
  path: "/market-report",
  title:
    "Las Vegas Real Estate Market Report November 2026 | Dr. Jan Duffy, REALTOR®",
  description:
    "Las Vegas valley housing numbers for November 2026 from Las Vegas REALTORS®: median prices, homes for sale, months of supply, and what they mean for buyers and sellers, from Dr. Jan Duffy.",
  keywords: [
    "Las Vegas real estate market",
    "Las Vegas home prices 2026",
    "Henderson real estate market",
    "Nevada housing market",
    "Berkshire Hathaway market report",
  ],
});

// Report Schema
const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Las Vegas Real Estate Market Report - November 2026",
  author: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    worksFor: "Berkshire Hathaway HomeServices Nevada Properties",
  },
  datePublished: "2026-12-26",
  isBasedOn:
    "https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf",
  about: {
    "@type": "Place",
    name: "Las Vegas, Nevada",
  },
};

export default function MarketReportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <main id="main-content" className="pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Las Vegas Market Intelligence
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Las Vegas Real Estate Market Report
            </h1>
            <HeadingPhoto path="/market-report" />

            <p className="text-xl text-slate-600">
              November 2026 numbers | Expert analysis from Dr. Jan Duffy
            </p>
            <div className="mt-8">
              <CtaActions variant="onLight" />
              <OfficeProximity path="/market-report" />
              <UniqueInterior path="/market-report" />
              <ExpertQuote path="/market-report" />
            </div>
          </div>

          {/* Key Stats Overview */}
          <section className="mb-16 bg-blue-900 text-white rounded-sm p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-center">
              Las Vegas Valley Market, November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              Las Vegas valley, November 2026 · Source: Las Vegas REALTORS®
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  $476,000
                </div>
                <div className="text-slate-300 text-sm">
                  Median Single-Family Price
                </div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  Down 2.7% from a year ago
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  69.2%
                </div>
                <div className="text-slate-300 text-sm">
                  Homes Sold Within 60 Days
                </div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  59.8% of condos and townhomes
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  7,753
                </div>
                <div className="text-slate-300 text-sm">
                  Single-Family Homes for Sale
                </div>
                <div className="flex items-center justify-center mt-1 text-yellow-400 text-sm">
                  Up 10.2% from a year ago
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  Nearly 7
                </div>
                <div className="text-slate-300 text-sm">Months of Supply</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  Five months a year ago
                </div>
              </div>
            </div>
          </section>

          <LeftoverBand path="/market-report" />

          <LeftoverBand path="/market-report" slot={1} />

          {/* Buyer and seller takeaways */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              What the November 2026 numbers mean for buyers and sellers
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-sm p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• More homes to choose from: nearly a 7-month supply</li>
                  <li>• More room to negotiate on price and terms</li>
                  <li>• Interest rates stabilizing around 6.5%</li>
                  <li>• New construction offering incentives</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-sm p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>
                    • Supply is above the roughly 6 months usually called
                    balanced
                  </li>
                  <li>• Proper pricing is crucial</li>
                  <li>• Median price $476,000, down 2.7% from a year ago</li>
                  <li>• 69.2% of homes sold within 60 days</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Market Trends */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              California inbound, builder credits, $1M+ streets — apply at the
              office
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">California Migration</h3>
                <p className="text-slate-600 text-sm">
                  Continued influx of California buyers seeking affordability
                  and no state income tax. Summerlin and Henderson remain top
                  destinations.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Home className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">New Construction</h3>
                <p className="text-slate-600 text-sm">
                  Builders offering significant incentives including rate
                  buydowns, closing cost credits, and upgrades. Great time for
                  new home buyers.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <BarChart className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Luxury Strength</h3>
                <p className="text-slate-600 text-sm">
                  The $1M+ segment showing strongest appreciation at 8.5% YoY.
                  The Ridges and Southern Highlands leading the luxury market.
                </p>
              </div>
            </div>
          </section>

          <SupportFaqs path="/market-report" />

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-sm p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Bring your APN to the office for a ZIP-level CMA
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your specific
              neighborhood or situation? Dr. Jan Duffy provides free market
              consultations.
            </p>
            <CtaActions variant="onDark" />
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 2026 · Market figures: Las Vegas REALTORS®,
          November 2026
        </div>
      </main>
      <RealScoutListings />
    </>
  );
}
