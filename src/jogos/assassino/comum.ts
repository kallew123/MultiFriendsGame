import { menosDaMetade } from '../../nucleo/limites';
import { type Aleatorio, embaralhar } from '../../nucleo/sorteio';

export type Vencedor = 'povo' | 'assassino';
export type VotoEmInocente = 'continua' | 'assassinoVence';

export const MINIMO_JOGADORES = 4;
export const maximoAssassinos = menosDaMetade;

/** Quantos papéis especiais (além dos assassinos) cabem deixando ao menos 1 cidadão. */
export function maximoEspeciais(totalJogadores: number, assassinos: number): number {
  return Math.max(0, totalJogadores - assassinos - 1);
}

/** Devolve o motivo de o grupo não poder jogar, ou null se estiver tudo certo. */
export function validarGrupo(
  totalJogadores: number,
  assassinos: number,
  especiais: number,
): string | null {
  if (totalJogadores < MINIMO_JOGADORES) return `Cadastre pelo menos ${MINIMO_JOGADORES} jogadores.`;
  if (assassinos < 1) return 'Escolha pelo menos 1 assassino.';
  if (assassinos > maximoAssassinos(totalJogadores)) {
    return 'Os assassinos precisam ser menos da metade do grupo.';
  }
  if (especiais > maximoEspeciais(totalJogadores, assassinos)) {
    return 'Precisa sobrar pelo menos 1 cidadão.';
  }
  return null;
}

/** Sorteia os papéis listados; quem sobra recebe o papel comum. */
export function distribuirPapeis<P extends string>(
  jogadores: readonly string[],
  especiais: readonly P[],
  comum: P,
  aleatorio: Aleatorio,
): Map<string, P> {
  const sorteados = embaralhar(jogadores, aleatorio);
  return new Map(jogadores.map((nome) => [nome, especiais[sorteados.indexOf(nome)] ?? comum]));
}
