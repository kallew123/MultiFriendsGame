import { useState } from 'preact/hooks';
import { Fichas } from '../../componentes/opcoes';
import { useMusicaBaixa } from '../../musica/use-musica';
import { HISTORIAS } from './conteudo';
import { type Dificuldade, filtrarPorDificuldade, type Historia, NOME_DIFICULDADE } from './regras';

const FILTROS: readonly { valor: Dificuldade | 'todas'; nome: string }[] = [
  { valor: 'todas', nome: 'Todas' },
  { valor: 'facil', nome: NOME_DIFICULDADE.facil },
  { valor: 'medio', nome: NOME_DIFICULDADE.medio },
  { valor: 'dificil', nome: NOME_DIFICULDADE.dificil },
  { valor: 'impossivel', nome: NOME_DIFICULDADE.impossivel },
];

export function Historias() {
  const [filtro, setFiltro] = useState<Dificuldade | 'todas'>('todas');
  const [aberta, setAberta] = useState<Historia | null>(null);

  if (aberta) return <HistoriaAberta historia={aberta} aoFechar={() => setAberta(null)} />;

  return (
    <>
      <Fichas titulo="Dificuldade" opcoes={FILTROS} selecionadas={[filtro]} aoTocar={setFiltro} />
      <ul class="menu">
        {filtrarPorDificuldade(HISTORIAS, filtro === 'todas' ? null : filtro).map((historia) => (
          <li key={historia.titulo}>
            <button type="button" class="cartao" onClick={() => setAberta(historia)}>
              <span>
                <strong>{historia.titulo}</strong>
                <small>{NOME_DIFICULDADE[historia.dificuldade]}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function HistoriaAberta({ historia, aoFechar }: { historia: Historia; aoFechar: () => void }) {
  const [mostrarSolucao, setMostrarSolucao] = useState(false);
  useMusicaBaixa(true);

  return (
    <article class="historia">
      <h2>{historia.titulo}</h2>
      <small>{NOME_DIFICULDADE[historia.dificuldade]}</small>
      <p>{historia.enigma}</p>
      <button
        type="button"
        class="principal largo"
        aria-expanded={mostrarSolucao}
        onClick={() => setMostrarSolucao(!mostrarSolucao)}
      >
        {mostrarSolucao ? 'Esconder solução' : 'Ver solução'}
      </button>
      {mostrarSolucao && <p class="solucao">{historia.solucao}</p>}
      <button type="button" class="largo" onClick={aoFechar}>
        Outras histórias
      </button>
    </article>
  );
}
