import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { nap } from "@/lib/contact";
import { identityVisibility } from "@/lib/site-config";

const ROOT = process.cwd();
const FOOTER = "components/layouts/Footer.tsx";

/** Canonical stores and JSON-LD builders. Visible page copy is not allowed here. */
const ALLOWED_FILES = new Set([
  FOOTER,
  "lib/contact.ts",
  "lib/bio-facts.ts",
  "lib/site-config.ts",
  "lib/schema.ts",
  "lib/entity.ts",
  "lib/entity-schema.ts",
  "lib/gbp-schema.ts",
  "lib/gbp-locations.ts",
]);

const FORBIDDEN = [
  nap.license,
  "9406 W Lake Mead",
  "Berkshire Hathaway HomeServices Nevada",
];

/** Schema property lines may keep the canonical strings for JSON-LD. */
const SCHEMA_LINE =
  /^\s*(name|worksFor|streetAddress|postalCode|credentialNumber)\s*:/;

function walk(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      walk(path, acc);
    } else if (entry.endsWith(".ts") || entry.endsWith(".tsx")) {
      acc.push(path);
    }
  }
  return acc;
}

describe("identityVisibility", () => {
  it("keeps license, address, and brokerage name set to the footer", () => {
    expect(identityVisibility).toEqual({
      licenseNumber: "footer",
      officeAddress: "footer",
      brokerageLegalName: "footer",
    });
  });

  it("prints all three only in the footer", () => {
    const footer = readFileSync(join(ROOT, FOOTER), "utf8");
    expect(footer).toContain("nap.street");
    expect(footer).toContain(nap.license);
    expect(footer).toContain(
      "Berkshire Hathaway HomeServices Nevada Properties",
    );

    const files = [
      ...walk(join(ROOT, "app")),
      ...walk(join(ROOT, "components")),
      ...walk(join(ROOT, "lib")),
    ];

    const hits: string[] = [];
    for (const file of files) {
      const rel = file.slice(ROOT.length + 1);
      if (ALLOWED_FILES.has(rel)) continue;
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((line, index) => {
        if (SCHEMA_LINE.test(line)) return;
        for (const term of FORBIDDEN) {
          if (line.includes(term)) {
            hits.push(`${rel}:${index + 1} ${term}`);
          }
        }
      });
    }

    expect(hits).toEqual([]);
  });
});
