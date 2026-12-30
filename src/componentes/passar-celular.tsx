import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { SegurarParaVer } from './segurar-para-ver';

interface Props {
  jogadores: readonly string[];
  /** Sem segredo, a pessoa não precisa segurar o botão para avançar. */
  segredoDe?: (jogador: string) => ComponentChildren;
  /** Escolha que a pessoa faz na sua vez. */
  acaoDe?: (jogador: string) => ComponentChildren;
  /** Impede de avançar enquanto a pessoa não terminou a escolha. */
  terminouAcao?: (jogador: string) => boolean;
  aoTerminar: () => void;
}

/** Passa o celular por todos os jogadores, mostrando o segredo de um por vez. */
export function PassarCelular({ jogadores, segredoDe, acaoDe, terminouAcao, aoTerminar }: Props) {
  const [indice, setIndice] = useState(0);
  const [viu, setViu] = useState(false);
  const jogador = jogadores[indice];

  if (jogador === undefined) return null;

  const pronto = (viu || !segredoDe) && (terminouAcao?.(jogador) ?? true);

  function avancar() {
    if (indice === jogadores.length - 1) {
      aoTerminar();
      return;
    }
    setIndice(indice + 1);
    setViu(false);
  }

  return (
    <section class="passagem" key={jogador}>
      <h2>Passe para {jogador}</h2>
      {segredoDe && (
        <SegurarParaVer key={jogador} aoVer={() => setViu(true)}>
          {segredoDe(jogador)}
        </SegurarParaVer>
      )}
      {/* Sem som: o barulho da escolha poderia entregar o papel de alguém. */}
      {acaoDe && <div data-sem-som>{acaoDe(jogador)}</div>}
      <button type="button" disabled={!pronto} onClick={avancar}>
        Pronto
      </button>
    </section>
  );
}
