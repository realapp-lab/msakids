/* Conteúdo MSA Kids: dezesseis fases, resumo ilustrado e orientação falada em cada tela. */
(function(){
  var tone=function(f,d,g,w){return{f:f,d:d,g:g||.2,w:w||"sine",dec:1}};
  var seq=function(fs,step,d,g){return fs.map(function(f,i){return{f:f,at:i*step,d:d,g:g||.2,w:"triangle",dec:1}})};
  var PHASES=[
    {title:"Música e som",icon:"🎵",sub:"Ouça, descubra e compare sons",intro:"Música é arte feita com sons que podem expressar sentimentos. Vamos ouvir sons diferentes e descobrir como a música ganha vida!",question:"Ouça o exemplo musical. Qual desenho combina com o que você ouviu?",items:[
      {n:"Melodia",e:"🎶",tag:"NOTAS EM SEQUÊNCIA",v:"Melodia: notas que vêm uma depois da outra.",s:seq([262,294,330,349],.28,.3,.22)},
      {n:"Harmonia",e:"🎹",tag:"SONS JUNTOS",v:"Harmonia: sons tocados juntos.",s:[262,330,392].map(function(f){return tone(f,1,.12,"triangle")})},
      {n:"Ritmo",e:"🥁",tag:"BATIDAS",v:"Ritmo: sons e silêncios organizados no tempo.",s:[0,.35,.7,1.05].map(function(t){return{f:150,at:t,d:.16,g:.38,w:"triangle",dec:1}})},
      {n:"Som da natureza",e:"🐦",tag:"SOM NATURAL",v:"O passarinho faz um som da natureza.",s:seq([880,1175,988],.2,.2,.16)},
      {n:"Som musical",e:"🎻",tag:"INSTRUMENTO",v:"O violino produz um som musical.",s:tone(587,.9,.17,"sawtooth")},
      {n:"Ruído",e:"🚗",tag:"SOM DO COTIDIANO",v:"Um motor faz um som diferente do som de um instrumento.",s:{f:120,d:.6,g:.22,w:"sawtooth",lp:700,dec:1}}
    ]},
    {title:"Figuras e pulsações",icon:"🎼",sub:"Som, silêncio e duração",intro:"As figuras musicais mostram sons longos e curtos. As pausas mostram o silêncio. Vamos escutar e sentir a pulsação, como o coração da música!",question:"Escute. Qual figura combina com este som ou silêncio?",items:[
      {n:"Som longo",e:"𝅝",tag:"SEMIBREVE",v:"A semibreve dura bastante tempo.",s:tone(440,1.35,.18)},
      {n:"Som médio",e:"𝅗𝅥",tag:"MÍNIMA",v:"A mínima dura menos que a semibreve.",s:tone(523,.72,.2)},
      {n:"Som curto",e:"♩",tag:"SEMÍNIMA",v:"A semínima tem um pulso curtinho.",s:tone(659,.34,.22)},
      {n:"Duas batidinhas",e:"♫",tag:"COLCHEIAS",v:"Duas colcheias fazem duas batidinhas rápidas.",s:seq([523,523],.18,.14,.22)},
      {n:"Pausa",e:"🤫",tag:"SILÊNCIO",v:"A pausa representa o silêncio na música.",s:{f:440,d:.55,g:0}}
    ]},
    {title:"Endecagrama e solfejo",icon:"📜",sub:"Aprenda as sete notas e encontre-as na pauta",intro:"Vamos conhecer as sete notinhas: Dó, Ré, Mi, Fá, Sol, Lá e Si. Cada uma tem seu lugar na escadinha e na pauta. Depois do Si, começa outro Dó, mais agudo. A pauta tem cinco linhas e quatro espaços; contamos de baixo para cima. A clave de Sol ajuda a encontrar as notas. Toque em cada notinha para ouvir!",question:"Ouça a nota e escolha o nome que combina.",items:[
      {n:"Dó",e:"🔴",tag:"1ª NOTA",v:"Dó. É a primeira nota da escadinha.",s:tone(262,.62,.24,"triangle")},
      {n:"Ré",e:"🟠",tag:"2ª NOTA",v:"Ré vem depois do Dó e soa um pouquinho mais aguda.",s:tone(294,.62,.24,"triangle")},
      {n:"Mi",e:"🟡",tag:"3ª NOTA",v:"Mi vem depois do Ré.",s:tone(330,.62,.24,"triangle")},
      {n:"Fá",e:"🟢",tag:"4ª NOTA",v:"Fá vem depois do Mi.",s:tone(349,.62,.24,"triangle")},
      {n:"Sol",e:"🔵",tag:"5ª NOTA",v:"Sol vem depois do Fá.",s:tone(392,.62,.24,"triangle")},
      {n:"Lá",e:"🟣",tag:"6ª NOTA",v:"Lá vem depois do Sol.",s:tone(440,.62,.24,"triangle")},
      {n:"Si",e:"🟤",tag:"7ª NOTA",v:"Si vem depois do Lá. Depois do Si, a escadinha recomeça no Dó.",s:tone(494,.62,.24,"triangle")},
      {n:"Clave de Sol",e:"𝄞",tag:"CHAVE DA PAUTA",v:"A clave de Sol ajuda a encontrar o nome das notas na pauta.",s:seq([392,440,494],.22,.28,.22)},
      {n:"Solfejo",e:"🎤",tag:"CANTAR AS NOTAS",v:"No solfejo, cantamos o nome das notas.",s:seq([330,392,440],.32,.35,.2)},
      {n:"Metrônomo",e:"⏱️",tag:"PULSO REGULAR",v:"O metrônomo marca batidas regulares.",s:[0,.5,1,1.5].map(function(t){return{f:880,at:t,d:.1,g:.24,w:"sine",dec:1}})}
    ]},
    {title:"Ligaduras, intervalos e compassos",icon:"🐸",sub:"Notas que se unem e saltos musicais",intro:"A ligadura de valor junta notas iguais para prolongar o som. O ponto de aumento deixa a nota mais comprida. Um intervalo é o salto de uma nota até outra. Vamos ouvir os saltos!",question:"Escute o salto musical e escolha a imagem que combina.",items:[
      {n:"Ligadura",e:"🌈",tag:"SOM UNIDO",v:"A ligadura une notas e pode prolongar o som.",s:seq([392,392],.02,.78,.22)},
      {n:"Ponto de aumento",e:"✨",tag:"DURA MAIS",v:"O pontinho aumenta a duração da nota.",s:tone(523,1.05,.2)},
      {n:"Salto pequeno",e:"🐸",tag:"INTERVALO CURTO",v:"Um intervalo pequeno é um salto curto entre notas.",s:seq([392,440],.24,.3,.2)},
      {n:"Salto grande",e:"🦘",tag:"INTERVALO MAIOR",v:"Um intervalo maior é um salto mais largo entre notas.",s:seq([262,523],.3,.35,.2)},
      {n:"Compasso",e:"🚂",tag:"GRUPO DE TEMPOS",v:"O compasso organiza os tempos da música.",s:[0,.35,.7].map(function(t){return{f:180,at:t,d:.15,g:.28,w:"triangle",dec:1}})}
    ]},
    {title:"Tercinas e fermata",icon:"⏸️",sub:"Três notas e som sustentado",intro:"A tercina divide o tempo em três partes iguais. A fermata pede para segurar o som um pouquinho mais. Vamos perceber essas diferenças ouvindo!",question:"Qual desenho combina com o ritmo que você escutou?",items:[
      {n:"Tercina",e:"3️⃣",tag:"TRÊS NO TEMPO",v:"A tercina faz três notas caberem no mesmo tempo dividido.",s:seq([494,494,494],.12,.12,.25)},
      {n:"Fermata",e:"🕊️",tag:"SEGURA O SOM",v:"A fermata segura o som por mais tempo.",s:tone(523,1.5,.2)},
      {n:"Compasso de seis",e:"🎼",tag:"SEIS BATIDAS",v:"No compasso de seis, sentimos seis batidas agrupadas.",s:[0,.22,.44,.66,.88,1.1].map(function(t){return{f:220,at:t,d:.1,g:.25,w:"triangle",dec:1}})},
      {n:"Pausa",e:"🤫",tag:"RESPIRAÇÃO",v:"A pausa é um momento de silêncio na música.",s:{f:440,d:.55,g:0}}
    ]},
    {title:"Tons, semitons e escalas",icon:"🎹",sub:"Teclas, sustenido e bemol",intro:"No teclado, algumas notas ficam pertinho: é um semitom. Um tom é um passo maior. O sustenido sobe a nota; o bemol desce. Vamos passear pelas teclas!",question:"Escute a nota. Qual tecla ou sequência parece com ela?",items:[
      {n:"Tom",e:"↔️",tag:"PASSO MAIOR",v:"Um tom é um passo musical maior.",s:seq([262,294],.28,.35,.2)},
      {n:"Semitom",e:"👣",tag:"PASSO PEQUENO",v:"Um semitom é o menor passo entre teclas vizinhas.",s:seq([262,277],.28,.35,.2)},
      {n:"Sustenido",e:"⬆️",tag:"SOBE A NOTA",v:"O sustenido deixa a nota um pouquinho mais aguda.",s:tone(554,.45,.2)},
      {n:"Bemol",e:"⬇️",tag:"DESCE A NOTA",v:"O bemol deixa a nota um pouquinho mais grave.",s:tone(494,.45,.2)},
      {n:"Escala",e:"🌈",tag:"NOTAS EM ORDEM",v:"A escala é uma sequência de notas em ordem.",s:seq([262,294,330,349,392],.18,.2,.18)}
    ]},
    {title:"Armadura e compassos grandes",icon:"🎼",sub:"Nove e doze tempos",intro:"A armadura de clave mostra alterações que valem para a música. Há compassos com grupos diferentes de tempos, como nove e doze. Vamos ouvir os grupos de batidas!",question:"Conte as batidas. Qual grupo musical combina com o som?",items:[
      {n:"Armadura",e:"🔑",tag:"SINAIS NA CLAVE",v:"A armadura aparece junto da clave e orienta algumas notas.",s:seq([392,440,494],.2,.22,.18)},
      {n:"Nove tempos",e:"9️⃣",tag:"GRUPO DE NOVE",v:"Este exemplo tem nove batidas organizadas.",s:[0,.14,.28,.42,.56,.7,.84,.98,1.12].map(function(t){return{f:180,at:t,d:.09,g:.2,w:"triangle",dec:1}})},
      {n:"Doze tempos",e:"🔟",tag:"GRUPO DE DOZE",v:"Este exemplo tem doze batidas organizadas.",s:[0,.12,.24,.36,.48,.6,.72,.84,.96,1.08,1.2,1.32].map(function(t){return{f:220,at:t,d:.08,g:.19,w:"triangle",dec:1}})},
      {n:"Solfejo",e:"🙌",tag:"MOVIMENTO DA MÚSICA",v:"O movimento do solfejo ajuda a acompanhar os tempos.",s:[262,330,392,330].map(function(f,i){return{f:f,at:i*.24,d:.2,g:.2,w:"sine",dec:1}})}
    ]},
    {title:"Tonalidade e acidentes",icon:"🎨",sub:"Notas alteradas e bequadro",intro:"A tonalidade ajuda a organizar as notas da música. Sustenido sobe, bemol desce, e bequadro desfaz essas alterações. Vamos ouvir como uma nota muda!",question:"Ouça a nota. Qual sinal ou tonalidade combina com ela?",items:[
      {n:"Nota natural",e:"⚪",tag:"SEM ALTERAÇÃO",v:"A nota natural está sem sustenido nem bemol.",s:tone(523,.42,.2)},
      {n:"Sustenido",e:"⬆️",tag:"NOTA MAIS ALTA",v:"O sustenido sobe a nota em um semitom.",s:tone(554,.42,.2)},
      {n:"Bemol",e:"⬇️",tag:"NOTA MAIS BAIXA",v:"O bemol abaixa a nota em um semitom.",s:tone(494,.42,.2)},
      {n:"Bequadro",e:"↔️",tag:"VOLTA AO NATURAL",v:"O bequadro cancela o sustenido ou o bemol.",s:seq([554,523],.3,.32,.2)},
      {n:"Tonalidade",e:"🏠",tag:"CASA DA MÚSICA",v:"A tonalidade é como a casa das notas da música.",s:seq([262,330,392,523],.22,.24,.17)}
    ]},
    {title:"Ritornello e repetição",icon:"🔁",sub:"Caminho de ida e volta",intro:"O ritornello é um sinal que mostra que um trecho da música deve ser repetido. Vamos escutar um pedacinho e depois ouvi-lo de novo!",question:"Qual desenho mostra que a música volta e repete?",items:[
      {n:"Ritornello",e:"🔁",tag:"TOCA DE NOVO",v:"O ritornello manda repetir um trecho da música.",s:seq([392,330,392,330],.22,.2,.2)},
      {n:"Caminho de ida",e:"➡️",tag:"SEGUE EM FRENTE",v:"Este trecho segue para a frente, sem voltar.",s:seq([262,330,392],.24,.22,.2)},
      {n:"Volta",e:"↩️",tag:"RETORNA",v:"A música retorna ao sinal para tocar o trecho novamente.",s:seq([392,330,262,392,330,262],.16,.16,.19)},
      {n:"Final",e:"🏁",tag:"TERMINA",v:"A barra final mostra o fim do trecho musical.",s:tone(262,.9,.22)}
    ]},
    {title:"Dinâmica e expressão",icon:"🎚️",sub:"Forte, suave, crescendo e diminuindo",intro:"A dinâmica mostra se a música fica forte ou suave. No crescendo, o som vai ficando mais forte. No decrescendo, vai ficando mais suave. Vamos ouvir!",question:"Escute com atenção. Qual desenho combina com a força do som?",items:[
      {n:"Suave",e:"🤫",tag:"PIANO",v:"Suave: tocamos com som baixinho.",s:tone(440,.65,.045)},
      {n:"Forte",e:"📣",tag:"FORTE",v:"Forte: tocamos com som mais intenso.",s:tone(440,.65,.28)},
      {n:"Crescendo",e:"📈",tag:"FICA MAIS FORTE",v:"Crescendo: o som aumenta aos pouquinhos.",s:[.04,.08,.13,.2,.29].map(function(g,i){return{f:392,at:i*.22,d:.2,g:g,w:"triangle",dec:1}})},
      {n:"Decrescendo",e:"📉",tag:"FICA MAIS SUAVE",v:"Decrescendo: o som diminui aos pouquinhos.",s:[.29,.22,.15,.08,.04].map(function(g,i){return{f:392,at:i*.22,d:.2,g:g,w:"triangle",dec:1}})}
    ]},
    {title:"Acento métrico",icon:"🥁",sub:"Sentir batidas fortes e suaves",intro:"A música tem batidas que podem ser fortes ou suaves. O acento métrico ajuda a sentir o começo de cada compasso. Vamos bater palmas e ouvir grupos de dois, três e quatro tempos!",question:"Ouça as batidas. Qual desenho mostra o acento que você escutou?",items:[
      {n:"Tempo forte",e:"👏",tag:"BATE MAIS FORTE",v:"O primeiro tempo do compasso costuma ser o mais forte.",s:[{f:190,at:0,d:.18,g:.38,w:"triangle",dec:1},{f:190,at:.35,d:.18,g:.17,w:"triangle",dec:1},{f:190,at:.7,d:.18,g:.17,w:"triangle",dec:1},{f:190,at:1.05,d:.18,g:.17,w:"triangle",dec:1}]},
      {n:"Compasso binário",e:"2️⃣",tag:"FORTE, SUAVE",v:"No compasso binário, sentimos dois tempos: forte e suave.",s:[{f:190,at:0,d:.18,g:.38,w:"triangle",dec:1},{f:190,at:.35,d:.18,g:.17,w:"triangle",dec:1}]},
      {n:"Compasso ternário",e:"3️⃣",tag:"FORTE, SUAVE, SUAVE",v:"No compasso ternário, sentimos três tempos: forte, suave e suave.",s:[{f:190,at:0,d:.18,g:.38,w:"triangle",dec:1},{f:190,at:.35,d:.18,g:.17,w:"triangle",dec:1},{f:190,at:.7,d:.18,g:.17,w:"triangle",dec:1}]},
      {n:"Compasso quaternário",e:"4️⃣",tag:"QUATRO TEMPOS",v:"No compasso quaternário, sentimos quatro tempos. O primeiro é forte.",s:[{f:190,at:0,d:.18,g:.38,w:"triangle",dec:1},{f:190,at:.35,d:.18,g:.17,w:"triangle",dec:1},{f:190,at:.7,d:.18,g:.25,w:"triangle",dec:1},{f:190,at:1.05,d:.18,g:.17,w:"triangle",dec:1}]}
    ]},
    {title:"Síncopa e contratempo",icon:"🪇",sub:"Brincar com o lugar das batidas",intro:"Às vezes, a música destaca uma parte fraquinha do tempo e surpreende nossos ouvidos. Na síncopa, o som começa numa parte fraca e continua sobre uma parte forte. No contratempo, ouvimos som na parte fraca enquanto a parte forte fica em silêncio. Vamos escutar com atenção!",question:"Qual exemplo combina com o que a professora explicou?",items:[
      {n:"Pulso regular",e:"💓",tag:"BATIDAS NO LUGAR",v:"No pulso regular, as batidas chegam sempre no mesmo lugar.",s:[0,.4,.8,1.2].map(function(t){return{f:180,at:t,d:.16,g:.25,w:"triangle",dec:1}})},
      {n:"Síncopa",e:"🪇",tag:"SURPRESA NO TEMPO",v:"Na síncopa, o som começa na parte fraca e continua quando chega a parte forte.",s:[{f:440,at:.2,d:.6,g:.27,w:"triangle",dec:1},{f:180,at:.4,d:.12,g:.2,w:"triangle",dec:1},{f:180,at:.8,d:.12,g:.2,w:"triangle",dec:1},{f:180,at:1.2,d:.12,g:.2,w:"triangle",dec:1}]},
      {n:"Contratempo",e:"🤫",tag:"SOM E SILÊNCIO",v:"No contratempo, o som aparece na parte fraca e a parte forte fica em silêncio.",s:[{f:440,at:.2,d:.12,g:.27,w:"triangle",dec:1},{f:440,at:.6,d:.12,g:.27,w:"triangle",dec:1},{f:440,at:1,d:.12,g:.27,w:"triangle",dec:1}]},
      {n:"Pausa",e:"🤫",tag:"UM MOMENTO DE SILÊNCIO",v:"A pausa mostra um momento de silêncio na música.",s:{f:440,d:.55,g:0}}
    ]},
    {title:"Ritmos iniciais",icon:"🪘",sub:"Ta, ti-ti, som longo e silêncio",intro:"Vamos montar ritmos curtinhos com palmas! Uma batida pode ser TA. Duas batidinhas rápidas podem ser TI-TI. Também podemos segurar o som ou fazer silêncio. Ouça e imite!",question:"Escute o padrão e escolha o ritmo que combina.",items:[
      {n:"TA",e:"👏",tag:"UMA BATIDA",v:"TA: uma batida no pulso.",s:{f:220,d:.28,g:.3,w:"triangle",dec:1}},
      {n:"TI-TI",e:"👏👏",tag:"DUAS BATIDAS RÁPIDAS",v:"TI-TI: duas batidinhas rápidas no mesmo pulso.",s:[{f:220,at:0,d:.12,g:.28,w:"triangle",dec:1},{f:220,at:.16,d:.12,g:.28,w:"triangle",dec:1}]},
      {n:"TA-A",e:"🎵",tag:"SEGURA O SOM",v:"TA-A: fazemos um som e seguramos por mais tempo.",s:{f:330,d:.65,g:.24,w:"triangle",dec:1}},
      {n:"Pausa",e:"🤫",tag:"SILÊNCIO",v:"Na pausa, não batemos: esperamos em silêncio.",s:{f:220,d:.5,g:0}},
      {n:"Ritmo misturado",e:"🥁",tag:"OUÇA A SEQUÊNCIA",v:"Este ritmo mistura uma batida, duas rápidas e outra batida.",s:[{f:220,at:0,d:.18,g:.28,w:"triangle",dec:1},{f:220,at:.42,d:.1,g:.25,w:"triangle",dec:1},{f:220,at:.56,d:.1,g:.25,w:"triangle",dec:1},{f:220,at:.95,d:.18,g:.28,w:"triangle",dec:1}]}
    ]},
    {title:"Notas pontuadas",icon:"🎶",sub:"O pontinho faz o som durar mais",intro:"Quando colocamos um ponto ao lado de uma nota, ela fica mais comprida: o ponto acrescenta metade do valor da nota. Uma semínima pontuada dura um tempo e meio. Vamos ouvir a diferença!",question:"Qual desenho mostra a nota com ponto ou sua duração?",items:[
      {n:"Semínima",e:"♩",tag:"UM TEMPO",v:"A semínima sem ponto vale um tempo neste exemplo.",s:tone(440,.42,.22,"triangle")},
      {n:"Semínima pontuada",e:"♩·",tag:"UM TEMPO E MEIO",v:"O ponto acrescenta metade do valor. A semínima pontuada dura um tempo e meio.",s:tone(440,.66,.22,"triangle")},
      {n:"Mínima pontuada",e:"𝅗𝅥·",tag:"MAIS METADE",v:"O ponto também aumenta a duração da mínima, acrescentando metade do seu valor.",s:tone(392,1.05,.2,"triangle")},
      {n:"Ligadura",e:"〰️",tag:"UNE NOTAS IGUAIS",v:"A ligadura também pode prolongar o som, unindo notas iguais.",s:seq([440,440],.02,.62,.22)}
    ]},
    {title:"Andamento",icon:"🏃",sub:"Lento, moderado, rápido e mudanças",intro:"Andamento é a velocidade da música. Ela pode caminhar devagar, andar num passo moderado ou correr bem rápido. Às vezes, a música acelera ou vai ficando mais lenta. Vamos acompanhar o pulso!",question:"Ouça a velocidade. Qual desenho combina com este andamento?",items:[
      {n:"Lento",e:"🐢",tag:"PASSO DEVAGAR",v:"Lento: as batidas vêm devagar.",s:[0,.8,1.6].map(function(t){return{f:220,at:t,d:.12,g:.24,w:"triangle",dec:1}})},
      {n:"Moderado",e:"🚶",tag:"PASSO TRANQUILO",v:"Moderado: as batidas seguem num passo tranquilo.",s:[0,.45,.9,1.35].map(function(t){return{f:220,at:t,d:.12,g:.24,w:"triangle",dec:1}})},
      {n:"Rápido",e:"🐇",tag:"PASSO LIGEIRO",v:"Rápido: as batidas vêm juntinhas e ligeiras.",s:[0,.2,.4,.6,.8,1].map(function(t){return{f:220,at:t,d:.1,g:.24,w:"triangle",dec:1}})},
      {n:"Accelerando",e:"📈",tag:"VAI ACELERANDO",v:"Accelerando: a música vai ficando mais rápida aos poucos.",s:[0,.65,1.15,1.55,1.85].map(function(t){return{f:220,at:t,d:.12,g:.24,w:"triangle",dec:1}})},
      {n:"Rallentando",e:"📉",tag:"VAI DESACELERANDO",v:"Rallentando: a música vai ficando mais lenta aos poucos.",s:[0,.2,.6,1.15,1.8].map(function(t){return{f:220,at:t,d:.12,g:.24,w:"triangle",dec:1}})}
    ]},
    {title:"Frase e interpretação",icon:"🎭",sub:"Tocar com intenção e expressão",intro:"Uma frase musical é como uma pequena ideia: tem um começo, um caminho e um final. Ao interpretar, tocamos com cuidado e expressão, percebendo quando respirar, ligar os sons ou deixá-los mais curtinhos. Vamos ouvir a música contar uma ideia!",question:"Qual desenho combina com o jeito de tocar?",items:[
      {n:"Frase musical",e:"💬",tag:"IDEIA MUSICAL",v:"A frase musical é uma ideia que começa, se desenvolve e termina.",s:seq([262,294,330,392],.28,.24,.2)},
      {n:"Respirar",e:"🌬️",tag:"PAUSA NATURAL",v:"A respiração ajuda a separar frases e preparar a próxima ideia musical.",s:[{f:330,d:.32,g:.2,w:"sine"},{f:440,at:.55,d:.32,g:.2,w:"sine"},{f:392,at:1.1,d:.32,g:.2,w:"sine"}]},
      {n:"Legato",e:"🌊",tag:"SONS LIGADOS",v:"Legato: tocamos as notas de um jeito ligado e suave.",s:seq([330,349,392,440],.18,.24,.2)},
      {n:"Staccato",e:"🫧",tag:"SONS CURTINHOS",v:"Staccato: tocamos as notas curtinhas e separadas.",s:seq([330,349,392,440],.18,.08,.24)},
      {n:"Expressão",e:"🎨",tag:"MÚSICA COM SENTIMENTO",v:"Interpretar é tocar com intenção, respeitando o andamento e a expressão da música.",s:[{f:330,d:.25,g:.12,w:"sine"},{f:392,at:.3,d:.32,g:.2,w:"sine"},{f:440,at:.68,d:.55,g:.28,w:"sine"}]}
    ]}
  ];
  var ZONES=[{title:"Música e sons",icon:"🎵",intro:"Vamos descobrir como a música é feita e brincar com as figuras musicais.",phases:[0,1]},
    {title:"Notas e leitura",icon:"📜",intro:"Vamos aprender as sete notas, encontrar seu lugar na pauta e acompanhar a pulsação.",phases:[2,3]},
    {title:"Ritmos e compassos",icon:"🥁",intro:"Vamos sentir as batidas, brincar com ritmos, síncopas e notas que duram mais.",phases:[4,10,11,12,13]},
    {title:"Escalas e andamento",icon:"🎹",intro:"Vamos descobrir os passos entre notas e passear por músicas lentas e rápidas.",phases:[5,6,7,14]},
    {title:"Repetição e expressão",icon:"🎚️",intro:"Vamos reconhecer repetições e tocar com expressão até o final da aventura.",phases:[8,9,15]}];
  var SUMMARY=[
    ["Música, som e notas","Música expressa sentimentos com sons. O som tem timbre, duração, altura e intensidade. Melodia, harmonia e ritmo são elementos musicais; notas e claves ajudam a escrever música."],
    ["Figuras e compasso","Figuras representam sons e pausas representam silêncio. Cada figura tem uma duração. O compasso organiza tempos, e a pulsação marca batidas regulares."],
    ["Endecagrama e solfejo","O endecagrama reúne onze linhas para comparar notas nas claves. Solfejo é cantar as notas; leitura rítmica é falar o ritmo; o metrônomo marca pulsos regulares."],
    ["Ligadura, ponto e intervalos","A ligadura pode unir ou prolongar notas. O ponto aumenta a duração. Intervalo é a distância entre duas notas, e o compasso agrupa tempos."],
    ["Tercinas e fermata","A tercina divide o tempo em três partes. A fermata segura uma nota por mais tempo. O compasso organiza as batidas da música."],
    ["Escalas e acidentes","Tons e semitons são passos entre notas. Sustenido eleva uma nota; bemol abaixa. As escalas organizam notas em sequência."],
    ["Armadura de clave","A armadura fica perto da clave e indica alterações de notas. Os compassos de nove e doze agrupam várias pulsações."],
    ["Tonalidade e alterações","A tonalidade organiza as notas em torno de uma nota principal. Acidentes podem alterar notas, e o bequadro cancela uma alteração."],
    ["Ritornello","O ritornello é um sinal de repetição: ele mostra que um trecho da música deve ser tocado novamente."],
    ["Dinâmica","Dinâmica é a força do som. Piano quer dizer suave; forte quer dizer intenso. Crescendo aumenta aos poucos e decrescendo diminui."],
    ["Acento métrico","Os tempos podem ter forças diferentes. O acento métrico ajuda a sentir quais batidas ficam mais marcadas no compasso."],
    ["Síncopa e contratempo","Síncopa e contratempo brincam com batidas fracas e fortes, criando um ritmo que parece mudar o lugar do pulso."],
    ["Ritmos iniciais","Ritmos iniciais combinam sons e pausas para formar pequenos padrões que podemos bater, falar e tocar."],
    ["Notas pontuadas","O ponto colocado depois da nota aumenta sua duração. O som fica um pouco mais comprido."],
    ["Andamento","Andamento é a velocidade da música: pode ser lento, moderado ou rápido. O metrônomo ajuda a manter uma velocidade regular."],
    ["Frase e interpretação","Uma frase musical é uma ideia que faz sentido. Interpretar é tocar com expressão, respeitando intenção, intensidade e velocidade."]
  ];
  var app=document.getElementById("app"),curSummary=0,summaryZoomLevel=1,G=null,profilePickerOpen=false;
  function person(){return typeof P==="function"?P():null}
  function name(){var p=person();return p&&p.name?p.name:"amiguinho"}
  function mascotName(){var p=person();return p&&CO[p.co]?CO[p.co].n:"seu bichinho"}
  function ensureProgress(p){if(!p.prog||typeof p.prog!=="object")p.prog={};for(var i=0;i<16;i++)if(typeof p.prog[i]!=="number")p.prog[i]=0}
  function esc(s){return String(s).replace(/[&<>\"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function speak(text){try{if(typeof window.MSA_NATURAL_SPEAK==="function"){window.MSA_NATURAL_SPEAK(text);return}if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang="pt-BR";u.rate=.97;u.pitch=1.02;u.volume=1;var voice=typeof msaBestPortugueseVoice==="function"?msaBestPortugueseVoice():null;if(voice)u.voice=voice;window.speechSynthesis.speak(u)}catch(e){}}
  function shell(title,back,content){return'<main class="screen"><div class="top"><button class="back" onclick="'+back+'">⬅ Voltar</button><span class="pill">'+title+'</span></div>'+content+'</main>'}
  function petBubble(text){var p=person();return'<div class="teacher-card">'+(p?kid(p,68):'<span style="font-size:50px">🦉</span>')+'<div class="speech">'+esc(text)+'<br><span class="speaker-label">🦉 Professora Coruja fala</span></div></div>'}
  function scoreStars(i){var p=person();return p&&p.prog?Number(p.prog[i]||0):0}
  function stars(n){return "⭐".repeat(Math.max(0,Math.min(3,n)))+"☆".repeat(Math.max(0,3-n))}
  function playExample(s){try{if(s&&typeof play==="function")play(s)}catch(e){}}
  function shuffled(arr){var out=arr.slice();for(var i=out.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),tmp=out[i];out[i]=out[j];out[j]=tmp}return out}
  function normalizePlayers(){if(typeof S!=="undefined"&&S.pl)S.pl.forEach(ensureProgress)}
  function start(){normalizePlayers();if(!S.pl.length){create();speak("Oi, amiguinho! Vamos começar a aventura. Primeiro, diga seu nome e escolha seu companheiro.");return}
    var html='<main class="screen"><div class="center"><h1>Quem vai brincar?</h1><p>Toque no seu bichinho.</p></div><div class="zone-grid">';
    S.pl.forEach(function(p,i){html+='<button class="phase-card" onclick="enter('+i+')">'+kid(p,72)+'<strong>'+esc(p.name)+'</strong><span class="phase-small">'+(Object.values(p.prog||{}).reduce(function(a,b){return a+(Number(b)||0)},0))+' estrelas</span></button>'});
    html+='</div><button class="big sun" onclick="create()">➕ Novo amiguinho</button></main>';app.innerHTML=html;speak("Quem vai brincar hoje? Toque no seu bichinho para entrar.");
  }
  function enter(i){S.cur=i;normalizePlayers();home();speak("Oi, "+name()+"! "+mascotName()+" está pronto para brincar. Escolha uma aventura ou abra o botão Resumo.")}
  function loginScreen(){normalizePlayers();try{if('speechSynthesis' in window)window.speechSynthesis.cancel()}catch(e){}if(!S.pl.length){profilePickerOpen=false;create();speak("Oi, amiguinho! Diga seu nome e escolha seu bichinho para começar.");return}var html='<main class="profile-picker"><div class="center picker-heading"><h1>Quem vai brincar?</h1><p>Toque no seu bichinho para entrar.</p></div><div class="profile-list">';S.pl.forEach(function(p,i){ensureProgress(p);html+='<article class="profile-entry"><button class="profile-enter" type="button" onclick="enter('+i+')">'+kid(p,68)+'<strong>'+esc(p.name)+'</strong><span>Toque para entrar · ⭐ '+(Object.values(p.prog||{}).reduce(function(a,b){return a+(Number(b)||0)},0))+'</span></button><button class="profile-delete" type="button" aria-label="Excluir perfil de '+esc(p.name)+'" title="Excluir perfil" onclick="deleteProfile('+i+')">🗑️</button></article>'});html+='</div><button class="big sun" onclick="newProfile()">➕ Novo amiguinho</button></main>';app.innerHTML=html;speak("Quem vai brincar? Toque no seu bichinho para entrar, ou escolha novo amiguinho.")}
  function newProfile(){profilePickerOpen=true;create()}
  function deleteProfile(i){var p=S.pl[i];if(!p)return;if(!confirm("Excluir o perfil de "+p.name+" e todo o progresso salvo neste aparelho? Esta ação não pode ser desfeita."))return;S.pl.splice(i,1);S.cur=-1;save();loginScreen();speak(S.pl.length?"Perfil excluído. Escolha quem vai brincar.":"Perfil excluído. Você pode criar um novo amiguinho quando quiser.")}
  function closeGame(){loginScreen()}
  function home(){var p=person();if(!p){create();return}ensureProgress(p);
    var s=stageMarkup(MSA_ASSETS.map,"Mapa ilustrado MSA Kids com cinco mundos musicais.","home-screen");
    s+='<button class="close-game" aria-label="Fechar e voltar à tela de login" title="Fechar" onclick="closeGame()">×</button>';
    s+='<button class="hit" style="left:5%;top:1%;width:23%;height:6.3%" aria-label="Trocar login" title="Trocar login" onclick="loginScreen()"></button>';
    s+='<button class="hit" style="left:69%;top:1%;width:28%;height:6.3%" aria-label="Ouvir as instruções" onclick="welcomeVoice()"></button>';
    var rows=[43.3,53.4,63.2,72.6,82.4];
    ZONES.forEach(function(z,i){s+='<button class="hit" style="left:16%;top:'+rows[i]+'%;width:71%;height:9.2%" aria-label="Abrir mundo '+esc(z.title)+'" onclick="zone('+i+')"></button>'});
    s+='<button class="hit" style="left:27%;top:91.2%;width:47%;height:8%" aria-label="Começar pela fase um" onclick="lesson(0)"></button></div>';
    app.innerHTML='<h1 class="sr-only">Aventura Musical MSA Kids</h1><div class="map-home">'+s+'<button class="map-summary" aria-label="Abrir o resumo do MSA" onclick="res()">📚 Resumo do MSA</button></div>';speak("Olá, "+name()+"! "+mascotName()+" está com você. Escolha um mundo musical. Para ver o resumo, toque no botão roxo que fica abaixo do mapa.");
  }
  function welcomeVoice(){speak("Olá, "+name()+"! Eu sou a Professora Coruja. "+mascotName()+" vai brincar com você. Escolha um dos cinco mundos, toque no botão Resumo para abrir o material, ou comece pela primeira fase.")}
  function zone(i){var z=ZONES[i];if(!z)return home();var html='<div class="center"><div style="font-size:3.5rem">'+z.icon+'</div><h1 class="game-title">'+esc(z.title)+'</h1></div>'+petBubble(z.intro+' '+name()+', escolha uma fase para brincar.');html+='<div class="zone-grid">';
    z.phases.forEach(function(id){var l=PHASES[id];html+='<button class="phase-card" onclick="lesson('+id+')"><span class="phase-emoji">'+l.icon+'</span><span>Fase '+(id+1)+'</span><strong>'+esc(l.title)+'</strong><span class="phase-small">'+stars(scoreStars(id))+'</span></button>'});
    html+='</div><button class="big sun" onclick="res()">📚 Abrir o resumo</button>';
    app.innerHTML=shell("Mundo "+(i+1),"home()",html);speak(z.intro+" Toque em uma fase para ouvir a explicação.");
  }
  function phaseZone(i){if(i<2)return 0;if(i<4)return 1;if(i===4||(i>=10&&i<=13))return 2;if((i>=5&&i<=7)||i===14)return 3;return 4}
  function notesTeachMarkup(){var names=["Dó","Ré","Mi","Fá","Sol","Lá","Si","Dó"],colors=["#ff766a","#ff8d55","#f2ad45","#5aa866","#3c8dce","#7963c8","#a65eae","#ff766a"],ys=[95,87.5,80,72.5,65,57.5,50,42.5],svg='<svg viewBox="0 0 360 124" role="img" aria-label="Clave de Sol e notas Dó, Ré, Mi, Fá, Sol, Lá, Si e o Dó seguinte subindo na pauta">';[20,35,50,65,80].forEach(function(y){svg+='<line x1="24" y1="'+y+'" x2="356" y2="'+y+'" stroke="#9278b5" stroke-width="1.6"/>'});svg+='<text x="2" y="79" fill="#7653a8" font-size="43" font-family="serif">𝄞</text>';names.forEach(function(n,j){var x=42+j*43.5,y=ys[j];if(j===0||j===7)svg+='<line x1="'+(x-7)+'" y1="'+y+'" x2="'+(x+7)+'" y2="'+y+'" stroke="#9278b5" stroke-width="1.5"/>';svg+='<ellipse cx="'+x+'" cy="'+y+'" rx="5.4" ry="3.8" fill="'+colors[j]+'" stroke="#523979" stroke-width=".8"/><text x="'+x+'" y="116" text-anchor="middle" fill="'+colors[j]+'" font-size="10.5" font-weight="800">'+n+'</text>'});svg+='</svg>';return'<section class="notes-theory" aria-label="Aprenda as notas musicais"><h2>Vamos subir a escadinha!</h2><p>As notas seguem nesta ordem:</p><div class="note-ladder">'+names.slice(0,7).map(function(n,i){return'<span style="--note-color:'+colors[i]+';transform:translateY(-'+(i*3)+'px)"><b>'+n+'</b></span>'}).join('')+'<span class="note-octave" style="--note-color:'+colors[7]+';transform:translateY(-24px)"><b>Dó</b><small>recomeça</small></span></div><p><b>Dó – Ré – Mi – Fá – Sol – Lá – Si.</b> Depois do Si, vem outro Dó: o ciclo se repete mais agudo. Descendo, os sons ficam mais graves.</p><h3>Onde ficam na pauta?</h3><p>A pauta tem <b>cinco linhas e quatro espaços</b>. Contamos de baixo para cima. A clave de Sol dá a chave para dar nome às notas.</p><div class="note-staff">'+svg+'</div><p class="note-caption">Cada passo sobe para uma posição vizinha: linha, espaço, linha, espaço.</p></section>'}
  function lesson(i){var l=PHASES[i],p=person();if(!l||!p){home();return}ensureProgress(p);
    var intro=l.intro+" Toque nos desenhos para ouvir cada exemplo. Quando quiser, toque em Vamos jogar.";
    var html='<div class="center"><div style="font-size:3.2rem">'+l.icon+'</div><h1 class="game-title">Fase '+(i+1)+': '+esc(l.title)+'</h1><p class="phase-progress">'+esc(l.sub)+'　'+stars(scoreStars(i))+'</p></div>'+petBubble(intro)+(i===10?notesTeachMarkup():'')+'<div class="game-options">';
    l.items.forEach(function(a,k){html+='<button class="game-option '+(i===10?'notes-example':'')+'" id="sample'+k+'" aria-label="Ouvir '+esc(a.n)+'" onclick="hear('+i+','+k+')"><span class="option-art">'+a.e+'</span><span>'+esc(a.n)+'</span><small class="phase-small">🔊 ouvir</small></button>'});
    html+='</div><button class="big sun" onclick="speak(PHASES['+i+'].intro+\' Vamos jogar!\')">🔊 Ouvir a professora</button><button class="big" onclick="game('+i+')">Vamos jogar! ▶</button><button class="big sun" onclick="res()">📚 Resumo do MSA</button>';
    app.innerHTML=shell("Fase "+(i+1),"zone("+phaseZone(i)+")",html);if(i===10){document.querySelectorAll('.notes-example').forEach(function(b){b.disabled=true});var unlock=function(){document.querySelectorAll('.notes-example').forEach(function(b){b.disabled=false})};speak(intro+" "+name()+", agora você pode tocar nas notas e escutar.",unlock);scheduleMsaAudio(unlock,25000)}else speak(intro+" "+name()+", toque nos desenhos para escutar. Depois toque em Vamos jogar.");
  }
  function hear(i,k){var a=PHASES[i]&&PHASES[i].items[k];if(!a)return;var el=document.getElementById("sample"+k);if(el){el.classList.remove("bounce");void el.offsetWidth;el.classList.add("bounce")}playExample(a.s);speak(a.v)}
  function game(i){var l=PHASES[i];if(!l)return;var total=Math.min(10,l.items.length);G={i:i,answers:shuffled(l.items.map(function(_,k){return k})).slice(0,total),round:0,total:total,errors:0,locked:false,active:true,canAnswer:false,audioToken:0};round()}
  function setAnswerButtons(enabled){document.querySelectorAll(".answer-choice").forEach(function(b){b.disabled=!enabled})}
  function soundLength(s){var list=Array.isArray(s)?s:[s],end=0;list.forEach(function(n){end=Math.max(end,(n.at||0)+(n.d||0))});return end*1000}
  var speechToken=0;
  function speak(text,after){var token=++speechToken;try{if(typeof window.MSA_NATURAL_SPEAK==="function"){window.MSA_NATURAL_SPEAK(text,function(){if(token===speechToken&&after)after()});return}if(!("speechSynthesis" in window)){if(after)after();return}window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang="pt-BR";u.rate=.94;u.pitch=1.02;u.volume=1;var voice=typeof msaBestPortugueseVoice==="function"?msaBestPortugueseVoice():null;if(voice)u.voice=voice;if(after)u.onend=function(){if(token===speechToken)after()};window.speechSynthesis.speak(u)}catch(e){if(after)after()}}
  window.cancelMsaVoice=function(){speechToken++;if(typeof window.MSA_NATURAL_CANCEL==="function")window.MSA_NATURAL_CANCEL()};
  window.onMsaAudioStopped=function(){if(G&&G.active){G.canAnswer=true;setAnswerButtons(true)}document.querySelectorAll('.notes-example').forEach(function(b){b.disabled=false})};
  function leaveGame(){if(G)G.active=false;lesson(G?G.i:0)}
  function round(){if(!G||!G.active)return;var l=PHASES[G.i],correct=G.answers[G.round],choiceCount=Math.min(4,l.items.length),distractors=shuffled(l.items.map(function(_,k){return k}).filter(function(k){return k!==correct})).slice(0,choiceCount-1),options=shuffled(distractors.concat(correct));var html='<div class="dots" aria-label="Pergunta '+(G.round+1)+' de '+G.total+'">';for(var n=0;n<G.total;n++){var dotState=n<G.round?"ok":(n===G.round?"on":"off");html+="<i class="+dotState+"></i>";}html+='</div>'+petBubble("Ouça a professora e o exemplo musical. Depois, toque no desenho que combina.")+'<div class="center"><h1 class="game-title">'+esc(l.question)+'</h1><button id="ls" class="listen round-listen" aria-label="Ouvir o som novamente" onclick="replay()">🔊</button><p class="answer-hint" aria-live="polite">A professora fala primeiro; depois o som toca.</p></div><div class="game-options">';
    options.forEach(function(k){var a=l.items[k];html+='<button class="game-option answer-choice" id="ch'+k+'" aria-label="'+esc(a.n)+'" onclick="pick('+k+')" disabled><span class="option-art">'+a.e+'</span><span>'+esc(a.n)+'</span></button>'});
    html+='</div><button class="big sun" onclick="replay()">🔊 Ouvir de novo</button>';
    app.innerHTML=shell("Fase "+(G.i+1)+" · "+(G.round+1)+" de "+G.total,"leaveGame()",html);G.locked=false;G.canAnswer=false;
    speak("Pergunta "+(G.round+1)+" de "+G.total+". "+l.question+" As opções são: "+options.map(function(k){return l.items[k].n}).join(", ")+". Agora, ouça o exemplo.",replay);
  }
  function replay(){if(!G||!G.active)return;speechToken++;try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(e){}var roundIndex=G.round,token=++G.audioToken,l=PHASES[G.i],a=l.items[G.answers[roundIndex]],b=document.getElementById("ls");G.canAnswer=false;setAnswerButtons(false);playExample(a.s);if(b){b.classList.add("play");setTimeout(function(){b.classList.remove("play")},Math.min(2200,soundLength(a.s)))}scheduleMsaAudio(function(){if(!G||!G.active||G.round!==roundIndex||G.audioToken!==token)return;G.canAnswer=true;setAnswerButtons(true);var hint=document.querySelector(".answer-hint");if(hint)hint.textContent="Sua vez! Toque no desenho que combina."},soundLength(a.s)+180)}
  function pick(k){if(!G||!G.active||G.locked||!G.canAnswer)return;var el=document.getElementById("ch"+k);if(k===G.answers[G.round]){G.locked=true;G.canAnswer=false;setAnswerButtons(false);if(el)el.classList.add("right","bounce");if(typeof confetti==="function")confetti();var index=G.round;G.round++;var ref=G;speak(["Muito bem!","Isso mesmo!","Você conseguiu!","Que ouvido musical!"][index]+" "+PHASES[ref.i].items[k].n+"!",function(){setTimeout(function(){if(G!==ref||!ref.active)return;ref.round>=ref.total?done():round()},280)})}else{G.errors++;G.canAnswer=false;setAnswerButtons(false);if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}var ref=G;speak("Quase, "+name()+"! Vamos ouvir mais uma vez. "+mascotName()+" está torcendo por você.",function(){if(G===ref&&ref.active)replay()})}}
  function done(){
    if(!G||!G.active)return;
    G.active=false;
    var p=person(),i=G.i,l=PHASES[i],earned=G.errors===0?3:(G.errors<3?2:1);
    ensureProgress(p);if(earned>p.prog[i])p.prog[i]=earned;save();
    var next=i+1<PHASES.length?'<button class="big" onclick="lesson('+(i+1)+')">Próxima fase '+(i+2)+' ▶</button>':'<button class="big" onclick="home()">Concluir aventura e voltar ao mapa 🎉</button>';
    var html='<div class="center" style="padding:24px 4px">'+kid(p,118,"dance")+'<h1>Você conseguiu, '+esc(p.name)+'!</h1><div class="stars-big">'+stars(earned)+'</div><p>Fase '+(i+1)+': '+esc(l.title)+' concluída!</p></div>'+next+'<button class="big sun" onclick="game('+i+')">Jogar de novo ↻</button><button class="big sun" onclick="res()">📚 Abrir o resumo</button>';
    app.innerHTML=shell("Muito bem!","zone("+phaseZone(i)+")",html);
    if(typeof confetti==="function")confetti();
    speak("Parabéns, "+p.name+"! Você e "+mascotName()+" terminaram a fase "+(i+1)+" e ganharam "+earned+" estrelas!");
  }
  function res(){if(!person()){start();return}curSummary=0;drawSummary(true)}
  function drawSummary(announce){
    var info=SUMMARY[curSummary],num=String(curSummary+1).padStart(2,"0"),img="./assets/resumo-"+num+".jpg",file="MSA-Resumo-Fase-"+num+".jpg";
    var html='<div class="center"><div style="font-size:2rem">📚</div><h1 class="game-title">Resumo MSA · Fase '+(curSummary+1)+'</h1><p class="summary-help">'+esc(info[0])+' · Professora Coruja explica em voz alta</p></div>'+petBubble(info[1])+'<button class="summary-image-button" type="button" onclick="openSummaryZoom()" aria-label="Ampliar o resumo da fase '+(curSummary+1)+'"><img class="read-summary" src="'+img+'" alt="Resumo ilustrado da fase '+(curSummary+1)+', sobre '+esc(info[0])+'. Toque para ampliar." onerror="this.alt=\'Página do resumo não carregou.\';this.src=\'./assets/resumo-01.jpg\'"><span class="summary-image-hint">🔍 Toque para ampliar ou baixar</span></button><div class="summary-actions"><button class="pb" type="button" onclick="openSummaryZoom()">🔍 Ampliar</button><a class="pb summary-download" href="'+img+'" download="'+file+'" aria-label="Baixar resumo da fase '+(curSummary+1)+'">⬇ Baixar</a></div><div class="summary-controls"><button class="pb" aria-label="Página anterior" onclick="summaryMove(-1)">◀ Anterior</button><span class="summary-page">'+(curSummary+1)+' / 16</span><button class="pb" aria-label="Próxima página" onclick="summaryMove(1)">Próxima ▶</button></div><button class="big sun" onclick="summarySpeak()">🔊 Ouvir resumo</button><button class="big" onclick="home()">Voltar ao mapa 🎮</button>';
    app.innerHTML=shell("Resumo do MSA","home()",html)+summaryZoomMarkup(img,file,curSummary+1,info[0]);
    if(announce)speak("Este é o resumo do MSA. "+name()+", vou explicar a página. "+info[1]+" Toque em Próxima para continuar.");
  }
  function summaryZoomMarkup(img,file,page,title){return '<div id="summaryZoom" class="summary-zoom" role="dialog" aria-modal="true" aria-label="Resumo ampliado: fase '+page+'" hidden onclick="if(event.target===this)closeSummaryZoom()"><div class="summary-zoom-panel"><div class="summary-zoom-toolbar"><strong>Resumo · Fase '+page+'</strong><button type="button" class="summary-zoom-control" aria-label="Diminuir ampliação" onclick="changeSummaryZoom(-1)">−</button><button type="button" class="summary-zoom-control" aria-label="Aumentar ampliação" onclick="changeSummaryZoom(1)">＋</button><button type="button" class="summary-zoom-control" onclick="resetSummaryZoom()">100%</button><a class="summary-zoom-control summary-download" href="'+img+'" download="'+file+'">⬇ Baixar</a><button type="button" class="summary-zoom-control summary-close" aria-label="Fechar resumo ampliado" onclick="closeSummaryZoom()">✕</button></div><div class="summary-zoom-scroll"><img id="summaryZoomImage" src="'+img+'" alt="Resumo ampliado da fase '+page+': '+esc(title)+'"></div><p class="summary-zoom-hint">Use − e ＋ para ajustar o tamanho; role para ver toda a página.</p></div></div>';}
  function openSummaryZoom(){var modal=document.getElementById("summaryZoom"),img=document.getElementById("summaryZoomImage");if(!modal||!img)return;summaryZoomLevel=1;img.style.width=Math.min(window.innerWidth-56,960)+"px";modal.hidden=false;document.body.classList.add("summary-modal-open");document.addEventListener("keydown",summaryZoomKey);var close=document.querySelector(".summary-close");if(close)close.focus();}
  function summaryZoomKey(e){if(e.key==="Escape")closeSummaryZoom()}
  function closeSummaryZoom(){var modal=document.getElementById("summaryZoom");if(modal)modal.hidden=true;document.body.classList.remove("summary-modal-open");document.removeEventListener("keydown",summaryZoomKey)}
  function changeSummaryZoom(delta){var img=document.getElementById("summaryZoomImage");if(!img)return;summaryZoomLevel=Math.max(1,Math.min(2.6,summaryZoomLevel+delta*.3));img.style.width=Math.min(window.innerWidth-56,960)*summaryZoomLevel+"px";}
  function resetSummaryZoom(){var img=document.getElementById("summaryZoomImage");summaryZoomLevel=1;if(img)img.style.width=Math.min(window.innerWidth-56,960)+"px";}
  function summaryMove(d){curSummary=Math.max(0,Math.min(SUMMARY.length-1,curSummary+d));drawSummary(true)}
  function summarySpeak(){var a=SUMMARY[curSummary];speak("Resumo da fase "+(curSummary+1)+", "+a[0]+". "+a[1])}
  window.PHASES=PHASES;window.MSA_SUMMARY=SUMMARY;window.start=start;window.enter=enter;window.leaveGame=leaveGame;window.loginScreen=loginScreen;window.newProfile=newProfile;window.deleteProfile=deleteProfile;window.closeGame=closeGame;window.home=home;window.zone=zone;window.lesson=lesson;window.hear=hear;window.game=game;window.round=round;window.replay=replay;window.pick=pick;window.done=done;window.res=res;window.summaryMove=summaryMove;window.summarySpeak=summarySpeak;window.openSummaryZoom=openSummaryZoom;window.closeSummaryZoom=closeSummaryZoom;window.changeSummaryZoom=changeSummaryZoom;window.resetSummaryZoom=resetSummaryZoom;window.welcomeVoice=welcomeVoice;window.say=speak;window.speak=speak;
  window.go=function(){var el=document.getElementById("nm"),n=el?el.value.trim():"";if(!n){speak("Qual é o seu nome, amiguinho? Toque no espaço branco.");if(el){el.focus();el.classList.add("shake")}return}if(typeof pc==="undefined"||pc<0){speak("Agora escolha seu companheiro de aventura!");return}n=n.charAt(0).toLocaleUpperCase("pt-BR")+n.slice(1);S.pl.push({name:n,co:pc,photo:ph,prog:{0:0,1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0}});S.cur=S.pl.length-1;profilePickerOpen=false;save();home();speak("Muito bem, "+n+"! "+mascotName()+" vai acompanhar você. Toque no botão Resumo para ver o material do MSA, ou escolha um mundo musical para começar.")};
  window.start=function(){normalizePlayers();if(!S.pl.length){profilePickerOpen=false;create();speak("Oi, amiguinho! Diga seu nome e escolha seu bichinho para começar.");return}loginScreen()};
  window.create=function(){pc=-1;ph="";var s=stageMarkup(MSA_ASSETS.welcome,"Tela de identificação MSA Kids, com campo de nome, opções de foto e seis mascotes.","onboarding"+(profilePickerOpen?" has-back":""));s+='<input class="name-input" id="nm" maxlength="18" autocomplete="given-name" aria-label="Nome da criança" placeholder="Digite seu nome aqui" onkeydown="if(event.key===\'Enter\')go()" onfocus="voiceNamePrompt()"><div class="photo-preview" id="pv" aria-hidden="true"></div><button class="hit" style="left:37.7%;top:43.2%;width:48%;height:5.5%" aria-label="Tirar foto com a câmera" onclick="document.getElementById(\'cameraFile\').click();say(\'Vamos tirar uma foto!\')"></button><button class="hit" style="left:37.7%;top:49.1%;width:48%;height:5.4%" aria-label="Escolher foto da galeria" onclick="document.getElementById(\'galleryFile\').click();say(\'Escolha uma foto bonita!\')"></button><input id="cameraFile" type="file" accept="image/*" capture="user" hidden onchange="photo(this)"><input id="galleryFile" type="file" accept="image/*" hidden onchange="photo(this)">';var xs=[12.2,37.7,63.1],ys=[58.8,73.7];CO.forEach(function(c,i){s+='<button class="hit pet" id="pet'+i+'" style="left:'+xs[i%3]+'%;top:'+ys[Math.floor(i/3)]+'%;width:24.6%;height:14.4%" aria-label="Escolher '+c.n+'" aria-pressed="false" onclick="chooseOverlay('+i+')"></button>'});s+='<button class="hit" style="left:17%;top:89.5%;width:66%;height:9.1%" aria-label="Começar a aventura" onclick="go()"></button></div>';app.innerHTML=(profilePickerOpen?'<div class="screen-nav"><button class="back" type="button" onclick="loginScreen()">⬅ Voltar</button></div>':'')+'<h1 class="sr-only">MSA Kids — Aventura Musical</h1>'+s;var inp=document.getElementById("nm");inp.addEventListener("input",function(){if(this.value.trim().length===1)speak("Muito bem! Digite seu nome.")});window.__msaNamePrompt=false;}
  document.documentElement.dataset.theme="light";
  normalizePlayers();window.start();
})();
