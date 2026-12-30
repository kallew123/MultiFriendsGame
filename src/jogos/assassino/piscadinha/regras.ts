import type { Aleatorio } from '../../../nucleo/sorteio';
import { distribuirPapeis, validarGrupo, type Vencedor, type VotoEmInocente } from '../comum';

export type Papel = 'assassino' | 'xerife' | 'cidadao';

export interface Config {
  minutosDeJogo: number;
  minutosDeVotacao: number;
  assassinos: number;
  xerifes: number;
  votacao: boolean;
  emergencia: boolean;
  votoEmInocente: VotoEmInocente;
}

export type Evento =
  | { tipo: 'prisao'; autor: string; alvo: string; acertou: boolean }
  | { tipo: 'voto'; alvo: string; acertou: boolean }
  | { tipo: 'empate' };

export interface Partida {
  config: Config;
  papeis: ReadonlyMap<string, Papel>;
  /** Presos e votados. As mortes por piscadinha não são registradas. */
  fora: ReadonlySet<string>;
  fase: 'jogo' | 'votacao';
  rodada: number;
  emergenciaUsada: boolean;
  ultimoEvento: Evento | null;
  vencedor: Vencedor | null;
}

/** Devolve o motivo de a partida não poder começar, ou null se estiver tudo certo. */
export function validar(config: Config, totalJogadores: number): string | null {
  const erro = validarGrupo(totalJogadores, config.assassinos, config.xerifes);
  if (erro) return erro;
  if (config.xerifes === 0 && !config.votacao) {
    return 'Sem xerife e sem votação, o povo não teria como vencer.';
  }
  return null;
}

export function criarPartida(
  config: Config,
  jogadores: readonly string[],
  aleatorio: Aleatorio = Math.random,
): Partida {
  const erro = validar(config, jogadores.length);
  if (erro) throw new Error(erro);

  const especiais: Papel[] = [
    ...Array<Papel>(config.assassinos).fill('assassino'),
    ...Array<Papel>(config.xerifes).fill('xerife'),
  ];
  return {
    config,
    papeis: distribuirPapeis<Papel>(jogadores, especiais, 'cidadao', aleatorio),
    fora: new Set(),
    fase: 'jogo',
    rodada: 1,
    emergenciaUsada: false,
    ultimoEvento: null,
    vencedor: null,
  };
}

/** Quem ainda não foi preso nem votado. */
export function ativos({ papeis, fora }: Partida): string[] {
  return [...papeis.keys()].filter((nome) => !fora.has(nome));
}

const ehAssassino = (partida: Partida, nome: string) => partida.papeis.get(nome) === 'assassino';

function apurarVencedor(partida: Partida): Vencedor | null {
  const restantes = ativos(partida);
  const assassinos = restantes.filter((nome) => ehAssassino(partida, nome)).length;
  if (assassinos === 0) return 'povo';
  return restantes.length - assassinos <= 1 ? 'assassino' : null;
}

function retirar(partida: Partida, nomes: readonly string[], ultimoEvento: Evento): Partida {
  const nova = { ...partida, fora: new Set([...partida.fora, ...nomes]), ultimoEvento };
  return { ...nova, vencedor: apurarVencedor(nova) };
}

const voltarAoJogo = (partida: Partida): Partida => ({
  ...partida,
  fase: 'jogo',
  rodada: partida.rodada + 1,
});

/** Devolve o motivo de a prisão não valer, ou null se ela puder ser registrada. */
export function validarPrisao(partida: Partida, autor: string, alvo: string): string | null {
  const restantes = ativos(partida);
  if (partida.vencedor || partida.fase !== 'jogo') return 'Só dá para prender durante o tempo de jogo.';
  if (autor === alvo) return 'Ninguém pode prender a si mesmo.';
  if (!restantes.includes(autor) || !restantes.includes(alvo)) return 'Essa pessoa já saiu do jogo.';
  return partida.papeis.get(autor) === 'xerife' ? null : `${autor} não é xerife: a prisão não vale.`;
}

export function prender(partida: Partida, autor: string, alvo: string): Partida {
  const erro = validarPrisao(partida, autor, alvo);
  if (erro) throw new Error(erro);

  const acertou = ehAssassino(partida, alvo);
  return retirar(partida, acertou ? [alvo] : [alvo, autor], { tipo: 'prisao', autor, alvo, acertou });
}

/** Encerra a votação. `alvo` nulo significa empate: ninguém sai. */
export function votar(partida: Partida, alvo: string | null): Partida {
  if (partida.vencedor || partida.fase !== 'votacao') throw new Error('Não há votação em andamento.');
  if (alvo === null) return voltarAoJogo({ ...partida, ultimoEvento: { tipo: 'empate' } });
  if (!ativos(partida).includes(alvo)) throw new Error('Essa pessoa já saiu do jogo.');

  const acertou = ehAssassino(partida, alvo);
  const nova = retirar(partida, [alvo], { tipo: 'voto', alvo, acertou });
  if (!acertou && partida.config.votoEmInocente === 'assassinoVence') {
    return { ...nova, vencedor: 'assassino' };
  }
  return nova.vencedor ? nova : voltarAoJogo(nova);
}

/** Fim do tempo de jogo: abre a votação ou, sem ela, recomeça o tempo. */
export function acabarTempoDeJogo(partida: Partida): Partida {
  if (partida.vencedor || partida.fase !== 'jogo') return partida;
  const nova = { ...partida, ultimoEvento: null };
  return partida.config.votacao ? { ...nova, fase: 'votacao' } : voltarAoJogo(nova);
}

export function podeUsarEmergencia({ config, fase, emergenciaUsada, vencedor }: Partida): boolean {
  return config.votacao && config.emergencia && fase === 'jogo' && !emergenciaUsada && !vencedor;
}

export function usarEmergencia(partida: Partida): Partida {
  if (!podeUsarEmergencia(partida)) throw new Error('Emergência indisponível.');
  return { ...acabarTempoDeJogo(partida), emergenciaUsada: true };
}

/** O grupo declara a vitória, porque o app não sabe quem morreu por piscadinha. */
export function declararVitoriaDoAssassino(partida: Partida): Partida {
  return partida.vencedor ? partida : { ...partida, ultimoEvento: null, vencedor: 'assassino' };
}
