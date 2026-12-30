import { useState } from 'preact/hooks';
import { Fichas } from '../../componentes/opcoes';

interface Props {
  nomes: readonly string[];
  /** Recebe o votado, ou null se ninguém sai. */
  aoVotar: (votado: string | null) => void;
}

/** O grupo vota em voz alta e marca aqui o resultado. */
export function VotacaoPresencial({ nomes, aoVotar }: Props) {
  const [votado, setVotado] = useState<string | null>(null);
  return (
    <>
      <Fichas
        titulo="Quem foi o mais votado?"
        opcoes={nomes.map((nome) => ({ valor: nome, nome }))}
        selecionadas={votado ? [votado] : []}
        aoTocar={setVotado}
      />
      <button type="button" class="principal" disabled={!votado} onClick={() => aoVotar(votado)}>
        Confirmar votado
      </button>
      <button type="button" onClick={() => aoVotar(null)}>
        Empate: ninguém sai
      </button>
    </>
  );
}
