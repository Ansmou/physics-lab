/* Physics Lab: World 1 chapter 10 of 10, "The Lazy Winch" (power, the watt and efficiency; the crate is opened at the end).
   Serial: "The Case of the Ticking Crate". World 1 "Move, Push & Power", room 1.7. This is the LAST chapter of the serial.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'power',w:'power',say:'POW-er',room:'1.7',mean:'How fast work is done. Power is the work done divided by the time taken. A machine with more power does the same job in less time.',ex:'The small winch has more power than Sami, because it lifts the crate in 4 seconds and he needs 12.',root:'From an old French word that means “to be able”. In science, power does not mean strength or a big push. It means how fast work is done.',ur:'طاقت (کام کی رفتار)',formal:'Power is the rate of doing work, or the rate at which energy is transferred. Power = work done ÷ time taken = energy transferred ÷ time taken. It is measured in watts (W), where 1 W = 1 joule per second. A machine with more power does the same work in less time. Power is not the same as force, work or energy.'});
PL.word({id:'watt',w:'watt',say:'WOT',room:'1.7',mean:'The unit of power. One watt is one joule of work, or one joule of energy changed, every second. It is written W.',ex:'A 30 W winch does 30 joules of lifting work every second.',root:'Named after James Watt, a Scottish inventor who made steam engines much better, over 250 years ago.',ur:'واٹ',formal:'The watt (symbol W) is the SI unit of power. 1 W = 1 J/s. A power of 30 W means that 30 J of energy are transferred every second. A kilowatt (kW) is 1000 W.'});
PL.word({id:'efficiency',w:'efficiency',say:'ih-FISH-un-see',room:'1.7',mean:'How much of the energy put into a machine does the job you want. The rest is wasted, mostly as heat and sound. Efficiency = useful energy out ÷ energy in × 100%.',ex:'The small winch took in 200 joules and lifted the crate with 120, so its efficiency was 60%.',root:'From the Latin “efficere”, which means “to bring about”. An efficient machine brings about what you want without wasting much.',ur:'کارکردگی',formal:'Efficiency = (useful energy output ÷ total energy input) × 100%. It can also be worked out from powers: useful power output ÷ total power input × 100%. The energy that is not usefully transferred is wasted, usually as thermal energy and sound, and it spreads out into the surroundings. It is not destroyed. No machine is 100% efficient. Efficiency has no unit.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'pw-power',name:'Power: how fast the work is done',world:'mfe',room:'1.7',
  sum:'Power is how fast work is done: power = work done ÷ time taken, in watts (W). One watt is one joule every second. Lifting the 6 kg crate 2 metres is always 60 N × 2 m = 120 J of work. Sami took 12 s (10 W), the small winch 4 s (30 W, just like its label) and the big winch 2 s (60 W). Same work, less time, more power. More power does not mean more work, and here it does not mean a bigger pull: every lifter pulls with about 60 N.',
  dinner:'Two cranes lift the same brick the same height. One takes 10 seconds and the other takes 5. Which has more power, and which does more work? (The quicker crane has more power. They do the same work.)',
  home:'Walk up a short flight of stairs, then go up again a bit faster with a hand on the rail, while a grown-up times you. The work is the same each time, but the quicker climb takes less time, so your power is bigger. Notice your heart beating faster! Never rush on wet or crowded stairs.'});
NEXT.concept({id:'pw-efficiency',name:'Efficiency: how much of the energy does the useful job',world:'mfe',room:'1.7',
  sum:'Efficiency = useful energy out ÷ energy in × 100%. The small winch took in 200 J and used 120 J to lift the crate, so it is 60% efficient. The other 80 J was wasted as heat and sound. It was not destroyed: it spread out into the air. No machine is 100% efficient. Oil cuts the waste (80% in the toy). More watts do not mean more efficient.',
  dinner:'A machine takes in 50 joules of energy and does 35 joules of useful work. What is its efficiency, and where did the other 15 joules go? (70%. They spread out as heat and sound. Energy is not destroyed.)',
  home:'Hold a bouncy ball next to a ruler or a wall marked in centimetres. Drop it from 100 cm and see how high it bounces back. If it reaches 60 cm, the bounce is about 60% efficient. Listen to the thud: some of the energy became a little sound and a little heat. Ask a grown-up to help with a high drop.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'pw-more-work',c:'pw-power',
  kid:'Lots of people think the quicker machine does MORE work. But the work is the same. Lifting 60 N up 2 m is 120 J for Sami and for both winches. The winch just did it in less time, so it has more power.',
  parent:'Your child may think a faster machine does more work, instead of doing the same work in less time.',
  talk:'Ask: “Two cranes lift the same brick the same height, but one is quicker. Which one lifted the brick higher? Which one did more work?” (Neither. The quicker one has more power.)'});
NEXT.misc({id:'pw-strong',c:'pw-power',
  kid:'Lots of people think more watts means a bigger push or pull. But a watt is not a force. To lift the crate steadily, each lifter has to pull with about the crate’s weight, 60 N. The winch just lifted at a faster pace.',
  parent:'Your child may think power means strength (a big push or pull, measured in newtons), instead of how fast work is done.',
  talk:'Ask: “Is a watt a push, or is it joules every second? Which unit is for a push, and which one is for how fast?” (A newton is for a force. A watt is for power.)'});
NEXT.misc({id:'pw-same-time',c:'pw-power',
  kid:'Lots of people think the same job always takes the same time, or has the same power. But power is about how FAST. In the toy, the same 120 J took Sami 12 s and the small winch only 4 s.',
  parent:'Your child may think that if the job is the same (same load, same height), the time and the power must be the same too.',
  talk:'Ask: “Two people carry the same bag up the same stairs. One walks and one runs. What is the same, and what is different?” (The work is the same. The time and the power are different.)'});
NEXT.misc({id:'pw-power-energy',c:'pw-power',
  kid:'Lots of people mix up power and energy. Work and energy are counted in joules. Power is joules EVERY SECOND, counted in watts. A 30 W winch does 30 J of work each second, so 120 J after 4 seconds.',
  parent:'Your child may think power and energy (or work) are the same thing, or that a watt is just a joule.',
  talk:'Ask: “Is a joule how much, or how fast? And a watt?” (A joule is how much. A watt is how fast: joules every second.)'});
NEXT.misc({id:'pw-bigger-better',c:'pw-efficiency',
  kid:'Lots of people think the machine with more watts must be more efficient. But efficiency is a share: useful energy ÷ energy in. In the toy, the big winch had 60 W but only 50% efficiency. The small winch had 30 W and 60%.',
  parent:'Your child may think a more powerful or bigger machine is automatically more efficient.',
  talk:'Ask: “A very fast machine can still waste a lot of energy. Can you think of one?” (A noisy, hot machine is wasting energy as heat and sound.)'});
NEXT.misc({id:'pw-perfect',c:'pw-efficiency',
  kid:'Lots of people think a good enough machine could waste nothing. But moving parts always rub, and some energy always spreads out as heat and sound. In the toy, even the oiled winches were only 80% and 75% efficient.',
  parent:'Your child may think that with enough care or oil a machine can be 100% efficient.',
  talk:'Ask: “Rub your hands together fast. What do you feel? Where did the movement energy go?” (Into heat. Machines do this too.)'});
NEXT.misc({id:'pw-lost',c:'pw-efficiency',
  kid:'Lots of people think wasted energy is used up and gone for ever. But energy is never destroyed. The winch’s other 80 J spread out into the air as heat and sound. We just cannot use it again for lifting.',
  parent:'Your child may think wasted energy disappears, instead of spreading out as thermal energy and sound.',
  talk:'Ask: “A ball bounces a little lower each time. Where did its bouncing energy go?” (Into a little heat and sound.)'});
NEXT.misc({id:'pw-eff-speed',c:'pw-efficiency',
  kid:'Lots of people think “efficient” means “fast”. But efficiency has nothing to do with time. It is the share of the energy that does the useful job. The oiled winch was more efficient and still took the same 4 s.',
  parent:'Your child may think an efficient machine is a fast machine, mixing up efficiency with speed or power.',
  talk:'Ask: “Could a slow machine waste hardly any energy? Could a fast one waste a lot? Which one is efficient?”'});
NEXT.misc({id:'pw-oil-fuel',c:'pw-efficiency',
  kid:'Lots of people think oil gives a machine extra energy, like fuel. But oil in gears is not fuel. It only lets the parts slide more easily, so less energy is wasted as heat and sound. The energy still has to come from somewhere else.',
  parent:'Your child may think oil or grease adds energy to a machine, instead of just cutting the waste from rubbing.',
  talk:'Ask: “A bicycle chain is oiled. Does the oil make the bike go? Where does the energy come from?” (From the rider’s legs.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var WORK=120;                                   /* the useful work is always 60 N x 2 m = 120 J */
var LIFT=[
  {name:'Sami',T:12},                           /* by hand: 12 s, 10 W. His muscles' own energy is not counted. */
  {name:'Small winch',T:4,E:[200,150],tag:'30 W'},   /* 4 s, 30 W. Energy in: 200 J (60%), or 150 J with oil (80%) */
  {name:'Big winch',T:2,E:[240,160],tag:'60 W'}      /* 2 s, 60 W. Energy in: 240 J (50%), or 160 J with oil (75%) */
];
function fm(x){return String(Math.round(x*10)/10);}

/* tiny pictures for the prediction buttons: a stopwatch with a slice of time coloured in */
function swIcon(label,frac,col,plus){
  var b=-Math.PI/2+frac*2*Math.PI,x1=50+28*Math.cos(b),y1=46+28*Math.sin(b),big=frac>.5?1:0;
  var pie=frac>=.999?'<circle cx="50" cy="46" r="28" fill="'+col+'" opacity=".4"/>':'<path d="M50 46 L50 18 A28 28 0 '+big+' 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+'Z" fill="'+col+'" opacity=".5"/>';
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="43" y="4" width="14" height="9" rx="2" fill="#6b7480"/><circle cx="50" cy="46" r="31" fill="#fff6dc" stroke="#6b7480" stroke-width="4"/>'+pie
    +'<path d="M50 46 L50 22" stroke="#17395c" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="46" r="3.5" fill="#17395c"/>'+(plus?'<path d="M72 14 h12 M78 8 v12" stroke="#a02a1c" stroke-width="4" stroke-linecap="round"/>':'')
    +'<rect x="8" y="80" width="84" height="18" rx="9" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="94" text-anchor="middle" font-size="14" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
}

NEXT.episode({
  id:'power-winch',title:'The Lazy Winch',world:'mfe',guest:'bilal',scene:'garage',serial:'The Case of the Ticking Crate',room:'1.7',
  concepts:['pw-power','pw-efficiency'],
  words:['power','watt','efficiency'],

  /* 1. the story hook: starts at the label "30 W". A problem, not a lesson. */
  hook:[
    {who:'narrator',say:'Sami lay flat on the garage floor like a squashed chapati, well away from the shelf. Up on the high shelf the crate sat safely, 2 metres off the ground. Biscuit sniffed his ear to check he was still alive. “Mrrow?”'},
    {who:'zara',face:'smug',holds:{zara:'stopwatch'},say:'Twelve seconds. I timed you. You lifted 60 {{newton|newtons}} up 2 metres, so you did 120 {{joule|joules}} of {{work}}, Sami. Next time bend your knees and ask a grown-up for heavy things. (I am the grown-up. Biscuit is not.)'},
    {who:'noor',face:'smug',say:'I have been staring at that label. We know kilograms, newtons and joules, but a plain <b>W</b>? I have read forty books and not one of them told me. I do not like not knowing things.'},
    {who:'narrator',say:'Mr Gurgle hopped onto the winch and read the label very carefully. “Hroo.” (Translation: “W stands for WING. I knew it.”)'},
    {who:'bilal',face:'happy',say:'A 30 W winch! I use one in this garage to lift rickshaw engines. It is slow, but it never gets tired.'},
    {who:'sami',face:'wow',say:'Khala, does 30 W mean this rusty little winch is STRONGER than me? It looks far too lazy to lift anything. But right now I am a squashed chapati, so maybe even a lazy winch can beat me.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Detectives test, they do not guess from labels. We lower the crate and lift it again, the same 2 metres, with the winch. My BIG winch, labelled 60 W, lives in my other shed, next to my other spanner. And NEVER stand under a lifted crate!'},
    {who:'sami',face:'think',say:'Same crate, same 2 metres, but a winch does the pulling. Will it take MORE than my twelve seconds, the SAME, or LESS? Biscuit says she is not telling.'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami lifted the crate <b>2 metres</b> in <b>12 seconds</b>. Now the <b>30 W</b> winch lifts the same crate the same 2 metres. How long will the winch take?',
    c:'pw-power',truth:'less',
    opts:[
      {k:'same',label:'The same: 12 s',icon:swIcon('12 s',1,'#a02a1c'),m:'pw-same-time'},
      {k:'less',label:'Less than 12 s',icon:swIcon('less',.33,'#2e6b2e')},
      {k:'more',label:'More than 12 s',icon:swIcon('more',1,'#7a4a12',true)}
    ]
  },
  toyTip:'Pick a lifter and press LIFT. The picture moves at double speed so you do not wait, but the clock counts the true seconds. Then try the other lifters, the oil and Show the idea.',

  /* 3. the toy: lift the crate 2 m. Three lifters, one job (60 N x 2 m = 120 J of work).
     Sami: 12 s, 10 W. Small winch: 4 s, 30 W, energy in 200 J (wasted 80 J, 60%); with oil 150 J (wasted 30 J, 80%).
     Big winch: 2 s, 60 W, energy in 240 J (wasted 120 J, 50%); with oil 160 J (wasted 40 J, 75%).
     The toy runs at double speed (the picture moves twice as fast so nobody waits, but the clock counts the true seconds: 12, 4 or 2).
     Simplification: the winch gears turn at a fixed speed, so oil changes the waste, not the time or the power.
     The power shown is the useful lifting power: 120 J divided by the time. Sami's muscle energy is not counted. */
  toy:function(api){
    var st=api.state;
    var SPEED=2,FLOOR=292,SHELF=132,CX=120,CW=52,CH=40,PX=278,PW=236,EMAX=240,BARW=PW-24;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',GREEN='#2e8a4f',RED='#d0502a',MUTE='#46647f';
    var i;
    ['happy','worry','wow','cheer'].forEach(function(f){ART.charSprite('sami',f,'');});
    ['happy','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.who=1;st.oil=false;st.show=false;st.ph='idle';st.p=0;st.t=0;st.go=false;st.cl=null;
    st.clock=0;st.heat=0;st.doneT=0;st.said=false;st.pullK=0;st.eng=null;st.cel=0;
    st.last=null;st.seen={};st.sawOil=false;st.runs=0;

    function lifter(w,oil){
      var d=LIFT[w-1],ein=d.E?(oil?d.E[1]:d.E[0]):null;
      return {who:w,name:d.name,T:d.T,P:WORK/d.T,ein:ein,waste:ein==null?null:ein-WORK,eff:ein==null?null:Math.round(WORK/ein*100),oil:!!(d.E&&oil),tag:d.tag||''};
    }
    function cur(){return lifter(st.who,st.oil);}
    function engStop(){if(st.eng){try{st.eng.stop();}catch(e){}st.eng=null;}}
    function engStart(L){
      engStop();
      if(L.who>1){st.eng=SFX.engine();if(st.eng&&st.eng.set)st.eng.set(L.who===3?5:2.5);}
    }
    api.cleanup=function(){engStop();st.ph='idle';st.p=0;};

    function startLift(){
      st.cl=cur();st.ph='lift';st.t=0;st.p=0;st.said=false;st.pullK=0;st.go=false;
      SFX.swish();engStart(st.cl);
    }
    function beginLower(){engStop();st.ph='lower';}
    function resetToIdle(){
      st.go=false;
      if(st.p>.001||st.ph!=='idle')beginLower();
    }
    function go(){
      if(st.ph==='idle')startLift();
      else{st.go=true;if(st.ph!=='lower')beginLower();}
    }
    function distinct(){var n=0,k;for(k in st.seen)if(st.seen[k])n++;return n;}
    function info(){var c=st.last;return {who:c.who,name:c.name,T:c.T,P:c.P,ein:c.ein,eff:c.eff,oil:c.oil,distinct:distinct(),sawOil:st.sawOil};}
    function msg(c,prev){
      var s=c.name+': <b>'+c.T+' s</b> for <b>'+WORK+' J</b> of work. '+WORK+' ÷ '+c.T+' = <b>'+fm(c.P)+' W</b>.';
      if(c.ein!=null)s+=' Energy in <b>'+c.ein+' J</b>, wasted <b>'+c.waste+' J</b>, efficiency <b>'+c.eff+'%</b>.';
      if(!prev)s+=(c.ein==null?' That is '+fm(c.P)+' joules every second. Now try a winch!':'');
      else if(prev.who!==c.who)s+=' Before: '+prev.name+(prev.oil?' (oiled)':'')+', '+prev.T+' s, '+fm(prev.P)+' W.';
      else if(prev.oil!==c.oil&&c.ein!=null)s+=' Oil '+(c.oil?'ON':'OFF')+': energy in was '+prev.ein+' J. Same '+c.T+' s, same '+fm(c.P)+' W!';
      return s;
    }
    function settle(){
      var c=st.cl;
      st.seen[c.who]=true;if(c.oil)st.sawOil=true;
      SFX.ding();api.say(msg(c,st.last),'zara');
      st.last=c;st.runs++;st.cel=1.4;
      if(distinct()>=2)api.ran(info());
    }
    function finishLift(){
      st.ph='done';st.t=st.cl.T;st.p=1;st.doneT=0;st.said=false;engStop();SFX.thud();
    }

    api.stepper('Lifter',1,3,1,function(v){st.who=v;SFX.pop();resetToIdle();});
    api.toggle('🛢 Oil the gears',function(on){st.oil=on;SFX.pop();resetToIdle();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.button('⬆ LIFT',go,'go big');

    api.onTick(function(dt){
      var L,target;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.ph==='lift'){
        L=st.cl;st.t+=dt*SPEED;
        if(st.t>=L.T)finishLift();
        else{
          st.p=st.t/L.T;
          if(L.who===1){var k=Math.floor(st.p*10);if(k>st.pullK){st.pullK=k;SFX.wind(1+k%3);}}
        }
      }else if(st.ph==='lower'){
        st.p=Math.max(0,st.p-dt/.7);
        if(st.p<=0){
          st.p=0;st.t=0;
          if(st.go)startLift();else{st.ph='idle';st.cl=null;}
        }
      }else if(st.ph==='done'){
        st.doneT+=dt;
        if(!st.said&&st.doneT>=.45){st.said=true;settle();}
      }
      /* heat and sound grow while a winch lifts, and fade afterwards */
      target=(st.ph==='lift'&&st.cl&&st.cl.who>1)?1:0;
      st.heat+=(target-st.heat)*Math.min(1,dt*(target?6:2.5));
      if(Math.abs(target-st.heat)<.01)st.heat=target;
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
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,FLOOR),x,y;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,FLOOR);
      ctx.fillStyle='rgba(150,100,50,.14)';
      for(x=18;x<520;x+=26)for(y=56;y<FLOOR-10;y+=26)ctx.fillRect(x,y,3,3);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,FLOOR,520,48);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,FLOOR,520,6);
      ctx.fillStyle='rgba(120,70,30,.18)';
      for(x=0;x<520;x+=64)ctx.fillRect(x,FLOOR+6,3,42);
    }
    function drawRuler(){
      var k,y;
      line2(44,SHELF,44,FLOOR,'#8a6a4a',3);
      for(k=0;k<=2;k++){
        y=FLOOR-k*(FLOOR-SHELF)/2;
        line2(38,y,50,y,'#8a6a4a',3);
        txt(k+' m',6,k===0?y-4:y+6,17,MUTE,'left');
      }
    }
    function drawShelf(){
      rr2(62,SHELF,118,10,3);ctx.fillStyle='#a8683a';ctx.fill();ctx.strokeStyle='#6b4a2a';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#8a5530';
      ctx.beginPath();ctx.moveTo(76,SHELF+10);ctx.lineTo(76,SHELF+34);ctx.lineTo(100,SHELF+10);ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.moveTo(166,SHELF+10);ctx.lineTo(166,SHELF+34);ctx.lineTo(142,SHELF+10);ctx.closePath();ctx.fill();
    }
    function drawBeam(){
      rr2(14,42,252,10,3);ctx.fillStyle='#8a5530';ctx.fill();ctx.strokeStyle='#5d3a1e';ctx.lineWidth=2;ctx.stroke();
    }
    function drawCrate(bot){
      var x=CX-CW/2,y=bot-CH;
      if(st.p<.1){ctx.fillStyle='rgba(60,40,20,.22)';ctx.beginPath();ctx.ellipse(CX,FLOOR+2,CW*.6,5,0,0,7);ctx.fill();}
      rr2(x,y,CW,CH,4);ctx.fillStyle='#e2b46a';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=3;ctx.stroke();
      line2(x+2,y+9,x+CW-2,y+9,'#b9894a',2);line2(x+2,y+CH-9,x+CW-2,y+CH-9,'#b9894a',2);
      rr2(CX-19,y+10,38,20,4);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#b89868';ctx.lineWidth=2;ctx.stroke();
      txt('6 kg',CX,y+25,17,'#6b4a2a','center');
      circ(CX,y-3,4,'#8e9aa6','#6b7480',2);
    }
    function drawRope(x1,y1,x2,y2){
      line2(x1,y1,x2,y2,'#6b4a2a',5);line2(x1,y1,x2,y2,'#d9b36a',2.6,[4,4]);
    }
    function drawPulley(p){
      var cx=131,cy=64,r=11,a=p*2.3*Math.PI*2,k;
      line2(cx,52,cx,cy-r+2,'#6b7480',3);
      circ(cx,cy,r,'#aab4bd','#6b7480',3);
      for(k=0;k<3;k++)line2(cx,cy,cx+Math.cos(a+k*2.094)*(r-3),cy+Math.sin(a+k*2.094)*(r-3),'#6b7480',2);
      circ(cx,cy,3,'#6b7480');
    }
    function drawWinch(L,p){
      var big=L.who===3,bx=big?76:88,bw=big?88:64,by=52,bh=big?38:32,cy=by+bh/2-1,r=big?15:12,a=p*2*Math.PI*2,k,col=big?'#a8453a':'#5b7a99',dk=big?'#6b2a22':'#2b3f55';
      rr2(bx,by,bw,bh,6);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=dk;ctx.lineWidth=3;ctx.stroke();
      circ(CX,cy,r,'#cdd6de',dk,3);
      for(k=0;k<3;k++)line2(CX,cy,CX+Math.cos(a+k*2.094)*(r-3),cy+Math.sin(a+k*2.094)*(r-3),dk,2.4);
      circ(CX,cy,3.4,dk);
      circ(bx+7,by+7,3,'#e8eef2');circ(bx+bw-7,by+7,3,'#e8eef2');
      /* the paper label tag */
      line2(bx,by+10,bx-8,by+18,'#6b4a2a',2);
      rr2(bx-56,by+10,48,26,5);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#b89868';ctx.lineWidth=2;ctx.stroke();
      txt(L.tag,bx-32,by+29,17,'#7a4a12','center');
    }
    function drawSami(L,p){
      var face,s,bob=0,x=190,w=58,h=96,hx=146,hy=238,sx,sy,k,n;
      if(st.ph==='lift'&&L.who===1)bob=Math.abs(Math.sin(st.p*10*Math.PI))*3;
      if(L.who===1&&(st.ph==='lift'))face='worry';
      else if(st.cel>0)face='cheer';
      else if(L.who>1&&st.ph==='lift')face='cheer';
      else face=(st.ph==='done'&&L.who===1)?'wow':'happy';
      s=spr('sami',face);
      sx=x-w/2;sy=FLOOR-h-bob;
      if(s)ctx.drawImage(s,sx,sy,w,h);
      if(L.who===1){
        /* the rope pile, the loose rope and the pulling arm */
        n=Math.ceil(p*5);
        ctx.strokeStyle='#a8683a';ctx.lineWidth=3;
        for(k=0;k<n;k++){ctx.beginPath();ctx.ellipse(168,FLOOR-3-k*3,16-k,4,0,0,7);ctx.stroke();}
        ctx.strokeStyle='#d9b36a';ctx.lineWidth=2;
        for(k=0;k<n;k++){ctx.beginPath();ctx.ellipse(168,FLOOR-3-k*3,16-k,4,0,0,7);ctx.stroke();}
        ctx.strokeStyle='#6b4a2a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(hx+2,hy+3);ctx.quadraticCurveTo(hx-8,hy+40,160,FLOOR-3-n*3);ctx.stroke();
        line2(sx+19,sy+52,hx+2,hy-bob,'#c98a5a',7);
        circ(hx,hy-bob,6,'#c98a5a','#a8683a',2);
        if(st.ph==='lift'){
          ctx.fillStyle='#8fd0f5';
          for(k=0;k<2;k++){var dy=((st.clock*1.6+k*.5)%1);ctx.globalAlpha=1-dy;ctx.beginPath();ctx.ellipse(sx+44+k*8,sy+14+dy*20,2.5,4,0,0,7);ctx.fill();}
          ctx.globalAlpha=1;
        }
      }
    }
    function drawBiscuit(){
      var s=spr('biscuit',st.cel>0?'cheer':'happy'),b=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      if(s)ctx.drawImage(s,228,FLOOR-42-b,44,44);
    }
    function drawWaste(L){
      var amp,n,k,r,a0,x,y,yy,al,wp;
      if(st.heat<.02||!L||L.who===1)return;
      wp=L.waste/L.T;amp=wp/60;n=1+Math.round(2*amp);al=(.45+.5*amp)*st.heat;
      ctx.lineCap='round';
      for(k=0;k<n;k++){
        r=16+k*11+Math.sin(st.clock*14+k)*1.5;
        ctx.strokeStyle='rgba(120,90,200,'+(al*(1-k*.18)).toFixed(2)+')';ctx.lineWidth=4;
        ctx.beginPath();ctx.arc(176,70,r,-.8,.8);ctx.stroke();
      }
      for(k=0;k<n;k++){
        x=206+k*20;ctx.strokeStyle='rgba(226,87,76,'+al.toFixed(2)+')';ctx.lineWidth=4;ctx.beginPath();
        for(yy=98;yy>=58;yy-=4){
          a0=x+4*Math.sin(yy*.22+st.clock*9+k*1.7);
          if(yy===98)ctx.moveTo(a0,yy);else ctx.lineTo(a0,yy);
        }
        ctx.stroke();
      }
      if(st.show){
        chip('sound',156,122,'left','rgba(235,228,255,.95)','#5a3fa8',17);
        chip('heat',224,122,'left','rgba(255,228,220,.95)','#b0301c',17);
      }
    }
    function drawScene(){
      var L=st.cl||cur(),bot=FLOOR-st.p*(FLOOR-SHELF),top=bot-CH;
      drawBeam();drawRuler();drawShelf();
      if(L.who===1){
        /* rope from the crate over the pulley and down to Sami's hand */
        drawRope(CX,top-3,CX,64);
        ctx.strokeStyle='#6b4a2a';ctx.lineWidth=5;ctx.beginPath();ctx.arc(131,64,11,Math.PI,0);ctx.stroke();
        drawRope(142,64,142,238);
        drawPulley(st.p);
      }else{
        drawRope(CX,(L.who===3?90:84),CX,top-3);
        drawWinch(L,st.p);
      }
      drawCrate(bot);
      drawSami(L,st.p);
      drawBiscuit();
      drawWaste(L);
    }

    function fmtJ(x){return Math.round(x)+' J';}
    function card(y,h,hi){panel(PX,y,PW,h,'rgba(255,253,246,.97)',hi?'#7ab87a':'#cfae86');}
    function drawCards(){
      var L=st.cl,p=st.p,have=!!L&&p>.001,T=L?L.T:cur().T,time=L?p*L.T:0,wk=WORK*p,k,x0,y0,wide,wU,wW,E,showP,bx,bw;
      /* time */
      card(44,46,false);
      circ(PX+24,67,13,'#fff6dc','#6b7480',3);
      line2(PX+24,67,PX+24+Math.cos(-Math.PI/2+time/12*2*Math.PI)*9,67+Math.sin(-Math.PI/2+time/12*2*Math.PI)*9,'#e2574c',3);
      circ(PX+24,67,2.5,INK);rr2(PX+20,51,8,4,1);ctx.fillStyle='#6b7480';ctx.fill();
      txt('Time',PX+46,73,17,MUTE,'left');
      txt(fm(time).replace(/^(\d+)$/,'$1.0')+' s',PX+PW-12,77,28,INK,'right');
      /* work */
      card(94,58,false);
      txt('Work done',PX+12,118,17,MUTE,'left');
      txt(fmtJ(wk),PX+PW-12,122,26,INK,'right');
      x0=PX+12;y0=128;
      rr2(x0,y0,BARW,14,7);ctx.fillStyle='#e9dcc0';ctx.fill();
      if(p>.001){rr2(x0,y0,Math.max(14,BARW*p),14,7);ctx.fillStyle='#5fa84f';ctx.fill();}
      if(st.show&&L){
        for(k=1;k<L.T;k++)line2(x0+BARW*k/L.T,y0,x0+BARW*k/L.T,y0+14,'rgba(23,57,92,.55)',2);
      }
      /* power */
      showP=have&&(st.ph==='lift'||st.ph==='done');
      card(156,46,st.ph==='done');
      txt(st.show&&L?WORK+' J ÷ '+L.T+' s =':'Power',PX+12,185,17,MUTE,'left');
      txt(showP?fm(L.P)+' W':'— W',PX+PW-12,190,30,showP?GREEN:'#9aa6b0','right');
      /* energy */
      card(206,102,false);
      if((L||cur()).who===1){
        txt('Energy in',PX+12,230,17,MUTE,'left');
        txt('—',PX+PW-12,233,22,'#9aa6b0','right');
        txt('Muscles run on lunch.',PX+12,262,17,INK,'left');
        txt('Not counted here.',PX+12,284,17,MUTE,'left');
      }else{
        E=L?L.ein:cur().ein;
        txt('Energy in',PX+12,228,17,MUTE,'left');
        txt(fmtJ(E*p),PX+PW-12,231,22,INK,'right');
        bx=PX+12;
        rr2(bx,235,BARW,22,7);ctx.fillStyle='#e9dcc0';ctx.fill();
        wU=BARW*(WORK/EMAX)*p;wW=BARW*((E-WORK)/EMAX)*p;
        if(wU>2){rr2(bx,235,Math.max(8,wU),22,7);ctx.fillStyle='#5fa84f';ctx.fill();}
        if(wW>2){ctx.fillStyle=RED;ctx.fillRect(bx+wU,235,wW,22);}
        if(wU>2&&wW>2){ctx.fillStyle=RED;ctx.fillRect(bx+wU-1,235,2,22);}
        if(st.show&&p>.99){
          if(wU>=56)txt('useful',bx+wU/2,252,17,'#ffffff','center');
          if(wW>=60)txt('wasted',bx+wU+wW/2,252,17,'#ffffff','center');
        }
        txt('Wasted '+fmtJ((E-WORK)*p),PX+12,280,17,RED,'left');
        txt(have?(st.show?WORK+' ÷ '+E+' = '+L.eff+'%':'Efficiency '+L.eff+'%'):'Efficiency —',PX+12,299,17,INK,'left');
      }
    }
    function caption(){
      var L=st.cl;
      if(st.ph==='idle'){
        if(st.who===1&&st.oil)return 'Oil is only for the winches';
        return st.runs?'Pick a lifter, then press LIFT':'Press LIFT to start the clock!';
      }
      if(st.ph==='lower')return 'Lowering the crate...';
      if(st.ph==='lift')return st.show?'Every second: '+fm(L.P)+' J of work':'Lifting 60 N up 2 m...';
      return st.show?'Every second: '+fm(L.P)+' J of work':'Done! Work: '+WORK+' J. Power: '+fm(L.P)+' W';
    }

    api.onDraw(function(){
      var L=st.cl||cur(),nm=cur();
      drawBack();
      drawScene();
      drawCards();
      chip(nm.name+(nm.oil?' + oil':''),6,30,'left',CREAM,INK,20);
      chip('Job: 60 N up 2 m',514,30,'right',CREAM,'#7a4a12',18);
      chip(caption(),260,331,'center','rgba(255,236,196,.95)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      var head=p==='less'?'You guessed <b>less than 12 s</b>, and you were right!':(p==='same'?'You guessed <b>the same, 12 s</b>. Not this time!':'You guessed <b>more than 12 s</b>. Not this time!');
      return head+' In the toy, Sami took <b>12 s</b>, the small winch <b>4 s</b> and the big winch <b>2 s</b>. All three did the same job: 60 N up 2 m, which is <b>120 J</b> of {{work}}.';}},
    {who:'noor',face:'smug',say:'Same work, but different times! So the label is not about HOW MUCH work. It tells us how FAST the work is done. That is {{power}}. Power = work done ÷ time taken. For Sami: 120 joules ÷ 12 seconds = 10.'},
    {who:'zara',face:'cheer',say:'The unit of power is the {{watt}}, written W, after James Watt, who made steam engines better. One watt is one joule of work every second. Sami: 10 W. Small winch: 120 ÷ 4 = <b>30 W</b>, just like its label. Big winch: <b>60 W</b>.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'So the label <b>30 W</b> means: 30 joules of lifting work every second. A watt is not a push: every lifter here pulls with about 60 N, the crate’s weight. And it is not energy, which is in joules. Power is how FAST.'},
    {who:'sami',face:'smug',say:'So the winch is not STRONGER than me. It is just QUICKER! I said it was lazy, but it needed only 4 seconds. Did the squashed chapati say something silly?'},
    {who:'bilal',face:'think',say:'Ha! Machines are like that. My winch gets warm and hums too. Warm gears mean some energy leaks away as heat.'},
    {who:'zara',face:'think',say:'Not in speed, but it has a lazy side. It hummed and got warm. We measured the energy going IN: <b>200 J</b> for the small winch. But the crate gained only <b>120 J</b> of height energy. Where did the other <b>80 J</b> go?'},
    {who:'noor',face:'smug',say:'Into the air as {{thermal-energy|heat}} and sound: the hum and the warm gears. It was not destroyed. It spread out where we cannot use it. Useful ÷ in = 120 ÷ 200 = 0.6, or <b>60%</b>. That is the winch’s {{efficiency}}.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'In the toy, oil cut the waste: 150 J in, 30 J wasted, so <b>80%</b>. The gears turn at a fixed speed there, so the time stayed 4 s and the power 30 W. The big winch: 60 W, but 240 J in, only <b>50%</b>. More watts, less tidy!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the winch get warm and noisy?',a:'Inside a winch, the gears and the motor rub against each other, and the whole thing shakes the air. Rubbing makes {{thermal-energy|heat}}, and shaking the air makes sound. That is energy that is not lifting the crate. It is not destroyed: it spreads out into the air, where we cannot easily use it again.'},
    {q:'Is a 60 W winch just stronger than a 30 W winch?',a:'Not in this test. Both pulled the same crate, so each pulled with about 60 N. The 60 W winch did the same work in half the time. A watt is joules every second, not a push. (A winch with more power can also lift a heavier crate at the same speed, but we did not test that.)'},
    {q:'Why did the oil not make the winch faster?',a:'Oil does not give a winch extra energy. It is not fuel. It only lets the gears slide more easily, so less energy is wasted as heat and sound. In the toy, the gears turn at a fixed speed, so the time stays the same. Efficiency is about waste, not about speed.'},
    {q:'Can any machine be 100% efficient?',a:'No. Wherever parts move, they rub, and some energy always spreads out as heat and sound. We can cut the waste with oil and good design, like the oiled winches at 80% and 75%. But some energy always escapes. Even Sami’s muscles get hot when he works hard.'}
  ],

  /* ready check (12+): a warm-up on percentages before the chapter. Optional, never saved */
  ready:{skill:'percentages',qs:[
    {type:'num',q:'In a class of 100 children, 60 walk to school. What percent of the class walk? (Per cent means out of 100.)',a:60,unit:'%',min:0,max:100,step:5,
      hint:'Per cent means out of 100. How many out of the 100 walk?',why:'60 out of 100 is 60%.'},
    {type:'num',q:'A jar holds 50 sweets. 25 of them are red. What percent of the sweets are red?',a:50,unit:'%',min:0,max:100,step:5,
      hint:'Make it out of 100: double both numbers. 25 out of 50 is the same as 50 out of 100.',why:'25 out of 50 is one half, and one half is 50%.'}]},

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'pw-power',uses:['power'],q:'A winch that lifts the same load the same height in less time has more ___.',
      bank:[{t:'force',m:'pw-strong'},'power',{t:'work',m:'pw-more-work'}],a:'power',
      why:'Power tells how FAST work is done: work ÷ time. The same 120 J took 12 s by hand and 4 s with the small winch. So the winch has more power: 30 W against 10 W. It does not pull harder, and it does not do more work.'},
    {type:'teach',c:'pw-efficiency',uses:['efficiency'],q:'(Biscuit asks: “Mrrow? If Zara oils EVERY gear, can the winch be 100% efficient, with no waste at all?”) What do you teach her?',
      opts:[{t:'Yes, with enough oil it would waste no energy at all',m:'pw-perfect'},'No, moving parts always make some heat and sound',{t:'No, because working uses up some energy for ever',m:'pw-lost'}],a:1,
      why:'Wherever parts move they rub, and some energy always spreads out as heat and sound. Oil cuts the waste: the small winch went from 60% to 80% in the toy. But it cannot reach 100%. The wasted energy is not used up. It is still there, spread out in the air.'},
    {c:'pw-efficiency',uses:['efficiency','watt'],q:'Machine P is marked 80 W and Machine Q is marked 20 W. Each takes in 100 J of energy. P wastes 50 J and Q wastes 20 J. Which is more efficient?',
      opts:['Q: it wastes a smaller share of its energy',{t:'P: 80 W is a lot more power than 20 W',m:'pw-bigger-better'},{t:'We cannot tell, because we do not know their times',m:'pw-eff-speed'}],a:0,
      why:'Efficiency = useful energy out ÷ energy in. P: 50 ÷ 100 = 50%. Q: 80 ÷ 100 = 80%. Q is more efficient, even with fewer watts. Watts tell how fast. Efficiency needs only the energy, not the time.'},
    {type:'num',c:'pw-power',uses:['power','watt'],q:'Noor lifts a sack of flour onto a shelf. She does 60 joules of work in 5 seconds. What is her power? Dial the watts.',
      a:12,unit:'watts',min:0,max:60,step:2,wrong:{'60':'pw-power-energy'},
      why:'Power = work ÷ time = 60 J ÷ 5 s = 12 W. That is 12 joules of work every second. The 60 is the work (energy in joules), not the power.'},
    {type:'order',c:'pw-power',uses:['power'],q:'Three motors lift the same bag of rice the same height. Motor A takes 8 seconds. Motor B takes 2 seconds. Motor C takes 4 seconds. Put them in order, from the LEAST power to the MOST power.',
      items:['Motor A: 8 seconds','Motor C: 4 seconds','Motor B: 2 seconds'],
      why:'The same work in less time means more power. So the slowest motor has the least power (A, 8 s) and the quickest has the most (B, 2 s). Motor C has twice the power of A, and motor B has four times the power of A.'},
    {c:'pw-efficiency',uses:['efficiency'],q:'Zara oils the gears of the small winch. In the toy, what changes?',
      opts:[{t:'It lifts the crate in less time',m:'pw-eff-speed'},{t:'The oil adds energy, so the winch can lift more',m:'pw-oil-fuel'},'It wastes less energy as heat and sound'],a:2,
      why:'Oil lets the gears slide more easily, so less energy is wasted as heat and sound. In the toy, the small winch needed 150 J instead of 200 J, so its efficiency rose from 60% to 80%. The time stayed 4 s. Oil is not fuel: it cannot add energy.'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {type:'num',c:'pw-power',uses:['power','watt'],q:'A motor does 200 joules of work in 4 seconds. What is its power?',
      a:50,unit:'watts',min:0,max:250,step:5,wrong:{'200':'pw-power-energy'},
      why:'Power = work ÷ time, so 200 J ÷ 4 s = 50 W.'},
    {c:'pw-power',uses:['power'],q:'Two winches lift equal crates to the same height. Winch A takes 10 seconds and winch B takes 20 seconds. What is true?',
      opts:[{t:'A does more work, because it is quicker',m:'pw-more-work'},'Both do the same work, but A has more power',{t:'Both have the same power for the same job',m:'pw-same-time'}],a:1,
      why:'The crates and heights match, so the work is the same. A does it in less time, so A has more power.'},
    {type:'num',c:'pw-efficiency',uses:['efficiency'],q:'A machine takes in 200 J of energy. 140 J of it does the useful job. What is its efficiency?',
      a:70,unit:'%',min:0,max:100,step:5,
      why:'Efficiency = useful energy out ÷ energy in × 100%. 140 ÷ 200 = 0.7, which is 70%.'},
    {c:'pw-efficiency',uses:['efficiency'],q:'A motor takes in 90 J of energy. It uses 60 J to lift a load. What happens to the other 30 J?',
      opts:[{t:'It is destroyed inside the motor for ever',m:'pw-lost'},'It stays in the motor, ready to lift again','It spreads into the air as heat and sound'],a:2,
      why:'Energy is never destroyed. The wasted part spreads out as heat and sound, where we cannot easily use it.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {type:'num',c:'mw-weight',uses:['weight','newton'],q:'A sack of lentils has a mass of 5 kg. About how many newtons does it weigh on Earth? Dial the newtons.',
      a:50,unit:'newtons',min:0,max:100,step:5,wrong:{'5':'mw-copy-number'},
      why:'On Earth, weight = mass × 10. Each kilogram is pulled down with about 10 newtons, so 5 kg weighs about 50 N. Kilograms measure the mass, how much stuff there is. Newtons measure the weight, a force.'},
    {c:'dn-float',uses:['density'],q:'Water has a density of 1 g per cm³. A huge, heavy log has 0.6 g per cm³. A tiny pebble has 2.5 g per cm³. Both go into a pond. What happens?',
      opts:[{t:'The log sinks, because it is so heavy',m:'dn-heavy-sinks'},{t:'Both sink, because both weigh more than the water',m:'dn-density-weight'},'The log floats and the pebble sinks'],a:2,
      why:'A thing floats if its density is less than water’s 1 g per cm³, and sinks if it is more. The log is 0.6, so it floats. The pebble is 2.5, so it sinks. Being heavy or big does not decide it.'},
    {c:'pr-force-area',uses:['pressure'],q:'Two grown-ups weigh the same. One wears thin high heels and the other wears flat sandals. They walk on soft garden soil. Whose shoes press deeper?',
      opts:[{t:'The sandals: more of the shoe touches the soil',m:'pr-bigger-area'},'The high heels: a tiny area, more pressure',{t:'The same, because they weigh the same',m:'pr-same-thing'}],a:1,
      why:'Pressure = force ÷ area. The weight is the same, but the thin heels squeeze it onto a much smaller area. So each square centimetre gets a bigger push. Weight alone does not decide how deep shoes sink.'},
    {type:'num',c:'fo-resultant',uses:['force','newton','resultant-force'],q:'In a tug of war, Team Red pulls with 80 N one way. Team Blue pulls with 50 N the other way. What is the resultant force? Dial the newtons.',
      a:30,unit:'newtons',min:0,max:130,step:10,wrong:{'130':'fo-add-opposite'},
      why:'The two pulls go in opposite directions, so they fight each other. Take the smaller from the bigger: 80 − 50 = 30 N, towards Team Red. You would add the pulls only if both teams pulled the SAME way.'}
  ],

  gadget:{id:'clock',name:'Pendulum Clock',line:'Back home, Khala Zara hangs Professor Pendulum’s clock on the wall. “Tick, tock. A clock measures TIME, and power is work divided by time: no clock, no watts. And a good detective always measures first. Thank you, Professor!”'},

  /* the final cliffhanger: the serial ends. Friday morning, the crate is opened. No `to` field. */
  next:{
    beats:[
      {who:'narrator',say:'Friday morning at last, and Zara’s birthday! The winch lowered the crate slowly, with nobody under it. Zara unscrewed the lid with a screwdriver. Foam packing peanuts burst out like popcorn, and Biscuit dived in.'},
      {who:'zara',face:'cheer',say:'A screwdriver, not a crowbar (a bar for smashing boxes open). Look: a wooden pendulum clock, wound up and ticking! And a card: “Dear Zara, every workshop needs a clock. Happy birthday! P. Pendulum.” Case closed!'},
      {who:'noor',face:'smug',say:'So the ticking all week was the pendulum, the swinging weight inside the clock! The crash on the ramp jolted it into swinging. And the crate was light for its size because it was mostly packing. That is why it floated.'},
      {who:'sami',face:'cheer',say:'I guessed it from the name! Well, I guessed “a giant pencil”. But Pendulum starts with “pen”, so I was nearly right!'}
    ],
    teaser:'The next case is on its way...'
  }
});
})();
