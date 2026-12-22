/* Physics Lab: World 1 "Move, Push & Power", chapter 5 of 10, "The Heavy Parcel" (mass and weight).
   Starts the serial "The Case of the Ticking Crate". Free-standing: it needs nothing from other worlds.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'mass',w:'mass',say:'MASS',room:'1.3',mean:'How much stuff something is made of. We measure it in kilograms (kg). It stays the same on Earth, on the Moon and on Jupiter.',ex:'Biscuit has a mass of 3 kg, at the station or on the Moon.',root:'From a Latin word, “massa”, which means a lump or a heap. Mass tells you how big the lump of stuff is.',ur:'کمیت',formal:'Mass is a measure of the amount of matter in an object. It is measured in kilograms (kg). It does not change when the object moves to a place where gravity is stronger or weaker. A balance compares masses. Mass is also a measure of how much an object resists a change in its motion.'});
PL.word({id:'weight',w:'weight',say:'WAYT',room:'1.3',mean:'The pull of gravity on something. It is a force, so we measure it in newtons (N). On Earth, every kilogram of mass weighs about 10 newtons.',ex:'A crate with a mass of 6 kg has a weight of 60 N on Earth.',root:'From an old English word that meant how heavy something is. Scientists now keep it for one job: the pull of gravity.',ur:'وزن',formal:'Weight is the force of gravity on an object: weight = mass × gravitational field strength (W = m × g). It is measured in newtons (N), with a spring balance (a newton meter). The gravitational field strength is about 10 N/kg on Earth (9.8 N/kg more exactly), about 1.6 N/kg on the Moon and about 25 N/kg at the cloud tops of Jupiter. Weight changes from place to place. Mass does not.'});
PL.word({id:'gravity',w:'gravity',say:'GRAV-ih-tee',room:'1.3',mean:'The pull of a planet or a moon on everything near it. It pulls things towards the centre of the planet. It is why things fall down.',ex:'Gravity pulled the dropped biscuit down to the floor, and Biscuit the cat got there first.',root:'From the Latin “gravis”, which means heavy.',ur:'کششِ ثقل',formal:'Gravity is the pull that a planet, a moon or a star has on objects near it. Near the surface it pulls objects towards the centre of the planet. The gravitational field strength is the pull on each kilogram: about 10 N/kg on Earth, about 1.6 N/kg on the Moon. How strong the pull is depends on how much mass the planet or moon has, and also on how far you are from its centre.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'mw-mass',name:'Mass: how much stuff there is, the same everywhere',world:'mfe',room:'1.3',
  sum:'Mass is how much stuff something is made of, in kilograms (kg). It does not change when you move to the Moon or to Jupiter. A balance compares masses, so it gives the same answer everywhere. In daily life people say “weight” when they mean mass, but scientists keep the two apart.',
  dinner:'Biscuit has a mass of 3 kg. If she went to the Moon, would her mass be more, less or the same? (The same. The Moon pulls her less, so her weight is smaller, but she is made of the same amount of cat.)',
  home:'Lay a ruler across a pencil to make a see-saw. Put a small bag of rice on one end and add coins to the other end until it is level. Count the coins: that is the rice’s mass, in coins. It would balance with the same coins on the Moon.'});
NEXT.concept({id:'mw-weight',name:'Weight: the pull of gravity, in newtons',world:'mfe',room:'1.3',
  sum:'Weight is the pull of gravity on something. It is a force, so it is measured in newtons (N). On Earth, weight = mass × 10, so a 6 kg crate weighs 60 N. The Moon pulls about 1.6 N on each kg: 9.6 N. Jupiter pulls about 25 N on each kg: 150 N. A spring balance measures weight.',
  dinner:'A crate has a mass of 6 kg and a weight of 60 N on Earth. If we took it to the Moon, which number would change and which would stay the same? (The weight changes, to 9.6 N. The mass stays 6 kg.)',
  home:'Hang a small bag of rice from a rubber band on a hook. The Earth pulls the bag down, so the band stretches. Add a second bag: it stretches more. Mark the stretches with a pencil. A spring balance works the same way. Do not hang anything heavy.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'mw-same-thing',c:'mw-weight',
  kid:'Lots of people use “mass” and “weight” as if they mean the same. Shops do it too. But scientists keep them apart: mass is how much stuff (kg), weight is the pull of gravity on it (N). In the toy the same box gave two different numbers.',
  parent:'Your child may treat mass and weight as one thing, as most adults do in daily life.',
  talk:'Ask: “If we took a bag of rice to the Moon, which would change: the kilograms printed on the bag, or how hard the bag pulls down on your hand?”'});
NEXT.misc({id:'mw-mass-changes',c:'mw-mass',
  kid:'Lots of people think things have less mass on the Moon, because they feel lighter. But nothing was taken out of the box! Mass is how much stuff there is, and the stuff stays the same. In the toy the balance said 6 kg on Earth, on the Moon and on Jupiter.',
  parent:'Your child may think an object has less mass on the Moon, mixing up mass (how much stuff) with weight (the pull of gravity).',
  talk:'Ask: “Did the box lose any sand on the way to the Moon? So did it get less stuff? What did get smaller?” (The pull on it, its weight.)'});
NEXT.misc({id:'mw-weight-same',c:'mw-weight',
  kid:'Lots of people think a thing weighs the same wherever it goes. But weight is the pull of gravity, and gravity is different on different planets. In the toy the same 6 kg box gave 60 N on Earth, 9.6 N on the Moon and 150 N on Jupiter.',
  parent:'Your child may think weight is a fixed property of an object, the same in every place, instead of a pull that depends on the planet.',
  talk:'Ask: “Why can astronauts jump so high on the Moon? Did they get smaller muscles, or did the Moon pull them less?”'});
NEXT.misc({id:'mw-weight-kg',c:'mw-weight',
  kid:'Lots of people say weight in kilograms, because that is what shops do. But weight is a pull, a force, so scientists measure it in newtons. Kilograms measure mass. In the toy, the spring balance showed newtons.',
  parent:'Your child may give weight in kilograms, as everyday language does, instead of newtons.',
  talk:'Ask: “The bag of rice says 2 kg. Is that how much stuff is in it, or how hard it pulls down? Which unit would a scientist use for the pull?” (Newtons.)'});
NEXT.misc({id:'mw-no-moon-gravity',c:'mw-weight',
  kid:'Lots of people think there is no gravity on the Moon. There is! It is just weaker: about 1.6 N on every kilogram, compared with 10 N on Earth. If there were none, the spring balance would read 0, but in the toy it read 9.6 N for the 6 kg box.',
  parent:'Your child may think the Moon has no gravity, so astronauts float there. In fact the Moon has gravity, about one sixth of Earth’s.',
  talk:'Ask: “Do astronauts float away from the Moon, or do they walk and bounce on it? What is holding them down?”'});
NEXT.misc({id:'mw-balance-weighs',c:'mw-mass',
  kid:'Lots of people think a balance gives a different answer on other planets, as if it measured the pull. But it compares your box with bricks, and the planet pulls the bricks by exactly the same amount. In the toy, the same number of bricks balanced the box everywhere.',
  parent:'Your child may think a beam balance, like a spring balance, reads differently on the Moon, instead of comparing masses.',
  talk:'Ask: “On a see-saw, if both kids are pulled less by gravity, does the see-saw tip? So does a balance care where it is?”'});
NEXT.misc({id:'mw-copy-number',c:'mw-weight',
  kid:'Lots of people think the newtons are the same number as the kilograms. But on Earth each kilogram is pulled with about 10 newtons. So 3 kg weighs about 30 N, not 3 N. In the toy, 6 kg gave 60 N.',
  parent:'Your child may copy the number of kilograms as the number of newtons, instead of multiplying by about 10.',
  talk:'Ask: “Each kilogram is pulled down with about 10 newtons. So how many newtons for a 2 kg bag of rice?” (About 20.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var G=[10,1.6,25];                              /* newtons of pull on each kilogram: Earth, the Moon, Jupiter */
var PS=['Earth','the Moon','Jupiter'];          /* names used inside a sentence */
var PN=['Earth','Moon','Jupiter'];              /* short names for chips */
function fm(x){return String(Math.round(x*10)/10);}
function wt(kg,p){return Math.round(kg*G[p]*10)/10;}      /* weight in newtons */
var CRATE=6,E6=fm(wt(CRATE,0)),M6=fm(wt(CRATE,1)),J6=fm(wt(CRATE,2));   /* 60, 9.6 and 150 */

/* tiny pictures for the prediction buttons: two gauges, a kg gauge and a newton gauge, each either "the same" (=) or "smaller" (arrow down) */
function gaugeIcon(kgSame,nSame){
  function row(y,label,col,same){
    var s='<rect x="8" y="'+y+'" width="84" height="36" rx="10" fill="#fff6dc" stroke="'+col+'" stroke-width="4"/>';
    s+='<text x="28" y="'+(y+26)+'" text-anchor="middle" font-size="22" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text>';
    if(same)s+='<path d="M56 '+(y+13)+' H84 M56 '+(y+23)+' H84" stroke="#2e6b2e" stroke-width="5" stroke-linecap="round"/>';
    else s+='<path d="M70 '+(y+7)+' V'+(y+27)+' M60 '+(y+18)+' L70 '+(y+29)+' L80 '+(y+18)+'" fill="none" stroke="#c0392b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    return s;
  }
  return '<svg viewBox="0 0 100 100" aria-hidden="true">'+row(8,'kg','#2e6ea8',kgSame)+row(54,'N','#a02a1c',nSame)+'</svg>';
}

NEXT.episode({
  id:'mass-weight',title:'The Heavy Parcel',world:'mfe',scene:'station',serial:'The Case of the Ticking Crate',room:'1.3',
  opener:'A mystery parcel arrives for Khala Zara…',
  concepts:['mw-mass','mw-weight'],
  words:['mass','weight','gravity'],

  /* 1. the story hook: a new case, a mystery crate, and two numbers that do not match */
  hook:[
    {who:'narrator',say:'Monday morning, at the railway station. A porter puffed along the platform with a wooden crate. He dropped it with a THUD, shouted “Sign here!” and ran for his train, as if the crate might bite.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'A new case! Read the label: <b>FOR KHALA ZARA. FROM PROFESSOR PENDULUM. MASS 6 kg. DO NOT OPEN UNTIL FRIDAY.</b> Professor Pendulum is an old friend. He never sends a normal parcel.'},
    {who:'sami',face:'wow',say:'Friday?! That is FOUR days away! Khala, let me shake it! What if it rattles? What if it is a robot? What if it is a very small elephant?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'No shaking! A good detective measures first. We can learn a lot without opening it. Question one: how heavy is it? Sami, lift it. Bend your knees and keep your back straight.'},
    {who:'narrator',say:'Sami lifted. His face went red, then purple, then a bit green. “OOF! It is HEAVY! My arms are noodles!” Mr Gurgle watched from the station bench. “Hroo.” (Translation: “Better you than me.”)'},
    {who:'narrator',say:'Arms are not a measuring tool, so Zara hung the crate on her big spring balance. It measures a pull, in {{newton|newtons}}. The spring stretched and stretched, and the needle stopped at <b>60</b>. Sami flopped onto the bench, on purpose.'},
    {who:'noor',face:'think',say:'But the label says <b>6 kilograms</b> (kg, like on shop scales), and the spring balance says <b>60 newtons</b>. Six or sixty? And in my book, things feel lighter on the Moon. Would the crate be lighter there too?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Good questions! We cannot post the crate to the Moon (Biscuit would want to come). So I made twin boxes of sand. One hangs on my spring balance. One sits on my beam balance, a see-saw that compares it with 1 kg bricks. Guess first!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'On Earth, the beam balance says <b>6 kg</b> for Zara’s box of sand and the spring balance reads <b>60 N</b>. She takes the box to the <b>Moon</b>, where gravity is weaker. What do the two gauges show there?',
    c:'mw-weight',truth:'kgsame',
    opts:[
      {k:'same',label:'Both the same: 6 kg and 60 N',icon:gaugeIcon(true,true),m:'mw-weight-same'},
      {k:'both',label:'Both smaller: fewer kg, fewer N',icon:gaugeIcon(false,false),m:'mw-mass-changes'},
      {k:'kgsame',label:'Still 6 kg, but fewer newtons',icon:gaugeIcon(true,false)}
    ]
  },
  toyTip:'Press WEIGH IT! Then change the place and weigh again. What changes, and what stays the same?',

  /* 3. the toy: the same box of sand on a beam balance and on a spring balance, on Earth, the Moon or Jupiter.
     The beam balance compares the box with 1 kg bricks, so it always needs as many bricks as the box has kilograms, on every place.
     The spring balance feels the pull: newtons = kilograms x (10 on Earth, 1.6 on the Moon, 25 on Jupiter). The toy uses 10 for Earth (the real figure is 9.8).
     The spring scale runs 0 to 200 N. A run takes about 2 to 5 seconds. Jupiter has no ground to stand on: the toy pretends there is a floating deck above its clouds. */
  toy:function(api){
    var st=api.state;
    var FY=262,PX=142,PY=112,BL=92,SL=56,SX=386,Y0=82,ZP=.55,RX=432;
    var GOALS=[50,9.6,25,150,4.8,80,3.2,100],T_SH=.15,T_DROP=.45,T_B0=.5,T_BD=.45;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',RED='#d0302a',BLUE='#2a7fd0';
    var STARS=[[30,30],[80,70],[150,24],[210,60],[270,22],[360,84],[420,30],[470,66],[500,110],[60,140],[120,190],[400,150],[330,40],[240,120]];
    var PBL=['🌍 Place: Earth','🌙 Place: Moon','🪐 Place: Jupiter'];
    var placeBtn,goBtn;
    ['happy','cheer','wow','worry','think'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.place=0;st.kg=CRATE;st.phase='idle';st.t=0;st.bricks=0;st.th=.2;st.thv=0;st.sp=0;st.spv=0;
    st.balOK=false;st.sprOK=false;st.f1=false;st.f2=false;st.show=false;
    st.goalOn=false;st.goal=0;st.gi=-1;st.gwon=false;st.gT=0;st.wins=0;
    st.hist={};st.seen=[false,false,false];st.nSeen=0;st.runs=0;st.clock=0;st.cel=0;st.last=null;st.sawJ=false;

    function reset(){st.phase='idle';st.t=0;st.bricks=0;st.balOK=false;st.sprOK=false;st.f1=false;st.f2=false;st.cel=0;}
    api.cleanup=function(){reset();};
    function info(){var c=st.last||{p:0,kg:st.kg,n:wt(st.kg,0)};return {kg:c.kg,n:c.n,place:PS[c.p],seen:st.nSeen,wins:st.wins};}
    function nextGoal(){
      var n=0;
      do{st.gi=(st.gi+1)%GOALS.length;n++;}while(Math.abs(GOALS[st.gi]-wt(st.kg,st.place))<1e-6&&n<=GOALS.length);
      st.goal=GOALS[st.gi];st.gwon=false;st.gT=0;
    }
    /* what Zara says after each run: always the exact numbers on the gauges */
    function runMsg(c){
      var m='On <b>'+PS[c.p]+'</b>: the balance says <b>'+c.kg+' kg</b> and the spring balance says <b>'+fm(c.n)+' N</b>.',o=-1,k,cnt=0;
      for(k=0;k<3;k++){if(st.hist[k])cnt++;if(k!==c.p&&st.hist[k]&&(o<0||k===0))o=k;}
      if(o>=0){
        m+=' On '+PS[o]+' the same box read <b>'+fm(st.hist[o].n)+' N</b>. The kilograms did not change, but the newtons did!';
        if(cnt>=3&&!(c.p===2&&!st.sawJ))m+=' Now try more or less sand.';
      }else m+=' One box, two gauges, two different numbers! Now change the place and weigh again.';
      if(c.p===2&&!st.sawJ){st.sawJ=true;m+=' (Jupiter has no ground: the deck floats above its clouds.)';}
      return m;
    }
    function finish(){
      var c={p:st.place,kg:st.kg,n:wt(st.kg,st.place)},win;
      st.phase='done';st.balOK=true;st.sprOK=true;
      st.hist[c.p]={kg:c.kg,n:c.n};
      if(!st.seen[c.p]){st.seen[c.p]=true;st.nSeen++;}
      st.last=c;st.runs++;
      win=st.goalOn&&!st.gwon&&Math.abs(c.n-st.goal)<1e-6;
      if(win){
        st.gwon=true;st.wins++;st.cel=2.4;st.gT=3;SFX.tada();
        api.say('Goal reached! <b>'+c.kg+' kg</b> on <b>'+PS[c.p]+'</b> pulls the spring with <b>'+fm(c.n)+' N</b>. Here comes a new goal.','zara');
      }else api.say(runMsg(c),'zara');
      if(st.nSeen>=2)api.ran(info());
    }
    function go(){reset();st.phase='run';SFX.swish();}

    placeBtn=api.button(PBL[0],function(){st.place=(st.place+1)%3;reset();SFX.pop();placeBtn.innerHTML=PBL[st.place];},'sm');
    api.stepper('Sand, in kg',1,8,CRATE,function(v){st.kg=v;st.hist={};reset();SFX.pop();});
    goBtn=api.button('⚖️ WEIGH IT!',go,'go big');
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.toggle('🎯 Goal game',function(on){
      st.goalOn=on;SFX.pop();
      if(on){nextGoal();api.say('Goal game! Make the spring balance read exactly <b>'+fm(st.goal)+' N</b>. Choose a place and an amount of sand, then press WEIGH IT!','zara');}
      else{st.gwon=false;st.gT=0;}
    });

    api.onTick(function(dt){
      var tb,sT=st.kg*G[st.place]*ZP;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.phase!=='idle')st.t+=dt;
      if(st.phase==='run'){
        while(st.bricks<st.kg&&st.t>=T_B0+T_BD*st.bricks){st.bricks++;SFX.pop();}
      }
      /* the beam tips towards the heavier pan and settles with a little wobble */
      tb=clamp((st.kg-st.bricks)*.05,-.12,.2);
      st.thv+=(40*(tb-st.th)-5*st.thv)*dt;st.th+=st.thv*dt;
      /* the spring: the box rests on a shelf at first; when the shelf is pulled away the spring stretches with a bounce */
      if(st.phase==='idle'||st.t<T_DROP){st.sp+=(0-st.sp)*Math.min(1,dt*10);st.spv=0;}
      else{st.spv+=(60*(sT-st.sp)-9.3*st.spv)*dt;st.sp+=st.spv*dt;}
      if(st.phase==='run'){
        if(!st.f1&&st.t>=T_SH){st.f1=true;SFX.swish();}
        if(!st.f2&&st.t>=T_DROP){st.f2=true;SFX.boing();}
        if(!st.balOK&&st.bricks>=st.kg&&st.t>T_B0+T_BD*(st.kg-1)+.7&&Math.abs(st.th)<.004&&Math.abs(st.thv)<.03){st.balOK=true;SFX.ding();}
        if(!st.sprOK&&st.t>T_DROP+.8&&Math.abs(st.sp-sT)<.5&&Math.abs(st.spv)<3){st.sprOK=true;SFX.ok();}
        if((st.balOK&&st.sprOK)||st.t>8)finish();
      }
      if(st.gwon){st.gT-=dt;if(st.gT<=0&&st.goalOn){nextGoal();api.say('New goal: make the spring balance read <b>'+fm(st.goal)+' N</b>.','zara');}}
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return {x:x0,w:w,y:y-size+1,h:size+8};
    }
    function outlined(s,cx,y,col,size,al){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,cx,y);
      ctx.fillStyle=col;ctx.fillText(s,cx,y);ctx.textAlign='left';
    }
    function drawScene(){
      var p=st.place,g,k;
      if(p===0){
        g=ctx.createLinearGradient(0,0,0,FY);g.addColorStop(0,'#bfe0f5');g.addColorStop(1,'#ffe7c2');
        ctx.fillStyle=g;ctx.fillRect(0,0,520,FY);
        cloud(318,54,.8);
        ctx.fillStyle='#d98b5f';ctx.fillRect(0,FY,520,78);ctx.fillStyle='#c97a4e';ctx.fillRect(0,FY,520,5);
        ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;
        for(k=0;k<8;k++){ctx.beginPath();ctx.moveTo(k*70+20,FY+5);ctx.lineTo(k*70-10,340);ctx.stroke();}
      }else if(p===1){
        g=ctx.createLinearGradient(0,0,0,FY);g.addColorStop(0,'#141b3a');g.addColorStop(1,'#34437a');
        ctx.fillStyle=g;ctx.fillRect(0,0,520,FY);
        ctx.fillStyle='#ffffff';
        for(k=0;k<STARS.length;k++)ctx.fillRect(STARS[k][0],STARS[k][1],3,3);
        circ(338,62,18,'#4a90d9','#bfe0f5',2);circ(332,56,6,'#5fa84f');circ(345,68,5,'#5fa84f');
        ctx.fillStyle='#b4b4c0';ctx.fillRect(0,FY,520,78);ctx.fillStyle='#d4d4de';ctx.fillRect(0,FY,520,5);
        ctx.fillStyle='#9d9dac';
        for(k=0;k<5;k++){ctx.beginPath();ctx.ellipse(40+k*108,FY+34+(k%2)*14,26,7,0,0,7);ctx.fill();}
      }else{
        for(k=0;k<10;k++){ctx.fillStyle=['#d9a066','#c27a45','#ecc590','#b5653a','#dcae78'][k%5];ctx.fillRect(0,k*FY/10,520,FY/10+1);}
        ctx.fillStyle='#b93f2a';ctx.beginPath();ctx.ellipse(322,118,34,17,0,0,7);ctx.fill();
        ctx.strokeStyle='#8f2e1f';ctx.lineWidth=3;ctx.stroke();
        ctx.fillStyle='#56606c';ctx.fillRect(0,FY,520,78);ctx.fillStyle='#7a8592';ctx.fillRect(0,FY,520,5);
        for(k=0;k<14;k++)circ(18+k*38,FY+18,3,'#3d4651');
      }
    }
    /* a wooden box with sand in it: more sand for more kilograms */
    function drawBox(cx,by,m){
      var bw=44,bh=26,mh=3+m*2;
      ctx.fillStyle='#f0d08a';ctx.beginPath();ctx.ellipse(cx,by-bh+1,bw/2-3,mh,0,Math.PI,2*Math.PI);ctx.fill();
      ctx.strokeStyle='#c9a45a';ctx.lineWidth=1.5;ctx.stroke();
      rr2(cx-bw/2,by-bh,bw,bh,4);ctx.fillStyle='#c98a4f';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=2.5;ctx.stroke();
      line2(cx-bw/2+3,by-bh+9,cx+bw/2-3,by-bh+9,'#a8683a',2);
      line2(cx-bw/2+3,by-bh+18,cx+bw/2-3,by-bh+18,'#a8683a',2);
    }
    function drawBalance(){
      var c=Math.cos(st.th),s=Math.sin(st.th),lx=PX-BL*c,ly=PY+BL*s,rx=PX+BL*c,ry=PY-BL*s,i,col,row,bx,by,age,off;
      rr2(PX-6,PY,12,FY-PY,4);ctx.fillStyle='#8e9aa6';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
      rr2(PX-42,FY-10,84,10,4);ctx.fillStyle='#6b7480';ctx.fill();
      ctx.lineCap='round';
      line2(lx,ly,rx,ry,'#8a5a14',11);line2(lx,ly,rx,ry,'#e0a53a',7);
      [[lx,ly],[rx,ry]].forEach(function(e){
        line2(e[0],e[1],e[0]-34,e[1]+SL,'#8a6a4a',2);line2(e[0],e[1],e[0]+34,e[1]+SL,'#8a6a4a',2);
        circ(e[0],e[1],4,'#8a5a14');
        rr2(e[0]-39,e[1]+SL,78,8,3);ctx.fillStyle='#aab4bd';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
      });
      drawBox(lx,ly+SL,st.kg);
      for(i=0;i<st.bricks;i++){
        col=i%2;row=(i/2)|0;bx=rx-31+col*31;by=ry+SL-11*row-10;
        age=st.t-(T_B0+T_BD*i);off=age<.2?-40*Math.pow(1-clamp(age/.2,0,1),2):0;
        rr2(bx,by+off,29,10,2);ctx.fillStyle='#6f8fb4';ctx.fill();ctx.strokeStyle='#3f5f84';ctx.lineWidth=1.5;ctx.stroke();
        line2(bx+3,by+off+3,bx+26,by+off+3,'rgba(255,255,255,.45)',2);
      }
      circ(PX,PY,9,st.balOK?'#5fa84f':'#e2574c','#7a2a20',2);
      outlined('sand box',lx,82,INK,17,'center');
      outlined('1 kg bricks',rx,82,INK,17,'center');
    }
    function drawSpring(){
      var hy=Y0+st.sp,bt=hy+32,bb=bt+26,v,y,len,i,n=10,y1=56,y2=hy-6,sh=76*(1-clamp((st.t-T_SH)/.3,0,1));
      if(st.phase==='idle')sh=76;
      /* the pole and the arm */
      rr2(500,42,10,FY-42,3);ctx.fillStyle='#8e9aa6';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
      rr2(SX-12,42,510-(SX-12),10,4);ctx.fillStyle='#8e9aa6';ctx.fill();ctx.stroke();
      /* the little stand with the shelf that holds the box before it is weighed */
      rr2(326,Y0+58,8,FY-(Y0+58),3);ctx.fillStyle='#8a5a2a';ctx.fill();
      if(sh>1){rr2(334,Y0+58,sh,7,3);ctx.fillStyle='#a8683a';ctx.fill();ctx.strokeStyle='#6b4a2a';ctx.lineWidth=2;ctx.stroke();}
      /* the scale in newtons */
      panel(RX,68,64,138,'#fff6dc','#b89868');
      outlined('N',RX+32,66,'#6b4a2a',17,'center');
      for(v=0;v<=200;v+=10){
        y=Y0+v*ZP;len=v%50===0?16:8;
        line2(RX,y,RX+len,y,'#8a6a4a',v%50===0?2.5:1.5);
        if(v%50===0)txt(String(v),RX+60,y+6,17,'#6b4a2a','right');
      }
      /* the spring, the pointer, the hook and the box */
      ctx.strokeStyle='#6b7480';ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(SX,52);ctx.lineTo(SX,y1);
      for(i=1;i<=n;i++)ctx.lineTo(SX+(i%2?9:-9),y1+(y2-y1)*(i-.5)/n);
      ctx.lineTo(SX,y2);ctx.lineTo(SX,hy);ctx.stroke();
      circ(SX,hy+5,5,null,'#6b7480',3);
      line2(SX,hy+10,SX,bt,'#8a6a4a',2.5);
      line2(SX+6,hy,RX,hy,RED,3);circ(RX,hy,5,RED,'#7a1a14',1.5);
      drawBox(SX,bb,st.kg);
    }
    function drawIdea(){
      var g=G[st.place],L=8+Math.min(40,.24*st.kg*g),hy=Y0+st.sp,bt=hy+32;
      var c=Math.cos(st.th),s=Math.sin(st.th),lx=PX-BL*c,ly=PY+BL*s,rx=PX+BL*c,ry=PY-BL*s,Lb,Ls;
      arrow(lx,ly+SL+14,lx,ly+SL+14+L,RED,5);
      if(st.bricks>0){Lb=8+Math.min(40,.24*st.bricks*g);arrow(rx,ry+SL+14,rx,ry+SL+14+Lb,RED,5);}
      if(st.balOK)outlined('equal pulls',PX,244,RED,17,'center');
      if(st.phase!=='idle'&&st.t>T_DROP){
        arrow(SX+30,bt-2,SX+30,bt-2+L,RED,5);
        if(st.sp>1){Ls=8+Math.min(40,.24*st.sp/ZP);arrow(SX+17,hy-2,SX+17,hy-2-Math.min(Ls,hy-60),BLUE,5);}
      }
    }
    function drawBiscuit(){
      var f,s,w=46,x=276,lift=0,bounce=0;
      if(st.cel>0)f='cheer';
      else if(st.phase==='run')f='think';
      else if(st.place===2)f='worry';
      else f=st.phase==='done'?'wow':'happy';
      s=spr('biscuit',f);if(!s)return;
      if(st.place===1)lift=12+4*Math.sin(st.clock*2.2);
      if(st.cel>0)bounce=Math.abs(Math.sin(st.cel*9))*8;
      ctx.fillStyle='rgba(40,25,10,.22)';ctx.beginPath();ctx.ellipse(x+w/2,FY+4,18,5,0,0,7);ctx.fill();
      ctx.save();ctx.translate(x+w/2,FY+4);ctx.scale(st.place===2?1.12:1,st.place===2?.82:1);
      ctx.drawImage(s,-w/2,-w-lift-bounce,w,w);ctx.restore();
    }
    function readBal(){return st.balOK?st.kg+' kg':'? kg';}
    function readSpr(){
      if(st.sprOK)return fm(wt(st.kg,st.place))+' N';
      if(st.phase==='run'&&st.t>=T_DROP)return Math.max(0,Math.round(st.sp/ZP))+' N';
      return '? N';
    }
    function caption(){
      if(st.goalOn){
        if(st.gwon)return 'Goal reached!';
        if(st.phase==='run')return 'Weighing…';
        return 'Goal: '+fm(st.goal)+' N';
      }
      if(st.phase==='run')return 'Weighing…';
      if(st.phase==='idle')return st.runs?'Weigh it again!':'Press WEIGH IT!';
      return st.nSeen>=2?'kg same, N changes!':'Change the place!';
    }
    function rowB(){
      var k,xs=[90,260,430],h,t,cur,col=['#e3f4d8','#e6e6f6','#ffe3c2'],fg=['#2e6b2e','#46466e','#8a4a12'],r;
      if(st.show){
        chip('Pull: '+st.kg+' kg × '+G[st.place]+' N per kg = '+fm(wt(st.kg,st.place))+' N',260,324,'center','#ffe9e6',RED,18);
        return;
      }
      for(k=0;k<3;k++){
        h=st.hist[k];t=PN[k]+' '+(h?fm(h.n):'?')+' N';cur=k===st.place;
        r=chip(t,xs[k],324,'center',col[k],fg[k],17);
        if(cur){rr2(r.x,r.y,r.w,r.h,8);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();}
      }
    }

    api.onDraw(function(){
      drawScene();
      drawBiscuit();
      drawBalance();
      drawSpring();
      if(st.show)drawIdea();
      /* top line: where we are, and what to do */
      chip(PN[st.place]+': '+G[st.place]+' N on each kg',6,26,'left',CREAM,INK,17);
      chip(caption(),514,26,'right',st.gwon?'#e3f4d8':(st.goalOn?'#fff0c2':'rgba(255,236,196,.95)'),st.gwon?'#2e6b2e':'#7a4a12',18);
      /* the two readings */
      chip('Balance: '+readBal(),142,292,'center',st.balOK?'#e3f4d8':CREAM,st.balOK?'#2e6b2e':INK,21);
      chip('Spring: '+readSpr(),440,292,'center',st.sprOK?'#e3f4d8':CREAM,st.sprOK?'#2e6b2e':INK,21);
      rowB();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='kgsame'?'You guessed <b>still 6 kg, but fewer newtons</b>. You were right!':(p==='same'?'You guessed <b>both the same</b>. Not this time!':'You guessed <b>both smaller</b>. Half right: the newtons dropped!');
      var tail=(L.kg!=null&&!(L.kg===CRATE&&L.place==='the Moon'))?' Your last try: <b>'+L.kg+' kg</b>, <b>'+fm(L.n)+' N</b> on '+L.place+'.':'';
      return head+' For 6 kg on the Moon: beam balance <b>6 kg</b>, spring balance <b>'+M6+' N</b>. On Earth: <b>'+E6+' N</b>.'+tail;}},
    {who:'noor',face:'smug',say:'So the label did not lie, and the spring balance did not lie! They measure two different things. The label’s <b>6 kg</b> is the crate’s {{mass}}: how much stuff it is made of. Wood, packing, whatever is inside.'},
    {who:'zara',face:'cheer',say:'The <b>'+E6+' N</b> is its {{weight}}: how hard the Earth pulls it down. A pull is a {{force}}, so weight is measured in {{newton|newtons}}. The pull is called {{gravity}}. Every planet and moon pulls things towards its centre.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Gravity is not equally strong everywhere. In the toy, Earth pulls about <b>10 N</b> on every kilogram (really 9.8; 10 keeps sums easy). The Moon pulls only <b>1.6 N</b>. Jupiter, at its cloud tops (it has no ground!), pulls <b>25 N</b>.'},
    {who:'noor',face:'smug',say:'So weight = mass × the pull on each kilogram! Earth: 6 × 10 = <b>'+E6+' N</b>. Moon: 6 × 1.6 = <b>'+M6+' N</b>. Jupiter: 6 × 25 = <b>'+J6+' N</b>. The mass stayed 6 kg every time. Only the weight changed.'},
    {who:'zara',face:'smug',say:'And the beam balance? It compares the box with 1 kg bricks. The Moon pulls the box less, and the bricks less by the same amount. So the same bricks balance the box everywhere. A balance compares masses. A spring balance feels the pull.'},
    {who:'sami',face:'think',say:'But the rice bag in the shop says “weight 2 kg”! Is the shopkeeper wrong?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'He is not wrong, he is just not a scientist. He sells rice, not newtons. Shops say “weight” and mean kilograms. Scientists keep them apart. Sami’s mass is 25 kg and his weight is 250 N. The crate: mass 6 kg, weight '+E6+' N.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the Moon pull less than the Earth?',a:'How hard a planet or a moon pulls depends on how much stuff ({{mass}}) it has. The Moon has far less stuff than the Earth, so its {{gravity}} is weaker. It pulls about 1.6 N on each kilogram, against 10 N. Jupiter has far more stuff, so it pulls harder: about 25 N on each kilogram, at its cloud tops. (How wide a planet is matters too. That is a story for another day.)'},
    {q:'Why does the spring stop stretching?',a:'The crate’s {{weight}} pulls it down, so the spring stretches. The more it stretches, the harder it pulls back up. When the spring pulls up as hard as the weight pulls down, the two forces are {{balanced}} and the needle stops. At 60 N down, the spring pulls up with 60 N.'},
    {q:'But why can astronauts bounce on the Moon?',a:'Their mass is the same, but their weight on the Moon is only about one sixth of their weight on Earth. The same push from their legs sends them much higher. They do not float away: the Moon’s {{gravity}} still holds them down.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'mw-mass',uses:['mass'],q:'How much stuff a thing is made of is its ___. It is the same on Earth, on the Moon and on Jupiter.',
      bank:[{t:'weight',m:'mw-same-thing'},'mass','gravity'],a:'mass',
      why:'Mass is how much stuff there is, in kilograms. It does not change when the box moves from Earth to the Moon, because nothing is added or taken away. Weight is different: it is the pull of gravity, and it does change.'},
    {type:'teach',c:'mw-mass',uses:['mass','weight'],q:'(Biscuit asks: “Mrrow? On the Moon I would feel light. Would I be made of less cat?”) What do you teach her?',
      opts:[{t:'Yes. Less pull means less cat, so your mass drops.',m:'mw-mass-changes'},{t:'No. The Moon has no gravity, so you just float.',m:'mw-no-moon-gravity'},'No. You are the same cat! The Moon just pulls you less.'],a:2,
      why:'Biscuit’s mass is how much cat there is, and no cat was left behind. The Moon does have gravity, only weaker, so it pulls her with a smaller force. Her weight goes down. Her mass stays the same.'},
    {type:'num',c:'mw-weight',uses:['weight','newton'],q:'Biscuit has a mass of 3 kg. On Earth, gravity pulls with about 10 N on every kilogram. What is Biscuit’s weight? Dial the newtons.',
      a:30,unit:'N',min:0,max:60,step:1,wrong:{'3':'mw-copy-number'},
      why:'Weight = mass × 10 on Earth, so 3 × 10 = 30 N. Copying the kilograms (3) mixes up mass and weight: they are different things, with different units. Biscuit’s mass is 3 kg everywhere. Her weight depends on the place.'},
    {c:'mw-weight',uses:['mass','weight','newton'],q:'A shop marks a bag of flour “weight: 5 kg”. What would a scientist say about that bag on Earth?',
      opts:['Its mass is 5 kg, and its weight is about 50 N',{t:'Its weight is 5 kg, because weight is measured in kg',m:'mw-weight-kg'},{t:'Its weight is 5 N, the same number as the kg',m:'mw-copy-number'}],a:0,
      why:'The 5 kg is the flour’s mass: how much flour there is. Its weight is the pull of the Earth, a force, about 10 N on every kilogram: 5 × 10 = 50 N. Kilograms measure mass. Newtons measure weight.'},
    {c:'mw-mass',uses:['mass','gravity'],q:'On Earth, 4 bricks of 1 kg balance Zara’s box of sand on a beam balance. She takes the whole balance to the Moon. How many bricks balance the box there?',
      opts:[{t:'Fewer than 4: the box is much lighter on the Moon',m:'mw-balance-weighs'},'4 bricks: box and bricks are both pulled less',{t:'None: there is no gravity on the Moon to balance',m:'mw-no-moon-gravity'}],a:1,
      why:'A balance compares the box with the bricks. The Moon pulls the box less, but it pulls the bricks less by exactly the same amount. So 4 bricks still balance the box. A balance compares masses, so it gives the same answer everywhere.'},
    {c:'mw-weight',uses:['mass','weight'],q:'Jupiter pulls harder than Earth. Zara puts her box of sand on both gauges there. What happens, compared with Earth?',
      opts:[{t:'Both gauges read the same, because it is the same box',m:'mw-weight-same'},{t:'Both read more, because the box is heavier there',m:'mw-mass-changes'},'The beam balance stays the same. The spring balance reads more'],a:2,
      why:'The beam balance compares masses, and the box’s mass has not changed. The spring balance feels the pull, and Jupiter pulls harder, so its newtons go up. In the toy, 6 kg read 150 N there.'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {c:'mw-mass',uses:['mass'],q:'An astronaut takes a 2 kg bag of dates to the Moon. What is the mass of the bag there?',
      opts:[{t:'Less than 2 kg, as the Moon pulls less',m:'mw-mass-changes'},'2 kg, exactly the same as on Earth','More than 2 kg, to make up for the pull'],a:1,
      why:'Mass is how much stuff there is. No dates were added or taken away, so it is still 2 kg.'},
    {type:'num',c:'mw-mass',uses:['mass'],q:'On Jupiter, 3 bricks of 1 kg each balance a melon on a beam balance. What is the mass of the melon back on Earth?',
      a:3,unit:'kg',min:0,max:100,step:1,wrong:{'75':'mw-balance-weighs'},
      why:'A balance compares masses, so it works the same everywhere. The melon has a mass of 3 kg on Jupiter and on Earth.'},
    {type:'num',c:'mw-weight',uses:['weight','gravity'],q:'A robot has a mass of 10 kg. The Moon pulls about 1.6 N on each kilogram. What is the robot’s weight on the Moon?',
      a:16,unit:'N',min:0,max:120,step:1,wrong:{'10':'mw-copy-number','100':'mw-weight-same'},
      why:'Weight = mass × the pull on each kilogram. On the Moon that is 10 × 1.6 = 16 N.'},
    {c:'mw-weight',uses:['weight','gravity'],q:'A 2 kg tool box goes from Earth to Jupiter. Earth pulls 10 N on each kg and Jupiter pulls 25 N. What happens to its weight?',
      opts:['It rises from about 20 N to about 50 N',{t:'It stays at about 20 N, just as it was on Earth',m:'mw-weight-same'},{t:'It rises from about 2 N to about 5 N',m:'mw-copy-number'}],a:0,
      why:'Weight = mass × pull. On Earth 2 × 10 = 20 N. On Jupiter 2 × 25 = 50 N.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {type:'num',c:'sp-speed',uses:['speed','distance'],q:'A scooter rider keeps a steady speed of 5 metres every second. How many metres does she cover in 8 seconds?',
      a:40,unit:'metres',min:0,max:60,step:1,wrong:{'13':'sp-add-not-multiply'},
      why:'She goes 5 metres, then 5 more, eight times: 5 × 8 = 40 metres. Adding the two numbers (5 + 8 = 13) is a slip. Distance = speed × time.'},
    {c:'dt-gradient',uses:['graph','stationary'],q:'On a distance-time graph, a cyclist’s line is completely flat for 10 seconds. What is the cyclist doing?',
      opts:[{t:'Riding very slowly, but still moving',m:'dt-flat-slow'},{t:'Riding on flat ground, with no hills',m:'dt-picture'},'Standing still: she is stationary'],a:2,
      why:'A flat line means the distance does not change, so she is stationary. Even a slow cyclist makes the line climb a little. And a graph is not a picture of the road.'},
    {c:'ac-decel',uses:['deceleration'],q:'A van brakes. Its speed drops steadily from 20 m/s to 0 m/s in 4 seconds. What is true?',
      opts:[{t:'It has no acceleration, as it only slows down',m:'ac-speedup-only'},'It loses 5 m/s every second: a deceleration of 5 m/s²',{t:'Its acceleration is 20 m/s², the speed it started with',m:'ac-first-sec'}],a:1,
      why:'Slowing down is a change of speed too. The van loses 20 m/s in 4 seconds: 20 ÷ 4 = 5 m/s every second. The acceleration number is not the speed itself.'},
    {type:'num',c:'fo-balanced',uses:['balanced','force','newton'],q:'A picture hangs still from a nail on a string. The Earth pulls the picture down with 15 N. How hard does the string pull it up, in newtons?',
      a:15,unit:'N',min:0,max:40,step:1,wrong:{'0':'fo-stopped-no-force'},
      why:'The picture stays still, so the two forces are balanced. The string pulls up with exactly 15 N, as hard as the Earth pulls down. A still thing still has forces on it.'}
  ],

  gadget:{id:'scales',name:'Balance Scales',line:'Back home, Khala Zara hangs a little pair of scales on the wall. “It compares masses: bricks on one pan, the thing on the other. It says the same on the Moon. For weight, use my spring balance. And Mr Gurgle, you are not a brick.”'},

  /* the cliffhanger: leads into chapter 6 (the crate falls into the rain-water tank and floats) */
  next:{
    beats:[
      {who:'zara',face:'happy',holds:{zara:'mug'},say:'Good work, detectives. Case notes: mass 6 kg, weight 60 N. The crate must not sit on a hot platform all week. We will carry it to the shady riverbank behind the station. Walk slowly, and nobody goes near the water’s edge.',scene:'river'},
      {who:'narrator',say:'Sami set the crate on the old wooden boat by the bank, where the shade was. Then Biscuit jumped on top, to see what the fuss was about. The crate wobbled. And wobbled. And…'},
      {who:'narrator',say:'SPLASH! The crate tipped off the boat and Biscuit leaped away, landing on her paws. (Cats do that.) The crate bobbed on the river, with half of it under the surface.'},
      {who:'sami',face:'wow',say:'It weighs 60 newtons and it FLOATS?! But heavy things sink!'}
    ],
    teaser:'Next: the crate goes for a swim in the river…'
  }
});
})();
