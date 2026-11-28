/* Physics Lab v2 - core: registries, saves, words, sound, speech.
   Saves live under NEW keys (plabV2_A / plabV2_B). The old physicsLab_A / physicsLab_B keys are never read, changed or removed. */
(function(){
'use strict';
var PL=window.PL={ver:'2.0',W:520,H:340,worlds:[],worldById:{},rooms:[],roomById:{},words:{},wordList:[],discs:[],discById:{},errs:[],P:null,pid:'A'};
window.addEventListener('error',function(e){PL.errs.push(String(e.message)+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno);});
var $=PL.$=function(id){return document.getElementById(id);};
PL.clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
PL.RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function safe(f,d){try{return f();}catch(e){return d;}}
PL.safe=safe;
PL.esc=function(s){return String(s==null?'':s).replace(/[<>&"]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c];});};
PL.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;};

/* ---------- registries (content files call these) ---------- */
PL.world=function(d){PL.worlds.push(d);PL.worldById[d.id]=d;};
PL.room=function(d){PL.rooms.push(d);PL.roomById[d.id]=d;};
PL.word=function(d){
  if(PL.words[d.id])PL.errs.push('duplicate word '+d.id);
  PL.words[d.id]=d;PL.wordList.push(d);
};
PL.disc=function(d){
  if(PL.discById[d.id])PL.errs.push('duplicate discovery '+d.id);
  PL.discs.push(d);PL.discById[d.id]=d;
};
PL.roomDiscs=function(roomId){return PL.discs.filter(function(d){return d.room===roomId;});};
PL.worldRooms=function(wid){return PL.rooms.filter(function(r){return r.world===wid;});};
PL.worldDiscs=function(wid){return PL.discs.filter(function(d){var r=PL.roomById[d.room];return r&&r.world===wid;});};
PL.roomWords=function(roomId){return PL.wordList.filter(function(w){return w.room===roomId;});};

/* ---------- saves ---------- */
var KEY='plabNext_';
function blank(){return {v:2,name:'',lens:'both',level:'E',asked:0,lastTab:'',disc:{},words:{},streak:{days:0,last:''},wotd:{day:'',id:''},lastDisc:'',made:Date.now()};}
function fix(d){
  var b=blank();d=d&&typeof d==='object'?d:{};
  for(var k in b)if(d[k]==null||typeof d[k]!==typeof b[k])d[k]=b[k];
  return d;
}
PL.peek=function(p){return safe(function(){var r=localStorage.getItem(KEY+p);return r?fix(JSON.parse(r)):null;},null);};
PL.load=function(p){
  PL.pid=p;
  var raw=safe(function(){return localStorage.getItem(KEY+p);},null),d=null;
  if(raw){
    try{d=JSON.parse(raw);}
    catch(e){ /* unreadable: keep a copy before anything can overwrite it */
      safe(function(){if(localStorage.getItem(KEY+p+'_unreadable')===null)localStorage.setItem(KEY+p+'_unreadable',raw);});
    }
  }
  PL.P=fix(d);
  safe(function(){localStorage.setItem(KEY+'last',p);});
  return PL.P;
};
PL.save=function(){
  if(!PL.P)return false;
  try{localStorage.setItem(KEY+PL.pid,JSON.stringify(PL.P));return true;}catch(e){return false;}
};
/* Each child is a profile. Profiles are made on the device by typing a name (ids p1, p2, ...; F and H are earlier ones that still work).
   They are found by looking at the saves on this device, so there is no list that could get out of step with the saves. */
PL.MAXP=6;
var PID=/^(F|H|p[1-9]\d?)$/;
PL.profiles=function(){
  var ids=[];
  safe(function(){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(KEY)===0&&PID.test(k.slice(KEY.length)))ids.push(k.slice(KEY.length));}});
  ids.sort(function(a,b){var da=PL.peek(a),db=PL.peek(b);return ((da&&da.made)||0)-((db&&db.made)||0);});
  return ids;
};
PL.newProfileId=function(){var used=PL.profiles();for(var n=1;n<100;n++)if(used.indexOf('p'+n)<0)return 'p'+n;return 'p'+(Date.now()%100);};
PL.lastProfile=function(){var p=safe(function(){return localStorage.getItem(KEY+'last');},null);return p&&PID.test(p)&&safe(function(){return localStorage.getItem(KEY+p)!==null;},false)?p:null;};
PL.patch=function(p,fn){ /* change another profile's saved settings (name, lens) safely */
  if(p===PL.pid&&PL.P){fn(PL.P);PL.save();return;}
  var d=PL.peek(p)||blank();fn(d);safe(function(){localStorage.setItem(KEY+p,JSON.stringify(d));});
};
PL.today=function(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);};
PL.touchStreak=function(){
  var P=PL.P,t=PL.today();if(P.streak.last===t)return;
  var y=new Date();y.setDate(y.getDate()-1);
  var ys=y.getFullYear()+'-'+('0'+(y.getMonth()+1)).slice(-2)+'-'+('0'+y.getDate()).slice(-2);
  P.streak.days=P.streak.last===ys?P.streak.days+1:1;P.streak.last=t;PL.save();
};

/* ---------- word state (collected words come back over days, as gentle practice) ---------- */
var GAPS=[0,1,3,7,14];
PL.wstate=function(id){return PL.P&&PL.P.words[id]||null;};
PL.collect=function(id){
  if(!PL.words[id]||!PL.P)return false;
  if(PL.P.words[id])return false;
  PL.P.words[id]={seen:Date.now(),box:0,due:Date.now(),ok:0,miss:0};PL.save();return true;
};
PL.grade=function(id,ok){
  var s=PL.wstate(id);if(!s)return;
  if(ok){s.ok++;s.box=Math.min(4,s.box+1);}else{s.miss++;s.box=Math.max(0,s.box-1);}
  s.due=Date.now()+GAPS[s.box]*864e5;PL.save();
};
PL.collected=function(){return PL.wordList.filter(function(w){return PL.P.words[w.id];});};
PL.dueWords=function(){var n=Date.now();return PL.collected().filter(function(w){return PL.P.words[w.id].due<=n&&PL.P.words[w.id].box<4;})
  .sort(function(a,b){return PL.P.words[a.id].due-PL.P.words[b.id].due;});};
PL.knownWords=function(){return PL.collected().filter(function(w){return PL.P.words[w.id].box>=3;});};
PL.wordOfDay=function(hint){ /* hint: the next discovery, so a new word is a taste of what comes next */
  var P=PL.P,k=PL.today();
  if(P.wotd.day===k&&PL.words[P.wotd.id])return PL.words[P.wotd.id];
  var pick=null,due=PL.dueWords();
  if(due.length)pick=due[0];
  if(!pick&&hint&&hint.words){hint.words.forEach(function(id){if(!pick&&PL.words[id]&&!P.words[id])pick=PL.words[id];});}
  if(!pick){
    var lastWorld=P.lastDisc&&PL.discById[P.lastDisc]?(PL.roomById[PL.discById[P.lastDisc].room]||{}).world:null;
    var pool=PL.wordList.filter(function(w){return !P.words[w.id]&&(!lastWorld||(PL.roomById[w.room]||{}).world===lastWorld);});
    if(!pool.length)pool=PL.wordList.filter(function(w){return !P.words[w.id];});
    if(!pool.length)pool=PL.wordList;
    if(pool.length)pick=pool[Math.floor(Math.random()*pool.length)];
  }
  if(pick){P.wotd={day:k,id:pick.id};PL.save();}
  return pick;
};
PL.stars=function(){var n=0;for(var k in PL.P.disc)n+=PL.P.disc[k].stars||0;return n;};
PL.doneCount=function(){return Object.keys(PL.P.disc).length;};

/* ---------- text with tappable words:  {{velocity}}  or  {{velocity|how fast and which way}}  ---------- */
PL.fmt=function(s){
  s=String(s==null?'':s);
  return s.replace(/\{\{([a-z0-9_\-]+)(?:\|([^}]+))?\}\}/gi,function(m,id,txt){
    var w=PL.words[id];if(!w)return txt||id;
    var got=PL.wstate(id);
    return '<button type="button" class="wd'+(got?' got':'')+'" data-w="'+id+'">'+(txt||w.w)+'</button>';
  });
};

/* ---------- sound ---------- */
var AC=null,master=null;
function ac(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.4;master.connect(AC.destination);}catch(e){return null;}}
  if(AC.state==='suspended')safe(function(){AC.resume();});
  return AC;
}
window.tone=function(f,dur,type,vol,when){
  var a=ac();if(!a)return;
  var t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();
  o.type=type||'sine';o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.2,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05);
};
window.sTap=function(){tone(620,.05,'triangle',.15);};
window.sOk=function(){tone(659,.1,'sine',.25);tone(880,.16,'sine',.25,.1);};
window.sNo=function(){tone(300,.14,'sine',.14);};
window.sFan=function(){tone(523,.12,'sine',.24);tone(659,.12,'sine',.24,.11);tone(784,.12,'sine',.24,.22);tone(1047,.3,'sine',.26,.33);};
PL.audioReady=ac;

/* ---------- say a word aloud with the device's own voice (no internet needed) ---------- */
PL.canSpeak=('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window);
PL.speak=function(text){
  if(!PL.canSpeak)return false;
  if(window.LM&&LM.isMuted&&LM.isMuted()){PL.toast('🔇 Sound is off. Tap the speaker at the top to turn it on.');return false;}
  try{
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.85;u.pitch=1.05;
    var vs=speechSynthesis.getVoices()||[];
    var v=vs.filter(function(x){return /en[-_]GB/i.test(x.lang);})[0]||vs.filter(function(x){return /^en/i.test(x.lang);})[0];
    if(v)u.voice=v;
    speechSynthesis.speak(u);return true;
  }catch(e){return false;}
};
document.addEventListener('visibilitychange',function(){if(document.hidden)safe(function(){speechSynthesis.cancel();});});


/* plain text of authored HTML (for reading aloud) and a sentence-by-sentence read-aloud that can be stopped */
PL.plain=function(html){
  return String(html==null?'':html).replace(/<[^>]+>/g,' ').replace(/\{\{([a-z0-9_\-]+)(?:\|([^}]+))?\}\}/gi,function(m,id,x){return x||(PL.words[id]?PL.words[id].w:id);}).replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
};
PL.reading=false;
PL.stopSpeak=function(){PL.reading=false;safe(function(){speechSynthesis.cancel();});};
PL.speakLong=function(text){
  if(!PL.canSpeak)return false;
  if(window.LM&&LM.isMuted&&LM.isMuted()){PL.toast('🔇 Sound is off. Tap the speaker at the top to turn it on.');return false;}
  var parts=String(text).match(/[^.!?]+[.!?]*\s*/g)||[String(text)];
  try{
    speechSynthesis.cancel();PL.reading=true;
    var vs=speechSynthesis.getVoices()||[];
    var v=vs.filter(function(x){return /en[-_]GB/i.test(x.lang);})[0]||vs.filter(function(x){return /^en/i.test(x.lang);})[0];
    parts.forEach(function(s){
      if(!s.trim())return;
      var u=new SpeechSynthesisUtterance(s.trim());u.lang='en-GB';u.rate=.9;if(v)u.voice=v;speechSynthesis.speak(u);
    });
    return true;
  }catch(e){return false;}
};

/* ---------- toast ---------- */
PL.toast=function(html){
  var t=$('toast');if(!t)return;t.innerHTML=html;t.style.display='block';
  clearTimeout(PL.toast._t);PL.toast._t=setTimeout(function(){t.style.display='none';},2600);
};
})();
