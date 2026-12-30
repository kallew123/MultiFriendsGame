import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/app';
import { HISTORIAS } from '../src/jogos/historias/conteudo';
import { filtrarPorDificuldade } from '../src/jogos/historias/regras';

afterEach(cleanup);

describe('Histórias de mistério', () => {
  it('CA24: o filtro "Difícil" só traz histórias difíceis', () => {
    const dificeis = filtrarPorDificuldade(HISTORIAS, 'dificil');
    expect(dificeis.length).toBeGreaterThan(0);
    expect(dificeis.every((historia) => historia.dificuldade === 'dificil')).toBe(true);
    expect(filtrarPorDificuldade(HISTORIAS, null)).toHaveLength(HISTORIAS.length);
  });

  it('R10: tem ao menos 10 histórias por dificuldade, sem título repetido', () => {
    for (const dificuldade of ['facil', 'medio', 'dificil', 'impossivel'] as const) {
      expect(filtrarPorDificuldade(HISTORIAS, dificuldade).length).toBeGreaterThanOrEqual(10);
    }
    expect(new Set(HISTORIAS.map(({ titulo }) => titulo)).size).toBe(HISTORIAS.length);
  });

  it('CA26: abre sem jogadores e só mostra a solução depois do toque', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Histórias/ }));
    fireEvent.click(screen.getByRole('button', { name: /Aplausos/ }));

    const historia = HISTORIAS.find(({ titulo }) => titulo === 'Aplausos')!;
    expect(screen.getByText(historia.enigma)).toBeTruthy();
    expect(screen.getByText('Fácil')).toBeTruthy();
    expect(screen.queryByText(historia.solucao)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Ver solução' }));
    expect(screen.getByText(historia.solucao)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Esconder solução' }));
    expect(screen.queryByText(historia.solucao)).toBeNull();
  });
});
