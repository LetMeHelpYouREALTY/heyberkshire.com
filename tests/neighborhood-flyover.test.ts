import { describe, expect, it } from "vitest";
import { summerlinFlyover } from "@/lib/neighborhood-flyovers";

const forbidden = [
  "safe neighborhood",
  "good schools",
  "family-friendly",
  "established community",
  "good area",
  "exclusive",
  "privacy",
  "security",
  "gated",
  "(702)",
  "9406",
  "/buyers",
  "/sellers",
];

describe("summerlinFlyover", () => {
  const { chapters } = summerlinFlyover;

  it("has four ordered stops with unique ids and labels", () => {
    expect(chapters).toHaveLength(4);
    expect(new Set(chapters.map((c) => c.id)).size).toBe(chapters.length);
    expect(new Set(chapters.map((c) => c.label)).size).toBe(chapters.length);
  });

  it("keeps every camera inside Southern Nevada with sane 3D values", () => {
    for (const chapter of chapters) {
      const { center, range, tilt, heading } = chapter.camera;
      expect(center.lat).toBeGreaterThan(35.9);
      expect(center.lat).toBeLessThan(36.4);
      expect(center.lng).toBeGreaterThan(-115.6);
      expect(center.lng).toBeLessThan(-115.1);
      expect(range).toBeGreaterThan(0);
      expect(tilt).toBeGreaterThanOrEqual(0);
      expect(tilt).toBeLessThanOrEqual(90);
      expect(heading).toBeGreaterThanOrEqual(0);
      expect(heading).toBeLessThan(360);
    }
  });

  it("avoids fair housing proxies and raw NAP or slug text in visible copy", () => {
    const copy = [
      summerlinFlyover.heading,
      summerlinFlyover.intro,
      ...chapters.flatMap((c) => [c.label, c.title, c.body]),
    ]
      .join(" ")
      .toLowerCase();
    for (const term of forbidden) {
      expect(copy.includes(term.toLowerCase()), term).toBe(false);
    }
  });
});
