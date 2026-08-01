const STORAGE_KEY = "nomo.agentReady";

/** Flag inicial do mock. localStorage sobrescreve após a primeira conclusão. */
export const DEFAULT_AGENT_READY = false;

export function getAgentReady(): boolean {
  if (typeof window === "undefined") return DEFAULT_AGENT_READY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return DEFAULT_AGENT_READY;
    return raw === "true";
  } catch {
    return DEFAULT_AGENT_READY;
  }
}

export function setAgentReady(ready: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(ready));
  } catch {
    // ignore quota / private mode
  }
}

/** Para o fluxo de teste: cada login recomeça a criação do agente. */
export function resetAgentReady(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
