import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { PassarCelular } from '../../../componentes/passar-celular';
import { useSessao } from '../../../nucleo/sessao';
import type { PropsJogo } from '../../lista';
import { OpcoesPiscadinha } from './opcoes-piscadinha';
import { type Config, criarPartida, type Papel, type Partida } from './regras';
import { Resultado } from './resultado';
import { Rodada } from './rodada';

const CONFIG_PADRAO: Config = {
  minutosDeJogo: 3,
  minutosDeVotacao: 2,
  assassinos: 1,
  xerifes: 1,
  votacao: true,
  emergencia: true,
  votoEmInocente: 'continua',
};

const INSTRUCOES: Record<Papel, { titulo: string; texto: string }> = {
  assassino: { titulo: 'Você é o assassino!', texto: 'Pisque para matar, sem ser visto.' },
  xerife: {
    titulo: 'Você é o xerife!',
    texto: 'Viu quem piscou? Fale "Preso em nome da lei!". Se errar, você também sai.',
  },
  cidadao: { titulo: 'Você é cidadão.', texto: 'Se piscarem para você, abaixe a cabeça.' },
};

type Fase = 'opcoes' | 'passagem' | 'preparacao' | 'partida';

interface Props extends PropsJogo {
  seletorDeModo: ComponentChildren;
}

export function Piscadinha({ jogadores, seletorDeModo }: Props) {
  const [config, setConfig] = useSessao('piscadinha.config', CONFIG_PADRAO);
  const [fase, setFase] = useState<Fase>('opcoes');
  const [partida, setPartida] = useState<Partida | null>(null);

  function comecar() {
    setPartida(criarPartida(config, jogadores));
    setFase('passagem');
  }

  if (fase === 'opcoes' || !partida) {
    return (
      <>
        {seletorDeModo}
        <OpcoesPiscadinha
          config={config}
          totalJogadores={jogadores.length}
          aoMudar={setConfig}
          aoComecar={comecar}
        />
      </>
    );
  }

  if (fase === 'passagem') {
    return (
      <PassarCelular
        jogadores={jogadores}
        segredoDe={(jogador) => <TextoPapel papel={partida.papeis.get(jogador)!} />}
        aoTerminar={() => setFase('preparacao')}
      />
    );
  }

  if (fase === 'preparacao') {
    return (
      <section class="passagem">
        <h2>Todos prontos?</h2>
        <p>Sentem em roda e deixem o celular no centro.</p>
        <button type="button" class="principal" onClick={() => setFase('partida')}>
          Iniciar o tempo
        </button>
      </section>
    );
  }

  if (partida.vencedor) {
    return <Resultado partida={partida} aoRepetir={comecar} aoMudarOpcoes={() => setFase('opcoes')} />;
  }
  return <Rodada partida={partida} aoMudar={setPartida} />;
}

function TextoPapel({ papel }: { papel: Papel }) {
  const { titulo, texto } = INSTRUCOES[papel];
  return (
    <div>
      <strong>{titulo}</strong>
      <p class="detalhe">{texto}</p>
    </div>
  );
}
