import { Plus, Upload, Palette, Type } from "lucide-react";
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
import { brandTokens } from "@/lib/mock-data";

export default function MarcaPage() {
  return (
    <PageShell title="Marca">
      <SectionHeading
        title="Design system da marca"
        description="Cores, tipografia e referências que a IA usa para manter tudo com a sua cara."
        action={
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" />
            Importar
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Cores */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-primary" /> Cores
            </CardTitle>
            <CardDescription>Paleta oficial da marca.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {brandTokens.colors.map((c) => (
                <div
                  key={c.hex}
                  className="overflow-hidden rounded-lg border border-border"
                >
                  <div className="h-16 w-full" style={{ background: c.hex }} />
                  <div className="p-2">
                    <p className="text-xs font-medium">{c.name}</p>
                    <p className="text-[11px] uppercase text-muted-foreground">
                      {c.hex}
                    </p>
                  </div>
                </div>
              ))}
              <button className="flex h-[92px] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Plus className="h-5 w-5" />
                <span className="text-xs">Adicionar</span>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Fontes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Type className="h-4 w-4 text-primary" /> Tipografia
            </CardTitle>
            <CardDescription>Fontes de título e texto.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {brandTokens.fonts.map((f) => (
              <div
                key={f.name}
                className="flex items-center justify-between rounded-lg border border-border p-4"
              >
                <div>
                  <p className="font-display text-2xl font-bold">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{f.role}</p>
                </div>
                <span className="font-display text-3xl text-muted-foreground">
                  Aa
                </span>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Fonte de título</Label>
                <Input defaultValue="Space Grotesk" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Fonte de texto</Label>
                <Input defaultValue="Inter" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referências de post */}
      <Card>
        <CardHeader>
          <CardTitle>Referências de postagem</CardTitle>
          <CardDescription>
            Exemplos visuais que definem o estilo dos posts gerados.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: brandTokens.references }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg border border-border bg-gradient-to-br from-muted to-secondary"
              />
            ))}
            <button className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              <Plus className="h-5 w-5" />
              <span className="text-xs">Subir</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
