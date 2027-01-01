import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROCESSING_PAGE_STEPS } from "@/data/vssData";
import { BulkCtaBanner } from "@/components/BulkCtaBanner";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Processing",
  description:
    "How Valarmathi Spices and Seasonings (VSS) manages farmer sourcing, raw material selection, grinding, curcumin specification alignment, and domestic B2B supply.",
  alternates: { canonical: "/processing-supply" },
};

export default function ProcessingSupplyPage() {
  return (
    <div>
      <PageHero
        eyebrow="PROCESSING & SUPPLY / WORKFLOW"
        titlePrefix="From Farmer Procurement to"
        titleItalic="Domestic Bulk Supply."
        description="Our process focuses on procuring polished turmeric from farmers, selecting raw material according to buyer requirements, and preparing turmeric powder to agreed curcumin specifications."
        imageSrc="/images/processing-grinding.jpg"
        imageAlt="Clean stainless steel spice grinding machinery processing golden turmeric powder"
        annotationLabel="03 / PROCESS"
        annotationText="Farmer Selection Ã‚Â· Specification Alignment"
        ctaLabel="Discuss Specifications"
        ctaHref="/contact"
      />

      <section className="bg-[#F8F8F4] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          {PROCESSING_PAGE_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="grid items-center gap-8 border border-[#E9EAE4] bg-white p-6 md:grid-cols-12 md:p-8"
            >
              <div
                className={`relative bg-[#E9EAE4] md:col-span-5 ${
                  idx % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                <span className="type-label text-[#D9773D]">{item.step}</span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#1B3A66] sm:text-3xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#282923]/75">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E9EAE4] bg-[#E9EAE4]/45 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="border border-[#E9EAE4] bg-white p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-bold text-[#1B3A66]">
                IPM &amp; Conventional Categories
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#282923]/75">
                We supply both IPM Turmeric Powder (sourced and processed under
                IPM-related sourcing requirements, subject to applicable
                documentation and verification) and Conventional Turmeric Powder
                across 1.5%, 2.0%, 2.5%, 3.0%, and 3.5% curcumin specifications,
                subject to agreed buyer requirements and batch verification.
              </p>
            </div>

            <div className="border border-[#E9EAE4] bg-white p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-bold text-[#1B3A66]">
                Domestic B2B Supply
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#282923]/75">
                VSS supplies businesses within India, including masala
                manufacturers, food processors, wholesalers, ingredient
                distributors, private label brands, and India-based exporters.
                Indian exporters independently manage their overseas sales and
                shipments; VSS does not directly export.
              </p>
              <Link
                href="/contact"
                className="type-btn mt-6 inline-flex items-center gap-2 border-b border-[#1B3A66] pb-1 text-[#1B3A66] hover:border-[#D9773D] hover:text-[#D9773D]"
              >
                <span>Request Supply Details</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BulkCtaBanner />
    </div>
  );
}
