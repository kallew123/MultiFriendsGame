import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/app';

afterEach(cleanup);

describe('Menu', () => {
  it('mostra os três jogos', () => {
    render(<App />);
    for (const nome of [/Impostor/, /Assassino/, /Histórias de mistério/]) {
      expect(screen.getByRole('button', { name: nome })).toBeTruthy();
    }
  });

  it('abre um jogo e volta ao menu', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Impostor/ }));
    expect(screen.getByRole('heading', { name: 'Impostor' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Menu/ }));
    expect(screen.getByRole('heading', { name: 'MultiFriendsGame' })).toBeTruthy();
  });
});
