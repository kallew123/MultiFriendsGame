import { useState } from 'preact/hooks';
import { PassarCelular } from '../../componentes/passar-celular';
import { useSessao } from '../../nucleo/sessao';
import { useMusicaBaixa } from '../../musica/use-musica';
import type { PropsJogo } from '../lista';
import { CATEGORIAS_LIVRES, CONTEUDO } from './conteudo';
import { OpcoesImpostor } from './opcoes-impostor';
import { type Config, criarPartida, type Partida, type Segredo, type Usados } from './regras';

const CONFIG_PADRAO: Config = {
  modo: 'categoria',
  dificuldade: 'normal',
  categorias: CATEGORIAS_LIVRES,
  impostores: 1,
  mostrarCategoria: true,
  mostrarDica: false,
  maioresDe18: false,
};

type Fase = 'opcoes' | 'passagem' | 'conversa' | 'resultado';

export function Impostor({ jogadores }: PropsJogo) {
  const [config, setConfig] = useSessao('impostor.config', CONFIG_PADRAO);
  const [usados, setUsados] = useSessao<Usados>('impostor.usados', new Set());
  const [fase, setFase] = useState<Fase>('opcoes');
  const [partida, setPartida] = useState<Partida | null>(null);
  useMusicaBaixa(fase === 'passagem' || fase === 'conversa');

  function comecar() {
    const nova = criarPartida(config, jogadores, CONTEUDO, usados);
    setPartida(nova.partida);
    setUsados(nova.usados);
    setFase('passagem');
  }

  if (fase === 'opcoes' || !partida) {
    return (
      <OpcoesImpostor
        config={config}
        totalJogadores={jogadores.length}
        aoMudar={setConfig}
        aoComecar={comecar}
      />
    );
  }

  if (fase === 'passagem') {
    return (
      <PassarCelular
        jogadores={jogadores}
        segredoDe={(jogador) => <TextoSegredo segredo={partida.segredos.get(jogador)!} />}
        aoTerminar={() => setFase('conversa')}
      />
    );
  }

  if (fase === 'conversa') {
    return (
      <section class="passagem">
        <h2>Hora das dicas</h2>
        <p>Cada um dá uma dica em voz alta. Depois, apontem o mentiroso.</p>
        <button type="button" class="principal" onClick={() => setFase('resultado')}>
          Revelar resposta
        </button>
      </section>
    );
  }

  return <Resultado partida={partida} aoRepetir={comecar} aoMudarOpcoes={() => setFase('opcoes')} />;
}

function TextoSegredo({ segredo }: { segredo: Segredo }) {
  if (!segredo.impostor) {
    return (
      <div>
        <strong>{segredo.palavra}</strong>
        {segredo.explicacao && <p class="detalhe">{segredo.explicacao}</p>}
      </div>
    );
  }
  return (
    <div>
      <strong>Você é o mentiroso!</strong>
      {segredo.categoria && <p class="detalhe">Categoria: {segredo.categoria}</p>}
      {segredo.dica && (
        <p class="detalhe">
          Dica: {segredo.dica} {segredo.emoji}
        </p>
      )}
    </div>
  );
}

interface PropsResultado {
  partida: Partida;
  aoRepetir: () => void;
  aoMudarOpcoes: () => void;
}

function Resultado({ partida, aoRepetir, aoMudarOpcoes }: PropsResultado) {
  const { impostores, palavra, palavraDoImpostor } = partida;
  return (
    <section class="passagem">
      <h2>
        {impostores.length > 1 ? 'Mentirosos' : 'Mentiroso'}: {impostores.join(', ')}
      </h2>
      <p>
        Palavra do grupo: <strong>{palavra}</strong>
      </p>
      {palavraDoImpostor && (
        <p>
          Palavra do mentiroso: <strong>{palavraDoImpostor}</strong>
        </p>
      )}
      <button type="button" class="principal" onClick={aoRepetir}>
        Jogar de novo
      </button>
      <button type="button" onClick={aoMudarOpcoes}>
        Mudar opções
      </button>
    </section>
  );
}
