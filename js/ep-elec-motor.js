/* Physics Lab: World 4 chapter 7 of 12, "The Fan That Spun" (a current in a magnetic field feels a push; the motor and its commutator).
   Serial: "The Case of the Windy Lights" (the first chapter of the second serial). World 4 "Sparks & Magnets", room 4.5.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'motor',w:'motor',say:'MOH-ter',room:'4.5',mean:'A machine that uses electricity to make something spin. A toy fan has a tiny motor that turns its blades.',ex:'The toy car has a small motor that turns its wheels.',root:'From the Latin "motor", which means "a mover". It is the part that makes other things move.',ur:'موٹر',formal:'A motor is a device that transfers electrical energy into movement (kinetic) energy. In a simple d.c. motor, a coil of wire sits in a magnetic field. The sides of the coil carry current in opposite directions, so they feel forces in opposite directions and the coil turns. The turning effect is increased by a bigger current, a stronger magnetic field or more turns on the coil.'});
PL.word({id:'commutator',w:'commutator',say:'KOM-yoo-tay-ter',room:'4.5',mean:'A split ring on the spinning axle of a motor. Every half turn it flips the direction of the current in the coil, so the coil keeps turning the same way instead of getting stuck.',ex:'Without its commutator, the coil swung upright, wobbled and stopped.',root:'From the Latin "commutare", which means "to change over". The commutator keeps changing the current over.',ur:'کمیوٹیٹر',formal:'The commutator of a d.c. motor is a split ring made of two halves, joined to the two ends of the coil. It touches two fixed contacts called brushes, which are joined to the battery. When the coil is upright, perpendicular to the field, each half of the ring swaps from one brush to the other. This reverses the current in the coil, so the forces on the two sides keep turning the coil in the same direction.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'mt-push',name:'A current in a magnetic field feels a push',world:'elec',room:'4.5',
  sum:'A wire that carries a current feels a force when it is in a magnetic field. The push is sideways: at a right angle to the field and to the wire, not towards a pole. Reverse the current, or swap the magnet’s poles, and the push flips. Do both and it is the same as before. A bigger current, a stronger magnet or more turns of wire make a bigger push.',
  dinner:'A wire with a current is pushed up in a magnet’s field. How can you make it be pushed down? How can you make the push bigger? (Reverse the current OR swap the poles. Use more current, a stronger magnet or more turns.)',
  home:'Ask a grown-up to help you join a small toy motor to one small battery with two short wires. It spins. Now swap the two wires on the battery: it spins the other way. Small batteries only. Never use a wall socket. Never leave it joined for long, because the battery gets warm.'});
NEXT.concept({id:'mt-turn',name:'A motor: a coil that keeps turning',world:'elec',room:'4.5',
  sum:'In a motor, a coil of wire sits in a magnetic field. The current goes opposite ways in the two sides of the coil. So one side is pushed up and the other down, and the coil turns. A split ring called a commutator flips the current every half turn, so the coil keeps turning the same way. A motor changes electrical energy into movement. It does not make energy.',
  dinner:'Why does a motor have a split ring (a commutator)? What would the coil do without it? What energy change does a motor do? (It flips the current every half turn. Without it the coil swings upright and stops. Electrical energy into movement.)',
  home:'With a grown-up, switch on a toy car or toy fan that uses small batteries, and listen to its motor. Where does the battery’s energy go? Into spinning wheels or blades, a little into sound, and a little into warmth. Feel the motor case gently after a few minutes. Never open anything that plugs into a wall.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'mt-copper-still',c:'mt-push',
  kid:'Lots of people think a copper wire cannot feel a magnet, because copper is not a magnetic material. But the wire does not need to be magnetic. A current makes its OWN magnetic field, and that field and the magnet’s field push on each other.',
  parent:'Your child may think a magnet only affects iron-like materials, so a copper wire with a current would feel nothing.',
  talk:'Ask: “Last time, a copper wire made a compass needle swing. So can a current make a magnetic field? What do two magnetic fields do to each other?”'});
NEXT.misc({id:'mt-pulled-pole',c:'mt-push',
  kid:'Lots of people think the poles pull a wire or a coil towards them, like a magnet pulls a paperclip. But the push on a wire with a current is SIDEWAYS. It is at a right angle to the field, not towards the north pole or the south pole.',
  parent:'Your child may think a magnet pulls a wire or coil towards a pole, like iron, instead of pushing it sideways.',
  talk:'Ask: “A magnet pulls a paperclip straight towards it. Does the wire move that way too? Look at the green arrows in the toy: which way do they point compared with the magnets?”'});
NEXT.misc({id:'mt-always-same',c:'mt-push',
  kid:'Lots of people think the push always goes the same way once the magnet is in place. But reverse the current and the push flips. Swap the magnet’s poles and the push flips too. That is why a toy motor spins the other way when you swap its battery wires.',
  parent:'Your child may think the direction of the push cannot be changed, or depends only on the magnet.',
  talk:'Ask: “If we swap the two wires on the battery of a toy motor, what happens to the way it spins? Why?”'});
NEXT.misc({id:'mt-double-flip',c:'mt-push',
  kid:'Lots of people think the push is still flipped after two changes, because each change flips it. But one flip swaps the direction, and a second flip swaps it back. Reverse the current AND swap the poles, and the push goes the way it started.',
  parent:'Your child may think that reversing both the current and the magnet makes the push go the opposite way, instead of cancelling.',
  talk:'Ask: “You turn round to face the other way. Then you turn round to face the other way again. Which way are you facing now?” Link this to the two flips.'});
NEXT.misc({id:'mt-size-same',c:'mt-push',
  kid:'Lots of people think the push stays the same size, whatever you change. But a bigger current, a stronger magnet or more turns of wire each make the push bigger. Double one of them and the push doubles.',
  parent:'Your child may think the current, the magnet’s strength and the number of turns do not change the size of the push.',
  talk:'Ask: “How would you make a toy fan spin faster? Which things could you change: the battery, the magnet or the wire?”'});
NEXT.misc({id:'mt-both-up',c:'mt-turn',
  kid:'Lots of people think both sides of the coil are pushed the same way. But the current goes round the loop, so it goes OPPOSITE ways in the two sides. One side is pushed up and the other is pushed down, and that is what turns the coil.',
  parent:'Your child may think both sides of the coil are pushed the same way, which would lift it, not turn it.',
  talk:'Ask: “If you push the left side of a seesaw down and the right side up, what happens? Why does a coil need pushes in opposite directions?”'});
NEXT.misc({id:'mt-no-ring-ok',c:'mt-turn',
  kid:'Lots of people think the coil would still spin without the split ring, because the push never stops. But with a plain ring the current never flips. Past the upright spot the push pulls the coil BACK, so it wobbles and stops.',
  parent:'Your child may think a motor works without a commutator, because there is still a current and a magnet.',
  talk:'Ask: “A cyclist pushes a pedal down. What if he kept pushing DOWN while the pedal came back up? What does the split ring fix?”'});
NEXT.misc({id:'mt-ring-faster',c:'mt-turn',
  kid:'Lots of people think the commutator makes the motor stronger or faster. But it does not change the size of the push. It only flips the current every half turn, so the push keeps turning the coil the same way. Without it, the coil stops.',
  parent:'Your child may think the commutator speeds the motor up, instead of keeping the coil turning one way.',
  talk:'Ask: “What does the split ring change: the size of the push, or the direction of the current? What happens to the coil when it is missing?”'});
NEXT.misc({id:'mt-energy-backwards',c:'mt-turn',
  kid:'Lots of people mix up a motor with the opposite job. A motor uses electricity to make movement. (Making electricity from movement is a different job, and a story for another day.)',
  parent:'Your child may say a motor changes movement into electricity, mixing up a motor with a generator.',
  talk:'Ask: “What goes INTO a toy fan motor: a battery or a spinning blade? What comes OUT?”'});
NEXT.misc({id:'mt-makes-energy',c:'mt-turn',
  kid:'Lots of people think a motor makes energy for free. But a motor only CHANGES the battery’s electrical energy into movement, and a little warmth. When the battery has no energy left, the motor stops.',
  parent:'Your child may think a motor creates new energy, so the battery would never run out.',
  talk:'Ask: “Why does a toy car stop after a while? Where did the energy go?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
function PF(bat,mag,tur){return bat*mag*tur;}               /* the toy’s rule: push on each side = amps x magnet strength x turns. One battery gives 1 ampere. */
var MAGW=['weak','medium','strong'];                        /* magnet strength 1, 2, 3 */
var P_DEF=PF(1,2,2),P_MAX=PF(3,3,3);                        /* the starting push is 4; the biggest push is 27 */

/* tiny pictures for the prediction buttons: seen from above, the N pole on the left, the S pole on the right, and the wire between them */
function wireIcon(mode){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  s+='<rect x="3" y="22" width="19" height="56" rx="6" fill="#e2574c" stroke="#a83a32" stroke-width="3"/>';
  s+='<rect x="78" y="22" width="19" height="56" rx="6" fill="#3f7fd0" stroke="#2a58a0" stroke-width="3"/>';
  s+='<text x="12.5" y="58" text-anchor="middle" font-size="20" font-weight="800" fill="#fff6dc" font-family="Quicksand, sans-serif">N</text>';
  s+='<text x="87.5" y="58" text-anchor="middle" font-size="20" font-weight="800" fill="#fff6dc" font-family="Quicksand, sans-serif">S</text>';
  s+='<path d="M26 30 L74 30 M26 70 L74 70" stroke="#8fb8ea" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/>';
  s+='<circle cx="50" cy="50" r="8" fill="#e08a3c" stroke="#6b3a14" stroke-width="3"/>';
  if(mode==='side')s+='<path d="M50 38 L50 14" stroke="#1f9d55" stroke-width="5" stroke-linecap="round"/><path d="M41 22 L50 9 L59 22 Z" fill="#1f9d55"/>';
  if(mode==='toward')s+='<path d="M40 50 L30 50" stroke="#1f9d55" stroke-width="5" stroke-linecap="round"/><path d="M33 41 L24 50 L33 59 Z" fill="#1f9d55"/>';
  return s+'</svg>';
}

NEXT.episode({
  id:'elec-motor',title:'The Fan That Spun',world:'elec',guest:'tariq',scene:'garage',serial:'The Case of the Windy Lights',room:'4.5',
  concepts:['mt-push','mt-turn'],
  words:['motor','commutator'],

  /* 1. the story hook: picks up from the toy fan scene at the end of the party lights chapter. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The next morning, the little fan motor sat on Uncle Tariq’s workbench, its blades still on. Sami and Noor stood on each side of it with folded arms, like two very small police officers. Biscuit watched from behind a flowerpot.'},
    {who:'sami',face:'wow',say:'Khala! Last night the battery made the fan SPIN, and then the spinning lit a bulb! How? Is there a tiny hamster inside, running on a wheel?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'No hamster. I checked. Twice. Let us start with the first question: how does a battery make the fan spin? The spinning-makes-light question is for later. One mystery at a time, or my chai goes cold.'},
    {who:'noor',face:'think',say:'I peeked through the little holes in its case this morning. There are two magnets and a small bundle of copper wire. Nothing else clever! Copper is not even magnetic. How can that make anything spin?'},
    {who:'tariq',face:'smug',say:'Magnets and copper, eh? I have mended hundreds of these fans right here in my garage. Watch what a magnet does to a wire with current in it.'},
    {who:'narrator',say:'Zara hung a loose copper wire in the gap between the two poles of a big horseshoe magnet. She joined it to a small battery, a switch and a tiny bulb. The bulb keeps the current small and safe.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Small batteries only! NEVER try this with a wall socket: it is far too strong and very dangerous. Seen from above, the N pole is on the left and the S pole is on the right. The wire hangs between them.'},
    {who:'narrator',say:'Mr Gurgle leaned in for a closer look. Zara moved him back with one finger. “Hroo.” (Translation: “I was only admiring the wire. It is a very nice wire.”)'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Now, guess! When I switch ON, will the wire stay still, jump towards a pole, or jump SIDEWAYS? Sideways means at a right angle, like the corner of a book, to the line between the poles.'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Seen from above, a loose copper wire hangs between the N pole (left) and the S pole (right). Zara switches ON the small battery. What does the wire do?',
    c:'mt-push',truth:'side',
    opts:[
      {k:'toward',label:'Jumps towards a pole',icon:wireIcon('toward'),m:'mt-pulled-pole'},
      {k:'side',label:'Jumps sideways',icon:wireIcon('side')},
      {k:'still',label:'Stays still',icon:wireIcon('still'),m:'mt-copper-still'}
    ]
  },
  toyTip:'Press SWITCH ON and watch the coil, then try Show the idea, the two flip buttons, and taking the split ring off.',

  /* 3. the toy: a coil seen end-on, between the N and S poles of two magnets, joined through a split ring (commutator) to a battery and a switch.
     The push on each side of the coil = batteries (amps) x magnet strength (1 to 3) x turns (1 to 3), so it runs from 1 up to 27. The start is 1 x 2 x 2 = 4.
     The wires in the two sides carry current in opposite directions (a cross means into the page, a dot means out of it), so one side is pushed up and the other down.
     The turning effect is the push x cos(angle). With the split ring the current flips when the coil is upright, so the effect is always the same way round.
     With a plain ring it never flips, so the coil swings to upright, wobbles and stops. (The toy is simplified: real motors have hundreds of turns, and the speeds here are not to scale.) */
  toy:function(api){
    var st=api.state;
    var CX=260,CY=150,RADS=[70,50,30],WR=9,RMID=15.5,GAP=24;
    var K0=12,B1=2.0,C1=.35;
    var INK='#17395c',CW='rgba(255,253,246,.95)';
    var TOPW=[[260,118],[260,56],[27,56],[27,79]],BOT=[[27,225],[27,250],[260,250],[260,182]];
    var goBtn;
    ['happy','wow','think','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.bat=1;st.mag=2;st.tur=2;st.on=false;st.plain=false;st.rev=false;st.swp=false;st.show=false;
    st.th=.55;st.om=0;st.clock=0;st.flow=0;st.cel=0;st.runs=0;
    st.turned=0;st.spunSaid=false;st.sk=0;st.stuckSaid=false;st.cd=0;st.ct=0;st.stDir=0;st.stP=0;st.nr=0;st.ns=0;st.chg='';st.lastEv='';
    st.sawSpin=false;st.sawStall=false;st.sawFlip=false;st.sawSize=false;st.sawShow=false;st.sawBoth=false;st.shownSaid=false;

    function P(){return PF(st.bat,st.mag,st.tur);}
    function pol(){return st.rev?-1:1;}                           /* +1: the top brush is joined to the battery's + end */
    function bx(){return st.swp?-1:1;}                            /* +1: N on the left, so the field goes left to right */
    function cA(){return st.on?pol()*(st.plain?1:(Math.cos(st.th)>=0?1:-1)):0;}   /* +1: the current in side A goes INTO the page, -1 OUT of it */
    function info(){return {P:P(),bat:st.bat,mag:st.mag,tur:st.tur,ring:!st.plain,sawSpin:st.sawSpin,sawStall:st.sawStall,sawFlip:st.sawFlip,sawSize:st.sawSize,sawShow:st.sawShow,sawBoth:st.sawBoth};}
    function setGo(){if(goBtn)goBtn.innerHTML=st.on?'⏻ SWITCH OFF':'⚡ SWITCH ON';}
    function clearRun(){st.turned=0;st.spunSaid=false;st.stuckSaid=false;st.sk=0;st.ct=0;st.cd=0;}
    function reset(){st.on=false;st.om=0;st.th=.55;st.plain=false;st.rev=false;st.swp=false;st.nr=0;st.ns=0;st.stDir=0;st.stP=0;clearRun();setGo();}
    api.cleanup=function(){reset();};

    function flip(){
      if(!st.on){st.on=true;st.runs++;clearRun();SFX.pop();}
      else{st.on=false;clearRun();SFX.pop();}
      setGo();
    }
    function reverse(){st.rev=!st.rev;st.nr++;st.ct=0;SFX.pop();}
    function swap(){st.swp=!st.swp;st.ns++;st.ct=0;SFX.pop();}

    /* ---------- what Zara says when something has happened (each only once per change) ---------- */
    function repSpin(){
      st.spunSaid=true;st.sawSpin=true;
      if(st.lastEv!=='spin'){
        SFX.whoosh();
        api.say(st.lastEv==='stuck'?'The split ring is back, so the coil keeps turning! It flips the current every half turn.':'It spins! One side of the coil is pushed up and the other side is pushed down, so the coil turns. Push on each side: <b>'+P()+'</b>. Try Show the idea.','zara');
      }
      st.lastEv='spin';st.cel=1;
      api.ran(info());
    }
    function repStuck(){
      st.stuckSaid=true;st.sawStall=true;SFX.thud();
      if(st.lastEv!=='stuck')api.say('It swung upright, wobbled and stopped! A plain ring never flips the current, so past the upright spot the push pulls the coil BACK. Put the split ring back on.','zara');
      st.lastEv='stuck';
      api.ran(info());
    }
    function repSteady(){
      var now=P(),old=st.stP,cap;
      if(!st.stDir){st.stDir=st.cd;st.stP=now;st.nr=0;st.ns=0;return;}
      if(st.cd!==st.stDir){
        st.stDir=st.cd;st.nr=0;st.ns=0;st.stP=now;st.sawFlip=true;st.cel=1.2;SFX.boing();
        api.say('It turns the OTHER way! Reversing the battery, or swapping the magnets, flips the push on each side.','zara');
        api.ran(info());
      }else if(st.nr%2===1&&st.ns%2===1){          /* the battery was reversed AND the magnets were swapped (an odd number of times each): the two flips cancel */
        st.nr=0;st.ns=0;st.stP=now;st.sawBoth=true;SFX.ding();
        api.say('You changed both, so the two flips cancel. It turns the same way as before!','zara');
        api.ran(info());
      }else if(now!==old){
        cap=st.chg?st.chg.charAt(0).toUpperCase()+st.chg.slice(1)+': ':'';
        st.stP=now;st.nr=0;st.ns=0;st.sawSize=true;st.cel=1;SFX.ding();
        api.say(cap+'the push is now <b>'+now+'</b>, before it was '+old+'. '+(now>old?'A bigger push, and a faster spin!':'A smaller push, and a slower spin.'),'zara');
        api.ran(info());
      }else{st.nr=0;st.ns=0;}
    }

    api.stepper('Batteries',1,3,1,function(v){st.bat=v;st.chg='batteries';SFX.pop();});
    api.stepper('Magnet',1,3,2,function(v){st.mag=v;st.chg='magnet';SFX.pop();});
    api.stepper('Turns of wire',1,3,2,function(v){st.tur=v;st.chg='turns of wire';SFX.pop();});
    goBtn=api.button('⚡ SWITCH ON',flip,'go big');
    api.button('🔄 Reverse the battery',reverse);
    api.button('🧲 Swap the magnets',swap);
    api.toggle('✂️ Take the split ring off',function(on){st.plain=on;st.stDir=0;st.nr=0;st.ns=0;clearRun();SFX.pop();});
    api.toggle('🔍 Show the idea',function(on){
      st.show=on;SFX.pop();
      if(on&&!st.shownSaid){st.shownSaid=true;api.say('Blue lines: the magnet’s field. Green arrows: the push. A cross means the current goes INTO the page, a white dot means OUT. By agreement, we draw current going from + to −. The cyan electrons really go the other way.','zara');}
    });
    api.onPointer({down:function(x,y){if(x>96&&x<176&&y>212&&y<268)flip();}});

    api.onTick(function(dt){
      var k,h,tau,c0,c,sk;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.on)st.flow+=dt*30*st.bat;
      if(st.on&&st.show)st.sawShow=true;
      /* the dead spot: a coil exactly upright feels no turning effect, so a tiny flick gets it going */
      if(st.on&&!st.plain&&Math.abs(st.om)<.4&&Math.abs(Math.cos(st.th))<.15)st.om+=-.9*pol()*bx();
      c0=Math.cos(st.th)>=0;
      h=dt/3;
      for(k=0;k<3;k++){
        tau=st.on?-K0*P()*bx()*cA()*Math.cos(st.th):0;
        st.om+=(tau-B1*st.om-C1*st.om*Math.abs(st.om))*h;
        st.th+=st.om*h;
      }
      if(st.th>100||st.th<-100)st.th=st.th%(Math.PI*2);
      if(st.on&&!st.plain&&(Math.cos(st.th)>=0)!==c0&&Math.abs(st.om)<8)SFX.tap();
      /* with the split ring: count the turns, then watch for a steady spin */
      if(st.on&&!st.plain){
        st.turned+=Math.abs(st.om)*dt;
        if(Math.abs(st.om)>.8){c=st.om>0?1:-1;if(c===st.cd)st.ct+=dt;else{st.cd=c;st.ct=0;}}else st.ct=0;
        if(!st.spunSaid&&st.turned>=4*Math.PI)repSpin();
        if(st.ct>1.2&&st.spunSaid)repSteady();
      }else st.ct=0;
      /* with a plain ring: wait for the coil to settle upright */
      if(st.on&&st.plain){
        sk=Math.abs(st.om)<.35&&Math.abs(Math.cos(st.th))<.3;
        if(sk)st.sk+=dt;else st.sk=0;
        if(st.sk>1&&!st.stuckSaid)repStuck();
      }else st.sk=0;
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function plen(pts){var L=0,i;for(i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L;}
    function pat(pts,s){
      var i,d,u;
      for(i=1;i<pts.length;i++){
        d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
        if(s<=d){u=d?s/d:0;return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u];}
        s-=d;
      }
      return pts[pts.length-1];
    }
    function wirePoly(pts){
      var k,pass;
      ctx.lineCap='round';ctx.lineJoin='round';
      for(pass=0;pass<2;pass++){
        ctx.strokeStyle=pass?'#e8a84c':'#6b3a14';ctx.lineWidth=pass?5:9;
        ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(k=1;k<pts.length;k++)ctx.lineTo(pts[k][0],pts[k][1]);ctx.stroke();
      }
    }
    function head(x,y,dir,col){
      ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x+dir*9,y);ctx.lineTo(x-dir*5,y-7);ctx.lineTo(x-dir*5,y+7);ctx.closePath();ctx.fill();
    }
    function sign(x,y,plus){
      circ(x,y,11,plus?'#e2574c':'#3f6fb8','#ffffff',2);
      txt(plus?'+':'−',x,y+7,20,'#ffffff','center');
    }
    function drawRoom(){
      var g=ctx.createLinearGradient(0,0,0,268),x,y;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,268);
      ctx.fillStyle='rgba(150,100,50,.16)';
      for(x=20;x<520;x+=26)for(y=70;y<262;y+=26)ctx.fillRect(x,y,3,3);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,268,520,72);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,268,520,6);
    }
    function drawMagnet(x,isN){
      var col=isN?'#e2574c':'#3f7fd0',dk=isN?'#a83a32':'#2a58a0',k;
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(x+42,212,46,6,0,0,7);ctx.fill();
      rr2(x,92,84,116,10);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=dk;ctx.lineWidth=3;ctx.stroke();
      rr2(x+6,98,72,10,5);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fill();
      txt(isN?'N':'S',x+42,160,36,'#fff6dc','center');
      for(k=0;k<3;k++)circ(x+22+k*20,186,5,k<st.mag?'#fff6dc':'rgba(0,0,0,.25)');
    }
    function drawBattery(){
      var k,y;
      rr2(8,102,38,100,8);ctx.fillStyle='#4a4f57';ctx.fill();
      for(k=0;k<3;k++){
        y=170-k*32;
        rr2(13,y,28,28,5);
        if(k<st.bat){ctx.fillStyle='#f2b134';ctx.fill();ctx.strokeStyle='#b07a10';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(17,y+4,4,20);}
        else{ctx.fillStyle='#3a3f47';ctx.fill();ctx.strokeStyle='#2a2e34';ctx.lineWidth=2;ctx.stroke();}
      }
      sign(27,90,!st.rev);sign(27,214,st.rev);
    }
    function drawSwitch(){
      circ(112,250,6,'#d9b36a','#8a6a2a',2);circ(158,250,6,'#d9b36a','#8a6a2a',2);
      ctx.lineCap='round';
      if(st.on){line2(112,250,158,250,'#6b7480',9);line2(112,250,158,250,'#cfd8e0',5);circ(135,250,5.5,'#e2574c','#7a2b24',1.5);}
      else{line2(112,250,150,222,'#6b7480',9);line2(112,250,150,222,'#cfd8e0',5);circ(150,222,5.5,'#e2574c','#7a2b24',1.5);}
    }
    function drawDots(){
      var dir=st.rev?-1:1,ph,L,s,q,i,p;
      if(!st.on)return;
      ph=((st.flow*dir)%GAP+GAP)%GAP;
      [TOPW,BOT].forEach(function(p){
        L=plen(p);
        for(s=ph;s<=L;s+=GAP){q=pat(p,s);circ(q[0],q[1],4.5,'#7fe3ff','#17395c',1.5);}
      });
    }
    function drawField(){
      var n=1+2*st.mag,k,y,d=st.swp?-1:1,col='rgba(40,110,200,.72)';
      for(k=0;k<n;k++){
        y=100+k*(100/(n-1));
        line2(142,y,378,y,col,2.5,[7,6]);
        head(205,y,d,col);head(315,y,d,col);
      }
    }
    function drawRing(){
      var t=st.th,e=.14;
      ctx.lineCap='butt';
      ctx.strokeStyle='#3a3f47';ctx.lineWidth=14;ctx.beginPath();ctx.arc(CX,CY,RMID,0,Math.PI*2);ctx.stroke();
      if(st.plain){
        ctx.strokeStyle='#c9a45a';ctx.lineWidth=9;ctx.beginPath();ctx.arc(CX,CY,RMID,0,Math.PI*2);ctx.stroke();
      }else{
        ctx.strokeStyle='#e8b23a';ctx.lineWidth=9;ctx.beginPath();ctx.arc(CX,CY,RMID,-(t+Math.PI-e),-(t+e),false);ctx.stroke();
        ctx.strokeStyle='#9db4c8';ctx.lineWidth=9;ctx.beginPath();ctx.arc(CX,CY,RMID,-(t+2*Math.PI-e),-(t+Math.PI+e),false);ctx.stroke();
      }
    }
    function drawBrushes(){
      rr2(252,118,16,12,3);ctx.fillStyle='#4a4f57';ctx.fill();ctx.strokeStyle='#2a2e34';ctx.lineWidth=2;ctx.stroke();
      rr2(252,170,16,12,3);ctx.fillStyle='#4a4f57';ctx.fill();ctx.stroke();
      sign(288,124,!st.rev);sign(288,176,st.rev);
    }
    function cross(x,y){ctx.strokeStyle='#fff6dc';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-3.8,y-3.8);ctx.lineTo(x+3.8,y+3.8);ctx.moveTo(x+3.8,y-3.8);ctx.lineTo(x-3.8,y+3.8);ctx.stroke();}
    function wireAt(x,y,c){
      circ(x,y,WR,'#e08a3c','#6b3a14',3);
      if(c>0)cross(x,y);else if(c<0)circ(x,y,3.4,'#fff6dc');
    }
    function drawCoil(){
      var t=st.th,ca=Math.cos(t),sa=Math.sin(t),c=cA(),R0=RADS[0],k,r,L;
      line2(CX+R0*ca,CY-R0*sa,CX-R0*ca,CY+R0*sa,'#6b3a14',11);
      line2(CX+R0*ca,CY-R0*sa,CX-R0*ca,CY+R0*sa,'#d9772f',6);
      circ(CX,CY,5,'#2a2e34');
      for(k=0;k<st.tur;k++){
        r=RADS[k];
        wireAt(CX+r*ca,CY-r*sa,c);
        wireAt(CX-r*ca,CY+r*sa,-c);
      }
      /* the push on each side: the green arrows (only while the current flows) */
      if(st.show&&st.on){
        L=12+1.6*P();
        [[CX+R0*ca,CY-R0*sa,c*bx()],[CX-R0*ca,CY+R0*sa,-c*bx()]].forEach(function(a){
          var y0=a[1]+a[2]*(WR+3),y1=clamp(y0+a[2]*L,44,262);
          if(Math.abs(y1-y0)>8)arrow(a[0],y0,a[0],y1,'#1f9d55',5);
        });
      }
    }
    function status(){
      if(!st.on)return 'Switch is OFF';
      if(!st.plain)return Math.abs(st.om)>1?'Spinning!':'Starting...';
      return (Math.abs(st.om)<.6&&Math.abs(Math.cos(st.th))<.3)?'Stuck upright!':'Swinging...';
    }
    function caption(){
      var s;
      if(!st.on)s=st.runs?'Switch ON again, or change something':'Press SWITCH ON!';
      else if(st.show)s='Green: the push. Blue: the magnetic field.';
      else if(st.plain)s='A plain ring: the current never flips';
      else s='The split ring flips the current each half turn';
      txt(s,260,331,18,'#4a2410','center');
    }

    api.onDraw(function(){
      var face,s,stuck,fast;
      drawRoom();
      rr2(4,44,512,218,14);ctx.fillStyle='rgba(255,253,246,.4)';ctx.fill();
      /* the two magnets: N on the left and S on the right, or the other way round after a swap */
      drawMagnet(52,!st.swp);drawMagnet(384,st.swp);
      if(st.show)drawField();
      /* the wires and the switch, the battery, the brushes and the split ring */
      wirePoly(TOPW);wirePoly([[27,225],[27,250],[112,250]]);
      wirePoly([[158,250],[260,250],[260,182]]);
      drawSwitch();drawBattery();
      drawRing();drawBrushes();
      drawDots();
      drawCoil();
      /* Biscuit watches */
      stuck=st.on&&st.plain&&Math.abs(st.om)<.6;fast=st.on&&Math.abs(st.om)>6;
      face=st.cel>0?'cheer':(fast?'wow':(stuck?'think':'happy'));
      s=spr('biscuit',face);if(s)ctx.drawImage(s,466,222,48,48);
      /* the words on the canvas */
      chip('Push each side: '+(st.on?P():0),6,30,'left',CW,INK,20);
      chip(status(),514,30,'right',st.on&&st.plain?'#fff0c2':(st.on?'#e3f4d8':CW),st.on&&st.plain?'#7a4a12':(st.on?'#2e6b2e':INK),20);
      chip('Current: '+(st.on?st.bat:0)+' A',6,296,'left',CW,INK,18);
      chip('Magnet: '+MAGW[st.mag-1],260,296,'center','#d9ecfb','#17539a',18);
      chip('Turns: '+st.tur,514,296,'right','#fff0c2','#7a4a12',18);
      caption();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      var head=p==='side'?'You guessed <b>sideways</b>, and you were right!':(p==='still'?'You guessed the wire <b>stays still</b>. Not this time!':'You guessed it jumps <b>towards a pole</b>. Not this time!');
      return head+' In the toy, each side of the coil is a wire in the magnet’s field, and it gets a sideways push. At the start, the push on each side is <b>'+P_DEF+'</b>.';}},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Noor is right: copper is not magnetic, so nothing pulls the copper itself. But remember the dancing compass? A {{current}} makes its OWN {{magnetic-field|magnetic field}}. Two fields push each other, so the wire feels a push.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'The push is not towards a {{pole}}. It is sideways, at a right angle to the field and to the wire. Swap the magnets, or reverse the battery, and the push flips. Do both and it flips back.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'More current, a stronger magnet or more turns make more push. Toy rule: push = amps × magnet × turns (1 amp per battery). So 1 × 2 × 2 = <b>'+P_DEF+'</b>, but 3 × 3 × 3 = <b>'+P_MAX+'</b>. (Real motors have hundreds of turns. Toy speeds are not to scale.)'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Now bend the wire into a loop, a {{coil}}. The current goes along one side and back along the other. So the two sides are pushed opposite ways: one up, one down. That turns the loop. This coil is the main part of a {{motor}}!'},
    {who:'noor',face:'think',say:function(E){
      var L=E.last||{};
      return 'But when the coil is upright, straight up and down, the pushes only stretch or squeeze it. Just past that spot, they would pull it back! '+(L.sawStall?'In the toy it stopped, remember? ':'Try taking the split ring off in the toy! ')+'So how does the fan keep spinning?';}},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'The answer is the {{commutator}}, a split ring on the axle (the rod the coil spins on). Every half turn it flips the current in the coil, so the push keeps turning the coil the same way. With the ring on, the toy keeps spinning.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'A motor changes the battery’s electrical energy into movement. It does not make energy: a flat battery stops it. So the fan is magnets, a coil and a split ring, and sadly no hamster. The other question can wait.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does a copper wire move? It is not a magnet!',a:'The wire is not pulled because it is magnetic. A current is charges on the move, and moving charges make a magnetic field of their own. Two magnetic fields push and pull each other, so the wire and the magnet push on each other. If the wire were held still and the magnet were free to move, the magnet would be the one that moved.'},
    {q:'But why is the push SIDEWAYS? A magnet pulls a paperclip straight towards it!',a:'A paperclip is pulled because it turns into a tiny magnet itself. A copper wire does not. What the magnet pushes on are the MOVING charges in the wire. A magnetic field pushes a moving charge sideways to the way it is going. The charges cannot leave the wire, so they take the wire with them, sideways.'},
    {q:'Why does the commutator have TWO halves? Why not one whole ring?',a:'A whole ring would keep the current going the same way round the coil. Then at the upright spot the push would start to pull the coil back, and it would stop, like in the toy. With two halves, after half a turn each half touches the other fixed contact (a brush), so the current swaps over. The pushes then keep turning the coil the same way. (In the toy, a tiny flick starts the coil if it stops exactly upright. Real motors use several coils, so they never jam.)'},
    {q:'Does the motor make energy? Why does the fan stop when the battery is flat?',a:'No. A motor does not make energy. The battery gives energy to the moving charges, and the motor changes it into movement. A little turns into warmth too, so a motor can feel warm. A flat battery has no energy left to give, so the motor stops. Never touch a motor’s wires to a wall socket. It is far too strong and very dangerous.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'mt-turn',uses:['motor'],q:'A machine that uses electricity to make things spin, like the small one inside a toy fan, is called a ___.',
      bank:['battery','motor','commutator'],a:'motor',
      why:'A motor uses electricity to make something spin. The battery gives it the energy, and the commutator is the split ring inside the motor that keeps the coil turning.'},
    {c:'mt-push',uses:['battery'],q:'A wire with a current is pushed UP in a magnet’s field. Sami reverses the battery, so the current goes the other way round. What happens to the push?',
      opts:[{t:'It stays up, as the magnet has not changed',m:'mt-always-same'},'It flips over, so the wire is now pushed DOWN',{t:'It stops, as the current is going backwards'}],a:1,
      why:'Reversing the current flips the push, so the wire is pushed down. Swapping the magnet’s poles would flip it too. In the toy, pressing Reverse the battery made the coil turn the other way.'},
    {type:'teach',c:'mt-turn',uses:['coil'],q:'(Biscuit asks: “Mrrow? The coil has TWO sides in the magnet. Why does it turn round, and not just lift up?”) What do you teach her?',
      opts:['One side is pushed up and the other down',{t:'Both sides go up, so it rolls over',m:'mt-both-up'},{t:'The nearest pole keeps pulling it round',m:'mt-pulled-pole'}],a:0,
      why:'The current goes round the loop, so it goes opposite ways in the two sides. One side is pushed up and the other is pushed down, and that turns the coil. In the toy, the green arrows on the two sides pointed opposite ways.'},
    {type:'order',c:'mt-turn',uses:['commutator'],q:'Put the steps in order, from switching ON to the coil turning all the time.',
      items:['Switch ON: a current goes round the coil','The two sides are pushed opposite ways','The coil turns until it is upright','The commutator flips the current','The pushes keep turning the coil']
      ,why:'First the current goes round the coil, and the two sides are pushed opposite ways, so the coil turns. At the upright spot the commutator flips the current, so the pushes keep turning the coil the same way.'},
    {type:'num',c:'mt-push',q:'In the toy, push = amps × magnet strength × turns. Mr Gurgle’s motor has 2 amps, a medium magnet (strength 2) and 3 turns. What is the push on each side?',
      a:12,unit:'units',min:0,max:30,step:1,
      why:'The push is 2 × 2 × 3 = 12 units. In the toy, the biggest push you can make is 3 × 3 × 3 = '+P_MAX+', and the smallest is 1.'},
    {c:'mt-turn',uses:['commutator'],q:'Zara swaps the commutator for a plain, whole ring. The coil, the magnets and the battery stay the same. She switches ON. What does the coil do?',
      opts:[{t:'It still spins, just the same as before',m:'mt-no-ring-ok'},{t:'It still spins, but more slowly than before',m:'mt-ring-faster'},'It swings upright, wobbles and stops'],a:2,
      why:'Without the split ring the current never flips, so past the upright spot the push pulls the coil back. In the toy, with the ring taken off, the coil swung upright, wobbled and stopped. The ring does not change the size of the push. It changes its direction.'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {type:'num',c:'mt-push',q:'In the toy, push = amps × magnet strength × turns. A motor has 3 amps, magnet strength 3 and 2 turns. What is the push on each side?',a:18,unit:'units',min:0,max:60,step:1,why:'Multiply all three: 3 × 3 × 2 = 18 units.'},
    {c:'mt-push',q:'A wire with a current sits between two magnets. Zara puts in stronger magnets. What happens to the push?',opts:[{t:'The push stays the same size',m:'mt-size-same'},{t:'The push turns towards a pole',m:'mt-pulled-pole'},'The push gets bigger than before'],a:2,why:'A stronger magnet makes a bigger push. The push is still sideways, not towards a pole.'},
    {c:'mt-turn',q:'A spinning motor’s coil has just made another half turn. What does the commutator do?',opts:['It flips the current, to keep the coil turning',{t:'It makes the push bigger, to speed the coil up',m:'mt-ring-faster'},'It stops the current, to give the coil a rest'],a:0,why:'Without the flip, the push would pull the coil back. The commutator flips the current every half turn, so the coil keeps turning the same way.'},
    {c:'mt-turn',q:'A small motor runs a toy boat all day, then stops because the battery is flat. What has happened?',opts:[{t:'The motor has used up the energy it made',m:'mt-makes-energy'},'The battery has no more energy to give','The commutator has no more energy to make'],a:1,why:'A motor does not make energy. It only changes the battery’s energy into movement and a little warmth.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'mt-push',q:'A copper rod between two magnets swings to the LEFT when the switch is ON. Noor reverses the battery AND swaps the magnets over. Which way does the rod swing now?',
      opts:[{t:'To the RIGHT, because both changes flip the push',m:'mt-double-flip'},{t:'It does not swing: the changes fight'},'To the LEFT again, because the flips cancel'],a:2,
      why:'Reversing the current flips the push. Swapping the poles flips it too. Two flips swap the direction twice, so the rod swings the way it did at the start.'},
    {type:'fill',c:'mt-turn',uses:['commutator'],q:'In a toy car’s motor, the split ring that flips the current every half turn is called the ___.',
      bank:['resistor','commutator','magnet'],a:'commutator',
      why:'The commutator is the split ring on the axle. It flips the current every half turn, so the coil keeps turning the same way. A resistor holds current back, and a magnet makes the field.'},
    {c:'mt-turn',uses:['motor'],q:'A toy car has a motor joined to a battery. What does the motor do with the energy?',
      opts:['It changes electrical energy into movement',{t:'It changes movement into electrical energy',m:'mt-energy-backwards'},{t:'It makes new energy, so the battery never ends',m:'mt-makes-energy'}],a:0,
      why:'A motor changes the battery’s electrical energy into movement, and a little warmth. It does not make energy, so when the battery has no energy left, the car stops.'},
    {type:'num',c:'mt-push',q:'A coil with 1 turn of wire gets a push of 3 on each side. Each extra turn adds the same push again. What push does a coil with 3 turns get?',
      a:9,unit:'units',min:0,max:12,step:1,wrong:{'3':'mt-size-same'},
      why:'Each turn adds 3, so 3 turns give 3 + 3 + 3 = 9. More turns of wire make a bigger push. Stronger magnets and bigger currents do the same.'}
  ],

  gadget:{id:'fan',name:'Toy Fan Motor',line:'Back home, Khala Zara hangs the little toy fan motor on the wall, blades and all. “Two magnets, one coil, one split ring and zero hamsters,” she says. “Sami, please do not press a battery on it. Biscuit’s whiskers have suffered enough.”'},

  /* the cliffhanger: leads into chapter 8 (the bulb that glows with no battery). Do NOT explain it here */
  next:{
    beats:[
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'First question solved! Now my own experiment. I will bolt this little motor onto the pinwheel mount on the roof, to see what the wind does to it. And I will hang a tiny bulb on its wires. Sami, the bulb is yours. Guard it!'},
      {who:'narrator',scene:'roof',say:'Back home, Zara bolted the motor onto the pinwheel mount, hung the tiny bulb on its two wires, and went downstairs for chai. The roof was quiet. The pinwheel hung still. The bulb was dark. Mr Gurgle watched it as if it owed him a biscuit.'},
      {who:'narrator',say:'A while later a breeze came over the rooftops. The pinwheel began to turn, slowly, then faster. Sami, running up the stairs with a biscuit, stopped so suddenly that the biscuit kept going without him.'},
      {who:'sami',face:'wow',say:'KHALA! The wind is whirling the pinwheel, and the tiny bulb is GLOWING! There is no battery anywhere! Khala! Who switched on my bulb?'}
    ],
    teaser:'Next: who switched on the bulb?…'
  }
});
})();
