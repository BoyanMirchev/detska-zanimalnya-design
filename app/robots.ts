import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Login/registration pages stay crawlable so bots can read their noindex tag.
      disallow: ["/admin", "/api/", "/testove/dashboard", "/testove/rezultati/", "/testove/nova-parola"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
