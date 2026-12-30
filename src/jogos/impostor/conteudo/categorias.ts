export const CATEGORIAS = [
  'Animais',
  'Comidas',
  'Famosos',
  'Personagens',
  'Filmes e séries',
  'Games',
  'Esportes',
  'Profissões',
  'Lugares',
  'Objetos',
  'Ações',
  'Brasil',
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

/** Itens separados por categoria. */
export type PorCategoria<T> = Record<Categoria, readonly T[]>;
