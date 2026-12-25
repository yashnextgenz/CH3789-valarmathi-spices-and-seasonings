"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWidgets() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center border border-[#E9EAE4] bg-[#F8F8F4] text-[#293F43] shadow-sm transition-colors hover:bg-[#293F43] hover:text-[#F8F8F4]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with VSS on WhatsApp"
        className="flex items-center gap-2 border border-[#D4A94E]/60 bg-[#293F43] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#F8F8F4] shadow-md transition-colors hover:bg-[#D67438] hover:border-[#D67438]"
      >
        <MessageCircle className="h-4 w-4 text-[#D4A94E]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
