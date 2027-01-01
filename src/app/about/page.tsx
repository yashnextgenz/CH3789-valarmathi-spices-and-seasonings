import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BulkCtaBanner } from "@/components/BulkCtaBanner";
import { PageHero } from "@/components/PageHero";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About",
  description:
    "Valarmathi Spices and Seasonings (VSS) Ã¢â‚¬â€ our farmer-based turmeric sourcing, buyer-specific processing, and domestic B2B supply model across India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="ABOUT VSS / NAMAKKAL, TAMIL NADU"
        titlePrefix="Connecting Indian sourcing with"
        titleItalic="business requirements."
        description="Valarmathi Spices and Seasonings (VSS) is a B2B turmeric and spice ingredient supplier based in Namakkal, Tamil Nadu, focused on farmer-sourced polished turmeric and buyer-specific powder processing across India."
        imageSrc="/images/sourcing-farm.jpg"
        imageAlt="Indian farmer hands holding freshly harvested golden turmeric rhizomes"
        annotationLabel="01 / OUR FOCUS"
        annotationText="Farmer Sourcing Ã‚Â· Domestic B2B Supply"
        ctaLabel="Explore Our Products"
        ctaHref="/products"
      />

      <section className="bg-[#F8F8F4] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <p className="type-label text-[#D4A024]">01 / Business Focus</p>
            <h2 className="type-subheading font-semibold text-[#293F43]">
              Turmeric Sourcing &amp; Buyer-Aligned Processing
            </h2>
            <p className="text-base leading-relaxed text-[#282923]/80">
              At VSS, our core focus is procuring polished turmeric directly
              from farmers and grinding it into IPM and conventional turmeric
              powder tailored to the specifications required by commercial buyers.
            </p>
            <p className="text-base leading-relaxed text-[#282923]/80">
              Alongside turmeric powder, we supply Curcumin Powder as a separate
              product category, as well as Polished Turmeric, Mother Turmeric,
              Raw Turmeric, Organic Turmeric, and Organic Turmeric Powder for
              wholesalers, processors, and manufacturers.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/product-polished-turmeric.jpg"
                alt="Polished whole dried turmeric fingers in burlap sack and wooden tray"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E9EAE4] bg-[#E9EAE4]/45 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-t border-[#293F43]/15 pt-10 lg:grid-cols-3">
            <div>
              <span className="font-serif text-2xl font-bold text-[#D4A024]">
                01
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#293F43]">
                Farmer Sourcing
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#282923]/75">
                We procure polished turmeric directly from farmers and select
                raw materials according to agreed product and IPM or
                conventional sourcing requirements, subject to applicable
                documentation and verification.
              </p>
            </div>

            <div>
              <span className="font-serif text-2xl font-bold text-[#D4A024]">
                02
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#293F43]">
                Processing Approach
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#282923]/75">
                We offer turmeric powder options across 1.5%, 2.0%, 2.5%, 3.0%,
                and 3.5% curcumin specifications to match buyer requirements,
                subject to agreed buyer terms and batch verification.
              </p>
            </div>

            <div>
              <span className="font-serif text-2xl font-bold text-[#D4A024]">
                03
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#293F43]">
                Domestic Supply Model
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#282923]/75">
                VSS supplies customers within India, including masala
                manufacturers, food processors, wholesalers, and India-based
                exporters. Exporters independently manage overseas sales and
                shipments; VSS does not directly export.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-[#E9EAE4] bg-white p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#293F43]">
                Discuss your bulk turmeric requirements
              </h3>
              <p className="mt-1 text-sm text-[#282923]/75">
                Connect with our team in Namakkal, Tamil Nadu for product and
                specification details.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                data-cursor="button"
                className="type-btn inline-flex h-11 items-center gap-2 bg-[#293F43] px-6 text-[#F8F8F4] hover:bg-[#D4A024]"
              >
                <span>Contact VSS</span>
                <span>&rarr;</span>
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="type-btn inline-flex h-11 items-center gap-2 border border-[#293F43]/30 px-6 text-[#293F43] hover:border-[#D4A024] hover:text-[#D4A024]"
              >
                <span>WhatsApp</span>
                <span>&#8599;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <BulkCtaBanner />
    </div>
  );
}
