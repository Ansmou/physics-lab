/* Physics Lab: World 6 "Space", chapter 5 of 7, "The Star Next Door" (the Sun is a star; nuclear fusion in the core; sunlight takes about 8 minutes).
   Serial: "The Case of the Wandering Light" (the serial name lives in the engine, so no `serial` field). Room 6.2.
   Story first, then the toy, then the words. A safe chapter: nobody looks at the Sun, not even through anything. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'star',w:'star',say:'STAR',room:'6.2',
  mean:'A huge ball of very hot gas that makes its own light. The Sun is a star. The little lights in the night sky are stars too, but they are very, very far away.',
  ex:'The Sun is the star next door, so it looks big and bright. The other stars look like tiny dots because they are so far away.',
  root:'From the very old English word “steorra”, a light in the night sky. People have looked up at the stars for as long as there have been people.',
  ur:'ستارہ',
  formal:'A star is a very large, very hot ball of gas that gives out its own light and other electromagnetic radiation. The energy comes from nuclear fusion in its core. The Sun is the star nearest to the Earth. Planets and moons only reflect the light of a star, but a star makes its own.'});
PL.word({id:'fusion',w:'fusion',say:'FYOO-zhun',room:'6.2',
  mean:'When small nuclei are squeezed together so hard and so fast that they join into one bigger nucleus and let out lots of energy. The Sun shines by fusion.',
  ex:'In the Sun’s core, four hydrogen nuclei join to make one helium nucleus. That is fusion.',
  root:'From the Latin word “fusio”, which means melting or pouring together, like two spoonfuls of wax that melt into one.',
  ur:'نیوکلیائی انضمام',
  formal:'Nuclear fusion is the joining of small nuclei to make a larger nucleus, with the release of energy. In the core of the Sun, hydrogen nuclei fuse to form helium. All nuclei are positively charged and repel each other, so fusion needs extremely high temperatures (millions of degrees) and a huge pressure, so that the nuclei move fast enough to get close together. The helium nucleus has a little less mass than the hydrogen nuclei that formed it, and this small amount of mass is transferred to energy.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'su-star',name:'The Sun is a star: a huge ball of hot gas',world:'space',room:'6.2',
  sum:'The Sun is a star: a huge ball of very hot gas, mostly hydrogen with some helium, that makes its own light. It is about 109 times wider than Earth. Its surface is about 5500 °C and its core about 15 million °C. It is not on fire and it has no solid ground. Sunlight crosses about 150 million km of space and takes about 8 minutes (8 min 20 s in the toy). A jet plane would take about 19 years. Never look at the Sun, even through a telescope, binoculars or a camera.',
  dinner:'Light travels 300 000 km every second and the Sun is 150 million km away. If the Sun suddenly switched off, how long before we saw the sky go dim, and why? (About 8 minutes: 150 000 000 ÷ 300 000 = 500 seconds.)',
  home:'With a grown-up, make a model on a field: a big beach ball (about 1 metre wide) is the Sun, a pea (1 cm) is the Earth, and you put them about 100 big steps apart. That is nearly the real scale: the Sun is about 109 times wider than Earth. Never look at the real Sun to check!'});
NEXT.concept({id:'su-fusion',name:'Fusion: hydrogen joins to make helium and lets out energy',world:'space',room:'6.2',
  sum:'The Sun shines by nuclear fusion. In its core, at about 15 million °C, hydrogen nuclei rush together so fast that they get close enough to join, even though they push each other away. Four hydrogen nuclei make one helium nucleus, and a little of their mass becomes a burst of energy. In the toy, a bonfire (1000 °C), the Sun’s surface (5500 °C) and 1 million °C only made them bounce apart. The toy is a simple picture: the real Sun joins hydrogen in several slow steps, and each nucleus needs luck. The Sun turns about 4 million tonnes of itself into energy every second, and has shone for about 4.6 billion years, with about 5 billion to go.',
  dinner:'Why could a bonfire as big as the Sun not shine for billions of years, when fusion can? (A fire burns fuel and air and would be used up in a few thousand years. Fusion turns a little of the mass itself into energy, which is a far bigger store.)',
  home:'Rub two balloons on a woolly jumper and hang them from strings side by side. They swing apart, because the same kind of charge pushes apart. Hydrogen nuclei are all plus, so they push each other away too, and only a very high temperature makes them rush in close enough to join.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'su-fire',c:'su-fusion',
  kid:'Lots of people think the Sun is a giant bonfire. But a fire needs fuel and air, and space has hardly any air. A fire as big as the Sun would be used up in a few thousand years. The Sun has shone for 4.6 billion years, because it runs on fusion, not on burning.',
  parent:'Your child may think the Sun burns like a very big fire.',
  talk:'Ask: “What does a campfire need to keep burning? Is there air in space? So can the Sun be burning?”'});
NEXT.misc({id:'su-solid',c:'su-star',
  kid:'Lots of people think the Sun is a ball of melted rock, like lava. But it is a ball of hot gas, mostly hydrogen with some helium. It has no solid ground at all: the gas just gets thicker and hotter towards the middle.',
  parent:'Your child may think the Sun is solid or liquid, like a giant ball of lava.',
  talk:'Ask: “If the Sun is a ball of hot gas, could a spaceship land on it? What would be underneath?”'});
NEXT.misc({id:'su-not-star',c:'su-star',
  kid:'Lots of people think the Sun is a different kind of thing from the stars, because it looks so big and bright. But a star is a ball of hot gas that makes its own light, and the Sun is one. It looks big only because it is the star NEXT DOOR. The other stars are far, far away.',
  parent:'Your child may think the Sun and the stars of the night sky are two different kinds of things.',
  talk:'Ask: “Which looks bigger: a street lamp right next to you, or one far down the road? How could that explain the Sun and the night stars?”'});
NEXT.misc({id:'su-instant',c:'su-star',
  kid:'Lots of people think sunlight reaches us at once. But light needs time to travel, and the Sun is very far away. In the toy, light took 8 min 20 s to cross 150 million km. So sunlight is about 8 minutes old when it arrives.',
  parent:'Your child may think light arrives instantly, however far away it starts.',
  talk:'Ask: “If the Sun switched off right now, would we find out at once? How long would it take, and why?”'});
NEXT.misc({id:'su-cool-fuse',c:'su-fusion',
  kid:'Lots of people think hydrogen nuclei join whenever they are squeezed together, even when it is cool. But nuclei are plus and plus, so they push each other away. In the toy they only joined at 15 million °C. At 1 million °C they got close, then bounced back.',
  parent:'Your child may think fusion needs no special temperature, only a push together.',
  talk:'Ask: “Two balloons rubbed on hair swing apart. Why is it hard to push two hydrogen nuclei together? What would they need, to get close enough?” (Speed, from a very high temperature.)'});
NEXT.misc({id:'su-split',c:'su-fusion',
  kid:'Lots of people think fusion means splitting a nucleus apart. But fusion means JOINING: small nuclei fuse into a bigger one. (Splitting a very big nucleus is a different job.)',
  parent:'Your child may mix up joining (fusion) with splitting.',
  talk:'Ask: “If two lumps of wax are fused together, are they joined or split? So what does fusion do to small nuclei?”'});
NEXT.misc({id:'su-forever',c:'su-fusion',
  kid:'Lots of people think the Sun will shine for ever. But it is a huge store, not an endless one. The Sun is about 4.6 billion years old and has enough hydrogen for about 5 billion more years. That is so long that nobody on Earth needs to worry.',
  parent:'Your child may think the Sun will never run out.',
  talk:'Ask: “The Sun turns 4 million tonnes of itself into energy every second. Can that go on for ever? Why does it still last billions of years?” (Its store is gigantic.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   PAGE 1 "inside the Sun" (the fusion toy): four hydrogen nuclei start at the corners of a square and rush towards the middle. Each pushes the others
   away (plus pushes plus: force = K / distance squared). The TEMPERATURE knob sets how fast they start: level 1 a bonfire (1000 °C), 2 the Sun's surface
   (5500 °C), 3 "hotter still" (1 million °C), 4 the Sun's core (15 million °C). The toy is deterministic (checked by simulation). Closest they get
   (centre to centre, touching is 22): level 1 about 87, level 2 about 57, level 3 about 29 (so close, but it bounces back), level 4 reaches 22, so they
   JOIN. Only level 4 joins. A join makes ONE helium nucleus (2 protons and 2 neutrons drawn: two of the four change into neutrons, said in the story)
   and a flash of energy.
   TOY SIMPLIFICATIONS (said in the story): the sizes and speeds are a picture, not real; the real Sun does the joining in several slow steps, it needs
   luck (a single nucleus may wait billions of years for its turn) and the odd rules of very tiny things help a little; the toy joins four at once, with
   a clear temperature cut-off, so you can see the idea.
   PAGE 2 "light trip": 150 000 000 km between the Sun and Earth (NOT to scale on screen), light goes 300 000 km every second, so 500 seconds = 8 min 20 s.
   The clock runs fast on screen so the run takes about 6 seconds. Afterwards the toy says: a jet plane (900 km an hour: 150 000 000 / 900 = 166 667 hours,
   about 19 years) would take about 19 years and a car (100 km an hour: 1 500 000 hours, about 171 years) about 170 years. The Sun disc is drawn 109 Earths
   wide, the Earth on the right is drawn far too big (the screen says so), and "Show the idea" adds the Earth to the same scale as the Sun (a tiny dot).
   ran() fires once the child has seen a join, a bounce and a light trip. */

/* tiny pictures for the prediction buttons */
function prot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="#fff1dc" stroke="#7a1d12" stroke-width="2.5"/><path d="M'+(x-4.5)+' '+y+' H'+(x+4.5)+' M'+x+' '+(y-4.5)+' V'+(y+4.5)+'" stroke="#c0261a" stroke-width="2.6" stroke-linecap="round"/>';}
function neut(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="8" fill="#b8c0cf" stroke="#5d6b79" stroke-width="2.5"/>';}
function arr(x1,y1,x2,y2,col){
  var a=Math.atan2(y2-y1,x2-x1),h=7;
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+col+'" stroke-width="3.4" stroke-linecap="round"/><path d="M'+x2+' '+y2+' L'+(x2-h*Math.cos(a-.5)).toFixed(1)+' '+(y2-h*Math.sin(a-.5)).toFixed(1)+' L'+(x2-h*Math.cos(a+.5)).toFixed(1)+' '+(y2-h*Math.sin(a+.5)).toFixed(1)+'Z" fill="'+col+'"/>';
}
function predIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="3" y="3" width="94" height="94" rx="14" fill="#4a1a26"/>',k,a;
  if(kind==='bounce'){
    s+=prot(24,24)+prot(76,24)+prot(24,76)+prot(76,76);
    s+=arr(41,41,33,33,'#ff9ec7')+arr(59,41,67,33,'#ff9ec7')+arr(41,59,33,67,'#ff9ec7')+arr(59,59,67,67,'#ff9ec7');
  }else if(kind==='burn'){
    s+='<rect x="16" y="74" width="68" height="11" rx="5" fill="#8a5a2b" stroke="#5a3a18" stroke-width="2" transform="rotate(-8 50 80)"/><rect x="16" y="74" width="68" height="11" rx="5" fill="#a06a35" stroke="#5a3a18" stroke-width="2" transform="rotate(8 50 80)"/>';
    s+='<path d="M50 14 C58 30 74 40 68 60 C64 74 36 74 32 60 C28 46 42 38 50 14Z" fill="#ff9d2e" stroke="#c4561a" stroke-width="2.5"/><path d="M50 42 C56 50 62 54 58 63 C55 70 45 70 42 63 C39 55 46 52 50 42Z" fill="#ffe45c"/>';
  }else{
    for(k=0;k<8;k++){a=k*Math.PI/4+.39;s+='<path d="M'+(50+27*Math.cos(a)).toFixed(1)+' '+(50+27*Math.sin(a)).toFixed(1)+' L'+(50+42*Math.cos(a)).toFixed(1)+' '+(50+42*Math.sin(a)).toFixed(1)+'" stroke="#ffe45c" stroke-width="4.5" stroke-linecap="round"/>';}
    s+=prot(43,43)+neut(57,43)+neut(43,57)+prot(57,57);
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'space-sun',title:'The Star Next Door',world:'space',scene:'station',room:'6.2',sky:'dusk',
  concepts:['su-star','su-fusion'],
  words:['star','fusion'],

  /* 1. the story hook: starts from "So what IS the Sun?" and Noor's very first question. A problem, not a lecture */
  hook:[
    {who:'narrator',say:'Zara clicked the cap onto the telescope. The sky was deep blue now. Biscuit had made a bed on the tripod bag, and Mr Gurgle was sitting on Biscuit. “Hroo.” (Translation: “I was here first.”)'},
    {who:'sami',face:'think',say:'The nucleus question? I forgot! But I think the Sun is just a giant bonfire. Khala, tomorrow can we point your telescope at it and look? Then we will know for sure!'},
    {who:'zara',face:'worry',holds:{zara:'mug'},say:'<b>No.</b> Never look at the Sun. Not with your eyes, and not through a telescope, binoculars or a camera. Sunglasses are not enough. Even a short look can hurt your eyes forever. We study the Sun in safer ways.'},
    {who:'noor',face:'smug',say:'Anyway, a bonfire needs wood AND air, Sami, and space has hardly any air. I have read five books about bonfires, so I know.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'And even a bonfire as big as the Sun would be used up in a few thousand years. The Sun has been shining for 4.6 billion years. So what keeps it going?'},
    {who:'sami',face:'wow',say:'Maybe a VERY tall person keeps adding wood? From a VERY long ladder?'},
    {who:'noor',face:'think',say:'No ladders, Sami. Back to my question about nuclei. The Sun is mostly hydrogen, and a hydrogen {{nucleus}} is one {{proton}}. But plus {{repel|pushes}} plus. How can two ever get close enough to stick together?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Let us find out safely, with a model. This is my Sun-in-a-box, a picture of the Sun’s middle, the core. It is a simple model: sizes are not real, and the real Sun joins hydrogen in slow steps. In the core it is 15 million °C. What happens?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'In the Sun-in-a-box, four hydrogen nuclei rush towards each other at the Sun’s core temperature, <b>15 million °C</b>. What happens?',
    c:'su-fusion',truth:'join',
    opts:[
      {k:'bounce',label:'They push each other away and bounce apart',icon:predIcon('bounce')},
      {k:'burn',label:'They burn with a big flame',icon:predIcon('burn'),m:'su-fire'},
      {k:'join',label:'They join into one new nucleus',icon:predIcon('join')}
    ]
  },
  toyTip:'Press SQUEEZE and watch. Then lower the Temperature and squeeze again. Last, set View to 2 and press SEND THE LIGHT. Three ticks unlock the next step.',

  /* 3. the toy: the Sun-in-a-box (page 1) and the light trip (page 2). See the numbers above.
     Page 1: four hydrogen nuclei start at the corners of a square and rush towards the middle. Plus pushes plus, so each one slows down as they get close.
     At the Sun's core temperature they are fast enough to touch and fuse into helium. At every cooler level they turn back. Slow motion helps near the middle.
     Page 2: a packet of sunlight crosses from the Sun to the Earth while a clock runs fast: 8 min 20 s. */
  toy:function(api){
    var st=api.state,goBtn;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',GREEN='#2e8a4f',RED='#c0392b',BROWN='#7a4a12',LT='#fff3a0';
    var CX=250,CY=140,SD=62,NR=11,TOUCH=22,K=34976,SUB=1/480,WAIT=.7,FUSE_T=2.8,BOUNCE_T=2;
    var LV=[
      {nm:'A bonfire',t:'1000 °C',v:18,bg:'#4a5f86'},
      {nm:'The Sun’s surface',t:'5500 °C',v:30,bg:'#80507a'},
      {nm:'Hotter still',t:'1 million °C',v:50,bg:'#c24a36'},
      {nm:'The Sun’s core',t:'15 million °C',v:85,bg:'#e8631f'}
    ];
    var CROWD=[.35,.6,1.1,2.2],SX=[-1,1,1,-1],SY=[-1,-1,1,1];
    var X0=134,X1=438,PY=150,PRE=.4,TRT=6,SECS=500;
    var seed=11,k;
    function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
    ['happy','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.page=1;st.heat=4;st.show=false;st.clock=0;st.cel=0;
    st.he=0;st.joins=0;st.bounces=0;st.bounceAt=0;st.trips=0;st.seen={join:false,bounce:false,trip:false};
    st.crowd=[];for(k=0;k<34;k++)st.crowd.push({x:10+rnd()*500,y:46+rnd()*196,a:rnd()*6.28});
    st.stars=[];for(k=0;k<46;k++)st.stars.push({x:rnd()*520,y:rnd()*340,r:.8+rnd()*1.3,p:rnd()*6});
    function reset(){
      var i;
      st.ph='idle';st.t=0;st.res=null;st.p=0;st.nu=[];
      for(i=0;i<4;i++)st.nu.push({x:CX+SX[i]*SD,y:CY+SY[i]*SD,vx:0,vy:0});
      if(goBtn)goBtn.innerHTML=st.page===1?'✨ SQUEEZE':'💡 SEND THE LIGHT';
    }
    reset();
    api.cleanup=function(){reset();};

    /* ----- the physics of page 1 ----- */
    function forces(){
      var i,j,dx,dy,d2,d,f,a=[[0,0],[0,0],[0,0],[0,0]];
      for(i=0;i<4;i++)for(j=i+1;j<4;j++){
        dx=st.nu[i].x-st.nu[j].x;dy=st.nu[i].y-st.nu[j].y;d2=dx*dx+dy*dy+4;d=Math.sqrt(d2);f=K/d2;
        a[i][0]+=f*dx/d;a[i][1]+=f*dy/d;a[j][0]-=f*dx/d;a[j][1]-=f*dy/d;
      }
      return a;
    }
    function minD(){var i,j,m=1e9,d;for(i=0;i<4;i++)for(j=i+1;j<4;j++){d=Math.hypot(st.nu[i].x-st.nu[j].x,st.nu[i].y-st.nu[j].y);if(d<m)m=d;}return m;}
    function turned(){var i,s=0;for(i=0;i<4;i++)s+=(st.nu[i].x-CX)*st.nu[i].vx+(st.nu[i].y-CY)*st.nu[i].vy;return s>0;}
    function step(h){var a=forces(),i,n;for(i=0;i<4;i++){n=st.nu[i];n.vx+=a[i][0]*h;n.vy+=a[i][1]*h;n.x+=n.vx*h;n.y+=n.vy*h;}}
    function launch(){var v=LV[st.heat-1].v,i;for(i=0;i<4;i++){st.nu[i].vx=-SX[i]*v/Math.SQRT2;st.nu[i].vy=-SY[i]*v/Math.SQRT2;}}
    function slow(){return clamp((minD()-TOUCH)/45,.35,1);}

    function check(){
      if(st.seen.join&&st.seen.bounce&&st.seen.trip)api.ran({joins:st.joins,bounces:st.bounces,bounceAt:st.bounceAt,he:st.he,trip:true});
    }
    function join(){
      st.ph='fuse';st.t=0;st.res='join';st.he++;st.joins++;st.seen.join=true;st.cel=1.6;
      SFX.sparkle();SFX.ding();
    }
    function bounce(){
      st.ph='bounce';st.t=0;st.res='bounce';st.bounces++;st.seen.bounce=true;
      if(st.heat>st.bounceAt)st.bounceAt=st.heat;
      SFX.boing();
    }
    function finish1(){
      var L=LV[st.heat-1],msg;
      st.ph='done';
      if(st.res==='join')msg='At <b>'+L.t+'</b> the four hydrogen nuclei crashed close enough to <b>join</b>: one helium nucleus and a burst of energy! Helium made so far: <b>'+st.he+'</b>.'+(st.seen.bounce?'':' Now cool it down and squeeze again.');
      else msg=(st.heat===3?'At <b>'+L.t+'</b> they got very close, but plus pushed plus and they bounced back.':'At <b>'+L.t+'</b> plus pushed plus, and the nuclei bounced apart, far from touching.')+(st.seen.join?' Only the Sun’s core temperature made them join.':' Try a higher temperature!');
      api.say(msg,'zara');
      check();
    }
    function finish2(){
      st.trips++;st.seen.trip=true;st.cel=1.6;SFX.ding();
      api.say('The clock stopped at <b>8 min 20 s</b>. That is 500 seconds: the gap is 150 million km and light goes 300 000 km every second. (On screen the clock runs fast.) A jet plane would take about 19 years!','zara');
      check();
    }

    function go(){
      SFX.swish();
      reset();
      if(st.page===1){st.ph='wait';}
      else{st.ph='go';SFX.whoosh();}
    }
    api.stepper('View: 1 core, 2 light trip',1,2,1,function(v){st.page=v;reset();SFX.pop();});
    api.stepper('Temperature (1 to 4)',1,4,4,function(v){st.heat=v;if(st.page===1)reset();SFX.pop();});
    goBtn=api.button('✨ SQUEEZE',go,'go big');
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    reset();

    api.onTick(function(dt){
      var i,c,sp,ts,steps,h,n;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      /* the crowd in the core jiggles faster when it is hotter */
      sp=14*CROWD[st.heat-1];
      for(i=0;i<st.crowd.length;i++){
        c=st.crowd[i];c.a+=(rnd()-.5)*dt*9;
        c.x+=Math.cos(c.a)*sp*dt;c.y+=Math.sin(c.a)*sp*dt;
        if(c.x<8){c.x=8;c.a=Math.PI-c.a;}if(c.x>512){c.x=512;c.a=Math.PI-c.a;}
        if(c.y<46){c.y=46;c.a=-c.a;}if(c.y>242){c.y=242;c.a=-c.a;}
      }
      if(st.page===1){
        if(st.ph==='wait'){st.t+=dt;if(st.t>=WAIT){st.ph='go';st.t=0;launch();}}
        else if(st.ph==='go'||st.ph==='bounce'){
          ts=slow();steps=Math.max(1,Math.ceil(dt*ts/SUB));h=dt*ts/steps;
          for(i=0;i<steps;i++){
            step(h);
            if(st.ph==='go'&&minD()<=TOUCH){join();return;}
          }
          if(st.ph==='go'&&turned())bounce();
          else if(st.ph==='bounce'){st.t+=dt;if(st.t>=BOUNCE_T)finish1();}
        }
        else if(st.ph==='fuse'){st.t+=dt;if(st.t>=FUSE_T)finish1();}
      }else{
        if(st.ph==='go'){
          st.t+=dt;st.p=clamp((st.t-PRE)/TRT,0,1);
          if(st.p>=1){st.p=1;st.ph='done';st.t=0;finish2();}
        }else if(st.ph==='done')st.t+=dt;
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||18;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return x0+w;
    }
    function pill(x,y,label,done){
      var size=18,w;
      ctx.font='800 '+size+'px Quicksand, sans-serif';
      w=ctx.measureText(label).width+16+24;
      rr2(x,y-size+1,w,size+8,8);ctx.fillStyle=done?'#e3f4d8':CREAM;ctx.fill();
      circ(x+15,y-4,8.5,done?GREEN:'#e9dcc0',done?'#ffffff':'#b89868',2);
      if(done){ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+10.5,y-4);ctx.lineTo(x+14,y);ctx.lineTo(x+20,y-8);ctx.stroke();}
      txt(label,x+27,y+2,size,done?GREEN:INK,'left');
      return x+w;
    }
    function drawChecks(){
      var x=pill(6,296,'Joined',st.seen.join);
      x=pill(x+6,296,'Bounced',st.seen.bounce);
      pill(x+6,296,'Light trip',st.seen.trip);
    }
    function proton(x,y){
      circ(x,y,NR,'#fff1dc','#7a1d12',2.5);
      ctx.strokeStyle='#c0261a';ctx.lineWidth=3;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke();
    }
    function neutron(x,y){circ(x,y,NR*.85,'#b8c0cf','#5d6b79',2.5);circ(x-3,y-3,2.5,'rgba(255,255,255,.55)');}
    function drawHe(){
      var s=1+(st.ph==='fuse'&&st.t<.5?.25*Math.sin(st.t/.5*Math.PI):0),d=9*s;
      circ(CX,CY,26*s,'rgba(255,243,160,.25)');
      proton(CX-d,CY-d);neutron(CX+d,CY-d);neutron(CX-d,CY+d);proton(CX+d,CY+d);
      chip('helium nucleus',CX,CY+54,'center','rgba(24,10,34,.8)',LT,18);
    }
    function drawRays(t){
      var w,i,tw,a,r,al,c1,s1,r1,x1,y1;
      if(t<.7){al=1-t/.7;circ(CX,CY,16+t*270,null,'rgba(255,243,160,'+(al*.9)+')',6);circ(CX,CY,8+34*(1-t/.7),'rgba(255,243,160,'+(al*.8)+')');}
      ctx.lineCap='round';
      for(w=0;w<2;w++){
        tw=t-w*.55;if(tw<=0)continue;
        for(i=0;i<12;i++){
          a=i*Math.PI/6+w*.26+.13;r=26+tw*230;if(r>330)continue;
          c1=Math.cos(a);s1=Math.sin(a);r1=r+(i%2?30:42);
          x1=CX+c1*r;y1=CY+s1*r;
          line2(x1,y1,CX+c1*r1,CY+s1*r1,'#7a1d12',7);
          line2(x1,y1,CX+c1*r1,CY+s1*r1,LT,4);
        }
      }
    }
    function drawArrows(){
      var a=forces(),i,n,fx,fy,f,len,v,vx,vy,L=LV[st.heat-1],run=st.ph==='go'||st.ph==='bounce'||st.ph==='done';
      for(i=0;i<4;i++){
        n=st.nu[i];
        /* speed (white): along the way the nucleus is going, or the way it will go when released */
        vx=run?n.vx:-SX[i]*L.v/Math.SQRT2;vy=run?n.vy:-SY[i]*L.v/Math.SQRT2;
        v=Math.hypot(vx,vy);
        if(v>2)arrow(n.x+vx/v*(NR+3),n.y+vy/v*(NR+3),n.x+vx/v*(NR+3+v*.45+6),n.y+vy/v*(NR+3+v*.45+6),'#ffffff',3);
        /* push (pink): where the other three are pushing it */
        fx=a[i][0];fy=a[i][1];f=Math.hypot(fx,fy);
        if(f>.2){len=8+34*Math.min(1,f/40);arrow(n.x+fx/f*(NR+3),n.y+fy/f*(NR+3),n.x+fx/f*(NR+3+len),n.y+fy/f*(NR+3+len),'#ff9ec7',3);}
      }
    }
    function status1(){
      if(st.ph==='idle')return ['READY',CREAM,INK];
      if(st.ph==='wait'||st.ph==='go')return ['SQUEEZING',CREAM,INK];
      if(st.res==='join')return ['JOINED!','#e3f4d8',GREEN];
      return ['BOUNCED','#ffe0d6',RED];
    }
    function caption1(){
      var L=LV[st.heat-1];
      if(st.ph==='wait'||st.ph==='go')return 'Rushing together at '+L.t+'…';
      if(st.res==='join')return '4 hydrogen nuclei make 1 helium nucleus';
      if(st.res==='bounce')return 'Plus pushes plus: they bounced apart';
      return st.joins+st.bounces?'Change the temperature and squeeze again':'Press SQUEEZE and watch the four nuclei';
    }

    function draw1(){
      var L=LV[st.heat-1],g,i,c,n,wob,x,y,sb,run=st.ph==='go'||st.ph==='bounce',merged=st.res==='join'&&(st.ph==='fuse'||st.ph==='done'),s,bounce;
      g=ctx.createRadialGradient(CX,CY,8,CX,CY,310);g.addColorStop(0,L.bg);g.addColorStop(1,'#1d0f26');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      for(i=0;i<st.crowd.length;i++){c=st.crowd[i];circ(c.x,c.y,5,'rgba(255,226,205,.2)');}
      if(st.show){
        ctx.setLineDash([6,5]);circ(CX,CY,TOUCH*.7071+NR,null,'rgba(255,255,255,.85)',2.5);ctx.setLineDash([]);
        if(!merged)chip('join zone',CX+34,CY+6,'left','rgba(24,10,34,.8)','#ffffff',18);
      }
      if(merged){
        if(st.ph==='fuse')drawRays(st.t);
        drawHe();
        if(st.ph==='fuse'||st.ph==='done')chip('energy out: light and heat',CX,66,'center','rgba(24,10,34,.8)',LT,18);
      }else{
        wob=st.ph==='idle'||st.ph==='wait'?.8+st.heat*.8:0;
        for(i=0;i<4;i++){
          n=st.nu[i];
          x=n.x+Math.sin(st.clock*(7+st.heat*3)+i*2.1)*wob;y=n.y+Math.cos(st.clock*(6+st.heat*3)+i*1.7)*wob;
          proton(x,y);
        }
        if(st.show)drawArrows();
      }
      if(st.show&&!merged){
        chip('white arrow: speed',514,58,'right','rgba(24,10,34,.8)','#ffffff',18);
        chip('pink arrow: push',514,84,'right','rgba(24,10,34,.8)','#ff9ec7',18);
      }
      /* Biscuit watches */
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*8))*8:0;
      s=spr('biscuit',st.res==='bounce'&&st.ph==='done'?'worry':'happy');
      if(s)ctx.drawImage(s,456,196-bounce,52,52);
      chip('Level '+st.heat+': '+L.nm,6,24,'left',CREAM,INK,18);
      chip(L.t,514,24,'right',CREAM,BROWN,18);
      chip('Helium made: '+st.he,6,266,'left',CREAM,INK,18);
      sb=status1();chip(sb[0],514,266,'right',sb[1],sb[2],18);
      drawChecks();
      chip(caption1(),260,331,'center','rgba(255,236,196,.97)',BROWN,18);
    }

    /* ----- page 2: the light trip ----- */
    function clockText(){
      var secs=st.p*SECS,mm=Math.floor(secs/60+1e-9),ss=Math.floor(secs-mm*60+1e-9);
      return 'Time: '+mm+' min '+(ss<10?'0':'')+ss+' s';
    }
    function drawEarth(cx,cy,r){
      var g=ctx.createRadialGradient(cx-r*.3,cy-r*.3,r*.15,cx,cy,r);
      g.addColorStop(0,'#7cc4f2');g.addColorStop(1,'#2a6fb8');
      circ(cx,cy,r,g,'#d8ecff',2.5);
      ctx.save();ctx.beginPath();ctx.arc(cx,cy,r-1.5,0,Math.PI*2);ctx.clip();
      ctx.fillStyle='#5fb35a';
      ctx.beginPath();ctx.ellipse(cx-r*.3,cy-r*.15,r*.38,r*.28,-.5,0,7);ctx.fill();
      ctx.beginPath();ctx.ellipse(cx+r*.35,cy+r*.3,r*.3,r*.22,.4,0,7);ctx.fill();
      ctx.restore();
    }
    function draw2(){
      var g,i,p,x,sun,t,ar,al,lx;
      g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#0a1230');g.addColorStop(1,'#1d2d63');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      for(i=0;i<st.stars.length;i++){p=st.stars[i];ctx.globalAlpha=.45+.45*Math.sin(st.clock*1.6+p.p);circ(p.x,p.y,p.r,'#ffffff');}
      ctx.globalAlpha=1;
      /* the Sun, drawn 109 Earths wide (so the Earth to the same scale is a tiny dot) */
      circ(22,PY,128,'rgba(255,190,60,.14)');circ(22,PY,116,'rgba(255,190,60,.2)');
      sun=ctx.createRadialGradient(62,PY-30,10,22,PY,108);
      sun.addColorStop(0,'#fffbd0');sun.addColorStop(.5,'#ffd23a');sun.addColorStop(1,'#ff9d2e');
      circ(22,PY,108,sun);
      circ(78,PY-52,8,'rgba(200,100,20,.45)');circ(98,PY+44,6,'rgba(200,100,20,.4)');circ(60,PY+70,9,'rgba(200,100,20,.4)');
      /* the path and the Earth */
      line2(X0,PY,X1,PY,'rgba(160,190,255,.7)',3,[8,7]);
      drawEarth(466,PY,26);
      if(st.ph==='done'&&st.t<.9){al=1-st.t/.9;circ(466,PY,26+st.t*70,null,'rgba(255,243,160,'+al+')',5);}
      chip('150 million km (not to scale)',290,126,'center','rgba(10,18,48,.8)','#cfe3ff',18);
      chip('Earth: drawn far too big',514,98,'right','rgba(10,18,48,.8)','#cfe3ff',18);
      txt('Earth',466,196,18,'#cfe3ff','center');
      chip('Sun: 109 Earths wide',6,72,'left','rgba(10,18,48,.8)','#ffe9a8',18);
      if(st.show){
        ar=1;
        circ(112,PY+4,ar,'#1a4f9a');
        circ(112,PY+4,7,null,'#ffffff',2);
        line2(100,PY-8,64,PY-50,'#ffffff',2);
        chip('Earth to scale',6,112,'left','rgba(10,18,48,.85)','#ffffff',18);
      }
      /* the light packet */
      x=X0+(X1-X0)*st.p;
      if(st.ph==='go'||st.ph==='done'){
        lx=Math.max(X0,x-80);
        line2(lx,PY,x,PY,'rgba(255,240,160,.7)',6);
      }
      circ(x,PY,17,'rgba(255,230,120,.3)');circ(x,PY,9,LT,'#ffb02e',2.5);
      /* the clock */
      txt(clockText(),300,200,27,'#ffffff','center');
      if(st.ph==='go')txt('(the clock runs very fast on screen)',300,226,17,'#cfe3ff','center');
      if(st.ph==='done'){
        chip('A jet plane would take about 19 years',285,242,'center','rgba(10,18,48,.85)','#ffe9a8',18);
        chip('A car would take about 170 years',285,268,'center','rgba(10,18,48,.85)','#ffe9a8',18);
      }
      chip('Light: 300 000 km every second',6,24,'left',CREAM,INK,18);
      chip(st.ph==='idle'?'READY':(st.ph==='go'?'SENDING':'ARRIVED!'),514,24,'right',st.ph==='done'?'#e3f4d8':CREAM,st.ph==='done'?GREEN:INK,18);
      drawChecks();
      chip(st.show?'150 000 000 km ÷ 300 000 km/s = 500 s':(st.ph==='go'?'Sunlight is on its way…':(st.ph==='done'?'Sunlight is about 8 minutes old when it arrives':'Press SEND THE LIGHT')),260,331,'center','rgba(255,236,196,.97)',BROWN,18);
    }

    api.onDraw(function(){
      if(st.page===1)draw1();else draw2();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,h=p==='join'?'You guessed they <b>join</b>. Right!':(p==='bounce'?'You guessed they <b>bounce apart</b>. They do, at cooler temperatures, but not in the core!':'You guessed they <b>burn</b>. Not this time!');
      return h+' At 15 million °C they rushed in so fast that they could join. Four hydrogen {{nucleus|nuclei}} made ONE helium nucleus and a flash of energy.';}},
    {who:'noor',face:'smug',say:'A higher {{temperature}} means faster nuclei. But plus {{repel|pushes}} plus. In the box, a bonfire’s 1000 °C, the Sun’s surface 5500 °C and even 1 million °C only made them bounce. Only 15 million °C was enough to join.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Joining small nuclei is called {{fusion}}. My box is a simple picture: the real Sun joins hydrogen in slow steps. Four hydrogen still make one helium, a bit LIGHTER. The missing {{mass}} becomes energy: 4 million tonnes every second!'},
    {who:'sami',face:'wow',say:'Four million TONNES every second?! A tonne is about as heavy as a small car! What if the Sun runs out, Khala? Can you fix it with your other spanner?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'My other spanner is not THAT long! And the Sun is fine. It is not a fire: a fire needs air and runs out in a few thousand years. The Sun is 4.6 billion years old and has about 5 billion years to go.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'So the Sun is a {{star}}: a huge ball of hot gas that makes its own light. It is 109 Earths wide. The surface is 5500 °C and the core is 15 million °C. It looks so big and bright because it is the star NEXT DOOR.'},
    {who:'noor',face:'think',say:'Its energy leaves as {{electromagnetic}} waves: {{infrared}} (warmth), light and {{ultraviolet}}. They cross 150 million km in about 8 minutes (8 min 20 s on your toy). A jet plane would need about 19 years!'},
    {who:'zara',face:'worry',holds:{zara:'mug'},say:'That is why we NEVER look at the Sun. Not for a second, and not through a telescope, binoculars or a camera. Its light can hurt your eyes forever. We learn about it with models, pictures and special tools.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But the helium has two grey balls, and we began with four red ones. Why?',a:'Well noticed! Helium has 2 {{proton|protons}} and 2 {{neutron|neutrons}}, so two of the four hydrogen nuclei change into neutrons on the way. The real Sun does this in several slow steps. It needs luck, and a little help from the odd rules of very tiny things. One nucleus may wait billions of years for its turn. But there are so many that a huge number join every second. My box joins four at once so you can see the idea.'},
    {q:'But how does the middle of the Sun get so hot and so squeezed?',a:'The Sun’s own {{gravity}} does it. The Sun is so enormous that its gravity pulls all its gas inwards and squeezes the middle. Squeezed gas gets very hot, so the core reaches 15 million °C. Nobody has to light the Sun. Fusion keeps it going by itself.'},
    {q:'Does the Earth get all of the Sun’s energy?',a:'No. The Sun sends energy out in every direction, and the Earth is a small ball far away. We catch only about 1 part in 2 billion. That tiny part is enough to warm the Earth, drive the wind and grow every plant.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'su-fusion',uses:['fusion'],q:'Small nuclei rush together so fast that they join into a bigger one and let out energy. This is called ___.',
      bank:['fusion',{t:'splitting',m:'su-split'},{t:'burning',m:'su-fire'}],a:'fusion',
      why:'Fusion means joining: small nuclei join into a bigger one and let out energy. It is not splitting a nucleus apart, and it is not burning, which is a chemical change that needs air.'},
    {type:'teach',c:'su-fusion',q:'(Biscuit asks: “Mrrow? Hydrogen nuclei are all plus, and plus pushes plus away. So how do they ever join in the Sun?”) What do you teach her?',
      opts:[{t:'A hard squeeze alone joins them, even when they are cool',m:'su-cool-fuse'},{t:'Plus and plus pull together, so they join',m:'es-mixup'},'A very high temperature makes them fast enough to join'],a:2,
      why:'Plus really does push plus away. Only nuclei moving very fast, from a very high temperature, can crash close enough to join. In the toy, the cooler levels made them bounce back. The same kinds of charge push apart: it is opposite kinds that pull together.'},
    {c:'su-star',uses:['star'],q:'Which sentence about the Sun is true?',
      opts:['It is a star, a huge ball of hot gas',{t:'It is a ball of melted rock',m:'su-solid'},{t:'It is not a star: stars are a different kind of thing',m:'su-not-star'}],a:0,
      why:'The Sun is a star: a huge ball of hot gas, mostly hydrogen, that makes its own light. It has no solid ground to land on. It looks different from the night stars only because it is the star next door. The others are far, far away.'},
    {type:'order',c:'su-fusion',q:'Put the story of fusion in the Sun’s core in order, from the first step to the last.',
      items:['A very high temperature makes hydrogen nuclei rush about','Hydrogen nuclei crash close enough to join','Helium forms and energy is let out','The energy streams away as light and heat'],
      why:'The high temperature makes the nuclei fast. Fast nuclei can crash close enough to join, and that is fusion. Joining makes helium and lets out energy, which then streams away from the Sun as light and heat.'},
    {type:'num',c:'su-star',q:'A giant flash of light leaves the Sun at 6:10 pm. Sunlight takes about 8 minutes to reach Earth. At what minute past 6 does the flash arrive? Dial the minutes.',
      a:18,unit:'minutes past 6',min:0,max:30,step:1,wrong:{'10':'su-instant'},
      why:'The flash arrives 8 minutes after it leaves: 6:10 plus 8 minutes is 6:18. It does not arrive at once (10). Light is very fast, but the Sun is 150 million km away, so the trip takes time.'},
    {c:'su-fusion',q:'A bonfire as big as the Sun would last a few thousand years. Why can the Sun shine for billions of years?',
      opts:[{t:'It has endless fuel, so it will never run out at all',m:'su-forever'},'Fusion lets out lots of energy from a little mass',{t:'It burns far more slowly than a bonfire does',m:'su-fire'}],a:1,
      why:'Fusion turns a little mass into a huge amount of energy, so the Sun’s store is gigantic. It is not endless: it has about 5 billion years left. And it is not burning, so it is not just a slow bonfire.'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {c:'su-star',q:'Sami draws a spaceship parked on the Sun. Noor says there is nowhere to park. Why is Noor right?',opts:['The Sun is hot gas, with no solid ground',{t:'The Sun’s ground is soft, melted rock',m:'su-solid'},{t:'The Sun’s ground is solid rock, but too hot',m:'su-solid'}],a:0,why:'The Sun is a huge ball of very hot gas. The gas just gets thicker and hotter towards the middle.'},
    {c:'su-star',q:'Aisha looks at a tiny star in the night sky. How is that star like our Sun?',opts:[{t:'Both are balls of melted rock that glow',m:'su-solid'},{t:'They are not alike: the Sun is not a star',m:'su-not-star'},'Both are balls of hot gas that make light'],a:2,why:'The Sun is a star. It looks much bigger and brighter only because it is so much nearer.'},
    {c:'su-fusion',q:'In the Sun’s core, hydrogen nuclei crash together hard enough for fusion. What happens?',opts:[{t:'Each nucleus splits into smaller pieces',m:'su-split'},'They join into helium and let out energy',{t:'They burn and leave ash and smoke behind',m:'su-fire'}],a:1,why:'Fusion means joining. Hydrogen nuclei join to make helium, and a little mass becomes energy.'},
    {type:'num',c:'su-fusion',q:'Four hydrogen nuclei are needed to make one helium nucleus. How many helium nuclei can be made from 20 hydrogen nuclei?',a:5,unit:'helium nuclei',min:0,max:30,step:1,why:'Each helium nucleus uses 4 hydrogen nuclei, and 20 ÷ 4 = 5.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {c:'ss-tilt',q:'Why is it warmer in summer than in winter where Sami lives?',
      opts:[{t:'Earth is much nearer the Sun in summer',m:'ss-closer'},{t:'The Sun gives out much more light in summer',m:'ss-hotter-sun'},'Our half of Earth leans towards the Sun'],a:2,
      why:'In summer our half of the Earth leans towards the Sun, so the Sun is high and the days are long. The distance hardly changes, and the Sun shines about the same all year.'},
    {type:'num',c:'tw-mass',q:'Zara’s card says lithium-7. Lithium atoms always have 3 protons. How many neutrons does lithium-7 have? Dial the number.',
      a:4,unit:'neutrons',min:0,max:10,step:1,wrong:{'7':'tw-name-neutrons'},
      why:'The mass number is protons plus neutrons, so the neutrons are 7 − 3 = 4. The 7 in the name counts the protons AND the neutrons together, not just the neutrons.'},
    {c:'hr-radiation',uses:['infrared'],q:'An astronaut outside a space station feels warmth where the Sun shines on her glove. There is almost no air there. How does the warmth reach her?',
      opts:['As waves, like infrared, that need no air',{t:'Hot air carries it across the gap from the Sun',m:'hr-air-carries'},{t:'It cannot: empty space blocks energy',m:'hr-space-blocks'}],a:0,
      why:'Waves such as infrared carry the Sun’s energy through empty space and need nothing to travel through. Hot air only rises, and there is almost no air between the Sun and us.'},
    {c:'ws-uses',uses:['ultraviolet'],q:'Sami says: “I cannot see or feel ultraviolet from the Sun, so it cannot hurt me.” What is true?',
      opts:[{t:'He is right: waves we cannot see cannot hurt us',m:'ws-xuv-harmless'},'Too much can burn skin, so shade and cream help',{t:'Sunburn comes from heat, so only a hot day can burn you'}],a:1,
      why:'Ultraviolet is invisible, but too much of it burns skin and harms eyes. You cannot feel a sunburn starting. It comes from ultraviolet, not from heat, so it can happen on cool days too. Shade and sun cream protect us.'}
  ],

  gadget:{id:'sunball',name:'Sun Ball',line:'Back home, Khala Zara hangs a round golden lamp on the wall and writes under it: “Our star, next door. 109 Earths wide, 15 million degrees inside, about 8 minutes away by light. Look at the lamp, Sami, NEVER at the real thing.” Biscuit sits under the lamp. It is warm.'},

  /* the cliffhanger: leads into chapter 6 (Sami: "Then why are they so tiny?") */
  next:{
    beats:[
      {sky:'night',who:'narrator',scene:'river',say:'The last train left. They walked to the river, where the sky had turned dark purple. Mr Gurgle climbed off Biscuit. Over the water, tiny lights blinked on, one by one. Sami counted: one, two, three... seven. Biscuit counted with her tail.'},
      {sky:'night',who:'zara',face:'happy',holds:{zara:'mug'},say:'Look up, both of you. Those little lights are suns, too.'},
      {sky:'night',who:'sami',face:'wow',say:'SUNS?! Then why are they so tiny?'},
      {sky:'night',who:'zara',face:'smug',holds:{zara:'mug'},say:'Because they are very, very far away. How far? That is the next question.'}
    ],
    teaser:'How far away is a star?'
  }
});
})();
