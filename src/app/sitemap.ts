import type { MetadataRoute } from "next";

const BASE = "https://matthewgrygar.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/cv-matthew-grygar.pdf`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/cv-matthew-grygar-en.pdf`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
