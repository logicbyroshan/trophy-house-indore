"use client";

import { useEffect, useRef, useState } from "react";

interface UseInfiniteLazyGridOptions {
  totalCount: number;
  resetKey: string;
  batchSize?: number;
}

/**
 * Incrementally reveals catalogue items as a bottom sentinel approaches the viewport.
 */
export function useInfiniteLazyGrid({
  totalCount,
  resetKey,
  batchSize = 24,
}: UseInfiniteLazyGridOptions) {
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Reset rendered batch size whenever filters, search, or sort change
  useEffect(() => {
    setVisibleCount(batchSize);
  }, [resetKey, batchSize]);

  const clampedVisible = Math.min(visibleCount, totalCount);
  const hasMore = clampedVisible < totalCount;

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisibleCount(totalCount);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((prev) => Math.min(prev + batchSize, totalCount));
        }
      },
      { rootMargin: "800px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, batchSize, totalCount, clampedVisible]);

  return {
    visibleCount: clampedVisible,
    hasMore,
    sentinelRef,
  };
}
