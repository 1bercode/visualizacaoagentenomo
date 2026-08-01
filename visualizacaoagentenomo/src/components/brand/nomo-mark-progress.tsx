"use client";

import { cn } from "@/lib/utils";

/**
 * As 3 barras do símbolo Nomo.
 * Ordem visual usada no onboarding: 0 = Marca, 1 = Cérebro, 2 = Voz.
 */
const BARS = [
  {
    // barra superior / diagonal
    d: "M-4.52,71.86h47.93c10.42,0,18.87,8.46,18.87,18.87v6.03H14.36c-10.42,0-18.87-8.46-18.87-18.87v6.03h0Z",
    transform: "translate(68.08 4.27) rotate(45)",
  },
  {
    // barra inferior / diagonal
    d: "M45.03,22.98h47.93c10.42,0,18.87,8.46,18.87,18.87v6.03h-47.93c-10.42,0-18.87-8.46-18.87-18.87v-6.03h0Z",
    transform: "translate(108.84 115.94) rotate(-135)",
  },
  {
    // barra central (mais longa)
    d: "M-13.77,47.94h116.81c9.75,0,17.67,7.92,17.67,17.67v7.24H3.9c-9.75,0-17.67-7.92-17.67-17.67v-7.24h0Z",
    transform: "translate(58.36 -20.12) rotate(45)",
  },
] as const;

type NomoMarkProgressProps = {
  /** Quantas barras já estão preenchidas (0–3). */
  filled: number;
  /** Barra em destaque (etapa atual), 0–2. */
  active?: number | null;
  className?: string;
};

export function NomoMarkProgress({
  filled,
  active = null,
  className,
}: NomoMarkProgressProps) {
  return (
    <svg
      viewBox="0 0 107.32 119.74"
      className={cn("h-28 w-28 sm:h-36 sm:w-36", className)}
      aria-hidden="true"
    >
      {BARS.map((bar, i) => {
        const isFilled = i < filled;
        const isActive = active === i;
        return (
          <path
            key={i}
            d={bar.d}
            transform={bar.transform}
            className={cn(
              "transition-all duration-700 ease-out",
              isFilled
                ? "fill-white"
                : isActive
                  ? "fill-white/55"
                  : "fill-white/15"
            )}
          />
        );
      })}
    </svg>
  );
}
