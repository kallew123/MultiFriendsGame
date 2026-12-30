import { useEffect, useState } from 'preact/hooks';

/** Acordes lentos, em Hz: Fá7M, Mi m7, Ré m9 e Dó7M. */
const ACORDES = [
  [174.61, 220, 261.63, 329.63],
  [164.81, 196, 246.94, 293.66],
  [146.83, 174.61, 220, 329.63],
  [130.81, 196, 246.94, 329.63],
] as const;
/** Notas soltas de piano: segundo dentro da volta e frequência. */
const MELODIA = [
  [1.5, 659.26], [3.2, 523.25], [5.9, 440],
  [9.4, 493.88], [12.6, 587.33],
  [17.1, 659.26], [18.4, 587.33], [21.7, 440],
  [25.3, 392], [27.9, 493.88],
] as const;
const DURACAO_ACORDE = 8;
export const DURACAO_VOLTA = ACORDES.length * DURACAO_ACORDE;
const VOLUME = 1;

/** Monta a música ambiente e devolve a função que agenda uma volta dela. */
export function montarMusica(contexto: BaseAudioContext, saida: AudioNode) {
  const sala = contexto.createConvolver();
  sala.buffer = criarRuido(contexto, 4, (progresso) => (1 - progresso) ** 3);
  const abafado = criarFiltro(contexto, 'lowpass', 900);
  abafado.connect(saida);
  abafado.connect(sala).connect(saida);

  // Afinação que oscila devagar, como fita velha.
  const fita = contexto.createOscillator();
  const desvio = contexto.createGain();
  fita.frequency.value = 0.25;
  desvio.gain.value = 14;
  fita.connect(desvio);
  fita.start();

  ligarLampadas(contexto, saida);

  function nota(tipo: OscillatorType, frequencia: number, inicio: number, volume: number, ataque: number, fim: number) {
    const oscilador = contexto.createOscillator();
    const envelope = contexto.createGain();
    oscilador.type = tipo;
    oscilador.frequency.value = frequencia;
    desvio.connect(oscilador.detune);
    envelope.gain.setValueAtTime(0, inicio);
    envelope.gain.linearRampToValueAtTime(volume, inicio + ataque);
    envelope.gain.setTargetAtTime(0, inicio + ataque, (fim - ataque) / 4);
    oscilador.connect(envelope).connect(abafado);
    oscilador.start(inicio);
    oscilador.stop(inicio + fim);
    oscilador.onended = () => desvio.disconnect(oscilador.detune);
  }

  return (inicio: number) => {
    ACORDES.forEach((acorde, i) => {
      for (const frequencia of acorde) {
        nota('triangle', frequencia, inicio + i * DURACAO_ACORDE, 0.07, 3, DURACAO_ACORDE + 5);
      }
    });
    for (const [momento, frequencia] of MELODIA) {
      nota('sine', frequencia, inicio + momento, 0.12, 0.02, 5);
    }
  };
}

/** Zumbido de lâmpada fluorescente e chiado de sala vazia. */
function ligarLampadas(contexto: BaseAudioContext, saida: AudioNode) {
  const zumbido = contexto.createOscillator();
  const volumeZumbido = contexto.createGain();
  zumbido.type = 'sawtooth';
  zumbido.frequency.value = 120;
  volumeZumbido.gain.value = 0.012;
  zumbido.connect(criarFiltro(contexto, 'lowpass', 1200)).connect(volumeZumbido).connect(saida);
  zumbido.start();

  const chiado = contexto.createBufferSource();
  const volumeChiado = contexto.createGain();
  chiado.buffer = criarRuido(contexto, 3, () => 1);
  chiado.loop = true;
  volumeChiado.gain.value = 0.012;
  chiado.connect(criarFiltro(contexto, 'lowpass', 600)).connect(volumeChiado).connect(saida);
  chiado.start();
}

function criarFiltro(contexto: BaseAudioContext, tipo: BiquadFilterType, frequencia: number) {
  const filtro = contexto.createBiquadFilter();
  filtro.type = tipo;
  filtro.frequency.value = frequencia;
  return filtro;
}

function criarRuido(contexto: BaseAudioContext, segundos: number, volume: (progresso: number) => number) {
  const total = Math.floor(segundos * contexto.sampleRate);
  const ruido = contexto.createBuffer(1, total, contexto.sampleRate);
  const amostras = ruido.getChannelData(0);
  for (let i = 0; i < total; i++) amostras[i] = (Math.random() * 2 - 1) * volume(i / total);
  return ruido;
}

function iniciarMusica(): AudioContext {
  const contexto = new AudioContext();
  const volume = contexto.createGain();
  volume.gain.setValueAtTime(0, 0);
  volume.gain.linearRampToValueAtTime(VOLUME, 4);
  volume.connect(contexto.destination);

  const agendarVolta = montarMusica(contexto, volume);
  let proxima = contexto.currentTime + 0.2;
  // O relógio do áudio para junto com a música; por isso confere de tempos em tempos.
  const agendar = () => {
    if (contexto.currentTime < proxima - 5) return;
    agendarVolta(proxima);
    proxima += DURACAO_VOLTA;
  };
  agendar();
  setInterval(agendar, 1000);
  return contexto;
}

let musica: AudioContext | undefined;

/** Música de fundo: começa no primeiro toque (exigência dos navegadores) e para com o app escondido. */
export function useMusica() {
  const [ligada, setLigada] = useState(true);

  useEffect(() => {
    if (!('AudioContext' in window)) return;
    if (!ligada) {
      void musica?.suspend();
      return;
    }
    const tocar = () => {
      musica ??= iniciarMusica();
      if (!document.hidden) void musica.resume();
    };
    const aoMudarVisibilidade = () => {
      if (document.hidden) void musica?.suspend();
      else void musica?.resume();
    };
    if (musica) tocar();
    // Continua ouvindo: o iPhone pode interromper o som, e o próximo toque o retoma.
    document.addEventListener('click', tocar);
    document.addEventListener('visibilitychange', aoMudarVisibilidade);
    return () => {
      document.removeEventListener('click', tocar);
      document.removeEventListener('visibilitychange', aoMudarVisibilidade);
    };
  }, [ligada]);

  return { ligada, alternar: () => setLigada((atual) => !atual) };
}
