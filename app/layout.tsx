import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { getDomainConfig, isKnownHost } from "@/lib/domain-config";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import SkipLink from "@/components/shared/SkipLink";
import SchemaScript from "@/components/SchemaScript";
import AIChatWidget from "@/components/chat/AIChatWidget";
import MobileStickyCTA from "@/components/layouts/MobileStickyCTA";
import InnerPageChrome from "@/components/layouts/InnerPageChrome";
import { absoluteUrl } from "@/lib/seo";
import { photos } from "@/lib/media";
import { generateWebSiteSchema, combineSchemas } from "@/lib/schema";
import { buildSiteNodes } from "@/lib/entity-schema";
import { realscout, nap, resolveSiteUrl } from "@/lib/contact";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

export async function generateMetadata(): Promise<Metadata> {
  const domain = (await headers()).get("x-domain") || "";
  const pathname = (await headers()).get("x-pathname") || "/";
  const config = getDomainConfig(domain);
  const title = `${config.neighborhood} Real Estate | Dr. Jan Duffy, REALTOR®`;
  const siteUrl = resolveSiteUrl(domain);
  const canonical = absoluteUrl(pathname, domain);
  const hostKnown = isKnownHost(domain);
  return {
    metadataBase: new URL(siteUrl),
    title,
    description: config.description,
    keywords: config.keywords,
    authors: [{ name: nap.shortName }],
    creator: nap.shortName,
    robots: hostKnown
      ? { index: true, follow: true }
      : { index: false, follow: false },
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      locale: "en_US",
      siteName: "Dr. Jan Duffy, REALTOR®",
      images: [
        { url: absoluteUrl(photos.homeHero.src), alt: photos.homeHero.alt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [absoluteUrl(photos.homeHero.src)],
    },
    icons: {
      icon: [{ url: "/favicon.png", type: "image/png", sizes: "192x192" }],
      apple: [{ url: "/favicon.png", sizes: "192x192" }],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const domain = (await headers()).get("x-domain") || "";
  const siteUrl = resolveSiteUrl(domain);
  const siteSchemas = combineSchemas(
    ...buildSiteNodes(domain),
    generateWebSiteSchema(siteUrl),
  );

  return (
    <html lang="en" className={`${GeistSans.className} ${display.variable}`}>
      <head>
        <link rel="preconnect" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://www.realscout.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link
          rel="stylesheet"
          href="https://assets.calendly.com/assets/external/widget.css"
        />
      </head>
      <body className="bg-white text-slate-900 antialiased pb-16 md:pb-0">
        <SkipLink />
        <SchemaScript schema={siteSchemas} id="site-schema" />
        <Navbar />
        <InnerPageChrome>{children}</InnerPageChrome>
        <Footer />
        <MobileStickyCTA />
        <AIChatWidget />
        <Analytics />
        {/* GA4 used to be added by the ga4-injector Cloudflare Worker, which
            never runs because the domain is DNS-only to Vercel. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BXTZ077LFQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BXTZ077LFQ');
          `}
        </Script>
        <Script
          src={realscout.scriptSrc}
          type="module"
          strategy="afterInteractive"
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
        <Script id="widget-tracker" strategy="afterInteractive">{`
          (function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
          {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
          (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
          e.parentNode.insertBefore(t,e);})
          (window,"https://widgetbe.com/agent",document,"widgetTracker");
          window.widgetTracker("create","WT-XQHVYQWW");
          window.widgetTracker("send","pageview");
        `}</Script>
      </body>
    </html>
  );
}
