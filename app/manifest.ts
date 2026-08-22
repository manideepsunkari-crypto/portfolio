import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manideep Sunkari — AI Engineer",
    short_name: "Manideep Sunkari",
    description:
      "AI Engineer and final-year B.Tech CSE (AI/ML) student building machine learning, LLM/RAG and full-stack applications end to end.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
