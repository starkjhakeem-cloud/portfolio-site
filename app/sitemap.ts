import type { MetadataRoute } from "next";
import { articles } from "@/app/data/journal";
import { profile, projects } from "@/app/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: profile.siteUrl + "/resume", priority: 0.9 },
    ...articles.map(({ slug }) => ({
      url: profile.siteUrl + "/journal/" + slug,
      priority: 0.7,
    })),
    ...projects.map(({ id }) => ({
      url: profile.siteUrl + "/work/" + id,
      priority: 0.8,
    })),
  ];
}
