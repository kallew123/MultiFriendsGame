# Plano – MultiFriendsGame

Status: aprovado em 30/12/2026 (Portão 2). Regras e critérios (CA) em `docs/SPEC.md`.

## Tecnologias
| Item | Escolha | Motivo |
|---|---|---|
| Linguagem | TypeScript | Aponta erros antes de rodar |
| Interface | Preact | Muitas telas com estado; biblioteca pequena |
| Montagem | Vite + `@preact/preset-vite` | Gera arquivos estáticos, como o GitHub Pages exige |
| Sem internet | `vite-plugin-pwa` | Guarda o app no celular após a 1ª abertura (CA04) |
| Testes | Vitest, `@testing-library/preact`, `jsdom` | Testam regras e telas sem celular |

## Estrutura
```
src/
  nucleo/       sorteio, sessão (dados só com o app aberto), jogadores, cronômetro
  componentes/  botão de segurar, passagem do celular, opções
  jogos/
    impostor/   regras.ts, telas, conteúdo
    assassino/  comum.ts, piscadinha/, cidade-dorme/
    historias/  regras.ts, telas, conteúdo
  musica/       faixas geradas por código e troca conforme a tela
  app.tsx       menu e navegação
tests/          um arquivo por jogo, com o ID do CA no nome do teste
```
- `regras.ts` não importa nada da interface.
- O sorteio é recebido como parâmetro, para os testes darem sempre o mesmo resultado.
- Jogo novo = pasta nova + uma linha na lista do menu.

## Passos
| Nº | Entrega | Verificação |
|---|---|---|
| 1 | Git, projeto montado, menu com os 3 jogos | Abre no navegador; teste de exemplo passa |
| 2 | Jogadores, botão de segurar, passagem do celular | CA01, CA02, CA03 |
| 3 | Impostor, 2 modos, com poucas palavras | CA05 a CA10 |
| 4 | Assassino: regras comuns e Piscadinha | CA11, CA12, CA14 a CA17, CA25 |
| 5 | Assassino: Cidade dorme | CA16 a CA23 |
| 6 | Histórias, com poucas histórias | CA24 |
| 7 | Conteúdo completo (R10) | Teste de quantidade e repetição; revisão do usuário |
| 8 | Visual final e uso sem internet | CA04; partida de cada modo no celular |

## Como cada CA será testado
- **Regras (CA01, CA05 a CA25):** teste automático direto em `regras.ts`.
- **Telas (CA02, CA03):** teste automático com navegador simulado.
- **Sem internet (CA04):** manual, no Chrome deste computador; no celular, só depois de publicar (o recurso exige HTTPS).

## Riscos
- iPhone: segurar o botão pode abrir o menu de seleção de texto. Bloquear e testar em aparelho real no passo 2.
- Tela apagar durante o cronômetro: pedir ao navegador para mantê-la acesa; exige HTTPS, e a conta do tempo usa o relógio para não atrasar.
