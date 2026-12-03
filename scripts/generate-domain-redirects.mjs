#!/usr/bin/env node
/**
 * Writes one Vercel redirect config per `redirect-live` domain to
 * docs/domain-redirects/<domain>.vercel.json, for the project that serves that
 * domain (most network domains are separate projects, so middleware in this
 * repo cannot reach them). Run: node scripts/generate-domain-redirects.mjs
 *
 * Source of truth: lib/domain-network.ts (parsed, not imported, so this runs
 * without a TypeScript toolchain).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "lib/domain-network.ts"), "utf8");

const entryPattern =
  /domain:\s*"([^"]+)",\s*role:\s*"redirect-live",\s*target:\s*"([^"]+)"/g;
const outDir = join(root, "docs/domain-redirects");
mkdirSync(outDir, { recursive: true });

const written = [];
for (const [, domain, target] of source.matchAll(entryPattern)) {
  const config = {
    redirects: [
      {
        source: "/:path*",
        has: [
          { type: "host", value: `(www\\.)?${domain.replace(/\./g, "\\.")}` },
        ],
        destination: target,
        permanent: true,
      },
    ],
  };
  writeFileSync(
    join(outDir, `${domain}.vercel.json`),
    `${JSON.stringify(config, null, 2)}\n`,
  );
  written.push(`${domain} -> ${target}`);
}

console.log(written.join("\n") || "No redirect-live entries.");
