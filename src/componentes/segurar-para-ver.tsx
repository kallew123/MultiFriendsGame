import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';

interface Props {
  children: ComponentChildren;
  aoVer?: () => void;
}

/** Mostra o conteúdo só enquanto o botão está pressionado e o app está em foco. */
export function SegurarParaVer({ children, aoVer }: Props) {
  const [visivel, setVisivel] = useState(false);
  const esconder = () => setVisivel(false);

  useEffect(() => {
    window.addEventListener('blur', esconder);
    document.addEventListener('visibilitychange', esconder);
    return () => {
      window.removeEventListener('blur', esconder);
      document.removeEventListener('visibilitychange', esconder);
    };
  }, []);

  function mostrar() {
    setVisivel(true);
    aoVer?.();
  }

  return (
    <>
      <div class="segredo">{visivel ? children : <span aria-hidden="true">🔒</span>}</div>
      <button
        type="button"
        class="principal segurar"
        data-sem-som
        onPointerDown={mostrar}
        onPointerUp={esconder}
        onPointerCancel={esconder}
        onPointerLeave={esconder}
        onContextMenu={(evento) => evento.preventDefault()}
      >
        Segure para ver
      </button>
    </>
  );
}
