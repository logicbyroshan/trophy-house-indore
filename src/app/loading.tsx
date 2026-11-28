import React from "react";
import { CatalogueGridSkeleton, Container, Skeleton } from "@/components/ui";

export default function Loading() {
  return (
    <Container className="py-10">
      <div className="space-y-3">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-9 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <div className="mt-10">
        <CatalogueGridSkeleton count={8} />
      </div>
    </Container>
  );
}
