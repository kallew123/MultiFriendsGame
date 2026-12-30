import { menosDaMetade } from '../../nucleo/limites';
import { type Aleatorio, embaralhar, sortearSemRepetir } from '../../nucleo/sorteio';

export type Modo = 'categoria' | 'parecida';
export type Dificuldade = 'normal' | 'dificil';

/** Só entra no sorteio depois da confirmação de idade (R5). */
export const CATEGORIA_ADULTA = 'Pesadão (+18)';

interface Item {
  categoria: string;
  dificuldade: Dificuldade;
}

export interface Palavra extends Item {
  palavra: string;
  explicacao: string;
  dica: string;
  emoji: string;
}

export interface Par extends Item {
  palavras: readonly [string, string];
}

export interface Conteudo {
  palavras: readonly Palavra[];
  pares: readonly Par[];
}

export interface Config {
  modo: Modo;
  dificuldade: Dificuldade;
  categorias: readonly string[];
  impostores: number;
  mostrarCategoria: boolean;
  mostrarDica: boolean;
  maioresDe18: boolean;
}

export type Segredo =
  | { impostor: true; categoria?: string; dica?: string; emoji?: string }
  | { impostor: false; palavra: string; explicacao?: string };

export interface Partida {
  impostores: readonly string[];
  palavra: string;
  /** Só existe no modo Palavra parecida. */
  palavraDoImpostor?: string;
  segredos: ReadonlyMap<string, Segredo>;
}

export type Usados = ReadonlySet<Palavra | Par>;

export const MINIMO_JOGADORES = 3;

/** Impostores são sempre menos da metade do grupo. */
export const maximoImpostores = menosDaMetade;

/** A categoria adulta foi escolhida, mas ninguém confirmou a idade. */
export function faltaConfirmarIdade({ categorias, maioresDe18 }: Config): boolean {
  return categorias.includes(CATEGORIA_ADULTA) && !maioresDe18;
}

function selecionar<T extends Item>(itens: readonly T[], config: Config): T[] {
  if (faltaConfirmarIdade(config)) return [];
  return itens.filter(
    ({ categoria, dificuldade }) =>
      dificuldade === config.dificuldade && config.categorias.includes(categoria),
  );
}

/** Devolve o motivo de a partida não poder começar, ou null se estiver tudo certo. */
export function validar(config: Config, totalJogadores: number, conteudo: Conteudo): string | null {
  if (totalJogadores < MINIMO_JOGADORES) return `Cadastre pelo menos ${MINIMO_JOGADORES} jogadores.`;
  if (config.impostores < 1) return 'Escolha pelo menos 1 mentiroso.';
  if (config.impostores > maximoImpostores(totalJogadores)) {
    return 'Os mentirosos precisam ser menos da metade do grupo.';
  }
  if (faltaConfirmarIdade(config)) return 'Confirme que todos têm 18 anos ou mais.';
  if (config.categorias.length === 0) return 'Escolha pelo menos uma categoria.';

  const itens: readonly Item[] = config.modo === 'categoria' ? conteudo.palavras : conteudo.pares;
  return selecionar(itens, config).length === 0 ? 'Não há palavras para essa combinação.' : null;
}

export function criarPartida(
  config: Config,
  jogadores: readonly string[],
  conteudo: Conteudo,
  usados: Usados,
  aleatorio: Aleatorio = Math.random,
): { partida: Partida; usados: Usados } {
  const erro = validar(config, jogadores.length, conteudo);
  if (erro) throw new Error(erro);

  const impostores = embaralhar(jogadores, aleatorio).slice(0, config.impostores);
  const distribuir = (doImpostor: Segredo, dosDemais: Segredo) =>
    new Map(jogadores.map((nome) => [nome, impostores.includes(nome) ? doImpostor : dosDemais]));

  if (config.modo === 'parecida') {
    const sorteio = sortearSemRepetir<Palavra | Par>(selecionar(conteudo.pares, config), usados, aleatorio);
    const [palavra, palavraDoImpostor] = embaralhar((sorteio.item as Par).palavras, aleatorio) as [
      string,
      string,
    ];
    const segredos = distribuir(
      { impostor: false, palavra: palavraDoImpostor },
      { impostor: false, palavra },
    );
    return { partida: { impostores, palavra, palavraDoImpostor, segredos }, usados: sorteio.usados };
  }

  const sorteio = sortearSemRepetir<Palavra | Par>(selecionar(conteudo.palavras, config), usados, aleatorio);
  const { palavra, explicacao, categoria, dica, emoji } = sorteio.item as Palavra;
  const segredos = distribuir(
    {
      impostor: true,
      ...(config.mostrarCategoria && { categoria }),
      ...(config.mostrarDica && { dica, emoji }),
    },
    { impostor: false, palavra, ...(config.dificuldade === 'dificil' && { explicacao }) },
  );
  return { partida: { impostores, palavra, segredos }, usados: sorteio.usados };
}
