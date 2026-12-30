import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { Assassino } from '../src/jogos/assassino/assassino';
import {
  acabarDiscussao,
  apurarVotos,
  comecarNoite,
  type Config,
  criarPartida,
  type Papel,
  type Partida,
  podeEscolher,
  resolverNoite,
  validar,
  vivos,
  votar,
} from '../src/jogos/assassino/cidade-dorme/regras';
import { contarEvento } from '../src/jogos/assassino/cidade-dorme/textos';

const CONFIG: Config = {
  assassinos: 1,
  detetives: 1,
  anjos: 1,
  minutosDeDiscussao: 3,
  votacao: 'secreta',
  votoEmInocente: 'continua',
  revelarPapel: true,
};
/** Papéis fixos: Ana assassina, Davi detetive, Gabi anjo e os demais cidadãos. */
const PAPEIS: Record<string, Papel> = {
  Ana: 'assassino',
  Davi: 'detetive',
  Gabi: 'anjo',
  Bia: 'cidadao',
  Caio: 'cidadao',
  Eva: 'cidadao',
};

const criar = (parte: Partial<Config> = {}, papeis = PAPEIS): Partida => ({
  ...criarPartida(CONFIG, Object.keys(PAPEIS)),
  config: { ...CONFIG, ...parte },
  papeis: new Map(Object.entries(papeis)),
});
/** Quem não aparece em `escolhas` escolhe ninguém. */
const noite = (partida: Partida, escolhas: Record<string, string>, aleatorio?: () => number) =>
  resolverNoite(partida, new Map(vivos(partida).map((nome) => [nome, escolhas[nome] ?? null])), aleatorio);
const texto = (partida: Partida) => contarEvento(partida).join(' ');

describe('Cidade dorme: regras', () => {
  it('CA11: recusa metade de assassinos e grupo sem cidadão', () => {
    expect(validar({ ...CONFIG, assassinos: 3 }, 6)).not.toBeNull();
    expect(validar({ ...CONFIG, anjos: 2 }, 4)).not.toBeNull();
    expect(validar(CONFIG, 4)).toBeNull();
  });

  it('CA18: o anjo salva a vítima e o texto conta', () => {
    const dia = noite(criar(), { Ana: 'Bia', Gabi: 'Bia' });
    expect(vivos(dia)).toHaveLength(6);
    expect(texto(dia)).toContain('alguém foi salvo');
    expect(texto(dia)).not.toContain('Bia');
  });

  it('o anjo não salva da prisão', () => {
    const dia = noite(criar(), { Ana: 'Bia', Gabi: 'Bia', Davi: 'Bia' });
    expect([...dia.fora].sort()).toEqual(['Bia', 'Davi']);
  });

  it('CA19: o anjo não repete a pessoa na noite seguinte, só depois', () => {
    const proximaNoite = (dia: Partida) => comecarNoite(votar(acabarDiscussao(dia), null));
    const segunda = proximaNoite(noite(criar(), { Ana: 'Bia', Gabi: 'Bia' }));
    expect(podeEscolher(segunda, 'Gabi', 'Bia')).toBe(false);
    expect(podeEscolher(segunda, 'Gabi', 'Gabi')).toBe(true);
    const terceira = proximaNoite(noite(segunda, { Ana: 'Gabi', Gabi: 'Gabi' }));
    expect(podeEscolher(terceira, 'Gabi', 'Bia')).toBe(true);
  });

  it('CA20: detetive que prende inocente sai junto', () => {
    const dia = noite(criar(), { Ana: 'Bia', Gabi: 'Bia', Davi: 'Caio' });
    expect(dia.fora).toEqual(new Set(['Caio', 'Davi']));
    expect(dia.vencedor).toBeNull();
  });

  it('as ações valem mesmo se o autor sair; o povo tem prioridade', () => {
    const dia = noite(criar(), { Ana: 'Davi', Davi: 'Ana' });
    expect(dia.fora).toEqual(new Set(['Ana', 'Davi']));
    expect(dia.vencedor).toBe('povo');
  });

  it('CA21: 1 assassino e 1 cidadão dá vitória ao assassino', () => {
    const partida = { ...criar(), fora: new Set(['Davi', 'Gabi', 'Caio']) };
    expect(noite(partida, { Ana: 'Bia' }).vencedor).toBe('assassino');
  });

  it('vários assassinos: morre o mais escolhido; empate é sorteado', () => {
    const dois = criar({}, { ...PAPEIS, Eva: 'assassino' });
    expect(noite(dois, { Ana: 'Bia', Eva: 'Bia' }).fora).toEqual(new Set(['Bia']));
    const sorteados = [0, 0.99].map((n) => [...noite(dois, { Ana: 'Bia', Eva: 'Caio' }, () => n).fora][0]);
    expect(sorteados.sort()).toEqual(['Bia', 'Caio']);
    expect(podeEscolher(dois, 'Ana', 'Eva')).toBe(false);
  });

  it('só o assassino é obrigado a escolher alguém', () => {
    const partida = criar();
    expect(podeEscolher(partida, 'Ana', null)).toBe(false);
    expect(podeEscolher(partida, 'Davi', null)).toBe(true);
    expect(() => noite(partida, {})).toThrow();
  });

  it('o anjo pode escolher a si mesmo; o detetive, não', () => {
    const partida = criar();
    expect(podeEscolher(partida, 'Gabi', 'Gabi')).toBe(true);
    expect(podeEscolher(partida, 'Davi', 'Davi')).toBe(false);
    expect(podeEscolher(partida, 'Davi', 'Bia')).toBe(true);
  });

  it('CA22: votação secreta com empate não tira ninguém', () => {
    const votacao = acabarDiscussao(noite(criar(), { Ana: 'Bia', Gabi: 'Bia' }));
    const empate = apurarVotos(votacao, new Map([['Ana', 'Bia'], ['Bia', 'Ana'], ['Caio', null]]));
    expect(empate).toMatchObject({ fase: 'aposVotacao', vencedor: null });
    expect(empate.fora.size).toBe(0);
    const eleita = apurarVotos(votacao, new Map([['Bia', 'Ana'], ['Caio', 'Ana'], ['Ana', 'Bia']]));
    expect(eleita.vencedor).toBe('povo');
  });

  it('CA16 e CA17: voto em inocente segue a opção da partida', () => {
    const votarEmBia = (parte: Partial<Config>) =>
      votar(acabarDiscussao(noite(criar(parte), { Ana: 'Caio', Gabi: 'Caio' })), 'Bia');
    expect(votarEmBia({ votoEmInocente: 'assassinoVence' }).vencedor).toBe('assassino');
    const continua = votarEmBia({});
    expect(continua.vencedor).toBeNull();
    expect(comecarNoite(continua)).toMatchObject({ fase: 'noite', rodada: 2 });
    expect(vivos(continua)).not.toContain('Bia');
  });

  it('CA23: com "revelar papel" desligado, o texto não mostra o papel', () => {
    const escolhas = { Ana: 'Bia', Davi: 'Caio' };
    const papel = /assassino|detetive|anjo|cidadão/i;
    const oculto = noite(criar({ revelarPapel: false }), escolhas);
    expect(texto(oculto)).toContain('Davi, Bia e Caio');
    expect(texto(oculto)).not.toMatch(papel);
    expect(texto(votar(acabarDiscussao(oculto), 'Eva'))).not.toMatch(papel);
    expect(texto(noite(criar(), escolhas))).toContain('Bia (cidadão)');
  });
});

describe('Cidade dorme: telas', () => {
  afterEach(cleanup);
  const JOGADORES = Object.keys(PAPEIS);
  const botao = (name: string) => screen.getByRole('button', { name }) as HTMLButtonElement;
  const clicar = (name: string) => fireEvent.click(botao(name));

  function abrir() {
    render(<Assassino jogadores={JOGADORES} />);
    clicar('Cidade dorme');
  }

  /** Passa a primeira noite: o assassino ataca e os demais escolhem ninguém. */
  function passarNoite(): { assassino: string; vitima: string } {
    let assassino = '';
    let vitima = '';
    for (const nome of JOGADORES) {
      expect(screen.getByText(`Passe para ${nome}`)).toBeTruthy();
      const ver = botao('Segure para ver');
      fireEvent.pointerDown(ver);
      const ataca = screen.queryByText('Você é o assassino!') !== null;
      fireEvent.pointerUp(ver);
      expect(botao('Pronto').disabled).toBe(true);
      if (ataca) {
        assassino = nome;
        vitima = JOGADORES.find((outro) => outro !== nome)!;
        expect(botao('Ninguém').disabled).toBe(true);
      }
      clicar(ataca ? vitima : 'Ninguém');
      clicar('Pronto');
    }
    return { assassino, vitima };
  }

  it('noite, dia e votação secreta até o povo vencer', () => {
    abrir();
    clicar('Começar');
    const { assassino, vitima } = passarNoite();
    expect(screen.getByRole('heading', { name: 'Dia 1' })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toContain(vitima);
    clicar('Votar agora');
    for (const nome of JOGADORES.filter((outro) => outro !== vitima)) {
      expect(screen.getByText(`Passe para ${nome}`)).toBeTruthy();
      expect(botao(nome).disabled).toBe(true);
      clicar(nome === assassino ? 'Ninguém' : assassino);
      clicar('Pronto');
    }
    expect(screen.getByText('O povo venceu!')).toBeTruthy();
  });

  it('votação presencial: "Descoberto" marca o votado e a noite recomeça', () => {
    abrir();
    clicar('Presencial');
    clicar('Começar');
    const { vitima } = passarNoite();
    clicar('Descoberto');
    clicar('Empate: ninguém sai');
    clicar('Começar a noite');
    const primeiro = JOGADORES.find((nome) => nome !== vitima)!;
    expect(screen.getByText(`Passe para ${primeiro}`)).toBeTruthy();
  });
});
