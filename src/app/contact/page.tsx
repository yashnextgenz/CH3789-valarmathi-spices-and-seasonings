import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { COMPANY_INFO } from "@/data/vssData";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Valarmathi Spices and Seasonings (VSS) in Namakkal, Tamil Nadu for bulk turmeric powder, curcumin powder, and raw turmeric B2B enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="CONTACT VSS / B2B ENQUIRY DESK"
        titlePrefix="Bulk Supply &"
        titleItalic="Enquiries."
        description="Reach out to Valarmathi Spices and Seasonings (VSS) via enquiry form, WhatsApp, phone, or email to discuss your turmeric product requirements."
        imageSrc="/images/bulk-supply-banner.jpg"
        imageAlt="Rich golden turmeric powder and whole raw turmeric roots"
        annotationLabel="04 / DIRECT DESK"
        annotationText="Namakkal, Tamil Nadu · +91 99446 58869"
      />

      <Suspense fallback={null}>
        <EnquiryForm />
      </Suspense>

      <section className="border-t border-[#E9EAE4] bg-[#E9EAE4]/45 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold text-[#293F43]">
              Location &ndash; Namakkal, Tamil Nadu
            </h2>
            <p className="mt-1 text-sm text-[#282923]/75">
              {COMPANY_INFO.fullAddress}
            </p>
          </div>
          <div className="border border-[#E9EAE4] bg-white p-2">
            <iframe
              title="Valarmathi Spices and Seasonings Location Map"
              src="https://maps.google.com/maps?q=Kattukottai%2C%20Oduvankurichi%2C%20Rasipuram%2C%20Namakkal%2C%20Tamil%20Nadu%20637406&t=&z=12&ie=UTF8&iwloc=&output=embed"
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
