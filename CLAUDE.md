# MultiFriendsGame

Coletânea de jogos para amigos jogarem juntos com um único celular, no navegador. Especificação em `docs/SPEC.md`:
leia a seção necessária antes de qualquer mudança. O projeto segue o fluxo `/novo-projeto`; a etapa atual está no topo do SPEC.

## Como trabalhar
- Responda em português. Textos da interface em português.
- Antes de implementar algo novo, confira se está no SPEC. Se não estiver, pergunte e atualize o SPEC.
- Mudanças pequenas, uma de cada vez, com um commit por mudança. Nunca faça push nem publique sem perguntar.
- Não adicione dependências sem perguntar.
- Documentação curta: listas, seções com títulos buscáveis; leia só a seção necessária (use Grep).
- Subagents (todos com esforço `medium`): `opus` para programação e revisão de código grande; `sonnet` para documentação, bugs pequenos e revisão de código pequeno; `haiku` para pesquisa na web. Tarefas fáceis: faça sem subagent.
- Código otimizado e limpo: nomes claros, funções pequenas, sem duplicação, estilo padrão da linguagem.
- Regras dos jogos separadas da interface, para poderem ser testadas sozinhas.
- Perguntas ao usuário: simples, com a sugestão recomendada, outra alternativa e resposta livre; explique pontos fortes e consequências.

## Comandos e estrutura
- `npm run dev` (desenvolver), `npm test` (testes), `npm run build` (gera `dist/`).
- Tecnologias, pastas e passos: `docs/PLANO.md`.

## Decisões que não devem ser reabertas
Ver `docs/SPEC.md`, seção 8.
