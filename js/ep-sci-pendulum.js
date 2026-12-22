/* Physics Lab: World 7 "Scientist Skills", chapter 3 of 6, "The Swinging Pigeon" (pendulum, period; why one timing is not enough; length, not mass).
   Serial: "The Case of the Too-Good Results" (already named in the engine, so no `serial` field). World 7 "Scientist Skills", room S.2.
   Story first, then the toy, then the words. It continues from the last beats of chapter 2 (Noor times one swing: 2.2 s, 1.9 s, 2.1 s; Zara:
   "You are the problem. Your thumb is slow.") and ends with Sami's red plane and Zara's "what ELSE did you change?". */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'pendulum',w:'pendulum',say:'PEN-dyoo-lum',room:'S.2',mean:'A weight hanging from a string that swings from side to side. A clock’s swinging weight and Noor’s toy pigeon on its string are pendulums.',ex:'Noor’s toy pigeon on a string is a pendulum.',root:'From the Latin “pendere”, which means to hang. A pendulum is something that hangs and swings.',ur:'پنڈولم (دھاگے سے لٹکا ہوا جھولتا ہوا وزن)',formal:'A pendulum is a weight (the bob) hanging from a fixed point on a string or rod, so that it can swing freely. For small swings, the time for one full swing depends on the length of the pendulum, measured from the pivot to the middle of the bob. It does not depend on the mass of the bob or on how wide the swing is. A longer pendulum has a longer period. Because the period stays steady, pendulums have long been used to keep time in clocks.'});
PL.word({id:'period',w:'period',say:'PEER-ee-ud',room:'S.2',mean:'The time one full swing takes, out and back to where it started. We measure it in seconds.',ex:'The pigeon’s period was 2 seconds, so it swung out and back once every 2 seconds.',root:'From the Greek “peri” (round) and “hodos” (a way). A period is one trip all the way round, back to the start.',ur:'دورانیہ (ایک پورے چکر کا وقت)',formal:'The period of anything that repeats (a swinging pendulum, a wave, a planet going round the Sun) is the time for one complete cycle. It is measured in seconds. The period T and the frequency f are linked by f = 1 ÷ T: a pendulum with a period of 2 s swings 0.5 times every second (0.5 Hz). To find a period accurately, time many cycles and divide by the number of cycles. This shares out the mistake made when starting and stopping the stopwatch.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'pd-period',name:'Period: time many swings, because a thumb is always late',world:'sci',room:'S.2',
  sum:'The time for one full swing of a pendulum, out and back to where it started, is its period. A person’s thumb is late by about 0.2 s whenever it presses a stopwatch. The lateness is different at the start and at the stop, so one swing is timed badly. Timing 20 swings and dividing by 20 shares the same mistake among 20 swings. In the toy, the first three one-swing times for the 100 cm pendulum were 2.2 s, 1.9 s and 2.1 s. The first three 20-swing times were 40.2 s, 39.9 s and 40.1 s, which give 2.01 s, 2.00 s and 2.01 s. The toy shows the 20 swings fast-forwarded.',
  dinner:'A pendulum swings 20 times in 30 seconds. How long does one swing take, and why is that a better way to measure than timing one swing? (1.5 seconds. The same thumb mistake of about 0.2 seconds is shared among 20 swings, so each swing is only about 0.01 seconds out.)',
  home:'Tie a key to a string about 1 metre long and hold the top end still against a door frame. Ask a grown-up to stay nearby. Pull the key back a little and let go. Time ONE swing with a phone stopwatch three times, then time 20 swings and divide by 20. Which timings agree better?'});
NEXT.concept({id:'pd-length',name:'The period depends on the string length, not on the mass',world:'sci',room:'S.2',
  sum:'The period of a pendulum depends on the length of its string: a longer string gives a longer period. It does not depend on the mass hanging on the string. For small swings it does not depend on how wide the swing is either. In the toy, strings of 25, 100 and 225 cm gave periods of 1.0, 2.0 and 3.0 s. A string 4 times as long gave a period only 2 times as long. Masses of 50, 100 and 200 g all gave the same period, and so did a small swing and a wider one.',
  dinner:'Two playground swings hang from the same bar, one on short chains and one on long chains. Which one takes longer for one full swing, and does a heavier child change that? (The long one. A heavier child makes almost no difference to the time of one swing.)',
  home:'Tie a key to a 1 metre string and time 20 small swings. Tie a second key to the first (double the mass) and time 20 swings again: about the same. Now make the string half as long and time 20 swings once more: this time it is quicker.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'pd-heavy-faster',c:'pd-length',
  kid:'Lots of people think a heavier pigeon swings faster, because heavy things seem to fall faster. But gravity pulls a heavy pigeon harder AND a heavy pigeon is harder to get moving. The two cancel out. In the toy, 50 g, 100 g and 200 g all took the same time.',
  parent:'Your child may think a heavier weight on a pendulum swings faster, because heavy things seem to fall quickly in daily life. For a pendulum the mass does not change the period.',
  talk:'Ask: “Two children of different weights sit on identical swings. Does the heavier one go back and forth faster?” (No. Try it at the park, and count swings in 20 seconds.)'});
NEXT.misc({id:'pd-heavy-slower',c:'pd-length',
  kid:'Lots of people think a heavier pigeon swings more slowly, because it is harder to move. It IS harder to move, but gravity also pulls it down harder. The two cancel out, so the period stays the same. In the toy, 50 g, 100 g and 200 g all took the same time.',
  parent:'Your child may think a heavier weight swings more slowly because it is harder to move. The extra pull of gravity on it exactly makes up for that, so the period stays the same.',
  talk:'Ask: “Tie a coin to a string and swing it. Now tape a second coin on top. Does it swing slower? Count the swings in 20 seconds each time.” (About the same.)'});
NEXT.misc({id:'pd-wide-longer',c:'pd-length',
  kid:'Lots of people think a wider swing takes longer, because the pigeon travels farther. But on a wider swing it also moves faster, so one swing takes about the same time. In the toy, the small swing and the wider swing gave the same period.',
  parent:'Your child may think a wider swing takes more time because it covers more distance. For small swings the period does not depend on the width, because the pendulum moves faster on a wider swing.',
  talk:'Ask: “Time 20 small swings of a key on a string, then 20 wider ones. Which took longer?” (About the same. Keep the swings small.)'});
NEXT.misc({id:'pd-wide-faster',c:'pd-length',
  kid:'Lots of people think a wider swing is quicker, because the pigeon starts higher and builds up more speed. It does go faster, but it also has farther to go. The two cancel, so one swing takes about the same time. In the toy, a small and a wider swing took the same time.',
  parent:'Your child may think a wider swing takes less time because it reaches a higher speed. The extra speed is used up covering the extra distance, so for small swings the period stays the same.',
  talk:'Ask: “A wide swing goes faster. But does it also have a longer way to go? So which wins?” (They cancel out: the same time.)'});
NEXT.misc({id:'pd-half-swing',c:'pd-period',
  kid:'Lots of people count every trip from one side to the other as one swing. But ONE full swing is out AND back, to where it started. Counting both sides gives twice as many swings, and a period that is only half as big as it should be.',
  parent:'Your child may count each trip from one side to the other as a whole swing. A full swing is there and back again. Counting both sides gives twice as many swings and a period half the real size.',
  talk:'Ask: “Put your finger on the right side. Trace one full swing. Where must your finger be before you say ONE?” (Back on the right side.)'});
NEXT.misc({id:'pd-fast-thumb',c:'pd-period',
  kid:'Lots of people think a quick thumb can time one swing perfectly. But everybody is late, even Khala Zara. The delay is about 0.2 s, and it changes a little each time. On a swing of 2 s, that is one tenth of the whole time.',
  parent:'Your child may think that being quick and careful removes the timing mistake. Human reaction time is about 0.2 seconds and cannot be removed. Timing many swings makes it matter less.',
  talk:'Ask: “Hold a ruler upright and let a friend catch it between finger and thumb when you drop it without warning. How far did it fall first?” (About 20 cm is about 0.2 seconds, a typical reaction time.)'});
NEXT.misc({id:'pd-no-divide',c:'pd-period',
  kid:'Lots of people forget to divide, and call the whole time the period. But the period is the time for ONE swing. In the toy, 20 swings took about 40 s, so one swing took about 40 divided by 20, which is 2 s.',
  parent:'Your child may give the total time of many swings as the period, and forget to divide by the number of swings.',
  talk:'Ask: “You run 5 laps in 10 minutes. How long is one lap, on average?” (2 minutes. Dividing again.)'});
NEXT.misc({id:'pd-more-more-error',c:'pd-period',
  kid:'Lots of people think timing more swings means more mistakes. But your thumb makes a mistake only twice: once to start the watch and once to stop it. That is true for 1 swing or 20. So 20 swings share the same small mistake, and each swing only gets a twentieth of it.',
  parent:'Your child may think timing many swings adds a mistake for every swing. The starting and stopping mistakes happen only once, and dividing by the number of swings shares them out.',
  talk:'Ask: “If your thumb is 0.2 seconds late once, how much is that for each swing if you timed 20 swings? And if you timed only 1?” (0.01 seconds each, against 0.2 seconds.)'});
NEXT.misc({id:'pd-double-double',c:'pd-length',
  kid:'Lots of people think a string 4 times as long gives a period 4 times as long. It does not! In the toy, a string 4 times as long (25 cm to 100 cm) made the period only 2 times as long. It went from 1.0 s to 2.0 s.',
  parent:'Your child may expect the period to grow in step with the length. It grows more slowly: four times the length gives only twice the period.',
  talk:'Ask: “A string of 25 cm swings in 1 second. About how long for a string 4 times as long?” (Only 2 seconds. Test it with a key on a string.)'});
NEXT.misc({id:'pd-nothing-matters',c:'pd-length',
  kid:'Lots of people who learn that the mass does not change the period think that NOTHING does. But the length of the string does. In the toy, strings of 25 cm, 100 cm and 225 cm gave 1.0 s, 2.0 s and 3.0 s.',
  parent:'Your child may think that because the mass does not matter, no change makes a difference. The length of the string does matter.',
  talk:'Ask: “Which changes the time of a swing: the weight, the width of the swing or the string length?” (The string length.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy: Noor’s toy pigeon (the bob) hangs from a pole on a string of 25, 100 or 225 cm (default 100). Its mass is 50, 100 or 200 g (default 100).
   The swing is small (10 degrees) or wider (20 degrees). The real period is T = 2 x square root of the length in metres, so 25 cm gives 1.0 s,
   100 cm gives 2.0 s and 225 cm gives 3.0 s. The mass and the width of the swing change NOTHING in the toy (for small swings, true for a real pendulum
   to within about one part in a hundred; the wide swing is only 20 degrees). One full swing is out AND back to the starting side.
   The stopwatch: the "thumb" is late at the start and late at the stop, by a fixed list that repeats every three timings:
     timing 1: late 0.1 s at the start, 0.3 s at the stop  (the reading is 0.2 s too big)
     timing 2: late 0.3 s at the start, 0.2 s at the stop  (the reading is 0.1 s too small)
     timing 3: late 0.2 s at the start, 0.3 s at the stop  (the reading is 0.1 s too big)
   The list is counted separately for each string length and for "1 swing" or "20 swings". So the first three one-swing timings of the 100 cm string
   read 2.2 s, 1.9 s and 2.1 s. The first three 20-swing timings read 40.2 s, 39.9 s and 40.1 s, which divide to 2.01 s, 2.00 s and 2.01 s
   (1.995 shows as 2.00). For 25 cm: 1.2, 0.9, 1.1 s (one swing) and 20.2, 19.9, 20.1 s (20 swings). For 225 cm: 3.2, 2.9, 3.1 s and 60.2, 59.9, 60.1 s.
   TOY SIMPLIFICATIONS (said in the story): a timing of 20 swings is shown fast-forwarded (it takes about 8 seconds on screen, not 20 to 60 seconds);
   the pigeon is not to scale; air and friction are left out, so the pendulum never slows down. */

/* tiny pictures for the prediction buttons */
function pendIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 8 H84" stroke="#6b7480" stroke-width="7" stroke-linecap="round"/><path d="M50 8 V92" stroke="#c9c3c7" stroke-width="2.5" stroke-dasharray="4 5"/>';
  if(kind==='short'){
    s+='<path d="M50 8 L62 40" stroke="#8a6a4a" stroke-width="3.5" stroke-linecap="round"/><circle cx="64" cy="48" r="12" fill="#8e9aa6" stroke="#5d6772" stroke-width="3"/><path d="M26 12 L26 44 M26 12 L21 19 M26 12 L31 19 M26 44 L21 37 M26 44 L31 37" stroke="#2e6b2e" stroke-width="3.5" stroke-linecap="round" fill="none"/>';
  }else if(kind==='heavy'){
    s+='<path d="M50 8 L66 72" stroke="#8a6a4a" stroke-width="3.5" stroke-linecap="round"/><circle cx="68" cy="79" r="17" fill="#5d6772" stroke="#3a424b" stroke-width="3"/><circle cx="62" cy="73" r="5" fill="rgba(255,255,255,.35)"/>';
  }else{
    s+='<path d="M50 8 L57 72" stroke="#8a6a4a" stroke-width="3.5" stroke-linecap="round"/><circle cx="58" cy="79" r="11" fill="#8e9aa6" stroke="#5d6772" stroke-width="3"/><path d="M40 62 Q50 70 60 62" stroke="#7a4a12" stroke-width="3" stroke-dasharray="3 4" fill="none" stroke-linecap="round"/>';
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'sci-pendulum',title:'The Swinging Pigeon',world:'sci',scene:'garage',room:'S.2',
  concepts:['pd-period','pd-length'],
  words:['pendulum','period'],

  /* 1. the story hook: continues from Zara's "You are the problem. Your thumb is slow." A problem, not a lesson. */
  hook:[
    {who:'narrator',say:'Noor glared at her thumb as if it had told a lie. Beside her, her science fair project swung from a wooden frame: a toy pigeon on a string. It looked a lot like Mr Gurgle. Mr Gurgle did NOT like it.'},
    {who:'noor',face:'worry',say:'My thumb is NOT slow! I pressed START the second the pigeon moved, and STOP the second it came back. How can a thumb be late when it is that fast? It is a MYSTERY.'},
    {who:'zara',face:'think',holds:{zara:'stopwatch'},say:'Here is the secret, Noor: every thumb is a little late. Your eyes see, your brain says “now!”, and then your thumb moves. That takes about 0.2 seconds. And you are late TWICE: when you start the watch and when you stop it.'},
    {who:'sami',face:'wow',say:'0.2 seconds late, on a swing that takes only 2 seconds? That is one tenth of the whole swing, gone! Poor Noor. Poor pigeon.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So a scientist does not just blame her thumb. She changes the PLAN. But first, Noor, tell us what your project is really asking.'},
    {who:'noor',face:'smug',say:'My project asks: what makes the pigeon swing QUICKER? A heavier pigeon? A shorter string? Or a smaller swing? I asked Mr Gurgle. He said “Hroo.” That is not a lot of help.'},
    {who:'narrator',say:'Biscuit sat in front of the pigeon and turned her head left, right, left, right, like a tiny tennis fan. The pigeon, being made of wood, did not care. Mr Gurgle hopped away, deeply insulted.'},
    {who:'sami',face:'think',say:'I say heavier! Heavy things go fast, like my rickshaw going downhill. Noor says it is something else. Khala, who is right? Biscuit, you decide!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Noor wants one swing of the pigeon to take LESS time. She may change only ONE thing. Which change should she try?',
    c:'pd-length',truth:'short',
    opts:[
      {k:'short',label:'A shorter string',icon:pendIcon('short')},
      {k:'heavy',label:'A heavier pigeon',icon:pendIcon('heavy'),m:'pd-heavy-faster'},
      {k:'small',label:'A smaller swing',icon:pendIcon('small'),m:'pd-wide-longer'}
    ]
  },
  toyTip:'Press GO and watch the stopwatch. Try 1 swing a few times, then 20 swings. Then change the string, the mass and the swing, one at a time. Try Show the idea.',

  /* 3. the toy: the swinging pigeon and the late thumb. See the numbers above.
     Left: the pendulum (the string is drawn at 0.8 pixel for every cm). Right: the stopwatch, two bars (the real time and what the watch measured),
     and a notebook of the last three timings. "Show the idea" draws the path of one full swing, shows the real period and the exact lateness of the
     thumb, and marks the lost and extra bits of time in red. api.ran() fires once the child has timed 1 swing AND 20 swings, and has changed the string, the mass or the swing for at least one run. */
  toy:function(api){
    var st=api.state;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',MUTE='#46647f',GREEN='#2e8a4f',RED='#d0442f',ORANGE='#e8782a',BROWN='#7a4a12';
    var LENS=[25,100,225],MASSES=[50,100,200],AMPS=[10,20],SWS=[1,20],PER=[1,2,3];
    var DELAYS=[[.1,.3],[.3,.2],[.2,.3]];
    var PX=.8,PX0=120,PY0=46,FF=8;
    var RX=242,RW=272,SY=40,SH=132,TY=178,TH=106,BX0=RX+72,BW=134,BY1=137,BY2=156;
    ['happy','cheer','wow'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    function LL(){return LENS[st.li-1];}
    function MM(){return MASSES[st.mi-1];}
    function TT(){return PER[st.li-1];}
    function AA(){return AMPS[st.wi-1]*Math.PI/180;}
    function NN(){return SWS[st.ni-1];}
    function fm(R){return (R/10).toFixed(1);}
    function fp(P){return (P/100).toFixed(2);}
    function f1(x){return (Math.round(x*10)/10).toFixed(1);}

    st.li=2;st.mi=2;st.wi=1;st.ni=1;st.show=false;st.clock=0;st.cel=0;st.fl=0;st.flTxt='';st.runs=0;st.cnt={};st.log=[];
    st.d1=0;st.d2=0;st.tot=0;st.nn=1;st.R=0;st.P=0;st.TT=2;
    st.seen1=false;st.seen20=false;st.sv={L:{},m:{},w:{}};
    function reset(){st.ph='idle';st.tt=0;st.k=1;st.started=false;st.stopped=false;st.fl=0;}
    reset();
    api.cleanup=function(){st.ph='idle';};

    /* ---------- what GO does ---------- */
    function go(){
      var n,key,c,d;
      if(st.ph==='run')return;
      n=NN();key=n+'|'+LL();c=st.cnt[key]||0;d=DELAYS[c%3];st.cnt[key]=c+1;
      st.ph='run';st.tt=0;st.nn=n;st.TT=TT();st.d1=d[0];st.d2=d[1];st.tot=n*st.TT;
      st.k=n===1?1:(st.tot+.5)/FF;
      st.started=false;st.stopped=false;st.R=0;st.sw=0;
      SFX.swish();
    }
    function sayRun(prev){
      var T=f1(st.TT)+' s',e=Math.round((st.d2-st.d1)*10)/10,R=fm(st.R)+' s',P=fp(st.P)+' s',m,nud='';
      if(!st.seen20&&st.nn===1&&st.runs>=2)nud=' Now try 20 swings: use the Time stepper.';
      else if(st.seen1&&st.seen20&&!varied())nud=' Now change the string, the mass or the swing, and press GO.';
      if(!prev){
        if(st.nn===1)m='The watch says <b>'+R+'</b>, but the pigeon really takes <b>'+T+'</b>. Your thumb was '+f1(st.d1)+' s late at the start and '+f1(st.d2)+' s late at the stop. Press GO again!';
        else m='20 swings read <b>'+R+'</b>. Divide by 20 and one swing is <b>'+P+'</b>. The thumb is out by '+f1(Math.abs(e))+' s, but shared among 20 swings it hardly matters.';
      }else if(prev.L!==st.LL){
        m='The string is now <b>'+st.LL+' cm</b>, so the real period is <b>'+T+'</b> (before: '+f1(prev.t)+' s). Your reading: <b>'+(st.nn===1?R:P)+'</b>.'+nud;
      }else if(prev.n!==st.nn){
        if(st.nn===20)m='Now 20 swings: <b>'+R+'</b>, so one swing is <b>'+P+'</b>. That is much closer to the real '+T+' than a one-swing reading.'+nud;
        else m='Back to one swing: <b>'+R+'</b>. The thumb mistake matters a lot on a short time. The real period is '+T+'.'+nud;
      }else if(prev.m!==st.MM){
        m='Mass: '+prev.m+' g to '+st.MM+' g. The real period is still <b>'+T+'</b>. Your reading, <b>'+P+'</b>, wobbles only because of the thumb.'+nud;
      }else if(prev.w!==st.WW){
        m='Swing: '+(prev.w===1?'small':'wider')+' to '+(st.WW===1?'small':'wider')+'. The real period is still <b>'+T+'</b>. Your reading, <b>'+P+'</b>, wobbles only because of the thumb.'+nud;
      }else if(st.nn===1){
        m='New reading: <b>'+R+'</b>. Same pigeon, same string! The thumb was '+f1(st.d1)+' s late at the start and '+f1(st.d2)+' s late at the stop.'+nud;
      }else{
        m='Again: <b>'+R+'</b> divided by 20 is <b>'+P+'</b>. Twenty-swing answers stay close together.'+nud;
      }
      api.say(m,'zara');
    }
    function varied(){return Object.keys(st.sv.L).length>1||Object.keys(st.sv.m).length>1||Object.keys(st.sv.w).length>1;}
    function finish(){
      var prev=st.log[0];
      st.R=Math.round((st.tot+st.d2-st.d1)*10);st.P=Math.round(st.R*10/st.nn);
      st.ph='done';st.k=1;st.runs++;st.cel=1.6;
      st.WW=st.wi;st.MM=MM();st.LL=LL();
      if(st.nn===1)st.seen1=true;else st.seen20=true;
      st.sv.L[st.LL]=1;st.sv.m[st.MM]=1;st.sv.w[st.WW]=1;
      sayRun(prev);
      st.log.unshift({L:st.LL,m:st.MM,w:st.WW,n:st.nn,R:st.R,P:st.P,t:st.TT});
      if(st.log.length>3)st.log.pop();
      SFX.ding();if(st.nn===20)SFX.sparkle();
      /* the idea has been shown once the child has timed 1 swing AND 20 swings, and has changed the string, the mass or the swing for at least one run */
      if(st.seen1&&st.seen20&&varied())api.ran({n:st.nn,L:st.LL,m:st.MM,R:st.R,P:st.P,runs:st.runs});
    }

    api.stepper('String: 25, 100 or 225 cm',1,3,2,function(v){st.li=v;reset();SFX.pop();});
    api.stepper('Mass: 50, 100 or 200 g',1,3,2,function(v){st.mi=v;reset();SFX.pop();});
    api.stepper('Swing: small or wider',1,2,1,function(v){st.wi=v;reset();SFX.pop();});
    api.stepper('Time: 1 swing or 20',1,2,1,function(v){st.ni=v;reset();SFX.pop();});
    api.button('⏱ GO!',go,'go big');
    api.toggle('💡 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(x>=0&&x<=236&&y>=36&&y<=288)go();}});

    api.onTick(function(dt){
      var prev,w,wp;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.fl>0)st.fl-=dt;
      if(st.ph==='run'||st.ph==='done'){
        prev=st.tt;st.tt+=dt*st.k;
        if(st.ph==='run'){
          if(!st.started&&st.tt>=st.d1){st.started=true;st.fl=.5;st.flTxt='START!';SFX.pop();}
          w=Math.floor(st.tt/st.TT+1e-9);wp=Math.floor(prev/st.TT+1e-9);
          if(w>wp&&w<=st.nn)SFX.tap();
          if(!st.stopped&&st.tt>=st.tot+st.d2){st.stopped=true;st.fl=.5;st.flTxt='STOP!';SFX.pop();finish();}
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
      return x0+w;
    }
    function theta(){
      if(st.ph==='idle')return AA();
      return AA()*Math.cos(2*Math.PI*st.tt/TT());
    }
    function drawScene(){
      var len=LL()*PX,th=theta(),bx=PX0+len*Math.sin(th),by=PY0+len*Math.cos(th),s=spr('gurgle',st.ph==='run'?'wow':'happy'),k,a,x,y;
      /* the frame: two posts and a beam */
      ctx.fillStyle='#b07a48';rr2(4,36,10,252,3);ctx.fill();rr2(226,36,10,252,3);ctx.fill();
      ctx.fillStyle='#8a5a30';rr2(2,32,236,14,5);ctx.fill();
      if(st.show){
        line2(PX0,PY0,PX0,PY0+len+24,'rgba(23,57,92,.35)',2,[5,5]);
        ctx.strokeStyle=BROWN;ctx.lineWidth=3;ctx.setLineDash([2,6]);ctx.lineCap='round';ctx.beginPath();
        for(k=0;k<=24;k++){a=-AA()+2*AA()*k/24;x=PX0+len*Math.sin(a);y=PY0+len*Math.cos(a);if(k)ctx.lineTo(x,y);else ctx.moveTo(x,y);}
        ctx.stroke();ctx.setLineDash([]);
        circ(PX0+len*Math.sin(AA()),PY0+len*Math.cos(AA()),5,GREEN,'#ffffff',2);
        circ(PX0-len*Math.sin(AA()),PY0+len*Math.cos(AA()),5,ORANGE,'#ffffff',2);
      }
      line2(PX0,PY0,bx,by,'#5b3d22',3);
      circ(PX0,PY0,5,'#4a4a4a','#222222',1.5);
      ctx.save();ctx.translate(bx,by);ctx.rotate(-th);
      if(s)ctx.drawImage(s,-26,-8,52,52);else circ(0,16,16,'#8e9aa6','#5d6772',2);
      rr2(-27,30,54,22,7);ctx.fillStyle='rgba(255,253,246,.96)';ctx.fill();ctx.strokeStyle='#b89868';ctx.lineWidth=2;ctx.stroke();
      txt(MM()+' g',0,47,17,INK,'center');
      ctx.restore();
    }
    function drawWatch(){
      var val,lab,digits,P=st.P,ln;
      panel(RX,SY,RW,SH,CREAM,'#cfae86');
      txt('stopwatch',RX+12,SY+22,17,MUTE,'left');
      if(st.ph==='run')lab='swing '+Math.min(st.nn,Math.floor(st.tt/st.TT)+1)+' of '+st.nn;
      else if(st.ph==='done')lab=st.nn+(st.nn===1?' swing':' swings');
      else lab=NN()+(NN()===1?' swing':' swings');
      txt(lab,RX+RW-12,SY+22,17,INK,'right');
      if(st.ph==='idle')val=0;
      else if(st.ph==='done')val=st.R/10;
      else if(!st.started)val=0;
      else val=Math.min(st.tt,st.tot+st.d2)-st.d1;
      val=Math.max(0,val);
      digits=(Math.floor(val*10+1e-6)/10).toFixed(1)+' s';
      txt(digits,RX+12,SY+60,38,INK,'left');
      if(st.fl>0)txt(st.flTxt,RX+RW-12,SY+58,22,RED,'right');
      if(st.ph==='done'){
        ln=st.nn===1?'one swing: '+fp(P)+' s':'÷ 20 = '+fp(P)+' s';
        txt(ln,RX+12,SY+84,20,BROWN,'left');
      }else if(st.ph==='run'&&st.nn===20)txt('fast-forward!',RX+12,SY+84,20,MUTE,'left');
      drawBars();
    }
    function drawBars(){
      var s,wr,wa,x1,x2,run=st.ph!=='idle';
      txt('real',RX+12,BY1+11,17,MUTE,'left');txt('watch',RX+12,BY2+11,17,MUTE,'left');
      rr2(BX0,BY1,BW,10,4);ctx.fillStyle='rgba(70,100,127,.12)';ctx.fill();
      rr2(BX0,BY2,BW,10,4);ctx.fill();
      if(!run)return;
      s=BW/st.tot;
      wr=Math.min(st.tt,st.tot)*s;
      if(wr>1){rr2(BX0,BY1,wr,10,4);ctx.fillStyle=GREEN;ctx.fill();}
      if(st.started){
        x1=st.d1*s;x2=Math.min(st.tt,st.tot+st.d2)*s;wa=Math.max(2,x2-x1);
        rr2(BX0+x1,BY2,wa,10,4);ctx.fillStyle=ORANGE;ctx.fill();
        if(st.show){
          ctx.fillStyle=RED;ctx.fillRect(BX0,BY2,Math.max(2,x1),10);
          if(st.tt>st.tot)ctx.fillRect(BX0+BW,BY2,Math.max(2,Math.min(st.tt-st.tot,st.d2)*s),10);
        }
      }
    }
    function drawTable(){
      var k,r,y,cols=[RX+8,RX+74,RX+132,RX+198];
      panel(RX,TY,RW,TH,CREAM,'#cfae86');
      if(st.show){
        txt('true period: '+f1(TT())+' s',RX+12,TY+26,20,GREEN,'left');
        if(st.ph==='idle'){
          txt('Press GO to see how',RX+12,TY+54,18,MUTE,'left');txt('late the thumb is.',RX+12,TY+76,18,MUTE,'left');
        }else{
          txt('start late: '+f1(st.d1)+' s',RX+12,TY+54,20,RED,'left');
          txt('stop late: '+f1(st.d2)+' s',RX+12,TY+76,20,RED,'left');
          if(st.ph==='done')txt('watch is off by '+((st.d2-st.d1)>0?'+':'-')+f1(Math.abs(st.d2-st.d1))+' s',RX+12,TY+98,18,BROWN,'left');
        }
        return;
      }
      txt('string',cols[0],TY+22,17,MUTE,'left');txt('mass',cols[1],TY+22,17,MUTE,'left');txt('swings',cols[2],TY+22,17,MUTE,'left');txt('period',cols[3],TY+22,17,MUTE,'left');
      if(!st.log.length){txt('Your timings appear here.',RX+12,TY+60,18,MUTE,'left');return;}
      for(k=0;k<st.log.length;k++){
        r=st.log[k];y=TY+46+k*23;
        if(k===0&&st.ph==='done'){rr2(RX+4,y-17,RW-8,23,6);ctx.fillStyle='rgba(255,225,150,.6)';ctx.fill();}
        txt(r.L+' cm',cols[0],y,17,INK,'left');txt(r.m+' g',cols[1],y,17,INK,'left');txt('×'+r.n,cols[2],y,17,INK,'left');txt(fp(r.P)+' s',cols[3],y,17,INK,'left');
      }
    }
    function caption(){
      if(st.ph==='idle')return 'Press GO and let the pigeon swing!';
      if(st.ph==='run')return st.nn===20?'Fast-forward: 20 swings!':(st.started?'Timing… watch the thumb!':'Let go! The thumb is getting ready…');
      return st.nn===1?'The watch says '+fm(st.R)+' s. Try again!':'20 swings: '+fm(st.R)+' s ÷ 20 = '+fp(st.P)+' s';
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340),face,bounce,s,x;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,288,520,52);ctx.fillStyle='#a8683a';ctx.fillRect(0,288,520,5);
      drawScene();
      drawWatch();
      drawTable();
      x=chip('String: '+LL()+' cm',6,24,'left',CREAM,INK,18)+8;
      x=chip('Mass: '+MM()+' g',x,24,'left',CREAM,INK,18)+8;
      chip('Swing: '+(st.wi===1?'small':'wider'),x,24,'left',CREAM,INK,18);
      if(st.show)chip('one swing = there and back',6,303,'left','rgba(255,236,196,.97)',BROWN,17);
      face=st.cel>0?'cheer':(st.ph==='run'?'wow':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('gurgle',face);if(s)ctx.drawImage(s,462,290-bounce,48,48);
      chip(caption(),230,330,'center','rgba(255,236,196,.97)',BROWN,18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head;
      head=p==='short'?'You guessed <b>a shorter string</b>, and you were right!':(p==='heavy'?'You guessed <b>a heavier pigeon</b>. Not this time!':'You guessed <b>a smaller swing</b>. Not this time!');
      return head+' Of the three changes, only the length of the string changed the time. Heavier or lighter, wider or smaller: the time stayed the same.';}},
    {who:'zara',face:'cheer',say:'Noor’s toy pigeon on its string is a {{pendulum}}: a weight hanging from a string that swings from side to side. The time for ONE full swing, out and back to where it started, is its {{period}}.'},
    {who:'noor',face:'think',say:'So that is why my numbers jumped! In the toy, the first three one-swing readings for the 100 cm string go 2.2 s, 1.9 s and 2.1 s. The pigeon really takes 2.0 s. My thumb is late at the start AND at the stop, by a different amount each time.'},
    {who:'zara',face:'smug',say:'Now time <b>20 swings</b> and divide by 20. The toy’s first three 20-swing readings go 40.2 s, 39.9 s and 40.1 s. That is 2.01 s, 2.00 s and 2.01 s. The thumb is still out by up to 0.2 s, but that mistake is now shared among 20 swings.'},
    {who:'sami',face:'wow',say:'One mistake of 0.2 s, shared by 20 swings, is only about 0.01 s for each swing! Like 20 friends sharing one samosa. Everybody gets a crumb, and nobody even notices.'},
    {who:'noor',face:'smug',say:'And the strings! In the toy, 25 cm swings in 1.0 s, 100 cm in 2.0 s and 225 cm in 3.0 s. A longer string takes longer. But 4 times the string made only 2 times the period. The period grows more slowly than the string!'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The pigeon’s {{mass}} (how much stuff it is made of) was 50 g, 100 g or 200 g. The period stayed the same. A small swing and a wider one took the same time too, if both stay small. Only the string length changed it.'},
    {who:'noor',face:'happy',say:'And Sami’s plane trick still helps. Time 20 swings three times, then take the {{mean}}: about 2.0 s. Repeat AND time many swings! (The toy fast-forwards the 20 swings, so nobody waits 40 seconds.)'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why is my thumb always late?',a:'Your eyes see the pigeon. Your brain decides “now!”. Then a message must reach your thumb, and your thumb must move. That chain takes about 0.2 seconds for nearly everybody. Being late to start makes the time too short, and being late to stop makes it too long. They partly cancel, but not exactly, so the watch is a little out. You can feel it: a ruler dropped by a friend falls about 20 cm before your fingers catch it. A quick thumb is only a little quicker.'},
    {q:'But why does the heavy pigeon not swing slower?',a:'Gravity (the pull of the Earth on everything near it) pulls a heavy pigeon down harder. But a heavy pigeon is also harder to get moving. The two effects cancel out exactly. A big stone and a small stone dropped together also land together, if the air does not get in the way.'},
    {q:'But why does a longer string take longer?',a:'On a longer string the pigeon has farther to go on every swing. At the same angle, gravity pulls it along its path just as hard as on a short string. A longer path takes more time. But the pigeon speeds up as it goes, so a path 4 times as long takes only 2 times as long.'},
    {q:'But why do old clocks use a pendulum?',a:'Because its period stays steady. Even if the swings get a little bigger or smaller, a small swing keeps the same period. So the tick, tock, tick, tock keeps its beat. (Swing a real pendulum VERY wide, like a quarter of a turn, and it gets a bit slower. The toy’s swings are small.)'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'pd-period',uses:['period'],q:'The pigeon swings out and back once every 2 seconds. The time for one full swing is called the ___.',
      bank:['period','length','frequency'],a:'period',
      why:'The time for one full swing, out and back, is the period. The length is how long the string is. Frequency counts how many swings happen every second.'},
    {c:'pd-period',q:'Sami says: “I will use my fastest thumb and time just ONE swing.” Zara says: “Time 20 swings.” Who is right?',
      opts:[{t:'Sami: a thumb that quick makes no mistake at all',m:'pd-fast-thumb'},{t:'Sami: more swings mean more mistakes, so one is best',m:'pd-more-more-error'},'Zara: every thumb is late, so 20 swings share that'],a:2,
      why:'Every thumb is late, even a quick one: about 0.2 s. On one swing of 2 s that is a big mistake. The thumb makes a mistake only when it starts and when it stops, however many swings you time. So 20 swings share the same mistake, and each swing gets only a twentieth of it.'},
    {type:'teach',c:'pd-length',q:'(Biscuit watches a light pigeon and a heavy pigeon swing on two strings of the SAME length. “Mrrow? Which one takes less time?”) What do you teach her?',
      opts:[{t:'The heavy one: gravity pulls it down harder',m:'pd-heavy-faster'},'Neither: they take the same time for one swing',{t:'The light one: a heavy pigeon is harder to move',m:'pd-heavy-slower'}],a:1,
      why:'Gravity pulls a heavy pigeon harder, but a heavy pigeon is also harder to get moving. The two effects cancel out, so the mass does not change the period. In the toy, 50 g, 100 g and 200 g all took the same time.'},
    {c:'pd-length',q:'Noor lets the pigeon swing a little, and then a bit wider, on the same string. What happens to the period?',
      opts:[{t:'It gets longer: the wide swing has farther to go',m:'pd-wide-longer'},{t:'It gets shorter: a bigger swing builds up more speed',m:'pd-wide-faster'},'It stays the same: wider, but it also goes faster'],a:2,
      why:'On a wider swing the pigeon does travel farther, but it also moves faster. So the time for one swing stays about the same. In the toy, the small swing and the wider swing gave the same period. This works for small swings: a VERY wide swing is a little slower.'},
    {type:'num',c:'pd-period',uses:['period'],q:'Sami times a playground swing. He counts every arrival at a side, left OR right, as one swing. He counts 10 arrivals in 20 seconds. What is the real period? Dial the seconds.',
      a:4,unit:'seconds',min:0,max:20,step:1,wrong:{'2':'pd-half-swing','20':'pd-no-divide'},
      why:'One full swing is out AND back. Every arrival at a side is only half a swing, so his 10 arrivals are 5 full swings. 20 seconds divided by 5 swings is 4 seconds. The period is the time for one full swing, not the whole time.'},
    {type:'num',hard:true,c:'pd-length',q:'A pendulum with a 225 cm string has a period of 3 seconds. A pendulum with a string 4 times as long (900 cm) would have a period of how many seconds? Dial the seconds.',
      a:6,unit:'seconds',min:0,max:15,step:1,wrong:{'12':'pd-double-double','3':'pd-nothing-matters'},
      why:'A longer string takes longer, but not in step. 4 times the string gives only 2 times the period, so 3 s becomes 6 s. A period of 12 s would need a string 16 times as long. And 3 s again would mean the length did not matter, but it does.'}
  ],

  more:[
    {type:'num',c:'pd-period',q:'A long pendulum makes 10 full swings in 30 seconds. What is its period? Dial the seconds.',
      a:3,unit:'seconds',min:0,max:40,step:1,wrong:{'30':'pd-no-divide'},
      why:'The period is the time for ONE swing: 30 ÷ 10 = 3 seconds. The 30 seconds is the time for all ten.'},
    {c:'pd-period',q:'Noor lets the pigeon go from the left side. When has it made ONE full swing?',
      opts:[{t:'When it first reaches the right side',m:'pd-half-swing'},'When it gets back to the left side again','When it passes the middle the first time'],a:1,
      why:'One full swing is out AND back, to where it started. Reaching the other side is only half a swing.'},
    {c:'pd-length',q:'Sami wants a pendulum to tick more slowly, with a longer period. What should he change?',
      opts:[{t:'Hang a heavier weight on it',m:'pd-heavy-slower'},{t:'Let it swing a tiny bit wider',m:'pd-wide-longer'},'Hang it from a longer string'],a:2,
      why:'Only the string length changes the period here: a longer string gives a longer period. The mass and a slightly wider swing do not.'},
    {type:'num',c:'pd-length',q:'A pendulum with a 100 g weight has a period of 2 seconds. Noor swaps it for a 200 g weight on the same length of string. What is the period now?',
      a:2,unit:'seconds',min:0,max:10,step:1,wrong:{'4':'pd-heavy-slower','1':'pd-heavy-faster'},
      why:'The period stays 2 seconds. It depends on the length of the string, not on the mass.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {c:'mz-reading',uses:['parallax'],q:'Sami reads the water in a measuring jug while he stands up and looks down at it from above. What happens to his reading?',
      opts:[{t:'It is exactly right: looking down is the careful way',m:'mz-look-down'},'It is too high: the water seems higher on the scale',{t:'It is the same from anywhere: the water stays where it is',m:'mz-any-angle'}],a:1,
      why:'From above, your line of sight crosses the scale at the wrong mark, so the water seems higher than it really is. That is parallax. The water does not move, but the reading does. Put your eye level with the water.'},
    {c:'rp-anomaly',uses:['anomaly'],q:'Biscuit’s toy mouse runs a short race 5 times. Her times are 8 s, 9 s, 8 s, 9 s and 20 s. The 20 s was a slip on a wet floor. What should Noor do with it?',
      opts:[{t:'Leave it out quietly, so the results look neat',m:'rp-drop-quiet'},{t:'Keep it in: every result must always go into the mean',m:'rp-keep-all'},'Leave it out of the mean, and say why you did'],a:2,
      why:'The 20 s is an anomaly, and there is a reason for it: the slip. A checked anomaly can be left out of the mean, but only if you say so out loud. Hiding a result quietly is cheating, and keeping a result you know went wrong gives a mean that is too big.'},
    {c:'ss-orbit',q:'Biscuit rides on the Earth for one whole trip round the Sun. About how long does that trip take?',
      opts:[{t:'About one day, 24 hours',m:'ss-spin-orbit'},'About one year, 365 days','About one month, about 30 days'],a:1,
      why:'The Earth goes once round the Sun in about 365 days, one year. One spin on its own axis takes 24 hours and gives us a day and a night. A month is about how long the Moon takes to go round the Earth.'},
    {c:'wr-measure',q:'Noor shakes a rope so that her hand goes up and down 3 times every second. What is the frequency of her waves?',
      opts:[{t:'3 metres: how tall each wave is',m:'wr-freq-height'},'3 seconds: how long one wave takes','3 hertz: three waves every second'],a:2,
      why:'Frequency counts how many waves pass a point every second, and it is measured in hertz. Three up-and-down shakes every second make 3 hertz. The height of a wave is its amplitude, not its frequency.'}
  ],

  gadget:{id:'pendulum',name:'The Pigeon Pendulum',line:'Back home, Khala Zara hangs a little pendulum from a beam. “One full swing, out and back, is its period. Time twenty swings and divide, and your thumb hardly matters. Heavy or light, it keeps the same beat. And no, Mr Gurgle, you are NOT a good test weight.”'},

  /* the cliffhanger: leads into chapter 4 (Sami’s red plane and Zara’s “what ELSE did you change?”) */
  next:{
    beats:[
      {who:'narrator',say:'Noor wrote: “The period depends on the length of the string, not on the mass.” Then feet pounded across the floor. Sami burst into the garage with a red paper plane, a blue one and a very big grin.'},
      {who:'sami',face:'cheer',say:'I painted my plane RED and it flew farther than the blue one! I threw them both! Red planes are FASTER, Khala. I am going to win the Golden Spanner!'},
      {who:'narrator',scene:'school',say:'Zara took the two planes to Ms Amna’s school lab and held them side by side. Biscuit sniffed at them. The red plane was bigger than the blue one. It was cut from the big sheet of paper, and the blue one from the small sheet.'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Sami… what ELSE did you change?'}
    ],
    teaser:'Next: the Fair Test'
  }
});
})();
