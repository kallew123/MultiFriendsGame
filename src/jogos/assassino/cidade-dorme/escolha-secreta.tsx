import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { Fichas } from '../../../componentes/opcoes';
import { PassarCelular } from '../../../componentes/passar-celular';
import type { Escolhas } from './regras';

/** Nome de jogador nunca é vazio, então não há conflito. */
const NINGUEM = '';

interface Props {
  titulo: string;
  nomes: readonly string[];
  segredoDe?: (jogador: string) => ComponentChildren;
  podeEscolher: (jogador: string, alvo: string | null) => boolean;
  aoTerminar: (escolhas: Escolhas) => void;
}

/** Passa o celular e cada um escolhe uma pessoa. A tela é igual para todos os papéis. */
export function EscolhaSecreta({ titulo, nomes, segredoDe, podeEscolher, aoTerminar }: Props) {
  const [escolhas, setEscolhas] = useState<Escolhas>(new Map());
  const alvos = [...nomes, null];

  function selecionada(jogador: string): string[] {
    const escolha = escolhas.get(jogador);
    return escolha === undefined ? [] : [escolha ?? NINGUEM];
  }

  return (
    <PassarCelular
      jogadores={nomes}
      segredoDe={segredoDe}
      acaoDe={(jogador) => (
        <Fichas
          titulo={titulo}
          opcoes={alvos.map((alvo) => ({
            valor: alvo ?? NINGUEM,
            nome: alvo ?? 'Ninguém',
            indisponivel: !podeEscolher(jogador, alvo),
          }))}
          selecionadas={selecionada(jogador)}
          aoTocar={(valor) => setEscolhas(new Map(escolhas).set(jogador, valor === NINGUEM ? null : valor))}
        />
      )}
      terminouAcao={(jogador) => escolhas.has(jogador)}
      aoTerminar={() => aoTerminar(escolhas)}
    />
  );
}
