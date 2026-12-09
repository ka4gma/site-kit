# Auditoria dos projetos (09/12/2026)

Fonte: os 9 repositórios de `ka4gma` no GitHub. Ferramenta: `scripts/lint-tokens.mjs` na pasta `src/` de cada projeto (ou na raiz, quando não há `src/`).

## Valores soltos por projeto

| Projeto | Hex | rgb/hsl | px | Fonte solta | DESIGN.md |
|---|---:|---:|---:|---:|---|
| danilo-portfolio-preview | 42 | 36 | 576 | 0 | não |
| nutri-juliano | 22 | 6 | 248 | 0 | sim |
| cr-psicologia | 34 | 38 | 132 | 0 | sim |
| davi-fazendinha | 95 | 47 | 38 | 0 | não |
| 4plain-digital-playground | 36 | 13 | 75 | 0 | não |
| diniz-leite-redesign | 54 | 30 | 34 | 3 | não |
| amanda-figueiredo-previa | 32 | 13 | 14 | 4 | não |
| lumina-curae-previa | não medível | | | | não |

A Lumina só tem o CSS compilado (uma linha), então o linter não mede. É preciso rodar no código-fonte.

## O que se repete

1. **Todos usam variáveis CSS**, mas cada projeto inventa os nomes:
   - texto: `--tinta`, `--texto`, `--fg`, `--ink`
   - espaçamento: `--s-1`, `--space-1`, `--gutter`, `--margem`
   - fonte: `--display`, `--f-display`, `--font-display`, `--serif`
2. **Não há camada semântica.** As variáveis são primitivos com o nome da metáfora (`--pano`, `--latao`, `--plum`), usados direto nas seções. Isso é ótimo para a direção de arte e ruim para reaproveitar: nenhuma peça passa de um projeto para outro, e a IA não sabe qual variável é "a cor do texto".
3. **Os melhores projetos têm DESIGN.md com conceito** (CR: "Renda de Bilro"; nutri: "Editorial de Precisão"). É o formato que a skill agora exige.
4. **Seções recorrentes nos sites de profissionais:** início, sobre, método/fases, serviços, depoimentos, dúvidas, agendar, rodapé. A recorrência é de **conteúdo**, não de layout: cada projeto compõe essas seções de um jeito.

## O que o kit muda

- Mantém os primitivos com o nome da metáfora e acrescenta o **contrato semântico** fixo (`--color-text`, `--color-primary`...). Os 5 temas em `themes/` são os projetos reais mapeados para esse contrato, com contraste AA verificado.
- Não oferece seções prontas. Só peças de comportamento e acessibilidade (botão, formulário, FAQ, header com skip link).
- A skill exige referência → DESIGN.md aprovado → tema → construção → linter, e proíbe os padrões genéricos de IA.
