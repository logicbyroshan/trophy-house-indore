import React from "react";
import Link from "next/link";
import PriceBand from "./PriceBand";
import ProtectedImage from "./ProtectedImage";
import { Badge } from "./ui";
import { displayName, productImageUrl } from "@/data/siteConfig";

export interface Product {
  productNo: number;
  slug: string;
  name?: string | null;
  category: string;
  categorySlug: string;
  image: string;
  priceBand?: number | null;
  sizes?: string[];
  bestSeller?: boolean;
  newArrival?: boolean;
  featured?: boolean;
}

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const title = displayName(product);
  const href = `/${product.categorySlug}/${product.slug}/`;
  const imgUrl = productImageUrl(product, { width: 360, quality: 80 });

  return (
    <Link
      href={href}
      className="card-lift group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      {/* Museum Plinth Stage */}
      <div className="plinth relative aspect-[4/5] w-full overflow-hidden">
        {/* Curated Status Badges */}
        {(product.bestSeller || product.newArrival || product.featured) && (
          <div className="absolute left-2.5 top-2.5 z-10 flex flex-wrap gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
            {product.bestSeller && <Badge variant="premium">Popular</Badge>}
            {product.newArrival && <Badge variant="gold">New</Badge>}
            {product.featured && <Badge variant="surface">Featured</Badge>}
          </div>
        )}

        <ProtectedImage
          src={imgUrl}
          alt={title}
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-4 sm:p-6"
        />

        {/* Ambient Plinth Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[22%] bottom-[8%] h-2.5 rounded-[50%] bg-ink/15 blur-[7px] transition-opacity duration-300 group-hover:opacity-75"
        />
      </div>

      {/* Precision-Aligned Product Metadata */}
      <div className="flex flex-1 flex-col border-t border-line-soft px-3.5 py-3.5 sm:px-4 sm:py-4">
        <div className="min-h-[2.5rem]">
          {product.name ? (
            <h3 className="clamp-2 text-[0.875rem] font-semibold leading-snug text-text transition-colors duration-200 group-hover:text-gold-strong sm:text-sm">
              {product.name}
            </h3>
          ) : (
            <h3 className="nums text-[0.875rem] font-semibold leading-snug text-text transition-colors duration-200 group-hover:text-gold-strong sm:text-sm">
              Model {product.productNo}
            </h3>
          )}
        </div>

        <p className="nums mt-1 text-xs text-subtle">
          {product.name ? (
            <>
              Model {product.productNo}
              {product.sizes &&
                product.sizes.length > 0 &&
                ` · ${product.sizes.length} ${
                  product.sizes.length === 1 ? "size" : "sizes"
                }`}
            </>
          ) : (
            product.category
          )}
        </p>

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-2 border-t border-line-soft/80 pt-3">
            <PriceBand band={product.priceBand} />
            <span
              aria-hidden="true"
              className="hidden text-xs font-semibold text-gold-strong opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 sm:inline"
            >
              Details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
