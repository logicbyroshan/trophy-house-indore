"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEventName =
  | "whatsapp_enquiry_click"
  | "phone_call_click"
  | "bulk_quote_copy"
  | "product_model_copy"
  | "product_share";

/**
 * Fires non-blocking GA4 custom conversion events when window.gtag is initialized.
 */
export function trackConversion(
  eventName: ConversionEventName,
  params?: Record<string, string | number | boolean>
) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", eventName, params ?? {});
    }
  } catch {
    // Ignore tracking failures so conversion links never block navigation
  }
}
