import type { MetadataRoute } from "next";
// 展廳與 35 個成員頁的網址由 scripts/expo-2026/build.mjs 產生
import expoRoutes from "@/data/expo-2026-routes.json";

export const dynamic = "force-static";

const origin = "https://nccufintechlab.tw";
const routes = ["", "/about", "/projects", "/insights", "/resources", "/events", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((route) => ({ url: `${origin}${route}/`, changeFrequency: "weekly" as const })),
    { url: `${origin}/review-2026/`, changeFrequency: "monthly" as const },
    ...expoRoutes.map((route, i) => ({ url: `${origin}${route}`, changeFrequency: "weekly" as const, priority: i === 0 ? 0.9 : 0.6 })),
  ];
}
