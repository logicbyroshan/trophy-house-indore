"use client";

import { useEffect } from "react";

interface MetricPayload {
  name: string;
  id: string;
  value: number;
  delta: number;
  rating: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function WebVitalsReporter() {
  useEffect(() => {
    let active = true;

    const sendToAnalytics = (metric: MetricPayload) => {
      if (!active || typeof window === "undefined") return;
      if (typeof window.gtag !== "function") return;

      const nav = navigator as Navigator & {
        connection?: { effectiveType?: string };
      };
      const connType = nav.connection?.effectiveType ?? "unknown";
      const path = window.location.pathname;
      const template =
        path === "/"
          ? "home"
          : path.startsWith("/guides/")
          ? "guide"
          : path === "/bulk-corporate-orders/"
          ? "bulk"
          : path === "/search/"
          ? "search"
          : path.split("/").filter(Boolean).length >= 2
          ? "product"
          : "category_or_landing";

      window.gtag("event", metric.name, {
        event_category: "Web Vitals",
        event_label: metric.id,
        value: Math.round(
          metric.name === "CLS" ? metric.value * 1000 : metric.value
        ),
        metric_rating: metric.rating,
        page_template: template,
        connection_type: connType,
        non_interaction: true,
      });
    };

    import("web-vitals")
      .then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
        if (!active) return;
        onCLS(sendToAnalytics);
        onFCP(sendToAnalytics);
        onINP(sendToAnalytics);
        onLCP(sendToAnalytics);
        onTTFB(sendToAnalytics);
      })
      .catch(() => {
        // Non-fatal: web-vitals reporting should never affect UX
      });

    return () => {
      active = false;
    };
  }, []);

  return null;
}
