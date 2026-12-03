/**
 * Single source of truth for Dr. Jan Duffy's biographical facts.
 *
 * Leaf module (no imports) so every other module, including contact.ts,
 * site-config.ts, entity.ts and the JSON-LD generators, can depend on it.
 * Change a fact here and nowhere else. tests/entity-consistency.test.ts fails
 * if copy elsewhere in the repo drifts from these values.
 */

export const bioFacts = {
  /** Always "Jan". Never "Janet". */
  givenName: "Jan",
  familyName: "Duffy",
  honorificPrefix: "Dr.",
  shortName: "Dr. Jan Duffy",
  displayName: "Dr. Jan Duffy, REALTOR®",
  jobTitle: "REALTOR®",

  license: {
    number: "S.0197614.LLC",
    state: "NV",
    issuer: "Nevada Real Estate Division",
  },

  /** Year Dr. Duffy was first licensed and joined BHHS Nevada Properties. */
  careerStartYear: 2008,
  brokerageJoinedLabel: "September 2008",
  /** Years living and working in the Las Vegas market (distinct from license year). */
  lasVegasYears: 35,

  career: {
    volumeDisplay: "$127M+",
    volumeUsd: 127_000_000,
    transactionsDisplay: "500+",
    transactionsClosed: 500,
    /** The volume and count are the Dr. Duffy Group's career totals, not a solo figure. */
    attribution: "Dr. Duffy Group career sales",
  },

  brokerage: {
    name: "Berkshire Hathaway HomeServices Nevada Properties",
    brandName: "Berkshire Hathaway HomeServices",
  },
} as const;

/** "Licensed since 2008 · 35 years in Las Vegas" */
export const experienceLine = `Licensed since ${bioFacts.careerStartYear} · ${bioFacts.lasVegasYears} years in Las Vegas`;

/** "$127M+ in Dr. Duffy Group career sales" */
export const careerVolumeLine = `${bioFacts.career.volumeDisplay} in ${bioFacts.career.attribution}`;

export function yearsLicensed(now: Date = new Date()): number {
  return now.getFullYear() - bioFacts.careerStartYear;
}
