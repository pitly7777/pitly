
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://pitly-3yc.pages.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/calculator/1rm",
    "/calculator/calories",
    "/calculator/nutrition",
    "/meal-plan",
    "/about",
    "/privacy",
    "/contact",
  ];

  return pages.map((page) => ({
    url: `${BASE_URL}${page}`,
    lastModified: new Date("2026-11-28"),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));
}
