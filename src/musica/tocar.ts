import { Estudio, type Faixa } from './estudio';

const ENTRADA = 1.5;
const SAIDA = 0.8;
/** Segundos de antecedência para agendar a próxima volta. */
const ANTECEDENCIA = 5;

/** Toca a faixa em repetição e devolve a função que a encerra, sumindo aos poucos. */
export function tocarFaixa(contexto: BaseAudioContext, faixa: Faixa, destino: AudioNode) {
  const volume = contexto.createGain();
  const agora = contexto.currentTime;
  volume.gain.setValueAtTime(0, agora);
  volume.gain.linearRampToValueAtTime(faixa.volume, agora + ENTRADA);
  volume.connect(destino);

  const estudio = new Estudio(contexto, volume, faixa.efeitos);
  faixa.iniciar?.(estudio);
  let gravacao: AudioBuffer | undefined;
  let relogio: ReturnType<typeof setInterval> | undefined;
  let encerrada = false;
  let proxima = 0;
  const agendar = () => {
    if (contexto.currentTime < proxima - ANTECEDENCIA) return;
    faixa.agendar(estudio, proxima, gravacao);
    proxima += faixa.duracao;
  };
  const comecar = () => {
    if (encerrada) return;
    proxima = contexto.currentTime + 0.2;
    agendar();
    // O relógio do áudio para junto com a música; por isso confere de tempos em tempos.
    relogio = setInterval(agendar, 1000);
  };

  if (faixa.gravacao) {
    void carregarGravacao(contexto, faixa.gravacao)
      .then((carregada) => (gravacao = carregada))
      .then(comecar);
  } else {
    comecar();
  }

  return () => {
    encerrada = true;
    clearInterval(relogio);
    const fim = contexto.currentTime + SAIDA;
    volume.gain.cancelScheduledValues(contexto.currentTime);
    volume.gain.setTargetAtTime(0, contexto.currentTime, SAIDA / 4);
    estudio.encerrar(fim);
    setTimeout(() => volume.disconnect(), (SAIDA + 5) * 1000);
  };
}

const gravacoes = new Map<string, AudioBuffer>();

/** Sem internet ou com erro, devolve undefined, e a faixa segue só com os sons gerados. */
async function carregarGravacao(contexto: BaseAudioContext, endereco: string) {
  const pronta = gravacoes.get(endereco);
  if (pronta) return pronta;
  try {
    const resposta = await fetch(endereco);
    const gravacao = await contexto.decodeAudioData(await resposta.arrayBuffer());
    gravacoes.set(endereco, gravacao);
    return gravacao;
  } catch {
    return undefined;
  }
}
