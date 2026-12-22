/* Physics Lab: World 1 chapter 7, "The Crate in the Mud" (pressure = force ÷ area; water pressure grows with depth).
   Serial: "The Case of the Ticking Crate". World 1 "Move, Push & Power", room 1.8.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'pressure',w:'pressure',say:'PRESH-er',room:'1.8',mean:'How hard a push is on each little bit of a surface. Pressure = force ÷ area. The same push on a smaller area gives a bigger pressure.',ex:'A sharp knife has a tiny edge, so the pressure under the edge is huge and it cuts easily.',root:'From the Latin "premere", which means "to press". Pressure is the pressing.',ur:'دباؤ',formal:'Pressure is the force acting at right angles on a surface divided by the area of that surface: pressure = force ÷ area. It is measured in pascals (Pa), where 1 Pa is 1 newton on every square metre. For the same force, a smaller area gives a bigger pressure and a bigger area gives a smaller pressure. In a liquid, the pressure grows with depth, because of the weight of the liquid above, and at any one depth it pushes equally in every direction.'});
PL.word({id:'pascal',w:'pascal',say:'PASS-kul',room:'1.8',mean:'The scientists’ unit of pressure. 1 pascal is a push of 1 newton on every square metre. It is a tiny pressure: 1 newton on every square centimetre is already 10 000 pascals.',ex:'Water 1 metre deep presses on a diver with about 10 000 pascals.',root:'Named after Blaise Pascal, a French scientist who studied pressure about 400 years ago.',ur:'پاسکل',formal:'The pascal (symbol Pa) is the SI unit of pressure: 1 Pa = 1 N/m². A square metre is 10 000 cm², so a pressure of 1 N/cm² is 10 000 Pa. In water the pressure grows by about 10 000 Pa for every metre of depth (the air above is left out here). Large pressures are often written in kilopascals, where 1 kPa = 1000 Pa.'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The mud scene: a load (weight) stands on a flat plate (area). Pressure = weight ÷ area, in N per cm².
   Loads: Biscuit 30 N, the crate 60 N, two crates 120 N, Sami 250 N. Plate areas: 20, 40, 100 or 200 cm².
   The dent in the mud is drawn 13 pixels deep for every 1 N per cm² (the toy draws dents bigger than real mud, and stops at 92 pixels).
   The water scene: a gauge hangs 1 to 5 m down. The reading is 1 N per cm² for every metre (10 000 pascals), the same whichever way the gauge faces. The air above is left out. */
var LOADS=[{n:'Biscuit',W:30},{n:'The crate',W:60},{n:'Two crates',W:120},{n:'Sami',W:250}];
var AREAS=[20,40,100,200];
function fm(x){return String(Math.round(x*100)/100);}
function f1(x){return String(Math.round(x*10)/10);}
function pa(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
function press(l,a){return LOADS[l-1].W/AREAS[a-1];}
var P_CRATE=fm(press(2,1)),P_SAMI=fm(press(4,4)),P_BISC=fm(press(1,1)),P_BOARD=fm(press(2,4));   /* 3, 1.25, 1.5 and 0.3 N per cm2 */
var PA_CRATE=pa(press(2,1)*10000),PA_SAMI=pa(press(4,4)*10000);                                  /* 30 000 and 12 500 pascals */

/* tiny pictures for the prediction buttons: the crate on a board in the mud */
function padIcon(kind){
  var d=kind==='less'?3:(kind==='same'?24:36),s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  s+='<rect x="2" y="52" width="96" height="44" rx="8" fill="#8a5a3a"/><rect x="2" y="52" width="96" height="5" fill="#a67450"/>';
  s+='<rect x="12" y="51" width="76" height="'+(d+5)+'" rx="4" fill="#4b2d19"/>';
  s+='<rect x="14" y="'+(52+d-4)+'" width="72" height="7" rx="2" fill="#c98a4f" stroke="#7a4a28" stroke-width="2"/>';
  s+='<rect x="38" y="'+(52+d-30)+'" width="24" height="26" rx="3" fill="#e2b46a" stroke="#8a5530" stroke-width="2.4"/><path d="M38 '+(52+d-17)+' H62" stroke="#8a5530" stroke-width="2"/>';
  return s+'</svg>';
}

/* ---------- the ideas ---------- */
NEXT.concept({id:'pr-force-area',name:'Pressure: the same push on a smaller area presses harder',world:'mfe',room:'1.8',
  sum:'Pressure is how hard a force pushes on each square centimetre: pressure = force ÷ area. The same weight on a smaller area gives a bigger pressure. So a light crate on four tiny feet can sink deeper into mud than a heavy boy in big shoes. Sharp things have tiny areas. Snowshoes, tractor tyres and camel feet have big areas. Scientists measure pressure in pascals.',
  dinner:'A knife is sharp and a spoon is blunt, and you push with the same hand. Why does the knife cut the cake and the spoon does not? (The knife edge is very thin. The same push lands on a tiny area, so the pressure is huge.)',
  home:'Press a pencil into a ball of playdough (or soft clay) with the same push. Try the sharp point first, then the flat end, then your whole flat hand. Which makes the deepest dent? Always point sharp things away from people.'});
NEXT.concept({id:'pr-liquid',name:'Water pressure grows with depth and pushes every way',world:'mfe',room:'1.8',
  sum:'In water, the pressure grows steadily with depth: about 1 N per cm² (10 000 pascals) for every metre. At any one depth it pushes the same in every direction: up, down and sideways. Only the depth counts, not how wide the water is. That is why the wall of a dam is thickest at the bottom.',
  dinner:'Why is the wall of a dam much thicker at the bottom than at the top? (The deeper the water, the harder it pushes. So the bottom of the wall gets the biggest push and must be the strongest.)',
  home:'Ask a grown-up to make three small holes, one above the other, in the side of a plastic bottle. Cover them with tape and fill the bottle with water. Hold it over a sink and pull the tape off. Which jet squirts out hardest at the start? (The lowest one, where the water is deepest.)'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'pr-heavy-deeper',c:'pr-force-area',
  kid:'Lots of people think the heavier thing always sinks in deeper. But the weight is shared out over the area that touches the ground. In the toy, Sami (250 N) pressed with only '+P_SAMI+' N per cm². The much lighter crate (60 N on small feet) pressed with '+P_CRATE+'.',
  parent:'Your child may think only the weight decides how deep something sinks, and forget the area it stands on.',
  talk:'Ask: “A heavy elephant or a thin high heel: which can sink into soft ground? What matters besides the weight?”'});
NEXT.misc({id:'pr-area-only',c:'pr-force-area',
  kid:'Lots of people think only the size of the foot matters. But the weight matters too. In the toy, Biscuit and the crate stand on the same small area. The crate weighs twice as much, so it presses twice as hard: '+P_CRATE+' against '+P_BISC+' N per cm².',
  parent:'Your child may think a small area always means a big pressure, forgetting that the size of the force matters as well.',
  talk:'Ask: “Two things stand on the same small area, one light and one heavy. Which presses harder, and how do you know?”'});
NEXT.misc({id:'pr-bigger-area',c:'pr-force-area',
  kid:'Lots of people think a bigger base presses harder, because more of it touches the ground. But the same weight spread over a bigger area is shared out, so each square centimetre gets a smaller push. In the toy, the crate on 200 cm² pressed with only '+P_BOARD+' N per cm², and on 20 cm² with '+P_CRATE+'.',
  parent:'Your child may have the area upside down, thinking that more area gives more pressure.',
  talk:'Ask: “Why do we spread a plank over thin ice or soft mud? Does the plank make the push bigger or smaller on each bit of the ground?”'});
NEXT.misc({id:'pr-snowshoe-lighter',c:'pr-force-area',
  kid:'Lots of people think snowshoes make you weigh less. But you weigh exactly the same. A wide shoe only spreads your weight over a bigger area, so each square centimetre of snow gets a smaller push.',
  parent:'Your child may think wide shoes, skis or tracks reduce the weight, instead of reducing the pressure by spreading it.',
  talk:'Ask: “If you stand on the bathroom scales wearing snowshoes, would the reading change? What changes instead?”'});
NEXT.misc({id:'pr-same-thing',c:'pr-force-area',
  kid:'Lots of people think pressure is just another word for weight or force. But pressure is the push on each square centimetre: force ÷ area. The same weight can make a big pressure or a small one, depending on the area.',
  parent:'Your child may use pressure, force and weight as if they meant the same thing.',
  talk:'Ask: “The crate weighs 60 newtons on its feet and on the board. Is the pressure the same both times? Why not?”'});
NEXT.misc({id:'pr-multiply',c:'pr-force-area',
  kid:'Lots of people multiply the force and the area. But the force is SHARED OUT over the area, so you divide: pressure = force ÷ area. A bigger area must give a smaller pressure, so multiplying cannot be right.',
  parent:'Your child may multiply the force by the area instead of dividing.',
  talk:'Ask: “If you spread the same weight over a bigger area, should the answer get bigger or smaller? Which sum does that: times or divide?”'});
NEXT.misc({id:'pr-down-only',c:'pr-liquid',
  kid:'Lots of people think water only pushes down, or pushes down hardest. But at any one depth, water pushes the same in every direction: up, down and sideways. In the toy, the gauge read the same facing up, sideways and down.',
  parent:'Your child may think liquid pressure acts only downwards, instead of equally in all directions at one depth.',
  talk:'Ask: “When you dive to the bottom of a pool, where do you feel the water pressing: on your head only, or all round your ears?”'});
NEXT.misc({id:'pr-same-depth',c:'pr-liquid',
  kid:'Lots of people think the water pressure is the same at every depth. But the deeper you go, the more water is above you. In the toy, the gauge read 1 N per cm² at 1 m, 3 at 3 m and 5 at 5 m.',
  parent:'Your child may think water pressure does not change with depth.',
  talk:'Ask: “Why do your ears feel more at the bottom of the deep end than the shallow end? What is above you in each place?”'});

NEXT.episode({
  id:'pressure-mud',title:'The Crate in the Mud',world:'mfe',scene:'bazaar',guest:'bilal',serial:'The Case of the Ticking Crate',room:'1.8',
  concepts:['pr-force-area','pr-liquid'],
  words:['pressure','pascal'],

  /* 1. the story hook: picks up at the muddy crate. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Biscuit sniffed into one of the four deep holes round the crate’s feet. Mud stuck to her nose. Mr Gurgle watched from a lamp post. “Hroo.” (Translation: “Detective Biscuit has found the mud. Case closed.”)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Good question, Sami. A good detective measures first. Three suspects stood in this mud: the crate, you and Biscuit. Let us measure each one. How heavy are they?'},
    {who:'noor',face:'smug',say:'{{weight|Weight}} is a {{force}}, so we use {{newton|newtons}}. Each kilogram weighs about 10 newtons. The crate is 6 kg: 60 newtons. Sami is 25 kg: 250 newtons. Biscuit is 3 kg: 30 newtons. (Biscuit says it is all fluff.)'},
    {who:'bilal',face:'think',say:'Hmm! My rickshaw is far heavier than the crate. It rolls through this very mud and never sinks. Why, I wonder?'},
    {who:'narrator',say:'Noor drew round the feet on squared paper. Each square is 1 cm wide and 1 cm tall. The number of squares is the <b>area</b> on the mud. Sami’s shoes: 200 squares. The crate’s four feet: 20. Biscuit’s four paws: 20, after much wriggling.'},
    {who:'sami',face:'worry',say:'The crate has 60 newtons on 20 squares. I have 250 newtons on 200 squares. I am heavier AND I do not sink! Biscuit is lighter than the crate, and her prints are tiny. Nothing makes sense!'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'It will make sense soon. The mud is like a very soft cushion. Noor, fetch the flat board from Bilal’s junk box: it covers 200 squares. Stand the crate on it, not on its four little feet. (My other spanner would have solved this.)'},
    {who:'sami',face:'wow',say:'Will the crate sink as deep as before, a lot less, or even more? I cannot guess! Mr Gurgle, what do you think? “Hroo.” That is no help at all.'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara slides a flat board under the crate. The board covers <b>200 cm²</b>, and the crate’s four little feet cover only <b>20 cm²</b>. The crate stands on the board in the soft mud. How deep does it sink now?',
    c:'pr-force-area',truth:'less',
    opts:[
      {k:'same',label:'Just as deep as before',icon:padIcon('same'),m:'pr-heavy-deeper'},
      {k:'less',label:'Much less deep',icon:padIcon('less')},
      {k:'deeper',label:'Even deeper',icon:padIcon('deeper'),m:'pr-bigger-area'}
    ]
  },
  toyTip:'Press the big button to push the crate into the mud. Change the load or the area and press again: the old prints stay, so you can compare. (The toy draws dents bigger than real mud.) The water button opens a tank with a gauge, a dial that reads pressure.',

  /* 3. the toy: two scenes.
     MUD: a load (Biscuit 30 N, the crate 60 N, two crates 120 N, Sami 250 N) stands on a flat plate of 20, 40, 100 or 200 cm2. Pressure = weight ÷ area in N per cm2.
        GO presses the plate into the mud: the dent is 13 pixels deep for every 1 N per cm2 (stopping at 92 pixels, so a very big pressure just sinks right in).
        The toy draws dents bigger than real mud. After a second at rest it says the pressure. Lift it out and the print stays (three prints at a time, so you can compare).
        Changing the load or the area while pressed lifts the plate and presses again in the next spot, so the prints sit side by side.
     WATER: a gauge hangs on a rope in a tank of water behind a dam wall. GO lowers it to the chosen depth (1 to 5 m) and it reads 1 N per cm2 for every metre (10 000 pascals).
        "Turn the gauge" makes it face up, sideways or down: the reading never changes. The air above the water is left out. The dam wall is drawn thicker at the bottom. */
  toy:function(api){
    var st=api.state,PI=Math.PI;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',RED='#d0402a',YEL='#ffe27a';
    var MY=200,TB=306,HOV=168,PT=10,SQ=12,K=13,DMAX=92,SX=[90,260,430];
    var SY=66,MPX=36,BY=300,WL=38,WR=268,GX=150,PXL=324,ORI=['UP','SIDEWAYS','DOWN'],OA=[-PI/2,0,PI/2];
    var goBtn,sceneBtn;
    ['happy','wow','cheer','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');ART.charSprite('sami',f,'');});
    ['happy','wow'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.mode='mud';st.show=false;st.clock=0;st.cel=0;st.goT='';st.scT='';
    st.li=2;st.ai=1;st.slot=0;st.bx=SX[0];st.by=HOV;st.pw=12*Math.sqrt(AREAS[0]);st.ph='hover';st.rt=0;st.said=true;st.again=false;st.pend=false;
    st.cl=2;st.ca=1;st.prints=[null,null,null];st.log=[];st.runs=0;st.sawArea=false;st.sawWeight=false;
    st.di=3;st.dcur=0;st.wdown=false;st.ori=0;st.ga=OA[0];st.wt=0;st.wsaid=true;st.wlog=[];st.wruns=0;st.sawTurn=false;st.sawDepth=false;

    function pwid(a){return SQ*Math.sqrt(a);}
    function inMud(){return st.ph==='fall'||st.ph==='rest';}
    function cfgL(){return inMud()?st.cl:st.li;}
    function cfgA(){return inMud()?st.ca:st.ai;}
    function dep(p){return Math.min(DMAX,K*p);}
    function dent(p){return p<.5?'Tiny dent':(p<2?'Small dent':(p<5?'Deep dent':(p<8?'Very deep dent':'Sinks right in!')));}

    function syncGo(){
      var t;
      if(st.mode==='mud')t=inMud()?'⬆ LIFT IT OUT':'⬇ PRESS INTO THE MUD';
      else t=st.wdown?'⬆ RAISE THE GAUGE':'⬇ LOWER THE GAUGE';
      if(goBtn&&st.goT!==t){st.goT=t;goBtn.innerHTML=t;}
      t=st.mode==='mud'?'💧 Water tank':'🟫 Mud patch';
      if(sceneBtn&&st.scT!==t){st.scT=t;sceneBtn.innerHTML=t;}
    }
    function startFall(){
      st.cl=st.li;st.ca=st.ai;st.prints[st.slot]=null;st.ph='fall';st.rt=0;st.said=false;st.again=false;st.pend=false;SFX.swish();syncGo();
    }
    function beginLift(){
      var d=st.by-MY;
      if(d>1.5&&st.ph==='rest')st.prints[st.slot]={x:st.bx,w:st.pw,d:d,p:press(st.cl,st.ca)};
      st.ph='lift';st.said=true;SFX.pop();syncGo();
    }
    function setMode(m){
      if(st.mode===m)return;
      if(st.mode==='mud'&&inMud()){st.again=false;beginLift();}
      st.mode=m;syncGo();
    }
    function touchMud(){
      if(st.mode!=='mud')setMode('mud');
      if(inMud()){st.again=true;beginLift();}
    }
    function go(){
      if(st.mode==='mud'){
        if(st.ph==='hover')startFall();
        else if(st.ph==='lift')st.again=true;
        else if(inMud()){st.again=false;beginLift();}
      }else{st.wdown=!st.wdown;st.wsaid=false;st.wt=0;SFX.swish();}
      syncGo();
    }
    function turn(){
      if(st.mode!=='water')setMode('water');
      st.ori=(st.ori+1)%3;st.wsaid=false;st.wt=0;SFX.pop();
      if(!st.wdown||st.dcur<.5)api.say('The gauge is at the top, so it reads <b>0</b> whichever way it faces. Lower it into the water first, then turn it!','zara');
    }
    api.cleanup=function(){st.again=false;st.pend=false;};

    /* what Zara says after the plate has rested in the mud for a second: always the exact numbers the toy shows */
    function settleMud(){
      var L=st.cl,A0=AREAS[st.ca-1],W0=LOADS[L-1].W,nm=LOADS[L-1].n,p=W0/A0,prev=st.log.length?st.log[st.log.length-1]:null,who='',msg;
      st.said=true;st.log.push({l:L,W:W0,A:A0,p:p});
      if(W0===250&&A0===200)who=' That is Sami in his own shoes.';
      else if(W0===60&&A0===20)who=' That is the crate on its four feet.';
      else if(W0===30&&A0===20)who=' That is Biscuit on her four paws.';
      else if(W0===60&&A0===200)who=' That is the crate on a wide board.';
      if(!prev)msg=nm+': <b>'+W0+' N</b> on <b>'+A0+' cm²</b>. '+W0+' ÷ '+A0+' = <b>'+fm(p)+' N per cm²</b>.'+who+' Now change the load or the area and press again!';
      else if(prev.A===A0&&prev.W===W0)msg='Same settings, same pressure: <b>'+fm(p)+' N per cm²</b>. Change the load or the area!';
      else if(prev.A===A0){st.sawWeight=true;msg=W0+' ÷ '+A0+' = <b>'+fm(p)+' N per cm²</b>, before '+fm(prev.p)+'. Same area, '+(W0>prev.W?'more':'less')+' weight: '+(W0>prev.W?'more':'less')+' pressure.'+who;}
      else if(prev.W===W0){st.sawArea=true;msg=W0+' ÷ '+A0+' = <b>'+fm(p)+' N per cm²</b>, before '+fm(prev.p)+'. Same weight, '+(A0>prev.A?'bigger':'smaller')+' area. '+(A0>prev.A?'The push is spread out, so the pressure is smaller!':'The push is squeezed together, so the pressure is bigger!')+who;}
      else msg=W0+' ÷ '+A0+' = <b>'+fm(p)+' N per cm²</b>, '+(p>prev.p?'more':'less')+' than before ('+fm(prev.p)+').'+who;
      st.runs++;st.cel=1.2;SFX.ding();api.say(msg,'zara');
      api.ran({mode:'mud',nm:nm,W:W0,A:A0,P:p,runs:st.runs,sawArea:st.sawArea,sawWeight:st.sawWeight});
    }
    function settleWater(){
      var d=st.di,o=st.ori,prev=st.wlog.length?st.wlog[st.wlog.length-1]:null,msg;
      st.wsaid=true;st.wlog.push({d:d,o:o});
      if(!prev)msg='At <b>'+d+' m</b> the gauge reads <b>'+d+' N per cm²</b>. That is <b>'+pa(d*10000)+' pascals</b>. Now try another depth, and turn the gauge!';
      else if(prev.d===d&&prev.o!==o){st.sawTurn=true;msg='Facing '+ORI[o]+' at '+d+' m: still <b>'+d+' N per cm²</b>. Water pushes the same in every direction!';}
      else if(prev.d!==d){st.sawDepth=true;msg='<b>'+d+' m</b> down: <b>'+d+' N per cm²</b>. At '+prev.d+' m it was '+prev.d+'. Each metre deeper adds about 1 N per cm².';}
      else msg='Same depth, same reading: <b>'+d+' N per cm²</b>. Try a new depth, or turn the gauge.';
      st.wruns++;st.cel=1.2;SFX.ding();api.say(msg,'zara');
      api.ran({mode:'water',d:d,o:o,runs:st.wruns,sawTurn:st.sawTurn,sawDepth:st.sawDepth});
    }

    goBtn=api.button('⬇ PRESS INTO THE MUD',go,'go big');
    sceneBtn=api.button('💧 Water tank',function(){setMode(st.mode==='mud'?'water':'mud');SFX.pop();});
    api.stepper('Load (weight)',1,4,2,function(v){st.li=v;touchMud();SFX.pop();});
    api.stepper('Area on the mud',1,4,1,function(v){st.ai=v;touchMud();SFX.pop();});
    api.stepper('Gauge depth',1,5,3,function(v){st.di=v;if(st.mode!=='water')setMode('water');st.wsaid=false;st.wt=0;SFX.pop();});
    api.button('🔄 Turn the gauge',turn);
    api.toggle('🔍 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){
      if(st.mode==='mud'){if(Math.abs(x-st.bx)<Math.max(40,st.pw/2+10)&&y>60&&y<MY+100)go();}
      else if(Math.abs(x-GX)<30&&Math.abs(y-(SY+st.dcur*MPX))<30)go();
    }});
    syncGo();

    /* ---------- time ---------- */
    function tickMud(dt){
      var tx=SX[st.slot],tw=pwid(AREAS[cfgA()-1]),ty,dy,v,step;
      st.bx+=(tx-st.bx)*Math.min(1,dt*7);if(Math.abs(tx-st.bx)<.4)st.bx=tx;
      st.pw+=(tw-st.pw)*Math.min(1,dt*10);if(Math.abs(tw-st.pw)<.3)st.pw=tw;
      ty=inMud()?MY+dep(press(st.cl,st.ca)):HOV;
      dy=ty-st.by;
      v=st.ph==='lift'?260:clamp(Math.abs(dy)*4,30,150);
      step=clamp(dy,-v*dt,v*dt);st.by+=step;
      if(Math.abs(ty-st.by)<.5)st.by=ty;
      if(st.ph==='fall'&&st.by===ty){st.ph='rest';st.rt=0;SFX.thud();syncGo();}
      else if(st.ph==='rest'){st.rt+=dt;if(!st.said&&st.rt>=1&&st.mode==='mud')settleMud();}
      else if(st.ph==='lift'&&st.by===HOV){st.ph='hover';st.slot=(st.slot+1)%3;if(st.again){st.again=false;st.pend=true;}syncGo();}
      else if(st.ph==='hover'&&st.pend&&Math.abs(SX[st.slot]-st.bx)<3){st.pend=false;startFall();}
    }
    function tickWater(dt){
      var tgt=st.wdown?st.di:0,dd=tgt-st.dcur,sp=1.5*dt,da;
      st.dcur+=clamp(dd,-sp,sp);if(Math.abs(tgt-st.dcur)<.005)st.dcur=tgt;
      da=OA[st.ori]-st.ga;st.ga+=da*Math.min(1,dt*9);if(Math.abs(da)<.01)st.ga=OA[st.ori];
      if(st.wdown&&st.dcur===tgt&&st.ga===OA[st.ori]){
        st.wt+=dt;
        if(!st.wsaid&&st.wt>=1.1&&st.mode==='water')settleWater();
      }else st.wt=0;
    }
    api.onTick(function(dt){
      dt=clamp(dt,.001,.05);
      st.clock+=dt;if(st.cel>0)st.cel-=dt;
      tickMud(dt);tickWater(dt);
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function outlined(s,cx,y,col,size,al){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,cx,y);
      ctx.fillStyle=col;ctx.fillText(s,cx,y);ctx.textAlign='left';
    }

    /* ---------- the mud scene ---------- */
    function hole(cx,w,d){
      var x0=cx-w/2-3,rh=3+Math.min(5,d*.06);
      ctx.fillStyle='#b07c54';
      ctx.beginPath();ctx.ellipse(x0-4,MY+1,10,rh,0,0,PI*2);ctx.fill();
      ctx.beginPath();ctx.ellipse(x0+w+10,MY+1,10,rh,0,0,PI*2);ctx.fill();
      rr2(x0,MY-1,w+6,d+4,5);ctx.fillStyle='#4b2d19';ctx.fill();
    }
    function crate(cx,y,t){
      rr2(cx-23,y-34,46,34,4);ctx.fillStyle='#e2b46a';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=3;ctx.stroke();
      line2(cx-20,y-17,cx+20,y-17,'#b98a4a',2);
      txt(t,cx,y-6,17,'#5a3a1a','center');
    }
    function drawLoad(cx,top,L,face){
      var s;
      if(L===1){s=spr('biscuit',face);if(s)ctx.drawImage(s,cx-30,top-60,60,60);}
      else if(L===2)crate(cx,top,'60 N');
      else if(L===3){crate(cx,top,'60 N');crate(cx,top-34,'60 N');}
      else{s=spr('sami',face);if(s)ctx.drawImage(s,cx-25,top-84,50,84);}
    }
    function drawMud(){
      var g,k,n,pr,p=press(cfgL(),cfgA()),L=cfgL(),W0=LOADS[L-1].W,A0=AREAS[cfgA()-1],by=st.by,cx=st.bx,w=st.pw,top=by-PT,face,len,ax,cap,any=false,col;
      g=ctx.createLinearGradient(0,0,0,MY);g.addColorStop(0,'#fdeccb');g.addColorStop(1,'#f6d7a3');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,MY);
      ctx.fillStyle='#ecd0a2';ctx.fillRect(0,MY-26,520,26);ctx.fillStyle='#dcb682';ctx.fillRect(0,MY-26,520,4);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,TB,520,340-TB);
      ctx.fillStyle='#8a5a3a';ctx.fillRect(0,MY,520,TB-MY);
      ctx.fillStyle='#a67450';ctx.fillRect(0,MY,520,5);
      ctx.fillStyle='#5e3a22';ctx.fillRect(0,TB,520,5);
      ctx.fillStyle='rgba(60,30,10,.18)';
      for(n=0;n<26;n++){ctx.beginPath();ctx.arc((n*83)%520,MY+16+((n*47)%78),3,0,PI*2);ctx.fill();}
      for(k=0;k<4;k++){ax=[22,176,346,498][k];circ(ax,MY-6,13,'#5fa84f');circ(ax-5,MY-10,8,'#86c76f');}
      for(k=0;k<3;k++){pr=st.prints[k];if(pr){any=true;hole(pr.x,pr.w,pr.d);}}
      if(by>MY+.5)hole(cx,w,by-MY);
      for(k=0;k<3;k++){pr=st.prints[k];if(pr&&pr.p!==null&&!(inMud()&&k===st.slot))chip(fm(pr.p)+' N per cm²',pr.x,MY-12,'center',CREAM,INK,17);}
      /* the plate and its load */
      if(by<MY-2){ctx.fillStyle='rgba(60,30,10,.18)';ctx.beginPath();ctx.ellipse(cx,MY+4,w/2*.9,5,0,0,PI*2);ctx.fill();}
      face=st.cel>0?'cheer':(st.ph==='fall'?'wow':(st.ph==='rest'?(p>=8?'worry':(p<2?'happy':'wow')):'happy'));
      drawLoad(cx,top,L,face);
      rr2(cx-w/2,top,w,PT,3);ctx.fillStyle='#c98a4f';ctx.fill();ctx.strokeStyle='#7a4a28';ctx.lineWidth=2;ctx.stroke();
      if(st.show){
        if(by>MY-4){   /* the push arrows only show while the plate touches the mud, so they never cross a print label */
          n=Math.max(3,Math.floor(w/16));len=clamp(8+6*p,8,Math.max(8,TB-by-8));col=inMud()?YEL:RED;
          for(k=0;k<n;k++){ax=cx-w/2+(k+.5)*w/n;arrow(ax,by+3,ax,by+3+len,col,3);}
        }
        chip(W0+' N ÷ '+A0+' cm² = '+fm(p)+' N per cm²',260,62,'center','#fff0c2','#7a4a12',18);
      }
      chip(LOADS[L-1].n+': '+W0+' N',6,30,'left',CREAM,INK,20);
      chip('Area: '+A0+' cm²',514,30,'right',CREAM,INK,20);
      if(st.ph==='rest')cap='Pressure: '+fm(p)+' N per cm²';
      else if(st.ph==='fall')cap='Sinking in...';
      else if(st.ph==='lift')cap='Lifting out...';
      else cap=any?'Change something, press again!':'Press the big button!';
      chip(cap,6,328,'left','rgba(255,236,196,.95)','#7a4a12',18);
      if(st.ph==='rest')chip(st.show?'= '+pa(p*10000)+' pascals':dent(p),514,328,'right',CREAM,INK,18);
    }

    /* ---------- the water scene ---------- */
    function drawGauge(cy,ang){
      circ(GX,cy,13,'#aab4bd','#5d6b7c',3);
      ctx.strokeStyle='#ffd166';ctx.lineWidth=6;ctx.lineCap='round';
      ctx.beginPath();ctx.arc(GX,cy,12,ang-1,ang+1);ctx.stroke();
      circ(GX,cy,4,'#ffffff','#5d6b7c',1.5);
    }
    function drawWater(){
      var g,k,y,d=st.dcur,gy=SY+d*MPX,read=d,Lh,dx,dy,sx,sy,a,s,R=62,DCX=418,DCY=156,mv,tx,yy;
      ctx.fillStyle='#eaf4ff';ctx.fillRect(0,0,520,340);
      g=ctx.createLinearGradient(0,0,0,SY);g.addColorStop(0,'#cfe9f6');g.addColorStop(1,'#eaf4ff');ctx.fillStyle=g;ctx.fillRect(0,0,520,SY+2);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,BY,520,340-BY);ctx.fillStyle='#a8683a';ctx.fillRect(0,BY,520,5);
      g=ctx.createLinearGradient(0,SY,0,BY);g.addColorStop(0,'#8fd0f5');g.addColorStop(1,'#2a6aa3');ctx.fillStyle=g;ctx.fillRect(WL,SY,WR-WL,BY-SY);
      ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();
      for(k=0;k<=23;k++){y=SY+Math.sin(k*.9+st.clock*2)*2;if(k)ctx.lineTo(WL+k*10,y);else ctx.moveTo(WL,y);}
      ctx.stroke();
      ctx.fillStyle='#a8683a';ctx.fillRect(14,SY-10,WL-14,BY-SY+10);
      ctx.fillStyle='#9aa4ad';ctx.beginPath();ctx.moveTo(WR,SY-14);ctx.lineTo(WR+14,SY-14);ctx.lineTo(WR+48,BY);ctx.lineTo(WR,BY);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#6b7480';ctx.lineWidth=3;ctx.stroke();
      for(k=1;k<=5;k++){y=SY+k*MPX;line2(WL,y,WL+12,y,'rgba(255,255,255,.9)',2);outlined(k+' m',WL+16,y+6,INK,17,'left');}
      if(!st.wdown||Math.abs(st.di-st.dcur)>.02)line2(WL+60,SY+st.di*MPX,WR,SY+st.di*MPX,'rgba(255,255,255,.85)',2,[6,6]);
      /* Mr Gurgle sits on top of the dam wall */
      s=spr('gurgle',st.cel>0?'wow':'happy');if(s)ctx.drawImage(s,WR-8,SY-14-44,44,44);
      /* the rope and the gauge */
      rr2(GX-34,SY-26,68,8,3);ctx.fillStyle='#6b7480';ctx.fill();
      line2(GX,SY-20,GX,gy-13,'#6b4a2a',3);
      drawGauge(gy,st.ga);
      if(st.show&&d>.05){
        Lh=clamp(6+5*read,6,31);
        [[0,-1],[1,0],[0,1],[-1,0]].forEach(function(v){
          dx=v[0];dy=v[1];sx=GX+dx*(18+Lh);sy=gy+dy*(18+Lh);if(dy>0)sy=Math.min(sy,BY-3);
          arrow(sx,sy,GX+dx*18,gy+dy*18,YEL,3);
        });
        for(k=1;k<=5;k++)arrow(WR-4-(6+8*k),SY+k*MPX,WR-3,SY+k*MPX,YEL,3);
      }
      /* the gauge reading */
      panel(PXL,44,188,236,'rgba(255,253,246,.97)','#cfae86');
      txt('Pressure gauge',DCX,70,20,'#7a4a12','center');
      ctx.strokeStyle='#8a6a2a';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.arc(DCX,DCY,R,PI,2*PI);ctx.stroke();
      for(k=0;k<=5;k++){a=PI+k/5*PI;line2(DCX+Math.cos(a)*(R-10),DCY+Math.sin(a)*(R-10),DCX+Math.cos(a)*R,DCY+Math.sin(a)*R,'#8a6a2a',3);}
      txt('0',DCX-R,DCY+22,17,INK,'center');txt('5',DCX+R,DCY+22,17,INK,'center');
      a=PI+clamp(read/5,0,1)*PI;line2(DCX,DCY,DCX+Math.cos(a)*(R-8),DCY+Math.sin(a)*(R-8),RED,4);circ(DCX,DCY,7,'#4a4f57');
      txt(f1(read)+' N per cm²',DCX,DCY+56,24,INK,'center');
      txt('Depth: '+f1(d)+' m',DCX,DCY+84,20,'#7a4a12','center');
      txt('= '+pa(Math.round(read*10)*1000)+' pascals',DCX,DCY+108,17,INK,'center');
      /* the words on the canvas */
      chip('Water and a dam wall',6,30,'left',CREAM,INK,20);
      chip('We ignore the air',514,30,'right',CREAM,INK,17);
      chip('Gauge faces: '+ORI[st.ori],6,328,'left',CREAM,INK,18);
      mv=(st.wdown&&Math.abs(d-st.di)>.02)||(!st.wdown&&d>.02);
      if(mv)tx='Moving...';
      else if(!st.wdown)tx=st.wruns?'Gauge at the top':'Press the big button!';
      else tx=st.show?'Deeper = more push':'Reading steady';
      chip(tx,514,328,'right','rgba(255,236,196,.95)','#7a4a12',18);
    }

    api.onDraw(function(){
      if(st.mode==='mud')drawMud();else drawWater();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='less'?'You guessed the board helps a lot. Right!':(p==='same'?'You guessed just as deep as before. Not this time!':'You guessed even deeper. Not this time!');
      var tail=L.mode==='mud'?' Your last press: '+L.nm+' on '+L.A+' cm² gave <b>'+fm(L.P)+' N per cm²</b>.':(L.mode==='water'?' Your last reading: <b>'+L.d+' N per cm²</b> at '+L.d+' m.':'');
      return head+' In the toy, the crate on its four feet (20 cm²) makes a deep dent. On the 200 cm² board the dent is tiny.'+tail;}},
    {who:'zara',face:'cheer',say:'Each patch of mud feels only the push that lands on it. Spread the weight over more squares and each patch feels less. That push on every square centimetre is the {{pressure}}. Pressure = {{force}} ÷ area.'},
    {who:'noor',face:'smug',say:'Check: crate 60 ÷ 20 = <b>'+P_CRATE+'</b> newtons on every cm². Sami 250 ÷ 200 = <b>'+P_SAMI+'</b>. Biscuit 30 ÷ 20 = <b>'+P_BISC+'</b>. The crate presses hardest, and Sami presses softest, although he is the heaviest!'},
    {who:'sami',face:'wow',say:'My shoes are BIG, so my weight is spread out! And Biscuit has only half the crate’s weight on the same 20 squares, so she presses half as hard!'},
    {who:'zara',face:'smug',say:'Same area, double the weight: double the pressure. Same weight, ten times the area: one tenth of the pressure. On the board the crate gave only <b>'+P_BOARD+' N per cm²</b>, not '+P_CRATE+'. (The toy draws dents bigger than real mud.)'},
    {who:'zara',face:'cheer',say:'Nails, needles and sharp knives have tiny tips, so even a small push makes a huge pressure. Snowshoes, tractor tyres and camel feet have big areas, so they spread the weight. Snowshoes do not make you lighter: you weigh the same.'},
    {who:'bilal',face:'cheer',say:'So THAT is why my rickshaw has wide tyres! Same weight, bigger area, less pressure. No sinking in the bazaar mud!'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Scientists measure pressure in {{pascal|pascals}}. One pascal is 1 newton on every square METRE. A square metre is 10 000 cm², so 1 N per cm² is <b>10 000 pascals</b>. The crate pressed with '+PA_CRATE+' pascals. Sami: '+PA_SAMI+'.'},
    {who:'zara',face:'smug',say:'In the toy tank, the gauge reads 1 N per cm² at 1 m, 3 at 3 m and 5 at 5 m. Up, sideways or down: the same. Only the depth counts. So a dam, a wall that holds back a lake, is thick at the bottom.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does a sharp knife cut, and a blunt one only squashes the tomato?',a:'Your hand pushes about the same either way. A sharp edge is so thin that all of the push lands on a tiny area. The {{pressure}} is huge, so the edge slides in. A blunt edge spreads the same push over a bigger area, so the pressure is small. Sharpening makes the edge thinner, not the push bigger. (Sharp tools are for grown-ups.)'},
    {q:'Why do camels have such wide, flat feet?',a:'A camel is heavy, and desert sand is soft. Its wide, flat feet spread its weight over a big area. Each square centimetre of sand gets a small push, so the camel does not sink in. It is the same idea as snowshoes and a tractor’s wide tyres. A thin high heel on a soft lawn does the opposite: a small area, a big pressure, and a hole.'},
    {q:'Why does the water press harder when you go deeper?',a:'Water has weight. When you are deep, a tall column of water is above you, and its weight presses on you. Deeper means more water above, so more pressure: about 1 N per cm² for every metre. Water can flow, so it pushes on you from every side. Only the depth counts: a wide lake and a narrow tank press the same at 1 m down. Never swim in deep water without a grown-up.'},
    {q:'And why is the wall of a dam thicker at the bottom?',a:'The water pushes sideways on the wall, and it pushes harder the deeper it is. In the toy tank, the push at 5 m was five times the push at 1 m. So the bottom of the wall gets the biggest push and has to be the strongest. Pakistan’s Tarbela Dam is much wider at its bottom than at its top.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'pr-force-area',uses:['pressure'],q:'The push on every square centimetre of a surface is called the ___.',
      bank:[{t:'weight',m:'pr-same-thing'},'pressure','mass'],a:'pressure',
      why:'Pressure is the push on each square centimetre: force ÷ area. Weight is the pull of gravity on the whole object, and mass is how much stuff it is made of. The same weight can make a big pressure or a small one.'},
    {c:'pr-force-area',uses:['pressure'],q:'Three things stand on soft sand. An elephant: 40 000 N on 4 000 cm². A hamster: 1 N on 1 cm². Zara in thin party heels: 500 N on 10 cm². Which one presses hardest on each square centimetre?',
      opts:[{t:'The elephant, because it is the heaviest',m:'pr-heavy-deeper'},{t:'The hamster, because it has the smallest feet',m:'pr-area-only'},'Zara, as her heels press 50 N on each cm²'],a:2,
      why:'Elephant: 40 000 ÷ 4 000 = 10 N per cm². Hamster: 1 ÷ 1 = 1. Zara: 500 ÷ 10 = 50. The elephant is the heaviest and the hamster has the smallest feet, but pressure needs BOTH the weight and the area.'},
    {type:'teach',c:'pr-force-area',uses:['pressure'],q:'(Biscuit asks: “Mrrow? In the snowy mountains, people strap wide snowshoes on their boots. Why?”) What do you teach her?',
      opts:[{t:'Snowshoes make a person weigh a lot less',m:'pr-snowshoe-lighter'},'They spread the weight over a bigger area',{t:'A wide shoe presses harder, so it grips the snow',m:'pr-bigger-area'}],a:1,
      why:'A snowshoe spreads the same weight over a bigger area. Each square centimetre of snow gets a smaller push, so the person sinks less. The person still weighs exactly the same. A wide shoe presses LESS on each square centimetre, not more.'},
    {type:'num',c:'pr-force-area',uses:['pressure'],q:'Mr Gurgle weighs 4 N. His two feet touch the ground on 2 cm² altogether. What is the pressure under his feet, in N per cm²?',
      a:2,unit:'N per cm²',min:0,max:12,step:1,wrong:{'8':'pr-multiply'},
      why:'Pressure = force ÷ area = 4 ÷ 2 = 2 N per cm². Multiplying (4 × 2 = 8) would make a bigger foot press harder, and that is the wrong way round.'},
    {c:'pr-liquid',uses:['pressure'],q:'Zara hangs the pressure gauge 2 m down, facing up. It reads 2 N per cm². She turns it to face sideways and lowers it to 4 m. What does it read now?',
      opts:['About 4 N per cm²: deeper means more push',{t:'About 2 N per cm²: depth does not change it',m:'pr-same-depth'},{t:'Zero: sideways, the water does not push on it',m:'pr-down-only'}],a:0,
      why:'The pressure grows by about 1 N per cm² for every metre of depth, so at 4 m it is about 4. At any one depth, water pushes the same in every direction, so facing sideways changes nothing. In the toy, the gauge read the same facing up, sideways or down.'},
    {type:'order',c:'pr-force-area',uses:['pressure'],q:'A brick weighs the same each time, and rests on soft mud in three ways. Put them in order, from the SMALLEST pressure to the BIGGEST.',
      items:['Lying flat on its biggest face','Lying on its side','Standing on its smallest end'],
      why:'The weight stays the same, so the area decides. The biggest face down has the biggest area, so the smallest pressure. Standing on the smallest end has the smallest area, so the biggest pressure and the deepest dent.'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {type:'num',c:'pr-force-area',uses:['pressure'],q:'A box pushes down with 120 N. Its base covers 40 cm². What is the pressure under it?',
      a:3,unit:'N per cm²',min:0,max:20,step:1,
      why:'Pressure = force ÷ area, so 120 ÷ 40 = 3 N on every cm².'},
    {c:'pr-force-area',uses:['pressure'],q:'You push on a nail with the same push two ways: point down, then flat head down. Which way makes the bigger pressure on the wood?',
      opts:[{t:'The flat head, as more of it touches',m:'pr-bigger-area'},'The point, as its area is very tiny',{t:'Both the same, as the push is the same',m:'pr-same-thing'}],a:1,
      why:'The same push on a tiny area gives a big pressure. On the wider head it is shared out, so the pressure is small.'},
    {type:'num',c:'pr-liquid',uses:['pressure'],q:'Water pressure grows by about 1 N per cm² for each metre. How much bigger is it 9 m down than 4 m down?',
      a:5,unit:'N per cm²',min:0,max:30,step:1,wrong:{'0':'pr-same-depth'},
      why:'At 9 m it is about 9 N per cm², and at 4 m about 4. The difference is 9 − 4 = 5.'},
    {c:'pr-liquid',uses:['pressure'],q:'Think of one spot 3 m down in a swimming pool. Which way does the water push there?',
      opts:['In every direction, with the same pressure',{t:'Only downwards, from the water above it',m:'pr-down-only'},'Only sideways, towards the walls of the pool'],a:0,
      why:'At any one depth, water pushes the same up, down and sideways.'}
  ],

  /* extra questions used later as spaced warm-ups: they look back at EARLIER World 1 chapters (weight, forces, density, distance-time graphs) and need no toy */
  recall:[
    {type:'num',c:'mw-weight',uses:['weight','mass'],q:'A sack of rice has a mass of 5 kg. About how many newtons does it weigh on Earth?',
      a:50,unit:'N',min:0,max:100,step:5,wrong:{'5':'mw-copy-number'},
      why:'On Earth, each kilogram is pulled with about 10 N. So 5 kg weighs about 5 × 10 = 50 N. Copying the number (5 N) mixes up mass, in kilograms, with weight, in newtons.'},
    {c:'fo-balanced',uses:['balanced','force'],q:'Noor’s scooter rolls along a flat path at a steady speed. Which statement about the forces on it is true?',
      opts:[{t:'The forwards force is bigger, or it would slow down',m:'fo-steady-needs-more'},'The forwards force and the backwards force are balanced',{t:'There are no forces, because the speed is not changing',m:'fo-no-forces'}],a:1,
      why:'A steady speed means the speed is not changing, so the forces are balanced: forwards and backwards are equal. The forces are still there, and they cancel out. A bigger forwards force would make the scooter speed up.'},
    {c:'dn-float',uses:['density'],q:'A big, heavy log floats on a pond. Why?',
      opts:[{t:'Wood is a light material, and light things float',m:'dn-heavy-sinks'},{t:'Big things float, because they hold more air',m:'dn-size-decides'},'The log is less dense than the water it is in'],a:2,
      why:'A thing floats if its density is less than the density of water (1 g in each cm³). Wood is less dense than water. The log is big and heavy, but its mass is not packed tightly. Size and weight do not decide.'},
    {type:'fill',c:'dt-gradient',uses:['stationary','graph'],q:'A flat line on a distance-time graph means the thing is ___.',
      bank:[{t:'moving slowly',m:'dt-flat-slow'},'stationary',{t:'moving steadily'}],a:'stationary',
      why:'A flat line means the distance is not changing, so the thing is not moving at all: it is stationary. A slow mover still creeps upwards, and a steady mover makes a straight, sloping line.'}
  ],

  gadget:{id:'snowshoe',name:'Mud Snowshoe',line:'Back home, Khala Zara hangs a wide, flat snowshoe on the wall. “Big feet for soft ground. Sami, you may wear it in the mud. Biscuit would need four.” Mr Gurgle says “Hroo.” (Translation: “A very big plate for samosas.”)'},

  /* the cliffhanger: leads into chapter 8 (the great roof crash) */
  next:{
    beats:[
      {who:'narrator',say:'Zara laid two wide boards on the mud, so everybody could walk to the crate without sinking. Slurp! Out it came from its four holes. Bilal Bhai lifted it onto his rickshaw. Brrm, brrm! Everyone rode home.'},
      {who:'narrator',scene:'roof',say:'Back on the roof, they strapped the crate onto the old trolley and wheeled it to the ramp.'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Here we are at the top of the ramp, the one the runaway spanner rolled down. Sami, hold the trolley. I will fetch the brake rope. And NOBODY stands at the bottom of the ramp!'},
      {who:'narrator',say:'Sami held the trolley. He held it very well. Then his nose itched. He let go to scratch it, for one second. The trolley rolled. Then it rolled faster. Then it rolled very fast indeed. CRASH!'},
      {who:'sami',face:'worry',say:'Khala, come quick! The trolley hit the garden cart, they hooked together, and now they are rolling away, creak, creak. Is the crate all right?'}
    ],
    teaser:'Next: one second, one ramp, one big CRASH…'
  }
});
})();
