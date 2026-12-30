import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { useMusicaBaixa } from '../../../musica/use-musica';
import { useSessao } from '../../../nucleo/sessao';
import type { PropsJogo } from '../../lista';
import { Resultado } from '../resultado';
import { Dia } from './dia';
import { EscolhaSecreta } from './escolha-secreta';
import { OpcoesCidadeDorme } from './opcoes-cidade-dorme';
import {
  apurarVotos,
  comecarNoite,
  type Config,
  criarPartida,
  outrosAssassinos,
  type Partida,
  podeEscolher,
  resolverNoite,
  vivos,
} from './regras';
import { TextoEvento } from './texto-evento';
import { INSTRUCOES, NOMES_DOS_PAPEIS } from './textos';

const CONFIG_PADRAO: Config = {
  assassinos: 1,
  detetives: 1,
  anjos: 1,
  minutosDeDiscussao: 3,
  votacao: 'secreta',
  votoEmInocente: 'continua',
  revelarPapel: true,
};

interface Props extends PropsJogo {
  seletorDeModo: ComponentChildren;
}

export function CidadeDorme({ jogadores, seletorDeModo }: Props) {
  const [config, setConfig] = useSessao('cidadeDorme.config', CONFIG_PADRAO);
  const [partida, setPartida] = useState<Partida | null>(null);
  useMusicaBaixa(partida !== null && !partida.vencedor);
  const comecar = () => setPartida(criarPartida(config, jogadores));

  if (!partida) {
    return (
      <>
        {seletorDeModo}
        <OpcoesCidadeDorme
          config={config}
          totalJogadores={jogadores.length}
          aoMudar={setConfig}
          aoComecar={comecar}
        />
      </>
    );
  }

  if (partida.vencedor) {
    return (
      <Resultado
        vencedor={partida.vencedor}
        papeis={partida.papeis}
        nomesDosPapeis={NOMES_DOS_PAPEIS}
        aoRepetir={comecar}
        aoMudarOpcoes={() => setPartida(null)}
      >
        <TextoEvento partida={partida} />
      </Resultado>
    );
  }

  switch (partida.fase) {
    case 'noite':
      return (
        <EscolhaSecreta
          key="noite"
          titulo="Sua escolha"
          nomes={vivos(partida)}
          segredoDe={(jogador) => <TextoPapel partida={partida} jogador={jogador} />}
          podeEscolher={(jogador, alvo) => podeEscolher(partida, jogador, alvo)}
          aoTerminar={(escolhas) => setPartida(resolverNoite(partida, escolhas))}
        />
      );
    case 'dia':
      return <Dia partida={partida} aoMudar={setPartida} />;
    case 'votacao':
      return (
        <EscolhaSecreta
          key="votacao"
          titulo="Em quem você vota?"
          nomes={vivos(partida)}
          podeEscolher={(jogador, alvo) => alvo !== jogador}
          aoTerminar={(votos) => setPartida(apurarVotos(partida, votos))}
        />
      );
    case 'aposVotacao':
      return (
        <section class="passagem">
          <h2>Resultado da votação</h2>
          <TextoEvento partida={partida} />
          <button type="button" class="principal" onClick={() => setPartida(comecarNoite(partida))}>
            Começar a noite
          </button>
        </section>
      );
  }
}

function TextoPapel({ partida, jogador }: { partida: Partida; jogador: string }) {
  const papel = partida.papeis.get(jogador)!;
  const { titulo, texto } = INSTRUCOES[papel];
  const parceiros = papel === 'assassino' ? outrosAssassinos(partida, jogador) : [];
  return (
    <div>
      <strong>{titulo}</strong>
      <p class="detalhe">{texto}</p>
      {parceiros.length > 0 && <p class="detalhe">Também assassinos: {parceiros.join(', ')}</p>}
    </div>
  );
}
