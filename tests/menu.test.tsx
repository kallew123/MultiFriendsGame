import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/app';

afterEach(cleanup);

describe('Menu', () => {
  it('mostra os três jogos', () => {
    render(<App />);
    for (const nome of ['O Mentiroso', 'O Assassino', 'As Histórias']) {
      expect(screen.getByRole('button', { name: nome })).toBeTruthy();
    }
  });

  it('abre um jogo e volta ao menu', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'O Mentiroso' }));
    expect(screen.getByRole('heading', { name: 'O Mentiroso' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Menu/ }));
    expect(screen.getByRole('heading', { name: 'MyFriendsGame' })).toBeTruthy();
  });
});
