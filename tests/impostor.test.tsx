import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { CATEGORIAS_LIVRES, CONTEUDO } from '../src/jogos/impostor/conteudo';
import { Impostor } from '../src/jogos/impostor/impostor';
import {
  CATEGORIA_ADULTA,
  type Config,
  type Conteudo,
  criarPartida,
  maximoImpostores,
  type Palavra,
  type Usados,
  validar,
} from '../src/jogos/impostor/regras';
import { Sessao } from '../src/nucleo/sessao';

const JOGADORES = ['Ana', 'Bia', 'Caio', 'Davi', 'Eva'];
const CONFIG: Config = {
  modo: 'categoria',
  dificuldade: 'normal',
  categorias: CATEGORIAS_LIVRES,
  impostores: 1,
  mostrarCategoria: false,
  mostrarDica: false,
  maioresDe18: false,
};

const criar = (parte: Partial<Config> = {}, usados: Usados = new Set(), conteudo = CONTEUDO) =>
  criarPartida({ ...CONFIG, ...parte }, JOGADORES, conteudo, usados);

function separar(parte: Partial<Config>) {
  const { partida } = criar(parte);
  const segredo = (nome: string) => partida.segredos.get(nome)!;
  return {
    partida,
    doImpostor: partida.impostores.map(segredo),
    dosDemais: JOGADORES.filter((nome) => !partida.impostores.includes(nome)).map(segredo),
  };
}

describe('Impostor: regras', () => {
  it('CA05: 4 veem a mesma palavra e 1 vê que é o impostor', () => {
    const { partida, doImpostor, dosDemais } = separar({});
    expect(doImpostor).toHaveLength(1);
    expect(doImpostor[0]!.impostor).toBe(true);
    expect(dosDemais).toEqual(Array(4).fill({ impostor: false, palavra: partida.palavra }));
  });

  it('CA06: com categoria e dica desligadas, o impostor não recebe pista', () => {
    expect(separar({}).doImpostor).toEqual([{ impostor: true }]);
  });

  it('CA07: no Difícil, os demais veem a explicação e o impostor vê dica e emoji', () => {
    const { partida, doImpostor, dosDemais } = separar({ dificuldade: 'dificil', mostrarDica: true });
    const { palavra, explicacao, dica, emoji } = CONTEUDO.palavras.find(
      (item) => item.palavra === partida.palavra && item.dificuldade === 'dificil',
    )!;
    expect(dosDemais).toEqual(Array(4).fill({ impostor: false, palavra, explicacao }));
    expect(doImpostor).toEqual([{ impostor: true, dica, emoji }]);
  });

  it('CA08: na Palavra parecida, o impostor vê a outra do par, sem aviso', () => {
    const { partida, doImpostor, dosDemais } = separar({ modo: 'parecida' });
    // Uma palavra pode estar em mais de um par: procura o par que tem as duas.
    const { palavra, palavraDoImpostor } = partida;
    const ehOPar = (palavras: readonly string[]) =>
      palavras.includes(palavra) && palavras.includes(palavraDoImpostor!);
    expect(palavraDoImpostor).not.toBe(palavra);
    expect(CONTEUDO.pares.some(({ palavras }) => ehOPar(palavras))).toBe(true);
    expect(dosDemais).toEqual(Array(4).fill({ impostor: false, palavra }));
    expect(doImpostor).toEqual([{ impostor: false, palavra: palavraDoImpostor }]);
  });

  it('CA09: sem confirmar o aviso, o Pesadão não é sorteado', () => {
    const categorias = [CATEGORIA_ADULTA];
    expect(() => criar({ categorias })).toThrow();
    expect(() => criar({ categorias, maioresDe18: true })).not.toThrow();
    const livres = CONTEUDO.palavras.filter(({ categoria }) => categoria !== CATEGORIA_ADULTA);
    for (let i = 0; i < 200; i++) {
      const { palavra } = criar().partida;
      expect(livres.some((item) => item.palavra === palavra)).toBe(true);
    }
  });

  it('CA10: 20 rodadas com 20 palavras não repetem; depois recomeça', () => {
    const palavras = Array.from(
      { length: 20 },
      (_, i): Palavra => ({
        categoria: 'Comidas',
        dificuldade: 'normal',
        palavra: `palavra ${i}`,
        explicacao: '',
        dica: '',
        emoji: '',
      }),
    );
    const conteudo: Conteudo = { palavras, pares: [] };
    const sorteadas = new Set<string>();
    let usados: Usados = new Set();
    for (let rodada = 0; rodada < 20; rodada++) {
      const resultado = criar({}, usados, conteudo);
      sorteadas.add(resultado.partida.palavra);
      usados = resultado.usados;
    }
    expect(sorteadas.size).toBe(20);
    expect(criar({}, usados, conteudo).usados.size).toBe(1);
  });

  it('recusa menos de 3 jogadores, metade de impostores e nenhuma categoria', () => {
    expect(validar(CONFIG, 2, CONTEUDO)).not.toBeNull();
    expect(validar(CONFIG, 3, CONTEUDO)).toBeNull();
    expect(validar({ ...CONFIG, impostores: 3 }, 6, CONTEUDO)).not.toBeNull();
    expect(validar({ ...CONFIG, categorias: [] }, 5, CONTEUDO)).not.toBeNull();
    expect([3, 4, 5, 6, 7].map(maximoImpostores)).toEqual([1, 1, 2, 2, 3]);
  });
});

describe('Impostor: telas', () => {
  afterEach(cleanup);
  const clicar = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
  const abrir = (sessao = new Map<string, unknown>()) =>
    render(
      <Sessao.Provider value={sessao}>
        <Impostor jogadores={JOGADORES} />
      </Sessao.Provider>,
    );

  it('joga uma partida inteira e só revela no final', () => {
    abrir();
    clicar('Começar');
    let avisos = 0;
    for (const nome of JOGADORES) {
      expect(screen.getByText(`Passe para ${nome}`)).toBeTruthy();
      const ver = screen.getByRole('button', { name: 'Segure para ver' });
      fireEvent.pointerDown(ver);
      if (screen.queryByText('Você é o mentiroso!')) avisos++;
      fireEvent.pointerUp(ver);
      clicar('Pronto');
    }
    expect(avisos).toBe(1);
    expect(screen.queryByText(/^Mentiroso:/)).toBeNull();
    clicar('Revelar resposta');
    expect(screen.getByText(/^Mentiroso:/)).toBeTruthy();
    clicar('Jogar de novo');
    expect(screen.getByText('Passe para Ana')).toBeTruthy();
  });

  it('pede confirmação antes do Pesadão', () => {
    abrir();
    clicar('Pesadão (+18)');
    const comecar = screen.getByRole('button', { name: 'Começar' }) as HTMLButtonElement;
    expect(comecar.disabled).toBe(true);
    clicar('Sim, todos têm');
    expect(comecar.disabled).toBe(false);
  });

  it('"Marcar todas" não liga o Pesadão', () => {
    abrir();
    const marcada = (name: string) => screen.getByRole('button', { name }).getAttribute('aria-pressed');
    clicar('Desmarcar todas');
    expect(marcada('Animais')).toBe('false');
    clicar('Marcar todas');
    expect(marcada('Animais')).toBe('true');
    expect(marcada('Pesadão (+18)')).toBe('false');
  });

  it('mantém as opções e as palavras usadas ao sair e voltar', () => {
    const sessao = new Map<string, unknown>();
    abrir(sessao);
    clicar('Difícil');
    clicar('Começar');
    cleanup();
    abrir(sessao);
    expect(screen.getByRole('button', { name: 'Difícil' }).getAttribute('aria-pressed')).toBe('true');
    expect((sessao.get('impostor.usados') as Usados).size).toBe(1);
  });
});
