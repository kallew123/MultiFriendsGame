import { useState } from 'preact/hooks';
import { adicionarJogador, removerJogador } from '../nucleo/jogadores';

interface Props {
  jogadores: readonly string[];
  aoMudar: (jogadores: string[]) => void;
}

export function CadastroJogadores({ jogadores, aoMudar }: Props) {
  const [nome, setNome] = useState('');
  const [erro, setErro] = useState('');

  function cadastrar(evento: Event) {
    evento.preventDefault();
    const resultado = adicionarJogador(jogadores, nome);
    if (!resultado.ok) {
      setErro(resultado.erro);
      return;
    }
    aoMudar(resultado.jogadores);
    setNome('');
    setErro('');
  }

  return (
    <>
      <form class="cadastro" onSubmit={cadastrar}>
        <input
          aria-label="Nome do jogador"
          placeholder="Nome"
          maxLength={20}
          autoComplete="off"
          value={nome}
          onInput={(evento) => setNome(evento.currentTarget.value)}
        />
        <button type="submit" class="principal">
          Adicionar
        </button>
      </form>
      {erro && (
        <p class="erro" role="alert">
          {erro}
        </p>
      )}
      <ul class="lista">
        {jogadores.map((jogador) => (
          <li key={jogador}>
            <span>{jogador}</span>
            <button
              type="button"
              aria-label={`Remover ${jogador}`}
              onClick={() => aoMudar(removerJogador(jogadores, jogador))}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
