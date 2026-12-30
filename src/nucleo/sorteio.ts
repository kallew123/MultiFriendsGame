/** Função que devolve um número de 0 (inclusive) a 1 (exclusive), como Math.random. */
export type Aleatorio = () => number;

/** Copia a lista em ordem aleatória (Fisher-Yates). */
export function embaralhar<T>(itens: readonly T[], aleatorio: Aleatorio = Math.random): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j]!, copia[i]!];
  }
  return copia;
}

/** Sorteia um item ainda não usado; quando todos já saíram, recomeça. */
export function sortearSemRepetir<T>(
  itens: readonly T[],
  usados: ReadonlySet<T>,
  aleatorio: Aleatorio = Math.random,
): { item: T; usados: Set<T> } {
  if (itens.length === 0) throw new Error('Não há itens para sortear.');

  const restantes = itens.filter((item) => !usados.has(item));
  const recomecou = restantes.length === 0;
  const item = embaralhar(recomecou ? itens : restantes, aleatorio)[0]!;
  const mantidos = recomecou ? [...usados].filter((usado) => !itens.includes(usado)) : usados;
  return { item, usados: new Set([...mantidos, item]) };
}
