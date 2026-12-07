window.Speech={
 speak(text){if(!('speechSynthesis'in window)){window.toast('Озвучка не поддерживается этим браузером');return;}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=Store.get().rate||.88;
 const voices=speechSynthesis.getVoices();u.voice=voices.find(v=>/^en-US/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))||null;speechSynthesis.speak(u);},
 stop(){if('speechSynthesis'in window)speechSynthesis.cancel();}
};