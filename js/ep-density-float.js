/* Physics Lab: World 1 chapter 6 of 10, "The Floating Crate" (volume, density, floating and sinking).
   Serial: "The Case of the Ticking Crate". World 1 "Move, Push & Power", room 1.4. Chapter 2 of the serial.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'volume',w:'volume',say:'VOL-yoom',room:'1.4',mean:'How much space something takes up. We measure it in cubic centimetres (cm³). A sugar cube is about 1 cm³, and a jug that holds one litre of water holds 1000 cm³.',ex:'The stone took up 200 cm³ of space, so it pushed the water up by 200 cm³.',root:'From the Latin "volumen", which means "a roll", like a scroll. Later the word came to mean the size of something, or how much room it fills.',ur:'حجم',formal:'The amount of space an object takes up. Units: cm³ or m³ (1 litre = 1000 cm³). For a block, volume = length × width × height. For an odd shape, use displacement: lower the solid into water, and the rise in the water level equals its volume (the solid must be fully under the water).'});
PL.word({id:'density',w:'density',say:'DEN-sih-tee',room:'1.4',mean:'How much mass is packed into each cm³ of something. Density = mass ÷ volume. Water has a density of 1 gram in every cm³. Things with a smaller density than water float in it.',ex:'The wooden block floats because its density, 0.6 grams in every cm³, is less than the density of water.',root:'From the Latin "densus", which means "thick" or "crowded". A bus at rush hour has a high density of people.',ur:'کثافت',formal:'Density = mass ÷ volume. Units: g/cm³ or kg/m³. Water has a density of 1 g/cm³ (1000 kg/m³). An object floats in a liquid if its average density is less than the density of the liquid, and sinks if its average density is more. The average density counts everything inside the object, including any air.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'dn-density',name:'Density: how much mass in each bit of space',world:'mfe',room:'1.4',
  sum:'Volume is the space something takes up, in cm³. Density is how much mass is packed into each cm³: density = mass ÷ volume. Water is 1 g in every cm³. The volume of a lumpy thing can be found by dropping it into water: the water level rises by its volume.',
  dinner:'A small stone has a mass of 500 g and takes up 200 cm³. What is its density? (500 ÷ 200 = 2.5 g in every cm³.) How could you find the volume of a lumpy stone at home? (Drop it in water and see how far the level rises.)',
  home:'Pour water into a measuring jug and read the mark. Drop a stone in and read the new mark: the rise is the stone’s volume (1 ml is 1 cm³). Weigh the stone on a kitchen scale and divide its mass by its volume. Ask a grown-up to help, and mop up afterwards!'});
NEXT.concept({id:'dn-float',name:'Float or sink? Compare the density with water',world:'mfe',room:'1.4',
  sum:'A thing floats in water if its density is less than 1 g per cm³ (the density of water) and sinks if it is more. Being heavy or big does not decide it. The denser a floating thing is, the lower it sits. A ship floats because its steel and the air inside it, together, are less dense than water.',
  dinner:'A steel nail sinks, but a giant steel ship floats. Why? (The ship’s steel and all the air inside it, taken together, are less dense than water.)',
  home:'In a bowl of water, test a coin, a wooden spoon, a grape and an orange. Guess first! Then peel the orange: the whole orange floats, but the peeled one sinks. Next, press a sheet of foil into a tight ball (it sinks), then fold the same foil into a little boat (it floats). Use a bowl or a sink, never deep water.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'dn-heavy-sinks',c:'dn-float',
  kid:'Lots of people think heavy things sink and light things float. But a huge wooden log is heavy and it floats, and a tiny pebble is light and it sinks. What decides is the DENSITY: how much mass is packed into each cm³, compared with water.',
  parent:'Your child may think that anything heavy sinks and anything light floats, instead of comparing density with water.',
  talk:'Ask: “A giant log floats and a tiny pebble sinks. Which one is heavier? So what else could decide it?”'});
NEXT.misc({id:'dn-size-decides',c:'dn-float',
  kid:'Lots of people think big things float and small things sink, or the other way round. But a bigger piece of the same stuff has more mass AND more volume, so its density stays the same. A log and a splinter of the same wood both float.',
  parent:'Your child may think the size of an object decides whether it floats or sinks.',
  talk:'Ask: “If I snap a floating stick in half, does the little half sink? Why not?”'});
NEXT.misc({id:'dn-metal-sinks',c:'dn-float',
  kid:'Lots of people think anything made of metal sinks and anything else floats. But a steel ship floats! It is a hollow shape, so its steel and the air inside, together, are less dense than water. And a few very heavy woods sink.',
  parent:'Your child may think the material alone decides: metal sinks and everything else floats. The shape and the average density matter.',
  talk:'Ask: “A steel nail sinks, but a steel ship floats. What is different about the ship?”'});
NEXT.misc({id:'dn-ship-lighter',c:'dn-float',
  kid:'Lots of people think a ship floats because its steel is lighter than other steel. But steel is the same steel! A ship has a huge mass, but it also has a huge volume, because of all the air inside. So its average density is less than the density of water.',
  parent:'Your child may think a floating ship is made of lighter material or weighs little. It weighs a great deal: it is the average density that is low.',
  talk:'Ask: “Is a ship heavy? Then why does it float? What about all the empty space inside it?”'});
NEXT.misc({id:'dn-density-weight',c:'dn-density',
  kid:'Lots of people think density means how heavy something is. But a huge, heavy ship can be less dense than a tiny pebble. Density is the mass packed into each cm³, so you need the volume as well.',
  parent:'Your child may use density and weight (or mass) as if they meant the same thing.',
  talk:'Ask: “Which has more mass, a bucket of feathers or a coin? Which is denser?”'});
NEXT.misc({id:'dn-flip',c:'dn-density',
  kid:'Lots of people divide the wrong way round. Density = mass ÷ volume, not volume ÷ mass. Here is a check: a stone that sinks must have a density MORE than 1, so a small answer like 0.5 cannot be right.',
  parent:'Your child may have divided volume by mass instead of mass by volume.',
  talk:'Ask: “The stone sinks. Should its density be bigger than 1 or smaller than 1? Does your answer fit?”'});
NEXT.misc({id:'dn-rise-heavier',c:'dn-density',
  kid:'Lots of people think a heavier thing makes the water rise more. But the water rises by the VOLUME of the thing: how much space it takes up. A small steel ball is heavy but takes up little space, so a big light lump can push the water up more.',
  parent:'Your child may think the rise in the water level follows the mass of the object instead of its volume.',
  talk:'Ask: “A big plastic block and a small steel ball both sink. Which one pushes the water up more?”'});
NEXT.misc({id:'dn-float-same-height',c:'dn-float',
  kid:'Lots of people think everything that floats sits the same way on the water, perhaps half in and half out. But the denser a floating thing is, the lower it sits. Ice (0.9) sits much lower in the water than wood (0.6).',
  parent:'Your child may think all floating objects float at the same height, for example always half under the water.',
  talk:'Ask: “Does a ship sit higher or lower in the water when it is full of cargo?” (Lower: its average density goes up.)'});

/* ---------- numbers the toy and the story share, so the story always says what the toy shows ----------
   Things in the jug are blocks 10 cm by 10 cm, with a height of 2, 5 or 10 cm (volume 200, 500 or 1000 cm3), or a lumpy stone of the same sizes.
   Densities (g per cm3): wood 0.6, ice 0.9, hard plastic 1.2, lumpy stone 2.5, steel 8 (real steel is about 7.8). The jug starts with 1500 cm3 of water.
   The toy opens on Zara's big wood block (600 g); Stuff 4 and Size 1 is her small stone (500 g, water 1500 -> 1700).
   Mass = density x volume. Floating: the part under the water is density x volume (so wood sits 60% under, ice 90%). Water rise = the volume under the water.
   The crate box is the size of the real crate: 30 x 20 x 20 cm = 12 000 cm3. Its mass can be 3, 6, 9, 15 or 18 kg (density 0.25, 0.5, 0.75, 1.25, 1.5). 6 kg is the real crate. */
var MATS=[{id:'wood',nm:'wood',rho:.6},{id:'ice',nm:'ice',rho:.9},{id:'plastic',nm:'hard plastic',rho:1.2},{id:'stone',nm:'stone',rho:2.5},{id:'steel',nm:'steel',rho:8}];
var VOLS=[200,500,1000],SZN=['Small','Medium','Big'],BM=[3,6,9,15,18],BV=12000;
function dens(m,v){return Math.round(MATS[m].rho*1000)/1000;}
function fd(x){return String(Math.round(x*100)/100);}
function num(n){var s=String(Math.round(n));return Math.abs(n)>=10000?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s;}

/* tiny pictures for the prediction buttons: a jug with a wooden block and a stone in it */
function jugIcon(woodAt,stoneAt){
  var wy=woodAt==='top'?30:64,sy=stoneAt==='top'?36:76,s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  s+='<rect x="16" y="14" width="68" height="76" rx="6" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="4"/><rect x="19" y="42" width="62" height="45" rx="3" fill="#6fb6e8" opacity=".7"/>';
  s+='<rect x="24" y="'+wy+'" width="28" height="22" rx="3" fill="#c98a4f" stroke="#8a5530" stroke-width="2.5"/><path d="M28 '+(wy+8)+' h20 M28 '+(wy+15)+' h20" stroke="#8a5530" stroke-width="2" opacity=".6"/>';
  s+='<ellipse cx="68" cy="'+sy+'" rx="11" ry="8" fill="#9a928a" stroke="#6b6560" stroke-width="2.5"/>';
  return s+'</svg>';
}

NEXT.episode({
  id:'density-float',title:'The Floating Crate',world:'mfe',scene:'river',serial:'The Case of the Ticking Crate',room:'1.4',
  concepts:['dn-density','dn-float'],
  words:['volume','density'],

  /* 1. the story hook: picks up at the floating crate. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The crate rocked on the water like a big square duck. Zara tapped the lid with the long boat pole. Dry! Biscuit stared at the crate as if it had said something rude about her whiskers.'},
    {who:'sami',face:'wow',say:'A stone sinks. A spoon sinks. My shoe sinks! This crate is heavier than all of them, and it floats. Maybe the water likes it. Maybe the water is broken!'},
    {who:'noor',face:'smug',say:'Obviously the crate is made of wood, and wood floats. It is in a book. Next question, please.'},
    {who:'narrator',say:'Just then Mr Gurgle landed on the old boat’s rim. He dropped a pebble in. Plink! It sank at once. Then he dropped a feather. It floated. “Hroo.” That is the closest Mr Gurgle has ever come to doing an experiment.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A tiny pebble sinks, but a crate with a mass of 6 kg floats. So “heavy things sink” cannot be the rule. And “wood floats” is only a guess about what is inside.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'A good detective measures before guessing. We cannot open the crate, but we can test blocks in my measuring jug. Nobody leans over the river, ever. Jug on the flat rock, please!'},
    {who:'sami',face:'worry',say:'But what DECIDES? Which things float and which things sink? And why does the crate sit half in the water, not on top and not at the bottom?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara has a big wooden block (mass 600 g) and a small stone (mass 500 g). She drops them into the jug, one at a time. What happens?',
    c:'dn-float',truth:'wood-floats',
    opts:[
      {k:'wood-sinks',label:'The wood sinks and the stone floats',icon:jugIcon('bottom','top'),m:'dn-heavy-sinks'},
      {k:'wood-floats',label:'The wood floats and the stone sinks',icon:jugIcon('top','bottom')},
      {k:'both-sink',label:'Both of them sink',icon:jugIcon('bottom','bottom'),m:'dn-heavy-sinks'}
    ]
  },
  toyTip:'Press DROP! to drop Zara’s big wood block. Then set Stuff to 4 (the lumpy stone) and Size to 1 (small), and drop that. Then try the rest, and the crate box!',

  /* 3. the toy: a measuring jug (blocks and a lumpy stone) and a crate-sized box in a tank.
     A: choose the stuff (wood, ice, plastic, stone, steel) and the size (200, 500 or 1000 cm3). The block sits on a scale (its mass), is dropped in, floats or sinks
        and the water level moves. The panel shows mass, volume, the rise in the water, the density and the share under the water.
     B: the box is 30 x 20 x 20 cm like the real crate, and you choose how much stuff is inside (3, 6, 9, 15 or 18 kg).
     The physics is a simple model. A floater settles where (part under the water) / (its whole height) = its density, and bobs gently to get there.
     A thing denser than water sinks to the bottom (the water pushes up less than its weight). The water level rises by the volume under the surface. */
  toy:function(api){
    var st=api.state,PI=Math.PI;
    var INK='#17395c',CW='rgba(255,253,246,.95)',GREY='#46647f';
    var JX=130,JW=120,JCX=190,JY0=290,JH=200,SCX=56,SCW=88,SCT=262,START=84,G=420,FLY=.7,VMAX=130,OM=6,ZE=.45;
    var PXV=4.096/120,L0A=1500*PXV;      /* one cm3 of water is this many pixels of height in the jug */
    var BLW=64,BLH=[12.8,32,64],DIMS=['10 × 10 × 2 cm','10 × 10 × 5 cm','10 × 10 × 10 cm'];
    ['happy','wow','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.mode='A';st.mat=0;st.size=2;st.box=1;st.show=false;st.push=false;
    st.ph='idle';st.t=0;st.x=SCX;st.yb=SCT;st.v=0;st.ft=0;st.quiet=0;st.held=false;st.spoke=false;st.pspoke=false;st.hit=false;st.splashed=false;st.settled=false;
    st.drops=[];st.rip=0;st.clock=0;st.cel=0;st.log=[];st.runs=0;st.sawSize=false;st.sawMat=false;st.sawPush=false;

    /* what is being dropped right now */
    function cur(){
      var m,V,kg;
      if(st.mode==='A'){
        m=MATS[st.mat];V=VOLS[st.size];
        return {mode:'A',kind:m.id,nm:m.nm,w:BLW,h:BLH[st.size],rho:dens(st.mat),V:V,mass:Math.round(m.rho*V),Wj:JW,L0:L0A,lumpy:m.id==='stone'};
      }
      kg=BM[st.box];
      return {mode:'B',kind:'crate',nm:'box',w:72,h:48,rho:kg*1000/BV,V:BV,mass:kg*1000,Wj:JW,L0:100,kg:kg,lumpy:false};
    }
    function sOf(P,yb){return clamp((yb-(JY0-P.L0))/(1-P.w/P.Wj),0,P.h);}     /* how many pixels of the block are under the water */
    function resetRun(){
      st.ph='idle';st.t=0;st.x=SCX;st.yb=SCT;st.v=0;st.ft=0;st.quiet=0;st.held=false;st.spoke=false;st.pspoke=false;st.hit=false;st.splashed=false;st.settled=false;st.drops=[];st.rip=0;
    }
    function setMode(m){if(st.mode!==m){st.mode=m;resetRun();}setBtn();}
    api.cleanup=function(){resetRun();};

    var goBtn,modeBtn;
    function setBtn(){if(modeBtn)modeBtn.innerHTML=st.mode==='A'?'📦 Try the crate box':'🧱 Back to the blocks';}
    function go(){resetRun();st.ph='fly';st.t=0;SFX.swish();}

    /* ---------- what the run teaches ---------- */
    function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
    function finishRun(P){
      var prev=null,n,e,fl=P.rho<1,pc=Math.round(Math.min(1,P.rho)*100),msg,d=fd(P.rho),me;
      for(n=st.log.length-1;n>=0;n--){e=st.log[n];prev=e;break;}
      me={mode:P.mode,mat:st.mat,size:st.size,box:st.box,rho:P.rho,mass:P.mass,V:P.V};
      st.log.push(me);
      if(P.mode==='A'){
        if(prev&&prev.mode==='A'&&prev.mat===me.mat&&prev.size===me.size)msg='Same thing, same result: density <b>'+d+'</b>. Change the stuff or the size, then press DROP! again.';
        else if(prev&&prev.mode==='A'&&prev.mat===me.mat){st.sawSize=true;msg=(me.size>prev.size?'A bigger':'A smaller')+' piece: mass <b>'+num(P.mass)+' g</b> (before: '+num(prev.mass)+' g) and volume <b>'+num(P.V)+' cm³</b>. But the density is still <b>'+d+'</b>. Same stuff, same result: it '+(fl?'floats':'sinks')+'.';}
        else if(prev&&prev.mode==='A'&&prev.size===me.size){st.sawMat=true;msg=cap(P.nm)+': mass <b>'+num(P.mass)+' g</b> in <b>'+num(P.V)+' cm³</b>, so the density is <b>'+d+'</b>. '+(fl?'Less':'More')+' than water’s 1: it '+(fl?'floats, '+pc+'% under the water.':'sinks.');}
        else if(fl)msg='The <b>'+P.nm+'</b> floats! Mass <b>'+num(P.mass)+' g</b>, volume <b>'+num(P.V)+' cm³</b>, so the density is '+num(P.mass)+' ÷ '+num(P.V)+' = <b>'+d+'</b>. That is less than water’s 1. <b>'+pc+'%</b> of it is under the water.';
        else msg='The <b>'+P.nm+'</b> sinks! Mass <b>'+num(P.mass)+' g</b>, volume <b>'+num(P.V)+' cm³</b>'+(P.lumpy?' (the water rose by '+num(P.V)+')':'')+', so the density is <b>'+d+'</b>. That is more than water’s 1.';
        if(!(prev&&prev.mode==='A'&&prev.mat===me.mat&&prev.size===me.size)){
          if(st.mat===4)msg+=' Real steel is about 7.8. The toy uses 8 to keep the sums easy.';
          else if(st.mat===2)msg+=' This is one hard kind of plastic. Some other plastics are lighter than water and float.';
        }
      }else{
        if(prev&&prev.mode==='B'&&prev.box!==me.box)msg='More stuff in the same box: the mass is <b>'+P.kg+' kg</b>, the volume is still <b>12 000 cm³</b>, so the density is <b>'+d+'</b>. '+(fl?'It floats, '+pc+'% under the water.':'More than 1: it sinks!');
        else if(fl)msg='The box with <b>'+P.kg+' kg</b> ('+num(P.mass)+' g) in 12 000 cm³: density <b>'+d+'</b>, less than 1. It floats, <b>'+pc+'%</b> under the water.'+(P.kg===6?' This is the real crate!':'');
        else msg='The box with <b>'+P.kg+' kg</b> ('+num(P.mass)+' g) in the same 12 000 cm³: density <b>'+d+'</b>. More than 1, so it sinks. Same size as the crate, but more mass packed in.';
      }
      st.runs++;st.cel=1.2;SFX.ding();
      api.say(msg,'zara');
      api.ran({mode:P.mode,rho:P.rho,floats:fl,mass:P.mass,V:P.V,mat:st.mat,size:st.size,box:st.box,runs:st.runs,sawSize:st.sawSize,sawMat:st.sawMat});
    }
    function finishHold(P){
      var msg;
      st.pspoke=true;st.sawPush=true;st.cel=1;SFX.pop();
      if(P.mode==='A')msg='Pushed all the way under, the water rose by <b>'+num(P.V)+' cm³</b>: the whole volume of the '+P.nm+'. A floating block raises the water only by the part that is under the surface.';
      else msg='Held under, the box pushes aside all <b>12 000 cm³</b> of water. Let go and it pops up again, because the water pushes it up harder than its weight.';
      api.say(msg,'zara');
      api.ran({mode:P.mode,rho:P.rho,floats:P.rho<1,pushed:true,runs:st.runs,sawSize:st.sawSize,sawMat:st.sawMat});
    }
    function settle(P){
      st.ph='done';st.settled=true;st.v=0;
      if(P.rho>=1)st.yb=JY0;else st.yb=(JY0-P.L0)+P.rho*P.h*(1-P.w/P.Wj);
      if(!st.spoke){st.spoke=true;finishRun(P);}
    }

    /* ---------- controls ---------- */
    goBtn=api.button('▶ DROP!',go,'go big');
    modeBtn=api.button('📦 Try the crate box',function(){setMode(st.mode==='A'?'B':'A');SFX.pop();});
    api.stepper('Stuff it is made of',1,5,1,function(v){st.mat=v-1;if(st.mode!=='A')st.mode='A';resetRun();setBtn();SFX.pop();});
    api.stepper('Size',1,3,3,function(v){st.size=v-1;if(st.mode!=='A')st.mode='A';resetRun();setBtn();SFX.pop();});
    api.stepper('Mass in the crate box',1,5,2,function(v){st.box=v-1;if(st.mode!=='B')st.mode='B';resetRun();setBtn();SFX.pop();});
    api.toggle('👇 Push it under',function(on){
      st.push=on;
      if(!on&&st.held){st.held=false;st.settled=false;if(st.ph==='done'){st.ph='fall';st.quiet=0;st.ft=0;}}
      SFX.pop();
    });
    api.toggle('⚖ Compare with water',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(x<112&&y>170&&st.ph!=='fly')go();}});

    /* ---------- time ---------- */
    function splash(){
      var i,P=cur(),ys=JY0-P.L0;
      st.splashed=true;SFX.pop();st.rip=.9;
      for(i=0;i<9;i++)st.drops.push({x:JCX+(i-4)*5,y:ys,vx:(i-4)*11,vy:-90-(i%3)*30,life:.7});
    }
    function step(P,h){
      var s=sOf(P,st.yb),f=s/P.h,a,c,tgt,s2;
      if(st.push&&P.rho<1&&s>0){
        tgt=(JY0-P.L0)+P.h*(1-P.w/P.Wj)+6;
        if(st.yb<tgt-.3){st.yb=Math.min(tgt,st.yb+130*h);st.v=0;st.held=false;return;}
        st.yb=tgt;st.v=0;st.held=true;return;
      }
      st.held=false;
      if(P.rho<1&&s>0){   /* a floater in the water bobs gently to the depth where (part under water) / (height) = its density */
        a=-OM*OM*(st.yb-((JY0-P.L0)+P.rho*P.h*(1-P.w/P.Wj)))-2*ZE*OM*st.v;c=0;
      }else{
        a=G*(P.rho-f)/P.rho;c=P.rho<1?0:3*f;
        if(s<=0&&st.v>VMAX)st.v=VMAX;
      }
      st.v+=(a-c*st.v)*h;st.yb+=st.v*h;
      if(st.yb>=JY0){if(st.v>45&&!st.hit){st.hit=true;SFX.thud();}st.yb=JY0;st.v=0;}
      s2=sOf(P,st.yb);
      if(!st.splashed&&s<=0&&s2>0)splash();
    }
    function settleCheck(P,dt){
      var s,near;
      if(st.push&&st.held){if(!st.pspoke)finishHold(P);st.ph='done';st.settled=true;return;}
      if(st.ph==='done')return;
      st.ft+=dt;
      s=sOf(P,st.yb);
      if(P.rho<1)near=Math.abs(st.v)<6&&Math.abs(s-P.rho*P.h)<.9;
      else near=st.yb>=JY0-.01;
      st.quiet=near?st.quiet+dt:0;
      if(st.quiet>=.4||st.ft>6)settle(P);
    }
    api.onTick(function(dt){
      var P=cur(),p,e,n,i,h,d;
      dt=clamp(dt,.001,.05);st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.rip>0)st.rip-=dt;
      if(st.ph==='idle'){st.x=SCX;st.yb=SCT;}
      else if(st.ph==='fly'){
        st.t+=dt;p=Math.min(1,st.t/FLY);e=p<.5?2*p*p:1-2*(1-p)*(1-p);
        st.x=SCX+(JCX-SCX)*e;st.yb=SCT+(START-SCT)*e-Math.sin(PI*p)*26;
        if(p>=1){st.ph='fall';st.x=JCX;st.yb=START;st.v=0;st.ft=0;st.quiet=0;st.splashed=false;st.hit=false;}
      }else{
        n=Math.max(1,Math.ceil(dt/.0125));h=dt/n;
        for(i=0;i<n;i++)step(P,h);
        settleCheck(P,dt);
      }
      for(i=st.drops.length-1;i>=0;i--){d=st.drops[i];d.life-=dt;d.vy+=420*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.life<=0)st.drops.splice(i,1);}
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function outlined(s,x,y,col,size,al){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'left';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,x,y);
      ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.textAlign='left';
    }
    /* the thing that is dropped: a block of wood, ice, plastic, steel, a lumpy stone, or the crate */
    function drawThing(P,x,yb){
      var w=P.w,h=P.h,x0=x-w/2,y0=yb-h,n,i,pts,k;
      if(P.kind==='stone'){
        pts=[[-.5,.12],[-.44,-.36],[-.2,-.5],[.18,-.46],[.46,-.3],[.5,.14],[.4,.5],[-.02,.5],[-.36,.46]];
        ctx.beginPath();
        for(k=0;k<pts.length;k++){var px=x+pts[k][0]*w,py=yb-h/2+pts[k][1]*h;if(k)ctx.lineTo(px,py);else ctx.moveTo(px,py);}
        ctx.closePath();ctx.fillStyle='#9a928a';ctx.fill();ctx.strokeStyle='#6b6560';ctx.lineWidth=2.5;ctx.lineJoin='round';ctx.stroke();
        circ(x-12,yb-h*.6,Math.min(4,h*.12),'#7d746c');circ(x+14,yb-h*.4,Math.min(3,h*.1),'#7d746c');circ(x+2,yb-h*.8,Math.min(3,h*.09),'#b3aca4');
        return;
      }
      rr2(x0,y0,w,h,Math.min(5,h/3));
      if(P.kind==='wood'){
        ctx.fillStyle='#c98a4f';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=2.5;ctx.stroke();
        n=h>40?3:(h>20?2:1);for(i=1;i<=n;i++)line2(x0+6,y0+i*h/(n+1),x0+w-6,y0+i*h/(n+1)+ (i%2?2:-2),'rgba(138,85,48,.55)',2);
      }else if(P.kind==='ice'){
        ctx.fillStyle='rgba(207,233,246,.95)';ctx.fill();ctx.strokeStyle='#8fb8d0';ctx.lineWidth=2.5;ctx.stroke();
        line2(x0+8,y0+h-4,x0+8+Math.min(20,h*.5),y0+4,'rgba(255,255,255,.9)',3);line2(x0+18,y0+h-4,x0+18+Math.min(12,h*.3),y0+Math.max(4,h*.3),'rgba(255,255,255,.7)',2);
      }else if(P.kind==='plastic'){
        ctx.fillStyle='#f0625a';ctx.fill();ctx.strokeStyle='#b53a32';ctx.lineWidth=2.5;ctx.stroke();
        line2(x0+6,y0+4,x0+w-6,y0+4,'rgba(255,255,255,.55)',3);
        if(h>30){circ(x-14,y0+h*.55,5,'#d9453d');circ(x+14,y0+h*.55,5,'#d9453d');}
      }else if(P.kind==='steel'){
        ctx.fillStyle='#b9c3cc';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2.5;ctx.stroke();
        line2(x0+6,y0+4,x0+w-6,y0+4,'rgba(255,255,255,.7)',3);
        if(h>20){circ(x0+9,y0+h/2,3,'#6b7480');circ(x0+w-9,y0+h/2,3,'#6b7480');}
      }else{
        ctx.fillStyle='#c98a4f';ctx.fill();ctx.strokeStyle='#6b4a2a';ctx.lineWidth=3;ctx.stroke();
        for(i=1;i<3;i++)line2(x0,y0+i*h/3,x0+w,y0+i*h/3,'rgba(107,74,42,.55)',2);
        line2(x0+3,y0+3,x0+w-3,yb-3,'rgba(107,74,42,.4)',2);
        rr2(x-22,y0+h/2-11,44,22,4);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=1.5;ctx.stroke();
        txt(P.kg+' kg',x,y0+h/2+6,17,'#7a2a1a','center');
      }
    }
    function drawScale(P){
      var x0=SCX-SCW/2,disp=P.mode==='A'?num(P.mass)+' g':P.kg+' kg';
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(SCX+3,300,SCW/2+4,6,0,0,PI*2);ctx.fill();
      rr2(x0+4,SCT+8,SCW-8,30,7);ctx.fillStyle='#6b7480';ctx.fill();
      rr2(x0,SCT,SCW,9,4);ctx.fillStyle='#aab4bd';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
      rr2(x0+10,SCT+13,SCW-20,22,4);ctx.fillStyle='#e6f3dc';ctx.fill();
      txt(disp,SCX,SCT+31,18,'#2a4a2a','center');
    }
    function drawVessel(P,lvl,front){
      var top=JY0-JH,A=P.mode==='A',n,y;
      if(!front){
        ctx.fillStyle=A?'rgba(228,243,251,.6)':'rgba(70,84,98,.4)';ctx.fillRect(JX,top,JW,JH);
        ctx.fillStyle=A?'rgba(111,182,232,.62)':'rgba(70,140,196,.72)';ctx.fillRect(JX,lvl,JW,JY0-lvl);
        line2(JX,lvl,JX+JW,lvl,'rgba(255,255,255,.9)',3);
        return;
      }
      ctx.fillStyle='rgba(111,182,232,.3)';ctx.fillRect(JX,lvl,JW,JY0-lvl);
      ctx.fillStyle=A?'rgba(150,196,222,.95)':'#3d4750';
      rr2(JX-7,top-4,7,JH+12,3);ctx.fill();rr2(JX+JW,top-4,7,JH+12,3);ctx.fill();rr2(JX-7,JY0,JW+14,8,3);ctx.fill();
      if(!A){ctx.fillStyle='#2b343b';rr2(JX-10,top-8,13,8,3);ctx.fill();rr2(JX+JW-3,top-8,13,8,3);ctx.fill();}
      if(A){
        for(n=1;n<=11;n++){y=JY0-n*500*PXV;line2(JX,y,JX+(n%2?10:18),y,'rgba(23,57,92,.55)',2);}
        line2(JX,JY0-L0A,JX+JW,JY0-L0A,'rgba(23,57,92,.5)',2,[5,5]);
      }
    }

    /* ---------- the panel on the right ---------- */
    function view(P){
      var v={rows:[],mid:'idle',verdict:'',title:'',sub:''},shown=(st.ph==='done')||(st.push&&st.held&&P.rho<1),mov=(st.ph==='fall'&&!shown);
      var frac=(st.push&&st.held&&P.rho<1)?1:Math.min(1,P.rho),A=P.mode==='A',pc=Math.round(frac*100);
      v.title=A?SZN[st.size]+' '+P.nm:(P.kg===6?'The real crate!':'Test box');
      v.sub=A?(P.lumpy?'no ruler: use water':DIMS[st.size]):'30 × 20 × 20 cm';
      v.rows.push(['Mass',A?num(P.mass)+' g':P.kg+' kg']);
      v.rows.push(['Volume',(P.lumpy&&!(shown&&frac===1))?(mov?'…':'?'):num(P.V)+' cm³']);
      if(A)v.rows.push(['Water rose',shown?num(frac*P.V)+' cm³':(mov?'…':'–')]);
      v.rows.push(['Density',shown?fd(P.rho)+' g/cm³':(mov?'…':'?')]);
      v.rows.push(['Under water',shown?pc+'%':(mov?'…':'–')]);
      if(shown){v.mid=st.show?'bars':'formula';v.verdict=P.rho<1?'FLOATS':'SINKS';}
      else v.mid=mov?'splash':'idle';
      return v;
    }
    function bar(x,y,len,fill,s){
      rr2(x,y,Math.max(8,len),22,5);ctx.fillStyle=fill;ctx.fill();
      txt(s,x+6,y+17,17,INK,'left');
    }
    function drawPanel(P){
      var v=view(P),A=P.mode==='A',PX=312,PW=202,n,y,wm,bm,mx,L=PW-20,fl=P.rho<1;
      panel(PX,14,PW,290,'rgba(255,253,246,.96)','#cfae86');
      txt(v.title,PX+PW/2,40,v.title.length>15?18:20,'#7a4a12','center');
      txt(v.sub,PX+PW/2,60,17,GREY,'center');
      for(n=0;n<v.rows.length;n++){
        y=88+n*26;
        txt(v.rows[n][0],PX+10,y,17,GREY,'left');
        txt(v.rows[n][1],PX+PW-10,y,19,INK,'right');
      }
      if(v.mid==='formula'){
        txt(num(P.mass)+' ÷ '+num(P.V)+' = '+fd(P.rho),PX+PW/2,224,20,INK,'center');
        txt(fd(P.rho)+(fl?' is less than 1':' is more than 1'),PX+PW/2,248,17,GREY,'center');
      }else if(v.mid==='bars'){
        wm=P.V;bm=P.mass;mx=Math.max(wm,bm);
        bar(PX+10,204,L*bm/mx,'#f6d36e',(A?'Block ':'Box ')+(A?num(bm)+' g':P.kg+' kg'));
        bar(PX+10,230,L*wm/mx,'#a9d8f5','Same water '+(A?num(wm)+' g':'12 kg'));
      }else if(v.mid==='splash'){
        txt('Splash!',PX+PW/2,232,20,'#2f6fb8','center');
      }else{
        txt('Will it float?',PX+PW/2,232,20,'#2f6fb8','center');
      }
      if(v.verdict)chip(v.verdict,PX+PW/2,284,'center',fl?'#dff3e3':'#fde3d8',fl?'#1f6f3a':'#a2371f',22);
    }

    /* ---------- the whole picture ---------- */
    api.onDraw(function(){
      var P=cur(),A=P.mode==='A',s=(st.ph==='fall'||st.ph==='done')?sOf(P,st.yb):0,lvl,g,n,face,sp,i,d,tg,rise;
      /* roof, sky, floor */
      g=ctx.createLinearGradient(0,0,0,250);g.addColorStop(0,'#bfe0f5');g.addColorStop(1,'#eaf4ff');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,250);
      cloud(((st.clock*6+60)%620)-70,70,1.1);cloud(((st.clock*4+300)%620)-70,150,.8);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,250,520,90);ctx.fillStyle='#c4764a';ctx.fillRect(0,250,520,5);
      ctx.fillStyle='rgba(120,70,30,.2)';ctx.fillRect(130,256,2,84);ctx.fillRect(260,256,2,84);ctx.fillRect(390,256,2,84);
      /* water level (it moves when something is in it) */
      rise=P.w*s/P.Wj;lvl=JY0-(P.L0+rise);
      drawScale(P);
      if(st.ph==='idle'||st.ph==='fly')drawThing(P,st.x,st.yb);
      drawVessel(P,lvl,false);
      if(st.ph==='fall'||st.ph==='done'){
        if(st.push&&st.held&&P.rho<1){rr2(JCX-4,56,8,Math.max(8,st.yb-P.h-56),3);ctx.fillStyle='#a8683a';ctx.fill();circ(JCX,54,12,'#f2c9a0','#c98a4f',2);}
        drawThing(P,st.x,st.yb);
      }
      drawVessel(P,lvl,true);
      /* ripples and drops */
      if(st.rip>0){
        ctx.strokeStyle='rgba(255,255,255,'+Math.min(.9,st.rip)+')';ctx.lineWidth=2.5;
        ctx.beginPath();ctx.ellipse(JCX,JY0-P.L0,10+(0.9-st.rip)*60,3+(0.9-st.rip)*5,0,0,PI*2);ctx.stroke();
      }
      for(i=0;i<st.drops.length;i++){d=st.drops[i];circ(d.x,d.y,3,'rgba(190,225,250,'+Math.min(1,d.life*2)+')');}
      /* the number on the jug: how much water is in it (cm3) */
      if(A){
        tg=Math.round((P.L0+rise)/PXV/10)*10;
        outlined(String(tg),JX+JW+9,lvl+6,'#1f5fa6',18,'left');
        txt('water',JX+JW+10,JY0-JH-10,17,GREY,'left');txt('(cm³)',JX+JW+10,JY0-JH+8,17,GREY,'left');
      }else{
        outlined('test tank',JX-12,JY0-JH+8,'#3d4750',17,'right');
      }
      drawPanel(P);
      /* titles and hints */
      chip(A?'Float or sink?':'The crate box',6,30,'left',CW,INK,20);
      chip(st.ph==='idle'?'Press DROP!':(st.ph==='done'?'DROP! to try again':'Watch the water'),6,330,'left',CW,INK,17);
      face=st.cel>0?'cheer':(st.ph==='fall'?'wow':'happy');
      sp=spr('biscuit',face);if(sp)ctx.drawImage(sp,270,294-(st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0),46,46);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred;
      var head=p==='wood-floats'?'You guessed the wood floats and the stone sinks. Right!':(p==='wood-sinks'?'You guessed the wood sinks and the stone floats. Not this time!':'You guessed that both sink. Not this time!');
      return head+' In the toy, the big wood block (mass <b>600 g</b>) floated, and the small stone (mass <b>500 g</b>) sank.';}},
    {who:'noor',face:'think',say:'But the wood has MORE {{mass}} than the stone, and it floats! So heavy things do not always sink. Then what DOES decide?'},
    {who:'zara',face:'cheer',say:'The space something takes up is its {{volume}}, in cubic centimetres (cm³). A sugar cube is about 1 cm³. A lumpy stone has no flat sides, so drop it in water: the rise is its volume. In the toy, the water went from 1500 to 1700: 200 cm³.'},
    {who:'zara',face:'smug',say:'Now the secret: {{density}}. It is the mass packed into each cm³. Density = mass ÷ volume. Wood: 600 ÷ 1000 = <b>0.6</b> grams in every cm³. Stone: 500 ÷ 200 = <b>2.5</b> grams in every cm³.'},
    {who:'sami',face:'cheer',say:'Dense, like a rush-hour bus! Lots of people packed into a small space. And a half-empty bus is not dense at all!'},
    {who:'zara',face:'happy',say:'Exactly! Water is 1 gram in every cm³: a jug with 1000 cm³ of water has a mass of 1000 g. Density <b>less than 1</b> floats. Density <b>more than 1</b> sinks. Mass alone does not decide.'},
    {who:'zara',face:'think',say:'Look at the toy. Wood (0.6) sat <b>60%</b> under the water. Ice (0.9) sat <b>90%</b> under. Density as a percent is the part under the water. The denser the floater, the lower it sits.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Now our crate. Mass 6 kg = 6000 g. Volume 30 × 20 × 20 = 12 000 cm³. Density 6000 ÷ 12 000 = <b>0.5</b>: half under, like the toy’s box. Lighter for its size than solid wood (0.6)! What is inside? Mostly air, or something very light? Hmm!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'Why does the water go UP when something sinks into it?',a:'Two things cannot be in the same place at once. The stone shoves the water out of its way, and the water can only go up. The rise equals the stone’s volume. The story goes that a Greek called Archimedes noticed this in his bath long ago. He shouted “Eureka!”, which means “I have found it!”.'},
    {q:'Why does a giant steel ship float when a steel nail sinks?',a:'A ship is not a solid lump of steel. It is a hollow shape: thin steel walls around a huge space of air. Density counts the WHOLE volume, air included, so the ship’s average density is less than 1. Make a big hole and water replaces the air: the ship sinks.'},
    {q:'Why does the crate sit exactly half under the water?',a:'Water pushes up on a floating thing. Scientists call this push upthrust, and it is as big as the weight of the water the thing shoves aside. The crate has a {{mass}} of 6 kg and a {{weight}} of 60 N. Half of it, 6000 cm³, shoves aside 6000 cm³ of water, which weighs 60 N too. Up 60 N, down 60 N: the forces are {{balanced}}.'},
    {q:'Does a bigger block of the same stuff float differently?',a:'No! A block twice as big has twice the mass AND twice the volume, so mass ÷ volume stays the same. A giant log and a tiny splinter of the same wood both float, both 60% under the water. Size changes mass and volume, not density. Try sizes 1, 2 and 3 in the toy!'}
  ],

  /* 5b. faded worked examples (optional): watch one, help with one, then solve one alone. Nothing here is recorded */
  worked:{intro:'Watch me work out a density. Then you help me with one. Then you do one on your own!',
    q:'A lump of modelling clay has a mass of 200 g and a volume of 100 cm³. What is its {{density}}?',
    steps:['Density = mass ÷ volume.','Mass = 200 g. Volume = 100 cm³.','200 ÷ 100 = 2.','The density is 2 g in every cm³. That is more than 1, so the clay sinks.'],
    a:'Density = mass ÷ volume = 200 ÷ 100 = 2 g per cm³.'},
  fade:[
    {q:'A pebble has a mass of 500 g and a volume of 200 cm³. What is its density?',
      steps:['Density = mass ÷ volume.','Mass = 500 g. Volume = 200 cm³.','500 ÷ 200 = 2.5.','The density is 2.5 g in every cm³. More than 1, so it sinks.'],blank:2,
      ask:{type:'num',c:'dn-density',q:'Work out the missing step: 500 ÷ 200.',a:2.5,unit:'g per cm³',min:0,max:10,step:.5,
        hint:'How many 200s fit into 500? Two make 400, and 100 is left over. 100 is half of 200.',why:'Two and a half 200s make 500, so 500 ÷ 200 = 2.5. The pebble packs 2.5 g into every cm³.'}},
    {q:'A block of pine wood has a mass of 150 g and a volume of 300 cm³. What is its density?',
      steps:['Density = mass ÷ volume.','150 ÷ 300 = 0.5, because 150 is half of 300.','The density is 0.5 g in every cm³. Less than 1, so it floats.'],
      ask:{type:'num',c:'dn-density',q:'What is the pine block’s density, in g per cm³?',a:.5,unit:'g per cm³',min:0,max:3,step:.1,wrong:{'2':'dn-flip'},
        hint:'Density = mass ÷ volume. Is 150 more or less than 300? Then the answer is more or less than 1.',why:'150 ÷ 300 = 0.5 g in every cm³. That is less than 1, so the pine floats, half under the water like the crate.'}}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'dn-density',uses:['density'],q:'How much mass is packed into each cm³ of something is called its ___.',
      bank:[{t:'weight',m:'dn-density-weight'},'density',{t:'volume'}],a:'density',
      why:'Density is mass ÷ volume: how much mass is packed into each cm³. Volume is the space itself, and weight is the pull of gravity on the thing.'},
    {c:'dn-density',uses:['volume'],q:'Two lumps sink in two jugs of water. Lump P is small and heavy: mass 800 g, volume 100 cm³. Lump Q is big and light: mass 300 g, volume 250 cm³. Where does the water rise more?',
      opts:[{t:'In the jug with lump P, because it is the heavier one',m:'dn-rise-heavier'},'The same in both jugs, because both lumps sink','In the jug with lump Q: it takes up more space'],a:2,
      why:'The water rises by the volume of the lump, not by its mass. Q takes up 250 cm³ and P only 100 cm³, so Q pushes the water up more. Both sink: P has a density of 8 and Q has 1.2.'},
    {type:'teach',c:'dn-float',uses:['density'],q:'(Biscuit asks: “Mrrow? The crate has a mass of 6 kg and floats. My tin toy fish has a mass of 20 g and sinks. How?”) What do you teach her?',
      opts:[{t:'Anything made of metal sinks and the rest floats',m:'dn-metal-sinks'},{t:'Big things float, because they hold more air',m:'dn-size-decides'},'Things float if they are less dense than water'],a:2,
      why:'The crate packs less mass into each cm³ than water does (0.5 against 1), so it floats. The tin fish packs in more, so it sinks. It is not about size, and not only about metal: a steel ship floats too.'},
    {type:'num',hard:true,c:'dn-density',uses:['density','volume'],q:'The lumpy stone has a mass of 600 g. When it sinks, the water in the jug rises from 1000 to 1300 cm³. What is its density, in g per cm³?',
      a:2,unit:'g per cm³',min:0,max:6,step:.5,wrong:{'0.5':'dn-flip'},
      why:'The volume is the rise: 1300 − 1000 = 300 cm³. Density = 600 ÷ 300 = 2 g in every cm³. (An answer of 0.5 comes from dividing the wrong way round. The stone sinks, so its density must be more than 1.)'},
    {type:'num',hard:true,c:'dn-float',uses:['density'],q:'Noor’s carved wooden duck has a density of 0.7 g per cm³. It floats. What percent of the duck is under the water?',
      a:70,unit:'% under the water',min:0,max:100,step:5,wrong:{'50':'dn-float-same-height'},
      why:'In water, the part under the surface, as a percent, is the density times 100. So 0.7 means 70% under and 30% sticking out. Not every floater sits half in: the crate (0.5) does, but this denser duck sits lower.'},
    {c:'dn-float',q:'A giant steel ship floats, but a steel nail sinks. What is the best reason?',
      opts:[{t:'Ship steel is a lighter kind of steel than the nail’s',m:'dn-ship-lighter'},'Steel plus the air inside is less dense than water',{t:'Anything very big and wide floats, however heavy',m:'dn-size-decides'}],a:1,
      why:'Density counts the whole shape, air inside included. A ship has a huge volume of air, so its average density is less than 1 and it floats. The steel is the same steel as in the nail, and the ship is very heavy.'},
    /* transfer: the same idea in a new, everyday place ("New situation!") */
    {c:'dn-float',transfer:true,uses:['density'],q:'At the swimming pool, a lifeguard’s float has a mass of 400 g and a volume of 2000 cm³. Will it float or sink, and why?',
      opts:['Float: its density is 0.2, less than water',{t:'Sink: 400 g is much too heavy for anything to float',m:'dn-heavy-sinks'},{t:'Sink: its density is 5, more than water',m:'dn-flip'}],a:0,
      hint:'Work out its density: mass ÷ volume. Then compare it with water, which is 1.',
      why:'Density = mass ÷ volume = 400 ÷ 2000 = 0.2 g in every cm³. That is much less than water’s 1, so it floats high. Dividing the wrong way round gives 5.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {type:'num',c:'dn-density',q:'A painted toy brick has a mass of 450 g and a volume of 150 cm³. What is its density, in g per cm³?',
      a:3,unit:'g per cm³',min:0,max:10,step:0.5,
      why:'Density = mass ÷ volume = 450 ÷ 150 = 3 g in every cm³.'},
    {type:'num',c:'dn-density',q:'A toy frog sinks in a jug. The water level rises from 500 to 650 cm³. What is the volume of the frog?',
      a:150,unit:'cm³',min:0,max:800,step:10,
      why:'The water rises by the volume of the frog: 650 − 500 = 150 cm³.'},
    {c:'dn-float',q:'Two blocks have the same size and shape. Block A has a density of 0.3 g per cm³. Block B has 0.8 g per cm³. Both float. Which one sits lower in the water?',
      opts:['Block A, as it is the less dense one',{t:'Both the same: half under the water',m:'dn-float-same-height'},'Block B, as it is the denser block'],a:2,
      why:'The denser a floating thing is, the lower it sits. B is 80% under the water and A only 30%.'},
    {c:'dn-float',q:'A long wooden plank floats. Zara saws a small piece off it and drops the piece in water. What happens?',
      opts:[{t:'It sinks, as small things cannot float',m:'dn-size-decides'},'It floats, as its density has not changed',{t:'It floats higher, as it is much lighter',m:'dn-heavy-sinks'}],a:1,
      why:'The small piece has less mass and less volume, so its density is the same. It floats just as the plank did.'},
  ],

  /* extra questions used later as spaced warm-ups. They test only EARLIER chapters of World 1 (mass and weight, forces, acceleration)
     and use other objects than this chapter, so they make sense without the toy */
  recall:[
    {c:'mw-mass',uses:['mass','weight','gravity'],q:'An astronaut has a mass of 70 kg on Earth. She walks on the Moon, where gravity is weaker. What happens to her mass and her weight there?',
      opts:['Her mass stays 70 kg, but her weight gets smaller',{t:'Both get smaller, because she feels lighter there',m:'mw-mass-changes'},{t:'Both stay the same, because she is the same person',m:'mw-weight-same'}],a:0,
      why:'Mass is how much stuff she is made of. Nothing was taken away, so it stays 70 kg. Weight is the pull of gravity, and the Moon pulls less, so her weight gets smaller.'},
    {type:'num',c:'mw-weight',uses:['mass','weight','newton'],q:'Khala Zara hangs a sack of lentils on her spring balance, on Earth. It reads 80 N. What is the mass of the sack, in kilograms?',
      a:8,unit:'kg',min:0,max:100,step:1,wrong:{'80':'mw-copy-number'},
      why:'On Earth, gravity pulls about 10 N on every kilogram. So 80 N is 8 kg. The newtons and the kilograms are not the same number: weight is a pull, and mass is how much stuff there is.'},
    {c:'fo-resultant',uses:['force','newton','resultant-force'],q:'In a tug of war, the red team is heavier than the blue team. Both teams pull with exactly 500 N. What happens to the rope?',
      opts:['It does not move: the two pulls are equal and cancel out',{t:'It slides towards red, because the red team is heavier',m:'fo-heavier-drifts'},{t:'It is pulled with 1000 N, because both pulls add together',m:'fo-add-opposite'}],a:0,
      why:'The two pulls are equal and opposite. The resultant force is 500 − 500 = 0 N, so the rope stays put. It does not matter which team is heavier. Pulls in opposite directions fight each other, so you take them away.'},
    {type:'num',c:'ac-accel',uses:['acceleration'],q:'A tram starts from rest and speeds up steadily. Its speed is 3 m/s after 1 second, 6 m/s after 2 seconds and 9 m/s after 3 seconds. How much does its speed grow every second?',
      a:3,unit:'m/s each second',min:0,max:12,step:1,wrong:{'9':'ac-first-sec'},
      why:'The speed grows by 3 m/s every second, so the acceleration is 3 m/s². The 9 is only the speed after 3 seconds. It is not the acceleration.'}
  ],

  gadget:{id:'jug',name:'Measuring Jug',line:'Back home, Khala Zara hangs a measuring jug on the wall, with one pebble resting in the water. “Never guess whether something floats,” she says. “Measure its density. Mr Gurgle will still argue. But he is a pigeon.”'},

  /* the cliffhanger: leads into chapter 7 (the crate in the mud) */
  next:{
    beats:[
      {who:'narrator',say:'Zara hooked the crate with the boat pole and steered it to the low bank. Nobody leaned over the water. Then she lifted it out herself, knees bent, back straight. “Heavy things are lifted like this,” she said.'},
      {who:'zara',face:'happy',holds:{zara:'mug'},say:'Wet outside, dry inside, I hope. It can dry on the bank for an hour. Then Bilal Bhai will take it to the bazaar, so we can check the lid. What could possibly go wrong?'},
      {who:'bilal',face:'happy',scene:'bazaar',say:'Hop on, everybody! My rickshaw has room. The yard behind my stand is soft after the rain, so mind your step.'},
      {who:'narrator',say:'Sami set the crate down in the yard, on its four little wooden feet. Squelch. Slowly, the crate sank into the mud, until it stood in four deep holes.'},
      {who:'narrator',say:'Sami stepped next to it in his shoes: only shallow prints. Biscuit, who had hopped into the rickshaw too, trotted past: tiny prints.'},
      {who:'sami',face:'wow',say:'The crate is MUCH lighter than me. Why does it sink in and I do not?'}
    ],
    teaser:'Next: the crate in the mud…'
  }
});
})();
