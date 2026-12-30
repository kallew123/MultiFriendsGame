import { createContext } from 'preact';
import { useContext, useState } from 'preact/hooks';

/** Valores que sobrevivem à troca de tela, mas não ao fechamento do app. */
export const Sessao = createContext(new Map<string, unknown>());

/** Como useState, mas o valor continua lá quando a tela é reaberta. */
export function useSessao<T>(chave: string, inicial: T): [T, (valor: T) => void] {
  const sessao = useContext(Sessao);
  const [valor, setValor] = useState<T>(() => (sessao.has(chave) ? (sessao.get(chave) as T) : inicial));

  function mudar(novo: T) {
    sessao.set(chave, novo);
    setValor(() => novo);
  }

  return [valor, mudar];
}
