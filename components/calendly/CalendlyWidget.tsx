"use client";

import { useEffect, useRef } from "react";
import "./types";

interface CalendlyWidgetProps {
  url?: string;
  minWidth?: string;
  height?: string;
}

export default function CalendlyWidget({
  url = "https://calendly.com/drjanduffy/showing",
  minWidth = "320px",
  height = "700px",
}: CalendlyWidgetProps) {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let checkCalendly: ReturnType<typeof setInterval> | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const initWidget = () => {
      if (
        cancelled ||
        typeof window === "undefined" ||
        !window.Calendly ||
        !widgetRef.current
      ) {
        return;
      }

      widgetRef.current.innerHTML = "";

      const widgetDiv = document.createElement("div");
      widgetDiv.className = "calendly-inline-widget";
      widgetDiv.setAttribute("data-url", url);
      widgetDiv.style.minWidth = minWidth;
      widgetDiv.style.height = height;
      widgetDiv.style.width = "100%";

      widgetRef.current.appendChild(widgetDiv);

      window.Calendly.initInlineWidget({
        url,
        parentElement: widgetDiv,
      });
    };

    if (typeof window !== "undefined" && window.Calendly) {
      initWidget();
    } else {
      checkCalendly = setInterval(() => {
        if (typeof window !== "undefined" && window.Calendly) {
          if (checkCalendly) clearInterval(checkCalendly);
          if (timeoutId) clearTimeout(timeoutId);
          initWidget();
        }
      }, 100);

      timeoutId = setTimeout(() => {
        if (checkCalendly) clearInterval(checkCalendly);
      }, 10000);
    }

    return () => {
      cancelled = true;
      if (checkCalendly) clearInterval(checkCalendly);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [url, minWidth, height]);

  return <div ref={widgetRef} style={{ minWidth, height, width: "100%" }} />;
}
