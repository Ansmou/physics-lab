/* Physics Lab: chapter 6 of 6, "The Party Lights" (series and parallel circuits). World 4 "Sparks & Magnets", room 4.3.
   The finale of the serial "The Case of the Dancing Compass". Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'series',w:'series',say:'SEER-eez',room:'4.3',mean:'Parts joined one after another in one single loop, like beads on a thread. The same current goes through every part, and if one part is missing, everything stops.',ex:'Sami’s party lights were in series, so one missing bulb put them all out.',root:'From the Latin "series", which means "a row" or "a chain". A TV series is a row of episodes, one after another.',ur:'سلسلہ وار',formal:'In a series circuit the components are connected one after another in a single loop. The current is the same at every point in the loop. If one component is removed or breaks, the loop is broken and every component stops working. The voltage of the battery is shared between the components.'});
PL.word({id:'parallel',w:'parallel',say:'PA-ra-lel',room:'4.3',mean:'Parts joined side by side, each on its own path to the battery. Each part gets the full push of the battery, and if one part breaks the others keep working.',ex:'The lamps in a house are in parallel, so one can be off while the others stay on.',root:'From the Greek "parallelos", which means "side by side". Parallel lines run next to each other and never meet.',ur:'متوازی',formal:'In a parallel circuit the components are connected on separate branches, and each branch is joined across the battery. The voltage across every branch is the same as the voltage of the battery. The currents in the branches add up to the current from the battery. If one branch is broken, the other branches still work.'});
PL.word({id:'branch',w:'branch',say:'BRANCH',room:'4.3',mean:'One of the separate paths in a parallel circuit. The wire splits into branches, like a tree, and the current goes along each one.',ex:'Each bulb sits on its own branch, so taking one out leaves the other branches working.',root:'From an old French word for a branch of a tree. A wire can split into branches, just like a tree does.',ur:'شاخ',formal:'A branch is one of the separate paths of a parallel circuit between two junctions. The current from the battery splits at a junction, goes along the branches, and joins up again. The currents in the branches add up to the current from the battery. A break in one branch does not stop the current in the other branches.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'sr-series',name:'Series circuit: all in one loop',world:'elec',room:'4.3',
  sum:'In a series circuit the bulbs are one after another in a single loop. The same current goes through every bulb (it is not used up), so a gap anywhere puts every bulb out. The battery’s push (its voltage) is shared between the bulbs, so more bulbs means each bulb is dimmer. With a 6 volt battery and 10 ohm bulbs, three bulbs get 2 volts each and a current of 0.2 amperes.',
  dinner:'On an old string of lights, one loose bulb makes the whole string go dark. Why? And why does adding more bulbs to the same loop make each bulb dimmer? (One loop, so one gap breaks it for all. The battery’s push is shared out.)',
  home:'Ten friends stand in a ring and pass a ball hand to hand: that is a single loop. Now one friend steps out. Can the ball still go all the way round? Or find a torch with two batteries in a line: take one out, press the switch, and the torch is dark. Never use wall sockets for this.'});
NEXT.concept({id:'sr-parallel',name:'Parallel circuit: a branch for each bulb',world:'elec',room:'4.3',
  sum:'In a parallel circuit each bulb sits on its own branch, joined straight to the battery. Each bulb gets the full voltage, so it glows as brightly as it would alone, and if one bulb breaks the others stay lit. The current splits between the branches and joins up again, so the battery gives the total of all the branches. The lights in a house are wired in parallel.',
  dinner:'Why can you switch off the hall light and leave the kitchen light on? (Each lamp is on its own branch.) If five lamps each take 1 ampere, how much current must the wire from the battery or supply carry when all five are on? (5 amperes: the branches add up.)',
  home:'Draw a battery and three bulbs on paper, with each bulb on its own branch. Use a pencil to trace a path from one end of the battery, through ONE bulb, to the other end. Now cover a different bulb with your finger: can you still trace a path through the first bulb? Never touch wall sockets or wires at home.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'sr-one-breaks',c:'sr-parallel',
  kid:'It is easy to think that if one bulb goes out, ALL the bulbs go out, whatever the wiring. That is only true in one loop (series). In a parallel circuit every bulb has its own branch, so the others keep glowing.',
  parent:'Your child may think that when one bulb is removed or breaks, every bulb in any circuit must go out.',
  talk:'Ask: “In our house, if the hall bulb burns out, does the kitchen light go out too? So how must the wires be joined?”'});
NEXT.misc({id:'sr-used-up',c:'sr-series',
  kid:'The same current goes through every part of a single loop, so later bulbs do not get less. The bulbs do not use up the current. They change some of the battery’s energy into light and heat.',
  parent:'Your child may think the current gets used up as it goes round a circuit, so later bulbs get less than earlier ones.',
  talk:'Ask: “Water goes round a loop of pipe and turns two water wheels. Does the first wheel use up the water? What does it take from the water?” (Energy, not water.)'});
NEXT.misc({id:'sr-more-same',c:'sr-series',
  kid:'Picture one push shared out: with more bulbs in one loop, each bulb gets a smaller share of the battery’s push. So each one glows dimmer.',
  parent:'Your child may think adding bulbs to a single series loop does not change how bright each bulb is.',
  talk:'Ask: “Three friends share one plate of samosas. Then two more friends join in. Is each friend’s share bigger or smaller? How is that like bulbs sharing one battery?”'});
NEXT.misc({id:'sr-parallel-dim',c:'sr-parallel',
  kid:'Each parallel branch is joined straight to the battery, so each bulb still gets the full push. Adding bulbs does not dim the others. The battery just gives more current in total.',
  parent:'Your child may think that more bulbs on separate branches must make every bulb dimmer.',
  talk:'Ask: “A big water tank has two taps open. Does each tap run weaker than with one tap open? What runs out sooner?” (The tank. The battery goes flat sooner too.)'});
NEXT.misc({id:'sr-split-same',c:'sr-parallel',
  kid:'A common idea is that the battery gives the same current whatever is joined to it, and the branches divide it up. But each branch takes its own current, and the battery has to give the TOTAL. Three branches that take 2 amperes each need 6 amperes.',
  parent:'Your child may think the battery gives a fixed amount of current that is divided between the branches, instead of the branches adding up.',
  talk:'Ask: “Three taps each pour one bucket a minute. How many buckets a minute must the big pipe bring in?” (Three.)'});
NEXT.misc({id:'sr-house-series',c:'sr-parallel',
  kid:'Imagine a house wired as one series loop: switching off one lamp, or one bulb breaking, would put all the lights out. That is why houses use parallel wiring, where every lamp has its own branch.',
  parent:'Your child may think the lights in a house are wired in series.',
  talk:'Ask a grown-up to switch one light off while you watch the others. Ask: “What does that tell us about how the wires go?” Remember: never touch sockets or bare wires.'});
NEXT.misc({id:'sr-others-brighter',c:'sr-parallel',
  kid:'Many people first think the others take the missing bulb’s share and glow brighter. But in a parallel circuit every bulb already had its own full push from the battery, so they stay exactly the same. (In one loop, taking a bulb out puts them all out.)',
  parent:'Your child may think that removing one bulb makes the remaining bulbs brighter, because they “get more”.',
  talk:'Ask: “If we switch off one lamp in the living room, do the other lamps get brighter? Let us look.”'});
NEXT.misc({id:'sr-before-gap',c:'sr-series',
  kid:'A loop is full of charges all the way round, so they all start and stop together. A gap anywhere stops every bulb in the loop, even the bulbs before the gap.',
  parent:'Your child may think that in a broken series loop the bulbs between the battery and the gap would still light up.',
  talk:'Ask: “Children stand in a ring, passing a bucket hand to hand. One child steps out. Can the bucket still go round the whole ring?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var VB=6,RB=10;                              /* the toy’s battery is 6 volts and every bulb is 10 ohms: small party bulbs, so the currents stay small */
function fm(x){return String(Math.round(x*100)/100);}
var A1=fm(VB/RB);                            /* one bulb on its own: 0.6 A */
var IS3=fm(VB/(RB*3)),VS3=fm(VB/3);          /* 3 bulbs in one loop: 0.2 A and 2 V each */
var IS4=fm(VB/(RB*4)),VS4=fm(VB/4);          /* 4 bulbs in one loop: 0.15 A and 1.5 V each */
var TP3=fm(3*VB/RB),TP4=fm(4*VB/RB);         /* 3 bulbs on 3 branches: the battery gives 1.8 A. 4 bulbs: 2.4 A */

/* tiny pictures for the prediction buttons: two bulbs left in the circuit, one unscrewed */
function bulbsIcon(mode){
  var on=mode!=='dark',big=mode==='bright',r=big?15:12,fill=on?(big?'#ffe14a':'#ffe9a0'):'#d4dae2',sk=on?'#d8a21a':'#8a95a0',xs=[22,78],s,i,x,a;
  s='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M6 84 L40 84 M60 84 L94 84" stroke="#c98a3a" stroke-width="5" stroke-linecap="round" fill="none"/>';
  for(i=0;i<2;i++){
    x=xs[i];
    s+='<path d="M'+x+' '+(52+r)+' L'+x+' 84" stroke="#c98a3a" stroke-width="4" fill="none"/>';
    if(on){
      s+='<path d="';
      for(a=-1;a<=1;a++)s+='M'+(x+Math.sin(a*.9)*(r+4)).toFixed(1)+' '+(52-Math.cos(a*.9)*(r+4)).toFixed(1)+' L'+(x+Math.sin(a*.9)*(r+(big?15:9))).toFixed(1)+' '+(52-Math.cos(a*.9)*(r+(big?15:9))).toFixed(1)+' ';
      s+='" stroke="#f2a31b" stroke-width="3" stroke-linecap="round" fill="none"/>';
    }
    s+='<circle cx="'+x+'" cy="52" r="'+r+'" fill="'+fill+'" stroke="'+sk+'" stroke-width="3"/><rect x="'+(x-6)+'" y="'+(52+r-3)+'" width="12" height="8" rx="2" fill="#8a95a0"/>';
  }
  s+='<circle cx="50" cy="20" r="9" fill="#d4dae2" stroke="#8a95a0" stroke-width="3"/><circle cx="40" cy="84" r="3.5" fill="#caa04a"/><circle cx="60" cy="84" r="3.5" fill="#caa04a"/></svg>';
  return s;
}

NEXT.episode({
  id:'elec-series',title:'The Party Lights',world:'elec',guest:'tariq',room:'4.3',
  concepts:['sr-series','sr-parallel'],
  words:['series','parallel','branch'],

  /* 1. the story hook: picks up from the dim bulb chapter. A problem, not a lesson */
  hook:[
    {who:'narrator',holds:{sami:''},say:'The party lights were DARK. All ten tiny bulbs, hung from the water tank to the washing line, were out. Under them stood Sami, holding ONE little bulb, and looking like a boy caught with the last samosa.'},
    {who:'noor',face:'worry',holds:{sami:''},say:'Khala! He broke the party! The guests arrive in ten minutes, and the roof is as dark as a cupboard!'},
    {who:'sami',face:'worry',holds:{sami:''},say:'I only took out ONE! The other nine are still right here, still joined to the wire! Why did ALL of them go out?'},
    {who:'narrator',holds:{sami:''},say:'Sami screwed the bulb back in. CLICK! All ten lights glowed again, but only dimly, like sleepy fireflies (small insects that glow). Mr Gurgle looked less cross. Biscuit said “Mrrow”, which means: where are my fish treats?'},
    {who:'noor',face:'think',holds:{sami:''},say:'Dim, and all or nothing. But in our kitchen at home, one bulb can burn out (stop working) and the other lights stay on. Why is Khala’s string so different?'},
    {who:'tariq',face:'smug',holds:{sami:''},say:'Evening, everyone! I am Uncle Tariq, the electrician from down the lane. I brought spare bulbs. Ha! I see this at every party. Zara, tell them the secret.'},
    {who:'zara',face:'think',holds:{zara:'mug',sami:''},say:'Same bulbs, same wire, same little battery box. So the secret is not the bulbs. It is how I joined them. All ten sit one after another in a single loop, like beads on one thread.'},
    {who:'zara',face:'smug',holds:{zara:'mug',sami:''},say:'So let us try a different way. My test board has three bulbs. This time EACH bulb gets its own wire path back to the battery. Then Sami may unscrew one again. But first, YOU guess!'},
    {who:'sami',face:'wow',holds:{sami:''},say:'What will the other two bulbs do? Will they go dark, like before? Or will something new happen?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara joins three party bulbs so that EACH bulb has its own wire path to the battery. Sami unscrews ONE bulb. What do the other two bulbs do?',
    c:'sr-parallel',truth:'same',
    opts:[
      {k:'dark',label:'Both go dark too',icon:bulbsIcon('dark'),m:'sr-one-breaks'},
      {k:'bright',label:'Both get brighter',icon:bulbsIcon('bright'),m:'sr-others-brighter'},
      {k:'same',label:'Both glow as before',icon:bulbsIcon('same')}
    ]
  },
  toyTip:'Press UNSCREW (or tap a bulb) and watch. Then switch on “Give each bulb its own path” and unscrew again. Try more bulbs, and Show volts and amps.',

  /* 3. the toy: a string of party bulbs on a 6 volt battery. Every bulb is 10 ohms. One loop: n bulbs share the 6 V, the current is 6 ÷ (10 × n).
     Own paths: every bulb gets 6 V and 0.6 A, and the battery gives 0.6 A for each bulb that is screwed in (1.8 A for 3 bulbs, 2.4 A for 4).
     The dots are the charges: faster dots mean more current. */
  toy:function(api){
    var st=api.state;
    var KS=100,SP=24,TY=104,BY=236,MY=170,BX=54,XR=490,BT=138,BB=214,BR=17,LIFT=40;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)';
    var STARS=[[30,22],[92,50],[146,18],[214,46],[272,16],[334,52],[394,22],[448,48],[496,20],[64,66]];
    var CONF=['#ff6b6b','#ffd166','#5fd0a0','#6bb6ff','#e08cff'];
    var goBtn,pkBtn,nCtl;
    ['happy','worry','cheer','think','wow'].forEach(function(f){ART.charSprite('sami',f,'');ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    st.n=3;st.chose=false;st.par=false;st.show=false;st.out=[0,0,0,0];st.lift=[0,0,0,0];st.pick=1;st.clock=0;st.pend=0;st.runs=0;
    st.sawLoop=false;st.sawPath=false;st.sawDim=false;st.dimT=0;st.seenN={};st.nudged=false;st.ph={};st.cel=0;st.prevLit=-1;st.partyT=0;st.partyDone=false;

    function xsOf(n){var a=[],i,w=330/n;for(i=0;i<n;i++)a.push(Math.round(120+(i+.5)*w));return a;}
    function isOut(i){return st.lift[i]>.3;}
    function anyOutT(){var i;for(i=0;i<st.n;i++)if(st.out[i])return true;return false;}
    /* once a bulb is chosen with the button, the big button works on that bulb only, just as a tap on the bulb does */
    function setGo(){
      if(goBtn)goBtn.innerHTML=st.chose?(st.out[st.pick]?'🔧 Screw bulb '+(st.pick+1)+' back':'🔧 UNSCREW bulb '+(st.pick+1)):(anyOutT()?'🔧 Screw it back':'🔧 UNSCREW a bulb');
      if(pkBtn)pkBtn.innerHTML=st.chose?'👉 Bulb '+(st.pick+1)+' of '+st.n:'👉 Pick a bulb';
    }
    function choose(){st.pick=st.chose?(st.pick+1)%st.n:0;st.chose=true;SFX.pop();setGo();}
    function resetBulbs(){var i;for(i=0;i<4;i++){st.out[i]=0;st.lift[i]=0;}st.pend=0;st.ph={};st.prevLit=-1;st.partyT=0;st.partyDone=false;st.cel=0;st.dimT=0;setGo();}
    resetBulbs();
    api.cleanup=function(){resetBulbs();};

    /* the electrical state of the whole string, worked out from the 6 V battery and the 10 ohm bulbs */
    function calc(){
      var n=st.n,i,anyOut=false,inN=0,c={n:n,V:[],I:[],out:[],tot:0,lit:0,any:false};
      for(i=0;i<n;i++){c.out[i]=isOut(i);if(c.out[i])anyOut=true;else inN++;}
      c.any=anyOut;
      for(i=0;i<n;i++){
        if(c.out[i]||(!st.par&&anyOut)){c.V[i]=0;c.I[i]=0;}
        else if(st.par){c.V[i]=VB;c.I[i]=VB/RB;}
        else{c.V[i]=VB/n;c.I[i]=VB/(RB*n);}
        if(c.V[i]>0)c.lit++;
      }
      c.tot=st.par?inN*VB/RB:(anyOut?0:VB/(RB*n));
      return c;
    }
    /* the wires the charges run along, with the current in each piece (the dots move faster where the current is bigger) */
    function segs(c){
      var n=st.n,xs=xsOf(n),L=[],i,cur;
      if(!st.par){L.push({k:'loop',pts:[[BX,BB],[BX,BY],[XR,BY],[XR,TY],[BX,TY],[BX,BT]],I:c.tot});return L;}
      L.push({k:'bv',pts:[[BX,BB],[BX,BY],[xs[0],BY]],I:c.tot});
      cur=c.tot;
      for(i=0;i<n-1;i++){cur-=c.I[i];L.push({k:'b'+i,pts:[[xs[i],BY],[xs[i+1],BY]],I:Math.max(0,cur)});}
      for(i=0;i<n;i++)L.push({k:'r'+i,pts:[[xs[i],BY],[xs[i],TY]],I:c.I[i]});
      cur=c.I[n-1];
      for(i=n-1;i>0;i--){L.push({k:'t'+i,pts:[[xs[i],TY],[xs[i-1],TY]],I:cur});cur+=c.I[i-1];}
      L.push({k:'tv',pts:[[xs[0],TY],[BX,TY],[BX,BT]],I:c.tot});
      return L;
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
    function sock(i,xs){return st.par?{x:xs[i],y:MY}:{x:xs[i],y:TY};}
    function bpos(i,xs){var s=sock(i,xs),l=st.lift[i];return st.par?{x:s.x+36*l,y:s.y-12*l}:{x:s.x,y:s.y-LIFT*l};}
    function party(c){return st.par&&st.n>=3&&!c.any;}

    /* ---------- what the child does ---------- */
    function unscrew(i){st.out[i]=1;st.pick=i;st.pend=1.1;SFX.pop();setGo();}
    function screwIn(i){st.out[i]=0;st.pend=0;SFX.pop();setGo();}
    function go(){
      var i;
      if(st.chose){if(st.out[st.pick])screwIn(st.pick);else unscrew(st.pick);return;}
      if(anyOutT()){for(i=0;i<4;i++)st.out[i]=0;st.pend=0;SFX.pop();setGo();return;}
      unscrew(Math.min(st.pick,st.n-1));
    }
    /* the story after a bulb has been unscrewed: said once, when the picture has settled */
    function report(){
      var c=calc(),n=st.n,outN=0,i,msg,next;
      for(i=0;i<n;i++)if(st.out[i])outN++;
      if(!outN)return;
      if(n<2){api.say('One bulb on its own: take it out and it is dark, of course! Press Bulbs + to add more, then unscrew one.','zara');return;}
      if(!st.par){
        st.sawLoop=true;SFX.meow();
        next=!st.sawPath?' Now give each bulb its own path, and unscrew again!':' Compare it with the own-path wiring!';
        msg='A gap! The loop is broken, so the charges cannot go round anywhere. ALL '+n+' bulbs are dark, even the ones next to the battery.'+next;
      }else if(c.lit<1){
        api.say('Every bulb is out now, so nothing can glow. Press Screw it back, and try unscrewing just one.','zara');return;
      }else{
        st.sawPath=true;SFX.ding();
        next=!st.sawLoop?' Now go back to one loop and compare!':' One loop: all dark. Own paths: the rest stay lit!';
        msg=(outN===1?'Only that bulb is dark!':outN+' bulbs are dark.')+(c.lit===1?' The other bulb still glows, at ':' The other '+c.lit+' still glow, at ')+VB+' V'+(c.lit===1?'':' each')+'. The battery now gives '+fm(c.tot)+' A.'+next;
      }
      if(!st.show&&!st.nudged){msg+=' Try “Show volts and amps”.';st.nudged=true;}
      api.ran({n:n,par:st.par,outN:outN,lit:c.lit,tot:c.tot,sawLoop:st.sawLoop,sawPath:st.sawPath,sawDim:st.sawDim,both:st.sawLoop&&st.sawPath});
      st.runs++;
      api.say(msg,'zara');
    }

    nCtl=api.stepper('Bulbs',1,4,3,function(v){st.n=v;st.pick=v>1?1:0;st.chose=false;resetBulbs();SFX.pop();});
    pkBtn=api.button('👉 Pick a bulb',choose,'sm');
    nCtl.style.gap='4px';nCtl.style.padding='6px 4px';nCtl.querySelector('.lab').style.minWidth='0';   /* so both fit one row on a phone */
    api.toggle('🔀 Give each bulb its own path',function(on){st.par=on;resetBulbs();SFX.pop();});
    goBtn=api.button('🔧 UNSCREW a bulb',go,'go big');
    api.toggle('🔢 Show volts and amps',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){
      var xs=xsOf(st.n),i,best=-1,bd=32,p,q,d;
      for(i=0;i<st.n;i++){
        p=bpos(i,xs);q=sock(i,xs);
        d=Math.min(Math.hypot(x-p.x,y-p.y),Math.hypot(x-q.x,y-q.y));
        if(d<bd){bd=d;best=i;}
      }
      if(best>=0){st.chose=false;if(st.out[best])screwIn(best);else unscrew(best);}
    }});

    api.onTick(function(dt){
      var i,c,tgt;
      st.clock+=dt;if(st.cel>0)st.cel-=dt;
      for(i=0;i<4;i++){
        tgt=(st.out[i]&&i<st.n)?1:0;
        if(st.lift[i]<tgt)st.lift[i]=Math.min(tgt,st.lift[i]+dt*2.4);
        else if(st.lift[i]>tgt)st.lift[i]=Math.max(tgt,st.lift[i]-dt*2.4);
      }
      c=calc();
      segs(c).forEach(function(sg){st.ph[sg.k]=((st.ph[sg.k]||0)+dt*KS*sg.I)%SP;});
      if(!st.par&&!c.any){st.dimT+=dt;if(st.dimT>1.5){st.seenN[st.n]=1;if(Object.keys(st.seenN).length>1)st.sawDim=true;}}else st.dimT=0;
      if(c.lit===0&&st.prevLit>0&&c.any)SFX.thud();
      st.prevLit=c.lit;
      if(party(c)){st.partyT+=dt;if(st.partyT>1&&!st.partyDone){st.partyDone=true;st.cel=2.5;SFX.sparkle();}}else st.partyT=0;
      if(st.pend>0){st.pend-=dt;if(st.pend<=0){st.pend=0;report();}}
    });

    /* ---------- drawing ---------- */
    function mix(a,b,t){
      var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);t=clamp(t,0,1);
      return 'rgb('+Math.round((x>>16)+((y>>16)-(x>>16))*t)+','+Math.round(((x>>8)&255)+(((y>>8)&255)-((x>>8)&255))*t)+','+Math.round((x&255)+((y&255)-(x&255))*t)+')';
    }
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    var WL=[];
    function wire(x1,y1,x2,y2){WL.push([x1,y1,x2,y2]);}
    /* all the dark outlines first, then the copper, so the corners join up neatly */
    function flushWires(){
      var pass,k,w;
      ctx.lineCap='round';
      for(pass=0;pass<2;pass++){
        ctx.strokeStyle=pass?'#e8a84c':'#6b3a14';ctx.lineWidth=pass?6:10;
        for(k=0;k<WL.length;k++){w=WL[k];ctx.beginPath();ctx.moveTo(w[0],w[1]);ctx.lineTo(w[2],w[3]);ctx.stroke();}
      }
      WL=[];
    }
    function drawWires(xs){
      var n=st.n,i,last=xs[n-1],x;
      wire(BX,BT,BX,TY);wire(BX,BB,BX,BY);
      if(!st.par){
        wire(BX,BY,XR,BY);wire(XR,BY,XR,TY);
        x=BX;
        for(i=0;i<n;i++){wire(x,TY,xs[i]-BR,TY);x=xs[i]+BR;}
        wire(x,TY,XR,TY);
      }else{
        wire(BX,BY,last,BY);wire(BX,TY,last,TY);
        for(i=0;i<n;i++){wire(xs[i],BY,xs[i],MY+BR);wire(xs[i],MY-BR,xs[i],TY);}
      }
      flushWires();
      if(st.par)for(i=0;i<n;i++){circ(xs[i],TY,6.5,'#e8a84c','#6b3a14',2.5);circ(xs[i],BY,6.5,'#e8a84c','#6b3a14',2.5);}
    }
    function drawBattery(){
      rr2(BX-26,BT,52,BB-BT,9);ctx.fillStyle='#2f5d8a';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      rr2(BX-26,BT,52,14,6);ctx.fillStyle='#ffd166';ctx.fill();
      txt('+',BX,BT+27,20,'#ffd166','center');
      txt(VB+' V',BX,BT+51,20,'#ffffff','center');
      txt('−',BX,BT+72,20,'#bfe0f5','center');
    }
    /* one bulb: a glass ball with a glowing thread inside. g is how brightly it glows, from 0 to 1 */
    function drawBulb(x,y,g,rot){
      var R,gr;
      if(g>0){
        R=22+38*g;gr=ctx.createRadialGradient(x,y,6,x,y,R);
        gr.addColorStop(0,'rgba(255,230,120,'+(.1+.6*g)+')');gr.addColorStop(1,'rgba(255,230,120,0)');
        ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();
      }
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      circ(0,0,BR,g>0?mix('#c9cfae','#fff39a',Math.pow(g,.6)):'rgba(190,200,215,.92)',g>0?'#fff7c8':'#e8eef6',3);
      ctx.strokeStyle=g>0?mix('#c98a3a','#ff8a1c',g):'#6b7480';ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(-BR+2,0);ctx.lineTo(-9,0);ctx.lineTo(-5,-7);ctx.lineTo(0,6);ctx.lineTo(5,-7);ctx.lineTo(9,0);ctx.lineTo(BR-2,0);ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,BR-5,3.6,4.5);ctx.stroke();
      ctx.restore();
    }
    function drawBulbs(c,xs){
      var i,s,p,pulse,rot=st.par?Math.PI/2:0;
      for(i=0;i<c.n;i++){
        s=sock(i,xs);
        if(st.par){circ(s.x,s.y-BR,5,'#caa04a','#7a5a1a',2);circ(s.x,s.y+BR,5,'#caa04a','#7a5a1a',2);}
        else{circ(s.x-BR,s.y,5,'#caa04a','#7a5a1a',2);circ(s.x+BR,s.y,5,'#caa04a','#7a5a1a',2);}
      }
      for(i=0;i<c.n;i++){
        p=bpos(i,xs);
        drawBulb(p.x,p.y,c.V[i]/VB,rot+st.lift[i]*.7);
        if(!st.runs&&!c.any&&i===st.pick){pulse=BR+9+Math.sin(st.clock*5)*2;circ(p.x,p.y,pulse,null,'rgba(255,255,255,.75)',3);}
      }
    }
    function drawDots(c,xs){
      var L=segs(c),k,sg,len,s,p,ph,j,skip,hid=[];
      for(j=0;j<c.n;j++)if(c.out[j])hid.push(sock(j,xs));
      for(k=0;k<L.length;k++){
        sg=L[k];len=plen(sg.pts);ph=st.ph[sg.k]||0;
        ctx.globalAlpha=sg.I>0?1:.35;
        for(s=ph;s<=len;s+=SP){
          p=pointAt(sg.pts,s);skip=false;
          for(j=0;j<hid.length;j++)if(Math.hypot(p[0]-hid[j].x,p[1]-hid[j].y)<BR+4)skip=true;
          if(!skip)circ(p[0],p[1],4.5,'#7fe3ff','#17395c',1.5);
        }
      }
      ctx.globalAlpha=1;
    }
    /* the "show the idea" numbers: volts and amps for every bulb that is still screwed in */
    function drawNumbers(c,xs){
      var i,s;
      for(i=0;i<c.n;i++){
        if(c.out[i])continue;
        s=sock(i,xs);
        if(!st.par){
          chip(fm(c.V[i])+' V',s.x,s.y+38,'center','#fff0c2','#7a4a12',17);
          chip(fm(c.I[i])+' A',s.x,s.y+65,'center','#d9ecfb','#17539a',17);
        }else{
          chip(fm(c.V[i])+' V',s.x,s.y-36,'center','#fff0c2','#7a4a12',17);
          chip(fm(c.I[i])+' A',s.x,s.y+44,'center','#d9ecfb','#17539a',17);
        }
      }
    }
    function glowWord(v){return v<=0?'Off':(v<2?'Very dim':(v<3?'Dimmer':(v<6?'Dim':'Bright')));}
    function statusText(c){
      if(c.any)return c.lit===0?'All dark!':c.lit+' still glow!';
      if(party(c)&&st.cel>0)return 'PARTY TIME!';
      return st.runs?'All screwed in':'Press UNSCREW!';
    }
    function captionText(c){
      if(c.any){
        if(!st.par)return c.n===1?'The only bulb is out':'A gap! No path round the loop';
        return c.lit===0?'Every bulb is out':'Only that path has a gap';
      }
      if(!st.runs)return 'Tap a bulb or press UNSCREW';
      if(c.n===1)return 'Press Bulbs + to add more';
      return st.par?'Each bulb has its own path':'More bulbs in a row: dimmer';
    }
    function drawBackdrop(c){
      var g=ctx.createLinearGradient(0,0,0,268),i,k,a,x,y;
      g.addColorStop(0,'#1d2350');g.addColorStop(1,'#9a5a86');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,268);
      for(i=0;i<STARS.length;i++){a=.5+.4*Math.sin(st.clock*2+i);ctx.globalAlpha=a;circ(STARS[i][0],STARS[i][1],2,'#fff6dc');}
      ctx.globalAlpha=1;
      ctx.fillStyle='#7d4c3a';ctx.fillRect(0,268,520,72);ctx.fillStyle='#6a3f30';ctx.fillRect(0,268,520,5);
      rr2(22,64,476,198,16);ctx.fillStyle='rgba(15,15,45,.38)';ctx.fill();
      if(party(c)&&st.partyT>.5){
        for(k=0;k<16;k++){
          x=(k*53+20)%500+10;y=60+((st.clock*55+k*37)%200);
          ctx.fillStyle=CONF[k%5];ctx.fillRect(x,y,7,10);
        }
      }
    }

    api.onDraw(function(){
      var c=calc(),xs=xsOf(st.n),s,face,bounce,hi,i;
      drawBackdrop(c);
      drawWires(xs);
      drawBattery();
      if(st.chose){i=bpos(st.pick,xs);ctx.globalAlpha=.75;circ(i.x,i.y,BR+9,null,'#ffc83d',4);ctx.globalAlpha=1;}
      drawBulbs(c,xs);
      drawDots(c,xs);
      if(st.show)drawNumbers(c,xs);
      /* Sami and Biscuit watch the lights */
      if(c.any&&c.lit===0)face='worry';
      else if(party(c)&&st.partyT>.5)face='cheer';
      else if(c.any)face='wow';
      else if(!st.par&&c.n>=3)face='think';
      else face='happy';
      bounce=(st.cel>0)?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('sami',face);if(s)ctx.drawImage(s,6,268-bounce,42,70);
      s=spr('biscuit',face);if(s)ctx.drawImage(s,472,292-bounce,44,44);
      /* the top bar */
      chip(st.par?'Own paths: '+c.n+(c.n===1?' bulb':' bulbs'):'One loop: '+c.n+(c.n===1?' bulb':' bulbs'),6,30,'left',CREAM,INK,20);
      chip(statusText(c),514,30,'right',c.any?'#ffe3c9':CREAM,c.any?'#7a3a10':INK,20);
      /* the numbers row, then the caption */
      hi=0;for(i=0;i<c.n;i++)hi=Math.max(hi,c.V[i]);
      if(st.show){
        chip('Each bulb: '+fm(hi)+' V',58,296,'left','#fff0c2','#7a4a12',18);
        chip('Battery gives: '+fm(c.tot)+' A',462,296,'right','#d9ecfb','#17539a',18);
      }else{
        chip('Glow: '+glowWord(hi),58,296,'left',CREAM,INK,18);
        chip('Lit: '+c.lit+' of '+c.n,462,296,'right',CREAM,INK,18);
      }
      chip(captionText(c),260,328,'center','rgba(255,236,196,.95)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug',sami:''},say:function(E){
      var p=E.pred;
      var head=p==='same'?'You guessed <b>both glow as before</b>, and you were right!':(p==='dark'?'You guessed <b>both go dark</b>. That was the old string, but not this one!':'You guessed <b>both get brighter</b>. Not this time!');
      var L=E.last||{};
      return head+(L.sawPath?' In the toy, each of three bulbs had its own path to the '+VB+' V battery. One was unscrewed, and the other two kept glowing at '+VB+' V each, just as before.':' On my test board, each of three bulbs had its own path to the '+VB+' V battery. One was unscrewed, and the other two kept glowing at '+VB+' V each. Try it in the toy too!');}},
    {who:'zara',face:'think',holds:{zara:'mug',sami:''},say:function(E){
      var L=E.last||{};
      var saw=L.sawLoop?'You saw it in the toy! ':'';
      return 'Sami’s string was in {{series}}: one bulb after another in a single loop. '+saw+'Take one bulb out and the loop has a gap. The charges cannot go round anywhere, so ALL the bulbs go dark, even those next to the battery.';}},
    {who:'noor',face:'smug',holds:{sami:''},say:'I read about this! In one loop, the same {{current}} goes through every bulb: in the toy, '+fm(IS3)+' A for all three. The first bulb does not use it up. Bulbs take energy from the moving charges, not the charges themselves.'},
    {who:'zara',face:'cheer',holds:{zara:'mug',sami:''},say:function(E){
      var L=E.last||{};
      return (L.sawDim?'You saw it get dimmer! ':'And the dim glow? ')+'The battery’s push, its {{voltage}}, is shared out between the bulbs in the loop. The toy’s battery is '+VB+' {{volt|volts}}. One bulb gets '+VB+' V. Three get '+fm(VS3)+' V each. Four get '+fm(VS4)+' V each. More bulbs, dimmer bulbs!';}},
    {who:'zara',face:'happy',holds:{zara:'mug',sami:''},say:function(E){
      var L=E.last||{};
      var tail=L.sawPath?'You saw it: break one branch, and the rest keep going.':'Break one branch, and the rest keep going.';
      return 'Now {{parallel}}! Each bulb sits on its own {{branch}}: a separate path joined straight to the battery. Each branch gets the full '+VB+' V, so each bulb glows as bright as it would alone. '+tail;}},
    {who:'zara',face:'smug',holds:{zara:'mug',sami:''},say:'The current splits where the wires meet (a junction). In the toy, each branch takes '+A1+' A: '+VB+' V pushing through a '+RB+' {{ohm}} bulb. Three branches need '+A1+' + '+A1+' + '+A1+' = <b>'+TP3+' A</b> from the battery. The branches add up.'},
    {who:'tariq',face:'happy',holds:{sami:''},say:'That is how I wire every house in this lane, Sami. Each room gets its own branch. One bad bulb never puts out the whole house.'},
    {who:'sami',face:'wow',holds:{sami:''},say:'So THAT is why at home I can switch off the hall light and the kitchen light stays on! Every lamp has its own branch! Khala, our whole house is a giant parallel circuit!'},
    {who:'zara',face:'cheer',holds:{zara:'mug',sami:''},say:'Yes! House lights are in parallel. Mains, the power from wall sockets, is far stronger than a battery: never touch sockets or bare wires! The toy uses easy numbers and 4 bulbs at most. The real party string has 10 tiny bulbs.'},
    {who:'tariq',face:'think',holds:{sami:''},say:'Zara is right. Sockets and bare wires are grown-up work. I trained for years before I touched mains. A battery string is the safe way to learn.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why do ALL the bulbs go out when I take out just ONE?',a:'Picture a ring of tube packed full of marbles. Push one marble and the whole ring moves round. Now block the tube with a cork. No marble can go round, because each marble is pushed along by its neighbour. A wire loop is packed with tiny {{electron|electrons}} all the way round. A gap anywhere stops all of them together, even the ones next to the battery, so every bulb goes dark.'},
    {q:'But why does the string get dimmer when there are more bulbs?',a:'Each bulb makes it harder for charges to get through, so more bulbs in the loop means less current. In the toy each bulb is '+RB+' ohms. Three in a row make '+RB+' + '+RB+' + '+RB+' = '+(3*RB)+' ohms. So the current is '+VB+' ÷ '+(3*RB)+' = '+IS3+' A. The push is shared out too: '+VB+' V between 3 bulbs is '+VS3+' V each. Four bulbs: '+IS4+' A and '+VS4+' V each. Less current and less push, so a dimmer glow.'},
    {q:'How do the lights in a house work? Are they in parallel too?',a:'Yes. Every lamp has its own branch. You can switch one off and the rest stay on, and each lamp gets the full push of the mains. Mains is the power that comes from the wall sockets. It is much stronger than our little battery, and it can hurt people badly. So never poke anything into a socket, and never touch bare wires. Leave sockets and wires to a grown-up.'},
    {q:'If every branch takes '+A1+' A and the battery gives '+TP3+' A, is some current used up on the way?',a:'No! Think of a river that splits into three streams round an island, then joins up again. The same amount of water goes in as comes out. Here '+TP3+' A splits into '+A1+' A + '+A1+' A + '+A1+' A. The three streams then join up again to make '+TP3+' A. Current is not used up. The bulbs turn the battery’s energy into light and heat. More branches means more current from the battery, so it runs flat sooner.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'order',c:'sr-parallel',uses:['branch'],q:'Each bulb sits on its own branch. Sami unscrews one bulb. Put what happens in order.',
      items:['Sami unscrews one bulb','Only that branch has a gap','The other branches are still complete paths','The other bulbs keep glowing'],
      why:'Each branch is a complete path of its own. Unscrew one bulb and only that branch has a gap. The other branches still join the battery, so their bulbs keep glowing. In the toy, the other bulbs stayed at '+VB+' V each.'},
    {type:'fill',c:'sr-series',uses:['series'],q:'Bulbs joined one after another in a single loop are wired in ___.',
      bank:['series','parallel','branch'],a:'series',
      why:'In series, the bulbs are one after another in a single loop. In parallel, each bulb has a branch of its own. Sami’s party string was in series, so one missing bulb put all ten out.'},
    {type:'teach',c:'sr-parallel',uses:['branch'],q:'(Biscuit asks: “Mrrow? Sami switched OFF the hall light, but the kitchen light stayed on. How can that be?”) What do you teach her?',
      opts:[{t:'All the lamps sit one after another in one loop',m:'sr-house-series'},{t:'The kitchen lamp gets the hall lamp’s spare current',m:'sr-others-brighter'},'Each lamp has its own branch, so they work alone'],a:2,
      why:'In a house every lamp is on its own branch of a parallel circuit. Switching one off, or one bulb breaking, only breaks that branch. The other lamps keep the full push of the mains. They do not go out, and they do not get brighter.'},
    {c:'sr-series',uses:['series'],q:'Zara has 3 bulbs in a series circuit. She adds a 4th bulb to the same loop. What happens to the bulbs that were already there?',
      opts:['They all get dimmer, as the push is shared out',{t:'They stay just as bright as they were',m:'sr-more-same'},{t:'Only the last bulbs get dimmer, as current is used up',m:'sr-used-up'}],a:0,
      why:'In one loop the battery’s push is shared between all the bulbs. In the toy, three bulbs got '+fm(VS3)+' V each, but four bulbs got only '+fm(VS4)+' V each. EVERY bulb gets dimmer. The current is the same everywhere in the loop, so no bulb uses it up first.'},
    {type:'num',c:'sr-parallel',uses:['branch'],q:'Mr Gurgle’s nest has three lamps on three branches. Each branch takes 0.5 amps. How many amps does the battery give out altogether?',
      a:1.5,unit:'amps',min:0,max:3,step:.5,wrong:{'0.5':'sr-split-same'},
      why:'The branches add up: 0.5 + 0.5 + 0.5 = 1.5 A. The battery must supply every branch at once. In the toy, each branch had '+VB+' V across a '+RB+' ohm bulb, which is '+A1+' A. Three branches took '+TP3+' A from the battery.'},
    {c:'sr-series',q:'Sami unscrews the LAST bulb in a string joined in one loop, the bulb furthest from the battery. What happens to the bulbs next to the battery?',
      opts:[{t:'They stay lit, as the charges reach them first',m:'sr-before-gap'},'They go dark too, because the whole loop is broken',{t:'They glow brighter, as there is one bulb fewer',m:'sr-others-brighter'}],a:1,
      why:'The loop is one circle full of charges. A gap anywhere stops all of them together, so every bulb is dark, even those near the battery. Taking a bulb out does not make the others brighter. In the toy, unscrewing any one bulb put all the others out.'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {type:'num',c:'sr-series',q:'A 12 volt battery is joined to 3 matching bulbs in one single loop. How many volts does each bulb get?',a:4,unit:'volts',min:0,max:24,step:1,wrong:{'12':'sr-more-same'},why:'In series the battery’s push is shared between the bulbs: 12 ÷ 3 = 4 volts each.'},
    {c:'sr-series',q:'Two bulbs are in one loop. The wire between them comes loose. Which bulbs light now?',opts:[{t:'Only the bulb before the gap',m:'sr-before-gap'},'Neither: the loop is broken','Both, but more dimly than before'],a:1,why:'A series circuit is one loop. A gap anywhere stops the current in every bulb.'},
    {type:'num',c:'sr-parallel',q:'A battery gives 6 amps altogether to three matching bulbs, each on its own branch. How many amps go through each branch?',a:2,unit:'amps',min:0,max:12,step:1,why:'The branches add up to the total. Three matching branches share it: 2 + 2 + 2 = 6 amps.'},
    {c:'sr-parallel',q:'A 9 volt battery has two bulbs, each on its own branch. How big is the push on each bulb?',opts:['The full 9 volts',{t:'Half each: 4.5 volts',m:'sr-parallel-dim'},'Twice as much: 18 volts'],a:0,why:'Each branch is joined straight to the battery, so each bulb gets the full 9 volts.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'sr-parallel',uses:['parallel'],q:'A school hall has six lamps, all wired in parallel. One bulb burns out. What happens to the other five lamps?',
      opts:[{t:'All six lamps go out, because one bulb broke',m:'sr-one-breaks'},'The other five stay on, and stay just as bright',{t:'The other five get brighter, taking its share',m:'sr-others-brighter'}],a:1,
      why:'Each lamp in a parallel circuit has its own branch, so one broken bulb only breaks its own branch. The other five keep the full push and stay as bright as before. They do not get brighter, and they do not go out.'},
    {type:'fill',c:'sr-parallel',uses:['branch'],q:'In a parallel circuit, each bulb sits on its own path to the battery. That path is called a ___.',
      bank:['loop','switch','branch'],a:'branch',
      why:'A branch is one separate path in a parallel circuit. The current splits where the wires meet, goes along each branch, and joins up again. A single path round and round is a loop, like the one in a series circuit.'},
    {c:'sr-parallel',q:'Four lamps hang on four branches, all glowing. Zara adds a fifth lamp on a fifth branch. What happens to the first four lamps?',
      opts:[{t:'They all get dimmer, as the battery is shared',m:'sr-parallel-dim'},{t:'The last lamps get dimmer, the first stays bright',m:'sr-used-up'},'They stay just as bright as they were before'],a:2,
      why:'Each branch is joined straight to the battery, so every lamp keeps the full push and stays as bright. The battery just has to give more current in total, so it runs flat sooner. In the toy, going from 3 to 4 bulbs changed the battery from '+TP3+' A to '+TP4+' A. But every bulb stayed at '+VB+' V.'},
    {type:'num',c:'sr-series',q:'A current meter reads 2 amps just before the first of three lamps in one single loop. What does it read just after the last lamp?',
      a:2,unit:'amps',min:0,max:4,step:1,wrong:{'0':'sr-used-up','1':'sr-used-up'},
      why:'In a single loop the same current goes through every part, so the meter reads 2 amps everywhere. The bulbs change some of the battery’s energy into light and heat. They do not use up the current.'}
  ],

  gadget:{id:'fairylights',name:'Fairy Lights',line:'Khala Zara hangs a short string of lights over the workshop door. “Three bulbs, each on its own branch. Unscrew one and the others still glow. You may unscrew exactly ONE, Sami. Gently. And then you screw it back.”'},

  /* the end of the serial, and a cliffhanger: leads into the next serial of this world, "The Case of the Windy Lights" (Motors and Dynamos) */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug',sami:''},say:'Party saved! I put the ten lights on their own branches. Now they glow bright, and one loose bulb cannot spoil the fun. The guests ate every samosa, and Mr Gurgle guarded the last one. Case closed! Chai for people, fish for Biscuit.'},
      {who:'narrator',scene:'garage',say:'Later that night, in Uncle Tariq’s garage, Noor found the little motor from an old toy fan. She clipped a battery to it. ZZZZZ! The blades spun round and blew on Biscuit’s whiskers. Biscuit gave her a very long look.'},
      {who:'narrator',say:'Then Noor took the battery off and clipped a tiny bulb to the motor’s wires. She spun the blades by hand, fast. The bulb flickered! Once. Twice. Noor’s mouth fell open.'},
      {who:'noor',face:'wow',say:'Khala! Khala! I did not connect any battery, and the little bulb lit up! The fan is making electricity!'}
    ],
    teaser:'Is the fan making electricity?'
  }
});
})();
