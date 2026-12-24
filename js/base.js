/* Base: constantes, salvamento, conferência dos dados salvos e desenho dos lutadores */
const SK=['#ffdcb8','#f1c27d','#dfa06e','#c68642','#8d5524','#5a3720'];
const HC=['#1b1b1b','#4a2c17','#8b5a2b','#d9a441','#e8e1d4','#c0392b','#3f6fd8'];
const EY=['#5b3a1e','#2e6db4','#3c8d4a','#7d7d7d','#1b1b1b'];
const CL=['#e63946','#1d4ed8','#151515','#f4f4f4','#16a34a','#f59e0b','#7c3aed','#0ea5b7'];
const HS=['Careca','Curto','Espetado','Moicano','Black power','Longo','Coque','Topete','Dreads'];
const BD=['Nenhuma','Cavanhaque','Barba','Bigode','Bigode e cavanhaque','Barba rala','Costeletas','Barba longa'];
const ST={for:'Força',vel:'Velocidade',res:'Resistência',tec:'Técnica',def:'Defesa'};
const TR=[
  {n:'Saco de pancada',s:'for',d:'Minigame: acerte os socos no tempo certo. Também tem treino rápido.',mini:'saco'},
  {n:'Pular corda',s:'vel',d:'Minigame: pule a corda no tempo certo. Também tem treino rápido.',mini:'corda'},
  {n:'Corrida na esteira',s:'res',d:'Minigame: corrida contra o treinador ou uma aluna, alternando os toques nos dois lados da tela. Também tem treino rápido.',mini:'corrida'},
  {n:'Manopla com o treinador',s:'tec',d:'Combinações limpas e precisas.'},
  {n:'Treino de esquiva',s:'def',d:'Minigame em primeira pessoa: esquive e defenda os golpes do treinador. Também tem treino rápido.',mini:'esquiva'}];
const FN=['Bruno','Diego','Marcos','Tiago','Leandro','Caio','Renan','Igor','Vitor','Davi','Hugo','Otávio','Sérgio','Wesley','Jonas'];
const SN=['Martelo','Furacão','Rocha','Pantera','Trovão','Navalha','Touro','Cobra','Lobo','Brasa','Muralha','Relâmpago'];
const MO=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const MD=[31,28,31,30,31,30,31,31,30,31,30,31];
const WD=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const HYPE=['#1e3a8a','#4338ca','#9333ea','#e11d48','#ff7b7b'];
const DIF=[['Fácil','var(--d1)'],['Média','var(--d2)'],['Difícil','var(--d3)'],['Muito difícil','var(--d4)']];
const NEWS=[
  {v:'Versão 0.54',i:['Aviso de versão nova: quando sai uma atualização, o menu mostra o botão Atualizar, que baixa tudo de novo sem mexer nos seus saves']},
  {v:'Versão 0.53',i:['Menu em tela larga: lutador bem maior, ao lado do título e dos botões','Estatísticas da luta: os blocos lado a lado preenchem a mesma altura, sem espaço vazio no fim','Saco de pancada: bolinha menor em tela larga','Menu com o celular deitado: a engrenagem não cobre mais o título']},
  {v:'Versão 0.52',i:['Monitor grande: vida, estamina, tempo, números de dano e balões da torcida crescem junto com a tela na luta, e o mesmo vale para os placares dos treinos','Treino de esquiva: em tela larga, o braço do treinador não se solta mais do corpo e a luva ficou no tamanho certo','Corrida na esteira: lutador maior, esteira na proporção dele e visor de km/h mais fácil de ler','Resultado e estatísticas da luta em telas largas: duas colunas, letras maiores e o botão Continuar sempre à vista']},
  {v:'Versão 0.51',i:['Ir direto para a luta pergunta antes quando ainda há dias de treino, e os dias só passam ao tocar em Lutar (Voltar não perde nada)','Barras de status crescem de escala (0 a 50, 100, 200...) e não ficam mais todas cheias no meio da carreira','Carreira no celular em pé: os botões vêm antes do status','Criação do personagem: mais espaço para as listas de Físico e Estilo','Boas-vindas na primeira carreira, aviso quando o dinheiro não cobre os salários, botão Vel. na luta, placar dos treinos maior e etiqueta em breve na Loja e nas Redes sociais','Monitor grande: os menus crescem junto com a tela','Corrigido: título VITÓRIA/DERROTA cortado com o celular deitado']},
  {v:'Versão 0.50',i:['Balões da torcida: ficam 3,5 segundos na tela (eram 6), aparecem a cada 4 a 7 segundos (eram 2 a 3,8) e no máximo 2 ao mesmo tempo (eram 3)','Corrigido: os balões da torcida apareciam um por cima do outro']},
  {v:'Versão 0.49',i:['Carreira: novos botões Loja (em breve) e Treinador e auxiliares','Treinador e auxiliares: contrate treinador, fisioterapeuta, preparador físico e nutricionista. Cada um tem qualidade, experiência e salário por semana, descontado a cada luta','Tela do confronto: nome, poder, físico e personalidade dos lutadores em letras maiores','Corrigido: os balões da torcida não apareciam com o celular em pé']},
  {v:'Versão 0.48',i:['Cachê: cada luta paga de acordo com o hype e o público (vitória paga mais, nocaute dá bônus). O dinheiro aparece na carreira','Criação do personagem: aba Físico com categoria de peso (Pena, Leve, Médio, Meio-pesado e Pesado), altura e peso dentro da faixa da categoria','Criação do personagem: aba Estilo com 8 personalidades de luta (Equilibrado, Agressivo, Pressão constante, Finalizador, Contragolpe, Defensivo, Técnico e Poupa energia)','Os rivais são da sua categoria e também têm personalidade, mostrada na tela do confronto','Lutadores criados antes desta versão escolhem a personalidade numa janela ao entrar (ou seguem com a Equilibrada)']},
  {v:'Versão 0.47',i:['Fim da luta: resumo das estatísticas (dano, acertos, críticos e quedas) e o botão Estatísticas completas, com dano por golpe, ataque, defesa e desempenho por round','Corrida na esteira mais leve: o fundo é desenhado uma vez só, as barras não refazem o layout e a onda do toque virou uma poeirinha no pé','Plateia: quem comemora não passa mais por cima dos celulares de quem está na fileira da frente','Corrida deitado: o nome do rival não fica mais embaixo do seu painel de velocidade']},
  {v:'Versão 0.46',i:['Corrida na esteira: o desafio (TIRO, DESACELERA, SUBIDA) aparece abaixo do placar, sem cobrir nada','Corrida na esteira: saíram as áreas laterais, as setas e o aviso do pé; na SUBIDA fica só um indicador pequeno de qual pé tocar no compasso']},
  {v:'Versão 0.45',i:['Por dentro: o jogo foi dividido em arquivos (estrutura, visual e uma parte para cada sistema: luta, treinos, telas, configurações) e passou a ter uma bateria de testes automáticos']},
  {v:'Versão 0.44',i:['Por dentro: ao sair da luta ou de um treino, loops, timers, sons e efeitos daquele modo são cancelados todos juntos']},
  {v:'Versão 0.43',i:['Por dentro: configurações, aparência, atributos e preferências dos treinos salvos são conferidos ao abrir o jogo; valor estragado volta para o padrão em vez de causar problema']},
  {v:'Versão 0.42',i:['Por dentro: as regras da luta foram separadas da parte visual (nada muda no jogo, mas fica mais fácil e seguro de evoluir)','A velocidade da luta salva é conferida ao carregar']},
  {v:'Versão 0.41',i:['Sons novos da torcida e da queda retirados: o jogo já está pronto para tocar arquivos de som quando forem adicionados','Contador de FPS maior e mais visível: embaixo no centro (em pé) e no canto inferior esquerdo (deitado)','Cores para daltonismo agora também mudam erros, dificuldade, avisos e barras dos treinos']},
  {v:'Versão 0.40',i:['Luta: estamina saiu de cima da cabeça e foi para a barra amarela (pedaço perdido fica laranja, ganho brilha, saldo de cada segundo ao lado)','Coluna em cima da cabeça mostra só dano e eventos, até 4 por vez','Configurações › Gráfico: mostrar FPS, travar orientação, torcida animada/parada/sem torcida, falas da torcida e números na luta (Tudo, Só dano, Nenhum)','Acessibilidade: cores para daltonismo (vermelho e verde, azul e amarelo)','Sons novos: murmúrio da torcida, grito, "uuuh" em golpes fortes, susto e aplausos, e o baque de quem cai na lona']},
  {v:'Versão 0.39',i:['Números da luta ficam 1,3 segundo na tela (antes 3)']},
  {v:'Versão 0.38',i:['Luta: dano e estamina aparecem numa coluna em cima da cabeça de cada lutador; o novo entra embaixo e empurra os antigos, até 6 por vez','Força: golpes custam +4% a cada 5 pontos até 40 e +2% a cada 5 depois disso, sem limite']},
  {v:'Versão 0.37',i:['Velocidade decide entre esquivar e defender: o rápido esquiva mais, o lento defende mais','Velocidade deixa o dano mais constante (o mínimo do sorteio sobe até +12%)','Velocidade aumenta o crítico: +1% a cada 8 pontos']},
  {v:'Versão 0.36',i:['Defesa equilibrada: reduz menos o dano (+10 de Defesa ≈ 6% a menos) e a vida vem metade da Defesa e metade do nível geral','Velocidade: mexe menos no ritmo de ataque e dá +1,5% de dano a cada 5 pontos (até +12%)','Queda por chance: cansado, quanto maior o golpe, maior a chance de cair (máx. 70%)','Cansaço pesa menos: até 20% mais fraco e 20% mais dano recebido','Vida de todos os lutadores +12%']},
  {v:'Versão 0.35',i:['Intervalo entre rounds devolve 10% da vida (antes 5%): mais lutas chegam à decisão dos juízes','Técnica: golpes no ponto certo, +1,2% de dano a cada 5 pontos (até +10%)']},
  {v:'Versão 0.34',i:['Luta: o gasto de estamina de cada golpe, esquiva e defesa aparece em cima de quem fez a ação','O dano recebido mostra junto quanto de estamina o golpe tirou','Técnica: deixa a esquiva mais certeira (até +25%) e dá chance de Defesa perfeita, que corta o dano restante pela metade (até 30%)']},
  {v:'Versão 0.33',i:['Estamina rebalanceada: os lutadores voltam a cansar em todas as fases da carreira','Recuperação cresce com a Resistência, mas cada vez menos; estamina máxima = 100 + metade da Resistência','Cada golpe recebido tira de 1 a 3 de estamina; o intervalo entre rounds devolve 35%','Força: a cada 5 pontos, golpes custam 4% a mais (até +32%). Técnica: a cada 5 pontos, 1,5% a menos (até -20%)']},
  {v:'Versão 0.32',i:['Luta: a torcida que pula agora fica atrás das cordas e dos postes do ringue','Números de dano e estamina maiores, ficam mais tempo na tela e saem da cabeça do lutador subindo até sumir','Os balões da torcida não aparecem mais em cima dos números']},
  {v:'Versão 0.31',i:['Luta bem mais leve: menos queda de FPS e travadinhas nos golpes, esquivas, defesas e com muitos números na tela']},
  {v:'Versão 0.30',i:['Luta: dano de 20 ou mais aparece maior, e de 30 ou mais maior ainda','Nocaute temporário: com menos de 20% de estamina, tomar mais de 15 de dano derruba o lutador; ele não recupera estamina caído e, no fim da contagem, pode levantar ou ser nocauteado (depende da vida, do round, da estamina e de quantas vezes já caiu)','A energia recuperada aparece na luta com um raio','Crítico também tira de 1 a 8 de estamina de quem apanha','Criar personagem: moicano e black power corrigidos na vista de lado','Corrida na esteira: áreas de toque retangulares','Treino de esquiva mais leve, sem travadas no começo e no fim dos golpes']},
  {v:'Versão 0.29',i:['Corrida na esteira: metade esquerda e metade direita da tela viram áreas de toque, como pular 10s num vídeo do YouTube','O lado tocado acende com setas e uma onda; passo trocado acende em vermelho; na subida o lado pisca no compasso','Antes de começar um treino, o tempo e o placar (acertos, erros, ritmo, sequência) ficam escondidos']},
  {v:'Versão 0.28',i:['Tela de vitória/derrota: lutador 25% maior','Menu dos treinos: as opções de tempo e dificuldade ocupam a largura toda no celular deitado e no PC','Pular corda: a corda continua girando de onde estava a cada pulo novo, sem pular de posição','Animações de acerto e erro mais leves para o celular']},
  {v:'Versão 0.27',i:['Treino de esquiva: o soco do treinador agora mostra o braço inteiro (ombro, cotovelo e antebraço) e o corpo dele acompanha o golpe','Movimento do soco mais suave: puxa, acelera, recolhe','Ao esquivar para os lados ou abaixar, o cenário continua em vez de aparecer uma borda preta']},
  {v:'Versão 0.26',i:['Menus dos treinos mais curtos: um resumo e os controles do celular e do PC, cada um com seu ícone','Botão Saiba mais com o passo a passo de como cada treino funciona']},
  {v:'Versão 0.25',i:['Criar personagem: botões para ver o lutador de frente, de lado (esquerdo e direito) e de costas','Corrida na esteira: seu lutador agora aparece de lado com o mesmo visual do de frente (cabelo, barba, olhos, calção)','Treinador e alunas redesenhados no mesmo estilo dos lutadores']},
  {v:'Versão 0.24',i:['O treino pausa sozinho se você sair do app ou trocar de aba no meio dele','Saves antigos ou com defeito são consertados ao abrir, em vez de travar o jogo','Pequenas otimizações na luta e nos treinos para rodar mais leve no celular']},
  {v:'Versão 0.23',i:['Corrida refeita: corrida na esteira contra o treinador ou uma aluna','Passadas alternando os dois lados da tela; a velocidade vem do seu ritmo','Fôlego, garrafas de água e comandos da esteira: tiro, desacelera e subida','Meta sorteada (distância ou tempo) com base na sua Resistência']},
  {v:'Versão 0.22',i:['Corrida refeita no estilo Subway Surfers: câmera atrás do lutador e 3 faixas','Dois ambientes: rua e parque, cada um com seus obstáculos','Controles: arrastar o dedo no celular; W/A/S/D ou setas no PC','Evento aleatório: um cachorro corre atrás de você e tenta morder']},
  {v:'Versão 0.21',i:['Treino de esquiva: o treinador dá o soco de verdade, com a luva crescendo até o seu rosto, usando as duas mãos','Um "!" vermelho (ou azul) mostra onde o golpe vai acertar','Botões dos treinos maiores e com uma folga de toque em volta']},
  {v:'Versão 0.20',i:['Novo minigame: Corrida na rua, pulando e abaixando para desviar dos obstáculos (Resistência)','Novo minigame: Treino de esquiva em primeira pessoa contra o treinador (Defesa)','Golpes azuis só se resolvem defendendo; no Difícil, o treinador faz fintas']},
  {v:'Versão 0.19',i:['Configurações em lista, de cima para baixo, também no celular deitado e no PC','Engrenagem no canto da tela da carreira para abrir as configurações']},
  {v:'Versão 0.18',i:['Engrenagem no canto do menu inicial para abrir as configurações','Configurações em abas no topo com o celular deitado e no PC','Nova seção Geral, com idioma e velocidade inicial da luta','Tela da carreira no PC com opções à esquerda, lutador no meio e status à direita']},
  {v:'Versão 0.17',i:['Tela de antes da luta no PC igual à do celular deitado','Corrigida a bolinha de cor do cabelo cortada na criação do personagem']},
  {v:'Versão 0.16',i:['Pular corda: o toque vale em qualquer lugar da tela, inclusive nas laterais com o celular deitado','Pular corda: o jogo compensa o pequeno atraso do toque e da tela e dá uma folga na borda do verde','Barra da corda mais alta com o celular deitado','Tela de antes da luta deitada: informações cerca de 10% maiores e lutadores cerca de 18% maiores']},
  {v:'Versão 0.15',i:['Treinos sem a linha amarela: só o tempo, no centro','Menu de tempo e dificuldade e tela de nota mais compactos no celular deitado, sem o quadrado escuro','Criação de personagem cerca de 25% menor no celular deitado']},
  {v:'Versão 0.14',i:['Tela da carreira nova: opções à esquerda, lutador no meio e status à direita (em pé: lutador, status e opções, de cima para baixo)','O botão da luta mostra o adversário e quantos dias faltam','Tela de antes da luta organizada no celular deitado: lutadores nas pontas e informações no meio']},
  {v:'Versão 0.13',i:['No celular deitado: calendário e saves 25% menores','No celular deitado: botões maiores no menu inicial e na tela da carreira']},
  {v:'Versão 0.12',i:['Os balões da plateia não aparecem mais em cima dos lutadores','A plateia ganhou pernas','Postes do fundo do ringue com a mesma altura dos da frente','Relógio do round maior no celular em pé e menor deitado; botão de acelerar menor','Cada comentário fica 6 segundos na tela']},
  {v:'Versão 0.11',i:['Resistência: cada ponto baixa 1% do custo das ações até 5 pontos e 0,3% depois, até 40%','Plateia sem os "...": só comentários, que ficam de 5 a 8 segundos e têm muito mais frases','Ringue com cordas e proteção nas laterais','Barras de vida e estamina mais compactas','No celular deitado: lutador mais perto do saco de pancada e fora da linha do menu']},
  {v:'Versão 0.10',i:['Dá para jogar com o celular deitado (horizontal)','Comentários da plateia nos balões durante a luta','Botão de acelerar a luta embaixo do relógio; narração removida','Esquiva gasta mais estamina, não toma dano, mas pode falhar','Defender gasta menos estamina, mas ainda leva um pouco de dano','Chute gasta um pouco mais que os socos','Com pouca estamina, o golpe é mais fraco e o dano recebido é maior','Críticos mais raros e mais fracos','Resistência aumenta a estamina e baixa o custo das ações; a vida agora vem da Defesa']},
  {v:'Versão 0.9',i:['Lutas de verdade: ringue com plateia, contagem de 5 segundos e 3 rounds de 1 minuto','Os lutadores trocam jabs, diretos e chutes, defendem e esquivam sozinhos, de acordo com os atributos','Vida e estamina na tela; sem estamina, o lutador recua para recuperar o fôlego','Vitória por nocaute ou por decisão dos juízes (quem causou mais dano)','Botão para acelerar a luta (1x, 2x, 4x)','Pular corda 20% mais fácil no Normal e no Difícil']},
  {v:'Versão 0.8',i:['Configurações divididas em seções: Áudio, Gráfico, Idioma, Acessibilidade, Dados e Atualizações','Volume, som dos botões, efeitos de impacto, cenários, alto contraste e modo com mais tempo para reagir','Pular corda com barra quadriculada: toque quando a linha passar pela parte verde','As atualizações agora ficam dentro das Configurações']},
  {v:'Versão 0.7',i:['Botão Saves no menu inicial, com o último save da carreira atual e das carreiras anteriores','Cada carreira antiga guarda o seu último save','Pular corda no Difícil ficou um pouco mais fácil','Pulo duplo só no Fácil']},
  {v:'Versão 0.6',i:['Botão Continuar carreira no menu inicial','Criar um novo lutador apaga os saves e guarda só o último em Carreira anterior','Pular corda virou um jogo de ritmo: a corda gira sem parar, com pulos duplos e bônus de sequência','A corda fica caída no chão antes do treino','Dificuldades mais difíceis: o antigo Difícil virou o Fácil']},
  {v:'Versão 0.5',i:['Antes de cada minigame: escolha o tempo (15s a 1 min) e a dificuldade','Treino rápido, sem minigame','Errar tira de 1 a 3 segundos do tempo do treino','Acertos Ótimo ou Perfeito deixam o círculo mais rápido','Pular corda agora dura 30 segundos por padrão']},
  {v:'Versão 0.4',i:['Minigame de pular corda com 45 segundos','O lutador alterna socos de direita e de esquerda no saco de pancada','Cenários de academia diferentes em cada treino','Corrigido: tela de luta travada por um círculo amarelo']},
  {v:'Versão 0.3',i:['Minigame no treino do saco de pancada: acerte a bolinha branca no tempo certo durante 30 segundos','Cada soco recebe uma avaliação: Perfeito, Ótimo, Bom, Legal ou Dá para melhorar','Nota final de 0 a 10: quanto maior a nota, mais Força você ganha']},
  {v:'Versão 0.2',i:['Tela da carreira com Ir direto para a luta, Treinar, Redes sociais, Calendário e Salvar','Tela de confronto com dia, hora, público, hype e dificuldade','5 treinos, um para cada atributo','Calendário com o dia atual e o dia da luta','Saves manuais e automáticos no início e no fim de cada luta','3 novos cabelos e 5 novos tipos de barba']},
  {v:'Versão 0.1',i:['Menu inicial com Jogar, Configurações e Atualizações','Criação de personagem: nome, sobrenome e aparência','Configurações de som, vibração e animações']}];
const DEF={first:'',last:'',skin:2,hair:1,hairC:0,beard:0,eyes:0,shorts:0,gloves:2,cls:'medio',kg:78,cm:179,style:'equilibrado'};
/* categorias de peso e personalidades: nomes e descrições da tela (as regras ficam no motor da luta: Combat.CLASSES e Combat.STYLES) */
const CLS_INFO=[['pena','Pena','Mais rápido e esquiva mais. Bate mais fraco e aguenta menos.'],
  ['leve','Leve','Rápido e econômico no fôlego, com golpes um pouco mais fracos.'],
  ['medio','Médio','Equilíbrio entre força, resistência e velocidade.'],
  ['meio','Meio-pesado','Bate mais forte e aguenta mais. Cansa e esquiva um pouco menos.'],
  ['pesado','Pesado','Golpes muito fortes e muita vida. Mais lento, cansa mais e esquiva menos.']];
const STYLE_INFO=[['equilibrado','Equilibrado','Ataca e defende na mesma medida.'],
  ['agressivo','Agressivo','Ataca mais vezes, com golpes fortes, e defende menos.'],
  ['pressao','Pressão constante','Não dá espaço: muitos jabs, um atrás do outro.'],
  ['finalizador','Finalizador','Prefere golpes pesados e acelera quando o rival está machucado ou cansado.'],
  ['contragolpe','Contragolpe','Espera o rival errar: depois de esquivar ou defender, revida mais forte.'],
  ['defensivo','Defensivo','Defende muito e ataca menos. Difícil de derrubar.'],
  ['tecnico','Técnico','Golpes precisos: o rival reage menos e saem mais críticos.'],
  ['poupador','Poupa energia','Para para respirar mais cedo e quase nunca fica sem fôlego.']];
const infoName=(list,k)=>(list.find(x=>x[0]===k)||list[0])[1];
const clsName=k=>infoName(CLS_INFO,k),styleName=k=>infoName(STYLE_INFO,k);
const sizeTxt=c=>`${(c.cm/100).toFixed(2).replace('.',',')} m · ${c.kg} kg`,bodyTxt=c=>`${clsName(c.cls)} · ${sizeTxt(c)}`;
const brl=v=>'R$ '+Math.round(+v||0).toLocaleString('pt-BR');
/* equipe: função, nome na tela, o que faz e o efeito por estrela de qualidade (1 a 5).
   mult = quanto a função custa em relação às outras */
const STAFF=[
  {k:'treinador',n:'Treinador',d:'Os treinos rendem mais.',fx:q=>`+${5*q}% de ganho nos treinos`,mult:1.2},
  {k:'fisio',n:'Fisioterapeuta',d:'Recupera mais vida no intervalo entre os rounds.',fx:q=>`+${(.4*q).toFixed(1).replace('.',',')}% de vida no intervalo`,mult:1},
  {k:'preparador',n:'Preparador físico',d:'Recupera o fôlego mais rápido durante a luta.',fx:q=>`+${(.3*q).toFixed(1).replace('.',',')}% de recuperação de fôlego`,mult:.9},
  {k:'nutri',n:'Nutricionista',d:'Começa a luta com mais vida.',fx:q=>`+${(.5*q).toFixed(1).replace('.',',')}% de vida máxima`,mult:.8}];
const STAFF_COST=[0,150,400,900,1800,3500];
const STAFF_FN=['Carlos','Ana','Roberto','Fernanda','Paulo','Juliana','Marcos','Patrícia','Sérgio','Camila','Luiz','Renata','André','Beatriz','Ricardo','Larissa'];
const STAFF_SN=['Silva','Souza','Oliveira','Santos','Pereira','Costa','Almeida','Ribeiro','Carvalho','Gomes','Martins','Rocha','Lima','Araújo','Barbosa','Moreira'];
const stars=q=>'★'.repeat(q)+'☆'.repeat(5-q);
const L='#2a0507';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('lut.'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('lut.'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('lut.'+k)}catch(e){}}};

/* ---------- conferência dos dados salvos ----------
   Tudo que vem do localStorage passa por aqui antes de ser usado: valor de tipo errado, fora da lista
   ou fora dos limites volta para o padrão, sem travar o jogo. */
const CFG_DEF=Object.freeze({som:true,ui:true,vol:80,anim:true,fx:true,bg:true,vib:true,hc:false,slow:false,fps:false,orient:'auto',crowd:'anim',chat:true,nums:'dmg',cb:'off',crowdSnd:true});
const CFG_RULES={som:'bool',ui:'bool',anim:'bool',fx:'bool',bg:'bool',vib:'bool',hc:'bool',slow:'bool',fps:'bool',chat:'bool',crowdSnd:'bool',
  vol:{min:0,max:100},orient:['auto','v','h'],crowd:['anim','still','off'],nums:['all','dmg','none'],cb:['off','rg','by']};
const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
function cleanCfg(raw){
  const out={...CFG_DEF};if(!isObj(raw))return out;
  for(const [key,rule] of Object.entries(CFG_RULES)){
    const v=raw[key];
    if(rule==='bool'){if(typeof v==='boolean')out[key]=v}
    else if(Array.isArray(rule)){if(rule.includes(v))out[key]=v}
    else if(Number.isFinite(+v)&&v!==null&&v!==''){out[key]=Math.round(Math.min(rule.max,Math.max(rule.min,+v)))}
  }
  return out;
}
/* aparência: cada opção precisa existir na lista; nomes viram texto de até 14 letras */
const LOOK_LISTS={skin:SK,hair:HS,hairC:HC,beard:BD,eyes:EY,shorts:CL,gloves:CL};
function cleanChar(raw){
  const c=isObj(raw)?{...raw}:{};
  for(const [key,list] of Object.entries(LOOK_LISTS)){const v=c[key];c[key]=Number.isInteger(v)&&v>=0&&v<list.length?v:DEF[key]}
  for(const key of ['first','last'])c[key]=typeof c[key]==='string'?c[key].trim().slice(0,14):'';
  /* corpo: categoria existente; peso e altura inteiros dentro da faixa da categoria (sem valor = meio da faixa) */
  const CL2=Combat.CLASSES;if(typeof c.cls!=='string'||!Object.hasOwn(CL2,c.cls))c.cls='medio';
  const R=CL2[c.cls],fit=(v,r)=>typeof v==='number'&&Number.isFinite(v)?Math.min(r[1],Math.max(r[0],Math.round(v))):Math.round((r[0]+r[1])/2);
  c.kg=fit(c.kg,R.kg);c.cm=fit(c.cm,R.cm);
  /* personalidade: some se for inválida (personagem antigo sem personalidade vê a janela de escolha) */
  if(typeof c.style!=='string'||!Object.hasOwn(Combat.STYLES,c.style))delete c.style;
  return c;
}
/* atributos: números inteiros entre 1 e 999 */
const cleanStat=v=>Number.isFinite(+v)&&v!==null?Math.min(999,Math.max(1,Math.round(+v))):5;
/* preferências dos treinos: tempo da lista e dificuldade existente */
function cleanPrefs(raw){
  const out={};if(!isObj(raw))return out;
  for(const [mode,p] of Object.entries(raw)){if(!isObj(p))continue;
    out[mode]={...p,time:QT.includes(p.time)?p.time:30,dif:Number.isInteger(p.dif)&&p.dif>=0&&p.dif<=2?p.dif:1}}
  return out;
}
let GZ=1; /* zoom dos placares da luta e dos treinos em monitor grande (calculado em uiZoom, no inicio.js) */
let pv='f',scr='menu',tab='corpo',draft={...DEF},cfg={...CFG_DEF},game=null,saves=[],calM=null,actx,mCb={};

/* ---------- desenho do lutador ---------- */
function fighter(c,pose){
  const s=SK[c.skin]||SK[0],h=HC[c.hairC]||HC[0],sh=CL[c.shorts]||CL[0],g=CL[c.gloves]||CL[0],e=EY[c.eyes]||EY[0];
  const strand=p=>`<polyline points="${p}" fill="none" stroke="${L}" stroke-width="12" stroke-linecap="round"/><polyline points="${p}" fill="none" stroke="${h}" stroke-width="8" stroke-linecap="round"/>`;
  const back={4:`<circle cx="100" cy="40" r="40" fill="${h}"/>`,5:`<path d="M72 46Q64 104 82 112H118Q136 104 128 46Z" fill="${h}"/>`,
    8:strand('78,38 70,100')+strand('86,30 82,106')+strand('114,30 118,106')+strand('122,38 130,100')}[c.hair]||'';
  const curto=`<path d="M75 46Q74 17 100 17Q126 17 125 46Q120 30 100 30Q80 30 75 46Z" fill="${h}"/>`;
  const front=['',curto,
    `<path d="M74 48L76 26L84 32L88 14L96 26L102 9L108 26L116 14L118 32L126 26L126 48Q118 30 100 30Q82 30 74 48Z" fill="${h}"/>`,
    `<path d="M93 34L94 7L100 2L106 7L107 34Q100 28 93 34Z" fill="${h}"/>`,
    `<path d="M75 44Q76 19 100 19Q124 19 125 44Q116 32 100 32Q84 32 75 44Z" fill="${h}"/>`,
    curto,
    `<circle cx="100" cy="12" r="11" fill="${h}"/>`+curto,
    `<path d="M75 46Q70 12 104 7Q136 4 127 26Q127 36 125 46Q120 30 100 30Q80 30 75 46Z" fill="${h}"/>`,
    curto][c.hair]||'';
  const bigode=`<path d="M89 63Q100 57 111 63Q106 66 100 64Q94 66 89 63Z" fill="${h}"/>`;
  const cav=`<path d="M92 72Q100 70 108 72Q106 84 100 84Q94 84 92 72Z" fill="${h}"/>`;
  const barba=`<path d="M76 56Q77 87 100 87Q123 87 124 56Q122 72 112 74Q100 70 88 74Q78 72 76 56Z" fill="${h}"/>`;
  const beard=['',cav,barba,bigode,bigode+cav,
    `<path d="M76 56Q77 87 100 87Q123 87 124 56Q122 72 112 74Q100 70 88 74Q78 72 76 56Z" fill="${h}" opacity=".4" stroke="none"/>`,
    `<path d="M75 42H81V66L77 63ZM125 42H119V66L123 63Z" fill="${h}"/>`,
    `<path d="M76 56Q73 106 100 110Q127 106 124 56Q122 72 112 74Q100 70 88 74Q78 72 76 56Z" fill="${h}"/>`+bigode][c.beard]||'';
  const limb=(p,w)=>`<polyline points="${p}" fill="none" stroke="${L}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${p}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const gL=`${limb('66,98 48,138 74,110',18)}<rect x="64" y="118" width="18" height="9" rx="3" fill="#f4f4f4" transform="rotate(-35 73 122)"/><circle cx="76" cy="106" r="16" fill="${g}"/><path d="M68 100Q76 95 84 100" fill="none" opacity=".4"/>`;
  const gR=`${limb('134,98 152,138 126,110',18)}<rect x="118" y="118" width="18" height="9" rx="3" fill="#f4f4f4" transform="rotate(35 127 122)"/><circle cx="124" cy="106" r="16" fill="${g}"/><path d="M116 100Q124 95 132 100" fill="none" opacity=".4"/>`;
  const fist=`<rect x="170" y="88" width="9" height="17" rx="3" fill="#f4f4f4"/><ellipse cx="196" cy="96" rx="18" ry="16" fill="${g}"/><path d="M200 86Q208 96 200 106" fill="none" opacity=".4"/><path d="M150 82H118M156 110H122" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
  const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="${s}"/><rect x="${x-6}" y="${y+4}" width="12" height="22" rx="4" fill="#26262b"/>`;
  const arms={punch:gL+limb('132,96 160,98 186,96',17)+fist,
    punchL:gR+limb('66,98 118,104 186,96',17)+fist,
    block:limb('66,98 64,132 86,72',18)+limb('134,98 136,132 114,72',18)+`<circle cx="88" cy="64" r="16" fill="${g}"/><circle cx="112" cy="64" r="16" fill="${g}"/><path d="M80 58Q88 53 96 58M104 58Q112 53 120 58" fill="none" opacity=".4"/>`,
    onlyR:gR,onlyL:gL,
    rope:limb('66,98 56,132 62,158',16)+limb('134,98 144,132 138,158',16)+hand(62,162)+hand(138,162)+'<path id="rope" d="M62 186Q100 318 138 186" fill="none" stroke="#ffc93c" stroke-width="3.5" stroke-linecap="round"/>'
  }[pose]||gL+gR;
  const legs=pose==='kick'
    ?limb('86,180 82,236',20)+limb('114,178 152,172 186,160',19)+`<ellipse cx="78" cy="242" rx="14" ry="7" fill="${s}"/><ellipse cx="196" cy="157" rx="13" ry="8" fill="${s}" transform="rotate(-20 196 157)"/><path d="M150 150H120M156 192H126" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`
    :limb('86,180 80,236',20)+limb('114,180 120,236',20)+`<ellipse cx="76" cy="242" rx="14" ry="7" fill="${s}"/><ellipse cx="124" cy="242" rx="14" ry="7" fill="${s}"/>`;
  return `<svg viewBox="0 0 200 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lutador">
  <ellipse cx="100" cy="248" rx="62" ry="9" fill="#000" opacity=".25"/>
  <g class="bob" stroke="${L}" stroke-width="2.5" stroke-linejoin="round">
  ${back}
  ${legs}
  <rect x="91" y="68" width="18" height="26" fill="${s}"/>
  <path d="M62 92Q100 82 138 92L130 156H70Z" fill="${s}"/>
  <path d="M78 112Q90 121 100 112Q110 121 122 112M100 124V148" fill="none" opacity=".35"/>
  <path d="M68 150H132L137 192H104L100 178L96 192H63Z" fill="${sh}"/>
  <rect x="68" y="149" width="64" height="9" fill="#000" opacity=".22" stroke="none"/>
  <circle cx="75" cy="52" r="6" fill="${s}"/><circle cx="125" cy="52" r="6" fill="${s}"/>
  <ellipse cx="100" cy="50" rx="25" ry="29" fill="${s}"/>
  <g stroke="none"><ellipse cx="90" cy="51" rx="5" ry="4" fill="#fff"/><ellipse cx="110" cy="51" rx="5" ry="4" fill="#fff"/>
  <circle cx="90.6" cy="51.4" r="2.7" fill="${e}"/><circle cx="109.4" cy="51.4" r="2.7" fill="${e}"/></g>
  <path d="M83 41L96 44M117 41L104 44" stroke-width="3" stroke-linecap="round"/>
  <path d="M93 66Q100 69 107 66" fill="none" stroke-width="2" stroke-linecap="round"/>
  ${beard}${front}
  ${arms}
  </g></svg>`;
}

/* ---------- lutador de lado e de costas (mesmo traço do de frente) ----------
   As peças viram uma lista; a mesma lista vira SVG (criação do personagem) ou desenho no canvas (esteira). */
const SIDE_IDLE={lean:0,legB:[[90,207],[84,236]],legF:[[108,206],[114,236]],armB:[[118,128],[136,90]],armF:[[106,134],[126,100]],glove:1};
/* pose de corrida: ph = fase da passada; braços opostos às pernas */
function runPose(ph,tired){
  const r=n=>Math.round(n*10)/10,HP=[98,176],SH=[100,98];
  const leg=o=>{const a=Math.sin(ph+o)*.55,b=.18+Math.max(0,Math.sin(ph+o+1.4))*.95,k=[HP[0]+35*Math.sin(a),HP[1]+35*Math.cos(a)];
    return[k.map(r),[k[0]+36*Math.sin(a-b),k[1]+36*Math.cos(a-b)].map(r)]};
  const arm=o=>{const a=-Math.sin(ph+o)*.95,e=[SH[0]+30*Math.sin(a),SH[1]+30*Math.cos(a)];
    return[e.map(r),[e[0]+25*Math.sin(a+1.75),e[1]+25*Math.cos(a+1.75)].map(r)]};
  return{lean:tired?10:6,legF:leg(0),legB:leg(Math.PI),armF:arm(Math.PI),armB:arm(0),glove:0,tired};
}
function hairSide(c,h){
  const cap='M82 66Q73 44 80 29Q91 17 106 19Q124 21 127 37Q118 30 108 33Q102 38 103 50L99 54Q93 46 90 56Q88 64 82 66Z';
  const st=(a,b)=>['l',[a,b],8,h,0,1];
  const back={5:[['p','M82 32Q64 80 78 118H98Q102 88 96 58Z',h]],6:[['c',80,24,11,h]],
    8:[st([86,34],[76,100]),st([92,28],[86,106]),st([80,44],[70,94])],9:[['p','M82 32Q60 34 62 72Q64 88 72 96Q72 70 86 44Z',h],['c',81,34,5,'#f4f4f4']]}[c.hair]||[];
  const front={0:[],1:[['p',cap,h]],2:[['p','M80 36L78 14L90 24L95 4L105 20L116 6L118 24L130 20L126 37Q110 26 92 30Z',h],['p',cap,h]],
    3:[['p','M121 34Q124 6 102 3Q78 5 74 42L82 48Q82 27 101 24Q115 24 118 36Z',h]],4:[['p','M128 40A37 37 0 1 0 82 72L95 61Q96 47 106 42Q116 38 128 40Z',h]],5:[['p',cap,h]],6:[['p',cap,h]],
    7:[['p','M82 66Q73 44 80 29Q90 10 111 7Q139 5 134 24Q132 32 127 37Q118 30 108 33Q102 38 103 50L99 54Q93 46 90 56Q88 64 82 66Z',h]],
    8:[['p',cap,h]],9:[['p',cap,h]]}[c.hair]||[];
  return{back,front};
}
function beardSide(c,h){
  const big=['p','M114 61Q122 58 127 62Q122 66 114 65Z',h],cav=['p','M113 72Q120 71 123 73Q121 84 115 84Q110 80 113 72Z',h];
  const barba='M99 56Q96 84 112 87Q122 87 125 74Q120 72 114 74Q106 70 104 58Z';
  return[[],[cav],[['p',barba,h]],[big],[big,cav],[['p',barba,h,{o:.4,ns:1}]],[['p','M97 40H103V64L99 62Z',h]],
    [['p','M99 56Q95 102 116 110Q126 100 125 74Q120 72 114 74Q106 70 104 58Z',h],big]][c.beard]||[];
}
function sideOps(c,P){
  const s=SK[c.skin]||SK[0],h=HC[c.hairC]||HC[0],sh=CL[c.shorts]||CL[0],g=CL[c.gloves]||CL[0],e=EY[c.eyes]||EY[0];
  const HZ=[[98,176],[100,98]],H=hairSide(c,h),O=[];
  const leg=(k,dark)=>{O.push(['l',[HZ[0],k[0],k[1]],20,s,dark]);const[ax,ay]=k[1];O.push(['e',ax+7,ay+5,14,7,s,0,{dk:dark}])};
  const arm=(k,dark)=>{const[hx,hy]=k[1];O.push(['l',[HZ[1],k[0],k[1]],17,s,dark]);
    if(P.glove){O.push(['c',hx,hy,15,g,{dk:dark}]);O.push(['p',`M${hx-7} ${hy-6}Q${hx} ${hy-11} ${hx+7} ${hy-6}`,'none',{o:.4}])}
    else O.push(['c',hx,hy,8.5,s,{dk:dark}])};
  arm(P.armB,1);leg(P.legB,1);
  O.push(['g',P.lean||0,HZ[0]]);
  H.back.forEach(o=>O.push(o));
  O.push(['p','M92 68H106V94H92Z',s]);
  O.push(['p','M79 90Q100 80 118 90Q127 116 117 154H83Q73 122 79 90Z',s]);
  if(c.shirt){O.push(['p','M80 92Q100 83 117 92Q125 116 117 146H83Q74 120 80 92Z',c.shirt]);if(c.aluna)O.push(['p','M84 128H121',null,{o:.3}])}
  else O.push(['p','M102 110Q111 119 118 111',null,{o:.35}]);
  O.push(['G']);
  leg(P.legF,0);
  O.push(['p','M82 150H118L124 190H76Z',sh]);O.push(['p','M82 149H118V158H82Z','#000',{o:.22,ns:1}]);
  O.push(['g',P.lean||0,HZ[0]]);
  O.push(['e',102,50,24,29,s]);
  O.push(['p','M124 46Q131 54 125 59',s]);
  H.front.forEach(o=>O.push(o));
  O.push(['c',97,52,6,s]);
  O.push(['e',115,51,3.6,4,'#fff',0,{ns:1}]);O.push(['c',116.6,51.4,2.4,e,{ns:1}]);
  O.push(['p','M109 42L121 44',null,{sw:3}]);
  O.push(['p','M114 67Q118 68 122 66',null,{sw:2}]);
  beardSide(c,h).forEach(o=>O.push(o));
  if(P.tired)O.push(['c',128,40,4,'#8ecbff',{ns:1}]);
  arm(P.armF,0);
  O.push(['G']);
  return O;
}
/* lista de peças -> SVG */
function opsSVG(O){
  const st=x=>x&&x.ns?' stroke="none"':x&&x.sw?` stroke-width="${x.sw}" stroke-linecap="round"`:'';
  const op=x=>x&&x.o?` opacity="${x.o}"`:'',dk=(x,f)=>x&&x.dk?f:'';
  return O.map(o=>{switch(o[0]){
    case 'p':return `<path d="${o[1]}" fill="${o[2]||'none'}"${st(o[3])}${op(o[3])}/>`+dk(o[3],`<path d="${o[1]}" fill="#000" opacity=".22" stroke="none"/>`);
    case 'c':return `<circle cx="${o[1]}" cy="${o[2]}" r="${o[3]}" fill="${o[4]}"${st(o[5])}/>`+dk(o[5],`<circle cx="${o[1]}" cy="${o[2]}" r="${o[3]}" fill="#000" opacity=".22" stroke="none"/>`);
    case 'e':return `<ellipse cx="${o[1]}" cy="${o[2]}" rx="${o[3]}" ry="${o[4]}" fill="${o[5]}"${st(o[7])}/>`+dk(o[7],`<ellipse cx="${o[1]}" cy="${o[2]}" rx="${o[3]}" ry="${o[4]}" fill="#000" opacity=".22" stroke="none"/>`);
    case 'l':{const p=o[1].map(q=>q.join(',')).join(' '),w=o[2];return `<polyline points="${p}" fill="none" stroke="${L}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${p}" fill="none" stroke="${o[3]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`+(o[4]?`<polyline points="${p}" fill="none" stroke="#000" opacity=".22" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`:'')}
    case 'g':return `<g transform="rotate(${o[1]} ${o[2][0]} ${o[2][1]})">`;
    case 'G':return '</g>';}}).join('');
}
/* lista de peças -> canvas (mesma escala de 200 x 262 do SVG) */
const P2D={};const p2d=d=>P2D[d]||(P2D[d]=new Path2D(d));
function opsCanvas(x,O){
  x.save();x.lineJoin='round';x.lineCap='round';x.strokeStyle=L;
  const fin=(path,fill,m,shape)=>{m=m||{};x.save();if(m.o)x.globalAlpha=m.o;
    if(fill&&fill!=='none'){x.fillStyle=fill;shape?(x.beginPath(),shape(),x.fill()):x.fill(path)}
    if(!m.ns){x.lineWidth=m.sw||2.5;shape?(x.beginPath(),shape(),x.stroke()):x.stroke(path)}
    if(m.dk){x.globalAlpha=.22;x.fillStyle='#000';shape?(x.beginPath(),shape(),x.fill()):x.fill(path)}
    x.restore()};
  for(const o of O){switch(o[0]){
    case 'p':fin(p2d(o[1]),o[2],o[3]);break;
    case 'c':fin(null,o[4],o[5],()=>x.arc(o[1],o[2],o[3],0,7));break;
    case 'e':fin(null,o[5],o[7],()=>x.ellipse(o[1],o[2],o[3],o[4],0,0,7));break;
    case 'l':{const line=()=>{x.beginPath();o[1].forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]))};
      line();x.strokeStyle=L;x.lineWidth=o[2]+5;x.stroke();x.strokeStyle=o[3];x.lineWidth=o[2];x.stroke();
      if(o[4]){x.save();x.globalAlpha=.22;x.strokeStyle='#000';x.stroke();x.restore()}x.strokeStyle=L;break}
    case 'g':x.save();x.translate(o[2][0],o[2][1]);x.rotate(o[1]*Math.PI/180);x.translate(-o[2][0],-o[2][1]);break;
    case 'G':x.restore();break;}}
  x.restore();
}
/* de costas */
function fighterBack(c){
  const s=SK[c.skin]||SK[0],h=HC[c.hairC]||HC[0],sh=CL[c.shorts]||CL[0],g=CL[c.gloves]||CL[0];
  const limb=(p,w)=>`<polyline points="${p}" fill="none" stroke="${L}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${p}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const strand=p=>`<polyline points="${p}" fill="none" stroke="${L}" stroke-width="12" stroke-linecap="round"/><polyline points="${p}" fill="none" stroke="${h}" stroke-width="8" stroke-linecap="round"/>`;
  const cap=`<path d="M75 50Q74 17 100 17Q126 17 125 50Q122 70 100 72Q78 70 75 50Z" fill="${h}"/>`;
  const hair=['',cap,
    `<path d="M74 48L76 24L84 30L88 12L96 24L102 7L108 24L116 12L118 30L126 24L126 48Z" fill="${h}"/>`+cap,
    `<path d="M93 74L94 7L100 2L106 7L107 74Z" fill="${h}"/>`,
    `<circle cx="100" cy="40" r="40" fill="${h}"/>`,
    `<path d="M72 46Q64 108 82 114H118Q136 108 128 46Q126 18 100 17Q74 18 72 46Z" fill="${h}"/>`,
    `<circle cx="100" cy="13" r="11" fill="${h}"/>`+cap,
    `<path d="M78 34Q78 4 104 5Q128 6 124 34Z" fill="${h}"/>`+cap,
    cap+strand('80,46 72,100')+strand('90,56 86,108')+strand('110,56 114,108')+strand('120,46 128,100'),
    cap][c.hair]||'';
  return `<svg viewBox="0 0 200 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lutador de costas">
  <ellipse cx="100" cy="248" rx="62" ry="9" fill="#000" opacity=".25"/>
  <g class="bob" stroke="${L}" stroke-width="2.5" stroke-linejoin="round">
  <circle cx="76" cy="106" r="16" fill="${g}"/><circle cx="124" cy="106" r="16" fill="${g}"/>
  ${limb('66,98 48,138 74,110',18)}${limb('134,98 152,138 126,110',18)}
  ${limb('86,180 80,236',20)}${limb('114,180 120,236',20)}<ellipse cx="80" cy="240" rx="12" ry="7" fill="${s}"/><ellipse cx="120" cy="240" rx="12" ry="7" fill="${s}"/>
  <rect x="91" y="68" width="18" height="26" fill="${s}"/>
  <path d="M62 92Q100 82 138 92L130 156H70Z" fill="${s}"/>
  <path d="M100 100V150M80 108Q88 118 96 110M104 110Q112 118 120 108" fill="none" opacity=".3"/>
  <path d="M68 150H132L137 192H63Z" fill="${sh}"/><path d="M100 160V192" fill="none" opacity=".35"/>
  <rect x="68" y="149" width="64" height="9" fill="#000" opacity=".22" stroke="none"/>
  <circle cx="75" cy="52" r="6" fill="${s}"/><circle cx="125" cy="52" r="6" fill="${s}"/>
  <ellipse cx="100" cy="50" rx="25" ry="29" fill="${s}"/>
  ${hair}
  </g></svg>`;
}
/* vista: f = frente, r = lado direito, l = lado esquerdo, b = costas */
function fighterView(c,v){
  if(v==='b')return fighterBack(c);
  if(v!=='l'&&v!=='r')return fighter(c);
  const body=opsSVG(sideOps(c,SIDE_IDLE));
  return `<svg viewBox="0 0 200 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lutador de lado">
  <ellipse cx="100" cy="248" rx="46" ry="9" fill="#000" opacity=".25"/>
  <g class="bob" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"><g${v==='l'?' transform="translate(200 0) scale(-1 1)"':''}>${body}</g></g></svg>`;
}


const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
