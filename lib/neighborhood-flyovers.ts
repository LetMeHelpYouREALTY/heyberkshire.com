import type { Camera3D } from "@/lib/google-maps-loader";

export type FlyoverChapter = {
  id: string;
  label: string;
  title: string;
  body: string;
  camera: Camera3D;
};

export type NeighborhoodFlyover = {
  slug: string;
  heading: string;
  intro: string;
  chapters: FlyoverChapter[];
};

export const summerlinFlyover: NeighborhoodFlyover = {
  slug: "summerlin",
  heading: "Summerlin, from the air",
  intro:
    "Four stops on one west-valley loop: the master plan, the downtown core, the hillside streets, and the Red Rock scenic road.",
  chapters: [
    {
      id: "master-plan",
      label: "The master plan",
      title: "22,500 acres on the western rim",
      body: "Summerlin spans 22,500 acres along the west edge of the Las Vegas Valley. The Howard Hughes Corporation has developed it since 1990, village by village.",
      camera: {
        center: { lat: 36.183, lng: -115.333, altitude: 0 },
        range: 9000,
        tilt: 55,
        heading: 0,
      },
    },
    {
      id: "downtown",
      label: "Downtown Summerlin",
      title: "The 400-acre downtown core",
      body: "Downtown Summerlin is a 400-acre mixed-use district that opened in 2014. Its 106-acre shopping center holds more than 125 shops, bars, and restaurants.",
      camera: {
        center: { lat: 36.14944, lng: -115.33333, altitude: 0 },
        range: 1100,
        tilt: 65,
        heading: 20,
      },
    },
    {
      id: "the-ridges",
      label: "The Ridges",
      title: "Hillside streets at the foothills",
      body: "The Ridges sits on the hillside streets at the foothills of the Red Rock area. Elevation and terrain shape the views from many of its streets.",
      camera: {
        center: { lat: 36.11392, lng: -115.34056, altitude: 0 },
        range: 1600,
        tilt: 62,
        heading: 300,
      },
    },
    {
      id: "red-rock",
      label: "Red Rock Canyon",
      title: "The 13-mile scenic loop",
      body: "The one-way Red Rock scenic loop runs 13 miles past sandstone walls up to 3,000 feet high. The visitor center sits at the start of the loop.",
      camera: {
        center: { lat: 36.135574, lng: -115.42724, altitude: 0 },
        range: 4000,
        tilt: 58,
        heading: 90,
      },
    },
  ],
};
