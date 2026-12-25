"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { WaterWaveImage } from "./ui/WaterWaveImage";
import {
  CURCUMIN_SPECIFICATIONS,
  PRODUCTS,
  ProductCategoryFilter,
} from "@/data/vssData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const FILTERS: ProductCategoryFilter[] = [
  "All Products",
  "Turmeric Powder",
  "Curcumin Powder",
  "Raw Turmeric",
];

export function ProductsCatalogClient({
  initialProduct,
}: {
  initialProduct?: string;
}) {
  const searchParams = useSearchParams();
  const highlightedProduct = initialProduct || searchParams.get("product") || undefined;
  const [activeFilter, setActiveFilter] =
    useState<ProductCategoryFilter>("All Products");
  const [selectedCurcumin, setSelectedCurcumin] = useState<string>("2.0%");

  const filteredProducts =
    activeFilter === "All Products"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <div className="space-y-14">
      {/* Filter & Curcumin Specification Bar */}
      <div className="border border-[#E9EAE4] bg-white p-6 lg:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="type-label text-[#D67438]">Filter by Category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`type-btn border px-4 py-2 transition-colors ${
                      isActive
                        ? "border-[#293F43] bg-[#293F43] text-[#F8F8F4]"
                        : "border-[#E9EAE4] bg-[#F8F8F4] text-[#282923] hover:border-[#D67438]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#E9EAE4] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="type-label text-[#293F43]">
              Turmeric Powder Curcumin Spec
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CURCUMIN_SPECIFICATIONS.map((spec) => {
                const isSelected = selectedCurcumin === spec.percentage;
                return (
                  <button
                    key={spec.percentage}
                    type="button"
                    onClick={() => setSelectedCurcumin(spec.percentage)}
                    className={`font-[var(--font-manrope)] inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-medium transition-colors ${
                      isSelected
                        ? "border-[#D4A94E] bg-[#D4A94E] text-[#282923]"
                        : "border-[#E9EAE4] bg-[#F8F8F4] text-[#293F43] hover:border-[#D4A94E]"
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" />}
                    <span>{spec.percentage}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-[#282923]/60">
              Applies to IPM &amp; Conventional Turmeric Powder. Curcumin powder
              is a separate product.
            </p>
          </div>
        </div>
      </div>

      {/* Product Rows */}
      <div className="space-y-10">
        {filteredProducts.map((product) => {
          const isHighlighted = highlightedProduct === product.name;
          const specParam = product.supportsCurcuminSpec
            ? selectedCurcumin
            : "Not Applicable / To Be Discussed";
          const contactHref = `/contact?product=${encodeURIComponent(
            product.name
          )}&spec=${encodeURIComponent(specParam)}`;

          return (
            <article
              key={product.id}
              className={`grid border bg-white lg:grid-cols-12 ${
                isHighlighted
                  ? "border-[#D67438] ring-1 ring-[#D67438]"
                  : "border-[#E9EAE4]"
              }`}
            >
              <WaterWaveImage
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                containerClassName="min-h-[260px] bg-[#E9EAE4] lg:col-span-5"
                imageClassName="object-cover"
              />

              <div className="flex flex-col justify-between p-7 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="type-label text-[#D67438]">
                      {product.code} &mdash; {product.category}
                    </span>
                    {product.supportsCurcuminSpec && (
                      <span className="type-label border border-[#E9EAE4] bg-[#F8F8F4] px-3 py-1 text-[10px] text-[#293F43]">
                        Selected: {selectedCurcumin} Curcumin
                      </span>
                    )}
                  </div>

                  <h2 className="type-subheading mt-2 font-semibold text-[#293F43]">
                    {product.name}
                  </h2>

                  <p className="type-body mt-4 text-[#282923]/75">
                    {product.detailedDescription}
                  </p>

                  {product.availableSpecs && (
                    <div className="mt-5">
                      <p className="type-label text-[10.5px] text-[#D67438]">
                        Available Curcumin Specifications
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {product.availableSpecs.map((spec) => (
                          <span
                            key={spec}
                            className="font-[var(--font-manrope)] border border-[#E9EAE4] bg-[#F8F8F4] px-2.5 py-1 text-xs font-medium text-[#293F43]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-5">
                    <p className="type-label text-[10.5px] text-[#D67438]">
                      Business Applications
                    </p>
                    <ul className="mt-2 grid gap-1.5 text-sm text-[#282923]/75 sm:grid-cols-2">
                      {product.applications.map((app) => (
                        <li key={app} className="flex items-center gap-2">
                          <span className="h-1 w-1 bg-[#D4A94E]" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-[#E9EAE4] pt-6 sm:flex-row">
                  <Link
                    href={contactHref}
                    className="type-btn inline-flex h-11 flex-1 items-center justify-center gap-2 bg-[#293F43] px-5 text-[#F8F8F4] transition-colors hover:bg-[#D67438]"
                  >
                    <span>Enquire About {product.name}</span>
                    <span>&rarr;</span>
                  </Link>
                  <a
                    href={buildWhatsAppUrl({
                      product: product.name,
                      curcuminSpec: product.supportsCurcuminSpec
                        ? selectedCurcumin
                        : undefined,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-btn inline-flex h-11 items-center justify-center gap-2 border border-[#596B54] px-5 text-[#596B54] transition-colors hover:bg-[#596B54] hover:text-[#F8F8F4]"
                  >
                    <span>WhatsApp Quote</span>
                    <span>&#8599;</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
