/** Maior quantidade que ainda é menos da metade do grupo (no mínimo 1). */
export function menosDaMetade(totalJogadores: number): number {
  return Math.max(1, Math.ceil(totalJogadores / 2) - 1);
}
