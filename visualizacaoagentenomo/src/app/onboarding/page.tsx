"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NomoMarkProgress } from "@/components/brand/nomo-mark-progress";
import { Button } from "@/components/ui/button";
import { OnboardingProgress } from "@/components/onboarding/progress";
import { Typewriter } from "@/components/onboarding/typewriter";
import {
  MARCA_SUBSTEPS,
  MarcaStep,
  isMarcaSubValid,
  type MarcaStepValue,
  type MarcaSubStep,
} from "@/components/onboarding/steps/marca-step";
import {
  CEREBRO_SUBSTEPS,
  CerebroStep,
  isCerebroSubValid,
  type CerebroStepValue,
  type CerebroSubStep,
} from "@/components/onboarding/steps/cerebro-step";
import {
  VOZ_SUBSTEPS,
  VozStep,
  isVozSubValid,
  type VozStepValue,
  type VozSubStep,
} from "@/components/onboarding/steps/voz-step";
import { getAgentReady, setAgentReady } from "@/lib/agent-state";
import { onboardingCopy, type OnboardingStepId } from "@/lib/mock-data";

type Phase = "intro" | OnboardingStepId | "complete";

function filledBars(phase: Phase): number {
  if (phase === "intro" || phase === "marca") return 0;
  if (phase === "cerebro") return 1;
  if (phase === "voz") return 2;
  return 3;
}

function activeBar(phase: Phase): number | null {
  if (phase === "marca") return 0;
  if (phase === "cerebro") return 1;
  if (phase === "voz") return 2;
  return null;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [phase, setPhase] = useState<Phase>("intro");
  const [marcaSub, setMarcaSub] = useState<MarcaSubStep>("colors");
  const [cerebroSub, setCerebroSub] = useState<CerebroSubStep>("pdf");
  const [vozSub, setVozSub] = useState<VozSubStep>("persona");
  const [building, setBuilding] = useState(false);

  const [marca, setMarca] = useState<MarcaStepValue>({
    colors: [],
    fonts: [],
    logo: false,
    icons: 0,
    references: 0,
  });
  const [cerebro, setCerebro] = useState<CerebroStepValue>({ sources: [] });
  const [voz, setVoz] = useState<VozStepValue>({
    persona: "",
    tones: [],
  });

  useEffect(() => {
    if (getAgentReady()) {
      router.replace("/conteudo?canal=instagram");
      return;
    }
    setChecking(false);
  }, [router]);

  useEffect(() => {
    if (phase !== "complete") return;
    const id = window.setTimeout(() => {
      setAgentReady(true);
      router.push("/conteudo?canal=instagram");
    }, 1800);
    return () => window.clearTimeout(id);
  }, [phase, router]);

  const canSave =
    phase === "marca"
      ? isMarcaSubValid(marca, marcaSub)
      : phase === "cerebro"
        ? isCerebroSubValid(cerebro, cerebroSub)
        : phase === "voz"
          ? isVozSubValid(voz, vozSub)
          : true;

  const typewriterKey =
    phase === "intro" || phase === "complete"
      ? phase
      : phase === "marca"
        ? `marca-${marcaSub}`
        : phase === "cerebro"
          ? `cerebro-${cerebroSub}`
          : `voz-${vozSub}`;

  const copy =
    phase === "intro"
      ? onboardingCopy.intro
      : phase === "complete"
        ? onboardingCopy.complete
        : phase === "marca"
          ? onboardingCopy.marca[marcaSub]
          : phase === "cerebro"
            ? onboardingCopy.cerebro[cerebroSub]
            : onboardingCopy.voz[vozSub];

  function goBack() {
    if (phase === "marca") {
      const i = MARCA_SUBSTEPS.indexOf(marcaSub);
      if (i <= 0) {
        setPhase("intro");
        return;
      }
      setMarcaSub(MARCA_SUBSTEPS[i - 1]);
      return;
    }
    if (phase === "cerebro") {
      const i = CEREBRO_SUBSTEPS.indexOf(cerebroSub);
      if (i <= 0) {
        setPhase("marca");
        setMarcaSub("references");
        return;
      }
      setCerebroSub(CEREBRO_SUBSTEPS[i - 1]);
      return;
    }
    if (phase === "voz") {
      const i = VOZ_SUBSTEPS.indexOf(vozSub);
      if (i <= 0) {
        setPhase("cerebro");
        setCerebroSub("link");
        return;
      }
      setVozSub(VOZ_SUBSTEPS[i - 1]);
    }
  }

  function goSave() {
    if (phase === "intro") {
      setMarcaSub("colors");
      setPhase("marca");
      return;
    }
    if (!canSave || building) return;

    if (phase === "marca") {
      const i = MARCA_SUBSTEPS.indexOf(marcaSub);
      if (i < MARCA_SUBSTEPS.length - 1) {
        setMarcaSub(MARCA_SUBSTEPS[i + 1]);
        return;
      }
      setCerebroSub("pdf");
      setPhase("cerebro");
      return;
    }

    if (phase === "cerebro") {
      const i = CEREBRO_SUBSTEPS.indexOf(cerebroSub);
      if (i < CEREBRO_SUBSTEPS.length - 1) {
        setCerebroSub(CEREBRO_SUBSTEPS[i + 1]);
        return;
      }
      setVozSub("persona");
      setPhase("voz");
      return;
    }

    if (phase === "voz") {
      const i = VOZ_SUBSTEPS.indexOf(vozSub);
      if (i < VOZ_SUBSTEPS.length - 1) {
        setVozSub(VOZ_SUBSTEPS[i + 1]);
        return;
      }
      setBuilding(true);
      setPhase("complete");
    }
  }

  const isLastAction =
    phase === "voz" && vozSub === VOZ_SUBSTEPS[VOZ_SUBSTEPS.length - 1];

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-primary">
        <p className="text-sm text-white/70">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-primary text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.12),transparent_55%)]" />

      {/* Logo canto superior esquerdo + timeline centralizada no layout */}
      <header className="relative z-10 w-full px-6 pt-6 sm:px-10 sm:pt-8">
        <NomoMarkProgress
          filled={filledBars(phase)}
          active={activeBar(phase)}
          className="absolute left-5 top-5 h-[4.5rem] w-[4.5rem] sm:left-10 sm:top-8 sm:h-28 sm:w-28"
        />
        <div className="mx-auto flex w-full max-w-2xl justify-center pt-24 sm:pt-6">
          <OnboardingProgress current={phase} />
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center overflow-visible px-6 pb-14 pt-12 sm:pt-16">
        <div className="flex w-full max-w-lg flex-1 flex-col items-center text-center">
          {phase === "intro" ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-12 pb-10">
              <Typewriter
                key={typewriterKey}
                text={copy}
                className="max-w-md"
              />
              <Button
                type="button"
                onClick={goSave}
                className="h-12 animate-soft-pulse gap-2 bg-white px-8 text-base text-primary hover:bg-white/90"
              >
                Começar
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <Typewriter
                key={typewriterKey}
                text={copy}
                className="mb-10 max-w-md min-h-[4rem]"
              />

              <div className="w-full overflow-visible">
                {phase === "marca" && (
                  <MarcaStep
                    value={marca}
                    onChange={setMarca}
                    subStep={marcaSub}
                  />
                )}
                {phase === "cerebro" && (
                  <CerebroStep
                    value={cerebro}
                    onChange={setCerebro}
                    subStep={cerebroSub}
                  />
                )}
                {phase === "voz" && (
                  <VozStep value={voz} onChange={setVoz} subStep={vozSub} />
                )}
              </div>

              {phase === "complete" && (
                <p className="mt-2 text-sm text-white/60 animate-fade-in">
                  Abrindo a plataforma...
                </p>
              )}

              {phase !== "complete" && (
                <div className="mt-auto flex w-full max-w-sm flex-col items-center gap-3 pt-16 sm:pt-20">
                  {!canSave && (
                    <span className="text-xs text-white/50">
                      Complete o mínimo para salvar
                    </span>
                  )}
                  <div className="flex w-full items-center justify-center gap-3">
                    <Button
                      type="button"
                      onClick={goBack}
                      disabled={building}
                      className="h-12 gap-2 border border-white/40 bg-transparent px-8 text-base text-white hover:bg-white/10 hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Voltar
                    </Button>
                    <Button
                      type="button"
                      onClick={goSave}
                      disabled={!canSave || building}
                      className="h-12 gap-2 bg-white px-8 text-base text-primary hover:bg-white/90 disabled:bg-white/40 disabled:text-primary/50"
                    >
                      {isLastAction ? (
                        "Construir agente"
                      ) : (
                        <>
                          Salvar
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
