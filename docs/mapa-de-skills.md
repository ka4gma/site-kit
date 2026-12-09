# Mapa de skills: um dono por tarefa

Regra: **cada tarefa tem uma skill dona.** As outras só entram quando a dona chama. Assim os agentes não disputam o mesmo pedido nem carregam contexto à toa.

## Sites

| Tarefa | Dona | Chama |
|---|---|---|
| Projeto de site do início ao fim, ou retomar um | **web-engineering-system** | as abaixo, por fase |
| Buscar e salvar referências de um nicho | **niche-reference-hunt** | — |
| Conceito, DESIGN.md, crítica, acabamento visual | **impeccable** | — |
| Tema do cliente, tokens, peças acessíveis, linter | **site-kit** | — |
| Linguagem e execução de motion | **motion-art-direction** / **motion** | animation-principles |

Pedido de site → o WES assume. As outras não são chamadas direto, a não ser para uma tarefa isolada (ex.: "critique esta tela" → impeccable; "rode o linter" → site-kit).

## Vídeo e motion graphics

Fora do WES. Skills: after-effects, remotion-video, video-edit, beat-sync-editing, shot-composition, logo-animation, color-motion, motion-background.
*Não auditadas ainda: as descrições delas não foram lidas. Revisar sobreposição quando forem usadas.*

## Contexto do projeto (sem skill nova)

Cada projeto tem **um** arquivo `CONTEXTO.md` na raiz, mantido pelo WES, com no máximo 60 linhas:

```markdown
# <Projeto>
Fase atual: <n · nome> · Próximo gate: <o que falta aprovar>
Conceito: <uma frase> (DESIGN.md)
Stack: <ex.: React + Vite, CSS puro com tokens do site-kit>
Tema: themes/<cliente>.css
Estrutura: <pastas que importam, uma linha cada>
Decisões: <data · decisão · motivo>, só as que mudam o que se constrói
Pendências: <o que falta e de quem depende>
Não verificado: <o que ainda não foi checado>
```

Regras:
- Ler **antes** de qualquer outro arquivo ao retomar. Não reler o projeto inteiro.
- Atualizar no fim de cada gate. Substituir, não acumular: histórico fica no git.
- Nada que o código já diz sozinho (lista de componentes, dependências).
