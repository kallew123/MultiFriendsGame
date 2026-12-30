import type { Partida } from './regras';
import { contarEvento } from './textos';

export function TextoEvento({ partida }: { partida: Partida }) {
  return (
    <div role="status">
      {contarEvento(partida).map((frase) => (
        <p key={frase}>{frase}</p>
      ))}
    </div>
  );
}
