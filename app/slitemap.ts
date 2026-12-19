import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://unitro.cloud";

  const routes = [
    "",
    "/convert",
    "/currency",
    "/split-bill",
    "/timer",
    "/about",
    "/contact",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
  }));
}