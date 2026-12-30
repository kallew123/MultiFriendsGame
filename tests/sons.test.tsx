import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/app';
import { EscolhaSecreta } from '../src/jogos/assassino/cidade-dorme/escolha-secreta';
import { efeitoDoToque, sortearVariacao } from '../src/musica/efeitos';

afterEach(cleanup);
const efeitoDe = (nome: string) => efeitoDoToque(screen.getByRole('button', { name: nome }));

describe('Sons dos botões', () => {
  it('cada tipo de botão tem o seu som', () => {
    render(<App />);
    expect(efeitoDe('O Assassino')).toBe('abrir');
    expect(efeitoDe('Som')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'O Assassino' }));
    expect(efeitoDe('← Menu')).toBe('voltar');
    expect(efeitoDe('Piscadinha')).toBe('desmarcar');
    expect(efeitoDe('Cidade dorme')).toBe('marcar');
    expect(efeitoDe('Começar')).toBe('confirmar');
  });

  it('varia entre 3 ou mais sons, sem repetir em seguida', () => {
    for (const efeito of ['toque', 'marcar', 'desmarcar', 'confirmar', 'abrir', 'voltar'] as const) {
      const sorteadas = Array.from({ length: 100 }, () => sortearVariacao(efeito));
      expect(new Set(sorteadas).size, efeito).toBeGreaterThanOrEqual(3);
      expect(sorteadas.some((variacao, i) => variacao === sorteadas[i - 1])).toBe(false);
    }
  });

  it('segredo e escolha secreta ficam mudos', () => {
    render(
      <EscolhaSecreta
        titulo="Sua escolha"
        nomes={['Ana', 'Bia']}
        segredoDe={() => 'segredo'}
        podeEscolher={() => true}
        aoTerminar={() => {}}
      />,
    );
    for (const nome of ['Segure para ver', 'Bia', 'Ninguém']) expect(efeitoDe(nome)).toBeNull();
    expect(efeitoDe('Pronto')).toBe('toque');
  });
});
