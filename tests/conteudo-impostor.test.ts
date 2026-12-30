import { describe, expect, it } from 'vitest';
import { CATEGORIAS, CONTEUDO } from '../src/jogos/impostor/conteudo';
import { CATEGORIA_ADULTA, type Dificuldade } from '../src/jogos/impostor/regras';

const { palavras, pares } = CONTEUDO;
const palavrasDe = (dificuldade: Dificuldade) => palavras.filter((item) => item.dificuldade === dificuldade);
const chave = (texto: string) => texto.toLocaleLowerCase('pt-BR');
const repetidos = (textos: readonly string[]) =>
  textos.map(chave).filter((texto, i, todos) => todos.indexOf(texto) !== i);

describe('Impostor: conteúdo (R10)', () => {
  it('cada categoria tem ao menos 60 palavras, 20 por dificuldade, e 30 pares', () => {
    for (const categoria of CATEGORIAS) {
      const daCategoria = palavras.filter((item) => item.categoria === categoria);
      expect(daCategoria.length, categoria).toBeGreaterThanOrEqual(60);
      expect(pares.filter((p) => p.categoria === categoria).length, categoria).toBeGreaterThanOrEqual(30);
      for (const dificuldade of ['normal', 'dificil'] as const) {
        const total = daCategoria.filter((item) => item.dificuldade === dificuldade).length;
        expect(total, `${categoria}, ${dificuldade}`).toBeGreaterThanOrEqual(20);
        const doPar = pares.filter((p) => p.categoria === categoria && p.dificuldade === dificuldade);
        expect(doPar.length, `pares de ${categoria}, ${dificuldade}`).toBeGreaterThanOrEqual(10);
      }
    }
  });

  it('no Pesadão, a dica diz só o que a palavra é', () => {
    const tipo = /^(Objeto|Ação|Lugar|Parte do corpo|Pessoa|Situação|Fetiche)$/;
    for (const { categoria, dica } of palavras) {
      if (categoria === CATEGORIA_ADULTA) expect(dica).toMatch(tipo);
    }
  });

  it('nenhuma palavra ou par se repete', () => {
    expect(repetidos(palavras.map(({ palavra }) => palavra))).toEqual([]);
    expect(repetidos(pares.map((par) => [...par.palavras].sort().join(' / ')))).toEqual([]);
  });

  it('toda palavra tem dica, e a dica não entrega a palavra', () => {
    for (const { palavra, dica, emoji, categoria } of palavras) {
      expect(dica, palavra).toBeTruthy();
      if (categoria === CATEGORIA_ADULTA) continue; // A dica é só o tipo, sem emoji.
      expect(emoji, palavra).toBeTruthy();
      expect(chave(palavra).includes(chave(dica)), palavra).toBe(false);
    }
  });

  it('toda palavra Difícil tem explicação', () => {
    expect(palavrasDe('dificil').filter(({ explicacao }) => !explicacao)).toEqual([]);
  });
});
