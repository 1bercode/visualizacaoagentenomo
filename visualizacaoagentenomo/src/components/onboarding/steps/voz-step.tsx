"use client";

import { cn } from "@/lib/utils";

export type VozSubStep = "persona" | "tones";

export const VOZ_SUBSTEPS: VozSubStep[] = ["persona", "tones"];

const toneOptions = [
  "Direto",
  "Motivacional",
  "Didático",
  "Autoridade",
  "Leve",
];

export type VozStepValue = {
  persona: string;
  tones: string[];
};

type VozStepProps = {
  value: VozStepValue;
  onChange: (value: VozStepValue) => void;
  subStep: VozSubStep;
};

export function isVozSubValid(
  value: VozStepValue,
  subStep: VozSubStep
): boolean {
  if (subStep === "persona") return value.persona.trim().length > 2;
  return value.tones.length >= 1;
}

export function isVozValid(value: VozStepValue): boolean {
  return value.persona.trim().length > 2 && value.tones.length >= 1;
}

export function VozStep({ value, onChange, subStep }: VozStepProps) {
  function toggleTone(tone: string) {
    const has = value.tones.includes(tone);
    onChange({
      ...value,
      tones: has
        ? value.tones.filter((t) => t !== tone)
        : [...value.tones, tone],
    });
  }

  if (subStep === "persona") {
    return (
      <div className="mx-auto w-full max-w-sm space-y-3 animate-fade-in">
        <input
          value={value.persona}
          onChange={(e) => onChange({ ...value, persona: e.target.value })}
          placeholder="Ex.: profissionais de 30 a 45 anos"
          className="h-12 w-full rounded-2xl border border-white/25 bg-white/10 px-4 text-center text-sm text-white outline-none placeholder:text-white/35 focus:border-white focus:bg-white/15"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-sm space-y-3 animate-fade-in">
      <div className="flex flex-wrap justify-center gap-2">
        {toneOptions.map((tone) => {
          const selected = value.tones.includes(tone);
          return (
            <button
              key={tone}
              type="button"
              onClick={() => toggleTone(tone)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                selected
                  ? "border-white bg-white text-primary"
                  : "border-white/30 text-white/80 hover:border-white hover:text-white"
              )}
            >
              {tone}
            </button>
          );
        })}
      </div>
    </div>
  );
}
