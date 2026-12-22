/* Physics Lab: chapter 5 of the serial "The Case of the Hot Spanner", "The Tiny Dancing Crowd".
   The particle model (solid, liquid, gas) and temperature as the average speed of the particles. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'particle',w:'particle',say:'PAR-tih-kul',room:'2.1',mean:'A tiny piece of stuff, far too small to see. Everything around you is made of particles.',ex:'One drop of water has more particles in it than there are people in the world.',root:'From the Latin "particula", which means "a small part".',ur:'ذرہ',formal:'A very small piece of matter. In the particle model, everything is made of particles that are always moving.'});
PL.word({id:'solid',w:'solid',say:'SOL-id',room:'2.1',mean:'Something that keeps its own shape, like a spanner or an ice cube. Its particles are packed close in a fixed pattern and only jiggle on the spot.',ex:'A spoon is a solid, so it does not pour.',root:'From the Latin "solidus", which means "firm".',ur:'ٹھوس',formal:'A state of matter with a fixed shape and volume. The particles are close together in a regular pattern and vibrate about fixed positions.'});
PL.word({id:'liquid',w:'liquid',say:'LIK-wid',room:'2.1',mean:'Something that flows and takes the shape of its cup, like water or chai. Its particles are close together but slide past each other.',ex:'Chai is a liquid, so it pours into the cup.',root:'From the Latin "liquere", which means "to be fluid".',ur:'مائع',formal:'A state of matter with a fixed volume but no fixed shape. The particles are close together in a random arrangement and can move past each other.'});
PL.word({id:'gas',w:'gas',say:'GASS',room:'2.1',mean:'Something that spreads out to fill any space, like steam or air. Its particles are far apart and zoom about in every direction.',ex:'Steam is water as a gas.',root:'About 400 years ago a scientist made up this word. He based it on the Greek word "chaos", because gas particles move everywhere.',ur:'گیس',formal:'A state of matter with no fixed shape or volume. The particles are far apart, move quickly and randomly, and spread out to fill their container.'});
PL.word({id:'temperature',w:'temperature',say:'TEM-pruh-chur',room:'2.1',mean:'How hot or cold something is. It tells us how fast its particles are moving, on average.',ex:'The temperature of the ice was minus 20 degrees.',root:'From the Latin "temperatura", which means "mixing in the right amounts".',ur:'درجہ حرارت',formal:'A measure of how hot or cold something is. The higher the temperature, the faster the particles move on average. Measured in degrees Celsius (°C) with a thermometer.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'hp-model',name:'The particle model: solid, liquid, gas',world:'heat',room:'2.1',
  sum:'Everything is made of tiny particles that are always moving. In a solid they are packed close in a fixed pattern and only jiggle on the spot. In a liquid they are close together but slide past each other. In a gas they are far apart and zoom about in every direction.',
  dinner:'An ice cube, a cup of water and a cloud of steam are all made of the same stuff. What is different about the tiny particles in each one?',
  home:'Act it out with your family. Stand shoulder to shoulder in a neat block and only wobble on the spot: that is a solid. Now shuffle past each other without leaving the group: a liquid. Now spread out and walk about the room in all directions, gently bumping the walls: a gas.'});
NEXT.concept({id:'hp-temp',name:'Temperature and energy',world:'heat',room:'2.1',
  sum:'Temperature tells how fast the particles are moving, on average. Giving particles energy makes them move faster, and taking energy away makes them move slower. With enough energy a solid melts and a liquid boils. The particles themselves do not get bigger or hotter.',
  dinner:'When we heat a pot of water, what changes inside it? Do the particles get bigger, or do they do something else?',
  home:'Fill two clear glasses, one with cold water and one with warm tap water (not hot). Wait until both are still. Put one drop of food colouring in each at the same time, without stirring. The colour spreads faster in the warm water, because its particles are moving faster.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'hp-solid-still',c:'hp-model',
  kid:'Lots of people think the particles in a hard, cold thing do not move at all. But they never stop! In a solid they jiggle on the spot. They just cannot go anywhere.',
  parent:'Your child thinks the particles in a solid, or in something very cold, are completely still. In the particle model they always jiggle.',
  talk:'Ask: “An ice cube feels still. Are its particles still too?” Then think of a crowded lift: nobody can walk away, but everybody wobbles.'});
NEXT.misc({id:'hp-liquid-far',c:'hp-model',
  kid:'Lots of people think the particles in a liquid are far apart. But in a liquid they are nearly touching, almost as close as in a solid. They are just free to slide past each other.',
  parent:'Your child thinks liquid particles are spread out like a gas. They are packed almost as closely as in a solid, but can slide past each other.',
  talk:'Ask: “Is it easy to squash a bottle of water into a smaller space? Why not?” (The particles are already touching.)'});
NEXT.misc({id:'hp-gas-close',c:'hp-model',
  kid:'Lots of people think steam particles are still packed close together, just lighter. But in a gas they are VERY far apart. Most of a gas is empty space.',
  parent:'Your child picture gas particles as crowded together. In a gas the particles are very far apart, with empty space between them.',
  talk:'Ask: “Why can you squash a balloon full of air a little, but not a bottle full of water?” (Air particles have lots of space to move closer.)'});
NEXT.misc({id:'hp-gas-carried',c:'hp-model',
  kid:'Lots of people think a smell spreads only because a breeze carries it. But gas particles zoom about all by themselves, in every direction, even in a closed room with no wind at all.',
  parent:'Your child thinks gas particles only move if the air or wind pushes them. They move by themselves all the time.',
  talk:'Ask: “If I cut a mango in a room with every window shut, can you still smell it from the other side? How?”'});
NEXT.misc({id:'hp-state-changes-particles',c:'hp-model',
  kid:'Lots of people think the particles turn into different, lighter particles when ice melts or steam forms. But they are the same particles all the time. Only how they sit and move changes.',
  parent:'Your child thinks the particles themselves change (bigger, lighter or different) when a solid melts or a liquid boils. They stay exactly the same.',
  talk:'Ask: “When ice melts, is the water a different stuff, or the same stuff in a different state?” Refreeze it to prove it.'});
NEXT.misc({id:'hp-particles-grow',c:'hp-temp',
  kid:'Lots of people think heating makes each particle bigger. But the particles stay exactly the same size. Heating only makes them move faster.',
  parent:'Your child thinks the particles themselves swell up when heated. They keep the same size; they just move faster.',
  talk:'Ask: “When a crowd of people starts to run, does each person get bigger?” The particles are like the people.'});
NEXT.misc({id:'hp-particles-hot',c:'hp-temp',
  kid:'Lots of people think each particle itself gets hot, like a tiny glowing coal. But a single particle is not hot or cold. Temperature is about how fast the particles move, on average.',
  parent:'Your child thinks the particles themselves become hot or glow. A single particle has no temperature; temperature describes the average motion of many.',
  talk:'Ask: “Can one person be a crowd?” In the same way, one particle cannot be hot. Hot is how fast the whole crowd is moving.'});
NEXT.misc({id:'hp-more-particles',c:'hp-temp',
  kid:'Lots of people think a hot thing has more particles in it. But a hot cup of milk and a cold cup of milk have the same number of particles. The hot ones just move faster.',
  parent:'Your child thinks heating adds particles. The number stays the same; only their average speed changes.',
  talk:'Ask: “If I warm up a cup of milk, does the cup get heavier because it has more particles?” (No. It has the same number, moving faster.)'});
NEXT.misc({id:'hp-melt-hotter',c:'hp-temp',
  kid:'Lots of people think the temperature must keep going up while something melts. But the thermometer waits at 0 °C. The energy is busy freeing particles from their places, not speeding them up.',
  parent:'Your child thinks any energy that goes in must raise the temperature. While a solid melts or a liquid boils, the energy frees the particles instead and the temperature holds steady.',
  talk:'Ask: “A pot of water is boiling hard. Is the water getting hotter and hotter?” (No. It stays at 100 °C while it boils.)'});

/* ---------- little pictures for the prediction buttons ---------- */
function pIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="12" fill="#eaf6ff" stroke="#8a5530" stroke-width="4"/>',i,j;
  if(kind==='zoom'){
    [[24,30,18,10],[70,24,-10,18],[46,54,18,-14],[76,72,-18,-8],[24,76,14,-16]].forEach(function(a){
      s+='<path d="M'+a[0]+' '+a[1]+' l'+a[2]+' '+a[3]+'" stroke="#e2574c" stroke-width="3.5" stroke-linecap="round"/><circle cx="'+a[0]+'" cy="'+a[1]+'" r="7" fill="#4aa3df" stroke="#2f7fb8" stroke-width="2.5"/>';
    });
  }else{
    for(i=0;i<3;i++)for(j=0;j<3;j++){
      var x=28+i*22,y=28+j*22;
      s+='<circle cx="'+x+'" cy="'+y+'" r="8" fill="#4aa3df" stroke="#2f7fb8" stroke-width="2.5"/>';
      if(kind==='jiggle')s+='<path d="M'+(x-12)+' '+(y-4)+' q-3 4 0 8 M'+(x+12)+' '+(y-4)+' q3 4 0 8" fill="none" stroke="#e2574c" stroke-width="2.6" stroke-linecap="round"/>';
    }
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'hot-particles',title:'The Tiny Dancing Crowd',world:'heat',room:'2.1',
  concepts:['hp-model','hp-temp'],
  words:['particle','solid','liquid','gas','temperature'],

  /* 1. the story hook: a problem, not a lesson */
  hook:[
    {who:'narrator',say:'The spanner lay on the rooftop, still wrapped in Mr Gurgle’s scarf. It was HOT, and nobody had lit a fire. Zara blew on her fingers, then wrapped it in a thick cloth. “Nobody touch it,” she warned. “Not even to check!”'},
    {who:'noor',face:'smug',say:'That is impossible. Hot things need a fire, or a stove, or a very angry kettle. I have read about it. Hot does not just happen.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Suspects so far: Mr Gurgle, who looks far too innocent, and my chai pot, which has bubbled all morning. But a pot cannot heat a spanner from across the roof. Can it?'},
    {who:'gurgle',face:'smug',say:'Hroo.'},
    {who:'sami',face:'wow',say:'Khala! Maybe hot things are just full of tiny things moving really fast? Like a tiny football match inside the metal!'},
    {who:'zara',face:'cheer',say:'Sami, that is genius or a very loud guess. Our mission: find out what “hot” even IS inside a spanner. We start with ice, because ice is much easier to melt than a spanner. Ta-da: the SHRINK-O-SCOPE!'},
    {who:'narrator',say:'It was a long peeping-tube made from a kettle, two spoons and a great deal of tape. (One spoon was Zara’s other spanner.) Noor peeped in and gasped. Inside the ice cube, tiny dots sat in neat rows.'},
    {who:'sami',face:'worry',say:'But what are the dots DOING in there? Sitting still, like bricks? Or wriggling like fish in a bucket?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'The ice cube is frozen hard. Inside the Shrink-o-scope, what are its tiny dots doing?',
    c:'hp-model',truth:'jiggle',
    opts:[
      {k:'still',label:'Sitting perfectly still',icon:pIcon('still'),m:'hp-solid-still'},
      {k:'jiggle',label:'Jiggling on the spot',icon:pIcon('jiggle')},
      {k:'zoom',label:'Zooming all around',icon:pIcon('zoom')}
    ]
  },
  toyTip:'Press GO to watch ice turn into steam. Then try Heat, Cool and the speed arrows!',

  /* 3. the toy: a see-through box of particles and a thermometer */
  toy:function(api){
    var st=api.state;
    var N=36,R=9,D=2*R;                         /* 36 particles, each 18 wide */
    var BX0=22,BX1=318,BY0=54,BY1=298;          /* the inside of the box */
    var COLS=12,ROWS=3,SX=23,SY=19.9,X0=37.75;  /* the tidy pattern of the solid */
    var YC=248,GRAV=300,CK=1200;                /* the liquid's soft surface, and a little gravity for liquid particles */
    var RATE=30,SUB=.008;                       /* energy units per second; physics step */
    var EM0=20,EM1=44,EB0=144,EB1=192;          /* energy where melting and boiling start and finish */
    var LVE=[0,0,10,64,104,139,212];            /* the energy of each of the 6 levels */
    var LVN=['','Freezer','Ice','Cool','Warm','Hot','Steam'];
    var TRK=[4,16,27,33],TRC=[['#d96ab3','#a03d82'],['#f2b134','#b57f1a'],['#5fa84f','#3f7a35'],['#8b6fb0','#5e4883']];
    var ARR=[4,16,27,33,8,21,12,30];            /* the particles that get a speed arrow */
    var LINES={
      solid:'A solid! A tidy pattern, and every particle jiggles on the spot. They cannot leave their places.',
      liquid:'A liquid! The pattern is gone. The particles stay close together, but they slide past each other. That is why water pours.',
      gas:'A gas! The particles are far apart and zoom about, bouncing off the walls. Nothing holds them in a pattern any more.'
    };
    var GOLINE='From ice to steam, and the particles never changed size. Only how they sit and move changed. Now press Cool and watch it run backwards!';
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    var kett=ART.sprite('hp-kettle',ART.props.kettle,100,100);
    var i,r,c;
    /* the 36 places in the tidy pattern, bottom row first (the order inside each row is shuffled) */
    var slots=[];
    for(r=0;r<ROWS;r++){
      var row=[];
      for(c=0;c<COLS;c++)row.push({x:X0+c*SX+(r%2)*SX/2,y:BY1-R-1-r*SY});
      for(i=row.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=row[i];row[i]=row[j];row[j]=t;}
      slots=slots.concat(row);
    }
    function gauss(){return (Math.random()+Math.random()+Math.random()+Math.random()-2)*1.732;}
    /* energy -> temperature. The thermometer waits at 0 and 100 while the state changes */
    function tOf(E){if(E<EM0)return -20+E;if(E<EM1)return 0;if(E<EB0)return E-EM1;if(E<EB1)return 100;return 100+E-EB1;}
    /* temperature -> how fast the particles move (per direction, pixels per second) */
    function sig(T){return 30+1.5*(Math.max(T,-20)+20);}
    function regime(E){return E<EM0?'solid':(E<EM1?'melt':(E<EB0?'liquid':(E<EB1?'boil':'gas')));}
    function wantBound(E){var f=E<=EM0?0:(E>=EM1?1:(E-EM0)/(EM1-EM0));return Math.round(N*(1-f));}
    function wantGas(E){var f=E<=EB0?0:(E>=EB1?1:(E-EB0)/(EB1-EB0));return Math.round(N*f);}
    function lvFloor(E){var l=1,k;for(k=1;k<=6;k++)if(LVE[k]<=E+.01)l=k;return l;}
    function lvCeil(E){var k;for(k=1;k<=6;k++)if(LVE[k]>=E-.01)return k;return 6;}
    function lvNear(E){var b=1,bd=1e9,k;for(k=1;k<=6;k++){var d=Math.abs(LVE[k]-E);if(d<bd){bd=d;b=k;}}return b;}
    function fresh(){
      var sg=sig(-20);
      st.E=0;st.ps=[];st.own=[];
      for(var k=0;k<N;k++){st.ps.push({x:slots[k].x,y:slots[k].y,vx:gauss()*sg,vy:gauss()*sg,sx:0,sy:0,mode:0,slot:k,b:1});st.own.push(k);}
    }
    st.tl=1;st.show=false;st.clock=0;st.dir=0;st.settle=0;st.fired=false;st.goRun=false;st.flash=0;st.avg=0;st.arrowsUsed=false;
    st.dw={solid:0,liquid:0,gas:0};st.said={};
    fresh();
    api.cleanup=function(){st.goRun=false;};

    function seen(){return (st.dw.solid>=.5?1:0)+(st.dw.liquid>=.5?1:0)+(st.dw.gas>=.5?1:0);}
    function settled(reg){
      if(seen()<2)return;
      var info={states:seen(),sawSolid:st.dw.solid>=.5,sawLiquid:st.dw.liquid>=.5,sawGas:st.dw.gas>=.5,level:lvNear(st.E),temp:Math.round(tOf(st.E)),arrows:st.arrowsUsed};
      if(st.goRun){st.goRun=false;SFX.tada();api.say(GOLINE,'zara');}
      else if(LINES[reg]&&!st.said[reg]){st.said[reg]=true;SFX.ok();api.say(LINES[reg],'zara');}
      /* the reveal talks about solid, liquid AND gas, so "I think I get it" waits until the child has watched all three */
      if(seen()>=3)api.ran(info);
    }

    /* ---------- the buttons ---------- */
    function heat(){var base=Math.max(st.tl,lvFloor(st.E));st.tl=Math.min(6,base+1);}
    function cool(){var base=Math.min(st.tl,lvCeil(st.E));st.tl=Math.max(1,base-1);st.goRun=false;}
    function go(){fresh();st.tl=6;st.goRun=true;st.flash=.4;st.settle=0;st.fired=false;SFX.whoosh();}
    api.button('❄ Cool',function(){cool();},'');
    api.button('🔥 Heat',function(){heat();},'');
    api.button('▶ GO! Ice to steam',go,'go big');
    api.toggle('➡ Show the speed',function(on){
      st.show=on;
      if(on){st.arrowsUsed=true;if(!st.said.arrow){st.said.arrow=true;api.say('Each arrow belongs to one particle. The <b>longer</b> the arrow, the <b>faster</b> that particle moves. Try Heat and watch the arrows grow.','zara');}}
    });

    /* ---------- keep the right number of particles in each state ---------- */
    function sync(){
      var wb=wantBound(st.E),wg=wantGas(st.E),nb=0,ng=0,k,p,q,best,bv,sgm;
      for(k=0;k<N;k++){if(st.ps[k].mode===0)nb++;else if(st.ps[k].mode===2)ng++;}
      /* melting: the top of the pattern lets go first */
      while(nb>wb){
        for(k=N-1;k>=0;k--)if(st.own[k]>=0)break;
        if(k<0)break;
        p=st.ps[st.own[k]];p.mode=1;p.slot=-1;st.own[k]=-1;nb--;
      }
      /* freezing: the pattern grows from the bottom, taking the nearest free particle */
      while(nb<wb){
        for(k=0;k<N;k++)if(st.own[k]<0)break;
        if(k>=N)break;
        best=-1;bv=1e9;
        for(q=0;q<N;q++){
          p=st.ps[q];if(p.mode!==1)continue;
          var dd=(p.x-slots[k].x)*(p.x-slots[k].x)+(p.y-slots[k].y)*(p.y-slots[k].y);
          if(dd<bv){bv=dd;best=q;}
        }
        if(best<0)break;
        p=st.ps[best];p.mode=0;p.slot=k;p.b=0;st.own[k]=best;nb++;
      }
      /* boiling: the top particle of the liquid escapes */
      sgm=sig(tOf(st.E));
      while(ng<wg){
        best=-1;bv=1e9;
        for(q=0;q<N;q++){p=st.ps[q];if(p.mode===1&&p.y<bv){bv=p.y;best=q;}}
        if(best<0)break;
        p=st.ps[best];p.mode=2;p.vy=-(Math.abs(p.vy)*.3+sgm*1.1+40);p.vx=gauss()*sgm;ng++;
      }
      /* condensing: the gas particle nearest the water falls back in */
      while(ng>wg){
        best=-1;bv=-1e9;
        for(q=0;q<N;q++){p=st.ps[q];if(p.mode===2&&p.y>bv){bv=p.y;best=q;}}
        if(best<0)break;
        st.ps[best].mode=1;ng--;
      }
    }

    /* ---------- the particles ---------- */
    function phys(h){
      var sg=sig(tOf(st.E)),a,b2,p,q,k;
      for(a=0;a<N;a++){
        p=st.ps[a];
        if(p.mode===0){
          /* a solid particle: held to its place by a spring, kicked about by the temperature */
          var sm,w,g,hx=slots[p.slot].x,hy=slots[p.slot].y,na;
          if(p.b<1)p.b=Math.min(1,p.b+h/.9);
          sm=p.b*p.b*(3-2*p.b);w=7+17*sm;g=12-4*sm;na=Math.sqrt(2*g*h)*sg*sm;
          p.vx+=(-w*w*(p.x-hx)-g*p.vx)*h+na*gauss();
          p.vy+=(-w*w*(p.y-hy)-g*p.vy)*h+na*gauss();
          p.x+=p.vx*h;p.y+=p.vy*h;
          if(p.b>=1){
            var ox=p.x-hx,oy=p.y-hy,od=Math.sqrt(ox*ox+oy*oy);
            if(od>6){p.x=hx+ox*6/od;p.y=hy+oy*6/od;}
          }
        }else{
          if(p.mode===1){
            p.vy+=GRAV*h;
            if(p.vy<0&&p.y<YC)p.vy+=CK*Math.min(YC-p.y,14)*h;   /* the soft surface of the liquid */
          }
          p.x+=p.vx*h;p.y+=p.vy*h;
          if(p.x<BX0+R){p.x=BX0+R;if(p.vx<0)p.vx=-p.vx;}else if(p.x>BX1-R){p.x=BX1-R;if(p.vx>0)p.vx=-p.vx;}
          if(p.y>BY1-R){p.y=BY1-R;if(p.vy>0)p.vy=-p.vy;}else if(p.y<BY0+R){p.y=BY0+R;if(p.vy<0)p.vy=-p.vy;}
        }
      }
      /* bumps between particles (equal masses; a particle held in the pattern is heavier) */
      for(a=0;a<N;a++){
        p=st.ps[a];
        for(b2=a+1;b2<N;b2++){
          q=st.ps[b2];
          if(p.mode===0&&q.mode===0&&p.b>.95&&q.b>.95)continue;
          var dx=q.x-p.x,dy;if(dx>D||dx<-D)continue;
          dy=q.y-p.y;if(dy>D||dy<-D)continue;
          var d2=dx*dx+dy*dy;if(d2>=D*D||d2<1e-6)continue;
          var d=Math.sqrt(d2),nx=dx/d,ny=dy/d,ov=D-d,mi=p.mode===0?4:1,mj=q.mode===0?4:1,wi=mj/(mi+mj),wj=mi/(mi+mj);
          p.x-=nx*ov*wi;p.y-=ny*ov*wi;q.x+=nx*ov*wj;q.y+=ny*ov*wj;
          var vn=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;
          if(vn<0){
            var im=-2*vn/(1/mi+1/mj);
            p.vx-=im/mi*nx;p.vy-=im/mi*ny;q.vx+=im/mj*nx;q.vy+=im/mj*ny;
          }
        }
      }
      /* the temperature keeps the free particles (liquid and gas) moving at the right average speed */
      var sum=0,nf=0;
      for(a=0;a<N;a++){p=st.ps[a];if(p.mode!==0){sum+=p.vx*p.vx+p.vy*p.vy;nf++;}}
      if(nf){
        var lam=Math.sqrt(1+(h/.4)*(2*sg*sg*nf/Math.max(sum,1e-6)-1));
        lam=clamp(lam,.9,1.1);
        for(a=0;a<N;a++){p=st.ps[a];if(p.mode!==0){p.vx*=lam;p.vy*=lam;}}
      }
    }

    api.onTick(function(dt){
      dt=Math.min(dt,.05);
      st.clock+=dt;
      var tg=LVE[st.tl],d=tg-st.E,stp=RATE*dt,k,p;
      if(Math.abs(d)<=stp)st.E=tg;else st.E+=(d>0?stp:-stp);
      st.dir=Math.abs(tg-st.E)<.01?0:(tg>st.E?1:-1);
      sync();
      var n=Math.max(1,Math.ceil(dt/SUB)),h=dt/n,s;
      for(s=0;s<n;s++)phys(h);
      /* what the arrows and the speed bar show: the real speeds of the particles */
      var tot=0,sm=Math.min(1,dt*30);
      for(k=0;k<N;k++){p=st.ps[k];p.sx+=(p.vx-p.sx)*sm;p.sy+=(p.vy-p.sy)*sm;tot+=Math.sqrt(p.vx*p.vx+p.vy*p.vy);}
      st.avg+=(tot/N-st.avg)*Math.min(1,dt*5);
      if(st.flash>0)st.flash-=dt;
      /* which states has the child watched? And has the box settled at a level? */
      var reg=regime(st.E);
      if(reg==='solid'||reg==='liquid'||reg==='gas')st.dw[reg]+=dt;
      if(st.dir===0){
        st.settle+=dt;
        if(st.settle>=.6&&!st.fired){st.fired=true;settled(reg);}
      }else{st.settle=0;st.fired=false;}
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+18,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function ty(T){return 262-(T+20)*1.3067;}
    function drawP(p,idx){
      var ti=TRK.indexOf(idx),fill='#5bb3e8',edge='#2f7fb8';
      if(ti>=0){fill=TRC[ti][0];edge=TRC[ti][1];}
      circ(p.x,p.y,R,fill,edge,2);
      circ(p.x-3,p.y-3,2.6,'rgba(255,255,255,.6)');
    }
    api.onDraw(function(){
      var T=tOf(st.E),reg=regime(st.E),k,p,idx;
      /* the rooftop behind */
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(k=0;k<8;k++){ctx.beginPath();ctx.moveTo(k*80,186);ctx.lineTo(k*80-20,340);ctx.stroke();}
      /* the Shrink-o-scope: a brass frame, with the see-through box inside */
      ctx.fillStyle='rgba(60,30,10,.25)';rr2(15,48,316,264,16);ctx.fill();
      ctx.fillStyle='#c9962a';rr2(12,44,316,264,16);ctx.fill();ctx.strokeStyle='#8a5a1a';ctx.lineWidth=3;ctx.stroke();
      [[21,53],[319,53],[21,299],[319,299]].forEach(function(q){circ(q[0],q[1],3.5,'#e8c458','#8a5a1a',1.5);});
      ctx.fillStyle='#e9f5fd';rr2(BX0,BY0,BX1-BX0,BY1-BY0,8);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(BX0+14,BY0+4);ctx.lineTo(BX0+54,BY0+4);ctx.lineTo(BX0+4,BY0+54);ctx.lineTo(BX0+4,BY0+14);ctx.closePath();ctx.fill();
      ctx.fillStyle='#c4dcec';ctx.fillRect(BX0,BY1-3,BX1-BX0,3);
      /* the particles: all the same size and the same colour (four are painted so we can follow them) */
      for(idx=0;idx<N;idx++)drawP(st.ps[idx],idx);
      /* the idea: an arrow on some particles. A longer arrow means a faster particle */
      if(st.show){
        ctx.save();rr2(BX0,BY0,BX1-BX0,BY1-BY0,8);ctx.clip();
        ARR.forEach(function(j){
          /* the arrow starts at the edge of the particle; its length is proportional to the particle's speed */
          var q=st.ps[j],sp=Math.sqrt(q.sx*q.sx+q.sy*q.sy),len=Math.min(sp*.26,75);
          if(len<4)return;
          var ux=q.sx/sp,uy=q.sy/sp,bx=q.x+ux*R,by=q.y+uy*R,ex=bx+ux*len,ey=by+uy*len;
          arrow(bx,by,ex,ey,'#ffffff',8);arrow(bx,by,ex,ey,'#e2574c',4);
        });
        ctx.restore();
        chip('Longer arrow = faster',BX0+8,BY0+26,'left','rgba(255,255,255,.9)','#a83a31');
      }
      if(st.flash>0){ctx.fillStyle='rgba(255,255,255,'+Math.min(.8,st.flash*2)+')';rr2(BX0,BY0,BX1-BX0,BY1-BY0,8);ctx.fill();}
      /* what is happening, above the box */
      var bt='SOLID',bc='#6b7fa8',cap='Stuck in a pattern, jiggling';
      if(reg==='melt'){bt=st.dir<0?'FREEZING':'MELTING';bc='#7d6aa8';cap=st.dir<0?'Settling into a pattern':'Breaking free, one by one';}
      else if(reg==='liquid'){bt='LIQUID';bc='#3f87c9';cap='Close together, sliding past';}
      else if(reg==='boil'){bt=st.dir<0?'CONDENSING':'BOILING';bc='#c9753f';cap=st.dir<0?'Falling back together':'Escaping, far apart';}
      else if(reg==='gas'){bt='GAS';bc='#e2574c';cap='Far apart, zooming about';}
      chip(bt,170,33,'center',bc,'#ffffff',22);
      chip(cap,170,329,'center','rgba(255,246,230,.96)','#4a2410');
      /* the side panel: thermometer, reading, levels */
      chip('Shrink-o-scope',512,30,'right','rgba(255,246,230,.92)','#4a2410');
      if(kett.complete&&kett.naturalWidth)ctx.drawImage(kett,334,3,36,36);
      ctx.fillStyle='rgba(60,30,10,.22)';rr2(341,48,176,264,14);ctx.fill();
      ctx.fillStyle='rgba(255,246,230,.97)';rr2(338,44,176,264,14);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      ctx.fillStyle='#fffaf0';rr2(351,58,16,216,8);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      circ(359,284,13,'#e2574c','#6e4326',3);
      var my=ty(T);
      ctx.fillStyle='#e2574c';ctx.fillRect(355,my,8,284-my);circ(359,my,4,'#e2574c');
      for(k=-20;k<=120;k+=20){var yy=ty(k);line2(368,yy,375,yy,'#6e4326',2);}
      txt('100',378,ty(100)+6,17,'#6e4326','left');txt('0',378,ty(0)+6,17,'#6e4326','left');
      if(st.dir>0)arrow(396,86,396,62,'#e2574c',5);else if(st.dir<0)arrow(396,62,396,86,'#3f87c9',5);
      ctx.fillStyle='#fffdf6';rr2(410,56,100,38,10);ctx.fill();ctx.strokeStyle='#cfae86';ctx.lineWidth=2;ctx.stroke();
      var rd=Math.round(T);txt((rd<0?'−':'')+Math.abs(rd)+' °C',460,83,24,'#17395c','center');
      var near=st.dir<0?lvCeil(st.E):lvFloor(st.E);   /* the level the sample has just reached */
      for(k=0;k<6;k++){
        var L=6-k,ry=102+k*27;
        if(L===near){ctx.fillStyle='#ffd166';rr2(410,ry,100,24,12);ctx.fill();ctx.strokeStyle='#e29b2c';ctx.lineWidth=2;ctx.stroke();}
        else if(L===st.tl)circ(418,ry+12,4,'#e2574c');
        txt(L+' '+LVN[L],427,ry+18,17,L===near?'#4a2410':'#8a5530','left');
      }
      if(st.show){
        txt('Average speed',382,289,17,'#4a2410','left');
        ctx.fillStyle='#e8d9b8';rr2(382,293,128,10,5);ctx.fill();
        ctx.fillStyle='#e2574c';rr2(382,293,Math.max(8,128*clamp(st.avg/320,0,1)),10,5);ctx.fill();
      }
      chip('Only 36 drawn',426,329,'center','rgba(255,246,230,.96)','#4a2410');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      if(p==='jiggle')return 'You guessed they <b>jiggle on the spot</b>. Right! Even in a frozen ice cube, the tiny dots never stop wiggling. They just cannot go anywhere.';
      if(p==='still')return 'You guessed they <b>sit perfectly still</b>. Not this time! Even at the Freezer level, every dot keeps jiggling a little. A guess is how every scientist starts.';
      return 'You guessed they <b>zoom all around</b>. That is what steam does, not ice! In ice the dots only jiggle on the spot. A guess is how every scientist starts.';}},
    {who:'zara',face:'cheer',say:'Everything is made of tiny bits called {{particle|particles}}. In ice they sit close together in a neat pattern and only jiggle on the spot. A thing like that is a {{solid}}. Spanners are solids too.'},
    {who:'zara',face:'smug',say:'Now the melting! The pattern broke, but the particles stayed close. They slid past each other, like people squeezing through a busy bazaar. That is a {{liquid}}. It pours because its particles can slide.'},
    {who:'zara',face:'cheer',say:'Heat it more and the particles break free completely. They fly far apart, zooming about and bouncing off the walls. That is a {{gas}}. Steam is water as a gas. The particles did not grow: they are the same size as in ice.'},
    {who:'sami',face:'wow',say:function(E){
      var a=E.last&&E.last.arrows;
      return (a?'And the arrows! The hotter the box, the longer the arrows.':'The hotter the box got, the faster the dots moved!')+' So “hot” just means the particles are moving fast?';}},
    {who:'zara',face:'happy',say:'Yes! {{temperature}} tells us how fast the particles move, on average. (Some are quicker, some slower, so we take the middle.) A thermometer measures it. Hotter means faster. Colder means slower. The particles do not get hot or bigger.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Energy makes things move. Give particles energy and they speed up. Enough energy and a solid melts, then a liquid boils. The thermometer waits at 0 °C while ice melts, and at 100 °C while water boils. The energy is freeing the particles.'},
    {who:'noor',face:'worry',say:'So the hot spanner is a spanner with fast-jiggling particles. But there was no fire, no stove, no angry kettle. Where did its particles get all that energy?'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why do the particles in ice not just fly apart?',a:'Particles pull on their neighbours, a bit like tiny hooks. In a solid the pulls are strong enough to hold each particle in its place, so it can only jiggle. Give the particles enough energy and they pull free of their places: the ice melts.'},
    {q:'Why does steam fill the whole box?',a:'The particles in a {{gas}} are far apart, so nothing holds them. Each one zooms in a straight line until it bumps into a wall or another particle. So they spread into every corner. That is also why the smell of chai spreads through a whole room.'},
    {q:'Why can we not see the particles jiggling in ice?',a:'They are far too tiny. One drop of water holds more particles than there are people on Earth, many billions of times over. That is why Khala needs a Shrink-o-scope. Even the one made from a kettle.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'hp-temp',q:'Khala Zara heats a metal spoon on her stove. What changes for the particles inside the spoon?',
      opts:[{t:'Each particle gets bigger and bigger',m:'hp-particles-grow'},'They jiggle faster, on average',{t:'The spoon gets more particles in it',m:'hp-more-particles'},{t:'Each particle turns red hot',m:'hp-particles-hot'}],a:1,
      why:'Heating gives the particles energy, so they move faster. They do not grow, and there are not more of them. A higher temperature means faster particles, on average.'},
    {type:'fill',c:'hp-model',uses:['liquid'],q:'A cup of chai is a ___, because its particles are close together and slide past each other.',
      bank:['gas','solid','liquid'],a:'liquid',
      why:'In a liquid the particles stay close together, but they can slide past each other. That is why chai pours.'},
    {type:'teach',c:'hp-model',q:'(Biscuit asks: “Mrrow? Water flows into my bowl, but a block of ice keeps its shape. Why?” What do you teach her?)',
      opts:[{t:'In water the particles are far apart, like steam.',m:'hp-liquid-far'},{t:'In water the particles are smaller than in ice.',m:'hp-state-changes-particles'},'In water the particles can slide past one another.'],a:2,
      why:'In ice the particles are locked in a pattern, so ice keeps its shape. In water they stay close but slide past each other, so water pours.'},
    {type:'order',c:'hp-temp',q:'Put these from the SLOWEST particles to the FASTEST particles.',
      items:['Ice at −20 °C','Water at 20 °C','Water at 95 °C','Steam at 120 °C'],
      why:'The higher the temperature, the faster the particles move on average. So the order follows the thermometer: −20, 20, 95 and then 120 °C.'},
    {c:'hp-temp',q:'The thermometer says 0 °C and the ice is melting. The ice is still taking in energy. What is the energy doing?',
      opts:['Freeing the particles from their places',{t:'Making the particles move faster and faster',m:'hp-melt-hotter'},{t:'Making every particle a bit bigger',m:'hp-particles-grow'}],a:0,
      why:'While the ice melts the temperature waits at 0 °C. The energy is busy pulling the particles out of their pattern, not speeding them up.'},
    {think:'Noor says: “Steam fills the whole box, so its particles must be bigger than the particles in ice.” Is she right?',
      peek:'No! The particles are the same size in ice, water and steam. In steam they are just far apart and zooming about, so they spread out.',c:'hp-model'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {c:'hp-model',uses:['particle','liquid'],q:'A candle gets hot and some of its wax melts into a runny puddle. What has happened to the particles of that wax?',
      opts:['They left their pattern and now slide past',{t:'They changed into new, runnier particles',m:'hp-state-changes-particles'},{t:'They moved far apart and now fly around',m:'hp-liquid-far'}],a:0,
      why:'Melting wax is a solid turning into a liquid. The particles are the same ones, still close together, but now they can slide past each other.'},
    {c:'hp-model',uses:['particle','gas'],q:'A jar looks empty, but it is full of air. Air is a gas. How are its particles arranged?',
      opts:[{t:'Close together, just lighter than in water',m:'hp-gas-close'},'Far apart, zooming about in every direction',{t:'Sitting still until a breeze moves them',m:'hp-gas-carried'}],a:1,
      why:'In a gas the particles are very far apart. They zoom about by themselves, so no breeze is needed.'},
    {c:'hp-temp',uses:['particle','temperature'],q:'A glass of water goes into the fridge and gets colder. What happens to the particles in the water?',
      opts:[{t:'Each particle shrinks to a smaller size',m:'hp-particles-grow'},{t:'Some particles vanish, leaving fewer',m:'hp-more-particles'},'They move more slowly, on average'],a:2,
      why:'Cooling takes energy away, so the particles slow down. They stay the same size and there are just as many.'},
    {c:'hp-temp',uses:['temperature'],q:'A pan of water is boiling at 100 °C and the flame is still on. What is the energy from the flame doing?',
      opts:['Pushing the temperature higher and higher','Freeing particles, so water becomes steam',{t:'Making each water particle swell into steam',m:'hp-particles-grow'}],a:1,
      why:'While water boils, the thermometer waits at 100 °C. The energy is busy pulling particles free, so the water becomes a gas.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'hp-model',q:'You spray perfume in one corner of a room with every window shut. Soon the whole room smells nice. What do the perfume particles do?',
      opts:[{t:'They wait for a breeze to carry them',m:'hp-gas-carried'},'They zoom about all by themselves',{t:'They stay close together, just lighter',m:'hp-gas-close'}],a:1,
      why:'Gas particles are far apart and zoom about by themselves in every direction. That is why the smell spreads, even with no wind.'},
    {c:'hp-model',q:'A cold iron key lies on a table. What are its particles doing?',
      opts:[{t:'Nothing at all. A hard thing is completely still.',m:'hp-solid-still'},{t:'They slide past each other slowly.'},'They jiggle on the spot, in a pattern.'],a:2,
      why:'Iron is a solid, so its particles sit in a pattern and jiggle on the spot. They never stop, even when the key is cold.'},
    {type:'teach',c:'hp-temp',q:'(Biscuit watches milk warm up on a stove. She asks: “Mrrow? What is different inside hot milk and cold milk?” What do you teach her?)',
      opts:['Hot milk has particles that are moving faster.',{t:'Hot milk has bigger, puffed-up particles.',m:'hp-particles-grow'},{t:'Hot milk has more particles squeezed in.',m:'hp-more-particles'}],a:0,
      why:'Warming milk gives its particles energy. The particles stay the same size and the same number, but they move faster on average.'},
    {type:'fill',c:'hp-temp',uses:['temperature'],q:'How fast the particles in something are moving, on average, tells us its ___.',
      bank:['temperature','weight','colour'],a:'temperature',
      why:'The faster the particles move on average, the higher the temperature. We measure it with a thermometer.'}
  ],

  gadget:{id:'thermometer',name:'Thermometer',line:'Khala Zara hangs a long thermometer beside the kettle Shrink-o-scope. “It tells us how fast the tiny particles are moving, on average. Mr Gurgle, please do not stand in front of it. You are warm enough.”'},

  /* the cliffhanger into chapter 6: the stuck jar lid (thermal expansion) */
  next:{
    beats:[
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'Hot means fast particles. Good. But WHO gave my spanner’s particles all that energy? We will find out. First: parathas with mango pickle for everybody! Sami, fetch the jar.'},
      {who:'narrator',say:'Right on time, up the stairs came the smell of hot parathas. Auntie Shirin runs the chai and snack stall in the bazaar. She was carrying a big, steaming tray.'},
      {who:'shirin',face:'happy',say:'Salaam, little scientists! Fresh from my stall. But I forgot the pickle, so Sami, bring your jar!'},
      {who:'narrator',scene:'bazaar',say:'Auntie Shirin led everyone down to her stall in the bazaar. The jar had a shiny metal lid. Zara twisted it. Nothing. She twisted harder, until her face went pickle-coloured. The lid did not move, like a very shy turtle.'},
      {who:'narrator',say:'So Noor held the jar and Sami pulled the lid. Then Zara pulled Sami. Then the whole tug-of-war team pulled Zara, pigeons and all. The lid did not move. Not even a tiny bit.'},
      {who:'gurgle',face:'smug',say:'Hroo.'}
    ],
    teaser:'One jar of mango pickle and a lid that will not move…'
  }
});
})();
