/** Fundo desenhado de um jogo, com título, cortinas e olhos que se mexem. */
export interface DadosCenario {
  fundo: string;
  cortinas: readonly [esquerda: string, direita: string];
  /** Os mesmos olhos virados para cada lado. Medidas em % do fundo. */
  olhos: { imagens: readonly [string, string]; esquerda: number; topo: number; largura: number };
}

export function Cenario({ fundo, cortinas, olhos }: DadosCenario) {
  const { imagens, esquerda, topo, largura } = olhos;
  return (
    <div class="cenario" aria-hidden="true">
      <div class="cenario-imagem">
        <img class="cenario-fundo" src={fundo} alt="" />
        <Cortinas imagens={cortinas} />
        {imagens.map((imagem) => (
          <img
            key={imagem}
            class="olhos"
            src={imagem}
            alt=""
            style={{ left: `${esquerda}%`, top: `${topo}%`, width: `${largura}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export function Cortinas({ imagens: [esquerda, direita] }: { imagens: DadosCenario['cortinas'] }) {
  return (
    <>
      <img class="cortina" src={esquerda} alt="" />
      <img class="cortina direita" src={direita} alt="" />
    </>
  );
}
