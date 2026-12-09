# Checklist de entrega

## Teste de genericidade (primeiro)
- [ ] O que nesta página só existe por causa deste cliente? (resposta por escrito, e não pode ser "a paleta")
- [ ] Existe um gesto de assinatura descrito no DESIGN.md e visível no site
- [ ] Nenhum dos padrões proibidos da skill (hero padrão, 3 cards iguais, caixa de CTA centralizada, textos-coringa)
- [ ] Seções com ritmos diferentes entre si

Rode primeiro: `node scripts/lint-tokens.mjs <site> --theme themes/<cliente>.css`

## Tokens
- [ ] Linter sem erros (nenhum hex, rgb, px ou fonte solta)
- [ ] Tema do cliente: primitivos com nome da metáfora + mapeamento semântico
- [ ] Tokens novos estão na camada certa e foram anotados

## Componentes
- [ ] Seções próprias do projeto, só com tokens
- [ ] Peças do kit (botão, formulário, FAQ, header) reestilizadas via tokens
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
- [ ] Nenhum conteúdo inventado (depoimento, número, selo)
- [ ] Nenhum `TODO:` sobrando (ou listados para o cliente)
- [ ] Título da página e meta description
