import { CreditCard, Bell } from "lucide-react";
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
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { currentUser } from "@/lib/mock-data";

export default function ConfiguracoesPage() {
  return (
    <PageShell title="Configurações">
      <SectionHeading
        title="Configurações"
        description="Conta, plano e notificações."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Conta */}
          <Card>
            <CardHeader>
              <CardTitle>Conta</CardTitle>
              <CardDescription>Dados de acesso da plataforma.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">Nome</Label>
                <Input defaultValue={currentUser.name} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">E-mail</Label>
                <Input defaultValue={currentUser.email} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Senha</Label>
                <Input type="password" defaultValue="senhamock123" />
              </div>
              <div className="sm:col-span-2">
                <Button>Salvar alterações</Button>
              </div>
            </CardContent>
          </Card>

          {/* Notificações */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" /> Notificações
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {[
                "Avisar quando novos conteúdos ficarem prontos",
                "Resumo semanal de desempenho",
                "Novidades e dicas da Nomo",
              ].map((label, i) => (
                <div key={label}>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-sm">{label}</span>
                    <Switch defaultChecked={i < 2} />
                  </div>
                  {i < 2 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Plano */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-primary" /> Plano
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold">
                {currentUser.plan}
              </span>
              <Badge variant="success">Ativo</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Renova em 12 de agosto. Gestão do agente de IA, conteúdo ilimitado
              e suporte.
            </p>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Add-on</span>
                <span>Tráfego pago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Add-on</span>
                <span>Edição de vídeo</span>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              Gerenciar assinatura
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
