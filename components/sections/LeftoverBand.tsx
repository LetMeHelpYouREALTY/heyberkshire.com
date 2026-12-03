import Link from "next/link";
import CtaActions from "@/components/sections/CtaActions";
import HeadingPhoto from "@/components/sections/HeadingPhoto";
import { leftoverBands } from "@/lib/leftover-bands";
import { leftoverPhotoForPath } from "@/lib/media";

type LeftoverBandProps = {
  path: string;
  slot?: number;
};

const linkLabels: Record<string, string> = {
  "/buyers": "Buyer guide",
  "/sellers": "Seller guide",
  "/home-valuation": "Home valuation",
  "/55-plus-communities": "55+ communities",
  "/buyers/california-relocator": "California relocation guide",
  "/investment-properties": "Investment properties",
  "/new-construction": "New construction",
  "/relocation": "Relocation to Las Vegas",
  "/about": "About Dr. Jan Duffy",
  "/neighborhoods/green-valley": "Green Valley homes",
  "/55-plus-communities/heritage-stonebridge": "Heritage at Stonebridge",
};

function linkLabel(href: string): string {
  return linkLabels[href] ?? "Learn more";
}

export default function LeftoverBand({ path, slot = 0 }: LeftoverBandProps) {
  const copy = leftoverBands[path]?.[slot];
  if (!copy) return null;

  return (
    <section
      className="mb-16 max-w-5xl mx-auto scroll-mt-32"
      data-leftover-band={`${path}#${slot}`}
    >
      <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center scroll-mt-32">
        {copy.h2}
      </h2>
      <HeadingPhoto
        path={path}
        level="h2"
        photo={leftoverPhotoForPath(path, slot)}
        priority
      />
      <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
        {copy.body}
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {copy.pins.map((pin) => (
          <div
            key={pin.name}
            className="bg-white border border-slate-200 rounded-sm p-5"
          >
            <h3 className="font-bold text-slate-900 mb-2">{pin.name}</h3>
            <p className="text-slate-600 text-sm">{pin.note}</p>
            {pin.href ? (
              <Link
                href={pin.href}
                className="mt-3 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-4"
              >
                {linkLabel(pin.href)}
              </Link>
            ) : null}
          </div>
        ))}
      </div>
      <CtaActions variant="onLight" />
    </section>
  );
}
