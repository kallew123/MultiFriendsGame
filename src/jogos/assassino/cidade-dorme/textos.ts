import type { Noite, Papel, Partida } from './regras';

export const NOMES_DOS_PAPEIS: Record<Papel, string> = {
  assassino: 'Assassino',
  detetive: 'Detetive',
  anjo: 'Anjo',
  cidadao: 'Cidadão',
};

export const INSTRUCOES: Record<Papel, { titulo: string; texto: string }> = {
  assassino: { titulo: 'Você é o assassino!', texto: 'Escolha a vítima desta noite.' },
  detetive: {
    titulo: 'Você é o detetive!',
    texto: 'Prenda alguém ou escolha "Ninguém". Se errar, você também sai.',
  },
  anjo: { titulo: 'Você é o anjo!', texto: 'Escolha quem proteger. Pode ser você.' },
  cidadao: { titulo: 'Você é cidadão.', texto: 'De quem você suspeita? A escolha não tem efeito.' },
};

const juntarNomes = new Intl.ListFormat('pt-BR');

function comPapel({ papeis }: Partida, nome: string): string {
  return `${nome} (${NOMES_DOS_PAPEIS[papeis.get(nome)!].toLowerCase()})`;
}

function contarNoite(partida: Partida, { morto, houveSalvamento, prisoes }: Noite): string[] {
  const frases: string[] = [];
  if (houveSalvamento) frases.push('O assassino atacou, mas o anjo chegou a tempo: alguém foi salvo!');

  if (partida.config.revelarPapel) {
    if (morto) frases.push(`${comPapel(partida, morto)} não acordou: foi vítima do assassino.`);
    for (const { detetive, alvo, acertou } of prisoes) {
      frases.push(
        acertou
          ? `${comPapel(partida, alvo)} foi para a cadeia. Boa, detetive!`
          : `${comPapel(partida, detetive)} prendeu ${comPapel(partida, alvo)} por engano. Os dois saem.`,
      );
    }
  } else {
    // Sem dizer o motivo de cada saída, porque ele entregaria o papel.
    const saidas = new Set(prisoes.flatMap((p) => (p.acertou ? [p.alvo] : [p.alvo, p.detetive])));
    if (morto) saidas.add(morto);
    const emOrdem = [...partida.papeis.keys()].filter((nome) => saidas.has(nome));
    if (emOrdem.length > 0) frases.push(`Fora do jogo nesta noite: ${juntarNomes.format(emOrdem)}.`);
  }

  return frases;
}

/** Conta o último acontecimento, respeitando a opção de revelar os papéis. */
export function contarEvento(partida: Partida): string[] {
  const { ultimoEvento: evento, config } = partida;
  if (!evento) return [];
  if (evento.tipo === 'noite') return contarNoite(partida, evento);
  if (evento.votado === null) return ['Ninguém saiu na votação.'];
  const nome = config.revelarPapel ? comPapel(partida, evento.votado) : evento.votado;
  return [`${nome} saiu na votação.`];
}
