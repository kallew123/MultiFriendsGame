import type { ComponentType } from 'preact';
import type { Arte } from '../componentes/arte-jogo';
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
    Tela: Historias,
  },
];
