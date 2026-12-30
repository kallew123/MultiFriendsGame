import { type Faixa, hz } from './estudio';

const TEMPO = 60 / 116;
/** Baixo andando, uma nota por tempo; 12 compassos de blues em Dó menor. */
const BAIXO = [
  48, 51, 55, 57, 58, 57, 55, 51, 48, 50, 51, 52, 55, 54, 53, 49,
  53, 56, 60, 62, 63, 62, 60, 56, 48, 51, 55, 57, 58, 55, 51, 50,
  44, 48, 51, 54, 43, 47, 50, 53, 48, 55, 54, 53, 50, 47, 43, 47,
];
/** Vibrafone no contratempo, um acorde por compasso. */
const ACORDES = [
  [63, 69], [63, 69], [63, 69], [63, 69],
  [62, 68], [62, 68], [63, 69], [63, 69],
  [60, 66], [59, 65], [63, 69], [59, 65],
];
/** Sax sorrateiro: tempo em que entra, nota e quanto dura. Terço final do tempo = suingue. */
const SAX = [
  [0.67, 72, 0.3], [1, 75, 0.6], [1.67, 74, 0.3], [2, 72, 0.4], [2.67, 70, 0.3], [3, 67, 1.4],
  [5.67, 67, 0.3], [6, 69, 0.4], [6.67, 70, 0.3], [7, 67, 0.7],
  [8.67, 72, 0.3], [9, 75, 0.6], [9.67, 74, 0.3], [10, 72, 0.4], [10.67, 75, 0.3], [11, 78, 1.6],
  [13, 77, 0.6], [13.67, 75, 0.3], [14, 72, 1],
  [16.67, 77, 0.3], [17, 80, 0.6], [17.67, 79, 0.3], [18, 77, 0.4], [18.67, 75, 0.3], [19, 72, 1.4],
  [21.67, 72, 0.3], [22, 74, 0.4], [22.67, 75, 0.3], [23, 72, 0.7],
  [25, 67, 0.6], [25.67, 70, 0.3], [26, 72, 2],
  [32, 80, 0.9], [33, 79, 0.9], [34, 78, 0.9], [35, 75, 0.7],
  [36, 77, 0.6], [36.67, 74, 0.3], [37, 71, 0.6], [37.67, 68, 0.3], [38, 67, 1],
  [40.67, 70, 0.3], [41, 72, 1.8],
] as const;

/** Jazz de detetive na ponta dos pés: baixo andando, estalos de dedo e sax. Mentiroso. */
export const DETETIVE: Faixa = {
  duracao: BAIXO.length * TEMPO,
  volume: 1.15,
  efeitos: { corte: 1300, eco: 0.9, vibrato: { velocidade: 5, desvio: 10 } },
  agendar(estudio, inicio) {
    BAIXO.forEach((nota, tempo) => {
      const quando = inicio + tempo * TEMPO;
      estudio.nota({ onda: 'triangle', frequencia: hz(nota), inicio: quando, duracao: 0.6, volume: 0.28 });
      estudio.batida(quando, 0.12, 0.035, 'highpass', 7000);
      if (tempo % 2 === 0) return;
      estudio.batida(quando, 0.1, 0.35, 'bandpass', 2200); // estalo de dedo
      estudio.batida(quando + 0.67 * TEMPO, 0.08, 0.025, 'highpass', 7000);
    });

    ACORDES.forEach((acorde, i) => {
      for (const nota of acorde) {
        const quando = inicio + (i * 4 + 1.67) * TEMPO;
        estudio.nota({ onda: 'sine', frequencia: hz(nota), inicio: quando, duracao: 1.2, volume: 0.07 });
      }
    });

    for (const [tempo, nota, duracao] of SAX) {
      estudio.nota({
        onda: 'sawtooth',
        frequencia: hz(nota - 12),
        inicio: inicio + tempo * TEMPO,
        duracao: duracao * TEMPO,
        volume: 0.11,
        ataque: 0.03,
        sustentada: true,
        deslizaDe: hz(nota - 13),
      });
    }
  },
};
