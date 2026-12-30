import { useEffect, useState } from 'preact/hooks';
import { efeitoDoToque } from './efeitos';
import type { Faixa } from './estudio';
import {
  definirMudo,
  definirMusicaBaixa,
  pausarSom,
  retomarSom,
  somLiberado,
  tocarEfeito,
  tocarMusica,
} from './mesa';

/** Música de fundo e sons dos botões. Para tudo com o app escondido. */
export function useMusica(faixa: Faixa) {
  const [ligada, setLigada] = useState(true);

  useEffect(() => definirMudo(!ligada), [ligada]);

  useEffect(() => {
    if (!ligada || !('AudioContext' in window)) return;
    const aoTocarNaTela = ({ target }: Event) => {
      // Também retoma o som quando o iPhone o interrompe.
      tocarMusica(faixa);
      const efeito = target instanceof Element && efeitoDoToque(target);
      if (efeito) tocarEfeito(efeito);
    };
    const aoMudarVisibilidade = () => (document.hidden ? pausarSom() : retomarSom());
    if (somLiberado()) tocarMusica(faixa);
    // Na captura, o botão ainda está na tela e com o estado de antes do toque.
    document.addEventListener('click', aoTocarNaTela, true);
    document.addEventListener('visibilitychange', aoMudarVisibilidade);
    return () => {
      document.removeEventListener('click', aoTocarNaTela, true);
      document.removeEventListener('visibilitychange', aoMudarVisibilidade);
    };
  }, [ligada, faixa]);

  return { ligada, alternar: () => setLigada((atual) => !atual) };
}

/** Abaixa a música enquanto o grupo joga ou lê. */
export function useMusicaBaixa(ativa: boolean) {
  useEffect(() => {
    if (!ativa) return;
    definirMusicaBaixa(true);
    return () => definirMusicaBaixa(false);
  }, [ativa]);
}
