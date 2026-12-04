import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/notify";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/thank-you"] }, sitemap: `${siteUrl()}/sitemap.xml` };
}
