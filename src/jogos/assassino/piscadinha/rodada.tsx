import { useState } from 'preact/hooks';
import { Cronometro } from '../../../componentes/cronometro';
import { Fichas } from '../../../componentes/opcoes';
import { TextoEvento } from './evento';
import {
  acabarTempoDeJogo,
  ativos,
  declararVitoriaDoAssassino,
  type Partida,
  podeUsarEmergencia,
  prender,
  usarEmergencia,
  validarPrisao,
  votar,
} from './regras';

interface Props {
  partida: Partida;
  aoMudar: (partida: Partida) => void;
}

/** Tempo de jogo e votação. O tempo para enquanto o grupo registra algo. */
export function Rodada({ partida, aoMudar }: Props) {
  const [painel, setPainel] = useState<'prisao' | 'vitoria' | null>(null);
  const { config, fase, rodada, ultimoEvento } = partida;
  const emJogo = fase === 'jogo';
  const fechar = () => setPainel(null);

  function mudar(nova: Partida) {
    fechar();
    aoMudar(nova);
  }

  return (
    <section class="passagem">
      <h2>{emJogo ? `Rodada ${rodada}` : 'Votação'}</h2>
      {ultimoEvento && <TextoEvento evento={ultimoEvento} />}
      <Cronometro
        key={`${fase}-${rodada}`}
        segundos={60 * (emJogo ? config.minutosDeJogo : config.minutosDeVotacao)}
        pausado={painel !== null}
        aoAcabar={emJogo ? () => aoMudar(acabarTempoDeJogo(partida)) : undefined}
      />
      {painel === 'prisao' && <Prisao partida={partida} aoMudar={mudar} aoCancelar={fechar} />}
      {painel === 'vitoria' && (
        <>
          <p>Sobrou no máximo 1 inocente vivo? Isso encerra a partida.</p>
          <button
            type="button"
            class="principal"
            onClick={() => mudar(declararVitoriaDoAssassino(partida))}
          >
            Sim, encerrar
          </button>
          <button type="button" onClick={fechar}>
            Cancelar
          </button>
        </>
      )}
      {painel === null && (
        <>
          {emJogo ? (
            <button type="button" class="principal" onClick={() => setPainel('prisao')}>
              Registrar prisão
            </button>
          ) : (
            <Votacao partida={partida} aoMudar={mudar} />
          )}
          {emJogo && config.votacao && config.emergencia && (
            <button
              type="button"
              disabled={!podeUsarEmergencia(partida)}
              onClick={() => mudar(usarEmergencia(partida))}
            >
              Emergência: votar agora
            </button>
          )}
          <button type="button" onClick={() => setPainel('vitoria')}>
            Assassino venceu
          </button>
        </>
      )}
    </section>
  );
}

const comoOpcoes = (nomes: readonly string[]) => nomes.map((nome) => ({ valor: nome, nome }));

function Prisao({ partida, aoMudar, aoCancelar }: Props & { aoCancelar: () => void }) {
  const [autor, setAutor] = useState<string | null>(null);
  const [alvo, setAlvo] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const opcoes = comoOpcoes(ativos(partida));

  function confirmar() {
    if (!autor || !alvo) return;
    const motivo = validarPrisao(partida, autor, alvo);
    if (motivo) setErro(motivo);
    else aoMudar(prender(partida, autor, alvo));
  }

  return (
    <>
      <Fichas titulo="Quem prendeu?" opcoes={opcoes} selecionadas={autor ? [autor] : []} aoTocar={setAutor} />
      <Fichas titulo="Quem foi preso?" opcoes={opcoes} selecionadas={alvo ? [alvo] : []} aoTocar={setAlvo} />
      {erro && (
        <p class="erro" role="alert">
          {erro}
        </p>
      )}
      <button type="button" class="principal" disabled={!autor || !alvo} onClick={confirmar}>
        Confirmar prisão
      </button>
      <button type="button" onClick={aoCancelar}>
        Cancelar
      </button>
    </>
  );
}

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
