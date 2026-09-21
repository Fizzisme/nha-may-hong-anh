"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Outlined Motlow button (ENTER, SWEEPSTAKES). Source `.button-3WmIyIj`. */
export function PrimaryButton({ className, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "fc-fluid [--fs-min:17px] [--fs-delta:7] relative block cursor-pointer border border-solid border-current",
        "px-[1.4166666667em] pt-[.3333333333em] pb-[.25em] font-motlow uppercase leading-[1.15]",
        "transition-colors duration-300 ease-linear hover:text-fc-honey focus-visible:text-fc-honey focus-visible:outline-none",
        className,
      )}
      {...props}
    >
      <span className="relative inline-block whitespace-nowrap">{children}</span>
    </button>
  );
}
