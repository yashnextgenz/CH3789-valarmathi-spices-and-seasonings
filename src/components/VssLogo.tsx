import React from "react";

interface VssLogoProps {
  variant?: "dark" | "light";
  layout?: "horizontal" | "stacked" | "monogram";
  compactOnMobile?: boolean;
  className?: string;
}

export function VssMonogram({
  variant = "dark",
  className = "h-9 w-16",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const isLight = variant === "light";
  const primaryColor = isLight ? "#F8F8F4" : "#293F43";
  const accentColor = isLight ? "#D67438" : "#D67438";

  return (
    <svg
      viewBox="0 0 104 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 9L24.5 47.5C26 51.8 31.5 51.8 33 47.5L42.5 18C44.5 11.8 49 10.5 54 11.5C50 15.5 51.5 21 57.5 24.5L64.5 28.5C70 31.8 71.5 39 67.5 45C63.5 51 54 52 47.5 47.5C44.5 45.5 42.5 42.5 41.8 39"
        stroke={primaryColor}
        strokeWidth="7.6"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M66.5 44.5C70.5 50.5 79 52 85.5 48C92 44 93.5 35.5 88.5 29.5C86.2 26.8 83 25 79.5 23.5"
        stroke={primaryColor}
        strokeWidth="7.6"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        d="M71.5 9C71.2 15.5 74.2 20.5 80.5 23"
        stroke={accentColor}
        strokeWidth="7.6"
        strokeLinecap="butt"
      />
    </svg>
  );
}

export function VssLogo({
  variant = "dark",
  layout = "horizontal",
  compactOnMobile = false,
  className = "",
}: VssLogoProps) {
  const isLight = variant === "light";

  if (layout === "monogram") {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <VssMonogram variant={variant} className="h-9 w-16" />
      </div>
    );
  }

  const isStacked = layout === "stacked";

  return (
    <div
      className={`inline-flex ${
        isStacked ? "flex-col items-start gap-2" : "items-center gap-3"
      } ${className}`}
    >
      <VssMonogram
        variant={variant}
        className="h-8 w-14 shrink-0 sm:h-9 sm:w-16"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-semibold tracking-[0.08em] sm:text-[1.25rem] ${
            isLight ? "text-[#F8F8F4]" : "text-[#293F43]"
          }`}
        >
          VALARMATHI
        </span>
        <span
          className={`mt-1 font-[var(--font-manrope)] text-[9px] font-medium uppercase tracking-[0.18em] sm:text-[9.5px] ${
            compactOnMobile ? "hidden sm:block" : "block"
          } ${isLight ? "text-[#D67438]" : "text-[#D67438]"}`}
        >
          SPICES AND SEASONINGS
        </span>
      </div>
    </div>
  );
}
