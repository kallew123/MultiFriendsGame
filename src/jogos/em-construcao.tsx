import { useState } from 'preact/hooks';
import { PassarCelular } from '../componentes/passar-celular';
import type { PropsJogo } from './lista';

/** Demonstração provisória da passagem do celular; cada jogo a substitui no seu passo. */
export function EmConstrucao({ jogadores }: PropsJogo) {
  const [terminou, setTerminou] = useState(false);

  if (jogadores.length === 0) return <p>Em construção. Cadastre jogadores para testar a passagem.</p>;
  if (terminou) return <p>Em construção. Todos já viram o segredo de teste.</p>;

  return (
    <PassarCelular
      jogadores={jogadores}
      segredoDe={(jogador) => `Segredo de teste de ${jogador}`}
      aoTerminar={() => setTerminou(true)}
    />
  );
}
