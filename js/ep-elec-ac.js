/* Physics Lab: World 4 chapter 9, "The Blinking Bulb" (direct and alternating current, voltage traces, frequency, the mains).
   Serial: "The Case of the Windy Lights". World 4 "Sparks & Magnets", room 4.5.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'alternating-current',w:'alternating current',say:'AWL-ter-nay-ting KUR-unt',room:'4.5',mean:'Current that keeps swapping direction: first one way, then the other way, again and again. We call it a.c. for short.',ex:'The pinwheel makes alternating current, so the tiny bulb blinks.',root:'To "alternate" means to take turns, first one, then the other. The current takes turns going each way.',ur:'متبادل رو',formal:'In alternating current (a.c.) the current reverses direction again and again. The voltage of an a.c. source swings between positive and negative, so a graph of voltage against time is a wave (for a simple generator, a sine wave). The number of complete cycles each second is the frequency, in hertz. The mains supply in Pakistan is a.c. of about 230 V at 50 Hz.'});
PL.word({id:'direct-current',w:'direct current',say:'dy-REKT KUR-unt',room:'4.5',mean:'Current that goes one way only, all the time. A battery gives direct current. We call it d.c. for short.',ex:'A torch battery gives direct current, so its bulb glows steadily.',root:'"Direct" here means straight on, in one direction, with no turning back.',ur:'راست رو',formal:'In direct current (d.c.) the charges move in one direction only. Cells and batteries give d.c. If the voltage is steady, a graph of voltage against time is a flat line.'});
PL.word({id:'mains',w:'mains',say:'MAYNZ',room:'4.5',mean:'The electricity that comes from the wall sockets in a house. In Pakistan it is alternating current of about 230 volts and 50 hertz. It is very strong and dangerous, so never touch it.',ex:'The kitchen fan runs on the mains, but the toy fan runs on a small battery.',root:'It comes along the "main" cable, the big supply line that goes into the house.',ur:'گھریلو بجلی',formal:'The mains is the electricity supply to homes and other buildings. In Pakistan it is alternating current of about 230 V at 50 Hz. This voltage is large enough to give a fatal electric shock, so only a qualified electrician should work on mains wiring.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'al-flip',name:'Direct and alternating current',world:'elec',room:'4.5',
  sum:'Direct current (d.c.) goes one way only, like the current from a battery. A graph of its voltage against time is a flat line. Alternating current (a.c.) keeps swapping direction. A coil spinning in a magnetic field gives a.c. Its graph is a wave: above the middle line the push goes one way, below it the other way. A bulb lights with the size of the current, not its direction, so a slow a.c. makes it blink.',
  dinner:'A torch battery draws a flat line on a voltage trace, but a bicycle dynamo draws a wave. What does the wave tell us about the current? (It keeps swapping direction.) Why does a lamp flicker when you cycle very slowly? (The current is zero for an instant each time it swaps.)',
  home:'On paper, draw a dashed middle line. A swing goes forward, then back. Draw where it is, as time goes by: above the line when it is forward, below when it is back. You get a wave. A battery gives a flat line. Never use wall sockets for experiments.'});
NEXT.concept({id:'al-hz',name:'Faster spin, higher frequency, and the mains',world:'elec',room:'4.5',
  sum:'The faster the coil spins, the higher the frequency (more waves each second, in hertz) and the bigger the voltage. Very fast flashes blur into a steady glow. The mains is a.c.: in Pakistan about 230 volts at 50 hertz. That is 50 full back-and-forth swings every second, far too fast to see. It pushes much harder than a battery and is very dangerous.',
  dinner:'The label on a fan says 230 V and 50 Hz. Which number is the push, and which counts the swings each second? (230 V is the push. 50 Hz is 50 full swings a second.) Why can we not see the light blink? (Too fast for our eyes.)',
  home:'First, wave a pencil slowly in front of your face, then very fast: fast movement blurs, and so do fast flashes of light. Then, with a grown-up, read the label of a kettle or fan that is NOT plugged in. Find V (volts) and Hz (hertz). Do not open it.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'al-battery-like',c:'al-flip',
  kid:'Lots of people think a generator pushes steadily one way, like a battery. But a spinning coil swaps its push every half turn, so its trace is a wave. Only a battery draws a flat line.',
  parent:'Your child may think every source of electricity gives a steady one-way current, like a battery.',
  talk:'Ask: “A swing goes forward, then back. A rickshaw on a straight road goes only forward. Which one is like a battery, and which one is like our pinwheel?”'});
NEXT.misc({id:'al-blink-broken',c:'al-flip',
  kid:'Lots of people think a blinking bulb means a loose wire. A loose wire flickers at random. Our pinwheel bulb blinked in time with the wheel. The current really does swap direction, and it is zero for a moment each time.',
  parent:'Your child may think a blinking bulb always means a loose or broken connection.',
  talk:'Ask: “If a wire were loose, would the blinks follow the speed of the wheel, or would they be random?”'});
NEXT.misc({id:'al-round',c:'al-flip',
  kid:'Lots of people think the current goes round and round the loop one way, even with a.c. But with a.c. the tiny charges only shuffle a little way forward and back, again and again. With a battery, they do go round.',
  parent:'Your child may think that alternating current still circulates round the circuit in one direction.',
  talk:'Ask: “Push a rickshaw forward and back, forward and back, along one short bit of road. Does it ever go all the way round the bazaar?”'});
NEXT.misc({id:'al-below-zero',c:'al-flip',
  kid:'Lots of people think the line below the middle means a smaller push, no push, or a switched-off bulb. But below the middle line the push is simply the other way round. The bulb still lights there, and is dark only where the line crosses the middle.',
  parent:'Your child may think that a negative part of a voltage graph means there is no voltage, instead of a push in the opposite direction.',
  talk:'Ask: “If going up the stairs is plus, is going down the stairs zero? Or is it the other way round?”'});
NEXT.misc({id:'al-fast-blinks',c:'al-hz',
  kid:'Lots of people think a faster wheel makes the bulb blink more and more. But when flashes come very fast, your eyes cannot follow them. A fast a.c. bulb looks steady, even though it is still flashing.',
  parent:'Your child may think that a higher frequency makes flicker easier to see, when very fast flashes blur into a steady light (in the toy from 10 flashes a second; real eyes need about 50).',
  talk:'Spin a pencil very fast, or flick a fan on high. Ask: “Can you see each blade? Why does the fast fan look like a blur?”'});
NEXT.misc({id:'al-hz-volts',c:'al-hz',
  kid:'Lots of people think hertz tell how strong the push is. But hertz count how many waves happen every second. Volts tell the size of the push. The mains is 230 volts AND 50 hertz, two different numbers.',
  parent:'Your child may mix up frequency (hertz) with voltage (volts), thinking a bigger number of hertz means a stronger push.',
  talk:'Ask: “A bell rings 50 times a second. Does that tell you how loud it is, or how often it rings?”'});
NEXT.misc({id:'al-mains-battery',c:'al-hz',
  kid:'Lots of people think the wall socket works like a big battery, with a steady one-way push. But the mains is alternating current. It makes 50 full back-and-forth swings every second (50 hertz), so its trace is a wave.',
  parent:'Your child may think the mains gives direct current, like a battery.',
  talk:'Ask a grown-up to show you the “50 Hz” on a label. Ask: “Why would a steady battery not need a number in hertz?”'});
NEXT.misc({id:'al-mains-safe',c:'al-hz',
  kid:'Lots of people think the mains is just like a battery and a quick touch is fine. But it pushes with about 230 volts, about 150 times more than one cell, and that can hurt or even kill. Never touch sockets or bare wires.',
  parent:'Your child may think mains electricity is no more dangerous than a small battery.',
  talk:'Say: “A little cell is gentle. The wall socket pushes 150 times harder. That is why only an electrician touches the wires.”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
/* The pinwheel turns 1 to 5 times a second. One turn makes one whole wave, so the frequency in hertz equals the turns each second.
   The biggest push (peak) is the same number of volts: 1 turn a second gives 1 V, 5 turns a second give 5 V. The battery gives a steady 3 V.
   The toy bulb is fully bright from 1 V up and cannot burn out. It is bright at the top and at the bottom of every wave, so it flashes 2 times for every turn.
   The toy blurs flashes faster than 4 a second into a steady glow (no blur up to 2 turns a second, full blur at 5 turns = 10 flashes a second). That is a toy
   simplification: real eyes need about 50 flashes a second, and the story says so. In the toy the volts and the hertz are the same number, which is also
   only the toy (a real mains is 230 V and 50 Hz), and the story says that too. The trace shows 2 seconds. */
var BATV=3;
function turnsTxt(n){return n+(n===1?' turn':' turns');}
function wavesTxt(n){return n+(n===1?' wave':' waves');}
function times(n){return n===1?'once':(n===2?'twice':n+' times');}

/* tiny pictures for the prediction buttons: a trace screen with a dashed middle line */
function traceIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="10" width="92" height="80" rx="10" fill="#fffdf6" stroke="#b89868" stroke-width="3"/>';
  s+='<path d="M14 18 V82" stroke="#46647f" stroke-width="3" stroke-linecap="round"/><path d="M14 52 H88" stroke="#8aa4b8" stroke-width="2.5" stroke-dasharray="5 5"/>';
  if(kind==='flat')s+='<path d="M14 30 H88" fill="none" stroke="#2f6fd0" stroke-width="6" stroke-linecap="round"/>';
  else if(kind==='wave')s+='<path d="M14 52 C22 24 34 24 40 52 C46 80 58 80 64 52 C70 24 80 24 88 52" fill="none" stroke="#2f6fd0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  else s+='<path d="M14 78 L88 24" fill="none" stroke="#2f6fd0" stroke-width="6" stroke-linecap="round"/>';
  return s+'</svg>';
}

NEXT.episode({
  id:'elec-ac',title:'The Blinking Bulb',world:'elec',serial:'The Case of the Windy Lights',room:'4.5',
  concepts:['al-flip','al-hz'],
  words:['alternating-current','direct-current','mains'],

  /* 1. the story hook: picks up from the glowing bulb on the pinwheel. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The gust died away and a gentle breeze drifted over the roof. The pinwheel turned slowly, and Zara’s tiny bulb went bright, dark, bright, dark, again and again. Mr Gurgle turned his head to follow every blink.'},
    {who:'sami',face:'wow',say:'Khala, I asked you already! Why does it BLINK? A battery never blinks! Is the wind tickling the bulb?'},
    {who:'narrator',say:'Then another gust came. The pinwheel whirled, and the blinking stopped. The bulb glowed steadily, calm and bright. Biscuit had been following every blink with her head. Now she just looked confused.'},
    {who:'noor',face:'smug',say:'It is a loose wire, obviously. Loose wires flicker. I read it in a book. With a picture.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'I tightened every joint this morning, Noor. A loose wire flickers at random. This bulb follows the wheel: slow wheel, slow blinks. I would check with my other spanner, but it is probably on the water tank.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So let me use my trace meter. It draws a {{graph}} of the {{voltage}} (the push on the charges) as time goes by, from left to right. A battery draws a flat line: the same push, one way, all the time.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Now the puzzle. In a gentle breeze the pinwheel turns about once every second. What line will the pinwheel draw? Guess first, then we test it.'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara joins the trace meter to the pinwheel. In a gentle breeze the pinwheel turns about once every second. A battery would draw a flat line. What line will the pinwheel draw?',
    c:'al-flip',truth:'wave',
    opts:[
      {k:'flat',label:'A flat line',icon:traceIcon('flat'),m:'al-battery-like'},
      {k:'wave',label:'A wavy line',icon:traceIcon('wave')},
      {k:'climb',label:'A line that climbs',icon:traceIcon('climb')}
    ]
  },
  toyTip:'Press SWITCH ON and watch the trace and the bulb. Then try the battery, turn up the spin speed, and switch on Show the idea.',

  /* 3. the toy: a pinwheel generator (or a battery) joined to a tiny bulb, with a live voltage trace.
        Pinwheel: 1 to 5 turns a second. One turn = one whole wave, so frequency (Hz) = turns a second, and the biggest push = the same number of volts.
        Battery: a steady 3 V. The bulb is fully bright from 1 V up and lights with the SIZE of the voltage, not its direction (2 flashes per turn).
        The toy blurs flashes faster than 4 a second (no blur up to 2 turns a second, full blur at 5 turns = 10 flashes a second): a toy simplification. The trace shows 2 seconds. */
  toy:function(api){
    var st=api.state;
    var TW=2*Math.PI,WIN=2,SUB=1/120,N=Math.round(WIN/SUB),GAPN=6,HOLD=2.2;
    var FULL=1,KSH=60;
    var PX0=70,PX1=500,PW=PX1-PX0,ZY=232,PY=9.2;
    var LX=262,RX=440,TY=70,BY=132,PER=2*(RX-LX)+2*(BY-TY),NDOT=19,SPC=PER/NDOT;
    var BCX=440,BCY=94,CCX=187,CCY=108,CR=30,PWX=56,PWY=108;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',BLUE='#2f6fd0',ORG='#e0801a';
    ['happy','think','cheer','wow'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.speed=1;st.bat=false;st.show=false;st.on=false;st.sp=0;st.vd=0;st.phase=0;st.offd=0;st.acc=0;
    st.smp=[];st.idx=0;st.clock=0;st.hold=0;st.done=false;st.log=[];st.cel=0;
    function clearTrace(){var i;st.smp=[];for(i=0;i<N;i++)st.smp.push(null);st.idx=0;st.acc=0;}
    clearTrace();
    function reset(){st.on=false;st.hold=0;st.done=false;}
    api.cleanup=function(){reset();st.sp=0;st.vd=0;clearTrace();};

    function curV(){return st.vd+st.sp*Math.sin(st.phase);}
    function blend(){return clamp((2*st.sp-4)/6,0,1);}
    function meanGlow(sp){var i,n=48,a=0;for(i=0;i<n;i++)a+=Math.min(1,sp*Math.abs(Math.sin((i+.5)*Math.PI/n))/FULL);return a/n;}
    function glow(){
      var b=blend(),tr=Math.min(1,Math.abs(curV())/FULL);
      if(b<=0)return tr;
      return (1-b)*tr+b*Math.min(1,meanGlow(st.sp)+Math.min(1,st.vd/FULL));
    }

    function go(){
      if(st.sp<.01){st.offd+=KSH*(1-Math.cos(st.phase))/TW;st.phase=0;}
      st.on=true;st.hold=0;st.done=false;clearTrace();SFX.swish();
    }
    function stop(){if(!st.on)return;st.on=false;st.hold=0;st.done=false;SFX.pop();}
    function changed(){st.hold=0;st.done=false;SFX.pop();}

    function stepSim(h){
      var g;
      st.phase+=TW*st.sp*h;
      if(st.phase>TW*40)st.phase-=TW*40;
      st.smp[st.idx]=curV();
      for(g=1;g<=GAPN;g++)st.smp[(st.idx+g)%N]=null;
      st.idx=(st.idx+1)%N;
      st.offd+=KSH*st.vd*h;
    }

    /* what Zara says after each settled reading, always with the exact numbers the toy shows */
    function flashTxt(s){
      if(s===1)return 'The bulb blinks <b>2 times</b> a second: bright, dark, bright, dark.';
      if(s===2)return 'The bulb blinks <b>4 times</b> a second.';
      if(s===3)return 'The bulb blinks <b>6 times</b> a second: very quick blinks.';
      if(s===4)return 'The bulb flashes <b>8 times</b> a second: nearly steady now.';
      return 'The bulb flashes <b>10 times</b> a second, and the toy blurs that into a <b>steady</b> glow.';
    }
    function react(c,p){
      var sb=false,gens=0,seen={},tail='';
      st.log.forEach(function(r){if(r.src==='bat')sb=true;else if(!seen[r.s]){seen[r.s]=1;gens++;}});
      if(c.src==='bat'){
        return 'A battery draws a <b>flat line</b> at <b>'+BATV+' V</b>, on one side of the middle line, all the time. The push never swaps, so the bulb glows steadily. '+(gens?'Now go back to the pinwheel!':'Now try the pinwheel!');
      }
      if(!sb)tail=' Now try the battery!';
      else if(gens<2)tail=' Now try another spin speed!';
      else if(!st.show)tail=' Now switch on Show the idea!';
      if(!p)return 'The line goes <b>UP, then DOWN</b>, again and again: <b>'+wavesTxt(c.s)+'</b> every second. '+flashTxt(c.s)+tail;
      if(p.src==='bat')return 'Now the pinwheel: the line is a wave, not flat. It makes <b>'+wavesTxt(c.s)+'</b> every second. '+flashTxt(c.s)+tail;
      if(p.s===c.s)return 'The same speed gives the same picture: <b>'+wavesTxt(c.s)+'</b> every second. '+flashTxt(c.s)+tail;
      return 'From <b>'+turnsTxt(p.s)+'</b> to <b>'+turnsTxt(c.s)+'</b> a second: the waves went from '+p.s+' to <b>'+c.s+'</b> every second, and the biggest push went from '+p.s+' V to <b>'+c.s+' V</b>. '+flashTxt(c.s)+tail;
    }
    function distinct(){var seen={},n=0;st.log.forEach(function(r){var k=r.src+r.s;if(!seen[k]){seen[k]=1;n++;}});return n;}
    function lastGen(){var i;for(i=st.log.length-1;i>=0;i--)if(st.log[i].src==='gen')return st.log[i].s;return 0;}
    function info(c){
      var sb=false,seen={},gens=0;
      st.log.forEach(function(r){if(r.src==='bat')sb=true;else if(!seen[r.s]){seen[r.s]=1;gens++;}});
      return {src:c.src,s:c.s,gs:lastGen(),peak:c.v,flashes:2*lastGen(),sawBat:sb,speeds:gens,n:st.log.length};
    }
    /* the line has settled and a whole clean trace has been drawn: this is a real reading */
    function record(){
      var c=st.bat?{src:'bat',s:0,v:BATV}:{src:'gen',s:st.speed,v:st.speed},p=st.log.length?st.log[st.log.length-1]:null;
      st.log.push(c);st.cel=1.6;SFX.ding();
      if(distinct()>1&&lastGen())api.ran(info(c));   /* one reading shows no pattern: the button unlocks after two different readings, one of them from the pinwheel */
      api.say(react(c,p),'zara');
    }

    api.button('💡 SWITCH ON',go,'go big');
    api.button('⏻ SWITCH OFF',stop,'sm');
    api.stepper('Spin speed',1,5,1,function(v){st.speed=v;changed();});
    api.toggle('🔋 Use a battery instead',function(on){st.bat=on;changed();if(st.on)clearTrace();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(Math.hypot(x-PWX,y-PWY)<44){if(st.on)stop();else go();}}});

    api.onTick(function(dt){
      var tgS=(st.on&&!st.bat)?st.speed:0,tgV=(st.on&&st.bat)?BATV:0,act;
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      st.sp+=(tgS-st.sp)*Math.min(1,dt*5);if(Math.abs(tgS-st.sp)<.004)st.sp=tgS;
      st.vd+=(tgV-st.vd)*Math.min(1,dt*7);if(Math.abs(tgV-st.vd)<.004)st.vd=tgV;
      act=st.on||st.sp>0||st.vd>0;
      if(act){st.acc+=dt;while(st.acc>=SUB){st.acc-=SUB;stepSim(SUB);}}
      if(st.on&&Math.abs(tgS-st.sp)<.03&&Math.abs(tgV-st.vd)<.03)st.hold+=dt;else st.hold=0;
      if(st.hold>=HOLD&&!st.done){st.done=true;record();}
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
      if(s<RX-LX)return {x:LX+s,y:TY,seg:0};
      s-=RX-LX;
      if(s<BY-TY)return {x:RX,y:TY+s,seg:1};
      s-=BY-TY;
      if(s<RX-LX)return {x:RX-s,y:BY,seg:2};
      s-=RX-LX;
      return {x:LX,y:BY-s,seg:3};
    }
    function wire(x1,y1,x2,y2){line2(x1,y1,x2,y2,'#8f5420',9);line2(x1,y1,x2,y2,'#d9873a',7);line2(x1,y1,x2,y2,'#f2bd82',2);}
    function yv(v){return clamp(ZY-v*PY,ZY-47,ZY+47);}

    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,304),k,sx=[[300,20],[344,34],[388,16],[420,32],[286,40],[330,12]];
      g.addColorStop(0,'#232c52');g.addColorStop(1,'#46568a');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,304);
      ctx.fillStyle='rgba(255,246,210,.7)';for(k=0;k<sx.length;k++)ctx.fillRect(sx[k][0],sx[k][1],3,3);
      ctx.fillStyle='#8a5530';ctx.fillRect(0,304,520,36);ctx.fillStyle='#a8683a';ctx.fillRect(0,304,520,5);
    }
    function drawPinwheel(){
      var k,cols=['#e2574c','#f2b134','#2e8a4f','#3f87c9'];
      line2(PWX,PWY,PWX,156,'#6e4326',9);line2(PWX,PWY,PWX,156,'#a8683a',5);
      ctx.save();if(st.bat)ctx.globalAlpha=.5;
      for(k=0;k<4;k++){
        ctx.save();ctx.translate(PWX,PWY);ctx.rotate(st.phase+k*Math.PI/2);
        ctx.fillStyle=cols[k];ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.lineJoin='round';
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(32,0);ctx.lineTo(32,-26);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.restore();
      }
      circ(PWX,PWY,6,'#ffffff','#6e4326',2);
      ctx.restore();
      if(!st.on&&!st.log.length)circ(PWX,PWY,40+Math.sin(st.clock*5)*3,null,'rgba(255,255,255,.55)',3);
      if(!st.bat)line2(PWX+34,PWY,112,PWY,'#c9d2da',3,[6,5]);
    }
    function drawWires(){
      ctx.lineCap='round';
      wire(LX,TY,RX,TY);wire(RX,TY,RX,BCY-20);
      wire(RX,BCY+26,RX,BY);wire(RX,BY,LX,BY);
    }
    function drawBox(){
      var th,ax,ay,bx,by,ux,uy,k;
      rr2(112,44,150,104,10);ctx.fillStyle='#f6ecd2';ctx.fill();ctx.strokeStyle='#b88a52';ctx.lineWidth=3;ctx.stroke();
      circ(LX,TY,5,'#c9d2da','#6b7885',2);circ(LX,BY,5,'#c9d2da','#6b7885',2);
      if(st.bat){
        txt('Battery: '+BATV+' V',187,66,17,INK,'center');
        for(k=0;k<2;k++){
          rr2(136+k*52,84,48,50,7);ctx.fillStyle='#f2c14e';ctx.fill();ctx.strokeStyle='#a8741a';ctx.lineWidth=2.5;ctx.stroke();
          rr2(152+k*52,78,16,8,2);ctx.fillStyle='#c9d2da';ctx.fill();
          txt('1.5',160+k*52,116,17,'#6a3f0a','center');
        }
        return;
      }
      txt('Inside the box',187,66,17,INK,'center');
      rr2(120,78,26,56,5);ctx.fillStyle='#e2574c';ctx.fill();ctx.strokeStyle='#8a2a22';ctx.lineWidth=2.5;ctx.stroke();
      rr2(228,78,26,56,5);ctx.fillStyle='#3f87c9';ctx.fill();ctx.strokeStyle='#1d4f86';ctx.lineWidth=2.5;ctx.stroke();
      txt('N',133,114,20,'#ffffff','center');txt('S',241,114,20,'#ffffff','center');
      for(k=0;k<3;k++){
        line2(148,90+k*18,226,90+k*18,'rgba(70,100,140,.45)',2,[5,5]);
        if(st.show)arrow(206,90+k*18,226,90+k*18,'rgba(70,100,140,.85)',2);
      }
      ctx.setLineDash([4,5]);ctx.strokeStyle='rgba(110,70,30,.4)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CCX,CCY,CR,0,TW);ctx.stroke();ctx.setLineDash([]);
      th=st.phase-Math.PI/2;
      ax=CCX+CR*Math.cos(th);ay=CCY-CR*Math.sin(th);bx=2*CCX-ax;by=2*CCY-ay;
      ctx.lineCap='round';line2(ax,ay,bx,by,'#7a4a1a',8);line2(ax,ay,bx,by,'#d9873a',4);
      circ(ax,ay,8,'#e2574c','#ffffff',2.5);circ(bx,by,8,'#3f87c9','#ffffff',2.5);
      if(st.show&&st.sp>.3){
        ux=-Math.sin(th);uy=-Math.cos(th);
        arrow(ax+ux*11,ay+uy*11,ax+ux*26,ay+uy*26,'#7a52c7',4);
        arrow(bx-ux*11,by-uy*11,bx-ux*26,by-uy*26,'#7a52c7',4);
      }
    }
    function drawBulb(){
      var g=glow(),r=20,rad,gr,k,an,len,t;
      if(g>.02){
        rad=34+40*g;gr=ctx.createRadialGradient(BCX,BCY,4,BCX,BCY,rad);
        gr.addColorStop(0,'rgba(255,236,140,'+(.25+.55*g)+')');gr.addColorStop(1,'rgba(255,236,140,0)');
        ctx.fillStyle=gr;ctx.beginPath();ctx.arc(BCX,BCY,rad,0,Math.PI*2);ctx.fill();
        if(g>.6){
          ctx.lineCap='round';
          for(k=0;k<8;k++){an=k*Math.PI/4+.4;len=4+10*(g-.6)/.4;line2(BCX+Math.cos(an)*(r+6),BCY+Math.sin(an)*(r+6),BCX+Math.cos(an)*(r+6+len),BCY+Math.sin(an)*(r+6+len),'rgba(255,200,40,.9)',4);}
        }
      }
      rr2(BCX-14,114,28,12,3);ctx.fillStyle='#9aa6b0';ctx.fill();ctx.strokeStyle='#5d6b7c';ctx.lineWidth=2.5;ctx.stroke();
      circ(BCX,BCY,r,mixc('#e9eef2','#fff3a8',g),'#8fa0ad',3);
      t=Math.min(1,g*2);
      ctx.strokeStyle=mixc('#6a5a4a','#ff7a10',t);ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(BCX-7,BCY+14);ctx.lineTo(BCX-7,BCY-1);ctx.quadraticCurveTo(BCX-3.5,BCY-9,BCX,BCY-1);ctx.quadraticCurveTo(BCX+3.5,BCY-9,BCX+7,BCY-1);ctx.lineTo(BCX+7,BCY+14);ctx.stroke();
    }
    function drawDots(){
      var off=st.offd+KSH*(1-Math.cos(st.phase))/TW,k,p;
      for(k=0;k<NDOT;k++){
        p=pathPt(off+k*SPC);
        if(p.seg===3)continue;
        if(p.seg===1&&p.y>76&&p.y<124)continue;
        circ(p.x,p.y,5,BLUE,'#ffffff',1.5);
      }
    }
    function drawIdeaScene(){
      var v=curV(),ax=351;
      if(Math.abs(v)>.12){
        if(v>0)arrow(ax-24,TY,ax+24,TY,BLUE,6);else arrow(ax+24,TY,ax-24,TY,ORG,6);
      }
      if(st.on||st.sp>.01||st.vd>.01){
        if(st.bat)chip('Steady '+BATV+' V, one way',456,38,'right','#dbe7fb',BLUE,17);
        else if(st.sp>.01)chip('Peak '+st.speed+' V · '+st.speed+' Hz',456,38,'right','#fff0c2','#7a4a12',17);
      }
    }
    function drawTrace(){
      var i,k,ok,a,b,c,x1,x2,y1,y2,m,any=false,hd;
      panel(8,152,504,150,'rgba(255,253,246,.97)','#cfae86');
      chip('Voltage trace',14,174,'left','#e4eefc',INK,17);
      if(st.show){
        if(st.bat)chip('above 0: one way only',166,174,'left','#dbe7fb',BLUE,17);
        else{chip('above: one way',166,174,'left','#dbe7fb',BLUE,17);chip('below: other way',318,174,'left','#fde6cc','#a8560a',17);}
      }
      line2(PX0,186,PX0,278,INK,2);
      line2(PX0,ZY,PX1,ZY,'#8a9aa8',2,[6,6]);
      line2(285,186,285,278,'rgba(70,100,140,.35)',2,[3,5]);
      line2(PX1,186,PX1,278,'rgba(70,100,140,.35)',2,[3,5]);
      txt('+5 V',62,192,17,'#46647f','right');txt('0',62,238,17,'#46647f','right');txt('−5 V',62,284,17,'#46647f','right');
      txt('0',PX0,295,17,'#46647f','center');txt('time',178,295,17,'#46647f','center');txt('1 s',285,295,17,'#46647f','center');txt('2 s',504,295,17,'#46647f','right');
      for(i=0;i<N-1;i++){
        a=st.smp[i];b=st.smp[i+1];
        if(a===null||b===null)continue;
        any=true;
        if(st.show){
          x1=PX0+i/N*PW;x2=PX0+(i+1)/N*PW;m=(a+b)/2;
          ctx.fillStyle=m>=0?'rgba(47,111,208,.2)':'rgba(224,128,26,.24)';
          ctx.beginPath();ctx.moveTo(x1,ZY);ctx.lineTo(x1,yv(a));ctx.lineTo(x2,yv(b));ctx.lineTo(x2,ZY);ctx.closePath();ctx.fill();
        }
      }
      ctx.lineCap='round';
      for(i=0;i<N-1;i++){
        a=st.smp[i];b=st.smp[i+1];
        if(a===null||b===null)continue;
        x1=PX0+i/N*PW;x2=PX0+(i+1)/N*PW;y1=yv(a);y2=yv(b);m=(a+b)/2;
        ctx.strokeStyle=m>=0?BLUE:ORG;ctx.lineWidth=4;
        ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
      }
      if(st.show){
        /* a red dot on the top of each wave in the first second: the top must beat its 6 neighbours on each side (so a wave never gets two dots) */
        for(i=6;i<N/2;i++){
          b=st.smp[i];ok=b!==null&&b!==undefined&&b>.4;
          for(k=1;ok&&k<=6;k++){a=st.smp[i-k];c=st.smp[i+k];if(a===null||c===null||a===undefined||c===undefined||!(b>a)||!(b>=c))ok=false;}
          if(ok)circ(PX0+i/N*PW,yv(b),6,'#e2574c','#ffffff',2);
        }
      }
      hd=st.smp[(st.idx-1+N)%N];
      if(hd!==null&&hd!==undefined&&(st.on||st.sp>.01||st.vd>.01))circ(PX0+((st.idx-1+N)%N)/N*PW,yv(hd),6.5,'#ffffff',INK,2.5);
      if(!any)txt('Press the big button',285,222,17,'#7a8896','center');
    }
    function drawHud(){
      var s,face,b=blend(),ang=0,cap;
      chip(st.bat?'Battery: '+BATV+' V':'Pinwheel: '+turnsTxt(st.speed)+' a second',6,30,'left',CREAM,'#9a4a0a',19);
      face=st.cel>0?'cheer':((st.on&&!st.bat)?(b<.5?'think':'wow'):'happy');
      if(st.on&&!st.bat&&b<1)ang=.3*Math.sin(st.phase)*(1-b);
      s=spr('biscuit',face);
      if(s){ctx.save();ctx.translate(488,26);ctx.rotate(ang);ctx.drawImage(s,-22,-22,44,44);ctx.restore();}
      if(!st.on)cap=st.log.length?'Switch on again, or change a setting':'Press the big button, or tap the pinwheel';
      else if(st.hold<HOLD)cap='The trace is drawing…';
      else cap=st.bat?'Tap the battery button again for the pinwheel':'Change the spin speed, or try the battery';
      txt(cap,260,327,18,'#fff6e8','center');
    }

    api.onDraw(function(){
      drawBack();
      drawPinwheel();
      drawWires();
      drawBox();
      drawBulb();
      drawDots();
      if(st.show)drawIdeaScene();
      drawTrace();
      drawHud();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{},g=L.gs||1;
      var head=p==='wave'?'You guessed a <b>wavy line</b>. Right!':(p==='flat'?'You guessed a <b>flat line</b>, like a battery. Not this time!':'You guessed a line that <b>climbs</b> higher and higher. Not this time!');
      return head+' On your last pinwheel run it turned <b>'+times(g)+'</b> every second. The line made <b>'+wavesTxt(g)+'</b> every second. Each wave goes up, then down.';}},
    {who:'zara',face:'cheer',say:'Look at the middle line. Above it, the push goes one way. Below it, the push goes the other way. So the current keeps swapping direction, back and forth. That is {{alternating-current|alternating current}}, or a.c. for short.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A battery is different. Its line is flat and stays on one side of the middle line, so its current goes one way only. That is {{direct-current|direct current}}, or d.c. “Direct” means straight on, with no turning back.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Why does the push swap? Inside the pinwheel’s box, a {{coil}} spins between two magnets, in their {{magnetic-field|magnetic field}}. Half a turn later, the side that was going up is going down. So the push flips.'},
    {who:'noor',face:'think',say:'And the bulb? It lights with the SIZE of the current, not its direction. At the top and the bottom of each wave it is bright. On the middle line the current is zero for an instant, so the bulb is dark. Bright, dark, bright, dark!'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:function(E){
      var g=(E.last||{}).gs||1;
      return 'Count the waves in one second: that is the {{frequency}}, in {{hertz}}. Your last run: <b>'+turnsTxt(g)+'</b> a second, so <b>'+g+' Hz</b>. The peak (the tallest part of each wave) was <b>'+g+' V</b>. Faster turning gives more waves AND taller waves.';}},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Now the strong gust. At 5 turns a second, my toy bulb flashes 10 times a second, and the toy blurs that into a steady glow. Real eyes need faster flashes, about 50 a second. But the idea is true: very fast flashes look steady.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'The {{mains}} (power from wall sockets) is a.c. too: about 230 V at 50 Hz in Pakistan. That is 50 full swings a second, far too fast to see. My toy’s volts and hertz were equal, but real ones are not. Mains can hurt badly: never touch it.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But the wheel only turns one way! So why does the push swap direction?',a:'The wheel does turn one way. But the coil goes round a circle. So one side moves up through the magnetic field, and half a turn later that side moves down. Moving up gives a push along the wire one way. Moving down gives the push the other way. A generator that makes a.c. joins its coil to the outside wires with two smooth rings (slip rings). A motor’s split ring, the commutator, would keep the current one way, so Zara swapped it for slip rings.'},
    {q:'Does the same electricity go round and round the loop, like water in a circle?',a:'With a battery, yes: the charges (electrons) march round the loop one way. With a.c., no. The charges only shuffle a little way forward and back, again and again. In the toy, the blue dots rocked to and fro with the pinwheel, and marched round with the battery. The energy still reaches the bulb, because each charge pushes on its neighbours.'},
    {q:'Does the light in our room blink too? I never see it!',a:'A little, yes, but far too fast to see. The mains swings back and forth 50 times every second. So a plain bulb can get a bit brighter and dimmer 100 times every second. Your eyes cannot follow flashes that fast, so the light looks steady. A phone camera can sometimes catch it as stripes.'},
    {q:'Why is the mains so strong? And why is it so dangerous?',a:'A house needs a big push to run fans, fridges and kettles. 230 volts is about 150 times the push of one 1.5 volt cell. A push that big can drive a dangerous current through a person. So never touch sockets, plugs or bare wires, and keep water away from them. Leave mains jobs to a qualified electrician.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'al-flip',uses:['direct-current'],q:'A battery pushes the charges one way only, all the time. That kind of current is called ___ current.',
      bank:['alternating','direct','static'],a:'direct',
      why:'A battery gives direct current, or d.c. It goes one way only, so its trace is a flat line. Alternating current keeps swapping direction, and its trace is a wave.'},
    {type:'teach',c:'al-flip',uses:['alternating-current'],q:'(Biscuit asks: “Mrrow? The pinwheel bulb blinks, but a battery bulb does not. Why does it blink?”) What do you teach her?',
      opts:[{t:'The wire is loose, so the current keeps stopping and starting',m:'al-blink-broken'},'The current swaps direction, and is zero for an instant',{t:'The current goes round and round the loop one way, but bumpily',m:'al-round'}],a:1,
      why:'The pinwheel makes alternating current. Each time the current swaps direction, it is zero for an instant, and the bulb goes dark. A loose wire would blink at random, not in time with the wheel. In the toy, a slow wheel blinked and a fast one looked steady.'},
    {c:'al-flip',q:'On the trace, part of the wave dips BELOW the middle line. What does that part mean?',
      opts:['The push goes the other way round',{t:'The push has stopped, so the bulb is off',m:'al-below-zero'},{t:'The push is smaller, because the line is lower',m:'al-below-zero'}],a:0,
      why:'Below the middle line, the push goes the other way round, so the current goes the other way. The bulb is still lit there, because it lights with the size of the current, not its direction. It is dark only where the line crosses the middle.'},
    {type:'num',c:'al-hz',uses:['frequency','hertz'],q:'Sami turns the pinwheel. The trace shows 6 whole waves in 2 seconds. What is the frequency, in hertz?',
      a:3,unit:'hertz',min:0,max:10,step:1,
      why:'Frequency is the number of waves every second. 6 waves in 2 seconds is 6 ÷ 2 = 3 waves every second, which is 3 hertz. In the toy, 3 turns a second gave 6 waves across the 2 second trace.'},
    {type:'order',c:'al-flip',q:'Put these steps in order, from the first to the last, to show why the pinwheel bulb blinks.',
      items:['The wind turns the pinwheel and the coil','One side of the coil moves up, then down, past the magnets','So the push on the charges swaps direction','The bulb goes dark for a moment each time it swaps'],
      why:'The wind turns the coil. One side of it moves up, then down, through the magnetic field, so the push on the charges swaps direction. Each time it swaps, the current passes through zero for an instant, and the bulb goes dark.'},
    {c:'al-hz',q:'In the toy, a strong gust turns the pinwheel 5 times every second. What does the bulb look like?',
      opts:[{t:'It blinks faster, so the blinks are easier to see',m:'al-fast-blinks'},{t:'It goes dark, because the wheel is turning too fast'},'It looks steady: the blinks are too quick to see'],a:2,
      why:'At 5 turns a second the toy bulb flashes 10 times a second, and the toy blurs that into a steady glow. Very fast flashes look steady to real eyes too. In the toy, 1 turn a second blinked clearly, and 5 turns a second looked steady.'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {c:'al-flip',q:'Think about one electron in a wire that carries alternating current. How does the push make it move?',opts:['It shuffles a little forward and back',{t:'It goes round and round one way',m:'al-round'},'It stays still the whole time'],a:0,why:'With a.c. the push keeps swapping direction, so each electron is pushed a little way forward, then back.'},
    {c:'al-flip',q:'A bulb is joined to slow a.c. The trace is at its lowest point, well below the middle line. How is the bulb just then?',opts:[{t:'Dark, as the line is at its lowest',m:'al-below-zero'},{t:'Dim, as the push is smallest there',m:'al-below-zero'},'Bright, as the push is big down there'],a:2,why:'Far below the middle line means a big push the other way round. The bulb lights with the size of the current.'},
    {type:'num',c:'al-hz',q:'A generator’s trace shows 20 whole waves in 4 seconds. What is the frequency, in hertz?',a:5,unit:'hertz',min:0,max:30,step:1,why:'Frequency is the number of waves every second. 20 ÷ 4 = 5 waves each second, which is 5 hertz.'},
    {c:'al-hz',q:'Generators P and Q both push with 12 volts. P’s trace shows 2 waves every second. Q’s trace shows 8 waves every second. What is true?',opts:[{t:'Q has a bigger push, as it has more hertz',m:'al-hz-volts'},'Q has more hertz, but the push is the same',{t:'Both have 12 hertz, as both have 12 volts',m:'al-hz-volts'}],a:1,why:'Hertz count the waves every second: P has 2 hertz and Q has 8 hertz. Volts tell the size of the push, and both have 12 volts.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'al-hz',uses:['mains','alternating-current'],q:'A fan in a house plugs into the wall socket. What kind of current does the mains give?',
      opts:[{t:'Direct current, one way only, like a battery',m:'al-mains-battery'},'Alternating current, with 50 full swings a second',{t:'Static charge, waiting in the wall like water in a tank'}],a:1,
      why:'The mains is alternating current. In Pakistan it is about 230 volts and 50 hertz, which is 50 full swings every second. A battery gives direct current, which goes one way only.'},
    {c:'al-hz',uses:['hertz'],q:'A lamp has a label that says “230 V, 50 Hz”. What does the 50 Hz tell you?',
      opts:[{t:'The push of the lamp is 50 volts',m:'al-hz-volts'},{t:'The wire carries a current of 50 amps'},'The supply swings 50 times a second'],a:2,
      why:'Hertz count how many full waves, or swings, happen every second, so 50 hertz means 50 every second. The 230 V is the size of the push. Hertz are not volts, and they are not amps.'},
    {c:'al-hz',uses:['mains'],q:'A friend says: “A wall socket is like a battery, so a quick touch is safe.” What is true?',
      opts:['No: the mains pushes far harder, and it can hurt you',{t:'Yes: a quick touch of a socket is as safe as a cell',m:'al-mains-safe'},{t:'No: only bare wires hurt, and a socket is always safe'}],a:0,
      why:'The mains pushes with about 230 volts, about 150 times the push of one cell. That big push can drive a dangerous current through a person, even in a quick touch. A small cell is gentle enough to hold. Never touch sockets or bare wires.'},
    {c:'al-flip',uses:['direct-current'],q:'A trace meter draws a perfectly flat line, well above the middle line. What could be joined to it?',
      opts:[{t:'A pinwheel generator in a slow breeze',m:'al-battery-like'},{t:'A wall socket in a house',m:'al-mains-battery'},'A battery joined to a small bulb'],a:2,
      why:'A flat line means the push stays the same and goes one way only: direct current, like a battery. A turning coil and the mains both swap direction, so they both draw waves.'}
  ],

  gadget:{id:'trace',name:'Trace Meter',line:'Khala Zara hangs her trace meter on the wall, a little screen with a wavy line on it. “A flat line for a battery, a wave for a spinning coil,” she says. “A wave means the push keeps swapping, just like Mr Gurgle swapping sides of the water tank all afternoon.”'},

  /* the cliffhanger: leads into chapter 10 (the charger brick) */
  next:{
    beats:[
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Now we know why it blinks. But our pinwheel makes only a few volts, and its push keeps swapping direction. Noor’s tablet will not charge from that. Noor, how does your tablet charge at home?'},
      {who:'narrator',say:'Noor ran downstairs and came back carrying her tablet charger in both hands, like a birthday cake. It was a small white brick, and it was NOT plugged in. She held it up so everyone could read the label.'},
      {who:'noor',face:'wow',say:'Look! INPUT 230 V. OUTPUT 5 V. The wall socket gives 230 volts, but my tablet wants only 5 volts. So something inside this little brick turns big volts into small volts!'},
      {who:'sami',face:'wow',say:'Big volts into small volts, inside a TINY box? There is no giant battery in there! Is there a tiny wizard? Can we open it?'},
      {who:'tariq',face:'happy',scene:'bazaar',say:'Open it? Ha! Not at my shop, little champion. Come to my stall in the bazaar. I mend chargers all day, and I will show you what a charger is hiding.'}
    ],
    teaser:'Coming next: a little box that shrinks volts…'
  }
});
})();
