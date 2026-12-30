# Especificação – MyFriendsGame (pasta e repositório: MultiFriendsGame)

| Item | Informação |
|---|---|
| Versão do SPEC | 2.1 |
| Data | 30/12/2026 |
| Status | Aprovado (Portão 1, 30/12/2026) |
| Etapa atual | Etapa 3 – Implementação, passo 8 de 8: visual, músicas, sons, transições e uso sem internet (CA04, verificado no Chrome do computador com o servidor desligado) prontos. **Próximo: etapa 4 (testes)**; depois, 5 e 6. Falta o usuário ouvir os pássaros gravados e os sons variados. Em paralelo, o usuário desenha o fundo da lista de histórias e, aos poucos, o de cada história, e revisa palavras e pares jogando. Falta testar em celular real (exige publicar) |

Plano de implementação: `docs/PLANO.md`.

## 1. Objetivo
Coletânea de jogos para amigos jogarem **juntos, no mesmo lugar, com um único celular**.
Abre por um link, sem instalar nem criar conta.

## 2. Escopo
### Dentro do escopo (v1)
- **Impostor** (na tela, "O Mentiroso"; "impostor" fica só no código e neste documento): modos Categoria e Palavra parecida.
- **Assassino:** modos Piscadinha e Cidade dorme.
- **Histórias de mistério** (no menu, "As Histórias").
- Cadastro de jogadores, compartilhado entre os jogos.
- Funcionar sem internet depois da primeira abertura.
- Cada jogo em módulo separado, para facilitar a inclusão de outros.

### Fora do escopo (v1)
- Jogo online, contas, servidor e banco de dados.
- Modo tela central (TV) + celulares: ideia para versão futura.
- Placar entre partidas, anúncios e pagamentos.

## 3. Entradas
| Entrada | Origem | Formato |
|---|---|---|
| Nomes e opções da partida | Digitados no celular | Texto, números, liga/desliga |
| Palavras (Categoria) | Arquivo do projeto | categoria, dificuldade, palavra, explicação, dica, emoji |
| Palavras (Parecida) | Arquivo do projeto | categoria, dificuldade, par de palavras |
| Histórias | Arquivo do projeto | título, dificuldade, enigma, solução |

## 4. Saídas
| Saída | Destino |
|---|---|
| Papel ou palavra secreta | Tela, uma pessoa por vez |
| Texto da rodada e resultado | Tela |
| Jogadores, opções e palavras já usadas | Só enquanto o app está aberto; nada é salvo |

## 5. Regras de negócio

### R1 – Passagem do celular
- **Regra:** a tela mostra "Passe para <nome>"; o segredo só aparece enquanto a pessoa segura o botão.
- **Exceções:** se o app sair de foco, o segredo é escondido.

### R2 – Jogadores
- **Regra:** a lista vale para todos os jogos enquanto o app está aberto. Fechar ou recarregar apaga.
- **Exceções:** nome vazio ou repetido é recusado (ignora maiúsculas e espaços nas pontas).

### R3 – Impostor: regras comuns
- **Regra:** o grupo dá dicas em voz alta e aponta o impostor. O celular só revela a resposta no final.
- **Limites:** mínimo de 3 jogadores. Impostores configuráveis (padrão 1), sempre menos da metade do grupo.
- **Conteúdo:** com o app aberto, palavra não se repete até a seleção acabar; depois reinicia.
- **Categorias:** Animais, Comidas, Famosos, Personagens, Filmes e séries, Games, Esportes, Profissões, Lugares, Objetos, Ações, Brasil, Super-heróis, Países, Corpo humano, Medos, Datas e festas e Pesadão (R5). Dá para escolher várias; "Marcar todas" não inclui o Pesadão.
- **Dificuldades:** Normal (palavras comuns) e Difícil.

### R4 – Impostor: modos
- **Categoria:** o impostor sabe que é o impostor. Opções independentes: "mostrar categoria" e "mostrar dica" (dica curta + emoji parecido).
- **Categoria, Difícil:** quem não é impostor vê também a explicação da palavra.
- **Palavra parecida:** o impostor recebe a outra palavra do par e **não** é avisado. Sem dicas.

### R5 – Pesadão (+18)
- **Regra:** é uma categoria com qualquer coisa sexual (objeto, ação, lugar, corpo, pessoa, situação, fetiche), só em texto. Desligada até alguém confirmar o aviso de +18.
- **Dica do impostor:** diz só o que a palavra é, por exemplo "Objeto"; sem pista nem emoji.
- **Exceções:** sem pessoas reais, menores de idade ou ofensas a grupos.

### R6 – Assassino: regras comuns
- **Limites:** mínimo de 4 jogadores; assassinos sempre menos da metade; ao menos 1 cidadão.
- **Sorteio:** totalmente aleatório; não depende de partidas anteriores.
- **Prisão (xerife ou detetive):** quem é preso sai, seja assassino ou não. Se era inocente, quem prendeu **também** sai.
- **Voto em inocente:** opção "o jogo continua" (padrão; o votado sai) ou "assassino vence".
- **Empate na votação:** ninguém sai.
- **Vitória do povo:** todos os assassinos foram pegos. Tem prioridade se as duas vitórias ocorrerem juntas.

### R7 – Piscadinha
- **Papéis:** assassino, xerife, cidadão. O celular entrega os papéis e fica no centro com o cronômetro.
- **Morte:** o assassino pisca; a vítima abaixa a cabeça. O app não registra essas mortes.
- **Prisão:** o xerife não pisca. Fala "Preso em nome da lei!" e o grupo resolve na hora. O app não registra prisões.
- **Ciclo:** tempo de jogo → votação (outro tempo) → sem encerramento, volta ao tempo de jogo com os mesmos papéis.
- **Votação:** presencial; o grupo marca no app quem foi votado.
- **Fim da partida:** o grupo toca em "A partida acabou" e escolhe quem venceu (assassino: resta no máximo 1 não assassino vivo). O cronômetro pausa nessa escolha.
- **Opções:** tempo de jogo, tempo de votação, nº de assassinos, nº de xerifes, votação (sim/não), botão de emergência (sim/não).
- **Emergência:** adianta a votação, 1 vez por partida.
- **Exceções:** sem votação, o tempo de jogo recomeça e a emergência fica indisponível.
- **Fim da votação:** quando o tempo acaba, o app espera o grupo marcar o votado ou "Empate" antes de recomeçar.
- **Vitória automática:** só pelas votações registradas (todos os assassinos votados, ou no máximo 1 não assassino restante).
- **Configuração inválida:** 0 xerifes com votação desligada (o povo não teria como vencer).

### R8 – Cidade dorme
- **Papéis:** assassino, detetive, anjo, cidadão. Todos de olhos abertos.
- **Turno:** o celular passa por todos os vivos, um por vez:
  - assassino escolhe a vítima e vê quem são os outros assassinos;
  - detetive prende alguém (não a si mesmo) ou passa a vez;
  - anjo protege alguém, inclusive a si mesmo, mas não a mesma pessoa duas noites seguidas;
  - cidadão faz um toque falso ("de quem você suspeita?"), sem efeito.
- **Resolução:** as ações valem ao mesmo tempo, mesmo se o autor sair nessa noite. O anjo salva do assassino, não da prisão.
- **Vários assassinos:** morre o mais escolhido; em empate, sorteio entre os empatados.
- **Fim da rodada:** texto contando o que aconteceu, depois tempo de discussão e votação.
- **Votação (opção):** secreta no celular, ou presencial, com botão "Descoberto" e escolha do votado.
- **Escolhas:** só o assassino é obrigado a escolher; os demais podem tocar em "Ninguém". Assassino não ataca outro assassino.
- **Votação secreta:** "Ninguém" conta como voto; não se vota em si mesmo.
- **Revelar papel desligado:** o texto lista quem saiu, sem o motivo, que entregaria o papel. Se era o último assassino, a vitória do povo é a surpresa.
- **Vitória do assassino:** assassinos vivos ≥ demais vivos.
- **Opções:** nº de cada papel, tempo de discussão, tipo de votação, revelar papel de quem sai (padrão: sim).

### R9 – Histórias de mistério
- **Regra:** o app só mostra o enigma e a solução. O grupo combina as próprias regras.
- **Solução:** escondida; o botão "Ver solução" mostra e esconde.
- **Limites:** nenhum; não usa o cadastro de jogadores.
- **Estilo:** cena curta que parece absurda, mas faz todo sentido quando se descobre um detalhe escondido.
- **Dificuldade:** fácil, médio, difícil ou impossível, conforme o quanto a solução é fora da caixa. As impossíveis têm texto mais longo e, de preferência, solução engraçada ou inesperada, não trágica. Aparece em cada história e serve de filtro.
- **Tom:** leves, sombrias, engraçadas, trocadilhos, óbvias e inesperadas, misturadas, sem aviso e sem filtro.
- **Casos reais:** fatos conferidos em fontes; a solução começa com "Caso real".

### R10 – Conteúdo
- **Regra:** textos próprios; não copiar cartas nem marcas de jogos existentes. O usuário revisa.
- **Quantidade mínima (v1):** 18 categorias com 60 palavras cada (ao menos 20 por dificuldade) e 30 pares cada (ao menos 10 por dificuldade); 40 histórias (10 por dificuldade).

## 6. Restrições técnicas
- **Onde roda:** navegador de celular (Android e iPhone).
- **Hospedagem:** GitHub Pages. Login do GitHub neste computador ainda não feito (verificado em 29/12); necessário só para publicar.
- **Sem internet:** o app inteiro (cerca de 1 MB) fica guardado na 1ª abertura. Versão nova só entra ao fechar e reabrir, para não apagar a partida em andamento.
- **Segurança:** sem credenciais. Código e soluções ficam públicos (aceito pelo usuário).

## 7. Critérios de aceite
| ID | Dada a entrada | A saída deve ser |
|---|---|---|
| CA01 | Cadastrar "Ana" e depois " ana " | O segundo é recusado |
| CA02 | Segurar e soltar o botão do segredo | Aparece ao segurar, some ao soltar |
| CA03 | Cadastrar jogadores e trocar de jogo sem fechar o app | Os jogadores continuam na lista |
| CA04 | Celular sem internet, após a 1ª abertura | Todos os jogos funcionam |
| CA05 | Impostor Categoria, 5 jogadores, 1 impostor | 4 veem a mesma palavra; 1 vê que é o impostor |
| CA06 | Categoria e dica desligadas | O impostor não vê nenhuma pista |
| CA07 | Categoria, Difícil, dica ligada | Os demais veem palavra + explicação; o impostor vê dica + emoji |
| CA08 | Palavra parecida, 5 jogadores | 4 veem uma palavra, 1 vê a outra do par, sem aviso |
| CA09 | Pesadão sem confirmar o aviso | Nenhuma palavra Pesadão é sorteada |
| CA10 | Seleção com 20 palavras, 20 rodadas | Nenhuma palavra repetida |
| CA11 | 6 jogadores com 3 assassinos | Configuração recusada |
| CA12 | Piscadinha: "A partida acabou" e escolher "O povo" ou "O assassino" | Mostra o vencedor e todos os papéis |
| CA14 | Piscadinha: os dois tempos acabam sem encerramento | O tempo de jogo recomeça, com os mesmos papéis |
| CA15 | Piscadinha: segunda emergência na partida | Indisponível |
| CA16 | Voto em inocente, opção "assassino vence" | A partida acaba com vitória do assassino |
| CA17 | Voto em inocente, opção "o jogo continua" | O votado sai e começa outra rodada |
| CA18 | Cidade dorme: assassino e anjo escolhem Bia | Bia sobrevive e o texto conta que alguém foi salvo |
| CA19 | Cidade dorme: anjo repete a pessoa na noite seguinte | Escolha indisponível |
| CA20 | Cidade dorme: detetive prende inocente | Os dois saem |
| CA21 | Cidade dorme: sobram 1 assassino e 1 cidadão | Assassino vence |
| CA22 | Votação secreta com empate | Ninguém sai |
| CA23 | "Revelar papel" desligado e alguém sai | O texto não mostra o papel |
| CA24 | Histórias filtradas por "Difícil" | Só aparecem histórias difíceis |
| CA25 | Piscadinha: 0 xerifes e votação desligada | Configuração recusada |
| CA26 | Abrir uma história e tocar em "Ver solução" | A solução só aparece depois do toque |

## 8. Decisões
| Data | Pergunta | Decisão |
|---|---|---|
| 29/12 | Como jogar juntos? | Um celular passado de mão em mão; sem online |
| 29/12 | Plataforma e público? | Navegador, por link, só amigos |
| 29/12 | Jogos da v1? | Os três, com 5 modos |
| 29/12 | Hospedagem? | GitHub Pages: o usuário já tem conta e aceita código público |
| 29/12 | Voto em inocente? | Opção da partida |
| 29/12 | Prisão errada? | Saem quem prendeu e quem foi preso |
| 29/12 | Revelar papel? | Opção da partida, ligada por padrão |
| 29/12 | Conteúdo? | Claude escreve, em tons variados; o usuário revisa |
| 30/12 | Piscadinha sem xerife e sem votação? | Combinação bloqueada |
| 30/12 | Salvar dados? | Não; só durante o uso, para não repetir palavras |
| 30/12 | Regras das histórias? | O app mostra só enigma e solução; o grupo escolhe as regras |
| 30/12 | Classificação das histórias? | Por dificuldade (fora da caixa), não por tom |
| 30/12 | Variedade das histórias? | Incluir casos reais, piadas e trocadilhos, sem humor negro nem piadas sobre grupos; manter as já escritas |
| 30/12 | Nível acima do difícil? | Impossível: 20 histórias com texto maior |
| 30/12 | Registrar prisões na Piscadinha? | Não; resolvidas na hora pelo grupo |
| 30/12 | Visual? | Menu diferente do comum; ao escolher um jogo, o visual muda por completo. O usuário desenha as ideias no Canva |
| 30/12 | Nome e menu? | MyFriendsGame; menu com o fundo e os três botões desenhados pelo usuário (`src/imagens/`). Nas telas de cada jogo, as cores do botão |
| 30/12 | Animações e música? | Desenhos flutuando, cortinas balançando e fundo dos jogos em movimento; param se o aparelho pedir menos movimento. Música ambiente no estilo backrooms, composta no código (`src/musica/`), exceto os pássaros das Histórias: gravação CC0 de L. Shyamal (Wikimedia Commons, "Cambodia birds.ogg"); toca em todas as telas a partir do primeiro toque, com botão para desligar |
| 30/12 | Ambiente de cada jogo? | O usuário desenha: 1 fundo para o Impostor e 1 para o Assassino (feitos, com cortinas e olhos animados) e, aos poucos, 1 para cada história. História sem fundo próprio usa o roxo |
| 30/12 | Papel "impostor" na tela? | "Mentiroso" |
| 30/12 | Desenhos do Canva? | Só elementos gratuitos, nenhum Pro (informado pelo usuário) |
| 30/12 | Música por jogo? | Mentiroso: jazz de detetive. Assassino: valsa de Halloween. Histórias: natureza, com pássaros. Menu: backrooms. Abaixa durante a partida e ao ler uma história. Todas originais, só no estilo; não copiar melodias conhecidas |
| 30/12 | Sons e transições? | Som em cada botão, com 3 a 4 variações sorteadas, e no fim do tempo; cortina abrindo ao trocar de tela. O botão de som desliga tudo. A escolha secreta não tem som, para não revelar papéis |
| 30/12 | Pesadão é dificuldade ou categoria? | Categoria, só de conteúdo sexual |
| 30/12 | Categorias do Impostor? | 18, com muitas palavras (sugeridas pelo Claude; o usuário revisa) |
| 30/12 | Solução das histórias? | Escondida atrás do botão "Ver solução" |

## 9. Questões em aberto
- Nenhuma no momento.
