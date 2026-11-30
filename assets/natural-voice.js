/* Escolhe a voz pt-BR mais natural disponível no navegador e padroniza as falas. */
(function () {
  var token = 0;
  var waitTimer = null;

  function voiceScore(voice) {
    var lang = String(voice.lang || "").toLowerCase().replace(/_/g, "-");
    var name = String(voice.name || "").toLowerCase();
    var score = 0;
    if (lang === "pt-br") score += 120;
    else if (lang.indexOf("pt-") === 0) score += 55;
    else if (lang === "pt") score += 35;
    if (/natural|neural|premium|enhanced|online|expressiva|wavenet/i.test(name)) score += 45;
    if (/google|microsoft|luciana|francisca|anton[ií]a|ant[oô]nio|camila|fernanda|joana/i.test(name)) score += 14;
    if (voice.localService === false) score += 5;
    if (/compact|legacy|espeak|robotic/i.test(name)) score -= 55;
    return score;
  }

  function bestVoice() {
    if (!("speechSynthesis" in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var portuguese = voices.filter(function (voice) {
      return /^pt(?:-|$)/i.test(voice.lang || "");
    });
    portuguese.sort(function (a, b) { return voiceScore(b) - voiceScore(a); });
    return portuguese[0] || null;
  }

  function cancel() {
    token++;
    if (waitTimer) {
      clearTimeout(waitTimer);
      waitTimer = null;
    }
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
  }

  function speak(text, after) {
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      if (typeof after === "function") after();
      return;
    }
    cancel();
    var myToken = token;
    var tries = 0;
    var done = false;
    function finish() {
      if (done || myToken !== token) return;
      done = true;
      if (typeof after === "function") after();
    }
    function begin() {
      if (myToken !== token) return;
      var voice = bestVoice();
      if (!voice && tries < 5) {
        tries++;
        waitTimer = setTimeout(begin, 140);
        return;
      }
      waitTimer = null;
      try {
        var utterance = new SpeechSynthesisUtterance(String(text || ""));
        utterance.lang = voice ? voice.lang : "pt-BR";
        utterance.rate = 0.94;
        utterance.pitch = 1.02;
        utterance.volume = 1;
        if (voice) utterance.voice = voice;
        utterance.onend = finish;
        utterance.onerror = finish;
        window.speechSynthesis.speak(utterance);
      } catch (e) { finish(); }
    }
    begin();
  }

  window.MSA_NATURAL_SPEAK = speak;
  window.MSA_NATURAL_CANCEL = cancel;
  window.MSA_BEST_PT_VOICE = bestVoice;
})();
