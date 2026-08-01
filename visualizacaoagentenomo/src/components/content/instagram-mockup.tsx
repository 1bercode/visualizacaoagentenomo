"use client";

import {
  Bookmark,
  Check,
  CheckCheck,
  Copy,
  Download,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { currentUser, type ContentItem } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type InstagramMockupProps = {
  item: ContentItem;
  approved: boolean;
  copied: boolean;
  onApprove: () => void;
  onCopy: () => void;
};

const gradients = [
  "from-[#0A1F44] via-primary to-[#7C9BFF]",
  "from-ink via-[#0036B8] to-primary",
  "from-[#001B5E] via-primary/90 to-[#4D7CFF]",
  "from-ink via-[#12284A] to-primary/80",
];

function gradientFor(title: string) {
  let hash = 0;
  for (let i = 0; i < title.length; i++) hash = (hash + title.charCodeAt(i)) % gradients.length;
  return gradients[hash];
}

export function InstagramMockup({
  item,
  approved,
  copied,
  onApprove,
  onCopy,
}: InstagramMockupProps) {
  const status = approved || item.status === "Pronto" ? "Pronto" : item.status;

  return (
    <div className="flex flex-col items-center gap-4 animate-fade-in">
      {/* Phone frame */}
      <div className="w-full max-w-[300px] overflow-hidden rounded-[1.75rem] border-[8px] border-ink bg-white shadow-2xl shadow-primary/20">
        {/* Status bar mock */}
        <div className="flex items-center justify-between bg-white px-4 py-1.5 text-[10px] font-medium text-ink">
          <span>9:41</span>
          <span className="h-3 w-16 rounded-full bg-ink" />
          <span>5G</span>
        </div>

        {/* IG header */}
        <div className="flex items-center gap-2 border-b border-neutral-100 px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-ink text-[10px] font-bold text-white">
            {currentUser.initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-ink">
              {currentUser.handle.replace("@", "")}
            </p>
            <p className="text-[10px] text-neutral-400">{item.format}</p>
          </div>
          <MoreHorizontal className="h-4 w-4 text-ink" />
        </div>

        {/* Media */}
        <div
          className={cn(
            "relative aspect-square bg-gradient-to-br p-5 text-white",
            gradientFor(item.title)
          )}
        >
          <p className="font-display text-xl font-bold leading-tight tracking-tight">
            {item.title}
          </p>
          <p className="mt-3 text-xs text-white/70">Preview do post</p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between px-3 py-2.5 text-ink">
          <div className="flex items-center gap-3">
            <Heart className="h-[22px] w-[22px]" />
            <MessageCircle className="h-[22px] w-[22px]" />
            <Send className="h-[22px] w-[22px]" />
          </div>
          <Bookmark className="h-[22px] w-[22px]" />
        </div>

        {/* Caption */}
        <div className="space-y-1 px-3 pb-4">
          <p className="text-xs text-ink">
            <span className="font-semibold">
              {currentUser.handle.replace("@", "")}
            </span>{" "}
            <span className="text-neutral-700">
              {item.caption ?? item.title}
            </span>
          </p>
          <p className="text-[10px] uppercase tracking-wide text-neutral-400">
            {item.date}
          </p>
        </div>
      </div>

      <div className="flex w-full max-w-[300px] flex-col gap-2">
        <div className="flex items-center justify-between">
          <Badge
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
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 gap-1.5 bg-white"
            onClick={onCopy}
          >
            {copied ? (
              <>
                <CheckCheck className="h-3.5 w-3.5" /> Copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Legenda
              </>
            )}
          </Button>
          <Button size="sm" variant="outline" className="gap-1.5 bg-white">
            <Download className="h-3.5 w-3.5" /> Imagem
          </Button>
          <Button
            size="sm"
            className="flex-1 gap-1.5"
            disabled={approved || item.status === "Pronto"}
            onClick={onApprove}
          >
            <Check className="h-3.5 w-3.5" />
            {approved || item.status === "Pronto" ? "Ok" : "Aprovar"}
          </Button>
        </div>
      </div>
    </div>
  );
}
