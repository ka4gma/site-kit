---
name: site-kit
description: Constrói sites em React com direção de arte própria por cliente, sobre a base técnica do Site Kit (contrato de tokens em 3 camadas, peças acessíveis, linter de valores soltos e contraste). Use sempre que o pedido for criar, refazer ou ajustar um site ou landing page de cliente, adaptar referências, montar o DESIGN.md de um projeto ou auditar tokens de um site existente, mesmo que o pedido não cite o kit.
---

# Site Kit

O kit padroniza a **estrutura**, nunca a **aparência**. Cada site tem um conceito próprio (ex.: "Renda de Bilro" na CR Psicologia, "Editorial de Precisão" no nutri-juliano). O que se repete entre projetos é o contrato de tokens, a acessibilidade e a verificação, não o layout.

## Proibido: construção genérica de IA

Se a página poderia ser de qualquer cliente trocando o logo, ela está errada. Não entregue:

- Hero "faixa em caixa alta + título + parágrafo + 2 botões + imagem à direita".
- Três (ou quatro) cards iguais com ícone, título e texto.
- Caixa colorida centralizada com "Pronto para começar?" e um botão.
- Gradiente roxo-azul, glassmorphism, emoji como ícone, sombras suaves em tudo.
- Depoimentos, números, selos ou logos de clientes inventados.
- Textos-coringa ("Transforme sua vida", "Soluções inovadoras", "Cuidado que começa pela escuta").
- Toda seção com o mesmo ritmo: título centralizado + grid.

Antes de entregar, responda por escrito: **o que nesta página só existe por causa deste cliente?** Se a resposta for "a paleta", refaça a composição.

## Fluxo

### 1. Referências
Use a skill `niche-reference-hunt` (consulta o vault/`referencias/` antes de buscar, analisa com [F]/[H]/[R], garante um contraponto). Não pule para código.

### 2. Direção de arte (aprovação do usuário antes de codar)
Escreva o `DESIGN.md` do projeto no formato já usado nos repositórios (frontmatter com `name`, `description` = conceito em uma frase, `colors`, `typography`, `rounded`, `spacing`; corpo com a metáfora e como ela vira forma). Defina:
- **Conceito/metáfora** e de onde ele vem (o cliente, o ofício, o lugar), não da referência.
- **Um gesto de assinatura** que só esse site tem (o sol da Lumina, os furos de renda da CR, a régua de cota do nutri).
- **Composição por seção**, cada uma com motivo; ritmos diferentes entre seções.
- Tipografia com papel claro (display, texto, eventual terceira voz como script ou mono).
Pare e peça aprovação.

### 3. Tema
Crie `themes/<cliente>.css` com seletor `[data-theme="<cliente>"]`:
1. Primitivos `--prim-*` **com o nome da metáfora** (`--prim-pano`, `--prim-latao`), valores do DESIGN.md.
2. Mapeamento para o contrato semântico do kit (`--color-bg`, `--color-text`, `--color-primary`, `--color-text-on-primary`, `--font-display`, `--font-body`, `--text-3xl`, `--radius-control` etc.). Tema escuro inverte aqui.
Rode o linter com `--theme` até o contraste passar.

### 4. Construir
- Seções do site são **próprias do projeto**, escritas para o conceito, em CSS que usa só tokens (semânticos e de componente; primitivos só dentro do tema).
- Use do kit apenas as peças de comportamento: `Container`, `Section`, `Button`, `Header` (skip link, nav), `ContactForm` (label, erro ligado ao campo), `FAQ` (`<details>` nativo), `Footer`. Restyle à vontade via tokens.
- Conteúdo: nada inventado. Texto sem fonte vira `TODO:` com a origem esperada (`figma`, `usuário`, `proposta`).
- Movimento só em `transform`/`opacity`/`clip-path`, com `prefers-reduced-motion`.

### 5. Verificar
```bash
node scripts/lint-tokens.mjs <pasta-do-site> --theme themes/<cliente>.css
```
Depois `CHECKLIST.md`, incluindo o teste de genericidade. Veja o site rodando (desktop e 375px) antes de dizer que está pronto.

### 6. Entregar
Resumo curto: conceito, gesto de assinatura, tokens novos, resultado do linter, TODOs de conteúdo, e o que pode virar regra ou peça do kit.

## Auditar um site existente
Rode o linter na pasta do site, liste contagens por tipo (hex, px, fonte) e proponha o mapeamento dos tokens atuais para o contrato semântico, sem mudar o visual.

## Aprender com cada projeto
Correção repetida em dois projetos vira regra desta skill, token do contrato ou peça do kit. Layout nunca vira peça do kit.
