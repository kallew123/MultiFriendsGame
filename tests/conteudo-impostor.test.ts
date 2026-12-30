import { describe, expect, it } from 'vitest';
import { CATEGORIAS, CONTEUDO } from '../src/jogos/impostor/conteudo';
import type { Dificuldade } from '../src/jogos/impostor/regras';

const { palavras, pares } = CONTEUDO;
const palavrasDe = (dificuldade: Dificuldade) => palavras.filter((item) => item.dificuldade === dificuldade);
const chave = (texto: string) => texto.toLocaleLowerCase('pt-BR');
const repetidos = (textos: readonly string[]) =>
  textos.map(chave).filter((texto, i, todos) => todos.indexOf(texto) !== i);

describe('Impostor: conteúdo (R10)', () => {
  it('cada categoria tem ao menos 20 palavras Normal e 20 Difícil', () => {
    for (const categoria of CATEGORIAS) {
      for (const dificuldade of ['normal', 'dificil'] as const) {
        const total = palavrasDe(dificuldade).filter((item) => item.categoria === categoria).length;
        expect(total, `${categoria}, ${dificuldade}`).toBeGreaterThanOrEqual(20);
      }
    }
  });

  it('há ao menos 40 palavras Pesadão e 60 pares', () => {
    expect(palavrasDe('pesadao').length).toBeGreaterThanOrEqual(40);
    expect(pares.length).toBeGreaterThanOrEqual(60);
  });

  it('nenhuma palavra ou par se repete', () => {
    expect(repetidos(palavras.map(({ palavra }) => palavra))).toEqual([]);
    expect(repetidos(pares.map((par) => [...par.palavras].sort().join(' / ')))).toEqual([]);
  });

  it('toda palavra tem dica e emoji, e a dica não entrega a palavra', () => {
    for (const { palavra, dica, emoji } of palavras) {
      expect(dica && emoji, palavra).toBeTruthy();
      expect(chave(palavra).includes(chave(dica)), palavra).toBe(false);
    }
  });

  it('toda palavra Difícil tem explicação', () => {
    expect(palavrasDe('dificil').filter(({ explicacao }) => !explicacao)).toEqual([]);
  });
});
