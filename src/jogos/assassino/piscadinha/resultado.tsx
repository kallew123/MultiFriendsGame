import { TextoEvento } from './evento';
import type { Papel, Partida } from './regras';

const NOMES: Record<Papel, string> = {
  assassino: 'Assassino',
  xerife: 'Xerife',
  cidadao: 'Cidadão',
};

interface Props {
  partida: Partida;
  aoRepetir: () => void;
  aoMudarOpcoes: () => void;
}

export function Resultado({ partida, aoRepetir, aoMudarOpcoes }: Props) {
  const { papeis, ultimoEvento, vencedor } = partida;
  return (
    <section class="passagem">
      <h2>{vencedor === 'povo' ? 'O povo venceu!' : 'O assassino venceu!'}</h2>
      {ultimoEvento && <TextoEvento evento={ultimoEvento} />}
      <ul class="lista papeis">
        {[...papeis].map(([nome, papel]) => (
          <li key={nome}>
            <span>{nome}</span>
            <strong>{NOMES[papel]}</strong>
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
