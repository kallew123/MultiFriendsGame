interface Efeitos {
  /** Frequência acima da qual o som é abafado. */
  corte: number;
  /** Segundos de eco. */
  eco: number;
  /** Balanço da afinação: vezes por segundo e centésimos de semitom. */
  vibrato: { velocidade: number; desvio: number };
}

/** Uma música do app, gerada por código ou a partir de uma gravação. */
export interface Faixa {
  /** Segundos de uma volta. */
  duracao: number;
  volume: number;
  efeitos: Efeitos;
  /** Liga os sons contínuos, como vento e zumbido. */
  iniciar?: (estudio: Estudio) => void;
  /** Endereço do arquivo de som, se a faixa usar um. */
  gravacao?: string;
  /** Agenda uma volta. A gravação falta se a faixa não tem ou se não carregou. */
  agendar: (estudio: Estudio, inicio: number, gravacao?: AudioBuffer) => void;
}

export interface Nota {
  onda: OscillatorType;
  frequencia: number;
  inicio: number;
  duracao: number;
  volume: number;
  ataque?: number;
  /** Mantém o volume até o fim, como um sopro; sem isso, some aos poucos, como um piano. */
  sustentada?: boolean;
  /** Frequência de onde a nota escorrega até a sua. */
  deslizaDe?: number;
}

/** Instrumentos e efeitos de uma faixa, ligados a uma saída de som. */
export class Estudio {
  /** Entrada com som abafado e eco. */
  readonly entrada: BiquadFilterNode;
  private readonly fontes = new Set<AudioScheduledSourceNode>();
  private readonly oscilacao: GainNode;
  private readonly chiado: AudioBuffer;

  constructor(
    readonly contexto: BaseAudioContext,
    readonly saida: AudioNode,
    efeitos: Efeitos,
  ) {
    this.chiado = this.criarRuido(3, () => 1);
    this.entrada = this.criarFiltro('lowpass', efeitos.corte);
    const sala = contexto.createConvolver();
    sala.buffer = this.criarRuido(efeitos.eco, (progresso) => (1 - progresso) ** 3);
    this.entrada.connect(saida);
    this.entrada.connect(sala).connect(saida);

    this.oscilacao = contexto.createGain();
    this.oscilacao.gain.value = efeitos.vibrato.desvio;
    this.continuo('sine', efeitos.vibrato.velocidade).connect(this.oscilacao);
  }

  nota({ onda, frequencia, inicio, duracao, volume, ataque = 0.01, sustentada, deslizaDe }: Nota) {
    const oscilador = this.contexto.createOscillator();
    oscilador.type = onda;
    oscilador.frequency.setValueAtTime(deslizaDe ?? frequencia, inicio);
    if (deslizaDe) oscilador.frequency.exponentialRampToValueAtTime(frequencia, inicio + 0.09);
    this.oscilacao.connect(oscilador.detune);

    const envelope = this.criarVolume(0);
    envelope.gain.setValueAtTime(0, inicio);
    envelope.gain.linearRampToValueAtTime(volume, inicio + ataque);
    const queda = sustentada ? inicio + duracao : inicio + ataque;
    const velocidade = sustentada ? 0.04 : (duracao - ataque) / 4;
    envelope.gain.setTargetAtTime(0, queda, velocidade);

    oscilador.connect(envelope).connect(this.entrada);
    this.ligar(oscilador, inicio, inicio + duracao + (sustentada ? 0.3 : 0));
    oscilador.addEventListener('ended', () => this.oscilacao.disconnect(oscilador.detune));
  }

  /** Golpe curto de ruído: pratos, estalos e vassourinhas. */
  batida(inicio: number, duracao: number, volume: number, filtro: BiquadFilterType, frequencia: number) {
    const fonte = this.contexto.createBufferSource();
    fonte.buffer = this.chiado;
    const envelope = this.criarVolume(0);
    envelope.gain.setValueAtTime(volume, inicio);
    envelope.gain.setTargetAtTime(0, inicio, duracao / 4);
    fonte.connect(this.criarFiltro(filtro, frequencia)).connect(envelope).connect(this.saida);
    this.ligar(fonte, inicio, inicio + duracao);
  }

  /** Toca a gravação inteira, entrando e saindo aos poucos durante a emenda. */
  tocarGravacao(gravacao: AudioBuffer, inicio: number, emenda: number) {
    const fonte = this.contexto.createBufferSource();
    fonte.buffer = gravacao;
    const fim = inicio + gravacao.duration;
    const envelope = this.criarVolume(0);
    envelope.gain.setValueAtTime(0, inicio);
    envelope.gain.linearRampToValueAtTime(1, inicio + emenda);
    envelope.gain.setValueAtTime(1, fim - emenda);
    envelope.gain.linearRampToValueAtTime(0, fim);
    fonte.connect(envelope).connect(this.saida);
    this.ligar(fonte, inicio, fim);
  }

  /** Som que toca até a faixa acabar. */
  continuo(onda: OscillatorType, frequencia: number): OscillatorNode {
    const oscilador = this.contexto.createOscillator();
    oscilador.type = onda;
    oscilador.frequency.value = frequencia;
    this.ligar(oscilador);
    return oscilador;
  }

  chiadoContinuo(): AudioBufferSourceNode {
    const fonte = this.contexto.createBufferSource();
    fonte.buffer = this.chiado;
    fonte.loop = true;
    this.ligar(fonte);
    return fonte;
  }

  criarFiltro(tipo: BiquadFilterType, frequencia: number): BiquadFilterNode {
    const filtro = this.contexto.createBiquadFilter();
    filtro.type = tipo;
    filtro.frequency.value = frequencia;
    return filtro;
  }

  criarVolume(valor: number): GainNode {
    const volume = this.contexto.createGain();
    volume.gain.value = valor;
    return volume;
  }

  /** Para tudo no momento indicado, inclusive as notas já agendadas. */
  encerrar(momento: number) {
    for (const fonte of this.fontes) fonte.stop(momento);
  }

  private ligar(fonte: AudioScheduledSourceNode, inicio?: number, fim?: number) {
    fonte.start(inicio);
    if (fim !== undefined) fonte.stop(fim);
    this.fontes.add(fonte);
    fonte.addEventListener('ended', () => this.fontes.delete(fonte));
  }

  private criarRuido(segundos: number, volume: (progresso: number) => number): AudioBuffer {
    const total = Math.floor(segundos * this.contexto.sampleRate);
    const ruido = this.contexto.createBuffer(1, total, this.contexto.sampleRate);
    const amostras = ruido.getChannelData(0);
    for (let i = 0; i < total; i++) amostras[i] = (Math.random() * 2 - 1) * volume(i / total);
    return ruido;
  }
}

/** Frequência de uma nota numerada no padrão MIDI (69 = Lá de 440 Hz). */
export const hz = (nota: number) => 440 * 2 ** ((nota - 69) / 12);
