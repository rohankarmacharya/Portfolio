import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";

// The single page plus the résumé PDF, which is kept searchable on purpose so recruiters can
// open it straight from a search for my name.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}${SITE.resume.path}`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
