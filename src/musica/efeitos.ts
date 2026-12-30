import { type Estudio, hz } from './estudio';

export type Efeito = 'toque' | 'marcar' | 'desmarcar' | 'confirmar' | 'abrir' | 'voltar' | 'tempo';

/** Cada nota: atraso em segundos, nota e duração. */
type Variacao = readonly (readonly [atraso: number, nota: number, duracao: number])[];

/** Variações de cada efeito, para não cansar. As notas combinam entre si em qualquer ordem. */
const VARIACOES: Record<Efeito, readonly Variacao[]> = {
  toque: [[[0, 79, 0.12]], [[0, 76, 0.12]], [[0, 81, 0.12]], [[0, 74, 0.14]]],
  marcar: [
    [[0, 76, 0.1], [0.06, 83, 0.18]],
    [[0, 74, 0.1], [0.06, 81, 0.18]],
    [[0, 79, 0.1], [0.06, 84, 0.18]],
    [[0, 72, 0.1], [0.05, 76, 0.1], [0.1, 81, 0.18]],
  ],
  desmarcar: [
    [[0, 79, 0.1], [0.06, 72, 0.18]],
    [[0, 76, 0.1], [0.06, 69, 0.18]],
    [[0, 81, 0.1], [0.06, 74, 0.18]],
    [[0, 79, 0.1], [0.05, 76, 0.1], [0.1, 71, 0.18]],
  ],
  confirmar: [
    [[0, 72, 0.15], [0.07, 76, 0.15], [0.14, 79, 0.15], [0.21, 84, 0.4]],
    [[0, 69, 0.15], [0.07, 72, 0.15], [0.14, 76, 0.15], [0.21, 81, 0.4]],
    [[0, 79, 0.15], [0.08, 76, 0.15], [0.16, 84, 0.45]],
    [[0, 74, 0.15], [0.07, 79, 0.15], [0.14, 81, 0.15], [0.21, 86, 0.4]],
  ],
  abrir: [
    [[0.1, 67, 0.2], [0.18, 74, 0.2], [0.26, 79, 0.5]],
    [[0.1, 64, 0.2], [0.18, 71, 0.2], [0.26, 76, 0.5]],
    [[0.1, 69, 0.2], [0.18, 76, 0.2], [0.26, 81, 0.5]],
  ],
  voltar: [
    [[0, 76, 0.12], [0.08, 69, 0.25]],
    [[0, 79, 0.12], [0.08, 72, 0.25]],
    [[0, 74, 0.12], [0.08, 67, 0.25]],
  ],
  tempo: [[[0, 81, 0.5], [0.3, 81, 0.5], [0.6, 88, 1.2]]],
};
const VOLUME = 0.09;
const VOLUME_TEMPO = 0.4;

const ultimas = new Map<Efeito, Variacao>();

/** Sorteia uma variação diferente da última que tocou. */
export function sortearVariacao(efeito: Efeito): Variacao {
  const todas = VARIACOES[efeito];
  const novas = todas.filter((variacao) => variacao !== ultimas.get(efeito));
  const variacao = novas[Math.floor(Math.random() * novas.length)] ?? todas[0]!;
  ultimas.set(efeito, variacao);
  return variacao;
}

export function agendarEfeito(estudio: Estudio, efeito: Efeito, inicio: number) {
  const volume = efeito === 'tempo' ? VOLUME_TEMPO : VOLUME;
  for (const [atraso, nota, duracao] of sortearVariacao(efeito)) {
    estudio.nota({ onda: 'triangle', frequencia: hz(nota), inicio: inicio + atraso, duracao, volume });
  }
  // Sopro da cortina abrindo.
  if (efeito === 'abrir') estudio.batida(inicio, 0.6, 0.08, 'bandpass', 1400);
}

/** Som de cada controle, ou null se ele deve ficar mudo. */
export function efeitoDoToque(alvo: Element): Efeito | null {
  const controle = alvo.closest('button, input[type="checkbox"]');
  if (!controle || controle.closest('.som, [data-sem-som]')) return null;
  if (controle instanceof HTMLInputElement) return controle.checked ? 'marcar' : 'desmarcar';
  if (controle.matches('.arte-botao')) return 'abrir';
  if (controle.matches('.voltar')) return 'voltar';
  // O botão ainda mostra o estado de antes do toque.
  const marcado = controle.getAttribute('aria-pressed');
  if (marcado) return marcado === 'true' ? 'desmarcar' : 'marcar';
  return controle.matches('.principal') ? 'confirmar' : 'toque';
}
