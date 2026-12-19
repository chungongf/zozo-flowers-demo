import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/paths";

export const dynamic = "force-static";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://chungongf.github.io/zozo-flowers-demo";

const routes = [
  "/",
  "/shop/",
  "/weddings-events/",
  "/custom-orders/",
  "/gallery/",
  "/delivery-areas/",
  "/about/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl || SITE_URL;
  return routes.map((route) => ({
    url: `${base}${route === "/" ? "/" : route}`,
    lastModified: new Date("2026-12-19"),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
