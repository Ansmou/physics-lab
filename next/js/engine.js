/* Physics Lab next: engine. The workshop home, and the story-first episode player:
   story hook -> predict -> play with the toy -> reveal (the words) -> "but WHY?" -> Your Turn -> a gadget for the workshop. */
(function(){
'use strict';
var PL=window.PL,$=PL.$,esc=PL.esc,clamp=PL.clamp,safe=PL.safe;
var NEXT=window.NEXT={episodes:[],byId:{}};
NEXT.episode=function(d){NEXT.episodes.push(d);NEXT.byId[d.id]=d;};
var scr=function(){return $('screen');};
var NAMES={zara:'Khala Zara',sami:'Sami',noor:'Noor',gurgle:'Mr Gurgle',biscuit:'Biscuit',narrator:'The story'};
var sim={on:false,raf:0,api:null,last:0};
var typer=null,homeTimer=null;

/* ---------- small helpers ---------- */
function stopSim(){sim.on=false;if(sim.raf)cancelAnimationFrame(sim.raf);sim.raf=0;if(sim.api&&sim.api.cleanup)safe(function(){sim.api.cleanup();});sim.api=null;}
function stopTyper(){if(typer){clearInterval(typer.timer);typer=null;}}
function bind(id,fn){var e=$(id);if(e)e.onclick=function(ev){SFX.tap();fn(ev);};return e;}
function shuffle(a){return PL.shuffle(a);}
function save(){PL.save();}
function done(id){return !!(PL.P.done&&PL.P.done[id]);}

/* typewriter with a little voice per character (tap to finish a line at once) */
function typeText(el,html,who,cb){
  stopTyper();el.innerHTML=html;
  var nodes=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){nodes.push({n:n,t:n.nodeValue});n.nodeValue='';}
  var ni=0,ci=0,tick=0,fin=false;
  function finish(){if(fin)return;fin=true;stopTyper();nodes.forEach(function(o){o.n.nodeValue=o.t;});if(cb)cb();}
  var timer=setInterval(function(){
    var added=0;
    while(added<2&&ni<nodes.length){
      var o=nodes[ni];ci++;o.n.nodeValue=o.t.slice(0,ci);added++;
      if(/\S/.test(o.t.charAt(ci-1))&&(tick++%2===0))SFX.blip(who);
      if(ci>=o.t.length){ni++;ci=0;}
    }
    if(ni>=nodes.length)finish();
  },30);
  typer={timer:timer,finish:finish};
  if(!nodes.length)finish();
}

/* ---------- the stage: the rooftop with the cast ---------- */
var POS={sami:[300,.86],zara:[410,.98],noor:[520,.86]};
function stageSVG(speaker,faces,holds){
  faces=faces||{};holds=holds||{};
  if(speaker==='gurgle'||speaker==='biscuit'){
    return ART.vista({inner:ART.place(speaker,400,334,1.7,faces[speaker]||'happy',null,'speaking')});
  }
  var inner=ART.place('sami',POS.sami[0],334,POS.sami[1],faces.sami||'happy',holds.sami===undefined?'rickshaw':holds.sami,speaker==='sami'?'speaking':'')
   +ART.place('zara',POS.zara[0],340,POS.zara[1],faces.zara||'happy',holds.zara===undefined?'mug':holds.zara,speaker==='zara'?'speaking':'')
   +ART.place('noor',POS.noor[0],334,POS.noor[1],faces.noor||'happy',holds.noor,speaker==='noor'?'speaking':'')
   +ART.place('biscuit',572,334,.5,'happy',null,'')+ART.place('gurgle',236,244,.5,'happy',null,'');
  return ART.vista({inner:inner});
}

/* ---------- the workshop home ---------- */
var CRATES=[
  {id:'mfe',name:'Move, Push & Power',prop:'kite',ready:true,ep:'speed-race'},
  {id:'heat',name:'Hot & Tiny',prop:'kettle'},{id:'wave',name:'Waves, Light & Sound',prop:'radio'},
  {id:'elec',name:'Sparks & Magnets',prop:'lamp'},{id:'atom',name:'Inside the Atom',prop:'atom'},
  {id:'space',name:'Space',prop:'scope'},{id:'sci',name:'Scientist Skills',prop:'board'}];
var GREET=['Welcome, welcome! Mind the pigeon. He bites opinions, not ankles.','Ah, a visitor! Pick something from the bench. The kite has been itching for a race.','Chai? No? Science, then. Excellent choice.'];
var SOON=['That corner is still being built. Mr Gurgle keeps sitting on the plans!','Not ready yet. Biscuit knocked the blueprints into the water tank.','Come back soon. I am still looking for my spanner. And my other spanner.'];
function zaraSay(html,speaking){
  var b=$('bub');if(!b)return;
  var st=$('hstage');if(st)st.innerHTML=stageSVG(speaking===false?'':'zara',{zara:'happy'},{});
  typeText(b,html,'zara');
}
function home(){
  stopSim();stopTyper();closeSheet();
  var P=PL.P,n=PL.collected().length,gadgets=P.gadgets||[];
  var h='<div class="bar" style="justify-content:center"><div class="sign"><span>Khala Zara’s</span>Workshop</div></div>'
   +'<div class="stageBox" id="hstage">'+stageSVG('',{zara:'happy'})+'</div><div class="bubble" id="bub" style="position:absolute"></div>'
   +'<div class="shelf" id="shelf"></div><div class="shelfBoard"></div>'
   +'<div class="bench"><div class="crates" id="crates"></div></div>';
  scr().innerHTML=h;
  /* the bubble sits on the stage */
  var stg=$('hstage'),bub=$('bub');stg.appendChild(bub);bub.style.position='absolute';
  var sh='';for(var i=0;i<6;i++)sh+=gadgets[i]?'<div class="slot has" title="'+esc(gadgets[i])+'">'+ART.rickshaw('#e2574c')+'</div>':'<div class="slot">?</div>';
  $('shelf').innerHTML=sh;
  var c='';
  CRATES.forEach(function(k){
    var rec=k.ready&&!done(k.ep);
    c+='<button class="crate'+(rec?' rec':'')+(k.ready?'':' soon')+'" type="button" data-c="'+k.id+'">'+(rec?'<span class="tag">NEW</span>':'')+ART.prop(k.prop)+'<span>'+esc(k.name)+'</span>'+(k.ready?'':'<small>soon</small>')+'</button>';
  });
  c+='<button class="crate" type="button" data-c="book">'+ART.prop('book')+'<span>My Word Book</span><small>'+n+' words</small></button>';
  $('crates').innerHTML=c;
  Array.prototype.forEach.call(document.querySelectorAll('.crate'),function(b){b.onclick=function(){
    SFX.tap();var id=b.getAttribute('data-c');
    if(id==='book'){go('words');return;}
    var k=CRATES.filter(function(x){return x.id===id;})[0];
    if(k.ready){SFX.swish();go('ep',{id:k.ep});}
    else{SFX.coo();zaraSay(SOON[Math.floor(Math.random()*SOON.length)]);}
  };});
  bub.onclick=function(){SFX.tap();zaraSay(GREET[Math.floor(Math.random()*GREET.length)]);};
  typeText(bub,GREET[Math.floor(Math.random()*GREET.length)],'zara');
  /* Mr Gurgle coos now and then */
  clearInterval(homeTimer);homeTimer=setInterval(function(){if($('crates')&&!document.hidden&&Math.random()<.35)SFX.coo();},9000);
}

/* ---------- navigation ---------- */
var cur={s:'home',p:{}};
function go(s,p){clearInterval(homeTimer);stopSim();stopTyper();closeSheet();cur={s:s,p:p||{}};try{history.pushState({s:s,p:p||{}},'');}catch(e){}render();}
window.addEventListener('popstate',function(e){clearInterval(homeTimer);stopSim();stopTyper();closeSheet();cur=(e.state&&e.state.s)?{s:e.state.s,p:e.state.p||{}}:{s:'home',p:{}};render();});
function render(){({home:home,ep:episode,words:wordBook}[cur.s]||home)(cur.p);scr().scrollTop=0;}

/* ---------- word card ---------- */
function closeSheet(){var o=$('sheetOv');if(o){o.hidden=true;o.innerHTML='';}}
function re(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function openWord(id){
  var w=PL.words[id];if(!w)return;
  var fresh=PL.collect(id);var o=$('sheetOv');o.hidden=false;
  var ex=w.ex?esc(w.ex).replace(new RegExp('\\b'+re(esc(w.w))+'\\w*','i'),function(m){return '<b>'+m+'</b>';}):'';
  o.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="'+esc(w.w)+'"><div class="wtop"><div class="wbig">'+esc(w.w)+'</div>'
   +(PL.canSpeak?'<button class="btn sm" id="wsay" type="button">🔊 Say it</button>':'')+'<button class="btn sm" id="wx" type="button" aria-label="Close">✕</button></div>'
   +(w.say?'<div class="muted" style="font-weight:700;margin:2px 0 6px">Say: '+esc(w.say)+'</div>':'')
   +'<div class="blk"><b class="l">What it means</b>'+PL.fmt(esc(PL.plain(w.mean)))+'</div>'+(ex?'<div class="blk"><b class="l">Example</b>'+ex+'</div>':'')
   +(w.ur?'<div class="blk ur">'+esc(w.ur)+'</div>':'')+(w.formal?'<div class="blk"><b class="l">Exam wording</b>'+PL.fmt(w.formal)+'</div>':'')+'</div>';
  if(fresh)SFX.ok();$('wx').onclick=function(){SFX.tap();closeSheet();};o.onclick=function(e){if(e.target===o)closeSheet();};
  var s=$('wsay');if(s)s.onclick=function(){PL.speak(w.w);};
  var wc=$('wc');if(wc)wc.textContent='📚 '+PL.collected().length;
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.wd,[data-w]');if(b&&b.getAttribute('data-w')){e.preventDefault();openWord(b.getAttribute('data-w'));}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet();});
function wordBook(){
  var ws=PL.collected(),h='<div class="bar"><button class="btn sm" id="back" type="button">◀ Workshop</button><h1>My Word Book</h1></div><div class="panel">';
  h+=ws.length?'<div class="chips">'+ws.map(function(w){return '<button type="button" class="chip" data-w="'+w.id+'">'+esc(w.w)+'</button>';}).join('')+'</div>':'<div class="card">Nothing here yet. Words jump into this book when you discover them in a story!</div>';
  scr().innerHTML=h+'</div>';bind('back',function(){go('home');});
}

/* ---------- the toy: simulation API with chunky controls ---------- */
function makeApi(canvas,ctrl,E){
  var api={state:{},tickFn:null,drawFn:null,ptr:null,canvas:canvas,ctx:PL.ctx,cleanup:null,
    onTick:function(f){this.tickFn=f;},onDraw:function(f){this.drawFn=f;},onPointer:function(h){this.ptr=h;},
    say:function(html,who){var s=$('say'),w=$('who');if(!s)return;w.textContent=NAMES[who||'zara'];w.className='who '+(who||'zara');s.className='say';typeText(s,html,who||'zara');},
    ran:function(info){E.ran++;E.last=info;var b=$('doneBtn');if(b)b.disabled=false;},
    stepper:function(label,min,max,v0,cb,opt){
      opt=opt||{};var d=document.createElement('div');d.className='stepper';
      d.innerHTML='<button class="step" type="button" aria-label="Less">−</button><div><div class="lab"></div><div class="dots"></div></div><button class="step" type="button" aria-label="More">+</button>';
      var v=v0,lab=d.querySelector('.lab'),dots=d.querySelector('.dots');
      function paint(){lab.textContent=label;var h='';for(var i=1;i<=max;i++)h+='<i class="'+(i<=v?'on':'')+'"></i>';dots.innerHTML=h;}
      paint();
      var bs=d.querySelectorAll('.step');
      bs[0].onclick=function(){if(v>min){v--;paint();cb(v,-1);}};bs[1].onclick=function(){if(v<max){v++;paint();cb(v,1);}};
      ctrl.appendChild(d);return d;
    },
    button:function(label,cb,cls){var b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.innerHTML=label;b.onclick=function(){SFX.tap();cb();};ctrl.appendChild(b);return b;},
    toggle:function(label,cb){var b=document.createElement('button');b.type='button';b.className='btn sm';b.setAttribute('aria-pressed','false');b.innerHTML=label;var on=false;
      b.onclick=function(){SFX.tap();on=!on;b.setAttribute('aria-pressed',String(on));b.style.background=on?'#ffe9a8':'';cb(on);};ctrl.appendChild(b);return b;}
  };
  return api;
}
function startSim(E){
  var canvas=$('toyCv'),ctrl=$('ctrl');var dpr=Math.min(2,window.devicePixelRatio||1);
  canvas.width=Math.round(PL.W*dpr);canvas.height=Math.round(PL.H*dpr);
  PL.cvEl=canvas;PL.ctx=canvas.getContext('2d');PL.ctx.setTransform(dpr,0,0,dpr,0,0);
  var api=makeApi(canvas,ctrl,E);sim.api=api;
  try{E.d.toy(api);}catch(e){PL.errs.push('toy '+E.d.id+': '+e.message);}
  function pt(e){var r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*PL.W/r.width,y:(e.clientY-r.top)*PL.H/r.height};}
  canvas.onpointerdown=function(e){if(api.ptr&&api.ptr.down){e.preventDefault();var q=pt(e);api.ptr.down(q.x,q.y);try{canvas.setPointerCapture(e.pointerId);}catch(x){}}};
  canvas.onpointermove=function(e){if(api.ptr&&api.ptr.move){var q=pt(e);api.ptr.move(q.x,q.y);}};
  canvas.onpointerup=function(e){if(api.ptr&&api.ptr.up){var q=pt(e);api.ptr.up(q.x,q.y);}};
  sim.on=true;sim.last=performance.now();
  function loop(now){
    if(!sim.on)return;sim.raf=requestAnimationFrame(loop);
    var real=clamp((now-sim.last)/1000,0,.25);sim.last=now;
    var n=Math.max(1,Math.ceil(real/(1/30))),dt=real/n,c=PL.ctx;
    c.setTransform(dpr,0,0,dpr,0,0);c.lineWidth=1;c.setLineDash([]);c.globalAlpha=1;c.textAlign='left';
    try{if(api.tickFn){for(var s=0;s<n;s++)api.tickFn(dt);}if(api.drawFn)api.drawFn();}
    catch(e){PL.errs.push('toy '+E.d.id+': '+e.message);stopSim();}
  }
  sim.raf=requestAnimationFrame(loop);
  return api;
}

/* ---------- the episode player ---------- */
function episode(p){
  var d=NEXT.byId[p.id];if(!d){go('home');return;}
  var E={d:d,phase:'hook',i:0,pred:null,ran:0,last:null,newWords:0,beats:d.hook,ready:false,turnI:0,turnOk:0,whyI:0};
  scr().innerHTML='<div class="ep land" id="ep"><div class="bar"><button class="btn sm" id="back" type="button">◀ Workshop</button><h1>'+esc(d.title)+'</h1><span class="pill" id="wc">📚 '+PL.collected().length+'</span></div>'
   +'<div class="stageBox" id="stg"></div><div class="right"><div class="toyWrap" id="toy" hidden><canvas id="toyCv" aria-label="'+esc(d.title)+' toy"></canvas><div class="ctrl" id="ctrl"></div></div>'
   +'<div class="dlg" id="dlg"><div class="who" id="who"></div><div class="say" id="say"></div><div class="more" id="more" hidden>▶</div></div><div class="panel" id="panel"></div></div></div>';
  bind('back',function(){go('home');});
  $('dlg').onclick=function(){advance(E);};
  document.onkeydown=function(e){if((e.key==='Enter'||e.key===' ')&&$('dlg')&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')&&!(e.target&&e.target.closest&&e.target.closest('button'))){e.preventDefault();advance(E);}};
  beat(E);
}
function beat(E){
  var b=E.beats[E.i];if(!b){endBeats(E);return;}
  var who=b.who||'narrator';
  var faces={};faces[who]=b.face||'happy';if(b.faces)for(var k in b.faces)faces[k]=b.faces[k];
  $('stg').innerHTML=stageSVG(who,faces,b.holds);
  var w=$('who');w.textContent=NAMES[who];w.className='who '+who;
  var s=$('say');s.className='say'+(who==='narrator'?' narr':'');
  var more=$('more');more.hidden=true;E.typing=true;
  if(b.fx&&SFX[b.fx])SFX[b.fx]();
  if(who==='gurgle')SFX.coo();if(who==='biscuit')SFX.meow();
  typeText(s,PL.fmt(typeof b.say==='function'?b.say(E):b.say),who,function(){E.typing=false;more.hidden=false;});
  $('panel').innerHTML='<button class="btn sm skip" id="skip" type="button">Skip the story ▸▸</button>';
  bind('skip',function(){stopTyper();E.typing=false;E.i=E.beats.length;endBeats(E);});
}
function advance(E){
  if(typer){typer.finish();return;}
  if(E.typing)return;
  if(E.phase!=='hook'&&E.phase!=='reveal')return;
  SFX.tap();E.i++;beat(E);
}
function endBeats(E){
  $('more').hidden=true;
  if(E.phase==='hook')predictPhase(E);
  else if(E.phase==='reveal')afterReveal(E);
}

/* predict: a guess before the experiment */
function predictPhase(E){
  var d=E.d,pr=d.predict;E.phase='predict';
  var who='zara',s=$('say');$('who').textContent=NAMES.zara;$('who').className='who zara';s.className='say';
  $('stg').innerHTML=stageSVG('zara',{zara:'smug'},{zara:'stopwatch'});
  typeText(s,PL.fmt(pr.q),'zara');
  var h='<h2>What do you think?</h2><div class="choices">';
  pr.opts.forEach(function(o){h+='<button class="choice" type="button" data-k="'+o.k+'">'+o.icon+'<span>'+esc(o.label)+'</span></button>';});
  $('panel').innerHTML=h+'</div>';
  Array.prototype.forEach.call(document.querySelectorAll('.choice'),function(b){b.onclick=function(){
    E.pred=b.getAttribute('data-k');SFX.pop();b.classList.add('picked');
    Array.prototype.forEach.call(document.querySelectorAll('.choice'),function(x){x.onclick=null;});
    typeText($('say'),'Locked in! Let us find out.','zara',function(){setTimeout(function(){SFX.swish();toyPhase(E);},500);});
  };});
}

/* play with the toy */
function toyPhase(E){
  E.phase='toy';$('stg').style.display='none';$('toy').hidden=false;$('ep').classList.add('toying');
  $('panel').innerHTML='<div style="text-align:center"><button class="btn go big" id="doneBtn" type="button" disabled>I think I get it! ➤</button></div>';
  bind('doneBtn',function(){stopSim();E.phase='reveal';E.beats=E.d.reveal;E.i=0;$('toy').hidden=true;$('stg').style.display='';$('ep').classList.remove('toying');SFX.swish();beat(E);});
  startSim(E);
  var w=$('who');w.textContent=NAMES.zara;w.className='who zara';$('say').className='say';typeText($('say'),PL.fmt(E.d.toyTip),'zara');
}

/* after the reveal: the words, then "but WHY?", then Your Turn */
function afterReveal(E){
  var d=E.d;E.phase='after';
  var chips='';E.newWords=0;
  (d.words||[]).forEach(function(id){if(PL.words[id]){if(PL.collect(id))E.newWords++;chips+='<button type="button" class="chip" data-w="'+id+'">'+esc(PL.words[id].w)+'</button>';}});
  var wc=$('wc');if(wc)wc.textContent='📚 '+PL.collected().length;
  if(E.newWords){SFX.tada();SFX.sparkle();}
  var h='<h2>'+(E.newWords?'🎉 '+E.newWords+' new word'+(E.newWords>1?'s':'')+' for your Word Book!':'Your words')+'</h2><div class="muted">Tap one to hear it.</div><div class="chips">'+chips+'</div>'
   +'<div class="row" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">'+(d.why&&d.why.length?'<button class="btn" id="why" type="button">🤔 But WHY?</button>':'')+'<button class="btn go" id="turn" type="button">Your turn! ➤</button></div><div class="chat" id="chat"></div>';
  $('panel').innerHTML=h;
  bind('why',function(){whyNext(E);});bind('turn',function(){yourTurn(E);});
}
function whyNext(E){
  var d=E.d,w=d.why[E.whyI];if(!w)return;E.whyI++;
  var chat=$('chat');
  chat.insertAdjacentHTML('beforeend','<div class="msg q"><b>Sami</b>'+PL.fmt(w.q)+'</div>');SFX.pop();chat.lastElementChild.scrollIntoView({behavior:'smooth',block:'nearest'});
  setTimeout(function(){chat.insertAdjacentHTML('beforeend','<div class="msg a"><b>Khala Zara</b>'+PL.fmt(w.a)+'</div>');SFX.ok();chat.lastElementChild.scrollIntoView({behavior:'smooth',block:'nearest'});var b=$('why');if(b){if(E.whyI>=d.why.length){b.disabled=true;b.textContent='That is all the whys!';}else b.textContent='🤔 But WHY again?';}},600);
}
function yourTurn(E){
  var d=E.d;E.phase='turn';E.turnI=0;E.turnOk=0;
  var w=$('who');w.textContent=NAMES.zara;w.className='who zara';typeText($('say'),'Your Turn to Play! Think first, then choose.','zara');
  turnCard(E);
}
function turnCard(E){
  var d=E.d,q=d.turn[E.turnI];
  if(!q){endEpisode(E);return;}
  var h='<div class="card"><div class="muted" style="font-weight:700">Your Turn · '+(E.turnI+1)+' of '+d.turn.length+'</div>';
  if(q.think){
    h+='<p style="font-size:1.1rem;font-weight:700">'+PL.fmt(q.think)+'</p><button class="btn" id="peek" type="button">Peek at the answer 👀</button><div class="fb" id="fb"></div><div id="nx"></div></div>';
    $('panel').innerHTML=h;
    bind('peek',function(){$('fb').innerHTML=PL.fmt(q.peek);SFX.ok();$('peek').disabled=true;nextBtn(E);});
    return;
  }
  var opts=shuffle(q.opts.map(function(t,k){return {t:t,ok:k===q.a};}));
  h+='<p style="font-size:1.1rem;font-weight:700">'+PL.fmt(q.q)+'</p>';
  opts.forEach(function(o,k){h+='<button class="opt" type="button" data-k="'+k+'">'+esc(o.t)+'</button>';});
  h+='<div class="fb" id="fb"></div><div id="nx"></div></div>';
  $('panel').innerHTML=h;
  var locked=false;
  Array.prototype.forEach.call(document.querySelectorAll('.opt'),function(b){b.onclick=function(){
    if(locked)return;locked=true;var o=opts[+b.getAttribute('data-k')];
    if(o.ok){b.classList.add('good');SFX.ok();E.turnOk++;$('fb').innerHTML='Yes! '+PL.fmt(q.why||'');}
    else{b.classList.add('almost');SFX.almost();Array.prototype.forEach.call(document.querySelectorAll('.opt'),function(x){if(opts[+x.getAttribute('data-k')].ok)x.classList.add('good');});$('fb').innerHTML='Nearly! The green one is right. '+PL.fmt(q.why||'');}
    nextBtn(E);
  };});
}
function nextBtn(E){
  var last=E.turnI+1>=E.d.turn.length;
  $('nx').innerHTML='<button class="btn go" id="nxb" type="button">'+(last?'Finish ➤':'Next ➤')+'</button>';
  bind('nxb',function(){E.turnI++;turnCard(E);});
}
function endEpisode(E){
  var d=E.d,P=PL.P;E.phase='end';
  P.done=P.done||{};P.done[d.id]=Date.now();P.gadgets=P.gadgets||[];if(P.gadgets.indexOf(d.gadget.id)<0)P.gadgets.push(d.gadget.id);save();PL.touchStreak();
  SFX.tada();
  var w=$('who');w.textContent=NAMES.zara;w.className='who zara';typeText($('say'),PL.fmt(d.gadget.line),'zara');
  $('stg').innerHTML=stageSVG('zara',{zara:'cheer',sami:'cheer',noor:'cheer'},{zara:'stopwatch'}).replace(/class="pl /g,'class="pl cheering ');
  $('panel').innerHTML='<div class="card final"><h2>🎉 A new gadget for the workshop!</h2>'+ART.rickshaw('#e2574c')+'<p style="font-weight:700;font-size:1.1rem;margin:6px 0">'+esc(d.gadget.name)+'</p>'
   +'<p class="muted">You answered '+E.turnOk+' of '+d.turn.filter(function(q){return !q.think;}).length+' right the first time. Every guess helps you learn.</p><button class="btn go big" id="fin" type="button">Hang it in the workshop</button></div>';
  bind('fin',function(){go('home');});
}

NEXT.boot=function(){PL.load('A');PL.P.asked=1;history.replaceState({s:'home',p:{}},'');render();};
window.__next={go:go,sim:sim,PL:PL,cur:function(){return cur;}};
})();
