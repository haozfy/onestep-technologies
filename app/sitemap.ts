
import type { MetadataRoute } from "next";

const baseUrl = "https://www.onestep-technologies.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/platform",
    "/applications",
    "/resources",
    "/news",
    "/news/nvidia-inception",
    "/news/acs-viewpoint",
    "/news/scienmag-coverage",
    "/news/single-reagent-free-chlorine-monitoring",
    "/news/simplified-free-chlorine-measurement",
    "/news/waterworld-2026",
    "/news/acs-fall-2026",
    "/news/water-council-tech-challenge-2026",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
  }));
}
