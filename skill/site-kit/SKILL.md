---
name: site-kit
description: Constrói sites em React a partir do Site Kit (tokens em 3 camadas + componentes âncora), usando referências visuais ou Figma MCP só para extrair paleta, tipografia e clima. Use sempre que o pedido for criar, refazer ou ajustar um site, landing page ou seção de site, adaptar uma referência, ou trocar a identidade visual de um cliente, mesmo que o pedido não cite o kit.
---

# Site Kit

Você monta sites **dentro do padrão do kit**, nunca do zero. O kit fica na raiz deste repositório:

- `tokens/tokens.css`: 3 camadas (primitivos `--prim-*`, semânticos `--color-*`/`--space-*`/`--text-*`, componente `--button-*`/`--card-*`).
- `themes/<cliente>.css`: sobrescreve **só primitivos** para cada cliente.
- `components/index.jsx` + `kit.css`: Header, Hero, Section, Button, Card, Grid, Split, Testimonial, ContactForm, CTA, Footer.
- `scripts/lint-tokens.mjs`: linter de valores soltos + contraste.
- `CHECKLIST.md`: critério de entrega.

## Regras inegociáveis

1. **Nenhum valor solto.** Cor, espaçamento, raio, fonte e sombra vêm de `var(--...)`. Se faltar um token, crie-o em `tokens.css` na camada certa (semântico, se for reutilizável) e diga ao usuário que criou.
2. **Cliente novo = tema novo.** Crie `themes/<cliente>.css` alterando só `--prim-*`. Não edite semânticos por cliente.
3. **Monte com os componentes do kit.** Só crie componente novo quando nenhum existente resolver com composição; nesse caso, crie no mesmo padrão (classes em `kit.css`, só tokens) e registre no fim da resposta como "candidato ao kit".
4. **Componentes usam semânticos e de componente**, nunca `--prim-*` direto.
5. **Acessibilidade mínima:** HTML semântico, um `h1` por página, `alt` em imagens, labels em campos, foco visível, contraste AA.

## Fluxo

### 1. Entender o pedido
Cliente, objetivo da página, seções necessárias, conteúdo disponível. Se faltar conteúdo, use placeholder realista e marque com `TODO:`.

### 2. Extrair da referência (link, imagem ou Figma)
- Figma: use o Figma MCP (`get_variable_defs`, `get_screenshot`, `get_design_context`) para ler cores, fontes e raios.
- Imagem ou site: observe e anote.
- Extraia **só**: paleta (marca 100/500/600/700, accent), fonte de display e de texto, raio (reto, suave ou pill), densidade (espaçamento mais justo ou mais arejado) e clima.
- **Não copie** layout, textos, logos ou imagens da referência. A estrutura vem dos componentes do kit.

### 3. Gerar o tema
Escreva `themes/<cliente>.css` com os primitivos extraídos. A marca 500 precisa ter contraste ≥ 4.5 com branco (o botão usa texto branco sobre ela). Ajuste o tom até passar.

### 4. Montar as páginas
Importe `tokens.css`, o tema e `components/index.jsx`. Componha as seções. Estilos extras da página vão num CSS próprio que também usa só tokens.

### 5. Verificar antes de entregar
Rode:
```bash
node scripts/lint-tokens.mjs <pasta-do-site> --theme themes/<cliente>.css
```
Corrija tudo até sair "Tudo certo". Depois passe pelo `CHECKLIST.md` e informe o resultado.

### 6. Entregar
Resuma em poucas linhas: tema criado, páginas e seções, tokens novos, componentes candidatos ao kit, TODOs de conteúdo e resultado do linter.

## Aprender com cada projeto
Se você corrigiu a mesma coisa em dois projetos, proponha transformar isso em regra desta skill, token ou componente. O kit cresce assim.

## Pesquisa (opcional)
Se a skill `design-knowledge` (do repositório felipeszarena/sidebar-repo) estiver instalada, use-a para embasar decisões de UX com fontes, como padrão de formulário ou hierarquia de landing page.
