/* Camada de continuidade: mostra quem está brincando, retoma a última fase e ordena fala antes do exemplo. */
(function(){
  var NativeUtterance=window.SpeechSynthesisUtterance;
  var speechToken=0;
  function selectPortugueseVoice(){
    if(!window.speechSynthesis)return null;
    var voices=window.speechSynthesis.getVoices()||[];
    var ranked=voices.map(function(v){
      var lang=(v.lang||"").toLowerCase(),name=(v.name||"").toLowerCase(),score=0;
      if(lang==="pt-br")score+=120;else if(lang.indexOf("pt")===0)score+=45;else return null;
      if(/natural|neural|premium|enhanced|online/.test(name))score+=45;if(/google|microsoft|francisca|luciana|fernanda|camila|brasil/.test(name))score+=12;
      if(/compact|legacy|default|espeak|robotic/.test(name))score-=50;
      if(v.localService===false)score+=5;
      return{voice:v,score:score};
    }).filter(Boolean).sort(function(a,b){return b.score-a.score;});
    return ranked.length?ranked[0].voice:null;
  }
  if(NativeUtterance){
    window.SpeechSynthesisUtterance=function(text){
      var u=new NativeUtterance(text);u.lang="pt-BR";u.rate=.97;u.pitch=1.02;u.volume=1;
      var v=selectPortugueseVoice();if(v)u.voice=v;
      return u;
    };
    window.SpeechSynthesisUtterance.prototype=NativeUtterance.prototype;
  }
  if(window.speechSynthesis&&typeof window.speechSynthesis.speak==="function"){
    var nativeSpeak=window.speechSynthesis.speak.bind(window.speechSynthesis);
    window.speechSynthesis.speak=function(u){u.lang="pt-BR";u.rate=.97;u.pitch=1.02;u.volume=1;var v=selectPortugueseVoice();if(v)u.voice=v;return nativeSpeak(u);};
  }
  function speak(text,after){
    var token=++speechToken,attempts=0;
    try{
      if(!window.speechSynthesis||!NativeUtterance){if(after)after();return;}
      window.speechSynthesis.cancel();
      function begin(){
        if(token!==speechToken)return;
        var voice=selectPortugueseVoice();
        if(!voice&&attempts<7){attempts++;setTimeout(begin,120);return;}
        var u=new NativeUtterance(String(text||"")),finished=false;
        u.lang="pt-BR";u.rate=.97;u.pitch=1.02;u.volume=1;if(voice)u.voice=voice;
        function done(){if(finished||token!==speechToken)return;finished=true;if(after)after();}
        u.onend=done;u.onerror=done;nativeSpeak(u);
      }
      begin();
    }catch(e){if(after)after();}
  }
  window.MSA_NATURAL_SPEAK=speak;window.say=speak;window.speak=speak;

  function current(){return typeof window.P==="function"?window.P():null;}
  function escaped(s){return String(s||"").replace(/[&<>\"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]});}
  function ensure(p){
    if(!p.prog||typeof p.prog!=="object")p.prog={};
    for(var i=0;i<16;i++)if(typeof p.prog[i]!=="number")p.prog[i]=0;
    if(!p.heard||typeof p.heard!=="object")p.heard={};
    if(typeof p.lastPhase!=="number"||p.lastPhase<0||p.lastPhase>15)p.lastPhase=0;
  }
  function scoreLine(p){var completed=0,total=0;for(var i=0;i<16;i++){var n=Number(p.prog[i])||0;if(n>0)completed++;total+=n;}return{completed:completed,total:total};}
  function profile(p){
    ensure(p);var sums=scoreLine(p),resume=Math.max(0,Math.min(15,p.lastPhase||0));
    var pet=window.CO&&window.CO[p.co]?window.CO[p.co].n:"companheiro";
    var face=typeof window.kid==="function"?window.kid(p,62):"🐾";
    return '<section class="profile-strip" aria-label="Perfil e progresso salvos"><div class="profile-identity">'+face+'<div><strong>👋 '+escaped(p.name)+'</strong><span>🐾 '+escaped(pet)+'</span></div></div><div class="profile-progress"><b>⭐ '+sums.total+'</b><span>'+sums.completed+' de 16 fases</span></div><button class="profile-resume" onclick="lesson('+resume+')" aria-label="Continuar da fase '+(resume+1)+'">▶ Fase '+(resume+1)+'</button></section>';
  }
  function stars(n){return"⭐".repeat(Math.max(0,Math.min(3,n)))+"☆".repeat(Math.max(0,3-n));}
  function phaseZone(i){if(i<2)return 0;if(i<4)return 1;if(i===4||(i>=10&&i<=13))return 2;if((i>=5&&i<=7)||i===14)return 3;return 4}
  function notesTeachMarkup(){
    var names=["Dó","Ré","Mi","Fá","Sol","Lá","Si","Dó"],colors=["#ff766a","#ff8d55","#f2ad45","#5aa866","#3c8dce","#7963c8","#a65eae","#ff766a"],ys=[95,87.5,80,72.5,65,57.5,50,42.5];
    var ladder='<div class="note-ladder" aria-label="Escadinha das sete notas">';
    names.forEach(function(n,j){ladder+='<button type="button" class="note-play notes-example" style="--note-color:'+colors[j]+';transform:translateY(-'+(j*3)+'px)" aria-label="Ouvir '+n+'" disabled onclick="'+(j===7?'hearOctave()':'hear(2,'+j+')')+'"><b>'+n+'</b>'+(j===7?'<small>recomeça</small>':'')+'</button>';});
    ladder+='</div>';
    var svg='<svg viewBox="0 0 360 124" role="img" aria-label="Clave de Sol e notas Dó, Ré, Mi, Fá, Sol, Lá e Si na pauta"><g stroke="#9278b5" stroke-width="1.6"><path d="M24 20h332M24 35h332M24 50h332M24 65h332M24 80h332"/></g><text x="2" y="79" fill="#7653a8" font-size="43" font-family="serif">𝄞</text>';
    names.forEach(function(n,j){var x=42+j*43.5,y=ys[j];if(j===0)svg+='<path d="M35 95h14" stroke="#9278b5" stroke-width="1.5"/>';svg+='<ellipse cx="'+x+'" cy="'+y+'" rx="5.4" ry="3.8" fill="'+colors[j]+'" stroke="#523979" stroke-width=".8"/><text x="'+x+'" y="116" text-anchor="middle" fill="'+colors[j]+'" font-size="9.5" font-weight="800">'+n+'</text>';});
    svg+='</svg>';
    return '<section class="notes-theory" aria-label="Aprenda as notas musicais"><h2>Vamos subir a escadinha!</h2><p>Toque em cada notinha para ouvir seu nome e seu som.</p>'+ladder+'<p><b>Dó – Ré – Mi – Fá – Sol – Lá – Si.</b> Depois do Si, o ciclo recomeça no Dó, numa região mais aguda. Descendo, os sons ficam mais graves.</p><h3>Onde ficam na pauta?</h3><p>A pauta tem <b>cinco linhas e quatro espaços</b>. Contamos de baixo para cima. Na clave de Sol, as notas vizinhas alternam entre linha e espaço.</p><div class="note-staff">'+svg+'</div><p class="note-caption">Dó, Ré, Mi, Fá, Sol, Lá e Si sobem passo a passo pela pauta.</p></section>';
  }
  function lesson(i){
    var phases=window.PHASES||[],l=phases[i],p=current();if(!l||!p){if(typeof window.home==="function")window.home();return;}
    ensure(p);p.lastPhase=i;if(typeof window.save==="function")window.save();
    var pet=window.CO&&window.CO[p.co]?window.CO[p.co].n:"seu bichinho";
    var intro=l.intro+" "+p.name+", primeiro eu vou falar o nome e explicar. Depois, você vai ouvir o som. Toque nos desenhos para repetir.";
    var items=l.items.map(function(a,k){var heard=!!(p.heard[i]&&p.heard[i][k]);return '<button class="game-option '+(i===2?'notes-example':'')+'" id="sample'+k+'" aria-label="Ouvir explicação e exemplo: '+escaped(a.n)+'" '+(i===2?'disabled':'')+' onclick="hear('+i+','+k+')"><span class="option-art">'+a.e+'</span><span>'+escaped(a.n)+'</span><small class="phase-small">'+(heard?'✅ Ouça novamente':'🔊 Professora fala, depois som')+'</small></button>';}).join("");
    var score=Number(p.prog[i])||0;
    var html=profile(p)+'<div class="center"><div style="font-size:3.2rem">'+l.icon+'</div><h1 class="game-title">Fase '+(i+1)+': '+escaped(l.title)+'</h1><p class="phase-progress">'+escaped(l.sub)+'　'+stars(score)+'</p></div><div class="teacher-card">'+(typeof window.kid==="function"?window.kid(p,68):"🦉")+'<div class="speech">'+escaped(intro)+'<br><span class="speaker-label">🦉 Professora Coruja fala · '+escaped(pet)+' está com você</span></div></div>'+(i===2?notesTeachMarkup():'')+'<p class="listen-order">🦉 Primeiro a professora fala. Depois o som toca.</p><div class="game-options">'+items+'</div><button class="big sun" onclick="speak(PHASES['+i+'].intro+\' Vamos brincar!\')">🔊 Ouvir a professora</button><button class="big" onclick="game('+i+')">Vamos jogar! ▶</button><button class="big sun" onclick="res()">📚 Resumo do MSA</button>';
    var back="zone("+phaseZone(i)+")";
    document.getElementById("app").innerHTML='<main class="screen"><div class="top"><button class="back" onclick="'+back+'">⬅ Voltar</button><span class="pill">Fase '+(i+1)+'</span></div>'+html+'</main>';
    if(i===2){var unlockNotes=function(){document.querySelectorAll('.notes-example').forEach(function(b){b.disabled=false})};speak(intro+" Agora você pode tocar nas notas para escutá-las.",unlockNotes);}else speak(intro);
  }
  function hear(i,k){
    var p=current(),l=(window.PHASES||[])[i],a=l&&l.items[k];if(!p||!a)return;
    ensure(p);p.heard[i]=p.heard[i]||{};p.heard[i][k]=true;if(typeof window.save==="function")window.save();
    var tile=document.getElementById("sample"+k);if(tile){tile.classList.remove("bounce");void tile.offsetWidth;tile.classList.add("bounce");var hint=tile.querySelector("small");if(hint)hint.textContent="✅ Ouça novamente";}
    if(typeof window.audio==="function")window.audio();
    speak(a.v,function(){if(typeof window.play==="function")window.play(a.s);});
  }
  function hearOctave(){
    if(!current())return;
    if(typeof window.audio==="function")window.audio();
    speak("Dó. Depois do Si, a escadinha recomeça num Dó mais agudo.",function(){if(typeof window.play==="function")window.play({f:523,d:.62,g:.24,w:"triangle",dec:1});});
  }
  window.hearOctave=hearOctave;
  window.lesson=lesson;window.hear=hear;
  var originalRes=window.res;
  if(typeof originalRes==="function")window.res=function(){originalRes();var p=current();if(!p)return;ensure(p);var main=document.querySelector("#app .screen");if(main&&!main.querySelector(".profile-strip")){var top=main.querySelector(".top");if(top)top.insertAdjacentHTML("afterend",profile(p));}}
})();
