import { useState } from 'preact/hooks';
import { JOGOS, type Jogo } from './jogos/lista';

export function App() {
  const [jogo, setJogo] = useState<Jogo | null>(null);

  if (!jogo) return <Menu aoEscolher={setJogo} />;

  return (
    <main>
      <button type="button" class="voltar" onClick={() => setJogo(null)}>
        ← Menu
      </button>
      <h1>{jogo.nome}</h1>
      <jogo.Tela />
    </main>
  );
}

function Menu({ aoEscolher }: { aoEscolher: (jogo: Jogo) => void }) {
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
    </main>
  );
}
