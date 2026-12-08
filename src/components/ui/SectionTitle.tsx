import React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  description,
  align = "center",
  light = false,
  className,
}) => {
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  }[align];

  return (
    <div className={cn("flex flex-col mb-12 md:mb-16", alignClass, className)}>
      {subtitle && (
        <div className="flex items-center gap-2 mb-3">
          <span className="w-6 h-[1.5px] bg-[#d97706]" />
          <span
            className={cn(
              "text-xs md:text-sm uppercase tracking-[0.25em] font-semibold",
              light ? "text-[#f3efe6]" : "text-[#1b4332]"
            )}
          >
            {subtitle}
          </span>
          {align === "center" && (
            <span className="w-6 h-[1.5px] bg-[#d97706]" />
          )}
        </div>
      )}

      <h2
        className={cn(
          "font-serif-luxury text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight leading-tight",
          light ? "text-white" : "text-[#1c1917]"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base md:text-lg leading-relaxed font-light",
            light ? "text-stone-300" : "text-stone-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
