# Integração com o web-engineering-system

Edite `~/.claude/skills/web-engineering-system/SKILL.md`, tabela **Fases**, coluna **Carregar**. Acrescente nas três linhas:

| Fase | Acrescentar em "Carregar" |
|---|---|
| 2 · Direção criativa | `site-kit` (tema: primitivos da metáfora → contrato semântico) |
| 4 · Implementação | `site-kit` (peças acessíveis, só tokens) |
| 6 · QA | `site-kit` (`lint-tokens.mjs` junto do `qa-capture`) |

E na seção **Verificação mecânica**, depois do bloco do `qa-capture`:

```bash
node ~/site-kit/scripts/lint-tokens.mjs <pasta-src> --theme <tema.css>
```

Sai com código 1 se houver cor, px ou fonte solta, ou contraste AA reprovado.
