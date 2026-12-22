/* Physics Lab: World 1 part 2, chapter 8 of 10, "The Great Roof Crash" (momentum, collisions, and the total staying the same).
   Serial: "The Case of the Ticking Crate". World 1 "Move, Push & Power", room 1.6.
   Story first, then the toy, then the words. The crate itself is never opened here: the last beat is the first TICK from inside it. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'momentum',w:'momentum',say:'mo-MEN-tum',room:'1.6',mean:'The “whoosh” a moving thing carries. You find it by multiplying its mass by its velocity. A heavy slow thing can have the same momentum as a light fast thing. A thing that is not moving has none.',ex:'The slow, heavy lorry and the fast little ball can have the same momentum.',root:'From the Latin “momentum”, which means “movement” or “moving power”. Think of the power hiding inside a moving thing.',ur:'معیارِ حرکت',formal:'Momentum is mass multiplied by velocity: p = m × v. Its unit is kg m/s. It has a direction, the same as the velocity. In a collision where no outside force acts, the total momentum before equals the total momentum after (it is conserved). A thing that is not moving has zero momentum.'});
PL.word({id:'collision',w:'collision',say:'kuh-LIZH-un',room:'1.6',mean:'A crash: two things hit each other. For a short moment they push on each other, and then they move on.',ex:'The collision between the trolley and the garden cart made a loud BANG.',root:'From the Latin “collidere”: “col” means together and “laedere” means to strike. Things that strike together.',ur:'تصادم',formal:'A collision happens when two objects meet and exert forces on each other for a short time. If no outside force acts, the total momentum of the two objects is the same before and after. In this chapter the two objects hook together and move off as one.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'mo-momentum',name:'Momentum: mass times velocity',world:'mfe',room:'1.6',
  sum:'Momentum is mass × velocity, in kg m/s. Heavy and slow can match light and fast: 3 kg at 2 m/s and 2 kg at 3 m/s both have 6. A parked trolley has zero momentum, however heavy it is. Momentum has a direction: the way the thing moves.',
  dinner:'Which is harder to stop: a bicycle going fast, or a bus rolling very slowly? What two things decide it? (The mass and the velocity. Momentum is mass × velocity.)',
  home:'Roll a marble and a tennis ball at the same speed along a smooth floor into a plastic cup. Which one pushes the cup further? Now roll the marble much faster. Can the marble push the cup as far as the heavy ball did? Never throw hard things at people.'});
NEXT.concept({id:'mo-conserve',name:'A crash shares out momentum, and none is lost',world:'mfe',room:'1.6',
  sum:'With no outside push (an ideal smooth track), the total momentum after a collision equals the total before: it is shared out, never used up. Two hooked trolleys roll on at total momentum ÷ total mass. Opposite momenta cancel. A spring between two parked trolleys gives them equal and opposite momentum, so the total stays 0.',
  dinner:'A trolley hits a parked trolley, they hook together and roll away slower. Where did the speed go, and what stayed the same? (The same momentum now moves more mass, so the speed is smaller. The total momentum stays the same.)',
  home:'Put a small ball of sticky tack on the front of a toy car. Roll it into a parked toy car so they stick together. Does the pair roll slower or faster than the first car did alone? Try a heavy car hitting a light one, then a light car hitting a heavy one, and compare.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'mo-mass-only',c:'mo-momentum',
  kid:'Lots of people think the heavier thing always has the bigger momentum. But momentum is mass × velocity, so the speed counts too. In the toy, a 3 kg trolley at 2 m/s and a 2 kg trolley at 3 m/s both had a momentum of 6.',
  parent:'Your child may think momentum depends only on how heavy a thing is, and forget the speed.',
  talk:'Ask: “A heavy lorry is parked. A light ball flies past. Which one has more momentum? What is the lorry’s velocity?”'});
NEXT.misc({id:'mo-speed-only',c:'mo-momentum',
  kid:'Lots of people think the faster thing always has the bigger momentum. But momentum is mass × velocity, so the mass counts too. In the toy, the 2 kg trolley at 3 m/s and the 3 kg trolley at 2 m/s matched at 6, though one was faster.',
  parent:'Your child may think momentum is just speed, and forget the mass.',
  talk:'Ask: “A fast mosquito and a slow elephant. Which one would you rather stand in front of? What does that tell us about mass and speed together?”'});
NEXT.misc({id:'mo-still-has',c:'mo-momentum',
  kid:'Lots of people think a big heavy thing has lots of momentum even when it is parked. But a thing that is not moving has velocity 0, so its momentum is mass × 0 = 0. In the toy, the parked blue trolley had a momentum of 0 before the crash.',
  parent:'Your child may think a heavy thing has momentum just because it is heavy, even when it is not moving.',
  talk:'Ask: “A parked bus is very heavy. What is its velocity? So what is mass × velocity?”'});
NEXT.misc({id:'mo-speed-kept',c:'mo-conserve',
  kid:'Lots of people think the moving trolley keeps its old speed after the crash, or that the speeds just add up. But the hooked pair has more kilograms to move, so it goes slower. In the toy, 2 kg at 3 m/s hit a parked 1 kg and the pair rolled on at 2 m/s, not 3.',
  parent:'Your child may think the speed stays the same after two things hook together, instead of being shared over more mass.',
  talk:'Ask: “You push a shopping trolley. Then a friend jumps in and you push just as hard at first. Does it keep the same speed?”'});
NEXT.misc({id:'mo-split-speed',c:'mo-conserve',
  kid:'Lots of people think the speed is just shared equally, so it always halves. That is true only when the parked trolley has the same mass as the moving one. In the toy, 2 kg at 3 m/s hit a parked 1 kg and the pair rolled on at 2 m/s, not 1.5.',
  parent:'Your child may think the speed is always halved when two things join, instead of using the masses.',
  talk:'Ask: “A big lorry hits a parked scooter and they hook together. Would they roll at half the lorry’s speed? How much does the little scooter change?”'});
NEXT.misc({id:'mo-used-up',c:'mo-conserve',
  kid:'Lots of people think a crash uses up momentum. But the total momentum after a collision is the same as before. It is shared out, not lost. In the toy, the total momentum was 6 before the crash and 6 after.',
  parent:'Your child may think momentum disappears in a crash, instead of being conserved.',
  talk:'Ask: “The total before was 6. If the crash used some up, what would the After bar look like? Does it?”'});
NEXT.misc({id:'mo-forget-divide',c:'mo-conserve',
  kid:'Lots of people stop at the total momentum and call it the speed. But momentum is in kg m/s, and the speed is what you get when you divide by the mass of BOTH trolleys. In the toy, a total of 6 shared by 3 kg gave 6 ÷ 3 = 2 m/s.',
  parent:'Your child may give the total momentum as the speed, or divide by the mass of only one trolley.',
  talk:'Ask: “The total momentum is 6. Who has to carry it after the crash? So what do we divide by?” (Both trolleys together.)'});
NEXT.misc({id:'mo-spring-speed',c:'mo-conserve',
  kid:'Lots of people think a spring pushes both trolleys away at the same speed. But the spring gives both the same momentum, in opposite directions, so the lighter one has to go faster. In the toy, the 2 kg trolley flew left at 3 m/s and the 1 kg trolley flew right at 6 m/s.',
  parent:'Your child may think two things pushed apart move at the same speed, whatever their masses.',
  talk:'Ask: “Two skaters push off each other: one is a little girl, one is a big man. Who will slide away faster?”'});
NEXT.misc({id:'mo-dir-ignore',c:'mo-conserve',
  kid:'Lots of people add two momenta together even when they point in opposite directions. But momentum has a direction, like velocity, so opposite momenta work against each other, like a tug of war. In the toy, 6 to the right and 6 to the left made a total of 0.',
  parent:'Your child may add momenta without thinking about direction, instead of cancelling opposite ones.',
  talk:'Ask: “Two teams pull a rope with the same strength in opposite directions. What is the total pull? Is momentum the same kind of thing?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   Red trolley (mass 1, 2 or 3 kg, speed 1 to 4 m/s, rolling to the RIGHT). Blue trolley (mass 1, 2 or 3 kg, speed 0 to 4 m/s, rolling to the LEFT; 0 = parked).
   A "crash" hooks them together. The joined velocity = (red mass x red speed - blue mass x blue speed) / (red mass + blue mass). Right is positive.
   The "whoosh" on screen is momentum, mass x speed (Sami's word in the story; the reveal gives it its real name). The spring gives each trolley a momentum of 6 (kg m/s) in opposite directions, so each speed = 6 / its mass.
   The toy is an ideal: a perfectly smooth track with no rubbing and no air drag, so nothing outside the two trolleys pushes them. The story says so. */
var PSP=6;
function jv(m1,a,m2,b){return (m1*a-m2*b)/(m1+m2);}
function r2(x){return Math.round(x*100)/100;}
function fm(x){return String(r2(x));}
var J_DEF=fm(jv(2,3,1,0)),J_HEAVY=fm(jv(3,4,1,0)),J_HEAD=fm(jv(3,2,2,3)),V_SR=fm(PSP/2),V_SB=fm(PSP/1);   /* 2, 3, 0, 3 and 6 */

/* tiny pictures for the prediction buttons: two hooked trolleys, a speed arrow and the number */
function trIcon(label,len,col){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  s+='<path d="M14 24 H'+(14+len)+'" stroke="'+col+'" stroke-width="6" stroke-linecap="round"/><path d="M'+(14+len+10)+' 24 L'+(14+len-2)+' 14 L'+(14+len-2)+' 34Z" fill="'+col+'"/>';
  s+='<rect x="10" y="44" width="38" height="18" rx="4" fill="#d0502a"/><rect x="52" y="44" width="38" height="18" rx="4" fill="#2a7fd0"/><rect x="46" y="50" width="8" height="6" rx="2" fill="#f2c14e"/>';
  s+='<circle cx="22" cy="66" r="6" fill="#2b1d16"/><circle cx="38" cy="66" r="6" fill="#2b1d16"/><circle cx="62" cy="66" r="6" fill="#2b1d16"/><circle cx="78" cy="66" r="6" fill="#2b1d16"/>';
  s+='<rect x="12" y="76" width="76" height="20" rx="10" fill="#fff6dc" stroke="#b89868" stroke-width="2"/>';
  s+='<text x="50" y="91" text-anchor="middle" font-size="15" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'momentum-crash',title:'The Great Roof Crash',world:'mfe',serial:'The Case of the Ticking Crate',room:'1.6',
  concepts:['mo-momentum','mo-conserve'],
  words:['momentum','collision'],

  /* 1. the story hook: picks up right after the crash at the bottom of the ramp. A problem, not a lesson. */
  hook:[
    {who:'narrator',say:'The hooked pair rolled slower and slower, and stopped by the washing line with one last small creak. Biscuit watched from the charpai. “Mrrow.” (Translation: “I was never near the track.”)'},
    {who:'zara',face:'worry',say:'The crate! Let me look. No cracks. The seal is fine. The label is fine. Phew, a bump and not a break. Sami, are YOU all right? Good. Now I may be a little cross.'},
    {who:'sami',face:'worry',say:'Sorry, Khala! Next time I hold it with BOTH hands. My nose can itch till Friday if it wants.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Good plan. And nobody stands in front of a rolling trolley, ever. It does not care how cute you are.'},
    {who:'noor',face:'think',say:'It sped up all the way down the ramp, like the spanner did. Then BANG, and after the crash the two rolled on so SLOWLY. Where did all the speed go?'},
    {who:'sami',face:'wow',say:'And the garden cart was PARKED! It was not moving at all. Now it rolls! The trolley must have given it some of its... its... WHOOSH! Who has the whoosh now?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Whoosh. I like it. A good detective measures first, and a real crash is too risky. So here is a safe copy: two toy trolleys on a perfectly smooth track. Real wheels rub a little, but these do not.'},
    {who:'sami',face:'think',say:'Red carries 2 boxes and rolls at 3 metres per second. Blue is the garden cart, parked, with 1 flowerpot. Each box or pot has a {{mass}} of 1 kg (the empty trolleys count as nothing). They hook together. How fast now?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'In the toy, a <b>2 kg</b> trolley rolls at <b>3 m/s</b> on a smooth track and hits a <b>parked 1 kg</b> trolley. The two hook together. How fast does the hooked pair roll afterwards?',
    c:'mo-conserve',truth:'two',
    opts:[
      {k:'half',label:'1.5 m/s',icon:trIcon('1.5 m/s',16,'#9a4a0a'),m:'mo-split-speed'},
      {k:'two',label:'2 m/s',icon:trIcon('2 m/s',28,'#2e6b2e')},
      {k:'three',label:'3 m/s',icon:trIcon('3 m/s',44,'#a02a1c'),m:'mo-speed-kept'}
    ]
  },
  toyTip:'Press CRASH! and compare the Before and After bars. Then change the trolleys, try SPRING PUSH, and play the Goal game.',

  /* 3. the toy: two trolleys on a smooth track (no friction), crash and hook together, or a spring that pushes them apart.
     Red: 1, 2 or 3 kg, speed 1 to 4 m/s to the right. Blue: 1, 2 or 3 kg, speed 0 to 4 m/s to the left (0 = parked). Each kilogram is one box or one flowerpot.
     CRASH: they meet 1.8 s after GO, hook together (a short freeze with CRASH!), then roll on at the joined velocity for 1.6 s and the film stops.
       joined velocity = (red mass x red speed - blue mass x blue speed) / (red mass + blue mass). Right is positive, so a negative answer means they roll to the LEFT.
       The Before bar shows the red momentum (to the right) and the blue momentum (to the left). The After bar is one bar with the same total, split between the trolleys by their masses.
       Some combinations do not divide exactly (for example 5 / 3). The speed is then shown rounded to 2 places and labelled "about". The totals are always exact whole numbers.
     SPRING: both trolleys start parked, hooked with a squeezed spring between them. The spring pushes: each trolley gets a momentum of 6 in opposite directions,
       so red flies LEFT at 6 / (red mass) and blue flies RIGHT at 6 / (blue mass). The total is 0 before and after. The speed steppers do nothing in spring mode.
     Distances and times are for show: 24 pixels for every m/s each second, and the film stops after a short time. */
  toy:function(api){
    var st=api.state;
    var VS=24,TR=1.8,TH=.45,TA=1.6,TS=.9,TF=1.1,W=64,XC=262,SPX=10,SPG=PSP;
    var ZX=262,K=14.5,BY1=34,BY2=68,BH=26,TRY=224,WHY=250;
    var GOALS=[3,1.5,0,-1,1,2];
    var INK='#17395c',CREAM='rgba(255,253,246,.96)',CR='#d0502a',CB='#2a7fd0',GR='#2e8a4f';
    var elA,elB,i;
    ['happy','cheer','wow','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.m1=2;st.a=3;st.m2=1;st.b=0;st.mode='idle';st.kind='crash';st.t=0;st.res=null;st.said=false;
    st.show=false;st.goalOn=false;st.goal=0;st.gi=-1;st.wins=0;st.gwon=false;st.gT=0;st.cel=0;st.clock=0;
    st.runs=0;st.sigs={};st.nsig=0;st.last=null;st.sawHead=false;st.sawSpring=false;

    function ex(v){return Math.abs(v*100-Math.round(v*100))<1e-9;}
    function plan(){var P=st.m1*st.a-st.m2*st.b,T=st.m1+st.m2;return {kind:'crash',m1:st.m1,a:st.a,m2:st.m2,b:st.b,P:P,T:T,v:P/T};}
    function splan(){return {kind:'spring',m1:st.m1,m2:st.m2,vr:SPG/st.m1,vb:SPG/st.m2,P:0};}
    function lay(){return {xr:XC-W-st.a*VS*TR,xb:XC+st.b*VS*TR};}
    var L0=lay();st.xr=L0.xr;st.xb=L0.xb;st.L0=L0;
    function dim(on){[elA,elB].forEach(function(e){if(e&&e.style)e.style.opacity=on?'.35':'1';});}
    function toIdle(){st.mode='idle';st.kind='crash';st.t=0;st.said=false;st.res=null;dim(false);}
    api.cleanup=function(){toIdle();};
    function changed(){toIdle();SFX.pop();}
    function start(){
      st.L0=lay();st.xr=st.L0.xr;st.xb=st.L0.xb;st.kind='crash';st.res=plan();st.mode='run';st.t=0;st.said=false;dim(false);SFX.whoosh();
    }
    function startSpring(){
      st.kind='spring';st.res=splan();st.mode='spring0';st.t=0;st.said=false;dim(true);SFX.swish();
    }
    function goalText(g){return g===0?'stop completely':(g>0?'roll RIGHT at '+fm(g)+' m/s':'roll LEFT at '+fm(-g)+' m/s');}
    function nextGoal(){st.gi=(st.gi+1)%GOALS.length;st.goal=GOALS[st.gi];st.gwon=false;st.gT=0;}
    function info(){var R=st.last||plan();return {kind:R.kind,m1:R.m1,a:R.a,m2:R.m2,b:R.b,P:R.P,T:R.T,v:R.v,vr:R.vr,vb:R.vb,n:st.runs,sawHead:st.sawHead,sawSpring:st.sawSpring,wins:st.wins};}

    function crashMsg(R){
      var s='Red '+R.m1+' × '+R.a+' = <b>'+(R.m1*R.a)+'</b>. ';
      s+=R.b>0?('Blue '+R.m2+' × '+R.b+' = <b>'+(R.m2*R.b)+'</b> the other way. '):'Blue is parked: <b>0</b>. ';
      if(R.P===0)return s+'They cancel: total <b>0</b>. So the pair stops completely!';
      return s+'Total <b>'+Math.abs(R.P)+'</b>'+(R.P<0?' to the left':'')+'. After: '+Math.abs(R.P)+' ÷ '+R.T+' kg '+(ex(R.v)?'=':'is about')+' <b>'+fm(Math.abs(R.v))+' m/s</b>'+(R.P<0?' to the left':'')+'. The total is the same!';
    }
    function springMsg(R){
      return 'Spring! Red '+R.m1+' × '+fm(R.vr)+' = <b>6</b> to the left. Blue '+R.m2+' × '+fm(R.vb)+' = <b>6</b> to the right. Total <b>0</b>, as before. '+(R.m1===R.m2?'Equal masses, equal speeds.':'The lighter one flies faster!');
    }
    function settle(){
      var R=st.res,sig=R.kind==='crash'?('c'+R.m1+R.a+R.m2+R.b):('s'+R.m1+R.m2),msg,won=false;
      st.runs++;st.last=R;
      if(!st.sigs[sig]){st.sigs[sig]=1;st.nsig++;}
      if(R.kind==='crash'&&R.b>0&&R.P===0)st.sawHead=true;
      if(R.kind==='spring')st.sawSpring=true;
      msg=R.kind==='crash'?crashMsg(R):springMsg(R);
      if(st.goalOn&&!st.gwon&&R.kind==='crash'&&Math.abs(R.v-st.goal)<1e-9){
        won=true;st.gwon=true;st.wins++;st.cel=2.2;st.gT=3;SFX.tada();
        msg='<b>Goal reached!</b> The pair '+(R.v===0?'stopped completely':'rolled '+(R.v<0?'LEFT':'RIGHT')+' at '+fm(Math.abs(R.v))+' m/s')+'. A new goal is coming.';
      }else{
        SFX.ding();
        if(st.goalOn&&!st.gwon)msg+=' Goal: '+goalText(st.goal)+'.';
      }
      if(st.nsig<2&&st.wins===0)msg+=' Now change a trolley, or press SPRING PUSH, and go again!';
      api.say(msg,'zara');
      if(st.nsig>=2||st.wins>0)api.ran(info());
    }

    api.stepper('Red mass (kg)',1,3,2,function(v){st.m1=v;changed();});
    elA=api.stepper('Red speed (m/s)',1,4,3,function(v){st.a=v;changed();});
    api.stepper('Blue mass (kg)',1,3,1,function(v){st.m2=v;changed();});
    elB=api.stepper('Blue speed (m/s)',0,4,0,function(v){st.b=v;changed();});
    api.button('💥 CRASH!',function(){start();},'go big');
    api.button('🌀 SPRING PUSH',function(){startSpring();});
    api.toggle('🔢 Show the sums',function(on){st.show=on;SFX.pop();});
    api.toggle('🎯 Goal game',function(on){
      st.goalOn=on;SFX.pop();
      if(on){nextGoal();api.say('Goal game! Choose the trolleys so the hooked pair will <b>'+goalText(st.goal)+'</b>. Then press CRASH!','zara');}
      else{st.gwon=false;st.gT=0;}
    });

    api.onTick(function(dt){
      var R=st.res,ease=Math.min(1,dt*9),off,tt;
      dt=Math.min(dt,.05);st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.gwon){st.gT-=dt;if(st.gT<=0&&st.goalOn)nextGoal();}
      if(st.mode==='idle'){
        var L=lay();st.xr+=(L.xr-st.xr)*ease;st.xb+=(L.xb-st.xb)*ease;
      }else if(st.mode==='run'){
        st.t+=dt;st.xr=st.L0.xr+R.a*VS*st.t;st.xb=st.L0.xb-R.b*VS*st.t;
        if(st.t>=TR){st.mode='hit';st.t=0;st.xr=XC-W;st.xb=XC;SFX.thud();}
      }else if(st.mode==='hit'){
        st.t+=dt;st.xr=XC-W;st.xb=XC;
        if(st.t>=TH){st.mode='after';st.t=0;}
      }else if(st.mode==='after'){
        st.t+=dt;tt=Math.min(st.t,TA);off=R.v*VS*tt;st.xr=XC-W+off;st.xb=XC+off;
        if(st.t>=TA){st.mode='done';settle();}
      }else if(st.mode==='spring0'){
        st.t+=dt;st.xr+=(XC-W-SPX-st.xr)*ease;st.xb+=(XC+SPX-st.xb)*ease;
        if(st.t>=TS){st.mode='spring1';st.t=0;st.xr=XC-W-SPX;st.xb=XC+SPX;SFX.boing();}
      }else if(st.mode==='spring1'){
        st.t+=dt;tt=Math.min(st.t,TF);st.xr=XC-W-SPX-R.vr*VS*tt;st.xb=XC+SPX+R.vb*VS*tt;
        if(st.t>=TF){st.mode='done';settle();}
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function burst(cx,cy,r1,r2,n,rot,fill,stroke){
      var k,an,r;ctx.beginPath();
      for(k=0;k<n*2;k++){an=rot+k*Math.PI/n;r=k%2?r2:r1;if(k)ctx.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);else ctx.moveTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);}
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.lineJoin='round';ctx.stroke();
    }
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,224),x;
      g.addColorStop(0,'#bfe0f5');g.addColorStop(1,'#fbe9c8');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,224);
      ctx.fillStyle='rgba(214,161,144,.5)';
      ctx.fillRect(10,150,60,60);ctx.fillRect(84,128,50,82);ctx.fillRect(150,160,70,50);ctx.fillRect(300,142,62,68);ctx.fillRect(380,166,80,44);
      ctx.beginPath();ctx.moveTo(228,210);ctx.lineTo(228,168);ctx.quadraticCurveTo(262,128,296,168);ctx.lineTo(296,210);ctx.closePath();ctx.fill();
      ctx.fillStyle='#bd6a47';ctx.fillRect(0,196,520,28);
      ctx.strokeStyle='#a9593a';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(0,210);ctx.lineTo(520,210);ctx.stroke();
      for(x=20;x<520;x+=40){ctx.beginPath();ctx.moveTo(x,196);ctx.lineTo(x,210);ctx.stroke();}
      for(x=40;x<520;x+=40){ctx.beginPath();ctx.moveTo(x,210);ctx.lineTo(x,224);ctx.stroke();}
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,224,520,116);
      ctx.fillStyle='#c97a4e';ctx.fillRect(0,224,520,5);
      ctx.strokeStyle='rgba(150,80,40,.35)';ctx.lineWidth=2;
      for(x=0;x<520;x+=80){ctx.beginPath();ctx.moveTo(x,268);ctx.lineTo(x-14,340);ctx.stroke();}
      /* the track */
      ctx.fillStyle='#8a5530';for(x=22;x<510;x+=36)ctx.fillRect(x,260,14,6);
      ctx.fillStyle='#6b7480';rr2(8,254,504,7,3);ctx.fill();ctx.fillStyle='#aab4bd';ctx.fillRect(10,254,500,2);
    }
    function drawTrolley(x,col,m,kind,sh){
      var bx=x+(sh||0),k,cy,cx=bx+W/2;
      ctx.fillStyle='rgba(60,30,10,.22)';ctx.beginPath();ctx.ellipse(cx,264,W/2+4,5,0,0,7);ctx.fill();
      for(k=0;k<m;k++){
        cy=TRY-16*(k+1);
        if(kind==='red'){
          rr2(cx-15,cy,30,16,3);ctx.fillStyle='#d9a066';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=2;ctx.stroke();
          ctx.strokeStyle='rgba(138,85,48,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-15,cy+8);ctx.lineTo(cx+15,cy+8);ctx.moveTo(cx,cy);ctx.lineTo(cx,cy+16);ctx.stroke();
        }else{
          ctx.beginPath();ctx.moveTo(cx-14,cy+1);ctx.lineTo(cx+14,cy+1);ctx.lineTo(cx+10,cy+16);ctx.lineTo(cx-10,cy+16);ctx.closePath();
          ctx.fillStyle='#c8683a';ctx.fill();ctx.strokeStyle='#8f4524';ctx.lineWidth=2;ctx.stroke();
          rr2(cx-16,cy,32,5,2);ctx.fillStyle='#dd7d4a';ctx.fill();ctx.stroke();
        }
      }
      if(kind==='blue'&&m>0){circ(cx-5,TRY-16*m-4,6,'#5fa84f','#3f7f33',2);circ(cx+5,TRY-16*m-7,6,'#6fc060','#3f7f33',2);}
      circ(bx+15,WHY,8,'#2b1d16');circ(bx+15,WHY,3,'#c9c3c7');
      circ(bx+W-15,WHY,8,'#2b1d16');circ(bx+W-15,WHY,3,'#c9c3c7');
      rr2(bx,TRY,W,22,6);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=shade2(col,-60);ctx.lineWidth=2.5;ctx.stroke();
      txt(m+' kg',cx,TRY+17,17,'#ffffff','center');
      if(kind==='red'){rr2(bx+W-1,TRY+8,8,7,2);ctx.fillStyle='#f2c14e';ctx.fill();ctx.strokeStyle='#a8741a';ctx.lineWidth=1.5;ctx.stroke();}
      else{rr2(bx-7,TRY+8,8,7,2);ctx.fillStyle='#f2c14e';ctx.fill();ctx.strokeStyle='#a8741a';ctx.lineWidth=1.5;ctx.stroke();}
    }
    function tagTop(m){return TRY-16*m-18;}
    function speedTag(cx,y,dir,v,col,about){
      var Ln=10+13*v,x0=cx-dir*Ln/2,x1=cx+dir*Ln/2;
      arrow(x0,y,x1,y,col,5);
      chip((about?'about ':'')+fm(v)+' m/s',cx,y-12,'center',CREAM,col,18);
    }
    function seg(v0,v1,y,col,lab){
      var a=Math.min(v0,v1),b=Math.max(v0,v1),x=ZX+a*K,w=(b-a)*K;
      if(w<2)return;
      rr2(x,y,w,BH,Math.min(5,w/2));ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=shade2(col,-70);ctx.lineWidth=2;ctx.stroke();
      if(lab!=null&&w>=26)txt(lab,x+w/2,y+BH-7,17,'#ffffff','center');
    }
    function totalTxt(P,y,col){
      var s=P===0?'0':(Math.abs(P)+(P>0?' ▶':' ◀'));
      txt(s,508,y,24,col,'right');
    }
    function drawBars(){
      var R=st.res,pr=0,sp=st.kind==='spring',P,k,m1,a,m2,b,T;
      panel(4,4,512,102,CREAM,'#cfae86');
      if(st.goalOn)txt(st.gwon?'Goal reached!':'GOAL: '+goalText(st.goal),12,24,18,st.gwon?GR:'#7a4a12');
      else txt('WHOOSH = mass × speed',12,24,18,INK);
      txt('Before',12,BY1+BH-7,17,INK);txt('After',12,BY2+BH-7,17,INK);
      rr2(82,BY1-3,366,BH+6,8);ctx.fillStyle='rgba(120,150,180,.13)';ctx.fill();
      rr2(82,BY2-3,366,BH+6,8);ctx.fill();
      line2(ZX,BY1-8,ZX,BY2+BH+8,'rgba(23,57,92,.5)',2,[4,4]);
      m1=st.m1;a=st.a;m2=st.m2;b=st.b;
      if(sp){
        txt('0',508,BY1+BH-4,24,INK,'right');
      }else{
        seg(0,m1*a,BY1,CR,String(m1*a));
        seg(0,-m2*b,BY1,CB,String(m2*b));
        P=m1*a-m2*b;totalTxt(P,BY1+BH-4,INK);
      }
      if(st.mode==='after')pr=Math.min(1,st.t/.5);
      else if(st.mode==='spring1')pr=Math.min(1,st.t/.4);
      else if(st.mode==='done')pr=1;
      if(pr<=0){
        rr2(ZX-14,BY2-1,28,BH+2,6);ctx.fillStyle='#eef3f7';ctx.fill();
        txt('?',ZX,BY2+BH-6,26,'rgba(23,57,92,.45)','center');
        txt('?',508,BY2+BH-4,24,'rgba(23,57,92,.4)','right');
      }else if(st.res&&st.res.kind==='crash'){
        T=R.T;
        var pa=R.P*R.m1/T*pr,pb=R.P*pr,whole=function(x){return Math.abs(x-Math.round(x))<1e-9;};
        if(R.P===0)circ(ZX,BY2+BH/2,6,INK,'#ffffff',2);
        seg(0,pa,BY2,CR,(pr>=1&&whole(R.P*R.m1/T))?String(Math.round(Math.abs(R.P*R.m1/T))):null);
        seg(pa,pb,BY2,CB,(pr>=1&&whole(R.P*R.m2/T))?String(Math.round(Math.abs(R.P*R.m2/T))):null);
        if(pr>=1)totalTxt(R.P,BY2+BH-4,GR);
      }else if(st.res&&st.res.kind==='spring'){
        seg(0,-PSP*pr,BY2,CR,pr>=1?String(PSP):null);
        seg(0,PSP*pr,BY2,CB,pr>=1?String(PSP):null);
        if(pr>=1)txt('0',508,BY2+BH-4,24,GR,'right');
      }
    }
    function drawSpring(){
      var x0=st.xr+W,x1=st.xb,k,n=5,y=TRY+11,xx,yy;
      ctx.strokeStyle='#4a5560';ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x0,y);
      for(k=1;k<=n;k++){xx=x0+(x1-x0)*k/(n+1);yy=y+(k%2?-8:8);ctx.lineTo(xx,yy);}
      ctx.lineTo(x1,y);ctx.stroke();
    }
    function drawTags(){
      var R=st.res,m=st.m1,mx,cx;
      if(st.mode==='idle'||st.mode==='run'){
        speedTag(st.xr+W/2,tagTop(st.m1),1,st.a,CR);
        if(st.b>0)speedTag(st.xb+W/2,tagTop(st.m2),-1,st.b,CB);
        else chip('parked',st.xb+W/2,tagTop(st.m2)-12,'center',CREAM,CB,18);
      }else if((st.mode==='after'||st.mode==='done')&&R&&R.kind==='crash'){
        mx=Math.max(R.m1,R.m2);cx=(st.xr+st.xb+W)/2;
        if(R.v===0)chip('stopped',cx,tagTop(mx)-12,'center',CREAM,INK,18);
        else speedTag(cx,tagTop(mx),R.v>0?1:-1,Math.abs(R.v),GR,!ex(R.v));
      }else if(st.mode==='spring1'||(st.mode==='done'&&R&&R.kind==='spring')){
        speedTag(st.xr+W/2,tagTop(R.m1),-1,R.vr,CR);
        speedTag(st.xb+W/2,tagTop(R.m2),1,R.vb,CB);
      }
    }
    function sumsLines(){
      var R=st.res,done=st.mode==='done',a,b,l1,l2,tot,P;
      if(st.kind==='spring'&&R){
        return ['Red '+R.m1+' × '+fm(R.vr)+' = 6 ◀    Blue '+R.m2+' × '+fm(R.vb)+' = 6 ▶',(st.mode==='spring1'||done)?'Total: 6 left and 6 right = 0':'Both parked: total 0 before the push'];
      }
      a=st.m1*st.a;b=st.m2*st.b;P=a-b;
      l1='Red '+st.m1+' × '+st.a+' = '+a+'    Blue '+st.m2+' × '+st.b+' = '+b;
      tot=st.b>0?(a+' − '+b+' = '+P):String(P);
      if(done&&R&&R.kind==='crash'){
        l2='Total '+tot+'  →  '+(P===0?'0':Math.abs(P))+' ÷ '+R.T+' kg '+(ex(R.v)?'=':'is about')+' '+fm(Math.abs(R.v))+' m/s';
      }else l2='Total before: '+tot;
      return [l1,l2];
    }
    function drawBottom(){
      var ls,hold;
      if(st.show){
        ls=sumsLines();
        rr2(14,276,450,56,12);ctx.fillStyle='rgba(255,246,222,.97)';ctx.fill();ctx.strokeStyle='#cfae86';ctx.lineWidth=2;ctx.stroke();
        txt(ls[0],239,300,18,INK,'center');
        txt(ls[1],239,324,18,'#7a4a12','center');
      }else{
        var cap;
        if(st.mode==='idle')cap=st.goalOn&&!st.gwon?'Goal: '+goalText(st.goal):'Press CRASH!';
        else if(st.mode==='run')cap='Watch the speeds';
        else if(st.mode==='hit')cap='CRASH! They hook together';
        else if(st.mode==='after')cap='Rolling on together';
        else if(st.mode==='spring0')cap='The spring is squeezed';
        else if(st.mode==='spring1')cap='POP!';
        else if(st.res&&st.res.kind==='spring')cap='Same whoosh each way, 6 and 6';
        else cap=st.res.v===0?'They stopped completely!':('Joined speed: '+(ex(st.res.v)?'':'about ')+fm(Math.abs(st.res.v))+' m/s'+(st.res.v<0?' (left)':''));
        chip(cap,239,326,'center','rgba(255,236,196,.96)','#7a4a12',20);
      }
    }
    api.onDraw(function(){
      var R=st.res,sh=0,f,s,bounce,hitf=0;
      drawBack();
      drawBars();
      if(st.mode==='hit'){sh=Math.sin(st.t*70)*2;hitf=1;}
      drawTrolley(st.xr,CR,st.m1,'red',sh);
      drawTrolley(st.xb,CB,st.m2,'blue',-sh);
      if(st.mode==='spring0'||(st.mode==='spring1'&&st.t<.12))drawSpring();
      if(st.mode==='hit'||st.mode==='after'||(st.mode==='done'&&R&&R.kind==='crash')){
        rr2(Math.min(st.xr+W,st.xb)-5,TRY+7,12,9,3);ctx.fillStyle='#f2c14e';ctx.fill();ctx.strokeStyle='#a8741a';ctx.lineWidth=2;ctx.stroke();
      }
      drawTags();
      if(hitf){
        burst(XC,TRY-14,46,26,9,st.clock*3,'#ffd166','#e2574c');
        txt('CRASH!',XC,TRY-8,22,'#a02a1c','center');
      }
      if(st.mode==='spring1'&&st.t<.3){
        burst(XC,TRY+4,36,20,8,st.clock*3,'#ffe27a','#e2574c');
        txt('POP!',XC,TRY+10,20,'#a02a1c','center');
      }
      drawBottom();
      f=st.cel>0?'cheer':((hitf||st.mode==='spring1')?'wow':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',f);if(s)ctx.drawImage(s,472,284-bounce,44,44);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='two'?'You guessed <b>2 m/s</b>, and you were right!':(p==='half'?'You guessed <b>1.5 m/s</b>. Not this time!':'You guessed <b>3 m/s</b>. Not this time!');
      var tail='';
      if(L.kind==='crash'&&!(L.m1===2&&L.a===3&&L.m2===1&&L.b===0)){
        tail=' Your last crash: red '+L.m1+' kg at '+L.a+' m/s, blue '+L.m2+' kg at '+L.b+' m/s. ';
        if(Math.abs(L.v)<1e-9)tail+='The pair <b>stopped completely</b>.';
        else tail+='They rolled on at <b>'+(Math.abs(L.v*100-Math.round(L.v*100))<1e-9?'':'about ')+fm(Math.abs(L.v))+' m/s'+(L.v<0?' to the left':'')+'</b>.';
      }
      return head+' Red (2 kg, 3 m/s) hit parked blue (1 kg), and the pair rolled on at <b>'+J_DEF+' m/s</b>.'+tail;}},
    {who:'zara',face:'cheer',say:'Look at the Before and After bars. Red’s whoosh was 2 × 3 = 6. Blue was parked: 0. After the crash, 3 kg rolled at 2 m/s: 3 × 2 = 6. The whoosh was not lost. It was shared! Sami’s whoosh has a real name: {{momentum}}.'},
    {who:'noor',face:'smug',say:'{{momentum}} = {{mass}} × {{velocity}}, in kg m/s. A parked trolley has velocity 0, so its momentum is 0, however heavy it is. Heavy and slow can match light and fast: 3 kg at 2 m/s and 2 kg at 3 m/s both give 6.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'A crash like this is a {{collision}}. On our smooth track nothing outside pushes the trolleys, so the total momentum after is the same as before. Scientists say it is “conserved”: kept, never used up.'},
    {who:'zara',face:'think',say:'So why is the pair slower? The same 6 now has 3 kg to move, not 2 kg. Joined speed = total momentum ÷ total mass: 6 ÷ 3 = '+J_DEF+' m/s. Try red 3 kg at 4 m/s on parked blue 1 kg: 12 ÷ 4 = '+J_HEAVY+' m/s.'},
    {who:'zara',face:'smug',say:'Now a tug of war! Red 3 kg rolls right at 2 m/s. Blue 2 kg rolls left at 3 m/s. Momentum has a direction. Count right as plus and left as minus: 6 − 6 = '+J_HEAD+'. The hooked pair stops completely!'},
    {who:'noor',face:'wow',say:'And the spring! Both trolleys start parked, so the total is 0. The spring pushes them apart: red (2 kg) flies left at '+V_SR+' m/s and blue (1 kg) flies right at '+V_SB+' m/s. 2 × 3 = 6 left, 1 × 6 = 6 right. Still 0!'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'That is what happened on the roof. The trolley sped up down the ramp, so its momentum grew. The parked cart had none. After the hook-up, more mass shared it, so the pair rolled slowly. (Real wheels rub, so the pair soon stopped.)'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why is the pair SLOWER after the crash? Red was fast!',a:'Think of sugar in chai. Stir the same sugar into a bigger pot and every cup tastes less sweet. In the same way, the same momentum shared by more kilograms means a smaller speed. In the toy: 6 ÷ 3 kg = 2 m/s.'},
    {q:'Was anything lost in the crash? It was so LOUD!',a:'The momentum was not lost: it was 6 before and 6 after. But the BANG is real. Some of the movement turned into sound and a little warmth. That is a different idea, called energy, and the next chapter is all about it.'},
    {q:'When I jump off a small boat onto the shore, why does the boat slide backwards?',a:'You and the boat start still, so the total momentum is 0. When you push off, you go forward with some momentum. The boat gets the same amount the other way, so the total stays 0. A heavy boat gets only a small speed. Jump from boats only with a grown-up near.'},
    {q:'So how do you CHANGE momentum? How do brakes stop a lorry?',a:'With a push, which is a force. A bigger push, for longer, changes the momentum by more. A lorry has a huge momentum, so its brakes must push for a long time to bring it to zero. That is why a lorry needs a long road to stop.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'mo-momentum',uses:['momentum'],q:'Mass × velocity is called ___.',
      bank:['velocity','momentum','acceleration'],a:'momentum',
      why:'Momentum is mass × velocity, in kg m/s. Velocity is the speed with a direction, and acceleration is how fast the speed changes.'},
    {c:'mo-momentum',uses:['momentum'],q:'Three trolleys. A: 4 kg at 3 m/s. B: 6 kg at 2 m/s. C: 8 kg, parked. Which sentence about their momentum is true?',
      opts:[{t:'A is the biggest, because it is the fastest',m:'mo-speed-only'},'A and B are the same. The parked C has none',{t:'C is the biggest, because it is the heaviest',m:'mo-still-has'},{t:'B is bigger than A, because it is heavier',m:'mo-mass-only'}],a:1,
      why:'A: 4 × 3 = 12. B: 6 × 2 = 12. C: 8 × 0 = 0, because a parked trolley has velocity 0. So A and B are equal, and C has none. Heavy and slow can match light and fast.'},
    {type:'teach',c:'mo-conserve',uses:['momentum'],q:'(A fast red trolley hits a parked blue one, and they hook together. The pair rolls on slowly. Biscuit asks: “Mrrow? Red was fast. Why is the pair slower?”) What do you teach her?',
      opts:['The same momentum now has more mass to move',{t:'The crash used up some of the momentum',m:'mo-used-up'},{t:'Two things joined always have half the speed',m:'mo-split-speed'}],a:0,
      why:'Momentum is conserved: the total stays the same. But the pair has more mass, so its speed (momentum ÷ mass) is smaller. In the toy, 6 ÷ 3 kg = 2 m/s. The speed halves only when the parked trolley has the same mass as the moving one.'},
    {type:'num',hard:true,c:'mo-conserve',uses:['collision'],q:'A 3 kg trolley rolls at 2 m/s and hits a parked 1 kg trolley. The two hook together. Dial the speed of the pair after the collision.',
      a:1.5,unit:'m/s',min:0,max:6,step:.5,wrong:{'2':'mo-speed-kept','6':'mo-forget-divide','1':'mo-split-speed'},
      why:'Total momentum: 3 × 2 = 6 (the parked trolley adds 0). Total mass: 3 + 1 = 4 kg. Speed = 6 ÷ 4 = 1.5 m/s. The 6 is the momentum, not the speed.'},
    {c:'mo-conserve',uses:['momentum'],q:'A 1 kg trolley rolls right at 4 m/s. A 2 kg trolley rolls left at 2 m/s. They meet head-on, nose to nose, and hook together. What happens?',
      opts:[{t:'They roll left, because the 2 kg trolley is heavier',m:'mo-mass-only'},{t:'They roll on, because the 4 and 4 add up to 8',m:'mo-dir-ignore'},'They stop completely, because the two momenta cancel'],a:2,
      why:'1 × 4 = 4 to the right. 2 × 2 = 4 to the left. The two momenta are equal and opposite, so the total is 4 − 4 = 0 and the hooked pair stops. Neither “heavier” nor “faster” wins on its own.'},
    {type:'num',hard:true,c:'mo-conserve',q:'Two parked trolleys, 1 kg and 3 kg, are pushed apart by a spring. The 1 kg trolley shoots left at 6 m/s. How fast does the 3 kg trolley shoot right? Dial it.',
      a:2,unit:'m/s',min:0,max:12,step:1,wrong:{'6':'mo-spring-speed'},
      why:'The total was 0 before the push, so it must be 0 after. The 3 kg trolley needs the same momentum as the 1 kg one: 1 × 6 = 6. 3 kg × speed = 6, so the speed is 2 m/s. The heavier trolley goes slower.'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {type:'num',c:'mo-momentum',uses:['momentum'],q:'A 5 kg dog runs at 4 m/s. What is the dog’s momentum?',
      a:20,unit:'kg m/s',min:0,max:60,step:1,
      why:'Momentum = mass × velocity, so 5 × 4 = 20 kg m/s.'},
    {c:'mo-momentum',uses:['momentum'],q:'Which of these has the MOST momentum?',
      opts:[{t:'A 1 kg ball rolling at 9 m/s',m:'mo-speed-only'},'A 4 kg cart rolling at 3 m/s',{t:'A 50 kg crate resting on the floor',m:'mo-still-has'}],a:1,
      why:'The cart has 4 × 3 = 12 kg m/s. The ball has 1 × 9 = 9. The crate is not moving, so it has 0.'},
    {type:'num',c:'mo-conserve',uses:['momentum','collision'],q:'On a smooth track, a 4 kg trolley at 3 m/s hits a parked 2 kg trolley. They hook together. How fast does the pair roll?',
      a:2,unit:'m/s',min:0,max:14,step:0.5,wrong:{'3':'mo-speed-kept','12':'mo-forget-divide','1.5':'mo-split-speed'},
      why:'The total momentum is 4 × 3 = 12. The total mass is 4 + 2 = 6 kg. The speed is 12 ÷ 6 = 2 m/s.'},
    {c:'mo-conserve',uses:['momentum','collision'],q:'On a smooth track, two trolleys crash and hook together. The total momentum before was 10 kg m/s. What is the total after?',
      opts:[{t:'Less than that, as the crash uses some',m:'mo-used-up'},'More than that, as both trolleys now move','Still 10 kg m/s, as none of it is lost'],a:2,
      why:'With no outside push, the total momentum after a collision is the same as before. It is shared out, not used up.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER World 1 chapters and must make sense without the toy */
  recall:[
    {type:'num',c:'ac-accel',uses:['acceleration'],q:'Sami’s bicycle rolls at 4 m/s. Then it goes 7, 10 and 13 m/s after 1, 2 and 3 seconds. How much does its speed grow every second? Dial it.',
      a:3,unit:'m/s each second',min:0,max:14,step:1,wrong:{'13':'ac-first-sec'},
      why:'The speed goes 4, 7, 10, 13: it grows by 3 every second, so the acceleration is 3 m/s². The 13 is a speed, not a change of speed.'},
    {type:'num',c:'fo-resultant',uses:['resultant-force','newton'],q:'Noor pushes a wheelbarrow to the right with 30 N. The muddy ground drags it to the left with 12 N. What is the resultant force, in newtons?',
      a:18,unit:'N',min:0,max:50,step:1,wrong:{'42':'fo-add-opposite'},
      why:'The forces point in opposite directions, so take the smaller from the bigger: 30 − 12 = 18 N, to the right. Adding them (42 N) is right only if both push the same way.'},
    {c:'dt-graph',uses:['graph','distance'],q:'The distance-time graph of Mr Gurgle’s walk is a straight line that slopes up to the right. What is he doing?',
      opts:['Getting further away at a steady speed',{t:'Walking up a hill, because the line goes up',m:'dt-picture'},{t:'Speeding up more and more as the seconds pass'}],a:0,
      why:'On a distance-time graph, up means more distance as the time goes by. It is not a picture of a hill. A straight line means the same distance every second: a steady speed.'},
    {c:'pr-force-area',uses:['pressure'],q:'A farmer’s tractor has very wide tyres. Why do wide tyres help it on soft mud?',
      opts:[{t:'Wide tyres make the tractor weigh less',m:'pr-snowshoe-lighter'},'They spread its weight over a bigger area',{t:'A bigger tyre presses harder, for more grip',m:'pr-bigger-area'}],a:1,
      why:'The weight stays the same, but a wide tyre spreads it over a bigger area. Each square centimetre of mud gets a smaller push, so the tractor sinks in less.'}
  ],

  gadget:{id:'trolley',name:'Little Trolleys',line:'Khala Zara hangs two tiny trolleys on the wall, hooked together. “Sami’s whoosh, with its proper name: momentum. In a crash the total stays the same, and it is only shared out. And Sami, do NOT test it on Mr Gurgle.”'},

  /* the cliffhanger: leads into chapter 9 (the crate starts to tick) */
  next:{
    beats:[
      {who:'narrator',say:'They crashed trolleys all afternoon. Red hit blue. Blue hit red. A spring popped them apart. At last Zara wrote the numbers on the wall, Noor yawned, and the whole roof went quiet. Even Mr Gurgle stopped scratching.'},
      {who:'narrator',scene:'museum',say:'Then they set off for the museum. Suddenly, from inside the crate, came a very small sound. Tick... tock... tick... tock. Biscuit’s fur stood straight up, and her tail puffed out like a balloon.'},
      {who:'sami',face:'wow',say:'Khala... the crate is ticking. Is it... ALIVE?'},
      {who:'zara',face:'think',say:'Alive? I doubt it, Sami. But something in there is running all by itself. Tick after tick, and nobody is pushing it. Where does it get its energy from?'}
    ],
    teaser:'Next: something is ticking in the crate…'
  }
});
})();
