import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Matthew Grygar",
    short_name: "M. Grygar",
    description: "IT Service & Operations, Major Incident Management, Identity & Access Management.",
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#3F38FC",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
