import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { CadastroJogadores } from './componentes/cadastro-jogadores';
import { JOGOS, type Jogo } from './jogos/lista';

type Tela = 'menu' | 'jogadores' | Jogo;

export function App() {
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
      titulo={<img class="arte-titulo" src={tela.arte} alt={tela.nome} />}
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
      <div class="cena">
        {/* O nome já aparece desenhado no fundo. */}
        <h1 class="so-leitor">MyFriendsGame</h1>
        {JOGOS.map((jogo) => (
          <button key={jogo.id} type="button" class="arte-botao" onClick={() => aoEscolher(jogo)}>
            <img src={jogo.arte} alt={jogo.nome} />
          </button>
        ))}
        <button type="button" class="principal" onClick={() => aoEscolher('jogadores')}>
          Jogadores ({totalJogadores})
        </button>
      </div>
    </main>
  );
}
