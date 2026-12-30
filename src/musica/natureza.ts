import { type Estudio, type Faixa } from './estudio';

const DURACAO = 18;
const CANTOS_POR_VOLTA = 11;

/** Cada pio: atraso em segundos, frequência inicial, final e duração. */
type Pio = readonly [atraso: number, de: number, para: number, duracao: number];

const trinado: readonly Pio[] = Array.from({ length: 8 }, (_, i) => [i * 0.085, 3300, 4300, 0.06]);
const PASSAROS: readonly (readonly Pio[])[] = [
  trinado,
  [[0, 2300, 2500, 0.16], [0.24, 3000, 3300, 0.12], [0.42, 2900, 2300, 0.3]],
  [[0, 4800, 3900, 0.08], [0.13, 4600, 3500, 0.09], [0.27, 4300, 3000, 0.16]],
  [[0, 1900, 2050, 0.28], [0.45, 1900, 1700, 0.38]],
  [[0, 3600, 5000, 0.05], [0.16, 3600, 5000, 0.05], [0.5, 3600, 5000, 0.05], [0.66, 3600, 5000, 0.05]],
];

const entre = (minimo: number, maximo: number) => minimo + Math.random() * (maximo - minimo);

function cantar(estudio: Estudio, inicio: number) {
  const passaro = PASSAROS[Math.floor(Math.random() * PASSAROS.length)]!;
  const tom = entre(0.88, 1.12);
  const volume = entre(0.02, 0.1); // perto ou longe
  for (const [atraso, de, para, duracao] of passaro) {
    estudio.nota({
      onda: 'sine',
      frequencia: para * tom,
      deslizaDe: de * tom,
      deslize: duracao,
      inicio: inicio + atraso,
      duracao,
      volume,
      ataque: 0.015,
      sustentada: true,
    });
  }
}

/** Manhã no mato: pássaros sorteados a cada volta, riacho e vento nas folhas. Histórias. */
export const NATUREZA: Faixa = {
  duracao: DURACAO,
  volume: 2.4,
  efeitos: { corte: 9000, eco: 1.6, vibrato: { velocidade: 28, desvio: 25 } },
  iniciar(estudio) {
    ligarRuido(estudio, { frequencia: 1100, volume: 0.05, ritmo: 0.4 });
    ligarRuido(estudio, { frequencia: 420, volume: 0.09, ritmo: 0.09 });
  },
  agendar(estudio, inicio) {
    const intervalo = DURACAO / CANTOS_POR_VOLTA;
    for (let i = 0; i < CANTOS_POR_VOLTA; i++) {
      cantar(estudio, inicio + (i + entre(0, 0.6)) * intervalo);
    }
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
