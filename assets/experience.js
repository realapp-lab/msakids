/* Conteúdo MSA Kids: dez fases, resumo ilustrado e orientação falada em cada tela. */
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
    {title:"Endecagrama e solfejo",icon:"📜",sub:"Notas, claves e pulso",intro:"A pauta ajuda a colocar as notas no lugar. A clave dá nome às notas. No solfejo cantamos as notas; na leitura rítmica falamos o ritmo. Vamos acompanhar as batidas!",question:"Ouça as notas e toque na figura que combina com a música.",items:[
      {n:"Clave de Sol",e:"𝄞",tag:"NOTAS AGUDAS",v:"A clave de Sol ajuda a encontrar as notas na pauta.",s:seq([392,440,494],.22,.28,.22)},
      {n:"Dó, Ré, Mi",e:"🎹",tag:"NOTAS SUBINDO",v:"Dó, Ré e Mi são notas musicais em sequência.",s:seq([262,294,330],.27,.28,.22)},
      {n:"Solfejo",e:"🎤",tag:"CANTAR NOTAS",v:"No solfejo, cantamos o nome das notas.",s:seq([330,392,440],.32,.35,.2)},
      {n:"Leitura rítmica",e:"🗣️",tag:"FALAR O RITMO",v:"Na leitura rítmica, falamos Tá seguindo as batidas.",s:[0,.3,.6,.9].map(function(t){return{f:190,at:t,d:.12,g:.32,w:"triangle",dec:1}})},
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
    ]}
  ];
  var ZONES=[{title:"Música e sons",icon:"🎵",intro:"Vamos descobrir como a música é feita e brincar com as figuras musicais.",phases:[0,1]},
    {title:"Notas e leitura",icon:"📜",intro:"Vamos passear pela pauta, pelas notas e pelos compassos.",phases:[2,3]},
    {title:"Ritmos especiais",icon:"🐸",intro:"Agora vamos brincar com tercinas, fermatas, tons e escalas.",phases:[4,5]},
    {title:"Compassos e tonalidade",icon:"🔑",intro:"Vamos contar tempos e descobrir como as notas se organizam.",phases:[6,7]},
    {title:"Repetição e expressão",icon:"🎚️",intro:"No final, vamos repetir trechos e fazer a música crescer e suavizar.",phases:[8,9]}];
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
  var app=document.getElementById("app"),curSummary=0,G=null,profilePickerOpen=false;
  function person(){return typeof P==="function"?P():null}
  function name(){var p=person();return p&&p.name?p.name:"amiguinho"}
  function mascotName(){var p=person();return p&&CO[p.co]?CO[p.co].n:"seu bichinho"}
  function ensureProgress(p){if(!p.prog||typeof p.prog!=="object")p.prog={};for(var i=0;i<10;i++)if(typeof p.prog[i]!=="number")p.prog[i]=0}
  function esc(s){return String(s).replace(/[&<>\"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function speak(text){try{if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang="pt-BR";u.rate=.94;u.pitch=1.04;u.volume=1;var voice=typeof msaBestPortugueseVoice==="function"?msaBestPortugueseVoice():null;if(voice)u.voice=voice;window.speechSynthesis.speak(u)}catch(e){}}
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
  function zone(i){var z=ZONES[i];if(!z)return home();var html='<div class="center"><div style="font-size:3.5rem">'+z.icon+'</div><h1 class="game-title">'+esc(z.title)+'</h1></div>'+petBubble(z.intro+' '+name()+', escolha um dos dois caminhos.');html+='<div class="zone-grid">';
    z.phases.forEach(function(id){var l=PHASES[id];html+='<button class="phase-card" onclick="lesson('+id+')"><span class="phase-emoji">'+l.icon+'</span><span>Fase '+(id+1)+'</span><strong>'+esc(l.title)+'</strong><span class="phase-small">'+stars(scoreStars(id))+'</span></button>'});
    html+='</div><button class="big sun" onclick="res()">📚 Abrir o resumo</button>';
    app.innerHTML=shell("Mundo "+(i+1),"home()",html);speak(z.intro+" Toque em uma fase para ouvir a explicação.");
  }
  function lesson(i){var l=PHASES[i],p=person();if(!l||!p){home();return}ensureProgress(p);
    var intro=l.intro+" Toque nos desenhos para ouvir cada exemplo. Quando quiser, toque em Vamos jogar.";
    var html='<div class="center"><div style="font-size:3.2rem">'+l.icon+'</div><h1 class="game-title">Fase '+(i+1)+': '+esc(l.title)+'</h1><p class="phase-progress">'+esc(l.sub)+'　'+stars(scoreStars(i))+'</p></div>'+petBubble(intro)+'<div class="game-options">';
    l.items.forEach(function(a,k){html+='<button class="game-option" id="sample'+k+'" aria-label="Ouvir '+esc(a.n)+'" onclick="hear('+i+','+k+')"><span class="option-art">'+a.e+'</span><span>'+esc(a.n)+'</span><small class="phase-small">🔊 ouvir</small></button>'});
    html+='</div><button class="big sun" onclick="speak(PHASES['+i+'].intro+\' Vamos jogar!\')">🔊 Ouvir a professora</button><button class="big" onclick="game('+i+')">Vamos jogar! ▶</button><button class="big sun" onclick="res()">📚 Resumo do MSA</button>';
    app.innerHTML=shell("Fase "+(i+1),"zone("+Math.floor(i/2)+")",html);speak(l.intro+" "+name()+", toque nos desenhos para escutar. Depois toque em Vamos jogar.");
  }
  function hear(i,k){var a=PHASES[i]&&PHASES[i].items[k];if(!a)return;var el=document.getElementById("sample"+k);if(el){el.classList.remove("bounce");void el.offsetWidth;el.classList.add("bounce")}playExample(a.s);speak(a.v)}
  function game(i){var l=PHASES[i];if(!l)return;var total=Math.min(10,l.items.length);G={i:i,answers:shuffled(l.items.map(function(_,k){return k})).slice(0,total),round:0,total:total,errors:0,locked:false,active:true,canAnswer:false,audioToken:0};round()}
  function setAnswerButtons(enabled){document.querySelectorAll(".answer-choice").forEach(function(b){b.disabled=!enabled})}
  function soundLength(s){var list=Array.isArray(s)?s:[s],end=0;list.forEach(function(n){end=Math.max(end,(n.at||0)+(n.d||0))});return end*1000}
  var speechToken=0;
  function speak(text,after){var token=++speechToken;try{if(!("speechSynthesis" in window)){if(after)after();return}window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang="pt-BR";u.rate=.94;u.pitch=1.04;u.volume=1;var voice=typeof msaBestPortugueseVoice==="function"?msaBestPortugueseVoice():null;if(voice)u.voice=voice;if(after)u.onend=function(){if(token===speechToken)after()};window.speechSynthesis.speak(u)}catch(e){if(after)after()}}
  window.cancelMsaVoice=function(){speechToken++};
  window.onMsaAudioStopped=function(){if(G&&G.active){G.canAnswer=true;setAnswerButtons(true)}};
  function leaveGame(){if(G)G.active=false;lesson(G?G.i:0)}
  function round(){if(!G||!G.active)return;var l=PHASES[G.i],correct=G.answers[G.round],choiceCount=Math.min(4,l.items.length),distractors=shuffled(l.items.map(function(_,k){return k}).filter(function(k){return k!==correct})).slice(0,choiceCount-1),options=shuffled(distractors.concat(correct));var html='<div class="dots" aria-label="Pergunta '+(G.round+1)+' de '+G.total+'">';for(var n=0;n<G.total;n++){var dotState=n<G.round?"ok":(n===G.round?"on":"off");html+="<i class="+dotState+"></i>";}html+='</div>'+petBubble("Ouça a professora e o exemplo musical. Depois, toque no desenho que combina.")+'<div class="center"><h1 class="game-title">'+esc(l.question)+'</h1><button id="ls" class="listen round-listen" aria-label="Ouvir o som novamente" onclick="replay()">🔊</button><p class="answer-hint" aria-live="polite">A professora fala primeiro; depois o som toca.</p></div><div class="game-options">';
    options.forEach(function(k){var a=l.items[k];html+='<button class="game-option answer-choice" id="ch'+k+'" aria-label="'+esc(a.n)+'" onclick="pick('+k+')" disabled><span class="option-art">'+a.e+'</span><span>'+esc(a.n)+'</span></button>'});
    html+='</div><button class="big sun" onclick="replay()">🔊 Ouvir de novo</button>';
    app.innerHTML=shell("Fase "+(G.i+1)+" · "+(G.round+1)+" de "+G.total,"leaveGame()",html);G.locked=false;G.canAnswer=false;
    speak("Pergunta "+(G.round+1)+" de "+G.total+". "+l.question+" As opções são: "+options.map(function(k){return l.items[k].n}).join(", ")+". Agora, ouça o exemplo.",replay);
  }
  function replay(){if(!G||!G.active)return;speechToken++;try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(e){}var roundIndex=G.round,token=++G.audioToken,l=PHASES[G.i],a=l.items[G.answers[roundIndex]],b=document.getElementById("ls");G.canAnswer=false;setAnswerButtons(false);playExample(a.s);if(b){b.classList.add("play");setTimeout(function(){b.classList.remove("play")},Math.min(2200,soundLength(a.s)))}scheduleMsaAudio(function(){if(!G||!G.active||G.round!==roundIndex||G.audioToken!==token)return;G.canAnswer=true;setAnswerButtons(true);var hint=document.querySelector(".answer-hint");if(hint)hint.textContent="Sua vez! Toque no desenho que combina."},soundLength(a.s)+180)}
  function pick(k){if(!G||!G.active||G.locked||!G.canAnswer)return;var el=document.getElementById("ch"+k);if(k===G.answers[G.round]){G.locked=true;G.canAnswer=false;setAnswerButtons(false);if(el)el.classList.add("right","bounce");if(typeof confetti==="function")confetti();var index=G.round;G.round++;var ref=G;speak(["Muito bem!","Isso mesmo!","Você conseguiu!","Que ouvido musical!"][index]+" "+PHASES[ref.i].items[k].n+"!",function(){setTimeout(function(){if(G!==ref||!ref.active)return;ref.round>=ref.total?done():round()},280)})}else{G.errors++;G.canAnswer=false;setAnswerButtons(false);if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}var ref=G;speak("Quase, "+name()+"! Vamos ouvir mais uma vez. "+mascotName()+" está torcendo por você.",function(){if(G===ref&&ref.active)replay()})}}
  function done(){if(!G||!G.active)return;G.active=false;var p=person(),i=G.i,l=PHASES[i],earned=G.errors===0?3:(G.errors<3?2:1);ensureProgress(p);if(earned>p.prog[i])p.prog[i]=earned;save();var html='<div class="center" style="padding:24px 4px">'+kid(p,118,"dance")+'<h1>Você conseguiu, '+esc(p.name)+'!</h1><div class="stars-big">'+stars(earned)+'</div><p>'+esc(l.title)+' concluída!</p></div><button class="big" onclick="lesson('+((i+1)%10)+')">Próxima fase ▶</button><button class="big sun" onclick="game('+i+')">Jogar de novo ↻</button><button class="big sun" onclick="res()">📚 Abrir o resumo</button>';
    app.innerHTML=shell("Muito bem!","zone("+Math.floor(i/2)+")",html);if(typeof confetti==="function")confetti();speak("Parabéns, "+p.name+"! Você e "+mascotName()+" terminaram a fase "+(i+1)+" e ganharam "+earned+" estrelas!" )}
  function res(){if(!person()){start();return}curSummary=0;drawSummary(true)}
  function drawSummary(announce){var info=SUMMARY[curSummary],num=String(curSummary+1).padStart(2,"0"),img="./assets/resumo-"+num+".jpg";var html='<div class="center"><div style="font-size:2rem">📚</div><h1 class="game-title">Resumo MSA · Fase '+(curSummary+1)+'</h1><p class="summary-help">'+esc(info[0])+' · Professora Coruja explica em voz alta</p></div>'+petBubble(info[1])+'<img class="read-summary" src="'+img+'" alt="Página ilustrada do resumo MSA, fase '+(curSummary+1)+', sobre '+esc(info[0])+'" onerror="this.alt=\'Página do resumo não carregou.\';this.src=\'./assets/resumo-01.jpg\'"> <div class="summary-controls"><button class="pb" aria-label="Página anterior" onclick="summaryMove(-1)">◀ Anterior</button><span class="summary-page">'+(curSummary+1)+' / 16</span><button class="pb" aria-label="Próxima página" onclick="summaryMove(1)">Próxima ▶</button></div><button class="big sun" onclick="summarySpeak()">🔊 Ouvir resumo</button><button class="big" onclick="home()">Voltar ao mapa 🎮</button>';
    app.innerHTML=shell("Resumo do MSA","home()",html);if(announce)speak("Este é o resumo do MSA. "+name()+", vou explicar a página. "+info[1]+" Toque em Próxima para continuar.");}
  function summaryMove(d){curSummary=Math.max(0,Math.min(SUMMARY.length-1,curSummary+d));drawSummary(true)}
  function summarySpeak(){var a=SUMMARY[curSummary];speak("Resumo da fase "+(curSummary+1)+", "+a[0]+". "+a[1])}
  window.PHASES=PHASES;window.MSA_SUMMARY=SUMMARY;window.start=start;window.enter=enter;window.leaveGame=leaveGame;window.loginScreen=loginScreen;window.newProfile=newProfile;window.deleteProfile=deleteProfile;window.closeGame=closeGame;window.home=home;window.zone=zone;window.lesson=lesson;window.hear=hear;window.game=game;window.round=round;window.replay=replay;window.pick=pick;window.done=done;window.res=res;window.summaryMove=summaryMove;window.summarySpeak=summarySpeak;window.welcomeVoice=welcomeVoice;window.say=speak;window.speak=speak;
  window.go=function(){var el=document.getElementById("nm"),n=el?el.value.trim():"";if(!n){speak("Qual é o seu nome, amiguinho? Toque no espaço branco.");if(el){el.focus();el.classList.add("shake")}return}if(typeof pc==="undefined"||pc<0){speak("Agora escolha seu companheiro de aventura!");return}n=n.charAt(0).toLocaleUpperCase("pt-BR")+n.slice(1);S.pl.push({name:n,co:pc,photo:ph,prog:{0:0,1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0}});S.cur=S.pl.length-1;profilePickerOpen=false;save();home();speak("Muito bem, "+n+"! "+mascotName()+" vai acompanhar você. Toque no botão Resumo para ver o material do MSA, ou escolha um mundo musical para começar.")};
  window.start=function(){normalizePlayers();if(!S.pl.length){profilePickerOpen=false;create();speak("Oi, amiguinho! Diga seu nome e escolha seu bichinho para começar.");return}loginScreen()};
  window.create=function(){pc=-1;ph="";var s=stageMarkup(MSA_ASSETS.welcome,"Tela de identificação MSA Kids, com campo de nome, opções de foto e seis mascotes.","onboarding"+(profilePickerOpen?" has-back":""));s+='<input class="name-input" id="nm" maxlength="18" autocomplete="given-name" aria-label="Nome da criança" placeholder="Digite seu nome aqui" onkeydown="if(event.key===\'Enter\')go()" onfocus="voiceNamePrompt()"><div class="photo-preview" id="pv" aria-hidden="true"></div><button class="hit" style="left:37.7%;top:43.2%;width:48%;height:5.5%" aria-label="Tirar foto com a câmera" onclick="document.getElementById(\'cameraFile\').click();say(\'Vamos tirar uma foto!\')"></button><button class="hit" style="left:37.7%;top:49.1%;width:48%;height:5.4%" aria-label="Escolher foto da galeria" onclick="document.getElementById(\'galleryFile\').click();say(\'Escolha uma foto bonita!\')"></button><input id="cameraFile" type="file" accept="image/*" capture="user" hidden onchange="photo(this)"><input id="galleryFile" type="file" accept="image/*" hidden onchange="photo(this)">';var xs=[12.2,37.7,63.1],ys=[58.8,73.7];CO.forEach(function(c,i){s+='<button class="hit pet" id="pet'+i+'" style="left:'+xs[i%3]+'%;top:'+ys[Math.floor(i/3)]+'%;width:24.6%;height:14.4%" aria-label="Escolher '+c.n+'" aria-pressed="false" onclick="chooseOverlay('+i+')"></button>'});s+='<button class="hit" style="left:17%;top:89.5%;width:66%;height:9.1%" aria-label="Começar a aventura" onclick="go()"></button></div>';app.innerHTML=(profilePickerOpen?'<div class="screen-nav"><button class="back" type="button" onclick="loginScreen()">⬅ Voltar</button></div>':'')+'<h1 class="sr-only">MSA Kids — Aventura Musical</h1>'+s;var inp=document.getElementById("nm");inp.addEventListener("input",function(){if(this.value.trim().length===1)speak("Muito bem! Digite seu nome.")});window.__msaNamePrompt=false;}
  document.documentElement.dataset.theme="light";
  normalizePlayers();window.start();
})();
