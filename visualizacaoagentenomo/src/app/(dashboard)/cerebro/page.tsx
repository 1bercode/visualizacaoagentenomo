import { Upload, FileText, Link2, Type, Plus, MoreVertical } from "lucide-react";
import { PageShell, SectionHeading } from "@/components/layout/page-shell";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { knowledgeSources } from "@/lib/mock-data";

const typeIcon: Record<string, typeof FileText> = {
  PDF: FileText,
  Texto: Type,
  Link: Link2,
};

export default function CerebroPage() {
  return (
    <PageShell title="Cérebro">
      <SectionHeading
        title="O cérebro da sua marca"
        description="Tudo que a IA sabe sobre o seu tema: estudos, artigos, fontes e conteúdos que você escreve."
        action={
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Adicionar fonte
          </Button>
        }
      />

      {/* Upload zone */}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center gap-2 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Upload className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium">
            Arraste PDFs, estudos e artigos aqui
          </p>
          <p className="max-w-sm text-xs text-muted-foreground">
            Quanto mais robusto o material, mais preciso e autoral fica o
            conteúdo. Também dá para colar textos e links de pesquisa.
          </p>
          <div className="mt-2 flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <FileText className="h-4 w-4" /> PDF
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Type className="h-4 w-4" /> Texto
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Link2 className="h-4 w-4" /> Link
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sources list */}
      <Card>
        <CardHeader>
          <CardTitle>Fontes de conhecimento</CardTitle>
          <CardDescription>
            {knowledgeSources.length} itens indexados no cérebro.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {knowledgeSources.map((s) => {
            const Icon = typeIcon[s.type] ?? FileText;
            return (
              <div
                key={s.name}
                className="flex items-center gap-4 rounded-lg border border-border p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.type} · {s.size}
                  </p>
                </div>
                <Badge
                  variant={s.status === "Processado" ? "success" : "warning"}
                >
                  {s.status}
                </Badge>
                <button className="text-muted-foreground hover:text-foreground">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </PageShell>
  );
}
