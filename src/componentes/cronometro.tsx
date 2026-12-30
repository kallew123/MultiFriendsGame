import { useEffect, useRef, useState } from 'preact/hooks';
import { tocarEfeito } from '../musica/mesa';
import { useTelaAcesa } from '../nucleo/tela-acesa';

const INTERVALO_MS = 250;

interface Props {
  segundos: number;
  pausado?: boolean;
  aoAcabar?: () => void;
}

function formatar(milissegundos: number): string {
  const total = Math.ceil(milissegundos / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** Contagem regressiva pelo relógio, para não atrasar. Para reiniciar, troque a `key`. */
export function Cronometro({ segundos, pausado = false, aoAcabar }: Props) {
  const [restante, setRestante] = useState(segundos * 1000);
  const aoAcabarAtual = useRef(aoAcabar);
  aoAcabarAtual.current = aoAcabar;
  const acabou = restante === 0;
  useTelaAcesa();

  useEffect(() => {
    if (pausado || acabou) return;
    const fim = Date.now() + restante;
    const intervalo = setInterval(() => {
      const falta = Math.max(0, fim - Date.now());
      setRestante(falta);
      if (falta > 0) return;
      clearInterval(intervalo);
      tocarEfeito('tempo');
      aoAcabarAtual.current?.();
    }, INTERVALO_MS);
    return () => clearInterval(intervalo);
  }, [pausado, acabou]);

  return (
    <p class="cronometro" role="timer">
      {acabou ? 'Tempo esgotado!' : formatar(restante)}
    </p>
  );
}
