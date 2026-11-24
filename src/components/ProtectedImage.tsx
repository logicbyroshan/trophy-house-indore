"use client";

import React from "react";
import Image, { ImageLoaderProps } from "next/image";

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
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  quality = 80,
}: ProtectedImageProps) {
  return (
    <>
      <Image
        loader={imageKitLoader}
        src={src}
        alt={alt}
        fill={fill}
        width={width}
        height={height}
        priority={priority}
        quality={quality}
        sizes={sizes}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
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

