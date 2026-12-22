/* Physics Lab: World 4 chapter 8 of 12, "The Bulb With No Battery" (electromagnetic induction, the generator and the dynamo).
   Serial: "The Case of the Windy Lights". World 4 "Sparks & Magnets", room 4.5. This chapter SOLVES the mystery of the glowing bulb.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'induction',w:'induction',say:'in-DUK-shun',room:'4.5',mean:'Making a voltage in a wire by moving a magnet near it, or by moving the wire through a magnetic field. If the wire is part of a complete loop, a current flows.',ex:'Pushing a magnet into the coil made a voltage by induction, and there was no battery at all.',root:'From the Latin "inducere", which means "to lead in" or "to bring about". The moving magnet brings about a voltage in the wire.',ur:'امالہ',formal:'Electromagnetic induction is the production of a voltage (an e.m.f.) in a conductor when the magnetic field through a coil changes, for example when a magnet moves into or out of the coil, or when a wire moves across a magnetic field. If the circuit is complete, the voltage drives a current. If nothing moves, nothing is induced. The voltage is bigger for a faster movement, a stronger magnet and more turns on the coil. Reversing the movement reverses the direction of the voltage.'});
PL.word({id:'generator',w:'generator',say:'JEN-er-ay-ter',room:'4.5',mean:'A machine that turns movement into electricity. A coil spins between magnets and induction makes a current. It is a motor working backwards.',ex:'The wind turned the pinwheel, and the generator turned that movement into electricity for the bulb.',root:'From the Latin "generare", which means "to bring into being". But a generator does not make energy from nothing: it changes energy from one kind into another.',ur:'جنریٹر',formal:'A generator transfers kinetic energy (movement) into electrical energy. A coil is turned in a magnetic field, or a magnet is turned inside a coil, so a voltage is induced in the coil. If the circuit is complete, a current flows. A faster spin, a stronger magnet or more turns give a bigger voltage. Energy is conserved: the generator is harder to turn when it is supplying a current, because the energy has to come from whatever turns it.'});
PL.word({id:'dynamo',w:'dynamo',say:'DY-na-moh',room:'4.5',mean:'A small generator. A bicycle dynamo touches the wheel and lights the lamp when the wheel turns.',ex:'The bicycle dynamo rubbed the tyre, and the little lamp glowed brighter when Sami pedalled faster.',root:'From the Greek "dynamis", which means "power". People once called any machine that made electrical power a dynamo.',ur:'ڈائنمو',formal:'A dynamo is a small electrical generator. The word is still used for small generators such as a bicycle dynamo, which presses on the tyre and lights a lamp while the wheel turns. A faster wheel gives a bigger voltage and a brighter lamp. It works by induction, as every generator does.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'gn-induce',name:'A moving magnet makes a voltage (induction)',world:'elec',room:'4.5',
  sum:'When a magnet moves into or out of a coil of wire, a voltage is induced in the coil (this is induction). In a complete loop it makes a current flow, with no battery. A magnet that is not moving makes nothing. A faster movement, a stronger magnet or more turns of wire make a bigger voltage. Moving the magnet the other way makes the current go the other way.',
  dinner:'A magnet rests perfectly still inside a coil joined to a meter. Then somebody pulls it out. When does the needle move, and which way does it swing? (Only while the magnet moves. Pulling it out swings the needle the opposite way to pushing it in.)',
  home:'If you have a shake torch (a torch with no battery, which you shake to make it glow), listen for the magnet sliding to and fro inside. Shake it slowly, then fast: the light gets brighter. Stop shaking: the light fades and goes out (some torches keep a tiny store, so it may take a moment). Never use a wall socket for any experiment.'});
NEXT.concept({id:'gn-generator',name:'Generators: movement turned into electricity',world:'elec',room:'4.5',
  sum:'A generator is a motor working backwards. Spin a coil between magnets and induction makes a current in a complete circuit. A bicycle dynamo is a small generator. The energy comes from the movement (the wind, pedalling or falling water). The generator changes movement energy into electrical energy, and the bulb changes it into light and heat. Energy is never made from nothing.',
  dinner:'A bicycle dynamo lights the lamp only while the wheel turns, and pedalling feels a little harder with the lamp on. Where does the lamp’s energy come from? (From the rider’s legs: movement energy is changed into electrical energy, and then into light and heat.)',
  home:'Ask a grown-up for a small motor from an old battery toy (never anything that plugs into the wall). Touch an LED (a tiny lamp) to its two wires and spin the shaft very fast with your fingers. A fast spin may make the LED flicker. Spinning by hand is slow, so it may stay dark: that is fine. If nothing happens, swap the two LED legs. Never use a wall socket.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'gn-still-works',c:'gn-induce',
  kid:'Lots of people think a magnet inside a coil makes a current just by being there. But a still magnet makes nothing. The voltage appears only while the magnet (or the coil) is MOVING. When the movement stops, the needle goes back to zero.',
  parent:'Your child may think a magnet near or inside a coil makes a steady current, instead of needing movement (a changing magnetic field).',
  talk:'Ask: “A magnet is sitting inside the coil, not moving. Is anything pushing the charges? What must happen to make the needle jump?”'});
NEXT.misc({id:'gn-magnet-battery',c:'gn-induce',
  kid:'Lots of people think the magnet is full of electricity, like a battery, and pours it into the wire. But a magnet holds no electricity. The moving magnet only PUSHES the charges that are already in the wire. The magnet is just as strong afterwards. The energy comes from whoever moves it.',
  parent:'Your child may think the magnet stores electricity and gives it to the coil, like a battery.',
  talk:'Ask: “If the magnet were a battery, would it be flat after the experiment? Is it still as strong?” It is, because the movement did the pushing.'});
NEXT.misc({id:'gn-one-way',c:'gn-induce',
  kid:'Lots of people think pulling the magnet out gives the same current as pushing it in, or no current at all. But pulling it out makes a current the OTHER way. The needle swings the opposite way.',
  parent:'Your child may think the direction of the induced current does not depend on the direction of movement.',
  talk:'Ask: “The needle swung right when the magnet went in. Which way will it swing when the magnet comes out?” Try it with the toy.'});
NEXT.misc({id:'gn-same-size',c:'gn-induce',
  kid:'Lots of people think the voltage is always the same size, whatever you change. But a faster push, a stronger magnet and more turns of wire each make a BIGGER voltage.',
  parent:'Your child may think the size of the induced voltage does not depend on speed, magnet strength or the number of turns.',
  talk:'Ask: “How could we make the needle swing further without a battery?” (Move faster, use a stronger magnet, or use more turns of wire.)'});
NEXT.misc({id:'gn-need-battery',c:'gn-generator',
  kid:'Lots of people think a current always needs a battery, or that a hidden battery must be inside. But a battery is only ONE way to push the charges round a loop. A moving magnet near a coil is another way. The roof bulb had no battery at all.',
  parent:'Your child may think every current must come from a battery, or that something with no battery must be hiding one.',
  talk:'Ask: “A bicycle lamp has no battery, but it lights when you pedal. What is pushing the charges instead?”'});
NEXT.misc({id:'gn-wind-travels',c:'gn-generator',
  kid:'Lots of people think the wind blows along the wire into the bulb. But the wind only turns the pinwheel. The spinning coil in the magnetic field then pushes the charges round the wire. No wind goes into the wire.',
  parent:'Your child may think the wind (or the water) itself travels along the wires, instead of turning a generator.',
  talk:'Ask: “Does the water from a dam run along the cables to our house? What does the water actually do?” (It turns the generator.)'});
NEXT.misc({id:'gn-makes-energy',c:'gn-generator',
  kid:'Lots of people think a generator makes brand new energy. But energy is never made from nothing. A generator CHANGES movement energy into electrical energy. The wind has to do the pushing, and the pinwheel gets harder to turn when the bulb is lit.',
  parent:'Your child may think a generator creates energy, instead of converting it from movement.',
  talk:'Ask: “When you pedal a bike with a dynamo lamp, is it harder or easier with the lamp on? Where does the lamp’s energy come from?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   Both experiments use one rule: voltage = 0.5 x (turns of wire ÷ 10) x (number of magnets) x (speed).
   Experiment A (magnet and coil): speed 1, 2 or 3 for a slow, medium or fast push.
   Experiment B (roof pinwheel): speed is the number of turns the pinwheel makes each second. The wind makes 1, 2 or 3 turns a second with the wire cut,
   and only 0.8 of that while the bulb is joined and taking energy. */
var LOAD=.8;
function volts(m,S,f){return .5*m*S*f;}
function fm(x){return String(Math.round(x*10)/10);}
function fv(x){return (Math.round(Math.abs(x)*10)/10).toFixed(1);}
function sv(x){var r=Math.round(x*10)/10;return r===0?'0.0':(r>0?'+':'−')+Math.abs(r).toFixed(1);}
function fB(w,cut){return w*(cut?1:LOAD);}
var V_DEF=fv(volts(2,1,2)),V_SLOW=fv(volts(2,1,1)),V_FAST=fv(volts(2,1,3));   /* 20 turns, 1 magnet: slow, medium, fast = 1.0, 2.0, 3.0 V */
var V_T10=fv(volts(1,1,2)),V_T30=fv(volts(3,1,2)),V_M2=fv(volts(2,2,2));      /* medium push: 10 turns 1.0 V, 30 turns 3.0 V, 20 turns with 2 magnets 4.0 V */
var F_FREE=fm(fB(2,true)),F_JOIN=fm(fB(2,false)),V_JOIN=fv(volts(2,1,fB(2,false)));   /* wind 2: wire cut 2 turns a second, bulb joined 1.6 turns a second and 1.6 V */

/* tiny pictures for the prediction buttons: a meter above a coil and a bar magnet */
function meterIcon(kind){
  var ang=kind==='never'?0:38,r=ang*Math.PI/180,i,mx=kind==='inside'?34:8,s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  s+='<rect x="6" y="4" width="88" height="46" rx="8" fill="#4a4f57"/><path d="M16 44 A34 34 0 0 1 84 44 Z" fill="#fff6dc"/>';
  s+='<path d="M50 44 L'+(50+30*Math.sin(r)).toFixed(1)+' '+(44-30*Math.cos(r)).toFixed(1)+'" stroke="#e2574c" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="44" r="4.5" fill="#4a4f57"/>';
  for(i=0;i<3;i++)s+='<ellipse cx="'+(48+i*10)+'" cy="78" rx="4" ry="15" fill="none" stroke="#c8642d" stroke-width="3.4"/>';
  s+='<rect x="'+mx+'" y="71" width="22" height="14" rx="3" fill="#3f87c9"/><rect x="'+(mx+22)+'" y="71" width="22" height="14" rx="3" fill="#e2574c"/>';
  if(kind!=='inside')s+='<path d="M10 62 L36 62" stroke="#17395c" stroke-width="3.4" stroke-linecap="round"/><path d="M36 62 L29 57 M36 62 L29 67" stroke="#17395c" stroke-width="3.4" stroke-linecap="round" fill="none"/>';
  if(kind==='never')s+='<rect x="76" y="86" width="16" height="10" rx="2" fill="#f2b134" stroke="#8a6a2a" stroke-width="1.6"/><path d="M72 84 L96 98 M96 84 L72 98" stroke="#e2574c" stroke-width="3.4" stroke-linecap="round"/>';
  return s+'</svg>';
}

NEXT.episode({
  id:'elec-generator',title:'The Bulb With No Battery',world:'elec',serial:'The Case of the Windy Lights',room:'4.5',
  concepts:['gn-induce','gn-generator'],
  words:['induction','generator','dynamo'],

  /* 1. the story hook: picks up at the glowing bulb on the roof. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Whirr! The wind came over the water tank and spun the roof pinwheel round and round. Zara and Noor hurried up the stairs. The little fan motor was bolted to the pinwheel, and the tiny bulb on its two wires was GLOWING.'},
    {who:'sami',face:'wow',say:'Look, Khala! I did not touch it! No battery, no switch, no plug! It lit up all by itself!'},
    {who:'noor',face:'smug',say:'We learned the rule. A circuit needs a battery to push the charges round. This bulb has none. So either there is a hidden battery, or it is magic. And I do not believe in magic.'},
    {who:'gurgle',face:'happy',say:'Hroo. (Mr Gurgle looked at the sky, then at his feet. He has hidden many things on this roof. Samosas. Bottle tops. Never a battery.)'},
    {who:'narrator',say:'Sami held the pinwheel still with one finger: the bulb went dark. He let go, and the bulb glowed again. Still: dark. Whirl: glow. Biscuit watched every turn with her whole head, and then sneezed.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The bulb is lit only while the motor turns. I bolted that motor on myself, but I did not expect a glow! Last night Noor spun it by hand, and a bulb flickered. My other spanner would have guessed by now.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Let us build a model: a coil of wire, a magnet and a meter (a dial that shows when charges move). No battery! My model uses big, tidy voltages so we can see them. Real ones are smaller. NEVER join wires to a wall socket: it is dangerous.'},
    {who:'sami',face:'worry',say:'But what is pushing the charges? Is the wind full of electricity? Can we catch some in a jar? And what will the needle do?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara joins a coil of wire to a meter. There is no battery. She pushes a magnet into the coil, leaves it still inside for a moment, then pulls it out. When does the needle move?',
    c:'gn-induce',truth:'moving',
    opts:[
      {k:'moving',label:'Only while the magnet moves',icon:meterIcon('moving')},
      {k:'inside',label:'The whole time it is inside',icon:meterIcon('inside'),m:'gn-still-works'},
      {k:'never',label:'Never: there is no battery',icon:meterIcon('never'),m:'gn-need-battery'}
    ]
  },
  toyTip:'Press GO! and watch the needle while the magnet goes in, rests and comes out. Then drag the magnet yourself, change the settings, and press Next experiment for the roof pinwheel.',

  /* 3. the toy: two experiments. Voltage = 0.5 x (turns ÷ 10) x magnets x speed, in both of them.
     A: a bar magnet slides in and out of a coil joined to a meter. The speed is 1, 2 or 3 for slow, medium or fast. The magnet moves at that speed while it goes in
        (the needle swings right), rests for one second (0.0 V) and comes out (the needle swings left). You can also drag the magnet with your finger.
     B: the roof pinwheel. Wind 1, 2 or 3 spins it 1, 2 or 3 times a second with the wire cut. With the bulb joined the pinwheel is slowed to 0.8 of that, because
        the bulb takes energy from the wind. The glow is shown steady (a simple average), and the bulb glows more as the voltage grows. */
  toy:function(api){
    var st=api.state,PI=Math.PI;
    var INK='#17395c',CW='rgba(255,253,246,.95)',RED='#e2574c',BLU='#3f87c9',CU='#c8642d',CUD='#8a4220';
    /* experiment A */
    var CX0=130,CX1=250,CY=130,CR=24,MX0=62,MX1=190,MXM=232,MLH=40,MHH=11,T1=2.4,PAUSE=1;
    var VPX=(MX1-MX0)/T1,VMAX=3*VPX,GAP=26;
    var MBX=332,MBY=62,MBW=170,MBH=166,PVX=417,PVY=180,NLEN=72,RAD=76;
    var LOOP=[{x:130,y:154},{x:250,y:154},{x:250,y:248},{x:370,y:248},{x:370,y:228},{x:464,y:228},{x:464,y:268},{x:130,y:268}];
    var WA=[{x:130,y:154},{x:130,y:268},{x:464,y:268},{x:464,y:228}],WB=[{x:250,y:154},{x:250,y:248},{x:370,y:248},{x:370,y:228}];
    /* experiment B */
    var PX=118,PY=108,PR=50,PANX=232,PANY=46,PANW=168,PANH=182,CCX=316,CCY=140,BLX=316,BLY=282,WINDT=10;
    var SPD=['slow','medium','fast'],WND=['gentle breeze','strong wind','big gust'],BC=['#e2574c','#f2b134','#3f87c9','#5fd0a0'];
    var goBtn,helixCache={},LCUM=[0],LTOT=0,k;
    ['happy','wow','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    for(k=0;k<LOOP.length;k++){var q=LOOP[(k+1)%LOOP.length];LCUM.push(LCUM[k]+Math.hypot(q.x-LOOP[k].x,q.y-LOOP[k].y));}
    LTOT=LCUM[LOOP.length];

    st.mode='A';st.ti=2;st.mg=1;st.sp=2;st.wd=2;st.cut=false;st.show=false;st.clock=0;
    st.mx=MX0;st.pmx=MX0;st.ph='idle';st.pt=0;st.vs=0;st.V=0;st.nd=0;st.nv=0;st.flow=0;st.drag=false;st.tx=MX0;st.dragPk=0;st.dragSaid=false;
    st.runs=0;st.logA=[];st.sawSpeed=false;st.sawTurns=false;st.sawMag=false;st.cel=0;
    st.wind=false;st.wt=0;st.f=0;st.ang=0;st.stab=0;st.sig='';st.said=false;st.logB=[];st.runsB=0;st.sawCut=false;st.sawLoad=false;st.cloud=0;

    function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
    function resetA(){st.ph='idle';st.pt=0;st.mx=MX0;st.pmx=MX0;st.tx=MX0;st.vs=0;st.drag=false;st.dragPk=0;st.dirty=false;}
    /* a setting changed in the middle of a push: that push will not be counted */
    function touchA(){if(st.mode==='A'&&st.ph!=='idle')st.dirty=true;}
    function resetB(){st.wind=false;st.wt=0;st.sig='';st.stab=0;st.said=false;}
    function setGo(){if(goBtn)goBtn.innerHTML=st.mode==='A'?'▶ GO!':(st.wind?'🛑 STOP THE WIND':'🌬 BLOW THE WIND');}
    function setMode(m){if(st.mode!==m){st.mode=m;resetA();resetB();}setGo();}
    api.cleanup=function(){resetA();resetB();};

    function infoA(){return {mode:'A',m:st.ti,S:st.mg,s:st.sp,V:volts(st.ti,st.mg,st.sp),runs:st.runs,sawSpeed:st.sawSpeed,sawTurns:st.sawTurns,sawMag:st.sawMag};}
    function infoB(f){return {mode:'B',w:st.wd,cut:st.cut,f:f,V:volts(st.ti,st.mg,f),runs:st.runsB,sawCut:st.sawCut,sawLoad:st.sawLoad};}

    /* a full stroke has just ended: say what the meter did */
    function finishA(){
      var m=st.ti,S=st.mg,s=st.sp,Vp=volts(m,S,s),prev=null,again=st.logA.length>0,e,n,dd=0,msg;
      if(st.dirty){st.dirty=false;api.say('You changed a setting in the middle of that push, so I will not count it. Press GO! again and keep the settings still.','zara');return;}
      for(n=st.logA.length-1;n>=0;n--){e=st.logA[n];if(e.m!==m||e.S!==S||e.s!==s){prev=e;break;}}
      st.logA.push({m:m,S:S,s:s,V:Vp});
      if(prev)dd=(prev.m!==m?1:0)+(prev.S!==S?1:0)+(prev.s!==s?1:0);
      if(!prev&&!again)msg='Going in, the needle swung <b>right</b> to <b>'+fv(Vp)+' V</b>. Resting: <b>0.0 V</b>. Coming out, it swung <b>left</b>. Now try a faster push, more turns, or two magnets!';
      else if(!prev)msg='Same settings, same voltage: <b>'+fv(Vp)+' V</b>. Change one thing and run again!';
      else if(dd===1&&prev.s!==s){st.sawSpeed=true;msg='A '+SPD[s-1]+' push: <b>'+fv(Vp)+' V</b>. The '+SPD[prev.s-1]+' push gave '+fv(prev.V)+' V. '+(s>prev.s?'Faster means a bigger voltage!':'Slower means a smaller voltage!');}
      else if(dd===1&&prev.m!==m){st.sawTurns=true;msg=m*10+' turns: <b>'+fv(Vp)+' V</b>. With '+prev.m*10+' turns it gave '+fv(prev.V)+' V. '+(m>prev.m?'More turns, bigger voltage!':'Fewer turns, smaller voltage!');}
      else if(dd===1&&prev.S!==S){st.sawMag=true;msg=(S>1?'Two magnets':'One magnet')+': <b>'+fv(Vp)+' V</b>. With '+(prev.S>1?'two magnets':'one magnet')+' it gave '+fv(prev.V)+' V. '+(S>prev.S?'A stronger magnet, a bigger voltage!':'A weaker magnet, a smaller voltage!');}
      else msg='<b>'+fv(Vp)+' V</b> with '+m*10+' turns, '+S+(S===1?' magnet':' magnets')+' and a '+SPD[s-1]+' push. Right going in, left coming out.';
      st.runs++;st.cel=1.2;SFX.ding();
      api.say(msg,'zara');
      api.ran(infoA());
    }
    /* the wind has blown for a moment with the same settings: say what the pinwheel and the bulb did */
    function settleB(){
      var w=st.wd,cut=st.cut,m=st.ti,S=st.mg,f=fB(w,cut),V=volts(m,S,f),prev=null,again=st.logB.length>0,e,n,dd=0,msg;
      for(n=st.logB.length-1;n>=0;n--){e=st.logB[n];if(e.w!==w||e.m!==m||e.S!==S||e.cut!==cut){prev=e;break;}}
      st.logB.push({w:w,m:m,S:S,cut:cut,f:f,V:V});
      if(prev)dd=(prev.w!==w?1:0)+(prev.m!==m?1:0)+(prev.S!==S?1:0)+(prev.cut!==cut?1:0);
      if(cut){
        st.sawCut=true;
        msg='Wire cut: the loop is broken, so <b>no current</b> and a dark bulb. The coil still makes <b>'+fv(V)+' V</b>, but charges cannot go round. The pinwheel spins freely: <b>'+fm(f)+' turns a second</b> (joined, it would be '+fm(fB(w,false))+').';
      }else if(!prev&&!again)msg='The wind spins the pinwheel <b>'+fm(f)+' turns a second</b>. The coil makes <b>'+fv(V)+' V</b> and the bulb glows. No battery! Now try cutting the wire.';
      else if(!prev)msg='Same settings, same result: <b>'+fm(f)+' turns a second</b> and <b>'+fv(V)+' V</b>. Change one thing!';
      else if(dd===1&&prev.cut!==cut){st.sawLoad=true;msg='Wire joined: the bulb glows, and the pinwheel slows to <b>'+fm(f)+' turns a second</b> (it was '+fm(prev.f)+'). The bulb takes energy from the wind.';}
      else if(dd===1&&prev.w!==w){msg=cap(WND[w-1])+': <b>'+fm(f)+' turns a second</b> and <b>'+fv(V)+' V</b>. Before it was '+fv(prev.V)+' V. '+(w>prev.w?'More wind, a bigger voltage, a brighter bulb!':'Less wind, a smaller voltage, a dimmer bulb!');}
      else if(dd===1&&prev.m!==m)msg=m*10+' turns: <b>'+fv(V)+' V</b>, before '+fv(prev.V)+' V. '+(m>prev.m?'More turns, a brighter bulb!':'Fewer turns, a dimmer bulb!');
      else if(dd===1&&prev.S!==S)msg=(S>1?'Two magnets':'One magnet')+': <b>'+fv(V)+' V</b>, before '+fv(prev.V)+' V. '+(S>prev.S?'A stronger magnet, a brighter bulb!':'A weaker magnet, a dimmer bulb!');
      else msg=fm(f)+' turns a second, <b>'+fv(V)+' V</b>. The wind pays for the light.';
      if(w===1&&!cut)msg+=' The toy shows a steady glow. A real bulb in a breeze may do something odd!';
      st.runsB++;st.cel=1.2;SFX.ding();
      api.say(msg,'zara');
      api.ran(infoB(f));
    }
    function go(){
      if(st.mode==='A'){
        st.ph='in';st.pt=0;st.mx=MX0;st.pmx=MX0;st.tx=MX0;st.vs=0;st.drag=false;SFX.swish();
      }else if(st.wind){st.wind=false;st.wt=0;st.sig='';SFX.pop();}
      else{st.wind=true;st.wt=0;st.sig='';st.stab=0;st.said=false;SFX.whoosh();}
      setGo();
    }

    goBtn=api.button('▶ GO!',go,'go big');
    api.button('🔀 Next experiment',function(){setMode(st.mode==='A'?'B':'A');SFX.pop();});
    api.stepper('Speed of the push',1,3,2,function(v){touchA();st.sp=v;if(st.mode!=='A')setMode('A');SFX.pop();});
    api.stepper('Turns of wire',1,3,2,function(v){touchA();st.ti=v;SFX.pop();});
    api.stepper('Magnets',1,2,1,function(v){touchA();st.mg=v;SFX.pop();});
    api.stepper('Wind',1,3,2,function(v){st.wd=v;if(st.mode!=='B')setMode('B');SFX.pop();});
    api.toggle('✂ Cut the wire',function(on){st.cut=on;if(st.mode!=='B')setMode('B');SFX.pop();});
    api.toggle('🧲 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({
      down:function(x,y){
        if(st.mode==='A'){
          if(y<84||y>204||x>330)return;
          st.ph='idle';st.drag=true;st.tx=clamp(x,MX0,MXM);st.dragPk=0;
        }else if(Math.hypot(x-PX,y-PY)<PR+10)go();
      },
      move:function(x){if(st.drag)st.tx=clamp(x,MX0,MXM);},
      up:function(){
        if(!st.drag)return;
        st.drag=false;
        if(st.dragPk>=1){
          if(!st.dragSaid){st.dragSaid=true;api.say('You moved the magnet yourself, and the needle moved only while it moved! Faster fingers, bigger voltage. Press GO! to watch a whole stroke.','zara');}
          api.ran(infoA());
        }
        st.dragPk=0;
      }
    });

    /* ---------- time ---------- */
    function tickA(dt){
      var d=VPX*st.sp,v,diff,step,tgt;
      if(st.ph==='in'){st.mx+=d*dt;st.pt+=dt;if(st.mx>=MX1){st.mx=MX1;st.ph='still';st.pt=0;}}
      else if(st.ph==='still'){st.pt+=dt;if(st.pt>=PAUSE){st.ph='out';st.pt=0;}}
      else if(st.ph==='out'){st.mx-=d*dt;if(st.mx<=MX0){st.mx=MX0;st.ph='idle';finishA();}}
      else if(st.drag){diff=st.tx-st.mx;step=clamp(diff,-VMAX*dt,VMAX*dt);st.mx+=step;}
      v=(st.mx-st.pmx)/dt;st.pmx=st.mx;
      st.vs+=(v-st.vs)*Math.min(1,dt/.09);
      if(Math.abs(st.vs)<.5&&Math.abs(v)<.5)st.vs=0;
      st.V=.5*st.ti*st.mg*(st.vs/VPX);
      if(st.drag)st.dragPk=Math.max(st.dragPk,Math.abs(st.V));
      tgt=clamp(st.V/9,-1,1)*75;
      st.nv+=(-(st.nd-tgt)*90-st.nv*9)*dt;st.nd+=st.nv*dt;
      st.flow+=st.V*12*dt;
    }
    function tickB(dt){
      var w=st.wd,tgt=st.wind?fB(w,st.cut):0,sg;
      if(st.wind){st.wt+=dt;if(st.wt>=WINDT){st.wind=false;st.wt=0;st.sig='';setGo();}}
      st.f+=(tgt-st.f)*Math.min(1,dt*1.6);
      if(Math.abs(st.f-tgt)<.005)st.f=tgt;
      st.ang+=st.f*2*PI*dt;
      st.cloud+=dt*(st.wind?18*w:4);
      sg=st.wind?(w+'|'+st.ti+'|'+st.mg+'|'+(st.cut?1:0)):'';
      if(sg!==st.sig){st.sig=sg;st.stab=0;st.said=false;}
      else if(st.wind){st.stab+=dt;if(!st.said&&st.stab>=2&&Math.abs(st.f-tgt)<.03){st.said=true;settleB();}}
    }
    api.onTick(function(dt){
      dt=clamp(dt,.001,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.mode==='A')tickA(dt);else tickB(dt);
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
    function poly(a,col,w){
      var n;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(a[0].x,a[0].y);for(n=1;n<a.length;n++)ctx.lineTo(a[n].x,a[n].y);ctx.stroke();
    }
    function head(x,y,dir,col){
      ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x+dir*9,y);ctx.lineTo(x-dir*5,y-7);ctx.lineTo(x-dir*5,y+7);ctx.closePath();ctx.fill();
    }
    /* the coil seen from the front: x moves along the coil, y goes round it, z tells front (above 0) from back */
    function helix(T){
      if(helixCache[T])return helixCache[T];
      var pts=[],N=T*14,n,u,th;
      for(n=0;n<=N;n++){u=n/N;th=2*PI*T*u;pts.push({x:CX0+(CX1-CX0)*u,y:CY+CR*Math.cos(th),z:Math.sin(th)});}
      helixCache[T]=pts;return pts;
    }
    function strands(hx,front){
      var n,a,b,z,lw=st.ti>=3?2.6:3.4;
      ctx.lineCap='round';
      for(n=0;n<hx.length-1;n++){
        a=hx[n];b=hx[n+1];z=a.z+b.z;
        if((z>=0)!==front)continue;
        ctx.strokeStyle=front?CU:CUD;ctx.lineWidth=lw;
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
    }
    function loopAt(s){
      var n,u,a,b;
      s=((s%LTOT)+LTOT)%LTOT;
      for(n=1;n<=LOOP.length;n++)if(s<=LCUM[n]){
        a=LOOP[n-1];b=LOOP[n%LOOP.length];u=(s-LCUM[n-1])/((LCUM[n]-LCUM[n-1])||1);
        return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u};
      }
      return LOOP[0];
    }
    /* a bar magnet: the left half is blue (the south pole S) and the right half is red (the north pole N) */
    function bar(x,y,hl,ht){
      ctx.fillStyle='rgba(60,30,10,.22)';rr2(x-hl+3,y-ht+5,2*hl,2*ht,6);ctx.fill();
      rr2(x-hl,y-ht,2*hl,2*ht,6);ctx.fillStyle=BLU;ctx.fill();
      ctx.fillStyle=RED;ctx.beginPath();ctx.moveTo(x,y-ht);ctx.lineTo(x+hl-6,y-ht);ctx.arcTo(x+hl,y-ht,x+hl,y-ht+6,6);ctx.lineTo(x+hl,y+ht-6);ctx.arcTo(x+hl,y+ht,x+hl-6,y+ht,6);ctx.lineTo(x,y+ht);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x-hl+5,y-ht+2,2*hl-10,3);
    }

    /* ---------- experiment A: a magnet and a coil ---------- */
    function drawMeter(){
      var n,a,sx,sy,ang;
      ctx.fillStyle='rgba(60,30,10,.2)';rr2(MBX+4,MBY+6,MBW,MBH,14);ctx.fill();
      rr2(MBX,MBY,MBW,MBH,14);ctx.fillStyle='#4a4f57';ctx.fill();
      rr2(MBX+8,MBY+8,MBW-16,MBH-48,10);ctx.fillStyle='#fff6dc';ctx.fill();
      ctx.strokeStyle='#8a6a2a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(PVX,PVY,RAD,-PI/2-75*PI/180,-PI/2+75*PI/180);ctx.stroke();
      for(n=-2;n<=2;n++){
        a=(n*37.5)*PI/180;sx=Math.sin(a);sy=-Math.cos(a);
        line2(PVX+sx*(RAD-9),PVY+sy*(RAD-9),PVX+sx*RAD,PVY+sy*RAD,'#8a6a2a',3);
      }
      txt('0',PVX,PVY-RAD-8,17,INK,'center');
      txt('−',PVX-44,PVY-10,20,INK,'center');txt('+',PVX+44,PVY-10,20,INK,'center');
      ang=st.nd*PI/180;
      ctx.strokeStyle=RED;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(PVX,PVY);ctx.lineTo(PVX+Math.sin(ang)*NLEN,PVY-Math.cos(ang)*NLEN);ctx.stroke();
      circ(PVX,PVY,7,'#4a4f57');
      circ(370,228,5,'#d9b36a','#8a6a2a',1.5);circ(464,228,5,'#d9b36a','#8a6a2a',1.5);
      chip(sv(st.V)+' V',PVX,218,'center',CW,INK,20);
    }
    function drawDots(){
      var n,p,s,moving=Math.abs(st.V)>=.05;
      ctx.globalAlpha=moving?1:.4;
      for(n=0;n<LTOT/GAP;n++){
        s=st.flow+n*GAP;p=loopAt(s);
        circ(p.x,p.y,4,moving?'#4aa3ff':'#8fb4d8','#ffffff',1.5);
      }
      ctx.globalAlpha=1;
    }
    function magnets(){
      var i;
      for(i=st.mg-1;i>=0;i--)bar(st.mx-i*4,CY-i*9,MLH,MHH);
      txt('S',st.mx-22,CY+7,20,'#ffffff','center');txt('N',st.mx+22,CY+7,20,'#ffffff','center');
    }
    function drawA(){
      var hx=helix(st.ti*10),n,i,s,face,mv,lab;
      /* the bench */
      ctx.fillStyle='#e6bd86';ctx.fillRect(0,0,520,340);
      ctx.strokeStyle='#d3a468';ctx.lineWidth=2;
      for(n=1;n<7;n++){ctx.beginPath();ctx.moveTo(0,n*52);ctx.lineTo(520,n*52);ctx.stroke();}
      ctx.strokeStyle='#a8723a';ctx.lineWidth=8;rr2(3,3,514,334,10);ctx.stroke();
      /* the cardboard tube the magnet slides in */
      rr2(20,CY-22,254,44,10);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fill();ctx.strokeStyle='#c9a36a';ctx.lineWidth=2;ctx.stroke();
      poly(WA,CUD,5);poly(WB,CUD,5);poly(WA,CU,3);poly(WB,CU,3);
      strands(hx,false);
      magnets();
      strands(hx,true);
      /* the magnet shows through the front of the coil while it is inside */
      ctx.save();ctx.beginPath();ctx.rect(CX0-2,CY-CR-4,CX1-CX0+4,2*CR+8);ctx.clip();ctx.globalAlpha=.6;magnets();ctx.restore();
      drawDots();
      drawMeter();
      /* what the magnet is doing */
      mv=Math.abs(st.vs)<3?'still':(st.vs>0?'in':'out');
      lab=mv==='still'?'Magnet STILL':(mv==='in'?'Magnet going IN':'Magnet going OUT');
      chip(lab,190,78,'center',mv==='still'?'#e3ecf5':'#fff0c2',mv==='still'?INK:'#7a4a12',18);
      if(st.show){
        for(i=0;i<2;i++){
          var rx=52+i*20,ry=30+i*14,col='rgba(40,110,200,.8)';
          ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(st.mx,CY,rx,ry,0,0,PI*2);ctx.stroke();
          head(st.mx,CY-ry,-1,col);head(st.mx,CY+ry,1,col);
        }
        outlined(mv==='still'?'a still field pushes nothing':'a moving field pushes charges',170,196,'#1f5fa6',17,'center');
      }
      face=st.cel>0?'cheer':(mv!=='still'?'wow':'happy');
      s=spr('biscuit',face);if(s)ctx.drawImage(s,60,262-(st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0),46,46);
      chip('Magnet and coil',6,30,'left',CW,INK,20);
      chip(st.ph!=='idle'?'Watch the needle':(st.drag?'Moving the magnet':'Press GO!, or drag the magnet'),514,30,'right',CW,INK,17);
      chip(st.ti*10+' turns, '+st.mg+(st.mg===1?' magnet':' magnets'),6,330,'left',CW,INK,17);
      chip('Push: '+SPD[st.sp-1],514,330,'right',CW,INK,17);
    }

    /* ---------- experiment B: the roof pinwheel ---------- */
    function drawBulb(b){
      var n,a,r;
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(BLX+3,BLY+34,22,5,0,0,PI*2);ctx.fill();
      if(b>0.02){
        circ(BLX,BLY,22+b*34,'rgba(255,222,90,'+(.18*b)+')');
        circ(BLX,BLY,22+b*18,'rgba(255,222,90,'+(.3*b)+')');
        ctx.strokeStyle='rgba(242,163,27,'+(.35+.6*b)+')';ctx.lineWidth=3;ctx.lineCap='round';
        for(n=0;n<9;n++){a=-PI*.95+n*PI*1.9/8;r=24+b*14;line2(BLX+Math.cos(a)*(24),BLY+Math.sin(a)*(24),BLX+Math.cos(a)*(r+4),BLY+Math.sin(a)*(r+4),'rgba(242,163,27,'+(.35+.6*b)+')',3);}
      }
      circ(BLX,BLY,19,b>0.02?'rgb('+Math.round(235+20*b)+','+Math.round(228+10*b)+','+Math.round(190-90*b)+')':'#d4dae2',b>0.02?'#d8a21a':'#8a95a0',3);
      rr2(BLX-9,BLY+16,18,14,3);ctx.fillStyle='#8a95a0';ctx.fill();
      ctx.strokeStyle=b>0.02?'#b8660e':'#8a95a0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(BLX-6,BLY+16);ctx.lineTo(BLX-4,BLY-2);ctx.lineTo(BLX+4,BLY-2);ctx.lineTo(BLX+6,BLY+16);ctx.stroke();
    }
    function drawB(){
      var w=st.wd,on=st.wind,f=st.f,V=volts(st.ti,st.mg,f),b=st.cut?0:clamp((V-.3)/2.4,0,1),g,n,a,x,y,ca=Math.abs(Math.cos(st.ang)),hw,wN,wS,m=st.ti,mm,s,face;
      g=ctx.createLinearGradient(0,0,0,250);g.addColorStop(0,'#bfe0f5');g.addColorStop(1,'#eaf4ff');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,250);
      cloud(((st.cloud+330)%640)-70,64,1.2);cloud(((st.cloud*.7+120)%640)-70,196,.9);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,250,520,90);ctx.fillStyle='#c4764a';ctx.fillRect(0,250,520,5);
      ctx.fillStyle='rgba(120,70,30,.2)';ctx.fillRect(130,256,2,84);ctx.fillRect(260,256,2,84);ctx.fillRect(390,256,2,84);
      /* the wind */
      if(on){
        for(n=0;n<5;n++){
          y=62+n*24;x=((st.clock*(70+55*w)+n*41)%72);
          line2(x-4,y,x+26,y,'rgba(70,120,170,.7)',4);
        }
      }
      /* the pole, the motor and the pinwheel */
      rr2(PX-4,130,8,122,3);ctx.fillStyle='#6b7480';ctx.fill();
      line2(PX+64,PY-13,PANX,PANY,'rgba(70,100,130,.55)',2,[6,6]);line2(PX+64,PY+13,PANX,PANY+PANH,'rgba(70,100,130,.55)',2,[6,6]);
      rr2(PX+4,PY-13,60,26,8);ctx.fillStyle='#4a4f57';ctx.fill();
      for(n=0;n<4;n++){
        a=st.ang+n*PI/2;
        ctx.fillStyle=BC[n];ctx.beginPath();ctx.moveTo(PX,PY);ctx.lineTo(PX+PR*Math.cos(a),PY+PR*Math.sin(a));ctx.lineTo(PX+PR*.72*Math.cos(a+1),PY+PR*.72*Math.sin(a+1));ctx.closePath();ctx.fill();
        ctx.strokeStyle='rgba(60,30,10,.35)';ctx.lineWidth=1.5;ctx.stroke();
      }
      circ(PX,PY,6,'#f2ece0','#6b7480',2);
      /* inside the motor: a coil that spins between the two magnets */
      panel(PANX,PANY,PANW,PANH,'rgba(255,253,246,.96)','#cfae86');
      txt('Inside the motor',PANX+PANW/2,PANY+24,17,'#7a4a12','center');
      wN=S1();wS=wN;
      rr2(PANX+12,92,wN,96,6);ctx.fillStyle=RED;ctx.fill();txt('N',PANX+12+wN/2,148,20,'#ffffff','center');
      rr2(PANX+PANW-12-wS,92,wS,96,6);ctx.fillStyle=BLU;ctx.fill();txt('S',PANX+PANW-12-wS/2,148,20,'#ffffff','center');
      if(st.show){
        for(n=0;n<3;n++){y=112+n*28;arrow(PANX+16+wN,y,PANX+PANW-16-wS,y,'rgba(47,111,184,.85)',3);}
      }
      line2(CCX,92,CCX,198,'#8a95a0',5);
      hw=Math.max(2,34*ca);
      for(mm=0;mm<m;mm++){
        s=mm*5*ca;
        if(hw-s<1.5)continue;
        rr2(CCX-hw+s,100+mm*5,2*(hw-s),80-mm*10,3);ctx.strokeStyle=mm%2?CUD:CU;ctx.lineWidth=4;ctx.stroke();
      }
      line2(CCX-8,196,288,PANY+PANH,CUD,3);line2(CCX+8,196,344,PANY+PANH,CUD,3);
      if(st.show)outlined('magnetic field',CCX,PANY+PANH-10,'#1f5fa6',17,'center');
      /* the two wires to the bulb, with a gap if the wire is cut */
      if(st.cut){
        poly([{x:288,y:PANY+PANH},{x:288,y:262}],CU,3);poly([{x:288,y:276},{x:288,y:310},{x:BLX-6,y:310}],CU,3);
        circ(288,262,3.5,'#d9b36a');circ(288,276,3.5,'#d9b36a');
        outlined('gap',270,274,'#b04a2f',17,'right');
      }else poly([{x:288,y:PANY+PANH},{x:288,y:310},{x:BLX-6,y:310}],CU,3);
      poly([{x:344,y:PANY+PANH},{x:344,y:310},{x:BLX+6,y:310}],CU,3);
      drawBulb(b);
      arrow(PX+50,150,PX+50,PY+16,'#4a2410',2.5);outlined('toy fan motor',PX+50,172,'#4a2410',17,'center');
      if(st.show){
        outlined('wind, then spin,',100,208,'#1f5fa6',17,'center');
        outlined('then electricity,',100,228,'#1f5fa6',17,'center');
        outlined('then light',100,248,'#1f5fa6',17,'center');
      }
      outlined((on?'Wind: ':'Wind setting: ')+WND[w-1],6,276,'#4a2410',17,'left');
      /* the words on the canvas */
      chip('Roof pinwheel',6,30,'left',CW,INK,20);
      chip(!on&&f<.05?'Wind OFF: press BLOW':(st.cut?'Wire cut: no current':(b>.02?'Bulb glowing':'Bulb too dim')),514,30,'right',st.cut&&(on||f>=.05)?'#fff0c2':CW,st.cut&&(on||f>=.05)?'#7a4a12':INK,17);
      chip(fm(f)+' turns a second',6,330,'left',CW,INK,17);
      chip('Voltage: '+fv(V)+' V',514,330,'right',CW,INK,17);
      face=st.cel>0?'cheer':(on?'wow':'happy');
      s=spr('biscuit',face);if(s)ctx.drawImage(s,452,262-(st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0),46,46);
    }
    function S1(){return st.mg===1?26:44;}

    api.onDraw(function(){
      if(st.mode==='A')drawA();else drawB();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred;
      var head=p==='moving'?'You guessed the needle moves only while the magnet moves. Right!':(p==='inside'?'You guessed the needle moves the whole time the magnet is inside. Not this time!':'You guessed the needle never moves without a battery. Not this time!');
      return head+' In the toy, 20 turns, 1 magnet and a medium push read <b>+'+V_DEF+' V</b> going in. At rest it read <b>0.0 V</b>. Coming out it read <b>−'+V_DEF+' V</b>.';}},
    {who:'zara',face:'cheer',say:'No battery needed! The magnet does not add any electricity. A moving magnet pushes the charges that are already in the {{coil}}. That push is a {{voltage}}, and in a complete loop it makes a {{current}} flow. This is {{induction}}.'},
    {who:'noor',face:'think',say:'But a still magnet is just as magnetic as a moving one. Why did the needle only move while the magnet was moving?'},
    {who:'zara',face:'smug',say:'Because the {{magnetic-field|magnetic field}} through the coil has to CHANGE. A moving magnet changes it. A still magnet does not. Pull the magnet OUT and the needle swings the other way, so the current goes the other way.'},
    {who:'zara',face:'cheer',say:'Three ways to a bigger voltage: push faster, use a stronger magnet, or add turns. 20 turns, 1 magnet: slow '+V_SLOW+' V, medium '+V_DEF+' V, fast '+V_FAST+' V. Medium, 1 magnet: 10 turns '+V_T10+' V, 30 turns '+V_T30+' V. Medium, 20 turns, 2 magnets: '+V_M2+' V.'},
    {who:'zara',face:'think',say:'Now the roof! The toy fan {{motor}} has a coil between magnets. The wind spins it through the field. That is a {{generator}}: a motor working backwards (I swapped its commutator for slip rings). A small one is a {{dynamo}}.'},
    {who:'noor',face:'smug',say:'But energy cannot come from nowhere. Chai does not appear from nowhere either. So where does the bulb’s energy come from?'},
    {who:'zara',face:'cheer',say:'From the WIND! A generator changes movement energy into electrical energy, and the bulb changes it into light and heat. In the toy’s strong wind, the pinwheel turned '+F_FREE+' times a second with the wire cut. With the bulb joined, only '+F_JOIN+'.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the magnet have to MOVE? A still magnet is just as strong!',a:'The coil only feels a push when the magnetic field through it is changing. A moving magnet makes the field change. A still magnet does not, however strong it is. It also works the other way round: hold the magnet still and move the coil. What counts is that one of them moves past the other. The magnet is not a battery: it stays just as strong. The energy comes from whoever does the moving.'},
    {q:'Why did the pinwheel spin slower when the bulb was joined?',a:'The bulb gets its light from the wind. A current in a coil that sits in a magnetic field makes a push on the coil. That push tries to slow the spin down. It is the same push that makes a motor spin. So the wind has to work harder. In the toy’s strong wind, the pinwheel turned '+F_FREE+' times a second with the wire cut, and '+F_JOIN+' with the bulb joined. (My toy keeps things simple: tidy numbers, and a steady glow. Real life is fussier.)'},
    {q:'Could the bulb light a fan that turns the pinwheel, round and round, for ever?',a:'No. Every time energy changes from one kind into another, some of it spreads out as heat. Wires warm up and parts rub together. So you always get less out than you put in. Energy is never made from nothing and it never disappears. You need the wind, or your legs, or falling water, to keep pushing.'},
    {q:'Are power stations just giant pinwheels with giant magnets?',a:'Nearly! Most power stations use steam, falling water or wind to turn a huge generator. In Pakistan, falling water at dams such as Tarbela turns generators. Fields of giant pinwheels in Sindh turn them with the wind. The big idea is the same as Zara’s toy: a coil spinning between magnets. (Zara changed her toy fan motor: smooth slip rings instead of the {{commutator}}, so its current is not kept one way. We will see why soon.)'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'gn-generator',uses:['generator'],q:'A machine that spins a coil between magnets to turn movement into electricity is called a ___.',
      bank:['battery','generator','compass'],a:'generator',
      why:'A generator turns movement energy into electrical energy. A battery gives energy from chemicals, and a compass is a tiny magnet that shows which way north is.'},
    {c:'gn-induce',uses:['induction'],q:'Sami pushes a magnet into a coil joined to a meter, then holds it still inside the coil. What does the needle do while he holds it still?',
      opts:[{t:'It stays over to one side, because the magnet is inside',m:'gn-still-works'},'It goes back to zero, and stays there while he holds it',{t:'It climbs higher, as the magnet pours its electricity in',m:'gn-magnet-battery'}],a:1,
      why:'A still magnet makes no voltage, because nothing is changing. The needle swings only while the magnet moves. In the toy, the meter read 0.0 V while the magnet rested. The magnet holds no electricity: it only pushes the charges that are already in the wire.'},
    {type:'teach',c:'gn-generator',uses:['generator'],q:'(Biscuit asks: “Mrrow? The roof bulb has no battery at all. So how does it light?”) What do you teach her?',
      opts:[{t:'The wind blows along the wires and then into the bulb',m:'gn-wind-travels'},{t:'A tiny battery must be hiding somewhere inside the motor',m:'gn-need-battery'},'The spinning coil pushes the charges round the wire'],a:2,
      why:'The wind only turns the pinwheel. The spinning coil, moving through the magnets’ field, pushes the charges round the wire by induction. There is no hidden battery, and no wind in the wire: the motor is working as a generator.'},
    {type:'order',c:'gn-generator',uses:['induction'],q:'Put these in order, from the wind to the glowing bulb.',
      items:['The wind pushes the pinwheel round','The pinwheel spins the coil between the magnets','Induction makes a voltage in the coil','A current flows round the loop of wire','The bulb glows'],
      why:'The wind moves the pinwheel, and the pinwheel spins the coil. Induction makes a voltage in the spinning coil. The voltage pushes a current round the complete loop, and the bulb glows.'},
    {c:'gn-induce',uses:['induction'],q:'Noor pushes a magnet into a coil and the needle swings right. She then pulls the magnet back out at the same speed. What does the needle do?',
      opts:['It swings left, as the push on the charges reverses',{t:'It swings right again, because it is the same magnet',m:'gn-one-way'},{t:'It stays at zero, as pulling out makes no voltage',m:'gn-one-way'}],a:0,
      why:'Moving the magnet the other way pushes the charges the other way, so the current reverses and the needle swings left. In the toy, going in swung the needle right and coming out swung it left.'},
    {type:'num',c:'gn-induce',uses:['voltage'],q:'In the toy, 10 turns of wire, 1 magnet and a medium push gave 1 volt. Zara uses 30 turns, with the same magnet and the same push. How many volts now?',
      a:3,unit:'volts',min:0,max:8,step:1,wrong:{'1':'gn-same-size'},
      why:'Three times the turns makes three times the voltage: 30 turns gave '+V_T30+' V. Turns, speed and the strength of the magnet all change the size of the voltage. (An answer of 1 says that nothing changes.)'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {c:'gn-induce',q:'Rani has one coil and one magnet. Which of these will give a bigger voltage?',opts:[{t:'Rest the magnet inside for longer',m:'gn-still-works'},{t:'Nothing: it is always the same size',m:'gn-same-size'},'Move the magnet in much faster'],a:2,why:'A faster movement makes a bigger voltage. A magnet that rests makes no voltage at all.'},
    {c:'gn-induce',q:'This time the magnet is held still, and the coil is moved quickly over it. What happens?',opts:['A voltage is made while the coil moves','No voltage, as the magnet never moves',{t:'A voltage goes on after the coil stops',m:'gn-still-works'}],a:0,why:'What counts is that one moves past the other. When the movement stops, the voltage stops.'},
    {c:'gn-generator',q:'Sami turns a dynamo by hand and its lamp lights. Where does the energy come from?',opts:[{t:'From the dynamo, which makes new energy',m:'gn-makes-energy'},'From Sami’s arm as it turns the dynamo',{t:'From a tiny battery inside the dynamo',m:'gn-need-battery'}],a:1,why:'A dynamo changes movement energy into electrical energy. Sami’s arm does the moving.'},
    {c:'gn-generator',q:'A water wheel turns a generator that lights a lamp. Then the water stops flowing. What happens?',opts:['The coil stops turning, so the lamp goes out',{t:'It stays lit: a generator makes new energy',m:'gn-makes-energy'},{t:'A battery takes over and keeps it lit',m:'gn-need-battery'}],a:0,why:'With no falling water, the coil does not spin, so no voltage is made. A generator has no battery.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'gn-induce',uses:['induction'],q:'A simple shake torch has no battery. A magnet slides to and fro inside a coil when you shake it, and the lamp lights. You stop shaking and the lamp goes out. Why?',
      opts:[{t:'The torch’s hidden battery has gone flat',m:'gn-need-battery'},{t:'Shaking has used up all the electricity in the magnet',m:'gn-magnet-battery'},'The magnet has stopped moving, so no voltage is made'],a:2,
      why:'A voltage is made only while the magnet moves through the coil. When the shaking stops, nothing changes, so the voltage and the current stop. The magnet does not run out of electricity, and there is no battery.'},
    {c:'gn-generator',uses:['dynamo'],q:'A bicycle dynamo lights the lamp while the wheel turns. Sami pedals faster. What happens to the lamp?',
      opts:[{t:'It stays the same, because speed makes no difference',m:'gn-same-size'},'It gets brighter: faster spinning makes more voltage','It gets dimmer, because the wheel is harder to turn'],a:1,
      why:'A faster spin makes a bigger voltage, so the lamp gets brighter. The wheel is a little harder to turn with the lamp on, but that does not make the lamp dim. The voltage depends on the speed, the magnet and the turns of wire.'},
    {type:'fill',c:'gn-generator',uses:['dynamo'],q:'A small generator that lights a bicycle lamp when the wheel turns is called a ___.',
      bank:['resistor','dynamo','electromagnet'],a:'dynamo',
      why:'A dynamo is a small generator. A resistor holds back current. An electromagnet is a coil with an iron core, and it is a magnet only while a current flows.'},
    {c:'gn-generator',uses:['generator'],q:'A wind farm has giant pinwheels joined to generators. A visitor says: “They make energy from nothing!” What is true?',
      opts:['They change the wind’s movement into electricity',{t:'Yes: a generator can make brand new energy',m:'gn-makes-energy'},{t:'The wind itself runs along the cables to the houses',m:'gn-wind-travels'}],a:0,
      why:'A generator changes movement energy into electrical energy. It never makes energy from nothing, and the wind does not travel along the cables: the wind only turns the pinwheel.'}
  ],

  gadget:{id:'dynamo',name:'Pinwheel Dynamo',line:'Khala Zara hangs a tiny pinwheel with a motor and a bulb on the wall. “Give it a good puff and the bulb glows,” she says. “Sami, you may blow. Biscuit may blow. Mr Gurgle may not. His breath smells of old samosa.”'},

  /* the cliffhanger: leads into chapter 9 (the blinking bulb) */
  next:{
    beats:[
      {who:'narrator',say:'Mystery solved! Zara hung a card on the pinwheel: “POWERED BY WIND.” Mr Gurgle pecked the card to see if it was a biscuit. Then the strong wind died down to a gentle breeze.'},
      {who:'narrator',say:'The pinwheel turned slowly, slowly. And the bulb began to BLINK. Bright, dark, bright, dark, like a tiny lighthouse. Then a gust came, the pinwheel whirled, and the bulb glowed steadily again.'},
      {who:'noor',face:'think',say:'In a gentle breeze it blinks. In a strong gust it glows steadily. Even Biscuit has noticed: she follows every blink with her head, like a very small judge at a tennis match.'},
      {who:'sami',face:'wow',say:'Why does it blink? A battery never blinks!'}
    ],
    teaser:'Next: the bulb that blinks like a lighthouse…'
  }
});
})();
