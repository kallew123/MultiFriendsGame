/** Desenho que flutua sobre a barra. Medidas em % da barra. */
export interface Peca {
  imagem: string;
  esquerda: number;
  topo: number;
  largura: number;
}

export interface Arte {
  /** Nome do jogo desenhado, em branco. */
  texto: string;
  larguraTexto: number;
  pecas: readonly Peca[];
}

interface Props {
  arte: Arte;
  nome: string;
  id: string;
}

/** Barra com o nome do jogo e os desenhos flutuando: botão no menu e título na tela do jogo. */
export function ArteJogo({ arte, nome, id }: Props) {
  return (
    <span class={`arte arte-${id}`}>
      <img src={arte.texto} alt={nome} style={{ width: `${arte.larguraTexto}%` }} />
      {arte.pecas.map(({ imagem, esquerda, topo, largura }) => (
        <img
          key={imagem}
          class="peca"
          src={imagem}
          alt=""
          style={{ left: `${esquerda}%`, top: `${topo}%`, width: `${largura}%` }}
        />
      ))}
    </span>
  );
}
