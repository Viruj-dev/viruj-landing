import type { MetadataRoute } from "next";
import { careCities } from "@/data/care-cities";
import { sitePages } from "@/data/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.virujhealth.com";

  return [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    { url: new URL("/find-care", baseUrl).href },
    ...careCities.map(({ slug }) => ({ url: new URL(`/doctors/${slug}`, baseUrl).href })),
    ...sitePages.map(({ href }) => ({ url: new URL(href, baseUrl).href })),
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
