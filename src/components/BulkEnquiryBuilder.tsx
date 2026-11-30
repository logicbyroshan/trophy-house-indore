"use client";

import React, { useState } from "react";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { trackConversion } from "@/lib/analytics";
import {
  Button,
  DatePicker,
  Heading,
  formatDisplayDate,
  useToast,
} from "./ui";
import { IconWhatsApp, IconPhone, IconCopy, IconCheck } from "./Icons";

const OCCASIONS = [
  "Annual Day / Sports Day",
  "Corporate / Employee Awards",
  "College Fest / Competition",
  "Tournament / Marathon",
  "Other Custom Event",
];

const QUANTITIES = ["10–50 pcs", "50–150 pcs", "150–500 pcs", "500+ pcs"];

const CATEGORIES_LIST = [
  "Wood Trophies",
  "Acrylic Trophies",
  "Metal Cups",
  "ABS Trophies",
  "Medals",
  "Badges",
];

export default function BulkEnquiryBuilder() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [quantity, setQuantity] = useState(QUANTITIES[1]);
  const [selectedCats, setSelectedCats] = useState<string[]>([
    "Wood Trophies",
    "Medals",
  ]);
  const [customEngraving, setCustomEngraving] = useState(true);
  const [eventDate, setEventDate] = useState<string | null>(null);
  const { showToast } = useToast();

  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  const toggleCategory = (cat: string) => {
    setSelectedCats((prev) =>
      prev.includes(cat)
        ? prev.length > 1
          ? prev.filter((c) => c !== cat)
          : prev
        : [...prev, cat]
    );
  };

  const composedMessage = `Hi Trophy House, I'd like a bulk quote.\n• Occasion: ${occasion}\n• Approx. Quantity: ${quantity}\n• Categories: ${selectedCats.join(", ")}${
    eventDate ? `\n• Target Event Date: ${formatDisplayDate(eventDate)}` : ""
  }\n• Custom Engraving / Logo: ${customEngraving ? "Yes" : "No"}\nCould you share design suggestions, rates & turnaround time?`;

  const handleCopy = async () => {
    trackConversion("bulk_quote_copy", { occasion, quantity });
    try {
      await navigator.clipboard.writeText(composedMessage);
      showToast("Enquiry summary copied to clipboard", "success");
    } catch {
      showToast("Ready to send on WhatsApp", "info");
    }
  };

  return (
    <div className="ink-band relative rounded-xl border border-gold/25 p-5 text-on-ink shadow-lg sm:p-8 lg:p-12">
      <div
        aria-hidden="true"
        className="hairline-gold pointer-events-none absolute inset-x-4 top-0 h-px"
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left: Intro & Live Message Preview */}
        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow flex items-center gap-2.5 text-gold-bright">
            <span className="h-px w-7 bg-gold-bright/70" />
            Direct factory quote
          </p>
          <Heading as="h2" variant="h2" className="mt-3 text-on-ink">
            Tell us what you need
          </Heading>
          <p className="mt-3 text-body-lg text-on-ink-muted">
            Select your event details below to send a structured enquiry
            directly to our Indore sales desk — we&apos;ll reply with catalogue
            suggestions, quantity pricing and scheduling options.
          </p>

          <div className="mt-6 rounded-lg border border-on-ink-subtle/20 bg-white/[0.04] p-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-bright">
              Ready-to-send summary
            </p>
            <p className="mt-2 whitespace-pre-line break-words text-xs leading-relaxed text-on-ink-muted">
              {composedMessage}
            </p>
          </div>
        </div>

        {/* Right: Interactive Selectors */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {/* Occasion */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-ink-subtle">
              1. Event / Occasion
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {OCCASIONS.map((item) => {
                const active = occasion === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOccasion(item)}
                    aria-pressed={active}
                    className={`min-h-[38px] max-w-full rounded-[6px] border px-3.5 py-2 text-left text-xs font-medium leading-snug transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? "border-gold-bright bg-gold-foil font-semibold text-ink-deep"
                        : "border-on-ink-subtle/30 bg-white/[0.04] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-ink-subtle">
              2. Approximate Quantity
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {QUANTITIES.map((qty) => {
                const active = quantity === qty;
                return (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setQuantity(qty)}
                    aria-pressed={active}
                    className={`nums min-h-[38px] rounded-[6px] border px-2.5 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? "border-gold-bright bg-gold-foil font-semibold text-ink-deep"
                        : "border-on-ink-subtle/30 bg-white/[0.04] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
                    }`}
                  >
                    {qty}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categories */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-ink-subtle">
              3. Award Families Needed (Multi-select)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {CATEGORIES_LIST.map((cat) => {
                const active = selectedCats.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] border px-3.5 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? "border-gold-bright/80 bg-gold/20 text-gold-champagne"
                        : "border-on-ink-subtle/30 bg-white/[0.04] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
                    }`}
                  >
                    {active && <IconCheck className="h-3.5 w-3.5 shrink-0 text-gold-bright" />}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Event Date Calendar (Optional) */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-ink-subtle">
              4. Event / Target Delivery Date (Optional)
            </p>
            <DatePicker
              tone="ink"
              value={eventDate}
              onChange={setEventDate}
              label="Event or target delivery date"
              placeholder="Select event or delivery date"
              className="mt-2.5 sm:max-w-xs"
            />
          </div>

          {/* Custom Engraving Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={customEngraving}
            aria-label="Include custom engraving and logo branding"
            onClick={() => setCustomEngraving((v) => !v)}
            className="flex min-h-[56px] w-full items-center justify-between gap-3 rounded-lg border border-on-ink-subtle/20 bg-white/[0.04] px-4 py-3 text-left transition hover:border-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <div>
              <span className="block text-sm font-semibold text-on-ink">
                Include custom engraving &amp; logo branding
              </span>
              <span className="block text-xs text-on-ink-subtle">
                Laser engraving, UV colour print or metallic foil plates
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                customEngraving
                  ? "border-gold-bright bg-gold"
                  : "border-on-ink-subtle/40 bg-white/10"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-ink-deep shadow transition-transform ${
                  customEngraving ? "translate-x-5" : "translate-x-1"
                }`}
              />
            </span>
          </button>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <Button
              href={whatsappLink(composedMessage)}
              variant="whatsapp"
              size="lg"
              fullWidth
              onClick={() =>
                trackConversion("whatsapp_enquiry_click", {
                  source: "bulk_quote_builder",
                  occasion,
                  quantity,
                })
              }
              iconLeft={<IconWhatsApp className="h-5 w-5" />}
            >
              Send Quote Request on WhatsApp
            </Button>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Button
                href={`tel:${cleanPhone}`}
                variant="on-ink-outline"
                size="md"
                fullWidth
                onClick={() =>
                  trackConversion("phone_call_click", {
                    source: "bulk_quote_builder",
                  })
                }
                iconLeft={<IconPhone className="h-4 w-4 text-gold-bright" />}
                className="nums"
              >
                Call {siteConfig.phones[0]}
              </Button>
              <Button
                variant="on-ink-outline"
                size="md"
                fullWidth
                onClick={handleCopy}
                iconLeft={<IconCopy className="h-4 w-4 text-gold-bright" />}
              >
                Copy Enquiry Summary
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
