import React from "react";
import Link from "next/link";
import PriceBand from "./PriceBand";
import ProtectedImage from "./ProtectedImage";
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

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const title = displayName(product);
  const href = `/${product.categorySlug}/${product.slug}/`;
  const imgUrl = productImageUrl(product, { width: 360, quality: 80 });

  return (
    <Link
      href={href}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-sm"
    >
      <div className="plinth relative aspect-[4/5] w-full overflow-hidden">
        {/* Badges */}
        {(product.bestSeller || product.newArrival || product.featured) && (
          <div className="absolute left-2.5 top-2.5 z-10 flex flex-wrap gap-1">
            {product.bestSeller && (
              <span className="rounded-full px-2 py-[3px] text-[0.625rem] font-semibold uppercase tracking-[0.1em] bg-ink text-on-ink">
                Popular
              </span>
            )}
            {product.newArrival && (
              <span className="rounded-full px-2 py-[3px] text-[0.625rem] font-semibold uppercase tracking-[0.1em] bg-gold-tint text-gold-strong border border-line-gold">
                New
              </span>
            )}
            {product.featured && (
              <span className="rounded-full px-2 py-[3px] text-[0.625rem] font-semibold uppercase tracking-[0.1em] bg-surface text-text border border-line">
                Featured
              </span>
            )}
          </div>
        )}

        <ProtectedImage
          src={imgUrl}
          alt={title}
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-5 transition-transform duration-500 ease-ease group-hover:scale-[1.06] sm:p-6"
        />

        {/* Ambient plinth shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[22%] bottom-[9%] h-2 rounded-[50%] bg-ink/10 blur-[6px]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 border-t border-line-soft px-3.5 py-3">
        {product.name ? (
          <>
            <h3 className="clamp-2 text-sm font-semibold leading-snug text-text transition group-hover:text-gold-strong">
              {product.name}
            </h3>
            <p className="nums text-xs text-subtle">
              Model {product.productNo}
              {product.sizes && product.sizes.length > 0 && ` · ${product.sizes.length} sizes`}
            </p>
          </>
        ) : (
          <h3 className="nums text-sm font-semibold text-text transition group-hover:text-gold-strong">
            Model {product.productNo}
          </h3>
        )}

        <PriceBand band={product.priceBand} className="mt-auto pt-2" />
      </div>
    </Link>
  );
}
