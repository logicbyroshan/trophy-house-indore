import React from "react";
import Button from "./Button";

interface PaginationProps {
  shown: number;
  total: number;
  step?: number;
  onLoadMore: () => void;
}

export default function Pagination({
  shown,
  total,
  step = 24,
  onLoadMore,
}: PaginationProps) {
  if (shown >= total) return null;

  const remaining = Math.min(step, total - shown);
  const percentage = Math.min(100, Math.round((shown / total) * 100));

  return (
    <div className="mt-12 flex flex-col items-center gap-4">
      <div className="w-full max-w-[14rem]">
        <div className="flex items-center justify-between text-xs text-subtle">
          <span className="nums font-medium">
            Showing {shown} of {total}
          </span>
          <span className="nums">{percentage}%</span>
        </div>
        <div
          aria-hidden="true"
          className="mt-2 h-1 w-full overflow-hidden rounded-full bg-line-soft"
        >
          <div
            className="bg-gold-foil h-full rounded-full transition-all duration-500 ease-ease"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <Button variant="secondary" size="lg" onClick={onLoadMore}>
        Load {remaining} more designs
      </Button>
    </div>
  );
}
