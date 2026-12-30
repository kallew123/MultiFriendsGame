import { useEffect, useState } from 'preact/hooks';
import type { Faixa } from './estudio';
import { tocarFaixa } from './tocar';

let contexto: AudioContext | undefined;
let tocando: { faixa: Faixa; encerrar: () => void } | undefined;

function trocarPara(faixa: Faixa) {
  contexto ??= new AudioContext();
  if (tocando?.faixa !== faixa) {
    tocando?.encerrar();
    tocando = { faixa, encerrar: tocarFaixa(contexto, faixa, contexto.destination) };
  }
  if (!document.hidden) void contexto.resume();
}

/** Música de fundo: começa no primeiro toque (exigência dos navegadores) e para com o app escondido. */
export function useMusica(faixa: Faixa) {
  const [ligada, setLigada] = useState(true);

  useEffect(() => {
    if (!('AudioContext' in window)) return;
    if (!ligada) {
      void contexto?.suspend();
      return;
    }
    const tocar = () => trocarPara(faixa);
    const aoMudarVisibilidade = () => {
      if (document.hidden) void contexto?.suspend();
      else void contexto?.resume();
    };
    if (contexto) tocar();
    // Continua ouvindo: o iPhone pode interromper o som, e o próximo toque o retoma.
    document.addEventListener('click', tocar);
    document.addEventListener('visibilitychange', aoMudarVisibilidade);
    return () => {
      document.removeEventListener('click', tocar);
      document.removeEventListener('visibilitychange', aoMudarVisibilidade);
    };
  }, [ligada, faixa]);

  return { ligada, alternar: () => setLigada((atual) => !atual) };
}
