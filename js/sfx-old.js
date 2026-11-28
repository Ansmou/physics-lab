/* Physics Lab next: sound. Every effect is synthesised with Web Audio (no audio files), so it is tiny and works offline.
   The shared kit wraps AudioContext, so the speaker button at the top mutes all of this. */
(function(){
'use strict';
var SFX=window.SFXOLD={};
var AC=null,master=null,lastBlip=0;
function ac(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.55;master.connect(AC.destination);}catch(e){return null;}}
  if(AC.state==='suspended'){try{AC.resume();}catch(e){}}
  return AC;
}
SFX.ready=ac;
function now(){var a=ac();return a?a.currentTime:0;}
/* one oscillator note: type, start freq, optional end freq, start offset, duration, volume */
function note(type,f0,f1,when,dur,vol,vib){
  var a=ac();if(!a)return null;
  var t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();
  o.type=type;o.frequency.setValueAtTime(f0,t);
  if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.2,t+Math.min(.02,dur/3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  if(vib){var l=a.createOscillator(),lg=a.createGain();l.frequency.value=vib[0];lg.gain.value=vib[1];l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.05);}
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05);return o;
}
function noise(when,dur,vol,ftype,f0,f1,q){
  var a=ac();if(!a)return;
  var t=a.currentTime+(when||0),n=Math.max(1,Math.floor(a.sampleRate*dur)),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);
  for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
  var s=a.createBufferSource();s.buffer=buf;
  var f=a.createBiquadFilter();f.type=ftype||'bandpass';f.frequency.setValueAtTime(f0||1000,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;
  var g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.15,t+Math.min(.03,dur/3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02);
}
SFX.tap=function(){note('triangle',760,520,0,.07,.16);};
SFX.swish=function(){noise(0,.18,.1,'bandpass',500,2400,.8);};
SFX.ok=function(){note('sine',659,659,0,.11,.22);note('sine',988,988,.09,.2,.22);};
SFX.almost=function(){note('triangle',420,330,0,.22,.18);};
SFX.pop=function(){note('sine',900,260,0,.09,.25);noise(0,.05,.08,'highpass',2500);};
SFX.ding=function(){note('sine',1318,1318,0,.9,.2);note('sine',2637,2637,0,.5,.07);};
SFX.tada=function(){[523,659,784,1047].forEach(function(f,i){note('triangle',f,f,i*.09,.34,.2);});note('sine',1568,1568,.4,.6,.1);};
SFX.sparkle=function(){for(var i=0;i<6;i++)note('sine',1400+Math.random()*1800,0,i*.05,.16,.07);};
SFX.boing=function(){note('sine',180,520,0,.3,.22,[11,40]);note('sine',520,240,.28,.25,.15,[9,30]);};
SFX.whoosh=function(){noise(0,.5,.16,'lowpass',250,2600,.7);};
SFX.thud=function(){note('sine',130,45,0,.2,.35);noise(0,.06,.1,'lowpass',400);};
/* winding a clockwork key: a click that climbs with each turn */
SFX.wind=function(n){var base=500+n*70;note('square',base,base*1.2,0,.04,.1);note('square',base*1.5,base*1.5,.05,.03,.07);noise(0,.03,.1,'highpass',3000);};
SFX.unwind=function(){note('square',900,500,0,.08,.07);};
SFX.countdown=function(last){note('triangle',last?880:560,last?880:560,0,last?.35:.14,.22);};
/* putt-putt engine that keeps running until stop(); set(rate) changes its pitch and speed */
SFX.engine=function(){
  var a=ac();if(!a)return {set:function(){},stop:function(){}};
  var o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();
  o.type='sawtooth';o.frequency.value=70;g.gain.value=.0001;
  l.type='square';l.frequency.value=9;lg.gain.value=.06;l.connect(lg);lg.connect(g.gain);
  var lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;
  o.connect(lp);lp.connect(g);g.connect(master);o.start();l.start();
  g.gain.setTargetAtTime(.07,a.currentTime,.05);
  return {set:function(r){var t=a.currentTime;o.frequency.setTargetAtTime(60+r*34,t,.08);l.frequency.setTargetAtTime(6+r*6,t,.08);},
    stop:function(){var t=a.currentTime;g.gain.setTargetAtTime(.0001,t,.06);try{o.stop(t+.3);l.stop(t+.3);}catch(e){}}};
};
/* creature sounds */
SFX.coo=function(){note('sine',230,190,0,.22,.16,[14,8]);note('sine',210,170,.26,.3,.14,[14,8]);};
SFX.meow=function(){note('sawtooth',620,880,0,.12,.07);note('sawtooth',880,520,.12,.3,.07,[10,14]);};
/* character voices: a tiny "blip" for each letter that is typed (Animal-Crossing style) */
var VOICE={zara:['triangle',190,270,.12],sami:['square',400,560,.055],noor:['sine',320,430,.14],gurgle:['sine',140,190,.16],biscuit:['triangle',500,700,.1],narrator:['sine',250,290,.05]};
SFX.blip=function(who){
  var t=performance.now();if(t-lastBlip<38)return;lastBlip=t;
  var v=VOICE[who]||VOICE.narrator;
  var f=v[1]+Math.random()*(v[2]-v[1]);
  note(v[0],f,f*(.92+Math.random()*.16),0,.05,v[3]);
};
})();
