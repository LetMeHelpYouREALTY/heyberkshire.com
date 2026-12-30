import RealScoutListings from "@/components/realscout/RealScoutListings";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ReviewsSection from "@/components/sections/ReviewsSection";
import SupportFaqs from "@/components/sections/SupportFaqs";
import ExpertQuote from "@/components/sections/ExpertQuote";
import CtaActions from "@/components/sections/CtaActions";
import OfficeProximity from "@/components/sections/OfficeProximity";
import UniqueInterior from "@/components/sections/UniqueInterior";
import HeadingPhoto from "@/components/sections/HeadingPhoto";
import { bioFacts } from "@/lib/bio-facts";
import LeftoverBand from "@/components/sections/LeftoverBand";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMetadata } from "@/lib/seo";
import { getPageDomainConfig } from "@/lib/get-domain-config";
import { marketStats as stats } from "@/lib/site-config";
import { gitBackupUrl, photos } from "@/lib/media";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getPageDomainConfig();
  const hostname = (await headers()).get("x-domain");
  return pageMetadata({
    path: "/",
    hostname,
    title: `${config.neighborhood} Real Estate | Dr. Jan Duffy, REALTOR®`,
    description: config.description,
    keywords: config.keywords,
  });
}

const advisorySteps = [
  {
    step: "01",
    title: "Private consultation",
    text: "A focused conversation about budget, timing, and the three or four pins that actually fit the brief.",
  },
  {
    step: "02",
    title: "Curated, comparable tours",
    text: "Back-to-back showings grouped by drive time so you compare like with like, not the whole valley.",
  },
  {
    step: "03",
    title: "Negotiation and close",
    text: "Pricing backed by recent closed sales, careful offer strategy, and one point of contact through escrow.",
  },
];

export default async function Home() {
  const config = await getPageDomainConfig();

  return (
    <main id="main-content">
      <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-blue-900 pt-28 pb-20 text-white md:pt-36">
        <Image
          src={gitBackupUrl(photos.luxuryHero.src)}
          alt={photos.luxuryHero.alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/60 to-blue-900/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-blue-950/80 to-transparent"
        />
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5 !text-gold-300">
              {config.ctaBadge || bioFacts.brokerage.name}
            </p>
            <h1 className="mb-6 text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
              {config.heroHeadline}
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
              {config.heroSubheadline}
            </p>

            <div className="mb-10">
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-simple-search agent-encoded-id="${config.realscoutAgentId}"></realscout-simple-search>`,
                }}
              />
            </div>

            <CtaActions variant="onDark" align="start" />

            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-gold-400/40 pt-6">
              <div>
                <dt className="text-xs uppercase tracking-luxe text-white/70">
                  Team sales
                </dt>
                <dd className="font-serif text-3xl text-gold-300 tabular-nums">
                  {bioFacts.career.transactionsDisplay}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-luxe text-white/70">
                  Licensed since
                </dt>
                <dd className="font-serif text-3xl text-gold-300 tabular-nums">
                  {bioFacts.careerStartYear}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-luxe text-white/70">
                  Realtor.com (51 reviews, Dec 2026)
                </dt>
                <dd className="font-serif text-3xl text-gold-300 tabular-nums">
                  4.9★
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden shadow-2xl">
            <Image
              src={gitBackupUrl(photos.luxuryInterior.src)}
              alt={photos.luxuryInterior.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              aria-hidden="true"
              className="absolute inset-3 border border-gold-300/70"
            />
          </div>
          <div>
            <p className="eyebrow mb-4">Private client advisory</p>
            <h2 className="mb-6 text-4xl font-semibold leading-tight text-blue-800 md:text-5xl">
              A quieter, more deliberate way to buy or sell in Las Vegas
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-slate-600">
              Every engagement starts with the facts: recent closed sales, drive
              times, and the trade-offs between villages. No volume tactics,
              just a clear plan for your next move.
            </p>
            <ol className="space-y-6">
              {advisorySteps.map(({ step, title, text }) => (
                <li key={step} className="flex gap-5">
                  <span className="font-serif text-3xl leading-none text-gold-500">
                    {step}
                  </span>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold text-blue-800">
                      {title}
                    </h3>
                    <p className="text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <OfficeProximity path="/" />
        <UniqueInterior path="/" />
        <ExpertQuote path="/" />
      </div>

      <section className="bg-white py-20 md:py-24" data-home-compare="/">
        <div className="container mx-auto max-w-5xl px-4">
          <p className="eyebrow mb-4 text-center">Where we start</p>
          <h2 className="mb-4 text-center text-3xl font-semibold text-blue-800 md:text-5xl">
            Summerlin villages vs Henderson parks
          </h2>
          <div className="gold-rule mb-8" />
          <HeadingPhoto path="/" level="h2" photo={photos.summerlin} priority />
          <p className="mx-auto mb-10 max-w-2xl text-center text-lg text-slate-600">
            Same west-valley starting point. We pick two contrasting pins so you
            are not averaging the whole valley.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Summerlin",
                time: "10–15 min",
                text: "Downtown Summerlin retail, The Trails, then Red Rock trailheads on the same clock.",
              },
              {
                title: "Henderson",
                time: "25–35 min",
                text: "Green Valley street trees vs Inspirada rec campus. One east afternoon, not both plus Summerlin.",
              },
              {
                title: "Sun City Summerlin",
                time: "10–15 min",
                text: "Four rec buildings if the brief is 55+. Anthem is a separate Henderson day.",
              },
            ].map(({ title, time, text }) => (
              <div
                key={title}
                className="border border-gold-200 bg-ivory p-7 transition-shadow hover:shadow-lg"
              >
                <p className="eyebrow mb-2">{time}</p>
                <h3 className="mb-3 font-serif text-2xl font-semibold text-blue-800">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <CtaActions variant="onLight" />
          </div>
        </div>
      </section>

      <section className="bg-blue-900 py-20 text-white">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <p className="eyebrow mb-4 !text-gold-300">Market snapshot</p>
            <h2 className="mb-4 text-3xl font-semibold md:text-5xl">
              Las Vegas valley market, November 2026, applied to your ZIP
            </h2>
            <div className="gold-rule mb-8" />
            <HeadingPhoto
              path="/"
              level="h2"
              photo={photos.sellers}
              className="mx-auto max-w-4xl"
            />
            <p className="text-slate-300">
              Las Vegas valley, {stats.lasVegas.period} · Source:{" "}
              {stats.lasVegas.source}
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
            {[
              {
                value: stats.lasVegas.medianPriceFormatted,
                label: "Median Single-Family Price",
                sub: stats.lasVegas.priceChange,
              },
              {
                value: stats.lasVegas.soldWithin60DaysPct + "%",
                label: "Homes Sold Within 60 Days",
                sub: "",
              },
              {
                value:
                  stats.lasVegas.singleFamilyForSale.toLocaleString("en-US"),
                label: "Single-Family Homes for Sale",
                sub: stats.lasVegas.singleFamilyForSaleChange,
              },
              {
                value: stats.lasVegas.monthsSupply,
                label: "Months of Supply",
                sub: stats.lasVegas.monthsSupplyYearAgo,
              },
            ].map(({ value, label, sub }) => (
              <div
                key={label}
                className="border-t border-gold-400/50 pt-4 text-center"
              >
                <div className="mb-1 font-serif text-5xl text-gold-300 tabular-nums">
                  {value}
                </div>
                <div className="text-sm uppercase tracking-wider text-slate-300">
                  {label}
                </div>
                {sub && (
                  <div className="mt-1 text-xs text-green-400 tabular-nums">
                    {sub}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/market-report"
              className="inline-block bg-gold-400 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-blue-950 transition-colors hover:bg-gold-300"
            >
              Full Las Vegas Market Report
            </Link>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-24 text-white md:py-32">
        <Image
          src={gitBackupUrl(photos.golfEstates.src)}
          alt={photos.golfEstates.alt}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-blue-950/70" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <p className="eyebrow mb-4 !text-gold-300">
            Luxury and golf communities
          </p>
          <h2 className="mx-auto mb-6 max-w-3xl text-4xl font-semibold md:text-6xl">
            Estates, guard-gated enclaves, and golf-course addresses
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/85">
            The Ridges, Southern Highlands, Red Rock Country Club, and Lake Las
            Vegas, toured with the context to compare them honestly.
          </p>
          <Link
            href="/luxury-homes"
            className="inline-block border border-gold-300 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-gold-300 transition-colors hover:bg-gold-300 hover:text-blue-950"
          >
            Explore luxury homes
          </Link>
        </div>
      </section>

      <RealScoutListings />
      <WhyChooseUs />
      <LeftoverBand path="/" />
      <ReviewsSection showHeading={false} />
      <SupportFaqs path="/" />
      <LeftoverBand path="/" slot={1} />
    </main>
  );
}
