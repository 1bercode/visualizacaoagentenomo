# Nomo App (front)

Front-end da plataforma da Nomo Studio: agente de IA que cria conteúdo para profissionais autônomos com a **Marca**, o **Cérebro** e a **Voz** de cada cliente.

> ⚠️ Este repo é **só o front, visual e mocado**. Nada é funcional de verdade (sem auth, sem API). O objetivo é modelar o fluxo e a UI para os devs ajustarem depois.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS + componentes no estilo [shadcn/ui](https://ui.shadcn.com/) (self-contained em `src/components/ui`)
- lucide-react (ícones)
- Fontes: Space Grotesk (títulos) + Inter (texto), via `next/font`

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000 (redireciona para `/login`).

## Fluxo de telas

- `/login` — login (mock, o botão "Entrar" leva ao dashboard)
- `/dashboard` — visão geral (stats, pilares, fila de conteúdo)
- `/marca` — design system: cores, fontes, referências de post
- `/cerebro` — base de conhecimento: PDFs, textos, links
- `/voz` — persona, tom de voz e referências de influenciadores
- `/conteudo` — biblioteca de conteúdo gerado
- `/configuracoes` — conta, plano, notificações, integrações
- `/perfil` — perfil do usuário

## Estrutura

```
src/
  app/
    layout.tsx            # fontes + metadata
    globals.css           # tokens (paleta Nomo em CSS vars)
    page.tsx              # redireciona para /login
    login/page.tsx
    (dashboard)/
      layout.tsx          # sidebar + área de conteúdo
      dashboard/page.tsx
      marca/ cerebro/ voz/ conteudo/ configuracoes/ perfil/
  components/
    ui/                   # button, card, input, tabs, badge, etc.
    layout/               # sidebar, topbar, page-shell
    brand/logo.tsx        # marca Nomo (símbolo + wordmark)
  lib/
    utils.ts              # cn()
    mock-data.ts          # TODOS os dados mocados aqui
```

## Design system (tokens)

Definidos em `src/app/globals.css` e `tailwind.config.ts`.

- **Ink** `#010510` · **Blue** `#004CFF` (acento) · **Paper** `#F3F2EE`
- Títulos: Space Grotesk · Texto: Inter
- Raio padrão: `0.75rem`

## Próximos passos (para os devs)

- Trocar os mocks de `src/lib/mock-data.ts` por dados reais da API.
- Implementar auth real na `/login`.
- Conectar uploads (Marca / Cérebro) e geração de conteúdo (Voz) ao backend.
