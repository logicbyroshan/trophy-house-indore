"use client";

import React, { useState, useEffect } from "react";
import Image, { ImageLoaderProps } from "next/image";
import { IconStar } from "./Icons";

const imageKitLoader = ({ src, width, quality }: ImageLoaderProps) => {
  if (src.startsWith("http") && src.includes("ik.imagekit.io")) {
    const base = src.split("?")[0];
    return `${base}?tr=f-auto,q-${quality || 80},w-${width}`;
  }
  return src;
};

interface ProtectedImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
  quality?: number;
}

export default function ProtectedImage({
  src,
  alt,
  fill = true,
  width,
  height,
  priority = false,
  className = "",
  sizes = "(max-width: 640px) 170px, (max-width: 1024px) 320px, 340px",
  quality = 75,
}: ProtectedImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        data-img-fallback="true"
        className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-subtle"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line-gold/60 bg-gold-tint text-gold-strong">
          <IconStar className="h-5 w-5" />
        </span>
        <span className="text-[11px] font-medium tracking-wide text-subtle">
          Image unavailable
        </span>
      </div>
    );
  }

  return (
    <>
      <Image
        loader={src.includes("ik.imagekit.io") ? imageKitLoader : undefined}
        src={src}
        alt={alt}
        fill={fill}
        width={width}
        height={height}
        priority={priority}
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        quality={quality}
        sizes={sizes}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onError={() => setFailed(true)}
        className={className}
        style={{
          WebkitUserSelect: "none",
          userSelect: "none",
          WebkitTouchCallout: "none",
          color: "transparent",
        }}
      />
      {/* Anti-scrape overlay mask */}
      <div aria-hidden="true" className="absolute inset-0 z-[1]" />
    </>
  );
}

