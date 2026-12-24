import type { MetadataRoute } from "next";
import { profile, projects } from "@/app/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map(({ id }) => ({
      url: profile.siteUrl + "/work/" + id,
      priority: 0.8,
    })),
  ];
}
