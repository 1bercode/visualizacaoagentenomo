"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resetAgentReady } from "@/lib/agent-state";

export function LoginEnterButton() {
  const router = useRouter();

  function enter() {
    resetAgentReady();
    router.push("/onboarding");
  }

  return (
    <Button type="button" className="w-full gap-2" onClick={enter}>
      Entrar
      <ArrowRight className="h-4 w-4" />
    </Button>
  );
}

export function LoginGoogleButton() {
  const router = useRouter();

  function enter() {
    resetAgentReady();
    router.push("/onboarding");
  }

  return (
    <Button type="button" variant="outline" className="w-full" onClick={enter}>
      Continuar com Google
    </Button>
  );
}
