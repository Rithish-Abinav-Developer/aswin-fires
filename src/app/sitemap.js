import { siteConfig } from "@/data/siteConfig";
import { solutions } from "@/data/solutions";

export default function sitemap() {
  const base = siteConfig.siteUrl;
  const routes = [
    "",
    "/about",
    "/solutions",
    ...solutions.map((s) => `/solutions/${s.slug}`),
    "/industries",
    "/projects",
    "/products",
    "/amc-maintenance",
    "/clients",
    "/contact",
    "/get-a-quote",
    "/careers",
  ];
  return routes.map((r) => ({
    url: `${base}${r}`,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : r.startsWith("/solutions") ? 0.9 : 0.7,
  }));
}
