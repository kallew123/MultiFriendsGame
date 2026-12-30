import { type Faixa, hz } from './estudio';

const TEMPO = 60 / 138;
/** Um acorde por compasso de 3 tempos: baixo e as duas notas de cima. */
const COMPASSOS = [
  [38, 57, 65], [38, 57, 65], [43, 58, 62], [38, 57, 65],
  [46, 58, 65], [45, 57, 61], [38, 57, 65], [45, 57, 61],
  [38, 57, 65], [43, 58, 62], [37, 58, 64], [38, 57, 65],
  [46, 58, 65], [43, 58, 62], [45, 57, 61], [38, 57, 65],
] as const;
/** Canto fantasmagórico: nota e tempos que dura. */
const CANTO = [
  [69, 1], [74, 1], [77, 1], [76, 2], [74, 1], [70, 1], [74, 1], [79, 1], [77, 3],
  [77, 1], [74, 1], [70, 1], [73, 2], [76, 1], [74, 3], [73, 1], [69, 2],
  [81, 2], [80, 1], [79, 2], [77, 1], [76, 1], [73, 1], [70, 1], [74, 3],
  [70, 1], [74, 1], [77, 1], [79, 2], [82, 1], [81, 1], [76, 1], [73, 1], [74, 3],
] as const;

/** Valsa assombrada: baixo e cravo marcando 1-2-3, canto de fantasma, sino e vento. Assassino. */
export const HALLOWEEN: Faixa = {
  duracao: COMPASSOS.length * 3 * TEMPO,
  volume: 0.8,
  efeitos: { corte: 2400, eco: 2.5, vibrato: { velocidade: 5.5, desvio: 22 } },
  iniciar(estudio) {
    const vento = estudio.criarFiltro('bandpass', 500);
    const rajada = estudio.criarVolume(250);
    vento.Q.value = 4;
    estudio.continuo('sine', 0.11).connect(rajada).connect(vento.frequency);
    estudio.chiadoContinuo().connect(vento).connect(estudio.criarVolume(0.06)).connect(estudio.saida);
  },
  agendar(estudio, inicio) {
    // Badalada de sino: parciais desafinadas entre si.
    for (const [parcial, volume] of [[1, 0.12], [2.76, 0.06], [5.4, 0.03]] as const) {
      estudio.nota({ onda: 'sine', frequencia: hz(50) * parcial, inicio, duracao: 6, volume });
    }

    COMPASSOS.forEach(([baixo, ...acorde], i) => {
      const compasso = inicio + i * 3 * TEMPO;
      estudio.nota({ onda: 'triangle', frequencia: hz(baixo + 12), inicio: compasso, duracao: 0.9, volume: 0.22 });
      for (const tempo of [1, 2]) {
        for (const nota of acorde) {
          const quando = compasso + tempo * TEMPO;
          estudio.nota({ onda: 'square', frequencia: hz(nota), inicio: quando, duracao: 0.35, volume: 0.04 });
        }
      }
    });

    let quando = inicio;
    let anterior: number | undefined;
    for (const [nota, tempos] of CANTO) {
      const duracao = tempos * TEMPO;
      estudio.nota({
        onda: 'sine',
        frequencia: hz(nota),
        inicio: quando,
        duracao: duracao * 0.92,
        volume: 0.13,
        ataque: 0.06,
        sustentada: true,
        deslizaDe: anterior,
      });
      // Caixinha de música uma oitava acima.
      estudio.nota({ onda: 'triangle', frequencia: hz(nota + 12), inicio: quando, duracao: 0.8, volume: 0.03 });
      quando += duracao;
      anterior = hz(nota);
    }
  },
};
