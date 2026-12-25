import type { MetadataRoute } from "next"
import { SITE } from "@/i18n"

/** O robots.txt (17/10, auditoria de SEO: o site não tinha). Tudo liberado,
 *  menos as rotas de servidor e os links de campanha; aponta pro sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/go/"] },
    sitemap: `${SITE}/sitemap.xml`,
  }
}
