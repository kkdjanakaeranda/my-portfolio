import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://janakaeranda.konx.cc/sitemap.xml",
    host: "https://janakaeranda.konx.cc",
  };
}
