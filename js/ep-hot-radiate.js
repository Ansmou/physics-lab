/* Physics Lab: chapter 9, "Nobody Lit a Fire" (radiation, absorbing and reflecting). World 2 "Hot & Tiny", room 2.3.
   The finale of the serial "The Case of the Hot Spanner". Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'radiation',w:'radiation',say:'RAY-dee-AY-shun',room:'2.3',mean:'Thermal energy that travels as waves. It does not need air, water or anything else to carry it.',ex:'The Sun’s warmth reaches us by radiation, across empty space.',root:'From the Latin "radius", which means a ray, or the spoke of a wheel. Rays spread out from the Sun in every direction, like spokes.',ur:'اشعاع',formal:'Radiation (thermal radiation) is the transfer of thermal energy by infrared waves. It needs no material to travel through, so it can cross a vacuum. Every object gives out radiation, and hotter objects give out more.'});
PL.word({id:'infrared',w:'infrared',say:'IN-fruh-RED',room:'2.3',mean:'Invisible rays that we feel as warmth. Every warm thing sends them out, and the Sun sends out lots.',ex:'You cannot see infrared, but you can feel it as warmth on your face.',root:'From the Latin "infra", which means "below", and the colour red. These waves sit just below red light.',ur:'زیریں سرخ',formal:'Infrared radiation is a kind of electromagnetic wave that sits just beyond red light in the spectrum. All objects give it out, hotter objects give out more, and our skin feels it as warmth.'});
PL.word({id:'absorb',w:'absorb',say:'ub-ZORB',room:'2.3',mean:'To take something in. A dark surface absorbs infrared: it takes the energy in, so it gets warmer.',ex:'A black T-shirt absorbs more of the Sun’s infrared than a white one.',root:'From the Latin "absorbere", which means "to swallow up".',ur:'جذب کرنا',formal:'A surface absorbs radiation when it takes in the energy of the radiation and its own thermal energy goes up. Dark, matt surfaces are the best absorbers. Light, shiny surfaces reflect most of the radiation instead.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'hr-radiation',name:'Radiation: infrared across empty space',world:'heat',room:'2.3',
  sum:'Thermal energy can travel as infrared waves, in straight lines, through empty space, with no material needed. That is how the Sun’s energy reaches Earth. Every warm object sends out infrared, and hotter objects send out more.',
  dinner:'The Sun is about 150 million kilometres away and almost nothing lies in between. So how does its warmth reach us? (By radiation: infrared waves that need nothing to travel through.)',
  home:'Switch on a desk lamp with a grown-up and wait a few minutes. Hold your hand about 20 centimetres from the bulb, never touching it, and feel the warmth. Now slide a book between your hand and the bulb. The warmth stops, because infrared travels in straight lines and the book blocks it.'});
NEXT.concept({id:'hr-surfaces',name:'Dark and shiny surfaces',world:'heat',room:'2.3',
  sum:'Dark, matt surfaces absorb the most infrared, and they also send it out best. Light, shiny surfaces reflect most of the infrared, so they stay cooler in the Sun.',
  dinner:'Why do many people in hot countries wear light clothes and paint their roofs white? (Light surfaces reflect more of the Sun’s infrared, so less energy is absorbed.)',
  home:'Wrap one plastic bottle of cool water in black paper and another in shiny kitchen foil. Stand both in the sun for twenty minutes. Then feel the water in each one, or use a thermometer. The black one warms up more.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'hr-air-carries',c:'hr-radiation',
  kid:'Lots of people think hot air carries the Sun’s warmth to us. But hot air only rises, and there is almost no air between us and the Sun. The warmth comes as infrared waves, which need no air at all.',
  parent:'Your child thinks the Sun’s warmth reaches us carried by hot air (convection) or passed along through the air (conduction).',
  talk:'Ask: “How does the Sun warm an astronaut in space, where there is no air?” Then talk about infrared waves crossing empty space.'});
NEXT.misc({id:'hr-space-blocks',c:'hr-radiation',
  kid:'Lots of people think space is too empty or too cold for the Sun’s energy to cross it. But infrared needs nothing to travel through. Empty space is no problem for it.',
  parent:'Your child thinks energy cannot cross empty space, so the Sun could not warm us.',
  talk:'Ask: “If the Sun’s energy could not cross space, what would the Earth be like?” (Cold and dark.) Then find out what does cross it: light and infrared.'});
NEXT.misc({id:'hr-needs-air',c:'hr-radiation',
  kid:'Lots of people think radiation needs air, or some other material, to carry it, like the wind. But infrared waves need nothing at all. They can even cross empty space.',
  parent:'Your child thinks radiation needs air (or another material) to travel through, like the wind does.',
  talk:'Ask: “Sunshine reaches us from space, where there is no air. So does it need air to travel?” Then see how that differs from a spoon, which has to touch.'});
NEXT.misc({id:'hr-dark-attracts',c:'hr-surfaces',
  kid:'Lots of people think dark colours attract heat, like a magnet. But the Sun sends the same infrared to every can. A black surface just absorbs more of it, and a shiny one bounces most of it away.',
  parent:'Your child thinks dark colours attract or make heat, instead of absorbing more of the radiation that lands on them.',
  talk:'Ask: “Does a black shirt pull heat out of the air, or does it take in more of what the Sun sends?” Try a black sock and a white sock in the sun.'});
NEXT.misc({id:'hr-shiny-hotter',c:'hr-surfaces',
  kid:'Lots of people think shiny things get hotter in the Sun because they sparkle. But shiny surfaces reflect (bounce back) most of the infrared, so they take in less energy and stay cooler.',
  parent:'Your child thinks bright or shiny objects get the hottest in the Sun. In fact shiny surfaces reflect most of the radiation, so they stay cooler.',
  talk:'Put a shiny spoon and a dark plastic spoon in the sun for ten minutes. Ask: “Which one feels warmer? Where did the other one’s energy go?”'});
NEXT.misc({id:'hr-same-sun',c:'hr-surfaces',
  kid:'Lots of people think the same Sun means the same warming. But the Sun sends the same infrared to both cans, and the cans take in different amounts. Black absorbs most of it. Silver bounces most of it away.',
  parent:'Your child thinks things in the same sunshine end up equally hot, whatever their colour or surface.',
  talk:'Ask: “Two cars stand in the same sunshine, one black and one white. Are the seats equally hot? Why not?”'});
NEXT.misc({id:'hr-black-keeps',c:'hr-surfaces',
  kid:'Lots of people think a black can soaks up heat and then keeps it. But a surface that is good at taking infrared in is also good at sending it out. A hot black can cools down faster than a hot shiny one.',
  parent:'Your child thinks dark surfaces hold on to heat. In fact dark, matt surfaces are good at both absorbing and giving out radiation.',
  talk:'Ask: “Why do flasks for hot drinks have shiny silver walls inside?” (Shiny walls send out very little infrared, so the drink loses less energy that way.)'});
NEXT.misc({id:'hr-only-hot',c:'hr-radiation',
  kid:'Lots of people think only very hot things, like the Sun or a fire, send out infrared. But every warm thing does: a cup of chai, Biscuit, and even you. Hotter things just send out more.',
  parent:'Your child thinks only very hot objects radiate. In fact all objects radiate, and hotter ones radiate more.',
  talk:'Hold your palm close to your cheek, not touching. Ask: “Is that warmth coming from a fire?” (No, it is coming from you: infrared.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var BASE=30,HOT=70,MINS=10,RUNSEC=7;           /* start temperature, hot-water temperature, minutes in one test, real seconds it takes */
var COOL={b:46,v:58};                          /* hot water after 10 minutes in the shade: black can, silver can */
function sunEnd(s,black){return BASE+(black?8:2)*s;}   /* sun test: black gains 8 degrees per step of Sun strength, silver gains 2 */
function sunT(s,black,t){return BASE+(black?8:2)*s*(1-Math.exp(-t/4))/(1-Math.exp(-MINS/4));}
function coolT(black,t){return BASE+(HOT-BASE)*Math.exp(-Math.log((HOT-BASE)/((black?COOL.b:COOL.v)-BASE))/MINS*t);}
function sunNums(L){var r=L&&L.sun,s=r?r.s:3;return {s:s,b:sunEnd(s,true),v:sunEnd(s,false),ran:!!r};}

/* tiny pictures for the prediction buttons */
function canIcon(kind){
  var body=kind==='black'?'#2a2a32':'#c3ccd6',lid=kind==='black'?'#3d3d49':'#f1f5f8';
  var shine=kind==='silver'?'<rect x="31" y="40" width="7" height="42" rx="3.5" fill="#fff" opacity=".9"/><rect x="60" y="44" width="4" height="34" rx="2" fill="#fff" opacity=".6"/>':'';
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx="30" ry="6" fill="#6b4a2a" opacity=".25"/><ellipse cx="50" cy="84" rx="26" ry="8" fill="'+body+'"/><rect x="24" y="30" width="52" height="54" fill="'+body+'"/>'+shine+'<ellipse cx="50" cy="30" rx="26" ry="8" fill="'+lid+'" stroke="#6b7480" stroke-width="2"/></svg>';
}

NEXT.episode({
  id:'hot-radiate',title:'Nobody Lit a Fire',world:'heat',room:'2.3',
  concepts:['hr-radiation','hr-surfaces'],
  words:['radiation','infrared','absorb'],

  /* 1. the story hook: picks up from the cliffhanger. The problem comes first. */
  hook:[
    {who:'narrator',say:'Everybody squinted at the bright sky. (Never look straight at the Sun: it hurts your eyes!) Zara waved the kids away from the hot tank lid. Mr Gurgle looked at nothing. He sat on his nest, up against the tank, looking happy.'},
    {who:'noor',face:'smug',say:'Easy, Sami. The Sun heats the air, and the hot air floats over to us. That is {{convection}}. I read it in a book.'},
    {who:'zara',face:'think',say:'Hot air only floats UP, Noor, and high above us there is almost no air at all. {{conduction|Conduction}} needs touching. Convection needs air or water. Space has neither.'},
    {who:'sami',face:'wow',say:'But the Sun warms my face EVERY day! If it is not conduction and not convection, then what is it?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'There must be a THIRD way! Let us test it. Two cans: one matt black (dull, not shiny) and one shiny silver, with a thermometer in each. Same sunshine, same time.'},
    {who:'biscuit',face:'smug',say:'Mrrow. (Biscuit moves from the shady side to the sunniest spot on the roof. She says she has known the answer for years. She just never wrote it down.)'},
    {who:'sami',face:'worry',say:'But which can will get hotter? Or will they be the same, because it is the same Sun?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Two cans, same size, same Sun lamp, same time. One is <b>matt black</b> (dull). One is <b>shiny silver</b>. After <b>10 minutes</b>, which can is hotter?',
    c:'hr-surfaces',truth:'black',
    opts:[
      {k:'black',label:'Black can',icon:canIcon('black')},
      {k:'silver',label:'Silver can',icon:canIcon('silver'),m:'hr-shiny-hotter'},
      {k:'same',label:'The same',icon:'<svg viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#8a5530" font-weight="700">=</text></svg>',m:'hr-same-sun'}
    ]
  },
  toyTip:'Press SUN ON! and watch both cans. Then try a stronger Sun, the hot water test, and Show the rays.',

  /* 3. the toy: two cans in front of a Sun lamp */
  toy:function(api){
    var st=api.state;
    var LIDY=186,BOTY=268,RX=32,RY=9,BX=62,SX=458,THB=118,THS=402;
    st.s=3;st.rays=false;st.clock=0;st.sunRes=null;st.coolRes=null;
    function reset(){st.phase='idle';st.mode='sun';st.t=0;st.cnt=0;}
    reset();
    api.cleanup=function(){reset();};
    /* the temperature of each can right now (exact maths, the same as the story uses) */
    function temp(black){
      if(st.phase==='idle')return BASE;
      var t=st.phase==='count'?0:st.t;
      return st.mode==='sun'?sunT(st.s,black,t):coolT(black,t);
    }
    function go(mode){
      if(st.phase==='count'||st.phase==='run')return;
      st.mode=mode;st.phase='count';st.cnt=.8;st.t=0;SFX.countdown(false);
    }
    function finish(){
      var sun=st.mode==='sun';
      st.phase='done';st.t=MINS;
      if(sun){
        st.sunRes={s:st.s,b:sunEnd(st.s,true),v:sunEnd(st.s,false)};SFX.ding();
        api.say('Same lamp, same time. The black can reached <b>'+st.sunRes.b+' °C</b>. The silver can reached only <b>'+st.sunRes.v+' °C</b>. '+(st.rays?'See the rays? Black soaks them up. Silver bounces most of them away.':'Now switch on “Show the rays” and look at why.'),'zara');
      }else{
        st.coolRes={b:COOL.b,v:COOL.v};SFX.ok();
        api.say('Hot water test: the black can cooled to <b>'+COOL.b+' °C</b>, the silver can only to <b>'+COOL.v+' °C</b>. Black sends out infrared faster, too!','zara');
      }
      api.ran({mode:st.mode,s:st.s,sun:st.sunRes,cool:st.coolRes});
    }
    api.stepper('Sun strength',1,4,3,function(v){st.s=v;reset();SFX.pop();});
    api.button('☀️ SUN ON!',function(){go('sun');},'go big');
    api.button('♨️ Hot water test',function(){go('cool');});
    api.toggle('☀ Show the rays',function(on){st.rays=on;});

    api.onTick(function(dt){
      st.clock+=dt;
      if(st.phase==='count'){
        st.cnt-=dt;
        if(st.cnt<=0){st.phase='run';st.t=0;SFX.countdown(true);}
      }else if(st.phase==='run'){
        st.t+=dt*MINS/RUNSEC;
        if(st.t>=MINS)finish();
      }
    });

    /* ---------- drawing ---------- */
    function chipC(s,cx,y,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+18,x0=clamp(cx-w/2,4,516-w);
      rr2(x0,y-size-2,w,size+10,9);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+3,size,fg,'center');
    }
    function lamp(on){
      var x=260,y=48,r=22,i,a,L;
      if(on){
        for(i=0;i<3;i++){ctx.fillStyle='rgba(255,214,77,'+(.2-i*.05)+')';ctx.beginPath();ctx.arc(x,y,r+8+i*(7+st.s*2)+Math.sin(st.clock*5)*2,0,7);ctx.fill();}
        ctx.strokeStyle='#ffb400';ctx.lineWidth=4;ctx.lineCap='round';L=r+8+st.s*3;
        for(i=0;i<12;i++){a=i*Math.PI/6+st.clock*.4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(r+5),y+Math.sin(a)*(r+5));ctx.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);ctx.stroke();}
      }
      line2(x,0,x,y-r+2,'#6b7480',7);
      circ(x,y,r,on?'#ffd34d':'#e6dcb8','#c98a14',3);
      if(st.mode==='sun')txt(String(st.s),x,y+9,26,on?'#7a3d00':'#a89c78','center');
    }
    function glow(cx,T){
      var h=clamp((T-30)/30,0,1);if(h<.02)return;
      ctx.fillStyle='rgba(255,226,90,'+(h*.5)+')';ctx.beginPath();ctx.ellipse(cx,(LIDY+BOTY)/2,RX+12+h*10,(BOTY-LIDY)/2+14+h*8,0,0,7);ctx.fill();
    }
    function thermo(x,T){
      var yTop=172,yBot=262,sc=(yBot-yTop)/50,y=yBot-(T-20)*sc,k;
      ctx.fillStyle='#fffdf6';rr2(x-7,yTop-6,14,yBot-yTop+12,7);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=2.5;ctx.stroke();
      circ(x,yBot+10,10,'#e2574c','#6e4326',2.5);
      ctx.fillStyle='#e2574c';ctx.fillRect(x-3,y,6,yBot+6-y);
      [30,50,70].forEach(function(v){var yy=yBot-(v-20)*sc;line2(x+7,yy,x+13,yy,'#6e4326',2);});
    }
    function can(cx,black,T){
      var i;
      ctx.fillStyle='rgba(60,30,10,.28)';ctx.beginPath();ctx.ellipse(cx+4,BOTY+4,RX+8,11,0,0,7);ctx.fill();
      if(black){
        ctx.fillStyle='#24242c';ctx.beginPath();ctx.ellipse(cx,BOTY,RX,RY,0,0,7);ctx.fill();
        ctx.fillRect(cx-RX,LIDY,RX*2,BOTY-LIDY);
        ctx.fillStyle='rgba(255,255,255,.06)';ctx.fillRect(cx-RX+6,LIDY,10,BOTY-LIDY);
        ctx.fillStyle='#34343e';ctx.beginPath();ctx.ellipse(cx,LIDY,RX,RY,0,0,7);ctx.fill();
        ctx.strokeStyle='#17171d';ctx.lineWidth=2;ctx.stroke();
      }else{
        ctx.fillStyle='#a5b2bf';ctx.beginPath();ctx.ellipse(cx,BOTY,RX,RY,0,0,7);ctx.fill();
        ctx.fillRect(cx-RX,LIDY,RX*2,BOTY-LIDY);
        ctx.fillStyle='#d3dce4';ctx.fillRect(cx-RX+10,LIDY,14,BOTY-LIDY);
        ctx.fillStyle='#f8fbfd';ctx.fillRect(cx-RX+14,LIDY,6,BOTY-LIDY);
        ctx.fillStyle='#8c9aa8';ctx.fillRect(cx+RX-10,LIDY,10,BOTY-LIDY);
        ctx.fillStyle='#f1f5f8';ctx.beginPath();ctx.ellipse(cx,LIDY,RX,RY,0,0,7);ctx.fill();
        ctx.strokeStyle='#7d8b99';ctx.lineWidth=2;ctx.stroke();
        if(st.mode==='sun'&&st.phase!=='idle'){
          for(i=0;i<3;i++){var sx=cx-20+i*20,sy=LIDY-14-(i%2)*8,al=.5+.5*Math.sin(st.clock*6+i*2);
            ctx.strokeStyle='rgba(255,255,255,'+al+')';ctx.lineWidth=3;ctx.lineCap='round';
            ctx.beginPath();ctx.moveTo(sx-6,sy);ctx.lineTo(sx+6,sy);ctx.moveTo(sx,sy-6);ctx.lineTo(sx,sy+6);ctx.stroke();}
        }
      }
    }
    function steam(cx,T){
      var h=clamp((T-36)/34,0,1),i,x,ph;if(h<.03)return;
      ctx.strokeStyle='rgba(255,255,255,'+(.85*h)+')';ctx.lineWidth=4;ctx.lineCap='round';
      for(i=-1;i<=1;i++){x=cx+i*14;ph=st.clock*3+i*1.7;ctx.beginPath();ctx.moveTo(x,LIDY-8);ctx.bezierCurveTo(x+8*Math.sin(ph),LIDY-20,x-8*Math.sin(ph),LIDY-30,x+4*Math.sin(ph+1),LIDY-42);ctx.stroke();}
    }
    /* a line of little arrows moving along a path: the rays (live = moving, otherwise a dashed line) */
    function rayPackets(x1,y1,x2,y2,col,w,live,off){
      var L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,seg=20,per=58,ph=(st.clock*70+off)%per,d,a,b;
      if(!live){ctx.globalAlpha=.6;line2(x1,y1,x2,y2,col,3,[7,7]);ctx.globalAlpha=1;return;}
      ctx.globalAlpha=.4;line2(x1,y1,x2,y2,col,4);ctx.globalAlpha=1;
      for(d=ph-per;d<L;d+=per){
        a=Math.max(0,d);b=Math.min(L,d+seg);if(b-a<8)continue;
        arrow(x1+ux*a,y1+uy*a,x1+ux*b,y1+uy*b,'#ffffff',w+4);
        arrow(x1+ux*a,y1+uy*a,x1+ux*b,y1+uy*b,col,w);
      }
    }
    function sunRays(lampOn){
      var n=st.s;
      [{cx:BX,b:true},{cx:SX,b:false}].forEach(function(c){
        for(var i=0;i<n;i++){
          var hx=c.cx-20+(i+.5)*40/n,hy=LIDY-4,sx=260+(i-(n-1)/2)*8,sy=78;
          rayPackets(sx,sy,hx,hy,'#ff8c00',4,lampOn,i*13);
          if(c.b){
            if(lampOn){ctx.fillStyle='rgba(255,214,60,'+(.55+.25*Math.sin(st.clock*6+i))+')';ctx.beginPath();ctx.arc(hx,hy,8+2*Math.sin(st.clock*6+i),0,7);ctx.fill();}
          }else{
            var dx=hx-sx,dy=hy-sy,L=Math.hypot(dx,dy);
            rayPackets(hx,hy,hx+dx/L*44,hy-dy/L*44,'#ffa020',4,lampOn,i*13+20);
            if(lampOn)circ(hx,hy,3,'rgba(255,110,0,.7)');
          }
        }
      });
      chipC('Absorbed',BX,128,'#ff8c00','#ffffff');
      chipC('Bounces off',SX,128,'#6f8196','#ffffff');
    }
    function outRays(cx,n,len,w){
      for(var i=0;i<n;i++){
        var a=-Math.PI/2+(i-(n-1)/2)*.62;
        rayPackets(cx+Math.cos(a)*10,LIDY-8+Math.sin(a)*4,cx+Math.cos(a)*len,LIDY-8+Math.sin(a)*len,'#e2574c',w,true,i*17);
      }
    }
    function graph(){
      var ax=190,ay0=190,aw=180,ah=92,ay1=ay0+ah,i;
      function gx(t){return ax+t/MINS*aw;}
      function gy(T){return ay1-(T-25)/50*ah;}
      function curve(black,col){
        if(st.phase==='idle')return;
        var tEnd=st.phase==='count'?0:st.t,n=40,k,t;
        ctx.lineJoin='round';ctx.lineCap='round';
        for(k=0;k<2;k++){
          ctx.strokeStyle=k?col:'#ffffff';ctx.lineWidth=k?5:9;ctx.beginPath();
          for(i=0;i<=n;i++){t=tEnd*i/n;var T=st.mode==='sun'?sunT(st.s,black,t):coolT(black,t);if(i)ctx.lineTo(gx(t),gy(T));else ctx.moveTo(gx(t),gy(T));}
          ctx.stroke();
        }
        circ(gx(tEnd),gy(st.mode==='sun'?sunT(st.s,black,tEnd):coolT(black,tEnd)),7,col,'#ffffff',2);
      }
      panel(140,152,240,172,'rgba(255,253,246,.95)','#cfae86');
      circ(204,167,6,'#24242c');txt('Black',214,173,17,'#3a2418','left');
      circ(288,167,6,'#8c9aa8');txt('Silver',298,173,17,'#3a2418','left');
      [30,50,70].forEach(function(v){line2(ax,gy(v),ax+aw,gy(v),'rgba(110,67,38,.2)',1.5);txt(String(v),ax-6,gy(v)+6,17,'#6e4326','right');});
      line2(ax,ay0-4,ax,ay1,'#6e4326',2.5);line2(ax,ay1,ax+aw,ay1,'#6e4326',2.5);
      txt('°C',ax-6,ay0-8,17,'#6e4326','right');
      [0,5,10].forEach(function(v){txt(String(v),gx(v),ay1+21,17,'#6e4326','center');});
      txt('minutes',gx(5),ay1+40,17,'#6e4326','center');
      if(st.phase==='idle')txt('Graph grows here',gx(5),gy(60)+6,17,'rgba(110,67,38,.6)','center');
      curve(false,'#8c9aa8');curve(true,'#24242c');
    }
    api.onDraw(function(){
      var sun=st.mode==='sun',lampOn=sun&&st.phase!=='idle',shade=!sun&&st.phase!=='idle';
      var tb=temp(true),tv=temp(false),i,stat;
      /* sky, a soft skyline, the roof wall and the rooftop floor */
      var g=ctx.createLinearGradient(0,0,0,190);g.addColorStop(0,shade?'#9db1c2':'#8fd0f4');g.addColorStop(1,shade?'#cad7e1':'#e8f5ff');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,190);
      ctx.fillStyle=shade?'rgba(110,125,145,.3)':'rgba(217,139,95,.3)';
      [[6,128,44],[56,146,30],[92,118,46],[144,140,36],[186,150,40],[330,144,38],[372,124,44],[422,142,34],[462,120,50]].forEach(function(b){ctx.fillRect(b[0],b[1],b[2],176-b[1]);});
      cloud(70,86,1);cloud(400,100,.9);
      ctx.fillStyle='#c97a4e';ctx.fillRect(0,170,520,18);ctx.fillStyle='#e0a276';ctx.fillRect(0,168,520,5);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      lamp(lampOn);
      graph();
      glow(BX,tb);glow(SX,tv);
      thermo(THB,tb);thermo(THS,tv);
      can(BX,true,tb);can(SX,false,tv);
      if(!sun){steam(BX,tb);steam(SX,tv);}
      /* the idea: rays coming in (sun test) or going out (hot water test) */
      if(st.rays){
        if(sun){sunRays(lampOn);}
        else{
          outRays(BX,3,56,7);outRays(SX,1,34,4);
          chipC('Sends out lots',BX,104,'#e2574c','#ffffff');
          chipC('Sends out little',SX,104,'#6f8196','#ffffff');
        }
      }
      /* temperatures and names under the cans */
      [[BX,tb,'Matt black'],[SX,tv,'Shiny silver']].forEach(function(c){
        rr2(c[0]-42,276,84,32,10);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=2.5;ctx.stroke();
        txt(Math.round(c[1])+' °C',c[0],300,22,'#3a2418','center');
        txt(c[2],c[0],330,17,'#4a2410','center');
      });
      /* the clock and the state of the test */
      chipC('⏱ '+Math.floor(st.t+1e-6)+' min',64,34,'rgba(255,253,246,.95)','#3a2418',20);
      if(st.phase==='idle')stat='Press SUN ON!';
      else if(st.phase==='count')stat='Ready…';
      else if(st.phase==='run')stat=sun?'The Sun is on':'In the shade';
      else stat=sun?'Black is hotter!':'Black cooled more!';
      chipC(stat,424,34,'rgba(255,253,246,.95)','#17395c',20);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred,n=sunNums(E.last),v=n.ran?'reached':'reaches';
      var nums='On Sun strength '+n.s+', black '+v+' <b>'+n.b+' °C</b> and silver only <b>'+n.v+' °C</b>.';
      if(p==='black')return 'You guessed the <b>black</b> can, and you were right! '+nums+' Both started at '+BASE+' °C.';
      if(p==='silver')return 'You guessed the <b>shiny silver</b> can. Not this time! '+nums+' A guess is how every scientist starts.';
      return 'You guessed <b>the same</b>. Not this time! '+nums+' A guess is how every scientist starts.';}},
    {who:'zara',face:'cheer',say:'The Sun sends out energy that travels as waves, in straight lines, through empty space. It needs no air and no spoon. This way of moving {{thermal-energy|thermal energy}} is called {{radiation}}.'},
    {who:'zara',face:'smug',say:'Some of those waves are called {{infrared}}. We cannot see them, but our skin feels them as warmth. Everything warm sends out infrared, even you, Sami. Hotter things send out more.'},
    {who:'zara',face:'cheer',say:'Now the cans. The same sunshine, with its infrared, landed on both. The dark, matt can took it in. We say it {{absorb|absorbed}} the infrared, so it gained energy and got hotter. Shiny silver reflects (bounces back) most of it.'},
    {who:'zara',face:'think',say:function(E){
      var L=E.last||{};
      if(L.cool)return 'And in your hot water test, the black can cooled from '+HOT+' °C to '+COOL.b+' °C. The silver can only cooled to '+COOL.v+' °C. Dark, matt surfaces are best at taking infrared in AND at sending it out.';
      return 'The hot water test shows a second secret. In the shade, a hot black can cools from '+HOT+' to '+COOL.b+' °C, but a silver one only to '+COOL.v+' °C. Dark, matt surfaces are best at taking infrared in AND sending it out.';}},
    {who:'noor',face:'wow',say:'Wait! The water tank is BLACK, like our black can! Its lid sat in the full afternoon Sun and absorbed infrared all day. And Mr Gurgle’s nest is right up against that hot lid!'},
    {who:'zara',face:'cheer',say:'Yes! The hot lid touched my spanner at the nest end. Thermal energy flowed in by {{conduction}}, like in Sami’s spoon, and crept towards the handle. That is why the nest end was hottest. Hot air did very little.'},
    {who:'narrator',say:'So nobody lit a fire. The Sun did it, with infrared that crossed 150 million kilometres of empty space. Mr Gurgle only picked the sunniest, darkest spot because he likes it warm. Everyone laughed. “Hroo,” said Mr Gurgle.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the Sun’s energy not need air to travel?',a:'Radiation is energy carried by waves, and these waves can cross empty space. {{conduction|Conduction}} and {{convection}} pass energy along using particles, so they need something to be there. Radiation needs nothing, so it can cross the space between the Sun and us.'},
    {q:'Why do people wear white clothes in hot, sunny places?',a:'Light surfaces reflect (bounce back) most of the infrared that lands on them, so less energy is absorbed. White clothes stay cooler than black ones. Many roofs in hot countries are painted white for the same reason.'},
    {q:'The black can heated up fastest AND cooled down fastest. Is that a mistake?',a:'No, it is real! A surface that is good at taking infrared in is also good at sending it out. A shiny surface is poor at both. That is one reason why a flask for hot drinks has shiny silver walls inside.'},
    {q:'How long does the Sun’s infrared take to reach us?',a:'About 8 minutes! It crosses 150 million kilometres at the {{speed}} of light, the fastest speed there is. The sunshine on your face right now left the Sun about 8 minutes ago.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'hr-radiation',q:'The Sun is very far away, and almost nothing lies between it and us. How does its thermal energy reach us?',
      opts:[{t:'Hot air carries it all the way from the Sun',m:'hr-air-carries'},'Infrared waves bring it across the empty space',{t:'Particles bump it along, like in a metal spoon',m:'hr-needs-air'}],a:1,
      why:'Hot air and bumping particles both need something to carry the energy. Infrared waves need nothing, so they can cross empty space.'},
    {type:'fill',c:'hr-radiation',uses:['radiation'],q:'Thermal energy that travels as infrared waves, with no air or other material needed, is called ___.',
      bank:['conduction','convection','radiation'],a:'radiation',
      why:'Radiation is thermal energy carried by waves such as infrared. Conduction needs touching particles, and convection needs a moving liquid or gas.'},
    {type:'teach',c:'hr-surfaces',uses:['infrared','absorb'],q:'(Biscuit finds a black spoon and a shiny silver spoon in the sun. She asks: “Mrrow? Why does the black one get hotter?”) What do you teach her?',
      opts:[{t:'Black things pull heat towards them, like a magnet',m:'hr-dark-attracts'},{t:'The Sun sends more of its energy to the black one',m:'hr-dark-attracts'},'The black one absorbs more of the infrared from the Sun'],a:2,
      why:'Both spoons get the same infrared from the Sun. The black spoon absorbs (takes in) more of it. The shiny spoon bounces most of it away.'},
    {type:'order',c:'hr-radiation',uses:['radiation','infrared','absorb'],q:'Put the Sun’s journey to the hot spanner in order, from the start to the end.',
      items:['The Sun sends out infrared','Infrared crosses empty space to the tank lid','The dark lid absorbs it and gets hot','Conduction passes energy into the spanner'],
      why:'The Sun sends infrared through empty space. The dark lid absorbs it and heats up. The lid touches the spanner, so conduction carries thermal energy into it.'},
    {c:'hr-surfaces',q:'Two cans of hot water cool in a shady room. One can is matt black (dull). One is shiny silver. Which one cools faster?',
      opts:['The black can: dark surfaces send out infrared best',{t:'The black can stays hot longer, because it absorbs so well',m:'hr-black-keeps'},{t:'Both cool at the same speed, because the room is the same'}],a:0,
      why:'A surface that is good at taking infrared in is also good at sending it out. So the black can loses its energy faster. Shiny silver loses it slowly.'},
    {think:'Noor says: “Space is empty and cold, so the Sun’s warmth cannot cross it.” Is she right?',peek:'No! Infrared needs nothing to travel through. It crosses the empty space easily and warms whatever absorbs it. That is how the Sun warms the Earth.',c:'hr-radiation'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {c:'hr-radiation',uses:['radiation','infrared'],q:'You sit beside a bonfire, not above it, and your face feels warm. How does most of that warmth reach you?',
      opts:['As infrared waves, straight from the fire',{t:'On hot air that blows from the fire to you',m:'hr-air-carries'},{t:'By particles bumping along from the fire',m:'hr-needs-air'}],a:0,
      why:'Hot air from a fire mostly rises. The warmth you feel at the side comes as infrared waves, which travel in straight lines.'},
    {c:'hr-radiation',uses:['infrared'],q:'Two bricks are the same size and colour. One is warm and one is very hot. What is true about the infrared they send out?',
      opts:[{t:'Only the very hot brick sends out any',m:'hr-only-hot'},'The very hot brick sends out more',"Both send out the same amount of it"],a:1,
      why:'Every warm thing sends out infrared, and hotter things send out more.'},
    {c:'hr-surfaces',uses:['absorb','infrared'],q:'Two huts in hot sunshine are the same, but one has a white roof and one has a black roof. Which hut stays cooler?',
      opts:[{t:'The black one: its roof holds heat on top',m:'hr-black-keeps'},{t:'Neither: the same Sun warms both the same',m:'hr-same-sun'},'The white one: its roof reflects more'],a:2,
      why:'A white roof bounces more of the Sun’s energy away, so less gets in. A black roof absorbs more of it.'},
    {c:'hr-surfaces',uses:['infrared'],q:'You want soup to stay hot for longer in a cool room. Two metal bowls are the same, but one is shiny silver outside and one is matt black. Which is better?',
      opts:['The shiny one, as it sends out less',{t:'The black one, as it holds heat in',m:'hr-black-keeps'},'Either, as colour only matters in sun'],a:0,
      why:'A shiny surface is poor at sending out infrared, so the soup loses energy more slowly.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'hr-radiation',q:'A space probe is far from Earth, with no air around it. Its sunny side gets warm. How does the Sun’s energy reach it?',
      opts:[{t:'By convection: warm air rises up to the probe',m:'hr-air-carries'},'By radiation: infrared waves cross empty space',{t:'Empty space stops energy, so something inside warms it',m:'hr-space-blocks'}],a:1,
      why:'Infrared needs no air or other material. It crosses empty space and warms whatever absorbs it, even a space probe.'},
    {type:'num',c:'hr-surfaces',q:'A black umbrella and a white umbrella both start at 30 °C in the same Sun. The white one warms up by 4 °C. The black one warms up by 12 °C. How hot is the black umbrella now?',
      a:42,unit:'°C',min:20,max:60,step:1,wrong:{'34':'hr-same-sun'},
      why:'The black umbrella starts at 30 °C and warms up by 12 °C: 30 + 12 = 42 °C. It absorbs more infrared than the white one, so it warms up more.'},
    {type:'fill',c:'hr-surfaces',uses:['absorb'],q:'A dark, matt (not shiny) surface ___ most of the infrared that lands on it, so it gets warmer.',
      bank:['bounces back','lets through','absorbs'],a:'absorbs',
      why:'Dark, matt surfaces absorb (take in) most of the infrared that lands on them. Light, shiny surfaces bounce most of it back.'},
    {c:'hr-radiation',q:'A cup of chai stands on a table. Is the cup sending out infrared?',
      opts:['Yes. Every warm thing sends out infrared',{t:'No. Only very hot things, like a fire, do that',m:'hr-only-hot'},{t:'Only if there is air all around the cup',m:'hr-needs-air'}],a:0,
      why:'Every warm object sends out infrared, and hotter objects send out more. A cup of chai sends out a lot. So does everyone sitting round it.'}
  ],

  gadget:{id:'sunhat',name:'Sun Hat',line:'Khala Zara hangs a big white sun hat on the wall. “White, because now I know why,” she says. “My other hat is a colander, a pot with holes in it. Do not ask.”'},

  /* the cliffhanger: leads into a future world, Waves, Light and Sound */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Case closed! The Sun did it, and Mr Gurgle sat in the best spot. Chai for the people, fish treats for Biscuit, seeds for Mr Gurgle!'},
      {who:'narrator',say:'That evening Zara polished her spanner until it shone like a mirror. She held it up in the last of the sunshine. FLICK! A bright spot of light zipped across the roof. Biscuit chased it very seriously.'},
      {who:'sami',face:'wow',say:'Khala, look at the wall! The light spot is splitting! Red, orange, yellow, green, blue… It is a tiny rainbow!'},
      {who:'noor',face:'worry',say:'A rainbow? From a SPANNER? There is no rain! That is not possible!'},
      {who:'zara',face:'think',say:'Hmm. A rainbow with no rain. This spanner is hiding a secret.'}
    ],
    teaser:'A rainbow with no rain?',to:'wave-rope'
  }
});
})();
