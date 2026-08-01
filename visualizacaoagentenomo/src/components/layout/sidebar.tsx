"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NomoLogo } from "@/components/brand/logo";
import { navMain, navFooter, currentUser } from "@/lib/mock-data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function NavList({ items, pathname }: { items: typeof navMain; pathname: string }) {
  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/dashboard" && pathname.startsWith(item.href));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-white/10 text-white"
                : "text-sidebar-muted hover:bg-white/5 hover:text-white"
            )}
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className="flex-1">{item.title}</span>
            {item.badge && (
              <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5 text-white">
        <NomoLogo />
      </div>

      <div className="flex flex-1 flex-col justify-between overflow-y-auto p-3">
        <div className="space-y-6">
          <div>
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted">
              Plataforma
            </p>
            <NavList items={navMain} pathname={pathname} />
          </div>
        </div>

        <div className="space-y-3">
          <NavList items={navFooter} pathname={pathname} />
          <div className="flex items-center gap-3 rounded-lg border border-sidebar-border p-3">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="text-xs">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {currentUser.name}
              </p>
              <p className="truncate text-xs text-sidebar-muted">
                {currentUser.plan}
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
