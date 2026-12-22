/* Physics Lab next: chapter 8, "The Kite That Rose" (convection). Serial: "The Case of the Hot Spanner". World 2 "Hot & Tiny", room 2.3.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'convection',w:'convection',say:'kun-VEK-shun',room:'2.3',mean:'When the warmer part of a liquid or a gas floats up and the cooler part sinks, round and round in a loop.',ex:'Convection makes the smoke from the chai stove rise and swirl.',root:'From the Latin "convehere", which means "to carry together". Think of a vehicle, which carries things.',ur:'حمل',formal:'Convection is the transfer of thermal energy by the movement of a fluid. The warmer part of the fluid expands, becomes less dense and rises. Cooler, denser fluid sinks to take its place. This sets up a convection current. Convection cannot happen in a solid.'});
PL.word({id:'fluid',w:'fluid',say:'FLOO-id',room:'2.3',mean:'Anything that can flow. Liquids and gases are both fluids. Water, milk and air are all fluids.',ex:'Air is a fluid, so smoke can drift and swirl in it.',root:'From the Latin "fluere", which means "to flow". Think of fluent, when words flow easily.',ur:'سیال',formal:'A fluid is a liquid or a gas. Its particles can move past each other, so it can flow. A solid is not a fluid.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'hv-convection',name:'Convection: warm rises, cool sinks',world:'heat',room:'2.3',
  sum:'In a liquid or gas, the warmer part expands, gets lighter for its size and floats up, while cooler fluid sinks to take its place. This goes round and round in a loop called a convection current.',
  dinner:'Why does the steam above a mug of hot chai go up and not down? And what happens to the air around the mug as the steam rises? (Warm air rises and cooler air moves in underneath.)',
  home:'Ask a grown-up to make a mug of hot chai. Cut a thin spiral from tissue paper and hang it from a thread. Hold it a hand’s width above the mug: it turns slowly as the warm air rises. Hold it beside the mug and it hardly moves.'});
NEXT.concept({id:'hv-where',name:'Convection happens in fluids, not solids',world:'heat',room:'2.3',
  sum:'Convection only happens in liquids and gases, which can flow and carry warmth with them. A solid cannot flow, so it has no convection. That is why a heater goes low in a room and a freezer box goes high in a fridge.',
  dinner:'In a fridge, should the freezer box go at the top or at the bottom, and why? And where should a heater go in a room? (Cold air sinks, so the freezer goes at the top. Warm air rises, so the heater goes low.)',
  home:'Ask a grown-up to heat water in a clear pan on a low flame, with a few tea leaves in it. Stand a step back and watch the leaves rise in the middle and sink at the sides. Would that happen in a block of set jelly? Why not?'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'hv-heat-rises',c:'hv-convection',
  kid:'Lots of people say “heat rises”. But heat is not a thing that floats. It is the WARM AIR (or warm water) that rises, because it has expanded and got lighter for its size. The thermal energy just rides along inside it.',
  parent:'Your child may think heat itself floats upwards, instead of warm air or water moving up because it is lighter for its size than the cooler fluid around it.',
  talk:'Ask: “If I warm a metal bar, does the heat float out of the top?” Then look at a candle, where the warm AIR above the flame really does float up.'});
NEXT.misc({id:'hv-cold-heavy',c:'hv-convection',
  kid:'Lots of people think cold air sinks because it is “full of cold”. But cold is not a stuff. Cool air is just air whose particles are packed closer together, so a blob of it is heavier for its size than a blob of warm air.',
  parent:'Your child may think cold is a substance that fills the air and weighs it down, instead of seeing cooler air as more closely packed particles.',
  talk:'Draw the same ten dots squeezed into a small box and spread out in a big box. Ask: “Which box is heavier for its size? Which one is the cool air?”'});
NEXT.misc({id:'hv-lighter-particles',c:'hv-convection',
  kid:'Lots of people think warm air rises because its particles get lighter. But every particle weighs exactly the same. Warm air has the same particles, just spread out, so there are fewer of them in each blob of air.',
  parent:'Your child may think heating makes the particles themselves lighter. The particles stay the same. They spread apart, so the fluid becomes less dense.',
  talk:'Ask: “If the particles are the same, why is a blob of warm air lighter for its size?” (They are spread out, so fewer of them fit in the same space.)'});
NEXT.misc({id:'hv-solid-conv',c:'hv-where',
  kid:'Lots of people think convection can happen in anything, even a metal spoon. But convection needs something that can FLOW, like a liquid or a gas. In a solid the particles stay in their places, so warmth creeps along by conduction instead.',
  parent:'Your child may think convection can happen in a solid. It needs a fluid, because the warm part has to move around and carry its thermal energy with it.',
  talk:'Ask: “Can the hot end of a metal spoon float up to the top, like warm air?” Then ask what a solid cannot do that a liquid or a gas can do.'});
NEXT.misc({id:'hv-heater-top',c:'hv-where',
  kid:'Lots of people think a heater should go up high, or that it does not matter where it goes. But warm air rises, so a heater up high only warms the ceiling. Low down, it starts a loop that warms the whole room. Cold things work best up high, because cool air sinks.',
  parent:'Your child may think the height of a heater or a cold box does not matter, or that a heater works best near the ceiling.',
  talk:'Ask: “Where does warm air go? So where should we put a heater to warm the whole room? And where should the ice go in a cool box?”'});
NEXT.misc({id:'hv-one-way',c:'hv-convection',
  kid:'Lots of people think the warm air just goes up and up, and that is the end. But the air has to go somewhere! At the top it cools, then it sinks, and it comes back to be warmed again. That loop is a convection current.',
  parent:'Your child may see only the rising part, not the whole loop in which cooler fluid sinks and takes the place of the warm fluid.',
  talk:'Ask: “When the warm air leaves the bottom, what takes its place? And what happens to the warm air when it reaches the ceiling?”'});

/* tiny pictures of the glass box for the prediction buttons */
function boxIcon(inner){return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="10" y="14" width="80" height="64" rx="9" fill="#fff6dc" stroke="#8a5530" stroke-width="5"/>'+inner+'</svg>';}
function pth(d,col){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';}
var ICON_LOOP=boxIcon(pth('M25 64 V32 M18 40 L25 31 L32 40','#e2574c')+pth('M33 27 H67 M59 20 L68 27 L59 34','#f29a4a')+pth('M75 30 V62 M68 54 L75 63 L82 54','#3f87c9')+pth('M67 66 H33 M41 59 L32 66 L41 73','#6fb1e0'));
var ICON_UP=boxIcon(pth('M28 66 V32 M21 40 L28 31 L35 40','#e2574c')+pth('M50 66 V32 M43 40 L50 31 L57 40','#e2574c')+pth('M72 66 V32 M65 40 L72 31 L79 40','#e2574c'));
var ICON_STILL=boxIcon('<g fill="#e8dcc6" stroke="#8a5530" stroke-width="2.5"><circle cx="28" cy="36" r="6"/><circle cx="50" cy="30" r="6"/><circle cx="72" cy="38" r="6"/><circle cx="34" cy="62" r="6"/><circle cx="58" cy="56" r="6"/><circle cx="76" cy="64" r="6"/></g>');

NEXT.episode({
  id:'hot-convect',title:'The Kite That Rose',world:'heat',scene:'park',room:'2.3',
  concepts:['hv-convection','hv-where'],
  words:['convection','fluid'],

  /* 1. the story hook: picks up from the spoon chapter. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Everyone stared up. The smoke from Khala Zara’s stove curled and swirled, and Sami’s kite crept higher. Biscuit watched from a park bench, well away from the stove. Her head went round with the smoke, and she tipped off.'},
    {who:'sami',face:'wow',say:'Khala, my kite is STILL climbing! Nobody is holding it, and there is no wind at all. Is it magic?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Not magic. Magic is just science that has not finished its chai. There is a reason. Something is pushing that kite up.'},
    {who:'narrator',say:'Away from the stove, Mr Gurgle sat on a warm paving stone. He fluffed up his feathers until he looked like a round grey cushion with a beak. He closed his eyes.'},
    {who:'gurgle',face:'happy',say:'Hroo.'},
    {who:'noor',face:'think',say:'Wait. Smoke goes up. The kite goes up. And the spanner was hot. Maybe the stove warmed the air, and the air carried the heat all the way to the spanner!'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A clever guess! But my stove is here, and Mr Gurgle’s nest is far away behind the water tank on the roof. First we must find out what warm air really DOES. To my glass box!'},
    {who:'sami',face:'worry',say:'But why does smoke go UP? Why not sideways, or down? And what does the cool air do while the warm air is busy going up?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s glass box is full of air. A heater sits at the bottom on the left and a bag of ice at the top on the right. Little dots show blobs of air (each dot is a whole blob, not one tiny particle). What will the dots do?',
    c:'hv-convection',truth:'loop',
    opts:[
      {k:'loop',label:'Go round and round',icon:ICON_LOOP},
      {k:'allup',label:'All float up',icon:ICON_UP,m:'hv-one-way'},
      {k:'still',label:'Stay still',icon:ICON_STILL}
    ]
  },
  toyTip:'Press GO and watch, then try wax in the box, or put the heater up high and the ice down low.',

  /* 3. the toy: a glass box with a heater, some ice, and dots that show blobs of air or water */
  toy:function(api){
    var st=api.state;
    var BX=76,BY=46,BW=424,BH=214,BAND=28,RUN=8,COLS=10,ROWS=6,VV=75,RH=50,RI=60,HW=104;
    var X0=BX+8,Y0=BY+BAND,W=BW-16,H=BH-2*BAND;           /* the space between lid and base, where the dots live */
    var HX=BX+12,PX=HX+HW/2,PY=Y0+38;                      /* the paper pinwheel hangs above the heater */
    var NEU=[238,232,220],WARM=[226,87,76],COOL=[63,135,201];
    var NB=[[-1,0],[1,0],[0,-1],[0,1]];
    var FILL={1:'AIR',2:'WATER',3:'WAX (a solid)'};
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    function spr(who,f,h){var s=ART.charSprite(who,f,h||'');return s.complete&&s.naturalWidth?s:null;}
    ['happy','wow','think','cheer'].forEach(function(f){ART.charSprite('zara',f,'mug');});
    ['happy','wow'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    st.fill=1;st.heat=2;st.ice=1;st.flip=false;st.arr=false;
    st.mode='idle';st.t=0;st.S=0;st.Sfinal=0;st.clock=0;st.spin=0;st.om=0;st.celeb=0;
    st.sawLoop=false;st.sawWax=false;st.sawFlip=false;
    st.dots=[];
    var a0,b0;
    for(b0=0;b0<ROWS;b0++)for(a0=0;a0<COLS;a0++)st.dots.push({i:a0,j:b0,hx:X0+(a0+.5)*W/COLS,hy:Y0+(b0+.5)*H/ROWS,jx:(Math.random()-.5)*14,jy:(Math.random()-.5)*10,x:0,y:0,T:.5,wx:0,wy:0,ph:Math.random()*6.3});

    function reset(){
      st.mode='idle';st.t=0;st.S=0;st.Sfinal=0;st.om=0;st.celeb=0;
      st.dots.forEach(function(d){var s=st.fill===3?0:1;d.x=d.hx+d.jx*s;d.y=d.hy+d.jy*s;d.T=.5;d.wx=0;d.wy=0;});
    }
    reset();
    api.cleanup=function(){reset();};

    /* where the heater and the ice are (in the base or in the lid) */
    function hRect(){return {x:HX,y:st.flip?BY+2:BY+BH-BAND+2,w:HW,h:BAND-4};}
    function iRect(){var w=st.ice>0?44*st.ice:84;return {x:BX+BW-12-w,y:st.flip?BY+BH-BAND+2:BY+2,w:w,h:BAND-4};}
    function dRect(px,py,r){var dx=Math.max(r.x-px,0,px-(r.x+r.w)),dy=Math.max(r.y-py,0,py-(r.y+r.h));return Math.sqrt(dx*dx+dy*dy);}
    function heatT(){return .5+.5*st.heat/3;}
    function iceT(){return .5-.5*st.ice/3;}
    /* a fluid goes round only when warm stuff is low (it can rise) or cold stuff is high (it can sink). A solid never goes round. */
    function target(){return (st.fill===3||st.flip)?0:clamp(.28*st.heat+.22*st.ice,0,1);}
    /* the loop: up on the left, along the top, down on the right, back along the bottom */
    function flowAt(x,y,S){
      var a=Math.PI*(x-X0)/W,b=Math.PI*(y-Y0)/H;
      return {u:VV*S*(W/H)*Math.sin(a)*Math.cos(b),v:-VV*S*Math.cos(a)*Math.sin(b)};
    }
    function move(d,dt){
      var S=st.S,f=flowAt(d.x,d.y,S),m=flowAt(d.x+f.u*dt/2,d.y+f.v*dt/2,S),k=Math.pow(.9,dt*30),g=Math.sqrt(dt*30);
      var amp=3+11*(1-clamp(S,0,1));
      d.wx=d.wx*k+(Math.random()-.5)*amp*g;d.wy=d.wy*k+(Math.random()-.5)*amp*g;
      d.x=clamp(d.x+(m.u+d.wx)*dt,X0+4,X0+W-4);d.y=clamp(d.y+(m.v+d.wy)*dt,Y0+4,Y0+H-4);
    }
    function warm(d,dt){
      var w;
      if(st.heat>0){w=clamp(1-dRect(d.x,d.y,hRect())/RH,0,1);d.T+=(heatT()-d.T)*Math.min(1,2.6*w*dt);}
      if(st.ice>0){w=clamp(1-dRect(d.x,d.y,iRect())/RI,0,1);d.T+=(iceT()-d.T)*Math.min(1,3*w*dt);}
      d.T+=(.5-d.T)*Math.min(1,.22*dt);
    }
    /* in the wax nothing moves: the warmth only creeps from one dot to the next */
    function conduct(dt){
      var Tn=[],h=st.heat>0?hRect():null,ic=st.ice>0?iRect():null;
      st.dots.forEach(function(d,n){
        var s=0,c=0,t,w;
        NB.forEach(function(o){var a=d.i+o[0],b=d.j+o[1];if(a>=0&&a<COLS&&b>=0&&b<ROWS){s+=st.dots[b*COLS+a].T;c++;}});
        t=d.T+(s/c-d.T)*Math.min(1,.5*dt);
        if(h){w=clamp(1-dRect(d.hx,d.hy,h)/RH,0,1);t+=(heatT()-t)*Math.min(1,2.6*w*dt);}
        if(ic){w=clamp(1-dRect(d.hx,d.hy,ic)/RI,0,1);t+=(iceT()-t)*Math.min(1,3*w*dt);}
        Tn[n]=t;
      });
      st.dots.forEach(function(d,n){d.T=Tn[n];});
    }

    function reactText(){
      var any=st.heat>0||st.ice>0;
      if(!any)return 'No heater and no ice, so nothing is warm or cool. And nothing moves.';
      if(st.fill===3)return 'Look at the wax! The dots only wiggle on the spot. A little colour creeps along, but nothing goes round. A solid cannot flow.';
      if(st.flip){
        if(st.heat>0&&st.ice>0)return 'The heater is up high and the ice is down low. The warm dots stay at the top and the cool dots stay at the bottom, so nothing goes round!';
        if(st.heat>0)return 'The heater is up high. The warm dots stay at the top, and nothing goes round!';
        return 'The ice is down low. The cool dots stay at the bottom, and nothing goes round!';
      }
      if(st.heat>0&&st.ice>0)return 'Red dots rose over the heater and blue dots sank by the ice. The pinwheel spun round. That is a loop!';
      if(st.heat>0)return 'Heater only this time. The red dots still rise, cool down on the far side and sink. The box still goes round!';
      return 'Ice only this time. The blue dots sink and push the others along. The box still goes round!';
    }
    function finish(){
      var S0=target(),any=st.heat>0||st.ice>0,loop=S0>0&&any;
      st.mode='done';st.Sfinal=S0;st.S=0;st.celeb=loop?2.4:0;
      if(loop)st.sawLoop=true;
      if(st.fill===3&&any)st.sawWax=true;
      if(st.flip&&any&&st.fill!==3)st.sawFlip=true;
      if(loop)SFX.ding();else SFX.almost();
      api.ran({fill:st.fill,heat:st.heat,ice:st.ice,flip:st.flip,loop:loop,sawLoop:st.sawLoop,sawWax:st.sawWax,sawFlip:st.sawFlip});
      api.say(reactText(),'zara');
    }
    function go(){reset();st.mode='run';st.t=0;if(target()>0)SFX.whoosh();else SFX.tap();}
    function change(){reset();SFX.pop();}

    api.stepper('Fill the box',1,3,1,function(v){st.fill=v;change();});
    api.stepper('Heater',0,3,2,function(v){st.heat=v;change();});
    api.stepper('Ice',0,3,1,function(v){st.ice=v;change();});
    api.toggle('🙃 Heater up, ice down',function(on){st.flip=on;change();});
    api.button('🔥 GO!',go,'go big');
    api.toggle('➡ Show the arrows',function(on){st.arr=on;});

    api.onTick(function(dt){
      st.clock+=dt;if(st.celeb>0)st.celeb-=dt;
      if(st.mode==='run'){
        st.t+=dt;st.S=target()*clamp(st.t/1.2,0,1);
        if(st.fill===3)conduct(dt);
        else st.dots.forEach(function(d){move(d,dt);warm(d,dt);});
        if(st.t>=RUN)finish();
      }
      /* the pinwheel turns as fast as the air rises past it */
      var fl=flowAt(PX,PY,st.S),want=clamp(-fl.v*.22,0,14);
      st.om+=(want-st.om)*Math.min(1,dt*4);st.spin+=st.om*dt;
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function mixc(a,b,t){return [Math.round(a[0]+(b[0]-a[0])*t),Math.round(a[1]+(b[1]-a[1])*t),Math.round(a[2]+(b[2]-a[2])*t)];}
    function colorOf(T){var c=T>=.5?mixc(NEU,WARM,clamp((T-.5)*3,0,1)):mixc(NEU,COOL,clamp((.5-T)*3,0,1));return 'rgb('+c[0]+','+c[1]+','+c[2]+')';}
    function glow(cx,cy,col,a){
      var g=ctx.createRadialGradient(cx,cy,4,cx,cy,90);
      g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');
      ctx.fillStyle=g;ctx.fillRect(cx-90,cy-90,180,180);
    }
    function statusText(){return st.mode==='idle'?'Press GO!':(st.mode==='run'?'Watch…':'Done!');}
    function drawArrows(){
      var tgt=st.mode==='done'?st.Sfinal:target(),w=4+5*tgt;
      if(st.mode==='idle'){chip('Press GO to see the arrows',288,156,'center','rgba(255,253,246,.95)','#17395c');return;}
      ctx.globalAlpha=st.mode==='run'?clamp(st.t,0,1):1;
      if(tgt<=0){chip('Nothing goes round',288,156,'center','rgba(255,253,246,.95)','#b04a2f');ctx.globalAlpha=1;return;}
      arrow(196,214,196,100,'#e2574c',w);arrow(230,92,350,92,'#f29a4a',w);
      arrow(386,100,386,214,'#3f87c9',w);arrow(350,216,230,216,'#6fb1e0',w);
      chip('Warm rises',206,150,'left','rgba(255,253,246,.95)','#b03a30');
      chip('Cool sinks',376,192,'right','rgba(255,253,246,.95)','#2a6aa6');
      ctx.globalAlpha=1;
    }

    api.onDraw(function(){
      var i,d,k,a,fl,h=hRect(),ic=iRect(),dx,dy;
      /* sky and rooftop floor */
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* the little table */
      ctx.fillStyle='rgba(60,30,10,.18)';ctx.beginPath();ctx.ellipse(BX+BW/2,334,BW/2,8,0,0,7);ctx.fill();
      ctx.fillStyle='#6e4326';ctx.fillRect(BX-2,BY+BH+10,10,66);ctx.fillRect(BX+BW-8,BY+BH+10,10,66);
      ctx.fillStyle='#8a5530';rr2(BX-10,BY+BH,BW+20,14,4);ctx.fill();
      /* the glass box: air, water or wax, with a lid and a base */
      ctx.save();rr2(BX,BY,BW,BH,12);ctx.clip();
      ctx.fillStyle=st.fill===1?'#fff9ee':(st.fill===2?'#cdeaf2':'#f3d27a');ctx.fillRect(BX,BY,BW,BH);
      if(st.heat>0)glow(h.x+h.w/2,st.flip?h.y+h.h:h.y,'255,140,50',.16*st.heat);
      if(st.ice>0)glow(ic.x+ic.w/2,st.flip?ic.y:ic.y+ic.h,'90,170,235',.12*st.ice);
      ctx.fillStyle='#cdbba0';ctx.fillRect(BX,BY,BW,BAND);ctx.fillRect(BX,BY+BH-BAND,BW,BAND);
      ctx.fillStyle='#a99274';ctx.fillRect(BX,BY+BAND-3,BW,3);ctx.fillRect(BX,BY+BH-BAND,BW,3);
      ctx.restore();
      /* the heater */
      rr2(h.x,h.y,h.w,h.h,6);ctx.fillStyle=st.heat>0?'#5a3f36':'#8b807a';ctx.fill();
      if(st.heat>0){ctx.fillStyle='rgba(255,'+(170-st.heat*30)+',40,'+(.5+.15*st.heat)+')';rr2(h.x+4,st.flip?h.y+h.h-5:h.y+1,h.w-8,4,2);ctx.fill();}
      txt(st.heat>0?'HEATER':'HEATER off',h.x+h.w/2,h.y+h.h-6,17,st.heat>0?'#ffe2c2':'#efe9e4','center');
      /* the ice */
      if(st.ice>0){
        rr2(ic.x,ic.y,ic.w,ic.h,6);ctx.fillStyle='#bfe6ff';ctx.fill();ctx.strokeStyle='#7bb8e0';ctx.lineWidth=2;ctx.stroke();
        txt('ICE',ic.x+ic.w/2,ic.y+ic.h-6,17,'#17539a','center');
      }else{
        ctx.setLineDash([5,4]);rr2(ic.x,ic.y,ic.w,ic.h,6);ctx.strokeStyle='#8c7f72';ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([]);
        txt('ICE off',ic.x+ic.w/2,ic.y+ic.h-6,17,'#6e5f52','center');
      }
      /* the dots: blobs of air, water or wax. The colour shows how warm each blob is */
      if(st.mode==='run'&&st.S>.05){
        /* a little tail behind each blob shows which way it is going */
        ctx.lineCap='round';ctx.lineWidth=7;
        for(i=0;i<st.dots.length;i++){
          d=st.dots[i];fl=flowAt(d.x,d.y,st.S);
          ctx.strokeStyle=colorOf(d.T);ctx.globalAlpha=.4;
          ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x-fl.u*.2,d.y-fl.v*.2);ctx.stroke();
        }
        ctx.globalAlpha=1;
      }
      for(i=0;i<st.dots.length;i++){
        d=st.dots[i];dx=d.x;dy=d.y;
        if(st.fill===3){dx+=Math.sin(st.clock*9+d.ph)*1.6;dy+=Math.cos(st.clock*8+d.ph*1.3)*1.6;}
        circ(dx,dy,6,colorOf(d.T),'rgba(70,40,20,.5)',1.5);
      }
      /* the paper pinwheel */
      line2(PX,Y0,PX,PY,'#6e4326',2);
      var pc=['#e2574c','#f2b134','#3f87c9','#5fa84f'];
      for(k=0;k<4;k++){
        a=st.spin+k*Math.PI/2;
        ctx.fillStyle=pc[k];ctx.beginPath();ctx.moveTo(PX,PY);ctx.lineTo(PX+19*Math.cos(a),PY+19*Math.sin(a));ctx.lineTo(PX+15*Math.cos(a+1.15),PY+15*Math.sin(a+1.15));ctx.closePath();ctx.fill();
      }
      circ(PX,PY,3.5,'#6e4326');
      /* the glass edge */
      rr2(BX,BY,BW,BH,12);ctx.strokeStyle='#7f9db3';ctx.lineWidth=5;ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(BX+14,BY+BAND+10);ctx.lineTo(BX+14,BY+BAND+56);ctx.stroke();
      if(st.arr)drawArrows();
      /* the top bar: what is inside, how long is left, what is happening */
      chip(FILL[st.fill],BX,30,'left','rgba(255,253,246,.95)','#17395c',20);
      chip(statusText(),BX+BW,30,'right','rgba(255,253,246,.95)','#17395c',20);
      var pr=st.mode==='idle'?0:(st.mode==='done'?1:clamp(st.t/RUN,0,1));
      ctx.fillStyle='rgba(255,253,246,.9)';rr2(262,18,100,14,7);ctx.fill();
      if(pr>0){ctx.fillStyle='#f29a4a';rr2(262,18,Math.max(14,100*pr),14,7);ctx.fill();}
      ctx.strokeStyle='#6e4326';ctx.lineWidth=2;rr2(262,18,100,14,7);ctx.stroke();
      /* Khala Zara and Mr Gurgle watch */
      var tg=st.mode==='done'?st.Sfinal:target();
      var zf=st.mode==='idle'?'happy':(tg>0?(st.mode==='run'?'wow':'cheer'):'think');
      var zs=spr('zara',zf,'mug'),zb=st.celeb>0?Math.abs(Math.sin(st.celeb*9))*8:0;
      if(zs)ctx.drawImage(zs,12,250-zb,48,80);
      var gs=spr('gurgle',st.mode==='run'&&tg>0?'wow':'happy','');
      if(gs)ctx.drawImage(gs,BX+BW-70,282,52,52);
      /* the colour key */
      var lg=ctx.createLinearGradient(172,0,368,0);
      lg.addColorStop(0,'rgb(63,135,201)');lg.addColorStop(.5,'rgb(238,232,220)');lg.addColorStop(1,'rgb(226,87,76)');
      ctx.fillStyle=lg;rr2(172,296,196,14,7);ctx.fill();ctx.strokeStyle='rgba(70,40,20,.5)';ctx.lineWidth=2;ctx.stroke();
      txt('cool',164,310,17,'#4a2410','right');txt('warm',376,310,17,'#4a2410','left');
      txt(st.fill===1?'Each dot is a blob of air':(st.fill===2?'Each dot is a blob of water':'Each dot is a bit of wax'),270,332,17,'#4a2410','center');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='loop'?'You guessed <b>round and round</b>. Right!':(p==='allup'?'You guessed they would <b>all float up</b>. Not quite!':'You guessed <b>nothing moves</b>. Not this time!');
      var tail=(L.loop&&L.heat>0&&L.ice>0)?' You saw it. The dots over the heater turned red and floated up. The dots by the ice turned blue and sank. The whole box went round.':' With the heater at the bottom and the ice at the top, the dots over the heater turn red and float up. The dots by the ice turn blue and sink. The whole box goes round.';
      return head+tail;}},
    {who:'noor',face:'worry',say:'But WHY did the warm dots go up? Nobody pushed them! I have read six books about this. They all say hot air rises. None of them say WHY. I am very cross with those books.'},
    {who:'zara',face:'cheer',say:'My box draws the pattern. Real air has a reason. Warm air {{expand|expands}}, so its {{particle|particles}} spread out. Each one weighs the same, but a warm blob has fewer. So it is lighter for its size than cool air, and it floats up.'},
    {who:'zara',face:'smug',say:'Cool air is the opposite. Its particles are closer together, so a cool blob is heavier for its size than a warm one, and it sinks. That is why a heater goes LOW in a room, and a freezer box goes HIGH in a fridge.'},
    {who:'zara',face:'cheer',say:'Warm goes up, cools, sinks and comes back to the heater. Round and round! That loop is a {{convection|convection current}}. It happens in any {{fluid}}, which means a liquid or a gas, like air or water.'},
    {who:'zara',face:'think',say:'Now the wax. Its dots only wiggle on the spot, because a {{solid}} cannot flow. A little colour creeps along, but nothing goes round. So there is no convection in a solid.'},
    {who:'sami',face:'wow',say:'So that is why my kite climbed! The stove warmed the air above it, and the warm air floated up and took the kite along. And the smoke is only a passenger in that rising air!'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Now, my spanner. Could warm air carry the stove’s heat to it? No. The stove’s warm air goes straight UP into the sky, not all the way back across town to the nest. Convection is a clue, but not the whole answer.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does warm air go UP? Is it the heat that floats?',a:'Not the heat! It is the warm AIR that rises. Warm air {{expand|expands}}, so its {{particle|particles}} spread out and a blob of it is lighter for its size. The cooler, heavier air around it squeezes underneath and shoves it up, like a beach ball let go under water. The {{thermal-energy|thermal energy}} just rides along inside.'},
    {q:'Why did my kite climb with no wind at all?',a:'The stove warmed the air above it. That warm air {{expand|expanded}} and rose in an invisible stream. A light kite in the stream is lifted up, even when there is no wind. Big birds also ride rising warm air, so they can climb without flapping.'},
    {q:'Why can a liquid or a gas do this, but not a solid?',a:'In a {{solid}} the {{particle|particles}} are locked in place. They can only jiggle on the spot, so they cannot travel and carry the warmth. It creeps through slowly by {{conduction}} instead. A liquid or a gas can flow, so its warm part can move away and carry its warmth with it.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'order',c:'hv-convection',q:'Zara’s heater sits at the bottom of a box of air. Put one trip round the loop in order, starting at the heater.',
      items:['The heater warms the air just above it','The warm air expands and floats up','Up high it cools and moves along','The cool air sinks and slides back'],
      why:'First the heater warms the air. Warm air expands, so it is lighter for its size and rises. Up high it cools. Cool air is heavier for its size, so it sinks and slides back to the heater. Then it all starts again.'},
    {type:'fill',c:'hv-convection',uses:['convection'],q:'Warm air rises, cool air sinks, and the air goes round in a loop. That loop is called a ___ current.',
      bank:['conduction','convection','expansion'],a:'convection',
      why:'The loop of rising warm fluid and sinking cool fluid is a convection current. Conduction is different: it is warmth creeping along a solid.'},
    {type:'teach',c:'hv-convection',q:'(Biscuit asks: “Mrrow? Why does a blob of warm air float UP?” What do you teach her?)',
      opts:[{t:'Its particles have become lighter, so they float',m:'hv-lighter-particles'},'It has expanded, so it is lighter for its size',{t:'Heat is a thing that floats upwards by itself',m:'hv-heat-rises'}],a:1,
      why:'Warm air expands. The same particles spread over more room, so a blob of it is lighter for its size. The cool air around it is heavier for its size. The particles themselves do not get lighter.'},
    {c:'hv-where',q:'Zara’s workshop is cold. She wants it to warm up quickly. Where is the best place for the heater?',
      opts:[{t:'High up in the room, by the ceiling',m:'hv-heater-top'},{t:'Anywhere, it makes no difference',m:'hv-heater-top'},'Low down in the room, near the floor'],a:2,
      why:'Warm air rises. A heater low down warms the air, the warm air floats up, and cooler air slides in to be warmed. The whole room gets warm. A heater near the ceiling would only warm the ceiling.'},
    {type:'num',c:'hv-where',uses:['fluid'],q:'Zara has five things at the picnic: milk, a block of butter, a steel spoon, the air by the stove, and juice. How many of them can have a convection current?',
      a:3,unit:'things',min:0,max:5,step:1,wrong:{'4':'hv-solid-conv','5':'hv-solid-conv'},
      why:'Convection needs something that can flow. Milk, juice and air are fluids, so that is three. The butter and the spoon are solids, so their particles cannot move around.'},
    {think:'Why do you think a fridge has its freezer box at the TOP? Think about where the cold air goes.',peek:'The air next to the freezer box gets cold. Cold air is heavier for its size, so it sinks and flows down over the food. Warmer air rises up to the freezer box to be cooled. That loop keeps the whole fridge cold.',c:'hv-where'}
  ],

  /* extra practice, used only in review */
  more:[
    {c:'hv-convection',q:'A pan of water is heated from below. Why does the water at the bottom move up?',
      opts:[{t:'Each of its particles weighs less when warm',m:'hv-lighter-particles'},'It expands, so it is lighter for its size',{t:'Heat floats up by itself and drags it along',m:'hv-heat-rises'}],a:1,
      why:'Warm water expands and gets lighter for its size. The particles weigh the same as before.'},
    {c:'hv-convection',q:'Warm air from a heater has just reached the ceiling. What happens to it next?',
      opts:[{t:'It stays up there, as warm air only goes up',m:'hv-one-way'},{t:'It drops because it fills up with heavy cold',m:'hv-cold-heavy'},'It cools, sinks and comes back round again'],a:2,
      why:'Up high the air cools. Its particles move closer, so it sinks. This makes a loop.'},
    {c:'hv-where',q:'In which of these can warmth be carried round by a convection current?',
      opts:['The water in a big bath',{t:'The iron in a long bar',m:'hv-solid-conv'},{t:'The brick in a thick wall',m:'hv-solid-conv'}],a:0,
      why:'Water can flow, so it can have a convection current. Iron and brick are solids and cannot flow.'},
    {c:'hv-where',q:'A machine blows out cool air. Where should it go to cool a whole hot room?',
      opts:[{t:'Down low, so that its cool air floats up',m:'hv-heater-top'},'High up, so that its cool air sinks down',{t:'Anywhere, as the spot makes no difference',m:'hv-heater-top'}],a:1,
      why:'Cool air is heavier for its size, so it sinks. From high up it moves down through the room.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'hv-convection',q:'A hot-air balloon has a burner that heats the air inside it. Why does the balloon float up?',
      opts:['The warm air inside is lighter for its size',{t:'Heat floats up and drags the balloon with it',m:'hv-heat-rises'},{t:'The air inside is made of lighter particles',m:'hv-lighter-particles'}],a:0,
      why:'The burner warms the air inside. It expands, so it is lighter for its size than the cool air outside, and the balloon floats up. The particles do not get lighter. They spread out.'},
    {type:'fill',c:'hv-where',uses:['fluid'],q:'Liquids and gases can both flow, so scientists call them ___.',
      bank:['solids','fluids','currents'],a:'fluids',
      why:'A fluid is a liquid or a gas, because it can flow. Convection can only happen in a fluid.'},
    {c:'hv-where',q:'A picnic cool box holds juice bottles and one bag of ice. Where should the ice go to chill all the bottles?',
      opts:[{t:'At the bottom, under the bottles',m:'hv-heater-top'},{t:'It makes no difference where it goes',m:'hv-heater-top'},'On the top, above all of the bottles'],a:2,
      why:'Air next to the ice gets cold and heavy for its size, so it sinks and flows down over the bottles. Ice at the bottom would chill only the bottles near it, because cold air does not rise.'},
    {c:'hv-convection',q:'On a cold morning, the air next to a window gets chilled. What does that cool air do?',
      opts:[{t:'It rises to the ceiling, like all air does'},'It sinks and spreads over the floor',{t:'It stays by the glass: it is full of cold',m:'hv-cold-heavy'}],a:1,
      why:'Cool air is heavier for its size than warm air, so it sinks down the window and spreads over the floor. That is why your feet feel cold first.'}
  ],

  gadget:{id:'pinwheel',name:'Paper Pinwheel',line:'Back home, Khala Zara hangs a paper pinwheel above a hot mug of chai. It spins all by itself when warm air rises past it. “Do not blow on it, Sami. That is cheating.”'},

  /* the cliffhanger: leads into chapter 9 (radiation) */
  next:{
    beats:[
      {who:'narrator',scene:'roof',say:'Later, they went back home. The afternoon grew hot and still. Biscuit sat on the shady side of the roof and stared at the old black water tank. She stared and stared. She did not blink once.'},
      {who:'narrator',say:'Zara walked over and touched the tank’s black lid with one quick fingertip. “OUCH!” She snatched her hand back. The lid was very hot, and Mr Gurgle’s nest sat right up against it.'},
      {who:'zara',face:'worry',say:'Nobody touch that lid! And nobody lit a fire here either. There is no stove, no flame and no wind. So WHO is heating this tank?'},
      {who:'sami',face:'wow',say:'Khala... look up. The Sun is 150 million kilometres away, and there is almost nothing in between! How does its heat get all the way down here?'}
    ],
    teaser:'The hot black tank, and a very faraway Sun…'
  }
});
})();
