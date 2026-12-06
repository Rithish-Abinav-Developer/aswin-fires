import { siteConfig } from "@/data/siteConfig";

/** Builds per-page metadata (title, description, canonical, Open Graph) from a data `seo` block. */
export function pageMeta(seo, path, image) {
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_IN",
      url: path,
      title: seo.title,
      description: seo.description,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}
