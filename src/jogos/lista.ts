import type { ComponentType } from 'preact';
import type { Arte } from '../componentes/arte-jogo';
import type { DadosCenario } from '../componentes/cenario';
import cenarioAssassino from '../imagens/cenario-assassino.webp';
import cortinaDireitaAssassino from '../imagens/cortina-assassino-direita.webp';
import cortinaEsquerdaAssassino from '../imagens/cortina-assassino-esquerda.webp';
import olhosAAssassino from '../imagens/olhos-assassino-a.webp';
import olhosBAssassino from '../imagens/olhos-assassino-b.webp';
import cenarioMentiroso from '../imagens/cenario-mentiroso.webp';
import cortinaDireitaMentiroso from '../imagens/cortina-mentiroso-direita.webp';
import cortinaEsquerdaMentiroso from '../imagens/cortina-mentiroso-esquerda.webp';
import olhosAMentiroso from '../imagens/olhos-mentiroso-a.webp';
import olhosBMentiroso from '../imagens/olhos-mentiroso-b.webp';
import faca from '../imagens/faca.webp';
import fantasma from '../imagens/fantasma.webp';
import fantasminha from '../imagens/fantasminha.webp';
import livro from '../imagens/livro.webp';
import mascaras from '../imagens/mascaras.webp';
import rosto from '../imagens/rosto.webp';
import textoAssassino from '../imagens/texto-assassino.webp';
import textoHistorias from '../imagens/texto-historias.webp';
import textoMentiroso from '../imagens/texto-mentiroso.webp';
import xerife from '../imagens/xerife.webp';
import { BACKROOMS } from '../musica/backrooms';
import { DETETIVE } from '../musica/detetive';
import type { Faixa } from '../musica/estudio';
import { HALLOWEEN } from '../musica/halloween';
import { Assassino } from './assassino/assassino';
import { Historias } from './historias/historias';
import { Impostor } from './impostor/impostor';

export interface PropsJogo {
  jogadores: readonly string[];
}

export interface Jogo {
  /** Também escolhe as cores do jogo: classe `tema-<id>` no estilo.css. */
  id: string;
  nome: string;
  arte: Arte;
  /** Sem cenário, a tela do jogo usa só as cores do tema. */
  cenario?: DadosCenario;
  musica: Faixa;
  Tela: ComponentType<PropsJogo>;
}

/** Jogos do menu. Para incluir outro, basta acrescentar um item. */
export const JOGOS: readonly Jogo[] = [
  {
    id: 'impostor',
    nome: 'O Mentiroso',
    arte: {
      texto: textoMentiroso,
      larguraTexto: 57,
      pecas: [
        { imagem: rosto, esquerda: -17, topo: -32, largura: 36 },
        { imagem: mascaras, esquerda: 82, topo: 15, largura: 34 },
      ],
    },
    cenario: {
      fundo: cenarioMentiroso,
      cortinas: [cortinaEsquerdaMentiroso, cortinaDireitaMentiroso],
      olhos: { imagens: [olhosAMentiroso, olhosBMentiroso], esquerda: 35.29, topo: 18.75, largura: 28.64 },
    },
    musica: DETETIVE,
    Tela: Impostor,
  },
  {
    id: 'assassino',
    nome: 'O Assassino',
    arte: {
      texto: textoAssassino,
      larguraTexto: 55.5,
      pecas: [
        { imagem: faca, esquerda: -17, topo: -62, largura: 50 },
        { imagem: xerife, esquerda: 81, topo: -72, largura: 25 },
      ],
    },
    cenario: {
      fundo: cenarioAssassino,
      cortinas: [cortinaEsquerdaAssassino, cortinaDireitaAssassino],
      olhos: { imagens: [olhosAAssassino, olhosBAssassino], esquerda: 36.14, topo: 16.75, largura: 27.72 },
    },
    musica: HALLOWEEN,
    Tela: Assassino,
  },
  {
    id: 'historias',
    nome: 'As Histórias',
    arte: {
      texto: textoHistorias,
      larguraTexto: 55.5,
      pecas: [
        { imagem: livro, esquerda: -18, topo: -62, largura: 39 },
        { imagem: fantasma, esquerda: 79, topo: -48, largura: 34 },
        { imagem: fantasminha, esquerda: 60, topo: 84, largura: 19 },
      ],
    },
    musica: BACKROOMS,
    Tela: Historias,
  },
];
