import { productCategories, productsPage } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";
import ProductGrid from "@/components/sections/ProductGrid";

export const metadata = pageMeta(productsPage.seo, "/products", productsPage.heroImage);

export default function ProductsPage() {
  const p = productsPage;
  return (
    <>
      <PageHeader image={p.heroImage} alt={p.heroAlt} eyebrow={p.eyebrow} title={p.h1} subheading={p.intro} crumbs={[{ label: "Products & Equipment" }]} />
      <section className="section">
        <div className="container">
          <ProductGrid categories={productCategories} />
        </div>
      </section>

      {/* Brands – hidden until authorised brands are confirmed in siteConfig */}
      {siteConfig.partnerBrands.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <SectionHeading eyebrow="Brands" heading={p.brandsHeading} />
            <ul className="tag-list">
              {siteConfig.partnerBrands.map((b) => (
                <li key={b} className="tag">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand heading={p.cta.heading} text={p.cta.text} buttons={p.cta.buttons} />
    </>
  );
}
