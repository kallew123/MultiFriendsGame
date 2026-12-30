import type { ComponentType } from 'preact';
import { Assassino } from './assassino/assassino';
import { Historias } from './historias/historias';
import { Impostor } from './impostor/impostor';

export interface PropsJogo {
  jogadores: readonly string[];
}

export interface Jogo {
  id: string;
  nome: string;
  emoji: string;
  descricao: string;
  Tela: ComponentType<PropsJogo>;
}

/** Jogos do menu. Para incluir outro, basta acrescentar um item. */
export const JOGOS: readonly Jogo[] = [
  {
    id: 'impostor',
    nome: 'Impostor',
    emoji: '🕵️',
    descricao: 'Descubra quem não sabe a palavra.',
    Tela: Impostor,
  },
  {
    id: 'assassino',
    nome: 'Assassino',
    emoji: '🔪',
    descricao: 'Encontre o assassino antes que seja tarde.',
    Tela: Assassino,
  },
  {
    id: 'historias',
    nome: 'Histórias de mistério',
    emoji: '📖',
    descricao: 'Enigmas para o grupo desvendar.',
    Tela: Historias,
  },
];
