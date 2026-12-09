# Site Kit

Base para criar sites em React sem começar do zero: **tokens em 3 camadas + 11 componentes + skill do Claude + linter**.

## Como funciona

```
referência / Figma ──▶ skill extrai paleta, fonte e clima ──▶ themes/<cliente>.css (só primitivos)
                                                                   │
tokens/tokens.css (semânticos) + components/ ◀────────────────────┘
                                                                   ▼
                                             site montado ──▶ linter + CHECKLIST ──▶ entrega
```

| Pasta | O que é |
|---|---|
| `tokens/tokens.css` | Primitivos (`--prim-*`), semânticos (`--color-*`, `--space-*`, `--text-*`) e de componente (`--button-*`, `--card-*`) |
| `themes/` | Um arquivo por cliente, sobrescrevendo só primitivos |
| `components/` | Header, Hero, Section, Button, Card, Grid, Split, Testimonial, ContactForm, CTA, Footer |
| `scripts/lint-tokens.mjs` | Aponta valores soltos (hex, rgb, px, fonte) e checa contraste AA |
| `skill/site-kit/SKILL.md` | Ensina o Claude a construir dentro do kit |
| `CHECKLIST.md` | Critério de entrega |
| `playground/` | Página de exemplo (clínica fictícia) |

## Começar

```bash
npm install
npm run dev          # abre o exemplo
npm run lint:tokens  # verifica valores soltos e contraste
```

Para checar o site de um cliente:

```bash
node scripts/lint-tokens.mjs caminho/do/site --theme themes/cliente.css
```

## Instalar a skill no Claude Code

```bash
mkdir -p ~/.claude/skills
ln -s "$PWD/skill/site-kit" ~/.claude/skills/site-kit
```

Depois é só pedir: *"Site para a clínica X, referência: [link ou Figma]"*. A skill gera o tema, monta as páginas com os componentes e roda o linter antes de entregar.

### Opcional: base de pesquisa do Felipe

A skill `design-knowledge` (repositório [felipeszarena/sidebar-repo](https://github.com/felipeszarena/sidebar-repo)) busca artigos curados do Sidebar.io para embasar decisões de UX. Ela complementa o kit e não monta sites.

```bash
git clone https://github.com/felipeszarena/sidebar-repo && cd sidebar-repo && npm install
claude mcp add --scope user design-knowledge -- node "$PWD/knowledge/mcp-server.mjs"
ln -s "$PWD/skill/design-knowledge" ~/.claude/skills/design-knowledge
```

## Regras do kit

1. Nenhum valor solto: tudo via `var(--...)`.
2. Cliente novo = tema novo, alterando só primitivos.
3. Componente novo só quando a composição não resolve, e no mesmo padrão.
4. Se corrigiu a mesma coisa em dois projetos, vira regra, token ou componente.

## Próximo passo

Dashboard visual do kit: uma página que lê `tokens/` e `themes/` e mostra paletas, tipografia, componentes e o checklist por projeto.
