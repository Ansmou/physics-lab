/* Physics Lab: World 4 chapter 5, "The Dim Bulb" (voltage, resistance, and current = voltage ÷ resistance).
   Serial: "The Case of the Dancing Compass". World 4 "Sparks & Magnets", room 4.2.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'voltage',w:'voltage',say:'VOLE-tij',room:'4.2',mean:'The push that a battery gives to the tiny charges in a circuit. A bigger voltage is a bigger push. It is measured in volts.',ex:'A torch with two cells has a bigger voltage than a torch with one cell.',root:'Named after Alessandro Volta, an Italian scientist who made one of the first batteries more than 200 years ago.',ur:'وولٹیج',formal:'Voltage is the energy given to each unit of charge. The e.m.f. of a source (such as a battery) is the electrical work done by the source in moving unit charge round a complete circuit. The potential difference (p.d.) across a component is the work done by unit charge passing through it. Both are measured in volts (V). Cells joined in series add their e.m.f.s.'});
PL.word({id:'volt',w:'volt',say:'VOLT',room:'4.2',mean:'The unit for voltage. We write it V. One ordinary cell gives 1.5 volts.',ex:'A battery made of two cells gives 3 volts.',root:'The volt is named after Alessandro Volta, who built one of the first batteries.',ur:'وولٹ',formal:'The volt (V) is the unit of e.m.f. and potential difference. One volt is one joule of energy for each coulomb of charge (1 V = 1 J/C). A voltmeter measures voltage and is connected across a component.'});
PL.word({id:'resistance',w:'resistance',say:'ri-ZIS-tuns',room:'4.2',mean:'How hard it is for current to get through a part. With the same battery, a bigger resistance means a smaller current. It is measured in ohms.',ex:'The long, thin pencil lead has a big resistance, so the lamp is dim.',root:'From the Latin "resistere", which means "to stand against". It is something that stands in the way.',ur:'مزاحمت',formal:'Resistance is the opposition of a component to the flow of current. It is defined by R = V ÷ I and measured in ohms (Ω). For a metal wire, resistance increases when the wire is longer or thinner (a smaller cross-sectional area). At the same voltage, a larger resistance gives a smaller current.'});
PL.word({id:'ohm',w:'ohm',say:'OHM',room:'4.2',mean:'The unit for resistance. We write it with the Greek letter Ω. A bigger number of ohms holds the current back more.',ex:'A 6 ohm resistor holds back more current than a 3 ohm resistor.',root:'Named after Georg Ohm, a German teacher who measured how wires hold back current, about 200 years ago.',ur:'اوہم',formal:'The ohm (Ω) is the unit of resistance. A component has a resistance of 1 Ω if a voltage of 1 V across it gives a current of 1 A. Resistance in ohms = voltage in volts ÷ current in amperes.'});
PL.word({id:'resistor',w:'resistor',say:'ri-ZIS-ter',room:'4.2',mean:'A part that is made to hold back the current on purpose. Many resistors are tiny, with coloured stripes.',ex:'Zara put a resistor in the loop to make the lamp dimmer.',root:'From "resist", to stand against, and "-or", the thing that does it.',ur:'ریزسٹر',formal:'A resistor is a component with a known resistance. It limits the current in a circuit. A variable resistor has a resistance that can be changed. In a circuit diagram, a fixed resistor is drawn as a small rectangle.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ev-voltage',name:'Voltage: the battery’s push',world:'elec',room:'4.2',
  sum:'A battery gives the tiny charges in a circuit a push. The size of that push is the voltage, measured in volts (V). One cell gives 1.5 V, and cells joined in a row add up: two cells give 3 V. A bigger voltage means a bigger current round the same loop, and a brighter bulb. Voltage is the push, not the flow.',
  dinner:'A torch uses two cells of 1.5 volts, joined in a row. What is the push (the voltage) of the torch battery? If we could add a third cell, would the bulb get brighter or dimmer? (3 volts. Brighter, because the push would be 4.5 volts.)',
  home:'Ask a grown-up to show you a small torch and its batteries. Read the number on each battery (1.5 V is common). Count the batteries, which are usually joined in a row, and add the numbers: that is the push of the torch. Never connect wires to a wall socket. It pushes with about 230 volts, which is far too strong to touch.'});
NEXT.concept({id:'ev-resistance',name:'Resistance: holding the current back',world:'elec',room:'4.2',
  sum:'Resistance tells how hard it is for current to get through a part. It is measured in ohms (Ω). A longer or thinner wire has more resistance. With the same battery, a bigger resistance means a smaller current and a dimmer bulb. Current = voltage ÷ resistance: with 6 V and 3 Ω the current is 2 A. In a simple loop the current is the same everywhere.',
  dinner:'A 6 volt battery is joined to a 3 ohm resistor. How much current goes round? What happens if we swap in a 6 ohm resistor? (6 ÷ 3 = 2 amps. Then 6 ÷ 6 = 1 amp, which is half as much.)',
  home:'Blow through a wide straw, then through a thin coffee stirrer or a thin cocktail straw. The thin one is harder: it has more resistance, so less air gets through each second. A wire is like the straw, and the charges are like the air. Try a short thin straw and a long thin one: the long one is harder still.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ev-r-more',c:'ev-resistance',
  kid:'Lots of people think more resistance means more current, as if the pencil lead pushes the charges along. But resistance HOLDS BACK the current. With the same battery, a bigger resistance gives a smaller current, so the lamp goes dim.',
  parent:'Your child may think a part with more resistance lets more current through, mixing up resistance with a push.',
  talk:'Ask: “If a road gets narrower and bumpier, do more rickshaws get through each minute, or fewer?” Then link it to the pencil lead in the lamp loop.'});
NEXT.misc({id:'ev-same-i',c:'ev-resistance',
  kid:'Lots of people think the battery decides the current all by itself, so it is always the same. But the current depends on the battery’s push AND on how hard the whole loop is to get through (its resistance).',
  parent:'Your child may think the battery gives the same current whatever is in the loop, forgetting that resistance matters too.',
  talk:'Ask: “You push a toy rickshaw just as hard on a smooth road and on a road full of goats. Does it go equally fast?” The battery’s push is the same, but the loop is different.'});
NEXT.misc({id:'ev-v-flows',c:'ev-voltage',
  kid:'Lots of people think voltage is the electricity that flows round the loop. But voltage is the PUSH. What flows is the current: tiny charges moving. A bigger push (more voltage) makes more current flow.',
  parent:'Your child may say that voltage “flows” through wires or fills up a battery like water, mixing it up with current.',
  talk:'Ask: “In a water pump, what is the push, and what is the water that moves?” The pump is like the battery (the voltage). The moving water is like the current.'});
NEXT.misc({id:'ev-cells-longer',c:'ev-voltage',
  kid:'Lots of people think extra cells only make a battery last longer. But cells joined in a row ADD their pushes: two 1.5 V cells make 3 V. A bigger push makes a bigger current, and a brighter bulb.',
  parent:'Your child may think more cells just means a longer life, not a bigger voltage and a brighter bulb.',
  talk:'Ask: “Why do some torches need two or three batteries, not one?” Look at the numbers printed on the batteries and add them up.'});
NEXT.misc({id:'ev-thick-more',c:'ev-resistance',
  kid:'Lots of people think a thick wire holds back more current because there is more wire in the way. It is the other way round! A thick wire is like a wide road, with more room for the charges, so its resistance is smaller.',
  parent:'Your child may think a thicker wire has more resistance. A thinner or longer wire has more resistance.',
  talk:'Ask: “Is it easier to push a crowd through a wide gate or a narrow gate? Which one is like a thick wire?”'});
NEXT.misc({id:'ev-used-up',c:'ev-resistance',
  kid:'Lots of people think a bulb or a resistor uses up some of the current, so less comes out than goes in. But the current is the same all the way round a simple loop. What gets used is the ENERGY that the charges carry, which turns into light and heat.',
  parent:'Your child may think current is used up as it goes round a circuit. In a simple loop the current is the same everywhere. It is energy that is transferred.',
  talk:'Ask: “If ten rickshaws go into a bazaar lane, do ten come out again? What did the drivers lose on the way?” (Energy: they got tired, but nobody vanished.)'});
NEXT.misc({id:'ev-flip',c:'ev-resistance',
  kid:'Lots of people divide the wrong way round. The rule is current = voltage ÷ resistance. With 6 V and 3 Ω, that is 6 ÷ 3 = 2 A, not 3 ÷ 6. With the same battery, a bigger resistance must give a SMALLER current.',
  parent:'Your child may divide resistance by voltage instead of voltage by resistance when finding the current.',
  talk:'Ask: “If the resistance doubles, should the current go up or down?” Use that to check whether the sum was done the right way round.'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var CELL=1.5;                              /* one cell, in volts */
var RES=[1.5,3,6];                         /* the whole loop, bulb included: copper wire 1.5, resistor 3, pencil lead 6 (ohms) */
var AMP=function(cells,part){return cells*CELL/RES[part-1];};   /* current = voltage ÷ resistance */
function fm(x){return String(+(+x).toFixed(2));}
var A_COPPER2=fm(AMP(2,1)),A_PENCIL2=fm(AMP(2,3));              /* 2 cells: copper 2 A, pencil lead 0.5 A */

/* tiny pictures of a meter dial for the prediction buttons (the toy dial goes from 0 to 4 A; 8 A would be off the scale) */
function dialIcon(u,col){
  var a=Math.PI+u*Math.PI,x=50+Math.cos(a)*32,y=64+Math.sin(a)*32;
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 64 A38 38 0 0 1 88 64" fill="none" stroke="#d7e3ec" stroke-width="12" stroke-linecap="round"/><path d="M12 64 A38 38 0 0 1 88 64" fill="none" stroke="#8aa4b8" stroke-width="2" stroke-dasharray="3 12"/><line x1="50" y1="64" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="'+col+'" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="64" r="8" fill="#46647f"/><rect x="26" y="78" width="48" height="14" rx="7" fill="#fff6dc" stroke="#b89868" stroke-width="2"/></svg>';
}

NEXT.episode({
  id:'elec-voltage',title:'The Dim Bulb',world:'elec',room:'4.2',scene:'school',
  concepts:['ev-voltage','ev-resistance'],
  words:['voltage','volt','resistance','ohm','resistor'],

  /* 1. the story hook: picks up from the electromagnet chapter. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The lamp still glowed, but only a faint orange. A minute ago it shone bright, and the nail {{electromagnet}} held eight paperclips. Now Noor’s pencil lead sat in the loop, and only two paperclips still clung on.'},
    {who:'sami',face:'wow',say:'Same battery, but everything is weaker! The pencil is STEALING the electricity! Mr Gurgle, guard your lamp!'},
    {who:'narrator',say:'Biscuit pounced on the six fallen paperclips and dragged them to her basket. “Mrrow.” (Translation: “These are mine now.”) Mr Gurgle looked at his dim lamp. “Hroo.” (Translation: “That is not a night light. That is a night gloom.”)'},
    {who:'noor',face:'think',say:'Nothing is broken. The loop is still a full circle, and pencil lead is a {{conductor}}, so the current still goes round. But there is LESS of it. Why would a conductor make the current smaller?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Good question, Noor. The battery is the same, so the pencil lead must make it HARDER for the charges to get through. But how much harder? I need my meter, and my other spanner to open its box.'},
    {who:'narrator',say:'Zara patted her pockets, then her tool belt, then the whole science room. The other spanner was in her hand. Nobody said a word. Sami coughed. Biscuit examined her paw very carefully.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'My little meter shows the {{current}} in {{ampere|amps}}. Mr Gurgle’s night lamp takes only 0.3 amps, and a big push could break it. So I built a test loop with a tough bulb, and its numbers are bigger.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'My test loop has 2 cells (small batteries joined in a row) and a short copper wire. The meter reads <b>2 amps</b>. With the pencil lead in it, the loop is <b>4 times</b> harder to get through. Guess first!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'In Zara’s test loop, <b>2 cells</b> and a short copper wire make the meter read <b>'+A_COPPER2+' A</b>. With the pencil lead in it, the loop is <b>4 times</b> harder for the charges to get through. What will the meter read now?',
    c:'ev-resistance',truth:'less',
    opts:[
      {k:'more',label:'More: 8 A',icon:dialIcon(1,'#e2574c'),m:'ev-r-more'},
      {k:'same',label:'Same: 2 A',icon:dialIcon(.5,'#f2a31b'),m:'ev-same-i'},
      {k:'less',label:'Less: '+A_PENCIL2+' A',icon:dialIcon(.125,'#2e8a4f')}
    ]
  },
  toyTip:'Press the big switch button. Then change the cells and the part in the loop while it is on, and watch the meter. Try Show the idea, and the Goal game.',

  /* 3. the toy: a loop with cells, a bulb, a part you can swap, a switch and a current meter.
     Current = voltage ÷ resistance. Cells: 1.5 V each, 1 to 4 (so 1.5, 3, 4.5 or 6 V). The whole loop, bulb included, is 1.5 ohms with the copper wire,
     3 ohms with the resistor and 6 ohms with the pencil lead. The bulb glows in proportion to the current (a simple model). */
  toy:function(api){
    var st=api.state;
    var IMAX=4,PART=['copper wire','resistor','pencil lead'],WIG=[0,2.5,5.5],GOALS=[1,2,.5,3,.25,1.5];
    var LX=60,RX=320,TY=112,BY=252,PER=2*(RX-LX)+2*(BY-TY),NDOT=25,SPC=PER/NDOT;
    var SW1=90,SW2=150,CY=182,CH=28,BCX=190,BCY=84,MX=428,MY=172;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',OR='#d9731a',PU='#7a52c7',GR='#2e8a4f';
    var goBtn;
    ['happy','worry','wow','think'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    ['happy','think','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.cells=2;st.part=1;st.on=false;st.show=false;st.goalOn=false;st.goal=1;st.gi=-1;st.wins=0;st.gwon=false;st.gT=0;
    st.nv=0;st.clock=0;st.off=0;st.hold=0;st.done=false;st.log=[];st.cel=0;

    function V(){return st.cells*CELL;}
    function R(){return RES[st.part-1];}
    function amps(){return V()/R();}
    function reset(){st.on=false;st.hold=0;st.done=false;if(goBtn)goBtn.innerHTML='💡 SWITCH ON';}
    reset();
    api.cleanup=function(){reset();st.nv=0;};

    function times(a,b){var q=a/b;return q>1&&Math.abs(q-Math.round(q))<1e-9?Math.round(q):0;}
    function nextGoal(){
      st.gi=(st.gi+1)%GOALS.length;
      if(Math.abs(GOALS[st.gi]-amps())<1e-9)st.gi=(st.gi+1)%GOALS.length;
      st.goal=GOALS[st.gi];st.gwon=false;st.gT=0;
    }
    function flip(){
      st.on=!st.on;st.hold=0;st.done=false;
      if(goBtn)goBtn.innerHTML=st.on?'⏻ SWITCH OFF':'💡 SWITCH ON';
      if(st.on)SFX.swish();else SFX.pop();
    }
    function changed(){st.hold=0;st.done=false;SFX.pop();}

    /* what Zara says after each settled reading, always with the exact numbers the toy shows */
    function react(c,p){
      var eqs='<b>'+fm(c.v)+' V ÷ '+fm(c.r)+' Ω = '+fm(c.i)+' A</b>',k;
      function a(x){return '<b>'+fm(x)+' A</b>';}
      if(!p)return 'The meter says <b>'+fm(c.i)+' A</b>. The cells push with <b>'+fm(c.v)+' V</b> (V measures the push). The loop holds the current back by <b>'+fm(c.r)+' Ω</b> (Ω measures the hold-back). '+(c.r===6?'Now try the copper wire!':'Now try the pencil lead!');
      if(p.v===c.v&&p.r===c.r)return 'The same settings give the same reading: '+eqs+'. Now change the cells or the part!';
      if(p.v===c.v){
        if(c.r>p.r){k=times(c.r,p.r);return 'The same battery, MORE resistance: the current fell from '+a(p.i)+' to '+a(c.i)+', and the bulb is dimmer. '+(k?'It is '+k+' times harder to get through, so the current is '+k+' times smaller.':eqs+'.');}
        k=times(p.r,c.r);return 'The same battery, LESS resistance: the current rose from '+a(p.i)+' to '+a(c.i)+', and the bulb is brighter. '+(k?'It is '+k+' times easier to get through, so the current is '+k+' times bigger.':eqs+'.');
      }
      if(p.r===c.r){
        if(c.v>p.v){k=times(c.v,p.v);return 'MORE cells, a bigger push: the current rose from '+a(p.i)+' to '+a(c.i)+', and the bulb is brighter. '+(k?'The push is '+k+' times bigger, so the current is '+k+' times bigger.':eqs+'.');}
        k=times(p.v,c.v);return 'FEWER cells, a smaller push: the current fell from '+a(p.i)+' to '+a(c.i)+', and the bulb is dimmer. '+(k?'The push is '+k+' times smaller, so the current is '+k+' times smaller.':eqs+'.');
      }
      return 'You changed both! The push is <b>'+fm(c.v)+' V</b>, the loop is <b>'+fm(c.r)+' Ω</b>, so '+eqs+'. The bulb is '+(Math.abs(c.i-p.i)<1e-9?'just as bright as before: the push and the hold-back changed together, so the current stayed the same':(c.i>p.i?'brighter':'dimmer')+' than before')+'.';
    }
    function info(c){
      var i,j,a,b,vv=false,vr=false;
      for(i=0;i<st.log.length;i++)for(j=i+1;j<st.log.length;j++){a=st.log[i];b=st.log[j];if(a.r===b.r&&a.v!==b.v)vv=true;if(a.v===b.v&&a.r!==b.r)vr=true;}
      return {v:c.v,r:c.r,i:c.i,n:st.log.length,vv:vv,vr:vr,won:st.wins};
    }
    /* the needle has settled: this is a real reading */
    function record(){
      var c={v:V(),r:R(),i:amps()},p=st.log.length?st.log[st.log.length-1]:null;
      st.log.push(c);SFX.ding();
      if(distinct()>1)api.ran(info(c));   /* one reading shows no pattern: the button unlocks after two different readings */
      api.say(react(c,p),'zara');
    }
    function distinct(){
      var seen={},n=0,k;
      for(k=0;k<st.log.length;k++){if(!seen[st.log[k].v+'|'+st.log[k].r]){seen[st.log[k].v+'|'+st.log[k].r]=1;n++;}}
      return n;
    }
    function win(){
      st.gwon=true;st.wins++;st.cel=2.2;st.gT=2.6;SFX.tada();
      if(distinct()>1)api.ran(info({v:V(),r:R(),i:amps()}));
      api.say('Goal reached: <b>'+fm(st.goal)+' A</b>, with <b>'+fm(V())+' V</b> and <b>'+fm(R())+' Ω</b>! Here comes a new goal.','zara');
    }

    goBtn=api.button('💡 SWITCH ON',flip,'go big');
    api.stepper('Cells in the battery',1,4,2,function(v){st.cells=v;changed();});
    api.stepper('Part in the loop',1,3,1,function(v){st.part=v;changed();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.toggle('🎯 Goal game',function(on){
      st.goalOn=on;SFX.pop();
      if(on){nextGoal();api.say('Goal game! Make the meter read exactly <b>'+fm(st.goal)+' A</b>. Switch on, then change the cells and the part.','zara');}
    });
    api.onPointer({down:function(x,y){if(x>66&&x<176&&y>212&&y<294)flip();}});

    api.onTick(function(dt){
      var sp=amps(),tg=st.on?sp:0;
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      st.nv+=(tg-st.nv)*Math.min(1,dt*6);
      if(Math.abs(tg-st.nv)<.005)st.nv=tg;
      st.off=(st.off+dt*55*st.nv)%PER;
      if(st.on&&Math.abs(st.nv-sp)<.01)st.hold+=dt;else st.hold=0;
      if(st.hold>=.9&&!st.done){st.done=true;record();}
      if(st.goalOn&&!st.gwon&&st.on&&st.hold>=.9&&Math.abs(sp-st.goal)<1e-9)win();
      if(st.gwon){st.gT-=dt;if(st.gT<=0&&st.goalOn)nextGoal();}
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function mixc(a,b,t){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);function ch(s){return Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t);}return 'rgb('+ch(16)+','+ch(8)+','+ch(0)+')';}
    function pathPt(s){
      s=((s%PER)+PER)%PER;
      if(s<RX-LX)return {x:LX+s,y:BY,seg:0};
      s-=RX-LX;
      if(s<BY-TY)return {x:RX,y:BY-s,seg:1};
      s-=BY-TY;
      if(s<RX-LX)return {x:RX-s,y:TY,seg:2};
      s-=RX-LX;
      return {x:LX,y:TY+s,seg:3};
    }
    function wire(x1,y1,x2,y2){line2(x1,y1,x2,y2,'#8f5420',9);line2(x1,y1,x2,y2,'#d9873a',7);line2(x1,y1,x2,y2,'#f2bd82',2);}
    function glow(){return st.nv>.01?clamp(.35+.65*st.nv/IMAX,0,1):0;}   /* how lit the bulb looks: dim still shows a warm glow, 4 A is full */

    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,300);g.addColorStop(0,'#232c52');g.addColorStop(1,'#46568a');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,300);
      ctx.fillStyle='#8a5530';ctx.fillRect(0,300,520,40);ctx.fillStyle='#a8683a';ctx.fillRect(0,300,520,5);
      rr2(8,46,504,250,16);ctx.fillStyle='#f6ecd2';ctx.fill();ctx.strokeStyle='#b88a52';ctx.lineWidth=4;ctx.stroke();
    }
    function drawWires(){
      var n=st.cells,bt=CY-n*CH/2,bb=CY+n*CH/2;
      ctx.lineCap='round';
      wire(LX,TY,LX,bt);wire(LX,bb,LX,BY);
      wire(LX,BY,SW1,BY);wire(SW2,BY,RX,BY);
      wire(RX,BY,RX,216);wire(RX,148,RX,TY);
      wire(LX,TY,176,TY);wire(204,TY,RX,TY);
    }
    function drawBattery(){
      var n=st.cells,bt=CY-n*CH/2,bb=CY+n*CH/2,k,y0;
      for(k=0;k<n;k++){
        y0=bt+k*CH;
        rr2(43,y0+1,34,CH-2,5);ctx.fillStyle='#f2c14e';ctx.fill();ctx.strokeStyle='#a8741a';ctx.lineWidth=2.5;ctx.stroke();
        txt(fm(CELL),60,y0+CH/2+6,17,'#6a3f0a','center');
      }
      for(k=0;k<n;k++){y0=bt+k*CH;rr2(54,y0-3,12,5,2);ctx.fillStyle='#c9d2da';ctx.fill();}
      txt('+',90,bt+8,20,'#c0392b','center');
      txt('−',90,bb-2,20,'#2b5fa8','center');
      if(st.show)arrow(24,bt+4,24,bb-4,OR,6);
    }
    function drawBulb(){
      var g=glow(),r=22,rad,gr,k,an,len,t;
      if(g>0){
        rad=30+44*g;gr=ctx.createRadialGradient(BCX,BCY,4,BCX,BCY,rad);
        gr.addColorStop(0,'rgba(255,236,140,'+(.3+.5*g)+')');gr.addColorStop(1,'rgba(255,236,140,0)');
        ctx.fillStyle=gr;ctx.beginPath();ctx.arc(BCX,BCY,rad,0,Math.PI*2);ctx.fill();
        if(g>.6){
          ctx.lineCap='round';
          for(k=0;k<8;k++){an=k*Math.PI/4+.4;len=6+18*(g-.6)/.4;line2(BCX+Math.cos(an)*(r+6),BCY+Math.sin(an)*(r+6),BCX+Math.cos(an)*(r+6+len),BCY+Math.sin(an)*(r+6+len),'rgba(255,200,40,.9)',4);}
        }
      }
      rr2(176,102,28,14,3);ctx.fillStyle='#9aa6b0';ctx.fill();ctx.strokeStyle='#5d6b7c';ctx.lineWidth=2.5;ctx.stroke();
      line2(178,106,202,106,'#5d6b7c',2);line2(178,111,202,111,'#5d6b7c',2);
      circ(BCX,BCY,r,mixc('#e9eef2','#fff3a8',g),'#8fa0ad',3);
      t=Math.min(1,g*2);
      ctx.strokeStyle=mixc('#6a5a4a','#ff7a10',t);ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(BCX-8,BCY+16);ctx.lineTo(BCX-8,BCY-2);ctx.quadraticCurveTo(BCX-4,BCY-10,BCX,BCY-2);ctx.quadraticCurveTo(BCX+4,BCY-10,BCX+8,BCY-2);ctx.lineTo(BCX+8,BCY+16);ctx.stroke();
      ctx.beginPath();ctx.arc(BCX-8,BCY-10,5,Math.PI*1.1,Math.PI*1.6);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.stroke();
    }
    function drawPart(){
      var p=st.part;
      ctx.lineCap='round';ctx.lineJoin='round';
      if(p===1){
        rr2(311,148,18,68,6);ctx.fillStyle='#e08a3c';ctx.fill();ctx.strokeStyle='#8a4a14';ctx.lineWidth=3;ctx.stroke();
        line2(317,156,317,208,'#ffd7a3',3);
      }else if(p===2){
        line2(RX,148,RX,158,'#7d8a96',5);line2(RX,206,RX,216,'#7d8a96',5);
        rr2(304,156,32,52,10);ctx.fillStyle='#ead5a6';ctx.fill();ctx.strokeStyle='#a8863f';ctx.lineWidth=3;ctx.stroke();
        ctx.fillStyle='#d9473f';ctx.fillRect(306,166,28,6);ctx.fillStyle='#6a3fa0';ctx.fillRect(306,178,28,6);ctx.fillStyle='#e0a41a';ctx.fillRect(306,190,28,6);
      }else{
        ctx.beginPath();ctx.moveTo(RX,148);ctx.lineTo(RX,154);ctx.lineTo(308,162);ctx.lineTo(332,174);ctx.lineTo(308,186);ctx.lineTo(332,198);ctx.lineTo(RX,208);ctx.lineTo(RX,216);
        ctx.strokeStyle='#2f2f38';ctx.lineWidth=8;ctx.stroke();
        ctx.strokeStyle='#8c8c9c';ctx.lineWidth=2;ctx.stroke();
      }
      txt(PART[p-1],308,242,18,INK,'right');
    }
    function drawSwitch(){
      ctx.lineCap='round';
      circ(SW1,BY,7,'#46647f','#2b3f55',2);circ(SW2,BY,7,'#46647f','#2b3f55',2);
      if(!st.on){line2(SW1,BY,SW2-8,BY-26,'#6b7885',9);line2(SW1,BY,SW2-8,BY-26,'#c9d2da',5);}
      else{line2(SW1,BY,SW2,BY,'#6b7885',9);line2(SW1,BY,SW2,BY,'#c9d2da',5);}
      if(!st.on&&!st.log.length)circ((SW1+SW2)/2,BY-10,26+Math.sin(st.clock*5)*3,null,'rgba(226,87,76,.7)',3);
      txt('Switch: '+(st.on?'ON':'OFF'),(SW1+SW2)/2,282,17,INK,'center');
    }
    function drawDots(){
      var n=st.cells,bt=CY-n*CH/2,bb=CY+n*CH/2,k,p,x,y,col=st.on?'#2f6fd0':'#8ea6d6';
      for(k=0;k<NDOT;k++){
        p=pathPt(st.off+k*SPC);x=p.x;y=p.y;
        if(p.seg===3&&y>bt-3&&y<bb+3)continue;
        if(p.seg===0&&!st.on&&x>SW1&&x<SW2)continue;
        if(p.seg===1&&y>150&&y<214&&st.nv>.01){x+=Math.sin(st.clock*12+k*1.7)*WIG[st.part-1];y+=Math.cos(st.clock*9+k*2.3)*WIG[st.part-1]*.5;}
        circ(x,y,5,col,'#ffffff',1.5);
      }
    }
    function drawInside(){
      var s,face,sp=amps();
      if(st.show){
        /* three columns: push (volts), hold-back (ohms), flow (amps) */
        panel(100,122,200,98,'rgba(255,253,246,.97)','#cfae86');
        txt('push',128,147,17,OR,'center');txt('hold-back',198,147,17,PU,'center');txt('flow',270,147,17,GR,'center');
        txt(fm(V()),128,186,28,OR,'center');txt('÷',163,184,26,INK,'center');
        txt(fm(R()),198,186,28,PU,'center');txt('=',234,184,26,INK,'center');
        txt(st.on?fm(sp):'?',270,186,28,GR,'center');
        txt('volts',128,211,17,OR,'center');txt('ohms',198,211,17,PU,'center');txt('amps',270,211,17,GR,'center');
      }else{
        face=!st.on?'think':(sp<=.75?'worry':(sp<=2?'happy':'wow'));
        s=spr('gurgle',face);if(s)ctx.drawImage(s,112,150,64,64);
      }
    }
    function drawMeter(){
      var k,a,u=clamp(st.nv/IMAX,0,1),g=glow(),tx,ty;
      panel(342,56,168,236,'rgba(255,253,246,.97)','#cfae86');
      txt('Current meter',MX,80,17,INK,'center');
      ctx.lineCap='butt';
      ctx.strokeStyle='#d7e3ec';ctx.lineWidth=12;ctx.beginPath();ctx.arc(MX,MY,48,Math.PI,2*Math.PI);ctx.stroke();
      if(u>.003){ctx.strokeStyle='#f2b134';ctx.lineWidth=12;ctx.beginPath();ctx.arc(MX,MY,48,Math.PI,Math.PI+u*Math.PI);ctx.stroke();}
      for(k=0;k<=4;k++){
        a=Math.PI+k*Math.PI/4;
        line2(MX+Math.cos(a)*56,MY+Math.sin(a)*56,MX+Math.cos(a)*64,MY+Math.sin(a)*64,'#46647f',3);
        txt(String(k),MX+Math.cos(a)*76,MY+Math.sin(a)*76+6,17,INK,'center');
      }
      a=Math.PI+u*Math.PI;tx=MX+Math.cos(a)*50;ty=MY+Math.sin(a)*50;
      ctx.lineCap='round';line2(MX,MY,tx,ty,'#e2574c',5);circ(MX,MY,8,'#46647f','#2b3f55',2);
      txt((st.on?fm(amps()):'0')+' A',MX,222,28,st.on?GR:'#7a8896','center');
      txt('Bulb brightness',MX,252,17,INK,'center');
      rr2(358,260,140,16,8);ctx.fillStyle='#e6edf2';ctx.fill();
      if(st.nv>.01){rr2(358,260,Math.max(16,140*clamp(st.nv/IMAX,0,1)),16,8);ctx.fillStyle='#f2b134';ctx.fill();}
    }
    function drawHud(){
      var s,face,bounce;
      chip('Battery '+fm(V())+' V',6,30,'left',CREAM,'#9a4a0a',20);
      chip('Loop '+fm(R())+' Ω',460,30,'right',CREAM,'#5a3a9a',20);
      if(st.goalOn){
        if(st.gwon)chip('Goal reached!',240,30,'center','#e3f4d8',GR,18);
        else chip('Goal: '+fm(st.goal)+' A',240,30,'center','#fff0c2','#7a4a12',18);
      }
      face=st.cel>0?'cheer':(st.on?'think':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,466,4-bounce,44,44);
      txt(captionText(),260,326,18,'#fff6e8','center');
    }
    function captionText(){
      if(!st.on)return st.log.length?'Switch on again, or change a setting':'Press the big button, or tap the switch';
      if(st.hold<.9)return 'The meter is settling…';
      return st.goalOn?'Change the cells or the part to reach the goal!':'Now change the cells or the part!';
    }

    api.onDraw(function(){
      drawBack();
      drawWires();
      drawBattery();
      drawBulb();
      drawPart();
      drawSwitch();
      drawDots();
      drawInside();
      drawMeter();
      drawHud();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='less'?'You guessed <b>'+A_PENCIL2+' A</b>, and you were right!':(p==='same'?'You guessed <b>'+A_COPPER2+' A, the same</b>. Not this time!':'You guessed <b>8 A</b>. Not this time!');
      var tail=(L.i!=null)?' Your last try: <b>'+fm(L.i)+' A</b>.':'';
      return head+' In the toy, 2 cells and the copper wire give <b>'+A_COPPER2+' A</b>. The pencil lead loop gives only <b>'+A_PENCIL2+' A</b>: 4 times harder to get through, so 4 times less current.'+tail;}},
    {who:'zara',face:'cheer',say:'Two things decide the current. First, the PUSH that the battery gives the tiny charges. Its size is the {{voltage}}, measured in {{volt|volts}}, written V. One cell gives 1.5 V, and cells joined in a row add up: 2 cells give 3 V.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'In the toy, with the copper wire, 1 cell (1.5 V) gives <b>'+fm(AMP(1,1))+' A</b>. 2 cells give <b>'+fm(AMP(2,1))+' A</b>. 3 cells give <b>'+fm(AMP(3,1))+' A</b>. 4 cells (6 V) give <b>'+fm(AMP(4,1))+' A</b>. A bigger push means more current. Voltage is the push. The current is the flow.'},
    {who:'sami',face:'wow',holds:{sami:'rickshaw'},say:'Like my clockwork rickshaw! Wind it tighter and it gets a bigger push. But in a narrow lane full of goats, it goes slow, however tight I wind it. Is the pencil lead a lane full of goats for the charges?'},
    {who:'zara',face:'cheer',say:'Exactly! How hard it is for current to get through is the {{resistance}}, measured in {{ohm|ohms}}, written Ω. A part made to hold current back on purpose is a {{resistor}}. A longer or thinner wire has more resistance.'},
    {who:'zara',face:'think',say:'The pencil lead is long and thin, so it is a natural resistor. The toy gives each whole loop ONE number, bulb included. It is <b>1.5 Ω</b> with the copper wire, <b>3 Ω</b> with the resistor and <b>6 Ω</b> with the pencil lead.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:function(E){
      var L=E.last||{};
      var tail=(L.i!=null)?' Your last try: <b>'+fm(L.v)+' ÷ '+fm(L.r)+' = '+fm(L.i)+' A</b>.':'';
      return 'Now join the two: <b>current = voltage ÷ resistance</b>. So 3 V ÷ 1.5 Ω = 2 A, but 3 V ÷ 6 Ω = 0.5 A. A smaller current means a dimmer lamp and a weaker {{electromagnet}}.'+tail;}},
    {who:'noor',face:'smug',say:'And look: the dots went round at the same speed everywhere. The current is the same all the way round a simple loop. The pencil did not steal it, and the bulb does not use it up. They use the charges’ ENERGY and turn it into light and heat.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does a pencil lead hold the current back more than copper?',a:'Inside a wire, the tiny charges keep bumping into the tiny {{particle|particles}} (atoms) of the material. Copper is a very good {{conductor}}, with few bumps, so its resistance is small. Pencil lead is graphite, the soft black stuff in a pencil. It is a conductor too, but a poorer one, and this lead is long and thin. More bumps, more resistance.'},
    {q:'Why must I never join both ends of a battery with just one wire and nothing else?',a:'A lone wire has almost no resistance. With almost no ohms, current = voltage ÷ resistance gives a huge current, and the wire and the battery get hot. Always keep a bulb or a resistor in the loop. And never touch wires to a wall socket: it pushes with about 230 volts, far too strong. A cell is a gentle 1.5 volts.'},
    {q:'Does the bulb use up the current?',a:'No. Every charge that goes into the bulb comes out of the other side. So the current is the same all the way round a simple loop. In the toy, the dots moved at the same speed everywhere. What the bulb uses is ENERGY. The charges carry energy from the battery, and the bulb turns it into light and heat.'},
    {q:'Why do two cells give 3 volts and not 1.5?',a:'Cells joined in a row add their pushes. It is like two friends pushing the same rickshaw, one behind the other: 1.5 V + 1.5 V = 3 V. In the toy, 4 cells gave 6 V. The toy bulb is very tough, much tougher than Mr Gurgle’s little night lamp. A little bulb is made for one size of push, and a much bigger push can break it.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'ev-voltage',uses:['voltage','volt'],q:'The size of the push that a battery gives to the charges is called its ___.',
      bank:['resistance','voltage',{t:'current',m:'ev-v-flows'}],a:'voltage',
      why:'Voltage is the push, measured in volts. The current is the flow of charges that the push makes. Resistance is how hard it is for the current to get through.'},
    {type:'teach',c:'ev-voltage',uses:['voltage'],q:'(Biscuit asks: “Mrrow? Why is a bulb brighter with 2 cells than with 1 cell?”) What do you teach her?',
      opts:[{t:'Two cells hold more electricity, so the light lasts longer',m:'ev-cells-longer'},'Two cells push harder, so more current goes round',{t:'More voltage flows out of the two cells into the bulb',m:'ev-v-flows'}],a:1,
      why:'Cells joined in a row add their pushes: 1.5 V + 1.5 V = 3 V. A bigger push makes a bigger current in the same loop, so the bulb is brighter. In the toy, 1 cell gave 1 A and 2 cells gave 2 A with the copper wire.'},
    {type:'num',hard:true,c:'ev-resistance',uses:['volt','ohm'],q:'A 6 volt battery is joined to a 3 ohm resistor. How much current goes round? Dial the amps.',
      a:2,unit:'amps',min:0,max:6,step:.5,wrong:{'0.5':'ev-flip'},
      why:'Current = voltage ÷ resistance = 6 ÷ 3 = 2 amps. Dividing the other way round (3 ÷ 6) would give a tiny 0.5 amps. With the same battery, a bigger resistance gives a smaller current. In the toy, 6 V and 3 Ω gave 2 A.'},
    {type:'order',c:'ev-resistance',uses:['resistance','ohm'],q:'Each loop has the same 6 volt battery. Put the loops in order, from the MOST current to the LEAST.',
      items:['A loop with 1.5 ohms','A loop with 3 ohms','A loop with 6 ohms'],
      why:'Less resistance lets more current through. 6 ÷ 1.5 = 4 amps. 6 ÷ 3 = 2 amps. 6 ÷ 6 = 1 amp. In the toy, the 1.5 Ω loop made the brightest bulb.'},
    {c:'ev-resistance',uses:['resistance'],q:'Two copper wires are the same length. One is thick and one is thin. Which has the LESS resistance?',
      opts:[{t:'The thin one: less wire is in the way',m:'ev-thick-more'},{t:'Both the same, because both are copper'},'The thick one: it has more room for charges'],a:2,
      why:'A thick wire is like a wide road: more room for the charges, so less resistance. A long or thin wire has more resistance. The pencil lead was long and thin, and graphite conducts less well than copper.'},
    {c:'ev-resistance',q:'In a simple loop, a meter just before the bulb reads 2 A. What does a meter read just AFTER the bulb?',
      opts:['Also 2 A: the same current goes round',{t:'Less than 2 A: the bulb used some up',m:'ev-used-up'},{t:'Nearly 0 A: the bulb used up almost all',m:'ev-used-up'}],a:0,
      why:'The current is the same everywhere in a simple loop. In the toy, the dots moved at the same speed all the way round the loop. The bulb does not use up current. It uses energy from the charges and turns it into light and heat.'}
  ],

  /* extra practice, used only in review */
  more:[
    {type:'num',c:'ev-voltage',q:'A toy robot needs a push of 7.5 volts. How many 1.5 volt cells must be joined in a row?',
      a:5,unit:'cells',min:0,max:15,step:1,
      why:'Cells in a row add their pushes. Five lots of 1.5 V make 7.5 V.'},
    {c:'ev-voltage',q:'The same bulb goes in two loops. Loop A has a 3 volt battery and Loop B has a 6 volt battery. What is true about Loop B?',
      opts:[{t:'It has the same current but lasts longer',m:'ev-cells-longer'},{t:'It has more voltage flowing round the loop',m:'ev-v-flows'},'It has more push, so more current flows'],a:2,
      why:'Voltage is the push. A bigger push makes a bigger current in the same loop.'},
    {type:'num',c:'ev-resistance',q:'A loop has a 12 volt battery. First its resistance is 2 ohms, then 4 ohms. By how many amps does the current fall?',
      a:3,unit:'amps',min:0,max:15,step:1,
      why:'First 12 ÷ 2 = 6 amps. Then 12 ÷ 4 = 3 amps. The current falls by 6 − 3 = 3 amps.'},
    {c:'ev-resistance',q:'Sami swaps the wire in a loop for one twice as long. The battery stays the same. What happens?',
      opts:['Resistance goes up, so the current falls',{t:'Resistance goes up, so the current rises',m:'ev-r-more'},{t:'The battery sets the current, so no change',m:'ev-same-i'}],a:0,
      why:'A longer wire has more resistance. With the same battery, less current gets through.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {type:'num',c:'ev-voltage',uses:['voltage','volt'],q:'A toy car runs on 3 cells of 1.5 volts each, joined in a row. What is the total voltage, in volts?',
      a:4.5,unit:'volts',min:0,max:9,step:.5,wrong:{'1.5':'ev-cells-longer'},
      why:'Cells in a row add their pushes: 1.5 + 1.5 + 1.5 = 4.5 volts. They do not just make the battery last longer.'},
    {c:'ev-resistance',uses:['resistance'],q:'Sami’s toy fan has a speed knob. Turning the knob adds more resistance to the loop. The battery stays the same. What happens to the fan?',
      opts:[{t:'It spins faster, as resistance pushes charges',m:'ev-r-more'},'It spins slower, because the current gets smaller',{t:'It spins the same, as the battery is the same',m:'ev-same-i'}],a:1,
      why:'More resistance means a smaller current when the battery stays the same, so the fan slows down. The battery’s push is the same, but it has a harder job getting charges through.'},
    {type:'fill',c:'ev-resistance',uses:['resistance','ohm'],q:'Resistance is measured in ___.',
      bank:['volts','amps','ohms'],a:'ohms',
      why:'Resistance is measured in ohms (Ω). Voltage is measured in volts (V), and current is measured in amps (A).'},
    {c:'ev-resistance',uses:['resistance','voltage'],q:'Why must you NEVER join the two ends of a battery with just one wire and nothing else?',
      opts:[{t:'The battery would fill up with too much voltage and then burst',m:'ev-v-flows'},'There is almost no resistance, so a huge current heats it',{t:'The wire would block the charges, so nothing would move at all'}],a:1,
      why:'A lone wire has almost no resistance. With almost no ohms, current = voltage ÷ resistance gives a huge current, and the wire and battery get hot. Always keep a bulb or a resistor in the loop.'}
  ],

  gadget:{id:'meter',name:'Little Meter',line:'Back home, Khala Zara hangs a little round meter on the wall, with a paper label in her writing: “1 cell = 1.5 V.” “Count the cells, add the numbers, and you know the push. And Sami: never, ever touch wires to the wall socket.”'},

  /* the cliffhanger: leads into chapter 6 (the party lights) */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Mystery solved: the pencil lead was a resistor! Now, a party tonight on our roof. I will string ten little fairy-light bulbs one after another along ONE loop of wire, and clip on the battery.'},
      {who:'narrator',scene:'roof',say:'That evening she hung the ten bulbs from the water tank to the washing line, like beads on one string. Click! They all lit up. They shone softly, a bit dimly. Mr Gurgle looked at them. “Hroo.” (Translation: “Acceptable.”)'},
      {who:'narrator',say:'Sami wanted to see what was inside a bulb. He unscrewed just ONE. Click! Every single light went out. The whole roof was dark, and a very quiet Biscuit sat in the dark.'},
      {who:'noor',face:'wow',say:'Khala! He broke the party!'}
    ],
    teaser:'A party on the roof, and then every light goes out…'
  }
});
})();
