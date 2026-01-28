import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CoPlay - AI Story Companion",
    short_name: "CoPlay",
    description: "Interactive AI storytelling companion for children aged 3-8",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8E1",
    theme_color: "#C62828",
    orientation: "portrait",
    categories: ["education", "entertainment", "kids"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
