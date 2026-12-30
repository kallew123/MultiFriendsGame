import { type Estudio, hz } from './estudio';

export type Efeito = 'toque' | 'marcar' | 'desmarcar' | 'confirmar' | 'abrir' | 'voltar' | 'tempo';

/** Notas de cada efeito: atraso em segundos, nota e duração. */
const NOTAS: Record<Efeito, readonly (readonly [number, number, number])[]> = {
  toque: [[0, 79, 0.12]],
  marcar: [[0, 76, 0.1], [0.06, 83, 0.18]],
  desmarcar: [[0, 79, 0.1], [0.06, 72, 0.18]],
  confirmar: [[0, 72, 0.15], [0.07, 76, 0.15], [0.14, 79, 0.15], [0.21, 84, 0.4]],
  abrir: [[0.1, 67, 0.2], [0.18, 74, 0.2], [0.26, 79, 0.5]],
  voltar: [[0, 76, 0.12], [0.08, 69, 0.25]],
  tempo: [[0, 81, 0.5], [0.3, 81, 0.5], [0.6, 88, 1.2]],
};

export function agendarEfeito(estudio: Estudio, efeito: Efeito, inicio: number) {
  for (const [atraso, nota, duracao] of NOTAS[efeito]) {
    estudio.nota({
      onda: 'triangle',
      frequencia: hz(nota),
      inicio: inicio + atraso,
      duracao,
      volume: efeito === 'tempo' ? 0.4 : 0.16,
    });
  }
  // Sopro da cortina abrindo.
  if (efeito === 'abrir') estudio.batida(inicio, 0.6, 0.12, 'bandpass', 1400);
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
