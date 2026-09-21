"use client";

import { cn } from "@/lib/utils";
import { CrossIcon, HexagonIcon } from "./icons";

interface BackButtonProps {
  onClick: () => void;
  shown: boolean;
  className?: string;
}

/** "BACK ⬡×" — source `.button-occRe4-`, positioned top/right 1.6667em of label-l. */
export function BackButton({ onClick, shown, className }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group fc-fluid [--fs-min:18px] [--fs-delta:6] absolute top-[1.6666666667em] right-[1.6666666667em] z-10 flex cursor-pointer items-center",
        "font-knockout uppercase tracking-[-.01em] transition-colors duration-300 ease-linear",
        "hover:text-fc-honey focus-visible:text-fc-honey focus-visible:outline-none",
        shown ? "pointer-events-auto" : "pointer-events-none",
        className,
      )}
    >
      <span className="relative overflow-hidden">
        <span
          className={cn(
            "block pr-[.5em] transition-transform duration-500 ease-[cubic-bezier(.25,.46,.45,.94)]",
            shown ? "translate-x-0" : "translate-x-full",
          )}
        >
          Back
        </span>
      </span>
      <span
        className={cn(
          "relative size-[26px] transition-transform duration-500 ease-[cubic-bezier(.25,.46,.45,.94)]",
          shown ? "rotate-0 scale-100" : "-rotate-180 scale-60",
        )}
      >
        <HexagonIcon strokeWidth={3} className="block size-full group-hover:animate-fc-hexagon-move" />
        <CrossIcon className="absolute top-1/2 left-1/2 -mt-2 -ml-2 size-4" />
      </span>
    </button>
  );
}
