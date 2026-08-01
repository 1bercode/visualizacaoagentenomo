import Link from "next/link";
import { Sparkles, Brain, Mic } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { NomoLogo, NomoMark } from "@/components/brand/logo";
import {
  LoginEnterButton,
  LoginGoogleButton,
} from "@/components/auth/login-actions";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ink p-12 text-white lg:flex">
        <div className="brand-grid pointer-events-none absolute inset-0 opacity-60" />
        <NomoMark className="absolute -bottom-16 -right-16 h-96 w-96 text-white/[0.04]" />

        <div className="relative">
          <NomoLogo className="text-white" />
        </div>

        <div className="relative space-y-6">
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight">
            Conteúdo que parece você.
            <br />
            Porque é você.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            A plataforma de IA que cria o seu conteúdo com a sua marca, o seu
            conhecimento e a sua voz.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { icon: Sparkles, label: "Marca" },
              { icon: Brain, label: "Cérebro" },
              { icon: Mic, label: "Voz" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium"
              >
                <Icon className="h-3.5 w-3.5 text-primary" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-white/40">
          nomostudio.com.br
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-paper p-6">
        <div className="w-full max-w-sm space-y-8 animate-fade-in">
          <div className="lg:hidden">
            <NomoLogo />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Entrar na plataforma
            </h1>
            <p className="text-sm text-muted-foreground">
              Bem-vindo de volta. Acesse sua conta para continuar.
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" placeholder="voce@exemplo.com" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                <Link
                  href="#"
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Esqueci a senha
                </Link>
              </div>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>

            <LoginEnterButton />

            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">ou</span>
              <Separator className="flex-1" />
            </div>

            <LoginGoogleButton />
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Ainda não tem conta?{" "}
            <Link href="#" className="font-medium text-primary hover:underline">
              Agende uma demonstração
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
