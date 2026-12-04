"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  getGoogleMapsApiKey,
  loadMaps3DLibrary,
  type Map3DElementInstance,
} from "@/lib/google-maps-loader";
import type { NeighborhoodFlyover as NeighborhoodFlyoverTour } from "@/lib/neighborhood-flyovers";

type NeighborhoodFlyoverProps = {
  tour: NeighborhoodFlyoverTour;
  posterSrc: string;
  posterAlt: string;
};

type MapStatus = "loading" | "ready" | "unavailable" | "error";

const CHAPTER_HOLD_MS = 9000;
const FLY_DURATION_MS = 6000;

export default function NeighborhoodFlyover({
  tour,
  posterSrc,
  posterAlt,
}: NeighborhoodFlyoverProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map3DElementInstance | null>(null);
  const [inView, setInView] = useState(false);
  const [status, setStatus] = useState<MapStatus>("loading");
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const apiKey = getGoogleMapsApiKey();

  const chapters = tour.chapters;
  const activeChapter = chapters[activeIndex];

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!apiKey) {
      setStatus("unavailable");
      return;
    }
    if (!inView) return;

    const stage = stageRef.current;
    let cancelled = false;
    setStatus("loading");

    loadMaps3DLibrary(apiKey)
      .then(({ Map3DElement }) => {
        if (cancelled || !stage) return;
        const start = tour.chapters[0].camera;
        const map = new Map3DElement({
          center: start.center,
          range: start.range,
          tilt: start.tilt,
          heading: start.heading,
          mode: "SATELLITE",
        });
        map.style.display = "block";
        map.style.width = "100%";
        map.style.height = "100%";
        stage.appendChild(map);
        mapRef.current = map;
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [apiKey, inView, tour]);

  useEffect(() => {
    if (status !== "ready") return;
    mapRef.current?.flyCameraTo({
      endCamera: activeChapter.camera,
      durationMillis: prefersReducedMotion ? 0 : FLY_DURATION_MS,
    });
  }, [status, activeChapter, prefersReducedMotion]);

  useEffect(() => {
    if (!playing || status !== "ready" || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % chapters.length);
    }, CHAPTER_HOLD_MS);
    return () => window.clearInterval(timer);
  }, [playing, status, prefersReducedMotion, chapters.length]);

  const showPoster = status !== "ready";
  const statusMessage =
    status === "loading"
      ? "Loading the 3D view…"
      : status === "error"
        ? "The 3D view could not load on this device. The stops below still describe each area."
        : null;

  return (
    <section
      aria-labelledby="neighborhood-flyover-heading"
      className="mb-16 max-w-5xl mx-auto"
    >
      <p className="text-xs font-semibold uppercase tracking-luxe text-gold-600 mb-3">
        3D neighborhood tour
      </p>
      <h2
        id="neighborhood-flyover-heading"
        className="font-serif text-3xl md:text-4xl text-blue-900 mb-4"
      >
        {tour.heading}
      </h2>
      <p className="text-lg text-slate-700 mb-8 max-w-3xl">{tour.intro}</p>

      <div
        ref={wrapperRef}
        className="relative aspect-[4/3] md:aspect-[16/9] w-full overflow-hidden rounded-sm bg-blue-950"
      >
        <div ref={stageRef} className="absolute inset-0" />
        {showPoster && (
          <div className="absolute inset-0 z-10">
            <Image
              src={posterSrc}
              alt={posterAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-blue-950/40"
              aria-hidden="true"
            />
            {statusMessage && (
              <p
                role="status"
                className="absolute inset-x-4 bottom-4 text-sm text-ivory bg-blue-950/80 px-4 py-3 rounded-sm"
              >
                {statusMessage}
              </p>
            )}
          </div>
        )}
      </div>

      <div
        role="group"
        aria-label="Tour stops"
        className="mt-6 flex flex-wrap gap-2"
      >
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 ${
                isActive
                  ? "border-gold-500 bg-gold-400 text-blue-950"
                  : "border-blue-800/30 text-blue-900 hover:bg-gold-50"
              }`}
            >
              {chapter.label}
            </button>
          );
        })}
        {!prefersReducedMotion && (
          <button
            type="button"
            aria-pressed={playing}
            onClick={() => setPlaying((value) => !value)}
            disabled={status !== "ready"}
            className="rounded-full border border-blue-800/30 px-4 py-2 text-sm font-medium text-blue-900 transition-colors hover:bg-gold-50 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
          >
            {playing ? "Pause tour" : "Play tour"}
          </button>
        )}
      </div>

      <article
        aria-live="polite"
        className="mt-6 border-l-2 border-gold-400 pl-6 max-w-3xl"
      >
        <h3 className="font-serif text-2xl text-blue-900 mb-2">
          {activeChapter.title}
        </h3>
        <p className="text-slate-700 leading-relaxed">{activeChapter.body}</p>
      </article>
    </section>
  );
}
