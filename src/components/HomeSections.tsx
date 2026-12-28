"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { WaterWaveImage } from "./ui/WaterWaveImage";
import {
  CURCUMIN_SPECIFICATIONS,
  HERITAGE_PROCESS_STEPS,
  PRODUCTS,
  WHO_WE_SERVE,
} from "@/data/vssData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  AnimatedAccentLine,
  AnimatedEyebrow,
  MaskText,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";
import {
  BlockPrintDivider,
  TextileCornerPattern,
  TurmericBotanicalIllustration,
} from "./IndianHeritageMotifs";

function triggerEnquirySelection(product?: string, spec?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("vss:select-enquiry", {
        detail: { product, spec },
      })
    );
    const el = document.getElementById("enquiry-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-[#F8F8F4] pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Subtle textile-inspired pattern in top-left corner */}
      <TextileCornerPattern className="absolute left-0 top-16 h-60 w-60 opacity-[0.04]" />

      <div className="relative mx-auto w-full max-w-7xl flex-1 px-4 pb-10 sm:px-6 lg:flex lg:items-center lg:px-8 lg:pb-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="relative z-10 lg:col-span-6">
            <AnimatedEyebrow immediate className="text-[#D4A024]">
              VALARMATHI SPICES &amp; SEASONINGS / INDIA
            </AnimatedEyebrow>

            <h1 className="type-hero mt-4 font-semibold text-[#293F43]">
              <MaskText immediate delay={0.05}>
                The Essence of
              </MaskText>
              <MaskText
                immediate
                delay={0.16}
                className="mt-1 italic font-normal text-[#D4A024]"
              >
                Indian Turmeric.
              </MaskText>
            </h1>

            <AnimatedAccentLine immediate delay={0.3} className="mt-5 w-24" />
            <BlockPrintDivider className="mt-3 max-w-[200px]" />

            <motion.div
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="mt-5 space-y-3"
            >
              <p className="font-serif text-xl font-medium leading-snug text-[#293F43] sm:text-2xl">
                Rooted in farmer sourcing. Prepared for modern ingredient
                requirements.
              </p>
              <p className="type-body max-w-xl text-[#282923]/75">
                VSS sources polished turmeric from farmers and supplies IPM and
                conventional turmeric powder processed to buyer specifications.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.9, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#products"
                data-cursor="button"
                className="type-btn group inline-flex h-12 items-center justify-center gap-2.5 bg-[#293F43] px-7 text-[#F8F8F4] transition-colors hover:bg-[#D4A024]"
              >
                <span>Explore Our Products</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>

              <a
                href="#enquiry-form"
                data-cursor="button"
                className="type-btn group inline-flex h-12 items-center justify-center gap-2 border border-[#D4A024]/55 px-7 text-[#293F43] transition-colors hover:border-[#D4A024] hover:bg-[#D4A024]/5 hover:text-[#D4A024]"
              >
                <span>Discuss Your Requirements</span>
                <span
                  aria-hidden="true"
                  className="text-[#D4A024] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  &#8599;
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Layered Indigo Accent Panel + Large Editorial Visual */}
          <div className="relative lg:col-span-6">
            {/* Deep Indian Indigo visual panel behind right/bottom edge */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-3 top-8 left-8 bg-[#293F43] sm:-bottom-6 sm:-right-5 sm:left-10"
            />

            {/* Small botanical illustration near image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.16 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="pointer-events-none absolute -left-10 -top-10 z-0 hidden sm:block"
            >
              <TurmericBotanicalIllustration
                strokeColor="#596B54"
                className="h-44 w-36"
              />
            </motion.div>

            {/* Vertical editorial metadata */}
            <div
              aria-hidden="true"
              className="type-label absolute -right-7 top-10 z-20 hidden text-[10px] text-[#293F43]/70 xl:block"
              style={{ writingMode: "vertical-rl" }}
            >
              NAMAKKAL, TAMIL NADU &mdash; INDIA
            </div>

            {/* Hero Image Container with Parallax & Cursor "VIEW" state */}
            <motion.div
              initial={{ clipPath: "inset(4% 0% 0% 0%)", opacity: 0.92 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              data-cursor="image"
              className="relative z-10 overflow-hidden bg-[#E9EAE4] shadow-lg"
            >
              <motion.div
                style={{ y: imageParallaxY }}
                className="relative aspect-[4/3] w-full scale-[1.03]"
              >
                <WaterWaveImage
                  src="/images/hero-turmeric.jpg"
                  alt="Indian turmeric still life with fresh turmeric roots, polished turmeric fingers, and golden turmeric powder in traditional brass bowls"
                  fill
                  preload={true}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  containerClassName="h-full w-full"
                  imageClassName="object-cover"
                />
              </motion.div>

              {/* Subtle product-related annotation */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#293F43]/95 px-5 py-3 text-[#F8F8F4]">
                <span className="type-label text-[10px] text-[#D4A94E]">
                  01 / B2B Ingredient Supply
                </span>
                <span className="font-[var(--font-dm-sans)] text-xs text-[#F8F8F4]/85">
                  Polished Fingers &middot; IPM &amp; Conventional Powder &middot; 1.5%&ndash;3.5% Curcumin
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slim Bottom Info Strip */}
      <div className="relative z-10 border-y border-[#E9EAE4] bg-[#F8F8F4]">
        <div className="type-label mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-3.5 text-[#282923]/75 sm:justify-between sm:px-6 lg:px-8">
          <span>Farmer Sourcing</span>
          <span className="hidden text-[#D4A024] sm:inline">/</span>
          <span>Buyer-Specific Processing</span>
          <span className="hidden text-[#D4A024] sm:inline">/</span>
          <span>Domestic B2B Supply</span>
        </div>
      </div>
    </section>
  );
}

export function IntroducingVssSection() {
  return (
    <section className="bg-[#F8F8F4] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="relative lg:col-span-5">
          <TurmericBotanicalIllustration
            strokeColor="#596B54"
            className="pointer-events-none -top-10 right-0 hidden h-44 w-36 opacity-[0.14] lg:absolute lg:block"
          />

          <AnimatedEyebrow className="text-[#D4A024]">01 / ABOUT VSS</AnimatedEyebrow>
          <h2 className="type-section mt-3 font-semibold text-[#293F43]">
            <MaskText>Rooted in Indian sourcing.</MaskText>
            <MaskText delay={0.08} className="italic font-normal">
              Focused on your business.
            </MaskText>
          </h2>
          <BlockPrintDivider className="mt-5 max-w-[180px]" />

          <p className="type-body mt-6 text-[#282923]/80">
            Valarmathi Spices and Seasonings focuses on sourcing polished
            turmeric from farmers and processing it into IPM and conventional
            turmeric powder according to buyer specifications.
          </p>

          <div className="mt-8">
            <Link
              href="/about"
              data-cursor="button"
              className="type-btn group inline-flex items-center gap-2 border-b border-[#293F43] pb-1 text-[#293F43] transition-colors hover:border-[#D4A024] hover:text-[#D4A024]"
            >
              <span>Discover VSS</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <WaterWaveImage
            src="/images/sourcing-farm.jpg"
            alt="Indian farmer hands holding freshly harvested turmeric rhizomes"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            containerClassName="aspect-[16/10] w-full"
            imageClassName="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function ProductCollectionSection() {
  return (
    <section
      id="products"
      className="scroll-mt-20 border-t border-[#E9EAE4] bg-[#F8F8F4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <AnimatedEyebrow className="text-[#D4A024]">02 / PRODUCT COLLECTION</AnimatedEyebrow>
            <h2 className="type-section mt-3 font-semibold text-[#293F43]">
              <MaskText>Pure ingredients.</MaskText>
              <MaskText delay={0.08} className="italic font-normal">
                Different possibilities.
              </MaskText>
            </h2>
            <p className="type-body mt-3 text-[#282923]/75">
              Explore our range of turmeric products for manufacturers,
              processors, wholesalers and Indian exporters.
            </p>
          </div>

          <Link
            href="/products"
            data-cursor="button"
            className="type-btn group inline-flex items-center gap-2 self-start border-b border-[#293F43] pb-1 text-[#293F43] hover:border-[#D4A024] hover:text-[#D4A024] md:self-auto"
          >
            <span>View All Products</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </Reveal>

        <StaggerContainer className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <StaggerItem key={product.id}>
              <article className="group flex h-full flex-col border-b border-[#E9EAE4] pb-6">
                <WaterWaveImage
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  containerClassName="aspect-[4/3] w-full bg-[#E9EAE4]"
                  imageClassName="object-cover"
                />

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="type-label text-[#D4A024]">
                      {product.code}
                    </span>
                    <span className="type-label text-[10px] text-[#282923]/55">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-[1.7rem] font-semibold leading-snug text-[#293F43]">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[#282923]/75">
                    {product.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between pt-2">
                    <button
                      type="button"
                      data-cursor="button"
                      onClick={() => triggerEnquirySelection(product.name)}
                      className="type-btn group/btn inline-flex items-center gap-2 text-[#293F43] transition-colors hover:text-[#D4A024]"
                    >
                      <span>Enquire</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      >
                        &rarr;
                      </span>
                    </button>

                    <a
                      href={buildWhatsAppUrl({ product: product.name })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-btn text-[11px] text-[#596B54] hover:text-[#D4A024]"
                    >
                      WhatsApp &#8599;
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function SpecificationsSection() {
  const [selectedSpec, setSelectedSpec] = useState("2.5%");

  return (
    <section
      id="specifications"
      className="relative scroll-mt-20 overflow-hidden bg-[#293F43] py-20 text-[#F8F8F4] lg:py-28"
    >
      <TextileCornerPattern className="absolute right-0 top-0 h-56 w-56" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <AnimatedEyebrow className="text-[#D4A94E]">
            03 / TURMERIC SPECIFICATIONS
          </AnimatedEyebrow>
          <h2 className="type-section mt-3 font-semibold text-white">
            <MaskText>Made to meet your</MaskText>
            <MaskText delay={0.08} className="italic font-normal">
              requirements.
            </MaskText>
          </h2>
          <p className="type-body mt-4 text-[#F8F8F4]/80">
            Turmeric powder available with different curcumin specifications,
            subject to agreed requirements and batch verification.
          </p>
        </Reveal>

        <StaggerContainer className="mt-14 grid gap-6 border-y border-white/15 py-10 sm:grid-cols-2 lg:grid-cols-5">
          {CURCUMIN_SPECIFICATIONS.map((spec) => {
            const isSelected = selectedSpec === spec.percentage;
            return (
              <StaggerItem key={spec.percentage}>
                <button
                  type="button"
                  onClick={() => setSelectedSpec(spec.percentage)}
                  className={`flex h-full w-full flex-col justify-between border-l pl-5 text-left transition-colors ${
                    isSelected
                      ? "border-[#D4A94E]"
                      : "border-white/15 hover:border-[#D4A94E]/60"
                  }`}
                >
                  <div>
                    <p
                      className={`font-[var(--font-manrope)] text-5xl font-semibold tracking-tight ${
                        isSelected ? "text-[#D4A94E]" : "text-white"
                      }`}
                    >
                      {spec.percentage}
                    </p>
                    <p className="type-label mt-2 text-[10.5px] text-[#D4A94E]">
                      Curcumin Spec
                    </p>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#F8F8F4]/70">
                    {spec.summary}
                  </p>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <Reveal
          delay={0.1}
          className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center"
        >
          <p className="max-w-xl text-xs leading-relaxed text-[#F8F8F4]/75">
            Clarification: These percentages represent{" "}
            <span className="font-medium text-[#D4A94E]">
              turmeric powder curcumin specifications
            </span>
            . Curcumin powder is a separate product.
          </p>

          <button
            type="button"
            data-cursor="button"
            onClick={() =>
              triggerEnquirySelection("IPM Turmeric Powder", selectedSpec)
            }
            className="type-btn group inline-flex h-12 items-center gap-2 self-start bg-[#D4A94E] px-6 text-[#282923] transition-colors hover:bg-[#F8F8F4] sm:self-auto"
          >
            <span>Discuss Specifications ({selectedSpec})</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}

export function OurProcessSection() {
  return (
    <section className="relative bg-[#F8F8F4] py-20 lg:py-28">
      <TurmericBotanicalIllustration
        strokeColor="#596B54"
        className="pointer-events-none absolute right-8 top-14 hidden h-48 w-36 opacity-[0.09] lg:block"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <AnimatedEyebrow className="text-[#D4A024]">Our Process</AnimatedEyebrow>
          <h2 className="type-section mt-3 font-semibold text-[#293F43]">
            <MaskText>From farm sourcing to</MaskText>
            <MaskText delay={0.08} className="italic font-normal">
              business supply.
            </MaskText>
          </h2>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-[#E9EAE4] lg:block"
          />

          <StaggerContainer className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.num} className="relative">
                <div className="relative z-10 inline-flex items-baseline gap-2.5 bg-[#F8F8F4] pr-4">
                  <span className="font-[var(--font-manrope)] text-3xl font-semibold text-[#293F43]">
                    {step.num}
                  </span>
                  <span className="type-label text-[#D4A024]">
                    &mdash; {step.label}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-[#282923]/80">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

export function WhoWeServeSection() {
  return (
    <section className="border-t border-[#E9EAE4] bg-[#E9EAE4]/45 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <AnimatedEyebrow className="text-[#D4A024]">Who We Serve</AnimatedEyebrow>
          <h2 className="type-section mt-3 font-semibold text-[#293F43]">
            <MaskText>Supporting the businesses behind</MaskText>
            <MaskText delay={0.08} className="italic font-normal">
              India&apos;s spice industry.
            </MaskText>
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-x-10 gap-y-8 border-t border-[#293F43]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHO_WE_SERVE.map((item, idx) => (
            <StaggerItem
              key={item.title}
              className="border-b border-[#293F43]/10 pb-6"
            >
              <span className="type-label text-[10.5px] text-[#D4A024]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#293F43]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#282923]/75">
                {item.description}
              </p>
            </StaggerItem>
          ))}

          <StaggerItem className="border-b border-[#D4A024]/40 pb-6">
            <span className="type-label text-[10.5px] text-[#596B54]">
              Domestic Scope
            </span>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#293F43]">
              India-Based Supply
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#282923]/80">
              VSS supplies customers within India, including Indian exporters who
              independently manage their overseas sales and shipments. VSS does
              not directly export.
            </p>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
