/* Mantém a professora em silêncio apenas na fase atual; sair da fase libera a voz. */
(function(){
  var mutedKey=null;
  var currentKey="";
  function sectionKey(){
    var app=document.getElementById("app");
    if(!app)return "app";
    var screen=app.querySelector(".screen");
    if(!screen)return app.querySelector(".profile-picker")?"perfis":"mapa";
    var pill=screen.querySelector(".top .pill");
    var pillText=pill?pill.textContent.trim():"";
    var match=pillText.match(/Fase\s+(\d+)/i);
    if(match)return "fase-"+match[1];
    var title=screen.querySelector(".game-title")||screen.querySelector("h1");
    return (pillText+"|"+(title?title.textContent.trim():"tela")).toLowerCase();
  }
  function buttonState(){
    var button=document.querySelector(".voice-stop");
    var muted=mutedKey!==null&&mutedKey===currentKey;
    if(button){button.setAttribute("aria-pressed",muted?"true":"false");button.setAttribute("aria-label",muted?"Professora silenciada nesta fase; toque em ouvir a professora para retomar":"Silenciar a professora nesta fase");button.title=muted?"A professora está silenciada até sair desta fase":"Silenciar a professora até sair da fase";}
  }
  function resumeTeacher(phase){
    mutedKey=null;buttonState();
    var phases=window.PHASES||[],item=phases[phase];
    if(item&&typeof window.speak==="function")window.speak(item.intro+" Vamos brincar!");
  }
  function guardedSpeak(text,after){
    if(mutedKey!==null&&mutedKey===currentKey){if(typeof after==="function")after();return;}
    var speak=window.__msaOriginalNaturalSpeak;
    if(typeof speak==="function")return speak(text,after);
    if(typeof after==="function")after();
  }
  window.__msaOriginalNaturalSpeak=window.MSA_NATURAL_SPEAK;
  window.MSA_NATURAL_SPEAK=guardedSpeak;
  window.say=guardedSpeak;
  window.speak=guardedSpeak;
  window.resumeTeacher=resumeTeacher;
  currentKey=sectionKey();
  var app=document.getElementById("app");
  if(app&&window.MutationObserver){
    new MutationObserver(function(){
      var next=sectionKey();
      if(next!==currentKey){currentKey=next;mutedKey=null;buttonState();}
    }).observe(app,{childList:true,subtree:true});
  }
  document.addEventListener("click",function(event){
    var button=event.target&&event.target.closest?event.target.closest("button"):null;
    if(!button)return;
    if(button.classList.contains("voice-stop")){
      currentKey=sectionKey();mutedKey=currentKey;
      if(window.__msaBirdAudio){try{window.__msaBirdAudio.pause();window.__msaBirdAudio.currentTime=0;}catch(e){}}
      buttonState();
      return;
    }
    if(button.classList.contains("teacher-speak")||button.getAttribute("aria-label")==="Ouvir novamente"){
      mutedKey=null;buttonState();
    }
  },true);
})();
