# Site Kit

Base técnica para os sites do estúdio: **contrato de tokens + peças acessíveis + skill do Claude + linter**.

O kit padroniza a estrutura, nunca a aparência. Cada site continua com conceito e composição próprios (veja `AUDITORIA.md`).

**Como se encaixa:** o `web-engineering-system` conduz o projeto em fases, a `impeccable` cuida da direção e do acabamento, e o `site-kit` é a camada técnica que o WES chama nas fases 2 (tema), 4 (peças e tokens) e 6 (linter). Trecho para colar no WES: `docs/integracao-wes.md`. Quem faz o quê: `docs/mapa-de-skills.md`.

## Como funciona

```
referências (niche-reference-hunt) ─▶ DESIGN.md com conceito (aprovação) ─▶ themes/<cliente>.css
                                                                                │  primitivos com nome da metáfora
                                                                                │  + mapeamento para o contrato semântico
seções próprias do projeto (só tokens) + peças do kit ◀────────────────────────┘
                     │
                     ▼
            linter + CHECKLIST (inclui teste de genericidade) ─▶ entrega
```

| Pasta | O que é |
|---|---|
| `tokens/tokens.css` | Base neutra e o **contrato semântico** (`--color-*`, `--space-*`, `--text-*`, `--font-*`) + tokens de componente |
| `themes/` | Um arquivo por cliente (`[data-theme="cliente"]`). Hoje: CR Psicologia, Nutri Juliano, Lumina Curae, Amanda Figueiredo, Diniz Leite, extraídos dos repositórios |
| `components/` | Só comportamento e acessibilidade: Container, Section, Button, Header (skip link), ContactForm, FAQ, Footer |
| `scripts/lint-tokens.mjs` | Valores soltos (hex, rgb, px, fonte) + contraste AA dos pares principais |
| `skill/site-kit/SKILL.md` | Fluxo do Claude e lista de padrões genéricos proibidos |
| `CHECKLIST.md` | Critério de entrega |
| `AUDITORIA.md` | Diagnóstico dos projetos atuais |
| `dashboard/` | Dashboard: projetos (fase, checklist, valores soltos) e temas lidos ao vivo |
| `data/projetos.json` | Dados do dashboard. O WES atualiza fase e checklist; o linter com `--json` gera a auditoria |

## Começar

```bash
npm install
npm run dev                     # dashboard
node scripts/lint-tokens.mjs caminho/do/site --theme themes/cliente.css
```

## Instalar (um comando)

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/ka4gma/site-kit/main/install.ps1 | iex
```

**macOS/Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/ka4gma/site-kit/main/install.sh | bash
```

O instalador clona o kit em `~/site-kit`, instala as skills `site-kit` e `niche-reference-hunt` em `~/.claude/skills/` e roda `npm install`. Rodar de novo atualiza.

A etapa de referências usa a sua skill **niche-reference-hunt** (repositório `ka4gma/niche-reference-hunt`).

Opcional: a skill **design-knowledge** do Felipe ([felipeszarena/sidebar-repo](https://github.com/felipeszarena/sidebar-repo)) busca artigos curados do Sidebar.io para embasar decisões. É pesquisa, não constrói sites.

```bash
git clone https://github.com/felipeszarena/sidebar-repo && cd sidebar-repo && npm install
claude mcp add --scope user design-knowledge -- node "$PWD/knowledge/mcp-server.mjs"
ln -s "$PWD/skill/design-knowledge" ~/.claude/skills/design-knowledge
```

## Regras

1. Conceito antes de código: DESIGN.md aprovado.
2. Primitivos com o nome da metáfora; componentes e seções usam só o contrato semântico.
3. Nenhum valor solto, nenhum conteúdo inventado.
4. Layout nunca vira peça do kit. Correção repetida vira regra, token ou peça de comportamento.
