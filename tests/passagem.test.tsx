import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PassarCelular } from '../src/componentes/passar-celular';

const aoTerminar = vi.fn();
const botaoVer = () => screen.getByRole('button', { name: 'Segure para ver' });
const botaoPronto = () => screen.getByRole('button', { name: 'Pronto' }) as HTMLButtonElement;

beforeEach(() => {
  aoTerminar.mockClear();
  render(
    <PassarCelular
      jogadores={['Ana', 'Bia']}
      segredoDe={(jogador) => `segredo ${jogador}`}
      aoTerminar={aoTerminar}
    />,
  );
});
afterEach(cleanup);

describe('Passagem do celular', () => {
  it('CA02: o segredo aparece ao segurar e some ao soltar', () => {
    expect(screen.queryByText('segredo Ana')).toBeNull();
    fireEvent.pointerDown(botaoVer());
    expect(screen.getByText('segredo Ana')).toBeTruthy();
    fireEvent.pointerUp(botaoVer());
    expect(screen.queryByText('segredo Ana')).toBeNull();
  });

  it('esconde o segredo quando o app sai de foco', () => {
    fireEvent.pointerDown(botaoVer());
    fireEvent.blur(window);
    expect(screen.queryByText('segredo Ana')).toBeNull();
  });

  it('só avança depois que a pessoa viu, e termina na última', () => {
    expect(botaoPronto().disabled).toBe(true);
    for (const jogador of ['Ana', 'Bia']) {
      expect(screen.getByText(`Passe para ${jogador}`)).toBeTruthy();
      expect(aoTerminar).not.toHaveBeenCalled();
      fireEvent.pointerDown(botaoVer());
      fireEvent.pointerUp(botaoVer());
      fireEvent.click(botaoPronto());
    }
    expect(aoTerminar).toHaveBeenCalledOnce();
  });
});
