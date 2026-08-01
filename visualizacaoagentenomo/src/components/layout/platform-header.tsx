"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Instagram, FileText, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { NomoMark } from "@/components/brand/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { currentUser, type ContentChannel } from "@/lib/mock-data";

const channels: {
  id: ContentChannel;
  label: string;
  href: string;
  disabled?: boolean;
  icon?: typeof Instagram;
}[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "/conteudo?canal=instagram",
    icon: Instagram,
  },
  {
    id: "blog",
    label: "Blog",
    href: "/conteudo?canal=blog",
    icon: FileText,
  },
  { id: "tiktok", label: "TikTok", href: "#", disabled: true },
  { id: "youtube", label: "YouTube", href: "#", disabled: true },
];

export function PlatformHeader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const canal = (searchParams.get("canal") as ContentChannel | null) ?? "instagram";
  const onConteudo = pathname.startsWith("/conteudo");

  return (
    <header className="sticky top-0 z-30 bg-primary text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/conteudo?canal=instagram" className="flex items-center gap-2.5">
            <NomoMark className="h-7 w-7 text-white" />
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-xl font-bold tracking-tight">
                nomo
              </span>
              <span className="text-xs font-medium text-white/60">studio</span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/configuracoes"
              className="hidden rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:inline-flex"
              aria-label="Configurações"
            >
              <Settings className="h-4 w-4" />
            </Link>
            <Link href="/perfil" className="flex items-center gap-2">
              <Avatar className="h-9 w-9 ring-2 ring-white/20">
                <AvatarFallback className="bg-white text-xs text-primary">
                  {currentUser.initials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:inline">
                {currentUser.name.split(" ")[0]}
              </span>
            </Link>
          </div>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {channels.map((ch) => {
            const active = onConteudo && !ch.disabled && canal === ch.id;
            const Icon = ch.icon;
            const className = cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
              ch.disabled && "cursor-not-allowed text-white/30",
              !ch.disabled &&
                active &&
                "bg-white text-primary shadow-sm",
              !ch.disabled &&
                !active &&
                "text-white/75 hover:bg-white/10 hover:text-white"
            );

            if (ch.disabled) {
              return (
                <span key={ch.id} className={className} title="Em breve">
                  {ch.label}
                </span>
              );
            }

            return (
              <Link key={ch.id} href={ch.href} className={className}>
                {Icon && <Icon className="h-3.5 w-3.5" />}
                {ch.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
