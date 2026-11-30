import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/categories";
import productsData from "@/data/products.json";
import { siteConfig } from "@/data/siteConfig";
import { GUIDE_SLUGS, LANDING_SLUGS } from "@/data/seoContent";
import type { Product } from "@/components/ProductCard";

const allProducts = productsData as Product[];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/bulk-corporate-orders/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/guides/`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const landingRoutes: MetadataRoute.Sitemap = LANDING_SLUGS.map((slug) => ({
    url: `${base}/${slug}/`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDE_SLUGS.map((slug) => ({
    url: `${base}/guides/${slug}/`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${base}/${cat.slug}/`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = allProducts.map((p) => ({
    url: `${base}/${p.categorySlug}/${p.slug}/`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...coreRoutes,
    ...landingRoutes,
    ...guideRoutes,
    ...categoryRoutes,
    ...productRoutes,
  ];
}
