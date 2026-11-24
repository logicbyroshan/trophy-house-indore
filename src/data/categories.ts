export interface Category {
  slug: string;
  title: string;
  count: number;
  featuredProductNo: number;
  featuredImage: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "wood-trophies",
    title: "Wood Trophies",
    count: 186,
    featuredProductNo: 3003,
    featuredImage: "3003.png",
    description: "Solid wood, MDF, veneer and mixed-media trophies crafted for annual functions, academic honours and sports events.",
  },
  {
    slug: "acrylic-trophies",
    title: "Acrylic Trophies",
    count: 51,
    featuredProductNo: 4056,
    featuredImage: "4056.png",
    description: "Precision-cut, crystal-clear and colored acrylic awards with crisp UV printing and laser engraving.",
  },
  {
    slug: "abs-trophies",
    title: "ABS Trophies",
    count: 109,
    featuredProductNo: 5002,
    featuredImage: "5002.png",
    description: "Durable metallic-plated ABS trophies in gold, silver and bronze finishes with heavy weighted bases.",
  },
  {
    slug: "metal-trophies",
    title: "Metal Trophies",
    count: 59,
    featuredProductNo: 6006,
    featuredImage: "6006.png",
    description: "Premium metal cups, cast shields and statement awards built for high-stakes tournaments and corporate milestones.",
  },
  {
    slug: "medals",
    title: "Medals",
    count: 28,
    featuredProductNo: 7022,
    featuredImage: "7022.png",
    description: "Die-cast and stamped medals for sports meets, marathons, academic contests and school competitions.",
  },
  {
    slug: "badges",
    title: "Badges",
    count: 93,
    featuredProductNo: 8053,
    featuredImage: "8053.png",
    description: "Personalised pin badges, magnetic lapel badges, rosettes and sashes for delegates, officials and student councils.",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
