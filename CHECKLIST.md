# Checklist de entrega

Rode primeiro: `node scripts/lint-tokens.mjs <site> --theme themes/<cliente>.css`

## Tokens
- [ ] Linter sem erros (nenhum hex, rgb, px ou fonte solta)
- [ ] Tema do cliente altera só `--prim-*`
- [ ] Tokens novos estão na camada certa e foram anotados

## Componentes
- [ ] Páginas montadas com componentes do kit
- [ ] Componentes novos seguem o padrão e estão listados como candidatos ao kit
- [ ] Botões com hover, active, foco e disabled

## Acessibilidade
- [ ] Contraste AA (o linter verifica os pares principais)
- [ ] Um `h1` por página, hierarquia de títulos correta
- [ ] `alt` em imagens, `label` em campos, erro de formulário ligado ao campo
- [ ] Navegação por teclado e foco visível

## Responsivo
- [ ] 375px, 768px e 1280px sem quebra nem rolagem horizontal
- [ ] Menu e hero funcionam no celular

## Conteúdo
- [ ] Nenhum `TODO:` sobrando (ou listados para o cliente)
- [ ] Título da página e meta description
