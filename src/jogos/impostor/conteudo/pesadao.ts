import type { Categoria } from './categorias';

/** Humor adulto (R5): sem pessoas reais, menores de idade ou ofensas a grupos. */
export const PALAVRAS_PESADAO: Partial<
  Record<Categoria, readonly (readonly [string, string, string])[]>
> = {
  Objetos: [
    ['Camisinha', 'Prevenido', '🎈'],
    ['Algemas', 'Preso', '🔗'],
    ['Vibrador', 'Pilha', '🔋'],
    ['Lubrificante', 'Escorregar', '💧'],
    ['Lingerie', 'Renda', '🎀'],
    ['Fio dental', 'Fininho', '🧵'],
    ['Chicote', 'Estalo', '🐎'],
    ['Boneca inflável', 'Fôlego', '💨'],
    ['Viagra', 'Azul', '⏰'],
    ['Teste de gravidez', 'Dois risquinhos', '😰'],
    ['Pílula do dia seguinte', 'Correria', '🌅'],
    ['Bafômetro', 'Sopro', '🚓'],
    ['Cueca furada', 'Vergonha', '🕳️'],
    ['Sutiã', 'Fecho', '🔒'],
    ['Espelho no teto', 'Vista', '👀'],
  ],
  Ações: [
    ['Mandar nudes', 'Celular', '📱'],
    ['Striptease', 'Devagar', '💃'],
    ['Pole dance', 'Girar', '🎪'],
    ['Transar', 'Barulho', '🛏️'],
    ['Sexo oral', 'Língua', '🍦'],
    ['Masturbação', 'Sozinho', '✋'],
    ['Fingir orgasmo', 'Atuação', '🎭'],
    ['Broxar', 'Desculpa', '🥀'],
    ['Rapidinha', 'Relógio', '⏱️'],
    ['Ménage', 'Conta', '3️⃣'],
    ['Suruba', 'Multidão', '🧩'],
    ['Trair', 'Desconfiança', '🐂'],
    ['Ligar bêbado para o ex', 'Arrependimento', '☎️'],
    ['Vomitar na festa', 'Mistura', '🚽'],
    ['Acordar de ressaca', 'Promessa', '🤕'],
    ['Dar uns amassos', 'Sofá', '🔥'],
    ['Peidar na cama', 'Coberta', '💨'],
    ['Nadar pelado', 'Liberdade', '🌙'],
  ],
  Lugares: [
    ['Motel', 'Por hora', '🛏️'],
    ['Sex shop', 'Vitrine', '🛍️'],
    ['Praia de nudismo', 'Vento', '🏖️'],
    ['Casa de swing', 'Troca', '🔄'],
    ['Boate de striptease', 'Notas', '💵'],
    ['Banco de trás do carro', 'Apertado', '🚗'],
    ['Banheiro da balada', 'Fila', '🚪'],
    ['Cama do ex', 'Recaída', '🔙'],
    ['Bordel', 'Luz vermelha', '🏮'],
    ['Quarto escuro', 'Tato', '🌑'],
  ],
  'Filmes e séries': [
    ['Filme pornô', 'Roteiro', '🎬'],
    ['Cinquenta Tons de Cinza', 'Gravata', '👔'],
    ['Kama Sutra', 'Flexível', '📖'],
  ],
  Profissões: [
    ['Ator pornô', 'Desempenho', '🎥'],
    ['Stripper', 'Gorjeta', '💵'],
    ['Garota de programa', 'Combinado', '🌃'],
    ['Criador de conteúdo adulto', 'Assinatura', '🔞'],
  ],
};

export const PARES_PESADAO: Partial<Record<Categoria, readonly (readonly [string, string])[]>> = {
  Objetos: [
    ['Camisinha', 'Pílula do dia seguinte'],
    ['Vibrador', 'Boneca inflável'],
    ['Lingerie', 'Fio dental'],
    ['Algemas', 'Chicote'],
  ],
  Ações: [
    ['Striptease', 'Pole dance'],
    ['Ménage', 'Suruba'],
    ['Mandar nudes', 'Ligar bêbado para o ex'],
    ['Broxar', 'Fingir orgasmo'],
    ['Vomitar na festa', 'Acordar de ressaca'],
  ],
  Lugares: [
    ['Motel', 'Banco de trás do carro'],
    ['Praia de nudismo', 'Casa de swing'],
    ['Sex shop', 'Boate de striptease'],
  ],
  Profissões: [['Ator pornô', 'Stripper']],
};
