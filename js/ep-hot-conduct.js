/* Physics Lab next: chapter 7 of "The Case of the Hot Spanner", "Metal Spoon, Wooden Spoon" (conduction, conductors and insulators).
   World 2 "Hot & Tiny", room 2.3. Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'thermal-energy',w:'thermal energy',say:'THUR-mul EN-er-jee',room:'2.3',mean:'The energy of all the jiggling particles in something. When it moves from a hot place to a colder place, people call it heat.',ex:'Thermal energy moved from the chai to the spoon.',root:'From the Greek word "thermos", which means "hot". Think of a thermos flask and a thermometer.',ur:'حرارتی توانائی',formal:'Thermal energy is the energy stored in the moving (vibrating) particles of an object. It is transferred from a place at higher temperature to a place at lower temperature, by conduction, convection or radiation.'});
PL.word({id:'conduction',w:'conduction',say:'kun-DUK-shun',room:'2.3',mean:'How thermal energy passes along a solid, from the hot part to the colder part, as jiggling particles bump their neighbours.',ex:'Conduction carried the heat from the chai up the metal spoon to Sami’s fingers.',root:'From the Latin "conducere": "con" means together and "ducere" means to lead. The energy is led along.',ur:'ایصال',formal:'Conduction is the transfer of thermal energy through a material, or between materials that touch, and it matters most in solids. The particles vibrate and pass energy to their neighbours (and in metals free electrons help). Energy goes from the hotter part to the colder part.'});
PL.word({id:'conductor',w:'conductor',say:'kun-DUK-ter',room:'2.3',mean:'A material that passes thermal energy along quickly. All metals are good conductors.',ex:'A copper pan is a good conductor, so it heats up very fast.',root:'From the Latin "conducere", which means "to lead along". A conductor leads energy along.',ur:'موصل',formal:'A thermal conductor is a material through which thermal energy passes quickly. Metals such as copper and iron are good thermal conductors.'});
PL.word({id:'insulator',w:'insulator',say:'IN-syoo-LAY-ter',room:'2.3',mean:'A material that passes thermal energy along slowly. Wood, plastic, wool and trapped air are insulators.',ex:'A woolly hat is a good insulator, so Sami’s head stays warm.',root:'From the Latin "insula", which means "island". An island is cut off from the land around it.',ur:'غیر موصل',formal:'A thermal insulator is a poor conductor: thermal energy passes through it slowly. Trapped air is an excellent insulator, which is why wool, feathers and fur keep animals and people warm.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'hc-conduction',name:'Conduction: thermal energy passed along a solid',world:'heat',room:'2.3',
  sum:'Conduction is how thermal energy passes along a solid, from the hot part to the colder part. The jiggling particles bump their neighbours and pass the energy on. The particles stay in their places: only the energy moves, and it always goes from hot to cold.',
  dinner:'A metal spoon stands in a hot pot with only its tip in the soup. Soon the handle gets hot too. How did the heat get there? Did anything travel along the spoon? (Only the energy did. The particles just jiggled and bumped.)',
  home:'Ask a grown-up to pour hot (not boiling) water into a cup. Stand a metal spoon and a wooden spoon in it. Put a small dab of butter on each handle, just above the rim of the cup. After a few minutes the butter on the metal spoon slides first, because the energy crept up the metal faster.'});
NEXT.concept({id:'hc-materials',name:'Conductors and insulators',world:'heat',room:'2.3',
  sum:'Metals are good conductors: they pass thermal energy quickly. Wood, plastic, cloth and trapped air are insulators: they pass it slowly. A metal spoon feels colder than a wooden spoon at the same temperature because it carries thermal energy away from your hand faster.',
  dinner:'Why is a cooking pot made of metal, but its handle made of wood or plastic? And why does a steel spoon feel colder than a wooden one in the same kitchen?',
  home:'Put one ice cube on a metal tray and one on a wooden board or plastic plate in the same room. The cube on the metal melts first, because metal passes thermal energy from the room to the ice quickly. Touch both surfaces too: the metal feels colder, yet the room is the same temperature.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'hc-metal-colder',c:'hc-materials',
  kid:'In the same room, metal and wood are the SAME temperature! Metal only feels colder because it carries thermal energy away from your hand faster.',
  parent:'Your child thinks a metal object is colder than a wooden one that has been sitting in the same room.',
  talk:'Touch a metal spoon and a wooden spoon from the same drawer. Ask: “Which is colder?” Then check both with a thermometer and talk about why the metal FEELS colder.'});
NEXT.misc({id:'hc-cold-flows',c:'hc-conduction',
  kid:'It is easy to think cold flows into your hand. But cold is not a thing! Thermal energy always flows from hot to cold, so it is your hand’s energy that flows OUT, into the cold thing.',
  parent:'Your child talks about “cold” moving from an object into their hand, instead of thermal energy moving out of the hand.',
  talk:'Hold an ice cube and ask: “Is cold going into your hand, or is something leaving your hand?” Say it together: the energy leaves your warm hand and goes into the ice.'});
NEXT.misc({id:'hc-particles-travel',c:'hc-conduction',
  kid:'Picture a line of particles, each bumping its neighbour. That is a heated rod. No hot particle runs along it. They stay in their places and only jiggle, and the energy is passed along.',
  parent:'Your child thinks the heat travels along a solid as a stream of moving hot particles.',
  talk:'Line up some people and pass a tap on the shoulder down the line. Ask: “Did the people run, or did the tap travel?” That is how thermal energy passes along a solid.'});
NEXT.misc({id:'hc-wood-no-heat',c:'hc-materials',
  kid:'Think of a wooden spoon in hot chai. Its end gets hot, so wood can get hot! Wood just passes the energy along very slowly, so the far end stays cool for a long time.',
  parent:'Your child thinks wood (or plastic) cannot get hot, rather than seeing that it passes thermal energy along slowly.',
  talk:'Ask: “If you hold a wooden spoon in a fire, does the end in the fire get hot?” Yes! It is the other end that stays cool for a while. Slow is not the same as never.'});
NEXT.misc({id:'hc-all-same',c:'hc-materials',
  kid:'Solids do not all pass heat along equally well. Metals are quick. Glass and wood are slow. That is why we choose each material with care.',
  parent:'Your child thinks all solid materials conduct thermal energy equally well.',
  talk:'Look at a pan: ask why the pan is metal but the handle is wood or plastic. If all materials were the same, we would not bother to use two.'});
NEXT.misc({id:'hc-insulator-makes-heat',c:'hc-materials',
  kid:'Many people first think a jumper or a blanket makes its own heat. It does not! It is an insulator. It slows down the thermal energy leaving YOUR body, so you stay warm.',
  parent:'Your child thinks wool, blankets or coats produce warmth rather than slowing the loss of the body’s own thermal energy.',
  talk:'Wrap a blanket round a cold water bottle and ask: “Will the blanket warm it?” Check later. The blanket cannot make heat, but it can slow heat leaving a hot bottle.'});

var H={sami:''};
/* a tiny picture of a rod with three wax puddles (the guess buttons) */
function rodIcon(col){
  var h='<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="48" width="80" height="16" rx="6" fill="'+col+'" stroke="#6e4326" stroke-width="3"/>';
  [32,54,76].forEach(function(x){h+='<ellipse cx="'+x+'" cy="46" rx="9" ry="3.5" fill="#ffe27a"/>';});
  return h+'<path d="M12 80 Q2 68 10 56 Q11 66 18 66 Q22 74 12 80Z" fill="#f2742f"/></svg>';
}

NEXT.episode({
  id:'hot-conduct',title:'Metal Spoon, Wooden Spoon',world:'heat',room:'2.3',scene:'kitchen',guest:'shirin',
  concepts:['hc-conduction','hc-materials'],
  words:['thermal-energy','conduction','conductor','insulator'],

  /* 1. the story hook: a problem, not a lesson */
  hook:[
    {who:'narrator',holds:H,say:'Sami was still blowing on his fingers. The metal spoon stood in the bubbling chai pot, and its handle was HOT. Noor stirred the same pot with a wooden spoon, as calm as a sleeping cat.'},
    {who:'sami',face:'wow',holds:H,say:'Khala! Only the BOTTOM of the spoon was in the chai! The handle was up in the air, far from the flame! How did the heat get all the way up there?'},
    {who:'noor',face:'smug',holds:H,say:'My wooden spoon sat in the same chai for the same time. Its handle is as cool as a cucumber. So some spoons let the heat through and some do not. Obviously.'},
    {who:'narrator',holds:H,say:'Mr Gurgle hopped onto the metal handle. “HROO!” He shot into the air and landed on the wooden handle instead. He stayed there, looking very wise.'},
    {who:'shirin',face:'smug',say:'That is why my cooking spoons have wooden handles! Every cook learns it. But do you know WHY?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Hmm. This reminds me of my spanner. Afterwards I checked it with my chai thermometer. The end that sat in the nest was the HOTTEST end. The handle end was cooler.'},
    {who:'noor',face:'think',holds:H,say:'So the heat went in at the nest end, and then crept along the spanner towards the handle? The way it crept up Sami’s spoon?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Maybe! Let us test it. Here are four rods: copper, iron, glass and wood. Same size, same flame. Each has a row of wax dots that melt when the heat gets there.'},
    {who:'sami',face:'worry',holds:H,say:'But will the heat creep along ALL the rods? Or only some? Which rod will melt the most wax?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara holds one end of each rod in the same flame. Copper, iron, glass and wood, with five wax dots on each. Which rod will melt the MOST wax dots?',
    c:'hc-materials',truth:'copper',
    opts:[
      {k:'same',label:'All the same',icon:'<svg viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="70" font-size="64" text-anchor="middle" fill="#8a5530" font-weight="700">=</text></svg>',m:'hc-all-same'},
      {k:'copper',label:'Copper rod',icon:rodIcon('#c9763a')},
      {k:'wood',label:'Wooden rod',icon:rodIcon('#a8683a')}
    ]
  },
  toyTip:'Press HEAT and watch the wax dots, then try Show the particles, tap a rod’s name to swap its material, and press TOUCH.',

  /* 3. the toy: four rods, one flame, a row of wax dots on each. The rods are cut into 20 little cells and the
     energy really does pass from each cell to the next (a simple heat-flow model). HEAT lasts 7.5 s, TOUCH lasts 3 s. */
  toy:function(api){
    var st=api.state;
    var N=20,DX=16,DT=.002,TA=20,TH=100,TM=60,SK=33,CAP=5,STH=3750,STT=1500,X0=112,XR=120,XE=440;
    var DOTN=[3,6,9,12,15],LY=[88,150,212,274];
    var MATS={
      copper:{n:'Copper',a:11233,col:'#c9763a'},
      iron:{n:'Iron',a:4800,col:'#7d8794'},
      glass:{n:'Glass',a:2100,col:'#bfe4ef'},
      plastic:{n:'Plastic',a:830,col:'#e0604f'},
      wood:{n:'Wood',a:740,col:'#a8683a'},
      wool:{n:'Wool',a:322,col:'#f1dcc6'}
    };
    var ORD=['copper','iron','glass','plastic','wood','wool'];
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    ['happy','wow','cheer','think'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    var l,i,k,swBtn,rodCtl;
    st.sel=0;st.selOn=false;
    st.m=['copper','iron','glass','wood'];
    st.part=false;st.cam=false;st.mode='idle';st.kind='';st.steps=0;st.acc=0;st.clock=0;st.wow=0;st.cel=0;st.nm=0;st.win='';
    st.heatRuns=0;st.touchRuns=0;st.sawP=false;st.sawCam=false;st.swaps=0;st.bumpL=-1;st.bumpT=0;
    st.T=[];st.S=[];st.melt=[];st.skin=[];
    for(l=0;l<4;l++){st.T.push([]);st.S.push([]);st.melt.push([-1,-1,-1,-1,-1]);st.skin.push(SK);for(i=0;i<N;i++){st.T[l].push(TA);st.S[l].push(TA);}}
    function reset(){
      st.mode='idle';st.steps=0;st.acc=0;st.cel=0;st.wow=0;st.nm=0;st.win='';
      for(var a=0;a<4;a++){for(var b=0;b<N;b++){st.T[a][b]=TA;st.S[a][b]=TA;}st.skin[a]=SK;for(var c=0;c<5;c++)st.melt[a][c]=-1;}
    }
    api.cleanup=function(){reset();};

    /* one tiny step of time: every cell shares its energy with the two cells beside it */
    function stepOnce(){
      var heat=st.mode==='heat',a,b,c,T,S,left,right;
      for(a=0;a<4;a++){
        c=MATS[st.m[a]].a*DT/(DX*DX);T=st.T[a];S=st.S[a];
        for(b=0;b<N;b++){
          left=b===0?(heat?TH:st.skin[a]):T[b-1];
          right=b===N-1?(heat?T[b]:TA):T[b+1];
          S[b]=T[b]+c*(left-2*T[b]+right);
        }
        if(!heat)st.skin[a]+=c*(T[0]-st.skin[a])/CAP;
        st.T[a]=S;st.S[a]=T;
      }
      st.steps++;
      if(heat)for(a=0;a<4;a++)for(b=0;b<5;b++)if(st.melt[a][b]<0&&st.T[a][DOTN[b]]>=TM){st.melt[a][b]=st.steps;st.nm++;}
    }
    function start(kind){
      reset();st.mode=kind;st.kind=kind;
      if(kind==='heat')SFX.whoosh();else SFX.swish();
    }
    function swap(a){
      st.m[a]=ORD[(ORD.indexOf(st.m[a])+1)%ORD.length];reset();st.swaps++;st.bumpL=a;st.bumpT=.3;SFX.pop();setSwap();
    }
    /* the same swap by buttons: the stepper chooses the rod (1 is the top one), the button swaps its material */
    function setSwap(){if(swBtn)swBtn.innerHTML='🔄 Swap '+MATS[st.m[st.sel]].n;}
    api.onPointer({down:function(x,y){
      if(x>80)return;
      for(var a=0;a<4;a++)if(Math.abs(y-LY[a])<=30){swap(a);return;}
    }});
    api.button('🔥 HEAT!',function(){start('heat');},'go big');
    api.button('✋ TOUCH',function(){start('touch');});
    api.toggle('🔬 Show the particles',function(on){st.part=on;if(on)st.sawP=true;SFX.pop();});
    api.toggle('🌡 Heat camera',function(on){st.cam=on;if(on)st.sawCam=true;SFX.pop();});
    rodCtl=api.stepper('Rod',1,4,1,function(v){st.sel=v-1;st.selOn=true;SFX.pop();setSwap();});
    swBtn=api.button('🔄 Swap',function(){st.selOn=true;swap(st.sel);},'sm');
    rodCtl.style.gap='4px';rodCtl.style.padding='6px 4px';rodCtl.querySelector('.lab').style.minWidth='0';   /* so both fit one row on a phone */
    setSwap();

    function finish(){
      var kind=st.mode,cnt=[],first=[],last=[],far=[],skin=[],a,b,c,f,la,t;
      for(a=0;a<4;a++){
        c=0;f=null;la=null;
        for(b=0;b<5;b++)if(st.melt[a][b]>=0){c++;t=st.melt[a][b]*DT;if(f===null)f=t;la=t;}
        cnt.push(c);first.push(f);last.push(la);far.push(Math.round(st.T[a][N-1]));skin.push(Math.round(st.skin[a]));
      }
      st.kind=kind;st.mode='done';st.cel=2;
      var same=st.m.every(function(x){return x===st.m[0];}),best=0,worst=0,say;
      if(kind==='heat'){
        st.heatRuns++;
        for(a=1;a<4;a++){
          if(cnt[a]>cnt[best]||(cnt[a]===cnt[best]&&cnt[a]>0&&last[a]<last[best]))best=a;
          if(cnt[a]<cnt[worst]||(cnt[a]===cnt[worst]&&cnt[a]>0&&last[a]>last[worst]))worst=a;
        }
        if(cnt[best]===0){st.win='Too slow! Nothing melted';SFX.almost();say='Nothing melted! These rods pass the energy on very slowly. Try swapping one for a metal.';}
        else if(same){st.win='A fair race: a tie!';SFX.ding();say='All four rods are the same, so they melt together. A fair test! Now swap a rod and see who wins.';}
        else{
          st.win=MATS[st.m[best]].n+' wins!';SFX.ding();
          say='<b>'+MATS[st.m[best]].n+'</b> melted '+cnt[best]+' of 5 dots. <b>'+MATS[st.m[worst]].n+'</b> melted '+cnt[worst]+'. '+(st.sawP?'Tap a name to swap a rod, or press TOUCH.':'Now switch on “Show the particles” to see what carries the energy.');
        }
      }else{
        st.touchRuns++;SFX.ok();
        for(a=1;a<4;a++){if(skin[a]<skin[best])best=a;if(skin[a]>skin[worst])worst=a;}
        if(skin[best]===skin[worst])say='Same rods, same fingertips: they all fell to '+skin[best]+'°. Swap one rod to test another material.';
        else say='Your fingertip started at 33°. On <b>'+MATS[st.m[best]].n+'</b> it fell to '+skin[best]+'°. On <b>'+MATS[st.m[worst]].n+'</b> only to '+skin[worst]+'°. All the rods were 20°, so the difference is how fast each one carries energy away from your finger.';
      }
      api.say(say,'zara');
      api.ran({kind:kind,mats:st.m.slice(),counts:cnt,first:first,last:last,far:far,skin:skin,heatRuns:st.heatRuns,touchRuns:st.touchRuns,sawP:st.sawP,sawCam:st.sawCam,swaps:st.swaps});
    }

    api.onTick(function(dt){
      st.clock+=dt;
      if(st.wow>0)st.wow-=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.bumpT>0)st.bumpT-=dt;
      if(st.mode==='heat'||st.mode==='touch'){
        var tot=st.mode==='heat'?STH:STT;
        st.acc+=dt;
        while(st.acc>=DT&&st.steps<tot){stepOnce();st.acc-=DT;}
        if(st.nm>0){st.nm=0;st.wow=.45;SFX.pop();}
        if(st.steps>=tot)finish();
      }
    });

    /* ---------- drawing ---------- */
    function mix(p,q,u){return Math.round(p+(q-p)*u);}
    function hcol(t){
      var u,p,q;t=clamp(t,0,1);
      if(t<.5){u=t*2;p=[63,135,201];q=[242,177,52];}else{u=(t-.5)*2;p=[242,177,52];q=[226,87,76];}
      return 'rgb('+mix(p[0],q[0],u)+','+mix(p[1],q[1],u)+','+mix(p[2],q[2],u)+')';
    }
    function isTouch(){return st.mode==='touch'||(st.mode==='done'&&st.kind==='touch');}
    function th(T){return clamp((T-TA)/(isTouch()?13:80),0,1);}
    function flame(x,y,s){
      var f=1+Math.sin(st.clock*18+s*2)*.1,sw=Math.sin(st.clock*11+s)*2.5,h=30*f;
      ctx.fillStyle='#f2742f';ctx.beginPath();ctx.moveTo(x-12,y+14);ctx.quadraticCurveTo(x-14,y-2,x+sw,y+14-h);ctx.quadraticCurveTo(x+14,y-2,x+12,y+14);ctx.closePath();ctx.fill();
      ctx.fillStyle='#ffd166';ctx.beginPath();ctx.moveTo(x-6,y+14);ctx.quadraticCurveTo(x-8,y+3,x+sw*.6,y+14-h*.55);ctx.quadraticCurveTo(x+8,y+3,x+6,y+14);ctx.closePath();ctx.fill();
    }
    function body(id,y){
      var m=MATS[id],g,w;
      ctx.save();rr2(XR,y-13,XE-XR,26,8);ctx.clip();
      ctx.fillStyle=m.col;ctx.fillRect(XR,y-13,XE-XR,26);
      if(id==='copper'||id==='iron'||id==='plastic'){
        ctx.fillStyle='rgba(255,255,255,.38)';ctx.fillRect(XR,y-10,XE-XR,5);
        ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(XR,y+6,XE-XR,7);
      }else if(id==='glass'){
        ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(XR,y-9,XE-XR,4);
        ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(XR+40,y+3,130,3);ctx.fillRect(XR+230,y+3,60,3);
      }else if(id==='wood'){
        ctx.strokeStyle='rgba(90,50,20,.45)';ctx.lineWidth=2;
        for(g=0;g<7;g++){var gx=XR+16+g*46;ctx.beginPath();ctx.moveTo(gx,y-8+(g%3)*6);ctx.quadraticCurveTo(gx+18,y-2+(g%2)*7,gx+34,y-8+(g%3)*6);ctx.stroke();}
      }else{
        for(w=0;w<21;w++){circ(XR+4+w*16,y-6+(w%2)*2,8.5,'#ead0b6','rgba(180,140,100,.55)',1.5);circ(XR+12+w*16,y+7-(w%2)*2,8.5,'#ead0b6','rgba(180,140,100,.55)',1.5);}
      }
      ctx.restore();
      rr2(XR,y-13,XE-XR,26,8);ctx.strokeStyle='rgba(60,30,10,.45)';ctx.lineWidth=2;ctx.stroke();
    }
    function wax(a,b,y){
      var x=X0+DX*(DOTN[b]+1),yt=y-13,mk=st.melt[a][b],age,u,ry,rx;
      if(mk<0){
        var wob=st.T[a][DOTN[b]]>TM-8?Math.sin(st.clock*40)*1.3:0;
        ctx.fillStyle='#fff1b8';ctx.strokeStyle='#d9b94f';ctx.lineWidth=2;
        ctx.beginPath();ctx.ellipse(x+wob,yt-8,8,8.5,0,0,7);ctx.fill();ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(x-3+wob,yt-11,2.5,3,0,0,7);ctx.fill();
      }else{
        age=(st.steps-mk)*DT;
        if(age<.5){u=age/.5;ry=8.5*(1-u*.78);rx=8+u*4;ctx.fillStyle='#fff1b8';ctx.beginPath();ctx.ellipse(x,yt-ry+.5,rx,ry,0,0,7);ctx.fill();}
        if(age<.6){u=age/.6;circ(x+8,yt+u*26,3.4-u*1.4,'rgba(255,225,120,'+(1-u*.7)+')');}
        ctx.fillStyle='rgba(255,230,140,.9)';ctx.beginPath();ctx.ellipse(x,yt-1,11,3.2,0,0,7);ctx.fill();
        if(age>.15)txt((mk*DT).toFixed(1)+' s',x,y+29,17,'#8a5530','center');
      }
    }
    function lane(a){
      var y=LY[a],id=st.m[a],mt=MATS[id],T=st.T[a],tch=isTouch(),hot=st.mode==='heat',b,bump=0,u,px,py,A,th0;
      if(st.bumpL===a&&st.bumpT>0)bump=Math.sin(st.bumpT*40)*2.5;
      if(a<3)line2(12,y+31,508,y+31,'rgba(150,110,60,.2)',2);
      /* the name chip (tap it to swap the material), with a gold ring when the buttons have chosen this rod */
      if(st.selOn&&st.sel===a){rr2(1+bump,y-22,76,44,14);ctx.fillStyle='#ffc83d';ctx.fill();}
      rr2(4+bump,y-18,70,36,11);ctx.fillStyle='#fff6dc';ctx.fill();
      ctx.strokeStyle=shade2(mt.col,-45);ctx.lineWidth=3;if(st.mode==='idle')ctx.setLineDash([6,4]);ctx.stroke();ctx.setLineDash([]);
      txt(mt.n,39+bump,y+6,17,'#3a2418','center');
      /* the burner with its flame, or the fingertip */
      if(tch){
        u=clamp((SK-st.skin[a])/12,0,1);
        rr2(78,y-17,40,34,12);ctx.fillStyle='rgb('+mix(244,159,u)+','+mix(199,200,u)+','+mix(161,236,u)+')';ctx.fill();ctx.strokeStyle='#b97c43';ctx.lineWidth=2;ctx.stroke();
        txt(Math.round(st.skin[a])+'°',98,y+6,17,'#3a2418','center');
      }else{
        rr2(80,y-15,36,30,8);ctx.fillStyle=hot?'#6b4a3a':'#4a4f57';ctx.fill();
        if(hot)flame(98,y,a);
        else{ctx.fillStyle='#6b7480';rr2(90,y-6,16,12,4);ctx.fill();}
      }
      /* the rod itself: its own look, a heat camera, or a row of jiggling particles */
      if(st.part){
        rr2(XR,y-14,XE-XR,28,9);ctx.fillStyle='rgba(60,30,10,.1)';ctx.fill();
        for(b=0;b<N;b++){
          th0=th(T[b]);A=.5+5.2*th0;
          px=X0+DX*(b+1)+.75*A*Math.sin(st.clock*(14+(b*7)%9)*(1+th0)+b*2.3);
          py=y+A*Math.cos(st.clock*(13+(b*5)%7)*(1+th0)+b*1.9);
          circ(px,py,7.5,hcol(th0),'rgba(40,25,15,.5)',1.5);
        }
      }else if(st.cam){
        ctx.save();rr2(XR,y-13,XE-XR,26,8);ctx.clip();
        for(b=0;b<N;b++){ctx.fillStyle=hcol(th(T[b]));ctx.fillRect(X0+8+DX*b,y-13,DX+1,26);}
        ctx.restore();
        rr2(XR,y-13,XE-XR,26,8);ctx.strokeStyle='rgba(60,30,10,.5)';ctx.lineWidth=2;ctx.stroke();
      }else body(id,y);
      /* the wax dots (and their times) */
      for(b=0;b<5;b++)wax(a,b,y);
      /* the thermometer at the far end */
      rr2(446,y-13,66,26,8);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=2;ctx.stroke();
      circ(455,y,5,hcol(th(T[N-1])),'#6e4326',1.5);
      txt(Math.round(T[N-1])+'°C',487,y+6,17,'#3a2418','center');
      /* energy leaving the fingertip, into the rod */
      if(st.mode==='touch'){
        var fl=mt.a*(st.skin[a]-T[0])/DX;
        arrow(120,y,152,y,'#e2574c',clamp(1.5+9*fl/9000,1.5,10));
      }
    }
    function bannerText(){
      if(st.mode==='idle')return 'Press HEAT or TOUCH!';
      if(st.mode==='heat')return 'Flame on! Watch the wax';
      if(st.mode==='touch')return 'Fingertips on the rods...';
      return st.kind==='heat'?(st.win||'Heat test done!'):'Touch test done!';
    }
    function caption(){
      if(st.mode==='touch')return 'Energy goes from your finger into the rod';
      if(st.part&&st.mode==='idle')return 'Zoomed in! Now press HEAT';
      if(st.part)return 'They only jiggle. The energy moves on!';
      if(st.cam&&st.mode!=='idle')return 'Red is hot. Blue is cool.';
      if(st.mode==='done')return 'Tap a name to swap a rod, then go again';
      return 'Tap a name on the left to swap that rod';
    }
    api.onDraw(function(){
      var j,s,face,bounce;
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(j=0;j<8;j++){ctx.beginPath();ctx.moveTo(j*80,186);ctx.lineTo(j*80-20,340);ctx.stroke();}
      /* the workbench */
      ctx.fillStyle='rgba(60,30,10,.2)';rr2(6,56,508,256,16);ctx.fill();
      ctx.fillStyle='#f7ead0';rr2(4,52,512,256,16);ctx.fill();ctx.strokeStyle='#d9c09a';ctx.lineWidth=3;ctx.stroke();
      for(j=0;j<4;j++)lane(j);
      /* the clock, the banner and Biscuit */
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(6,4,112,40,12);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt('⏱ '+(st.steps*DT).toFixed(1)+' s',62,32,22,'#3a2418','center');
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(124,4,336,40,12);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt(bannerText(),292,31,20,st.mode==='done'?'#2e8a4f':'#6e4326','center');
      face=st.wow>0?'wow':(st.mode==='done'?'cheer':(st.mode==='idle'?'happy':'think'));
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0;
      s=ART.charSprite('biscuit',face,'');
      if(s.complete&&s.naturalWidth)ctx.drawImage(s,468,6-bounce,44,44);
      txt(caption(),260,331,18,'#fff6e8','center');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,tail='With copper, iron, glass and wood, copper melted all 5 dots, the last one after 3.4 seconds. Wood melted just 1, after 6.1 seconds.';
      if(p==='copper')return 'You guessed <b>copper</b>, and you were right! '+tail;
      if(p==='wood')return 'You guessed the <b>wooden</b> rod. Not this time! '+tail+' A guess is how every scientist starts.';
      return 'You guessed <b>all the same</b>. Not this time! '+tail+' A guess is how every scientist starts.';}},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'On EVERY rod, the dot nearest the flame melted first, then the next. The heat creeps from the hot end towards the cold end. That fits my spanner: the heat went in at its nest end, then crept towards the handle.'},
    {who:'noor',face:'think',holds:H,say:'But what is creeping along? Tiny bits of hot metal, running down the rod from the flame? Like ants?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'No ants! Switch on “Show the particles”. Every {{particle}} stays in its own spot and only jiggles. The jiggling ones bump their neighbours, so the neighbours jiggle too. Like a wave at a cricket match: nobody runs around the stadium.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'What passes along is {{thermal-energy|thermal energy}}, the energy of the jiggling. Passing it along a {{solid}}, bump by bump, is called {{conduction}}. It always goes from hot to cold. Cold is not a thing that flows.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'In 7.5 seconds copper melted 5 dots, iron 4, glass 2 and wood 1. Copper and iron pass thermal energy on fast: they are good {{conductor|conductors}}. Glass and wood are slow: they are {{insulator|insulators}}.'},
    {who:'sami',face:'wow',holds:H,say:'So my metal spoon is a conductor! It led the energy up to my fingers. Noor’s wooden spoon is an insulator, so her handle stayed cool. Next time I will use a cloth, or ask Khala. And Mr Gurgle is a very clever bird.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'One more trick. A metal spoon and a wooden spoon left in a room are the SAME temperature. Press TOUCH: your fingertip falls from 33° to 23° on copper, but only to 28° on wood. Metal drains energy from your hand faster.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why is metal so much quicker than wood?',a:'Metal has tiny free electrons: specks that can wander through the metal and carry energy very quickly. Wood and plastic have none, so the energy has to creep from particle to particle. In real life the gap is even bigger than in our toy.'},
    {q:'If both spoons are the same temperature, why does the metal one FEEL colder?',a:'Your hand is warmer than the room. When you touch metal, thermal energy flows out of your hand and the metal carries it away fast. Your skin loses energy quickly and says “cold!”. Wood takes the energy slowly, so your skin stays warm. In the toy, a fingertip fell to 23° on copper but only to 28° on wood.'},
    {q:'When I hold an ice cube, does the cold flow into my hand?',a:'No. Cold is not a thing that flows. Thermal energy always flows from hot to cold. Your hand is hotter than the ice, so the energy flows OUT of your hand INTO the ice. Your hand feels cold because it is losing energy.'},
    {q:'Why is it called a conductor? Like the man on the minibus who shouts the stops?',a:'Funny, but close! “Conductor” comes from a Latin word that means “to lead along”. A bus conductor leads people along. A thermal conductor leads thermal energy along. The minibus one shouts more.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'hc-conduction',uses:['thermal-energy'],q:'A metal rod has one end in a flame. Zara holds the other end with a thick cloth. Which way does the thermal energy travel along the rod?',
      opts:['From the hot end towards the cold end',{t:'From the cold end towards the flame',m:'hc-cold-flows'},{t:'All along the rod at the same moment'}],a:0,
      why:'Thermal energy always goes from hot to cold. It starts at the flame and creeps along the rod, which is why the wax dot nearest the flame melted first.'},
    {type:'fill',c:'hc-conduction',uses:['conduction'],q:'Thermal energy passing along a solid, from particle to particle, is called ___.',
      bank:['expansion','conduction','insulator'],a:'conduction',
      why:'Conduction is how thermal energy moves along a solid. A conductor does it quickly. An insulator does it slowly.'},
    {type:'teach',c:'hc-materials',q:'Biscuit asks: “Mrrow? My steel food bowl feels colder than my wooden mat in the same room. Is the bowl really colder?” What do you teach her?',
      opts:[{t:'Yes. Metal is a cold material and wood is a warm material.',m:'hc-metal-colder'},'Same temperature. Steel takes energy from her paw faster.',{t:'No. The wooden mat makes its own warmth, so it feels warm.',m:'hc-insulator-makes-heat'}],a:1,
      why:'Both are the same temperature as the room. Steel is a conductor, so it carries energy out of her paw fast, and her paw says “cold!”. Wood is an insulator, so her paw keeps its warmth.'},
    {type:'order',c:'hc-materials',uses:['conductor'],q:'Zara’s race: put the rods in order, from the BEST conductor (most wax melted) to the WORST.',
      items:['Copper rod','Iron rod','Glass rod','Wooden rod'],
      why:'In 7.5 seconds copper melted 5 dots, iron 4, glass 2 and wood 1. The more wax melts, the better the conductor.'},
    {c:'hc-materials',uses:['insulator'],q:'Why do many cooking pots have a wooden or plastic handle?',
      opts:[{t:'Wood and plastic cannot get hot at all',m:'hc-wood-no-heat'},{t:'Wood and plastic pass heat along as well as metal',m:'hc-all-same'},'They are insulators: energy creeps along slowly'],a:2,
      why:'Wood and plastic are insulators, so the thermal energy creeps up the handle very slowly and your hand stays safe. They can still get hot, but only after a long time.'},
    {think:'Noor says: “The metal spoon is colder than the wooden spoon, because metal is a cold material.” Both spoons sat in the same room all day. Is she right?',peek:'No! Both spoons are at the same temperature as the room. The metal FEELS colder because it takes thermal energy out of your hand faster.',c:'hc-materials'}
  ],

  /* extra practice, used only in review */
  more:[
    {c:'hc-conduction',q:'Noor leaves a metal ladle standing in hot soup. The handle gets warm. What have the particles in the handle done?',
      opts:['Jiggled more, while staying in their places',{t:'Travelled up to the handle from the soup',m:'hc-particles-travel'},'Stopped jiggling, so that they can warm up'],a:0,
      why:'The particles do not travel. Their neighbours bump them, so they jiggle more.'},
    {c:'hc-conduction',q:'Sami holds a glass of ice-cold juice. Which way does thermal energy move?',
      opts:[{t:'Cold moves out of the glass into his hand',m:'hc-cold-flows'},'Out of his warm hand, into the cold glass','It does not move, as glass lets none through'],a:1,
      why:'Thermal energy always goes from hot to cold. His hand is warmer, so energy leaves his hand.'},
    {c:'hc-materials',q:'Zara wants to stop a block of ice melting so fast on a hot day. What is the best thing to wrap round it?',
      opts:[{t:'A copper sheet, because metal is cold stuff',m:'hc-metal-colder'},{t:'Nothing, as a cloth makes heat and melts it',m:'hc-insulator-makes-heat'},'A thick cloth, to slow the heat getting in'],a:2,
      why:'Cloth is an insulator. It makes no heat. It slows the thermal energy getting into the ice.'},
    {c:'hc-materials',q:'Zara is making a pan. The bottom must heat food fast and the lid knob must stay cool. Which should she pick?',
      opts:['A wooden knob and a copper bottom','A copper knob and a wooden bottom',{t:'Any two, as all solids pass heat alike',m:'hc-all-same'}],a:0,
      why:'Copper is a conductor, so heat gets to the food fast. Wood is an insulator, so the knob heats slowly.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {type:'fill',c:'hc-materials',uses:['insulator'],q:'Wool, wood, plastic and trapped air pass thermal energy slowly. We call them ___.',
      bank:['conductors','insulators','solids'],a:'insulators',
      why:'A material that passes thermal energy slowly is an insulator. Trapped air is a very good one, which is why wool keeps you warm.'},
    {c:'hc-conduction',uses:['conduction'],q:'A long iron poker has its tip in a campfire. Soon the handle is warm too. How did the energy get there?',
      opts:[{t:'Little bits of hot iron run from the fire to the handle',m:'hc-particles-travel'},'Jiggling particles bump neighbours and pass energy on',{t:'Cold drains out of the handle and heat rushes in',m:'hc-cold-flows'}],a:1,
      why:'The particles stay in their places. The ones at the tip jiggle hard and bump their neighbours, and the energy is passed along the poker. That is conduction.'},
    {type:'teach',c:'hc-materials',q:'Biscuit asks: “Mrrow? Why does a woolly jumper keep Sami warm on a cold day?” What do you teach her?',
      opts:['Wool traps air, which slows the energy leaving his body',{t:'The wool makes its own heat, like a tiny heater inside',m:'hc-insulator-makes-heat'},{t:'The wool pushes the cold away so it cannot reach him',m:'hc-cold-flows'}],a:0,
      why:'The jumper has no heat of its own. Trapped air is an insulator, so it slows the thermal energy leaving Sami’s body.'},
    {c:'hc-materials',q:'A metal door handle and the wooden door stay in the same hallway all night. In the morning the handle feels much colder. Why?',
      opts:[{t:'The handle really is colder than the door is',m:'hc-metal-colder'},{t:'The cold in the handle flows into your warm hand',m:'hc-cold-flows'},'Metal takes energy out of your hand faster'],a:2,
      why:'Both are the same temperature as the hallway. Metal is a conductor, so it carries energy away from your hand faster than wood does.'}
  ],

  gadget:{id:'spoons',name:'Two Spoons',line:'Back home, Khala Zara hangs two spoons on the wall, one metal and one wooden. “Metal passes the energy along fast. Wood passes it along slowly. And NO, Sami, the metal one is not for stirring chai.”'},

  /* the cliffhanger: leads into chapter 8 (convection: the rising kite and the dancing smoke) */
  next:{
    beats:[
      {who:'noor',face:'think',holds:H,say:'So the spanner got hot at the nest end, because something hot touched it there? But the nest is only twigs and straw, and those are insulators. What was hot enough?'},
      {who:'narrator',holds:H,scene:'park',say:'Before anyone could answer, Auntie Shirin sent them to the park with a flask of chai. Khala Zara lit her little camping stove on the grass. A thin ribbon of smoke rose. It did not drift sideways. It went straight UP.'},
      {who:'narrator',holds:H,say:'The smoke curled. It swirled. It danced. Further along the path, Sami had let go of his red kite. He stood still, but the kite kept climbing and climbing. There was no wind at all.'},
      {who:'sami',face:'wow',holds:H,say:'Khala! My kite is climbing and I am not even holding it! What is pushing it up?'}
    ],
    teaser:'Coming next: a kite that climbs with no wind…'
  }
});
})();
