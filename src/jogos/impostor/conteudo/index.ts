import type { Conteudo, Dificuldade } from '../regras';
import { PALAVRAS_DIFICEIS } from './palavras-dificeis';
import { PALAVRAS_NORMAIS } from './palavras-normais';
import { PARES_DIFICEIS, PARES_NORMAIS } from './pares';
import { PALAVRAS_PESADAO, PARES_PESADAO } from './pesadao';

export { CATEGORIAS } from './categorias';

type Grupo<T> = Partial<Record<string, readonly T[]>>;

/** Transforma cada linha do grupo em um item com categoria e dificuldade. */
const montar = <T, R>(
  grupo: Grupo<T>,
  dificuldade: Dificuldade,
  converter: (linha: T) => R,
): (R & { categoria: string; dificuldade: Dificuldade })[] =>
  Object.entries(grupo).flatMap(([categoria, linhas = []]) =>
    linhas.map((linha) => ({ categoria, dificuldade, ...converter(linha) })),
  );

type LinhaSimples = readonly [palavra: string, dica: string, emoji: string];
type LinhaExplicada = readonly [...LinhaSimples, explicacao: string];
type LinhaPar = readonly [string, string];

/** A explicação só aparece no Difícil; nas outras dificuldades ela não existe. */
const palavra = ([nome, dica, emoji, explicacao = '']: LinhaSimples | LinhaExplicada) => ({
  palavra: nome,
  dica,
  emoji,
  explicacao,
});
const par = (palavras: LinhaPar) => ({ palavras });

export const CONTEUDO: Conteudo = {
  palavras: [
    ...montar(PALAVRAS_NORMAIS, 'normal', palavra),
    ...montar(PALAVRAS_DIFICEIS, 'dificil', palavra),
    ...montar(PALAVRAS_PESADAO, 'pesadao', palavra),
  ],
  pares: [
    ...montar(PARES_NORMAIS, 'normal', par),
    ...montar(PARES_DIFICEIS, 'dificil', par),
    ...montar(PARES_PESADAO, 'pesadao', par),
  ],
};
