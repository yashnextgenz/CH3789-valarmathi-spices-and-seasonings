import React from "react";

export function TurmericBotanicalIllustration({
  className = "",
  strokeColor = "#596B54",
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M120 225C118 165 108 105 88 38C118 68 134 128 128 225"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M88 38C105 100 116 155 120 225"
        stroke={strokeColor}
        strokeWidth="0.8"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      <path
        d="M126 220C142 158 165 108 194 62C176 122 156 172 132 222"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M114 222C88 175 62 135 34 108C58 148 84 186 112 224"
        stroke={strokeColor}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M125 220C128 170 135 125 142 84"
        stroke={strokeColor}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M142 84C135 72 138 56 146 46C153 58 153 74 142 84Z"
        stroke={strokeColor}
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <path
        d="M92 238C105 225 135 224 148 238C160 250 154 270 134 274C114 278 86 266 92 238Z"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M145 248C165 244 186 250 194 260C198 266 190 274 176 272C162 270 150 262 145 258"
        stroke={strokeColor}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M95 252C76 256 60 268 58 278C56 286 68 290 80 282C90 275 96 266 100 260"
        stroke={strokeColor}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BlockPrintDivider({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-8 bg-[#B65E43]/55" />
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-3 w-3 text-[#B65E43]"
      >
        <path
          d="M10 2L13 7L18 10L13 13L10 18L7 13L2 10L7 7L10 2Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="10" cy="10" r="1.5" fill="#D4A94E" />
      </svg>
      <span className="h-px flex-1 bg-[#E9EAE4]" />
    </div>
  );
}

export function TextileCornerPattern({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none opacity-[0.06] ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D4A94E' stroke-width='0.9'%3E%3Cpath d='M24 6L29 19L42 24L29 29L24 42L19 29L6 24L19 19Z'/%3E%3Ccircle cx='24' cy='24' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: "48px 48px",
      }}
    />
  );
}
