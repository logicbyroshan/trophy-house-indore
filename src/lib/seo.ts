import { CATEGORIES } from "@/data/categories";
import { siteConfig, displayName } from "@/data/siteConfig";
import type { Product } from "@/components/ProductCard";

export const SERVICEABLE_AREAS_MP = [
  "Indore",
  "Dewas",
  "Ujjain",
  "Pithampur",
  "Mhow",
  "Sanwer",
  "Rau",
  "Dhar",
  "Hatod",
  "Depalpur",
  "Khargone",
  "Khandwa",
  "Shajapur",
  "Ratlam",
  "Bhopal",
] as const;

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#organization`,
    name: "Trophy House",
    alternateName: "Trophy House Indore",
    description:
      "Manufacturer and supplier of wood, acrylic, ABS and metal trophies, sports medals, custom badges, certificates, plaques, shields and corporate mementoes in Indore, Madhya Pradesh.",
    image: `${siteConfig.url}/logo.png`,
    url: `${siteConfig.url}/`,
    telephone: siteConfig.phones[0],
    email: siteConfig.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "166, Usha Nagar Extn.",
      addressLocality: "Indore",
      addressRegion: "Madhya Pradesh",
      postalCode: "452009",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "22.7001",
      longitude: "75.8333",
    },
    areaServed: SERVICEABLE_AREAS_MP.map((city) => ({
      "@type": "City",
      name: `${city}, Madhya Pradesh`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Trophy House Indore Catalogue",
      itemListElement: [
        ...CATEGORIES.map((cat) => ({
          "@type": "OfferCatalog",
          name: cat.title,
          url: `${siteConfig.url}/${cat.slug}/`,
        })),
        {
          "@type": "OfferCatalog",
          name: "Certificates & Framed Recognition Plaques",
          url: `${siteConfig.url}/certificates/`,
        },
        {
          "@type": "OfferCatalog",
          name: "Mementoes, Plaques & Shields",
          url: `${siteConfig.url}/mementos-plaques-shields/`,
        },
      ],
    },
    department: [
      {
        "@type": "LocalBusiness",
        name: "Trophy House — Jawahar Marg Showroom",
        address: {
          "@type": "PostalAddress",
          streetAddress: "74, Jawahar Marg, Nandlal Pura Square",
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        telephone: siteConfig.phones[0],
      },
      {
        "@type": "LocalBusiness",
        name: "Trophy House — Sanwer Road Factory & Showroom",
        address: {
          "@type": "PostalAddress",
          streetAddress: "149, Sector - D2, Sanwer Road, Industrial Area",
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        telephone: siteConfig.phones[1],
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildCollectionPageJsonLd({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: Array<{ name: string; url: string; image?: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.slice(0, 12).map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: item.url,
        name: item.name,
        ...(item.image ? { image: item.image } : {}),
      })),
    },
  };
}

export function buildProductJsonLd(
  product: Product,
  imgUrl: string
) {
  const title = displayName(product);
  const url = `${siteConfig.url}/${product.categorySlug}/${product.slug}/`;
  const sizesText =
    product.sizes && product.sizes.length > 0
      ? ` Available sizes: ${product.sizes.join(", ")}.`
      : "";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    image: [imgUrl],
    url,
    description: `Model ${product.productNo} ${product.category} manufactured and supplied by Trophy House Indore.${sizesText} Custom engraving and bulk orders available.`,
    sku: `TH-${product.productNo}`,
    mpn: String(product.productNo),
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "Trophy House Indore",
    },
    manufacturer: {
      "@id": `${siteConfig.url}/#organization`,
    },
    ...(product.sizes && product.sizes.length > 0
      ? {
          additionalProperty: product.sizes.map((s) => ({
            "@type": "PropertyValue",
            name: "Size",
            value: s,
          })),
        }
      : {}),
  };
}

export function buildArticleJsonLd({
  title,
  description,
  url,
  datePublished = "2026-11-30",
}: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    image: `${siteConfig.url}/images/hero-awards.png`,
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Organization",
      name: "Trophy House Indore",
      url: `${siteConfig.url}/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Trophy House Indore",
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
  };
}
