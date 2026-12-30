import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { SegurarParaVer } from './segurar-para-ver';

interface Props {
  jogadores: readonly string[];
  segredoDe: (jogador: string) => ComponentChildren;
  aoTerminar: () => void;
}

/** Passa o celular por todos os jogadores, mostrando o segredo de um por vez. */
export function PassarCelular({ jogadores, segredoDe, aoTerminar }: Props) {
  const [indice, setIndice] = useState(0);
  const [viu, setViu] = useState(false);
  const jogador = jogadores[indice];

  if (jogador === undefined) return null;

  function avancar() {
    if (indice === jogadores.length - 1) {
      aoTerminar();
      return;
    }
    setIndice(indice + 1);
    setViu(false);
  }

  return (
    <section class="passagem">
      <h2>Passe para {jogador}</h2>
      <SegurarParaVer key={jogador} aoVer={() => setViu(true)}>
        {segredoDe(jogador)}
      </SegurarParaVer>
      <button type="button" disabled={!viu} onClick={avancar}>
        Pronto
      </button>
    </section>
  );
}
