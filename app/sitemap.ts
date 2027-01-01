import type { MetadataRoute } from "next";
import { caseStudies, person } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work/", "/fractional/", "/studio/", "/about/", ...caseStudies.map((p) => `/work/${p.slug}/`)];
  return paths.map((p) => ({ url: new URL(p, person.siteUrl).toString() }));
}
