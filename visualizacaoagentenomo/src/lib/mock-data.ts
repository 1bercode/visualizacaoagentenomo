import {
  LayoutDashboard,
  Palette,
  Brain,
  Mic,
  Sparkles,
  Settings,
  User,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export const navMain: NavItem[] = [
  { title: "Início", href: "/dashboard", icon: LayoutDashboard },
  { title: "Marca", href: "/marca", icon: Palette },
  { title: "Cérebro", href: "/cerebro", icon: Brain },
  { title: "Voz", href: "/voz", icon: Mic },
  { title: "Conteúdo", href: "/conteudo", icon: Sparkles, badge: "8" },
];

/** Textos da voz Nomo no onboarding (typewriter). Sem travessão. */
export const onboardingCopy = {
  intro:
    "Vamos criar o seu agente Nomo. Em três passos curtos ele aprende a sua marca, o seu conhecimento e a sua voz.",
  complete:
    "Pronto. O seu agente Nomo está criado. Abrindo a plataforma.",
  marca: {
    colors:
      "Primeiro, a Marca. Adicione pelo menos duas cores, ou mais, conforme a sua marca.",
    fonts:
      "Agora vamos adicionar as fontes da marca. Primária para títulos e secundária para texto.",
    logo: "Perfeito. Agora suba a logo da sua marca.",
    icons:
      "Se quiser, adicione ícones que a marca usa. Esta parte é opcional.",
    references:
      "Por último na Marca, suba referências visuais. Posts, carrosséis ou padrões que você já usa.",
  },
  cerebro: {
    pdf: "Agora o Cérebro. Comece com um PDF ou estudo que o agente deve conhecer.",
    texto: "Quer complementar com um texto ou notas suas? Toque para adicionar.",
    link: "Se tiver um artigo ou link de referência, adicione aqui também.",
  },
  voz: {
    persona:
      "Por último, a Voz. Para quem o agente deve falar? Descreva a persona ideal.",
    tones:
      "Como a marca deve soar? Escolha pelo menos um tom de voz.",
  },
} as const;

export const onboardingSteps = [
  { id: "marca", label: "Marca", number: 1 },
  { id: "cerebro", label: "Cérebro", number: 2 },
  { id: "voz", label: "Voz", number: 3 },
] as const;

export type OnboardingStepId = (typeof onboardingSteps)[number]["id"];

export const navFooter: NavItem[] = [
  { title: "Configurações", href: "/configuracoes", icon: Settings },
  { title: "Perfil", href: "/perfil", icon: User },
];

export const currentUser = {
  name: "Thawe Nascimento",
  handle: "@thawe.personal",
  email: "thawe@nomostudio.com.br",
  plan: "Nomo Pro",
  initials: "TN",
};

export const brandTokens = {
  colors: [
    { name: "Ink", hex: "#010510" },
    { name: "Blue", hex: "#004CFF" },
    { name: "Paper", hex: "#F3F2EE" },
    { name: "Vermelho", hex: "#E11D2A" },
    { name: "Azul escuro", hex: "#0A1F44" },
  ],
  fonts: [
    { name: "Space Grotesk", role: "Títulos" },
    { name: "Inter", role: "Texto" },
  ],
  references: 6,
};

/** Base mock de fontes para o seletor da etapa Marca. */
export const fontCatalog = [
  "Space Grotesk",
  "Inter",
  "Poppins",
  "Montserrat",
  "Roboto",
  "Open Sans",
  "Lato",
  "Playfair Display",
  "DM Sans",
  "Outfit",
  "Manrope",
  "Nunito",
  "Raleway",
  "Source Sans 3",
  "IBM Plex Sans",
  "Work Sans",
  "Archivo",
  "Sora",
  "Figtree",
  "Geist",
];

export const knowledgeSources = [
  { name: "Guia de hipertrofia para iniciantes.pdf", type: "PDF", size: "2.4 MB", status: "Processado" },
  { name: "Estudo: periodização de treino.pdf", type: "PDF", size: "1.1 MB", status: "Processado" },
  { name: "Minhas 20 regras de treino.docx", type: "Texto", size: "38 KB", status: "Processado" },
  { name: "Artigos salvos: biomecânica", type: "Link", size: "12 fontes", status: "Indexando" },
];

/** Fontes sugeridas no wizard (clique mock para adicionar). */
export const onboardingSuggestedSources = [
  { name: "Protocolo de treino.pdf", type: "PDF", size: "1.8 MB" },
  { name: "Notas de atendimento.docx", type: "Texto", size: "24 KB" },
  { name: "Artigo sobre biomecânica", type: "Link", size: "1 fonte" },
];

export const personaData = {
  name: "Rodrigo, 38, executivo",
  tone: ["Direto", "Motivacional", "Sem mimimi", "Autoridade"],
  references: [
    { handle: "@paulomuzy", note: "Ciência + didática" },
    { handle: "@leandrotwin", note: "Energia e humor" },
    { handle: "@renatocariani", note: "Autoridade técnica" },
  ],
};

export type ContentChannel = "instagram" | "blog" | "tiktok" | "youtube";

export type ContentItem = {
  title: string;
  format: string;
  status: "Pronto" | "Em revisão" | "Rascunho";
  date: string;
  channel: ContentChannel;
  caption?: string;
};

export const contentQueue: ContentItem[] = [
  {
    title: "3 erros que travam sua hipertrofia",
    format: "Carrossel",
    status: "Pronto",
    date: "Hoje",
    channel: "instagram",
    caption:
      "Você treina forte, mas o resultado não vem. Os 3 erros mais comuns que travam a hipertrofia (e como corrigir ainda esta semana).",
  },
  {
    title: "Por que constância vence intensidade",
    format: "Reels",
    status: "Em revisão",
    date: "Amanhã",
    channel: "instagram",
    caption:
      "Não é o treino mais pesado que muda o físico. É o que você consegue repetir. Constância > intensidade.",
  },
  {
    title: "O treino que apliquei na seleção (adaptado)",
    format: "Post",
    status: "Rascunho",
    date: "Qui, 14",
    channel: "instagram",
    caption:
      "Adaptei um protocolo da seleção para quem treina 3x por semana. Simples, direto e com progressão clara.",
  },
  {
    title: "Reabilitação: o case da dona Marta",
    format: "Carrossel",
    status: "Em revisão",
    date: "Sex, 15",
    channel: "instagram",
    caption:
      "Dor no joelho não é sentença. O caminho da dona Marta, em passos claros, do consultório ao retorno ao treino.",
  },
  {
    title: "Periodização para quem treina pouco tempo",
    format: "Artigo",
    status: "Pronto",
    date: "Hoje",
    channel: "blog",
    caption:
      "Como organizar treino e recuperação quando a agenda é apertada, sem perder progresso.",
  },
  {
    title: "Dor no ombro: o que separar de mito",
    format: "Artigo",
    status: "Em revisão",
    date: "Ter, 12",
    channel: "blog",
    caption:
      "Sinais de alerta, o que dá para ajustar no treino e quando procurar avaliação presencial.",
  },
];

export const stats = [
  { label: "Conteúdos gerados", value: "142", hint: "este mês" },
  { label: "Prontos para postar", value: "8", hint: "na fila" },
  { label: "Fontes no cérebro", value: "23", hint: "documentos" },
  { label: "Consistência", value: "94%", hint: "últimos 30 dias" },
];
