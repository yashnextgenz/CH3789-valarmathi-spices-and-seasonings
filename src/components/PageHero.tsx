import React from "react";
import Link from "next/link";
import { WaterWaveImage } from "./ui/WaterWaveImage";
import {
  AnimatedAccentLine,
  AnimatedEyebrow,
  MaskText,
} from "./MotionPrimitives";
import {
  BlockPrintDivider,
  TextileCornerPattern,
  TurmericBotanicalIllustration,
} from "./IndianHeritageMotifs";

interface PageHeroProps {
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  annotationLabel: string;
  annotationText: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function PageHero({
  eyebrow,
  titlePrefix,
  titleItalic,
  description,
  imageSrc,
  imageAlt,
  annotationLabel,
  annotationText,
  ctaLabel,
  ctaHref,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E9EAE4] bg-[#F8F8F4] pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20">
      <TextileCornerPattern className="absolute left-0 top-16 h-56 w-56 opacity-[0.04]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="relative z-10 lg:col-span-7">
            <AnimatedEyebrow immediate className="text-[#D4A024]">
              {eyebrow}
            </AnimatedEyebrow>
            <h1 className="type-section mt-3 font-semibold text-[#293F43]">
              <MaskText immediate delay={0.05}>
                {titlePrefix}
              </MaskText>
              <MaskText
                immediate
                delay={0.14}
                className="italic font-normal text-[#D4A024]"
              >
                {titleItalic}
              </MaskText>
            </h1>

            <AnimatedAccentLine immediate delay={0.25} className="mt-5 w-20" />
            <BlockPrintDivider className="mt-3 max-w-[200px]" />

            <p className="type-body mt-5 max-w-2xl text-[#282923]/75">
              {description}
            </p>

            {ctaLabel && ctaHref && (
              <div className="mt-7">
                <Link
                  href={ctaHref}
                  data-cursor="button"
                  className="type-btn group inline-flex h-11 items-center gap-2 bg-[#293F43] px-6 text-[#F8F8F4] transition-colors hover:bg-[#D4A024]"
                >
                  <span>{ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Layered Indigo Frame + WaterWaveImage */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-3 left-6 top-6 bg-[#293F43]"
            />

            <TurmericBotanicalIllustration
              strokeColor="#596B54"
              className="pointer-events-none -left-10 -top-10 hidden h-36 w-28 opacity-[0.14] sm:absolute sm:block"
            />

            <div className="relative z-10 overflow-hidden bg-[#E9EAE4] shadow-md">
              <WaterWaveImage
                src={imageSrc}
                alt={imageAlt}
                fill
                preload={true}
                sizes="(max-width: 1024px) 100vw, 42vw"
                containerClassName="aspect-[4/3] w-full"
                imageClassName="object-cover"
              />
              <div className="flex items-center justify-between gap-3 border-t border-white/15 bg-[#293F43]/95 px-4 py-2.5 text-[#F8F8F4]">
                <span className="type-label text-[10px] text-[#D4A94E]">
                  {annotationLabel}
                </span>
                <span className="font-[var(--font-dm-sans)] text-xs text-[#F8F8F4]/80">
                  {annotationText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

