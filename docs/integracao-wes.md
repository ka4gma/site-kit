# Integração com o web-engineering-system

Edite `~/.claude/skills/web-engineering-system/SKILL.md`, tabela **Fases**, coluna **Carregar**. Acrescente nas três linhas:

| Fase | Acrescentar em "Carregar" |
|---|---|
| 2 · Direção criativa | `site-kit` (tema: primitivos da metáfora → contrato semântico) |
| 4 · Implementação | `site-kit` (peças acessíveis, só tokens) |
| 6 · QA | `site-kit` (`lint-tokens.mjs`) + `npx impeccable detect`, junto do `qa-capture` |

E na seção **Verificação mecânica**, depois do bloco do `qa-capture`:

```bash
node ~/site-kit/scripts/lint-tokens.mjs <pasta-src> --theme <tema.css>
```

Sai com código 1 se houver cor, px ou fonte solta, ou contraste AA reprovado.

## Contexto do projeto

Na seção **Início**, troque o item 2 por:

> 2. Projeto em andamento: leia **só** o `CONTEXTO.md` da raiz (modelo em `~/site-kit/docs/mapa-de-skills.md`), resuma em até 10 linhas e confirme a fase. Abra outros arquivos só quando a fase pedir. No fim de cada gate, atualize o `CONTEXTO.md` (máx. 60 linhas, substituindo o que mudou).

## Detector da impeccable (fase 6, sem hook)

O hook automático da impeccable fica **desligado**: rodar o detector a cada edição gasta contexto. Na seção **Verificação mecânica**, junto do linter:

```bash
npx impeccable detect src/                    # padrões no código
npx impeccable detect http://localhost:5173   # página renderizada: contraste sobre imagem, texto pequeno
```

Código de saída 2 = há achados. Divisão: o `lint-tokens` do site-kit cobre tokens e valores soltos; o `detect` cobre padrões visuais. Não repetir um com o outro.
