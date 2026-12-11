import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Stride: prepare for what moves you",
    short_name: "Stride",
    description: "Weekly training structure for your next race, fight or strength goal.",
    start_url: "/",
    display: "standalone",
    background_color: "#efefec",
    theme_color: "#1d4430",
    lang: "en",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
