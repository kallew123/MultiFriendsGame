import type { ComponentChildren } from 'preact';
import type { Vencedor } from './comum';

interface Props<P extends string> {
  vencedor: Vencedor;
  papeis: ReadonlyMap<string, P>;
  nomesDosPapeis: Record<P, string>;
  /** O que aconteceu por último. */
  children?: ComponentChildren;
  aoRepetir: () => void;
  aoMudarOpcoes: () => void;
}

export function Resultado<P extends string>(props: Props<P>) {
  const { vencedor, papeis, nomesDosPapeis, children, aoRepetir, aoMudarOpcoes } = props;
  return (
    <section class="passagem">
      <h2>{vencedor === 'povo' ? 'O povo venceu!' : 'O assassino venceu!'}</h2>
      {children}
      <ul class="lista papeis">
        {[...papeis].map(([nome, papel]) => (
          <li key={nome}>
            <span>{nome}</span>
            <strong>{nomesDosPapeis[papel]}</strong>
          </li>
        ))}
      </ul>
      <button type="button" class="principal" onClick={aoRepetir}>
        Jogar de novo
      </button>
      <button type="button" onClick={aoMudarOpcoes}>
        Mudar opções
      </button>
    </section>
  );
}
