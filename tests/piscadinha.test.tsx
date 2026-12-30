import { act, cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Assassino } from '../src/jogos/assassino/assassino';
import {
  acabarTempoDeJogo,
  ativos,
  type Config,
  criarPartida,
  encerrar,
  type Papel,
  type Partida,
  podeUsarEmergencia,
  usarEmergencia,
  validar,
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

  it('CA12: o grupo declara quem venceu', () => {
    expect(encerrar(criar(), 'povo').vencedor).toBe('povo');
    expect(encerrar(criar(), 'assassino').vencedor).toBe('assassino');
  });

  it('voto que deixa só 1 inocente dá vitória ao assassino', () => {
    let partida = criar({}, JOGADORES.slice(0, 4));
    for (const nome of [um(partida, 'xerife'), um(partida, 'cidadao')]) {
      partida = votar(acabarTempoDeJogo(partida), nome);
    }
    expect(partida.vencedor).toBe('assassino');
  });

  it('com 2 assassinos, votar em um não encerra', () => {
    const votacao = acabarTempoDeJogo(criar({ assassinos: 2 }));
    expect(votar(votacao, um(votacao, 'assassino')).vencedor).toBeNull();
  });

  it('o sorteio é equilibrado e não depende da partida anterior', () => {
    const PARTIDAS = 20_000;
    const vezes = new Map(JOGADORES.map((nome) => [nome, { assassino: 0, xerife: 0, cidadao: 0 }]));
    let xerifeRepetido = 0;
    let anterior = '';
    for (let i = 0; i < PARTIDAS; i++) {
      const partida = criar();
      for (const [nome, papel] of partida.papeis) vezes.get(nome)![papel]++;
      const xerife = um(partida, 'xerife');
      if (xerife === anterior) xerifeRepetido++;
      anterior = xerife;
    }
    // Esperado: 1/6 para cada um. A margem de 0,02 passa de 7 desvios padrão.
    for (const { assassino, xerife } of vezes.values()) {
      expect(Math.abs(assassino / PARTIDAS - 1 / 6)).toBeLessThan(0.02);
      expect(Math.abs(xerife / PARTIDAS - 1 / 6)).toBeLessThan(0.02);
    }
    expect(Math.abs(xerifeRepetido / PARTIDAS - 1 / 6)).toBeLessThan(0.02);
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
  /** Abre a partida, passa o celular por todos e inicia o tempo. */
  function iniciar() {
    render(<Assassino jogadores={JOGADORES} />);
    clicar('Começar');
    for (const _ of JOGADORES) {
      const ver = screen.getByRole('button', { name: 'Segure para ver' });
      fireEvent.pointerDown(ver);
      expect(screen.getByText(/^Você é/)).toBeTruthy();
      fireEvent.pointerUp(ver);
      clicar('Pronto');
    }
    clicar('Iniciar o tempo');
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

  it('decidir se acabou pausa o tempo; cancelar retoma de onde parou', () => {
    iniciar();
    passarTempo(60);
    clicar('A partida acabou');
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

  it('encerrar a partida mostra o vencedor e os papéis', () => {
    iniciar();
    clicar('A partida acabou');
    clicar('O povo');
    expect(screen.getByText('O povo venceu!')).toBeTruthy();
    expect(screen.getAllByText('Xerife')).toHaveLength(1);
  });
});
