import type { Conteudo, Dificuldade, Palavra, Par } from './regras';

type LinhaPalavra = readonly [palavra: string, explicacao: string, dica: string, emoji: string];

const palavras = (categoria: string, dificuldade: Dificuldade, linhas: readonly LinhaPalavra[]) =>
  linhas.map(
    ([palavra, explicacao, dica, emoji]): Palavra => ({
      categoria,
      dificuldade,
      palavra,
      explicacao,
      dica,
      emoji,
    }),
  );

const pares = (categoria: string, dificuldade: Dificuldade, linhas: readonly Par['palavras'][]) =>
  linhas.map((par): Par => ({ categoria, dificuldade, palavras: par }));

export const CATEGORIAS = ['Famosos', 'Comidas', 'Games', 'Objetos', 'Ações', 'Lugares'] as const;

export const CONTEUDO: Conteudo = {
  palavras: [
    ...palavras('Famosos', 'normal', [
      ['Pelé', 'Jogador brasileiro, tricampeão mundial de futebol.', 'Rei', '👑'],
      ['Anitta', 'Cantora brasileira de funk e pop.', 'Palco', '🎤'],
    ]),
    ...palavras('Famosos', 'dificil', [
      ['Santos Dumont', 'Inventor brasileiro, pioneiro da aviação.', 'Nas alturas', '🎩'],
      ['Frida Kahlo', 'Pintora mexicana famosa pelos autorretratos.', 'Cores', '🌺'],
    ]),
    ...palavras('Comidas', 'normal', [
      ['Pizza', 'Massa redonda assada com queijo e cobertura.', 'Dividir', '🔺'],
      ['Brigadeiro', 'Doce de leite condensado com chocolate.', 'Festa', '🎈'],
    ]),
    ...palavras('Comidas', 'dificil', [
      ['Ceviche', 'Peixe cru marinado em limão, típico do Peru.', 'Azedo', '🍋'],
      ['Homus', 'Pasta de grão-de-bico com gergelim.', 'Passar no pão', '🥣'],
    ]),
    ...palavras('Games', 'normal', [
      ['Minecraft', 'Jogo de construir e explorar um mundo de blocos.', 'Quadrado', '🧱'],
      ['Tetris', 'Jogo de encaixar peças que caem.', 'Encaixe', '🧩'],
    ]),
    ...palavras('Games', 'dificil', [
      ['Speedrun', 'Terminar um jogo no menor tempo possível.', 'Pressa', '⏱️'],
      ['Roguelike', 'Jogo com fases sorteadas, em que morrer faz recomeçar.', 'De novo', '🎲'],
    ]),
    ...palavras('Objetos', 'normal', [
      ['Guarda-chuva', 'Protege da chuva e fecha para carregar.', 'Esquecer', '☁️'],
      ['Espelho', 'Superfície que reflete a imagem.', 'Olhar', '👀'],
    ]),
    ...palavras('Objetos', 'dificil', [
      ['Ampulheta', 'Marca o tempo com areia que escorre.', 'Virar', '🏖️'],
      ['Astrolábio', 'Instrumento antigo de navegação pelas estrelas.', 'Céu', '✨'],
    ]),
    ...palavras('Ações', 'normal', [
      ['Dançar', 'Mover o corpo no ritmo da música.', 'Ritmo', '🎵'],
      ['Cozinhar', 'Preparar alimentos.', 'Calor', '🔥'],
    ]),
    ...palavras('Ações', 'dificil', [
      ['Procrastinar', 'Deixar para depois o que precisa ser feito.', 'Amanhã', '🛋️'],
      ['Improvisar', 'Fazer algo na hora, sem preparo.', 'De repente', '🎭'],
    ]),
    ...palavras('Lugares', 'normal', [
      ['Praia', 'Faixa de areia à beira do mar.', 'Férias', '☀️'],
      ['Cinema', 'Sala que exibe filmes em tela grande.', 'Escuro', '🍿'],
    ]),
    ...palavras('Lugares', 'dificil', [
      ['Catacumba', 'Cemitério subterrâneo antigo.', 'Embaixo', '🕯️'],
      ['Observatório', 'Lugar com telescópios para estudar o céu.', 'Longe', '🌌'],
    ]),
    ...palavras('Objetos', 'pesadao', [
      ['Camisinha', 'Preservativo.', 'Prevenido', '🎈'],
      ['Algemas', 'Prendem os pulsos, na delegacia ou no quarto.', 'Preso', '🔗'],
    ]),
    ...palavras('Ações', 'pesadao', [
      ['Mandar nudes', 'Enviar fotos íntimas.', 'Celular', '📱'],
      ['Striptease', 'Tirar a roupa dançando.', 'Devagar', '💃'],
    ]),
    ...palavras('Lugares', 'pesadao', [
      ['Motel', 'Hospedagem por hora para casais.', 'Por hora', '🛏️'],
      ['Sex shop', 'Loja de produtos eróticos.', 'Vitrine', '🛍️'],
    ]),
  ],
  pares: [
    ...pares('Famosos', 'normal', [['Pelé', 'Neymar']]),
    ...pares('Famosos', 'dificil', [['Frida Kahlo', 'Tarsila do Amaral']]),
    ...pares('Comidas', 'normal', [['Pizza', 'Esfiha']]),
    ...pares('Comidas', 'dificil', [['Ceviche', 'Sashimi']]),
    ...pares('Games', 'normal', [['Minecraft', 'Roblox']]),
    ...pares('Games', 'dificil', [['Tetris', 'Candy Crush']]),
    ...pares('Objetos', 'normal', [['Guarda-chuva', 'Guarda-sol']]),
    ...pares('Objetos', 'dificil', [['Bússola', 'Astrolábio']]),
    ...pares('Ações', 'normal', [['Correr', 'Nadar']]),
    ...pares('Ações', 'dificil', [['Improvisar', 'Mentir']]),
    ...pares('Lugares', 'normal', [['Praia', 'Piscina']]),
    ...pares('Lugares', 'dificil', [['Museu', 'Biblioteca']]),
    ...pares('Ações', 'pesadao', [['Striptease', 'Pole dance']]),
    ...pares('Lugares', 'pesadao', [['Motel', 'Banco de trás do carro']]),
  ],
};
