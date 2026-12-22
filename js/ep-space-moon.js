/* Physics Lab: World 6 chapter 3 of 7, "The Moon’s Faces" (phases: half the Moon is always lit, we see more or less of it;
   eclipses: one shadow falling on another, and why they are rare).
   World 6 "Space", room 6.1. The serial, "The Case of the Wandering Light", is already named in the engine, so there is no `serial` field.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'phase',w:'phase',say:'FAYZ',room:'6.1',mean:'One of the shapes the Moon seems to have, like a thin crescent, a half-moon or a full circle. The Moon is not really changing: we just see more or less of its lit half.',ex:'Tonight the Moon is in its crescent phase.',root:'From the Greek “phasis”, which means how something shows itself to us. The Moon shows a different face every night.',ur:'چاند کی شکل (چاند کا مرحلہ)',formal:'A phase of the Moon is the shape of its sunlit part as we see it from Earth. Half of the Moon is always lit by the Sun, but as the Moon orbits the Earth we see different amounts of that lit half. The cycle of phases (new moon, crescent, first quarter, gibbous, full moon, and back again) takes about 29.5 days. The phases are not caused by the shadow of the Earth.'});
PL.word({id:'eclipse',w:'eclipse',say:'ee-KLIPS',room:'6.1',mean:'When the shadow of one space object falls on another. In a solar eclipse the Moon covers the Sun. In a lunar eclipse the Moon goes into the Earth’s shadow.',ex:'During the eclipse the Moon turned dim and coppery red.',root:'From the Greek “ekleipsis”, which means a failing or a leaving out. The Sun or the Moon seems to fail to show up.',ur:'گرہن',formal:'An eclipse happens when the Sun, the Earth and the Moon line up. In a solar eclipse (at new moon) the Moon passes between the Sun and the Earth, and its shadow falls on a small part of the Earth. In a lunar eclipse (at full moon) the Earth is between the Sun and the Moon, and the Moon moves into the Earth’s shadow. Eclipses do not happen every month because the Moon’s orbit is tilted by about 5 degrees, so the Moon usually passes just above or below the shadow line. Never look at a solar eclipse without proper eclipse glasses, and ask a grown-up to help.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'sm-phase',name:'Phases: half the Moon is always lit, and we see more or less of it',world:'space',room:'6.1',
  sum:'The Moon makes no light of its own. The Sun always lights the half of the Moon that faces it. As the Moon goes round the Earth, once in about 29.5 days from one new moon to the next, we see more or less of that lit half. The shapes are the phases. The Earth’s shadow does not make them, and the Moon does not really shrink.',
  dinner:'About two and a half weeks ago the Moon was a round plate. Tonight it is a thin slice. Where are the Sun, the Earth and the Moon for a full moon, and where for a new moon? (Full moon: the Earth is in the middle, so we see the whole lit half. New moon: the Moon is between the Sun and the Earth, so its lit half faces away from us.)',
  home:'In a dim room with one lamp (never the Sun), a grown-up holds a ball up, a little above their head, at arm’s length, and slowly turns on the spot, once all the way round. Watch the ball’s lit part change from a thin slice to a full circle and back. The lamp always lights half of the ball.'});
NEXT.concept({id:'sm-eclipse',name:'Eclipses: one shadow falling on another, and rare because of a tilt',world:'space',room:'6.1',
  sum:'At a solar eclipse the Moon passes between the Sun and the Earth, and its small shadow falls on a patch of the Earth. At a lunar eclipse the Earth is between the Sun and the Moon, and the Moon moves into the Earth’s shadow. The Moon’s path is tilted a little, so in most months its shadow misses. In the toy’s pretend year (not real dates) only 2 new moons and 2 full moons give an eclipse. Never look at a solar eclipse without proper eclipse glasses.',
  dinner:'There is a new moon every month. Why is there not a solar eclipse every month? And what must you wear to watch a solar eclipse? (The Moon’s path is tilted, so its shadow usually passes above or below the Earth. Proper eclipse glasses, with a grown-up: never ordinary sunglasses.)',
  home:'In a dim room with a lamp as the Sun, a grown-up holds a small ball (the Moon) between the lamp and a bigger ball (the Earth). Move the small ball a little up or down, and watch its small shadow land on the big ball or miss it. Never try this with the real Sun, and never look at the real Sun.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'sm-earth-shadow',c:'sm-phase',
  kid:'Lots of people think the Earth’s shadow covers part of the Moon to make a crescent or a half-moon. But the Earth’s shadow points away from the Sun. In the toy, at the quarter places the Moon is far off to the side of it. The shapes come from seeing more or less of the Moon’s lit half.',
  parent:'Your child may think the Earth’s shadow hides part of the Moon to make the crescent and half-moon shapes. In fact the Earth’s shadow only reaches the Moon during a lunar eclipse.',
  talk:'Ask: “At a half-moon, where is the Sun? Is the Moon anywhere near the Earth’s shadow?” (No. At a half-moon we are looking at the Moon from the side.)'});
NEXT.misc({id:'sm-shrinks',c:'sm-phase',
  kid:'Lots of people think the Moon really gets smaller and then bigger again. But it stays the same size all the time. We only see more or less of the half that the Sun is lighting, like looking at a lit ball from different sides.',
  parent:'Your child may think the Moon itself changes size or shape during the month. It does not: only the part we can see lit changes.',
  talk:'Ask: “How could we check that the Moon is not really shrinking?” (Hold a ball near a lamp and walk round it. The ball stays the same, only its lit part changes.)'});
NEXT.misc({id:'sm-own-light',c:'sm-phase',
  kid:'Lots of people think the Moon makes its own light, like a lamp. But the Moon is grey rock and dust. It only bounces the Sun’s light, a bit like Zara’s shiny spanner did. That is why only the half the Sun lights can shine.',
  parent:'Your child may think the Moon is a light source. It only reflects sunlight, so we see the part of it that the Sun is lighting.',
  talk:'Ask: “If the Moon made its own light, why would it ever look like a thin slice?” (A lamp would shine on all sides. The Moon only shines where the Sun lights it.)'});
NEXT.misc({id:'sm-sun-gone',c:'sm-phase',
  kid:'Lots of people think the Sun cannot light the Moon at night, because the Sun has gone. But the Sun never goes out. At night our side of the Earth just faces away from it, and the Moon, far out in space, is still in the sunshine.',
  parent:'Your child may think the Sun is “off” at night, so the Moon must be lit by something else, such as the stars. The Sun is still shining, but our side of the Earth faces away from it.',
  talk:'Ask: “Where is the Sun at night? Is it switched off, or are we facing the other way?” (We face away. It still shines on the Moon.)'});
NEXT.misc({id:'sm-far-dark',c:'sm-phase',
  kid:'Lots of people think the side of the Moon we never see is always dark. But the Sun lights it too. At new moon, the side turned away from us is the lit side. The same side always faces us, but every part of the Moon has its day and its night.',
  parent:'Your child may think the “far side” or “dark side” of the Moon never gets sunlight. It is only hidden from us. Over a month every part of the Moon has day and night.',
  talk:'Ask: “At new moon we cannot see the Moon. Is the whole Moon unlit then, or is it lit on the side we cannot see?” (It is lit on the side facing away from us.)'});
NEXT.misc({id:'sm-every-month',c:'sm-eclipse',
  kid:'Lots of people think there is an eclipse at every new moon and every full moon. But the Moon’s path is tilted, so in most months its shadow misses. In the toy’s pretend year (not real dates), only months 3 and 9 had eclipses. With a flat path, every month would.',
  parent:'Your child may think eclipses happen every month, at each new moon and full moon. The tilt of the Moon’s orbit means it usually passes above or below the line from the Sun to the Earth.',
  talk:'Ask: “If the Moon’s path were perfectly flat, how many eclipses would there be in a year? Why are there so few?” (Every month, if it were flat. The tilt makes them rare.)'});
NEXT.misc({id:'sm-eclipse-swap',c:'sm-eclipse',
  kid:'Lots of people mix up which shadow falls on which. At a lunar eclipse, the Earth’s shadow falls on the Moon. At a solar eclipse, the Moon’s shadow falls on the Earth. “Lunar” is the one where the Moon goes dim.',
  parent:'Your child may mix up the two kinds of eclipse. In a lunar eclipse the Moon is in the Earth’s shadow. In a solar eclipse the Moon’s shadow falls on a patch of the Earth.',
  talk:'Ask: “In a lunar eclipse, who is casting the shadow, and who is in it?” (The Earth casts it. The Moon is in it.)'});
NEXT.misc({id:'sm-sunglasses',c:'sm-eclipse',
  kid:'Lots of people think ordinary sunglasses are safe for watching an eclipse. They are not. The Sun is far too bright, even when it is partly covered, and it can hurt your eyes for good. Only proper eclipse glasses, with a grown-up, are safe.',
  parent:'Your child may think sunglasses make it safe to look at an eclipse of the Sun. Ordinary sunglasses do not protect the eyes from looking at the Sun, and a partly covered Sun can still damage them.',
  talk:'Ask: “What do we need to watch a solar eclipse? Why is it not enough to wear sunglasses?” (Special eclipse glasses, made for it. Ordinary sunglasses let far too much light through.)'});
NEXT.misc({id:'sm-covered-safe',c:'sm-eclipse',
  kid:'Lots of people think it is safe to look when the Moon covers most of the Sun. It is not. Even a thin bright edge of the Sun can hurt your eyes. Never look at the Sun without proper eclipse glasses, not even for a quick peek.',
  parent:'Your child may think that when most of the Sun is hidden the sky is safe to look at. A thin bright edge of the Sun is still strong enough to damage the eyes.',
  talk:'Ask: “The Moon covers nearly all of the Sun. Is it safe to take a quick peek?” (No. Only with proper eclipse glasses, and a grown-up helping.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   PHASES. One whole cycle (one new moon to the next) is CYC = 29.5 days. The big picture is a view from ABOVE: the Sun is far away on the left and its light comes in
   as parallel rays, the Earth is in the middle, and the Moon is on a ring round it, going round the way real moons do (new moon at the left, first quarter at the bottom,
   full moon at the right, last quarter at the top). Half of the Moon, the half facing the Sun (left), is always drawn lit. The "what we see" circle shows the lit part
   as we see it from Earth (northern half of the world: the growing Moon is lit on its right). The stepper has 8 places, each 1/8 of the cycle apart (days 0, 3.7, 7.4,
   11.1, 14.8, 18.4, 22.1, 25.8, shown as Day 0, 4, 7, 11, 15, 18, 22, 26). It starts at place 2 (Day 4, a thin growing crescent). GO plays ONE WHOLE MONTH (29.5 days)
   in 7.4 seconds and then puts the Moon back where it started. The chip says "A month: 29.5 days". The full moon is at Day 15 on the toy (14.75 rounded).
   The picture is not to scale (the real Moon is far smaller and farther away). Earth's shadow is only drawn when "Show the idea" is on.
   ECLIPSES. A model year of 12 months, each with one new moon and one full moon (like the real thing, but tidied up). Seen from the side, the Moon is a little above or
   below the flat line from the Sun through the Earth. Its height is 5.14 degrees x sin(u), where u moves 30 degrees a month, drawn at 14 pixels per degree. The Moon is drawn 112 pixels from the Earth, so the biggest
   offset (72 pixels) is a tilt of about 33 degrees, against the real 5.14: about 6 times too big (the story says so, and says the year is a pretend one, not real dates). A shadow lands (an eclipse) if the Moon is inside the "lane", as wide as the Earth (22 pixels each side of the flat line).
   With the tilt: new moons in months 3 and 9 and full moons in months 3 and 9 land (2 solar + 2 lunar), every other month the shadow misses.
   Flat path (pretend): every new moon and full moon lands (12 solar + 12 lunar). GO plays the 12 months, 0.65 seconds a month, and returns to the month the child was on. */
var CYC=29.5,RUNT=7.4,MONT=.65,TILT=5.14,SC=14,HITPX=22;
var PLACES=[],NAMES=['new moon','waxing crescent','first quarter','waxing gibbous','full moon','waning gibbous','last quarter','waning crescent'];
(function(){var k;for(k=0;k<8;k++)PLACES.push(k*CYC/8);})();
var STARS=[];
(function(){var s=11,k,a,b;for(k=0;k<44;k++){s=(s*9301+49297)%233280;a=s/233280;s=(s*9301+49297)%233280;b=s/233280;STARS.push([a,b,1+((k*7)%3)*.5]);}})();

/* tiny pictures for the prediction buttons */
function icoShadow(){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="16" fill="#1c2556"/><circle cx="58" cy="50" r="30" fill="#f6f0cf"/>'
    +'<circle cx="36" cy="50" r="32" fill="#1c2556" stroke="#8fa0e0" stroke-width="3" stroke-dasharray="6 5"/></svg>';
}
function icoHalf(){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="16" fill="#1c2556"/><circle cx="10" cy="50" r="14" fill="#ffcf3d"/>'
    +'<path d="M30 50 H42 M30 36 H42 M30 64 H42" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/>'
    +'<circle cx="70" cy="50" r="26" fill="#2a3254" stroke="#6f7bb0" stroke-width="2"/><path d="M70 24 A26 26 0 0 0 70 76 Z" fill="#f6f0cf"/></svg>';
}
function icoShrink(){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="16" fill="#1c2556"/><circle cx="28" cy="50" r="22" fill="#f6f0cf"/>'
    +'<circle cx="66" cy="50" r="14" fill="#f6f0cf"/><circle cx="88" cy="50" r="7" fill="#f6f0cf"/></svg>';
}

NEXT.episode({
  id:'space-moon',title:'The Moon’s Faces',world:'space',guest:'yusuf',scene:'park',room:'6.1',sky:'dusk',
  concepts:['sm-phase','sm-eclipse'],
  words:['phase','eclipse'],

  /* 1. the story hook: continues from Sami's "Who ate the Moon?". A problem, not a lesson. */
  hook:[
    {who:'yusuf',face:'happy',say:'Hi! I am Yusuf, from the astronomy club. We meet in this park when the sky is clear. I saved you a good spot. Look, a thin Moon!'},
    {who:'narrator',say:'Everybody looked up at the thin silver curve, right beside the bright steady light. Mr Gurgle looked hardest. “Hroo.” (Translation: “Is that a slice of melon? Is it for me?”)'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Nobody ate the Moon, Sami. A very hungry sky is a funny idea, though. About two and a half weeks ago the Moon was a big round plate. Tonight it is a thin slice. In less than two weeks it will be a plate again.'},
    {who:'sami',face:'wow',say:'Does the Moon SHRINK, Khala? And then grow back? Like Biscuit after a bath? She goes so small and sad!'},
    {who:'biscuit',face:'worry',say:'Mrrow! (Translation: “Nobody say the word BATH.”)'},
    {who:'noor',face:'smug',say:'I know this one! It is the Earth’s shadow. The shadow slides over the Moon and hides a part of it. I read it in a book. Case closed. Where is my snack?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Lovely guess, Noor. But a good detective tests every guess. Two clues first. The Moon goes round the Earth. And it makes no light of its own: like my spanner, it only bounces the Sun’s light.'},
    {who:'yusuf',face:'think',say:'At the club we keep a Moon diary. Draw the Moon each night and you will see the shape change. Guess first, though!'},
    {who:'sami',face:'think',say:'The Sun lights it, and it goes round the Earth. So what changed since last time? Noor says shadow. I say shrink. Mr Gurgle says melon.'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'About two and a half weeks ago the Moon was full and round. Tonight it is a thin slice. What changed?',
    c:'sm-phase',truth:'half',
    opts:[
      {k:'shadow',label:'The Earth’s shadow covers part of the Moon',icon:icoShadow(),m:'sm-earth-shadow'},
      {k:'half',label:'We see more or less of its lit half',icon:icoHalf()},
      {k:'shrink',label:'The Moon really gets smaller, then bigger',icon:icoShrink(),m:'sm-shrinks'}
    ]
  },
  toyTip:'Press GO to play one whole month. Then drag the Moon round its ring, try Show the idea, and press Eclipses.',

  /* 3. the toy: two experiments. PHASES: the Moon on its ring (a view from above) and what we see from Earth. ECLIPSES: a model year of 12 months, a new moon
     and a full moon in each, with the shadows. See the numbers above. */
  toy:function(api){
    var st=api.state,goBtn,modeBtn;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',GOLD='#ffd34d',LITE='#f6f0cf',DARK='#2a3254',RIM='#6f7bb0',SOLAR='#e8a928',LUNAR='#e0724f';
    var LX=6,LY=34,LW=328,LH=208;              /* left panel: the view from above */
    var CX=206,CY=138,RING=86,ER=22,MR=13;     /* Earth centre, Moon ring radius, Earth radius, Moon radius */
    var RX=340,RW=174;                         /* right panel: what we see from Earth */
    var STY=246,STH=38;                        /* bottom strip */
    var EPX=6,EPY=34,EPW=508,EPH=208;          /* eclipse panel */
    ['happy','worry','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    /* ----- the maths of the two models ----- */
    function wrapD(d){return ((d%CYC)+CYC)%CYC;}
    function pIdx(d){return Math.round(wrapD(d)/CYC*8)%8;}
    function dayNum(){var n=Math.round(wrapD(st.day));return n>=30?0:n;}
    function moonXY(d){var a=wrapD(d)/CYC*6.2831853;return {x:CX-RING*Math.cos(a),y:CY+RING*Math.sin(a)};}
    function nVis(){var n=0,b;for(b=0;b<8;b++)if(st.vis&(1<<b))n++;return n;}
    /* eclipses: u is how far round the tilt the Sun has got, 30 degrees a month. offN/offF = pixels ABOVE the flat line (positive = up) */
    function bN(m){return TILT*Math.sin((30*(m-3)-7.5)*Math.PI/180);}
    function bF(m){return -TILT*Math.sin((30*(m-3)+7.5)*Math.PI/180);}
    function offN(m){return st.flat?0:bN(m)*SC;}
    function offF(m){return st.flat?0:bF(m)*SC;}
    function hitN(m){return Math.abs(offN(m))<HITPX;}
    function hitF(m){return Math.abs(offF(m))<HITPX;}

    st.flat=false;st.mode='phase';st.day=PLACES[1];st.tgt=st.day;st.run=false;st.rp=0;st.rd0=st.day;st.drag=false;st.show=false;
    st.vis=0;st.exploreRan=false;st.runs=0;st.eruns=0;st.cel=0;st.clock=0;
    st.mon=1;st.m0=1;st.seenT=[];st.seenF=[];st.yrun=false;st.yt=0;st.dN=offN(1);st.dF=offF(1);
    api.cleanup=function(){st.run=false;st.yrun=false;st.drag=false;};

    function info(kind){return {kind:kind,day:dayNum(),name:NAMES[pIdx(st.day)],month:st.mon,flat:st.flat};}
    function mark(m){(st.flat?st.seenF:st.seenT)[m]=true;}
    function isSeen(m){return !!(st.flat?st.seenF:st.seenT)[m];}

    function setLabels(){
      if(goBtn)goBtn.innerHTML=st.mode==='phase'?'🌙 Play one month':'📅 Play one year';
      if(modeBtn)modeBtn.innerHTML=st.mode==='phase'?'🌘 Eclipses':'🌙 Back to phases';
    }
    function setMode(m){
      if(st.mode===m){return;}
      st.mode=m;st.run=false;st.yrun=false;st.drag=false;
      if(m==='eclipse'){mark(st.mon);st.dN=offN(st.mon);st.dF=offF(st.mon);}
      setLabels();
    }
    function setMonth(m){st.yrun=false;st.mon=m;mark(m);}
    function visit(){
      st.vis|=1<<pIdx(st.day);
      if(!st.run&&!st.exploreRan&&nVis()>=6){
        st.exploreRan=true;
        api.say('You moved the Moon round and saw <b>'+nVis()+'</b> different shapes! The lit half of the Moon never changed. Only our view of it did.','zara');
        api.ran(info('phase'));
      }
    }
    function setDay(d){st.day=wrapD(d);st.tgt=st.day;visit();}

    function startPhaseRun(){st.run=true;st.rp=0;st.rd0=wrapD(st.day);st.drag=false;st.vis=0;SFX.swish();}
    function finishPhaseRun(){
      st.run=false;st.day=st.rd0;st.tgt=st.day;st.cel=2.2;st.runs++;SFX.ding();
      api.say('One whole month: about <b>29.5 days</b>. Half of the Moon was lit all the time. We only saw more or less of that lit half.','zara');
      api.ran(info('phase'));
    }
    function startYear(){st.yrun=true;st.yt=0;st.m0=st.mon;st.mon=1;mark(1);SFX.swish();}
    function finishYear(){
      var sn=0,ln=0,ms=[],m,a,b,txtv;
      for(m=1;m<=12;m++){a=hitN(m);b=hitF(m);if(a)sn++;if(b)ln++;if(a||b)ms.push(m);}
      st.yrun=false;st.mon=st.m0;st.cel=2.2;st.eruns++;SFX.ding();
      if(st.flat)api.say('With a flat path, EVERY new moon and every full moon makes an eclipse: <b>'+sn+'</b> solar and <b>'+ln+'</b> lunar in one year. That does not happen in real life, so the Moon’s path must be tilted.','zara');
      else{
        txtv=ms.length===2?'<b>'+ms[0]+'</b> and <b>'+ms[1]+'</b>':ms.map(function(x){return '<b>'+x+'</b>';}).join(', ');
        api.say('A whole year of new moons and full moons: only months '+txtv+' had eclipses, <b>'+sn+'</b> solar and <b>'+ln+'</b> lunar. In every other month both shadows missed. This is a pretend year, not real dates. The toy draws the tilt about 6 times too big.','zara');
      }
      api.ran(info('eclipse'));
    }

    api.stepper('Moon’s place',1,8,2,function(v){setMode('phase');st.run=false;st.tgt=PLACES[v-1];SFX.pop();});
    api.stepper('Month',1,12,1,function(v){setMode('eclipse');setMonth(v);SFX.pop();});
    goBtn=api.button('🌙 Play one month',function(){if(st.mode==='phase')startPhaseRun();else startYear();},'go big');
    modeBtn=api.button('🌘 Eclipses',function(){setMode(st.mode==='phase'?'eclipse':'phase');SFX.pop();});
    api.toggle('💡 Show the idea',function(on){st.show=on;SFX.pop();});
    api.toggle('📏 Flat path (pretend)',function(on){st.flat=on;st.yrun=false;setMode('eclipse');mark(st.mon);SFX.pop();});
    setLabels();

    function pt2day(x,y){return wrapD(Math.atan2(y-CY,-(x-CX))/6.2831853*CYC);}
    api.onPointer({
      down:function(x,y){
        var d;
        if(y>=STY&&y<=STY+STH&&x>=6&&x<=514){
          if(st.mode==='phase'){st.run=false;st.tgt=PLACES[clamp(Math.floor((x-6)/63.5),0,7)];SFX.pop();}
          else setMonth(clamp(Math.floor((x-6)/(508/12))+1,1,12));
          return;
        }
        if(st.mode==='phase'&&x>=LX&&x<=LX+LW&&y>=LY&&y<=LY+LH){
          d=Math.hypot(x-CX,y-CY);
          if(d>ER+8){st.drag=true;st.run=false;setDay(pt2day(x,y));}
        }
      },
      move:function(x,y){if(st.drag)setDay(pt2day(x,y));},
      up:function(){st.drag=false;}
    });

    api.onTick(function(dt){
      var d,step,pi,m,k;
      dt=Math.min(dt,.05);st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.mode==='phase'){
        if(st.run){
          st.rp+=dt*CYC/RUNT;
          if(st.rp>=CYC)finishPhaseRun();
          else{pi=pIdx(st.day);st.day=wrapD(st.rd0+st.rp);if(pIdx(st.day)!==pi)SFX.pop();}
        }else if(!st.drag){
          d=((st.tgt-st.day+CYC*1.5)%CYC)-CYC/2;
          if(Math.abs(d)>1e-6){
            step=dt*20;
            if(Math.abs(d)<=step)st.day=st.tgt;else st.day=wrapD(st.day+(d>0?step:-step));
            visit();
          }
        }
      }else{
        k=Math.min(1,dt*12);
        st.dN+=(offN(st.mon)-st.dN)*k;st.dF+=(offF(st.mon)-st.dF)*k;
        if(st.yrun){
          st.yt+=dt;m=Math.min(12,1+Math.floor(st.yt/MONT));
          if(m!==st.mon){st.mon=m;mark(m);SFX.pop();if(hitN(m)||hitF(m))SFX.sparkle();}
          if(st.yt>=12*MONT+.8)finishYear();
        }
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
    function lab(s,x,y,size,fg,al){
      ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'left';
      ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle='rgba(8,12,34,.9)';ctx.strokeText(s,x,y);
      ctx.fillStyle=fg;ctx.fillText(s,x,y);ctx.textAlign='left';
    }
    function pill(s,x,y,fg){
      var w;ctx.font='800 17px Quicksand, sans-serif';w=ctx.measureText(s).width+14;
      rr2(x-w/2,y-17,w,26,9);ctx.fillStyle='rgba(8,12,34,.82)';ctx.fill();
      txt(s,x,y+1,17,fg,'center');
    }
    function stars(x,y,w,h){var k,s;for(k=0;k<STARS.length;k++){s=STARS[k];circ(x+s[0]*w,y+s[1]*h,s[2],'rgba(255,255,255,.6)');}}
    function sun(x,y,r){
      var g=ctx.createRadialGradient(x,y,r*.3,x,y,r*2);
      g.addColorStop(0,'rgba(255,214,90,.85)');g.addColorStop(1,'rgba(255,200,60,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*2,0,6.2832);ctx.fill();
      circ(x,y,r,'#ffcf3d','#ffa41f',3);
    }
    function earth(x,y,r){
      circ(x,y,r,'#3f87c9','#1f5f9a',2);
      circ(x-r*.28,y-r*.22,r*.34,'#5fb35a');circ(x+r*.18,y+r*.38,r*.22,'#5fb35a');
      ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.clip();ctx.fillStyle='rgba(8,12,40,.5)';ctx.fillRect(x,y-r,r+2,2*r);ctx.restore();
    }
    /* the Moon seen from above: its left half faces the Sun, so that half is lit */
    function moonTop(x,y,r,lite){
      circ(x,y,r,DARK,RIM,1.5);
      ctx.beginPath();ctx.arc(x,y,r,Math.PI/2,Math.PI*1.5,false);ctx.closePath();ctx.fillStyle=lite||LITE;ctx.fill();
      circ(x,y,r,null,'rgba(255,255,255,.4)',1.5);
    }
    /* the Moon as we see it from Earth, for f = how far through the cycle (0 new, .5 full) */
    var CRATERS=[[-.3,-.35,.17],[.28,-.12,.2],[-.12,.32,.15],[.42,.38,.1],[-.52,.08,.11],[.05,-.6,.09]];
    function moonFace(x,y,r,f){
      var c=Math.cos(f*6.2831853),k,t,cr;
      circ(x,y,r,DARK,RIM,Math.max(1.5,r*.06));
      if(f<.012||f>.988)return;
      ctx.beginPath();
      if(f<.5){
        ctx.arc(x,y,r,-Math.PI/2,Math.PI/2,false);
        for(k=0;k<=24;k++){t=1-k/12;ctx.lineTo(x+c*r*Math.sqrt(Math.max(0,1-t*t)),y+t*r);}
      }else{
        ctx.arc(x,y,r,Math.PI/2,Math.PI*1.5,false);
        for(k=0;k<=24;k++){t=-1+k/12;ctx.lineTo(x-c*r*Math.sqrt(Math.max(0,1-t*t)),y+t*r);}
      }
      ctx.closePath();ctx.fillStyle=LITE;ctx.fill();
      if(r>=30){
        ctx.save();ctx.clip();
        for(k=0;k<CRATERS.length;k++){cr=CRATERS[k];circ(x+cr[0]*r,y+cr[1]*r,cr[2]*r,'rgba(168,156,110,.45)');}
        ctx.restore();
      }
    }

    function nearShadow(){var m=moonXY(st.day);return m.x>CX&&Math.abs(m.y-CY)<ER+MR;}
    function drawPhase(){
      var m=moonXY(st.day),f=wrapD(st.day)/CYC,i,cx,pi=pIdx(st.day);
      /* left: the view from above */
      ctx.save();rr2(LX,LY,LW,LH,10);ctx.clip();
      ctx.fillStyle='#1a2350';ctx.fillRect(LX,LY,LW,LH);
      stars(LX,LY,LW,LH);
      sun(14,CY,44);
      ctx.fillStyle='rgba(255,226,130,.1)';ctx.fillRect(LX,LY,LW,LH);
      if(st.show){
        ctx.fillStyle='rgba(6,8,28,.72)';ctx.fillRect(CX,CY-ER,LX+LW-CX,ER*2);
        lab('Earth’s shadow',LX+LW-6,CY-ER-9,17,'#c9d6ff','right');
      }
      ctx.strokeStyle='rgba(150,170,230,.55)';ctx.lineWidth=2;ctx.setLineDash([3,7]);ctx.beginPath();ctx.arc(CX,CY,RING,0,6.2832);ctx.stroke();ctx.setLineDash([]);
      for(i=-2;i<=2;i++)arrow(64,CY+i*30,94,CY+i*30,GOLD,3);
      line2(CX,CY,m.x,m.y,'rgba(190,205,255,.6)',2,[5,5]);
      earth(CX,CY,ER);
      if(st.show)arrow(m.x-46,m.y,m.x-MR-3,m.y,GOLD,3);
      moonTop(m.x,m.y,MR,LITE);
      txt('Sun',12,CY+6,17,INK,'left');
      lab('Earth',CX,CY+ER+21,17,'#cfe3ff','center');
      if(st.show&&nearShadow()){                                                      /* the top view cannot show the tilt, so say so */
        lab('Real Moon: tilted path,',LX+LW-6,CY+ER+46,17,'#ffe9a8','right');
        lab('so it misses the shadow.',LX+LW-6,CY+ER+66,17,'#ffe9a8','right');
      }
      ctx.restore();
      /* right: what we see from Earth */
      panel(RX,LY,RW,LH,'#1a2350','#3b4a7a');
      ctx.save();rr2(RX,LY,RW,LH,10);ctx.clip();stars(RX,LY,RW,LH);ctx.restore();
      lab('What we see',RX+RW/2,LY+24,17,'#cfe3ff','center');
      moonFace(RX+RW/2,128,50,f);
      lab(NAMES[pi],RX+RW/2,LY+LH-14,20,'#fff4c2','center');
      /* bottom strip: the eight main shapes (tap one) */
      panel(6,STY,508,STH,'#1a2350','#3b4a7a');
      for(i=0;i<8;i++){
        cx=6+63.5*(i+.5);
        if(i===pi){rr2(cx-29,STY+3,58,STH-6,8);ctx.strokeStyle=GOLD;ctx.lineWidth=3;ctx.stroke();}
        moonFace(cx,STY+STH/2,13,i/8);
      }
    }

    function drawEclipse(){
      var cy=138,ex=262,xN=150,xF=374,EM=7,W=HITPX,tip=ex+80,yN=cy-st.dN,yF=cy-st.dF,dN=Math.abs(st.dN)<HITPX,dF=Math.abs(st.dF)<HITPX,tN=hitN(st.mon),tF=hitF(st.mon),endX,m,x,wC,hw;
      function hwAt(px){return EM*Math.max(0,1-(px-xN)/(tip-xN));}
      ctx.save();rr2(EPX,EPY,EPW,EPH,10);ctx.clip();
      ctx.fillStyle='#22305e';ctx.fillRect(EPX,EPY,EPW,EPH);
      stars(EPX,EPY,EPW,EPH);
      sun(10,cy,50);
      ctx.fillStyle='rgba(255,226,130,.13)';ctx.fillRect(EPX,EPY,EPW,EPH);
      if(st.show){
        ctx.fillStyle='rgba(127,209,255,.22)';ctx.fillRect(58,cy-HITPX,EPW-52,HITPX*2);
        line2(58,cy,514,cy,'#9fe0ff',2,[8,6]);
        line2(58,cy-HITPX,514,cy-HITPX,'rgba(159,224,255,.8)',1.5,[3,5]);line2(58,cy+HITPX,514,cy+HITPX,'rgba(159,224,255,.8)',1.5,[3,5]);
      }
      ctx.fillStyle='rgba(6,8,28,.68)';ctx.fillRect(ex,cy-W,514-ex,W*2);               /* the Earth's shadow */
      endX=dN?ex-Math.sqrt(Math.max(0,ER*ER-(yN-cy)*(yN-cy))):tip;                   /* the Moon's shadow, from the new moon, stops on the Earth or goes past it */
      ctx.fillStyle='rgba(6,8,28,.72)';ctx.beginPath();
      ctx.moveTo(xN+3,yN-hwAt(xN+3));ctx.lineTo(endX,yN-hwAt(endX));ctx.lineTo(endX,yN+hwAt(endX));ctx.lineTo(xN+3,yN+hwAt(xN+3));ctx.closePath();ctx.fill();
      earth(ex,cy,ER);
      if(dN)circ(endX,yN,5,'rgba(10,10,30,.92)',GOLD,2);
      moonTop(xN,yN,EM,LITE);
      if(dF)circ(xF,yF,EM+5,'rgba(255,120,80,.3)');
      moonTop(xF,yF,EM,dF?'#c0623f':LITE);
      txt('Sun',12,cy+6,17,INK,'left');
      lab('Earth',ex,cy+ER+21,17,'#cfe3ff','center');
      pill(tN?'New moon: solar eclipse!':'New moon: shadow misses',xN-12,232,tN?'#ffcf5a':'#dfe7ff');
      pill(tF?'Full moon: lunar eclipse!':'Full moon: shadow misses',xF+12,232,tF?'#ff9a73':'#dfe7ff');
      ctx.restore();
      /* bottom strip: the 12 months, filled in as the child visits them */
      panel(6,STY,508,STH,'#1a2350','#3b4a7a');
      wC=508/12-5;
      for(m=1;m<=12;m++){
        x=6+508/12*(m-1)+2.5;
        ctx.save();rr2(x,STY+3,wC,STH-6,6);ctx.clip();
        ctx.fillStyle=isSeen(m)?'#46557f':'#2a3558';ctx.fillRect(x,STY+3,wC,STH-6);
        if(isSeen(m)){
          if(hitN(m)){ctx.fillStyle=SOLAR;ctx.fillRect(x,STY+3,wC,(STH-6)/2);}
          if(hitF(m)){ctx.fillStyle=LUNAR;ctx.fillRect(x,STY+3+(STH-6)/2,wC,(STH-6)/2);}
        }
        ctx.restore();
        if(m===st.mon){rr2(x,STY+3,wC,STH-6,6);ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.stroke();}
        lab(String(m),x+wC/2,STY+STH/2+6,17,'#ffffff','center');
      }
    }

    function caption(){
      var a,b;
      if(st.mode==='phase'){
        if(st.run)return 'A month goes by. Watch the shape!';
        if(st.show&&nearShadow())return 'At full moon it passes above or below the shadow.';
        if(st.show)return 'Half is always lit. We see only part of it.';
        return 'Drag the Moon round its ring, or press GO!';
      }
      if(st.yrun)return 'A year goes by… month '+st.mon+' of 12';
      if(st.show)return 'Pale lane: a Moon inside it makes an eclipse.';
      a=hitN(st.mon);b=hitF(st.mon);
      if(a&&b)return 'Two eclipses! Eclipse glasses for the solar one.';
      if(a)return 'Solar eclipse! Eclipse glasses, never stare.';
      if(b)return 'Lunar eclipse! The Moon is in Earth’s shadow.';
      return 'Month '+st.mon+': both shadows miss. Try others!';
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340),face,bounce,s;
      g.addColorStop(0,'#141c4a');g.addColorStop(1,'#4b3f78');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,288,520,52);ctx.fillStyle='#a8683a';ctx.fillRect(0,288,520,5);
      if(st.mode==='phase'){
        chip('Day '+dayNum(),6,24,'left',CREAM,INK,20);
        chip('A month: 29.5 days',514,24,'right',CREAM,INK,18);
        drawPhase();
      }else{
        chip('Month '+st.mon,6,24,'left',CREAM,INK,20);
        chip(st.flat?'Moon’s path: flat (pretend)':'Moon’s path: tilted',514,24,'right',st.flat?'#ffe3b0':CREAM,INK,18);
        drawEclipse();
      }
      face=st.cel>0?'cheer':'happy';
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,462,288-bounce,50,50);
      chip(caption(),230,322,'center','rgba(255,236,196,.97)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head=p==='half'?'You guessed <b>we see more or less of its lit half</b>, and you were right!':(p==='shadow'?'You guessed <b>the Earth’s shadow</b>. A popular idea, but not this time!':'You guessed <b>it really shrinks</b>. Not this time!');
      return head+' The Sun always lights the half of the Moon that faces it. As the Moon goes round the Earth, we see that lit half from a different side.';}},
    {who:'zara',face:'cheer',say:'Each shape is a {{phase}}. At <b>new moon</b> the lit half faces away from us. At <b>full moon</b> it faces us. At a <b>quarter</b> we see it from the side, half lit. In the toy, one whole cycle takes about <b>29.5 days</b>: a month.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'And no, the Moon is not a lamp. It is grey rock and dust that bounces the Sun’s light: {{reflection}}, like my spanner’s flash. It is about 384 000 km away, so moonlight takes about 1.3 seconds to reach us.'},
    {who:'noor',face:'think',say:'Now my shadow idea. Turn on Show the idea: the Earth’s shadow points away from the Sun. At a half-moon the Moon is far off to the side of it, so the shadow cannot make the phases. My book meant something else.'},
    {who:'zara',face:'smug',say:'Your book meant an {{eclipse}}: a shadow landing on another world. At <b>new moon</b> the Moon’s small shadow can land on Earth: a <b>solar</b> eclipse. At <b>full moon</b> the Earth’s shadow can land on the Moon: a <b>lunar</b> eclipse.'},
    {who:'sami',face:'worry',say:'With Show the idea on, the full Moon sits right in the Earth’s shadow! And every month has a new moon and a full moon. So why is there not an eclipse every month?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'The top view cannot show the tilt. The real Moon’s path is tilted a little, so most months it passes above or below the shadow. The toy draws the tilt about 6 times too big. Its pretend year has eclipses in months 3 and 9.'},
    {who:'zara',face:'worry',say:'Safety! In a solar eclipse the Moon covers part of the Sun, but the Sun is still dangerous. NEVER look at it without proper eclipse glasses, and only with a grown-up. Sunglasses are not enough. A lunar eclipse is safe to watch.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'What are waxing, waning and gibbous? They sound like Mr Gurgle sneezing!',a:'Waxing means growing: the lit part is getting bigger. Waning means shrinking. A crescent is a thin curved slice. Gibbous means more than half lit, but not yet full. A quarter moon looks half lit, because the Moon is a quarter of the way round its {{orbit}}.'},
    {q:'Why do we always see the same face of the Moon?',a:'The Moon turns once on its {{axis}} in the same time it takes to go once round the Earth, about 27 days. Walk round a chair while always facing it, and you turn once in one lap. The far side is NOT always dark: it gets sunshine too, and at new moon it is the lit side.'},
    {q:'The Moon goes round the Earth in about 27 days. So why is the month 29.5 days?',a:'While the Moon goes round the Earth, the Earth also moves along its own {{orbit}} round the Sun. So the Sun is now in a new direction. The Moon needs about 2 more days to reach the same shape again. 27 days plus about 2 more makes about 29.5.'},
    {q:'Does the Moon vanish in a lunar eclipse?',a:'No. Some sunlight still reaches the Moon: the Earth’s air bends it round the edge of the Earth. Mostly the red part gets through, like at sunset. So the Moon glows dim copper-red instead of vanishing.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'teach',c:'sm-phase',q:'(Biscuit stares at the full Moon and tilts her head. “Mrrow? Is the Moon a big lamp? Or is something else lighting it?”) What do you teach her?',
      opts:[{t:'The Moon is a lamp. It makes its own light, but dim',m:'sm-own-light'},{t:'At night the Sun is gone, so the stars light the Moon',m:'sm-sun-gone'},'The Sun lights it. The Moon only bounces that light'],a:2,
      why:'The Moon is grey rock and dust. It only bounces the Sun’s light, a bit like Zara’s shiny spanner. The Sun never goes out at night. Our side of the Earth just faces away from it, but the Moon is still out in the sunshine.'},
    {c:'sm-phase',uses:['phase'],q:'At new moon we cannot see the Moon. It is between the Sun and the Earth. Which half of the Moon is lit by the Sun?',
      opts:[{t:'The half facing us, but the Earth’s shadow hides it',m:'sm-earth-shadow'},'The half facing away from us, which we cannot see',{t:'None of it: the side we cannot see is always dark',m:'sm-far-dark'}],a:1,
      why:'The Sun always lights the half of the Moon that faces it. At new moon that is the side turned away from us, so we see only its unlit half. The Earth’s shadow is nowhere near. And the far side is not always dark: it gets its turn in the Sun.'},
    {type:'num',c:'sm-phase',uses:['phase'],q:'The Moon goes from one new moon to the next in about 29.5 days. The full moon is half-way round. About how many days after a new moon is the full moon? Dial the whole number.',
      a:15,unit:'days',min:0,max:30,step:1,
      why:'Full moon is half-way through the cycle. Half of 29.5 days is 14.75, so about 15 days. The toy shows Day 15 at the full moon. The other half of the month takes the Moon back to new moon again.'},
    {c:'sm-eclipse',uses:['eclipse'],q:'Zara says: “Tonight there is a lunar eclipse.” What will happen?',
      opts:['The Moon moves into the Earth’s shadow',{t:'The Earth moves into the Moon’s shadow',m:'sm-eclipse-swap'},{t:'The Moon switches off its own light for a while',m:'sm-own-light'}],a:0,
      why:'In a lunar eclipse the Earth is between the Sun and the Moon, so the Earth’s shadow falls on the Moon. “Lunar” means the Moon is the one that goes dim. When the Moon casts the shadow, it is a solar eclipse. The Moon has no light to switch off: it only bounces sunlight.'},
    {type:'teach',c:'sm-eclipse',uses:['eclipse'],q:'(Biscuit asks: “Mrrow? There is a new moon every month. Why is there no solar eclipse every month?”) What do you teach her?',
      opts:[{t:'There is one every month, but it is too small to see',m:'sm-every-month'},'The Moon is too small to make a shadow on Earth','The tilted Moon path usually makes the shadow miss'],a:2,
      why:'The Moon goes round the Earth on a path tilted a little. So at most new moons the Moon passes just above or below the line from the Sun to the Earth. Its shadow misses. In the toy’s pretend year only months 3 and 9 had a solar eclipse.'},
    {type:'teach',c:'sm-eclipse',uses:['eclipse'],q:'(Biscuit wants to watch a solar eclipse. “Mrrow! Is it safe to look?”) What do you teach her?',
      opts:[{t:'Ordinary dark sunglasses are enough, if she looks carefully',m:'sm-sunglasses'},'Only proper eclipse glasses, with a grown-up helping',{t:'It is safe once the Moon covers most of the Sun',m:'sm-covered-safe'}],a:1,
      why:'Only proper eclipse glasses, made for looking at the Sun, are safe, and a grown-up should help. Ordinary sunglasses are not dark enough. Even when the Moon covers most of the Sun, the thin bright edge can hurt your eyes. Never use binoculars, a telescope or a camera on the Sun either.'}
  ],

  more:[
    {c:'sm-phase',q:'Tonight the Moon looks like a thin crescent. What has happened to the rest of it?',
      opts:[{t:'It has gone for now: the Moon has shrunk',m:'sm-shrinks'},'It is there: we see little of its lit half',{t:'It is hidden under the shadow of the Earth',m:'sm-earth-shadow'}],a:1,
      why:'The Moon stays the same size. The Sun lights half of it, and from where we are we can see only a thin slice of that half.'},
    {c:'sm-phase',q:'At new moon, a spacecraft flies round to the far side of the Moon. What will it find there?',
      opts:[{t:'Darkness, as the far side never sees the Sun',m:'sm-far-dark'},{t:'A faint glow that the Moon makes by itself',m:'sm-own-light'},'Sunshine, as the far side is lit at new moon'],a:2,
      why:'At new moon the lit half faces away from us, so the far side is in sunshine. Every part of the Moon has its day and night.'},
    {c:'sm-eclipse',q:'There is a solar eclipse over Sami’s town. What is happening?',
      opts:['The Moon’s shadow is falling on the Earth',{t:'The Earth’s shadow is falling on the Moon',m:'sm-eclipse-swap'},'The Sun is turning its light down for a while'],a:0,
      why:'The Moon passes between the Sun and the Earth, and its small shadow falls on a patch of the Earth.'},
    {c:'sm-eclipse',q:'Noor says: “Tonight is a full moon, so there must be a lunar eclipse.” Is she right?',
      opts:[{t:'Yes: every full moon brings a lunar eclipse',m:'sm-every-month'},'No: the tilt means the shadow usually misses','No: a lunar eclipse comes only at new moon'],a:1,
      why:'The Moon’s path is tilted a little, so at most full moons it passes above or below the Earth’s shadow.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {c:'lm-reflect',uses:['ray','normal'],q:'Noor aims a ray of light at a flat mirror. The ray makes an angle of 30° with the normal, the dashed line at 90° to the mirror. What angle does the bounced ray make with the normal?',
      opts:['30°, on the other side of the normal',{t:'60°, because 90° take away 30° is 60°',m:'lm-from-surface'},{t:'0°: it comes straight back to the torch',m:'lm-straight-back'}],a:0,
      why:'The angle in equals the angle out, both measured from the normal. So a ray arriving at 30° leaves at 30°, on the other side. It only comes straight back if it hits head-on, and 60° would be the angle with the mirror, not with the normal.'},
    {c:'hr-radiation',uses:['infrared'],q:'A satellite (a machine that circles the Earth) is above nearly all the air, yet its sunny side gets warm. How does the Sun’s warmth reach it?',
      opts:[{t:'Hot air carries the warmth all the way from the Sun',m:'hr-air-carries'},'Infrared waves cross empty space on their own',{t:'Infrared needs air, so a thin layer must carry it',m:'hr-needs-air'}],a:1,
      why:'Infrared needs nothing to carry it, so it can cross empty space. That is how the Sun’s warmth reaches the satellite and the Earth. Hot air only rises, and there is almost no air between us and the Sun.'},
    {c:'ss-tilt',q:'Noor says: “It is hot in June because Earth is closest to the Sun in June.” What is the real reason?',
      opts:[{t:'She is right: June is when Earth is nearest the Sun',m:'ss-closer'},'In June our half of Earth leans towards the Sun',{t:'The Sun burns hotter in June than in December',m:'ss-hotter-sun'}],a:1,
      why:'Earth is actually closest to the Sun in early January, in our winter. In June our half leans towards the Sun, so the noon Sun is high and the days are long. The Sun itself shines about the same all year.'},
    {c:'ni-count',uses:['electron','element'],q:'Zara’s atom has 3 protons, 4 neutrons and 3 electrons. It loses one electron. What is it now?',
      opts:[{t:'A different element, because something is missing',m:'ni-electrons-decide'},{t:'The same element, but now it is negative',m:'ni-lost-negative'},'The same element, but now it is positive'],a:2,
      why:'The protons (3) decide the element, so it is still the same element. Electrons are negative, so taking one away leaves more plus than minus: the atom is now positive. Neutrons have no charge, so they do not change it.'}
  ],

  gadget:{id:'moonphases',name:'Moon Phase Wheel',line:'Back home, Khala Zara pins up a round chart with eight little moons, from a thin slice to a full plate. “A different shape every night, but never a different Moon. And no, Mr Gurgle, it is not a melon.”'},

  /* the cliffhanger: leads into chapter 4 (Moon phases are explained; the bright light and the crescent look like a pair) */
  next:{
    beats:[
      {who:'narrator',scene:'playground',say:'On the way home they stopped at the playground. The thin Moon and the bright light hung low in the west, like a pair of lamps. Noor spread Zara’s evening cards on a bench, one for every night, and added tonight’s.'},
      {who:'noor',face:'think',say:'Look! My book says the Moon races across the stars: a bit more than a fist-width each night. It goes all the way round in 27 days. But on the cards the bright light drifts slowly, its own way. And it never twinkles.'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Stars keep their pattern. This one wanders. The old word for a wanderer is...'},
      {who:'sami',face:'wow',say:'A wanderer? A... wanderer-star?'}
    ],
    teaser:'Next: the wanderer…'
  }
});
})();
