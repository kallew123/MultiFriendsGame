import type { ComponentType } from 'preact';
import arteAssassino from '../imagens/assassino.webp';
import arteHistorias from '../imagens/historias.webp';
import arteMentiroso from '../imagens/mentiroso.webp';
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
  /** Desenho com o nome do jogo: botão no menu e título na tela do jogo. */
  arte: string;
  Tela: ComponentType<PropsJogo>;
}

/** Jogos do menu. Para incluir outro, basta acrescentar um item. */
export const JOGOS: readonly Jogo[] = [
  {
    id: 'impostor',
    nome: 'O Mentiroso',
    arte: arteMentiroso,
    Tela: Impostor,
  },
  {
    id: 'assassino',
    nome: 'O Assassino',
    arte: arteAssassino,
    Tela: Assassino,
  },
  {
    id: 'historias',
    nome: 'As Histórias',
    arte: arteHistorias,
    Tela: Historias,
  },
];
