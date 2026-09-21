"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type LetterStyle = CSSProperties & { "--i": number; "--d"?: string };

function splitLines(text: string) {
  return text.split("\n").map((line) => [...line]);
}

interface FlipTextProps {
  text: string;
  /** When true letters flip in: rotateX(-90deg) → 0 + fade, staggered 40ms/letter over 600ms. */
  shown: boolean;
  className?: string;
  lineClassName?: string;
  /** Extra delay in ms before the first letter. */
  delay?: number;
}

/** Entrance animation used by the preloader title (source: per-letter GSAP tween). */
export function FlipText({ text, shown, className, lineClassName, delay = 0 }: FlipTextProps) {
  let index = 0;
  return (
    <span className={cn("block", className)} aria-label={text.replace("\n", " ")}>
      {splitLines(text).map((letters, lineIdx) => (
        <span key={lineIdx} aria-hidden className={cn("block perspective-[10em]", lineClassName)}>
          {letters.map((ch, i) => {
            const style: LetterStyle = { "--i": index++, "--d": `${delay}ms` };
            return (
              <span
                key={i}
                style={style}
                className={cn(
                  "relative inline-block origin-center transform-3d whitespace-pre",
                  "transition-[transform,opacity] duration-600 ease-out",
                  "[transition-delay:calc(var(--d)+var(--i)*40ms)]",
                  shown ? "rotate-x-0 opacity-100" : "-rotate-x-90 opacity-0",
                )}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

interface RollTextProps {
  text: string;
  /** Driven by the parent's hover/focus state. */
  active: boolean;
  className?: string;
  activeClassName?: string;
}

/**
 * Hover "roll": base letters flip up and away while a honey-coloured copy flips up from below.
 * Source hover layer rests at rotateX(90deg) translateY(.36em); duration .4s, stagger 30ms.
 */
export function RollText({ text, active, className, activeClassName = "text-fc-honey" }: RollTextProps) {
  const letters = [...text];
  const layer = (hover: boolean) =>
    letters.map((ch, i) => {
      const style: LetterStyle = { "--i": i };
      return (
        <span
          key={i}
          style={style}
          className={cn(
            "relative inline-block origin-[50%_50%] transform-3d whitespace-pre",
            "transition-[transform,opacity] duration-400 ease-[cubic-bezier(.455,.03,.515,.955)] [transition-delay:calc(var(--i)*30ms)]",
            hover
              ? active
                ? "translate-y-0 rotate-x-0 opacity-100"
                : "translate-y-[.36em] rotate-x-90 opacity-0"
              : active
                ? "-translate-y-[.36em] -rotate-x-90 opacity-0"
                : "translate-y-0 rotate-x-0 opacity-100",
          )}
        >
          {ch}
        </span>
      );
    });
  return (
    <span className={cn("relative inline-block perspective-[10em]", className)}>
      <span className="block">{layer(false)}</span>
      <span aria-hidden className={cn("absolute top-0 left-0 block", activeClassName)}>
        {layer(true)}
      </span>
    </span>
  );
}
