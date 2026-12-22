/* Physics Lab: World 6 "Space", chapter 6 of 7, "Lights from Long Ago" (stars are far-away suns, the light-year, looking back in time,
   and the life of a star from a nebula to a white dwarf or a supernova).
   Serial: "The Case of the Wandering Light" (the serial name lives in the engine, so no `serial` field). Room 6.2.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'light-year',w:'light-year',say:'LITE-yeer',room:'6.2',
  mean:'A unit of DISTANCE: how far light travels in one year, about 9.5 million million km. It is not a time, even though it has “year” in it.',
  ex:'The nearest star after the Sun is 4.2 light-years away, so its light needs 4.2 years to reach us.',
  root:'“Light” and “year” put together: the distance that light goes in a year. It works like “the shop is ten minutes away”, which also tells a distance by using a time.',
  ur:'نوری سال (روشنی ایک سال میں جتنا فاصلہ طے کرتی ہے)',
  formal:'A light-year is the distance travelled by light in a vacuum in one year: about 9.5 × 10¹² km (9.5 million million km). It is a unit of distance, not of time. Light travels at about 300 000 km every second and a year has about 31.5 million seconds, so distance = speed × time gives about 9.5 million million km. Because light takes time to travel, we see a distant star as it was when its light left it: a star 100 light-years away is seen as it was 100 years ago. The nearest star after the Sun, Proxima Centauri, is about 4.2 light-years away.'});
PL.word({id:'nebula',w:'nebula',say:'NEB-yoo-luh',room:'6.2',
  mean:'A huge cloud of gas and dust in space. A star is born when gravity pulls part of a nebula together.',
  ex:'Baby stars are born inside a nebula, like chicks hatching in a nest.',
  root:'From a Latin word that means “cloud” or “mist”. More than one are called nebulae (NEB-yoo-lee).',
  ur:'سحابیہ (خلا میں گیس اور گرد کا بڑا بادل)',
  formal:'A nebula is a vast cloud of gas (mostly hydrogen) and dust in space. Stars form inside nebulae: gravity pulls the gas and dust together, so it becomes denser and hotter until nuclear fusion starts in the middle and a star is born. Some nebulae are also made of material thrown off by dying stars.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'st-lightyear',name:'Light-years: a distance, and light from the past',world:'space',room:'6.2',
  sum:'A light-year is a DISTANCE: how far light travels in one year, about 9.5 million million km (light goes 300 000 km every second). Moonlight takes about 1.3 seconds to reach us and sunlight about 8 minutes, but light from the nearest other star, Proxima Centauri, needs 4.2 years, so it is 4.2 light-years away. Starlight is old light: we see a star as it WAS when its light left. In the toy, a star 100 light-years away sent light that was 100 years old. Stars look like tiny dots because they are so far away, not because they are small.',
  dinner:'Someone says “the shop is ten minutes away”. Is that a time or a distance? Now a star is 100 light-years away. What does “light-year” measure, and how old is the light we see from that star? (A distance. The light is about 100 years old, so we see the star as it was 100 years ago.)',
  home:'Tell a distance using time. Time how long it takes to walk to the end of your street, and say “it is a three-minute walk”. A light-year does the same job, but it uses the fastest thing there is. Tonight, with a grown-up, look at the stars: most of those you can see are hundreds of light-years away, so their light left a very long time ago.'});
NEXT.concept({id:'st-life',name:'The life of a star: from a nebula to a white dwarf or a supernova',world:'space',room:'6.2',
  sum:'A star is born in a nebula, a cloud of gas and dust that gravity pulls together. It shines steadily by fusion for most of its life. A star like the Sun then swells into a red giant and ends as a small white dwarf. A star much bigger than the Sun ends in a huge explosion, a supernova, and leaves a tiny heavy core (a neutron star or a black hole). Big stars live a much shorter time: in the toy, about 20 million years for a star with 10 times the Sun’s mass, against about 10 billion for a Sun-like star. The Sun is about 4.6 billion years old, with about 5 billion to go. The toy lists only simple stages.',
  dinner:'Which uses up its fuel first: a star like the Sun, or a star ten times heavier? And what will happen to our Sun at the end? (The heavier star runs out far sooner: about 20 million years against about 10 billion. The Sun will swell into a red giant, then shrink to a white dwarf. It will not explode.)',
  home:'With a grown-up, fill a big bucket and a small cup with water. Empty the cup with a tiny spoon, and the bucket by scooping with a big jug. Which one is empty first? The bucket holds more, but fast scooping can still win. A big star is like that: more fuel, used up much faster.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'st-time-unit',c:'st-lightyear',
  kid:'Lots of people think a light-year is an amount of time, because it has the word “year” in it. But a light-year is a DISTANCE: how far light travels in one year, about 9.5 million million km. In the toy, the light needed 4.2 years to cross 4.2 light-years.',
  parent:'Your child may think a light-year is a length of time (or a star’s age), because of the word “year”. It is a distance.',
  talk:'Ask: “If the shop is ten minutes away by rickshaw, did I just say a time or a distance? How could “light-year” work the same way?”'});
NEXT.misc({id:'st-speed-unit',c:'st-lightyear',
  kid:'Lots of people think a light-year is how fast light goes. But the speed of light is about 300 000 km every second. A light-year is how FAR light goes in a whole year, so it is a distance.',
  parent:'Your child may mix up the speed of light with the light-year, which is a distance.',
  talk:'Ask: “A car goes 60 km every hour. How far does it go in 2 hours? So how far does light go in a whole year?”'});
NEXT.misc({id:'st-now',c:'st-lightyear',
  kid:'Lots of people think we see a star exactly as it is tonight, because light is so fast. But light still takes time to travel. The light from a star 100 light-years away left it 100 years ago, so we see the star as it WAS.',
  parent:'Your child may think light arrives at once, so we see stars as they are right now. Starlight is old light.',
  talk:'Ask: “Sunlight takes about 8 minutes to reach us. So how old is the light we see from the Sun? What about a star much farther away?”'});
NEXT.misc({id:'st-close',c:'st-lightyear',
  kid:'Lots of people think stars are small lamps not very far away. But every star is a huge sun. It only looks like a tiny dot because it is so far away. Moonlight needs about 1.3 seconds to reach us, but light from the nearest other star needs 4.2 years.',
  parent:'Your child may think stars are small and quite close, like lamps on a high ceiling.',
  talk:'Ask: “A car’s headlights look big when it is close and like tiny dots far down the road. What does that tell us about stars?”'});
NEXT.misc({id:'st-forever',c:'st-life',
  kid:'Lots of people think stars last for ever and never change. But a star is born, shines for a very long time, and then its fuel runs out and it changes. Our Sun is about 4.6 billion years old and has about 5 billion more to go.',
  parent:'Your child may think stars never change or end.',
  talk:'Ask: “A candle lasts an hour and a big lamp lasts for years, but does anything shine for ever? What happens when the fuel is gone?”'});
NEXT.misc({id:'st-sun-explode',c:'st-life',
  kid:'Lots of people think the Sun will end in a giant explosion or become a black hole. But the Sun is too small for that. In about 5 billion years it will swell into a red giant and then shrink to a small white dwarf. Only much bigger stars end in a supernova.',
  parent:'Your child may think every star, including the Sun, ends in a huge explosion.',
  talk:'Ask: “What will happen to the Sun at the end of its life? Why is a star ten times heavier different?”'});
NEXT.misc({id:'st-big-long',c:'st-life',
  kid:'Lots of people think a bigger star lives longer because it has more fuel. But big stars use their fuel much faster. In the toy, a star with 10 times the Sun’s mass lasts about 20 million years, while a Sun-like star lasts about 10 billion years.',
  parent:'Your child may think a bigger star lives longer. In fact bigger stars use their fuel faster and live a much shorter time.',
  talk:'Ask: “A big truck has a bigger fuel tank than a scooter. Does that mean it can drive for more hours? What if it drinks fuel much faster?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   FAR-AWAY LIGHT: four stars at 4.2, 10, 100 and 1000 light-years (the first is Proxima Centauri). SEND THE LIGHT: a star flashes and a
   pulse of light crosses a ruler to Sami on the roof. The ruler has ticks: 1 light-year each for 4.2 and 10, 10 each for 100, 100 each for 1000.
   The "light's age" counts up from 0 to the distance in years: it ends at 4.2, 10, 100 and 1000 years. The pulse always takes about 5.5 seconds
   on screen, so the toy hurries the years along (said in the story). Light goes 300 000 km every second and a year has about 31.5 million seconds,
   so 1 light-year is about 9.5 million million km ("Show the idea" prints this).
   LIFE OF A STAR: a Sun-like star (nebula, star, red giant, white dwarf) with a steady time of about 10 billion years, and a big star with
   10 times the Sun's mass (nebula, star, supernova, neutron star or black hole) with a steady time of about 20 million years: 500 times shorter.
   The screen time of each stage is squeezed (the story says so); "Show the idea" draws the two steady times to the same scale
   (the big star's bar is a tiny sliver). The Sun is about 4.6 billion years old, so the Sun-like star shows an "Our Sun" tag on its steady stage. */

/* tiny pictures for the prediction buttons: a clock for an hour, calendars for years */
function whenIcon(kind,label,col){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',cal=function(x,y,n){
    return '<rect x="'+x+'" y="'+y+'" width="44" height="46" rx="6" fill="#fff6dc" stroke="#b89868" stroke-width="3"/><rect x="'+x+'" y="'+y+'" width="44" height="14" rx="6" fill="#e2574c"/><rect x="'+x+'" y="'+(y+8)+'" width="44" height="6" fill="#e2574c"/><path d="M'+(x+12)+' '+(y-4)+' V'+(y+6)+' M'+(x+32)+' '+(y-4)+' V'+(y+6)+'" stroke="#6b7480" stroke-width="4" stroke-linecap="round"/><text x="'+(x+22)+'" y="'+(y+39)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#17395c" font-family="Quicksand, sans-serif">'+n+'</text>';
  };
  if(kind==='hour'){
    s+='<rect x="42" y="4" width="16" height="9" rx="3" fill="#6b7480"/><circle cx="50" cy="42" r="30" fill="#fff6dc" stroke="#6b7480" stroke-width="5"/><path d="M50 42 L50 20 M50 42 L65 50" stroke="#17395c" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="42" r="4" fill="#17395c"/>';
  }else if(kind==='years'){
    s+=cal(28,18,'4');
  }else{
    s+=cal(10,26,'')+cal(24,20,'')+cal(38,14,'400');
  }
  s+='<rect x="6" y="78" width="88" height="20" rx="10" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="93" text-anchor="middle" font-size="15" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'space-stars',title:'Lights from Long Ago',world:'space',guest:'yusuf',scene:'river',room:'6.2',sky:'night',
  concepts:['st-lightyear','st-life'],
  words:['light-year','nebula'],

  /* 1. the story hook: continues from "Because they are very, very far away. How far? That is the next question." */
  hook:[
    {who:'narrator',say:'More stars came out, and then more. The lanterns on the little boat still glowed, so only the brightest stars showed. Biscuit stood on her hind legs on the bank and tried to pat one. She missed. The star did not mind.'},
    {who:'narrator',say:'Mr Gurgle watched her from the boat. “Hroo.” (Translation: “It is not a firefly, madam.”)'},
    {who:'yusuf',face:'happy',say:'Hello again! I came over from the astronomy club with my star chart. A star is a long way off. But how long is long? Let us find out!'},
    {who:'sami',face:'think',say:'Khala, you said “how far” is the next question. So how far IS a star? As far as the airport? As far as Lahore?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Let us climb a ladder of distances. The Moon is about 384 000 km away. Light is the fastest thing there is: 300 000 km every second. So moonlight reaches us in about 1.3 seconds.'},
    {who:'noor',face:'smug',say:'Easy. The Sun is about 150 million km away, so its light takes about 8 minutes. Khala, may I do the next rung too? I have read three books about ladders.'},
    {who:'zara',face:'cheer',say:'Next rung: the nearest star after the Sun. Its light also runs at 300 000 km every second. How long does it need to reach us?'},
    {who:'sami',face:'wow',say:'An hour? A day? A week? My clockwork rickshaw could go that far by tomorrow, if somebody winds it up!'},
    {who:'biscuit',face:'think',say:'Mrrow! (Translation: “Stars are not far. I will fetch one. Open the door.”)'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Moonlight takes about <b>1.3 seconds</b> to reach us. Sunlight takes about <b>8 minutes</b>. How long does light need to reach us from the NEAREST other star?',
    c:'st-lightyear',truth:'years',
    opts:[
      {k:'hour',label:'About 1 hour',icon:whenIcon('hour','1 hour','#a02a1c'),m:'st-close'},
      {k:'years',label:'About 4 years',icon:whenIcon('years','4 years','#2e6b2e')},
      {k:'cent',label:'About 400 years',icon:whenIcon('cent','400 years','#7a4a12')}
    ]
  },
  toyTip:'Press SEND THE LIGHT and watch the light’s age. The toy counts distance in light-years: one light-year is how far light goes in one year. Try the other stars. Then press the star-life button. The toy squeezes time so you can watch.',

  /* 3. the toy: the star map. Two scenes, one GO button:
       far-away light (default): a star flashes, a pulse of light crosses a ruler to Sami; the light's age counts up to the distance in years;
       life of a star: four panels light up one by one for a Sun-like star or a big star. */
  toy:function(api){
    var st=api.state,goBtn,modeBtn;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',NIGHT='rgba(22,32,78,.92)',GOLD='#ffd75e',BROWN='#7a4a12',PALE='#cfe0ff';
    var DIST=[4.2,10,100,1000],TICK=[1,1,10,100],LEAD=.6,DUR=5.5;
    var SX=58,SY=122,AX=98,AY=128,BX=446,BY=226;
    var DX=BX-AX,DY=BY-AY,LEN=Math.sqrt(DX*DX+DY*DY),NX=DY/LEN,NY=-DX/LEN;
    var PX0=18,PW=112,PG=12,PY=44,PH=130;
    var STG=[
      [{nm:'nebula',d:'Gas and dust, pulled together by gravity'},{nm:'star',d:'A steady star: fusion makes its energy'},{nm:'red giant',d:'The star swells up and turns red'},{nm:'white dwarf',d:'A small, hot core that slowly cools'}],
      [{nm:'nebula',d:'Gas and dust, pulled together by gravity'},{nm:'star',d:'A big, hot, bright star: it uses fuel fast'},{nm:'supernova',d:'The star blows up in a huge explosion'},{nm:'neutron star',d:'A tiny heavy core is left (or a black hole)'}]
    ];
    var FIN=['A Sun-like star ends as a white dwarf','A big star ends in a supernova'];
    var LIFE=['about 10 billion years','about 20 million years'];
    var TT=[[1.2,3.4,1.3,1.5],[1.2,.9,1.1,1.5]];            /* screen seconds for each stage: the toy squeezes time */
    var BGS=[],sd=7,q;
    function rnd(){sd=(sd*9301+49297)%233280;return sd/233280;}
    for(q=0;q<54;q++)BGS.push({x:rnd()*520,y:rnd()*340,r:.8+rnd()*1.2,p:rnd()*6.28});
    ['happy','wow','cheer'].forEach(function(f){ART.charSprite('sami',f,'');});
    ['happy','cheer','wow'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    function grp(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
    function D(){return DIST[st.di-1];}
    function dtxt(){var d=D();return d<10?String(d):grp(d);}
    function ageTxt(x){var d=D();return d<10?(Math.round(x*10)/10).toFixed(1):grp(Math.round(x));}
    function stageStart(s,k){var a=0,j;for(j=0;j<k;j++)a+=TT[s][j];return a;}
    function lifeTotal(s){return stageStart(s,4);}
    function stageIdx(t,s){var a=0,k;for(k=0;k<4;k++){a+=TT[s][k];if(t<a)return k;}return 4;}
    function farF(){var p=st.f.ph;return p==='idle'?0:(p==='done'?1:clamp((st.f.t-LEAD)/DUR,0,1));}

    st.mode='far';st.di=1;st.si=1;st.show=false;st.clock=0;st.cel=0;st.nFar=0;st.nLife=0;st.tk=0;
    st.f={ph:'idle',t:0};st.l={ph:'idle',t:0,sg:-1};
    function resetF(){st.f={ph:'idle',t:0};st.tk=0;}
    function resetL(){st.l={ph:'idle',t:0,sg:-1};}
    function setMode(m){
      st.mode=m;if(m==='far')resetF();else resetL();
      if(goBtn)goBtn.innerHTML=m==='far'?'✨ SEND THE LIGHT':'▶ START ITS LIFE';
      if(modeBtn)modeBtn.innerHTML=m==='far'?'⭐ Life of a star':'🔭 Far-away light';
    }
    api.cleanup=function(){resetF();resetL();};

    function go(){
      if(st.mode==='far'){st.f={ph:'run',t:0};st.tk=0;SFX.whoosh();}
      else{st.l={ph:'run',t:0,sg:-1};SFX.swish();}
    }
    function maybeRan(){
      if((st.nFar>0&&st.nLife>0)||st.nFar+st.nLife>=3)api.ran({far:st.nFar,life:st.nLife,di:st.di,si:st.si});
    }
    /* what Zara says when a run is over, always with the numbers the toy just showed */
    function finishFar(){
      var m=['The light left this star <b>4.2 years</b> ago. A star <b>4.2 light-years</b> away sends light that is 4.2 years old.',
        '<b>10 light-years</b>: the light is 10 years old. It left before Sami was born! Try a farther star.',
        '<b>100 light-years</b>: the light left 100 years ago, before your grandparents were born!',
        '<b>1000 light-years</b>: the light left 1000 years ago, long before cars, phones or electric lights!'][st.di-1];
      st.f.ph='done';st.nFar++;st.cel=2;SFX.ding();
      if(st.nFar===1&&st.nLife===0)m+=' Now press the star-life button.';
      api.say(m,'zara');
      maybeRan();
    }
    function finishLife(){
      var m=st.si===1?'A Sun-like star: nebula, steady star, red giant, white dwarf. Its steady time is about <b>10 billion years</b>. Now try the big star!'
        :'A big star, with 10 times the Sun’s mass: steady for only about <b>20 million years</b>, about 500 times shorter. Then a supernova!';
      st.l.ph='done';st.nLife++;st.cel=2;SFX.ding();
      api.say(m,'zara');
      maybeRan();
    }
    function lifeSound(k){
      if(k===0)SFX.pop();else if(k===1)SFX.sparkle();else if(k===2){if(st.si===1)SFX.swish();else SFX.thud();}else SFX.tap();
    }

    api.stepper('Star: 4.2, 10, 100, 1000',1,4,1,function(v){st.di=v;setMode('far');SFX.pop();});
    api.stepper('Star size: Sun or big',1,2,1,function(v){st.si=v;setMode('life');SFX.pop();});
    goBtn=api.button('✨ SEND THE LIGHT',go,'go big');
    modeBtn=api.button('⭐ Life of a star',function(){setMode(st.mode==='far'?'life':'far');SFX.pop();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    setMode('far');

    api.onTick(function(dt){
      var f=st.f,l=st.l,n,k;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(f.ph==='run'){
        f.t+=dt;
        n=Math.floor(farF()*D()/TICK[st.di-1]+1e-9);
        if(n>st.tk){st.tk=n;SFX.tap();}
        if(f.t>=LEAD+DUR)finishFar();
      }
      if(l.ph==='run'){
        l.t+=dt;
        k=Math.min(stageIdx(l.t,st.si-1),3);
        if(k!==l.sg){l.sg=k;lifeSound(k);}
        if(l.t>=lifeTotal(st.si-1)+.3)finishLife();
      }
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return x0+w;
    }
    function glow(x,y,r,rgb,a){
      var g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    }
    function rays(cx,cy,r0,r1,col,n){
      var j,a,r;
      for(j=0;j<n;j++){a=j*6.2832/n+st.clock*.4;r=j%2?r1-5:r1;line2(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0,cx+Math.cos(a)*r,cy+Math.sin(a)*r,col,3);}
    }
    function drawSky(full){
      var g=ctx.createLinearGradient(0,0,0,340),k,s,a;
      g.addColorStop(0,'#0a1230');g.addColorStop(1,'#2b3a78');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      for(k=0;k<BGS.length;k++){
        s=BGS[k];if(!full&&s.y>246)continue;
        a=.45+.4*Math.sin(st.clock*1.6+s.p);
        circ(s.x,s.y,s.r,'rgba(255,255,255,'+a.toFixed(2)+')');
      }
    }

    /* ---------- scene 1: far-away light ---------- */
    function pp(f){return {x:AX+DX*f,y:AY+DY*f};}
    function drawRoof(){
      /* the riverbank at night: dark grass, the river, and a little boat */
      ctx.fillStyle='#24452f';ctx.fillRect(0,250,520,90);
      ctx.fillStyle='#1d3a26';ctx.fillRect(0,250,520,6);
      ctx.fillStyle='#1b2a5a';ctx.fillRect(0,300,520,40);
      rr2(20,286,70,14,6);ctx.fillStyle='#3a2a1d';ctx.fill();
    }
    function drawStar(){
      var f=st.f,fl;
      glow(SX,SY,52,'255,214,120',.55);
      rays(SX,SY,22,34,'rgba(255,230,150,.85)',10);
      circ(SX,SY,17,'#fff3b0','#ffc94a',3);
      if(f.ph==='run'&&f.t<LEAD){fl=f.t/LEAD;circ(SX,SY,20+fl*70,null,'rgba(255,240,170,'+(1-fl).toFixed(2)+')',4);}
    }
    function drawRuler(){
      var d=D(),f=farF(),tk=TICK[st.di-1],N=Math.floor(d/tk+1e-9),k,fk,p,pass,lx;
      line2(AX,AY,BX,BY,'rgba(150,175,235,.5)',4);
      if(f>0)line2(AX,AY,AX+DX*f,AY+DY*f,'rgba(255,230,140,.95)',5);
      for(k=1;k<=N;k++){
        fk=k*tk/d;p=pp(fk);pass=st.f.ph!=='idle'&&f>=fk-1e-6;
        line2(p.x-NX*7,p.y-NY*7,p.x+NX*7,p.y+NY*7,pass?GOLD:PALE,3);
        if(st.di===1||k%2===0){
          lx=p.x+NX*21-((k===N&&st.di>1)?(st.di===4?34:18):0);
          txt(grp(k*tk),lx,p.y+NY*21+6,17,pass?GOLD:PALE,'center');
        }
      }
      chip('each tick = '+tk+(tk===1?' light-year':' light-years'),232,238,'center','rgba(22,32,78,.85)',PALE,17);
    }
    function drawPulse(){
      var ph=st.f.ph,f=farF(),j,q2,p,r;
      if(ph==='idle')return;
      if(ph==='run'){
        for(j=8;j>=1;j--){q2=pp(Math.max(0,f-j*.02));circ(q2.x,q2.y,Math.max(1.5,6-j*.55),'rgba(255,236,150,'+(.55-j*.055).toFixed(2)+')');}
      }
      p=pp(f);
      glow(p.x,p.y,24,'255,230,120',.8);
      circ(p.x,p.y,7,'#fff6c8','#ffd75e',2);
      if(ph==='done'){r=10+((st.clock*1.2)%1)*18;circ(p.x,p.y,r,null,'rgba(255,230,140,'+(1-(r-10)/18).toFixed(2)+')',3);}
    }
    function drawFarScene(bob){
      var ph=st.f.ph,s,cap,y;
      drawSky(false);
      drawRoof();
      drawRuler();
      drawStar();
      drawPulse();
      s=spr('sami',ph==='done'?'cheer':(ph==='run'?'wow':'happy'));
      if(s)ctx.drawImage(s,444,204-bob,62,103);
      chip('Distance: '+dtxt()+' light-years',6,28,'left',CREAM,INK,19);
      chip('Light’s age: '+ageTxt(farF()*D())+' years',514,62,'right',CREAM,INK,19);
      if(st.show){
        chip('Light: 300 000 km every second',6,274,'left',CREAM,INK,17);
        chip('1 light-year = 9.5 million million km',6,300,'left',CREAM,INK,17);
      }
      cap=ph==='run'?'The light is on its way...':(ph==='done'?'You see it as it was '+dtxt()+' years ago':(st.nFar?'Try another star, or press SEND again':'Press SEND THE LIGHT'));
      chip(cap,6,326,'left','rgba(255,236,196,.97)',BROWN,18);
    }

    /* ---------- scene 2: the life of a star ---------- */
    function pic(k,cx,cy,u,si){
      var tm=st.clock,j,a,R,ri;
      if(k===0){
        R=1-.3*u;
        [[-13,-6,22,'216,106,168'],[11,-12,20,'138,106,216'],[14,9,21,'90,138,224'],[-9,13,19,'224,138,106'],[0,0,18,'192,106,208']].forEach(function(b,i){
          glow(cx+(b[0]+Math.sin(tm*.8+i)*2)*R,cy+(b[1]+Math.cos(tm*.7+i)*2)*R,b[2]*R*1.9,b[3],.85);
        });
        for(j=0;j<12;j++){a=j*1.9+tm*.3;ri=(8+((j*7)%22))*R;circ(cx+Math.cos(a)*ri,cy+Math.sin(a)*ri*.8,1.8,'rgba(255,255,255,.85)');}
        glow(cx,cy,8+14*u,'255,240,200',.2+.6*u);
      }else if(k===1){
        if(si===0){glow(cx,cy,36,'255,200,80',.6);rays(cx,cy,19,28,'#ffd75e',8);circ(cx,cy,15,'#ffe27a','#ffb02e',2);}
        else{glow(cx,cy,42,'120,170,255',.7);rays(cx,cy,26,36,'#bcd8ff',10);circ(cx,cy,22,'#e4f0ff','#8fc2ff',2);}
      }else if(k===2){
        if(si===0){
          glow(cx,cy,44,'255,110,70',.6);
          circ(cx,cy,28*(.55+.45*u),'#e8573c','#a8321f',2);
          circ(cx-8,cy-8,7,'rgba(255,200,160,.6)');
        }else{
          R=24+10*u+(u<1?4*Math.sin(tm*14):0);
          glow(cx,cy,46,'255,170,60',.6);
          ctx.beginPath();
          for(j=0;j<24;j++){a=j*Math.PI/12;ri=j%2?R*.45:R;ctx.lineTo(cx+Math.cos(a)*ri,cy+Math.sin(a)*ri);}
          ctx.closePath();ctx.fillStyle='#fff1a0';ctx.fill();ctx.strokeStyle='#ff9a2e';ctx.lineWidth=3;ctx.stroke();
        }
      }else{
        if(si===0){glow(cx,cy,26,'190,225,255',.8);circ(cx,cy,6,'#ffffff');}
        else{glow(cx,cy,24,'200,230,255',.8);circ(cx,cy,4,'#ffffff');circ(cx,cy,13,null,'rgba(200,230,255,.7)',2);}
      }
    }
    function starSo(fr){return st.si===1?(fr*10).toFixed(1)+' billion years':Math.round(fr*20)+' million years';}
    function drawLifeScene(bob){
      var si=st.si-1,L=st.l,run=L.ph==='run',done=L.ph==='done',t=L.t,over=run&&t>=lifeTotal(si),fin=done||over;
      var cur=(run&&!over)?Math.min(stageIdx(t,si),3):-1,k,px,rev,u,cxx,cap,ys,bx=104,bw=322,s;
      drawSky(true);
      chip('Life of a star',6,28,'left',CREAM,INK,19);
      chip(st.si===1?'Sun-like star':'Big star: 10 × Sun’s mass',514,28,'right',CREAM,INK,19);
      for(k=0;k<4;k++){
        px=PX0+k*(PW+PG);
        rev=fin||(run&&t>=stageStart(si,k));
        u=fin?1:(run?clamp((t-stageStart(si,k))/TT[si][k],0,1):0);
        rr2(px,PY,PW,PH,10);ctx.fillStyle=rev?NIGHT:'rgba(22,32,78,.5)';ctx.fill();
        ctx.strokeStyle=k===cur?GOLD:(rev?'rgba(170,195,255,.75)':'rgba(170,195,255,.4)');
        ctx.lineWidth=k===cur?4:2;ctx.setLineDash(rev?[]:[6,5]);ctx.stroke();ctx.setLineDash([]);
        if(rev){
          ctx.save();rr2(px,PY,PW,PH,10);ctx.clip();
          pic(k,px+PW/2,PY+48,u,si);
          ctx.restore();
          txt(STG[si][k].nm,px+PW/2,PY+PH-9,17,'#eef3ff','center');
        }else txt('?',px+PW/2,PY+66,30,'rgba(200,215,255,.55)','center');
        if(k<3){
          cxx=px+PW+PG/2;
          ctx.fillStyle=(fin||(run&&t>=stageStart(si,k+1)))?GOLD:'rgba(200,215,255,.55)';
          ctx.beginPath();ctx.moveTo(cxx-4,PY+PH/2-7);ctx.lineTo(cxx+5,PY+PH/2);ctx.lineTo(cxx-4,PY+PH/2+7);ctx.closePath();ctx.fill();
        }
      }
      if(si===0&&(fin||(run&&t>=stageStart(0,1))))chip('Our Sun',PX0+(PW+PG)+PW/2,PY+PH-36,'center',GOLD,BROWN,17);
      cap=(run&&!over)?STG[si][cur].d:(fin?FIN[si]:'Press START ITS LIFE');
      chip(cap,260,210,'center','rgba(255,236,196,.97)',BROWN,18);
      ys=(run&&cur===1)?'As a star so far: '+starSo((t-stageStart(si,1))/TT[si][1]):'Star stage: '+LIFE[si];
      chip(ys,6,246,'left',CREAM,INK,18);
      if(st.show){
        txt('Sun-like',16,282,17,PALE,'left');
        rr2(bx,266,bw,20,6);ctx.fillStyle=GOLD;ctx.fill();
        if(si===0){ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.stroke();}
        txt('10 billion years',bx+bw/2,282,17,BROWN,'center');
        txt('Big star',16,312,17,PALE,'left');
        rr2(bx,296,2,20,1);ctx.fillStyle='#8fc2ff';ctx.fill();
        if(si===1){ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.stroke();}
        txt('20 million years: a tiny sliver!',bx+14,312,17,'#bcd8ff','left');
      }
      s=spr('biscuit',fin?'cheer':(run?'wow':'happy'));
      if(s)ctx.drawImage(s,462,286-bob,50,50);
    }

    api.onDraw(function(){
      var bob=st.cel>0?Math.abs(Math.sin(st.cel*8))*6:0;
      if(st.mode==='far')drawFarScene(bob);else drawLifeScene(bob);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head=p==='years'?'You guessed <b>about 4 years</b>. Right!':(p==='hour'?'You guessed <b>about 1 hour</b>. Not this time!':'You guessed <b>about 400 years</b>. Not this time!');
      return head+' Light from the nearest other star, Proxima Centauri, needs <b>4.2 years</b>. In the toy, the light’s age counted up to 4.2. (The toy hurries the years along.)';}},
    {who:'zara',face:'cheer',say:'Light is the fastest thing there is, and it STILL needs 4.2 years! So scientists measure star distances in {{light-year|light-years}}. One light-year is the distance that light travels in one year.'},
    {who:'noor',face:'smug',say:'It sounds like a time, but it is a DISTANCE. It is like saying “the shop is ten minutes away”. {{speed}} × {{time}} = {{distance}}: light goes 300 000 km every second, so in one year about 9.5 million million km.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Now look at the toy’s clock. At 10 light-years the light is 10 years old. At 100 it is 100 years old, and at 1000 it is 1000. So you see a far star as it WAS when its light set off. Looking far away is looking back in time.'},
    {who:'sami',face:'worry',say:'Khala! If a star 1000 light-years away blew up tonight, nobody on Earth would see it for 1000 years?'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Yes: the news is still on its way. (Stars last millions of years or more, so nearly all are still there.) But stars do change. A star is born in a {{nebula}}, a cloud of gas and dust, pulled together by {{gravity}} until {{fusion}} starts.'},
    {who:'yusuf',face:'wow',say:'At the club we say a telescope is a time machine. The light you see tonight left the star long ago. You are looking at the past!'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Our Sun is about 4.6 billion years old, with about 5 billion to go. (A billion is a thousand million.) Then it will swell into a red giant and shrink to a small white dwarf. It will not explode, Sami.'},
    {who:'noor',face:'smug',say:'A star with 10 times the Sun’s {{mass}} uses fuel much faster: about 20 million years in the toy, against about 10 billion. It ends in a supernova, a huge explosion. The toy squeezes time and lists only simple stages.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why do stars look like tiny dots, if they are huge suns?',a:'Because they are very, very far away. Sunlight needs only about 8 minutes to reach us, so the Sun looks big and bright. Light from the nearest other star needs 4.2 years, which is more than 250 000 times longer. Even the Sun would look like a tiny dot from there.'},
    {q:'Why do stars twinkle, if they shine steadily?',a:'The star is not blinking. Its light comes down through Earth’s air, which is full of warm and cool bumpy layers that keep moving. They wobble the light a little, so the star seems to twinkle. From space, stars do not twinkle at all.'},
    {q:'How do scientists know a star’s whole life, if it takes billions of years?',a:'Nobody watches one star for billions of years. Instead, telescopes look at many stars at once, young and old. It is like a garden with seedlings, young plants and old trees. Scientists see baby stars in nebulae, steady stars, red giants and white dwarfs, and put them in order. After a supernova they find a tiny heavy core, a neutron star, or a black hole.'},
    {q:'A big star has more fuel. So why does it live a shorter time?',a:'It has more fuel, but it uses it up far faster. A big star squeezes its middle much harder, so the middle gets hotter and fusion runs much faster. A big truck has a bigger fuel tank than a scooter. But if it drinks fuel much faster, it can still run out first.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'st-lightyear',uses:['light-year'],q:'A light-year is a unit of ___.',
      bank:['distance',{t:'time',m:'st-time-unit'},{t:'speed',m:'st-speed-unit'},'brightness'],a:'distance',
      why:'A light-year is how far light travels in one year, so it measures distance. It is not a time, even though it has “year” in it. And it is not a speed: the speed of light is about 300 000 km every second.'},
    {type:'teach',c:'st-lightyear',q:'(Biscuit stares at a star that is 50 light-years away. “Mrrow? When did the light I see leave that star?”) What do you teach her?',
      opts:[{t:'Tonight, because light is much too fast to wait',m:'st-now'},'About 50 years ago: the trip took that long',{t:'When the star was born: 50 years is its age',m:'st-time-unit'}],a:1,
      why:'Light needs about 50 years to cross 50 light-years, so the light we see left about 50 years ago. We see the star as it WAS, not as it is tonight. A light-year is a distance, not the star’s age.'},
    {type:'num',c:'st-lightyear',uses:['light-year'],q:'The light we see from a far star left it 30 years ago. How many light-years away is that star? Dial the number.',
      a:30,unit:'light-years',min:0,max:40,step:5,
      why:'Light that has travelled for 30 years has gone 30 light-years, so the star is 30 light-years away. The number of light-years matches the age of the light in years.'},
    {c:'st-life',q:'Two stars are born together. One is like the Sun. The other is a giant, 10 times as heavy. Which one runs out of fuel first?',
      opts:[{t:'The Sun-like star: the giant has more fuel to last',m:'st-big-long'},{t:'Neither: stars never run out of fuel',m:'st-forever'},'The giant: it uses its fuel much faster'],a:2,
      why:'A big star squeezes its middle harder, so its fusion runs much faster. It has more fuel, but it uses it up far sooner. A star with 10 times the Sun’s mass lasts about 20 million years. A Sun-like star lasts about 10 billion.'},
    {type:'order',c:'st-life',uses:['nebula'],q:'Put the life of a star like our Sun in order, from its birth to its end.',
      items:['A nebula: a cloud of gas and dust','A steady star, shining for billions of years','A red giant: swollen, cooler and red','A white dwarf: small, hot and fading'],
      why:'A star starts in a nebula, a cloud of gas and dust that gravity pulls together. Then it shines steadily for billions of years. At the end it swells into a red giant, then shrinks to a small white dwarf. The toy lists only simple stages.'},
    {c:'st-life',q:'Noor asks: “What will happen to our Sun at the end of its life?” Which answer is best?',
      opts:['It will swell, then shrink to a white dwarf',{t:'It will blow up in a giant supernova explosion',m:'st-sun-explode'},{t:'It will keep on shining the same way for ever',m:'st-forever'}],a:0,
      why:'The Sun is too small to explode. In about 5 billion years it will swell into a red giant, then shrink to a small white dwarf. Only much bigger stars end in a supernova. And no star shines for ever: the fuel runs out.'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {type:'num',c:'st-lightyear',q:'One star is 15 light-years away. Another is 60 light-years away. Tonight you see both. How many years older is the far star’s light?',a:45,unit:'years',min:0,max:120,step:5,why:'The near star’s light is 15 years old and the far star’s light is 60 years old. 60 − 15 = 45 years.'},
    {c:'st-lightyear',q:'In a space story, a captain says: “That planet is 5 light-years from our ship.” What has the captain told you?',opts:[{t:'How long any ship would take to get there',m:'st-time-unit'},'How far away the planet is from the ship',{t:'How fast light goes on its way to the planet',m:'st-speed-unit'}],a:1,why:'A light-year is a distance: how far light travels in one year. It does not say how long a ship would take.'},
    {c:'st-life',q:'A star has 10 times the mass of the Sun. What happens to it at the end of its life?',opts:['It explodes in a huge supernova','It shrinks gently to a white dwarf',{t:'It shines the same way for ever',m:'st-forever'}],a:0,why:'A star much bigger than the Sun ends in a supernova. It leaves a tiny heavy core behind.'},
    {c:'st-life',q:'A telescope shows a cloud of gas and dust. Gravity is slowly pulling it together. What may happen there?',opts:[{t:'Nothing, as the sky never changes',m:'st-forever'},'The cloud will blow up as a supernova','New stars may be born in the cloud'],a:2,why:'A cloud like this is a nebula. Gravity pulls it together until fusion starts and a star begins to shine.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {c:'ss-tilt',q:'It is December. Why is it winter where Sami lives?',
      opts:[{t:'The Earth is much farther from the Sun in winter',m:'ss-closer'},{t:'The Sun burns cooler in winter, so it warms us less',m:'ss-hotter-sun'},'Our half of the Earth is leaning away from the Sun'],a:2,
      why:'The tilted axis keeps pointing the same way, so in December our half leans away from the Sun. The Sun is lower and the days are short. The Earth is not much farther away: it is actually closest to the Sun in early January. And the Sun shines almost the same all year.'},
    {c:'pt-solar',q:'Saturn is far from the Sun. How long is a year on Saturn, compared with a year on Earth?',
      opts:[{t:'The same, because every planet takes one year',m:'pt-same-year'},'Much longer: about 29 Earth years',{t:'Shorter, because far planets move faster',m:'pt-far-fast'}],a:1,
      why:'A year is one lap round the Sun. The farther out a planet is, the longer its lap, and the slower it moves. Saturn takes about 29 Earth years, but Earth takes 365 days.'},
    {c:'se-sound',q:'Sami sees a man far across the park hit a drum with a stick. He hears the BOOM a moment after he sees the stick hit. Why?',
      opts:['Sound takes time to travel, and light is much faster',{t:'Sound is instant, so the drum is played after the stick hits',m:'se-instant'},{t:'Sami’s eyes work faster than his ears, that is all'}],a:0,
      why:'The stick hits the drum and makes the sound at the same moment. Light is extremely fast, so it reaches Sami almost at once. Sound takes time to travel: about 330 metres every second.'},
    {c:'ws-spectrum',uses:['radio-wave'],q:'A space probe sends Earth a flash of light and a radio message at the same moment, across empty space. Which arrives first?',
      opts:[{t:'The flash: radio waves travel slower than light',m:'ws-radio-slower'},'Both together: they travel at the same speed there',{t:'The radio message: radio waves are the stronger ones'}],a:1,
      why:'In empty space every wave in the electromagnetic family travels at the same speed: about 300 000 km every second. Radio waves and light differ in wavelength, not in speed.'}
  ],

  gadget:{id:'starmap',name:'Star Map',line:'Back home, Khala Zara pins a dark blue star map on the wall. “Every dot is a sun, and every twinkle is old light that left long ago. So you are reading a very old letter.” Mr Gurgle pecked the map. “Hroo.” (Translation: “Where is the cricket score?”)'},

  /* the cliffhanger: leads into chapter 7 (starts from the cloudy stripe) */
  next:{
    beats:[
      {who:'zara',face:'happy',holds:{zara:'mug'},say:'Enough ladders for one night. Our boat lanterns are too bright. They hide the faint stars. Watch, and give your eyes a few minutes to get used to the dark.'},
      {who:'narrator',say:'The boatman blew out his lanterns. The riverbank fell dark, and hundreds more stars came out, more than anyone could count. Mr Gurgle said nothing, which for him is normal.'},
      {who:'narrator',scene:'park',say:'They walked on to the dark park. There Biscuit’s ears went up. Across the sky, from the trees to the far hills, lay a long, pale, cloudy stripe. It looked like spilled milk.'},
      {who:'sami',face:'wow',say:'Khala... what is that cloudy stripe?'}
    ],
    teaser:'Next: what is that cloudy stripe?'
  }
});
})();
