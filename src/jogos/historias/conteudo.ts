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
    [
      'Todo dia no banco',
      'Jorge vai ao banco todas as tardes há dez anos. Nunca depositou, nunca sacou, e o gerente nem sabe quem ele é.',
      'É o banco da praça. Ele senta lá para dar milho aos pombos.',
    ],
    [
      'Duas mangas',
      'Com fome e com calor, Zeca cortou duas mangas. Continuou com a mesma fome, mas o calor passou.',
      'Eram as mangas da camisa.',
    ],
    [
      'Acabou a bateria',
      'Acabou a bateria do Léo, e o prédio inteiro comemorou.',
      'Era a bateria de tocar. Ele vendeu o instrumento, e os vizinhos finalmente dormiram.',
    ],
    [
      'Direto para o canto',
      'A professora mandou Rita para o canto. Meses depois, Rita voltou com um troféu.',
      'Era a aula de canto. Rita ganhou o concurso de música da escola.',
    ],
    [
      'As covas de Anselmo',
      'Seu Anselmo abre vinte covas por dia. Nunca foi a um enterro.',
      'Ele é agricultor. As covas são para plantar mudas.',
    ],
    [
      'O ladrão da geladeira',
      'Beto mora sozinho, e toda noite sumia comida da geladeira. Ele instalou uma câmera, viu o culpado e morreu de vergonha.',
      'Era ele mesmo. Beto é sonâmbulo.',
    ],
    [
      'Um homem na cama',
      'Ela acordou e viu um homem de boca aberta, imóvel, ao lado dela. Suspirou e foi fazer café.',
      'Era o marido, dormindo. Pelo menos daquela vez ele não estava roncando.',
    ],
    [
      'Os óculos sumiram',
      'Dona Zuleica procurou os óculos pela casa inteira durante uma hora. A família toda sabia onde estavam, e ninguém disse nada.',
      'Estavam na cabeça dela. A família estava ocupada filmando.',
    ],
    [
      'Casou com outra',
      'Sônia viu o homem que mais amava se casar com outra. Chorou, aplaudiu e ainda pagou a festa.',
      'Era o casamento do filho dela.',
    ],
    [
      'Elevador parado',
      'O elevador parou entre dois andares. Cinco pessoas prenderam a respiração. A sexta fingiu que olhava o celular.',
      'A sexta soltou um pum.',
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
    [
      'A mais votada',
      'Em São Paulo, ela teve cerca de cem mil votos para vereadora, mais que qualquer outro candidato. Nunca fez uma promessa e nem soube que concorria.',
      'Caso real, de 1959. Era Cacareco, uma rinoceronte de zoológico. O povo votou nela em protesto contra os políticos, e os votos foram anulados.',
    ],
    [
      'Ela e os navios',
      'O navio em que ela trabalhava bateu. O seguinte afundou. Anos depois, outro também. Ela morreu aos 83 anos, do coração.',
      'Caso real. Violet Jessop trabalhou em três navios irmãos: o Olympic, que bateu em outro navio, o Titanic e o Britannic. Sobreviveu a tudo.',
    ],
    [
      'Loja de grama',
      'A loja só vendia grama, mas de lá saíam sacos e mais sacos de terra. Quando alguém estranhou, os donos já tinham sumido.',
      'Caso real, de 2005. Em Fortaleza, a loja de grama sintética era fachada: a quadrilha cavou um túnel de cerca de 80 metros até o Banco Central e levou mais de 160 milhões de reais.',
    ],
    [
      'Perdeu a cabeça',
      'Em 1945, Mike perdeu a cabeça. Viveu mais um ano e meio, ficou famoso e deu um bom dinheiro ao dono.',
      'Caso real. Mike era um frango dos Estados Unidos. O corte deixou parte do cérebro, e o dono o alimentava com um conta-gotas direto na garganta.',
    ],
    [
      'Cabo exemplar',
      'O soldado carregou munição na batalha e foi promovido a cabo. Terminada a guerra, foi morar em um zoológico.',
      'Caso real. Wojtek era um urso adotado por soldados poloneses na Segunda Guerra. Ele foi alistado de verdade, para poder embarcar com a tropa.',
    ],
    [
      'A assistente do mágico',
      'Na sexta, o mágico serrou a assistente ao meio. Na segunda, contratou outra.',
      'O truque deu certo. É que ela ganhou na loteria no fim de semana e pediu demissão.',
    ],
    [
      'Noventa quilos',
      'Cláudia perdeu noventa quilos em uma única tarde. Os médicos não tiveram nada a ver com isso.',
      'Ela assinou o divórcio. O marido pesava noventa quilos.',
    ],
    [
      'Ladrão de bom coração',
      'O ladrão arrombou a casa de Túlio, olhou cada cômodo e foi embora. Túlio acordou cinquenta reais mais rico.',
      'A casa estava tão vazia que o ladrão ficou com pena e deixou uma nota na mesa.',
    ],
    [
      'A voz na estrada',
      'De madrugada, sozinho no carro, Renan ouviu uma mulher mandar que ele voltasse. Ele obedeceu na hora. Nunca viu o rosto dela.',
      'Era a voz do GPS. Ele tinha errado a entrada.',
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
    [
      'Guerra perdida',
      'O exército foi para a guerra com metralhadoras. O inimigo não tinha armas, nem comandante, nem sabia que havia guerra. Mesmo assim, o exército desistiu.',
      'Caso real, de 1932. A Austrália mandou soldados acabar com os emas-australianos que destruíam as plantações. As aves se espalhavam e corriam demais, e a operação fracassou.',
    ],
    [
      'O plano azedo',
      'Ele assaltou dois bancos no mesmo dia, sem máscara, certo de que nenhuma câmera o veria. O segredo do plano estava na fruteira.',
      'Caso real, de 1995, nos Estados Unidos. Ele passou suco de limão no rosto. Como o limão serve de tinta invisível, achou que ficaria invisível também. Ao ser preso, disse: “Mas eu usei o limão!”',
    ],
    [
      'Contando ao chefe',
      'Ele tentava explicar ao chefe que um único clarão tinha destruído uma cidade inteira. Antes de terminar, a sala ficou toda branca.',
      'Caso real, de 1945. Tsutomu Yamaguchi estava em Hiroshima a trabalho quando a bomba caiu. Voltou para casa, em Nagasaki, e viu a segunda. Sobreviveu às duas e morreu aos 93 anos.',
    ],
    [
      'Caminhada de onze dias',
      'Aos 17 anos, ela caiu de três mil metros, sem paraquedas. Depois caminhou por onze dias.',
      'Caso real, de 1971. O avião de Juliane Koepcke se partiu em uma tempestade sobre a Amazônia peruana. Ela caiu presa à fileira de poltronas, a mata amorteceu a queda, e ela andou até encontrar ajuda.',
    ],
    [
      'A onda',
      'Uma onda enorme varreu a rua e matou 21 pessoas. Não era do mar, nem de um rio, nem tinha água.',
      'Caso real, de 1919. Em Boston, um tanque gigante de melaço estourou, e a onda doce e grudenta arrastou tudo pelo caminho.',
    ],
    [
      'Ninguém para de dançar',
      'A cidade montou um palco e contratou músicos para centenas de pessoas dançarem. Ninguém ali estava se divertindo.',
      'Caso real, de 1518. Em Estrasburgo, muita gente começou a dançar sem conseguir parar. As autoridades acharam que dançar mais curaria. Só piorou, e há relatos de mortes. Até hoje não se sabe a causa.',
    ],
    [
      'Ele não acreditou',
      'O alarme era claro, o sistema era novo, e o trabalho dele era avisar. Ele decidiu que era engano. Talvez você esteja vivo por isso.',
      'Caso real, de 1983. Os satélites soviéticos mostraram mísseis nucleares vindo dos Estados Unidos. O oficial Stanislav Petrov julgou que era alarme falso. Era só o reflexo do sol nas nuvens.',
    ],
    [
      'Casa assombrada',
      'Toda noite, a família ouvia passos, portas batendo e vozes de estranhos. Um padre veio benzer a casa, e a família desapareceu.',
      'Os fantasmas eram a família. Os passos e as vozes eram dos novos moradores, que chamaram o padre.',
    ],
    [
      'A prova viva',
      'Edson ia ser condenado por matar a esposa quando ela entrou andando no tribunal. Ele foi solto e, dez minutos depois, preso de novo.',
      'A mulher era a irmã gêmea da esposa, paga por ele. O plano só não contava com a mãe das duas, que estava na plateia e sabia quem era quem.',
    ],
    [
      'Última refeição',
      'O condenado à morte pôde escolher a última refeição. Pediu uma fruta simples e barata, e viveu mais oito anos.',
      'Ele pediu uma jaca da muda que tinha acabado de plantar no pátio. Tiveram que esperar a árvore crescer e dar fruto.',
    ],
    [
      'Uma hora atrasada',
      'Um homem atrasou em uma hora, escondido, todos os relógios da casa. Por causa disso, a esposa não morreu naquele dia.',
      'Ele só queria mais tempo para preparar uma festa surpresa. Ela perdeu o ônibus de sempre, que caiu da ponte.',
    ],
    [
      'O herói do jogo',
      'O goleiro levou sete gols em uma final. Saiu do estádio carregado nos ombros da torcida, que gritava o nome dele.',
      'Era a torcida do outro time.',
    ],
  ]),
  ...historias('impossivel', [
    [
      'O quarto 12',
      'Todo dia 3 de maio, um homem se hospeda na mesma pousada, sempre no quarto 12. Pede jantar para dois, conversa a noite inteira e, de manhã, deixa a cama arrumada e uma carta debaixo do travesseiro. No décimo ano, havia uma carta esperando por ele. Ele leu, chorou, sorriu e nunca mais voltou.',
      'Ele e a ex-mulher combinaram: quem se arrependesse da separação esperaria o outro ali, naquele dia. Ele esperava no 12, ensaiando o pedido de desculpas. Ela esperava no 21, porque anotou o número ao contrário. A camareira arrumava os dois quartos, cansou daquilo e escreveu a carta.',
    ],
    [
      'Uma volta de táxi',
      'Toda sexta à noite, uma senhora pega o mesmo táxi, dá uma volta de uma hora e desce exatamente onde entrou. Não conversa, não olha pela janela e paga o dobro. Um dia, o taxista trocou o rádio velho do carro por um novo. Ela entrou, ficou um minuto, desceu e nunca mais apareceu.',
      'O rádio velho estava quebrado e só pegava uma estação, justo a da radionovela que ela não perdia por nada. Ela pagava o dobro para o taxista ficar quieto. No rádio novo, estava passando futebol.',
    ],
    [
      'As duas pontes',
      'Uma vila tem duas pontes, lado a lado. A nova é larga e gratuita. A velha é estreita, e um senhor cobra uma moeda para passar. Todos os moradores usam a velha. Um engenheiro de fora riu deles e passou pela nova. À noite, conversou com a dona do hotel. No dia seguinte, também pagou a moeda.',
      'O cobrador trabalhou ali a vida toda e perdeu a memória. Acha que a ponte nova ainda não foi inaugurada. A vila paga para ele continuar tendo um motivo para levantar da cama.',
    ],
    [
      'Quatro e dezessete',
      'Um homem levou ao relojoeiro um relógio de bolso parado às 4h17. “Só limpe. Já tentaram consertar, e ninguém consegue.” O relojoeiro era orgulhoso e devolveu o relógio funcionando. O dono ouviu o tique-taque, agradeceu, pagou, saiu e voltou com a polícia.',
      'O relógio era do pai dele, assassinado às 4h17. Na luta, uma peça única se soltou e nunca foi achada. Só quem estava lá naquela noite podia ter a peça.',
    ],
    [
      'Livros sem ler',
      'Toda semana, um rapaz ia à biblioteca com o tio, pegava um livro e o devolvia no dia seguinte, claramente sem ler. A bibliotecária folheou os livros devolvidos e achou, em cada um, um pontinho a lápis. Passou a tarde com todos eles na mesa. À noite, a polícia arrombou a casa do rapaz, e ele agradeceu.',
      'Cada ponto marcava uma letra. Na ordem de devolução, formavam um pedido de socorro. O homem não era tio dele: mantinha o rapaz preso e o vigiava até na biblioteca.',
    ],
    [
      'Último lugar',
      'Na maratona da cidade, um corredor cruzou a linha quarenta minutos depois de todos os outros. Sentou no chão, tirou os tênis e pediu água. O juiz pôs a medalha de ouro no pescoço dele. Nenhum dos que chegaram antes reclamou, e alguns pediram desculpas.',
      'O líder errou uma curva, e todos foram atrás dele por um caminho mais curto. O último estava tão longe que não viu ninguém e seguiu as placas. Foi o único a correr a maratona inteira.',
    ],
    [
      'Guarda-chuva no sol',
      'Fazia dois anos que não chovia, e mesmo assim um homem andava todo dia pela cidade com um guarda-chuva branco aberto. Todos riam. No dia em que a chuva finalmente veio, ele deixou o guarda-chuva em casa e ficou olhando pela janela. Ninguém mais riu, e naquela semana o prefeito foi preso.',
      'O prefeito jurava ao governo que lá chovia sem parar, para receber verba contra enchente. O homem era pago para aparecer de guarda-chuva nas fotos. Quando choveu de verdade, ele tirou folga, e a cidade alagou em dez minutos: não havia um bueiro sequer.',
    ],
    [
      'O piano da praça',
      'Um piano apareceu de presente em uma praça cheia. Dezenas de pessoas tocaram, e todas elogiaram o som. Uma menina surda chegou perto, esperou a música acabar, encostou a mão na madeira e puxou o pai pela manga. Dez minutos depois, não havia mais ninguém na praça.',
      'Ela sentia a música pela vibração. Quando a música parou, a madeira continuou zumbindo. Havia um enxame de abelhas morando lá dentro, e um dia inteiro de música tinha acabado com a paciência delas.',
    ],
    [
      'Casa sem espelhos',
      'Um homem mandou construir uma casa sem espelhos, sem calendários e sem televisão. Só recebe visitas que aceitam seguir uma lista de assuntos proibidos. A esposa mora lá, é livre para sair e vive feliz. Um dia, uma visita elogiou os cabelos brancos dela. O marido teve que explicar tudo outra vez.',
      'Ela não tem doença nenhuma. Só decidiu que ia fazer 39 anos para sempre. O marido fez as contas e viu que construir a casa saía mais barato do que discutir. O que ele explicou outra vez, para a visita, foi a lista.',
    ],
    [
      'As cartas do morro',
      'Durante vinte anos, um carteiro subiu o morro para entregar uma carta por semana a uma mulher que morava sozinha. No dia em que ele se aposentou, ela desceu até a casa dele com uma caixa: eram todas as cartas, ainda fechadas. “Nenhuma tinha selo”, disse ela. Os dois se casaram no mesmo ano.',
      'Era ele quem escrevia as cartas, só para ter motivo de vê-la. Sem selo, só podiam ser dele. Ela percebeu na primeira semana e guardou todas, esperando que ele tivesse coragem de lê-las em voz alta.',
    ],
    [
      'Treze badaladas',
      'Ao meio-dia, o sino da igreja sempre toca doze vezes. Em uma terça-feira de sol, tocou treze. Os turistas riram do sineiro distraído e continuaram almoçando. Os moradores largaram os pratos, pegaram as crianças no colo e correram para o morro. O sineiro não tinha errado a conta.',
      'Naquela vila, a internet só pega no alto do morro, e vive caindo. Treze badaladas é o aviso do sineiro: o sinal voltou.',
    ],
    [
      'O retrato',
      'Um pintor aceitou fazer o retrato de um ricaço que ele detestava. Trabalhou por meses no escritório do homem e caprichou como nunca. O ricaço adorou e pendurou o quadro na sala. Trinta anos depois, os netos mandaram limpar a pintura, e a família perdeu tudo o que tinha.',
      'No escritório, o pintor viu o testamento verdadeiro, que o ricaço escondia para ficar com a herança do irmão. Ele o copiou na tela, com todos os detalhes, e pintou o retrato por cima. A limpeza revelou a cópia, e a investigação achou o original.',
    ],
    [
      'Xadrez por carta',
      'Dois homens jogaram xadrez por carta durante quinze anos, sem nunca se encontrar. Um dia, um deles recebeu uma jogada péssima, que entregava uma partida quase ganha. Podia vencer no lance seguinte. Em vez disso, largou o trabalho, atravessou o país e bateu à porta do adversário. Os médicos disseram que ele chegou a tempo.',
      'O amigo nunca cometeria aquele erro. Morava sozinho, e um vazamento lento no aquecedor o envenenava havia semanas, deixando a cabeça confusa. A jogada foi o único sinal.',
    ],
    [
      'Um peixe só',
      'Um pescador voltou com a rede cheia, como em qualquer dia. Limpou o primeiro peixe, parou, devolveu todos os outros ao mar e pôs o barco à venda. Uma semana depois, o cunhado dele foi preso por um crime que ninguém sabia que tinha acontecido.',
      'Dentro do peixe estava a aliança da irmã do pescador, com o nome gravado. O cunhado jurava que ela tinha fugido para outro país. O pescador vendeu o barco para pagar o advogado.',
    ],
    [
      'Quarenta e sete reais',
      'Durante dez anos, uma professora recebeu todo mês um envelope sem remetente com 47 reais. Nunca descobriu quem mandava. O último envelope era diferente: tinha o timbre de um hospital e, dentro, só um botão azul. Ela olhou o botão, pegou a bolsa e foi correndo para lá.',
      'Anos antes, ela tinha comprado um casaco azul de 47 reais para um aluno que passava frio. O botão era do casaco. O menino tinha acabado de se formar médico, e era o primeiro dia de trabalho dele naquele hospital.',
    ],
    [
      'Mesa reservada',
      'Em um restaurante sempre lotado, a mesa da janela fica posta e vazia. O dono já recusou muito dinheiro por ela. Em uma noite de chuva, um rapaz encharcado entrou e sentou ali, sem pedir licença. O dono largou a bandeja, não cobrou a conta de ninguém e fechou a casa mais cedo.',
      'O teto em cima daquela mesa estava podre, e cada chuva piorava. O dono dizia que era reservada para não espantar os clientes nem pagar o conserto. Com alguém sentado ali e a água caindo, ele achou melhor tirar todo mundo antes que o teto descesse.',
    ],
    [
      'O melhor papel',
      'Ela decorou tudo sobre a personagem: o nome, a infância, o jeito de rir, o medo de cachorro. Interpretou por três anos, todos os dias, sem palco, sem diretor e sem poder errar uma única fala. Na última apresentação, seis homens saíram algemados, e ela pôde voltar a gostar de cachorro.',
      'Ela é policial e estava infiltrada em uma quadrilha. O medo de cachorro era desculpa para fugir dos farejadores: o cão da delegacia a adorava e, em uma batida, quase estragou tudo correndo para lamber o rosto dela.',
    ],
    [
      'A cidade que não existe',
      'Um desenhista de mapas era famoso por nunca errar. Mesmo assim, pôs em um dos mapas uma cidadezinha que não existe, com nome, rio e estrada. Não contou a ninguém. Anos depois, viu essa cidade no mapa de outra empresa, abriu um champanhe e ligou para o advogado.',
      'A cidade era uma armadilha. Se aparecesse em outro mapa, provaria que tinham copiado o trabalho dele. Ele ganhou o processo.',
    ],
    [
      'O bilhete premiado',
      'Um homem achou um bilhete de loteria dentro de um livro. Conferiu os seis números três vezes: tinha acertado todos. Chorou muito, pôs o bilhete em uma moldura e nunca foi buscar o prêmio. Não era medo, nem dinheiro sobrando. Quem visitava a casa lia os números e se emocionava também.',
      'O bilhete era do pai dele, já morto, e tinha trinta anos: o prazo do prêmio acabou faz tempo. Os números eram os aniversários dos seis filhos. O pai morreu pobre, sem nunca saber que tinha ganhado.',
    ],
    [
      'A mesma montanha',
      'Durante seis anos, uma mulher tirou a mesma foto, da mesma janela, da mesma montanha, sempre às sete da manhã. Os amigos diziam que eram todas iguais. Uma noite, ela pôs a primeira e a última lado a lado, ficou branca e pegou o telefone. Antes do amanhecer, quatro mil pessoas tinham saído de casa.',
      'Os amigos tinham razão: eram iguais demais. Em seis anos, nenhuma árvore cresceu, e a mesma nuvem continuava no mesmo lugar. A montanha era um cenário gigante, esquecido ali depois de um filme. As quatro mil pessoas saíram da cama para ir ver.',
    ],
  ]),
];
