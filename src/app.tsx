import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { ArteJogo } from './componentes/arte-jogo';
import { CadastroJogadores } from './componentes/cadastro-jogadores';
import { Cenario, Cortinas, type DadosCenario } from './componentes/cenario';
import cortinaDireita from './imagens/cortina-direita.webp';
import cortinaEsquerda from './imagens/cortina-esquerda.webp';
import { JOGOS, type Jogo } from './jogos/lista';
import { BACKROOMS } from './musica/backrooms';
import { useMusica } from './musica/use-musica';

type Tela = 'menu' | 'jogadores' | Jogo;

export function App() {
  const [tela, setTela] = useState<Tela>('menu');
  const idDaTela = typeof tela === 'object' ? tela.id : tela;
  const musica = useMusica(typeof tela === 'object' ? tela.musica : BACKROOMS);
  return (
    <>
      <TelaAtual tela={tela} aoMudar={setTela} />
      <Abertura key={idDaTela} id={idDaTela} />
      <button
        type="button"
        class="som"
        aria-label="Som"
        aria-pressed={musica.ligada}
        onClick={musica.alternar}
      >
        {musica.ligada ? '🔊' : '🔇'}
      </button>
    </>
  );
}

/** Cortina que se abre a cada troca de tela. */
function Abertura({ id }: { id: string }) {
  return (
    <div class={`abertura abertura-${id}`} aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

interface PropsTelaAtual {
  tela: Tela;
  aoMudar: (tela: Tela) => void;
}

function TelaAtual({ tela, aoMudar }: PropsTelaAtual) {
  const [jogadores, setJogadores] = useState<string[]>([]);
  const voltar = () => aoMudar('menu');

  if (tela === 'menu') return <Menu totalJogadores={jogadores.length} aoEscolher={aoMudar} />;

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
