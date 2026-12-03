/**
 * JSON-LD builders for the unified entity graph.
 *
 * `buildEntityGraph()` takes no arguments on purpose: the output is byte
 * identical on every domain. Per-site and per-location nodes only add
 * `parentOrganization` / `isPartOf` links back to the hub `@id`s.
 */

import { bioFacts, careerVolumeLine, experienceLine } from "./bio-facts";
import {
  brokerageOffice,
  businessHours,
  ctaPhone,
  geo,
  nap,
  resolveSiteUrl,
} from "./contact";
import {
  ENTITY_IMAGE_URL,
  HUB_ORIGIN,
  entityIds,
  personSameAs,
} from "./entity";
import {
  findGbpLocationForHost,
  gbpLocationSites,
  gbpPublicMapsUrl,
  type GbpLocation,
} from "./gbp-locations";
import { businessInfo } from "./gbp-schema";

type JsonLdNode = Record<string, unknown>;

const dayOrder = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function postalAddress(parts: {
  street: string;
  city: string;
  state: string;
  zip: string;
}): JsonLdNode {
  return {
    "@type": "PostalAddress",
    streetAddress: parts.street,
    addressLocality: parts.city,
    addressRegion: parts.state,
    postalCode: parts.zip,
    addressCountry: "US",
  };
}

function openingHours(): JsonLdNode[] {
  return businessHours
    .filter((h) => h.opens && h.closes)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.opens,
      closes: h.closes,
    }))
    .sort(
      (a, b) =>
        dayOrder.indexOf(a.dayOfWeek as (typeof dayOrder)[number]) -
        dayOrder.indexOf(b.dayOfWeek as (typeof dayOrder)[number]),
    );
}

function telFromDisplay(display: string): string {
  return `+1${display.replace(/\D/g, "")}`;
}

export function buildPersonNode(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": entityIds.person,
    name: bioFacts.shortName,
    givenName: bioFacts.givenName,
    familyName: bioFacts.familyName,
    honorificPrefix: bioFacts.honorificPrefix,
    jobTitle: bioFacts.jobTitle,
    description: `${experienceLine}. ${careerVolumeLine}.`,
    url: HUB_ORIGIN,
    image: ENTITY_IMAGE_URL,
    email: nap.email,
    telephone: ctaPhone.tel,
    worksFor: { "@id": entityIds.organization },
    memberOf: { "@id": entityIds.brokerage },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Real Estate License",
      identifier: bioFacts.license.number,
      recognizedBy: {
        "@type": "Organization",
        name: bioFacts.license.issuer,
      },
      validIn: { "@type": "State", name: "Nevada" },
    },
    knowsAbout: [...businessInfo.knowsAbout],
    sameAs: personSameAs(),
  };
}

export function buildAgentNode(): JsonLdNode {
  return {
    "@type": "RealEstateAgent",
    "@id": entityIds.organization,
    name: businessInfo.name,
    alternateName: [bioFacts.displayName, "HeyBerkshire"],
    url: HUB_ORIGIN,
    logo: ENTITY_IMAGE_URL,
    image: ENTITY_IMAGE_URL,
    description: `${experienceLine}. ${careerVolumeLine}.`,
    foundingDate: String(bioFacts.careerStartYear),
    telephone: ctaPhone.tel,
    email: nap.email,
    priceRange: businessInfo.priceRange,
    address: postalAddress({
      street: nap.street,
      city: nap.city,
      state: nap.state,
      zip: nap.zip,
    }),
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    openingHoursSpecification: openingHours(),
    areaServed: businessInfo.serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Real Estate Services",
      itemListElement: businessInfo.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
    employee: { "@id": entityIds.person },
    founder: { "@id": entityIds.person },
    parentOrganization: { "@id": entityIds.brokerage },
    sameAs: personSameAs(),
  };
}

export function buildBrokerageNode(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": entityIds.brokerage,
    name: bioFacts.brokerage.name,
    url: "https://www.bhhsnv.com",
    address: postalAddress(brokerageOffice),
    parentOrganization: {
      "@type": "Organization",
      name: bioFacts.brokerage.brandName,
      url: "https://www.bhhs.com",
      sameAs: [
        "https://en.wikipedia.org/wiki/Berkshire_Hathaway_HomeServices",
        "https://www.linkedin.com/company/berkshire-hathaway-homeservices/",
      ],
    },
  };
}

/** Identical on every domain. */
export function buildEntityGraph(): JsonLdNode[] {
  return [buildPersonNode(), buildAgentNode(), buildBrokerageNode()];
}

export function buildLocationNode(
  location: GbpLocation,
  siteUrl: string,
): JsonLdNode {
  const origin = siteUrl.replace(/\/$/, "");
  const site = gbpLocationSites[location.storeCode];
  const mapsUrl = gbpPublicMapsUrl(location);
  return {
    "@type": "RealEstateAgent",
    "@id": `${origin}/#location`,
    name: location.name,
    url: origin,
    image: ENTITY_IMAGE_URL,
    ...(site?.phone ? { telephone: telFromDisplay(site.phone) } : {}),
    address: postalAddress({
      street: location.street,
      city: location.city,
      state: location.state,
      zip: location.zip,
    }),
    parentOrganization: { "@id": entityIds.organization },
    branchOf: { "@id": entityIds.organization },
    employee: { "@id": entityIds.person },
    sameAs: [HUB_ORIGIN, ...(mapsUrl ? [mapsUrl] : [])],
  };
}

/** Entity nodes for a request host: shared graph plus the pin's branch node, if any. */
export function buildSiteNodes(hostname: string): JsonLdNode[] {
  const location = findGbpLocationForHost(hostname);
  return [
    ...buildEntityGraph(),
    ...(location
      ? [buildLocationNode(location, resolveSiteUrl(hostname))]
      : []),
  ];
}
