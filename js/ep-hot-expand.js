/* Physics Lab: chapter 6 of the serial "The Case of the Hot Spanner": "The Stuck Jar Lid" (thermal expansion and contraction).
   World 2 "Hot & Tiny", room 2.2. Story first, then the toy (a ball and ring), then the words. */
(function(){
var H={sami:''};

/* ---------- the words this episode introduces ---------- */
PL.word({id:'expand',w:'expand',say:'ik-SPAND',room:'2.2',mean:'To get bigger: to take up more room. Most things expand a tiny bit when they get hot.',ex:'The hot metal lid expanded a tiny bit, so it came loose.',root:'From the Latin "expandere", which means "to spread out".',ur:'پھیلنا',formal:'Thermal expansion: when the temperature of a solid, liquid or gas rises, its particles vibrate more and move slightly further apart on average, so it takes up more volume. The particles themselves do not get bigger. Gases expand the most and solids the least.'});
PL.word({id:'contract',w:'contract',say:'kun-TRAKT',room:'2.2',mean:'To get smaller: to take up less room. Most things contract a tiny bit when they get cooler.',ex:'The hot ball cooled down and contracted back to its old size.',root:'From the Latin "contrahere", which means "to draw together".',ur:'سکڑنا',formal:'Thermal contraction: when the temperature of a solid, liquid or gas falls, its particles vibrate less and move slightly closer together on average, so it takes up less volume.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'hx-expand',name:'Heating makes things expand, cooling makes them contract',world:'heat',room:'2.2',
  sum:'Solids, liquids and gases expand (take up a little more room) when they are heated and contract when they are cooled, because their particles jiggle harder and push a little further apart. The particles themselves do not get bigger.',
  dinner:'A metal lid is stuck on a glass jar, and hot water over the lid helps. Why? Did the lid get bigger, did the jar shrink, or something else?',
  home:'Put an empty glass bottle in the fridge for ten minutes. Wet a coin and lay it flat on the mouth of the bottle. Now hold the bottle in both hands. The air inside warms up, expands and pushes past the coin, which clicks and wobbles.'});
NEXT.concept({id:'hx-uses',name:'Where expansion matters',world:'heat',room:'2.2',
  sum:'Expansion is useful and sometimes a problem: a metal lid loosens under hot water, railway tracks and bridges have small gaps so they do not bend in the heat, and the liquid in a thermometer rises as it expands. Gases expand the most and solids the least.',
  dinner:'Why do long bridges and railway tracks have little gaps in them? What could happen on a very hot day without the gaps? Which expands more when warmed: air or steel?',
  home:'Ask a grown-up to run warm tap water over the metal lid of a tight jar for half a minute, then try the lid. Then go for a walk and look for small gaps or lines in pavements, fences and bridges. Ask what each gap is for.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'hx-same-size',c:'hx-expand',
  kid:'Lots of people think a hot thing is the same size as a cold one. But the change is real, just far too small to see. A hot metal ball is a tiny bit bigger than the same ball when cold.',
  parent:'Your child may think heating or cooling does not change size, because the change is far too small to notice in everyday life.',
  talk:'Ask: if the change is real but tiny, how could we spot it? (A ball that only just fits a ring, a thermometer, a very long railway.)'});
NEXT.misc({id:'hx-hot-shrinks',c:'hx-expand',
  kid:'Lots of people think heat makes things shrink, because a woolly jumper shrinks in a hot wash. But that is the wool threads tangling up in the wash, not the heat. Heated metal gets a tiny bit bigger, not smaller.',
  parent:'Your child may think heat makes things smaller, perhaps from clothes that shrink in a hot wash. That is a different effect from thermal expansion.',
  talk:'Ask: what does a metal lid do when we run hot water over it, get tighter or looser? What does that tell us about hot metal?'});
NEXT.misc({id:'hx-hole-shrinks',c:'hx-expand',
  kid:'Lots of people think the hole in a heated ring gets smaller, because the metal grows into it. But the whole ring grows, like zooming in on a photo. The hole gets bigger too.',
  parent:'A very common idea: the metal "grows inwards", so the hole shrinks. In fact every part of the ring expands, including the hole.',
  talk:'Draw a ring on paper, then draw a bigger copy of it. Is the hole in the bigger copy bigger or smaller? That is what heat does to a real ring.'});
NEXT.misc({id:'hx-particles-grow',c:'hx-expand',
  kid:'Lots of people think the particles themselves get bigger when something is hot. But the particles stay the same size. They jiggle harder and push a little further apart, so the whole thing takes up more room.',
  parent:'Your child may picture particles puffing up like tiny balloons. In the particle model they keep their size: only the jiggling and the gaps change.',
  talk:'Ask: a crowd of people starts to dance wildly. Do the people get bigger, or does the crowd spread out?'});
NEXT.misc({id:'hx-metal-only',c:'hx-uses',
  kid:'Lots of people think only metal things expand. But solids, liquids and gases all expand when they are heated. Concrete does, the red liquid in a thermometer does, and air does even more.',
  parent:'Your child may link expansion only with metal, because lids and rails come up first. Solids, liquids and gases all expand.',
  talk:'Ask: what happens to the red line in a thermometer when you hold it in your hand? What happens to a balloon left in the hot sun?'});
NEXT.misc({id:'hx-heavier',c:'hx-expand',
  kid:'Lots of people think heating makes things heavier. But heating adds nothing. The same amount of stuff just takes up a little more room, so the reading on a scale does not change.',
  parent:'Your child may think a bigger hot object must be heavier. Its mass stays the same: nothing is added or taken away.',
  talk:'Ask: if we squash a ball of play dough flat and wide, is there more play dough, or just more room taken up?'});
NEXT.misc({id:'hx-cold-grows',c:'hx-expand',
  kid:'Lots of people think cold makes things bigger too, as if the cold fills them up. But cold is not something that goes inside. When something cools, its particles jiggle less and move closer, so it gets a tiny bit smaller.',
  parent:'Your child may think cold is something that fills things up. Cooling makes the particles jiggle less, and the object contracts a little.',
  talk:'Ask: when the dancing crowd calms down and sits, does it take up more room or less?'});
NEXT.misc({id:'hx-glass-shrinks',c:'hx-uses',
  kid:'Lots of people think the glass jar shrinks when hot water goes on the lid. But the glass is not squeezed smaller. The metal lid grows a tiny bit, and that is what loosens its grip.',
  parent:'Your child may think the jar shrinks. Warming does not shrink glass. The hot metal lid expands a little more than the glass under it, so it loosens.',
  talk:'Ask: which part did we pour the hot water on, the lid or the jar? What do hot things do?'});
NEXT.misc({id:'hx-gap-wrong',c:'hx-uses',
  kid:'Lots of people think the gaps in rails and bridges are mistakes, or are only there for the click-clack sound. But the gaps are on purpose: they leave room for the hot rails and roads to expand.',
  parent:'Your child may think expansion gaps are building mistakes or just for noise. They leave room for materials to grow on hot days.',
  talk:'Ask: if a long steel rail grows in the sun and there is no gap, where can the extra length go? (It pushes and bends.)'});

/* a tiny picture of a ring (side view) with a ball, for the prediction buttons */
function ringIcon(kind){
  var ring='<rect x="6" y="52" width="32" height="14" rx="4" fill="#8fa0ae" stroke="#5d6772" stroke-width="3"/><rect x="62" y="52" width="32" height="14" rx="4" fill="#8fa0ae" stroke="#5d6772" stroke-width="3"/><path d="M20 68 V92 M80 68 V92" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/>';
  var arr='<path d="M50 8 V24 M43 17 L50 25 L57 17" fill="none" stroke="#3f87c9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  var ball={
    through:arr+'<circle cx="50" cy="80" r="11" fill="#e8734a" stroke="#a8482a" stroke-width="3"/>',
    stuck:'<circle cx="50" cy="41" r="16" fill="#e8734a" stroke="#a8482a" stroke-width="3"/>',
    smaller:arr+'<circle cx="50" cy="80" r="6" fill="#e8734a" stroke="#a8482a" stroke-width="3"/>'
  }[kind];
  return '<svg viewBox="0 0 100 100" aria-hidden="true">'+ring+ball+'</svg>';
}

NEXT.episode({
  id:'hot-expand',title:'The Stuck Jar Lid',world:'heat',guest:'shirin',room:'2.2',scene:'bazaar',
  concepts:['hx-expand','hx-uses'],
  words:['expand','contract'],

  /* 1. the story hook: a problem, not a lesson (it picks up from chapter 5) */
  hook:[
    {who:'narrator',holds:H,say:'The tug-of-war team lay in a heap in front of Auntie Shirin’s stall: Zara, Sami, Noor and a lot of pigeons. The mango pickle jar sat in the middle, with its shiny metal lid. It had not moved at all.'},
    {who:'noor',face:'smug',holds:H,say:'Pulling did not work. So I will use TECHNIQUE. Turn it LEFT to loosen it. I read about it in a book.'},
    {who:'narrator',holds:H,say:'Noor twisted the clever way. Her face went red. Sami twisted too. His face went redder. Mr Gurgle pecked at the lid: clink, clink. The lid did not care. Zara watched, holding the still-warm spanner in a cloth.'},
    {who:'zara',face:'think',holds:H,say:'I would use my other spanner, but my other spanner is only a spoon. Biscuit, any ideas?'},
    {who:'biscuit',face:'think',say:'Mrrow.'},
    {who:'shirin',face:'wow',say:'Hot water on a stuck lid? Every cook knows that trick! But I never knew WHY it works.'},
    {who:'zara',face:'cheer',holds:H,say:'Biscuit looks at the jar, then at the kettle, then at the jar. She means: hot water! Clever cat. Stand back, children. Only a grown-up uses the kettle. I pour hot water on the lid for one minute, then twist it with a cloth.'},
    {who:'sami',face:'wow',holds:H,say:'POP! It opened so easily! The hot water made the lid loose. Did the lid get BIGGER? Khala, was the spanner bigger when it was hot, too?'},
    {who:'zara',face:'think',holds:H,say:'Maybe a tiny bit! But real changes are far too small to see. So I made a toy with an old metal ball and ring. It shows the change 100 times bigger. Cold, the ball just fits. Will it fit when HOT?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    c:'hx-expand',
    q:'Zara’s metal ball just fits through the ring when both are cold. She heats ONLY the ball, then lets it go. What happens?',
    truth:'stuck',
    opts:[
      {k:'same',label:'Falls through',icon:ringIcon('through'),m:'hx-same-size'},
      {k:'stuck',label:'Gets stuck',icon:ringIcon('stuck')},
      {k:'smaller',label:'Slips through easier',icon:ringIcon('smaller'),m:'hx-hot-shrinks'}
    ]
  },
  toyTip:'Drop the cold ball, then heat it and drop it again: can you get the HOT ball through the ring?',

  /* 3. the toy: a metal ball and a metal ring, side view */
  toy:function(api){
    var st=api.state;
    var CX=260,YH=64,YR=140,TH=24,A0=42,WALL=46,R0=40,CE=.0012,T0=20,TMAX=100,FLOOR=262,BOWL=252,G=800,MB=250,MR=400;
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    /* every face is made up front, so nobody blinks out of sight while a new picture loads */
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:ART.charSprite(who,'happy','');}
    ['zara','biscuit'].forEach(function(w){['happy','smug','think','cheer','worry','wow'].forEach(function(f){ART.charSprite(w,f,'');});});
    st.tb=T0;st.tr=T0;st.tbT=T0;st.trT=T0;st.part=false;st.gap=false;st.clock=0;
    st.mode='idle';st.yb=YH;st.vy=0;st.open=0;st.res='';st.timer=0;st.queue=false;st.freed=false;st.runs=0;st.stuckN=0;
    st.sawCold=false;st.sawStuck=false;st.sawRing=false;st.sawBoth=false;st.sawFreed=false;st.mission=false;
    st.cel=0;st.shake=0;st.cool=0;st.backFrom=YH;st.backT=0;
    /* the toy shows the change about 100 times too big. Real steel grows about 0.1% for 80 degrees, here it grows 9.6% */
    function fac(T){return 1+CE*(T-T0);}
    function heat(T){return clamp((T-T0)/(TMAX-T0),0,1);}
    function rad(){return R0*fac(st.tb);}
    function hole(){return A0*fac(st.tr);}
    function settled(){return Math.abs(st.tb-st.tbT)<.05&&Math.abs(st.tr-st.trT)<.05;}
    function approach(v,t,dt){var s=(t>v?42:70)*dt;return Math.abs(t-v)<=s?t:v+(t>v?s:-s);}
    function mix(a,b,t){
      var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);
      var r=Math.round((x>>16)+((y>>16)-(x>>16))*t),g=Math.round(((x>>8)&255)+(((y>>8)&255)-((x>>8)&255))*t),l=Math.round((x&255)+((y&255)-(x&255))*t);
      return '#'+((1<<24)+(r<<16)+(g<<8)+l).toString(16).slice(1);
    }
    function info(){return {res:st.res,tb:Math.round(st.tb),tr:Math.round(st.tr),cold:st.sawCold,stuck:st.sawStuck,ring:st.sawRing,both:st.sawBoth,freed:st.sawFreed,mission:st.mission};}
    api.cleanup=function(){st.mode='idle';st.yb=YH;st.vy=0;};

    /* ---------- what the buttons do ---------- */
    function busy(){return st.mode==='fall';}
    function heatBall(){if(busy())return;if(st.tbT>=TMAX){SFX.almost();return;}st.tbT=TMAX;SFX.whoosh();}
    function heatRing(){if(busy())return;if(st.trT>=TMAX){SFX.almost();return;}st.trT=TMAX;SFX.whoosh();}
    function coolBoth(){if(busy())return;if(st.tbT<=T0&&st.trT<=T0){SFX.almost();return;}st.tbT=T0;st.trT=T0;st.cool=1.1;SFX.swish();}
    function startFall(){st.mode='fall';st.vy=0;st.yb=YH;st.res='';st.freed=false;st.runs++;SFX.whoosh();}
    function begin(){if(settled())startFall();else st.mode='wait';}
    function toBack(q){st.mode='back';st.queue=q;st.backFrom=st.yb;st.backT=0;}
    function go(){
      if(st.mode==='fall'||st.mode==='wait')return;
      if(st.mode==='stuck'||st.mode==='done'){toBack(true);return;}
      if(st.mode==='back'){st.queue=true;return;}
      begin();
    }
    api.button('🔥 Heat the ball',heatBall);
    api.button('🔥 Heat the ring',heatRing);
    api.button('💧 Cool both',coolBoth);
    api.button('⬇ DROP IT!',go,'go big');
    api.toggle('🔍 Show the particles',function(on){st.part=on;});
    api.toggle('📏 Show the gap',function(on){st.gap=on;});

    /* ---------- what happened ---------- */
    function onStuck(){
      st.res='stuck';st.sawStuck=true;st.stuckN++;st.shake=.8;SFX.thud();SFX.almost();
      api.ran(info());
      api.say(st.stuckN<2?'<b>STUCK!</b> The hot ball grew a tiny bit, so it is too fat for the hole. How could you fix it? Try heating the RING.':'Stuck again! Try heating the ring, or press Cool both, and watch what happens.','zara');
    }
    function onThrough(){
      var hot=st.tb>TMAX-.5,rh=st.tr>TMAX-.5,said;
      st.res=st.freed?'freed':'through';
      if(st.freed){st.sawFreed=true;said=st.trT>T0+.5?'It slipped through! The ring got hot, so its HOLE grew bigger.':'It slipped through! The ball cooled down and got smaller again.';}
      else if(hot&&rh){st.sawBoth=true;said='Both are hot, so both grew. The ball and the hole grew together, and it fits again!';}
      else if(rh){st.sawRing=true;said='The hot ring has a bigger hole, so the cold ball drops through with room to spare.';}
      else{st.sawCold=true;said=st.sawStuck?'Cold ball, cold ring: it just fits.':'Cold ball, cold ring: it just fits! Now heat the ball and drop it again.';}
      if(!st.mission&&hot){st.mission=true;st.cel=3;SFX.tada();said+=' <b>MISSION DONE!</b> The HOT ball went through!';}
      else SFX.ding();
      api.ran(info());
      api.say(said,'zara');
    }

    /* ---------- the clock ---------- */
    api.onTick(function(dt){
      st.clock+=dt;
      st.tb=approach(st.tb,st.tbT,dt);st.tr=approach(st.tr,st.trT,dt);
      if(st.cool>0)st.cool-=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.shake>0)st.shake-=dt;
      var R=rad(),a=hole(),m=st.mode;
      if(m==='wait'){
        if(settled())startFall();
      }else if(m==='fall'){
        st.vy+=G*dt;var ny=st.yb+st.vy*dt;
        if(R>a-.05){
          /* too wide for the hole: it comes to rest on the two top edges of the ring */
          var yr=YR-Math.sqrt(Math.max(0,R*R-a*a));
          if(ny>=yr){st.yb=yr;st.vy=0;st.mode='stuck';onStuck();}else st.yb=ny;
        }else{
          st.yb=ny;
          if(st.yb+R>=BOWL){
            st.yb=BOWL-R;
            if(st.vy>140){st.vy=-st.vy*.28;SFX.thud();}
            else{st.vy=0;st.mode='done';st.timer=1.6;onThrough();}
          }
        }
      }else if(m==='stuck'){
        /* a stuck ball is freed the moment the hole becomes wider than the ball */
        if(R<=a-.05){st.mode='fall';st.vy=0;st.freed=true;}
        else{var y2=YR-Math.sqrt(Math.max(0,R*R-a*a));st.yb+=(y2-st.yb)*Math.min(1,dt*12);}
      }else if(m==='done'){
        st.yb=BOWL-R;st.timer-=dt;
        if(st.timer<=0)toBack(false);
      }else if(m==='back'){
        st.backT=Math.min(1,st.backT+dt/.7);
        var e=1-(1-st.backT)*(1-st.backT);st.yb=st.backFrom+(YH-st.backFrom)*e;
        if(st.backT>=1){st.yb=YH;st.mode='idle';if(st.queue){st.queue=false;begin();}}
      }
      var tg=(st.mode==='fall'||st.mode==='stuck'||st.mode==='done'||(st.mode==='back'&&st.yb-YH>30))?1:0;
      st.open+=(tg-st.open)*Math.min(1,dt*10);
    });

    /* ---------- drawing ---------- */
    function flame(x,yb2,w,h,ph){
      var hh=h*(.8+.2*Math.sin(st.clock*17+ph)),sw=Math.sin(st.clock*13+ph)*3;
      ctx.fillStyle='#f2793a';ctx.beginPath();ctx.moveTo(x-w/2,yb2);ctx.quadraticCurveTo(x-w*.7,yb2-hh*.55,x+sw,yb2-hh);ctx.quadraticCurveTo(x+w*.7,yb2-hh*.55,x+w/2,yb2);ctx.closePath();ctx.fill();
      ctx.fillStyle='#ffd166';ctx.beginPath();ctx.moveTo(x-w*.28,yb2);ctx.quadraticCurveTo(x-w*.35,yb2-hh*.4,x+sw*.6,yb2-hh*.62);ctx.quadraticCurveTo(x+w*.35,yb2-hh*.4,x+w*.28,yb2);ctx.closePath();ctx.fill();
    }
    function drop(x,y){
      ctx.fillStyle='rgba(70,150,230,.9)';ctx.beginPath();ctx.arc(x,y+3,4.5,0,7);ctx.fill();
      ctx.beginPath();ctx.moveTo(x,y-8);ctx.lineTo(x-4,y+1);ctx.lineTo(x+4,y+1);ctx.closePath();ctx.fill();
    }
    /* a thermometer panel: the red liquid climbs as the temperature goes up (liquids expand too) */
    function thermo(x,label,T,mass,l3){
      var y=4,w=112,tx=x+12,y0=y+98,sc=62/120,vy=y0-T*sc,tk=[20,60,100];
      panel(x,y,w,152,'rgba(255,246,230,.96)','#6e4326');
      txt(label,x+w/2,y+24,18,'#8a5530','center');
      rr2(tx,y+30,16,72,8);ctx.fillStyle='#fffaf0';ctx.fill();ctx.strokeStyle='#8a99a6';ctx.lineWidth=2;ctx.stroke();
      circ(tx+8,y+108,11,'#e2574c','#8a99a6',2);
      ctx.fillStyle='#e2574c';ctx.fillRect(tx+4,vy,8,y+106-vy);
      tk.forEach(function(t){var ty=y0-t*sc;line2(tx+16,ty,tx+22,ty,'#6e4326',2);});
      txt(Math.round(T)+'°C',x+74,y+64,22,mix('#2b6cb0','#d9573f',heat(T)),'center');
      txt(mass+' g',x+74,y+90,17,'#6e4326','center');
      txt(l3,x+w/2,y+144,17,'#3a2418','center');
    }
    /* the zoom: the same particles, jiggling harder and a bit further apart when hot (dotted rings = where they sit when cold) */
    function magnifier(x,y,T,col){
      var h=heat(T),cx=x+56,cy=y+40,sp=13+3.5*h,amp=.6+2.4*h,i,j;
      panel(x,y,112,92,'rgba(255,253,246,.96)','#6e4326');
      ctx.save();ctx.beginPath();ctx.arc(cx,cy,34,0,7);ctx.clip();
      ctx.fillStyle='#f4f8fb';ctx.fillRect(x+14,y+4,84,72);
      for(i=-1;i<=1;i++)for(j=-1;j<=1;j++){
        ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(60,40,20,.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx+i*13,cy+j*13,5.5,0,7);ctx.stroke();ctx.setLineDash([]);
        var ph=(i+2)*1.7+(j+2)*2.3,px=cx+i*sp+Math.sin(st.clock*(8+h*10)+ph)*amp,py=cy+j*sp+Math.cos(st.clock*(7+h*10)+ph*1.3)*amp;
        circ(px,py,5.5,col,shade2(col,-55),1.5);
      }
      ctx.restore();
      circ(cx,cy,34,null,'#6e4326',3);
      txt(h<.1?'jiggle small':(h<.9?'jiggle more':'jiggle BIG'),cx,y+87,17,'#6e4326','center');
    }
    function bannerText(){
      var m=st.mode;
      if(m==='wait'||(m==='idle'&&!settled()))return (st.tbT>st.tb+.05||st.trT>st.tr+.05)?'Heating up…':'Cooling down…';
      if(m==='fall')return 'Here it goes!';
      if(m==='stuck')return 'STUCK!';
      if(m==='done')return st.res==='freed'?'It slipped through!':'It fits through!';
      if(m==='back')return 'Back to the top…';
      if(st.mission)return 'Mission done! Try more!';
      return st.runs?'Try something new!':'Press DROP IT!';
    }
    api.onDraw(function(){
      var i,R=rad(),a=hole(),fr=fac(st.tr),hb=heat(st.tb),hr=heat(st.tr),w=WALL*fr,t=TH*fr;
      /* sky and rooftop floor */
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* a soft board behind the experiment, and the stand */
      ctx.fillStyle='rgba(255,248,232,.62)';rr2(124,2,272,266,18);ctx.fill();
      ctx.fillStyle='rgba(60,30,10,.22)';ctx.beginPath();ctx.ellipse(CX,FLOOR+4,104,8,0,0,7);ctx.fill();
      ctx.fillStyle='#8a5530';rr2(CX-84,YR+10,9,FLOOR-YR-10,3);ctx.fill();rr2(CX+75,YR+10,9,FLOOR-YR-10,3);ctx.fill();
      /* the flames, while something is heating up (drawn first, so the tips hide behind the metal) */
      if(st.tb<st.tbT-.05&&st.mode!=='done'){var fb=st.yb+R+30;flame(CX-16,fb,14,30,0);flame(CX,fb,16,38,2);flame(CX+16,fb,14,30,4);}
      if(st.tr<st.trT-.05){
        var fy=YR+t+30,fx=a+w/2;
        [-1,1].forEach(function(s,k){flame(CX+s*fx-10,fy,12,26,k);flame(CX+s*fx,fy,14,34,k+2);flame(CX+s*fx+10,fy,12,26,k+4);});
      }
      /* the bowl (back), then the ring */
      ctx.fillStyle='#b8693f';ctx.beginPath();ctx.ellipse(CX,236,52,9,0,0,7);ctx.fill();
      ctx.fillStyle='#6d371c';ctx.beginPath();ctx.ellipse(CX,237,45,6,0,0,7);ctx.fill();
      var rc=mix('#8fa0ae','#ee7a3c',Math.pow(hr,.7));
      ctx.fillStyle=shade2(rc,-50);rr2(CX-a-w+3,YR+4,w,t,5);ctx.fill();rr2(CX+a+3,YR+4,w,t,5);ctx.fill();
      ctx.fillStyle=rc;rr2(CX-a-w,YR,w,t,5);ctx.fill();rr2(CX+a,YR,w,t,5);ctx.fill();
      ctx.strokeStyle=shade2(rc,-60);ctx.lineWidth=3;rr2(CX-a-w,YR,w,t,5);ctx.stroke();rr2(CX+a,YR,w,t,5);ctx.stroke();
      ctx.fillStyle=shade2(rc,45);rr2(CX-a-w+4,YR+3,w-8,5,2);ctx.fill();rr2(CX+a+4,YR+3,w-8,5,2);ctx.fill();
      /* the ball */
      var bc=mix('#9fb2c2','#ee6a3c',Math.pow(hb,.7)),bx=CX+(st.mode==='stuck'&&st.shake>0?Math.sin(st.clock*50)*2.2*st.shake:0),by=st.yb;
      if(hb>.05){ctx.fillStyle='rgba(255,150,60,'+(.3*hb).toFixed(2)+')';ctx.beginPath();ctx.arc(bx,by,R+8,0,7);ctx.fill();}
      circ(bx,by,R,bc,shade2(bc,-55),3);
      circ(bx-R*.35,by-R*.38,R*.2,'rgba(255,255,255,.55)');
      /* the bowl (front) hides the bottom of the ball once it has landed */
      ctx.fillStyle='#c9774a';ctx.beginPath();ctx.moveTo(CX-52,236);ctx.quadraticCurveTo(CX-50,262,CX-26,262);ctx.lineTo(CX+26,262);ctx.quadraticCurveTo(CX+50,262,CX+52,236);ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.ellipse(CX,236,52,9,0,0,Math.PI);ctx.fill();
      ctx.strokeStyle='#8f4a26';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(CX,236,52,9,0,0,Math.PI);ctx.stroke();
      /* the tongs that hold the ball */
      var gx=R*.9+st.open*16,gy=YH-R*.34-st.open*10;
      ctx.strokeStyle='#5d6772';ctx.lineWidth=5;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(CX,0);ctx.lineTo(CX-gx,gy);ctx.moveTo(CX,0);ctx.lineTo(CX+gx,gy);ctx.stroke();
      circ(CX-gx,gy,5,'#3d4752');circ(CX+gx,gy,5,'#3d4752');
      /* cold water drops */
      if(st.cool>0){
        [[CX-26,0,st.yb-R+6],[CX+2,0,st.yb-R+2],[CX+28,0,st.yb-R+6],[CX-70,YR-60,YR+4],[CX+70,YR-60,YR+4],[CX-56,YR-60,YR+4],[CX+56,YR-60,YR+4]].forEach(function(c,j){
          for(var q=0;q<2;q++){var u=(st.clock*1.7+j*.37+q*.5)%1;drop(c[0],c[1]+(c[2]-c[1])*u);}
        });
      }
      /* the idea 1: where is the edge of the hole, and does the ball fit? */
      if(st.gap){
        var ok=R<=a-.05,gc=ok?'#2e8a4f':'#d9573f';
        line2(CX-a,26,CX-a,YR+t+10,gc,3,[7,5]);line2(CX+a,26,CX+a,YR+t+10,gc,3,[7,5]);
        txt(ok?'fits!':'too wide!',CX-a-10,YR-12,17,gc,'right');
      }
      /* the two thermometers, with the mass and the width of each */
      thermo(6,'BALL',st.tb,MB,'wide '+(2*R).toFixed(1));
      thermo(402,'RING',st.tr,MR,'hole '+(2*a).toFixed(1));
      /* the idea 2: zoom in on the particles */
      if(st.part){magnifier(6,162,st.tb,mix('#6f93b8','#e2574c',hb));magnifier(402,162,st.tr,mix('#6f93b8','#e2574c',hr));}
      /* the state of things */
      var bt=bannerText();
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(130,286,260,34,12);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt(bt,260,311,22,st.mode==='stuck'?'#b04a2f':((st.mode==='done'||st.mission&&st.mode==='idle')?'#2e8a4f':'#6e4326'),'center');
      txt('Toy: change drawn 100x too big',260,335,17,'#ffffff','center');
      /* Zara and Biscuit watch */
      var bob=st.cel>0?Math.abs(Math.sin(st.cel*9))*10:0;
      var zf=st.cel>0?'cheer':(st.mode==='stuck'?'worry':((st.mode==='fall'||st.mode==='wait')?'wow':(st.mode==='done'?'cheer':'happy')));
      var zs=spr('zara',zf),ks=spr('biscuit',st.mode==='stuck'?'worry':'happy');
      if(zs.complete&&zs.naturalWidth)ctx.drawImage(zs,8,266-bob,44,73);
      if(ks.complete&&ks.naturalWidth)ctx.drawImage(ks,462,284-bob*.6,54,54);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:H,say:function(E){
      var p=E.pred,L=E.last||{};
      var tail=L.stuck?'You saw it yourself: the hot ball sat on top of the ring and would not go through.':'In the toy, a ball heated to 100 degrees is too fat for the cold ring.';
      if(p==='stuck')return 'You guessed <b>gets stuck</b>, and you were right! '+tail;
      return 'You guessed it would '+(p==='same'?'<b>fall through</b>':'<b>slip through easier</b>')+'. Not this time! '+tail+' A guess is how every scientist starts.';}},
    {who:'zara',face:'smug',holds:H,say:'In the toy, at 20 degrees the ball is 80 wide and the hole is 84. At 100 degrees the ball grows to about 88: too fat! When something takes up more room, we say it {{expand|expands}}.'},
    {who:'zara',face:'cheer',holds:H,say:'Now the ring. Heat it, and the hole grows from 84 to about 92. Every part of the ring grows, even the hole, like a hot bangle. So the cold ball drops through easily.'},
    {who:'zara',face:'smug',holds:H,say:'The jar lid works the same way. Hot water warms the metal lid, and it expands a little more than the glass under it. Like the ring’s hole, the inside of the lid gets wider, so its grip gets loose. POP!'},
    {who:'shirin',face:'happy',say:'So that is why my pickle lids pop open in hot water! The metal grows a tiny bit bigger. Now I know!'},
    {who:'zara',face:'happy',holds:H,say:'Press Cool both and the ball and ring get smaller again. Getting smaller when it cools has a name: {{contract|to contract}}. Heat makes things expand. Cooling makes them contract.'},
    {who:'zara',face:'smug',holds:H,say:'The tiny {{particle|particles}} do NOT get bigger. Switch on Show the particles: they stay the same size. A higher {{temperature}} makes them jiggle harder and push a little further apart. Dotted rings show where they sat when cold.'},
    {who:'zara',face:'cheer',holds:H,say:'That is why railway tracks and bridges have small gaps: room to expand in the sun. It is also how a thermometer works: the red liquid expands up the tube. Gases expand the most, solids the least.'},
    {who:'zara',face:'smug',holds:H,say:'The spanner? Yes, a tiny bit bigger when hot. A real steel ball as big as a tomato grows only a hair’s width when it gets 80 degrees hotter. Our toy showed it 100 times bigger. WHO heated the spanner? Still a mystery!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the HOLE get bigger? Where does the extra metal come from?',a:'Nothing is added. All the {{particle|particles}} in the ring spread a tiny bit further apart, so the whole ring grows, hole and all. Zoom in on a photo of a ring: the ring and its hole both get bigger.'},
    {q:'Does the ball get heavier when it gets bigger?',a:'No! Look at the toy: it says 250 g cold and 250 g hot. Heat does not add any stuff. The same particles just take up a little more room, so the ball is bigger but not heavier.'},
    {q:'Why do railway tracks have little gaps? Did the builders run out of rail?',a:'Ha! No. On a hot day the steel rails expand. With no gaps, they would push against each other and bend. The gaps leave room to grow. Long bridges have gaps for the same reason.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'hx-expand',q:'Zara heats ONLY the metal ring in the toy. What happens to the hole in the middle of the ring?',
      opts:[{t:'The hole gets smaller, as the metal grows inward',m:'hx-hole-shrinks'},'The hole gets bigger as the whole ring grows',{t:'The hole stays the same size, only the ring grows',m:'hx-hole-shrinks'}],a:1,
      why:'Every part of the ring expands, including the hole. In the toy the hole grew from 84 to about 92 wide. That is why the cold ball could drop through a hot ring.'},
    {type:'teach',c:'hx-expand',q:'(Biscuit asks: “Mrrow? The hot ball is bigger. Did each tiny particle in it get bigger?” What do you teach her?)',
      opts:[{t:'Yes. Each particle swells up when it is hot',m:'hx-particles-grow'},{t:'No. Heat adds new particles, so it weighs more',m:'hx-heavier'},'No. They just jiggle harder and spread out a bit'],a:2,
      why:'The particles stay the same size and no new ones are added. Hotter means they jiggle harder and push a little further apart, so the whole ball takes up more room.'},
    {type:'fill',c:'hx-expand',uses:['expand'],q:'A metal ball gets hot and takes up a little more room. We say it will ___.',
      bank:['expand','contract','melt'],a:'expand',
      why:'Getting hotter makes things take up more room. That is called expanding. Getting cooler makes them contract.'},
    {type:'order',c:'hx-uses',q:'Zara warms three things by the same number of degrees. Put them in order, from the one that expands the LEAST to the one that expands the MOST.',
      items:['A steel bar (a solid)','A cup of water (a liquid)','A balloon of air (a gas)'],
      why:'Solids expand the least and liquids a bit more. Gases expand the most, because their particles are far apart and easy to spread out.'},
    {c:'hx-uses',q:'Zara runs hot water over the metal lid of a glass jar. Why does the lid loosen?',
      opts:['The lid expands a little and grips the glass less',{t:'The glass jar shrinks, so the lid slips off',m:'hx-glass-shrinks'},'The hot water makes the lid slippery, so it turns'],a:0,
      why:'The hot water warms the metal lid. It expands a tiny bit more than the glass, so its grip gets looser. The glass does not shrink.'},
    {type:'teach',c:'hx-expand',uses:['contract'],q:'(Biscuit asks: “Mrrow? The hot ball cooled in cold water. Does it get even BIGGER, filled up with cold?” What do you teach her?)',
      opts:[{t:'Yes. The cold gets inside and fills it up, so it grows',m:'hx-cold-grows'},'No. It contracts: its particles move a bit closer',{t:'No. It stays the same size as when it was hot',m:'hx-same-size'}],a:1,
      why:'Cold is not something that fills things up. Cooling makes the particles jiggle less and move a little closer, so the ball contracts back to its smaller size.'}
  ],

  /* extra practice, used only in review */
  more:[
    {c:'hx-expand',q:'Noor takes a balloon full of air from a warm room into the freezer. What happens to it?',
      opts:[{t:'It gets bigger, as the cold fills it up',m:'hx-cold-grows'},{t:'It stays exactly the same size as before',m:'hx-same-size'},'It gets smaller, as particles move closer'],a:2,
      why:'Cooling makes the particles jiggle less and move closer. The air takes up less room.'},
    {c:'hx-expand',q:'Zara puts a metal ring in ice. What happens to the hole in the middle of the ring?',
      opts:['It gets a tiny bit smaller, like the ring',{t:'It gets bigger, as the metal shrinks away',m:'hx-hole-shrinks'},{t:'It stays exactly the same size as before',m:'hx-same-size'}],a:0,
      why:'The whole ring contracts when it cools, hole and all. The change is very small.'},
    {c:'hx-uses',q:'Sami heats a steel spoon, a pan of water and a bag of air. Which of them can expand?',
      opts:[{t:'Only the steel spoon can expand',m:'hx-metal-only'},'The spoon, the water and the air','Only the water and the air can'],a:1,
      why:'Solids, liquids and gases all expand when heated. It is not only metals.'},
    {c:'hx-uses',q:'A thermometer with red liquid is moved from a warm room into iced water. What does the red line do?',
      opts:[{t:'It climbs, as the glass shrinks and squeezes',m:'hx-glass-shrinks'},{t:'It stays put, as only metals change size',m:'hx-metal-only'},'It drops, as the liquid takes up less room'],a:2,
      why:'The liquid contracts as it cools. It needs less room, so it goes back down the tube.'}
  ],

  /* warm-ups used later: different objects, no toy needed */
  recall:[
    {type:'num',c:'hx-expand',q:'A brass key reads 40 g on a kitchen scale when it is cold. Hot water warms it a lot. What does the scale read now, in grams?',
      a:40,unit:'g',min:0,max:100,step:5,wrong:{'45':'hx-heavier','50':'hx-heavier','60':'hx-heavier'},
      why:'Heating adds nothing and takes nothing away. The key expands a tiny bit, but it is the same stuff, so the scale still reads 40 g.'},
    {c:'hx-uses',q:'A thermometer has red liquid in a thin glass tube. You put it in a hot drink and the red line climbs. Why?',
      opts:[{t:'The glass tube shrinks and squeezes the liquid upward',m:'hx-glass-shrinks'},'The liquid expands and takes up more room',{t:'Each liquid particle swells up and fills the tube',m:'hx-particles-grow'}],a:1,
      why:'Heat makes the liquid expand. It needs more room, and the only way to go is up the thin tube. The tube does not shrink, and the particles do not get bigger.'},
    {type:'teach',c:'hx-uses',q:'(Biscuit asks: “Mrrow? A steel bridge and a concrete bridge both have gaps. Does the concrete one need them?” What do you teach her?)',
      opts:[{t:'No. Only metal things expand, not concrete',m:'hx-metal-only'},{t:'No. The gaps are mistakes, so it does not need them',m:'hx-gap-wrong'},'Yes. Concrete also expands a little in the hot sun'],a:2,
      why:'Concrete is a solid, and solids expand when they get hot. So a concrete bridge needs gaps too. They are on purpose, not mistakes.'},
    {type:'fill',c:'hx-expand',uses:['contract'],q:'A hot iron nail is dropped into cold water. As it cools it gets a tiny bit smaller. We say it ___.',
      bank:['expands','contracts','melts'],a:'contracts',
      why:'Cooling makes things take up less room. That is called contracting: the particles jiggle less and move a little closer together.'}
  ],

  gadget:{id:'jar',name:'Pickle Jar Lid',line:'Back home, Khala Zara hangs the pickle jar on the wall, with its lid just resting on top. “For hot-water emergencies,” she says. “And Biscuit, the pickle is NOT for cats.”'},

  /* the cliffhanger: leads into chapter 7 (conduction) */
  next:{
    beats:[
      {who:'narrator',holds:H,scene:'kitchen',say:'That evening Auntie Shirin invited everyone down to her stall kitchen for chai, to celebrate the open jar. Sami was in charge of stirring. He grabbed the metal spoon left in the pot.'},
      {who:'sami',face:'worry',holds:H,say:'OUCH! OUCH! OUCH! Hot, hot, HOT! The spoon bit me!'},
      {who:'noor',face:'smug',holds:H,say:'I am stirring with the wooden spoon, thank you. Same pot. Same chai. No ouch. I did not even need a cloth.'},
      {who:'sami',face:'think',holds:H,say:'But the spoon was only sitting in the pot! Why does the metal one burn my hand and the wooden one does not?'}
    ],
    teaser:'Metal spoon, wooden spoon, one very sore finger…'
  }
});
})();
