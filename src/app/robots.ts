import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://jgpm-wheat.vercel.app/sitemap.xml",
    host: "https://jgpm-wheat.vercel.app",
  };
}
