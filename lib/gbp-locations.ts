/**
 * Google Business Profile account export (24 locations), as supplied by Dr. Duffy.
 *
 * `fid` is the identifier in the business.google.com management URL
 * (`business.google.com/n/<id>/profile?fid=<fid>`). Those URLs are private
 * dashboards, not public pages. Whether `fid` equals the public Maps `cid`
 * (https://www.google.com/maps?cid=<fid>) is UNVERIFIED: a static fetch
 * returned a generic JS-rendered page. Until one link is spot-checked in a
 * browser, `GBP_CID_LINKS_VERIFIED` stays false and no GBP URL is emitted into
 * JSON-LD `sameAs`.
 */

export type GbpStatus = "verified" | "verification-required";

export interface GbpLocation {
  storeCode: string;
  name: string;
  street: string;
  city: string;
  state: "NV";
  zip: string;
  status: GbpStatus;
  /** Absent for the unverified Mesquite profile. */
  fid?: string;
}

export const GBP_CID_LINKS_VERIFIED = false;

export const gbpLocations: readonly GbpLocation[] = [
  {
    storeCode: "Sunset",
    name: "Affordable Homes Las Vegas",
    street: "8850 W. Sunset, Suite 200",
    city: "Las Vegas",
    state: "NV",
    zip: "89148",
    status: "verified",
    fid: "6078110180632901261",
  },
  {
    storeCode: "Arroyo",
    name: "Arroyo at Skyeview",
    street: "8912 Vanhoy Creek St",
    city: "Las Vegas",
    state: "NV",
    zip: "89166",
    status: "verified",
    fid: "15638781988167291631",
  },
  {
    storeCode: "Centennial Hills",
    name: "Centennial Hills Real Estate | Homes by Dr. Jan Duffy",
    street: "1490 Center Crossing Rd",
    city: "Las Vegas",
    state: "NV",
    zip: "89144",
    status: "verified",
    fid: "50453172501295519",
  },
  {
    storeCode: "Craig Ranch Homes",
    name: "Craig Ranch Homes",
    street: "851 W Lone Mountain Rd, Suite 103",
    city: "North Las Vegas",
    state: "NV",
    zip: "89032",
    status: "verified",
    fid: "11251379621036720",
  },
  {
    storeCode: "Del Webb North Ranch",
    name: "Del Webb North Ranch 55+ Real Estate | Homes by Dr. Jan Duffy",
    street: "2290 Beauty Vista Avenue",
    city: "North Las Vegas",
    state: "NV",
    zip: "89086",
    status: "verified",
    fid: "3089814409092988725",
  },
  {
    storeCode: "Henderson",
    name: "Henderson MacDonald Highlands Real Estate | Homes by Dr. Jan Duffy",
    street: "3185 St Rose Pkwy, Suite 101",
    city: "Henderson",
    state: "NV",
    zip: "89052",
    status: "verified",
    fid: "4729747556945323340",
  },
  {
    storeCode: "Heritage Stonebridge",
    name: "Heritage Stonebridge",
    street: "930 Silverfir Ct, Suite B",
    city: "Las Vegas",
    state: "NV",
    zip: "89138",
    status: "verified",
    fid: "2757819091577376149",
  },
  {
    storeCode: "Homestead West",
    name: "Homestead West",
    street: "5592 Dapple Gray Rd",
    city: "Las Vegas",
    state: "NV",
    zip: "89149",
    status: "verified",
    fid: "8625128442109670736",
  },
  {
    storeCode: "Downtown Las Vegas Condos and Homes",
    name: "Las Vegas Arts District Condos",
    street: "921 South Main Street",
    city: "Las Vegas",
    state: "NV",
    zip: "89101",
    status: "verified",
    fid: "18119447659217139859",
  },
  {
    storeCode: "Sahara",
    name: "Las Vegas Strip Highrises",
    street: "7475 West Sahara Avenue, Suite 100",
    city: "Las Vegas",
    state: "NV",
    zip: "89117",
    status: "verified",
    fid: "5821058980172618184",
  },
  {
    storeCode: "Maravilla",
    name: "Maravilla Homes | Homes by Dr. Jan Duffy",
    street: "5135 W Washburn Rd, Suite 201",
    city: "North Las Vegas",
    state: "NV",
    zip: "89031",
    status: "verified",
    fid: "6791993100914000023",
  },
  {
    storeCode: "11628667956476730857",
    name: "Mesquite Estates Homes by Dr. Jan Duffy",
    street: "1155 W Pioneer Blvd, Suite 104 D",
    city: "Mesquite",
    state: "NV",
    zip: "89027",
    status: "verification-required",
  },
  {
    storeCode: "Open House Market Place",
    name: "Open House Marketplace",
    street: "760 Windover Ct",
    city: "Las Vegas",
    state: "NV",
    zip: "89138",
    status: "verified",
    fid: "10510033543364017077",
  },
  {
    storeCode: "Palms Place",
    name: "Palms Place Condos",
    street: "3651 S Lindell Rd, Suite D",
    city: "Las Vegas",
    state: "NV",
    zip: "89103",
    status: "verified",
    fid: "10012133440669720107",
  },
  {
    storeCode: "Probate Real Estate Sales",
    name: "Probate Real Estate Sales - Dr. Jan Duffy",
    street: "400 S 4th St, Suite 250 B",
    city: "Las Vegas",
    state: "NV",
    zip: "89101",
    status: "verified",
    fid: "14583596581037641901",
  },
  {
    storeCode: "Providence",
    name: "Providence Real Estate",
    street: "7181 N Hualapai Way, #135",
    city: "Las Vegas",
    state: "NV",
    zip: "89166",
    status: "verified",
    fid: "15889515902907998383",
  },
  {
    storeCode: "Rhodes Ranch Las Vegas",
    name: "Rhodes Ranch Las Vegas",
    street: "7272 S El Capitan Way",
    city: "Las Vegas",
    state: "NV",
    zip: "89148",
    status: "verified",
    fid: "12879047321223658624",
  },
  {
    storeCode: "Silverstone Ranch",
    name: "Silverstone Ranch",
    street: "8721 Deering Bay Dr",
    city: "Las Vegas",
    state: "NV",
    zip: "89131",
    status: "verified",
    fid: "9869817095654897148",
  },
  {
    storeCode: "SkyeCanyon",
    name: "Skye Canyon Real Estate | Homes by Dr. Jan Duffy",
    street: "10111 W Skye Canyon Park Dr",
    city: "Las Vegas",
    state: "NV",
    zip: "89166",
    status: "verified",
    fid: "7552908939217639766",
  },
  {
    storeCode: "Skye Summit",
    name: "Skye Summit",
    street: "11411 Southern Highlands Pkwy, #300",
    city: "Las Vegas",
    state: "NV",
    zip: "89141",
    status: "verified",
    fid: "8533106977276599782",
  },
  {
    storeCode: "Spanish Trail",
    name: "Spanish Trail",
    street: "5050 Spanish Trail Ln",
    city: "Las Vegas",
    state: "NV",
    zip: "89113",
    status: "verified",
    fid: "18411944545015209359",
  },
  {
    storeCode: "Summerlin",
    name: "Summerlin Real Estate",
    street: "10777 West Twain Avenue, #333",
    city: "Las Vegas",
    state: "NV",
    zip: "89135",
    status: "verified",
    fid: "14664415685960018187",
  },
  {
    storeCode: "Summerlin 55+",
    name: "Sun City Summerlin 55+ Real Estate",
    street: "9406 Del Webb Boulevard",
    city: "Las Vegas",
    state: "NV",
    zip: "89134",
    status: "verified",
    fid: "8590508489507020882",
  },
  {
    storeCode: "The Vistas",
    name: "The Vistas Summerlin | Homes by Dr Jan Duffy",
    street: "11312 Parkside Way",
    city: "Las Vegas",
    state: "NV",
    zip: "89138",
    status: "verified",
    fid: "16882990517579948370",
  },
];

/** Public Maps URL for a location, or undefined until the fid→cid mapping is verified. */
export function gbpPublicMapsUrl(location: GbpLocation): string | undefined {
  if (!GBP_CID_LINKS_VERIFIED || !location.fid) return undefined;
  return `https://www.google.com/maps?cid=${location.fid}`;
}

/**
 * GBP-to-website pairing from the Dec 3 2026 audit (supplied by Dr. Duffy).
 * One canonical domain per pin; any other domain claiming the same NAP is a
 * duplicate to consolidate (see lib/domain-network.ts). Phones are the
 * per-location lines named in that audit, not the repo-wide (702) 500-1955.
 */
export interface GbpLocationSite {
  /** Canonical website for the pin (bare hostname, no www). */
  domain?: string;
  /** Per-location phone as displayed, e.g. "(702) 903-1952". */
  phone?: string;
  /** Open problems, so nothing is silently "fixed" in schema alone. */
  issues: readonly string[];
}

export const gbpLocationSites: Readonly<Record<string, GbpLocationSite>> = {
  "Summerlin 55+": {
    domain: "lasvegas55plushomes.com",
    issues: [
      "Site pairs the 9406 Del Webb Blvd pin with Homes@HeyBerkshire.com and (702) 500-1955; needs its own email and the GBP phone.",
      "heyberkshire.com shows 9406 W Lake Mead Blvd, Suite 100 (same ZIP, different street): keep the two entities separate.",
    ],
  },
  "Centennial Hills": {
    domain: "centennialhillshomesforsale.com",
    phone: "(702) 903-1952",
    issues: [
      "drjanduffyreviews.com also prints 1490 Center Crossing Rd with (702) 500-1955; remove the pin address there.",
    ],
  },
  "Open House Market Place": {
    domain: "openhousemarketplace.com",
    phone: "(702) 200-3422",
    issues: [
      "openhouseupdate.com repeats the same name, 760 Windover Ct and phone; 301 into openhousemarketplace.com.",
    ],
  },
  "Heritage Stonebridge": {
    domain: "heritagestonebridge.com",
    phone: "(702) 789-6561",
    issues: [
      "heritageatstonebridgehomes.com is indexed with a Crossbridge Dr header and 930 Silverfir Ct body; 301 into heritagestonebridge.com.",
    ],
  },
  Maravilla: {
    domain: "maravillahomesforsale.com",
    phone: "(702) 500-1953",
    issues: [
      "/contact says 'in real estate since 1983'; /about says 'licensed since 2008 · 35 years in Las Vegas'. Standardize to bio-facts.",
      "Full NAP block repeats 4+ times in body copy; keep one footer/schema block.",
    ],
  },
  "11628667956476730857": {
    domain: "mesquiteestates.com",
    phone: "(702) 718-2228",
    issues: [
      "GBP is 'Verification required'; Google ignores local-pack signals until it is verified (owner action in Google Business Profile).",
      "/Contact_us drops 'Suite 104-D' and shows Henderson MLS listings on a Mesquite page.",
    ],
  },
  Summerlin: {
    issues: [
      "No dedicated domain: resolves through the placeholder summerlin-real-estate.localo.site. Needs a custom domain (owner decision).",
    ],
  },
};

export function findGbpLocation(storeCode: string): GbpLocation | undefined {
  return gbpLocations.find((l) => l.storeCode === storeCode);
}

/** Location whose canonical domain matches this hostname (www and port ignored). */
export function findGbpLocationForHost(
  hostname: string,
): GbpLocation | undefined {
  const host = hostname
    .replace(/^www\./i, "")
    .split(":")[0]
    .toLowerCase();
  const entry = Object.entries(gbpLocationSites).find(
    ([, site]) => site.domain === host,
  );
  return entry ? findGbpLocation(entry[0]) : undefined;
}
