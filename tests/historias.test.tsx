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

  it('abre sem jogadores e mostra enigma, dificuldade e solução juntos', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Histórias/ }));
    fireEvent.click(screen.getByRole('button', { name: /Aplausos/ }));

    const historia = HISTORIAS.find(({ titulo }) => titulo === 'Aplausos')!;
    for (const texto of [historia.enigma, historia.solucao, 'Fácil']) {
      expect(screen.getByText(texto)).toBeTruthy();
    }
  });
});
