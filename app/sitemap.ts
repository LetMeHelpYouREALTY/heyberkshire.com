import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/contact";
import { sitemapLastModified } from "@/lib/sitemap-lastmod";

/**
 * Indexable URLs only. Google ignores sitemap priority and changefreq, and
 * stops reading lastmod if every URL is stamped with the deploy time.
 * Dates come from the last commit that touched each page file.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(sitemapLastModified).map(([path, lastModified]) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: new Date(lastModified),
  }));
}
