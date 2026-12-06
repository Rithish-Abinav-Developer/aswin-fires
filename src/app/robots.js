import { siteConfig } from "@/data/siteConfig";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/thank-you"] }],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
