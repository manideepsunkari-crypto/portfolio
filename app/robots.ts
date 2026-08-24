import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://portfolio-sigma-one-8x86w3jffd.vercel.app/sitemap.xml",
  };
}
