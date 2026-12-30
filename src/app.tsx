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
      <Pagina titulo="Jogadores" aoVoltar={voltar}>
        <CadastroJogadores jogadores={jogadores} aoMudar={setJogadores} />
      </Pagina>
    );
  }

  return (
    <Pagina titulo={tela.nome} aoVoltar={voltar}>
      <tela.Tela jogadores={jogadores} />
    </Pagina>
  );
}

interface PropsPagina {
  titulo: string;
  aoVoltar: () => void;
  children: ComponentChildren;
}

function Pagina({ titulo, aoVoltar, children }: PropsPagina) {
  return (
    <main>
      <button type="button" class="voltar" onClick={aoVoltar}>
        ← Menu
      </button>
      <h1>{titulo}</h1>
      {children}
    </main>
  );
}

interface PropsMenu {
  totalJogadores: number;
  aoEscolher: (tela: Tela) => void;
}

function Menu({ totalJogadores, aoEscolher }: PropsMenu) {
  return (
    <main>
      <h1>MultiFriendsGame</h1>
      <ul class="menu">
        {JOGOS.map((jogo) => (
          <li key={jogo.id}>
            <button type="button" class="cartao" onClick={() => aoEscolher(jogo)}>
              <span class="emoji" aria-hidden="true">
                {jogo.emoji}
              </span>
              <span>
                <strong>{jogo.nome}</strong>
                <small>{jogo.descricao}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" class="principal largo" onClick={() => aoEscolher('jogadores')}>
        Jogadores ({totalJogadores})
      </button>
    </main>
  );
}
