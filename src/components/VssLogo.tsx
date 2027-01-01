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
  const primaryColor = isLight ? "#F8F8F4" : "#1B3A66";
  const accentColor = "#D9773D";

  return (
    <svg
      viewBox="78 64 1394 682"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M88 74H187L325 590C337 625 352 645 388 645C425 645 444 625 455 590L550 190C567 115 610 77 680 77H815C778 135 795 235 868 268C985 300 1085 375 1097 520C1110 590 1160 633 1228 633C1305 633 1367 572 1367 497C1367 430 1318 372 1240 370L1313 293C1400 322 1462 405 1462 510C1462 632 1365 727 1235 727C1160 727 1098 700 1052 644C1005 700 945 731 868 731C770 731 690 670 653 576L729 502C735 580 790 635 868 635C945 635 1003 575 1003 500C1003 430 955 380 880 360C790 340 715 280 700 165C665 168 650 190 640 235L548 610C528 690 470 735 390 735C310 735 258 690 240 620Z"
        fill={primaryColor}
      />
      <path
        d="M1077 74H1174C1130 150 1175 270 1281 288L1216 358C1100 310 1035 200 1077 74Z"
        fill={accentColor}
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
            isLight ? "text-[#F8F8F4]" : "text-[#1B3A66]"
          }`}
        >
          VALARMATHI
        </span>
        <span
          className="mt-1 font-[var(--font-manrope)] text-[8px] font-semibold uppercase tracking-[0.16em] text-[#D9773D] sm:text-[9.5px] sm:tracking-[0.18em]"
        >
          SPICES AND SEASONINGS
        </span>
      </div>
    </div>
  );
}
