import { MetadataRoute } from "next";
import { MOCK_SALONS } from "@/data/mock";
import { APP_CONFIG } from "@/config/app";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = APP_CONFIG.siteUrl;
  const salonUrls = MOCK_SALONS.filter(s => s.status === "ACTIVE").map(s => ({
    url: `${base}/salon/${s.slug}`,
    lastModified: s.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [
    { url: base, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${base}/salonlar`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/hakkimizda`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/iletisim`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    ...salonUrls,
  ];
}
