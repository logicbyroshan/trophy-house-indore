import React from "react";
import Link from "next/link";
import ProtectedImage from "./ProtectedImage";
import { IconArrowRight } from "./Icons";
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
  const imgUrl = productImageUrl(product, { width: 320, quality: 75 });

  return (
    <Link
      href={href}
      className="card-lift group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      {/* Balanced Museum Plinth Stage */}
      <div className="plinth relative aspect-[5/4] w-full overflow-hidden">
        <ProtectedImage
          src={imgUrl}
          alt={title}
          priority={priority}
          quality={75}
          sizes="(max-width: 640px) 170px, (max-width: 1024px) 240px, 270px"
          className="object-contain p-3.5 sm:p-5"
        />

        {/* Ambient Plinth Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[24%] bottom-[7%] h-2 rounded-[50%] bg-ink/15 blur-[6px] transition-opacity duration-300 group-hover:opacity-75"
        />
      </div>

      {/* Compact Editorial Footer */}
      <div className="flex flex-1 items-center justify-between gap-2.5 border-t border-line-soft px-3.5 py-3 sm:px-4 sm:py-3.5">
        <div className="min-w-0">
          {product.name ? (
            <h3 className="clamp-2 text-[0.875rem] font-semibold leading-snug text-text transition-colors duration-200 group-hover:text-gold-strong sm:text-sm">
              {product.name}
            </h3>
          ) : (
            <h3 className="nums truncate text-[0.875rem] font-semibold leading-snug text-text transition-colors duration-200 group-hover:text-gold-strong sm:text-sm">
              Model {product.productNo}
            </h3>
          )}

          <p className="nums mt-1 truncate text-xs text-subtle">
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
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-line-soft bg-surface-2 text-subtle transition duration-200 group-hover:border-line-gold group-hover:bg-gold-tint group-hover:text-gold-strong"
        >
          <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
