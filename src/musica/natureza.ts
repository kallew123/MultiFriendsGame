import passaros from '../sons/passaros.mp3';
import type { Estudio, Faixa } from './estudio';

/** Segundos em que o fim da gravação se mistura ao recomeço. */
const EMENDA = 2;
const DURACAO_GRAVACAO = 38;

/** Manhã no mato: gravação real de pássaros, com riacho e vento suaves ao fundo. Histórias. */
export const NATUREZA: Faixa = {
  duracao: DURACAO_GRAVACAO - EMENDA,
  volume: 1,
  efeitos: { corte: 9000, eco: 0.5, vibrato: { velocidade: 1, desvio: 0 } },
  gravacao: passaros,
  iniciar(estudio) {
    ligarRuido(estudio, { frequencia: 1100, volume: 0.03, ritmo: 0.4 });
    ligarRuido(estudio, { frequencia: 420, volume: 0.06, ritmo: 0.09 });
  },
  agendar(estudio, inicio, gravacao) {
    if (gravacao) estudio.tocarGravacao(gravacao, inicio, EMENDA);
  },
};

/** Ruído suave cujo volume vai e vem. */
function ligarRuido(estudio: Estudio, opcoes: { frequencia: number; volume: number; ritmo: number }) {
  const volume = estudio.criarVolume(opcoes.volume);
  const variacao = estudio.criarVolume(opcoes.volume * 0.5);
  estudio.continuo('sine', opcoes.ritmo).connect(variacao).connect(volume.gain);
  estudio
    .chiadoContinuo()
    .connect(estudio.criarFiltro('bandpass', opcoes.frequencia))
    .connect(volume)
    .connect(estudio.saida);
}
