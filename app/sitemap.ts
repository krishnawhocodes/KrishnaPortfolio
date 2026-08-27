import type { MetadataRoute } from "next";

import { files } from "@/lib/data/files";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [...files.map((f) => f.route), "/resume"];

  return routes.map((route) => ({
    url: SITE_URL + (route === "/" ? "" : route),
    lastModified: now,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : route === "/resume" ? 0.9 : 0.7,
  }));
}
