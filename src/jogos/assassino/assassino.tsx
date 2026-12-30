import { Fichas } from '../../componentes/opcoes';
import { useSessao } from '../../nucleo/sessao';
import type { PropsJogo } from '../lista';
import { CidadeDorme } from './cidade-dorme/cidade-dorme';
import { Piscadinha } from './piscadinha/piscadinha';

type Modo = 'piscadinha' | 'cidadeDorme';

const MODOS: readonly { valor: Modo; nome: string }[] = [
  { valor: 'piscadinha', nome: 'Piscadinha' },
  { valor: 'cidadeDorme', nome: 'Cidade dorme' },
];

export function Assassino({ jogadores }: PropsJogo) {
  const [modo, setModo] = useSessao<Modo>('assassino.modo', 'piscadinha');
  const seletor = <Fichas titulo="Modo" opcoes={MODOS} selecionadas={[modo]} aoTocar={setModo} />;

  const Tela = modo === 'piscadinha' ? Piscadinha : CidadeDorme;
  return <Tela jogadores={jogadores} seletorDeModo={seletor} />;
}
