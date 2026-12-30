interface PropsFichas<T extends string> {
  titulo: string;
  opcoes: readonly { valor: T; nome: string; indisponivel?: boolean }[];
  selecionadas: readonly T[];
  aoTocar: (valor: T) => void;
}

/** Grupo de botões selecionáveis; quem usa decide se a escolha é única ou múltipla. */
export function Fichas<T extends string>({ titulo, opcoes, selecionadas, aoTocar }: PropsFichas<T>) {
  return (
    <fieldset class="fichas">
      <legend>{titulo}</legend>
      {opcoes.map(({ valor, nome, indisponivel }) => (
        <button
          key={valor}
          type="button"
          disabled={indisponivel}
          aria-pressed={selecionadas.includes(valor)}
          onClick={() => aoTocar(valor)}
        >
          {nome}
        </button>
      ))}
    </fieldset>
  );
}

interface PropsInterruptor {
  nome: string;
  ligado: boolean;
  aoMudar: (ligado: boolean) => void;
}

export function Interruptor({ nome, ligado, aoMudar }: PropsInterruptor) {
  return (
    <label class="opcao">
      {nome}
      <input
        type="checkbox"
        checked={ligado}
        onChange={(evento) => aoMudar(evento.currentTarget.checked)}
      />
    </label>
  );
}

interface PropsContador {
  nome: string;
  valor: number;
  minimo: number;
  maximo: number;
  aoMudar: (valor: number) => void;
}

export function Contador({ nome, valor, minimo, maximo, aoMudar }: PropsContador) {
  return (
    <div class="opcao">
      {nome}
      <span class="contador">
        <button
          type="button"
          aria-label={`Diminuir ${nome}`}
          disabled={valor <= minimo}
          onClick={() => aoMudar(valor - 1)}
        >
          −
        </button>
        <output>{valor}</output>
        <button
          type="button"
          aria-label={`Aumentar ${nome}`}
          disabled={valor >= maximo}
          onClick={() => aoMudar(valor + 1)}
        >
          +
        </button>
      </span>
    </div>
  );
}
