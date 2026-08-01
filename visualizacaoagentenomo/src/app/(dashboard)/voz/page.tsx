import { Plus, Instagram, Mic } from "lucide-react";
import { PageShell, SectionHeading } from "@/components/layout/page-shell";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { personaData } from "@/lib/mock-data";

export default function VozPage() {
  return (
    <PageShell title="Voz">
      <SectionHeading
        title="A voz da sua marca"
        description="Persona, tom de voz e referências para o conteúdo soar exatamente como você."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Persona */}
        <Card>
          <CardHeader>
            <CardTitle>Persona ideal</CardTitle>
            <CardDescription>Para quem você fala.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Quem é o cliente ideal</Label>
              <Input defaultValue={personaData.name} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Dor / desejo principal</Label>
              <Textarea defaultValue="Quer construir o físico ideal com método sério; a maior dificuldade é disciplina e constância." />
            </div>
          </CardContent>
        </Card>

        {/* Tom de voz */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-primary" /> Tom de voz
            </CardTitle>
            <CardDescription>Como a marca fala.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {personaData.tone.map((t) => (
                <Badge key={t} variant="accent">
                  {t}
                </Badge>
              ))}
              <button className="inline-flex items-center gap-1 rounded-full border border-dashed border-border px-2.5 py-0.5 text-xs text-muted-foreground hover:border-primary hover:text-primary">
                <Plus className="h-3 w-3" /> tag
              </button>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Regras de escrita</Label>
              <Textarea
                className="min-h-[120px]"
                defaultValue={
                  "Fala com você, direto e humano. Frases curtas.\nAutoridade sem arrogância. Sem mimimi.\nNão usa promessa milagrosa nem jargão frio."
                }
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referências de influenciadores */}
      <Card>
        <CardHeader>
          <CardTitle>Referências de voz</CardTitle>
          <CardDescription>
            Influenciadores cujo estilo inspira o tom do seu conteúdo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {personaData.references.map((r) => (
              <div
                key={r.handle}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent">
                  <Instagram className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{r.handle}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {r.note}
                  </p>
                </div>
              </div>
            ))}
            <button className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              <Plus className="h-4 w-4" />
              Adicionar referência
            </button>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
