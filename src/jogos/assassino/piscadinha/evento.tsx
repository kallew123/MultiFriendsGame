import type { Evento } from './regras';

function descrever(evento: Evento): string {
  if (evento.tipo === 'empate') return 'Ninguém saiu na votação.';
  const { alvo, acertou } = evento;
  if (evento.tipo === 'voto') {
    return `${alvo} saiu na votação e ${acertou ? 'era assassino' : 'não era assassino'}.`;
  }
  return acertou
    ? `${evento.autor} prendeu ${alvo}, que era assassino.`
    : `${evento.autor} prendeu ${alvo}, que era inocente. Os dois saem.`;
}

export function TextoEvento({ evento }: { evento: Evento }) {
  return <p role="status">{descrever(evento)}</p>;
}
