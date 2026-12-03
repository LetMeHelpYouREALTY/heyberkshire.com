import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { bioFacts } from "@/lib/bio-facts";
import { domainNetwork, getLiveRedirectTarget } from "@/lib/domain-network";
import { entityIds, HUB_ORIGIN, personSameAs } from "@/lib/entity";
import {
  buildEntityGraph,
  buildLocationNode,
  buildSiteNodes,
} from "@/lib/entity-schema";
import {
  gbpLocations,
  gbpLocationSites,
  findGbpLocation,
} from "@/lib/gbp-locations";

const root = join(__dirname, "..");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

const copyFiles = [
  ...sourceFiles(join(root, "app")),
  ...sourceFiles(join(root, "components")),
  ...sourceFiles(join(root, "lib")),
].filter((f) => !f.endsWith("gbp-locations.ts"));

describe("entity graph", () => {
  it("is identical for every host and anchored on the hub", () => {
    const a = JSON.stringify(buildEntityGraph());
    expect(JSON.stringify(buildSiteNodes("heyberkshire.com").slice(0, 3))).toBe(
      a,
    );
    expect(
      JSON.stringify(buildSiteNodes("mesquiteestates.com").slice(0, 3)),
    ).toBe(a);
    for (const id of Object.values(entityIds)) {
      expect(id.startsWith(`${HUB_ORIGIN}/#`)).toBe(true);
    }
  });

  it("carries the canonical license, start year and sameAs profiles", () => {
    const [person, agent] = buildEntityGraph();
    expect(JSON.stringify(person)).toContain(bioFacts.license.number);
    expect(agent.foundingDate).toBe("2008");
    expect(person.sameAs).toEqual(personSameAs());
    expect(agent.sameAs).toEqual(personSameAs());
    expect(personSameAs().some((u) => u.includes("realtor.com"))).toBe(true);
    expect(personSameAs().some((u) => u.includes("bhhs"))).toBe(true);
    expect(personSameAs()).toContain(
      "https://www.zillow.com/profile/DrJanDuffy",
    );
  });

  it("links location branches to the hub organization", () => {
    const location = findGbpLocation("Centennial Hills");
    expect(location).toBeDefined();
    const node = buildLocationNode(
      location!,
      "https://www.centennialhillshomesforsale.com",
    );
    expect(node.parentOrganization).toEqual({ "@id": entityIds.organization });
    expect(node.telephone).toBe("+17029031952");
  });

  it("never emits unverified GBP links", () => {
    for (const node of buildSiteNodes("centennialhillshomesforsale.com")) {
      expect(JSON.stringify(node)).not.toContain("maps?cid=");
    }
  });
});

describe("domain network", () => {
  it("keeps one domain per GBP pin and the 24-pin export intact", () => {
    expect(gbpLocations).toHaveLength(24);
    const domains = Object.values(gbpLocationSites)
      .map((s) => s.domain)
      .filter(Boolean);
    expect(new Set(domains).size).toBe(domains.length);
  });

  it("redirects never point at another redirect or a GBP duplicate", () => {
    const redirecting = new Set(
      domainNetwork
        .filter((e) => e.role.startsWith("redirect"))
        .map((e) => e.domain),
    );
    for (const entry of domainNetwork.filter((e) =>
      e.role.startsWith("redirect"),
    )) {
      const host = new URL(entry.target!).hostname.replace(/^www\./, "");
      expect(redirecting.has(host)).toBe(false);
      expect(host).not.toBe(entry.domain);
    }
  });

  it("only enforces approved redirects", () => {
    expect(getLiveRedirectTarget("www.openhouseupdate.com")).toBe(
      "https://www.openhousemarketplace.com/",
    );
    expect(getLiveRedirectTarget("searchforlasvegashomes.com")).toBeUndefined();
    expect(getLiveRedirectTarget("heyberkshire.com")).toBeUndefined();
  });
});

describe("bio facts do not drift", () => {
  const ignored = ["gbp-locations.ts", "domain-network.ts", "bio-facts.ts"];
  const files = copyFiles.filter((f) => !ignored.some((n) => f.endsWith(n)));

  it("uses a single license number", () => {
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const m of text.matchAll(/S\.0\d{6}(?:\.LLC)?/g)) {
        expect(m[0], file).toMatch(/^S\.0197614/);
      }
    }
  });

  it("states one start year and one volume figure", () => {
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(
        /(licensed|real estate) since (?!2008)\d{4}/i,
      );
      for (const m of text.matchAll(
        /\$(\d+)M\+ in (?:Dr\. Duffy )?(?:Group )?career/gi,
      )) {
        expect(m[1], file).toBe("127");
      }
    }
  });

  it("never names the agent Janet", () => {
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/Dr\.? Janet/i);
    }
  });
});
