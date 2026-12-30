import { Contador, Fichas, Interruptor } from '../../../componentes/opcoes';
import { maximoAssassinos, maximoEspeciais, type VotoEmInocente } from '../comum';
import { type Config, validar } from './regras';

const MAXIMO_MINUTOS = 15;

const VOTO_EM_INOCENTE: readonly { valor: VotoEmInocente; nome: string }[] = [
  { valor: 'continua', nome: 'O jogo continua' },
  { valor: 'assassinoVence', nome: 'Assassino vence' },
];

interface Props {
  config: Config;
  totalJogadores: number;
  aoMudar: (config: Config) => void;
  aoComecar: () => void;
}

export function OpcoesPiscadinha({ config, totalJogadores, aoMudar, aoComecar }: Props) {
  const mudar = (parte: Partial<Config>) => aoMudar({ ...config, ...parte });
  const erro = validar(config, totalJogadores);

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
        nome="Xerifes"
        valor={config.xerifes}
        minimo={0}
        maximo={maximoEspeciais(totalJogadores, config.assassinos)}
        aoMudar={(xerifes) => mudar({ xerifes })}
      />
      <Contador
        nome="Tempo de jogo (min)"
        valor={config.minutosDeJogo}
        minimo={1}
        maximo={MAXIMO_MINUTOS}
        aoMudar={(minutosDeJogo) => mudar({ minutosDeJogo })}
      />
      <Interruptor nome="Votação" ligado={config.votacao} aoMudar={(votacao) => mudar({ votacao })} />
      {config.votacao && (
        <>
          <Contador
            nome="Tempo de votação (min)"
            valor={config.minutosDeVotacao}
            minimo={1}
            maximo={MAXIMO_MINUTOS}
            aoMudar={(minutosDeVotacao) => mudar({ minutosDeVotacao })}
          />
          <Interruptor
            nome="Botão de emergência"
            ligado={config.emergencia}
            aoMudar={(emergencia) => mudar({ emergencia })}
          />
          <Fichas
            titulo="Se votarem em um inocente"
            opcoes={VOTO_EM_INOCENTE}
            selecionadas={[config.votoEmInocente]}
            aoTocar={(votoEmInocente) => mudar({ votoEmInocente })}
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
