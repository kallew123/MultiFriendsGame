import { CATEGORIA_ADULTA, type Conteudo, type Dificuldade, type Palavra, type Par } from '../regras';
import { PALAVRAS_DIFICEIS } from './palavras-dificeis';
import { PALAVRAS_NORMAIS } from './palavras-normais';
import { PARES_DIFICEIS, PARES_NORMAIS } from './pares';
import {
  PARES_PESADAO_DIFICEIS,
  PARES_PESADAO_NORMAIS,
  PESADAO_DIFICEIS,
  PESADAO_NORMAIS,
} from './pesadao';

export { CATEGORIAS, CATEGORIAS_LIVRES } from './categorias';

type LinhaPalavra = readonly [palavra: string, dica: string, emoji: string, explicacao?: string];
type LinhaPesadao = string | readonly [palavra: string, explicacao: string];
type Grupo<T> = Partial<Record<string, readonly T[]>>;

/** Lista as linhas de um grupo junto com o nome da seção de cada uma. */
const comSecao = <T,>(grupo: Grupo<T>) =>
  Object.entries(grupo).flatMap(([secao, linhas = []]) => linhas.map((linha) => ({ secao, linha })));

/** A explicação só é usada no Difícil. */
const criarPalavra = (
  categoria: string,
  dificuldade: Dificuldade,
  [palavra, dica, emoji, explicacao = '']: LinhaPalavra,
): Palavra => ({ categoria, dificuldade, palavra, dica, emoji, explicacao });

const palavras = (grupo: Grupo<LinhaPalavra>, dificuldade: Dificuldade) =>
  comSecao(grupo).map(({ secao, linha }) => criarPalavra(secao, dificuldade, linha));

/** No Pesadão, a seção é o tipo da palavra, que é a única dica. */
const palavrasPesadao = (grupo: Grupo<LinhaPesadao>, dificuldade: Dificuldade) =>
  comSecao(grupo).map(({ secao, linha }) => {
    const [palavra, explicacao] = typeof linha === 'string' ? [linha] : linha;
    return criarPalavra(CATEGORIA_ADULTA, dificuldade, [palavra, secao, '', explicacao]);
  });

const pares = (grupo: Grupo<Par['palavras']>, dificuldade: Dificuldade) =>
  comSecao(grupo).map(({ secao, linha }): Par => ({ categoria: secao, dificuldade, palavras: linha }));

export const CONTEUDO: Conteudo = {
  palavras: [
    ...palavras(PALAVRAS_NORMAIS, 'normal'),
    ...palavras(PALAVRAS_DIFICEIS, 'dificil'),
    ...palavrasPesadao(PESADAO_NORMAIS, 'normal'),
    ...palavrasPesadao(PESADAO_DIFICEIS, 'dificil'),
  ],
  pares: [
    ...pares(PARES_NORMAIS, 'normal'),
    ...pares(PARES_DIFICEIS, 'dificil'),
    ...pares({ [CATEGORIA_ADULTA]: PARES_PESADAO_NORMAIS }, 'normal'),
    ...pares({ [CATEGORIA_ADULTA]: PARES_PESADAO_DIFICEIS }, 'dificil'),
  ],
};
