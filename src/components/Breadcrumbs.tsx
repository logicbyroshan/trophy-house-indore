import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onInk?: boolean;
}

export default function Breadcrumbs({
  items,
  onInk = false,
}: BreadcrumbsProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? `${siteConfig.url}${item.href}` : undefined,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb">
        <ol
          className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
            onInk ? "text-on-ink-subtle" : "text-subtle"
          }`}
        >
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li
                key={index}
                className={index > 0 ? "flex items-center gap-1.5" : ""}
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={onInk ? "text-on-ink-subtle/40" : "text-line-gold"}
                  >
                    /
                  </span>
                )}
                {isLast || !item.href ? (
                  <span
                    aria-current="page"
                    className={`line-clamp-1 ${
                      onInk ? "text-on-ink-muted" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`inline-flex min-h-[26px] items-center rounded-sm py-0.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      onInk
                        ? "hover:text-gold-bright"
                        : "hover:text-gold-strong"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
