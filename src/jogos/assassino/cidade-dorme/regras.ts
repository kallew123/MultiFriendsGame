import { type Aleatorio, embaralhar } from '../../../nucleo/sorteio';
import { distribuirPapeis, validarGrupo, type Vencedor, type VotoEmInocente } from '../comum';

export type Papel = 'assassino' | 'detetive' | 'anjo' | 'cidadao';
export type TipoDeVotacao = 'secreta' | 'presencial';

export interface Config {
  assassinos: number;
  detetives: number;
  anjos: number;
  minutosDeDiscussao: number;
  votacao: TipoDeVotacao;
  votoEmInocente: VotoEmInocente;
  revelarPapel: boolean;
}

/** Pessoa escolhida por cada jogador; null significa ninguém. */
export type Escolhas = ReadonlyMap<string, string | null>;

export interface Noite {
  tipo: 'noite';
  /** Quem morreu pelo assassino. */
  morto: string | null;
  /** O anjo protegeu a pessoa atacada. */
  houveSalvamento: boolean;
  prisoes: readonly { detetive: string; alvo: string; acertou: boolean }[];
}

export type Evento = Noite | { tipo: 'voto'; votado: string | null };

export interface Partida {
  config: Config;
  papeis: ReadonlyMap<string, Papel>;
  fora: ReadonlySet<string>;
  fase: 'noite' | 'dia' | 'votacao' | 'aposVotacao';
  rodada: number;
  /** Quem cada anjo protegeu na noite anterior. */
  ultimasProtecoes: Escolhas;
  ultimoEvento: Evento | null;
  vencedor: Vencedor | null;
}

/** Devolve o motivo de a partida não poder começar, ou null se estiver tudo certo. */
export function validar({ assassinos, detetives, anjos }: Config, totalJogadores: number): string | null {
  return validarGrupo(totalJogadores, assassinos, detetives + anjos);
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
    ...Array<Papel>(config.detetives).fill('detetive'),
    ...Array<Papel>(config.anjos).fill('anjo'),
  ];
  return {
    config,
    papeis: distribuirPapeis<Papel>(jogadores, especiais, 'cidadao', aleatorio),
    fora: new Set(),
    fase: 'noite',
    rodada: 1,
    ultimasProtecoes: new Map(),
    ultimoEvento: null,
    vencedor: null,
  };
}

export function vivos({ papeis, fora }: Partida): string[] {
  return [...papeis.keys()].filter((nome) => !fora.has(nome));
}

const vivosComPapel = (partida: Partida, papel: Papel) =>
  vivos(partida).filter((nome) => partida.papeis.get(nome) === papel);

export function outrosAssassinos(partida: Partida, jogador: string): string[] {
  return vivosComPapel(partida, 'assassino').filter((nome) => nome !== jogador);
}

/** Diz se a pessoa pode fazer essa escolha à noite, conforme o papel dela. */
export function podeEscolher(partida: Partida, jogador: string, alvo: string | null): boolean {
  const papel = partida.papeis.get(jogador);
  if (alvo === null) return papel !== 'assassino';
  if (!vivos(partida).includes(alvo)) return false;
  if (papel === 'anjo') return partida.ultimasProtecoes.get(jogador) !== alvo;
  if (papel === 'assassino') return partida.papeis.get(alvo) !== 'assassino';
  return alvo !== jogador;
}

/** Os mais escolhidos; mais de um significa empate. */
function maisEscolhidos<T>(escolhas: readonly T[]): T[] {
  const contagem = new Map<T, number>();
  for (const escolha of escolhas) contagem.set(escolha, (contagem.get(escolha) ?? 0) + 1);
  const maximo = Math.max(...contagem.values());
  return [...contagem].filter(([, total]) => total === maximo).map(([escolha]) => escolha);
}

function apurarVencedor(partida: Partida): Vencedor | null {
  const assassinos = vivosComPapel(partida, 'assassino').length;
  if (assassinos === 0) return 'povo';
  return assassinos >= vivos(partida).length - assassinos ? 'assassino' : null;
}

/** Resolve a noite. Todas as ações valem, mesmo se o autor sair nela. */
export function resolverNoite(
  partida: Partida,
  escolhas: Escolhas,
  aleatorio: Aleatorio = Math.random,
): Partida {
  if (partida.vencedor || partida.fase !== 'noite') throw new Error('Não é noite.');
  for (const nome of vivos(partida)) {
    const alvo = escolhas.get(nome);
    if (alvo === undefined || !podeEscolher(partida, nome, alvo)) {
      throw new Error(`Escolha inválida de ${nome}.`);
    }
  }

  const escolhasDe = (papel: Papel) =>
    vivosComPapel(partida, papel).map((nome) => [nome, escolhas.get(nome)!] as const);

  const atacados = maisEscolhidos(escolhasDe('assassino').map(([, alvo]) => alvo));
  const atacado = embaralhar(atacados, aleatorio)[0]!;
  const protecoes = new Map(escolhasDe('anjo'));
  const houveSalvamento = [...protecoes.values()].includes(atacado);
  const morto = houveSalvamento ? null : atacado;
  const prisoes = escolhasDe('detetive')
    .filter(([, alvo]) => alvo !== null)
    .map(([detetive, alvo]) => ({ detetive, alvo, acertou: partida.papeis.get(alvo) === 'assassino' }));

  const saidas = prisoes.flatMap(({ detetive, alvo, acertou }) => (acertou ? [alvo] : [alvo, detetive]));
  if (morto) saidas.push(morto);

  const nova: Partida = {
    ...partida,
    fora: new Set([...partida.fora, ...saidas]),
    fase: 'dia',
    ultimasProtecoes: protecoes,
    ultimoEvento: { tipo: 'noite', morto, houveSalvamento, prisoes },
  };
  return { ...nova, vencedor: apurarVencedor(nova) };
}

/** Abre a votação secreta quando a discussão acaba. */
export function acabarDiscussao(partida: Partida): Partida {
  const abre = !partida.vencedor && partida.fase === 'dia' && partida.config.votacao === 'secreta';
  return abre ? { ...partida, fase: 'votacao' } : partida;
}

/** Tira o votado; null significa que ninguém sai. */
export function votar(partida: Partida, votado: string | null): Partida {
  const faseCerta = partida.config.votacao === 'secreta' ? 'votacao' : 'dia';
  if (partida.vencedor || partida.fase !== faseCerta) throw new Error('Não há votação em andamento.');
  if (votado !== null && !vivos(partida).includes(votado)) throw new Error('Essa pessoa já saiu do jogo.');

  const nova: Partida = { ...partida, fase: 'aposVotacao', ultimoEvento: { tipo: 'voto', votado } };
  if (votado === null) return nova;

  nova.fora = new Set([...partida.fora, votado]);
  const errou = partida.papeis.get(votado) !== 'assassino';
  const encerrou = errou && partida.config.votoEmInocente === 'assassinoVence';
  return { ...nova, vencedor: encerrou ? 'assassino' : apurarVencedor(nova) };
}

/** Apura os votos secretos. "Ninguém" conta como voto; em empate, ninguém sai. */
export function apurarVotos(partida: Partida, votos: Escolhas): Partida {
  const maisVotados = maisEscolhidos([...votos.values()]);
  return votar(partida, maisVotados.length === 1 ? maisVotados[0]! : null);
}

export function comecarNoite(partida: Partida): Partida {
  if (partida.vencedor || partida.fase !== 'aposVotacao') throw new Error('A rodada ainda não acabou.');
  return { ...partida, fase: 'noite', rodada: partida.rodada + 1, ultimoEvento: null };
}
