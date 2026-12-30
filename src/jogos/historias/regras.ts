export type Dificuldade = 'facil' | 'medio' | 'dificil' | 'impossivel';

export interface Historia {
  titulo: string;
  /** O quanto a solução é fora da caixa. */
  dificuldade: Dificuldade;
  enigma: string;
  solucao: string;
}

export const NOME_DIFICULDADE: Record<Dificuldade, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
  impossivel: 'Impossível',
};

export function filtrarPorDificuldade(
  historias: readonly Historia[],
  dificuldade: Dificuldade | null,
): readonly Historia[] {
  return dificuldade ? historias.filter((historia) => historia.dificuldade === dificuldade) : historias;
}
