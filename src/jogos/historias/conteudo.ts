import type { Dificuldade, Historia } from './regras';

type Linha = readonly [titulo: string, enigma: string, solucao: string];

const historias = (dificuldade: Dificuldade, linhas: readonly Linha[]) =>
  linhas.map(([titulo, enigma, solucao]): Historia => ({ titulo, dificuldade, enigma, solucao }));

export const HISTORIAS: readonly Historia[] = [
  ...historias('facil', [
    [
      'Pia vermelha',
      'Rui chegou em casa e viu a pia do banheiro toda manchada de vermelho. Sorriu e disse: “Ficou lindo!”',
      'A esposa tinha acabado de pintar o cabelo de vermelho. A mancha era de tinta.',
    ],
    [
      'Aplausos',
      'Ela errou tudo o que tentou naquela noite, caiu três vezes e foi aplaudida de pé.',
      'Ela é palhaça de circo. Errar e cair fazia parte do número.',
    ],
    [
      'Depois do tiro',
      'Um homem ouviu um tiro e saiu correndo o mais rápido que pôde. Poucos segundos depois, uma multidão gritava o nome dele.',
      'Era o tiro de largada de uma corrida, e ele venceu.',
    ],
    [
      'Faca na mão',
      'A família inteira ficou em volta, em silêncio, vendo a menina de seis anos enfiar a faca. Depois, todos bateram palmas.',
      'Era a festa de aniversário dela. Ela cortou o primeiro pedaço do bolo.',
    ],
    [
      'Casa vazia',
      'Nina voltou do trabalho e não havia mais nada em casa: nem móveis, nem roupas, nem o marido. Ela suspirou aliviada.',
      'Era dia de mudança. O marido já tinha levado tudo para a casa nova, e ela escapou de carregar caixas.',
    ],
    [
      'Carrinho cheio',
      'Bruno encheu o carrinho no mercado e saiu pela porta sem pagar. O segurança viu tudo e ainda o ajudou.',
      'Bruno trabalha no mercado e estava levando as compras de um cliente para a entrega.',
    ],
    [
      'Até o pescoço',
      'Enterraram Paulo até o pescoço e foram tomar sorvete. Ele achou graça.',
      'Paulo estava na praia, e os filhos o cobriram de areia por brincadeira.',
    ],
    [
      'Sono pesado',
      'O motorista dormiu ao volante por três horas, com a família toda no carro. Ninguém se machucou.',
      'O carro estava parado na fila da balsa, desligado, esperando a travessia.',
    ],
    [
      'Morte marcada',
      'Carlos foi assassinado na quinta-feira, diante de trezentas pessoas. Na sexta, foi assassinado de novo.',
      'Carlos é ator de teatro, e o personagem dele morre em toda apresentação.',
    ],
    [
      'Gritos no escuro',
      'Vinte pessoas gritaram de pavor no escuro, perseguidas por um homem com uma serra. Quando saíram, metade quis voltar.',
      'Era uma casa do terror de parque de diversões. O homem da serra era funcionário.',
    ],
    [
      'Crime quase perfeito',
      'O ladrão usou máscara e luvas, desligou as câmeras e não disse uma palavra. Uma hora depois, a polícia bateu à porta dele.',
      'Ele foi direto do trabalho e esqueceu de tirar o crachá, com nome e foto.',
    ],
    [
      'O cachorro sabia',
      'A tarde toda, o cachorro latiu para o avô, que cochilava na poltrona. Só na hora do jantar a família entendeu.',
      'O avô não estava cochilando. Tinha morrido logo depois do almoço, e só o cachorro percebeu.',
    ],
  ]),
  ...historias('medio', [
    [
      'Bom vizinho',
      'Todo dia, Otávio regava as plantas da vizinha que viajou. Quando a polícia viu como as flores estavam bonitas, prendeu Otávio.',
      'A vizinha nunca viajou: Otávio a matou e a enterrou no canteiro. A polícia desconfiou porque só as flores daquele canto cresceram tanto.',
    ],
    [
      'Silêncio na casa',
      'Marta acordou porque o barulho parou. Minutos depois, ligou desesperada para a emergência.',
      'O marido dormia ligado a um aparelho de respiração barulhento. Faltou luz, o aparelho parou, e foi o silêncio que a acordou.',
    ],
    [
      'Estou chegando',
      'Sofia ligou o celular e leu a mensagem do marido: “Estou chegando”. Ela tinha voltado do enterro dele naquela manhã.',
      'Ele mandou a mensagem pouco antes do acidente. O celular dela estava descarregado desde aquele dia, e a mensagem só chegou quando ela o ligou.',
    ],
    [
      'Braço quebrado',
      'Uma mulher quebrou o braço de um homem de propósito, com toda a calma. Ele pagou por isso e agradeceu.',
      'Ela é médica. O osso dele tinha colado torto depois de uma queda, e foi preciso quebrá-lo de novo para consertar.',
    ],
    [
      'A candidata',
      'Onze pessoas fizeram a entrevista de emprego. Dez responderam a tudo muito bem. Contrataram a que não abriu a boca nem se mexeu.',
      'A vaga era para fazer o papel de cadáver em uma série. Só ela continuou imóvel quando falaram com ela.',
    ],
    [
      'Mergulho',
      'Um campeão de natação pulou na piscina do clube à noite. Morreu na hora, com a roupa seca.',
      'A piscina tinha sido esvaziada para limpeza, e no escuro ele não percebeu.',
    ],
    [
      'O papagaio',
      'O marido contou que a esposa tinha ido embora. A polícia já ia sair quando o papagaio falou, e o marido foi preso.',
      'O papagaio imitou a voz da esposa gritando: “Larga essa faca, Marcos!” Eram as últimas palavras dela.',
    ],
    [
      'Pão queimado',
      'O melhor padeiro da cidade queimou de propósito todos os pães da manhã. Foi a decisão mais esperta da vida dele.',
      'Assaltantes o mantinham preso na cozinha. A fumaça disparou o alarme de incêndio, e os bombeiros chegaram com a polícia.',
    ],
    [
      'O aceno',
      'Toda noite, dona Irene acenava pela janela. Na noite em que não acenou, um homem arrombou a porta dela. Ela ficou muito grata.',
      'O homem é o vizinho da frente. O aceno era o sinal combinado de que ela estava bem. Naquela noite ela tinha caído, e ele foi socorrê-la.',
    ],
    [
      'Sinal verde',
      'Fábio parou o carro no sinal verde, levou buzinadas e bateram na traseira dele. No dia seguinte, uma desconhecida lhe mandou flores.',
      'Uma criança tinha corrido para a rua, e só Fábio a viu. As flores eram da mãe dela.',
    ],
    [
      'Comida salgada',
      'O cozinheiro exagerou no sal de propósito. O cliente reclamou, bebeu três copos de água e, uma semana depois, foi preso por assassinato.',
      'O cozinheiro ajudava a polícia, que precisava do DNA do suspeito. Com sede, ele deixou saliva no copo.',
    ],
    [
      'Treze degraus',
      'Faltou luz, e Vera desceu a escada contando os degraus, como sempre: doze. Naquela noite ela contou treze e gritou.',
      'O “degrau” a mais era o corpo do marido, que tinha caído da escada no escuro.',
    ],
  ]),
  ...historias('dificil', [
    [
      'Nota por nota',
      'Uma mulher foi jogando todo o dinheiro que tinha para fora do carro, nota por nota. Foi isso que salvou a vida dela.',
      'Ela estava sequestrada, presa no porta-malas, e empurrava as notas por uma fresta. As pessoas correram para a rua para pegar o dinheiro, o trânsito parou, e a polícia chegou até o carro.',
    ],
    [
      'Nome errado',
      'Um homem encomendou um bolo e exigiu que escrevessem errado o nome da esposa. Quando ela leu, os dois choraram de alegria.',
      'Ela tinha perdido a memória em um acidente. No primeiro encontro, ele havia levado um bolo com o nome dela escrito errado. Ao ver o mesmo erro, ela se lembrou dele.',
    ],
    [
      'Exame perfeito',
      'O médico disse ao casal que o marido estava com a saúde perfeita. A esposa ficou pálida e pediu para ser internada.',
      'Fazia semanas que ela punha veneno no chá dele. Se ele estava ótimo, era porque trocava as xícaras, e quem vinha tomando o veneno era ela.',
    ],
    [
      'Abraço apertado',
      'No restaurante, um desconhecido agarrou Lúcia por trás e quebrou uma costela dela. Ela pagou o jantar dele.',
      'Lúcia estava engasgada e não conseguia respirar. Ele apertou a barriga dela até a comida sair.',
    ],
    [
      'O pianista',
      'O pianista tocou a mesma música onze vezes seguidas. A plateia vaiou, furiosa. No dia seguinte, todos agradeceram a ele.',
      'Um homem armado esperava o público na saída. A polícia pediu ao pianista que segurasse todos lá dentro, sem causar pânico, até prendê-lo.',
    ],
    [
      'Flores de sábado',
      'Todo sábado, um homem leva flores ao túmulo de alguém que nunca conheceu e diz: “Ainda está batendo”.',
      'Ele recebeu um transplante. O coração que bate no peito dele era da pessoa enterrada ali.',
    ],
    [
      'O espelho',
      'Igor resolveu trocar o espelho do banheiro. Tirou o antigo da parede e, na mesma noite, mudou de casa.',
      'O espelho era falso: dava para ver através dele. Atrás havia um vão com uma cadeira, e o assento ainda estava quente.',
    ],
    [
      'Desenho da família',
      'O filho desenhou a família em frente à casa. O pai elogiou, contou as pessoas e tirou todos de lá correndo.',
      'Havia uma pessoa a mais no desenho. O menino explicou: “É o moço que mora no forro e desce quando vocês dormem”.',
    ],
    [
      'Parabéns em março',
      'Tomás faz aniversário em dezembro, mas a família cantou parabéns em março. Ele sorriu, e ninguém falou do engano.',
      'Não era engano. Tomás estava muito doente e não chegaria a dezembro. Todos sabiam, inclusive ele.',
    ],
    [
      'Nota zero',
      'Numa prova de cem questões de verdadeiro ou falso, um aluno errou todas. A professora o inscreveu na olimpíada da escola.',
      'No chute, ele acertaria perto da metade. Para errar as cem, precisava saber todas as respostas. Errou de propósito, para se exibir.',
    ],
    [
      'Desafinado',
      'No show mais importante da carreira, o cantor desafinou de propósito. Minutos depois, a filha dele estava a salvo.',
      'A filha tinha sido sequestrada, e um dos criminosos o vigiava na plateia. A nota errada era o sinal combinado com a polícia para mostrar que o homem estava ali.',
    ],
    [
      'Louça lavada',
      'De madrugada, um estranho entrou na casa de Joana, lavou toda a louça, não levou nada e foi embora na ponta dos pés.',
      'Era um vizinho bêbado que errou de casa, porque todas na rua são iguais. Ele lavou a louça para a esposa não brigar por ele ter chegado tarde.',
    ],
  ]),
];
