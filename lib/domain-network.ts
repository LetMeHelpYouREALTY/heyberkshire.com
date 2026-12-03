/**
 * Domain network registry: which domains are hubs, which pair 1-to-1 with a
 * Google Business Profile, and which are consolidated with a 301.
 *
 * Only `redirect-live` entries are enforced (middleware.ts and
 * scripts/generate-domain-redirects.mjs). `redirect-proposed` and `review`
 * entries are recommendations awaiting Dr. Duffy's sign-off: there is no
 * traffic, ranking or revenue data in this repo, so "top-performing" cannot be
 * decided here. Verified live Dec 3 2026: the repo lists 36 domains in
 * lib/domain-config.ts, not 135+.
 */

import { gbpLocationSites } from "./gbp-locations";

export type DomainRole =
  | "hub"
  | "retained"
  | "gbp-site"
  | "redirect-live"
  | "redirect-proposed"
  | "review";

export interface DomainNetworkEntry {
  /** Bare hostname, no www. */
  domain: string;
  role: DomainRole;
  /** Absolute URL; required for the two redirect roles. */
  target?: string;
  reason: string;
}

const gbpSiteEntries: DomainNetworkEntry[] = Object.entries(gbpLocationSites)
  .filter(([, site]) => Boolean(site.domain))
  .map(([storeCode, site]) => ({
    domain: site.domain as string,
    role: "gbp-site" as const,
    reason: `Canonical website for GBP pin "${storeCode}" (1 pin : 1 domain).`,
  }));

export const domainNetwork: readonly DomainNetworkEntry[] = [
  {
    domain: "drjanduffy.com",
    role: "hub",
    reason:
      "Entity hub: all Person / RealEstateAgent @ids anchor here. Today it is a small bio site and 308s service paths to justcalldrjan.com.",
  },
  {
    domain: "nevadarealestatemarket.com",
    role: "hub",
    reason:
      "Buyer and market-data hub. Verified live pages include /buyers, /neighborhoods/*, /55-plus-communities/*, /listings, /luxury-homes, /market-report.",
  },
  {
    domain: "probaterealestatesales.com",
    role: "retained",
    reason:
      "High-intent niche site with its own GBP (Probate Real Estate Sales).",
  },
  {
    domain: "heyberkshire.com",
    role: "retained",
    reason:
      "Brokerage-brand site (this repo). Must not share an address with any 55+ or neighborhood pin.",
  },
  {
    domain: "justcalldrjan.com",
    role: "retained",
    reason:
      "Current destination of drjanduffy.com service-path redirects; do not redirect it without re-pointing those.",
  },
  ...gbpSiteEntries,
  {
    domain: "openhouseupdate.com",
    role: "redirect-live",
    target: "https://www.openhousemarketplace.com/",
    reason:
      "Prints the same name, 760 Windover Ct and (702) 200-3422 as the Open House Marketplace pin; splits GBP website association.",
  },
  {
    domain: "heritageatstonebridgehomes.com",
    role: "redirect-live",
    target: "https://heritagestonebridge.com/",
    reason:
      "Second domain for the Heritage Stonebridge pin (930 Silverfir Ct); header shows Crossbridge Dr.",
  },
  {
    domain: "drjanetduffy.com",
    role: "redirect-live",
    target: "https://www.drjanduffy.com/",
    reason:
      'Misspelled name ("Janet") live as a Dr. Janet Duffy site; the agent is Dr. Jan Duffy.',
  },
  {
    domain: "searchforlasvegashomes.com",
    role: "redirect-proposed",
    target: "https://www.nevadarealestatemarket.com/listings",
    reason:
      "Generic home-search domain overlapping the market hub; no GBP pin.",
  },
  {
    domain: "lasvegashomeexpert.com",
    role: "redirect-proposed",
    target: "https://www.nevadarealestatemarket.com/",
    reason: "Generic brand-less domain overlapping the market hub; no GBP pin.",
  },
  {
    domain: "searchforhomesinhenderson.com",
    role: "redirect-proposed",
    target: "https://www.nevadarealestatemarket.com/neighborhoods/henderson",
    reason:
      "Henderson search page; the hub has /neighborhoods/henderson (200).",
  },
  {
    domain: "goodtoknowrealtor.com",
    role: "redirect-proposed",
    target: "https://www.drjanduffy.com/",
    reason: "Personal-brand domain with no GBP pin; fold into the entity hub.",
  },
  {
    domain: "askdrjanduffy.com",
    role: "redirect-proposed",
    target: "https://www.drjanduffy.com/",
    reason:
      "Personal-brand domain behind a Cloudflare challenge (content not inspected); fold into the entity hub.",
  },
  {
    domain: "drjanduffyreviews.com",
    role: "review",
    reason:
      "Prints the Centennial Hills pin address (1490 Center Crossing Rd) with a different phone. Remove the pin NAP or consolidate; do not leave two sites on one pin.",
  },
  {
    domain: "openhouseupdates.com",
    role: "review",
    reason:
      "Henderson open-house site (not the same domain as openhouseupdate.com). Retain as a niche or fold into openhousemarketplace.com.",
  },
];

const byDomain = new Map(domainNetwork.map((e) => [e.domain, e]));

export function normalizeNetworkHost(hostname: string): string {
  return hostname
    .replace(/^www\./i, "")
    .split(":")[0]
    .toLowerCase();
}

export function getNetworkEntry(
  hostname: string,
): DomainNetworkEntry | undefined {
  return byDomain.get(normalizeNetworkHost(hostname));
}

/** Absolute 301 destination for an enforced redirect, otherwise undefined. */
export function getLiveRedirectTarget(hostname: string): string | undefined {
  const entry = getNetworkEntry(hostname);
  return entry?.role === "redirect-live" ? entry.target : undefined;
}

export function entriesByRole(role: DomainRole): DomainNetworkEntry[] {
  return domainNetwork.filter((e) => e.role === role);
}
