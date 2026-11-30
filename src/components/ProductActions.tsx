"use client";

import React, { useState } from "react";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { trackConversion } from "@/lib/analytics";
import { Button, useToast } from "./ui";
import {
  IconWhatsApp,
  IconPhone,
  IconCopy,
  IconShare,
  IconCheck,
} from "./Icons";

const QTY_TIERS = ["1–10 pcs", "10–50 pcs", "50–200 pcs", "200+ pcs"];

interface ProductActionsProps {
  title: string;
  productNo: number;
  categoryTitle: string;
  sizes?: string[];
}

export default function ProductActions({
  title,
  productNo,
  categoryTitle,
  sizes,
}: ProductActionsProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(
    sizes && sizes.length === 1 ? sizes[0] : null
  );
  const [selectedQty, setSelectedQty] = useState<string | null>(null);
  const { showToast } = useToast();
  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  const detailsParts = [`Model ${productNo}`, categoryTitle];
  if (selectedSize) detailsParts.push(`Size: ${selectedSize}`);
  if (selectedQty) detailsParts.push(`Approx. Qty: ${selectedQty}`);

  const whatsappMessage = `Hi Trophy House, I'm interested in "${title}" (${detailsParts.join(", ")}). Could you share availability and pricing?`;

  const ctaSuffix = [selectedSize, selectedQty].filter(Boolean).join(" · ");

  const handleCopyModel = async () => {
    trackConversion("product_model_copy", {
      product_no: productNo,
      category: categoryTitle,
    });
    try {
      await navigator.clipboard.writeText(`Model ${productNo} — ${title}`);
      showToast(`Copied Model ${productNo} to clipboard`, "success");
    } catch {
      showToast(`Model ${productNo}`, "info");
    }
  };

  const handleShare = async () => {
    trackConversion("product_share", {
      product_no: productNo,
      category: categoryTitle,
    });
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${title} (Model ${productNo}) — Trophy House Indore`,
          url: shareUrl,
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Product link copied to clipboard", "success");
    } catch {
      showToast("Share link ready", "info");
    }
  };

  return (
    <div className="space-y-5">
      {/* Interactive Size Selector */}
      {sizes && sizes.length > 0 && (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="eyebrow text-subtle">
              {sizes.length === 1 ? "Size" : "Available Sizes"}
            </h2>
            {sizes.length > 1 && (
              <span className="text-xs text-subtle">
                {selectedSize
                  ? `Selected: ${selectedSize}`
                  : "Tap a size to include in enquiry"}
              </span>
            )}
          </div>
          <div
            role="group"
            aria-label="Select trophy size"
            className="mt-2.5 flex flex-wrap gap-2"
          >
            {sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    setSelectedSize((prev) => (prev === size ? null : size))
                  }
                  aria-pressed={active}
                  className={`nums inline-flex h-10 items-center gap-1.5 rounded-[6px] border px-4 text-sm font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    active
                      ? "border-gold bg-ink text-on-ink shadow-sm"
                      : "border-line bg-surface text-text shadow-xs hover:border-line-gold hover:bg-surface-2"
                  }`}
                >
                  {active && (
                    <IconCheck className="h-3.5 w-3.5 text-gold-bright" />
                  )}
                  <span>{size}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Approximate Quantity Selector for Enquiry Precision */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="eyebrow text-subtle">Approximate Quantity</h2>
          <span className="text-xs text-subtle">
            {selectedQty ? selectedQty : "Optional · for volume pricing"}
          </span>
        </div>
        <div
          role="group"
          aria-label="Select approximate order quantity"
          className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {QTY_TIERS.map((tier) => {
            const active = selectedQty === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() =>
                  setSelectedQty((prev) => (prev === tier ? null : tier))
                }
                aria-pressed={active}
                className={`nums inline-flex h-9 items-center justify-center rounded-[6px] border px-3 text-xs font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  active
                    ? "border-gold bg-gold-tint font-semibold text-gold-strong"
                    : "border-line bg-surface text-muted hover:border-line-gold hover:text-text"
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary & Secondary Conversion CTAs */}
      <div className="space-y-2.5 pt-1">
        <Button
          href={whatsappLink(whatsappMessage)}
          variant="whatsapp"
          size="lg"
          fullWidth
          onClick={() =>
            trackConversion("whatsapp_enquiry_click", {
              source: "product_detail",
              product_no: productNo,
              category: categoryTitle,
            })
          }
          iconLeft={<IconWhatsApp className="h-5 w-5" />}
        >
          Enquire on WhatsApp{ctaSuffix ? ` (${ctaSuffix})` : ""}
        </Button>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Button
            href={`tel:${cleanPhone}`}
            variant="secondary"
            size="md"
            fullWidth
            onClick={() =>
              trackConversion("phone_call_click", {
                source: "product_detail",
                product_no: productNo,
              })
            }
            iconLeft={<IconPhone className="h-4 w-4 text-gold-strong" />}
            className="nums"
          >
            Call {siteConfig.phones[0]}
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={handleCopyModel}
              iconLeft={<IconCopy className="h-4 w-4 text-gold-strong" />}
              className="gap-1.5 whitespace-nowrap px-2.5 sm:px-3"
            >
              Copy #
            </Button>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={handleShare}
              iconLeft={<IconShare className="h-4 w-4 text-gold-strong" />}
              className="gap-1.5 whitespace-nowrap px-2.5 sm:px-3"
            >
              Share
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
