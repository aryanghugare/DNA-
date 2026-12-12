import type { MetadataRoute } from "next";
import { nav, policies, products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map((n) => ({ url: `${site.url}${n.href === "/" ? "" : n.href}`, priority: n.href === "/" ? 1 : 0.8 })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}`, priority: 0.7 })),
    ...policies.map((p) => ({ url: `${site.url}/policies/${p.slug}`, priority: 0.3 })),
  ];
}
