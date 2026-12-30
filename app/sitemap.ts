import type { MetadataRoute } from "next";
import { absoluteUrl, pages } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path }) => ({ url: absoluteUrl(path) }));
}
