import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/products/ProductCard";
import { createPageMetadata } from "@/lib/metadata";
import { getProducts } from "@/lib/media.server";
import { getProductsSchema } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata(
  "Products",
  "Explore Nishtha Farm's premium organic offerings — Red Dragon Fruit, Kesar Mango, and Red Dragon Fruit Plants. Inquire directly via WhatsApp.",
  "/products"
);

export default function ProductsPage() {
  const products = getProducts();
  const productsSchema = getProductsSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema) }}
      />
      <PageHero
        eyebrow="Premium Organic"
        title="Our Products"
        subtitle="Hand-crafted by nature, perfected by the Nishtha Farm. Each offering represents our commitment to organic excellence."
      />
      <section className="section-padding">
        <div className="mx-auto max-w-7xl space-y-12">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}
