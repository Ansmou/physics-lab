/* Physics Lab v2 - engine: screens, discovery player, Word Book, word games, grown-ups page */
(function(){
'use strict';
var PL=window.PL,$=PL.$,esc=PL.esc,shuffle=PL.shuffle,clamp=PL.clamp,safe=PL.safe;
var scr=function(){return $('screen');};
/* the Urdu button on word cards: OFF since 22 Dec 2026 (owner's decision). The ur:'...' words stay in the content files. true shows it again */
var SHOW_UR=false;

/* ================= navigation ================= */
var views={0:{s:'home',p:{}}},navN=0,cur=views[0];
try{history.replaceState({n:0},'');}catch(e){}
function go(s,p,replace){
  stopSim();closeSheet();PL.stopSpeak();
  cur={s:s,p:p||{}};
  if(replace){views[navN]=cur;try{history.replaceState({n:navN},'');}catch(e){}}
  else{navN++;views[navN]=cur;try{history.pushState({n:navN},'');}catch(e){}}
  render();
}
window.addEventListener('popstate',function(e){
  stopSim();closeSheet();
  var n=e.state&&e.state.n;
  cur=(n!=null&&views[n])||{s:'home',p:{}};if(n!=null)navN=n;
  render();
});
function render(){
  if(!PL.P){showProfiles();return;}
  var f={home:home,world:world,disc:disc,words:wordBook,play:playMenu,game:game,parent:parent}[cur.s]||home;
  f(cur.p);scr().scrollTop=0;
}
function top(title,back,right){
  return '<div class="top">'+(back?'<button class="btn sm" id="bk" type="button">◀ Back</button>':'')+'<h1>'+title+'</h1>'+(right||'')+'</div>';
}
function onBack(fn){var b=$('bk');if(b)b.onclick=function(){sTap();fn();};}
function bind(id,fn){var e=$(id);if(e)e.onclick=function(ev){sTap();fn(ev);};return e;}
var reads={},readN=0;
function readBtn(text){if(!PL.canSpeak)return '';var id='r'+(++readN);reads[id]=PL.plain(text);return '<button type="button" class="btn sm" data-read="'+id+'" style="float:right;margin:-2px 0 4px 8px">🔊 Read to me</button>';}
function paras(t){return String(t||'').split(/\n\s*\n/).map(function(x){return '<p>'+PL.fmt(x)+'</p>';}).join('');}

/* word taps work everywhere */
document.addEventListener('click',function(e){
  var rb=e.target.closest&&e.target.closest('[data-read]');
  if(rb){e.preventDefault();sTap();if(PL.reading){PL.stopSpeak();rb.textContent='🔊 Read to me';}else{if(PL.speakLong(reads[rb.getAttribute('data-read')]||''))rb.textContent='⏹ Stop';}return;}
  var b=e.target.closest&&e.target.closest('.wd,[data-w]');
  if(b&&b.getAttribute('data-w')&&!b.classList.contains('nowd')){e.preventDefault();openWord(b.getAttribute('data-w'));}
});

/* ================= profiles ================= */
function showProfiles(){
  var ov=$('profOv');ov.hidden=false;
  var pa=PL.peek('A'),pb=PL.peek('B');
  function sub(p){return p?('📚 '+Object.keys(p.words).length+' words · ⭐ '+Object.keys(p.disc).reduce(function(a,k){return a+(p.disc[k].stars||0);},0)):'new explorer';}
  ov.innerHTML='<div class="box"><h1>🔬 Physics Lab</h1><p>Play, discover and collect science words!</p><p><b>Who is exploring today?</b></p>'
    +'<button class="prof" id="pa" type="button">🧒 '+esc(pa&&pa.name||'Explorer One')+'<small>'+sub(pa)+'</small></button>'
    +'<button class="prof" id="pb" type="button">👧 '+esc(pb&&pb.name||'Explorer Two')+'<small>'+sub(pb)+'</small></button></div>';
  $('pa').onclick=function(){pickProfile('A');};$('pb').onclick=function(){pickProfile('B');};
}
function pickProfile(p){
  sTap();PL.load(p);$('profOv').hidden=true;
  if(!PL.P.asked){askName();return;}
  go('home',{},true);
}
function askName(){
  var ov=$('profOv');ov.hidden=false;
  ov.innerHTML='<div class="box"><h1>👋 Hello!</h1><p>What is your first name?<br><span class="muted">It stays on this device and only appears in this game.</span></p>'
    +'<input type="text" id="nmIn" maxlength="16" placeholder="Your name" autocomplete="off">'
    +'<button class="btn go" id="nmGo" type="button">Let\u2019s go!</button> <button class="btn sm" id="nmSkip" type="button">Skip</button></div>';
  function done(save){
    if(save){var v=$('nmIn').value.replace(/[<>]/g,'').trim().slice(0,16);if(v)PL.P.name=v;}
    PL.P.asked=1;PL.save();ov.hidden=true;go('home',{},true);
  }
  $('nmGo').onclick=function(){sOk();done(true);};$('nmSkip').onclick=function(){sTap();done(false);};
  setTimeout(function(){var i=$('nmIn');if(i)i.focus();},60);
}

/* ================= home ================= */
function home(){
  var P=PL.P,n=PL.collected().length,N=PL.wordList.length;
  var h=top('🔬 Physics Lab',false,'<button class="btn sm" id="lvl" type="button">'+(P.level==='E'?'🚀 Explorer':'🧪 Inventor')+'</button>');
  var ld=P.lastDisc&&PL.discById[P.lastDisc];
  var nxt=nextDisc(ld&&P.disc[ld.id]?ld:null);
  var wd=PL.wordOfDay(nxt);
  h+='<div class="wrap">'+(PL.canStore?'':'<div class="hint" role="alert">⚠️ This browser is not saving progress (private mode?). You can still play, but your words will be forgotten when you leave.</div>');
  h+='<div class="hello">Hi '+(P.name?esc(P.name):'explorer')+'! 👋 <button class="btn sm" id="sw" type="button">Switch</button></div>';
  if(wd){
    h+='<div class="today"><div class="big">📅</div><div class="grow"><div class="t">Word of the day</div><div class="w">'+esc(wd.w)+'</div>'
      +'<div class="muted" style="font-size:.9rem;font-weight:600">'+esc(PL.plain(wd.mean))+'</div></div>'
      +'<button class="btn sm" id="wdSay" type="button" aria-label="Hear the word">🔊</button><button class="btn sm gold" data-w="'+wd.id+'" type="button">See</button></div>';
  }
  if(nxt)h+='<button class="btn go" id="cont" type="button" style="width:100%;margin:6px 0;min-height:52px">'+(ld&&!P.disc[ld.id]?'▶ Continue: ':'▶ Next: ')+nxt.icon+' '+esc(nxt.title)+'</button>';
  h+='<div class="row" style="margin:6px 0"><span class="pill">📚 '+n+' / '+N+' words</span><span class="pill">⭐ '+PL.stars()+'</span>'
    +(P.streak.days>=2?'<span class="pill">🔥 '+P.streak.days+' days</span>':'')+'</div>';
  h+='<h2 class="sec">Pick a world</h2><div class="worlds">';
  PL.worlds.forEach(function(w){
    var ds=PL.worldDiscs(w.id),done=ds.filter(function(d){return P.disc[d.id];}).length,pct=ds.length?Math.round(done/ds.length*100):0;
    h+='<button class="world" type="button" data-world="'+w.id+'" style="--c1:'+w.c1+';--c2:'+w.c2+'"'+(ds.length?'':' aria-disabled="true"')+'>'
      +'<span class="ic">'+w.icon+'</span><span class="nm">'+esc(w.title)+'</span><span class="sub">'+esc(w.sub)+'</span>'
      +(ds.length?'<span class="cnt">'+done+' / '+ds.length+' discoveries</span><span class="bar"><i style="width:'+pct+'%"></i></span>':'<span class="cnt">Coming soon</span>')
      +'</button>';
  });
  h+='</div><div class="row" style="margin:14px 0;justify-content:center">'
    +'<button class="btn" id="bWords" type="button">📚 Word Book</button><button class="btn" id="bPlay" type="button">🎮 Word Play</button>'
    +'<button class="btn" id="bPar" type="button">👨‍👩‍👧 Grown-ups</button></div></div>';
  scr().innerHTML=h;
  Array.prototype.forEach.call(document.querySelectorAll('.world'),function(b){
    b.onclick=function(){var id=b.getAttribute('data-world');if(!PL.worldDiscs(id).length){PL.toast('🚧 This world is still being built!');return;}sTap();go('world',{id:id});};
  });
  bind('bWords',function(){go('words',{});});bind('bPlay',function(){go('play',{});});bind('bPar',function(){go('parent',{});});
  bind('sw',function(){PL.P=null;showProfiles();});
  bind('lvl',function(){P.level=P.level==='E'?'I':'E';PL.save();PL.toast(P.level==='E'?'🚀 Explorer: simple and friendly!':'🧪 Inventor: adds exam-style wording!');home();});
  if(nxt)bind('cont',function(){go('disc',{id:nxt.id});});
  var ws=$('wdSay');if(ws)ws.onclick=function(){PL.speak(wd.w);};
}
function ordered(){
  var out=[];PL.rooms.forEach(function(r){PL.roomDiscs(r.id).forEach(function(d){out.push(d);});});return out;
}
function nextDisc(after){
  var all=ordered(),P=PL.P;if(!all.length)return null;
  var i=after?all.indexOf(after):-1;
  for(var k=1;k<=all.length;k++){var d=all[(i+k+all.length)%all.length];if(!P.disc[d.id])return d;}
  return null;
}

/* ================= a world ================= */
function world(p){
  var w=PL.worldById[p.id],P=PL.P;
  var h=top(w.icon+' '+esc(w.title),true)+'<div class="wrap"><p class="muted" style="font-weight:600;margin:0 0 4px">'+esc(w.sub)+'</p>';
  PL.worldRooms(w.id).forEach(function(r){
    var ds=PL.roomDiscs(r.id),ws=PL.roomWords(r.id),got=ws.filter(function(x){return P.words[x.id];}).length;
    h+='<div class="room"><h3>'+esc(r.title)+'</h3><div class="sy">IGCSE '+esc(r.syl)+(ws.length?' · 📚 '+got+'/'+ws.length+' words':'')+'</div>';
    if(!ds.length)h+='<div class="soon">🚧 Coming soon</div>';
    else{h+='<div class="discs">';
      ds.forEach(function(d){var s=P.disc[d.id];
        h+='<button class="disc'+(s?' done':'')+'" type="button" data-d="'+d.id+'"><span class="ic">'+d.icon+'</span><span>'+esc(d.title)+'</span>'+(s?'<span class="st">'+'⭐'.repeat(s.stars||1)+'</span>':'')+'</button>';});
      h+='</div>';}
    h+='</div>';
  });
  h+='</div>';scr().innerHTML=h;
  onBack(function(){go('home',{});});
  Array.prototype.forEach.call(document.querySelectorAll('.disc'),function(b){b.onclick=function(){sTap();go('disc',{id:b.getAttribute('data-d')});};});
}

/* ================= simulation runner ================= */
var sim={raf:0,on:false,api:null,last:0,bad:false};
function stopSim(){sim.on=false;if(sim.raf)cancelAnimationFrame(sim.raf);sim.raf=0;}
function makeApi(canvas,box){
  var api={state:{},slow:false,tickFn:null,drawFn:null,resetFn:null,ptr:null,canvas:canvas,ctx:PL.ctx,_cap:'',
    onTick:function(f){this.tickFn=f;},onDraw:function(f){this.drawFn=f;},onReset:function(f){this.resetFn=f;},onWin:function(){},
    onPointer:function(h){this.ptr=h;},
    reset:function(){if(this.resetFn)this.resetFn();},
    toast:function(h){PL.toast(h);},
    caption:function(t){if(t===this._cap)return;this._cap=t;var c=$('simCap');if(c)c.textContent=t;},
    slider:function(label,min,max,v0,step,cb,fmt){
      var d=document.createElement('div');d.className='ctl';
      d.innerHTML='<label>'+label+'</label><input type="range" min="'+min+'" max="'+max+'" step="'+(step||1)+'" value="'+v0+'"><span class="val"></span>';
      var inp=d.querySelector('input'),val=d.querySelector('.val');
      function show(v){val.textContent=fmt?fmt(+v):v;}show(v0);
      inp.setAttribute('aria-label',String(label).replace(/<[^>]+>/g,''));
      inp.addEventListener('input',function(){show(inp.value);cb(+inp.value);});
      box.appendChild(d);return inp;
    },
    button:function(label,cb,cls){
      var d=document.createElement('div');d.className='ctl b';
      var b=document.createElement('button');b.type='button';b.className='btn sm '+(cls||'');b.innerHTML=label;
      b.addEventListener('click',function(){sTap();cb();});
      d.appendChild(b);box.appendChild(d);return b;
    },
    slowBtn:function(){var me=this;return this.button('🐢 Slow-mo',function(){me.slow=!me.slow;PL.toast(me.slow?'🐢 Slow motion on':'⏩ Normal speed');});}
  };
  return api;
}
function startSim(d){
  var canvas=$('simCanvas'),box=$('ctrlRow');if(!canvas)return null;
  var dpr=Math.min(2,window.devicePixelRatio||1);PL.dpr=dpr;
  canvas.width=Math.round(PL.W*dpr);canvas.height=Math.round(PL.H*dpr);
  PL.cvEl=canvas;PL.ctx=canvas.getContext('2d');PL.ctx.setTransform(dpr,0,0,dpr,0,0);
  var api=makeApi(canvas,box);sim.api=api;sim.bad=false;
  try{d.sim(api);}catch(e){PL.errs.push('sim '+d.id+': '+e.message);sim.bad=true;}
  function pt(e){var r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*PL.W/r.width,y:(e.clientY-r.top)*PL.H/r.height};}
  canvas.onpointerdown=function(e){if(api.ptr&&api.ptr.down){e.preventDefault();var q=pt(e);api.ptr.down(q.x,q.y);try{canvas.setPointerCapture(e.pointerId);}catch(x){}}};
  canvas.onpointermove=function(e){if(api.ptr&&api.ptr.move){var q=pt(e);api.ptr.move(q.x,q.y);}};
  canvas.onpointerup=function(e){if(api.ptr&&api.ptr.up){var q=pt(e);api.ptr.up(q.x,q.y);}};
  sim.on=true;sim.last=performance.now();
  function loop(now){
    if(!sim.on)return;
    sim.raf=requestAnimationFrame(loop);
    /* follow real time even on a slow screen: split a long gap into small steps (never more than 1/30 s each) */
    var real=clamp((now-sim.last)/1000,0,.25)*(api.slow?.25:1);sim.last=now;
    var n=Math.max(1,Math.ceil(real/(1/30))),dt=real/n;
    var c=PL.ctx;c.setTransform(dpr,0,0,dpr,0,0);c.lineWidth=1;c.setLineDash([]);c.globalAlpha=1;
    try{if(api.tickFn){for(var s=0;s<n;s++)api.tickFn(dt);}if(api.drawFn)api.drawFn();}
    catch(e){PL.errs.push('sim '+d.id+': '+e.message);sim.bad=true;stopSim();PL.toast('Oops, that experiment glitched. Go back and try again!');}
  }
  sim.raf=requestAnimationFrame(loop);
  return api;
}

/* ================= a discovery ================= */
var STEPS=['Play','Name it','Dig deeper','Challenge','Word play'];
function disc(p){
  var d=PL.discById[p.id];if(!d){go('home',{},true);return;}
  var P=PL.P,w=PL.worldById[(PL.roomById[d.room]||{}).world]||{};
  var D={d:d,step:0,passed:false,tried:0,read:false,newWords:0,tab:''};
  var h=top(d.icon+' '+esc(d.title),true)
   +'<div class="wrap dsc"><div class="steps" id="steps"></div>'
   +'<div id="simCol"><div id="simWrap"><canvas id="simCanvas" aria-label="'+esc(d.title)+' experiment"></canvas></div>'
   +'<div id="simCap" class="muted" style="text-align:center;font-weight:700;font-size:.92rem;min-height:1.3em" aria-live="polite"></div></div>'
   +'<div id="ctlCol"><div id="ctrlRow"></div><div id="stepBody"></div><div id="nav" class="row" style="justify-content:center;margin:10px 0"></div></div></div>';
  scr().innerHTML=h;
  onBack(function(){go('world',{id:w.id});});
  startSim(d);
  P.lastDisc=d.id;PL.save();
  showStep(D,0);
}
function setSteps(D){
  var h='';STEPS.forEach(function(s,i){h+='<span class="'+(i===D.step?'on':(i<D.step?'past':''))+'">'+(i<D.step?'✔ ':'')+s+'</span>';});
  var e=$('steps');if(e)e.innerHTML=h;
}
function navBtn(label,cls,fn){
  var n=$('nav');n.innerHTML='';
  var b=document.createElement('button');b.type='button';b.className='btn '+(cls||'go');b.textContent=label;b.onclick=function(){sTap();fn();};n.appendChild(b);return b;
}
function extraBtn(label,fn){var b=document.createElement('button');b.type='button';b.className='btn sm';b.textContent=label;b.onclick=function(){sTap();fn();};$('nav').appendChild(b);return b;}
function showStep(D,i){
  var d=D.d,body=$('stepBody'),sim_=$('simWrap');
  D.step=i;setSteps(D);
  var hasDeeper=!!(d.story||d.inside),hasCh=!!d.challenge;
  if(i===0){
    body.innerHTML='<div class="card spark">'+PL.fmt(d.spark)+'</div><div class="hint">👆 Play with it first! Move the sliders and tap the buttons.</div>';
    navBtn('I tried it! What is this called? ➜','go',function(){showStep(D,1);});
  }else if(i===1){
    var chips='';D.newWords=0;
    (d.words||[]).forEach(function(id){if(PL.words[id]){if(PL.collect(id))D.newWords++;chips+='<button type="button" class="chip" data-w="'+id+'">'+esc(PL.words[id].w)+'</button>';}});
    var formal='';
    if(PL.P.level==='I'){(d.words||[]).forEach(function(id){var w=PL.words[id];if(w&&w.formal)formal+='<p><b>'+esc(w.w)+':</b> '+PL.fmt(w.formal)+'</p>';});}
    body.innerHTML='<div class="card reveal">'+readBtn(d.reveal)+'<h3>✨ You just discovered…</h3>'+paras(d.reveal)+(formal?'<div class="formal"><b>🧪 Exam-style wording</b>'+formal+'</div>':'')+'</div>'
      +(chips?'<div class="muted" style="font-weight:700;margin-top:6px">'+(D.newWords?'📚 '+D.newWords+' new word'+(D.newWords>1?'s':'')+' for your Word Book! Tap one to hear it:':'Words from this discovery (tap to hear):')+'</div><div class="chips">'+chips+'</div>':'');
    if(D.newWords){sOk();PL.toast('📚 +'+D.newWords+' word'+(D.newWords>1?'s':'')+' collected!');}
    navBtn(hasDeeper?'Dig deeper ➜':(hasCh?'Challenge me ➜':'Word play ➜'),'go',function(){showStep(D,hasDeeper?2:(hasCh?3:4));});
  }else if(i===2){
    var order=[];
    var pref=PL.P.lastTab||(PL.P.lens==='inside'?'inside':'story');
    if(d.story&&d.inside)order=pref==='inside'?['inside','story']:['story','inside'];else order=d.story?['story']:['inside'];
    D.tab=D.tab||order[0];
    var paint=function(){
      var tabs='';
      if(order.length>1)tabs='<div class="tabs"><button type="button" class="btn'+(D.tab==='story'?' on':'')+'" data-t="story">📖 Story</button><button type="button" class="btn'+(D.tab==='inside'?' on':'')+'" data-t="inside">🔧 How it works</button></div>';
      var c;
      if(D.tab==='story'){var s=d.story;c='<div class="card story">'+readBtn(s.text)+'<h3>📖 '+esc(s.title||'A story')+'</h3>'+paras(s.text)+'</div>';}
      else{var n=d.inside;c='<div class="card inside">'+readBtn(typeof n==='string'?n:n.text)+'<h3>🔧 '+esc((n&&n.title)||'How it really works')+'</h3>'+paras(typeof n==='string'?n:n.text)+'</div>';}
      body.innerHTML=tabs+c;D.read=true;
      Array.prototype.forEach.call(body.querySelectorAll('[data-t]'),function(b){b.onclick=function(){sTap();D.tab=b.getAttribute('data-t');PL.P.lastTab=D.tab;PL.save();paint();};});
    };
    paint();
    navBtn(hasCh?'Challenge me ➜':'Word play ➜','go',function(){showStep(D,hasCh?3:4);});
  }else if(i===3){
    var ch=d.challenge;
    body.innerHTML='<div class="card" style="border-color:#e2b06a;background:#fff3df"><h3>🎯 Challenge</h3>'+paras(ch.text)+'</div><div id="chMsg"></div>';
    var go4=function(){showStep(D,4);};
    var done=function(ok){if(ok)D.passed=true;go4();};
    if(typeof ch.check==='function'){
      var b=navBtn('Check it ✔','ok',function(){
        var ok=false;try{ok=!!ch.check(sim.api);}catch(e){ok=false;}
        if(ok){sFan();D.passed=true;$('chMsg').innerHTML='<div class="hint" style="background:#eaf6e3;color:#3f6a32">🎉 You did it!</div>';navBtn('Word play ➜','go',go4);}
        else{sNo();D.tried++;$('chMsg').innerHTML='<div class="hint">💡 '+PL.fmt(ch.hint||'Not yet. Play with the sliders and try again!')+'</div>';
          if(D.tried>=2&&!$('skipCh'))extraBtn('Skip for now',function(){done(false);}).id='skipCh';}
      });
    }else navBtn('I did it! ✅','ok',function(){sFan();done(true);});
  }else if(i===4){
    stopSim();$('simCol').style.display='none';$('ctrlRow').style.display='none';document.querySelector('.wrap.dsc').classList.add('nosim');
    var items=buildItems(D);
    $('nav').innerHTML='';
    runQuiz(body,items,function(){finish(D);},'Word play');
  }
}
function finish(D){
  var d=D.d,P=PL.P,body=$('stepBody');
  var stars=1+(D.passed?1:0)+(D.read||!(d.story||d.inside)?1:0);
  var prev=P.disc[d.id];
  P.disc[d.id]={stars:Math.max(prev?prev.stars:0,stars),at:Date.now()};P.lastDisc=d.id;
  PL.touchStreak();PL.save();sFan();
  var nxt=nextDisc(d),h='<div class="card final"><div class="big">'+'⭐'.repeat(stars)+'</div><h3>Discovery complete!</h3>'
    +'<p>'+(D.newWords?'📚 You collected <b>'+D.newWords+'</b> new word'+(D.newWords>1?'s':'')+'.':'📚 You revisited your words.')+'</p></div>';
  if(d.home)h+='<div class="tip"><b>🏠 Try it at home</b>'+PL.fmt(d.home)+'</div>';
  if(d.dinner)h+='<div class="tip"><b>🍽️ Ask at dinner</b>'+PL.fmt(d.dinner)+'</div>';
  body.innerHTML=h;
  var nav=$('nav');nav.innerHTML='';
  if(nxt){var b=document.createElement('button');b.type='button';b.className='btn go';b.textContent='Next: '+nxt.icon+' '+nxt.title+' ➜';b.onclick=function(){sTap();go('disc',{id:nxt.id});};nav.appendChild(b);}
  var w=(PL.roomById[d.room]||{}).world;
  var b2=document.createElement('button');b2.type='button';b2.className='btn';b2.textContent='Back to the world';b2.onclick=function(){sTap();go('world',{id:w});};nav.appendChild(b2);
  setSteps({step:5});
}

/* ---- word play questions (also used by the games) ---- */
function re(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function cloze(w,pool){
  if(!w.ex)return null;
  var rx=new RegExp('\\b'+re(w.w)+'\\w*','i');if(!rx.test(w.ex))return null;
  var seen={},ds=[];
  shuffle(pool.filter(function(x){return x.id!==w.id;})).forEach(function(x){if(ds.length<2&&!seen[x.w]&&x.w.toLowerCase()!==w.w.toLowerCase()){seen[x.w]=1;ds.push(x);}});
  if(ds.length<2)return null;
  return {q:'Which word fits the gap?<br><i>\u201C'+esc(w.ex).replace(new RegExp('\\b'+re(esc(w.w))+'\\w*','i'),'_____')+'\u201D</i>',
    opts:[w.w].concat(ds.map(function(x){return x.w;})),a:0,word:w.id,why:'<b>'+esc(w.w)+'</b> means: '+esc(PL.plain(w.mean))};
}
function buildItems(D){
  var d=D.d,items=[];
  (d.checks||[]).slice(0,3).forEach(function(c){items.push({q:c.q,opts:c.opts,a:c.a,why:c.why||''});});
  var room=PL.wordList.filter(function(x){return x.room===d.room;});
  var world=PL.wordList.filter(function(x){var r=PL.roomById[x.room];return r&&r.world===(PL.roomById[d.room]||{}).world;});
  var pool=room.length>=4?room:(world.length>=4?world:PL.wordList);
  shuffle(d.words||[]).forEach(function(id){
    if(items.length>=5)return;var w=PL.words[id];if(!w)return;
    var c=cloze(w,pool);if(c)items.push(c);
  });
  return items;
}
function runQuiz(box,items,done,title){
  var i=0,okN=0;
  function show(){
    if(i>=items.length){done(okN,items.length);return;}
    var it=items[i];
    var opts=shuffle(it.opts.map(function(t,k){return {t:t,ok:k===it.a};}));
    var h='<div class="card"><div class="muted" style="font-size:.85rem;font-weight:700">'+esc(title||'Word play')+' · '+(i+1)+' of '+items.length+'</div><div class="q">'+PL.fmt(it.q)+'</div>';
    if(it.speak)h+='<button class="btn" id="qsay" type="button">🔊 Hear it again</button>';
    opts.forEach(function(o,k){h+='<button class="opt" type="button" data-k="'+k+'">'+(it.html?o.t:esc(o.t))+'</button>';});
    h+='<div class="fb" id="fb" aria-live="polite"></div><div id="qnext"></div></div>';
    box.innerHTML=h;
    if(it.speak){var say=function(){PL.speak(it.speak);};$('qsay').onclick=say;setTimeout(say,250);}
    var locked=false;
    Array.prototype.forEach.call(box.querySelectorAll('.opt'),function(b){b.onclick=function(){
      if(locked)return;locked=true;var o=opts[+b.getAttribute('data-k')];
      if(o.ok){b.classList.add('good');sOk();okN++;$('fb').innerHTML='✔ Yes! '+PL.fmt(it.why||'');}
      else{b.classList.add('almost');sNo();
        Array.prototype.forEach.call(box.querySelectorAll('.opt'),function(x){if(opts[+x.getAttribute('data-k')].ok)x.classList.add('good');});
        $('fb').innerHTML='Nearly! The answer is shown in green. '+PL.fmt(it.why||'');}
      if(it.word)PL.grade(it.word,o.ok);
      var nb=document.createElement('button');nb.type='button';nb.className='btn go';nb.textContent=i+1>=items.length?'Finish ➜':'Next ➜';
      nb.onclick=function(){sTap();i++;show();};$('qnext').appendChild(nb);nb.focus();
    };});
  }
  if(!items.length){done(0,0);return;}
  show();
}

/* ================= word card ================= */
function closeSheet(){var o=$('sheetOv');if(o){o.hidden=true;o.innerHTML='';}}
function openWord(id){
  var w=PL.words[id];if(!w||!PL.P)return;
  var fresh=PL.collect(id);
  var o=$('sheetOv');o.hidden=false;
  var known=(w.mix||[]).filter(function(m){return PL.words[m];});
  var dsc=PL.discs.filter(function(d){return (d.words||[]).indexOf(id)>=0;})[0];
  var ex=w.ex?esc(w.ex).replace(new RegExp('\\b'+re(esc(w.w))+'\\w*','i'),function(m){return '<b>'+m+'</b>';}):'';
  var h='<div class="sheet" role="dialog" aria-modal="true" aria-label="'+esc(w.w)+'">'
   +'<div class="wtop"><div class="wbig">'+esc(w.w)+'</div>'+(PL.canSpeak?'<button class="btn sm" id="wsay" type="button">🔊 Say it</button>':'')+'<button class="btn sm" id="wx" type="button" aria-label="Close">✕</button></div>'
   +(w.say?'<div class="say">Say: '+esc(w.say)+'</div>':'')
   +(fresh?'<div class="hint" style="background:#eaf6e3;color:#3f6a32">📚 New word collected!</div>':'')
   +'<div class="blk"><b class="l">What it means</b>'+PL.fmt(esc(w.mean))+'</div>'
   +(ex?'<div class="blk"><b class="l">Example</b>'+ex+'</div>':'');
  if(known.length)h+='<div class="blk"><b class="l">Do not mix it up with</b>'+known.map(function(m){return '<button type="button" class="wd" data-w="'+m+'">'+esc(PL.words[m].w)+'</button>';}).join(', ')+(w.mixNote?'. '+esc(w.mixNote):'')+'</div>';
  if(w.root)h+='<div class="blk"><b class="l">🔎 Word detective</b>'+esc(w.root)+'</div>';
  h+='<div class="row" style="margin:8px 0">';
  if(SHOW_UR&&w.ur)h+='<button class="btn sm" id="wur" type="button">اردو</button>';
  if(w.formal)h+='<button class="btn sm" id="wfo" type="button">🧪 Exam wording</button>';
  h+='</div>';
  if(SHOW_UR&&w.ur)h+='<div class="blk ur" id="urBox" hidden>'+esc(w.ur)+'</div>';
  if(w.formal)h+='<div class="blk" id="foBox"'+(PL.P.level==='I'?'':' hidden')+'><b class="l">Exam wording</b>'+PL.fmt(w.formal)+'</div>';
  if(dsc)h+='<div class="blk"><b class="l">Meet it in</b><button class="btn sm" id="wgo" type="button">'+dsc.icon+' '+esc(dsc.title)+'</button></div>';
  h+='</div>';
  o.innerHTML=h;
  if(fresh)sOk();else sTap();
  function tog(b,x){var e=$(x);if(e)e.hidden=!e.hidden;}
  $('wx').onclick=function(){sTap();closeSheet();};
  o.onclick=function(e){if(e.target===o)closeSheet();};
  var s=$('wsay');if(s)s.onclick=function(){PL.speak(w.w);};
  var u=$('wur');if(u)u.onclick=function(){tog(u,'urBox');};
  var f=$('wfo');if(f)f.onclick=function(){tog(f,'foBox');};
  var g=$('wgo');if(g)g.onclick=function(){sTap();var d=dsc;closeSheet();go('disc',{id:d.id});};
  var xb=$('wx');if(xb)xb.focus();
  /* refresh the highlight on any visible text */
  Array.prototype.forEach.call(document.querySelectorAll('#screen .wd[data-w="'+id+'"]'),function(b){b.classList.add('got');});
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet();});

/* ================= Word Book ================= */
function wordBook(p){
  var P=PL.P,sel=p.world||'all',list=PL.wordList.filter(function(w){var r=PL.roomById[w.room];return sel==='all'||(r&&r.world===sel);});
  var got=list.filter(function(w){return P.words[w.id];}).length;
  var h=top('📚 My Word Book',true)+'<div class="wrap"><div class="row" style="margin:4px 0"><span class="pill">'+got+' / '+list.length+' collected</span>'
   +'<span class="pill">💪 '+PL.knownWords().length+' strong</span><span class="grow"></span><button class="btn sm gold" id="goPlay" type="button">🎮 Play with words</button></div>'
   +'<div class="row" style="margin:6px 0"><button type="button" class="btn sm'+(sel==='all'?' on':'')+'" data-f="all" style="'+(sel==='all'?'background:#ffd27a':'')+'">All</button>';
  PL.worlds.forEach(function(w){if(PL.wordList.some(function(x){return (PL.roomById[x.room]||{}).world===w.id;}))h+='<button type="button" class="btn sm" data-f="'+w.id+'" style="'+(sel===w.id?'background:#ffd27a':'')+'" aria-label="'+esc(w.title)+'">'+w.icon+'</button>';});
  h+='</div>';
  if(!list.length)h+='<div class="card">No words here yet. Explore a discovery to start collecting!</div>';
  h+='<div class="wgrid">';
  list.forEach(function(w){
    var s=P.words[w.id];
    if(s)h+='<button type="button" class="wcard got" data-w="'+w.id+'">'+esc(w.w)+'<small>'+(s.box>=3?'💪 strong':(s.box>=1?'👍 growing':'🌱 new'))+'</small></button>';
    else h+='<button type="button" class="wcard lock nowd" data-lock="'+w.id+'">🔒 ???<small>Room '+esc(w.room)+'</small></button>';
  });
  h+='</div></div>';
  scr().innerHTML=h;onBack(function(){go('home',{});});
  bind('goPlay',function(){go('play',{});});
  Array.prototype.forEach.call(document.querySelectorAll('[data-f]'),function(b){b.onclick=function(){sTap();go('words',{world:b.getAttribute('data-f')},true);};});
  Array.prototype.forEach.call(document.querySelectorAll('[data-lock]'),function(b){b.onclick=function(){var w=PL.words[b.getAttribute('data-lock')],r=PL.roomById[w.room]||{};PL.toast('🔒 You will meet this word in <b>'+esc(r.title||'a discovery')+'</b>!');};});
}

/* ================= Word Play ================= */
function playMenu(){
  var P=PL.P,n=PL.collected().length,due=PL.dueWords().length;
  var h=top('🎮 Word Play',true)+'<div class="wrap">';
  if(n<4)h+='<div class="card">🌱 You have <b>'+n+'</b> word'+(n===1?'':'s')+' so far. Explore a few discoveries to collect at least 4 words, then come back to play!</div>'
    +'<div class="row" style="justify-content:center"><button class="btn go" id="toHome" type="button">Pick a world</button></div>';
  else{
    h+='<p class="muted" style="font-weight:600">'+(due?'⏰ <b>'+due+'</b> word'+(due===1?'':'s')+' would love a little practice today.':'✨ All your words are fresh. Play for fun!')+' No scores. No pressure. 😊</p><div class="worlds" style="grid-template-columns:1fr 1fr">';
    [['match','🧩','Match Up','Pair each word with its meaning'],['fill','✍️','Fill the Gap','Pick the word that fits'],['mix','🕵️','Mix-up Detective','Speed or velocity? Mass or weight?'],['hear','👂','Hear & Pick','Listen, then choose the word']].forEach(function(g){
      if(g[0]==='hear'&&!PL.canSpeak)return;
      h+='<button class="world" type="button" data-g="'+g[0]+'" style="--c1:#e3f2ff;--c2:#fff"><span class="ic">'+g[1]+'</span><span class="nm">'+g[2]+'</span><span class="sub">'+g[3]+'</span></button>';});
    h+='</div>';
  }
  h+='</div>';scr().innerHTML=h;onBack(function(){go('home',{});});bind('toHome',function(){go('home',{});});
  Array.prototype.forEach.call(document.querySelectorAll('[data-g]'),function(b){b.onclick=function(){sTap();go('game',{k:b.getAttribute('data-g')});};});
}
function queue(){
  var due=PL.dueWords(),rest=shuffle(PL.collected().filter(function(w){return due.indexOf(w)<0;}));
  return shuffle(due.slice(0,8)).concat(rest);
}
function game(p){
  var k=p.k,title={match:'Match Up',fill:'Fill the Gap',mix:'Mix-up Detective',hear:'Hear & Pick'}[k]||'Word Play';
  var h=top('🎮 '+title,true)+'<div class="wrap"><div id="gbox"></div></div>';scr().innerHTML=h;onBack(function(){go('play',{});});
  var box=$('gbox'),q=queue();
  function over(okN,total){
    box.innerHTML='<div class="card final"><div class="big">🌟</div><h3>Nicely done!</h3><p>You polished <b>'+total+'</b> word'+(total===1?'':'s')+'. They will stay strong!</p></div>'
      +'<div class="row" style="justify-content:center;margin-top:10px"><button class="btn go" id="again" type="button">Play again</button><button class="btn" id="menu" type="button">More games</button></div>';
    sFan();bind('again',function(){game(p);});bind('menu',function(){go('play',{});});
  }
  var items=[];
  if(k==='fill'){q.forEach(function(w){if(items.length<6){var c=cloze(w,PL.wordList);if(c)items.push(c);}});}
  else if(k==='mix'){
    q.forEach(function(w){(w.mixQ||[]).forEach(function(m){if(items.length<6&&PL.P.words[w.id]){
      var A=PL.words[m.a],B=PL.words[m.b];if(!A||!B)return;
      items.push({q:esc(m.s).replace('___','<b>_____</b>'),html:false,opts:[A.w,B.w],a:m.ans==='a'?0:1,word:w.id,why:esc(m.why||'')});}});});
    items=shuffle(items).slice(0,6);
  }else if(k==='hear'){
    q.slice(0,6).forEach(function(w){var ds=shuffle(PL.wordList.filter(function(x){return x.id!==w.id&&x.w.toLowerCase()!==w.w.toLowerCase();})).slice(0,2);
      if(ds.length===2)items.push({q:'Tap 🔊, then pick the word you hear.',speak:w.w,opts:[w.w,ds[0].w,ds[1].w],a:0,word:w.id,why:'<b>'+esc(w.w)+'</b>: '+esc(PL.plain(w.mean))});});
  }
  if(k==='match'){match(box,q.slice(0,4),over);return;}
  if(!items.length){box.innerHTML='<div class="card">Not enough words for this game yet. Collect a few more!</div>';return;}
  runQuiz(box,items,over,title);
}
function match(box,words,done){
  if(words.length<3){box.innerHTML='<div class="card">Collect a few more words first!</div>';return;}
  var L=shuffle(words),Rr=shuffle(words),selL=null,selR=null,left=words.length;
  function paint(){
    var h='<p class="muted" style="font-weight:700">Tap a word, then tap its meaning.</p><div class="pairs"><div>';
    L.forEach(function(w){h+='<button class="opt" type="button" data-l="'+w.id+'">'+esc(w.w)+'</button>';});
    h+='</div><div>';Rr.forEach(function(w){h+='<button class="opt" type="button" data-r="'+w.id+'">'+esc(PL.plain(w.mean))+'</button>';});
    h+='</div></div><div class="fb" id="fb"></div>';box.innerHTML=h;
    Array.prototype.forEach.call(box.querySelectorAll('[data-l]'),function(b){b.onclick=function(){if(b.classList.contains('gone'))return;sTap();selL=b.getAttribute('data-l');mark();try2();};});
    Array.prototype.forEach.call(box.querySelectorAll('[data-r]'),function(b){b.onclick=function(){if(b.classList.contains('gone'))return;sTap();selR=b.getAttribute('data-r');mark();try2();};});
  }
  function mark(){
    Array.prototype.forEach.call(box.querySelectorAll('[data-l]'),function(b){b.classList.toggle('sel',b.getAttribute('data-l')===selL);});
    Array.prototype.forEach.call(box.querySelectorAll('[data-r]'),function(b){b.classList.toggle('sel',b.getAttribute('data-r')===selR);});
  }
  function try2(){
    if(!selL||!selR)return;
    if(selL===selR){
      sOk();PL.grade(selL,true);
      Array.prototype.forEach.call(box.querySelectorAll('[data-l="'+selL+'"],[data-r="'+selR+'"]'),function(b){b.classList.remove('sel');b.classList.add('good','gone');});
      left--;selL=selR=null;if(!left)setTimeout(function(){done(words.length,words.length);},500);
    }else{
      sNo();PL.grade(selL,false);$('fb').textContent='Not that pair. Have another go!';selL=selR=null;mark();
    }
  }
  paint();
}

/* ================= grown-ups ================= */
function parent(){
  var h=top('👨‍👩‍👧 Grown-ups',true)+'<div class="wrap">'
   +'<div class="tip"><b>What this is</b>Physics Lab builds <b>science vocabulary and intuition</b> for Cambridge IGCSE Physics (0625) with play, stories and short word games. '
   +'It is not exam practice. Exam-style questions and command words come later. Everything stays on this device. No accounts.</div>'
   +(SHOW_UR?'<div class="tip"><b>اردو Urdu meanings</b>The Urdu meanings on the word cards were drafted with AI help and have <b>not</b> been checked by a native speaker yet. They are there to help, not to teach. If one looks wrong, please correct it (the person who looks after this site can fix it).</div>':'');
  ['A','B'].forEach(function(p){
    var d=(p===PL.pid&&PL.P)?PL.P:PL.peek(p);
    if(!d){h+='<div class="kid"><b>'+(p==='A'?'🧒 Explorer One':'👧 Explorer Two')+'</b><br>Not started yet.</div>';return;}
    var words=Object.keys(d.words),strong=words.filter(function(k){return d.words[k].box>=3;}).length;
    var due=words.filter(function(k){return d.words[k].due<=Date.now()&&d.words[k].box<4;}).length;
    var stars=0;Object.keys(d.disc).forEach(function(k){stars+=d.disc[k].stars||0;});
    h+='<div class="kid"><b>'+(p==='A'?'🧒 ':'👧 ')+esc(d.name||(p==='A'?'Explorer One':'Explorer Two'))+'</b><br>'
      +'📚 '+words.length+' of '+PL.wordList.length+' words met · 💪 '+strong+' strong · ⏰ '+due+' due for practice<br>'
      +'🔬 '+Object.keys(d.disc).length+' of '+PL.discs.length+' discoveries · ⭐ '+stars+(d.streak&&d.streak.days>1?' · 🔥 '+d.streak.days+' days':'')+'<br>'
      +'<div class="cov">';
    PL.rooms.forEach(function(r){var ds=PL.roomDiscs(r.id);if(!ds.length)return;var n=ds.filter(function(x){return d.disc[x.id];}).length;
      h+='<span class="'+(n===ds.length?'on':(n?'part':''))+'" title="'+esc(r.syl)+'">'+esc(r.id)+' '+n+'/'+ds.length+'</span>';});
    h+='</div><div class="row" style="margin-top:6px"><input type="text" id="nm'+p+'" maxlength="16" value="'+esc(d.name||'')+'" placeholder="First name" style="min-height:44px;border:2.5px solid #9cc4d4;border-radius:12px;padding:6px 10px;font:inherit;font-weight:700;width:140px">'
      +'<select id="ln'+p+'" style="min-height:44px;border:2.5px solid #9cc4d4;border-radius:12px;padding:6px 8px;font:inherit;font-weight:700">'
      +'<option value="both"'+(d.lens==='both'?' selected':'')+'>Stories and how-it-works</option><option value="story"'+(d.lens==='story'?' selected':'')+'>Stories first</option><option value="inside"'+(d.lens==='inside'?' selected':'')+'>How-it-works first</option></select>'
      +'<button class="btn sm" id="sv'+p+'" type="button">Save</button></div></div>';
  });
  var nx=PL.P?ordered().filter(function(d){return !PL.P.disc[d.id]&&(d.home||d.dinner);}).slice(0,3):[];
  if(nx.length){h+='<h2 class="sec">Coming up: talk about it at home</h2>';nx.forEach(function(d){
    h+='<div class="tip"><b>'+d.icon+' '+esc(d.title)+'</b>'+(d.dinner?'🍽️ '+PL.fmt(d.dinner)+'<br>':'')+(d.home?'🏠 '+PL.fmt(d.home):'')+'</div>';});}
  var old=0;['A','B'].forEach(function(p){safe(function(){var o=JSON.parse(localStorage.getItem('physicsLab_'+p)||'null');if(o&&o.lessons)old+=Object.keys(o.lessons).length;});});
  if(old)h+='<p class="muted" style="font-size:.9rem;font-weight:600">🗄️ Progress from the older Physics Lab ('+old+' lessons) is still stored safely on this device. It is not used or changed by this version.</p>';
  h+='<div class="row" style="margin:14px 0"><button class="btn" id="exp" type="button">⬇️ Save a copy of progress</button></div>'
   +'<p class="muted" style="font-size:.85rem;font-weight:600">The copy is a read-only file. Nothing here can erase progress.</p></div>';
  scr().innerHTML=h;onBack(function(){go('home',{});});
  ['A','B'].forEach(function(p){var b=$('sv'+p);if(b)b.onclick=function(){sOk();var nm=$('nm'+p).value.replace(/[<>]/g,'').trim().slice(0,16),ln=$('ln'+p).value;
    PL.patch(p,function(d){d.name=nm;d.lens=ln;d.asked=1;});PL.toast('✅ Saved');if(p===PL.pid)PL.P=PL.peek(p);};});
  bind('exp',function(){
    try{
      var out={app:'physics-lab',version:2,savedAt:new Date().toISOString(),profiles:{A:PL.peek('A'),B:PL.peek('B')}};
      var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}));
      a.download='physics-lab-progress-'+PL.today()+'.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);
      PL.toast('✅ Saved a copy to your Downloads');
    }catch(e){PL.toast('Sorry, this browser would not make the file.');}
  });
}

/* ================= start ================= */
function sortWords(){
  var idx={};PL.rooms.forEach(function(r,i){idx[r.id]=i;});
  PL.wordList=PL.wordList.map(function(w,i){return {w:w,i:i};}).sort(function(a,b){
    var d=(idx[a.w.room]==null?99:idx[a.w.room])-(idx[b.w.room]==null?99:idx[b.w.room]);return d||a.i-b.i;}).map(function(x){return x.w;});
}
PL.canStore=safe(function(){localStorage.setItem('plabV2_t','1');localStorage.removeItem('plabV2_t');return true;},false);
document.addEventListener('DOMContentLoaded',function(){
  sortWords();
  var last=PL.lastProfile();
  if(last){PL.load(last);go('home',{},true);}
  else{showProfiles();}
});
window.__plab={PL:PL,go:go,openWord:openWord,sim:sim,cur:function(){return cur;},render:render};
})();
