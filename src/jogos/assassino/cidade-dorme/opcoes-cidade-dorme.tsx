import { Contador, Fichas, Interruptor } from '../../../componentes/opcoes';
import { maximoAssassinos, maximoEspeciais } from '../comum';
import { OpcaoVotoEmInocente } from '../opcao-voto-em-inocente';
import { type Config, type TipoDeVotacao, validar } from './regras';

const VOTACOES: readonly { valor: TipoDeVotacao; nome: string }[] = [
  { valor: 'secreta', nome: 'Secreta no celular' },
  { valor: 'presencial', nome: 'Presencial' },
];

interface Props {
  config: Config;
  totalJogadores: number;
  aoMudar: (config: Config) => void;
  aoComecar: () => void;
}

export function OpcoesCidadeDorme({ config, totalJogadores, aoMudar, aoComecar }: Props) {
  const mudar = (parte: Partial<Config>) => aoMudar({ ...config, ...parte });
  const erro = validar(config, totalJogadores);
  const especiais = maximoEspeciais(totalJogadores, config.assassinos);

  return (
    <>
      <Contador
        nome="Assassinos"
        valor={config.assassinos}
        minimo={1}
        maximo={maximoAssassinos(totalJogadores)}
        aoMudar={(assassinos) => mudar({ assassinos })}
      />
      <Contador
        nome="Detetives"
        valor={config.detetives}
        minimo={0}
        maximo={especiais - config.anjos}
        aoMudar={(detetives) => mudar({ detetives })}
      />
      <Contador
        nome="Anjos"
        valor={config.anjos}
        minimo={0}
        maximo={especiais - config.detetives}
        aoMudar={(anjos) => mudar({ anjos })}
      />
      <Contador
        nome="Tempo de discussão (min)"
        valor={config.minutosDeDiscussao}
        minimo={1}
        maximo={15}
        aoMudar={(minutosDeDiscussao) => mudar({ minutosDeDiscussao })}
      />
      <Interruptor
        nome="Revelar o papel de quem sai"
        ligado={config.revelarPapel}
        aoMudar={(revelarPapel) => mudar({ revelarPapel })}
      />
      <Fichas
        titulo="Votação"
        opcoes={VOTACOES}
        selecionadas={[config.votacao]}
        aoTocar={(votacao) => mudar({ votacao })}
      />
      <OpcaoVotoEmInocente
        valor={config.votoEmInocente}
        aoMudar={(votoEmInocente) => mudar({ votoEmInocente })}
      />
      {erro && <p class="erro">{erro}</p>}
      <button type="button" class="principal largo" disabled={erro !== null} onClick={aoComecar}>
        Começar
      </button>
    </>
  );
}
