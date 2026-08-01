import Link from "next/link";
import { Palette, Brain, Mic, LogOut, Pencil } from "lucide-react";
import { PageShell, SectionHeading } from "@/components/layout/page-shell";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/lib/mock-data";

const setup = [
  { title: "Marca", href: "/marca", icon: Palette, status: "Completo", done: true },
  { title: "Cérebro", href: "/cerebro", icon: Brain, status: "23 fontes", done: true },
  { title: "Voz", href: "/voz", icon: Mic, status: "Revisar", done: false },
];

export default function PerfilPage() {
  return (
    <PageShell title="Perfil">
      <SectionHeading title="Seu perfil" />

      <Card className="overflow-hidden">
        <div className="h-24 bg-ink" />
        <CardContent className="-mt-10 space-y-4 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <Avatar className="h-20 w-20 border-4 border-card">
                <AvatarFallback className="text-xl">
                  {currentUser.initials}
                </AvatarFallback>
              </Avatar>
              <div className="pb-1">
                <h2 className="font-display text-xl font-bold">
                  {currentUser.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {currentUser.handle}
                </p>
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <Pencil className="h-4 w-4" /> Editar perfil
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="accent">{currentUser.plan}</Badge>
            <Badge variant="outline">Personal trainer</Badge>
            <Badge variant="outline">{currentUser.email}</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configuração da marca</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {setup.map((s) => {
            const Icon = s.icon;
            return (
              <Link key={s.href} href={s.href}>
                <div className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:border-primary/40">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="text-xs text-muted-foreground">{s.status}</p>
                  </div>
                  <Badge variant={s.done ? "success" : "warning"}>
                    {s.done ? "OK" : "!"}
                  </Badge>
                </div>
              </Link>
            );
          })}
        </CardContent>
      </Card>

      <Button asChild variant="outline" className="gap-2 text-destructive">
        <Link href="/login">
          <LogOut className="h-4 w-4" /> Sair da conta
        </Link>
      </Button>
    </PageShell>
  );
}
