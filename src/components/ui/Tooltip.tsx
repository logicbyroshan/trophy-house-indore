import React from "react";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: "top" | "bottom";
}

export default function Tooltip({
  content,
  children,
  position = "top",
}: TooltipProps) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md border border-gold/25 bg-ink px-2.5 py-1.5 text-[0.7rem] font-medium text-on-ink opacity-0 shadow-md transition-opacity duration-200 group-hover/tip:opacity-100 ${
          position === "top" ? "bottom-full mb-2" : "top-full mt-2"
        }`}
      >
        {content}
      </span>
    </span>
  );
}
