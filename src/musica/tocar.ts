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
  let proxima = agora + 0.2;
  const agendar = () => {
    if (contexto.currentTime < proxima - ANTECEDENCIA) return;
    faixa.agendar(estudio, proxima);
    proxima += faixa.duracao;
  };
  agendar();
  // O relógio do áudio para junto com a música; por isso confere de tempos em tempos.
  const relogio = setInterval(agendar, 1000);

  return () => {
    clearInterval(relogio);
    const fim = contexto.currentTime + SAIDA;
    volume.gain.cancelScheduledValues(contexto.currentTime);
    volume.gain.setTargetAtTime(0, contexto.currentTime, SAIDA / 4);
    estudio.encerrar(fim);
    setTimeout(() => volume.disconnect(), (SAIDA + 5) * 1000);
  };
}
