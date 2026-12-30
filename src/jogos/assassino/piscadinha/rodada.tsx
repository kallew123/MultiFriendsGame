import { useState } from 'preact/hooks';
import { Cronometro } from '../../../componentes/cronometro';
import { Fichas } from '../../../componentes/opcoes';
import { TextoEvento } from './evento';
import {
  acabarTempoDeJogo,
  ativos,
  encerrar,
  type Partida,
  podeUsarEmergencia,
  usarEmergencia,
  votar,
} from './regras';

interface Props {
  partida: Partida;
  aoMudar: (partida: Partida) => void;
}

/** Tempo de jogo e votação. O tempo para enquanto o grupo decide se a partida acabou. */
export function Rodada({ partida, aoMudar }: Props) {
  const [encerrando, setEncerrando] = useState(false);
  const { config, fase, rodada, ultimoEvento } = partida;
  const emJogo = fase === 'jogo';

  function mudar(nova: Partida) {
    setEncerrando(false);
    aoMudar(nova);
  }

  return (
    <section class="passagem">
      <h2>{emJogo ? `Rodada ${rodada}` : 'Votação'}</h2>
      {ultimoEvento && <TextoEvento evento={ultimoEvento} />}
      <Cronometro
        key={`${fase}-${rodada}`}
        segundos={60 * (emJogo ? config.minutosDeJogo : config.minutosDeVotacao)}
        pausado={encerrando}
        aoAcabar={emJogo ? () => aoMudar(acabarTempoDeJogo(partida)) : undefined}
      />
      {encerrando ? (
        <>
          <p>Quem venceu? O povo, se todos os assassinos saíram. O assassino, se sobrou no máximo 1 inocente.</p>
          <button type="button" class="principal" onClick={() => mudar(encerrar(partida, 'povo'))}>
            O povo
          </button>
          <button type="button" class="principal" onClick={() => mudar(encerrar(partida, 'assassino'))}>
            O assassino
          </button>
          <button type="button" onClick={() => setEncerrando(false)}>
            Cancelar
          </button>
        </>
      ) : (
        <>
          {!emJogo && <Votacao partida={partida} aoMudar={mudar} />}
          {emJogo && config.votacao && config.emergencia && (
            <button
              type="button"
              disabled={!podeUsarEmergencia(partida)}
              onClick={() => mudar(usarEmergencia(partida))}
            >
              Emergência: votar agora
            </button>
          )}
          <button type="button" onClick={() => setEncerrando(true)}>
            A partida acabou
          </button>
        </>
      )}
    </section>
  );
}

const comoOpcoes = (nomes: readonly string[]) => nomes.map((nome) => ({ valor: nome, nome }));

function Votacao({ partida, aoMudar }: Props) {
  const [votado, setVotado] = useState<string | null>(null);
  return (
    <>
      <Fichas
        titulo="Quem foi o mais votado?"
        opcoes={comoOpcoes(ativos(partida))}
        selecionadas={votado ? [votado] : []}
        aoTocar={setVotado}
      />
      <button
        type="button"
        class="principal"
        disabled={!votado}
        onClick={() => aoMudar(votar(partida, votado))}
      >
        Confirmar votado
      </button>
      <button type="button" onClick={() => aoMudar(votar(partida, null))}>
        Empate: ninguém sai
      </button>
    </>
  );
}
