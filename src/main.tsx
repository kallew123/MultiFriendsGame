import { render } from 'preact';
import { App } from './app';
import { Sessao } from './nucleo/sessao';
import './estilo.css';

render(
  <Sessao.Provider value={new Map()}>
    <App />
  </Sessao.Provider>,
  document.getElementById('app')!,
);
