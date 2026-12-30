import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { ArteJogo } from './componentes/arte-jogo';
import { CadastroJogadores } from './componentes/cadastro-jogadores';
import cortinaDireita from './imagens/cortina-direita.webp';
import cortinaEsquerda from './imagens/cortina-esquerda.webp';
import { JOGOS, type Jogo } from './jogos/lista';
import { useMusica } from './nucleo/musica';

type Tela = 'menu' | 'jogadores' | Jogo;

export function App() {
  const musica = useMusica();
  return (
    <>
      <Telas />
      <button
        type="button"
        class="som"
        aria-label="Música"
        aria-pressed={musica.ligada}
        onClick={musica.alternar}
      >
        {musica.ligada ? '🔊' : '🔇'}
      </button>
    </>
  );
}

function Telas() {
  const [tela, setTela] = useState<Tela>('menu');
  const [jogadores, setJogadores] = useState<string[]>([]);
  const voltar = () => setTela('menu');

  if (tela === 'menu') return <Menu totalJogadores={jogadores.length} aoEscolher={setTela} />;

  if (tela === 'jogadores') {
    return (
      <Pagina titulo="Jogadores" tema="jogadores" aoVoltar={voltar}>
        <CadastroJogadores jogadores={jogadores} aoMudar={setJogadores} />
      </Pagina>
    );
  }

  return (
    <Pagina
      titulo={<ArteJogo arte={tela.arte} nome={tela.nome} id={tela.id} />}
      tema={tela.id}
      aoVoltar={voltar}
    >
      <tela.Tela jogadores={jogadores} />
    </Pagina>
  );
}

interface PropsPagina {
  titulo: ComponentChildren;
  tema: string;
  aoVoltar: () => void;
  children: ComponentChildren;
}

function Pagina({ titulo, tema, aoVoltar, children }: PropsPagina) {
  return (
    <div class={`pagina tema-${tema}`}>
      <main>
        <button type="button" class="voltar" onClick={aoVoltar}>
          ← Menu
        </button>
        <h1>{titulo}</h1>
        {children}
      </main>
    </div>
  );
}

interface PropsMenu {
  totalJogadores: number;
  aoEscolher: (tela: Tela) => void;
}

function Menu({ totalJogadores, aoEscolher }: PropsMenu) {
  return (
    <main class="palco">
      <div class="fundo" aria-hidden="true">
        <img class="cortina" src={cortinaEsquerda} alt="" />
        <img class="cortina direita" src={cortinaDireita} alt="" />
      </div>
      <div class="cena">
        {/* O nome já aparece desenhado no fundo. */}
        <h1 class="so-leitor">MyFriendsGame</h1>
        {JOGOS.map((jogo) => (
          <button key={jogo.id} type="button" class="arte-botao" onClick={() => aoEscolher(jogo)}>
            <ArteJogo arte={jogo.arte} nome={jogo.nome} id={jogo.id} />
          </button>
        ))}
        <button type="button" class="principal" onClick={() => aoEscolher('jogadores')}>
          Jogadores ({totalJogadores})
        </button>
      </div>
    </main>
  );
}
