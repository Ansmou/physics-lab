/* Physics Lab: World 4 chapter 10 of 12, "The Charger Brick" (transformers: two coils on an iron ring; the turns decide the volts; it needs a changing current).
   Serial: "The Case of the Windy Lights". World 4 "Sparks & Magnets", room 4.5.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'transformer',w:'transformer',say:'trans-FOR-mer',room:'4.5',mean:'A device with two coils of wire on one iron ring. It changes the size of a voltage. It only works with a current that keeps changing, such as a.c.',ex:'The charger brick has a transformer inside, which turns 230 volts into 5 volts.',root:'From "transform", which means "to change the shape or form of something". A transformer changes the size of a voltage.',ur:'ٹرانسفارمر',formal:'A transformer changes the size of an alternating voltage. It has two coils, the primary coil (input) and the secondary coil (output), wound on a soft iron core. An alternating current in the primary coil makes a changing magnetic field in the core, which induces an alternating voltage in the secondary coil. For an ideal transformer, Vp / Vs = Np / Ns, and the power in equals the power out (Vp × Ip = Vs × Is). A transformer does not work with direct current.'});
PL.word({id:'step-up',w:'step-up',say:'STEP-up',room:'4.5',mean:'A transformer that makes the voltage bigger. Its output coil has MORE turns than its input coil.',ex:'A power station uses a step-up transformer before the long cables.',root:'A step is one move up or down, like a step on a staircase. A step-up transformer climbs one step up in voltage.',ur:'وولٹیج بڑھانے والا',formal:'A step-up transformer has more turns on the secondary coil than on the primary coil, so the output voltage is greater than the input voltage. For an ideal transformer the current in the secondary coil is correspondingly smaller. Step-up transformers raise the voltage at power stations for transmission, which reduces the energy wasted as heat in the cables.'});
PL.word({id:'step-down',w:'step-down',say:'STEP-down',room:'4.5',mean:'A transformer that makes the voltage smaller. Its output coil has FEWER turns than its input coil.',ex:'A charger brick has a step-down transformer: 230 volts in, 5 volts out.',root:'A step is one move up or down, like a step on a staircase. A step-down transformer goes one step down in voltage.',ur:'وولٹیج گھٹانے والا',formal:'A step-down transformer has fewer turns on the secondary coil than on the primary coil, so the output voltage is smaller than the input voltage. Step-down transformers near homes reduce the high transmission voltage to a lower, safer voltage, and the transformer in a mobile phone charger reduces the mains voltage to a few volts.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'tr-turns',name:'Transformer: the turns decide the volts',world:'elec',room:'4.5',
  sum:'A transformer has two coils of wire on one iron ring. For a perfect transformer, volts out = volts in × turns on coil 2 ÷ turns on coil 1. With 12 V into 20 turns, 10 turns out gives 6 V. More turns on the output coil is a step-up transformer. Fewer is a step-down transformer. A charger brick steps mains 230 V down to 5 V.',
  dinner:'A charger brick says INPUT 230 V and OUTPUT 5 V. Which of its two coils has more turns of wire, and is it a step-up or a step-down transformer? (The input coil has more turns. It is a step-down transformer.)',
  home:'Ask a grown-up for two chargers that are NOT plugged in. Read the labels: INPUT volts and OUTPUT volts. Divide the input by the output, for example 230 ÷ 5 = 46. That is about how many times more turns the input coil has. Never open a charger and never plug one in for this.'});
NEXT.concept({id:'tr-ac',name:'A transformer needs a changing current, and cannot make energy',world:'elec',room:'4.5',
  sum:'A transformer works only with a current that keeps changing, such as a.c. The changing current makes a changing magnetic field in the iron ring, and the changing field makes a voltage in coil 2. No wire joins the two coils. It changes the volts but not the number of swings each second. A steady battery gives only a flicker when it is switched ON or OFF. A transformer moves energy from one coil to the other and cannot make any: when the volts go up, the current goes down. Power stations step the voltage up for the long cables so they waste less energy as heat.',
  dinner:'Why does a charger brick work from the wall, but a transformer gives only a flicker with a battery? (The wall gives a.c., which keeps changing, so the field in the iron keeps changing and makes a voltage in the other coil. A battery is steady.)',
  home:'Look at a charger label (unplugged, never opened). Find the wavy sign for a.c. next to INPUT. Now look at a battery: it has a + and a −, and no wavy sign. A transformer only works with the wavy kind. Never poke anything into a wall socket, and never join the two ends of a battery with one wire.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'tr-flip',c:'tr-turns',
  kid:'Lots of people turn the rule upside down. MORE turns on the OUTPUT coil gives MORE volts out. In the toy, 20 turns in and 40 turns out gave 24 V. And more turns on the INPUT coil, with the same output coil, gives FEWER volts out.',
  parent:'Your child may turn the turns ratio upside down, thinking that more turns on the output coil makes a smaller voltage, or more turns on the input coil makes a bigger one.',
  talk:'Ask: “Coil 1 has 20 turns and coil 2 has 10. Is the voltage out bigger or smaller than the voltage in? Which coil do we count first, the one going out or the one coming in?”'});
NEXT.misc({id:'tr-same-volts',c:'tr-turns',
  kid:'Lots of people think a transformer just passes the same volts along, like a long wire. But the two coils have different numbers of turns, and that changes the voltage. In the toy, 12 V went in and only 6 V came out.',
  parent:'Your child may think a transformer carries the same voltage from the input to the output, instead of changing it by the ratio of the turns.',
  talk:'Ask: “Why does a phone charger say 230 V in and 5 V out? If the box only passed the volts along, what would happen to the tablet?”'});
NEXT.misc({id:'tr-dc-works',c:'tr-ac',
  kid:'Lots of people think a transformer works with a battery too. But a battery gives a steady current, and a steady current makes a steady magnetic field. Coil 2 needs a CHANGING field. In the toy, the battery gave only a flicker when switched ON and OFF.',
  parent:'Your child may think a transformer works on a battery (steady d.c.) just as well as on the wavy a.c. from the wall.',
  talk:'Ask: “Why do chargers plug into the wall, and not into a battery? What is special about wall power?” (It keeps changing direction.)'});
NEXT.misc({id:'tr-battery-weak',c:'tr-ac',
  kid:'Lots of people think the battery is just too weak for a transformer. But the toy battery pushes with 12 V, the same as the wavy supply. What matters is not the size of the push. It is that the current is steady and not changing.',
  parent:'Your child may think a transformer fails on a battery because the battery is too weak, rather than because its current is steady and not changing.',
  talk:'Ask: “The battery and the wavy supply both gave 12 V. So why did only one of them work? What is different about how they push?”'});
NEXT.misc({id:'tr-coils-joined',c:'tr-ac',
  kid:'Lots of people think the electricity runs from coil 1 along the iron ring into coil 2. But the two coils are not joined by any wire, and no charges cross the ring. The changing magnetic field carries the energy across.',
  parent:'Your child may think the current flows from the first coil through the iron into the second coil, instead of a changing magnetic field linking them.',
  talk:'Ask: “The two coils never touch. So how can energy get from one to the other?” (Through the changing magnetic field in the iron ring.)'});
NEXT.misc({id:'tr-free-energy',c:'tr-ac',
  kid:'Lots of people think a step-up transformer makes extra energy, because the volts go up. But a transformer only moves energy from one coil to the other, and a little turns into heat. It cannot make any. When the volts go UP, the current goes DOWN.',
  parent:'Your child may think a step-up transformer creates extra energy because the voltage increases, instead of just moving energy across.',
  talk:'Ask: “If a step-up transformer made free energy, we would never need power stations. Why can that not be true?” (Energy cannot be made.)'});
NEXT.misc({id:'tr-lines-fast',c:'tr-ac',
  kid:'Lots of people think high voltage makes the electricity travel faster. But the high voltage is used so the CURRENT is small. A small current heats the long cables less, so less energy is wasted on the way to our homes.',
  parent:'Your child may think power lines use high voltage to make electricity travel faster, instead of to make the current smaller and waste less energy as heat.',
  talk:'Ask: “A thin cable carrying a big current gets hot. How could we send the same energy with a smaller current?” (A bigger voltage.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var VIN=12,LAMPV=6,NP=[10,20,40],NS=[5,10,20,40];   /* a 12 V supply; a 6 V lamp; coil 1 has 10, 20 or 40 turns; coil 2 has 5, 10, 20 or 40 turns */
function fm(x){return String(Math.round(x*100)/100);}
function vo(p,s){return VIN*s/p;}               /* volts out = volts in x turns on coil 2 / turns on coil 1 */
var V_DEF=fm(vo(20,10)),V_2040=fm(vo(20,40)),V_UP=fm(vo(10,40)),V_DOWN=fm(vo(40,5));   /* 6, 24, 48 and 1.5 */

/* tiny pictures for the prediction buttons: a lamp that glows more or less, with the volts written under it */
function lampIcon(g,label,col){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',k,an,len=5+12*g,r=20;
  for(k=0;k<8;k++){an=k*Math.PI/4+.4;s+='<line x1="'+(50+Math.cos(an)*(r+5)).toFixed(1)+'" y1="'+(40+Math.sin(an)*(r+5)).toFixed(1)+'" x2="'+(50+Math.cos(an)*(r+5+len)).toFixed(1)+'" y2="'+(40+Math.sin(an)*(r+5+len)).toFixed(1)+'" stroke="#f2a31b" stroke-width="3.4" stroke-linecap="round"/>';}
  s+='<rect x="40" y="58" width="20" height="10" rx="3" fill="#9aa6b0" stroke="#5d6b7c" stroke-width="2"/>';
  s+='<circle cx="50" cy="40" r="'+r+'" fill="'+(g>1.2?'#ffffff':(g>.8?'#fff08a':'#ffe9a8'))+'" stroke="#b8860b" stroke-width="3"/>';
  s+='<path d="M42 54 L42 42 Q46 34 50 42 Q54 34 58 42 L58 54" fill="none" stroke="#e8780c" stroke-width="2.6" stroke-linecap="round"/>';
  s+='<rect x="8" y="76" width="84" height="18" rx="9" fill="#fff6dc" stroke="#b89868" stroke-width="2"/>';
  s+='<text x="50" y="90" text-anchor="middle" font-size="14" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'elec-transformer',title:'The Charger Brick',world:'elec',guest:'tariq',scene:'bazaar',serial:'The Case of the Windy Lights',room:'4.5',
  concepts:['tr-turns','tr-ac'],
  words:['transformer','step-up','step-down'],

  /* 1. the story hook: picks up from the blinking bulb. A problem, not a lesson. Nobody opens the brick or plugs anything in. */
  hook:[
    {who:'narrator',say:'Uncle Tariq’s stall in the bazaar was full of wires, plugs and old radios. Noor put her charger brick on his counter. Sami grabbed a screwdriver. Mr Gurgle perched on a stack of boxes, watching the shop like a tiny guard.'},
    {who:'tariq',face:'worry',say:'Whoa, Sami, put it down! I have fixed chargers for twenty years, and I still never open one that is plugged in. That is expert work.'},
    {who:'zara',face:'worry',say:'Sami, NO! Nobody opens a charger, ever. It plugs into wall power, the {{mains}}: 230 {{volt|volts}}. That can hurt people badly. We only READ the label. It is not plugged in, and it stays that way.'},
    {who:'narrator',say:'Noor hugged her brick to her chest, like a baby. Biscuit patted it once with her paw and walked away. Mr Gurgle sat on Zara’s other spanner. “Hroo.” (Translation: “I am not hiding it. I am warming it.”)'},
    {who:'sami',face:'wow',say:'But 230 is nearly fifty times bigger than 5, and the brick is TINY! How can a little box turn 230 volts into 5 volts?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A tablet is as fussy as Sami at dinner: not too little, not too much, only the exact right amount. Inside the brick is a clever part called a {{transformer}}. I cannot show you the real one.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So Uncle Tariq and I built a safe copy: two coils of wire on one iron ring, a small 12 volt supply, and a 6 volt lamp. The supply swaps direction, like our pinwheel. Wall power makes 50 full swings every second.'},
    {who:'zara',face:'happy',say:'My copy swaps slowly, so you can watch. Its lamp is a special one that stays glowing between swaps, so it does not blink. Now, a puzzle for the toy.'},
    {who:'sami',face:'think',say:'Coil 1 has 20 turns of wire. Coil 2 has only 10. Will the lamp get more volts than the supply, the same, or fewer? I cannot guess! Biscuit, what do you think?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara joins coil 1 (<b>20 turns</b>) to her <b>12 V</b> supply, which keeps swapping direction. Coil 2 has only <b>10 turns</b>, with the lamp joined to it. Both coils sit on one iron ring. How many volts does coil 2 give the lamp?',
    c:'tr-turns',truth:'half',
    opts:[
      {k:'same',label:'The same: 12 V',icon:lampIcon(1,'12 V','#9a4a0a'),m:'tr-same-volts'},
      {k:'half',label:'Half: 6 V',icon:lampIcon(.55,'6 V','#2e6b2e')},
      {k:'double',label:'Double: 24 V',icon:lampIcon(1.5,'24 V','#a02a1c'),m:'tr-flip'}
    ]
  },
  toyTip:'Press SWITCH ON and watch the lamp and the two wavy lines. Then change the turns on each coil. Try the battery, the Goal game, and Show the idea.',

  /* 3. the toy: two coils on an iron ring. The supply gives 12 V. Volts out = 12 x (turns on coil 2) / (turns on coil 1).
     Coil 1 has 10, 20 or 40 turns. Coil 2 has 5, 10, 20 or 40 turns. So the lamp can get 1.5, 3, 6, 12, 24 or 48 V.
     The lamp is a 6 V lamp: dim below 6 V, just right at exactly 6 V, and too much above 6 V (a real 6 V lamp would burn out; the toy lamp does not break).
     The lamp shows the SIZE of the volts out (it does not blink with each swing: the story says so).
     a.c. mode: the supply makes one whole wave (one full back-and-forth swing, which is two changes of direction) every 1.6 seconds. That is slow so you can watch;
     the mains does 50 whole waves every second. The wave out has the same timing as the wave in: a transformer does not change the frequency.
     Battery mode: a steady 12 V, so coil 2 gets only a flicker when the switch goes ON and when it goes OFF (the wave jumps one way, then the other way).
     Both wavy lines use the same scale, so the taller wave has more volts. The toy is a perfect transformer (volts out = 12 x N2 / N1 exactly). */
  toy:function(api){
    var st=api.state;
    var GOALS=[24,3,6,48,1.5,12],PER=1.6,SAMP=.04,NB=82,SET=1.8,GAPD=18;
    var RX0=134,RY0=70,RW=220,RH=136,HX0=160,HY0=96,HW=168,HH=84,CY0=100,CY1=178,X1R=160,X2L=328;
    var SBX=8,SBY=100,SBW=72,SBH=76,PX=398,PY=74,PW=114,PH=134;
    var SXI=8,SXO=266,SYY=236,SW=246,SH=64;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',C1='#d0502a',C2='#1f8f6a',FB='#2a7fd0';
    var WA1=[{x:80,y:114},{x:112,y:114},{x:112,y:100},{x:129,y:100}];
    var WA2=[{x:129,y:178},{x:112,y:178},{x:112,y:162},{x:80,y:162}];
    var WB1=[{x:359,y:100},{x:398,y:100}];
    var WB2=[{x:398,y:178},{x:359,y:178}];
    var goBtn,i;
    ['happy','cheer','wow','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    function lens(a){var c=[0],k;for(k=1;k<a.length;k++)c.push(c[k-1]+Math.hypot(a[k].x-a[k-1].x,a[k].y-a[k-1].y));return c;}
    function along(a,cum,s){
      var k,u;
      for(k=1;k<a.length;k++)if(s<=cum[k]){u=(s-cum[k-1])/(cum[k]-cum[k-1]||1);return {x:a[k-1].x+(a[k].x-a[k-1].x)*u,y:a[k-1].y+(a[k].y-a[k-1].y)*u};}
      return {x:a[a.length-1].x,y:a[a.length-1].y};
    }
    var WS=[WA1,WA2,WB1,WB2].map(function(w){var c=lens(w);return {p:w,c:c,L:c[c.length-1]};});

    st.ip=2;st.is=2;st.dc=false;st.on=false;st.show=false;st.goalOn=false;st.goal=0;st.gi=-1;st.wins=0;st.gwon=false;st.gT=0;
    st.clock=0;st.ph=0;st.acc=0;st.kick=0;st.mv=0;st.flow=0;st.hold=0;st.sig='';st.said=false;st.cel=0;
    st.log=[];st.last=null;st.sawDC=false;st.sawUp=false;st.sawDown=false;st.runs=0;
    st.bi=[];st.bo=[];for(i=0;i<NB;i++){st.bi.push(0);st.bo.push(0);}

    function np(){return NP[st.ip-1];}
    function ns(){return NS[st.is-1];}
    function vout(){return vo(np(),ns());}
    function reset(){st.on=false;st.sig='';st.hold=0;st.said=false;st.kick=0;st.mv=0;if(goBtn)goBtn.innerHTML='⚡ SWITCH ON';}
    api.cleanup=function(){reset();};

    /* what the reveal quotes: the last settled reading with the wavy supply (a battery reading is always 0 V and has its own story beat) */
    function info(){var c=st.last||{p:np(),s:ns(),v:vout()};return {p:c.p,s:c.s,v:c.v,vin:VIN,kind:c.s>c.p?'up':(c.s<c.p?'down':'same'),n:st.log.length,sawDC:st.sawDC,sawUp:st.sawUp,sawDown:st.sawDown,wins:st.wins};}
    function logAc(c){var k;for(k=0;k<st.log.length;k++)if(st.log[k].p===c.p&&st.log[k].s===c.s)return false;st.log.push(c);return true;}
    function maybeRan(){if(st.log.length>=2||(st.log.length>=1&&st.sawDC)||st.wins>0)api.ran(info());}
    function nextGoal(){
      var n=0;
      do{st.gi=(st.gi+1)%GOALS.length;n++;}while(Math.abs(GOALS[st.gi]-vout())<1e-9&&n<=GOALS.length);
      st.goal=GOALS[st.gi];st.gwon=false;st.gT=0;
    }
    function changed(){st.sig='';st.hold=0;st.said=false;SFX.pop();}
    function flip(){
      st.on=!st.on;st.sig='';st.hold=0;st.said=false;
      if(st.on){st.ph=0;st.kick=st.dc?1:0;SFX.swish();}
      else{st.kick=st.dc?-1:0;SFX.pop();}
      if(goBtn)goBtn.innerHTML=st.on?'⏻ SWITCH OFF':'⚡ SWITCH ON';
    }

    /* what Zara says after each settled reading: always the exact numbers the toy shows */
    function acMsg(c,p){
      var bt='Coil 1: <b>'+c.p+' turns</b> in. Coil 2: <b>'+c.s+' turns</b> out. '+fm(VIN)+' V in, <b>'+fm(c.v)+' V</b> out.';
      var kind=c.s>c.p?' Step-up!':(c.s<c.p?' Step-down!':' Equal turns give equal volts.');
      if(!p)return bt+kind+' Now change the turns on a coil!';
      if(p.p===c.p&&p.s===c.s)return 'The same turns give the same volts: <b>'+fm(c.v)+' V</b>. Now change a coil!';
      if(p.p===c.p)return 'Coil 2 now has <b>'+c.s+' turns</b> (before: '+p.s+'). The volts out went '+(c.s>p.s?'UP':'DOWN')+' from '+fm(p.v)+' V to <b>'+fm(c.v)+' V</b>. '+(c.s>p.s?'More turns on coil 2, more volts out!':'Fewer turns on coil 2, fewer volts out!');
      if(p.s===c.s)return 'Coil 1 now has <b>'+c.p+' turns</b> (before: '+p.p+'). The volts out went '+(c.v>p.v?'UP':'DOWN')+' from '+fm(p.v)+' V to <b>'+fm(c.v)+' V</b>. '+(c.p>p.p?'More turns on coil 1 means FEWER volts out!':'Fewer turns on coil 1 means MORE volts out!');
      return bt+kind;
    }
    function settle(){
      var c,msg;
      if(st.dc){
        st.sawDC=true;
        api.say('<b>Battery:</b> the lamp flickered when the switch went ON, then went dark. A steady current makes a steady field, so coil 2 gives <b>0 V</b>. Switch OFF to see the second flicker.','zara');
        SFX.ding();maybeRan();return;
      }
      c={p:np(),s:ns(),v:vout()};
      if(c.s>c.p)st.sawUp=true;else if(c.s<c.p)st.sawDown=true;
      msg=acMsg(c,st.last);st.last=c;logAc(c);
      if(c.v>LAMPV+.01)msg+=' (A real 6 V lamp would burn out!)';
      if(st.goalOn&&!st.gwon)msg+=' Goal: <b>'+fm(st.goal)+' V</b>.';
      st.runs++;SFX.ding();api.say(msg,'zara');maybeRan();
    }
    function win(){
      var c={p:np(),s:ns(),v:vout()};
      st.gwon=true;st.wins++;st.cel=2.2;st.gT=2.8;st.said=true;SFX.tada();
      if(c.s>c.p)st.sawUp=true;else if(c.s<c.p)st.sawDown=true;
      st.last=c;logAc(c);
      api.say('Goal reached: <b>'+fm(c.v)+' V</b>, with <b>'+c.p+' turns</b> in and <b>'+c.s+' turns</b> out! Here comes a new goal.','zara');
      maybeRan();
    }

    api.stepper('Coil 1 turns',1,3,2,function(v){st.ip=v;changed();});
    api.stepper('Coil 2 turns',1,4,2,function(v){st.is=v;changed();});
    goBtn=api.button('⚡ SWITCH ON',flip,'go big');
    api.toggle('🔋 Use a battery',function(on){st.dc=on;st.sig='';st.hold=0;st.said=false;st.kick=(on&&st.on)?1:0;if(!on)st.ph=0;SFX.pop();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.toggle('🎯 Goal game',function(on){
      st.goalOn=on;SFX.pop();
      if(on){nextGoal();api.say('Goal game! Make the lamp get exactly <b>'+fm(st.goal)+' V</b>. Use the wavy supply, switch ON, and change the turns.','zara');}
      else{st.gwon=false;st.gT=0;}
    });
    api.onPointer({down:function(x,y){if(x>=SBX&&x<=SBX+SBW&&y>=SBY&&y<=SBY+SBH)flip();}});

    api.onTick(function(dt){
      var vs=vout(),tg,sg,vi,vq;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.on&&!st.dc)st.ph=(st.ph+dt*2*Math.PI/PER)%(2*Math.PI);
      if(st.on&&st.dc)st.flow+=dt*30;
      st.kick*=Math.exp(-dt/.22);if(Math.abs(st.kick)<.01)st.kick=0;
      tg=(st.on&&!st.dc)?vs:Math.abs(st.kick)*vs;
      st.mv+=(tg-st.mv)*Math.min(1,dt*10);if(Math.abs(tg-st.mv)<.01)st.mv=tg;
      st.acc+=dt;
      while(st.acc>=SAMP){
        st.acc-=SAMP;
        vi=st.on?(st.dc?VIN:VIN*Math.sin(st.ph)):0;
        vq=(st.on&&!st.dc)?vs*Math.sin(st.ph):vs*st.kick;
        st.bi.push(vi);st.bo.push(vq);st.bi.shift();st.bo.shift();
      }
      sg=st.on?(st.ip+'|'+st.is+'|'+(st.dc?'d':'a')):'';
      if(sg!==st.sig){st.sig=sg;st.hold=0;st.said=false;}
      else if(st.on){
        st.hold+=dt;
        if(!st.said&&st.hold>=SET){st.said=true;settle();}
      }
      if(st.goalOn&&!st.gwon&&st.on&&!st.dc&&st.hold>=1&&Math.abs(vs-st.goal)<1e-9)win();
      if(st.gwon){st.gT-=dt;if(st.gT<=0&&st.goalOn)nextGoal();}
    });

    /* ---------- drawing ---------- */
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
    function mixc(a,b,t){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);t=clamp(t,0,1);function ch(s){return Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t);}return 'rgb('+ch(16)+','+ch(8)+','+ch(0)+')';}
    function glow(){var v=st.mv;return v<.05?0:Math.min(1,.12+.88*v/VIN);}
    function lampWord(v){return v<.05?'Off':(v<LAMPV-.01?'Dim':(v<=LAMPV+.01?'Just right':'Too bright!'));}
    function field(){if(!st.on&&!st.kick)return 0;if(!st.dc)return st.on?Math.sin(st.ph):0;return st.on?1-st.kick:-st.kick;}
    function readout(){var v=st.mv;return fm(Math.round(v*10)/10);}

    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,214),x,y;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,214);
      ctx.fillStyle='rgba(150,100,50,.16)';
      for(x=20;x<520;x+=26)for(y=10;y<44;y+=26)ctx.fillRect(x,y,3,3);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,214,520,126);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,214,520,6);
      rr2(4,48,512,166,14);ctx.fillStyle='#fff8e6';ctx.fill();ctx.strokeStyle='#cfae86';ctx.lineWidth=3;ctx.stroke();
    }
    function drawSupply(){
      var cx=SBX+SBW/2,k,x,y;
      rr2(SBX,SBY,SBW,SBH,12);ctx.fillStyle='#46647f';ctx.fill();ctx.strokeStyle='#2b3f55';ctx.lineWidth=3;ctx.stroke();
      circ(SBX+12,SBY+12,5,st.on?'#6bdc6b':'#7b8794','#2b3f55',1.5);
      if(st.dc){
        rr2(cx-14,SBY+14,28,20,4);ctx.fillStyle='#f2c14e';ctx.fill();ctx.strokeStyle='#a8741a';ctx.lineWidth=2;ctx.stroke();
        ctx.fillStyle='#c9d2da';ctx.fillRect(cx+14,SBY+20,4,8);
      }else{
        ctx.strokeStyle='#ffd166';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();
        for(k=0;k<=20;k++){x=cx-18+k*36/20;y=SBY+24-9*Math.sin(k/20*Math.PI*2);if(k)ctx.lineTo(x,y);else ctx.moveTo(x,y);}
        ctx.stroke();
      }
      txt(fm(VIN)+' V',cx,SBY+56,22,'#ffffff','center');
      txt(st.dc?'battery':'a.c.',cx,SBY+72,17,'#bfe0f5','center');
      circ(80,114,5,'#d9b36a','#8a6a2a',1.5);circ(80,162,5,'#d9b36a','#8a6a2a',1.5);
    }
    function wirePoly(a,col,w){
      var k;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(a[0].x,a[0].y);for(k=1;k<a.length;k++)ctx.lineTo(a[k].x,a[k].y);ctx.stroke();
    }
    function drawWires(){
      wirePoly(WA1,shade2(C1,-55),7);wirePoly(WA2,shade2(C1,-55),7);wirePoly(WA1,C1,4);wirePoly(WA2,C1,4);
      wirePoly(WB1,shade2(C2,-55),7);wirePoly(WB2,shade2(C2,-55),7);wirePoly(WB1,C2,4);wirePoly(WB2,C2,4);
    }
    /* the charges: they wiggle to and fro in a.c., drift steadily in a battery loop, and kick when the battery is switched */
    function drawDots(){
      var vs=vout(),dP,dS,k,w,s,p,D,alive;
      dP=!st.on?0:(st.dc?st.flow%GAPD:9*Math.sin(st.ph));
      dS=(st.on&&!st.dc)?9*clamp(vs/VIN,.25,1.8)*Math.sin(st.ph):12*st.kick;
      alive=[st.on,st.on,(st.on&&!st.dc)||Math.abs(st.kick)>.03,(st.on&&!st.dc)||Math.abs(st.kick)>.03];
      for(k=0;k<4;k++){
        w=WS[k];D=k<2?dP:dS;ctx.globalAlpha=alive[k]?1:.4;
        for(s=GAPD/2;s<w.L;s+=GAPD){
          p=along(w.p,w.c,clamp(s+D,0,w.L));
          circ(p.x,p.y,4,'#4aa3ff','#ffffff',1.5);
        }
      }
      ctx.globalAlpha=1;
    }
    function drawRing(){
      var f=field(),lab=ns()>np()?'step-up':(ns()<np()?'step-down':'same turns');
      rr2(RX0,RY0,RW,RH,16);ctx.fillStyle='#aeb8c2';ctx.fill();
      if(Math.abs(f)>.04){rr2(RX0,RY0,RW,RH,16);ctx.fillStyle='rgba(42,127,208,'+(.32*Math.abs(f)).toFixed(2)+')';ctx.fill();}
      ctx.strokeStyle='#6b7480';ctx.lineWidth=3;rr2(RX0,RY0,RW,RH,16);ctx.stroke();
      rr2(HX0,HY0,HW,HH,8);ctx.fillStyle='#fff8e6';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
      outlined(lab,244,89,'#2b3f55',17,'center');
    }
    function drawCoil(x0,x1,n,col,left){
      var sp=(CY1-CY0)/n,w=clamp(sp*.62,1.4,4.2),k,yk,yf=CY0+.5*sp,yl=CY1-.5*sp;
      ctx.lineCap='round';
      for(k=0;k<n;k++){yk=CY0+(k+.5)*sp;line2(x0-5,yk+4,x1+5,yk-4,shade2(col,-55),w+1.6);}
      for(k=0;k<n;k++){yk=CY0+(k+.5)*sp;line2(x0-5,yk+4,x1+5,yk-4,col,w);}
      if(left){line2(x0-5,CY0,x0-5,yf+4,col,3);line2(x0-5,CY1,x0-5,yl+4,col,3);}
      else{line2(x1+5,CY0,x1+5,yf-4,col,3);line2(x1+5,CY1,x1+5,yl-4,col,3);}
    }
    function drawIdea(){
      var f=field(),a=Math.abs(f),d=f>=0?1:-1,L=10+26*a,L2=8+14*a,cx=HX0+HW/2,cy=HY0+HH/2,lab;
      if(a>.1){
        arrow(cx-d*L,HY0+12,cx+d*L,HY0+12,FB,4);
        arrow(HX0+HW-9,cy-d*L2,HX0+HW-9,cy+d*L2,FB,4);
        arrow(cx+d*L,HY0+HH-12,cx-d*L,HY0+HH-12,FB,4);
        arrow(HX0+9,cy+d*L2,HX0+9,cy-d*L2,FB,4);
      }
      if(!st.on&&!st.kick)lab='no current, no field';
      else if(!st.dc)lab='changing field';
      else lab=Math.abs(st.kick)>.12?'field changing':'steady field';
      outlined(lab,cx,cy+5,'#1f5fa6',17,'center');
    }
    function drawLamp(cx,cy,g,hot){
      var r=22,rad,gr,k,an,len,t;
      if(g>0){
        rad=28+28*g;gr=ctx.createRadialGradient(cx,cy,4,cx,cy,rad);
        gr.addColorStop(0,'rgba(255,236,140,'+(.3+.5*g)+')');gr.addColorStop(1,'rgba(255,236,140,0)');
        ctx.fillStyle=gr;ctx.beginPath();ctx.arc(cx,cy,rad,0,Math.PI*2);ctx.fill();
        if(g>.5){
          ctx.lineCap='round';
          for(k=0;k<8;k++){an=k*Math.PI/4+.4;len=5+(hot?16:12)*(g-.4);line2(cx+Math.cos(an)*(r+5),cy+Math.sin(an)*(r+5),cx+Math.cos(an)*(r+5+len),cy+Math.sin(an)*(r+5+len),hot?'rgba(230,70,40,.95)':'rgba(255,200,40,.9)',4);}
        }
      }
      rr2(cx-12,cy+19,24,14,3);ctx.fillStyle='#9aa6b0';ctx.fill();ctx.strokeStyle='#5d6b7c';ctx.lineWidth=2.5;ctx.stroke();
      circ(cx,cy,r,hot?'#ffffff':mixc('#e9eef2','#fff3a8',g),'#8fa0ad',3);
      t=Math.min(1,g*2);
      ctx.strokeStyle=mixc('#6a5a4a','#ff7a10',t);ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(cx-8,cy+16);ctx.lineTo(cx-8,cy-2);ctx.quadraticCurveTo(cx-4,cy-10,cx,cy-2);ctx.quadraticCurveTo(cx+4,cy-10,cx+8,cy-2);ctx.lineTo(cx+8,cy+16);ctx.stroke();
      ctx.beginPath();ctx.arc(cx-8,cy-10,5,Math.PI*1.1,Math.PI*1.6);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.stroke();
    }
    function drawPanel(){
      var g=glow(),vs=vout(),hot=st.on&&!st.dc&&vs>LAMPV+.01,sh=hot?Math.sin(st.clock*50)*1.5:0;
      panel(PX,PY,PW,PH,'rgba(255,253,246,.97)','#cfae86');
      circ(PX,100,5,'#d9b36a','#8a6a2a',1.5);circ(PX,178,5,'#d9b36a','#8a6a2a',1.5);
      drawLamp(PX+PW/2+sh,PY+42,g,hot);
      txt(readout()+' V',PX+PW/2,PY+PH-30,30,hot?'#b0301c':'#2e8a4f','center');
      txt('volts out',PX+PW/2,PY+PH-8,17,INK,'center');
    }
    function strip(x,buf,col,title){
      var yc=SYY+SH/2,sc=(SH/2-6)/Math.max(VIN,vout()),k,px,py;
      txt(title,x+4,SYY-8,17,'#fff6e8');
      panel(x,SYY,SW,SH,'rgba(255,253,246,.97)','#cfae86');
      line2(x+6,yc,x+SW-6,yc,'rgba(70,100,127,.35)',1.5,[5,5]);
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
      for(k=0;k<buf.length;k++){
        px=x+6+(SW-12)*k/(NB-1);py=yc-clamp(buf[k]*sc,-SH/2+4,SH/2-4);
        if(k)ctx.lineTo(px,py);else ctx.moveTo(px,py);
      }
      ctx.stroke();
    }
    function captionText(){
      var v=vout();
      if(!st.on)return st.runs?'Switch ON again, or change a coil':'Press SWITCH ON!';
      if(st.dc)return st.hold<1.2?'A battery! Watch the lamp':'A steady battery: no volts out';
      if(st.show)return fm(VIN)+' V × '+ns()+' ÷ '+np()+' = '+fm(v)+' V';
      if(v>LAMPV+.01)return 'Too much! A real lamp would burn out';
      if(st.goalOn&&!st.gwon)return 'Make '+fm(st.goal)+' V with the turns';
      return 'Lamp: '+lampWord(v)+'. Change a coil!';
    }

    api.onDraw(function(){
      var face,bounce,s,v=vout();
      drawBack();
      drawSupply();
      drawWires();
      drawRing();
      drawCoil(RX0,X1R,np(),C1,true);
      drawCoil(X2L,RX0+RW,ns(),C2,false);
      drawDots();
      if(st.show)drawIdea();
      drawPanel();
      strip(SXI,st.bi,C1,'Volts in');
      strip(SXO,st.bo,C2,'Volts out');
      /* Biscuit watches the lamp */
      face=st.cel>0?'cheer':((st.on&&!st.dc&&v>LAMPV+.01)?'worry':(st.on?'wow':'happy'));
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,12,50-bounce,44,44);
      /* the words on the canvas */
      chip('Coil 1: '+np()+' turns',6,30,'left',CREAM,C1,20);
      chip('Coil 2: '+ns()+' turns',514,30,'right',CREAM,C2,20);
      if(st.goalOn){
        if(st.gwon)chip('Goal reached!',260,30,'center','#e3f4d8','#2e6b2e',18);
        else chip('Goal: '+fm(st.goal)+' V',260,30,'center','#fff0c2','#7a4a12',18);
      }else chip(st.on?'Switch ON':'Switch OFF',260,30,'center',st.on?'#e3f4d8':CREAM,st.on?'#2e6b2e':INK,18);
      chip(captionText(),260,328,'center','rgba(255,236,196,.95)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='half'?'You guessed <b>6 V</b>, and you were right!':(p==='same'?'You guessed <b>12 V, the same</b>. Not this time!':'You guessed <b>24 V</b>. Not this time!');
      var tail=(L.v!=null&&!(L.p===20&&L.s===10))?' Your last try with the wavy supply: '+L.p+' turns in, '+L.s+' turns out, <b>'+fm(L.v)+' V</b> out.':'';
      return head+' With <b>20 turns</b> on coil 1 and <b>10 turns</b> on coil 2, the toy gave <b>'+V_DEF+' V</b>.'+tail;}},
    {who:'zara',face:'cheer',say:'That box of two coils is a {{transformer}}! Both coils sit on one iron ring, the {{core}}. Coil 1 is the input. Coil 2 is the output. No wire joins them. See the two wavy lines? Same timing, but the heights differ.'},
    {who:'noor',face:'smug',say:'Look at the turns! Coil 2 has half the turns of coil 1, and it gave half the volts. The rule: volts out = 12 V × turns on coil 2 ÷ turns on coil 1. Check: 12 × 10 ÷ 20 = '+V_DEF+' V. (This toy is a perfect one. Real ones lose a little.)'},
    {who:'zara',face:'cheer',say:'More turns on coil 2 makes a {{step-up}} transformer. Fewer makes a {{step-down}} one. In the toy, 20 turns in and 40 out gave <b>'+V_2040+' V</b>. 10 in and 40 out gave <b>'+V_UP+' V</b>: too much for my 6 V lamp! 40 in and 5 out gave only <b>'+V_DOWN+' V</b>.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Noor’s charger brick is a step-down transformer: 230 V in, 5 V out. 230 ÷ 5 = 46, so its input coil has about 46 times more turns than its output coil. Just an example: 2300 turns in and 50 turns out.'},
    {who:'zara',face:'smug',say:'Now the battery. In the toy, a battery on coil 1 made the lamp flicker once when you switched ON, and once when you switched OFF. In between, coil 2 gave <b>0 V</b> and the lamp stayed dark. Biscuit pounced twice and caught nothing.'},
    {who:'zara',face:'cheer',say:'So a transformer needs a CHANGING current, like {{alternating-current|a.c.}}. A changing current makes a changing magnetic field in the iron ring, and a changing field makes a voltage in coil 2. That is {{induction}}, the generator’s trick.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'One more rule: a transformer cannot make energy. It only moves it across, and a real one wastes a little as heat. When the volts go UP, the current goes DOWN. Power stations step the voltage UP for long cables, so the cables waste less.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the transformer have an iron ring?',a:'The changing magnetic field from coil 1 has to reach coil 2. Iron is a magnetic material, like the {{core}} of Zara’s electromagnet, so it gathers the field and carries it round the ring and through coil 2. Without the iron, most of the field would spread out into the air, and coil 2 would get only a tiny voltage. No wire joins the coils: the energy crosses through the field.'},
    {q:'Why does a charger brick feel warm?',a:'A transformer moves almost all the energy from coil 1 to coil 2, but not quite all. A little turns into thermal energy (heat) in the wires and the iron. That is why a charger can feel warm, and why you should never cover one. The energy is not destroyed: it spreads out into the air as heat. And never open a charger: it holds wiring for wall power.'},
    {q:'Could Zara charge the tablet from the pinwheel with a transformer?',a:'Good thinking, but it is hard. A transformer works best when the current swaps very fast, like the wall’s 50 swings a second. The pinwheel swaps only a few times a second. A tablet also needs a steady, one-way current, so a charger has one more part for that. And a transformer cannot add energy: a small pinwheel has little to give.'},
    {q:'Why do power stations use such a huge voltage in the long cables?',a:'Cables get hot when a big current goes through them, and that heat is energy wasted. A transformer cannot make energy, but it can trade volts for current. A step-up transformer raises the voltage, so the same energy each second travels with a much smaller current. The cables stay cooler and waste less. Near homes a step-down transformer lowers the voltage again. High-voltage cables are dangerous: never fly a kite near them.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'tr-turns',uses:['step-up'],q:'A transformer with MORE turns on its output coil makes the voltage bigger. It is called a ___ transformer.',
      bank:[{t:'step-down',m:'tr-flip'},'step-up','parallel'],a:'step-up',
      why:'More turns on the output coil gives more volts out, so the voltage is stepped UP. Fewer turns on the output coil steps it DOWN. In the toy, 10 turns in and 40 turns out turned 12 V into '+V_UP+' V.'},
    {c:'tr-turns',uses:['transformer','step-down'],q:'A charger brick takes in 230 V and gives out 5 V. What does the transformer inside it do?',
      opts:[{t:'It lowers the voltage, with more turns on its output coil',m:'tr-flip'},'It lowers the voltage, with fewer turns on its output coil',{t:'It keeps the voltage the same, so the tablet takes what it needs',m:'tr-same-volts'}],a:1,
      why:'The voltage goes DOWN from 230 V to 5 V, so it is a step-down transformer. Fewer turns on the output coil gives fewer volts out: about 46 times fewer turns. The same 230 V would be far too much for a tablet.'},
    {type:'teach',c:'tr-ac',uses:['transformer'],q:'(Biscuit asks: “Mrrow? With the battery, the lamp flickered once and went dark. Why does a transformer need the wavy supply?”) What do you teach her?',
      opts:[{t:'The battery is too weak to push anything through coil 2',m:'tr-battery-weak'},{t:'The battery runs out of energy just after one flicker'},'It needs a changing field, and a battery’s field is steady'],a:2,
      why:'A transformer needs a changing magnetic field in the iron ring. A battery gives a steady current, so after the first flicker the field stops changing and coil 2 gets no voltage. The toy battery pushes with 12 V, the same as the wavy supply, and it does not run out.'},
    {type:'order',c:'tr-ac',uses:['step-up','step-down'],q:'Put the journey of electricity in order, from the power station to the lamp in Sami’s house.',
      items:['The power station makes electricity','A step-up transformer raises the voltage','Long cables carry it at high voltage','A step-down transformer lowers the voltage','The lamp in the house glows'],
      why:'The power station makes the electricity. A step-up transformer raises the voltage, so the long cables carry a small current and waste less energy. Near homes a step-down transformer lowers the voltage again, so lamps can use it.'},
    {type:'num',hard:true,c:'tr-turns',uses:['transformer'],q:'Zara’s transformer has 10 turns on coil 1 and 20 turns on coil 2. Coil 1 is joined to the 12 V wavy (a.c.) supply. How many volts does coil 2 give? Dial the volts.',
      a:24,unit:'volts',min:0,max:60,step:2,wrong:{'6':'tr-flip','12':'tr-same-volts'},
      why:'Volts out = 12 V × 20 ÷ 10 = '+fm(vo(10,20))+' V. Turning the ratio upside down (12 × 10 ÷ 20) would give only 6 V. In the toy, 10 turns in and 20 turns out gives the same '+fm(vo(10,20))+' V as 20 in and 40 out.'},
    {c:'tr-ac',uses:['core'],q:'What does the iron ring in a transformer do?',
      opts:['It carries the changing field from coil 1 to coil 2',{t:'It carries the electric current from coil 1 into coil 2',m:'tr-coils-joined'},{t:'It stores up electricity, like a little battery'}],a:0,
      why:'The two coils are not joined by any wire. The iron ring gathers the changing magnetic field from coil 1 and carries it through coil 2, and the field makes the voltage. The ring does not store electricity, and no charges cross it.'}
  ],

  /* extra practice, used only in review */
  more:[
    {type:'num',c:'tr-turns',q:'A perfect transformer has 30 turns on coil 1 and 10 turns on coil 2. Coil 1 has a 12 V a.c. supply. How many volts come out?',
      a:4,unit:'volts',min:0,max:40,step:1,
      why:'Volts out = 12 × 10 ÷ 30 = 4 V. Fewer turns on coil 2 steps the voltage down.'},
    {c:'tr-turns',q:'Zara wants MORE than 12 volts out of her 12 volt a.c. supply. Coil 1 has 20 turns. Which coil 2 should she use?',
      opts:['A coil with 50 turns on it',{t:'A coil with 10 turns on it',m:'tr-flip'},'A coil with 20 turns on it'],a:0,
      why:'Coil 2 needs more turns than coil 1 to step the voltage up. 50 is more than 20.'},
    {c:'tr-ac',q:'Noor puts a 24 volt battery on coil 1 in place of a 12 volt one. She leaves it on. After a moment, what does the lamp on coil 2 do?',
      opts:[{t:'It glows, as this battery is strong enough',m:'tr-battery-weak'},'It stays dark, as the current is not changing',{t:'It glows, as current runs along the iron ring',m:'tr-coils-joined'}],a:1,
      why:'A battery gives a steady current, however strong it is. Coil 2 only gets a voltage when the field is changing.'},
    {c:'tr-ac',q:'A step-up transformer turns 10 volts into 100 volts. How does the current coming out compare with the current going in?',
      opts:[{t:'It is bigger too: extra energy is made',m:'tr-free-energy'},'It is just the same: only volts change','It is smaller: no energy can be made'],a:2,
      why:'A transformer cannot make energy. When the volts go up, the current goes down.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'tr-turns',uses:['transformer','step-down'],q:'A model train set has a transformer. Its coil 1 has 400 turns and its coil 2 has 40 turns. What does it do to the voltage?',
      opts:[{t:'It makes it bigger: it is a step-up transformer',m:'tr-flip'},'It makes it smaller: it is a step-down transformer',{t:'It keeps it the same: the coils just pass it on',m:'tr-same-volts'}],a:1,
      why:'Coil 2 has far fewer turns than coil 1 (40 against 400), so the voltage is stepped DOWN, to one tenth. It is a step-down transformer.'},
    {type:'fill',c:'tr-turns',uses:['transformer'],q:'Two coils of wire on one iron ring, which change the size of a voltage, make a ___.',
      bank:['transformer','electromagnet','resistor'],a:'transformer',
      why:'A transformer has two coils on an iron ring and changes the size of a voltage. An electromagnet has one coil and gives a pull. A resistor holds current back.'},
    {c:'tr-ac',uses:['transformer'],q:'A small transformer has a 9 V battery joined to coil 1 and Mr Gurgle’s nest lamp joined to coil 2. Sami switches ON and waits. What does the lamp do?',
      opts:[{t:'It glows steadily, because 9 V goes in',m:'tr-dc-works'},{t:'It glows dimly, because a battery is weak',m:'tr-battery-weak'},'It flickers once, then stays dark'],a:2,
      why:'A battery gives a steady current, so the magnetic field in the iron stops changing. Only a changing field makes a voltage in coil 2. The lamp flickers when the switch goes ON, then stays dark.'},
    {c:'tr-ac',uses:['step-up'],q:'Why do power stations send electricity along the long cables at a very high voltage?',
      opts:[{t:'A high voltage makes the electricity travel faster to reach us',m:'tr-lines-fast'},{t:'A high voltage adds extra energy for the long journey home',m:'tr-free-energy'},'A high voltage means less current, so less heat is lost'],a:2,
      why:'A transformer cannot make energy, but a higher voltage means a smaller current for the same energy each second. A small current heats the cables less, so less energy is wasted as heat.'}
  ],

  gadget:{id:'transformer',name:'Little Transformer',line:'Back home, Khala Zara hangs a small iron ring with two coils of wire on the wall. “Two coils, one ring, and no wire between them. It needs a changing supply, like a.c. A steady battery gives only a flicker. And it is NOT for the wall socket, Sami. Not ever.”'},

  /* the cliffhanger: leads into chapter 11 (the lamp that switches itself on in the dark) */
  next:{
    beats:[
      {who:'narrator',scene:'kitchen',say:'That evening, Auntie Shirin’s kitchen window grew dark, and the party lights were still OFF. The night before, they had stayed ON until sunrise. Sami had forgotten twice. He was too busy teaching Biscuit to say “transformer”. “Mrrow.”'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Sami, you keep forgetting the party lights. I am tired of being the light switch! I want a lamp that switches ITSELF on when it gets dark, and off again when it gets bright.'},
      {who:'sami',face:'wow',say:'A lamp with EYES?'}
    ],
    teaser:'Next: a lamp that switches itself on…'
  }
});
})();
