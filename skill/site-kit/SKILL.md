---
name: site-kit
description: >-
  Camada técnica de tokens dos sites do estúdio: contrato semântico em 3 camadas,
  temas por cliente com primitivos nomeados pela metáfora, peças acessíveis
  (botão, formulário, FAQ, header) e linter de valores soltos e contraste.
  Carregada pelo web-engineering-system nas fases 2, 4 e 6. Use diretamente só
  para: criar ou ajustar o tema de um cliente, mapear tokens de um site
  existente para o contrato, ou rodar o linter de tokens. Não conduz projeto
  nem faz direção de arte (isso é do web-engineering-system e da impeccable).
---

# Site Kit (camada técnica)

`<kit>` = raiz do repositório site-kit (dois níveis acima desta pasta; instalado em `~/site-kit`).

O kit padroniza **estrutura**, nunca **aparência**. Conceito, composição e gesto de assinatura vêm da fase de direção (WES fase 2 + impeccable). Layout nunca vira peça do kit.

## Fase 2 · Direção → tema

Depois que o conceito e o DESIGN.md forem aprovados, crie `themes/<cliente>.css` no projeto (modelo: `<kit>/themes/`):

```css
[data-theme="<cliente>"] {
  /* 1. primitivos com o nome da metáfora, valores do DESIGN.md */
  --prim-pano: #6B4A38;
  /* 2. mapeamento para o contrato semântico */
  --color-bg: ...; --color-text: ...; --color-primary: ...; --color-text-on-primary: ...;
  --font-display: ...; --font-body: ...; --text-3xl: ...; --radius-control: ...;
}
```

Contrato completo: `<kit>/tokens/tokens.css` (seção 2). Tema escuro inverte só os semânticos. Importe `tokens.css` antes do tema e ponha `data-theme` no `<body>`.

## Fase 4 · Implementação

- Seções próprias do projeto, em CSS que usa só semânticos e tokens de componente. Primitivos só dentro do tema.
- Peças do kit para comportamento (`<kit>/components/index.jsx`): `Container`, `Section`, `Button` (estados), `Header` (skip link), `ContactForm` (label e erro ligados ao campo), `FAQ` (`<details>`), `Footer`. Reestilize via tokens, sem forkar a lógica.
- Token novo que se repete entre projetos: proponha incluir no contrato do kit.

## Fase 6 · QA

```bash
node <kit>/scripts/lint-tokens.mjs <pasta-src> --theme <caminho/do/tema.css>
```

Valores soltos (hex, rgb/hsl, px, font-family) fora do tema e contraste AA dos pares principais. Junte o resultado ao relatório do `qa-capture`. Item B: zero cor solta e contraste passando. px soltos acima de 10 são item A, com justificativa quando ficarem (ex.: valor ótico de um desenho).

## Auditar um site existente

Rode o linter, conte por tipo e proponha o mapeamento dos tokens atuais para o contrato, sem mudar o visual. Referência de como ficou nos projetos atuais: `<kit>/AUDITORIA.md`.

## Específico do estúdio (soma ao craft-floor da impeccable)

Padrões que já apareceram e não entram: hero "faixa + título + parágrafo + 2 botões + imagem à direita"; três cards iguais; caixa de CTA centralizada; textos-coringa; depoimento, número ou selo inventado. Teste antes da entrega: "o que nesta página só existe por causa deste cliente?" (não vale "a paleta").
