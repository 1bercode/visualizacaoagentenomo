# Logos da Nomo

Arquivos oficiais da marca para uso no front. Ficam em `/public/brand`, então dá para referenciar via `/brand/arquivo.svg` (com `next/image` ou `<img>`), ou copiar o conteúdo para um componente React quando precisar controlar a cor por CSS.

| Arquivo | O que é | Quando usar |
| --- | --- | --- |
| `nomo-studio-positivo.svg` | Logo completo "nomo studio", escuro | Fundos claros |
| `nomo-studio-negativo.svg` | Logo completo "nomo studio", branco | Fundos escuros |
| `nomo-wordmark-branco.svg` | Só "nomo" (sem "studio"), branco | Espaços reduzidos, fundo escuro |
| `simbolo-azul.svg` | Símbolo (ícone), azul `#004CFF` | Favicon, avatar, app icon, marca d'água |
| `simbolo-azul-escuro.svg` | Símbolo, azul escuro | Fundos claros discretos |
| `simbolo-branco.svg` | Símbolo, branco | Fundo escuro |

Obs: o componente `src/components/brand/logo.tsx` já traz o símbolo inline (com `fill: currentColor`) para controle total de cor via Tailwind. Use estes SVGs para favicon, Open Graph e onde precisar do arquivo pronto.
