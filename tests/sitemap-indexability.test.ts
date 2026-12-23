import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { sitemapLastModified } from "@/lib/sitemap-lastmod";

function pageFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) pageFiles(path, acc);
    else if (entry === "page.tsx") acc.push(path);
  }
  return acc;
}

describe("sitemap", () => {
  const entries = sitemap();

  it("lists the FAQ page and leaves noindex listing shells out", () => {
    const urls = entries.map((entry) => entry.url);
    expect(urls.some((url) => url.endsWith("/faq"))).toBe(true);
    expect(urls.some((url) => /\/listings\/[^/]+$/.test(url))).toBe(false);
  });

  it("omits priority and changefreq, which Google ignores", () => {
    for (const entry of entries) {
      expect(entry).not.toHaveProperty("priority");
      expect(entry).not.toHaveProperty("changeFrequency");
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });

  it("covers every indexable page file and no others", () => {
    const fromDisk = pageFiles("app").map((file) => {
      const rel = file.slice("app".length, -"/page.tsx".length);
      return rel === "" ? "/" : rel;
    });
    // /google-business 301s to /contact (next.config.js), so it is not indexable.
    const indexable = fromDisk.filter(
      (path) => !path.includes("[") && path !== "/google-business",
    );
    expect(Object.keys(sitemapLastModified).sort()).toEqual(indexable.sort());
    for (const path of indexable) {
      const file = path === "/" ? "app/page.tsx" : `app${path}/page.tsx`;
      expect(existsSync(file), path).toBe(true);
    }
  });

  it("uses the stored commit time for a page, not the current clock", () => {
    const about = entries.find((entry) => entry.url.endsWith("/about"));
    expect(about?.lastModified).toEqual(
      new Date(sitemapLastModified["/about"]),
    );
    expect(sitemapLastModified["/about"]).not.toBe(new Date().toISOString());
  });
});
