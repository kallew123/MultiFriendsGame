import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { ArteJogo } from './componentes/arte-jogo';
import { CadastroJogadores } from './componentes/cadastro-jogadores';
import { Cenario, Cortinas, type DadosCenario } from './componentes/cenario';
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
      titulo={
        tela.cenario ? tela.nome : <ArteJogo arte={tela.arte} nome={tela.nome} id={tela.id} />
      }
      tema={tela.id}
      cenario={tela.cenario}
      aoVoltar={voltar}
    >
      <tela.Tela jogadores={jogadores} />
    </Pagina>
  );
}

interface PropsPagina {
  titulo: ComponentChildren;
  tema: string;
  /** Já traz um título desenhado, então o da página fica só para leitores de tela. */
  cenario?: DadosCenario;
  aoVoltar: () => void;
  children: ComponentChildren;
}

function Pagina({ titulo, tema, cenario, aoVoltar, children }: PropsPagina) {
  return (
    <div class={`pagina tema-${tema}`}>
      {cenario && <Cenario {...cenario} />}
      <main>
        <button type="button" class="voltar" onClick={aoVoltar}>
          ← Menu
        </button>
        <h1 class={cenario && 'so-leitor'}>{titulo}</h1>
        {cenario ? <div class="painel">{children}</div> : children}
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
        <Cortinas imagens={[cortinaEsquerda, cortinaDireita]} />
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
