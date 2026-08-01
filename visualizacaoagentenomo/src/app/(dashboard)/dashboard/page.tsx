"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAgentReady } from "@/lib/agent-state";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    if (!getAgentReady()) {
      router.replace("/onboarding");
      return;
    }
    router.replace("/conteudo?canal=instagram");
  }, [router]);

  return (
    <div className="flex flex-1 items-center justify-center py-20">
      <p className="text-sm text-muted-foreground">Abrindo a plataforma...</p>
    </div>
  );
}
