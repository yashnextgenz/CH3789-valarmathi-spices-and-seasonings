"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type CursorVariant = "default" | "image" | "button" | "link";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 520, damping: 36, mass: 0.35 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      if (active) {
        document.documentElement.classList.add("has-custom-cursor");
      } else {
        document.documentElement.classList.remove("has-custom-cursor");
      }
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant("default");
        return;
      }

      if (target.closest('[data-cursor="image"]')) {
        setVariant("image");
      } else if (target.closest('[data-cursor="button"], button')) {
        setVariant("button");
      } else if (target.closest("a")) {
        setVariant("link");
      } else {
        setVariant("default");
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleBlur = () => setVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleBlur);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size =
    variant === "image"
      ? 18
      : variant === "button"
      ? 36
      : variant === "link"
      ? 22
      : 12;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor:
          variant === "image"
            ? "rgba(248, 248, 244, 0.25)"
            : variant === "button"
            ? "rgba(232, 147, 92, 0.95)"
            : variant === "link"
            ? "rgba(27, 58, 102, 0.16)"
            : "rgba(27, 58, 102, 0.1)",
        borderColor:
          variant === "image"
            ? "#F8F8F4"
            : variant === "button"
            ? "#E8935C"
            : "#1B3A66",
      }}
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 30,
        mass: 0.35,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full border-[1.5px] select-none"
    >
      {(variant === "default" || variant === "image") && (
        <span className="h-1 w-1 rounded-full bg-[#E8935C]" />
      )}

      {variant === "button" && (
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[#282923]"
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </motion.span>
      )}
    </motion.div>
  );
}
