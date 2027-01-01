import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { BulkCtaBanner } from "@/components/BulkCtaBanner";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore VSS turmeric products: IPM Turmeric Powder, Conventional Turmeric Powder (1.5%–3.5% curcumin), Curcumin Powder, Polished Turmeric, Mother Turmeric, Raw Turmeric, Organic Turmeric Powder, and Organic Turmeric.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div>
      <PageHero
        eyebrow="PRODUCT CATALOGUE / 06 CATEGORIES"
        titlePrefix="Turmeric Products &"
        titleItalic="Specifications."
        description="Six core turmeric categories for manufacturers, wholesalers, processors, and India-based exporters. Curcumin Powder is supplied as a separate product category."
        imageSrc="/images/product-ipm-turmeric.jpg"
        imageAlt="Golden IPM turmeric powder in brass katori bowl with polished turmeric fingers"
        annotationLabel="02 / PRODUCT RANGE"
        annotationText="1.5%–3.5% Curcumin Specs · Bulk Supply"
        ctaLabel="Request Bulk Quote"
        ctaHref="/contact"
      />

      <section className="bg-[#F8F8F4] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={null}>
            <ProductsCatalogClient />
          </Suspense>
        </div>
      </section>

      <BulkCtaBanner />
    </div>
  );
}
