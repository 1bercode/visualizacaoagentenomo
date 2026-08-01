"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { InstagramMockup } from "@/components/content/instagram-mockup";
import { BlogMockup } from "@/components/content/blog-mockup";
import { getAgentReady } from "@/lib/agent-state";
import {
  contentQueue,
  type ContentChannel,
  type ContentItem,
} from "@/lib/mock-data";

function ConteudoView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const canalParam = searchParams.get("canal") as ContentChannel | null;
  const canal: ContentChannel = canalParam === "blog" ? "blog" : "instagram";

  const [ready, setReady] = useState(false);
  const [approved, setApproved] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!getAgentReady()) {
      router.replace("/onboarding");
      return;
    }
    setReady(true);
  }, [router]);

  const items = contentQueue.filter((c) => c.channel === canal);

  function handleApprove(title: string) {
    setApproved((prev) => new Set(prev).add(title));
  }

  async function handleCopy(item: ContentItem) {
    const text =
      item.channel === "instagram"
        ? [item.title, item.caption].filter(Boolean).join("\n\n")
        : item.title;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
    setCopied(item.title);
    window.setTimeout(() => setCopied(null), 1600);
  }

  if (!ready) {
    return (
      <div className="flex flex-1 items-center justify-center py-20">
        <p className="text-sm text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {canal === "instagram" ? "Instagram" : "Blog"}
        </h1>
        <p className="text-sm text-muted-foreground">
          Conteúdos gerados pelo seu agente. Avalie, copie e aprove para postar.
        </p>
      </div>

      {canal === "instagram" ? (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <InstagramMockup
              key={item.title}
              item={item}
              approved={approved.has(item.title)}
              copied={copied === item.title}
              onApprove={() => handleApprove(item.title)}
              onCopy={() => handleCopy(item)}
            />
          ))}
        </div>
      ) : (
        <div className="mx-auto grid max-w-3xl gap-8">
          {items.map((item) => (
            <BlogMockup
              key={item.title}
              item={item}
              approved={approved.has(item.title)}
              copied={copied === item.title}
              onApprove={() => handleApprove(item.title)}
              onCopy={() => handleCopy(item)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ConteudoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center py-20">
          <p className="text-sm text-muted-foreground">Carregando...</p>
        </div>
      }
    >
      <ConteudoView />
    </Suspense>
  );
}
