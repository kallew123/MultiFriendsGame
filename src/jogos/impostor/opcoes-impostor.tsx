import { Contador, Fichas, Interruptor } from '../../componentes/opcoes';
import { CATEGORIAS, CONTEUDO } from './conteudo';
import { type Config, type Dificuldade, maximoImpostores, type Modo, validar } from './regras';

const MODOS: readonly { valor: Modo; nome: string }[] = [
  { valor: 'categoria', nome: 'Categoria' },
  { valor: 'parecida', nome: 'Palavra parecida' },
];

const DIFICULDADES: readonly { valor: Dificuldade; nome: string }[] = [
  { valor: 'normal', nome: 'Normal' },
  { valor: 'dificil', nome: 'Difícil' },
  { valor: 'pesadao', nome: 'Pesadão (+18)' },
];

const OPCOES_CATEGORIA = CATEGORIAS.map((nome) => ({ valor: nome as string, nome }));

interface Props {
  config: Config;
  totalJogadores: number;
  aoMudar: (config: Config) => void;
  aoComecar: () => void;
}

export function OpcoesImpostor({ config, totalJogadores, aoMudar, aoComecar }: Props) {
  const mudar = (parte: Partial<Config>) => aoMudar({ ...config, ...parte });
  const erro = validar(config, totalJogadores, CONTEUDO);
  const pedirConfirmacao = config.dificuldade === 'pesadao' && !config.maioresDe18;

  function alternarCategoria(categoria: string) {
    const { categorias } = config;
    mudar({
      categorias: categorias.includes(categoria)
        ? categorias.filter((outra) => outra !== categoria)
        : [...categorias, categoria],
    });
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
      {pedirConfirmacao && (
        <div class="aviso">
          <p>O Pesadão tem humor adulto. Todos no grupo têm 18 anos ou mais?</p>
          <button type="button" class="principal" onClick={() => mudar({ maioresDe18: true })}>
            Sim, todos têm
          </button>
        </div>
      )}
      <Fichas
        titulo="Categorias"
        opcoes={OPCOES_CATEGORIA}
        selecionadas={config.categorias}
        aoTocar={alternarCategoria}
      />
      <Contador
        nome="Impostores"
        valor={config.impostores}
        minimo={1}
        maximo={maximoImpostores(totalJogadores)}
        aoMudar={(impostores) => mudar({ impostores })}
      />
      {config.modo === 'categoria' && (
        <>
          <Interruptor
            nome="Impostor vê a categoria"
            ligado={config.mostrarCategoria}
            aoMudar={(mostrarCategoria) => mudar({ mostrarCategoria })}
          />
          <Interruptor
            nome="Impostor vê uma dica"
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
