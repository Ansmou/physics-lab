/* Physics Lab: chapter 2 of "The Case of the Dancing Compass", "The Lamp That Would Not Light" (circuits, current, switches).
   World 4 "Sparks & Magnets", room 4.2. Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'circuit',w:'circuit',say:'SUR-kit',room:'4.2',mean:'A complete loop that current can go all the way round: a battery, wires and parts like a lamp, joined end to end. If there is a gap, the current stops.',ex:'Mr Gurgle’s lamp has a circuit: the battery, the switch, the bulb and the wire make one loop.',root:'From the Latin "circuitus", which means "a going round". A circle is a close cousin: both go round and come back to the start.',ur:'برقی دائرہ',formal:'A circuit is a complete conducting path around which an electric current can flow. A simple circuit has a source of energy (a cell or battery), conducting wires, and a component such as a lamp. A gap anywhere in the loop, for example an open switch, stops the current in the whole circuit.'});
PL.word({id:'current',w:'current',say:'KUR-ent',room:'4.2',mean:'The flow of electric charge round a circuit. In a metal wire, the charges that move are tiny electrons.',ex:'The current in the night lamp is 0.3 amperes.',root:'From the Latin "currere", which means "to run". A current of water runs along a river, and an electric current runs round a circuit.',ur:'برقی رو',formal:'Electric current is a flow of electric charge round a circuit. In a metal it is carried by electrons. It is measured in amperes (A) with an ammeter. In a simple circuit with no branches, the current is the same at every point, because charge is not used up.'});
PL.word({id:'ampere',w:'ampere',say:'AM-pair',room:'4.2',mean:'The unit for measuring electric current. We write it A. People often say “amp” for short. A small lamp may take less than 1 A.',ex:'The night lamp takes 0.3 amperes.',root:'Named after André-Marie Ampère, a French scientist who studied electricity about 200 years ago.',ur:'ایمپیئر',formal:'The ampere (symbol A) is the unit of electric current. Current is measured with an ammeter placed in the circuit. Small currents are often given in milliamperes (mA): 1000 mA = 1 A.'});
PL.word({id:'battery',w:'battery',say:'BAT-uh-ree',room:'4.2',mean:'A part that gives energy to the charges in a circuit and pushes them round the loop. A torch battery is one cell or several cells joined together.',ex:'The night lamp runs on one small battery.',root:'From the old French "batre", which means "to hit". A "battery" first meant a row of cannons. Later the name was used for electrical cells joined in a row.',ur:'بیٹری',formal:'A battery is made of one or more electrical cells. It transfers chemical energy to the charges in a circuit and pushes them round. It does not store up electrons: the electrons are already in the wires. A battery goes flat when its store of chemical energy is used up.'});
PL.word({id:'switch',w:'switch',say:'SWICH',room:'4.2',mean:'A part that opens or closes a circuit. ON means closed: the loop is joined and current flows. OFF means open: there is a gap and the current stops.',ex:'Sami flipped the switch and the lamp went out.',ur:'سوئچ',formal:'A switch opens or closes a circuit. A closed switch completes the circuit, so current can flow. An open switch makes a gap in the circuit, so no current flows.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ec-loop',name:'A circuit is a complete loop',world:'elec',room:'4.2',
  sum:'A circuit is a complete loop of conducting wire joined to a battery. Current can only go round if the loop is complete. A gap, an open switch or an insulator in the loop stops the current. Metals are conductors, so they can join a gap. Rubber, plastic and dry wood are insulators, so they cannot. A closed switch joins the loop. An open switch makes a gap.',
  dinner:'A torch has a battery, a bulb and a switch. When you switch the torch OFF, is its circuit open or closed? Why does the bulb go out? (Open: the switch makes a gap, so no current can go round.)',
  home:'With a grown-up, take a small torch that uses ordinary batteries. Switch it on and off. Then slide a strip of paper between a battery and the metal contact it touches: does the torch go dark? Swap the paper for a strip of kitchen foil: it glows again. Only ever use small batteries, never a wall socket.'});
NEXT.concept({id:'ec-current',name:'Current: charge flowing, in amperes',world:'elec',room:'4.2',
  sum:'Electric current is a flow of electric charge. In a metal wire the charges that move are electrons, which are already in the wire. The battery gives them energy and pushes them round the loop. We measure current in amperes (A). In a simple loop the current is the same everywhere, so the lamp does not use it up. The lamp changes the energy the electrons carry into light and heat.',
  dinner:'In a simple circuit, a meter before the lamp reads 2 A. What does a meter after the lamp read? If the lamp does not use up the current, what does it change? (2 A again. The lamp changes the energy that the electrons carry into light and heat.)',
  home:'With a grown-up, turn the pedal of a bicycle (with its wheel in the air) by hand. The whole chain moves together, at the same speed everywhere, and none of it is used up. The chain is like the electrons in a circuit. Now imagine one link missing: that is a gap, so the wheel cannot turn.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ec-any-bridge',c:'ec-loop',
  kid:'Lots of people think anything that touches both ends of a gap will light the lamp. But only a conductor, like metal, lets current through. A rubber band, a plastic spoon or a dry wooden stick is an insulator, so the loop is still broken.',
  parent:'Your child may think any object can complete a circuit, as long as it touches both ends of the gap.',
  talk:'Ask: “Could I fill the gap with a rubber band, a coin or a pencil eraser? Which of them are metal?” Then test it with a grown-up and a small torch.'});
NEXT.misc({id:'ec-one-wire',c:'ec-loop',
  kid:'Lots of people think one wire from the battery to the bulb is enough, because the battery sends electricity down it. But the electrons need a way all the way ROUND and back to the battery. One wire is only half a loop.',
  parent:'Your child may think a single wire from a battery to a bulb is enough to light the bulb.',
  talk:'Ask: “Why does a torch bulb touch the battery circuit in two places? Could a bicycle chain turn a wheel if it was a straight piece, not a loop?”'});
NEXT.misc({id:'ec-tiny-gap',c:'ec-loop',
  kid:'Lots of people think a tiny gap does not matter, because the current can hop across. But even a gap as thin as a hair is air, and air stops the current from a small battery. The loop has to be joined all the way round.',
  parent:'Your child may think a very small gap in a circuit still lets some current across.',
  talk:'Ask: “If a bridge has a tiny gap, can a car cross?” Then ask why a crackling spark can jump through air but a little battery cannot. (A spark needs a much bigger push.)'});
NEXT.misc({id:'ec-open-door',c:'ec-loop',
  kid:'Lots of people think an OPEN switch lets current through, like an open door. But in a circuit it is the other way round! An open switch is a gap, so the current stops. A CLOSED switch joins the loop, so the current flows.',
  parent:'Your child may think an open switch lets the current through, and a closed switch stops it.',
  talk:'Ask: “When a drawbridge is open, can a car cross the river?” An open switch works the same way: it makes a gap that nothing can cross.'});
NEXT.misc({id:'ec-leak',c:'ec-loop',
  kid:'Lots of people think the electrons leak out of the wire at a gap, like water from a broken pipe. But the electrons stay in the wire. They just cannot get across the gap, so they stop moving and the lamp goes dark.',
  parent:'Your child may think the electrons spill out of a broken wire, like water from a cracked pipe.',
  talk:'Ask: “When a bicycle chain breaks, do the links vanish, or does the chain just stop turning the wheel?” A cut wire is the same: the electrons stay put and stop moving.'});
NEXT.misc({id:'ec-used-up',c:'ec-current',
  kid:'Lots of people think the lamp uses up the current, so less comes back to the battery than went out. But the current is the same all the way round. The electrons keep going. It is the energy they carry that the lamp changes into light and heat.',
  parent:'Your child may think the current is used up by the bulb, so the current is smaller after the bulb than before it.',
  talk:'Use a bicycle chain or a loop of rope: “Is any of the chain used up on its way round? What is the chain carrying from the pedals to the wheel?” (Energy.)'});
NEXT.misc({id:'ec-pour',c:'ec-current',
  kid:'Lots of people think a battery is a tank of electricity that pours out into the wire. But the electrons are already in the wire. The battery pushes them round and gives them energy. A flat battery has run out of energy, not out of electrons.',
  parent:'Your child may think a battery stores electricity (or electrons) and pours it out, so a flat battery is “empty”.',
  talk:'Ask: “If the wire is already full of electrons, what does the battery do? What has run out when it goes flat?” (The energy to push them.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var AMPS='0.3';                          /* the lamp current in the toy, in amperes (the toy rounds it, and says so) */

/* tiny pictures for the prediction buttons: the three things in Zara’s tool belt */
function ico(inner){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+inner+'</svg>';}
var CLIP_D='M44 68 V36 a9 9 0 0 1 18 0 V78 a16 16 0 0 1 -32 0 V32 a25 25 0 0 1 50 0 V66';
var ICON={
  clip:ico('<path d="'+CLIP_D+'" fill="none" stroke="#6b7480" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="'+CLIP_D+'" fill="none" stroke="#d6dee6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
  rubber:ico('<ellipse cx="50" cy="52" rx="36" ry="24" fill="none" stroke="#8f2a22" stroke-width="13"/><ellipse cx="50" cy="52" rx="36" ry="24" fill="none" stroke="#e2574c" stroke-width="8"/><path d="M26 38 Q36 30 48 29" fill="none" stroke="#ff9a8a" stroke-width="3" stroke-linecap="round"/>'),
  spoon:ico('<g transform="rotate(-20 50 50)"><rect x="44" y="46" width="12" height="46" rx="6" fill="#6fbf5a" stroke="#2f6f2a" stroke-width="4"/><ellipse cx="50" cy="28" rx="19" ry="22" fill="#6fbf5a" stroke="#2f6f2a" stroke-width="4"/><ellipse cx="45" cy="22" rx="6" ry="9" fill="#a6e08f" opacity=".7"/></g>')
};

NEXT.episode({
  id:'elec-circuit',title:'The Lamp That Would Not Light',world:'elec',guest:'tariq',room:'4.2',scene:'garage',
  concepts:['ec-loop','ec-current'],
  words:['circuit','current','ampere','battery','switch'],

  /* 1. the story hook: picks up from the crackling cat. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Mr Gurgle is the bravest pigeon in town, but he does not like the dark. He never says so. He only says “Hroo,” very quietly, whenever the lights go out. So Khala Zara built him a night lamp, and brought it to Uncle Tariq’s garage.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'One small battery, one switch, one bulb and some wire. A spark is one quick jump, and then it is gone. A lamp needs a steady flow. Watch, Mr Gurgle. Goodbye, dark!'},
    {who:'narrator',say:'Zara flipped the switch. Click. Nothing happened. She flipped it off and on again. Click, click. Still nothing. Biscuit looked at the dark bulb, then at Zara, as if to say, “Is this the big plan?”'},
    {who:'sami',face:'wow',say:'Khala, Mr Gurgle’s lamp is broken! The battery is flat! Or the bulb is dead! Or the switch is just being lazy!'},
    {who:'noor',face:'think',say:'The battery is new, and so is the bulb. But look at the wire. A piece is missing! And there is a shiny orange wire in Mr Gurgle’s nest box, woven in like a very fancy twig.'},
    {who:'gurgle',face:'worry',say:'Hroo.'},
    {who:'tariq',face:'think',say:'Hmm. In my garage I say it this way: electricity needs a whole road to run round. Find where the road is broken.'},
    {who:'sami',face:'cheer',say:'Easy! We fill the gap with a rubber band. It stretches, so it fits any gap!'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Maybe. In my tool belt I have a metal paperclip, a rubber band and a plastic spoon. (My other spanner would work too, but I still cannot find it.) Which one will light the lamp?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Mr Gurgle’s wire has a gap. Zara fills the gap with ONE thing from her tool belt, then flips the switch. Which one will make the lamp glow?',
    c:'ec-loop',truth:'clip',
    opts:[
      {k:'clip',label:'A metal paperclip',icon:ICON.clip},
      {k:'rubber',label:'A rubber band',icon:ICON.rubber,m:'ec-any-bridge'},
      {k:'spoon',label:'A plastic spoon',icon:ICON.spoon,m:'ec-any-bridge'}
    ]
  },
  toyTip:'Choose a thing for the gap, press the big button to flip the switch, and try all of them. Then switch on “Show electrons and meters”.',

  /* 3. the toy: Mr Gurgle’s night lamp. A loop of wire with a battery, a switch, a bulb and a gap that you fill with eight different things.
     The electrons are drawn big and move slowly so you can watch them. Every working loop gives the same rounded current, 0.3 A. */
  toy:function(api){
    var st=api.state;
    var L=110,R=420,T=112,B=254,BX=265,SW1=230,SW2=300,BT=160,BB=214,GT=160,GB=220,GM=190;
    var SPEED=52,SPC=30;
    var FIL=[
      {k:'nothing',name:'Nothing at all',cond:false,mat:''},
      {k:'rubber',name:'Rubber band',cond:false,mat:'rubber'},
      {k:'clip',name:'Metal paperclip',cond:true,mat:'metal'},
      {k:'spoon',name:'Plastic spoon',cond:false,mat:'plastic'},
      {k:'coin',name:'Coin',cond:true,mat:'metal'},
      {k:'wood',name:'Wooden stick',cond:false,mat:'dry wood'},
      {k:'foil',name:'Foil strip',cond:true,mat:'metal'},
      {k:'wire',name:'Copper wire',cond:true,mat:'copper'}
    ];
    var STARS=[[28,70],[62,98],[472,66],[500,102],[446,50],[30,150]];
    /* the path the electrons take: from the battery’s minus end round the loop to its plus end, and through the battery */
    var PATH=[[L,BB+5],[L,B],[R,B],[R,T],[L,T],[L,BT-6],[L,BB+5]],CUM=[0],TOT=0,goBtn,i;
    for(i=1;i<PATH.length;i++){TOT+=Math.hypot(PATH[i][0]-PATH[i-1][0],PATH[i][1]-PATH[i-1][1]);CUM.push(TOT);}
    ['happy','cheer','worry'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(f){var s=ART.charSprite('gurgle',f,'');return s.complete&&s.naturalWidth?s:null;}

    st.f=1;st.sw=false;st.swa=0;st.glow=0;st.ph=0;st.ts=0;st.rep=false;st.show=false;st.clock=0;st.cel=0;st.wasLit=false;
    st.tried={};st.nLit=0;st.nDark=0;st.sawIns=false;st.sawOff=false;st.sawMeters=false;st.nudged=false;st.warned=false;

    function cond(){return FIL[st.f-1].cond;}
    function closed(){return st.sw&&st.swa>.85;}
    function lit(){return closed()&&cond();}
    function setBtn(){if(goBtn)goBtn.innerHTML=st.sw?'✋ SWITCH OFF':'💡 SWITCH ON!';}
    function reset(){st.sw=false;st.rep=false;st.ts=0;setBtn();}
    api.cleanup=function(){reset();};
    function pt(s){
      var j=1,u;
      s=((s%TOT)+TOT)%TOT;
      while(j<CUM.length-1&&s>CUM[j])j++;
      u=(s-CUM[j-1])/(CUM[j]-CUM[j-1]);
      return {x:PATH[j-1][0]+(PATH[j][0]-PATH[j-1][0])*u,y:PATH[j-1][1]+(PATH[j][1]-PATH[j-1][1])*u};
    }
    function info(){
      var n=0,c=0,x=0,k;
      for(k=0;k<FIL.length;k++)if(st.tried[FIL[k].k]){n++;if(FIL[k].cond)c++;else if(FIL[k].k!=='nothing')x++;}
      return {f:FIL[st.f-1].k,lit:FIL[st.f-1].cond,tried:n,cond:c,ins:x,show:!!st.sawMeters,off:!!st.sawOff,runs:st.nLit+st.nDark};
    }
    function maybeRan(){if(st.nLit>0&&st.nDark>0)api.ran(info());}
    function msg(f,isLit,first){
      var nm=f.name.toLowerCase();
      if(f.k==='nothing')return first?'Dark! The gap is empty, so the loop is broken and the electrons cannot go all the way round. Choose something for the gap.':'Still dark: an empty gap breaks the loop.';
      if(isLit)return 'It glows! The '+nm+' is a conductor. It joins the two ends, so the loop is complete and the current goes round. The lamp takes <b>'+AMPS+' A</b>.';
      return 'Dark! The '+nm+' touches both ends, but '+f.mat+' is an insulator. It does not let current through, so the loop is still broken.';
    }
    /* the lamp has been on for a moment: say what happened */
    function report(){
      var f=FIL[st.f-1],isLit=f.cond,first=st.nDark===0,m;
      st.rep=true;st.tried[f.k]=true;
      if(isLit){st.nLit++;st.cel=1.4;}else{st.nDark++;SFX.almost();}
      if(!isLit&&f.k!=='nothing')st.sawIns=true;
      m=msg(f,isLit,first);
      if(isLit&&st.show){m+=' All three meters read <b>'+AMPS+' A</b>.';st.sawMeters=true;}
      else if(isLit&&!st.nudged){m+=' Now try “Show electrons and meters”.';st.nudged=true;}
      api.say(m,'zara');
      maybeRan();
    }
    function press(){
      if(!st.sw){st.sw=true;st.ts=0;st.rep=false;SFX.pop();}
      else{
        st.sw=false;SFX.pop();
        if(cond()){st.sawOff=true;api.say('Switch OFF: the switch makes a gap on purpose. The loop is broken, so the current stops and the lamp goes out.','zara');maybeRan();}
        st.rep=false;
      }
      setBtn();
    }

    api.stepper('In the gap',1,8,1,function(v){
      var was=st.sw;
      st.f=v;reset();SFX.pop();
      if(was&&!st.warned){st.warned=true;api.say('I switched it OFF first. Always switch OFF before you change the wires!','zara');}
    });
    goBtn=api.button('💡 SWITCH ON!',press,'go big');
    api.toggle('🔢 Show electrons and meters',function(on){
      st.show=on;SFX.pop();
      if(!on)return;
      if(st.sw&&cond()){st.sawMeters=true;api.say('Look at the meters: <b>'+AMPS+' A</b> before the lamp, <b>'+AMPS+' A</b> after it, and <b>'+AMPS+' A</b> everywhere else. The electrons keep going round. The lamp does not use up the current.','zara');maybeRan();}
      else if(st.sw)api.say('The electrons are in the wire, but they stand still. With a break in the loop, every meter reads <b>0 A</b>.','zara');
      else api.say('The wire is already full of electrons, even before the switch is closed. They just stand still until the loop is joined.','zara');
    });
    api.onPointer({down:function(x,y){if(x>SW1-30&&x<SW2+30&&y>B-70&&y<B+30)press();}});
    setBtn();

    api.onTick(function(dt){
      var tgt=st.sw?1:0,isLit;
      st.clock+=dt;if(st.cel>0)st.cel-=dt;
      st.swa+=(tgt-st.swa)*Math.min(1,dt*9);if(Math.abs(tgt-st.swa)<.01)st.swa=tgt;
      isLit=lit();
      st.glow+=((isLit?1:0)-st.glow)*Math.min(1,dt*12);
      if(Math.abs((isLit?1:0)-st.glow)<.01)st.glow=isLit?1:0;
      if(isLit&&!st.wasLit)SFX.ding();
      st.wasLit=isLit;
      if(isLit)st.ph+=dt*SPEED;
      if(st.sw){st.ts+=dt;if(!st.rep&&st.ts>=1.3)report();}
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function halo(s,x,y,size,col,al){
      ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'left';
      ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(15,22,48,.75)';ctx.strokeText(s,x,y);
      ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.textAlign='left';
    }
    function background(){
      var g=ctx.createLinearGradient(0,0,0,300),k;
      g.addColorStop(0,'#232c52');g.addColorStop(1,'#46568a');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,300);
      for(k=0;k<STARS.length;k++)circ(STARS[k][0],STARS[k][1],2,'#fff6d8');
      ctx.fillStyle='#8a5530';ctx.fillRect(0,300,520,40);ctx.fillStyle='#a8683a';ctx.fillRect(0,300,520,5);
    }
    function wire(pts){
      var k;
      ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(k=1;k<pts.length;k++)ctx.lineTo(pts[k][0],pts[k][1]);
      ctx.strokeStyle='#5a3216';ctx.lineWidth=10;ctx.stroke();
      ctx.strokeStyle='#e8893c';ctx.lineWidth=6;ctx.stroke();
    }
    function wires(){
      wire([[L,BT-6],[L,T],[BX-35,T]]);
      wire([[BX+35,T],[R,T],[R,GT]]);
      wire([[R,GB],[R,B],[SW2,B]]);
      wire([[SW1,B],[L,B],[L,BB+5]]);
    }
    function battery(){
      ctx.fillStyle='#d2a63a';rr2(L-8,BT-7,16,9,3);ctx.fill();
      ctx.fillStyle='#2d3a4a';rr2(L-20,BT,40,BB-BT,9);ctx.fill();
      ctx.fillStyle='#e2574c';ctx.fillRect(L-20,BT+17,40,20);
      ctx.fillStyle='#9aa7b5';rr2(L-12,BB-1,24,6,2);ctx.fill();
      halo('+',L+26,BT+14,24,'#ffd0c8','left');halo('−',L+26,BB+2,24,'#cfe6ff','left');
      halo('Battery',L-26,BT+36,17,'#ffffff','right');
    }
    function bulb(){
      var g=st.glow,k,an,len;
      circ(BX,76,27,'rgba(255,238,140,'+(.12+.88*g)+')','#cfe6f5',3);
      ctx.strokeStyle=g>.5?'#ff9f1c':'#6b7480';ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(BX-9,T-14);ctx.lineTo(BX-9,82);ctx.lineTo(BX-4,70);ctx.lineTo(BX,82);ctx.lineTo(BX+4,70);ctx.lineTo(BX+9,82);ctx.lineTo(BX+9,T-14);ctx.stroke();
      ctx.fillStyle='#6b7480';rr2(BX-35,T-11,70,22,5);ctx.fill();ctx.strokeStyle='#3a4654';ctx.lineWidth=2;ctx.stroke();
      line2(BX-14,T-9,BX-14,T+9,'#3a4654',2);line2(BX,T-9,BX,T+9,'#3a4654',2);line2(BX+14,T-9,BX+14,T+9,'#3a4654',2);
      if(g>.3){
        ctx.lineCap='round';
        for(k=0;k<9;k++){
          an=Math.PI+k*Math.PI/8;len=44+6*Math.sin(st.clock*8+k);
          ctx.strokeStyle='rgba(255,226,122,'+g+')';ctx.lineWidth=4;
          ctx.beginPath();ctx.moveTo(BX+Math.cos(an)*34,76+Math.sin(an)*34);ctx.lineTo(BX+Math.cos(an)*len,76+Math.sin(an)*len);ctx.stroke();
        }
      }
      halo('Lamp',BX+36,70,17,'#ffffff','left');
    }
    function glowBack(){
      var g=st.glow,rg;
      if(g<.02)return;
      rg=ctx.createRadialGradient(BX,76,6,BX,76,120);
      rg.addColorStop(0,'rgba(255,236,140,'+(.7*g)+')');rg.addColorStop(1,'rgba(255,236,140,0)');
      ctx.fillStyle=rg;ctx.fillRect(BX-130,0,260,210);
    }
    function switchDraw(){
      var a=(1-st.swa)*40*Math.PI/180,tx=SW1+70*Math.cos(a),ty=B-70*Math.sin(a);
      ctx.fillStyle='#5d6b7c';rr2(SW1-16,B+8,SW2-SW1+32,12,5);ctx.fill();
      circ(SW1,B,8,'#9aa7b5','#3a4654',2);circ(SW2,B,8,'#9aa7b5','#3a4654',2);
      ctx.lineCap='round';ctx.beginPath();ctx.moveTo(SW1,B);ctx.lineTo(tx,ty);
      ctx.strokeStyle='#3a2418';ctx.lineWidth=12;ctx.stroke();ctx.strokeStyle='#e2574c';ctx.lineWidth=8;ctx.stroke();
      circ(tx,ty,7,'#fff6dc','#3a2418',2);
      halo('Switch',BX,B+36,17,'#ffffff','center');
    }
    function clipPath(){
      ctx.beginPath();ctx.moveTo(R-3,206);ctx.lineTo(R-3,176);ctx.arc(R+3,176,6,Math.PI,0,false);ctx.lineTo(R+9,210);
      ctx.arc(R,210,9,0,Math.PI,false);ctx.lineTo(R-9,172);ctx.arc(R+4,172,13,Math.PI,0,false);ctx.lineTo(R+17,200);
    }
    /* whatever is in the gap, with the two little clips that hold it */
    function gapItem(){
      var k=FIL[st.f-1].k;
      ctx.lineCap='round';ctx.lineJoin='round';
      if(k==='nothing'){line2(R,GT+10,R,GB-10,'rgba(255,255,255,.65)',3,[6,6]);}
      else if(k==='wire'){
        ctx.beginPath();ctx.moveTo(R,GT);ctx.bezierCurveTo(R+24,GT+22,R-24,GB-22,R,GB);
        ctx.strokeStyle='#5a3216';ctx.lineWidth=10;ctx.stroke();ctx.strokeStyle='#e8893c';ctx.lineWidth=6;ctx.stroke();
      }else if(k==='clip'){
        clipPath();ctx.strokeStyle='#5d6b7c';ctx.lineWidth=8;ctx.stroke();ctx.strokeStyle='#d6dee6';ctx.lineWidth=4;ctx.stroke();
      }else if(k==='coin'){
        circ(R,GM,29,'#e9c25c','#8a6a14',3);circ(R,GM,21,null,'#c49a2b',3);txt('5',R,GM+7,20,'#8a6a14','center');
      }else if(k==='foil'){
        rr2(R-12,GT,24,GB-GT,3);ctx.fillStyle='#dfe6ec';ctx.fill();ctx.strokeStyle='#7c8896';ctx.lineWidth=2;ctx.stroke();
        line2(R-9,GT+14,R+9,GT+10,'#ffffff',2);line2(R-9,GT+28,R+9,GT+33,'#9aa7b5',2);line2(R-9,GT+44,R+9,GT+40,'#ffffff',2);
      }else if(k==='rubber'){
        ctx.beginPath();ctx.ellipse(R,GM,12,33,0,0,Math.PI*2);
        ctx.strokeStyle='#8f2a22';ctx.lineWidth=10;ctx.stroke();ctx.strokeStyle='#e2574c';ctx.lineWidth=6;ctx.stroke();
      }else if(k==='spoon'){
        rr2(R-5,GT+28,10,GB-GT-28,5);ctx.fillStyle='#6fbf5a';ctx.fill();ctx.strokeStyle='#2f6f2a';ctx.lineWidth=3;ctx.stroke();
        ctx.beginPath();ctx.ellipse(R,GT+16,14,17,0,0,Math.PI*2);ctx.fillStyle='#6fbf5a';ctx.fill();ctx.stroke();
      }else{
        rr2(R-9,GT,18,GB-GT,5);ctx.fillStyle='#d9a15e';ctx.fill();ctx.strokeStyle='#7a4a22';ctx.lineWidth=3;ctx.stroke();
        line2(R-3,GT+8,R-3,GB-8,'#b9803f',2);line2(R+4,GT+14,R+4,GB-14,'#b9803f',2);
      }
      [GT-6,GB-8].forEach(function(y){rr2(R-11,y,22,14,4);ctx.fillStyle='#c0392b';ctx.fill();ctx.strokeStyle='#7a2218';ctx.lineWidth=2;ctx.stroke();});
    }
    function gapTag(){
      var f=FIL[st.f-1];
      if(f.k==='nothing')halo('A gap!',R-22,GM+6,20,'#ffb347','right');
      else if(st.rep&&st.sw)halo(f.cond?'Conductor':'Insulator',R-24,GM+6,18,f.cond?'#8fe388':'#ffb347','right');
    }
    function dotVisible(p){
      if(Math.abs(p.x-L)<1&&p.y>BT-8&&p.y<BB+7)return false;                        /* inside the battery */
      if(Math.abs(p.y-T)<1&&p.x>BX-36&&p.x<BX+36)return false;                      /* inside the bulb base */
      if(Math.abs(p.y-B)<1&&p.x>SW1&&p.x<SW2)return closed();                       /* across the switch */
      if(Math.abs(p.x-R)<1&&p.y>GT&&p.y<GB)return cond();                           /* across the gap */
      return true;
    }
    function dots(){
      var N=Math.round(TOT/SPC),k,p;
      for(k=0;k<N;k++){
        p=pt(st.ph+k*TOT/N);
        if(dotVisible(p))circ(p.x,p.y,5,'#8fdcff','#16507a',1.5);
      }
    }
    function meter(x,y,v){
      rr2(x-33,y-13,66,26,13);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2.5;ctx.stroke();
      txt(v+' A',x,y+6,17,'#17395c','center');
    }
    function nestAndBird(){
      var f=lit()?'cheer':(closed()?'worry':'happy'),s=spr(f),bob=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      ctx.fillStyle='#7a4a22';ctx.beginPath();ctx.ellipse(478,214,34,12,0,0,Math.PI*2);ctx.fill();
      line2(450,212,474,226,'#a8683a',3);line2(504,210,480,226,'#a8683a',3);line2(456,222,500,220,'#a8683a',3);
      ctx.strokeStyle='#e8893c';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.arc(496,210,9,3.4,6.0);ctx.stroke();
      if(s)ctx.drawImage(s,454,160-bob,48,48);
    }
    function captionText(){
      if(st.show){
        if(!st.sw)return 'The electrons wait. The switch is OFF';
        return cond()?'Same current all the way round!':'No current: the electrons stand still';
      }
      if(!st.sw)return 'Choose a thing for the gap, then flip the switch';
      return cond()?'The loop is complete, so the lamp glows':'The loop is broken, so the lamp stays dark';
    }

    api.onDraw(function(){
      var f=FIL[st.f-1],v=lit()?AMPS:'0';
      background();glowBack();
      wires();battery();gapItem();gapTag();switchDraw();bulb();
      if(st.show){dots();meter(180,T,v);meter(360,T,v);meter(165,B,v);}
      nestAndBird();
      chip('In the gap: '+f.name,6,30,'left','rgba(255,253,246,.95)','#17395c',18);
      chip('Switch: '+(st.sw?'ON':'OFF'),514,30,'right',st.sw?'#e3f4d8':'rgba(255,253,246,.95)',st.sw?'#2e6b2e':'#17395c',18);
      txt(captionText(),260,328,18,'#fff6e8','center');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='clip'?'You guessed the <b>paperclip</b>, and you were right!':(p==='rubber'?'You guessed the <b>rubber band</b>. Not this time!':'You guessed the <b>plastic spoon</b>. Not this time!');
      var mid=' In the toy, the paperclip, coin, foil and copper wire lit the lamp. The rubber band, plastic spoon, wooden stick and empty gap did not.';
      var tail=L.cond?' You lit it with '+L.cond+' thing'+(L.cond===1?'':'s')+'.':'';
      return head+mid+tail;}},
    {who:'zara',face:'cheer',say:'The lamp glows only when the electrons can go ALL the way round. That complete loop is called a {{circuit}}: battery, switch, lamp and wire, joined end to end. A gap anywhere breaks the circuit, and then nothing moves.'},
    {who:'noor',face:'smug',say:'I know these words from the hot spanner! A {{conductor}} lets current pass easily, like metal. An {{insulator}} does not, like rubber, plastic and dry wood. The same two words work for electricity too.'},
    {who:'zara',face:'think',say:'What goes round the loop is the {{current}}: a flow of {{charge}}. In a wire, the charges are tiny {{electron|electrons}}. They are already in the wire. The {{battery}} does not pour them in. It pushes them all round together.'},
    {who:'sami',face:'wow',say:'Like a bicycle chain! All the links are already there, and when I pedal, ALL of them move at once. So does the lamp use up the electrons?'},
    {who:'zara',face:'smug',say:function(E){
      var L=E.last||{};
      var seen=L.show?'You saw the meters show it.':'Switch on “Show electrons and meters” to see it.';
      return 'Not at all, like links in a chain. We measure current in {{ampere|amperes}}, written A. In the toy, the current is <b>'+AMPS+' A</b> before the lamp and after it. '+seen+' The toy rounds its numbers.';}},
    {who:'zara',face:'think',say:'So the lamp does not use up the current. It changes <b>energy</b>. The electrons carry energy from the battery, and the lamp turns it into light and heat. A battery goes flat when its energy runs out, not its electrons.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'A {{switch}} is a gap you can open or close, like a bridge that lifts up. ON means closed: the loop is joined. OFF means open: a gap, so the current stops. Safety: small batteries only, and NEVER touch wires to a wall socket.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But Biscuit’s crackle JUMPED across the air! Why can the battery not jump over a gap too?',a:'A spark needs a huge push, far bigger than a small battery gives. The rubbing in the last story built up lots of {{charge}} that was ready to jump. A small battery gives only a gentle push, so air stops it, even in a gap as thin as a hair. Air is an {{insulator}} for a small battery. That is why the loop must be joined all the way round.'},
    {q:'The lamp glows the very moment you flip the switch. Do the electrons race all the way from the battery?',a:'No. The wire is already full of {{electron|electrons}}, just as a bicycle chain is already full of links. When the battery pushes, every electron starts moving at once, all round the loop. The push travels extremely fast, so the lamp lights straight away. The electrons themselves only creep along, much slower than a snail.'},
    {q:'If the lamp does not use up the current, what does it use?',a:'It uses energy. The {{battery}} gives energy to the electrons. They carry it round to the lamp, and the lamp changes it into light and heat. Then the electrons go back to the battery to collect more energy. When a battery goes flat, its store of energy has been used up. The electrons are still in the wire.'},
    {q:'Why do metals let current through, but rubber and plastic do not?',a:'A metal has some electrons that are free to wander between its atoms, so the battery can push them along the wire. In rubber, plastic and dry wood the electrons are held tightly by their atoms, so they cannot travel round the loop. That is what makes metals {{conductor|conductors}} and rubber, plastic and dry wood {{insulator|insulators}}.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'teach',c:'ec-loop',q:'(Biscuit asks: “Mrrow? Why did the lamp stay dark when the wire had a gap?”) What do you teach her?',
      opts:[{t:'The electrons leaked out of the wire at the gap',m:'ec-leak'},'The electrons could not get all the way round',{t:'The battery could not pour out its electricity',m:'ec-pour'}],a:1,
      why:'The lamp needs a complete loop. The gap broke the loop, so the electrons could not go all the way round. The battery was fine. In the toy, the lamp stayed dark with an empty gap, and glowed once a conductor joined the ends.'},
    {type:'fill',c:'ec-loop',uses:['circuit'],q:'A complete loop that current can go all the way round, made of a battery, wires and parts, is called a ___.',
      bank:['switch','circuit','ampere'],a:'circuit',
      why:'A circuit is the complete loop. A switch is only one part of it, which opens or closes the loop. An ampere is a unit for measuring current.'},
    {c:'ec-loop',uses:['conductor'],q:'Sami wants to fill the gap in the lamp wire with something from his pocket. Which one would make the lamp glow?',
      opts:[{t:'A glass marble',m:'ec-any-bridge'},{t:'A rubber eraser',m:'ec-any-bridge'},'A steel key'],a:2,
      why:'A steel key is metal, so it is a conductor and it completes the loop. Glass and rubber are insulators: they can touch both ends, but the current cannot go through them. In the toy, only the metal things made the lamp glow.'},
    {type:'num',c:'ec-current',uses:['ampere'],q:'Zara’s big workshop lamp is in a simple loop with a battery. A meter (an ammeter) before the lamp reads 3 A. A second ammeter just after the lamp, in the same wire, reads how many amperes?',
      a:3,unit:'A',min:0,max:6,step:1,wrong:{'0':'ec-used-up','1':'ec-used-up','2':'ec-used-up'},
      why:'In a simple loop the current is the same all the way round. The lamp changes energy into light, but it does not use up the current. In the toy, every meter read '+AMPS+' A.'},
    {type:'teach',c:'ec-current',q:'(Biscuit’s toy mouse has stopped moving. Its battery is flat. Biscuit asks: “Mrrow? What has run out?”) What do you teach her?',
      opts:['The battery has no energy left to push the electrons',{t:'All the electrons have poured out of the battery',m:'ec-pour'},{t:'The toy has used up all the electrons in its wires',m:'ec-used-up'}],a:0,
      why:'The battery gives energy to the electrons. When it goes flat, its store of energy is used up. The electrons are still in the wires. They were never poured out of the battery, and the toy does not use them up.'},
    {c:'ec-loop',uses:['switch'],q:'Zara OPENS the switch of Mr Gurgle’s lamp. What happens?',
      opts:[{t:'The lamp stays lit for a while, then goes out'},'There is a gap in the loop, so the current stops',{t:'The loop opens up for the current, so the lamp glows',m:'ec-open-door'}],a:1,
      why:'An open switch makes a gap in the circuit, like a bridge that has been lifted up: nothing can cross. The current stops at once and the lamp goes out. In the toy, switching OFF lifted the lever and the lamp went dark.'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {c:'ec-loop',q:'A bell is in one loop with a battery and two switches, one after the other. One switch is closed and one is open. Does the bell ring?',opts:['No: the open switch leaves a gap',{t:'Yes: an open switch lets current in',m:'ec-open-door'},'Yes: one closed switch is enough'],a:0,why:'An open switch is a gap. One gap anywhere breaks the loop, so no current goes round.'},
    {c:'ec-loop',q:'Aisha builds three things with a battery and a bulb. Which one will light the bulb?',opts:[{t:'One metal wire from the battery to the bulb',m:'ec-one-wire'},{t:'A loop with a plastic ruler as one part',m:'ec-any-bridge'},'A full loop of metal wire through both'],a:2,why:'Current needs a complete loop of conductors. One wire is only half a loop, and plastic is an insulator.'},
    {type:'num',c:'ec-current',q:'A simple loop has a battery, a buzzer and a lamp. A meter next to the battery reads 4 A. What does a meter between the buzzer and the lamp read?',a:4,unit:'A',min:0,max:12,step:1,why:'In a simple loop the current is the same everywhere. The buzzer does not use any of it up.'},
    {c:'ec-current',q:'The switch of a torch is still open. Where are the electrons that will move round when it closes?',opts:[{t:'Stored in the battery, ready to pour out',m:'ec-pour'},'Already in the wire, all round the loop','Stored in the bulb, ready to be let out'],a:1,why:'The electrons are in the wire all the time. The battery pushes them round and gives them energy.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'ec-loop',q:'Noor joins ONE wire from the top of a battery to a bulb. The bulb’s other side is not joined to anything. Does the bulb glow?',
      opts:['No: there is no way back to the battery, so no loop',{t:'Yes: the wire carries electricity from the battery to the bulb',m:'ec-one-wire'},{t:'It glows dimly, because half the loop is joined',m:'ec-one-wire'}],a:0,
      why:'The electrons must go all the way round and back to the battery. One wire is only half a loop, so nothing can go round and the bulb stays dark, however strong the battery is.'},
    {c:'ec-loop',q:'The copper wire of a lamp has a gap of air, as thin as a hair. The switch is closed. What does the lamp do?',
      opts:[{t:'It glows a little, because a small gap lets a little current through',m:'ec-tiny-gap'},{t:'It glows brightly, because the current jumps across the tiny gap',m:'ec-tiny-gap'},'It stays dark: air is an insulator, so the loop is broken'],a:2,
      why:'Air is an insulator for a small battery. Even a gap as thin as a hair breaks the loop, so no current goes round. A spark can jump through air, but it needs a much bigger push than a small battery gives.'},
    {type:'fill',c:'ec-current',uses:['ampere'],q:'We measure the size of an electric current in units called ___.',
      bank:['newtons','amperes','seconds'],a:'amperes',
      why:'Current is measured in amperes, written A. Newtons measure force, and seconds measure time.'},
    {c:'ec-current',uses:['current'],q:'A torch has one battery and one bulb. A meter just before the bulb reads 0.5 A. What does a meter just after the bulb read?',
      opts:[{t:'Less than 0.5 A, because the bulb used up some current',m:'ec-used-up'},'0.5 A: the current is the same all the way round',{t:'0 A, because the bulb used all the current up',m:'ec-used-up'}],a:1,
      why:'In a simple loop, the same current goes through every part. The bulb changes the energy that the electrons carry into light and heat, but the electrons carry on round to the battery.'}
  ],

  gadget:{id:'bulb',name:'Little Glass Bulb',line:'Back home, Khala Zara hangs a small glass bulb on the wall. “Look at the thin wire inside. It glows only when the loop is complete. And one rule: never join the two ends of a battery with one bare wire, because it gets hot. Wall sockets are for grown-ups, Sami.”'},

  /* the cliffhanger: leads into chapter 3 (the pointing needle) */
  next:{
    beats:[
      {who:'narrator',say:'Zara switched OFF first, then bent a metal paperclip across the gap and flipped ON. Click! The lamp glowed yellow, and the nest turned golden. Mr Gurgle sighed “Hroo-oo-oo” and closed one eye. Only one. The other kept watching the lamp.'},
      {who:'narrator',scene:'park',say:'Next day in the park, Zara switched the lamp OFF. On the picnic bench beside it lay her old compass. Long ago she had coiled the lamp wire round it a few times, to keep the wire tidy. Its little needle lay perfectly still.'},
      {who:'narrator',say:'Sami flipped the switch ON. The lamp glowed, and the needle jumped, wobbled and settled. He flipped it OFF. The needle jumped back. ON: jump! OFF: jump! Biscuit’s tail went up like a question mark.'},
      {who:'sami',face:'wow',say:'Khala, your compass is dancing!'}
    ],
    teaser:'A compass is dancing, and nobody is touching it…'
  }
});
})();
