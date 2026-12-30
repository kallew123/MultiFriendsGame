import { agendarEfeito, type Efeito } from './efeitos';
import { Estudio, type Faixa } from './estudio';
import { tocarFaixa } from './tocar';

/** Quanto da música sobra enquanto o grupo joga ou lê. */
const VOLUME_BAIXO = 0.22;

interface Mesa {
  contexto: AudioContext;
  volumeMusica: GainNode;
  efeitos: Estudio;
}

let mesa: Mesa | undefined;
let tocando: { faixa: Faixa; encerrar: () => void } | undefined;
let mudo = false;
let baixa = false;

function montarMesa(): Mesa {
  const contexto = new AudioContext();
  const volumeMusica = contexto.createGain();
  volumeMusica.gain.value = baixa ? VOLUME_BAIXO : 1;
  volumeMusica.connect(contexto.destination);
  const efeitos = new Estudio(contexto, contexto.destination, {
    corte: 5000,
    eco: 0.3,
    vibrato: { velocidade: 5, desvio: 0 },
  });
  return { contexto, volumeMusica, efeitos };
}

/** Os navegadores só deixam o som começar depois de um toque na tela. */
export const somLiberado = () => mesa !== undefined;

export function tocarMusica(faixa: Faixa) {
  mesa ??= montarMesa();
  if (tocando?.faixa !== faixa) {
    tocando?.encerrar();
    tocando = { faixa, encerrar: tocarFaixa(mesa.contexto, faixa, mesa.volumeMusica) };
  }
  retomarSom();
}

export function tocarEfeito(efeito: Efeito) {
  if (mudo || !mesa) return;
  agendarEfeito(mesa.efeitos, efeito, mesa.contexto.currentTime + 0.01);
}

export function definirMudo(valor: boolean) {
  mudo = valor;
  if (mudo) pausarSom();
  else retomarSom();
}

export function pausarSom() {
  void mesa?.contexto.suspend();
}

export function retomarSom() {
  if (!mudo && !document.hidden) void mesa?.contexto.resume();
}

export function definirMusicaBaixa(valor: boolean) {
  baixa = valor;
  mesa?.volumeMusica.gain.setTargetAtTime(baixa ? VOLUME_BAIXO : 1, mesa.contexto.currentTime, 0.4);
}
