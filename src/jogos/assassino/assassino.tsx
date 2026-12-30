import { Fichas } from '../../componentes/opcoes';
import { useSessao } from '../../nucleo/sessao';
import type { PropsJogo } from '../lista';
import { Piscadinha } from './piscadinha/piscadinha';

type Modo = 'piscadinha' | 'cidadeDorme';

const MODOS: readonly { valor: Modo; nome: string }[] = [
  { valor: 'piscadinha', nome: 'Piscadinha' },
  { valor: 'cidadeDorme', nome: 'Cidade dorme' },
];

export function Assassino({ jogadores }: PropsJogo) {
  const [modo, setModo] = useSessao<Modo>('assassino.modo', 'piscadinha');
  const seletor = <Fichas titulo="Modo" opcoes={MODOS} selecionadas={[modo]} aoTocar={setModo} />;

  if (modo === 'piscadinha') return <Piscadinha jogadores={jogadores} seletorDeModo={seletor} />;
  return (
    <>
      {seletor}
      <p>Em construção.</p>
    </>
  );
}
