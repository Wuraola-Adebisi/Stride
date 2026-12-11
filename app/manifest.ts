import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Stride — Prepare for what moves you",
    short_name: "Stride",
    description: "A clear, personal approach to preparing for your next fitness goal.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f8f3",
    theme_color: "#244c3b",
    lang: "en",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
