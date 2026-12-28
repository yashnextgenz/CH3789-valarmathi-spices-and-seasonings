"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO, PRODUCTS } from "@/data/vssData";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/whatsapp";
import { BlockPrintDivider } from "./IndianHeritageMotifs";

const PRODUCT_OPTIONS = PRODUCTS.map((p) => p.name);
const CURCUMIN_OPTIONS = [
  "1.5%",
  "2.0%",
  "2.5%",
  "3.0%",
  "3.5%",
  "Not Applicable / To Be Discussed",
];

interface EnquiryFormProps {
  initialProduct?: string;
  initialSpec?: string;
  id?: string;
}

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  curcuminSpec: string;
  quantity: string;
  message: string;
}

export function EnquiryForm({
  initialProduct = "",
  initialSpec = "",
  id = "enquiry-form",
}: EnquiryFormProps) {
  const searchParams = useSearchParams();
  const paramProduct = initialProduct || searchParams.get("product") || "";
  const paramSpec = initialSpec || searchParams.get("spec") || "";

  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    phone: "",
    email: "",
    product: paramProduct || "IPM Turmeric Powder",
    curcuminSpec: paramSpec || "2.0%",
    quantity: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isTurmericPowder =
    form.product === "IPM Turmeric Powder" ||
    form.product === "Conventional Turmeric Powder";

  useEffect(() => {
    if (paramProduct) {
      const supportsSpec =
        paramProduct === "IPM Turmeric Powder" ||
        paramProduct === "Conventional Turmeric Powder";
      setForm((prev) => ({
        ...prev,
        product: paramProduct,
        curcuminSpec: supportsSpec
          ? paramSpec ||
            (prev.curcuminSpec === "Not Applicable / To Be Discussed"
              ? "2.0%"
              : prev.curcuminSpec)
          : "Not Applicable / To Be Discussed",
      }));
    } else if (paramSpec) {
      setForm((prev) => ({ ...prev, curcuminSpec: paramSpec }));
    }
  }, [paramProduct, paramSpec]);

  useEffect(() => {
    const handlePreselect = (e: Event) => {
      const detail = (e as CustomEvent<{ product?: string; spec?: string }>)
        .detail;
      if (!detail) return;
      setSubmitted(false);
      setForm((prev) => {
        const nextProduct = detail.product || prev.product;
        const supportsSpec =
          nextProduct === "IPM Turmeric Powder" ||
          nextProduct === "Conventional Turmeric Powder";
        return {
          ...prev,
          product: nextProduct,
          curcuminSpec: detail.spec
            ? detail.spec
            : supportsSpec
            ? prev.curcuminSpec === "Not Applicable / To Be Discussed"
              ? "2.0%"
              : prev.curcuminSpec
            : "Not Applicable / To Be Discussed",
        };
      });
    };

    window.addEventListener("vss:select-enquiry", handlePreselect);
    return () =>
      window.removeEventListener("vss:select-enquiry", handlePreselect);
  }, []);

  const handleProductChange = (value: string) => {
    const supportsSpec =
      value === "IPM Turmeric Powder" ||
      value === "Conventional Turmeric Powder";
    setForm((prev) => ({
      ...prev,
      product: value,
      curcuminSpec: supportsSpec
        ? prev.curcuminSpec === "Not Applicable / To Be Discussed"
          ? "2.0%"
          : prev.curcuminSpec
        : "Not Applicable / To Be Discussed",
    }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.company.trim()) nextErrors.company = "Company is required.";

    const digitsOnly = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      nextErrors.phone = "Mobile number is required.";
    } else if (digitsOnly.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 280);
  };

  const whatsappLink = buildWhatsAppUrl({
    product: form.product,
    curcuminSpec: isTurmericPowder ? form.curcuminSpec : "Not Applicable",
    quantity: form.quantity,
    name: form.name,
    company: form.company,
    phone: form.phone,
    email: form.email,
    message: form.message,
  });

  const mailtoLink = buildMailtoUrl({
    product: form.product,
    curcuminSpec: isTurmericPowder ? form.curcuminSpec : "Not Applicable",
    quantity: form.quantity,
    name: form.name,
    company: form.company,
    phone: form.phone,
    email: form.email,
    message: form.message,
  });

  const inputClass =
    "mt-1.5 w-full border border-[#E9EAE4] bg-[#F8F8F4] px-3.5 py-2.5 text-sm text-[#282923] placeholder:text-[#282923]/40 focus:border-[#293F43] focus:bg-white focus:outline-none";

  return (
    <section
      id={id}
      className="scroll-mt-20 bg-[#F8F8F4] py-20 lg:py-24"
      aria-labelledby="enquiry-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="type-label text-[#D4A024]">Contact VSS</p>
              <h2
                id="enquiry-heading"
                className="type-section mt-3 font-semibold text-[#293F43]"
              >
                Let&apos;s talk <span className="italic font-normal">business.</span>
              </h2>
              <BlockPrintDivider className="mt-5 max-w-xs" />
            </div>

            <div className="space-y-6 text-sm text-[#282923]">
              <div>
                <p className="type-label text-[#282923]/55">Company</p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#293F43]">
                  {COMPANY_INFO.name}
                </p>
              </div>

              <div>
                <p className="type-label text-[#282923]/55">Phone</p>
                <a
                  href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                  className="mt-1 block text-base font-medium text-[#293F43] hover:text-[#D4A024]"
                >
                  {COMPANY_INFO.primaryPhone}
                </a>
                <a
                  href={`tel:${COMPANY_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                  className="mt-0.5 block text-sm text-[#282923]/75 hover:text-[#D4A024]"
                >
                  {COMPANY_INFO.secondaryPhone}
                </a>
                <a
                  href={`tel:${COMPANY_INFO.landline.replace(/[^0-9]/g, "")}`}
                  className="mt-0.5 block text-xs text-[#282923]/65 hover:text-[#D4A024]"
                >
                  Landline: {COMPANY_INFO.landline}
                </a>
              </div>

              <div>
                <p className="type-label text-[#282923]/55">Email</p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-1 block font-medium text-[#293F43] hover:text-[#D4A024]"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div>
                <p className="type-label text-[#282923]/55">Address</p>
                <address className="mt-1 not-italic leading-relaxed text-[#282923]/80">
                  {COMPANY_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Form */}
          <div className="border border-[#E9EAE4] bg-white p-7 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="space-y-6 py-4">
                <CheckCircle2 className="h-9 w-9 text-[#596B54]" />
                <div>
                  <h3 className="type-subheading font-semibold text-[#293F43]">
                    Enquiry ready to send.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#282923]/75">
                    Thank you, <span className="font-medium">{form.name}</span>.
                    Select WhatsApp or Email below to send your enquiry for{" "}
                    <span className="font-medium text-[#293F43]">
                      {form.product}
                    </span>
                    {isTurmericPowder ? ` (${form.curcuminSpec} Curcumin)` : ""}{" "}
                    directly to our team.
                  </p>
                </div>

                <div className="border border-[#E9EAE4] bg-[#F8F8F4] p-5 text-sm space-y-1.5">
                  <p>
                    <span className="text-[#282923]/60">Company:</span>{" "}
                    <span className="font-medium">{form.company}</span>
                  </p>
                  <p>
                    <span className="text-[#282923]/60">Product:</span>{" "}
                    <span className="font-medium">{form.product}</span>
                  </p>
                  {isTurmericPowder && (
                    <p>
                      <span className="text-[#282923]/60">Curcumin Spec:</span>{" "}
                      <span className="font-medium">{form.curcuminSpec}</span>
                    </p>
                  )}
                  {form.quantity && (
                    <p>
                      <span className="text-[#282923]/60">
                        Approximate Quantity:
                      </span>{" "}
                      <span className="font-medium">{form.quantity}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-btn inline-flex h-11 flex-1 items-center justify-center gap-2 bg-[#293F43] px-5 text-[#F8F8F4] transition-colors hover:bg-[#596B54]"
                  >
                    <span>Send via WhatsApp</span>
                    <span>&#8599;</span>
                  </a>
                  <a
                    href={mailtoLink}
                    className="type-btn inline-flex h-11 flex-1 items-center justify-center gap-2 border border-[#293F43]/30 px-5 text-[#293F43] transition-colors hover:bg-[#F8F8F4]"
                  >
                    <span>Open Email Draft</span>
                    <span>&rarr;</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-medium text-[#D4A024] underline underline-offset-4"
                >
                  Edit enquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${id}-name`}
                      className="type-label block text-[#282923]"
                    >
                      Name <span className="text-[#D4A024]">*</span>
                    </label>
                    <input
                      id={`${id}-name`}
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#D4A024]">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-company`}
                      className="type-label block text-[#282923]"
                    >
                      Company <span className="text-[#D4A024]">*</span>
                    </label>
                    <input
                      id={`${id}-company`}
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          company: e.target.value,
                        }))
                      }
                      placeholder="Company name"
                      className={inputClass}
                    />
                    {errors.company && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#D4A024]">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${id}-phone`}
                      className="type-label block text-[#282923]"
                    >
                      Mobile <span className="text-[#D4A024]">*</span>
                    </label>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#D4A024]">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-email`}
                      className="type-label block text-[#282923]"
                    >
                      Email <span className="text-[#D4A024]">*</span>
                    </label>
                    <input
                      id={`${id}-email`}
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@company.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#D4A024]">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${id}-product`}
                      className="type-label block text-[#282923]"
                    >
                      Product
                    </label>
                    <select
                      id={`${id}-product`}
                      value={form.product}
                      onChange={(e) => handleProductChange(e.target.value)}
                      className={inputClass}
                    >
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-curcumin`}
                      className="type-label block text-[#282923]"
                    >
                      Curcumin Specification
                    </label>
                    <select
                      id={`${id}-curcumin`}
                      value={form.curcuminSpec}
                      disabled={!isTurmericPowder}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          curcuminSpec: e.target.value,
                        }))
                      }
                      className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-55`}
                    >
                      {CURCUMIN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1 text-[11px] text-[#282923]/55">
                      {isTurmericPowder
                        ? "Applies to IPM & Conventional Turmeric Powder."
                        : "Conditionally applies to turmeric powder products."}
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${id}-quantity`}
                    className="type-label block text-[#282923]"
                  >
                    Approximate Quantity
                  </label>
                  <input
                    id={`${id}-quantity`}
                    type="text"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, quantity: e.target.value }))
                    }
                    placeholder="e.g., 500 kg, 2 Metric Tons"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${id}-message`}
                    className="type-label block text-[#282923]"
                  >
                    Message
                  </label>
                  <textarea
                    id={`${id}-message`}
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share delivery location within India or specification notes..."
                    className={inputClass}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="type-btn inline-flex h-12 w-full items-center justify-center gap-2 bg-[#293F43] px-6 text-[#F8F8F4] transition-colors hover:bg-[#D4A024] disabled:opacity-65"
                  >
                    <span>
                      {isSubmitting ? "Preparing..." : "Submit Enquiry"}
                    </span>
                    <span>&rarr;</span>
                  </button>
                  <p className="mt-2.5 text-center text-[11px] text-[#282923]/55">
                    Submits via WhatsApp with prefilled details or generates an
                    email draft.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
