/* Physics Lab: World 4 chapter 11, "The Lamp That Thinks" (LDR, thermistor and relay: smart switches).
   Serial: "The Case of the Windy Lights". World 4 "Sparks & Magnets", room 4.3.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'ldr',w:'LDR',say:'el-dee-AR',room:'4.3',mean:'A light sensor. LDR stands for light-dependent resistor. In bright light its resistance is low, so current gets through easily. In the dark its resistance is high, so only a small current gets through.',ex:'The street lamp has an LDR, so it switches itself on when it gets dark.',root:'LDR is short for Light-Dependent Resistor: a resistor whose resistance depends on how much light falls on it.',ur:'ایل ڈی آر (روشنی حساس ریزسٹر)',formal:'A light-dependent resistor (LDR) is a resistor whose resistance decreases as the light falling on it gets brighter. Its resistance is high in the dark and low in bright light. LDRs are used as light sensors, for example in automatic night lights and street lamps. The current that an LDR can pass is small, so it is often used to control a relay or an electronic switch.'});
PL.word({id:'thermistor',w:'thermistor',say:'THER-mis-ter',room:'4.3',mean:'A heat sensor. The usual kind, called NTC, has a high resistance when cold and a low resistance when hot. So a hot thermistor lets more current through.',ex:'The fan switched on when the thermistor got hot and its resistance fell.',root:'From "thermo", which is about heat, and "resistor". It is a resistor that changes with heat.',ur:'تھرمسٹر (حرارت حساس ریزسٹر)',formal:'A thermistor is a resistor whose resistance changes with temperature. For the common NTC (negative temperature coefficient) thermistor, the resistance decreases as the temperature increases. Thermistors are used as temperature sensors, for example in fire alarms, thermostats and electronic thermometers.'});
PL.word({id:'relay',w:'relay',say:'REE-lay',room:'4.3',mean:'A switch that is moved by an electromagnet. A small current in the relay’s coil pulls a lever, and the lever switches a separate, bigger circuit on or off.',ex:'A small sensor circuit used a relay to switch on the big lamp circuit.',root:'From an old French word for passing something on. In a relay race, one runner passes the baton to the next. A relay passes an order from a small circuit to a big one.',ur:'ریلے (برقی مقناطیس سے چلنے والا سوئچ)',formal:'A relay is an electrically operated switch. A small current in the relay’s coil makes an electromagnet, which attracts a soft iron armature and moves a set of contacts. The contacts switch a second circuit, which can carry a much larger current and is electrically separate from the coil circuit. A relay lets a small, safe current control a large or dangerous one.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'sw-sensor',name:'Sensors: LDR and thermistor',world:'elec',room:'4.3',
  sum:'An LDR is a resistor whose resistance depends on light: LOW in bright light and HIGH in the dark. A thermistor (the usual kind) depends on heat: LOW when hot and HIGH when cold. With the same battery, current = voltage ÷ resistance, so a low resistance gives a big current and a high one gives a small current. The size of the current tells you how bright or how hot it is.',
  dinner:'A street lamp has an LDR that notices dusk. In the dark, does the LDR let more current through or less? Why? And what about a thermistor that gets hot? (Less in the dark, because its resistance is high. More when hot, because the thermistor’s resistance falls.)',
  home:'Ask a grown-up for a small solar garden light. In the afternoon, cover its top with a cup or put it in a dark cupboard: its light sensor (it may be an LDR) is in the dark, so it switches ON. Take the cup away and it switches OFF. Only use a battery garden light. Never open it and never touch mains wires.'});
NEXT.concept({id:'sw-relay',name:'Relay: a small current switches a big circuit',world:'elec',room:'4.3',
  sum:'A relay is a switch moved by an electromagnet. A small current in its coil pulls a lever, and the lever opens or closes a SEPARATE circuit that can carry a much bigger current. A spring puts the lever back when the pull gets too weak. The relay does not sense anything by itself: the LDR or thermistor changes the current in the coil, and the relay obeys.',
  dinner:'Zara’s lamp has its own battery, and no wire joins it to the sensor loop. So how can the little loop switch the lamp ON and OFF? Why is that useful? (The coil is an electromagnet that pulls the lever. A small, safe circuit can switch a big circuit.)',
  home:'Ask a grown-up to listen when the fridge starts up: the click you hear may be a relay, a switch moved by an electromagnet. Do not open or touch anything at the back of the fridge. Never touch mains wires or sockets.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'sw-ldr-reverse',c:'sw-sensor',
  kid:'Lots of people think an LDR works the other way round, with more current in the dark. But light LOWERS its resistance. In bright light the current is big, and in the dark the resistance is high, so only a small current gets through.',
  parent:'Your child may think an LDR lets more current through in the dark, or that light makes its resistance bigger.',
  talk:'Ask: “At night, does the light sensor see more light or less? Which makes it easier for current to get through?” Link it to the toy: 2 A in sunshine and 0.2 A at night.'});
NEXT.misc({id:'sw-fixed',c:'sw-sensor',
  kid:'Lots of people think an LDR or a thermistor is an ordinary resistor that always holds back the same amount. But these parts CHANGE. An LDR changes with light, and a thermistor changes with heat. That is why they make good sensors.',
  parent:'Your child may think sensors such as LDRs and thermistors act like fixed resistors, whose resistance never changes.',
  talk:'Ask: “If the resistance never changed, could the current tell us anything about the light?” Then look at a solar garden light that switches ON in the dark.'});
NEXT.misc({id:'sw-hot-high',c:'sw-sensor',
  kid:'Lots of people think heat always makes it harder for current to get through, like a hot heater wire. But the usual kind of thermistor (called NTC) works the other way. When it is hot, its resistance is LOW, so more current gets through.',
  parent:'Your child may think a hotter thermistor has more resistance, because a metal wire gets a little more resistance when it is hot.',
  talk:'Ask: “A thermistor is made of a different material from a metal wire. In the toy, which gave more current: Cold or Roasting?” (Roasting: 2 A, against 0.2 A.)'});
NEXT.misc({id:'sw-same-loop',c:'sw-relay',
  kid:'Lots of people think the lamp’s big current runs through the relay’s coil, as if it were all one loop. But a relay has TWO separate circuits. Only a small current goes through the coil. The lamp circuit has its own battery, and the lever just opens or closes it.',
  parent:'Your child may think a relay is a bigger switch in the same loop, so the large current also passes through its coil.',
  talk:'Ask: “Is there any wire joining the coil circuit to the lamp circuit? So how does the order get across?” (A magnetic pull, with no wire.)'});
NEXT.misc({id:'sw-relay-senses',c:'sw-relay',
  kid:'Lots of people think the relay can sense the dark and decide for itself. But a relay cannot see. It only obeys the current in its coil. The LDR (or the thermistor) is the sensor: it changes the current, and the relay follows.',
  parent:'Your child may think the relay is the part that notices the light or the heat, instead of the LDR or the thermistor.',
  talk:'Ask: “If we took the LDR away, could the relay still tell that it was dark?” Then ask which part notices and which part only obeys.'});
NEXT.misc({id:'sw-ldr-direct',c:'sw-relay',
  kid:'Lots of people think an LDR on its own makes a lamp shine in the dark. But with a lamp in the LDR’s own loop it is the other way round. More light means more current, so the lamp shines brighter by day. A relay wired to the right contact fixes that.',
  parent:'Your child may think an LDR joined straight to a lamp gives a dusk lamp, with no relay needed.',
  talk:'Ask: “If the lamp is in the same loop as the LDR, does it get more or less current in sunshine? So is it brighter by day or by night?”'});
NEXT.misc({id:'sw-amplify',c:'sw-relay',
  kid:'Lots of people think a relay makes the small current bigger, like a magnifying glass. But the small current stays small. The relay only moves a lever that switches a separate circuit, which has its own battery to give the bigger current.',
  parent:'Your child may think a relay boosts (amplifies) the small current, instead of switching a separate circuit with its own supply.',
  talk:'Ask: “Where does the lamp’s big current come from? Is it the coil’s current made bigger, or does the lamp have its own battery?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var VS=6,RC=2,RL=1.5,PULL=.6;               /* the sensor loop battery (volts), the relay coil (ohms), the lamp (ohms), and the coil current that moves the lever (amps) */
var RT=[28,10,4,2,1];                       /* the LDR (or thermistor) in ohms at levels 1 to 5: Night, Dusk, Cloudy, Bright, Sunny */
function fm(x){return String(Math.round(x*100)/100);}
function AM(l){return VS/(RC+RT[l-1]);}     /* coil current = voltage ÷ (sensor + coil) */
var I_NIGHT=fm(AM(1)),I_DUSK=fm(AM(2)),I_CLOUD=fm(AM(3)),I_SUN=fm(AM(5)),I_LAMP=fm(VS/RL);   /* 0.2, 0.5, 1, 2 and 4 amps */

/* tiny pictures of a meter dial for the prediction buttons (the dial goes from 0 to 3 amps) */
function dialIcon(u,col){
  var a=Math.PI+u*Math.PI,x=50+Math.cos(a)*32,y=64+Math.sin(a)*32;
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 64 A38 38 0 0 1 88 64" fill="none" stroke="#d7e3ec" stroke-width="12" stroke-linecap="round"/><path d="M12 64 A38 38 0 0 1 88 64" fill="none" stroke="#8aa4b8" stroke-width="2" stroke-dasharray="3 12"/><line x1="50" y1="64" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="'+col+'" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="64" r="8" fill="#46647f"/><rect x="26" y="78" width="48" height="14" rx="7" fill="#fff6dc" stroke="#b89868" stroke-width="2"/></svg>';
}

NEXT.episode({
  id:'elec-switches',title:'The Lamp That Thinks',world:'elec',scene:'kitchen',serial:'The Case of the Windy Lights',room:'4.3',
  concepts:['sw-sensor','sw-relay'],
  words:['ldr','thermistor','relay'],

  /* 1. the story hook: picks up from the charger brick chapter. Zara has a wish. A problem, not a lesson */
  hook:[
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Right, no more being the light switch! Today we build my lamp. It must come on ITSELF when it gets dark, and go off again when it gets bright. No fingers allowed.'},
    {who:'sami',face:'wow',say:'But how does a lamp SEE that it is dark? Does it wear tiny glasses? Does it yawn at sunset?'},
    {who:'narrator',say:'Biscuit stared at the lamp, in case it stared back. Mr Gurgle blinked both of his eyes. “Hroo.” (Translation: “I have two eyes too, and nobody pays ME to switch on lights.”)'},
    {who:'noor',face:'think',say:'A lamp cannot see. But street lamps near our school switch on by themselves at dusk, when the sun goes down. Nobody climbs a pole! Something in them can feel the light.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Good clue, Noor! Remember the pencil lead? A part with a big {{resistance}} holds the {{current}} back. What if a part changed its resistance when LIGHT falls on it? Here is a little disc with a wiggly track.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'My test loop has a 6 volt battery, the disc and a coil of wire (the coil has a job later). In bright sunshine the meter reads <b>2 amps</b>. Sami, do NOT look at the Sun to check. Watch the meter!'},
    {who:'narrator',say:'Biscuit sat beside the meter and gave her answer. “Mrrow.” (Translation: “Fish.” She says that about everything.)'},
    {who:'sami',face:'wow',say:'Then the sun goes down and the kitchen gets dark. Does the meter go UP, stay the SAME, or go DOWN? And how can that switch a whole lamp? Guess first!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s test loop has a 6 volt battery, the disc and a coil. In bright sunshine the meter reads <b>2 A</b>. Then the sun sets and it gets dark. What will the meter read?',
    c:'sw-sensor',truth:'less',
    opts:[
      {k:'more',label:'More: 3 A',icon:dialIcon(1,'#e2574c'),m:'sw-ldr-reverse'},
      {k:'same',label:'Same: 2 A',icon:dialIcon(2/3,'#f2a31b'),m:'sw-fixed'},
      {k:'less',label:'Less: '+I_NIGHT+' A',icon:dialIcon(+I_NIGHT/3,'#2e8a4f')}
    ]
  },
  toyTip:'Press the big SUNSET button and watch the disc, the lever and the lamp. Then use the stepper to stop at each level. Try the thermistor, the other contact, and Show the idea.',

  /* 3. the toy: a small SENSOR circuit (6 V battery, an LDR or thermistor, and the relay coil of 2 ohms) and a separate LAMP circuit (its own 6 V battery, a 1.5 ohm lamp, the relay lever).
     The sensor is 28, 10, 4, 2 or 1 ohms at levels 1 to 5, so the coil current is 6 ÷ (sensor + 2) = 0.2, 0.5, 1, 1.5 or 2 amps.
     The spring wins below 0.6 amps (lever up on the TOP contact); at 0.6 amps or more the electromagnet pulls the lever down onto the LOWER contact.
     The lamp circuit takes 6 ÷ 1.5 = 4 amps when its contact is closed. The LDR lamp is wired to the TOP contact (a dusk lamp); the thermistor fan to the LOWER contact. */
  toy:function(api){
    var st=api.state;
    var WX=6,WY=44,WW=120,WH=258,BX0=134,BY0=44,BW=380,BH=258;
    var HX=200,HY=170,LL=150,TR=-.16,TP=.0805,LAMPX=440,LAMPY=96,LR=22;
    var E0={x:HX+LL*Math.cos(TR),y:HY+LL*Math.sin(TR)},E1={x:HX+LL*Math.cos(TP),y:HY+LL*Math.sin(TP)};
    var SEN=[[126,196],[222,196],[302,196],[318,196],[318,252],[146,252],[146,214],[126,214],[126,196]];
    var KS=34,SP=26,MOVE=1.4,HOLD=2;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)';
    var LN=['Night','Dusk','Cloudy','Bright','Sunny'],HN=['Cold','Cool','Warm','Hot','Roasting'];
    var STOP=['#0e1433','#4b3470','#7fb6e0','#5cb8f0','#4aaeee'],SBOT=['#262c5e','#f08a4b','#cfe9f8','#d8f0ff','#e8f6ff'];
    var HTOP=['#9fd0f0','#bfe3f7','#ffe7b8','#ffb870','#ff8a50'],HBOT=['#dff1fb','#eaf6fd','#ffd9a0','#ff9a55','#ff6a3a'];
    var STARS=[[22,66],[48,104],[92,70],[112,120],[30,150],[70,132],[100,160],[16,196]];
    var goBtn;
    ['happy','cheer','think','wow'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    ['happy','think','worry'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.set=5;st.mode=0;st.swap=false;st.show=false;st.mv=null;st.sk=5;st.p=1;st.tgt=1;st.ld=0;st.clock=0;
    st.phS=0;st.phL=0;st.fa=0;st.cel=0;st.touched=false;st.said=true;st.stab=0;st.sawTherm=false;st.sawSwap=false;
    st.sv=5;st.sync=false;                /* the number shown inside the stepper control, and a flag for moving it from code */
    var stepEl=null;

    function lev(){return st.mv?st.mv.lev:st.set;}
    function low(){return (st.mode===1)!==st.swap;}                 /* is the lamp or fan wired to the LOWER contact? */
    function nameAt(l){return (st.mode?HN:LN)[l-1];}
    function pulledAt(l){return AM(l)>=PULL;}
    function onAt(l){return low()?pulledAt(l):!pulledAt(l);}
    function sigOf(l){return st.mode+'|'+st.swap+'|'+l;}
    st.base=onAt(5);st.sig=sigOf(5);
    function dirNow(){return st.set>=3?-1:1;}
    function setGo(){
      if(!goBtn)return;
      if(st.mv){goBtn.innerHTML='⏹ STOP';return;}
      goBtn.innerHTML=st.mode?(dirNow()>0?'🔥 HEAT UP':'❄️ COOL DOWN'):(dirNow()<0?'🌇 SUNSET':'🌅 SUNRISE');
    }
    function info(l,via){return {mode:st.mode,lev:l,name:nameAt(l),R:RT[l-1],I:AM(l),pull:pulledAt(l),on:onAt(l),swap:st.swap,via:via,sawTherm:st.sawTherm,sawSwap:st.sawSwap};}
    api.cleanup=function(){st.mv=null;};

    /* what Zara says, always with the exact numbers the toy shows */
    function movieMsg(a,b){
      var s=st.mode?'thermistor':'LDR',ld=st.mode?'fan':'lamp',head=st.mode?(b>a?'Heating up!':'Cooling down!'):(b<a?'Sunset!':'Sunrise!');
      return head+' The '+s+' went from <b>'+RT[a-1]+' Ω</b> to <b>'+RT[b-1]+' Ω</b>, and the coil current went from <b>'+fm(AM(a))+' A</b> to <b>'+fm(AM(b))+' A</b>. '+(pulledAt(b)?'That is 0.6 A or more, so the lever is pulled down.':'That is under 0.6 A, so the spring lifts the lever.')+' The '+ld+' is wired to the '+(low()?'lower':'top')+' contact: <b>'+(onAt(b)?'ON':'OFF')+'</b>.';
    }
    function settleMsg(l){
      var s=st.mode?'thermistor':'LDR',ld=st.mode?'fan':'lamp',R=RT[l-1],h;
      h='<b>'+nameAt(l)+'</b>: the '+s+' is <b>'+R+' Ω</b>, so the coil gets 6 ÷ ('+R+' + 2) = <b>'+fm(AM(l))+' A</b>. ';
      h+=pulledAt(l)?'That is 0.6 A or more: the lever is pulled down. ':'That is under 0.6 A: the spring lifts the lever. ';
      h+='The '+ld+' is wired to the '+(low()?'lower':'top')+' contact, so it is <b>'+(onAt(l)?'ON':'OFF')+'</b>.';
      if(st.swap)h+=' Backwards! The relay did its job. Only the wire moved.';
      return h;
    }
    /* a run is over: leave the scene where it stopped, and move the stepper's own number there too (the engine keeps that number inside the control),
       so the picture, the stepper and the button label all agree */
    function land(l){
      var bs=stepEl&&stepEl.querySelectorAll?stepEl.querySelectorAll('.step'):null,n=0;
      st.set=l;
      if(!bs||bs.length<2||typeof bs[0].onclick!=='function'||typeof bs[1].onclick!=='function')return;
      st.sync=true;
      try{while(st.sv!==l&&n++<8){if(st.sv>l){bs[0].onclick();st.sv--;}else{bs[1].onclick();st.sv++;}}}catch(e){}
      st.sync=false;
    }
    function endMovie(){
      var m=st.mv;
      api.say(movieMsg(m.from,m.end),'zara');
      api.ran(info(m.end,'movie'));
      st.cel=1.6;
      st.mv=null;land(m.end);st.sig=sigOf(st.set);st.said=true;st.base=onAt(st.set);setGo();
    }
    /* a manual change has settled: say what it did, and count it as a run if the lamp or fan flipped */
    function settle(){
      var l=lev(),on=onAt(l);
      api.say(settleMsg(l),'zara');
      if(on!==st.base){st.cel=1.2;api.ran(info(l,'step'));}
      st.base=on;
    }
    function go(){
      var d,l;
      st.touched=true;
      if(st.mv){l=st.mv.lev;st.mv=null;land(l);st.sig=sigOf(l);st.said=false;st.stab=0;setGo();SFX.pop();return;}   /* STOP: stay at this level, then say what it does */
      d=dirNow();
      st.mv={dir:d,lev:st.set,from:st.set,end:d<0?1:5,t:0,hold:0};
      setGo();SFX.swish();
    }

    goBtn=api.button('🌇 SUNSET',go,'go big');
    stepEl=api.stepper('Light or heat level',1,5,5,function(v){if(st.sync)return;st.sv=v;st.set=v;st.touched=true;st.mv=null;setGo();SFX.pop();});
    api.toggle('🌡 Thermistor, not LDR',function(on){st.mode=on?1:0;st.mv=null;st.touched=true;if(on)st.sawTherm=true;setGo();SFX.pop();});
    api.toggle('🔀 Other contact',function(on){st.swap=on;st.mv=null;st.touched=true;if(on)st.sawSwap=true;SFX.pop();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});

    api.onTick(function(dt){
      var mv=st.mv,l,I,tg,closed,wasOn,sg;
      dt=Math.min(dt,.05);
      st.clock+=dt;if(st.cel>0)st.cel-=dt;
      if(mv){
        mv.t+=dt;
        if(mv.lev!==mv.end){if(mv.t>=MOVE){mv.t=0;mv.lev+=mv.dir;}}
        else{mv.hold+=dt;if(mv.hold>=HOLD)endMovie();}
      }
      l=lev();I=AM(l);tg=pulledAt(l)?1:0;
      st.sk+=(l-st.sk)*Math.min(1,dt*2.2);
      if(tg!==st.tgt){st.tgt=tg;SFX.tap();}
      st.p+=clamp(tg-st.p,-dt*5,dt*5);
      closed=low()?st.p>.95:st.p<.05;
      wasOn=st.ld>.5;
      st.ld+=clamp((closed?1:0)-st.ld,-dt*6,dt*6);
      if(st.ld>.5&&!wasOn&&st.touched)SFX.ding();
      st.phS=(st.phS+dt*KS*I)%SP;
      if(st.ld>.05)st.phL=(st.phL+dt*KS*(VS/RL)*st.ld)%SP;
      st.fa+=dt*st.ld*12;
      sg=sigOf(l);
      if(st.mv){st.sig=sg;st.stab=0;st.said=true;}
      else if(sg!==st.sig){st.sig=sg;st.stab=0;st.said=false;}
      else if(!st.said){st.stab+=dt;if(st.stab>=1.3&&Math.abs(st.p-tg)<.01){st.said=true;settle();}}
    });

    /* ---------- drawing helpers ---------- */
    function mixc(a,b,t){t=clamp(t,0,1);var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);function ch(s){return Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t);}return 'rgb('+ch(16)+','+ch(8)+','+ch(0)+')';}
    function tab(t,v){var i=clamp(Math.floor(v)-1,0,t.length-2),u=clamp(v-1-i,0,1),a=parseInt(t[i].slice(1),16),b=parseInt(t[i+1].slice(1),16),r=[],s;for(s=16;s>=0;s-=8)r.push((a>>s&255)*(1-u)+(b>>s&255)*u);return r;}   /* a colour between two table entries, as [r,g,b] */
    function rgb(c,d,t){t=t||0;d=d||c;return 'rgb('+Math.round(c[0]+(d[0]-c[0])*t)+','+Math.round(c[1]+(d[1]-c[1])*t)+','+Math.round(c[2]+(d[2]-c[2])*t)+')';}
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function outlined(s,x,y,col,size,al){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,x,y);
      ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.textAlign='left';
    }
    function wire(x1,y1,x2,y2){ctx.lineCap='round';line2(x1,y1,x2,y2,'#8f5420',9);line2(x1,y1,x2,y2,'#d9873a',6);line2(x1,y1,x2,y2,'#f2bd82',2);}
    function plen(p){var L=0,i;for(i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L;}
    function pointAt(p,s){
      var i,d,u;
      for(i=1;i<p.length;i++){
        d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
        if(s<=d){u=d?s/d:0;return [p[i-1][0]+(p[i][0]-p[i-1][0])*u,p[i-1][1]+(p[i][1]-p[i-1][1])*u];}
        s-=d;
      }
      return p[p.length-1];
    }
    function dotsOn(p,ph,col,al,skip){
      var L=plen(p),s,q;
      ctx.globalAlpha=al;
      for(s=ph;s<L;s+=SP){q=pointAt(p,s);if(skip(q[0],q[1]))continue;circ(q[0],q[1],5,col,'#ffffff',1.5);}
      ctx.globalAlpha=1;
    }
    function loadPath(){
      var lw=low(),cy=lw?193:135,e=lw?E1:E0;
      return [[HX,HY],[e.x,e.y],[360,cy],[384,cy],[384,252],[500,252],[500,LAMPY],[HX,LAMPY],[HX,HY]];
    }
    function drawBat(x,y,w,h,lab){
      var k;
      rr2(x,y,w,h,7);ctx.fillStyle='#2f5d8a';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      rr2(x,y,w,8,5);ctx.fillStyle='#ffd166';ctx.fill();
      for(k=1;k<4;k++)line2(x+k*w/4,y+8,x+k*w/4,y+h-2,'rgba(23,57,92,.55)',2);
      txt(lab,x+w/2,y+h-4,18,'#ffffff','center');
    }

    /* ---------- the window (outside) and the sensor ---------- */
    function drawWindow(){
      var sk=st.sk,g,k,sy,al,top,bot,th;
      top=tab(st.mode?HTOP:STOP,sk);bot=tab(st.mode?HBOT:SBOT,sk);
      g=ctx.createLinearGradient(0,WY,0,WY+WH);g.addColorStop(0,rgb(top));g.addColorStop(1,rgb(bot));
      rr2(WX,WY,WW,WH,12);ctx.fillStyle=g;ctx.fill();
      ctx.save();rr2(WX,WY,WW,WH,12);ctx.clip();
      if(!st.mode){
        al=clamp((2.2-sk)/1.2,0,1);
        if(al>0){
          ctx.globalAlpha=al;
          for(k=0;k<STARS.length;k++)circ(STARS[k][0],STARS[k][1]+Math.sin(st.clock*2+k)*1.5,2.2,'#fff6dc');
          circ(88,92,13,'#f6f1cf');circ(95,87,11,rgb(top,bot,(87-WY)/WH));
          ctx.globalAlpha=1;
        }
        sy=86+(5-sk)*44;                      /* at Dusk the sun sits on the horizon, at Night it is gone */
        if(sy<258){
          ctx.fillStyle='rgba(255,220,120,.25)';ctx.beginPath();ctx.arc(66,sy,38,0,7);ctx.fill();
          circ(66,sy,22,mixc('#ffd23a','#ff7a2a',(5-sk)/3.2),'#fff3b0',3);
          if(!st.touched)circ(66,sy,32+Math.sin(st.clock*5)*3,null,'rgba(255,255,255,.85)',3);
        }
        ctx.fillStyle=mixc('#c98a4f','#2a2230',(5-sk)/4);ctx.fillRect(WX,240,WW,62);
        rr2(18,214,32,30,6);ctx.fillStyle=mixc('#9a6a3a','#1c1824',(5-sk)/4);ctx.fill();
      }else{
        th=186-(sk-1)*28;
        rr2(33,56,14,134,7);ctx.fillStyle='#f2f6fa';ctx.fill();ctx.strokeStyle='#8aa0b8';ctx.lineWidth=3;ctx.stroke();
        for(k=0;k<5;k++)line2(50,76+k*26,58,76+k*26,'#8aa0b8',3);
        circ(40,198,14,'#e2574c','#a8302a',3);
        rr2(36,th,8,192-th,4);ctx.fillStyle='#e2574c';ctx.fill();
        if(sk>2.5){
          ctx.strokeStyle='rgba(226,87,76,.55)';ctx.lineWidth=4;ctx.lineCap='round';
          for(k=0;k<3;k++){
            ctx.beginPath();
            for(g=0;g<=10;g++)ctx.lineTo(78+k*14+Math.sin(st.clock*4+g*.9+k)*4,236-g*9-(st.clock*18+k*20)%10);
            ctx.stroke();
          }
        }
        ctx.fillStyle='#c98a4f';ctx.fillRect(WX,240,WW,62);
      }
      ctx.restore();
      rr2(WX,WY,WW,WH,12);ctx.strokeStyle='#8a5a2a';ctx.lineWidth=5;ctx.stroke();
    }
    function drawSensor(){
      var x=104,y=205,b=clamp((st.sk-1)/4,0,1),k;
      ctx.lineCap='round';
      line2(x+8,y-7,SEN[0][0],SEN[0][1],'#8a95a0',4);line2(x+8,y+7,SEN[7][0],SEN[7][1],'#8a95a0',4);
      if(!st.mode){
        circ(x,y,18,'#d9c9a0','#7a6a45',3);
        circ(x,y,13,mixc('#4a4650','#fff4c0',b),'#9a8a5a',2);
        ctx.strokeStyle='#b8863a';ctx.lineWidth=2.5;ctx.lineJoin='round';
        ctx.beginPath();ctx.moveTo(x-9,y-7);for(k=0;k<5;k++)ctx.lineTo(x+(k%2?-9:9),y-7+k*3.5);ctx.stroke();
      }else{
        ctx.fillStyle='#a04030';ctx.beginPath();ctx.ellipse(x,y,12,16,0,0,7);ctx.fill();
        ctx.strokeStyle='#5a1e16';ctx.lineWidth=2.5;ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(x-4,y-5,3,6,0,0,7);ctx.fill();
      }
      outlined(st.mode?'thermistor':'LDR',122,238,INK,17,'right');
      if(st.show)chip(RT[lev()-1]+' Ω',66,270,'center','#fff0c2','#7a4a12',18);
    }

    /* ---------- the board: wires, parts, relay ---------- */
    function drawWires(){
      var lw=low(),cy=lw?193:135;
      wire(126,196,214,196);wire(310,196,318,196);wire(318,196,318,252);wire(318,252,272,252);wire(196,252,146,252);wire(146,252,146,214);wire(146,214,126,214);
      wire(HX,LAMPY,LAMPX-LR+2,LAMPY);wire(LAMPX+LR-2,LAMPY,500,LAMPY);wire(500,LAMPY,500,252);wire(500,252,486,252);wire(410,252,384,252);
      wire(384,252,384,cy);wire(384,cy,360,cy);wire(HX,LAMPY,HX,HY);
    }
    function drawCoil(){
      var k,x;
      rr2(214,190,96,12,5);ctx.fillStyle='#a9b3bd';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
      for(k=0;k<7;k++){x=226+k*12;line2(x,185,x+6,207,'#8a4220',6);line2(x,185,x+6,207,'#c8642d',3.6);}
      if(st.p>.5){ctx.globalAlpha=(st.p-.5)*1.2;ctx.strokeStyle='rgba(47,111,208,.75)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(262,196,60,26,0,0,7);ctx.stroke();ctx.globalAlpha=1;}
    }
    function drawRelay(){
      var lw=low(),th=TR+(TP-TR)*st.p,sx=HX+126*Math.cos(th),sy=HY+126*Math.sin(th)-3,k,t;
      /* the two contacts: the one the lamp or fan is wired to is gold */
      rr2(332,104,34,12,3);ctx.fillStyle='#7d8a96';ctx.fill();line2(349,116,349,126,'#7d8a96',5);
      rr2(338,126,22,E0.y-3-126,3);ctx.fillStyle=lw?'#aab4be':'#e0b25a';ctx.fill();ctx.strokeStyle='#5d6b7c';ctx.lineWidth=2;ctx.stroke();
      rr2(338,E1.y+3,22,201-E1.y-3,3);ctx.fillStyle=lw?'#e0b25a':'#aab4be';ctx.fill();ctx.stroke();
      line2(349,201,349,214,'#7d8a96',5);rr2(332,214,34,12,3);ctx.fillStyle='#7d8a96';ctx.fill();
      /* the spring */
      rr2(310,106,24,10,3);ctx.fillStyle='#7d8a96';ctx.fill();
      ctx.strokeStyle='#8a95a0';ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(322,116);
      for(k=1;k<8;k++){t=k/8;ctx.lineTo(322+(k%2?-5:5),116+(sy-116)*t);}
      ctx.lineTo(sx,sy);ctx.stroke();
      /* the lever with its iron plate */
      ctx.save();ctx.translate(HX,HY);ctx.rotate(th);
      rr2(0,-3.5,LL,7,3);ctx.fillStyle='#b7c1cb';ctx.fill();ctx.strokeStyle='#5d6b7c';ctx.lineWidth=2;ctx.stroke();
      rr2(50,3,26,7,2);ctx.fillStyle='#59606a';ctx.fill();
      rr2(LL-10,-3.5,10,7,2);ctx.fillStyle='#e0b25a';ctx.fill();
      ctx.restore();
      circ(HX,HY,7,'#46647f','#2b3f55',2);
    }
    function drawLamp(g){
      var r=20,rad,gr,k,an;
      if(g>.01){
        rad=34+46*g;gr=ctx.createRadialGradient(LAMPX,LAMPY,4,LAMPX,LAMPY,rad);
        gr.addColorStop(0,'rgba(255,236,140,'+(.3+.5*g)+')');gr.addColorStop(1,'rgba(255,236,140,0)');
        ctx.fillStyle=gr;ctx.beginPath();ctx.arc(LAMPX,LAMPY,rad,0,7);ctx.fill();
        if(g>.6){for(k=0;k<8;k++){an=k*Math.PI/4+.4;line2(LAMPX+Math.cos(an)*(r+6),LAMPY+Math.sin(an)*(r+6),LAMPX+Math.cos(an)*(r+6+14*(g-.6)/.4),LAMPY+Math.sin(an)*(r+6+14*(g-.6)/.4),'rgba(255,200,40,.9)',4);}}
      }
      circ(LAMPX,LAMPY,r,mixc('#e9eef2','#fff3a8',g),'#8fa0ad',3);
      ctx.strokeStyle=mixc('#6a5a4a','#ff7a10',g);ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(LAMPX-r+3,LAMPY);ctx.lineTo(LAMPX-9,LAMPY);ctx.lineTo(LAMPX-5,LAMPY-7);ctx.lineTo(LAMPX,LAMPY+6);ctx.lineTo(LAMPX+5,LAMPY-7);ctx.lineTo(LAMPX+9,LAMPY);ctx.lineTo(LAMPX+r-3,LAMPY);ctx.stroke();
    }
    function drawFan(g){
      var k;
      circ(LAMPX,LAMPY,24,'#eef3f7','#7d8a96',3);
      ctx.save();ctx.translate(LAMPX,LAMPY);ctx.rotate(st.fa);
      for(k=0;k<3;k++){ctx.rotate(Math.PI*2/3);ctx.fillStyle=g>.3?'#4aa3ff':'#8aa0b8';ctx.beginPath();ctx.ellipse(11,0,11,6,0,0,7);ctx.fill();}
      ctx.restore();
      circ(LAMPX,LAMPY,5,'#46647f');
      if(g>.5)for(k=0;k<3;k++)line2(LAMPX+30,LAMPY-10+k*10,LAMPX+44+((st.clock*40+k*9)%12),LAMPY-10+k*10,'rgba(74,163,255,.7)',3);
    }
    function drawGauge(I){
      var gx=218,gw=120,gy=50,gh=13,u=clamp(I/2,0,1),tx=gx+gw*PULL/2;
      txt('Current',142,63,18,INK,'left');
      rr2(gx,gy,gw,gh,6);ctx.fillStyle='#e6edf2';ctx.fill();
      rr2(gx,gy,Math.max(10,gw*u),gh,6);ctx.fillStyle=I>=PULL?'#e08a2a':'#f2c14e';ctx.fill();
      line2(tx,gy-5,tx,gy+gh+5,'#d9473f',3);
      txt(fm(I)+' A',gx+gw+12,64,20,'#9a4a0a','left');
      txt('lever moves at '+PULL+' A',tx,82,17,'#a02f28','center');
    }

    function captionText(){
      if(st.mv)return st.mode?(st.mv.dir>0?'The room is heating up…':'The room is cooling down…'):(st.mv.dir<0?'The sun is going down…':'The sun is coming up…');
      if(!st.touched)return 'Press the big button!';
      if(st.swap)return 'Wired the other way: backwards!';
      return 'Change the level, or press the button';
    }

    api.onDraw(function(){
      var l=lev(),I=AM(l),lw=low(),g=st.ld,ld=st.mode?'Fan':'Lamp',k,s,face,bounce,pth=loadPath(),on=g>.5,pulled=st.p>.5;
      var gradBg=ctx.createLinearGradient(0,0,0,302);gradBg.addColorStop(0,'#232c52');gradBg.addColorStop(1,'#46568a');
      ctx.fillStyle=gradBg;ctx.fillRect(0,0,520,302);
      ctx.fillStyle='#8a5530';ctx.fillRect(0,302,520,38);ctx.fillStyle='#a8683a';ctx.fillRect(0,302,520,5);
      drawWindow();
      rr2(BX0,BY0,BW,BH,14);ctx.fillStyle='#f6ecd2';ctx.fill();ctx.strokeStyle='#b88a52';ctx.lineWidth=4;ctx.stroke();
      drawWires();
      drawBat(196,239,76,26,VS+' V');drawBat(410,239,76,26,VS+' V');
      drawCoil();
      drawRelay();
      drawSensor();
      /* the moving charges: blue in the small sensor circuit, gold in the lamp circuit */
      dotsOn(SEN,st.phS,'#2f6fd0',1,function(x,y){return x<132||(x>194&&x<274&&y>237&&y<267);});
      dotsOn(pth,st.ld>.05?st.phL:0,'#f5c518',st.ld>.05?1:.28,function(x,y){return (x>408&&x<488&&y>237&&y<267)||Math.hypot(x-LAMPX,y-LAMPY)<LR+4;});
      if(st.mode)drawFan(g);else drawLamp(g);
      /* labels */
      txt('relay',192,128,17,INK,'right');
      txt(st.show?'coil '+RC+' Ω':'coil',262,226,17,INK,'center');
      drawGauge(I);
      if(st.show){
        chip(pulled?'PULLED':'LIFTED',262,134,'center',pulled?'#d9ecfb':'#ffe3c9',pulled?'#17539a':'#8a3a10',17);
        chip(ld+': '+(g>.5?I_LAMP:'0')+' A',LAMPX+2,144,'center','#fff0c2','#7a4a12',18);
        chip('6 V ÷ ('+RT[l-1]+' + '+RC+') Ω = '+fm(I)+' A',142,292,'left','#d9ecfb','#17539a',17);
      }else{
        txt('Sensor circuit',142,292,17,'#2f6fd0','left');
      }
      txt(ld+' circuit',508,292,17,'#a8741a','right');
      /* the top bar, the characters and the caption */
      chip((st.mode?'Heat: ':'Light: ')+nameAt(l),6,30,'left',CREAM,INK,20);
      chip(ld+': '+(on?'ON':'OFF'),460,30,'right',on?'#fff0c2':CREAM,on?'#7a4a12':INK,20);
      face=st.cel>0?'cheer':(st.mv?'wow':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,466,4-bounce,44,44);
      s=spr('gurgle',on?'happy':'think');if(s)ctx.drawImage(s,6,300,38,38);
      txt(captionText(),270,330,18,'#fff6e8','center');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='less'?'You guessed <b>less</b>, and you were right!':(p==='same'?'You guessed <b>the same</b>. Not this time!':'You guessed <b>more</b>. Not this time!');
      var tail=(L.name&&L.mode===0)?' Your last test: <b>'+L.name+'</b>, <b>'+fm(L.I)+' A</b>.':'';
      return head+' In the toy, full sunshine gives <b>'+I_SUN+' A</b>, but night gives only <b>'+I_NIGHT+' A</b>: ten times less.'+tail;}},
    {who:'zara',face:'cheer',say:'The disc is an {{ldr}}, a light-dependent {{resistor}}. It is a light sensor, a part that notices light. In bright light its {{resistance}} is LOW. In the dark it is HIGH. In the toy it is <b>'+RT[4]+' Ω</b> in sunshine and <b>'+RT[0]+' Ω</b> at night.'},
    {who:'noor',face:'smug',say:'The old rule again: current = {{voltage}} ÷ resistance. The coil has <b>'+RC+' Ω</b> and is in {{series}} with the LDR, so ohms add up. Night: 6 ÷ ('+RT[0]+' + '+RC+') = <b>'+I_NIGHT+' A</b>. Sunshine: 6 ÷ ('+RT[4]+' + '+RC+') = <b>'+I_SUN+' A</b>. (Toy ohms are small and made up.)'},
    {who:'sami',face:'wow',say:'But '+I_NIGHT+' A is tiny! It cannot light a big lamp! And the lamp must shine in the dark, when the loop has LESS current, not more! How can a tiny current switch on a big lamp?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'With a {{relay}}: a switch moved by an {{electromagnet}} (the coil). A spring holds the lever (a metal arm) up on the top contact (a metal pad). A coil current of <b>'+PULL+' A or more</b> pulls it down to the lower contact.'},
    {who:'zara',face:'smug',say:'The lamp has its OWN battery, wired through the TOP contact. While the lever touches it, the loop is complete. Sunshine: coil <b>'+I_SUN+' A</b>, lever pulled down, a gap, lamp OFF. Dusk: <b>'+I_DUSK+' A</b>, spring wins, lamp ON, taking <b>'+I_LAMP+' A</b>!'},
    {who:'sami',face:'wow',say:'So the little loop only GIVES ORDERS, like Khala telling me to bring the chai! And the lamp circuit does the heavy work, like me carrying the tray. No wire joins them, only a magnetic pull!'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:function(E){
      var L=E.last||{};
      return (L.sawTherm?'You tried it! ':'')+'A {{thermistor}} does the same for heat. The usual kind, called NTC, has LOW resistance when hot. So the lever is pulled down, and the fan on the lower contact is ON. (On the other contact it works BACKWARDS.)';}}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does light change how much current an LDR lets through?',a:'An LDR is made of a special material. In the dark, most of its {{electron|electrons}} are held tightly in place, so very few can carry a {{current}}. Light gives them energy, and more of them break free. More free electrons means an easier path, so the resistance falls.'},
    {q:'Why not put the lamp straight into the LDR’s loop? Then we would not need a relay!',a:'Try it in your head. In that loop, more light means less resistance and more current. So the lamp would shine brightest at noon and go dim in the dark: backwards! Also, the sensor loop gives only '+I_SUN+' A at most, but the lamp needs '+I_LAMP+' A. The relay fixes both problems.'},
    {q:'Why does a relay keep the two circuits apart?',a:'The lever is moved by a magnetic pull, not by current passing through it. So a small, safe circuit can switch a big circuit, and no current goes from one to the other. Real street lamps use {{mains}} electricity, which is far too strong and dangerous for us. NEVER touch wires to a wall socket. Leave all mains work to a trained electrician.'},
    {q:'A metal heater wire holds back MORE current when it is hot. Why is a thermistor the other way round?',a:'Good question! In a metal wire, heat makes the {{particle|particles}} (atoms) jiggle more. So the electrons bump into them more, and the resistance rises a little. A thermistor is made of a different material, a bit like an LDR. Heat frees more electrons, so its resistance falls a lot. That is the usual kind, called NTC.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'sw-sensor',uses:['ldr'],q:'This part has a LOW resistance in bright light and a HIGH resistance in the dark. It is called the ___.',
      bank:[{t:'relay',m:'sw-relay-senses'},'LDR','thermistor'],a:'LDR',
      why:'An LDR is the light sensor: bright light makes its resistance low. A relay is the switch moved by an electromagnet, and a thermistor is a heat sensor. In the toy, the LDR was '+RT[4]+' Ω in sunshine and '+RT[0]+' Ω at night.'},
    {type:'teach',c:'sw-relay',uses:['relay'],q:'(Biscuit asks: “Mrrow? The lamp has its OWN battery. How can the little sensor loop switch it on?”) What do you teach her?',
      opts:[{t:'The lamp’s big current also runs through the coil',m:'sw-same-loop'},{t:'The relay can see the dark and decides by itself',m:'sw-relay-senses'},'The coil is an electromagnet that pulls the lever'],a:2,
      why:'The small current makes the coil an electromagnet, and its pull moves the lever. The two circuits are separate. The relay cannot see: the LDR changes the coil current, and the relay obeys. In the toy, the coil had '+I_NIGHT+' A at night and the lamp circuit carried '+I_LAMP+' A.'},
    {type:'order',c:'sw-relay',uses:['ldr','relay'],q:'Put what happens at sunset in order. The first thing goes at the top.',
      items:['The light on the LDR gets less','The LDR’s resistance goes up','The coil current gets smaller','The spring lifts the lever','The lamp circuit closes and the lamp comes on'],
      why:'Less light means more resistance, so the coil current falls. Below '+PULL+' A the electromagnet is too weak, and the spring lifts the lever onto the top contact. That completes the lamp circuit. In the toy, dusk gave '+I_DUSK+' A and the lamp came on.'},
    {c:'sw-sensor',uses:['thermistor'],q:'The room gets hotter. A thermistor (the usual kind) is in a loop with a battery. What happens to the current?',
      opts:[{t:'It gets smaller, because heat adds resistance',m:'sw-hot-high'},'It gets bigger, because its resistance falls',{t:'It stays the same, because it is a plain resistor',m:'sw-fixed'}],a:1,
      why:'A thermistor of the usual kind has a LOW resistance when it is hot, so more current gets through. In the toy, the Cold thermistor was '+RT[0]+' Ω ('+I_NIGHT+' A) and the Roasting one was '+RT[4]+' Ω ('+I_SUN+' A).'},
    {c:'sw-relay',uses:['ldr'],q:'Sami joins a lamp, a battery and an LDR in ONE loop, with no relay. What does the lamp do?',
      opts:['It is bright by day and dim in the dark',{t:'It is bright in the dark and dim by day',m:'sw-ldr-direct'},{t:'It shines the same all day, because an LDR is a resistor',m:'sw-fixed'}],a:0,
      why:'By day the LDR has a low resistance, so more current goes round and the lamp is brighter. In the dark the lamp is dim. That is backwards for a dusk lamp, so Zara adds a relay. In the toy, the coil had '+I_SUN+' A in sunshine and '+I_NIGHT+' A at night.'},
    {type:'num',hard:true,c:'sw-sensor',uses:['resistance','ohm'],q:'The toy’s loop has a 6 V battery and a 2 ohm coil. On a cloudy day the LDR is 4 ohms. How many amps flow?',
      a:1,unit:'amps',min:0,max:3,step:.5,
      why:'The LDR and the coil are in series, so the ohms add up: 4 + 2 = 6 Ω. Current = 6 V ÷ 6 Ω = 1 amp. That is above '+PULL+' A, so the lever is pulled down and the lamp is OFF. In the toy, Cloudy gave '+I_CLOUD+' A.'}
  ],

  /* extra practice, used only in review */
  more:[
    {c:'sw-sensor',q:'A loop has a battery and an LDR. Sami covers the LDR with his hand. What happens to the current?',
      opts:[{t:'It gets bigger, as the resistance goes down',m:'sw-ldr-reverse'},'It gets smaller, because the resistance goes up',{t:'It stays the same, as it is a plain resistor',m:'sw-fixed'}],a:1,
      why:'Covering the LDR makes it dark. In the dark its resistance is high, so less current gets through.'},
    {type:'num',c:'sw-sensor',q:'A loop has a 12 V battery, a thermistor and a 2 ohm coil in a row. On a hot day the thermistor is 1 ohm. How many amps flow?',
      a:4,unit:'amps',min:0,max:15,step:1,
      why:'Add the ohms: 1 + 2 = 3. Then 12 V divided by 3 ohms gives 4 amps.'},
    {c:'sw-relay',q:'A small switch loop uses a relay to turn on a big water pump. Where does the pump’s big current come from?',
      opts:['From a separate battery in the pump’s own circuit',{t:'From the coil, which makes a small current big',m:'sw-amplify'},{t:'From the coil loop, which runs through the pump',m:'sw-same-loop'}],a:0,
      why:'The pump has its own circuit and battery. The relay only moves a lever to close it.'},
    {c:'sw-relay',q:'In a relay, a spring holds the lever on the TOP contact until the coil pulls it down. A lamp and battery are joined to that contact. At noon the coil’s wire falls off. What does the lamp do?',
      opts:[{t:'It stays off: the relay can see that it is day',m:'sw-relay-senses'},{t:'It stays off: its current comes from the coil',m:'sw-same-loop'},'It lights up: the spring keeps its loop closed'],a:2,
      why:'With no current, the coil cannot pull, even in daylight. The spring holds the lever on the top contact, so the lamp loop is complete.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'sw-sensor',uses:['ldr'],q:'A garden light has an LDR. Morning comes and the light on the LDR gets brighter. What happens to the LDR’s resistance?',
      opts:[{t:'It gets bigger, because light adds resistance',m:'sw-ldr-reverse'},'It gets smaller, so more current can pass',{t:'It stays the same, like a plain resistor',m:'sw-fixed'}],a:1,
      why:'Light frees more electrons inside the LDR, so its resistance FALLS in bright light. A smaller resistance lets more current through.'},
    {type:'fill',c:'sw-relay',uses:['relay'],q:'A switch that an electromagnet moves, so that a small current can control a bigger circuit, is called a ___.',
      bank:['resistor','relay','thermistor'],a:'relay',
      why:'A relay is a switch moved by an electromagnet. A resistor holds current back, and a thermistor is a sensor for heat.'},
    {c:'sw-relay',uses:['relay'],q:'A car horn needs a big current, but the button on the steering wheel has only thin wires. A relay helps. What does the button do?',
      opts:[{t:'It makes the small current bigger, so the horn works',m:'sw-amplify'},'It sends a small current to the relay’s coil',{t:'It lets the horn’s big current run through the thin wires',m:'sw-same-loop'}],a:1,
      why:'The button only sends a small current to the relay’s coil. The electromagnet pulls the lever, and the lever switches the horn’s own circuit, which carries the big current. The small current stays small.'},
    {c:'sw-sensor',uses:['thermistor'],q:'A thermistor (the usual kind) sits in a fridge. The door is left open and the inside warms up. What happens to the thermistor’s resistance?',
      opts:[{t:'It gets bigger, like a metal wire',m:'sw-hot-high'},'It gets smaller, so the current rises',{t:'It stays the same, since it is a resistor',m:'sw-fixed'}],a:1,
      why:'The usual kind of thermistor has a LOW resistance when it is hot. As the fridge warms up, the resistance falls and the current rises, which a circuit can use to sound a warning.'}
  ],

  gadget:{id:'nightlight',name:'Dusk Lamp',line:'Back home, Khala Zara hangs a little round night light on the wall, with a paper label: “I switch ON when it is dark.” “Not like Sami,” she says. “He only switches on when somebody says the word chai.”'},

  /* the cliffhanger: leads into chapter 12 (the cracked cable) */
  next:{
    beats:[
      {who:'narrator',say:'At sunset the relay clicked and the dusk lamp came on all by itself. Nobody touched a switch. Sami cheered so loudly that Mr Gurgle fell off his stool. Biscuit looked at the lamp, then the sun, then Sami, and ignored all three.'},
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'It works! A lamp that thinks, and I can finally drink my chai in peace. Now I want a BIGGER lamp for the roof. Let us raid Uncle Tariq’s junk box for an old cable.'},
      {who:'narrator',scene:'garage',say:'In Uncle Tariq’s garage, Sami dragged out a long, dusty cable. Its plastic cover was cracked, and bare copper showed. It was NOT plugged into anything. It just lay on the floor. Mr Gurgle waddled over and pecked towards the shiny copper.'},
      {who:'zara',face:'worry',say:'STOP! Nobody touches that!'}
    ],
    teaser:'Next: a cracked cable in the garage, and a loud “STOP!”…'
  }
});
})();
