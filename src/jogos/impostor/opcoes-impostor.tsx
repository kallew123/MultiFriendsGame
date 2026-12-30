import { Contador, Fichas, Interruptor } from '../../componentes/opcoes';
import { CATEGORIAS, CATEGORIAS_LIVRES, CONTEUDO } from './conteudo';
import {
  CATEGORIA_ADULTA,
  type Config,
  type Dificuldade,
  faltaConfirmarIdade,
  maximoImpostores,
  type Modo,
  validar,
} from './regras';

const MODOS: readonly { valor: Modo; nome: string }[] = [
  { valor: 'categoria', nome: 'Categoria' },
  { valor: 'parecida', nome: 'Palavra parecida' },
];

const DIFICULDADES: readonly { valor: Dificuldade; nome: string }[] = [
  { valor: 'normal', nome: 'Normal' },
  { valor: 'dificil', nome: 'Difícil' },
];

const OPCOES_CATEGORIA = CATEGORIAS.map((nome) => ({ valor: nome, nome }));

interface Props {
  config: Config;
  totalJogadores: number;
  aoMudar: (config: Config) => void;
  aoComecar: () => void;
}

export function OpcoesImpostor({ config, totalJogadores, aoMudar, aoComecar }: Props) {
  const mudar = (parte: Partial<Config>) => aoMudar({ ...config, ...parte });
  const erro = validar(config, totalJogadores, CONTEUDO);
  const todasMarcadas = CATEGORIAS_LIVRES.every((categoria) => config.categorias.includes(categoria));

  function alternarCategoria(categoria: string) {
    const { categorias } = config;
    mudar({
      categorias: categorias.includes(categoria)
        ? categorias.filter((outra) => outra !== categoria)
        : [...categorias, categoria],
    });
  }

  /** Não marca a categoria adulta: ela só entra se alguém tocar nela. */
  function alternarTodas() {
    const adulta = config.categorias.filter((categoria) => categoria === CATEGORIA_ADULTA);
    mudar({ categorias: todasMarcadas ? [] : [...CATEGORIAS_LIVRES, ...adulta] });
  }

  return (
    <>
      <Fichas titulo="Modo" opcoes={MODOS} selecionadas={[config.modo]} aoTocar={(modo) => mudar({ modo })} />
      <Fichas
        titulo="Dificuldade"
        opcoes={DIFICULDADES}
        selecionadas={[config.dificuldade]}
        aoTocar={(dificuldade) => mudar({ dificuldade })}
      />
      <Fichas
        titulo="Categorias"
        opcoes={OPCOES_CATEGORIA}
        selecionadas={config.categorias}
        aoTocar={alternarCategoria}
      />
      <button type="button" class="alternar-todas" onClick={alternarTodas}>
        {todasMarcadas ? 'Desmarcar todas' : 'Marcar todas'}
      </button>
      {faltaConfirmarIdade(config) && (
        <div class="aviso">
          <p>O Pesadão tem humor adulto. Todos no grupo têm 18 anos ou mais?</p>
          <button type="button" class="principal" onClick={() => mudar({ maioresDe18: true })}>
            Sim, todos têm
          </button>
        </div>
      )}
      <Contador
        nome="Mentirosos"
        valor={config.impostores}
        minimo={1}
        maximo={maximoImpostores(totalJogadores)}
        aoMudar={(impostores) => mudar({ impostores })}
      />
      {config.modo === 'categoria' && (
        <>
          <Interruptor
            nome="Mentiroso vê a categoria"
            ligado={config.mostrarCategoria}
            aoMudar={(mostrarCategoria) => mudar({ mostrarCategoria })}
          />
          <Interruptor
            nome="Mentiroso vê uma dica"
            ligado={config.mostrarDica}
            aoMudar={(mostrarDica) => mudar({ mostrarDica })}
          />
        </>
      )}
      {erro && <p class="erro">{erro}</p>}
      <button type="button" class="principal largo" disabled={erro !== null} onClick={aoComecar}>
        Começar
      </button>
    </>
  );
}
