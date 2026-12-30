import { Fichas } from '../../componentes/opcoes';
import type { VotoEmInocente } from './comum';

const OPCOES: readonly { valor: VotoEmInocente; nome: string }[] = [
  { valor: 'continua', nome: 'O jogo continua' },
  { valor: 'assassinoVence', nome: 'Assassino vence' },
];

interface Props {
  valor: VotoEmInocente;
  aoMudar: (valor: VotoEmInocente) => void;
}

export function OpcaoVotoEmInocente({ valor, aoMudar }: Props) {
  return (
    <Fichas titulo="Se votarem em um inocente" opcoes={OPCOES} selecionadas={[valor]} aoTocar={aoMudar} />
  );
}
