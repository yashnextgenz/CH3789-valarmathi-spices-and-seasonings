import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#F8F8F4] px-4 pt-24 pb-16">
      <div className="max-w-lg text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D67438]">
          404 &mdash; Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#293F43] sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#282923]/75">
          Explore our turmeric product collection or reach out to our team for
          bulk B2B enquiries.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#293F43] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F8F4] hover:bg-[#D67438]"
          >
            <span>&larr;</span>
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center border border-[#293F43]/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#293F43] hover:border-[#D67438]"
          >
            View Products
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#596B54] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F8F4] hover:bg-[#293F43]"
          >
            <span>WhatsApp</span>
            <span>&#8599;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
