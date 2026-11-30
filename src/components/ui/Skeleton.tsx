import React from "react";

interface SkeletonProps {
  variant?: "text" | "circular" | "rectangular";
  className?: string;
}

export function Skeleton({
  variant = "rectangular",
  className = "",
}: SkeletonProps) {
  const shape =
    variant === "circular"
      ? "rounded-full"
      : variant === "text"
      ? "h-4 rounded"
      : "rounded-md";

  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer ${shape} ${className}`}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-md border border-line bg-surface">
      <div className="skeleton-shimmer aspect-[5/4] w-full" />
      <div className="flex items-center justify-between gap-2.5 border-t border-line-soft px-3.5 py-3 sm:px-4 sm:py-3.5">
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" className="w-4/5" />
          <Skeleton variant="text" className="h-3 w-1/2" />
        </div>
        <Skeleton variant="rectangular" className="h-7 w-7 shrink-0 rounded-[6px]" />
      </div>
    </div>
  );
}

export function CatalogueGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default Skeleton;
