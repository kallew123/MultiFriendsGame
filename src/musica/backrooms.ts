import { type Faixa, hz } from './estudio';

/** Acordes lentos: Fá7M, Mi m7, Ré m9 e Dó7M. */
const ACORDES = [
  [53, 57, 60, 64],
  [52, 55, 59, 62],
  [50, 53, 57, 64],
  [48, 55, 59, 64],
];
const DURACAO_ACORDE = 8;
/** Notas soltas de piano: segundo dentro da volta e nota. */
const MELODIA = [
  [1.5, 76], [3.2, 72], [5.9, 69],
  [9.4, 71], [12.6, 74],
  [17.1, 76], [18.4, 74], [21.7, 69],
  [25.3, 67], [27.9, 71],
] as const;

/** Sala vazia: zumbido de lâmpada, acordes longos e piano de fita velha. Menu e Histórias. */
export const BACKROOMS: Faixa = {
  duracao: ACORDES.length * DURACAO_ACORDE,
  volume: 1,
  efeitos: { corte: 900, eco: 4, vibrato: { velocidade: 0.25, desvio: 14 } },
  iniciar(estudio) {
    estudio
      .continuo('sawtooth', 120)
      .connect(estudio.criarFiltro('lowpass', 1200))
      .connect(estudio.criarVolume(0.012))
      .connect(estudio.saida);
    estudio
      .chiadoContinuo()
      .connect(estudio.criarFiltro('lowpass', 600))
      .connect(estudio.criarVolume(0.012))
      .connect(estudio.saida);
  },
  agendar(estudio, inicio) {
    ACORDES.forEach((acorde, i) => {
      for (const nota of acorde) {
        estudio.nota({
          onda: 'triangle',
          frequencia: hz(nota),
          inicio: inicio + i * DURACAO_ACORDE,
          duracao: DURACAO_ACORDE + 5,
          volume: 0.07,
          ataque: 3,
        });
      }
    });
    for (const [momento, nota] of MELODIA) {
      estudio.nota({ onda: 'sine', frequencia: hz(nota), inicio: inicio + momento, duracao: 5, volume: 0.12 });
    }
  },
};
