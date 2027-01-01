import React from "react";
import Link from "next/link";
import { AnimatedEyebrow, MaskText } from "./MotionPrimitives";
import {
  TextileCornerPattern,
  TurmericBotanicalIllustration,
} from "./IndianHeritageMotifs";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function BulkCtaBanner() {
  return (
    <section className="relative overflow-hidden bg-[#1B3A66] py-20 text-[#F8F8F4] lg:py-28">
      <TextileCornerPattern className="absolute left-0 top-0 h-56 w-56" />
      <TurmericBotanicalIllustration
        strokeColor="#E8935C"
        className="pointer-events-none absolute -bottom-10 right-6 h-72 w-56 opacity-[0.1] lg:right-16"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedEyebrow className="text-[#E8935C]">Bulk B2B Supply</AnimatedEyebrow>
        <h2 className="type-section mt-4 font-semibold text-white">
          <MaskText>
            Have a turmeric <span className="italic font-normal">requirement?</span>
          </MaskText>
        </h2>
        <p className="type-body mx-auto mt-4 max-w-xl text-[#F8F8F4]/80">
          Let&apos;s discuss your product, preferred specifications and bulk
          supply requirements.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/#enquiry-form"
            data-cursor="button"
            className="type-btn group inline-flex h-12 w-full items-center justify-center gap-2 bg-[#D9773D] px-7 text-[#F8F8F4] transition-colors hover:bg-[#F8F8F4] hover:text-[#1B3A66] sm:w-auto"
          >
            <span>Request a Bulk Quote</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="type-btn inline-flex h-12 w-full items-center justify-center gap-2 border border-[#F8F8F4]/30 px-7 text-[#F8F8F4] transition-colors hover:border-[#E8935C] hover:text-[#E8935C] sm:w-auto"
          >
            <span>Connect on WhatsApp</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
