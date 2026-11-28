"use client";

import React, { useState } from "react";
import ProtectedImage from "./ProtectedImage";
import { Badge, Modal } from "./ui";
import { IconZoomIn } from "./Icons";
import { Product } from "./ProductCard";

interface ProductGalleryProps {
  product: Product;
  title: string;
  imageUrl: string;
}

export default function ProductGallery({
  product,
  title,
  imageUrl,
}: ProductGalleryProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [magnified, setMagnified] = useState(false);

  const handleClose = () => {
    setZoomOpen(false);
    setMagnified(false);
  };

  return (
    <>
      <div className="plinth group relative mx-auto aspect-square w-full max-w-[28rem] overflow-hidden rounded-xl border border-line shadow-sm transition-colors duration-300 hover:border-line-gold lg:sticky lg:top-40 lg:max-w-none">
        {/* Top Champagne Hairline */}
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 z-10 h-px opacity-85"
        />

        {/* Subtle Architectural Halo Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10%] rounded-full border border-line-gold/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[22%] rounded-full border border-line-gold/15"
        />

        {/* Status Badges */}
        {(product.bestSeller || product.newArrival || product.featured) && (
          <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap gap-1.5 sm:left-4 sm:top-4">
            {product.bestSeller && (
              <Badge variant="premium" size="sm">
                Popular
              </Badge>
            )}
            {product.newArrival && (
              <Badge variant="gold" size="sm">
                New Arrival
              </Badge>
            )}
            {product.featured && (
              <Badge variant="surface" size="sm">
                Featured
              </Badge>
            )}
          </div>
        )}

        {/* Spotlight Product Image */}
        <ProtectedImage
          src={imageUrl}
          alt={title}
          priority
          quality={85}
          sizes="(max-width: 640px) 340px, (max-width: 1024px) 448px, 560px"
          className="object-contain p-8 md:p-14"
        />

        {/* Ambient Plinth Shadow & Gold Shelf */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[24%] bottom-[9.5%] h-3.5 rounded-[50%] bg-ink/15 blur-md"
        />
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-[18%] bottom-[8.5%] h-px opacity-45"
        />

        {/* Model Placard Tag (Bottom Left) */}
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 rounded-[6px] border border-line bg-surface px-3 py-1 text-xs font-medium text-subtle shadow-sm sm:bottom-4 sm:left-4">
          <span className="nums">Model {product.productNo}</span>
        </div>

        {/* Click-to-Inspect Zoom Button (Bottom Right) */}
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`Inspect ${title} in full view`}
          className="absolute bottom-3.5 right-3.5 z-20 inline-flex h-10 items-center gap-1.5 rounded-sm border border-line bg-surface px-3.5 text-xs font-semibold text-text shadow-md transition duration-200 hover:border-line-gold hover:text-gold-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:bottom-4 sm:right-4"
        >
          <IconZoomIn className="h-4 w-4 text-gold-strong" />
          <span>Inspect</span>
        </button>
      </div>

      {/* High-Resolution Lightbox Modal with Detail Zoom Toggle */}
      <Modal
        open={zoomOpen}
        onClose={handleClose}
        title={title}
        subtitle={`Model ${product.productNo} · ${product.category}`}
        maxWidthClass="max-w-3xl"
      >
        <div className="plinth relative mx-auto h-[min(30rem,56dvh)] w-[min(100%,30rem,56dvh)] overflow-hidden rounded-lg border border-line-soft">
          <div
            className={`relative h-full w-full transition-transform duration-500 ease-ease ${
              magnified ? "scale-[1.45]" : "scale-100"
            }`}
          >
            <ProtectedImage
              src={imageUrl}
              alt={title}
              quality={90}
              sizes="(max-width: 768px) 92vw, 600px"
              className="object-contain p-3 sm:p-8"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[25%] bottom-[8%] h-4 rounded-[50%] bg-ink/15 blur-lg"
          />
          <button
            type="button"
            onClick={() => setMagnified((v) => !v)}
            aria-pressed={magnified}
            className="absolute bottom-3.5 right-3.5 z-20 inline-flex h-9 items-center gap-1.5 rounded-sm border border-line bg-surface px-3.5 text-xs font-semibold text-text shadow-md transition hover:border-line-gold hover:text-gold-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <IconZoomIn className="h-3.5 w-3.5 text-gold-strong" />
            <span>{magnified ? "Reset zoom (1×)" : "Zoom detail (1.45×)"}</span>
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-subtle">
          Actual finish, weight, and engraving proportions can also be inspected
          in person at our three Indore showrooms.
        </p>
      </Modal>
    </>
  );
}
