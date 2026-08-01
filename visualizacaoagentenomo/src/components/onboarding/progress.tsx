"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OnboardingStepId } from "@/lib/mock-data";

const timeline = [
  {
    id: "marca" as const,
    number: 1,
    title: "Marca",
    subtitle: "Design system",
  },
  {
    id: "cerebro" as const,
    number: 2,
    title: "Conhecimento",
    subtitle: "Cérebro",
  },
  {
    id: "voz" as const,
    number: 3,
    title: "Persona",
    subtitle: "Voz",
  },
];

type OnboardingProgressProps = {
  current: OnboardingStepId | "intro" | "complete";
};

function stepIndex(current: OnboardingProgressProps["current"]): number {
  if (current === "intro") return -1;
  if (current === "complete") return 3;
  return timeline.findIndex((s) => s.id === current);
}

export function OnboardingProgress({ current }: OnboardingProgressProps) {
  const index = stepIndex(current);

  return (
    <div className="w-full px-1">
      {/* Círculos e conectores: a linha fica só ENTRE as bolinhas */}
      <div className="flex items-center">
        {timeline.map((step, i) => {
          const complete = i < index;
          const active = i === index;
          const upcoming = i > index;
          const linkFilled = i < index;

          return (
            <div key={step.id} className="contents">
              {i > 0 && (
                <div
                  aria-hidden
                  className={cn(
                    "mx-3 h-[2px] min-w-[2rem] flex-1 rounded-full sm:mx-5",
                    linkFilled ? "bg-white" : "bg-white/25"
                  )}
                />
              )}

              <div className="flex w-20 shrink-0 flex-col items-center sm:w-28">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-500 sm:h-14 sm:w-14 sm:text-base",
                    complete && "border-white bg-white text-primary",
                    active &&
                      "border-white bg-white/20 text-white shadow-[0_0_0_6px_rgba(255,255,255,0.12)]",
                    upcoming && "border-white/35 bg-primary text-white/45"
                  )}
                >
                  {complete ? (
                    <Check className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
                  ) : (
                    step.number
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Labels alinhadas sob cada bolinha */}
      <div className="mt-3 flex items-start">
        {timeline.map((step, i) => {
          const complete = i < index;
          const active = i === index;
          const lit = active || complete;

          return (
            <div key={step.id} className="contents">
              {i > 0 && <div className="mx-3 min-w-[2rem] flex-1 sm:mx-5" />}
              <div className="w-20 shrink-0 text-center sm:w-28">
                <p
                  className={cn(
                    "text-xs font-semibold tracking-tight sm:text-sm",
                    lit ? "text-white" : "text-white/40"
                  )}
                >
                  {step.title}
                </p>
                <p
                  className={cn(
                    "mt-0.5 text-[10px] sm:text-[11px]",
                    lit ? "text-white/65" : "text-white/30"
                  )}
                >
                  {step.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
