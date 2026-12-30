import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/app';
import { adicionarJogador, removerJogador } from '../src/nucleo/jogadores';

afterEach(cleanup);

describe('Cadastro de jogadores', () => {
  it('CA01: recusa nome repetido, ignorando maiúsculas e espaços', () => {
    expect(adicionarJogador(['Ana'], ' ana ').ok).toBe(false);
  });

  it('recusa nome vazio', () => {
    expect(adicionarJogador([], '   ').ok).toBe(false);
  });

  it('adiciona sem os espaços das pontas e remove', () => {
    expect(adicionarJogador(['Ana'], ' Bia ')).toEqual({ ok: true, jogadores: ['Ana', 'Bia'] });
    expect(removerJogador(['Ana', 'Bia'], 'Ana')).toEqual(['Bia']);
  });

  it('CA03: jogadores continuam na lista ao trocar de jogo', () => {
    render(<App />);
    const clicar = (name: RegExp) => fireEvent.click(screen.getByRole('button', { name }));

    clicar(/Jogadores/);
    fireEvent.input(screen.getByLabelText('Nome do jogador'), { target: { value: 'Ana' } });
    clicar(/Adicionar/);
    clicar(/Menu/);
    clicar(/Impostor/);
    expect(screen.getByText('Passe para Ana')).toBeTruthy();
    clicar(/Menu/);
    clicar(/Assassino/);
    expect(screen.getByText('Passe para Ana')).toBeTruthy();
    clicar(/Menu/);
    clicar(/Jogadores \(1\)/);
    expect(screen.getByText('Ana')).toBeTruthy();
  });
});
