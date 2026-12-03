/**
 * Canonical entity identity for the whole domain network.
 *
 * Every domain emits the same Person, RealEstateAgent ("organization") and
 * brokerage nodes. They are anchored on drjanduffy.com so `@id` values are
 * identical everywhere. Bio facts live in ./bio-facts, NAP in ./contact.
 */

import { HEYBERKSHIRE_CANONICAL, socialProfiles } from "./contact";

/** drjanduffy.com redirects the apex to www (verified Dec 3 2026). */
export const HUB_ORIGIN = "https://www.drjanduffy.com";

export const entityIds = {
  person: `${HUB_ORIGIN}/#person`,
  /** The RealEstateAgent practice. Location nodes point here as parent. */
  organization: `${HUB_ORIGIN}/#organization`,
  brokerage: `${HUB_ORIGIN}/#brokerage`,
} as const;

/** Same absolute image on every domain so the entity nodes stay identical. */
export const ENTITY_IMAGE_URL = `${HEYBERKSHIRE_CANONICAL}/images/dr-jan-duffy.jpg`;

export const REALTOR_COM_PROFILE_URL =
  "https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1";

export const BHHS_PROFILE_URL =
  "https://www.bhhs.com/arizona-properties-california-properties-and-nevada-properties-nv301/las-vegas/dr-jan-duffy/cid-3042332";

export const BHHS_NEVADA_PROFILE_URL =
  "https://www.bhhsnv.com/real-estate-agent/4986/a1-dr-jan-duffy";

/**
 * UNKNOWN: Dr. Duffy's Zillow agent profile URL is not in the repo and could
 * not be confirmed by search. Set it here and it is emitted everywhere.
 */
export const ZILLOW_PROFILE_URL: string | undefined = undefined;

/** Profiles of the person, in a stable order. Falsy entries are dropped. */
export function personSameAs(): string[] {
  return [
    REALTOR_COM_PROFILE_URL,
    ZILLOW_PROFILE_URL,
    BHHS_PROFILE_URL,
    BHHS_NEVADA_PROFILE_URL,
    socialProfiles.linkedin,
    socialProfiles.facebook,
    socialProfiles.instagram,
    socialProfiles.youtube,
  ].filter((url): url is string => Boolean(url));
}
