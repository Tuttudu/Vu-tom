/* ================= ÂM THANH ================= */
let ac=null,mute=0,beat=0,nxt=0;
const note=(f,t,d,v,ty='triangle')=>{const o=ac.createOscillator(),q=ac.createGain();o.type=ty;o.frequency.value=f;q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q).connect(ac.destination);o.start(t);o.stop(t+d)};
function snd(k){if(!ac||mute)return;const t=ac.currentTime;if(k=='blip')note(520,t,.07,.05,'square');if(k=='coin'){note(880,t,.08,.05,'square');note(1320,t+.07,.16,.05,'square')}if(k=='bad'){note(200,t,.2,.08,'square');note(140,t+.16,.3,.08,'square')}if(k=='chuong')[0,.45].forEach(s=>{note(1175,t+s,.9,.08,'sine');note(1760,t+s,.5,.04,'sine')});if(k=='win')[523,659,784,1047].forEach((f,i)=>note(f,t+i*.12,.3,.07,'square'));if(k=='hiem')[523,784,659,988,1319].forEach((f,i)=>{note(f,t+i*.11,.5,.07,'triangle');note(f*2,t+i*.11+.05,.3,.025,'sine')});if(k=='splash'){const b=ac.createBuffer(1,ac.sampleRate*.35,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*(1-i/d.length)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),q=ac.createGain();f.type='bandpass';f.frequency.value=1100;q.gain.value=.25;s.buffer=b;s.connect(f).connect(q).connect(ac.destination);s.start()}}
const MEL=[0,2,4,-1,3,2,1,-1,2,4,5,-1,4,3,2,-1,1,2,3,-1,2,1,0,-1,3,4,2,-1,1,0,0,-1],SCA=[392,440,523,587,659,784];
function music(){if(!ac||mute||!S||document.hidden)return;if(nxt<ac.currentTime)nxt=ac.currentTime+.05;while(nxt<ac.currentTime+.4){const m=MEL[beat%32];if(m>=0)note(SCA[m],nxt,.7,.028);if(beat%8==0)note([98,131,110,147][(beat/8|0)%4],nxt,1.6,.045,'sine');beat++;nxt+=.36}}
setInterval(music,150);
const wake=()=>{try{ac??=new(window.AudioContext||webkitAudioContext);ac.resume()}catch{}};addEventListener('pointerdown',wake);addEventListener('keydown',wake);
$('snd').onclick=()=>{mute^=1;nutAm()};
nutAm();
