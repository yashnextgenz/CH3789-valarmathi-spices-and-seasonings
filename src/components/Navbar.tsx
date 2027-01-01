"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { VssLogo } from "./VssLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Processing", href: "/processing-supply" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 transition-all duration-300 ${scrolled
        ? "bg-[#1B3A66]/95 py-2.5 backdrop-blur-md"
        : "bg-[#1B3A66] py-3.5"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 focus:outline-none"
          aria-label="Valarmathi Spices and Seasonings Home"
        >
          <VssLogo variant="light" compactOnMobile />
        </Link>

        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`type-nav relative py-1.5 transition-colors ${isActive
                  ? "text-[#F8F8F4]"
                  : "text-[#F8F8F4]/65 hover:text-[#F8F8F4]"
                  }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="indigo-nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D9773D]"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href={pathname === "/" ? "/#enquiry-form" : "/contact"}
            data-cursor="button"
            className="type-btn group inline-flex h-10 items-center gap-2 bg-[#D9773D] px-5 text-[#F8F8F4] transition-colors hover:bg-[#F8F8F4] hover:text-[#1B3A66]"
          >
            <span>Get a Bulk Quote</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              &rarr;
            </span>
          </Link>
        </div>

        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-[#F8F8F4] transition-colors hover:border-[#D9773D] hover:text-[#D9773D] focus:outline-none"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#1B3A66] lg:hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-3">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`type-nav block border-b border-white/10 py-3 text-[15px] ${isActive ? "text-[#D9773D]" : "text-[#F8F8F4]"
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-4">
                <Link
                  href={pathname === "/" ? "/#enquiry-form" : "/contact"}
                  className="type-btn flex h-11 w-full items-center justify-center gap-2 bg-[#D9773D] px-5 text-[#F8F8F4] transition-colors hover:bg-[#F8F8F4] hover:text-[#1B3A66]"
                >
                  <span>Get a Bulk Quote</span>
                  <span aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
