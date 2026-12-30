import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-30T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/componentes", priority: 0.9, changeFrequency: "monthly" },
    { path: "/recetas", priority: 0.8, changeFrequency: "monthly" },
    { path: "/laboratorio", priority: 0.8, changeFrequency: "monthly" },
    { path: "/como-funciona", priority: 0.7, changeFrequency: "monthly" },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
