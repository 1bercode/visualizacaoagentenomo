"use client";

import { Check, CheckCheck, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { currentUser, type ContentItem } from "@/lib/mock-data";

type BlogMockupProps = {
  item: ContentItem;
  approved: boolean;
  copied: boolean;
  onApprove: () => void;
  onCopy: () => void;
};

export function BlogMockup({
  item,
  approved,
  copied,
  onApprove,
  onCopy,
}: BlogMockupProps) {
  const status = approved || item.status === "Pronto" ? "Pronto" : item.status;

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      <article className="overflow-hidden rounded-2xl border border-white/60 bg-white shadow-xl shadow-primary/10">
        <div className="aspect-[16/9] bg-gradient-to-br from-ink via-primary to-[#7C9BFF] p-6 text-white sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            Blog · {item.format}
          </p>
          <h3 className="mt-3 max-w-xl font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {item.title}
          </h3>
        </div>
        <div className="space-y-4 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              {currentUser.initials}
            </div>
            <div>
              <p className="text-sm font-medium text-ink">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground">{item.date}</p>
            </div>
            <Badge
              className="ml-auto"
              variant={
                status === "Pronto"
                  ? "success"
                  : status === "Em revisão"
                    ? "warning"
                    : "secondary"
              }
            >
              {status}
            </Badge>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {item.caption}
          </p>
          <div className="space-y-2 text-sm leading-relaxed text-ink/80">
            <p>
              Neste artigo, o agente organiza o conhecimento do seu cérebro em
              uma leitura clara, no tom da sua voz, pronta para publicar no blog.
            </p>
            <p className="text-muted-foreground">
              (Preview mock. O texto completo virá da geração automática.)
            </p>
          </div>
        </div>
      </article>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          className="gap-1.5 bg-white"
          onClick={onCopy}
        >
          {copied ? (
            <>
              <CheckCheck className="h-3.5 w-3.5" /> Copiado
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copiar título
            </>
          )}
        </Button>
        <Button
          size="sm"
          className="gap-1.5"
          disabled={approved || item.status === "Pronto"}
          onClick={onApprove}
        >
          <Check className="h-3.5 w-3.5" />
          {approved || item.status === "Pronto" ? "Aprovado" : "Aprovar"}
        </Button>
      </div>
    </div>
  );
}
