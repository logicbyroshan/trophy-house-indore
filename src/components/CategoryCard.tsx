import React from "react";
import Link from "next/link";
import { Category } from "@/data/categories";
import ProtectedImage from "./ProtectedImage";
import { IconArrowRight } from "./Icons";

interface CategoryCardProps {
  category: Category;
  priority?: boolean;
}

export default function CategoryCard({
  category,
  priority = false,
}: CategoryCardProps) {
  return (
    <Link
      href={`/${category.slug}/`}
      className="card-lift group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      {/* Museum Plinth Stage */}
      <div className="plinth relative aspect-[5/4] w-full overflow-hidden">
        <ProtectedImage
          src={`https://ik.imagekit.io/trophyhouseindore/products/${category.featuredImage}`}
          alt={`${category.title} — customized trophies and awards in Indore`}
          fill
          priority={priority}
          quality={75}
          sizes="(max-width: 640px) 170px, (max-width: 1024px) 240px, 320px"
          className="object-contain p-5 sm:p-8"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[22%] bottom-[8%] h-2.5 rounded-[50%] bg-ink/15 blur-[7px] transition-opacity duration-300 group-hover:opacity-75"
        />
      </div>

      {/* Category Footer */}
      <div className="flex flex-1 flex-col justify-center border-t border-line-soft px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display text-base font-semibold leading-tight text-text transition-colors duration-200 group-hover:text-gold-strong sm:text-lg">
              {category.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-line-soft bg-surface-2 text-subtle transition duration-300 group-hover:border-line-gold group-hover:bg-gold-tint group-hover:text-gold-strong"
          >
            <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
