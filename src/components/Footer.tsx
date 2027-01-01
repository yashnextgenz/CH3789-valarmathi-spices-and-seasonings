import React from "react";
import Link from "next/link";
import { COMPANY_INFO, PRODUCTS } from "@/data/vssData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { VssLogo } from "./VssLogo";
import {
  TextileCornerPattern,
  TurmericBotanicalIllustration,
} from "./IndianHeritageMotifs";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1B3A66] text-[#F8F8F4]">
      <TextileCornerPattern className="absolute right-0 top-0 h-36 w-36 md:h-48 md:w-48" />
      <TurmericBotanicalIllustration
        strokeColor="#E8935C"
        className="pointer-events-none absolute -bottom-8 -right-4 hidden h-64 w-52 opacity-[0.08] md:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-7 md:grid-cols-2 md:gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-2.5 md:space-y-5">
            <VssLogo variant="light" />
            <p className="font-serif text-sm italic text-[#E8935C] md:text-lg">
              &ldquo;{COMPANY_INFO.tagline}&rdquo;
            </p>
            <p className="hidden text-sm leading-relaxed text-[#F8F8F4]/75 md:block">
              Valarmathi Spices and Seasonings (VSS) sources polished turmeric
              directly from farmers and supplies turmeric powder, curcumin
              powder, and raw turmeric across India.
            </p>
          </div>

          {/* Navigation & Products side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            <div>
              <h3 className="type-label text-[#E8935C]">Navigation</h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#F8F8F4]/80 md:mt-5 md:space-y-2.5 md:text-sm">
                <li>
                  <Link href="/" className="transition-colors hover:text-[#E8935C]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-[#E8935C]"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="transition-colors hover:text-[#E8935C]"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/processing-supply"
                    className="transition-colors hover:text-[#E8935C]"
                  >
                    Processing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-[#E8935C]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="type-label text-[#E8935C]">Products</h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#F8F8F4]/80 md:mt-5 md:space-y-2.5 md:text-sm">
                {PRODUCTS.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/products?product=${encodeURIComponent(product.name)}`}
                      className="transition-colors hover:text-[#E8935C]"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-2.5 md:space-y-4">
            <h3 className="type-label text-[#E8935C]">Contact</h3>
            <div className="space-y-2 text-xs text-[#F8F8F4]/80 md:space-y-3 md:text-sm">
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 md:block">
                  <a
                    href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                    className="font-medium text-white hover:text-[#E8935C]"
                  >
                    {COMPANY_INFO.primaryPhone}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                    className="block text-[11px] text-[#F8F8F4]/70 hover:text-[#E8935C] md:mt-0.5 md:text-xs"
                  >
                    {COMPANY_INFO.secondaryPhone}
                  </a>
                </div>
                <a
                  href={`tel:${COMPANY_INFO.landline.replace(/[^0-9]/g, "")}`}
                  className="block text-[11px] text-[#F8F8F4]/65 hover:text-[#E8935C] md:text-xs"
                >
                  Landline: {COMPANY_INFO.landline}
                </a>
              </div>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="block hover:text-[#E8935C]"
              >
                {COMPANY_INFO.email}
              </a>

              <address className="not-italic leading-snug text-[#F8F8F4]/75 md:leading-relaxed">
                <span className="md:hidden">{COMPANY_INFO.fullAddress}</span>
                <span className="hidden md:block">
                  {COMPANY_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </address>

              <div className="pt-1 md:pt-0">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-btn inline-flex h-9 items-center gap-2 border border-[#E8935C]/60 px-3.5 text-[#E8935C] transition-colors hover:bg-[#E8935C] hover:text-[#1B3A66] md:h-10 md:px-4"
                >
                  <span>WhatsApp</span>
                  <span>&#8599;</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="type-label mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-[10px] text-[#F8F8F4]/55 sm:flex-row md:mt-14 md:gap-4 md:pt-7">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name} (VSS). All
            rights reserved.
          </p>
          <p>Domestic B2B Supply Within India</p>
        </div>
      </div>
    </footer>
  );
}
