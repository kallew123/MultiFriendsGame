interface PropsFichas<T extends string> {
  titulo: string;
  opcoes: readonly { valor: T; nome: string }[];
  selecionadas: readonly T[];
  aoTocar: (valor: T) => void;
}

/** Grupo de botões selecionáveis; quem usa decide se a escolha é única ou múltipla. */
export function Fichas<T extends string>({ titulo, opcoes, selecionadas, aoTocar }: PropsFichas<T>) {
  return (
    <fieldset class="fichas">
      <legend>{titulo}</legend>
      {opcoes.map(({ valor, nome }) => (
        <button
          key={valor}
          type="button"
          aria-pressed={selecionadas.includes(valor)}
          onClick={() => aoTocar(valor)}
        >
          {nome}
        </button>
      ))}
    </fieldset>
  );
}
