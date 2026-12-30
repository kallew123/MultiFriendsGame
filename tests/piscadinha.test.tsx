import { act, cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Assassino } from '../src/jogos/assassino/assassino';
import {
  acabarTempoDeJogo,
  ativos,
  type Config,
  criarPartida,
  declararVitoriaDoAssassino,
  type Papel,
  type Partida,
  podeUsarEmergencia,
  prender,
  usarEmergencia,
  validar,
  validarPrisao,
  votar,
} from '../src/jogos/assassino/piscadinha/regras';

const JOGADORES = ['Ana', 'Bia', 'Caio', 'Davi', 'Eva', 'Fabi'];
const CONFIG: Config = {
  minutosDeJogo: 3,
  minutosDeVotacao: 2,
  assassinos: 1,
  xerifes: 1,
  votacao: true,
  emergencia: true,
  votoEmInocente: 'continua',
};

const criar = (parte: Partial<Config> = {}, jogadores = JOGADORES) =>
  criarPartida({ ...CONFIG, ...parte }, jogadores);
const comPapel = ({ papeis }: Partida, papel: Papel) =>
  [...papeis].filter(([, outro]) => outro === papel).map(([nome]) => nome);
const um = (partida: Partida, papel: Papel) => comPapel(partida, papel)[0]!;

describe('Piscadinha: regras', () => {
  it('distribui a quantidade certa de cada papel', () => {
    const partida = criar({ assassinos: 2, xerifes: 2 });
    expect((['assassino', 'xerife', 'cidadao'] as const).map((p) => comPapel(partida, p).length)).toEqual([
      2, 2, 2,
    ]);
  });

  it('CA11: recusa 3 assassinos em 6, menos de 4 jogadores e nenhum cidadão', () => {
    expect(validar({ ...CONFIG, assassinos: 3 }, 6)).not.toBeNull();
    expect(validar({ ...CONFIG, assassinos: 2 }, 6)).toBeNull();
    expect(validar(CONFIG, 3)).not.toBeNull();
    expect(validar({ ...CONFIG, xerifes: 3 }, 4)).not.toBeNull();
  });

  it('CA12: xerife prende o único assassino e o povo vence', () => {
    const partida = criar();
    const fim = prender(partida, um(partida, 'xerife'), um(partida, 'assassino'));
    expect(fim.vencedor).toBe('povo');
  });

  it('com 2 assassinos, prender um não encerra e o xerife continua', () => {
    const partida = criar({ assassinos: 2 });
    const nova = prender(partida, um(partida, 'xerife'), um(partida, 'assassino'));
    expect(nova.vencedor).toBeNull();
    expect(ativos(nova)).toHaveLength(5);
  });

  it('CA13: xerife prende um cidadão, os dois saem e o jogo continua', () => {
    const partida = criar();
    const [xerife, cidadao] = [um(partida, 'xerife'), um(partida, 'cidadao')];
    const nova = prender(partida, xerife, cidadao);
    expect(nova.fora).toEqual(new Set([xerife, cidadao]));
    expect(nova).toMatchObject({ vencedor: null, fase: 'jogo', rodada: 1 });
  });

  it('prisão errada que deixa só 1 inocente dá vitória ao assassino', () => {
    const partida = criar({}, JOGADORES.slice(0, 4));
    expect(prender(partida, um(partida, 'xerife'), um(partida, 'cidadao')).vencedor).toBe('assassino');
  });

  it('só xerife prende, e não a si mesmo', () => {
    const partida = criar();
    const xerife = um(partida, 'xerife');
    expect(validarPrisao(partida, um(partida, 'cidadao'), xerife)).not.toBeNull();
    expect(validarPrisao(partida, xerife, xerife)).not.toBeNull();
  });

  it('CA14: sem encerramento, o tempo de jogo recomeça com os mesmos papéis', () => {
    const partida = criar();
    const votacao = acabarTempoDeJogo(partida);
    expect(votacao.fase).toBe('votacao');
    const nova = votar(votacao, null);
    expect(nova).toMatchObject({ fase: 'jogo', rodada: 2, vencedor: null });
    expect(nova.papeis).toEqual(partida.papeis);
    expect(nova.fora.size).toBe(0);
  });

  it('CA15: a segunda emergência é indisponível', () => {
    const votacao = usarEmergencia(criar());
    expect(votacao.fase).toBe('votacao');
    const nova = votar(votacao, null);
    expect(podeUsarEmergencia(nova)).toBe(false);
    expect(() => usarEmergencia(nova)).toThrow();
  });

  it('CA16: voto em inocente encerra quando a opção é "assassino vence"', () => {
    const votacao = acabarTempoDeJogo(criar({ votoEmInocente: 'assassinoVence' }));
    expect(votar(votacao, um(votacao, 'cidadao')).vencedor).toBe('assassino');
    expect(votar(votacao, um(votacao, 'assassino')).vencedor).toBe('povo');
  });

  it('CA17: voto em inocente tira o votado e começa outra rodada', () => {
    const votacao = acabarTempoDeJogo(criar());
    const votado = um(votacao, 'cidadao');
    const nova = votar(votacao, votado);
    expect(ativos(nova)).not.toContain(votado);
    expect(nova).toMatchObject({ fase: 'jogo', rodada: 2, vencedor: null });
  });

  it('CA25: recusa 0 xerifes com votação desligada', () => {
    expect(validar({ ...CONFIG, xerifes: 0, votacao: false }, 6)).not.toBeNull();
    expect(validar({ ...CONFIG, xerifes: 0 }, 6)).toBeNull();
  });

  it('sem votação, o tempo recomeça e a emergência fica indisponível', () => {
    const partida = criar({ votacao: false });
    expect(podeUsarEmergencia(partida)).toBe(false);
    expect(acabarTempoDeJogo(partida)).toMatchObject({ fase: 'jogo', rodada: 2 });
  });

  it('o grupo pode declarar a vitória do assassino', () => {
    expect(declararVitoriaDoAssassino(criar()).vencedor).toBe('assassino');
  });
});

describe('Piscadinha: telas', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  const clicar = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
  const passarTempo = (segundos: number) => act(() => void vi.advanceTimersByTime(segundos * 1000));
  const tempo = () => screen.getByRole('timer').textContent;
  const escolher = (grupo: string, nome: string) => {
    const fichas = screen.getByRole('group', { name: grupo });
    fireEvent.click([...fichas.querySelectorAll('button')].find((b) => b.textContent === nome)!);
  };

  /** Abre a partida, passa o celular por todos e devolve o papel de cada um. */
  function iniciar() {
    render(<Assassino jogadores={JOGADORES} />);
    clicar('Começar');
    const papeis = new Map<string, string>();
    for (const nome of JOGADORES) {
      const ver = screen.getByRole('button', { name: 'Segure para ver' });
      fireEvent.pointerDown(ver);
      papeis.set(nome, screen.getByText(/^Você é/).textContent!);
      fireEvent.pointerUp(ver);
      clicar('Pronto');
    }
    clicar('Iniciar o tempo');
    return (texto: RegExp) => [...papeis].find(([, papel]) => texto.test(papel))![0];
  }

  it('o tempo acaba, abre a votação e o empate volta ao jogo', () => {
    iniciar();
    expect(tempo()).toBe('3:00');
    passarTempo(60);
    expect(tempo()).toBe('2:00');
    passarTempo(120);
    expect(screen.getByRole('heading', { name: 'Votação' })).toBeTruthy();
    expect(tempo()).toBe('2:00');
    passarTempo(130);
    expect(tempo()).toBe('Tempo esgotado!');
    clicar('Empate: ninguém sai');
    expect(screen.getByRole('heading', { name: 'Rodada 2' })).toBeTruthy();
    expect(tempo()).toBe('3:00');
  });

  it('registrar prisão pausa o tempo; prender o assassino encerra', () => {
    const quem = iniciar();
    passarTempo(60);
    clicar('Registrar prisão');
    passarTempo(600);
    expect(tempo()).toBe('2:00');
    escolher('Quem prendeu?', quem(/cidadão/));
    escolher('Quem foi preso?', quem(/assassino/));
    clicar('Confirmar prisão');
    expect(screen.getByRole('alert').textContent).toMatch(/não é xerife/);
    escolher('Quem prendeu?', quem(/xerife/));
    clicar('Confirmar prisão');
    expect(screen.getByRole('heading', { name: 'O povo venceu!' })).toBeTruthy();
  });

  it('cancelar a prisão retoma o tempo de onde parou', () => {
    iniciar();
    passarTempo(60);
    clicar('Registrar prisão');
    passarTempo(30);
    clicar('Cancelar');
    passarTempo(60);
    expect(tempo()).toBe('1:00');
  });

  it('emergência adianta a votação e depois fica desativada', () => {
    iniciar();
    clicar('Emergência: votar agora');
    clicar('Empate: ninguém sai');
    const botao = screen.getByRole('button', { name: 'Emergência: votar agora' }) as HTMLButtonElement;
    expect(botao.disabled).toBe(true);
  });

  it('declarar a vitória do assassino pede confirmação', () => {
    iniciar();
    clicar('Assassino venceu');
    expect(screen.queryByText('O assassino venceu!')).toBeNull();
    clicar('Sim, encerrar');
    expect(screen.getByText('O assassino venceu!')).toBeTruthy();
  });
});
