export type ResultadoCadastro =
  | { ok: true; jogadores: string[] }
  | { ok: false; erro: string };

const normalizar = (nome: string) => nome.trim().toLocaleLowerCase('pt-BR');

export function adicionarJogador(jogadores: readonly string[], nome: string): ResultadoCadastro {
  const chave = normalizar(nome);
  if (!chave) return { ok: false, erro: 'Digite um nome.' };
  if (jogadores.some((jogador) => normalizar(jogador) === chave)) {
    return { ok: false, erro: 'Esse nome já está na lista.' };
  }
  return { ok: true, jogadores: [...jogadores, nome.trim()] };
}

export function removerJogador(jogadores: readonly string[], nome: string): string[] {
  return jogadores.filter((jogador) => jogador !== nome);
}
