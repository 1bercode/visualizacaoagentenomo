"use client";

import { FileText, Link2, Type } from "lucide-react";
import { cn } from "@/lib/utils";

export type CerebroSubStep = "pdf" | "texto" | "link";

export const CEREBRO_SUBSTEPS: CerebroSubStep[] = ["pdf", "texto", "link"];

export type CerebroSource = {
  name: string;
  type: string;
};

export type CerebroStepValue = {
  sources: CerebroSource[];
};

type CerebroStepProps = {
  value: CerebroStepValue;
  onChange: (value: CerebroStepValue) => void;
  subStep: CerebroSubStep;
};

const bySub: Record<
  CerebroSubStep,
  { type: string; label: string; icon: typeof FileText; name: string }
> = {
  pdf: {
    type: "PDF",
    label: "PDF ou estudo",
    icon: FileText,
    name: "Material de conhecimento.pdf",
  },
  texto: {
    type: "Texto",
    label: "Texto ou notas",
    icon: Type,
    name: "Minhas anotações.txt",
  },
  link: {
    type: "Link",
    label: "Link de artigo",
    icon: Link2,
    name: "Artigo de referência",
  },
};

/** PDF obrigatório; texto e link opcionais. */
export function isCerebroSubValid(
  value: CerebroStepValue,
  subStep: CerebroSubStep
): boolean {
  if (subStep === "pdf") {
    return value.sources.some((s) => s.type === "PDF");
  }
  return true;
}

export function isCerebroValid(value: CerebroStepValue): boolean {
  return value.sources.some((s) => s.type === "PDF");
}

export function CerebroStep({ value, onChange, subStep }: CerebroStepProps) {
  const option = bySub[subStep];
  const selected = value.sources.some((s) => s.type === option.type);
  const Icon = option.icon;

  function toggle() {
    if (selected) {
      onChange({
        sources: value.sources.filter((s) => s.type !== option.type),
      });
      return;
    }
    onChange({
      sources: [...value.sources, { name: option.name, type: option.type }],
    });
  }

  return (
    <div className="mx-auto w-full max-w-sm animate-fade-in">
      <button
        type="button"
        onClick={toggle}
        className={cn(
          "flex w-full items-center gap-3 rounded-2xl border px-4 py-5 text-left transition-all",
          selected
            ? "border-white bg-white text-primary"
            : "border-white/25 bg-white/5 text-white hover:border-white/50 hover:bg-white/10"
        )}
      >
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            selected ? "bg-primary/10 text-primary" : "bg-white/10"
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold">{option.label}</p>
          <p
            className={cn(
              "text-xs",
              selected ? "text-primary/70" : "text-white/50"
            )}
          >
            {selected ? "Adicionado" : "Toque para adicionar"}
          </p>
        </div>
      </button>
    </div>
  );
}
