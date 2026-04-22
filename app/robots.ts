import { MetadataRoute } from "next";
import { APP_CONFIG } from "@/config/app";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/panel/", "/hesabim/"] },
    sitemap: `${APP_CONFIG.siteUrl}/sitemap.xml`,
  };
}
