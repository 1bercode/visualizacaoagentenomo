import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/lib/mock-data";

export function Topbar({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-paper/80 px-5 backdrop-blur">
      <h1 className="font-display text-lg font-semibold tracking-tight">
        {title}
      </h1>

      <div className="relative ml-auto hidden md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          placeholder="Buscar..."
          className="h-9 w-56 rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <Button variant="ghost" size="icon" className="text-muted-foreground">
        <Bell className="h-5 w-5" />
      </Button>

      <Link href="/perfil">
        <Avatar className="h-9 w-9">
          <AvatarFallback className="text-xs">
            {currentUser.initials}
          </AvatarFallback>
        </Avatar>
      </Link>
    </header>
  );
}
