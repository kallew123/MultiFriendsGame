import { CATEGORIA_ADULTA } from '../regras';

/** Categorias sem restrição de idade. */
export const CATEGORIAS_LIVRES = [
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
  'Super-heróis',
  'Países',
  'Corpo humano',
  'Medos',
  'Datas e festas',
] as const;

export const CATEGORIAS: readonly string[] = [...CATEGORIAS_LIVRES, CATEGORIA_ADULTA];

/** Itens separados por categoria. */
export type PorCategoria<T> = Record<(typeof CATEGORIAS_LIVRES)[number], readonly T[]>;
