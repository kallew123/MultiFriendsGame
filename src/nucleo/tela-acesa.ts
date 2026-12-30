import { useEffect } from 'preact/hooks';

/** Pede ao navegador para não apagar a tela. Sem HTTPS ou suporte, não faz nada. */
export function useTelaAcesa() {
  useEffect(() => {
    let montado = true;
    let trava: WakeLockSentinel | undefined;

    async function pedir() {
      if (document.visibilityState !== 'visible') return;
      try {
        const nova = await navigator.wakeLock?.request('screen');
        if (montado) trava = nova;
        else await nova?.release();
      } catch {
        // Recusado (ex.: bateria fraca): o jogo segue, só a tela pode apagar.
      }
    }

    // O navegador solta a trava quando o app sai da tela; é preciso pedir de novo na volta.
    void pedir();
    document.addEventListener('visibilitychange', pedir);
    return () => {
      montado = false;
      document.removeEventListener('visibilitychange', pedir);
      void trava?.release();
    };
  }, []);
}
