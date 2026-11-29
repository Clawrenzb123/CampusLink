function speak(t){if('speechSynthesis' in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t))}}
function voiceFind(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR)return say('Voice not supported. Use Chrome or Edge.');
 const r=new SR();r.lang='en-PH';r.continuous=false;r.interimResults=false;r.maxAlternatives=3;r.onstart=()=>say('Listening…');r.onerror=e=>say(e.error==='not-allowed'?'Microphone permission is blocked. Enable it or use typed search.':'Could not hear you. Try again or use typed search.');
 r.onresult=e=>{const alternatives=[...e.results[0]].map(x=>x.transcript);const t=alternatives.join(' ').toLowerCase();say('Heard: "'+alternatives[0]+'"');
  const b=[...CAMPUS.buildings].sort((a,b)=>b.name.length-a.name.length).find(b=>[b.name,...b.aliases].some(n=>t.includes(n.toLowerCase())));
  if(b){pick(b.id);speak('Showing '+b.name)}else speak('Sorry, I could not find that place on campus.')};r.start()}
