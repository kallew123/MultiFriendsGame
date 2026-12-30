import type { Evento } from './regras';

function descrever(evento: Evento): string {
  if (evento.tipo === 'empate') return 'Ninguém saiu na votação.';
  return `${evento.alvo} saiu na votação e ${evento.acertou ? 'era assassino' : 'não era assassino'}.`;
}

export function TextoEvento({ evento }: { evento: Evento }) {
  return <p role="status">{descrever(evento)}</p>;
}
