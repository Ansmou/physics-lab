/* Physics Lab: World 4 chapter 12 of 12, "The Cracked Cable" (electrical safety: short circuits, fuses and the earth wire).
   The finale of the serial "The Case of the Windy Lights". World 4 "Sparks & Magnets", room 4.4.
   Story first, then the toy, then the words. A calm chapter: it is all a pretend model, and nobody works on mains wiring. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'fuse',w:'fuse',say:'FYOOZ',room:'4.4',mean:'A safety part with a thin wire inside. If too much current goes through it, the thin wire melts and breaks the circuit, so the current stops.',ex:'The fuse melted, so the toaster was cut off before the cable got hot.',root:'From the Latin "fundere", which means "to pour" or "to melt". A fuse is a part that is made to melt on purpose.',ur:'فیوز',formal:'A fuse is a safety device placed in the live wire of a circuit. It contains a thin wire that melts when the current is bigger than the fuse rating, which breaks the circuit. The rating should be just above the normal working current of the appliance: a fuse that is too big does not protect the cable, and one that is too small melts all the time. A circuit breaker does the same job but can be reset.'});
PL.word({id:'short-circuit',w:'short circuit',say:'SHORT SUR-kit',room:'4.4',mean:'A shortcut for the current: a path with almost no resistance. A huge current rushes along it, and the wires can get dangerously hot.',ex:'The two bare wires touched, and the short circuit made a huge current.',root:'“Short” means a shortcut, not a small amount. The current takes the short way round, instead of the long way through the appliance.',ur:'شارٹ سرکٹ',formal:'A short circuit is an unwanted connection of very low resistance between two points of a circuit, for example between the live and neutral wires. Since current = voltage ÷ resistance, the very small resistance gives a very large current, which heats the wires and can start a fire. A fuse or a circuit breaker cuts off the current.'});
PL.word({id:'earth-wire',w:'earth wire',say:'URTH wyer',room:'4.4',mean:'A thick safety wire that joins the metal case of an appliance to the ground. If a live wire touches the case, a big current rushes down the earth wire and melts the fuse, so the power is cut.',ex:'The metal kettle has an earth wire, so a loose wire inside cannot leave the case live.',root:'The “earth” here means the ground under our feet. The wire gives a fault current an easy way down into the ground.',ur:'ارتھ وائر',formal:'The earth wire (green and yellow insulation) joins the metal casing of an appliance to the earth. It carries no current in normal use. If a fault makes the live wire touch the casing, a large current flows through the earth wire, the fuse melts and the supply is disconnected, so the casing does not stay live. Appliances with a plastic, double-insulated casing do not need an earth wire.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'sf-fuse',name:'Short circuits and fuses',world:'elec',room:'4.4',
  sum:'A short circuit is a shortcut with almost no resistance, so current = voltage ÷ resistance gives a huge current, and the wires heat up fast. A fuse is a thin wire that melts if the current goes above its rating, which cuts off the power. Choose a rating just above the normal current: for a 3 amp appliance, 5 amps. A 1 amp fuse melts at once, and a 13 amp fuse may not protect the cable.',
  dinner:'A toaster takes 3 amps and has a 5 amp fuse. Why not fit a 13 amp fuse, since bigger sounds safer? (A small fault might overheat the cable, and the 13 amp fuse might never melt.) What if we fitted a 1 amp fuse? (It would melt as soon as the toaster is switched on.)',
  home:'With a grown-up, look at a plug or a charger and find the amps number printed on it. Small things have small numbers. Never open a plug, never poke anything into a socket, and never touch a damaged cable.'});
NEXT.concept({id:'sf-earth',name:'The earth wire and safe cables',world:'elec',room:'4.4',
  sum:'A cracked cable, wet hands and bare wires make electricity dangerous. If a live wire touches a metal case, the case becomes live. The earth wire joins the case to the ground by a thick path, so a big fault current flows, the fuse melts, and the power is cut before anyone touches it. A plastic-cased (double insulated) device cannot become live, so it needs no earth wire. Damaged cables are for a grown-up and an electrician, never for children.',
  dinner:'Why does a metal kettle need an earth wire, but a plastic hairdryer does not? (A loose live wire could make the kettle’s case live. A plastic case is an insulator.) What should you do if you find a cracked cable? (Do not touch it. Tell a grown-up.)',
  home:'With a grown-up, look at the plugs in your house. Which have three pins, and which have two? Which things have metal bodies? Notice that the cables are covered in plastic, an insulator. Never poke anything into a socket, and keep water and wet hands away from plugs.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'sf-no-harm',c:'sf-fuse',
  kid:'Lots of people think two bare wires that touch just carry on as normal. But they make a shortcut with almost no resistance, and a huge current rushes through it. The wires heat up very fast, and the fuse melts.',
  parent:'Your child may think two bare wires touching is harmless, with nothing special happening.',
  talk:'Ask: “A narrow, bumpy road and a smooth shortcut sit side by side. Which way do more rickshaws go? What happens if a thousand turn up at once?”'});
NEXT.misc({id:'sf-short-less',c:'sf-fuse',
  kid:'Lots of people think a short circuit means LESS current, because “short” sounds like “small”. But “short” means a shortcut. The shortcut has almost no resistance, so the current is HUGE, not small.',
  parent:'Your child may think a short circuit makes a smaller current because of the word “short”.',
  talk:'Ask: “A bigger resistance gives a smaller current. So what must happen to the current when the resistance becomes almost nothing?”'});
NEXT.misc({id:'sf-bigger-safer',c:'sf-fuse',
  kid:'Lots of people think a bigger fuse is a safer fuse. But a big fuse only melts when the current is very big, so a smaller fault can overheat the cable and the fuse never melts. The best fuse is just above the normal current.',
  parent:'Your child may think the biggest fuse always gives the best protection.',
  talk:'Ask: “A smoke alarm that only rings when the whole house is burning: is that a good alarm? How is it like a fuse that is too big?”'});
NEXT.misc({id:'sf-small-safe',c:'sf-fuse',
  kid:'Lots of people think the smallest fuse is the safest. But a fuse smaller than the normal current melts all the time, even when nothing is wrong, so the appliance never works. The best fuse is just above the normal current.',
  parent:'Your child may think a very small fuse is automatically the safest choice.',
  talk:'Ask: “A smoke alarm that rings every time you make toast: would you keep it? What is wrong with a fuse that is too small?”'});
NEXT.misc({id:'sf-earth-normal',c:'sf-earth',
  kid:'Lots of people think the earth wire carries the appliance’s normal current back to the supply. But in normal use the earth wire carries no current at all. It only carries current when there is a fault.',
  parent:'Your child may think the earth wire is part of the normal working loop of an appliance.',
  talk:'Ask: “A fire exit door is never used on a normal day. Why is it still important? How is the earth wire like a fire exit?”'});
NEXT.misc({id:'sf-earth-stops',c:'sf-earth',
  kid:'Lots of people think the earth wire stops a loose wire from touching the case. It does not! A loose wire can still touch the case. The earth wire makes that fault safe: a big current rushes down it, the fuse melts, and the power is cut.',
  parent:'Your child may think the earth wire prevents faults, instead of making a fault safe.',
  talk:'Ask: “A seat belt does not stop a crash. What does it do? How is the earth wire like a seat belt?”'});
NEXT.misc({id:'sf-unplugged-safe',c:'sf-earth',
  kid:'Lots of people think a cracked cable is fine to handle if it looks switched off. But you cannot always tell if the other end is plugged in, and a damaged cable should never be used again. Do not touch it. Tell a grown-up.',
  parent:'Your child may think a damaged cable is harmless whenever it looks unplugged.',
  talk:'Ask: “If you find a cable with a crack and bare copper showing, who should you tell? Why do we not test it ourselves?”'});
NEXT.misc({id:'sf-water-safe',c:'sf-earth',
  kid:'Lots of people think water keeps electricity away, so wet hands are safe. But tap water and wet skin let current through easily, much more easily than dry skin. Keep water and wet hands away from plugs and sockets.',
  parent:'Your child may think water is an insulator, so wet hands near sockets are fine.',
  talk:'Ask: “Why do we dry our hands before we touch a switch or a plug? What does wet skin do to the resistance of our body?”'});
NEXT.misc({id:'sf-tape-fix',c:'sf-earth',
  kid:'Lots of people think a bit of sticky tape makes a cracked cable safe again. But tape can slip, hide the damage or melt. A damaged cable should be replaced, and only a grown-up or an electrician should deal with it.',
  parent:'Your child may think wrapping tape round a damaged cable is a proper repair.',
  talk:'Ask: “If a ladder has a cracked step, do we mend it with tape and climb it? Who can fix a cracked cable properly?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var VS=12,RT=4,RFRAY=2,RSHORT=.1,CABLE=6;                  /* a pretend 12 V supply; the toaster is 4 ohms; frayed cable shortcut 2 ohms; bare-wire shortcut 0.1 ohm; the lamp cable is safe up to 6 A */
function fm(x){return String(Math.round(x*100)/100);}
var IT=VS/RT,IFRAY=VS/RFRAY,ISHORT=VS/RSHORT;              /* toaster 3 A; frayed leak 6 A; bare-wire shortcut 120 A */
var TFRAY=fm(IT+IFRAY),TSHORT=fm(IT+ISHORT);               /* the supply gives 9 A (frayed) or 123 A (short circuit) */

/* tiny pictures for the prediction buttons */
function predIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  if(kind==='nothing'){
    s+='<rect x="20" y="46" width="60" height="38" rx="9" fill="#c3ccd6" stroke="#6f7e8d" stroke-width="3.5"/><rect x="30" y="54" width="40" height="22" rx="4" fill="#2f2a30"/><path d="M34 61 L66 61 M34 70 L66 70" stroke="#ff8a2a" stroke-width="4" stroke-linecap="round"/><path d="M34 22 L44 32 L64 12" fill="none" stroke="#2e8a4f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
  }else if(kind==='less'){
    s+='<path d="M12 70 A38 38 0 0 1 88 70" fill="none" stroke="#d7e3ec" stroke-width="12" stroke-linecap="round"/><path d="M12 70 A38 38 0 0 1 88 70" fill="none" stroke="#8aa4b8" stroke-width="2" stroke-dasharray="3 12"/><line x1="50" y1="70" x2="19" y2="62" stroke="#2e8a4f" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="70" r="8" fill="#46647f"/><rect x="26" y="82" width="48" height="12" rx="6" fill="#fff6dc" stroke="#b89868" stroke-width="2"/>';
  }else{
    s+='<rect x="12" y="44" width="76" height="30" rx="9" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3.5"/><rect x="6" y="42" width="16" height="34" rx="5" fill="#c98a22"/><rect x="78" y="42" width="16" height="34" rx="5" fill="#c98a22"/><path d="M22 59 L40 59 M60 59 L78 59" stroke="#8a8f96" stroke-width="4" stroke-linecap="round"/><path d="M50 22 L55 40 L70 42 L58 52 L62 66 L50 58 L38 66 L42 52 L30 42 L45 40 Z" fill="#ffc83a" stroke="#e8742a" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'elec-safety',title:'The Cracked Cable',world:'elec',guest:'tariq',scene:'garage',serial:'The Case of the Windy Lights',room:'4.4',
  concepts:['sf-fuse','sf-earth'],
  words:['fuse','short-circuit','earth-wire'],

  /* 1. the story hook: picks up from the dusk lamp chapter. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The dusk lamp worked, and Zara wanted a BIGGER lamp for the roof. In Uncle Tariq’s garage, Sami fetched an old cable from the junk box. Its plastic cover was cracked, and shiny copper showed. It was not plugged into anything.'},
    {who:'narrator',say:'Mr Gurgle waddled over, stretched out his neck and pecked towards the shiny copper. “Hroo?” (Translation: “Is that a worm? Worms are shiny. This is science.”)'},
    {who:'zara',face:'worry',say:'STOP! Nobody touches that! Mr Gurgle, step back. Sami, hands behind your back, please. Thank you.'},
    {who:'sami',face:'worry',say:'But Khala, it is not plugged in! It is only a lazy old cable with a crack. Why are you so scared of a bit of copper?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'It is true that, unplugged, no current flows in it right now. But my rule is: never touch a damaged cable, and never plug it in. I will put it in a box with a DANGER card. A crack can turn into real danger later.'},
    {who:'noor',face:'smug',say:'The plastic cover is an {{insulator}}. It keeps the copper inside, away from fingers and from other wires. The crack lets the copper out. It is a fence with a hole in it. A fence for electricity!'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'This cable was made for {{mains}}, the strong electricity from a wall socket. It pushes with about 230 volts, far more than our cells. Never play with it. Only a grown-up electrician (a trained expert) mends mains wiring.'},
    {who:'tariq',face:'smug',say:'This is my garage, and now I see that cable! Mains is my job, Sami. My first rule is Zara’s rule: damaged cable, hands off.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So let us only pretend, on a screen. Our model toaster has a pretend 12 volt power supply (like a battery) and easy numbers. A tiny safety part called a fuse sits in its loop. Two bare wires in its cracked cable touch. Guess what happens!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'The model toaster takes <b>'+fm(IT)+' amps</b> ('+fm(IT)+' A) from the 12 V pretend supply, and its loop has a <b>5 A fuse</b>. Two bare wires in the cracked cable touch each other and make a shortcut. What happens?',
    c:'sf-fuse',truth:'melts',
    opts:[
      {k:'nothing',label:'Nothing: it carries on as normal',icon:predIcon('nothing'),m:'sf-no-harm'},
      {k:'less',label:'Less current, because the path is shorter',icon:predIcon('less'),m:'sf-short-less'},
      {k:'melts',label:'A huge current, and the fuse melts',icon:predIcon('melts')}
    ]
  },
  toyTip:'Press SWITCH ON and watch the current and the fuse. Then change the fuse size and what goes wrong, and turn on the earth wire for “Live wire hits case”.',

  /* 3. the toy: a PRETEND model toaster on a pretend 12 V supply. The toaster is 4 ohms, so it takes 12 ÷ 4 = 3 A.
     Faults (they start one second after switch-on):
       Frayed cable: a weak shortcut of 2 ohms leaks 12 ÷ 2 = 6 A, so the supply gives 3 + 6 = 9 A.
       Bare wires touch: a shortcut of 0.1 ohm leaks 12 ÷ 0.1 = 120 A, so the supply gives 3 + 120 = 123 A (the shortcut is a new branch, and branches add up).
       Live wire hits case: with no earth wire nothing flows and the case is LIVE; with the earth wire, 12 ÷ 0.1 = 120 A rushes down it (123 A in total).
     Fuse sizes 1 A, 5 A and 13 A. The fuse melts when the current is above its rating (faster for a bigger overload; never faster than 0.45 s on screen).
     The lamp cable is safe up to 6 A: more than that for long enough and it overheats (the toy shows it glowing, with smoke). */
  toy:function(api){
    var st=api.state;
    var RAT=[1,5,13],TFAULT=1,RFLT=[0,RFRAY,RSHORT,RSHORT];
    var FN=['Nothing wrong','Frayed cable','Bare wires touch','Live wire hits case'];
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',GR='#2e8a4f',RD='#c0392b';
    var LIVE_W=[[78,142],[176,142],[200,166],[290,166],[314,142],[340,142]];
    var NEU_W=[[78,206],[176,206],[200,186],[290,186],[314,206],[340,206]];
    var LIVE_IN=[[78,142],[176,142],[200,166],[246,166]];
    var NEU_BK=[[246,186],[200,186],[176,206],[78,206]];
    var TOAST=[[246,166],[290,166],[314,142],[340,142],[352,142],[352,206],[340,206],[314,206],[290,186],[246,186]];
    var BRIDGE=[[246,166],[246,186]];
    var EARTH=[[403,230],[403,272],[403,286],[52,286],[52,228]];
    var SEGS=[['A',LIVE_IN],['B',NEU_BK],['C',TOAST],['D',BRIDGE],['E',EARTH]];
    var SPC=26,goBtn;
    ['think','happy','wow','cheer','worry'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.fuse=2;st.fault=3;st.earth=false;st.show=false;st.runs=0;st.clock=0;st.disp=0;st.tg=0;
    st.saw={short:false,tiny:false,big:false,frayed:false,live:false,earth:false};
    st.ph={A:0,B:0,C:0,D:0,E:0};
    function rating(){return RAT[st.fuse-1];}
    function reset(){
      st.run=0;st.t=0;st.fh=0;st.ch=0;st.blown=false;st.bt=0;st.hot=false;st.ht=0;st.faultOn=false;st.fb=0;
      st.live=false;st.liveSaid=false;st.protect=false;st.peak=0;st.flash=0;st.puff=[];st.pt=0;
    }
    reset();
    api.cleanup=function(){reset();};

    /* the currents right now: the toaster's own current, the current in the shortcut or the earth wire, and the total from the supply */
    function cur(){
      var c={it:0,f:0,tot:0};
      if(st.run===0||st.blown)return c;
      c.it=VS/RT;
      if(st.faultOn){
        if(st.fault===2||st.fault===3)c.f=VS/RFLT[st.fault-1];
        else if(st.fault===4&&st.earth)c.f=VS/RFLT[3];
      }
      c.tot=c.it+c.f;
      return c;
    }
    function eFault(){return st.faultOn&&st.fault===4&&st.earth;}
    function segI(k,c){
      var e=eFault();
      if(k==='A')return c.tot;
      if(k==='B')return e?c.it:c.tot;
      if(k==='C')return c.it;
      if(k==='D')return e?0:c.f;
      return e?c.f:0;
    }
    function spd(I){return I<=0?0:Math.min(250,20+9*I);}      /* the dots only speed up a little: the meter shows the real jump */

    function go(){reset();st.run=1;SFX.swish();}
    function changed(){reset();SFX.pop();}

    /* what Zara says when a run is over, always with the exact numbers the toy showed */
    function finish(){
      var R=rating(),f=st.fault,msg,teach=true,info;
      st.run=2;st.runs++;
      if(st.blown&&!st.protect){
        msg='The <b>'+R+' A</b> fuse melted at once, '+(f>1?'before the fault even started':'even with nothing wrong')+'! The toaster takes <b>'+fm(IT)+' A</b>, and that is more than '+R+' A. A fuse that is too small blows for no reason. Try a bigger one.';
        st.saw.tiny=true;
      }else if(st.blown){
        if(f===2){msg='Frayed cable (worn, with a weak shortcut)! The shortcut takes <b>'+fm(IFRAY)+' A</b> ('+VS+' V ÷ '+RFRAY+' Ω), and the toaster takes '+fm(IT)+' A, so the supply gave <b>'+TFRAY+' A</b>. That is more than '+R+' A, so the fuse melted, and the cable did not overheat.';st.saw.frayed=true;}
        else if(f===3){msg='A short circuit! The bare wires made a shortcut with almost no resistance: '+VS+' V ÷ '+RSHORT+' Ω = <b>'+fm(ISHORT)+' A</b>. With the toaster’s '+fm(IT)+' A, the supply gave <b>'+TSHORT+' A</b>. The <b>'+R+' A</b> fuse melted in a flash.';st.saw.short=true;}
        else{msg='The earth wire gave the fault a thick, easy path: <b>'+fm(ISHORT)+' A</b> rushed down it ('+VS+' V ÷ '+RSHORT+' Ω). The <b>'+R+' A</b> fuse melted in a flash, the power was cut, and the case is safe.';st.saw.earth=true;}
      }else if(st.hot){
        msg='The shortcut and the toaster made <b>'+TFRAY+' A</b> in total, but this cable is only safe to '+CABLE+' A. The <b>'+R+' A</b> fuse melts only above '+R+' A, so it stayed whole and the cable got too hot! A fuse that is too big does not protect. Try the 5 A fuse.';
        st.saw.big=true;
      }else if(st.live){
        msg='The live wire touches the metal case, but there is NO earth wire. The current has nowhere to go, so the fuse stays whole and the toaster still works. But the case is <b>LIVE</b>: a touch could give a nasty shock! Now try the earth wire.';
        st.saw.live=true;
      }else{
        msg='All fine: <b>'+fm(IT)+' A</b> goes round, and the <b>'+R+' A</b> fuse stays whole. Now choose what goes wrong, and press SWITCH ON again.';
        teach=false;
      }
      if(st.blown&&st.protect)SFX.sparkle();
      info={fuse:R,fault:f,earth:st.earth,blown:st.blown,hot:st.hot,live:st.live,peak:st.peak,protect:st.protect,
        saw:{short:st.saw.short,tiny:st.saw.tiny,big:st.saw.big,frayed:st.saw.frayed,live:st.saw.live,earth:st.saw.earth}};
      if(teach)api.ran(info);
      api.say(msg,'zara');
    }

    api.stepper('Fuse size',1,3,2,function(v){st.fuse=v;changed();});
    api.stepper('What goes wrong?',1,4,3,function(v){st.fault=v;changed();});
    api.toggle('🌍 Earth wire',function(on){st.earth=on;changed();});
    goBtn=api.button('⚡ SWITCH ON',go,'go big');
    api.toggle('🔢 Show the numbers',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(x>334&&x<472&&y>118&&y<236)go();}});

    api.onTick(function(dt){
      var c,R=rating(),k,sp,i,p,tgt;
      st.clock+=dt;
      if(st.flash>0)st.flash-=dt;
      if(st.fb>0)st.fb-=dt;
      if(st.run===1){
        st.t+=dt;
        if(!st.faultOn&&st.fault>1&&st.t>=TFAULT){st.faultOn=true;st.fb=1.1;if(!st.blown)SFX.whoosh();}
        c=cur();
        if(!st.blown){
          if(c.tot>R)st.fh=Math.min(1,st.fh+dt/Math.max(.45,3/Math.pow(c.tot/R,2)));
          else st.fh=Math.max(0,st.fh-dt*.5);
          if(st.fh>=1){
            st.blown=true;st.bt=0;st.flash=.5;
            st.protect=st.faultOn&&(st.fault===2||st.fault===3||(st.fault===4&&st.earth));
            SFX.pop();
          }
        }
        c=cur();
        if(!st.blown&&c.tot>CABLE){
          st.ch=Math.min(1,st.ch+dt/Math.max(1,4/Math.pow(c.tot/CABLE,2)));
          if(st.ch>=1&&!st.hot){st.hot=true;st.ht=0;SFX.thud();}
        }
        st.live=st.faultOn&&st.fault===4&&!st.earth&&!st.blown;
        if(st.ch>0&&!st.hot&&(st.blown||c.tot<=CABLE))st.ch=Math.max(0,st.ch-dt*.8);
        if(st.live&&!st.liveSaid){st.liveSaid=true;SFX.almost();}
        st.peak=Math.max(st.peak,c.tot);
        if(st.blown){st.bt+=dt;if(st.bt>1.6)finish();}
        else if(st.hot){st.ht+=dt;if(st.ht>1.8)finish();}
        else if(st.t>4.4)finish();
      }
      c=cur();
      tgt=c.it>0?1:0;st.tg+=(tgt-st.tg)*Math.min(1,dt*8);
      st.disp+=(c.tot-st.disp)*Math.min(1,dt*16);if(Math.abs(c.tot-st.disp)<.4)st.disp=c.tot;
      for(k=0;k<SEGS.length;k++){sp=spd(segI(SEGS[k][0],c));st.ph[SEGS[k][0]]=((st.ph[SEGS[k][0]]||0)+dt*sp)%SPC;}
      if(st.hot){
        st.pt-=dt;
        if(st.pt<=0&&st.puff.length<14){st.pt=.14;st.puff.push({x:246+(Math.random()-.5)*16,y:148,r:6,a:.7,vy:-26-Math.random()*14});}
      }
      for(i=st.puff.length-1;i>=0;i--){p=st.puff[i];p.y+=p.vy*dt;p.r+=dt*14;p.a-=dt*.35;if(p.a<=0)st.puff.splice(i,1);}
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function mixc(a,b,t){t=clamp(t,0,1);var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);function ch(s){return Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t);}return 'rgb('+ch(16)+','+ch(8)+','+ch(0)+')';}
    function poly(pts,w,col){
      var i;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke();
    }
    function plen(pts){var L=0,i;for(i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L;}
    function pointAt(pts,s){
      var i,d,u;
      for(i=1;i<pts.length;i++){
        d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
        if(s<=d){u=d?s/d:0;return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u];}
        s-=d;
      }
      return pts[pts.length-1];
    }
    function star(x,y,r,col,core){
      var k,a;ctx.lineCap='round';
      for(k=0;k<8;k++){a=k*Math.PI/4+st.clock*3;line2(x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.35,x+Math.cos(a)*r,y+Math.sin(a)*r,col,3);}
      circ(x,y,r*.38,core||'#fff6c8');
    }

    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,300);g.addColorStop(0,'#232c52');g.addColorStop(1,'#46568a');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,300);
      ctx.fillStyle='#8a5530';ctx.fillRect(0,300,520,40);ctx.fillStyle='#a8683a';ctx.fillRect(0,300,520,5);
      rr2(8,46,504,250,16);ctx.fillStyle='#f6ecd2';ctx.fill();ctx.strokeStyle='#b88a52';ctx.lineWidth=4;ctx.stroke();
    }
    /* the lamp cable: a pale plastic cover with a crack in the middle */
    function drawSleeve(){
      var fc=mixc('#e9eef3','#ff9a6a',st.ch),ec=st.ch>0?mixc('#8fa1b3','#d9531a',st.ch):'#8fa1b3';
      ctx.globalAlpha=.92;
      rr2(196,152,36,48,9);ctx.fillStyle=fc;ctx.fill();ctx.strokeStyle=ec;ctx.lineWidth=3;ctx.stroke();
      rr2(260,152,34,48,9);ctx.fillStyle=fc;ctx.fill();ctx.strokeStyle=ec;ctx.lineWidth=3;ctx.stroke();
      ctx.beginPath();ctx.moveTo(228,152);ctx.lineTo(238,152);ctx.lineTo(232,164);ctx.lineTo(240,176);ctx.lineTo(233,188);ctx.lineTo(238,200);ctx.lineTo(228,200);ctx.fillStyle=fc;ctx.fill();ctx.strokeStyle=ec;ctx.lineWidth=3;ctx.stroke();
      ctx.beginPath();ctx.moveTo(264,152);ctx.lineTo(254,152);ctx.lineTo(260,164);ctx.lineTo(252,176);ctx.lineTo(259,188);ctx.lineTo(254,200);ctx.lineTo(264,200);ctx.fillStyle=fc;ctx.fill();ctx.strokeStyle=ec;ctx.lineWidth=3;ctx.stroke();
      ctx.globalAlpha=1;
    }
    function drawWires(){
      var hc;
      poly(LIVE_W,10,'#6b3a14');poly(NEU_W,10,'#1f4a7a');
      poly(LIVE_W,6,'#c8782e');poly(NEU_W,6,'#5b9bd5');
      if(st.ch>0){
        hc='rgba(255,'+Math.round(130-100*st.ch)+',40,'+Math.min(1,st.ch*1.3)+')';
        poly([[200,166],[290,166]],7,hc);poly([[200,186],[290,186]],7,hc);
      }
      poly([[239,166],[253,166]],8,'#7a4a14');poly([[239,166],[253,166]],4,'#ffc766');
      poly([[239,186],[253,186]],8,'#7a4a14');poly([[239,186],[253,186]],4,'#ffc766');
    }
    function drawEarth(){
      var k;
      if(!st.earth){txt('no earth wire',403,252,17,'#7a8896','center');return;}
      line2(403,230,403,258,'#2b6b2b',11);line2(403,230,403,258,'#3fae3f',7);line2(403,230,403,258,'#f2d21a',7,[6,6]);
      line2(388,260,418,260,INK,4);line2(393,267,413,267,INK,4);line2(399,274,407,274,INK,4);
      ctx.setLineDash([5,6]);poly([[403,276],[403,286],[52,286],[52,228]],3,'#6fb26f');ctx.setLineDash([]);
      txt('earth wire',413,250,17,'#2b6b2b','left');
    }
    function drawDots(c){
      var k,sg,I,len,s,p,col;
      for(k=0;k<SEGS.length;k++){
        sg=SEGS[k];I=segI(sg[0],c);
        if(I<=0)continue;
        if(sg[0]==='E'&&!st.earth)continue;
        len=plen(sg[1]);col=I>20?'#ee7b2d':'#2f6fd0';
        for(s=st.ph[sg[0]]||0;s<=len;s+=SPC){p=pointAt(sg[1],s);circ(p[0],p[1],4.5,col,'#ffffff',1.5);}
      }
    }
    function drawSupply(){
      rr2(14,120,64,108,10);ctx.fillStyle='#47627f';ctx.fill();ctx.strokeStyle='#2b3f55';ctx.lineWidth=3;ctx.stroke();
      txt('12 V',46,176,22,'#ffffff','center');txt('supply',46,200,17,'#cfe3f5','center');
      circ(78,142,6,'#c9d2da','#2b3f55',2);circ(78,206,6,'#c9d2da','#2b3f55',2);
    }
    function drawFuse(){
      var g=st.fh,x=129;
      if(g>.05&&!st.blown)circ(x,142,20+22*g,'rgba(255,150,60,'+(.15+.3*g)+')');
      rr2(98,127,62,30,9);ctx.fillStyle=st.blown?'rgba(120,125,135,.88)':'rgba(228,243,251,.92)';ctx.fill();ctx.strokeStyle=st.blown?'#59606b':'#8fb8d0';ctx.lineWidth=3;ctx.stroke();
      rr2(92,125,16,34,5);ctx.fillStyle='#c98a22';ctx.fill();ctx.strokeStyle='#8a5c10';ctx.lineWidth=2;ctx.stroke();
      rr2(150,125,16,34,5);ctx.fillStyle='#c98a22';ctx.fill();ctx.strokeStyle='#8a5c10';ctx.lineWidth=2;ctx.stroke();
      if(!st.blown)line2(108,142,150,142,mixc('#aeb9c4','#ff5a1a',g),3+g*1.5);
      else{line2(108,142,121,142,'#8a8f96',3);line2(137,142,150,142,'#8a8f96',3);}
      if(st.flash>0)star(x,142,14+(.5-st.flash)*50,'rgba(255,200,60,'+Math.min(1,st.flash*2.4)+')','#ffffff');
      txt('fuse '+rating()+' A',x,182,17,INK,'center');
    }
    function drawToaster(){
      var g=st.tg,k,col,pulse;
      if(st.live){pulse=.5+.5*Math.sin(st.clock*10);rr2(336,120,134,114,16);ctx.strokeStyle='rgba(226,60,50,'+(.5+.4*pulse)+')';ctx.lineWidth=7;ctx.stroke();}
      else if(st.run===0&&!st.runs){pulse=Math.sin(st.clock*5)*3;rr2(334-pulse,118-pulse,138+2*pulse,118+2*pulse,18);ctx.strokeStyle='rgba(226,87,76,.75)';ctx.lineWidth=3;ctx.stroke();}
      rr2(340,124,126,106,14);ctx.fillStyle=st.live?'#e8c6c0':'#c3ccd6';ctx.fill();ctx.strokeStyle='#6f7e8d';ctx.lineWidth=4;ctx.stroke();
      rr2(346,128,114,12,6);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fill();
      rr2(356,148,94,64,8);ctx.fillStyle='#2f2a30';ctx.fill();
      col=mixc('#6a5a58','#ff8a2a',g);
      for(k=0;k<3;k++)line2(364,162+k*16,442,162+k*16,col,5);
      if(g>.05){rr2(356,148,94,64,8);ctx.fillStyle='rgba(255,140,40,'+(.2*g)+')';ctx.fill();}
      circ(340,142,5,'#c9d2da','#6f7e8d',2);circ(340,206,5,'#c9d2da','#6f7e8d',2);
      if(st.faultOn&&st.fault===4&&!st.blown)star(350,152,12,'#ffd23a');
      if(st.live)txt('CASE IS LIVE!',403,112,20,RD,'center');
      else txt('metal case',403,114,17,INK,'center');
    }
    function drawFault(){
      var f=st.fault,j;
      if(!st.faultOn||st.blown&&st.bt>.3)return;
      if(f===3){
        poly(BRIDGE,10,'#6b3a14');poly(BRIDGE,6,'#e8a84c');
        if(!st.blown)star(246,176,10+4*Math.sin(st.clock*20),'#ffd23a');
      }else if(f===2){
        for(j=-1;j<=1;j++)poly([[246+j*5,166],[246+j*3,176],[246+j*5,186]],2.5,'#e8a84c');
        if(!st.blown)star(246,176,6+2*Math.sin(st.clock*18),'#ffd23a');
      }
    }
    function drawSmoke(){
      var i,p;
      for(i=0;i<st.puff.length;i++){p=st.puff[i];ctx.globalAlpha=Math.max(0,p.a);circ(p.x,p.y,p.r,'#8f949b');}
      ctx.globalAlpha=1;
    }
    function statusText(){
      if(st.run===0)return 'Press SWITCH ON';
      if(st.blown)return st.protect&&st.fault===4?'FUSE BLOWN: SAFE':'FUSE BLOWN';
      if(st.hot)return 'CABLE TOO HOT!';
      if(st.live)return 'CASE IS LIVE!';
      if(st.faultOn)return 'FAULT!';
      return 'Working';
    }
    function calcLines(){
      var f=st.fault;
      if(st.blown)return ['Fuse melted','current is now 0 A'];
      if(!st.faultOn||f===1||(f===4&&!st.earth))return [VS+' V ÷ '+RT+' Ω = '+fm(IT)+' A','toaster takes '+fm(IT)+' A'];
      if(f===2)return [VS+' V ÷ '+RFRAY+' Ω = '+fm(IFRAY)+' A','+ toaster '+fm(IT)+' A = '+TFRAY+' A'];
      return [VS+' V ÷ '+RSHORT+' Ω = '+fm(ISHORT)+' A','+ toaster '+fm(IT)+' A = '+TSHORT+' A'];
    }
    function captionText(){
      if(st.run===0)return st.runs?'Change a setting, or press SWITCH ON again':'Press the big SWITCH ON button';
      if(st.run===1)return st.faultOn?'Watch the current and the fuse!':'The toaster is working normally';
      return 'Press SWITCH ON to try again (a new fuse each time)';
    }
    function drawHud(c){
      var s,face,tot=st.disp,bg,fg,sb,sf;
      chip('Fault: '+FN[st.fault-1],6,30,'left',CREAM,INK,18);
      if(st.blown&&st.protect){sb='#e3f4d8';sf=GR;}
      else if(st.blown||st.hot||st.live||st.faultOn){sb='#ffe3c9';sf='#7a3a10';}
      else{sb=CREAM;sf=INK;}
      chip(statusText(),514,30,'right',sb,sf,18);
      if(tot<=CABLE+.01){bg='#e3f4d8';fg=GR;}else if(tot<=13){bg='#ffe9c2';fg='#a8560a';}else{bg='#ffd9d3';fg=RD;}
      chip('Current: '+(Math.abs(c.tot-tot)<.5?fm(c.tot):String(Math.round(tot)))+' A',16,86,'left',bg,fg,22);
      if(st.peak>IT+.01)chip('Highest: '+fm(st.peak)+' A',16,111,'left',CREAM,INK,17);
      if(st.fb>0&&!st.blown)txt('FAULT!',246,120,22,RD,'center');
      if(st.show){
        panel(252,48,256,44,'rgba(255,253,246,.97)','#cfae86');
        s=calcLines();
        txt(s[0],380,68,18,'#a8560a','center');txt(s[1],380,88,18,INK,'center');
        txt('safe to '+CABLE+' A',246,244,17,'#46647f','center');
      }
      txt('cracked cable',246,222,17,'#46647f','center');
      txt('crack',246,146,17,'#a8560a','center');
      if(st.blown)face=st.protect?'cheer':'think';
      else if(st.hot||st.live)face='worry';
      else if(st.faultOn)face='wow';
      else face=st.run===0?'think':'happy';
      s=spr('gurgle',face);if(s)ctx.drawImage(s,110,214,56,56);
      txt(captionText(),260,326,18,'#fff6e8','center');
    }

    api.onDraw(function(){
      var c=cur();
      drawBack();
      drawSleeve();
      drawWires();
      drawEarth();
      drawDots(c);
      drawSupply();
      drawFuse();
      drawToaster();
      drawFault();
      drawSmoke();
      drawHud(c);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{},S=L.saw||{};
      var head=p==='melts'?'You guessed <b>a huge current and a melting fuse</b>. Right!':(p==='less'?'You guessed <b>less current</b>. Not this time!':'You guessed <b>nothing happens</b>. Not this time!');
      return head+' In our model, the toaster takes <b>'+fm(IT)+' A</b>. When the bare wires touched, the current jumped to <b>'+TSHORT+' A</b>, and the <b>5 A</b> fuse melted in a flash.'+(S.short?' You saw it in the toy too!':' Try it in the toy too!');}},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'That jump is a {{short-circuit|short circuit}}. The touching wires make a shortcut with almost no {{resistance}}. Current = voltage ÷ resistance, so in the toy '+VS+' V ÷ '+RSHORT+' Ω = <b>'+fm(ISHORT)+' A</b>. “Short” means a shortcut, not a smaller amount.'},
    {who:'noor',face:'smug',say:'And the toaster still takes its own '+fm(IT)+' A. The shortcut is just a new {{branch}} beside it, like in Sami’s party lights. Branches add up: '+fm(IT)+' A + '+fm(ISHORT)+' A = <b>'+TSHORT+' A</b>. That is why the wires get hot!'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'A huge current heats wires very fast, and a hot wire can start a fire. So a safe circuit has a {{fuse}}: a thin wire made to melt if the current gets too big. It melts, the circuit breaks, and the current stops.'},
    {who:'sami',face:'wow',say:'So the fuse is the bravest bit of the whole house! It melts ON PURPOSE, so that nothing else has to!'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'A tiny hero that goes pop! But size matters: pick a fuse just above the normal current. With a '+fm(IT)+' A toaster, a <b>1 A</b> fuse melts at once. A <b>13 A</b> fuse lets a frayed (worn) cable’s '+TFRAY+' A heat the cable. <b>5 A</b> is just right.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Another danger: a loose live wire (it brings the supply’s electricity) can touch a metal case. Then the case is “live”, and a touch gives a nasty shock. The {{earth-wire|earth wire}} makes it safe: a thick wire joins the case to the ground.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'It gives the fault an easy path. In the toy, <b>'+fm(ISHORT)+' A</b> rushes down it, the fuse melts, and the case is safe. A plastic case is an insulator, so it needs no earth wire. This is only a model. Only an electrician mends mains wiring.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does a short circuit make a HUGE current?',a:'Remember: current = {{voltage}} ÷ {{resistance}}. The shortcut has almost no resistance: about '+RSHORT+' {{ohm}} in the toy. So even a '+VS+' volt push gives '+VS+' ÷ '+RSHORT+' = '+fm(ISHORT)+' amps. The toaster, at '+RT+' ohms, lets only '+fm(IT)+' amps through. The dots on the screen speed up much less than the real current, so they stay easy to watch. The current reading shows the real jump. A huge current heats a wire fast, because the charges bump into its {{particle|particles}} and give them energy.'},
    {q:'But why does the FUSE melt, and not the cable?',a:'The fuse wire is made of a metal that melts easily, and it is much thinner than the cable wires. A thin wire gets hot first. It is the weakest part ON PURPOSE. It sits in the live wire, so when it melts, the whole circuit is broken, and the cable does not overheat. The toy makes its fuse melt slowly enough to watch. A real one can melt much faster.'},
    {q:'What is a circuit breaker? Is it a fuse?',a:'A circuit breaker does the same job as a fuse. But it is a switch that springs open (it “trips”) when the current is too big. Inside, a strip that bends when it is hot, or an {{electromagnet}}, flips the switch. After a grown-up has found and fixed the fault, the breaker is switched back on. A fuse melts and must be replaced.'},
    {q:'But why is water dangerous near electricity?',a:'Dry skin has a big resistance, so it holds current back. Wet skin has a much smaller resistance, and tap water has tiny bits of salt in it that let current through. So wet hands let far more current into the body. Keep water, drinks and wet hands away from plugs and sockets, always.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'sf-fuse',uses:['fuse'],q:'The safety part with a thin wire that melts when the current is too big is called a ___.',
      bank:['fuse','switch','resistor'],a:'fuse',
      why:'A fuse has a thin wire that melts if the current goes above its rating. That breaks the circuit and the current stops. In the toy, the 5 A fuse melted in a flash when the current jumped to '+TSHORT+' A.'},
    {c:'sf-fuse',uses:['fuse'],q:'A lamp normally takes 3 A. Its plug can hold a 1 A, a 5 A or a 13 A fuse. Which is the best choice?',
      opts:[{t:'1 A: the smallest fuse is the safest',m:'sf-small-safe'},'5 A: a little above the normal current',{t:'13 A: the biggest fuse protects best',m:'sf-bigger-safer'}],a:1,
      why:'Choose a fuse just above the normal current. In the toy, the toaster takes '+fm(IT)+' A. The 1 A fuse melted at once with nothing wrong. The 13 A fuse stayed whole when a frayed cable made '+TFRAY+' A, and the cable got too hot. The 5 A fuse was just right.'},
    {type:'teach',c:'sf-earth',uses:['earth-wire'],q:'(Biscuit asks: “Mrrow? Why does a metal toaster have an earth wire?”) What do you teach her?',
      opts:[{t:'It stops a loose live wire from touching the case',m:'sf-earth-stops'},{t:'It carries the normal current back to the supply',m:'sf-earth-normal'},'A fault current rushes down it, so the fuse can melt'],a:2,
      why:'If a loose live wire touches the metal case, the case becomes live. The earth wire gives the fault current an easy path to the ground. A big current rushes down it, the fuse melts, and the power is cut. In normal use the earth wire carries no current. In the toy, '+fm(ISHORT)+' A rushed down it.'},
    {type:'order',c:'sf-fuse',uses:['short-circuit','fuse'],q:'Put the short circuit story in order, from the first thing to the last.',
      items:['The bare wires in the cable touch','The shortcut has almost no resistance','A huge current flows','The fuse wire melts and the power is cut'],
      why:'Touching wires make a shortcut with almost no resistance. Current = voltage ÷ resistance, so a tiny resistance gives a huge current. That melts the thin fuse wire and breaks the circuit. In the toy: '+VS+' V ÷ '+RSHORT+' Ω = '+fm(ISHORT)+' A.'},
    {type:'num',c:'sf-fuse',uses:['short-circuit'],q:'A model fan takes 2 amps. A frayed (worn) wire next to it makes a weak shortcut that takes 4 amps. How many amps does the supply give out altogether?',
      a:6,unit:'amps',min:0,max:12,step:1,
      why:'The shortcut is a new branch next to the fan, and branches add up: 2 + 4 = 6 amps. In the toy, the toaster took '+fm(IT)+' A and the frayed cable shortcut took '+fm(IFRAY)+' A, so the supply gave '+TFRAY+' A.'},
    {c:'sf-earth',q:'Sami finds another old cable with a cracked cover and bare copper showing. It is not plugged in. What should Sami do?',
      opts:['Leave it alone and tell a grown-up',{t:'Wrap tape round the crack and use it',m:'sf-tape-fix'},{t:'Touch it, because it is not plugged in',m:'sf-unplugged-safe'}],a:0,
      why:'A damaged cable can show bare copper that touches other wires, or a person. Tape can slip or hide the damage. You also cannot always tell if the other end is plugged in. So do not touch it, and tell a grown-up, who can take it to an electrician or throw it away safely.'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {c:'sf-fuse',q:'A model heater normally takes 8 amps. Which of these fuses is the best one for it?',opts:[{t:'A 3 A fuse',m:'sf-small-safe'},'A 10 A fuse',{t:'A 30 A fuse',m:'sf-bigger-safer'}],a:1,why:'Choose a fuse just above the normal current. 3 A would melt at once, and 30 A lets far too much through.'},
    {c:'sf-fuse',q:'Two bare wires inside a model radio’s lead touch each other. What happens to the current from the supply?',opts:['It becomes huge, using the shortcut',{t:'It gets smaller, as the path is short',m:'sf-short-less'},{t:'It stays just the same as before',m:'sf-no-harm'}],a:0,why:'The shortcut has almost no resistance, so a huge current flows. “Short” means a shortcut, not small.'},
    {c:'sf-earth',q:'A model kettle with a metal case is working well, with no fault. What current is in its earth wire?',opts:[{t:'All of its current',m:'sf-earth-normal'},{t:'Half of its current',m:'sf-earth-normal'},'No current at all'],a:2,why:'The earth wire only carries current when there is a fault. In normal use it carries none.'},
    {c:'sf-earth',q:'Aisha’s hands are still wet from washing. She wants to switch on a lamp. What should she do?',opts:[{t:'Go ahead: water blocks the current',m:'sf-water-safe'},'Dry her hands very well first','Use just one wet finger on it'],a:1,why:'Wet skin and tap water let current through easily. Keep wet hands away from switches, plugs and sockets.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'sf-earth',uses:['earth-wire'],q:'A hairdryer has a plastic case and no earth wire. A kettle has a metal case and an earth wire. Why does the hairdryer not need one?',
      opts:['It has a bigger fuse, which does the same job','Plastic is an insulator, so its case cannot be live','It uses much less electricity, so nothing can go wrong'],a:1,
      why:'A plastic case is an insulator, so a loose live wire inside cannot make the case live. Such a device is called double insulated, which means it has two layers of insulation. A metal case could become live, so it needs an earth wire. A bigger fuse does not do the earth wire’s job.'},
    {type:'fill',c:'sf-fuse',uses:['short-circuit'],q:'A path with almost no resistance across a part of a circuit, which lets a huge current flow, is called a ___.',
      bank:['short circuit','series circuit','battery'],a:'short circuit',
      why:'A short circuit is a shortcut with almost no resistance. By current = voltage ÷ resistance, that gives a huge current, which heats the wires. A series circuit is just one loop with the parts one after another.'},
    {c:'sf-fuse',uses:['fuse'],q:'A grown-up finds a 13 A fuse in the plug of a lamp that takes only 1 A. What is wrong?',
      opts:['The fuse is too big, so it may not melt in a fault',{t:'Nothing is wrong, because a bigger fuse is always safer',m:'sf-bigger-safer'},{t:'The lamp cannot work, because the fuse is too big'}],a:0,
      why:'A fuse should be just above the normal current. A 13 A fuse in a 1 A lamp lets far too much current through before it melts. So a fault could overheat the cable, and nothing would stop it. A bigger fuse is not a safer fuse.'},
    {c:'sf-earth',q:'Sami says: “Water is an insulator, so wet hands are safe near a socket.” Is he right?',
      opts:[{t:'Yes: water never lets any current pass through',m:'sf-water-safe'},{t:'No: only very salty sea water lets current through'},'No: wet skin and tap water let current through'],a:2,
      why:'Tap water has tiny bits of salt in it, and wet skin has a much smaller resistance than dry skin. So wet hands let far more current into the body. Keep water and wet hands away from plugs and sockets, and leave mains to grown-ups.'}
  ],

  gadget:{id:'fuse',name:'Little Fuse',line:'Back home, Khala Zara hangs a little glass fuse on the wall, with a card in her writing: “Just above the normal current, not far above it. A tiny hero that goes pop.” “And Sami: this is only a model. Mains is for grown-up electricians. Always.”'},

  /* the end of the serial, and a cliffhanger: leads into a future world, Inside the Atom */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Case closed! I will give the cracked cable to Uncle Tariq, and it will never be plugged in again. And the windy lights on our roof now run on wind power! The pinwheel spins, a small current flows, and the lamps glow. No wall socket!'},
      {who:'tariq',face:'happy',say:'Leave it with me, Zara. I will make it safe and bring you a good new cable. And I will tell every neighbour about your little fuse hero!'},
      {who:'narrator',scene:'roof',say:'Back on the roof, Biscuit sat on Zara’s DANGER card, so it now said only “DAN”. Nobody there knew a Dan. Mr Gurgle watched the lamps swing in the wind. “Hroo.” (Translation: “Finally, a light that does not need a plug.”)'},
      {who:'narrator',say:'Later, Noor sat alone with Zara’s magnifying glass. On a white card lay a speck of copper dust, swept up from the workshop floor. She held the glass close, and looked, and looked.'},
      {who:'noor',face:'think',say:'We talked about electrons all week. But what is an electron made of? What is the speck made of?'}
    ],
    teaser:'What is a speck of copper made of?',to:'atom-speck'
  }
});
})();
