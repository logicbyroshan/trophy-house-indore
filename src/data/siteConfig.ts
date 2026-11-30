export interface Showroom {
  name: string;
  address: string;
  tag?: string;
}

export const siteConfig = {
  name: "Trophy House",
  tagline: "A Mark of Quality Awards",
  url: "https://trophyhouseindore.com",
  imagekitUrlEndpoint: "https://ik.imagekit.io/trophyhouseindore",
  imagekitProductPath: "products",
  whatsappNumber: "918085577007",
  phones: ["+91 80855 77007", "+91 97545 00000"],
  email: "trophyhouse.indore@gmail.com",
  showrooms: [
    {
      name: "Usha Nagar Extn.",
      address: "166, Usha Nagar Extn., Indore",
      tag: "Main Showroom",
    },
    {
      name: "Jawahar Marg",
      address: "74, Jawahar Marg, Nandlal Pura Square, Indore",
    },
    {
      name: "Sanwer Road",
      address: "149, Sector - D2, Sanwer Road, Industrial Area, Indore",
    },
  ] as Showroom[],
  factory: "149, Sector - D2, Sanwer Road, Industrial Area, Indore",
};

export function whatsappLink(text: string) {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function bandLabel(_band?: number | null): string {
  return "Price on enquiry";
}

export function displayName(product: { name?: string | null; productNo: number }): string {
  return product.name ?? `Product ${product.productNo}`;
}

export function productImageUrl(
  product: { image: string },
  options?: { width?: number; quality?: number }
): string {
  const base = `${siteConfig.imagekitUrlEndpoint}/${siteConfig.imagekitProductPath}/${product.image}`;
  const transforms = ["f-auto"];
  transforms.push(`q-${options?.quality ?? 80}`);
  if (options?.width) {
    transforms.push(`w-${options.width}`);
  }
  return `${base}?tr=${transforms.join(",")}`;
}
