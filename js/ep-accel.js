/* Physics Lab next: episode 3, "The Runaway Spanner" (acceleration and deceleration). Serial: "The Missing Spanner". */
(function(){
/* tiny helper: a round number badge for the prediction buttons */
function numIcon(n,col){return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff6dc" stroke="'+col+'" stroke-width="6"/><text x="50" y="66" font-size="46" text-anchor="middle" fill="'+col+'" font-weight="700">'+n+'</text></svg>';}

/* ---------- the words this episode introduces ---------- */
PL.word({id:'acceleration',w:'acceleration',say:'ak-SEL-er-AY-shun',room:'1.2',mean:'How much your speed changes every second. If your speed grows by 2 m/s each second, your acceleration is 2 m/s².',ex:'A rocket has a huge acceleration at lift-off: its speed grows very fast.',root:'From the Latin "accelerare", which means "to hurry up" or "to speed up".',ur:'اسراع',formal:'Acceleration is the change in velocity per unit time: a = (v − u) ÷ t, where u is the starting velocity and v is the final velocity. Measured in metres per second squared (m/s²).'});
PL.word({id:'deceleration',w:'deceleration',say:'dee-SEL-er-AY-shun',room:'1.2',mean:'Slowing down. It is a kind of acceleration where the speed goes DOWN every second instead of up.',ex:'The bus brakes with a deceleration of 3 m/s², so it loses 3 m/s every second.',root:'From "de-", which means "down" or "away", and the Latin "celer", which means "swift".',ur:'منفی اسراع',formal:'Deceleration is a negative acceleration: the speed decreases with time. It is also measured in m/s².'});
PL.word({id:'velocity',w:'velocity',say:'vuh-LOSS-ih-tee',room:'1.2',mean:'Speed in a particular direction. “6 m/s” is a speed. “6 m/s down the ramp” is a velocity.',ex:'The bird flew north with a velocity of 8 m/s.',root:'From the Latin "velox", which means "fast".',ur:'سمتی رفتار',formal:'Velocity is speed in a stated direction. It has a size (the speed) and a direction. Measured in m/s.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ac-accel',name:'Acceleration: speed changing every second',world:'mfe',room:'1.2',
  sum:'Acceleration is how much the speed changes every second; a steeper slope makes a bigger change each second, and a very fast thing can have no acceleration at all.',
  dinner:'A train is going at a steady 100 km/h and the speedometer needle does not move at all. Is the train accelerating? What about a car pulling away from the traffic lights?',
  home:'Rest one end of a long board (about 2 metres) on a few books and roll a toy car or a tin down it. Clap once every second and put a coin where the car is at each clap. The gaps between the coins get bigger and bigger. Now make the ramp steeper and try again.'});
NEXT.concept({id:'ac-decel',name:'Deceleration: slowing down is acceleration too',world:'mfe',room:'1.2',
  sum:'Slowing down is also a change of speed every second; we call it deceleration, and a bigger deceleration stops you in a shorter time from the same speed.',
  dinner:'When a cyclist brakes, is the speed changing? If it is, is there acceleration? What would you call it, and when is it a good idea?',
  home:'Roll a toy car along a smooth floor and then along a carpet, with the same push. Count in seconds how long it takes to stop each time. The carpet slows it down faster, so its deceleration is bigger.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ac-fast-big',c:'ac-accel',
  kid:'Picture a train at a steady 30 m/s. It is very fast, yet it has zero acceleration. That is because acceleration is about CHANGE, not about being fast.',
  parent:'Your child may be mixing up speed with acceleration, because both feel like "how fast". Acceleration is how quickly the speed changes.',
  talk:'Ask: if a car drives at 100 km/h and the needle never moves, is it accelerating? Nothing is changing, so no. Then ask when the needle DOES move.'});
NEXT.misc({id:'ac-speedup-only',c:'ac-decel',
  kid:'Slowing down is acceleration as well, because braking changes the speed too. We call it deceleration. So acceleration is not only about speeding up.',
  parent:'Everyday speech uses "accelerate" only for speeding up. In physics any change of speed counts, including slowing down.',
  talk:'Next time you brake in a car or on a bike, say: "Our speed is going down every second, so we have a deceleration."'});
NEXT.misc({id:'ac-const-accel',c:'ac-accel',
  kid:'Many people first think anything that is moving must be accelerating. But if the speed stays the same, the acceleration is zero, even if it is moving very fast.',
  parent:'Your child may think "moving" and "accelerating" are the same thing. A steady speed means zero acceleration.',
  talk:'Ask: if you walk at a steady pace down the corridor, is your speed changing? So what is your acceleration? Then ask what you must do to accelerate.'});
NEXT.misc({id:'ac-heavy',c:'ac-accel',
  kid:'It is easy to think heavy things speed up faster down a slope. But on a smooth slope, a heavy toy car and an empty one of the same kind speed up at about the same rate.',
  parent:'This is a very old idea, and clever people believed it for centuries. For two things of the same kind on a smooth slope, extra weight does not change the acceleration.',
  talk:'Try it at home: load one toy car with coins and leave another empty, then roll both down a book ramp together. Which one wins? Talk about why you were surprised.'});
NEXT.misc({id:'ac-first-sec',c:'ac-accel',
  kid:'With 2 m/s², the speed is 2 after one second, 4 after two, 6 after three, and it keeps growing. So acceleration is not just a speed. It is the CHANGE in speed each second.',
  parent:'Your child may treat the acceleration number as the speed itself, or think the speed stops growing after the first second.',
  talk:'Ask them to count it out loud like the flags: "After 1 second, 2. After 2 seconds, 4. After 3 seconds...?" Let them say the pattern in their own words.'});
NEXT.misc({id:'ac-zero-zero',c:'ac-accel',
  kid:'You are not alone if you think zero speed means zero acceleration. But something can be still for one tiny moment while its speed is already changing, like a spanner let go at the top of a ramp.',
  parent:'A famous trap: a ball at the top of a throw has zero speed for a moment but is still changing its speed. Speed and acceleration are separate things.',
  talk:'Ask: when you start to run from standing still, is your speed zero for a moment? Is your speed already changing? So is the acceleration zero?'});

NEXT.episode({
  id:'ramp-roll',title:'The Runaway Spanner',world:'mfe',room:'1.2',guest:'bilal',scene:'playground',
  concepts:['ac-accel','ac-decel'],
  words:['acceleration','deceleration','velocity'],

  /* 1. the story hook: a problem, not a lesson */
  hook:[
    {who:'narrator',say:'Last time, something metal went RATTLE-RATTLE down the big playground slide. Now it was rolling faster and faster. And it was wearing a scarf.'},
    {who:'sami',face:'wow',say:'That is Khala’s missing spanner! And that is Mr Gurgle’s stolen scarf! The spanner is rolling like a wheel!'},
    {who:'zara',face:'worry',holds:{zara:'mug'},say:'My best spanner! Not my OTHER spanner. My other spanner is a spoon. Somebody stop it before it reaches the sandpit!'},
    {who:'narrator',say:'Across the playground came a man in blue overalls. Bilal Bhai fixes rickshaws in the bazaar, and he was bringing back Khala’s tea tin. He stopped. He stared at the rolling spanner.'},
    {who:'bilal',face:'wow',say:'Salaam, everyone! Is that a spanner rolling by itself? I heard the clang all the way from the street.'},
    {who:'noor',face:'think',say:'It is not rolling at one steady {{speed}}. It is getting faster and faster. Where will it STOP?'},
    {who:'biscuit',face:'cheer',say:'Mrrow!'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Biscuit says she will catch it. Biscuit says that about everything, even the moon. We will use SCIENCE. My practice ramp has the same sand and the same twig nest. Find how its speed changes, and we will know where it stops.'},
    {who:'sami',face:'worry',say:'But how does the speed change? By the SAME amount every second? Or by more and more? I cannot tell just by looking!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    c:'ac-accel',
    q:'Imagine a long, long ramp. A spanner is let go at the top. After <b>1 second</b> its speed is <b>2 m/s</b>. It keeps rolling down. How fast is it going after <b>3 seconds</b>?',
    truth:'a6',
    opts:[
      {k:'a2',label:'2 m/s',icon:numIcon(2,'#8a5530'),m:'ac-first-sec'},
      {k:'a6',label:'6 m/s',icon:numIcon(6,'#8a5530')},
      {k:'a8',label:'8 m/s',icon:numIcon(8,'#8a5530')}
    ]
  },
  toyTip:'Press ROLL and watch the speedometer, then change the steepness until the spanner stops inside the nest. Try the jumps button too!',

  /* 3. the toy: the practice ramp (same planks, same sand, same nest as the roof) */
  toy:function(api){
    var st=api.state;
    var S=27,L=6,D=2,XF=186,GY=270,R=12,N0=7.5,N1=10.5,GMAX=8;
    var XW=XF+N1*S+R+3,NC=XF+(N0+N1)/2*S;
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    var BAN={far:'Stopped short!',close:'So close!',nest:'Perfect landing!',bonk:'Too fast! BONK!'};
    var LINE={
      far:'It stopped way short! A steeper ramp makes the speed grow by more every second. Try a bigger number.',
      close:'So close! It needs a little more speed at the bottom. Try one step steeper.',
      nest:'PERFECT! Mr Gurgle approves. Turn on the jumps and look: the same jump at every flag.',
      bonk:'BONK! Far too fast for the nest. A flatter ramp makes smaller jumps every second.'
    };
    function face(who,f,h){return ART.charSprite(who,f,h);}
    function angOf(s){return Math.asin(s*0.1);}
    function fmt(v){var r=Math.round(v);return Math.abs(v-r)<0.05?String(r):v.toFixed(1);}
    st.s=2;st.idea=false;st.ang=angOf(2);st.clock=0;st.mission=false;st.eng=null;
    st.specks=[];for(var i=0;i<46;i++)st.specks.push({x:XF+8+((i*53)%(XW-XF-10)),y:GY-8+((i*29)%20)});
    function stop(){if(st.eng){st.eng.stop();st.eng=null;}}
    api.cleanup=stop;
    function reset(){stop();st.mode='idle';st.t=0;st.pl=null;st.tags=[];st.trail=[];st.trT=0;st.tb=0;st.rot=0;st.v=0;st.nextR=1;st.nextS=1;st.chips=[];st.sandIn=false;st.celeb=0;}
    reset();
    /* the whole run is exact maths: ramp (speed = a x t), then sand (speed drops by D every second) */
    function plan(s){
      var a=s,tr=Math.sqrt(2*L/a),vb=a*tr,qs=vb*vb/(2*D),bonk=qs>N1+1e-9;
      var uEnd=bonk?(vb-Math.sqrt(vb*vb-2*D*N1))/D:vb/D;
      var vw=bonk?Math.sqrt(Math.max(0,vb*vb-2*D*N1)):0;
      var res=bonk?'bonk':(qs<N0-1e-9?(N0-qs<2?'close':'far'):'nest');
      return {a:a,tr:tr,vb:vb,qs:qs,bonk:bonk,uEnd:uEnd,vw:vw,res:res,tEnd:tr+uEnd};
    }
    function geo(){var th=st.ang,c=Math.cos(th),sn=Math.sin(th);return {c:c,sn:sn,Tx:XF-L*S*c,Ty:GY-L*S*sn};}
    function pose(t){
      var g=geo(),pl=st.pl;
      if(!pl)return {x:g.Tx+g.sn*R,y:g.Ty-g.c*R,v:0,ph:'ramp',dx:g.c,dy:g.sn};
      if(t<pl.tr){var p=.5*pl.a*t*t;return {x:g.Tx+g.c*p*S+g.sn*R,y:g.Ty+g.sn*p*S-g.c*R,v:pl.a*t,ph:'ramp',dx:g.c,dy:g.sn};}
      var u=Math.min(t-pl.tr,pl.uEnd),q=pl.vb*u-.5*D*u*u;
      return {x:XF+q*S+g.sn*R*Math.max(0,1-u*5),y:GY-R,v:Math.max(0,pl.vb-D*u),ph:'sand',dx:1,dy:0};
    }
    function curPose(){
      var pl=st.pl;
      if(!pl)return pose(0);
      if(pl.bonk&&(st.mode==='bounce'||st.mode==='done')){
        var vbk=.4*pl.vw,tbs=vbk/D,tbc=Math.min(st.tb,tbs),q=N1-(vbk*tbc-.5*D*tbc*tbc),hop=st.mode==='done'?0:26*Math.abs(Math.sin(st.tb*6.5))*Math.exp(-st.tb*2.2);
        return {x:XF+q*S,y:GY-R-hop,v:st.v,ph:'sand',dx:-1,dy:0};
      }
      return pose(st.t);
    }
    function start(){
      reset();st.ang=angOf(st.s);st.pl=plan(st.s);st.mode='run';st.chips=[{g:'r',v:0}];
      SFX.whoosh();st.eng=SFX.engine();st.eng.set(.5);
    }
    function finish(){
      var pl=st.pl;st.mode='done';stop();st.v=0;
      if(pl.res==='nest'){SFX.ding();SFX.coo();st.celeb=3;if(!st.mission){st.mission=true;SFX.tada();}}
      else if(pl.res!=='bonk')SFX.almost();
      api.ran({steep:st.s,bottom:Math.round(pl.vb*10)/10,res:pl.res});
      api.say(LINE[pl.res],'zara');
    }
    api.stepper('Steepness',1,5,2,function(v){st.s=v;reset();SFX.wind(v);});
    api.button('🧶 ROLL!',function(){start();},'go big');
    api.toggle('🔢 Show me the jumps',function(on){st.idea=on;});
    function addTag(g,k,x,y,v){st.tags.push({g:g,k:k,x:x,y:y,v:v});SFX.countdown(false);}
    api.onTick(function(dt){
      st.clock+=dt;
      st.ang+=(angOf(st.s)-st.ang)*Math.min(1,dt*9);
      if(st.celeb>0)st.celeb-=dt;
      var pl=st.pl;
      if(st.mode==='run'){
        st.t=Math.min(st.t+dt,pl.tEnd);
        var o=pose(st.t),g=geo();st.v=o.v;st.rot+=o.v*S*dt/R;
        if(st.eng)st.eng.set(.4+o.v*.55);
        st.trT+=dt;while(st.trT>=.25){st.trT-=.25;st.trail.push({x:o.x,y:o.y});}
        while(st.nextR<=pl.tr+1e-6&&st.t>=st.nextR-1e-6){
          var k=st.nextR,p=.5*pl.a*k*k;
          addTag('r',k,g.Tx+g.c*p*S,g.Ty+g.sn*p*S,pl.a*k);st.chips.push({g:'r',v:pl.a*k});st.nextR++;
        }
        if(!st.sandIn&&st.t>=pl.tr-1e-6){st.sandIn=true;st.chips.push({g:'s',v:pl.vb});}
        while(st.sandIn&&st.nextS<=pl.uEnd+1e-6&&st.t-pl.tr>=st.nextS-1e-6){
          var j=st.nextS,qj=pl.vb*j-.5*D*j*j;
          addTag('s',j,XF+qj*S,GY,Math.max(0,pl.vb-D*j));st.chips.push({g:'s',v:Math.max(0,pl.vb-D*j)});st.nextS++;
        }
        if(st.t>=pl.tEnd-1e-9){
          if(pl.bonk){st.mode='bounce';st.tb=0;SFX.thud();SFX.boing();}
          else finish();
        }
      }else if(st.mode==='bounce'){
        var vbk=.4*pl.vw,tbs=vbk/D;
        st.tb+=dt;st.v=Math.max(0,vbk-D*st.tb);st.rot-=st.v*S*dt/R;
        if(st.tb>=tbs+.25)finish();
      }
    });

    /* ---------- drawing ---------- */
    function gauge(cx,cy,r,v){
      ctx.fillStyle='#fffaf0';ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,2*Math.PI);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      ctx.lineCap='round';
      for(var i=0;i<=GMAX;i++){
        var a=Math.PI+i/GMAX*Math.PI,len=i%2?7:12;
        ctx.strokeStyle='#6e4326';ctx.lineWidth=i%2?2:3;ctx.beginPath();
        ctx.moveTo(cx+Math.cos(a)*(r-3),cy+Math.sin(a)*(r-3));ctx.lineTo(cx+Math.cos(a)*(r-3-len),cy+Math.sin(a)*(r-3-len));ctx.stroke();
      }
      txt('0',cx-r-14,cy+6,17,'#3a2418','center');txt('4',cx,cy-r-6,17,'#3a2418','center');txt('8',cx+r+14,cy+6,17,'#3a2418','center');
      var a2=Math.PI+clamp(v/GMAX,0,1)*Math.PI;
      ctx.strokeStyle='#e2574c';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a2)*(r-10),cy+Math.sin(a2)*(r-10));ctx.stroke();
      circ(cx,cy,6,'#6e4326');
    }
    function spanner(o){
      var tl=Math.min(30,6+4*st.v),wob=3.5*Math.sin(st.clock*20)*Math.min(1,st.v/2);
      var bx=o.x-o.dx*8,by=o.y-o.dy*8,ex=o.x-o.dx*(8+tl),ey=o.y-o.dy*(8+tl);
      var mx=(bx+ex)/2-o.dy*wob,my=(by+ey)/2+o.dx*wob;
      if(o.ph==='sand'){ctx.fillStyle='rgba(40,30,20,.28)';ctx.beginPath();ctx.ellipse(o.x,GY+2,14,4,0,0,7);ctx.fill();}
      /* the scarf tail streams out behind */
      ctx.lineCap='round';
      ctx.strokeStyle='#4fae9b';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(mx,my,ex,ey);ctx.stroke();
      ctx.strokeStyle='#8b6fb0';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(mx,my,ex,ey);ctx.stroke();
      /* the scarf ball with the spanner jaw poking out of it */
      ctx.save();ctx.translate(o.x,o.y);ctx.rotate(st.rot);
      circ(0,0,R,'#4fae9b','#3a8f7c',2);
      ctx.strokeStyle='#8b6fb0';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,7.5,.4,2.4);ctx.stroke();
      ctx.strokeStyle='#aab4bd';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(R-4,0,4.5,.8,2*Math.PI-.8);ctx.stroke();
      ctx.beginPath();ctx.moveTo(R-8,0);ctx.lineTo(-4,0);ctx.stroke();
      ctx.restore();
    }
    function ladder(){
      var x=14,prev=null;
      st.chips.forEach(function(c){
        var col=c.g==='r'?'#2e8a4f':'#b04a2f';
        if(prev&&prev.g!==c.g){x+=22;ctx.fillStyle='#6e4326';ctx.fillRect(x-14,118,3,34);}
        else if(prev){
          txt((c.g==='r'?'+':'-')+fmt(Math.abs(c.v-prev.v)),x+15.5,134,17,col,'center');
          arrow(x+3,143,x+28,143,col,3);x+=31;
        }
        ctx.fillStyle=c.g==='r'?'#3f9f5a':'#d9573f';rr2(x,120,40,30,9);ctx.fill();
        txt(fmt(c.v),x+20,141,18,'#fff','center');
        x+=40;prev=c;
      });
    }
    api.onDraw(function(){
      var g=geo(),i;
      /* sky, skyline and rooftop floor */
      ctx.fillStyle='#bfe0f5';ctx.fillRect(0,0,520,190);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* the sandy patch */
      ctx.fillStyle='rgba(60,30,10,.2)';rr2(XF-8,GY-9,XW+14-XF,32,14);ctx.fill();
      ctx.fillStyle='#edd08e';rr2(XF-10,GY-14,XW+14-XF,30,14);ctx.fill();ctx.strokeStyle='#d3b36a';ctx.lineWidth=3;ctx.stroke();
      st.specks.forEach(function(p){dot(p.x,p.y,1.8,'#d5b06a');});
      /* the wooden ramp */
      ctx.fillStyle='rgba(60,30,10,.22)';ctx.beginPath();ctx.moveTo(g.Tx+4,g.Ty+5);ctx.lineTo(XF+4,GY+5);ctx.lineTo(g.Tx+4,GY+5);ctx.closePath();ctx.fill();
      ctx.fillStyle='#a8683a';ctx.beginPath();ctx.moveTo(g.Tx,g.Ty);ctx.lineTo(XF,GY);ctx.lineTo(g.Tx,GY);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(60,30,10,.3)';ctx.lineWidth=2;
      for(i=1;i<8;i++){var px=g.Tx+(XF-g.Tx)*i/8,py=g.Ty+(GY-g.Ty)*i/8;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,GY);ctx.stroke();}
      ctx.strokeStyle='#d9a066';ctx.lineWidth=7;ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(g.Tx-g.sn*3.5,g.Ty+g.c*3.5);ctx.lineTo(XF-g.sn*3.5,GY+g.c*3.5);ctx.stroke();
      ctx.fillStyle='#6e4326';rr2(g.Tx-14,g.Ty-20,9,26,3);ctx.fill();
      txt('Steepness '+st.s,130,GY+28,18,'#fff','center');
      /* the nest (back half), the wall and Mr Gurgle watching from it */
      ctx.fillStyle='#8a5a2b';ctx.beginPath();ctx.ellipse(NC,GY-6,48,19,0,0,7);ctx.fill();
      ctx.fillStyle='#e0b955';ctx.beginPath();ctx.ellipse(NC,GY-8,41,14,0,0,7);ctx.fill();
      ctx.strokeStyle='#c9972f';ctx.lineWidth=2;ctx.lineCap='round';
      for(i=0;i<7;i++){var sx=NC-30+i*10;ctx.beginPath();ctx.moveTo(sx,GY-12);ctx.lineTo(sx+7,GY-5);ctx.stroke();}
      ctx.fillStyle='rgba(60,30,10,.22)';rr2(XW+3,GY-34,12,54,3);ctx.fill();
      ctx.fillStyle='#8a5530';rr2(XW,GY-38,12,56,3);ctx.fill();ctx.fillStyle='#a8683a';rr2(XW,GY-38,5,56,3);ctx.fill();
      var gf=st.mode==='done'?(st.pl.res==='nest'?'cheer':(st.pl.res==='bonk'?'worry':'happy')):(st.mode==='bounce'?'wow':'happy');
      var gs=face('gurgle',gf,''),gh=st.celeb>0?Math.abs(Math.sin(st.celeb*9))*10:0;
      if(gs.complete&&gs.naturalWidth)ctx.drawImage(gs,XW-18,GY-85-gh,48,48);
      /* one flag for every second that passes */
      st.tags.forEach(function(t){
        var top=t.g==='r'?t.y-40-(t.k%2)*24:t.y-58-(t.k%2)*26,w=st.idea?34:40;
        line2(t.x,t.y,t.x,top+24,'#6e4326',3);
        ctx.fillStyle=t.g==='r'?'#3f9f5a':'#d9573f';rr2(t.x-w/2,top,w,24,7);ctx.fill();
        txt(st.idea?fmt(t.v):(t.k+' s'),t.x,top+18,17,'#fff','center');
      });
      if(st.idea)st.trail.forEach(function(p){circ(p.x,p.y,4,'rgba(255,255,255,.9)','rgba(60,30,10,.4)',1.5);});
      /* the runaway spanner */
      var o=curPose();spanner(o);
      /* the nest (front lip) hides the bottom of the spanner when it is inside */
      ctx.fillStyle='#b9833f';ctx.beginPath();ctx.ellipse(NC,GY-6,48,19,0,0,Math.PI);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#d6a24f';ctx.lineWidth=2;for(i=0;i<8;i++){var lx=NC-38+i*11;ctx.beginPath();ctx.moveTo(lx,GY+1);ctx.lineTo(lx+5,GY+9);ctx.stroke();}
      /* Khala Zara watches */
      var zf=st.mode==='idle'?'happy':(st.mode==='run'?'wow':(st.pl.res==='nest'?'cheer':(st.pl.res==='bonk'?'worry':'smug')));
      var zs=face('zara',zf,'mug');if(zs.complete&&zs.naturalWidth)ctx.drawImage(zs,8,258,48,80);
      /* the speedometer */
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(8,6,306,100,14);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      gauge(92,92,56,st.v);
      txt('speed',232,34,18,'#8a5530','center');
      txt(st.v.toFixed(1),232,74,40,'#3a2418','center');
      txt('m/s',232,98,22,'#6e4326','center');
      /* the clock and the state */
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(322,6,190,46,14);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt('⏱ '+st.t.toFixed(1)+' s',417,38,26,'#3a2418','center');
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(322,58,190,48,14);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      var lab='Ready',lc='#6e4326';
      if(st.mode==='run'){if(o.ph==='ramp'){lab='Speeding up!';lc='#2e8a4f';}else{lab='Slowing down!';lc='#b04a2f';}}
      else if(st.mode==='bounce'){lab='BONK!';lc='#b04a2f';}
      else if(st.mode==='done'){lab='Stopped';lc='#6e4326';}
      txt(lab,417,st.idea?78:88,22,lc,'center');
      if(st.idea)txt(o.ph==='sand'&&st.mode!=='idle'?('-'+D+' every second'):('+'+st.s+' every second'),417,99,18,o.ph==='sand'&&st.mode!=='idle'?'#b04a2f':'#2e8a4f','center');
      /* the idea overlay: the same jump every second */
      if(st.idea){
        ctx.fillStyle='rgba(255,246,230,.94)';rr2(6,112,508,46,12);ctx.fill();ctx.strokeStyle='#cfae86';ctx.lineWidth=2;ctx.stroke();
        if(st.chips.length<2&&st.mode==='idle')txt('Press ROLL to see the jumps',260,142,20,'#6e4326','center');
        else ladder();
      }
      /* the banner at the bottom */
      var bt=st.mode==='idle'?'Press ROLL!':((st.mode==='done'||st.mode==='bounce')?BAN[st.pl.res]:'');
      if(bt){
        ctx.fillStyle='rgba(255,246,230,.96)';rr2(196,298,230,38,12);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
        txt(bt,311,325,22,(st.mode==='done'&&st.pl.res==='nest')?'#2e8a4f':'#6e4326','center');
      }
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred;
      if(p==='a6')return 'You guessed <b>6 m/s</b>. Right! After 1 second the spanner goes 2, after 2 seconds 4, after 3 seconds 6.';
      if(p==='a2')return 'You guessed it stays at <b>2 m/s</b>. Not this time! On steepness 2 the flags say 2, then 4. The speed keeps growing, and on a longer ramp the next flag says 6. A guess is how every scientist starts.';
      return 'You guessed <b>8 m/s</b>. Good thinking: it DOES keep speeding up! But on steepness 2 the flags say 2, then 4. The jump stays the same, so the next flag says 6, not 8.';}},
    {who:'zara',face:'smug',say:'See the little flags? Each flag is one more second. On the ramp (the green flags) the speed goes up by the SAME amount at every flag: +2 each time on steepness 2, +3 each time on steepness 3.'},
    {who:'zara',face:'cheer',say:'This change of speed every second has a name: {{acceleration}}. If the speed grows by 2 {{metre|metres}} per {{second}}, every second, the acceleration is 2 m/s². Say it: “two metres per second, per second”.'},
    {who:'noor',face:'think',say:'So acceleration is NOT the speed itself. It is how much the {{speed}} changes in one second. I knew that. I read it in a book. Okay, I read it five minutes ago.'},
    {who:'zara',face:'happy',say:'Well done, Noor. And a steeper ramp means a bigger acceleration. That is why the spanner is so much faster at the bottom of a steep ramp.'},
    {who:'bilal',face:'happy',say:'Just like my bazaar hill! A steep road makes a rickshaw speed up fast. A gentle road, slowly.'},
    {who:'sami',face:'wow',say:'And on the sand the speedometer went DOWN! The red flags count the seconds on the sand. On steepness 3 it said 6, 4, 2, 0. It lost the same amount every second, too!'},
    {who:'zara',face:'cheer',say:'Slowing down is a change of speed too. We call it {{deceleration}}. The sand takes away 2 m/s every second, so its deceleration is 2 m/s². It is acceleration that takes speed away.'},
    {who:'bilal',face:'think',say:'That is what my brakes do! Good brakes take lots of speed away every second. That is a big deceleration.'},
    {who:'zara',face:'smug',say:'One more word: {{velocity}}. It is speed with a direction, like “6 m/s down the ramp”. No homework on that one. Mr Gurgle will remind us later.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why do we say “metres per second, per second”? Why two “per”?',a:'Speed is already “metres per second”. Acceleration says how much that speed changes in one second. So we say “per second” one more time: metres per second per second, or m/s².'},
    {q:'A train goes super fast. So it has a big acceleration, right?',a:'Not at all! A train at a steady 30 m/s is very fast, but its speed is not changing. So its acceleration is zero. Acceleration is about CHANGE, not about how fast.'},
    {q:'Would a toy car full of stones roll down faster than an empty one?',a:'Many people think so, even Mr Gurgle. But two toy cars of the same kind, one full and one empty, speed up at about the same rate on a smooth slope. The reason is coming soon. The next adventure has a clue.'},
    {q:'At the very top, before it moves, is the acceleration zero?',a:'No! The spanner is still for one tiny moment, but its speed starts growing the second it is let go. Zero speed does not mean zero acceleration. It is a favourite trick question.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'ac-accel',q:'A toy car starts still. Its speed is 4 m/s after 1 second, 8 m/s after 2 seconds and 12 m/s after 3 seconds. What is its acceleration?',
      opts:[{t:'12 m/s²',m:'ac-first-sec'},'4 m/s²',{t:'3 m/s²'}],a:1,
      why:'The speed goes up by 4 every second: 4, 8, 12. So the acceleration is 4 m/s². The 12 m/s is just how fast it is after 3 seconds.'},
    {type:'teach',c:'ac-accel',q:'(Biscuit watches a train at a steady 30 m/s. She asks: “Is it accelerating? Why?” What do you teach her?)',
      opts:[{t:'Yes, because it is going very fast',m:'ac-fast-big'},{t:'Yes, because it keeps on moving',m:'ac-const-accel'},'No, because its speed stays the same'],a:2,
      why:'Acceleration is a CHANGE of speed. A steady 30 m/s does not change, so the acceleration is zero, however fast the train goes.'},
    {type:'fill',c:'ac-decel',uses:['deceleration'],q:'Slowing down has its own special name. It is called ___.',
      bank:['velocity','deceleration','time','distance'],a:'deceleration',
      why:'Slowing down means the speed goes DOWN every second. That is deceleration, a kind of acceleration that takes speed away.'},
    {type:'num',c:'ac-accel',q:'The spanner starts still on a ramp. Its acceleration is 3 m/s². How fast is it going after 4 seconds?',
      a:12,unit:'m/s',min:0,max:30,step:1,wrong:{'3':'ac-first-sec'},
      why:'It gains 3 m/s every second. After 4 seconds: 3 × 4 = 12 m/s.'},
    {type:'order',c:'ac-accel',q:'Put the spanner’s trip in order, from the start to the end.',
      items:['It sits still at the top of the ramp','It rolls down and speeds up every second','It reaches the sand at its fastest','The sand slows it down every second','It stops in the nest'],
      why:'First it is still, then it speeds up on the ramp. It is fastest at the bottom. Then the sand slows it down until it stops.'},
    {think:'Noor says: “At the very top, the spanner is not moving yet. So its acceleration must be zero.” Is she right?',peek:'No! The spanner is still at the moment it is let go, but its speed starts growing right away. Zero speed does not mean zero acceleration.',c:'ac-accel'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {type:'num',c:'ac-accel',q:'A sledge starts still on a snowy slope and speeds up steadily. After 3 seconds it is going 15 m/s. How much does its speed grow every second?',
      a:5,unit:'m/s each second',min:0,max:30,step:1,wrong:{'15':'ac-first-sec'},
      why:'It gained 15 m/s in 3 seconds. 15 ÷ 3 = 5 m/s every second, so the acceleration is 5 m/s².'},
    {c:'ac-accel',q:'A cart rolls along a flat path. Its speed is 7 m/s after 1 second, after 2 seconds and after 3 seconds. What is its acceleration?',
      opts:[{t:'7 m/s², because it keeps on moving',m:'ac-const-accel'},'0 m/s², as its speed never changes','21 m/s², as the three speeds add up'],a:1,
      why:'Acceleration is how much the speed changes each second. This speed stays at 7 m/s, so there is no change and the acceleration is zero.'},
    {type:'num',c:'ac-decel',q:'A scooter is going 12 m/s. It brakes and loses 3 m/s every second. After how many seconds does it stop?',
      a:4,unit:'seconds',min:0,max:20,step:1,
      why:'It loses 3 m/s each second: 12, 9, 6, 3, 0. That takes 4 seconds, because 12 ÷ 3 = 4.'},
    {c:'ac-decel',q:'Two trolleys are both going 8 m/s. P slows by 2 m/s every second. Q slows by 4 m/s every second. Which is right?',
      opts:['Q stops first, as it loses speed faster','P stops first, as it loses less each time',{t:'Neither is accelerating, only slowing',m:'ac-speedup-only'}],a:0,
      why:'Q has the bigger deceleration, so it stops in 2 seconds. P needs 4 seconds. Slowing down is a kind of acceleration too.'},
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {type:'num',c:'ac-accel',q:'A bus starts from rest and speeds up steadily. After 5 seconds it is going 10 m/s. How much does its speed grow every second?',
      a:2,unit:'m/s each second',min:0,max:12,step:1,wrong:{'10':'ac-first-sec'},
      why:'It gained 10 m/s in 5 seconds. 10 ÷ 5 = 2 m/s every second, so the acceleration is 2 m/s².'},
    {c:'ac-accel',q:'Car A drives at a steady 20 m/s. Car B starts still. After 1, 2 and 3 seconds it goes 4, 8 and 12 m/s. Which car has the greater acceleration?',
      opts:[{t:'Car A, because it is going faster',m:'ac-fast-big'},'Car B, because its speed is growing',{t:'Both the same, because both move',m:'ac-const-accel'}],a:1,
      why:'Car B’s speed changes by 4 m/s every second. Car A’s speed never changes, so its acceleration is zero, even though it is faster.'},
    {c:'ac-decel',q:'A girl on a bike brakes. Her speed goes 6, 4, 2, 0 m/s in three seconds. What is true?',
      opts:[{t:'She has no acceleration, because she is only slowing down',m:'ac-speedup-only'},{t:'She has no acceleration, because her speed ends at 0',m:'ac-zero-zero'},'Her speed drops 2 every second: a deceleration of 2 m/s²'],a:2,
      why:'Slowing down is a change of speed too. She loses 2 m/s every second, so her deceleration is 2 m/s².'},
    {type:'teach',c:'ac-accel',q:'(Biscuit rolls two toy cars of the same kind down the same ramp. One is empty. One is full of heavy stones. She asks: “Which one speeds up faster?”)',
      opts:['Both speed up at about the same rate',{t:'The full one, because it is heavier',m:'ac-heavy'},{t:'The empty one, because it is lighter'}],a:0,
      why:'On a smooth slope, a heavy car and an empty car of the same kind gain speed at about the same rate. Heavy does not mean faster.'}
  ],

  gadget:{id:'ramp',name:'Practice Ramp',line:'Back home, Khala Zara hangs a tiny ramp on the wall, with a scarf-wrapped spoon on top. “My other spanner,” she says. “It finally has a job.”'},

  /* the cliffhanger: leads into episode 4 (a tug of war about forces) */
  next:{
    beats:[
      {who:'narrator',say:'While we were measuring, the real spanner kept rolling. It shot off the slide, zoomed across the sand and went CRASH into Mr Gurgle’s nest, a heap of twigs he had dragged all the way from the roof.'},
      {who:'gurgle',face:'smug',say:'Hroo.'},
      {who:'sami',face:'wow',say:'He just sat on it! Very calmly! On Khala’s best spanner! And he will not move!'},
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'He would sit on a thunderstorm if it kept his feet warm. Chai did not work. Asking nicely did not work. Then we will have to PULL it out. Together. Pick up the nest, everyone. We are going home to the roof!',scene:'roof'}
    ],
    teaser:'One spanner, one very stubborn pigeon and a very long rope…'
  }
});
})();
