import { useState } from 'preact/hooks';
import { Cronometro } from '../../../componentes/cronometro';
import { VotacaoPresencial } from '../votacao-presencial';
import { acabarDiscussao, type Partida, vivos, votar } from './regras';
import { TextoEvento } from './texto-evento';

interface Props {
  partida: Partida;
  aoMudar: (partida: Partida) => void;
}

/** Conta o que houve à noite e marca o tempo de discussão. */
export function Dia({ partida, aoMudar }: Props) {
  const [marcandoVotado, setMarcandoVotado] = useState(false);
  const { config, rodada } = partida;
  const secreta = config.votacao === 'secreta';
  const abrirVotacao = () => aoMudar(acabarDiscussao(partida));

  return (
    <section class="passagem">
      <h2>Dia {rodada}</h2>
      <TextoEvento partida={partida} />
      <Cronometro
        segundos={60 * config.minutosDeDiscussao}
        pausado={marcandoVotado}
        aoAcabar={secreta ? abrirVotacao : undefined}
      />
      {secreta && (
        <button type="button" class="principal" onClick={abrirVotacao}>
          Votar agora
        </button>
      )}
      {!secreta && !marcandoVotado && (
        <button type="button" class="principal" onClick={() => setMarcandoVotado(true)}>
          Descoberto
        </button>
      )}
      {marcandoVotado && (
        <VotacaoPresencial nomes={vivos(partida)} aoVotar={(votado) => aoMudar(votar(partida, votado))} />
      )}
      {marcandoVotado && (
        <button type="button" onClick={() => setMarcandoVotado(false)}>
          Voltar à discussão
        </button>
      )}
    </section>
  );
}
