# Contexto do projeto para o Cursor (Nomo App)

Cole isto no chat do Cursor no início da sessão, ou salve como regra do projeto. Ele dá todo o contexto que a IA precisa para continuar o front comigo.

---

## Quem é a Nomo e o que estamos construindo

A **Nomo** é uma empresa de IA que cria conteúdo para **profissionais liberais e autônomos** (médicos, dentistas, psicólogos, advogados, personal trainers, nutricionistas, etc.). O produto é uma **plataforma SaaS por assinatura**: um agente de IA que gera conteúdo com a cara, o conhecimento e a voz de cada cliente.

A personalização acontece por **3 pilares** (essa é a espinha dorsal do produto):

1. **Marca**: o design system do cliente (cores, fontes, referências de post).
2. **Cérebro**: a base de conhecimento (PDFs, estudos, artigos, links e textos) para o conteúdo ter o conhecimento real do profissional.
3. **Voz**: persona, tom de voz e referências de influenciadores, para o conteúdo soar como ele.

Frase de impacto da marca: **"Conteúdo que parece você. Porque é você."**

## O que eu preciso agora (escopo desta fase)

- Estou construindo **apenas o front-end do SaaS**. Sem backend, sem auth real. **Tudo é mock e visual**, só para modelar o fluxo e a UI. Os devs plugam a API depois.
- A **landing page NÃO faz parte deste projeto** (vou fazer no Framer). O Framer terá um botão de login que joga o usuário direto na **tela de login** deste app. Então a **porta de entrada aqui é o `/login`**, e a partir dele a plataforma.
- Foco agora: refinar a tela de login e ir construindo as telas internas da plataforma comigo, uma de cada vez.

## Stack e convenções (siga sempre)

- **Next.js 14 (App Router) + TypeScript** (strict). Componentes React Server por padrão; use `"use client"` só quando precisar de estado/interação.
- **Tailwind CSS** para tudo. Sem CSS solto além do `globals.css`.
- **Componentes no estilo shadcn/ui**, self-contained em `src/components/ui` (Button, Card, Input, Tabs, Badge, etc.). Reaproveite os que já existem antes de criar novos. Se precisar de um componente novo, siga o mesmo padrão (variantes com `class-variance-authority`, `cn()` de `src/lib/utils.ts`).
- **Ícones**: `lucide-react`.
- **Fontes**: `next/font/google`, Space Grotesk (títulos, classe `font-display`) e Inter (texto, `font-sans`). Já configuradas em `src/app/layout.tsx`.
- **Dados mockados**: tudo centralizado em `src/lib/mock-data.ts`. Nunca chame API; puxe dos mocks.
- **Alias de import**: `@/` aponta para `src/`.
- Estilo visual: **moderno, minimalista, muito espaço em branco**, cantos arredondados, sidebar escura + conteúdo claro.

## Design system / tokens (já configurados)

Definidos em `src/app/globals.css` (CSS vars) e `tailwind.config.ts`:

- **Ink** `#010510` (preto da marca) · **Blue** `#004CFF` (acento único) · **Paper** `#F3F2EE` (fundo claro).
- Classes semânticas disponíveis: `bg-background text-foreground bg-card bg-primary text-primary-foreground bg-muted text-muted-foreground border-border bg-accent text-accent-foreground bg-ink bg-paper` e tokens de `sidebar`.
- Raio padrão: `--radius: 0.75rem`. Use o azul como **único** acento. Contraste vem do preto x branco.
- Logos oficiais em `public/brand/` (ver `public/brand/README.md`). O componente `src/components/brand/logo.tsx` traz símbolo + wordmark inline.

## Estado atual do projeto (já pronto, mockado)

```
src/
  app/
    layout.tsx                 # fontes + metadata
    globals.css                # tokens da Nomo
    page.tsx                   # redireciona para /login
    login/page.tsx             # tela de login (entrada do app)
    (dashboard)/
      layout.tsx               # sidebar + área de conteúdo
      dashboard/page.tsx       # visão geral (stats, 3 pilares, fila de conteúdo)
      marca/page.tsx           # design system (cores, fontes, refs)
      cerebro/page.tsx         # base de conhecimento (uploads)
      voz/page.tsx             # persona, tom de voz, refs de influencer
      conteudo/page.tsx        # biblioteca de conteúdo (abas)
      configuracoes/page.tsx   # conta, plano, notificações, integrações
      perfil/page.tsx          # perfil do usuário
  components/
    ui/                        # button, card, input, textarea, label, badge,
                               # avatar, separator, tabs, switch
    layout/                    # sidebar, topbar, page-shell (Topbar + SectionHeading)
    brand/logo.tsx             # marca Nomo
  lib/
    utils.ts                   # cn()
    mock-data.ts               # TODOS os dados mockados
```

Padrão de página: cada página usa `<PageShell title="...">` (que já renderiza a Topbar) e, quando faz sentido, `<SectionHeading>`.

## Como quero que você trabalhe

- Mantenha **consistência** com os componentes e o padrão visual que já existem. Nada de reinventar botão/card.
- **Tudo mock**: se precisar de dados novos, adicione em `src/lib/mock-data.ts`.
- **TypeScript estrito**, componentes tipados, sem `any` desnecessário.
- **Responsivo** (mobile-first) e com atenção a acessibilidade básica (labels, foco, contraste).
- Não instale bibliotecas novas sem necessidade real; se instalar, me avise e justifique.
- Comentários e textos de UI em **português do Brasil**.
- Evite travessão nos textos de interface; prefira vírgula, ponto ou parênteses.
- Faça mudanças pequenas e revisáveis, e me diga o que criou/alterou.

## Rodar

```bash
npm install
npm run dev   # http://localhost:3000  (redireciona para /login)
```

## Próximos passos (é por aqui que vamos seguir)

Sugestões, mas eu vou pedindo tela a tela:
1. Refinar a tela de login (estados de erro, loading mock, "voltar ao site").
2. Modal/tela de **gerar conteúdo** (o fluxo principal do produto).
3. Editor de um post gerado (preview + ajustes de tom).
4. Onboarding dos 3 pilares (Marca, Cérebro, Voz) para um cliente novo.
5. Estados vazios (empty states) de cada tela.

Quando eu pedir uma tela, construa seguindo tudo acima e usando os mocks.
