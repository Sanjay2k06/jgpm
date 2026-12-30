import type { MetadataRoute } from "next";

const BASE_URL = "https://jgpm-wheat.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/about/katherine-philip",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/about/siebert-philip",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    { path: "/programs", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/ministries", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/prayer", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/donation", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
