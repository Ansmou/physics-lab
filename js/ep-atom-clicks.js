/* Physics Lab: World 5 "Inside the Atom", chapter 4 of 7, "The Clicking Counter" (radioactive atoms, the Geiger counter and background radiation).
   Serial: "The Case of the Clicking Counter" (the serial name lives in the engine). Room 5.2.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'radioactive',w:'radioactive',say:'RAY-dee-oh-AK-tiv',room:'5.2',
  mean:'An atom is radioactive when its nucleus is unstable (wobbly). One day the nucleus changes by itself and throws out a tiny particle or ray.',
  ex:'The granite doorstep has a few radioactive atoms in it, so the counter clicks a little more next to it.',
  root:'“Radio” comes from an old word for a ray. “Active” means doing something. So radioactive means “sending out rays all by itself”.',
  ur:'تابکار',
  formal:'A radioactive nuclide has an unstable nucleus. It decays spontaneously and at random, giving out ionising radiation (alpha particles, beta particles or gamma rays) and often turning into a different nuclide. The decay cannot be started, stopped or speeded up by heating, cooling or squeezing the sample, and the moment at which one particular nucleus decays cannot be predicted.'});
PL.word({id:'geiger-counter',w:'Geiger counter',say:'GY-ger COUNT-er',room:'5.2',
  mean:'A box with a tube on a cable. It makes a CLICK for each radioactive ray or particle that gets into the tube. It does not catch every one, but it catches plenty.',
  ex:'Zara’s Geiger counter clicked about 24 times a minute on the roof, with nothing special near it.',
  root:'It is named after Hans Geiger, a scientist who helped to build the first ones about a hundred years ago.',
  ur:'گائیگر کاؤنٹر',
  formal:'A Geiger counter detects ionising radiation. The Geiger-Müller tube holds a gas at low pressure. When radiation enters the tube it ionises the gas and a short pulse of current flows. The pulses are counted, and can be heard as clicks. The result is a count rate, for example in counts per minute. A Geiger counter does not detect every particle or ray that passes, especially gamma rays.'});
PL.word({id:'background-radiation',w:'background radiation',say:'BAK-ground ray-dee-AY-shun',room:'5.2',
  mean:'The tiny amount of radioactive radiation that is always around us. It comes from rocks, soil, air, food and space. It is natural, and the risk from these tiny amounts is very low.',
  ex:'Even in the cellar, the counter clicked about 16 times a minute because of background radiation.',
  root:'The background is what is all around the main thing, like a quiet hum behind a conversation. This radiation is always there in the background.',
  ur:'پس منظر کی تابکاری',
  formal:'Background radiation is the low level of ionising radiation that is always present in the environment. Its sources include radon gas in the air, rocks and soil (granite has more than many rocks), building materials, food and drink, cosmic rays from space, and a small amount from human activity such as medical X-rays. A count rate measured near a radioactive source must be corrected by subtracting the background count rate.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ck-background',name:'Background radiation: unstable atoms are all around us',world:'atom',room:'5.2',
  sum:'A radioactive atom has an unstable nucleus. One day it changes by itself and throws out a particle or ray, and a Geiger counter clicks when one gets into its tube. Even with nothing special near it, the counter clicks about 24 times a minute on the roof. This is background radiation: it comes from rocks, soil, air, food and space. It is natural, always there, and very low risk in these tiny amounts. In Zara’s house the granite doorstep clicks more and the cellar clicks less.',
  dinner:'A Geiger counter keeps clicking in an empty cellar with nothing special near it. Is it broken? Where do the clicks come from? (It is not broken. Natural radioactive atoms in the walls, air and food, and rays from space, set it off. This is background radiation.)',
  home:'There is nothing to touch or collect for this one, and never go looking for radioactive things. Instead, with a grown-up, watch a short video of a Geiger counter in a school lab. Notice how it clicks even when nothing special is near it, and ask your science teacher if you can hear a real one.'});
NEXT.concept({id:'ck-random',name:'The clicks are random: use an average of several minutes',world:'atom',room:'5.2',
  sum:'The clicks come at random moments, so the count in one minute jumps about: on the roof it can be anything from about 15 to 35. To find the usual rate, count for several minutes and take the average (add the counts, then divide by the number of minutes). Different places have different averages. A count far above the usual background, such as hundreds a minute, means a radioactive source is close.',
  dinner:'A counter gives 22, 27 and 26 clicks in three minutes. What is the average, and why do we count for several minutes instead of just one? (The average is 25 a minute. One minute is random and can jump about. An average of several minutes is steadier.)',
  home:'Count the rickshaws, cars or birds that pass your window in one minute, five times. Write down the five numbers: they will all be different. Add them up and divide by five to find the average. Which would you trust more to say how busy the road is: one minute, or the average?'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ck-broken',c:'ck-background',
  kid:'Lots of people think a counter that clicks with nothing near it must be broken. But it is working perfectly! It is hearing natural background radiation. In the toy it clicked in every place, and a different amount in different places.',
  parent:'Your child may think a Geiger counter that clicks when nothing special is near it is faulty, rather than detecting natural background radiation.',
  talk:'Ask: “The counter clicked in the cellar and on the roof. If it were just broken, would it click a different amount in different places? Did it?”'});
NEXT.misc({id:'ck-needs-source',c:'ck-background',
  kid:'Lots of people think every click means a special radioactive thing is close by. But natural radioactive atoms are in rocks, soil, air and food, and rays come from space too. A few clicks every minute are normal, and the toy counter clicked everywhere.',
  parent:'Your child may think that every click means a radioactive source is hidden nearby, instead of there being a natural level of background radiation everywhere.',
  talk:'Ask: “If the counter only clicked near a special thing, what would it do in an empty room? What did the toy counter do in the cellar?”'});
NEXT.misc({id:'ck-sun',c:'ck-background',
  kid:'Lots of people think the clicks come from sunshine. But ordinary sunlight does not set off a Geiger counter. Some background rays do come from space, but many come from the ground and the air. In the toy, the sunny roof gave fewer clicks than the granite doorstep.',
  parent:'Your child may think background radiation comes from the Sun or from sunlight, rather than mostly from rocks, soil, air and food, with a part from space.',
  talk:'Ask: “The counter still clicked in the cellar, where no sunshine reaches. So can the Sun be the only reason for the clicks?”'});
NEXT.misc({id:'ck-deep-most',c:'ck-background',
  kid:'Lots of people think a deep, dark place must give the most clicks. But in Zara’s house the cellar gave the FEWEST. Its thick floor blocks some of the rays that come down from space. (Cellars in other houses can be different.)',
  parent:'Your child may think that a deep, dark place such as a cellar must be the most radioactive. In the toy the cellar had the lowest count, because its thick floor blocks some rays from space. Real cellars can differ, for example if they collect radon, a natural gas.',
  talk:'Ask: “Which place gave the most clicks, and which the fewest? Was it the deepest place that clicked the most?”'});
NEXT.misc({id:'ck-glow',c:'ck-background',
  kid:'Lots of people think radioactive things always glow in the dark. But most do not! The granite doorstep has radioactive atoms in it, and it does not glow at all. You cannot see, hear or feel radioactive rays, which is why we use a counter.',
  parent:'Your child may think that “radioactive” means glowing, or that a radioactive thing can be spotted by its glow.',
  talk:'Ask: “The stone doorstep clicked the most, but did it glow? How can we find out if something is radioactive, if we cannot see it?”'});
NEXT.misc({id:'ck-danger',c:'ck-background',
  kid:'Lots of people think anything radioactive is dangerous. But radioactive atoms are in rocks, soil, bananas and even in us, and background radiation is tiny. Harm comes from a LOT of radiation, so the amount matters. You will learn more about that later.',
  parent:'Your child may think that anything radioactive, even a banana or a stone step, is dangerous, instead of understanding that the amount matters and background radiation is tiny.',
  talk:'Ask: “There is a little radioactivity in bananas, stone and even in us. Why do we not need to worry about it? What would be different with a very strong source?”'});
NEXT.misc({id:'ck-food-none',c:'ck-background',
  kid:'Lots of people think food and living things have no radioactive atoms. But bananas, potatoes, nuts and even our own bodies have a very small amount, mostly of a natural kind of potassium. It is far too little to matter.',
  parent:'Your child may think only rocks or special materials are radioactive and that food and our own bodies contain no radioactive atoms at all.',
  talk:'Ask: “The counter gave about the same near the bananas as on the roof. Does that mean bananas have none at all, or too little for the counter to notice?”'});
NEXT.misc({id:'ck-one-count',c:'ck-random',
  kid:'Lots of people think one count tells you the true number. But the counts jump about: in the toy, the same place gave different counts from one minute to the next, and that is normal. An average of several minutes is much steadier.',
  parent:'Your child may think a single count is the true rate, or that a count a little above the usual means a source is near, instead of seeing that counts are random and need averaging.',
  talk:'Ask: “You counted 31 clicks in one minute, and 22 in the next. Which one is right? What could you do to get a better answer?” (Count for several minutes and take the average.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
/* the true average clicks a minute at each place the toy can count in: roof, garden soil, granite doorstep, cellar, bananas */
var MEAN=[24,30,42,16,25];
var M_ROOF=MEAN[0],M_SOIL=MEAN[1],M_GRAN=MEAN[2],M_CELL=MEAN[3],M_BAN=MEAN[4];
/* one minute really is random: the toy draws each minute's count from a Poisson spread around the average (so the roof gives anything from about 15 to 35) */

/* tiny pictures for the prediction buttons */
function placeIcon(kind,label,col){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',k,an;
  if(kind==='roof'){
    s+='<rect x="8" y="6" width="84" height="64" rx="8" fill="#cfe9f8"/><rect x="8" y="52" width="84" height="18" rx="6" fill="#d98b5f"/>';
    for(k=0;k<8;k++){an=k*Math.PI/4;s+='<line x1="'+(66+Math.cos(an)*14).toFixed(1)+'" y1="'+(26+Math.sin(an)*14).toFixed(1)+'" x2="'+(66+Math.cos(an)*21).toFixed(1)+'" y2="'+(26+Math.sin(an)*21).toFixed(1)+'" stroke="#ffb703" stroke-width="3.5" stroke-linecap="round"/>';}
    s+='<circle cx="66" cy="26" r="11" fill="#ffd166"/>';
  }else if(kind==='granite'){
    s+='<rect x="8" y="6" width="84" height="64" rx="8" fill="#ead7b0"/><rect x="14" y="34" width="72" height="34" rx="6" fill="#9aa0a8" stroke="#6b7480" stroke-width="2.5"/>';
    s+='<circle cx="28" cy="46" r="3" fill="#d8a6a0"/><circle cx="46" cy="58" r="3" fill="#4a4f57"/><circle cx="62" cy="44" r="3.5" fill="#f2f2f2"/><circle cx="74" cy="58" r="3" fill="#d8a6a0"/><circle cx="36" cy="60" r="2.5" fill="#f2f2f2"/><circle cx="54" cy="50" r="2.5" fill="#4a4f57"/>';
  }else{
    s+='<rect x="8" y="6" width="84" height="64" rx="8" fill="#3b4a60"/><rect x="8" y="6" width="84" height="16" rx="6" fill="#aab4bd"/><path d="M20 22 l-6 -14 M40 22 l-6 -14 M60 22 l-6 -14 M80 22 l-6 -14" stroke="#8e9aa6" stroke-width="3"/>';
    s+='<rect x="8" y="56" width="84" height="14" rx="5" fill="#55657e"/><rect x="58" y="36" width="24" height="22" rx="3" fill="#b07a43" stroke="#7a5228" stroke-width="2"/>';
  }
  s+='<rect x="8" y="76" width="84" height="18" rx="9" fill="#fff6dc" stroke="#b89868" stroke-width="2"/>';
  s+='<text x="50" y="90" text-anchor="middle" font-size="14" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'atom-clicks',title:'The Clicking Counter',world:'atom',room:'5.2',
  concepts:['ck-background','ck-random'],
  words:['radioactive','geiger-counter','background-radiation'],

  /* 1. the story hook: picks up from Sami running round the roof ("We are SURROUNDED!"). A problem, not a lesson. */
  hook:[
    {who:'narrator',say:'Sami stopped running only when he ran out of puff. Mr Gurgle had flown off the water tank in shock. Biscuit’s fur had puffed up to twice her size. And the counter went on clicking: click... click-click... click.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Surrounded by WHAT, Sami? Running around does not make it click more. The clicks must come from somewhere. A detective does not shout. She counts.'},
    {who:'sami',face:'wow',say:'I AM counting! That was Kevin. That was Kevin’s cousin. And that one was Kevin again. Khala, how many Kevins are there?'},
    {who:'noor',face:'smug',say:'A single click tells us nothing. We need a proper test: count the clicks for one whole minute, in different places, and write the numbers down. In a notebook, Sami. With a pencil.'},
    {who:'zara',face:'smug',say:'Five places: the roof, the garden soil, the doorstep (made of granite, a hard rock), the cellar and a bunch of bananas. The cellar is the room under our house, below a thick floor. Yes, bananas. A detective counts, she does not judge.'},
    {who:'narrator',say:'Mr Gurgle landed on the counter and pecked its dial. “Hroo.” (Translation: “It clicks like a seed. Is it a seed?”) Zara lifted him off. “The dial is not lunch.”'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'One minute is a long wait, so the toy runs the clock fast: a whole minute passes in four seconds. This counter is pretend, but real ones click at random moments like this too.'},
    {who:'sami',face:'think',say:'Rocks, soil, a dark cellar, bananas... which place clicks the MOST? I cannot guess! Biscuit votes for the bananas. She will not say why.'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara will count clicks in five places. Which of these three places will give the <b>most</b> clicks every minute?',
    c:'ck-background',truth:'granite',
    opts:[
      {k:'sun',label:'The open roof, in the Sun',icon:placeIcon('roof','Roof','#2a6aa8'),m:'ck-sun'},
      {k:'granite',label:'The granite doorstep',icon:placeIcon('granite','Doorstep','#4a4f57')},
      {k:'deep',label:'The cellar, deep under the house',icon:placeIcon('cellar','Cellar','#3b4a60'),m:'ck-deep-most'}
    ]
  },
  toyTip:'Use Place to move the probe, and count a few minutes at each spot. Then try Show the idea and the Mystery spot game.',

  /* 3. the toy: a pretend Geiger counter and a probe that sits in one of five places.
     The true average clicks a minute are 24 (open roof), 30 (garden soil), 42 (granite doorstep), 16 (cellar) and 25 (bananas).
     Each minute's count is random (Poisson), so one minute on the roof gives anything from about 15 to 35.
     COUNT 1 MINUTE: one minute passes in 4 seconds of play (a 15 times faster clock; the clicks come at random moments within it).
     COUNT 5 MINUTES: five minutes, each in 1.1 seconds. The table shows the average of every count made at each place and a dot for each of the last 8 counts.
     api.ran() fires when two places have 3 or more minutes counted in all (the toy remembers this even if the table is cleared), or after a Mystery game win.
     Mystery spot game: Zara hides the probe in the roof, soil, doorstep or cellar (bananas are left out, they look like the roof).
     The table turns into Zara's notebook with the four usual averages; the child counts, compares their average with the notebook, picks a place with the stepper and presses GUESS. */
  toy:function(api){
    var st=api.state,i;
    var TX0=4,TW=96,TG=8,TY=44,TH=94,LBH=24;
    var TBX=258,TBY=152,TBW=258,TBH=148,BX=350,RSC=2;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)';
    var DUR1=4,DUR5=1.1;
    var NAME=['Open roof','Garden soil','Granite doorstep','Cellar','Bananas'];
    var SHORT=['Roof','Soil','Doorstep','Cellar','Bananas'];
    var ACC=['#5fb0e8','#a9743f','#8f98a3','#5a6a85','#f2c14e'];
    /* where the clicks come from in each tile (local x, local y, kind): a = a wobbly radioactive atom, c = a ray coming down from space */
    var SRC=[
      [[40,32,'c'],[58,32,'c'],[76,32,'c'],[14,86,'a'],[84,86,'a']],
      [[64,30,'c'],[82,30,'c'],[14,66,'a'],[28,84,'a'],[70,86,'a'],[84,68,'a']],
      [[18,30,'c'],[78,30,'c'],[14,70,'a'],[28,84,'a'],[20,62,'a'],[70,70,'a'],[84,84,'a'],[80,62,'a']],
      [[22,28,'c'],[10,50,'a'],[86,50,'a'],[80,88,'a']],
      [[62,30,'c'],[76,30,'c'],[88,30,'c'],[26,52,'a'],[40,70,'a']]
    ];
    var goBtn,nxt;
    ['happy','cheer','wow','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.place=0;st.cnt=[[],[],[],[],[]];st.sum=[0,0,0,0,0];st.n=[0,0,0,0,0];st.ever=[0,0,0,0,0];st.tot=0;
    st.show=false;st.game=false;st.hid=-1;st.mys=[];st.msum=0;st.wins=0;
    st.run=null;st.disp=0;st.prev=null;st.runs=0;
    st.flash=0;st.needle=0;st.clock=0;st.rays=[];st.cel=0;st.tsnd=0;st.nsnd=0;

    function tx(k){return TX0+k*(TW+TG);}
    function tcx(k){return tx(k)+TW/2;}
    function pick(a){return a[Math.floor(Math.random()*a.length)];}
    function poisson(l){var L=Math.exp(-l),k=0,p=1;do{k++;p*=Math.random();}while(p>L);return k-1;}
    function avg(k){return st.n[k]?st.sum[k]/st.n[k]:0;}
    function mavg(){return st.mys.length?st.msum/st.mys.length:0;}
    function mins(n){return n+(n===1?' minute':' minutes');}
    function setGo(){if(goBtn)goBtn.innerHTML=st.run?(st.run.n===1?'⏳ COUNTING 1 MINUTE':'⏳ COUNTING 5 MINUTES'):'🎧 COUNT 1 MINUTE';}
    function stopRun(){st.run=null;setGo();}
    api.cleanup=function(){st.run=null;};

    function info(){return {avg:[0,1,2,3,4].map(avg),n:st.n.slice(),ever:st.ever.slice(),tot:st.tot,wins:st.wins};}
    function maybeRan(){var k,c=0;for(k=0;k<5;k++)if(st.ever[k]>=3)c++;if(c>=2||st.wins>0)api.ran(info());}
    function todo(){var a=[],k,ids=[2,3,0];for(k=0;k<3;k++)if(st.n[ids[k]]<3)a.push(SHORT[ids[k]]);return a;}
    function rec(k,c){st.cnt[k].push(c);if(st.cnt[k].length>40)st.cnt[k].shift();st.sum[k]+=c;st.n[k]++;st.ever[k]++;st.tot++;}
    function newGame(){var a=[0,1,2,3].filter(function(k){return k!==st.hid||!st.game;});st.hid=pick(a);st.mys=[];st.msum=0;st.disp=0;stopRun();}

    /* ---------- one minute of counting ---------- */
    function newMinute(){
      var r=st.run,c=poisson(MEAN[r.pl]),k,a=[];
      for(k=0;k<c;k++)a.push(Math.random());
      a.sort(function(x,y){return x-y;});
      r.times=a;r.k=0;r.t=0;r.cur=0;
    }
    function startRun(n){
      if(st.run){SFX.pop();return;}
      st.run={n:n,i:0,t:0,pl:st.game?st.hid:st.place,res:[],cur:0,k:0,times:[],dur:n===1?DUR1:DUR5};
      newMinute();st.disp=0;setGo();SFX.swish();
    }
    function click(r){
      var s;
      st.flash=1;st.needle=1;
      if(!st.game&&st.show){s=pick(SRC[r.pl]);st.rays.push({sx:tx(r.pl)+s[0],sy:TY+s[1],ex:tcx(r.pl),ey:TY+66,t:0});}
      st.nsnd++;
      if(st.clock-st.tsnd>.06&&(r.n===1||st.nsnd%3===0)){st.tsnd=st.clock;SFX.tap();}
    }
    function endMinute(){
      var r=st.run,c=r.cur;
      r.res.push(c);st.disp=c;
      if(st.game){st.mys.push(c);st.msum+=c;}else rec(r.pl,c);
      if(r.i+1<r.n){r.i++;newMinute();}
      else{st.run=null;setGo();settle(r);}
    }
    function settle(r){
      var pl=r.pl,res=r.res,c=res[res.length-1],msg,a,t;
      st.runs++;
      if(st.game){
        a=Math.round(mavg());
        msg=(r.n===1?'Mystery count: <b>'+c+'</b>.':'Five minutes at the mystery spot: '+res.join(', ')+'.')+' Average so far: <b>'+a+'</b> over '+mins(st.mys.length)+'. Compare it with the notebook!';
        SFX.ding();api.say(msg,'zara');maybeRan();return;
      }
      if(r.n===1){
        if(st.prev&&st.prev.pl===pl){
          if(st.prev.c===c)msg='The same number twice: <b>'+c+'</b>! A lucky match. Usually it jumps about, so count more minutes and take the average.';
          else msg='The <b>'+SHORT[pl]+'</b> again: <b>'+c+'</b> clicks. Last time it was <b>'+st.prev.c+'</b>. The count jumps about, so one minute is not enough! Average so far: <b>'+Math.round(avg(pl))+'</b>.';
        }else if(st.runs===1)msg='The <b>'+NAME[pl]+'</b>: <b>'+c+'</b> clicks in one minute, with nothing special near the probe! Press COUNT again. Will it be the same number?';
        else msg='The <b>'+NAME[pl]+'</b>: <b>'+c+'</b> clicks this minute. To compare places, count a few minutes in each one and look at the averages.';
      }else{
        msg='Five minutes at the <b>'+SHORT[pl]+'</b>: '+res.join(', ')+'. The counts jump about, but the average is steadier: about <b>'+Math.round(avg(pl))+'</b> a minute so far.';
      }
      t=todo();
      if(t.length)msg+=' Still to count (3 minutes or more): <b>'+t.join(', ')+'</b>.';
      else msg+=' You have counted the Doorstep, the Cellar and the Roof. Compare their averages!';
      st.prev={pl:pl,c:c};
      SFX.ding();api.say(msg,'zara');maybeRan();
    }

    /* ---------- controls ---------- */
    api.stepper('Place',1,5,1,function(v){st.place=v-1;stopRun();st.disp=0;SFX.pop();});
    goBtn=api.button('🎧 COUNT 1 MINUTE',function(){startRun(1);},'go big');
    api.button('⏩ Count 5 minutes',function(){startRun(5);});
    api.button('🧹 Clear counts',function(){
      stopRun();
      st.cnt=[[],[],[],[],[]];st.sum=[0,0,0,0,0];st.n=[0,0,0,0,0];st.disp=0;st.prev=null;st.rays=[];
      if(st.game){st.mys=[];st.msum=0;}
      SFX.pop();api.say('Fresh page in the notebook! Count again.','zara');
    });
    api.button('✔ GUESS the spot',function(){
      var g=st.place,a;
      if(!st.game){api.say('Switch on the <b>Mystery spot game</b> first. Then count, compare with my notebook, and guess!','zara');return;}
      if(!st.mys.length){api.say('Count at least one minute first! Then compare your average with the notebook.','zara');return;}
      if(g>3){api.say('Bananas are not hiding in this game, they look just like the roof. Pick Place 1, 2, 3 or 4.','zara');return;}
      a=Math.round(mavg());
      if(g===st.hid){
        st.wins++;st.cel=2.4;SFX.tada();
        api.say('Yes! It was the <b>'+NAME[g]+'</b>. Your average was <b>'+a+'</b> over '+mins(st.mys.length)+'. Here comes a new mystery spot!','zara');
        newGame();maybeRan();
      }else{
        SFX.almost();
        api.say('Not the <b>'+NAME[g]+'</b>. Your average so far is <b>'+a+'</b> over '+mins(st.mys.length)+'. Compare it with the notebook. More minutes make the average steadier.','zara');
      }
    });
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.toggle('🎯 Mystery spot game',function(on){
      st.game=on;SFX.pop();
      if(on){newGame();api.say('Mystery spot! I hid the probe at the Roof, the Soil, the Doorstep or the Cellar. Count some minutes, compare your average with my notebook, then pick a place and press GUESS.','zara');}
      else{st.mys=[];st.msum=0;stopRun();}
    });

    api.onTick(function(dt){
      var r=st.run,f,k,y;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.flash>0)st.flash=Math.max(0,st.flash-dt*5);
      st.needle*=Math.exp(-dt*7);if(st.needle<.01)st.needle=0;
      if(st.cel>0)st.cel-=dt;
      for(k=st.rays.length-1;k>=0;k--){y=st.rays[k];y.t+=dt/.3;if(y.t>=1)st.rays.splice(k,1);}
      if(r){
        r.t+=dt;f=Math.min(1,r.t/r.dur);
        while(r.k<r.times.length&&r.times[r.k]<=f){r.k++;r.cur++;st.disp=r.cur;click(r);}
        if(r.t>=r.dur)endMinute();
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
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,304);
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,304);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,304,520,36);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,304,520,4);
    }
    function atomMark(x,y,ph){
      var w=Math.sin(st.clock*18+ph)*1.4;
      circ(x+w,y,4.5,'#ff8a3d','#a8420e',1.5);
      ctx.strokeStyle='#a8420e';ctx.lineWidth=1.8;ctx.lineCap='round';
      ctx.beginPath();ctx.arc(x+w,y,9,-.7,.7);ctx.stroke();
      ctx.beginPath();ctx.arc(x+w,y,9,Math.PI-.7,Math.PI+.7);ctx.stroke();
    }
    function scene(k,x0){
      var sy=TY+LBH,bt=TY+TH,j,an,g;
      if(k===0){
        g=ctx.createLinearGradient(0,sy,0,bt);g.addColorStop(0,'#bfe0f5');g.addColorStop(1,'#eaf4ff');
        ctx.fillStyle=g;ctx.fillRect(x0,sy,TW,TH-LBH);
        ctx.fillStyle='#d98b5f';ctx.fillRect(x0,bt-18,TW,18);ctx.fillStyle='#a8683a';ctx.fillRect(x0,bt-18,TW,3);
        for(j=0;j<8;j++){an=j*Math.PI/4;line2(x0+20+Math.cos(an)*12,sy+16+Math.sin(an)*12,x0+20+Math.cos(an)*18,sy+16+Math.sin(an)*18,'#ffb703',3);}
        circ(x0+20,sy+16,9,'#ffd166');
      }else if(k===1){
        ctx.fillStyle='#cfe8f7';ctx.fillRect(x0,sy,TW,22);
        ctx.fillStyle='#8a5a34';ctx.fillRect(x0,sy+22,TW,TH-LBH-22);
        ctx.fillStyle='#6b4325';for(j=0;j<9;j++)ctx.fillRect(x0+8+(j*37)%80,sy+30+(j*23)%34,6,4);
        ctx.fillStyle='#a9743f';for(j=0;j<7;j++)ctx.fillRect(x0+14+(j*29)%70,sy+36+(j*17)%28,5,4);
        ctx.fillStyle='#4f9d3f';ctx.beginPath();ctx.ellipse(x0+24,sy+16,8,4,-.5,0,7);ctx.ellipse(x0+36,sy+14,8,4,.5,0,7);ctx.fill();
        line2(x0+30,sy+24,x0+30,sy+14,'#3e7d32',3);
      }else if(k===2){
        ctx.fillStyle='#ead7b0';ctx.fillRect(x0,sy,TW,TH-LBH);
        rr2(x0+10,sy+4,40,30,4);ctx.fillStyle='#8a5a34';ctx.fill();
        ctx.fillStyle='#d98b5f';ctx.fillRect(x0,bt-6,TW,6);
        rr2(x0+6,bt-36,TW-12,30,6);ctx.fillStyle='#9aa0a8';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2.5;ctx.stroke();
        for(j=0;j<14;j++){ctx.fillStyle=j%3===0?'#d8a6a0':(j%3===1?'#4a4f57':'#f2f2f2');ctx.fillRect(x0+12+(j*31)%72,bt-30+(j*13)%20,j%2?3:4,3);}
      }else if(k===3){
        ctx.fillStyle='#3b4a60';ctx.fillRect(x0,sy,TW,TH-LBH);
        ctx.fillStyle='#aab4bd';ctx.fillRect(x0,sy,TW,16);
        for(j=0;j<5;j++)line2(x0+8+j*20,sy+16,x0+2+j*20,sy+2,'#8e9aa6',3);
        ctx.fillStyle='#55657e';ctx.fillRect(x0,bt-14,TW,14);
        rr2(x0+60,bt-36,24,22,3);ctx.fillStyle='#b07a43';ctx.fill();ctx.strokeStyle='#7a5228';ctx.lineWidth=2;ctx.stroke();
        line2(x0+60,bt-25,x0+84,bt-25,'#7a5228',2);
      }else{
        ctx.fillStyle='#f2e2bf';ctx.fillRect(x0,sy,TW,TH-LBH);
        ctx.fillStyle='#c98a4f';ctx.fillRect(x0,bt-22,TW,22);ctx.fillStyle='#a8683a';ctx.fillRect(x0,bt-22,TW,3);
        ctx.lineCap='round';
        [[10,40],[18,46],[26,48],[34,44]].forEach(function(p){
          ctx.strokeStyle='#b88a1a';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(x0+26,sy+12);ctx.quadraticCurveTo(x0+p[0]-6,sy+26,x0+p[0]+4,sy+p[1]);ctx.stroke();
          ctx.strokeStyle='#f2c14e';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x0+26,sy+12);ctx.quadraticCurveTo(x0+p[0]-6,sy+26,x0+p[0]+4,sy+p[1]);ctx.stroke();
        });
        ctx.fillStyle='#6b8e23';ctx.fillRect(x0+22,sy+6,8,8);
      }
    }
    function drawTile(k){
      var x0=tx(k),sel=(k===st.place),orange=st.game&&sel,j,s;
      ctx.save();rr2(x0,TY,TW,TH,10);ctx.clip();
      scene(k,x0);
      ctx.fillStyle=sel?(orange?'#ffd9a8':'#ffe9a8'):'rgba(255,253,246,.96)';ctx.fillRect(x0,TY,TW,LBH);
      txt(SHORT[k],x0+TW/2,TY+18,17,INK,'center');
      if(st.show){
        for(j=0;j<SRC[k].length;j++){
          s=SRC[k][j];
          if(s[2]==='a')atomMark(x0+s[0],TY+s[1],j*1.7+k);
          else arrow(x0+s[0],TY+s[1],x0+s[0]+(tcx(k)-(x0+s[0]))*.18,TY+s[1]+20,'#f2a31b',3);
        }
      }
      ctx.restore();
      rr2(x0,TY,TW,TH,10);ctx.strokeStyle=sel?(orange?'#f28c28':'#e2574c'):'#cfae86';ctx.lineWidth=sel?4:2;ctx.stroke();
      circ(x0+14,TY+TH-14,10,'rgba(255,253,246,.92)','#6b7480',1.5);
      txt(String(k+1),x0+14,TY+TH-8,17,INK,'center');
    }
    function drawRays(){
      var k,y,a,b;
      for(k=0;k<st.rays.length;k++){
        y=st.rays[k];a=Math.max(0,y.t-.3);b=y.t;
        line2(y.sx+(y.ex-y.sx)*a,y.sy+(y.ey-y.sy)*a,y.sx+(y.ex-y.sx)*b,y.sy+(y.ey-y.sy)*b,'#ff9d00',4);
      }
    }
    function drawProbe(){
      var cx,k;
      ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#2b1d16';ctx.lineWidth=5;
      if(st.game){
        ctx.beginPath();ctx.moveTo(128,288);ctx.lineTo(192,288);ctx.stroke();
        rr2(190,252,58,46,8);ctx.fillStyle='#7a5a3a';ctx.fill();ctx.strokeStyle='#4a3320';ctx.lineWidth=3;ctx.stroke();
        txt('?',219,286,32,'#ffe9a8','center');
        return;
      }
      cx=tcx(st.place);
      ctx.beginPath();ctx.moveTo(68,158);ctx.lineTo(68,147);ctx.lineTo(cx,147);ctx.stroke();
      rr2(cx-8,TY+62,16,44,6);ctx.fillStyle='#e4f3fb';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2.5;ctx.stroke();
      rr2(cx-5,TY+66,10,16,4);ctx.fillStyle=st.flash>.2?'#ffd166':'#9fc7e0';ctx.fill();
      if(st.flash>.2){for(k=0;k<3;k++)line2(cx-12+k*12,TY+60,cx-14+k*14,TY+54,'#ff9d00',3);}
    }
    function drawCounter(){
      var k,a,px=58,py=216,L=34;
      rr2(8,156,120,140,14);ctx.fillStyle='#8e9aa6';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=3;ctx.stroke();
      rr2(16,164,86,58,8);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
      for(k=0;k<7;k++){a=-Math.PI*.78+k*(Math.PI*.55)/6;line2(px+Math.cos(a)*(L+4),py+Math.sin(a)*(L+4),px+Math.cos(a)*(L+9),py+Math.sin(a)*(L+9),'#6b7480',2);}
      a=-Math.PI*.78+st.needle*Math.PI*.55;
      line2(px,py,px+Math.cos(a)*L,py+Math.sin(a)*L,'#e2574c',3.5);circ(px,py,4,'#6b7480');
      circ(112,180,8,st.flash>.15?'#ff5a4e':'#7b8794','#4a5563',2);
      rr2(16,228,98,34,6);ctx.fillStyle='#1d2b3a';ctx.fill();
      txt(String(st.disp),22,254,28,'#7cfc9a');
      txt('clicks',62,254,17,'#bfe0f5');
      for(k=0;k<4;k++)line2(26,272+k*6,102,272+k*6,'#6b7480',3);
    }
    function drawWatch(){
      var cx=193,cy=198,r=34,f=0,sec,r5=st.run&&st.run.n>1;
      if(st.run)f=Math.min(1,st.run.t/st.run.dur);
      sec=Math.min(60,Math.floor(f*60));
      circ(cx,cy,r,'#fff6dc','#6b7480',3.5);
      if(f>0){ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r-3,-Math.PI/2,-Math.PI/2+f*2*Math.PI);ctx.closePath();ctx.fillStyle='rgba(42,127,208,.35)';ctx.fill();}
      rr2(cx-6,cy-r-8,12,8,2);ctx.fillStyle='#6b7480';ctx.fill();
      txt('0:'+(sec<10?'0':'')+sec,cx,cy+3,22,INK,'center');
      txt(r5?((st.run.i+1)+'/'+st.run.n):'1 min',cx,cy+23,17,'#46647f','center');
    }
    function dotsRow(arr,y,col){
      var k,from=Math.max(0,arr.length-8);
      for(k=from;k<arr.length;k++)circ(BX+arr[k]*RSC,y,3.4,col||'rgba(23,57,92,.85)','#ffffff',1);
    }
    function drawTable(){
      var k,y,v,a,n,mine,rows=st.game?5:5;
      panel(TBX,TBY,TBW,TBH,'rgba(255,253,246,.97)','#cfae86');
      txt(st.game?'Zara’s notebook':'Average clicks a minute',TBX+10,TBY+22,17,INK);
      if(st.game&&st.show){for(k=0;k<4;k++)line2(BX+MEAN[k]*RSC,TBY+28,BX+MEAN[k]*RSC,TBY+TBH-6,'rgba(23,57,92,.4)',1.5,[4,4]);}
      for(k=0;k<rows;k++){
        y=TBY+46+k*24;
        if(!st.game&&k===st.place){rr2(TBX+4,y-18,TBW-8,23,6);ctx.fillStyle='#fff0c2';ctx.fill();}
        if(st.game&&k===st.place&&k<4){rr2(TBX+4,y-18,TBW-8,23,6);ctx.fillStyle='#ffe2b8';ctx.fill();}
        if(st.game&&k===4){rr2(TBX+4,y-18,TBW-8,23,6);ctx.fillStyle='#e3f4d8';ctx.fill();}
        txt(st.game&&k===4?'Mystery':SHORT[k],TBX+10,y,17,INK);
        if(st.game){
          if(k<4){
            v=MEAN[k];ctx.globalAlpha=.6;rr2(BX,y-15,v*RSC,12,4);ctx.fillStyle=ACC[k];ctx.fill();ctx.globalAlpha=1;
            txt(String(v),TBX+TBW-8,y,17,INK,'right');
          }else if(st.mys.length){
            a=mavg();rr2(BX,y-15,Math.max(4,a*RSC),12,4);ctx.fillStyle='#2e8a4f';ctx.fill();
            dotsRow(st.mys,y-9);
            txt(String(Math.round(a)),TBX+TBW-8,y,17,INK,'right');
          }else txt('-',TBX+TBW-8,y,17,'#9aa7b3','right');
        }else{
          n=st.n[k];
          if(n>0){
            a=avg(k);rr2(BX,y-15,Math.max(4,a*RSC),12,4);ctx.fillStyle=ACC[k];ctx.fill();
            dotsRow(st.cnt[k],y-9);
            txt(String(Math.round(a)),TBX+TBW-8,y,17,INK,'right');
          }else txt('-',TBX+TBW-8,y,17,'#9aa7b3','right');
        }
      }
    }
    function captionText(){
      var r=st.run;
      if(r)return r.n===1?'Fast clock: 1 minute in 4 seconds':'Fast clock: 5 minutes in about 6 seconds';
      if(st.game)return st.mys.length?'Compare your average, then GUESS':'Count, compare with the notebook, GUESS';
      if(st.show)return 'Each click is one ray reaching the probe';
      if(!st.runs)return 'Press COUNT 1 MINUTE and listen!';
      return 'Count again, or move the probe';
    }

    api.onDraw(function(){
      var face,bounce,s,k,r=st.run;
      drawBack();
      for(k=0;k<5;k++)drawTile(k);
      drawProbe();
      drawRays();
      drawCounter();
      drawWatch();
      drawTable();
      face=st.cel>0?'cheer':(st.flash>.35?'wow':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,138,238-bounce,44,44);
      chip(st.game?'Probe: hidden!':'Probe: '+NAME[st.place],6,30,'left',CREAM,INK,19);
      if(r)chip('Minute '+(r.i+1)+' of '+r.n,514,30,'right','#e3f4d8','#2e6b2e',19);
      else if(st.game)chip(st.cel>0?'Well done!':'My guess: '+SHORT[st.place],514,30,'right',st.cel>0?'#e3f4d8':'#ffe2b8',st.cel>0?'#2e6b2e':'#7a4a12',19);
      else chip('Minutes counted: '+st.tot,514,30,'right',CREAM,INK,19);
      chip(captionText(),260,328,'center','rgba(255,236,196,.95)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      var head=p==='granite'?'You guessed <b>the granite doorstep</b>, and you were right!':(p==='sun'?'You guessed <b>the open roof</b>. Not this time!':'You guessed <b>the cellar</b>. Not this time!');
      return head+' In the toy, the doorstep clicked the most: about <b>'+M_GRAN+'</b> a minute. The roof gave about <b>'+M_ROOF+'</b>, and the cellar only about <b>'+M_CELL+'</b>.';}},
    {who:'noor',face:'smug',say:function(E){
      var L=E.last||{},bits=[],k,nm=['roof','soil','doorstep','cellar','bananas'],ord=[0,2,3];
      if(L.n&&L.avg)for(k=0;k<3;k++)if(L.n[ord[k]]>=3)bits.push(nm[ord[k]]+' <b>'+Math.round(L.avg[ord[k]])+'</b>');
      return 'One minute on the roof can give anything from about 15 to 35! So we count for several minutes and take the average.'+(bits.length?' Your average'+(bits.length>1?'s were':' was')+' roughly: '+bits.join(', ')+'. Clicks are random, so '+(bits.length>1?'they':'it')+' can wobble a little.':'');}},
    {who:'zara',face:'cheer',say:'And EVERY place clicked, even the cellar. So the counter is NOT broken, Sami! It is hearing {{radioactive}} atoms. The {{nucleus}} of such an atom is unstable (wobbly). One day it changes by itself and throws out a tiny particle or ray.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The {{geiger-counter|Geiger counter}} has a tube inside. When a ray or a fast particle gets in, a tiny pulse of current flows and the box goes CLICK. It misses some rays, but it catches enough to count.'},
    {who:'zara',face:'cheer',say:'The clicks you hear with nothing special near are {{background-radiation|background radiation}}. It comes from rocks, soil, air, food and even from space. It is natural, and it was here long before us.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The granite doorstep clicked the most: granite has a few more radioactive atoms than most rocks. Our cellar clicked the least: its thick floor blocks some rays from space. Cellars in other houses can differ.'},
    {who:'noor',face:'smug',say:'And the bananas? They have a tiny bit of radioactive potassium (a metal found in many foods). The toy gave about <b>'+M_BAN+'</b> near them and <b>'+M_ROOF+'</b> on the roof. That is too close to tell apart. Bananas are safe to eat!'},
    {who:'zara',face:'happy',say:'Background radiation is tiny, and the risk from it is very low. Radioactive does NOT mean glowing: you cannot see or feel these rays. A count FAR above the usual, like hundreds a minute, would mean a strong source is near.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why are there radioactive atoms in rocks and soil?',a:'The Earth was made with them. Some kinds of atoms are unstable, and they were mixed into the rocks and soil when the Earth formed. Some change so slowly that billions of years later, many are still waiting. Granite has a few more of them than most rocks. We meet these slow ones again very soon.'},
    {q:'Why does the counter click at random moments, like popcorn, and not like a clock?',a:'Each radioactive nucleus changes at its own moment, and nobody can say when, not even me. There is no timetable. There are a huge number of atoms, so the clicks pop at random moments. But the average stays steady: about '+M_ROOF+' a minute on our roof. That is why we average.'},
    {q:'Is it dangerous to have a Geiger counter near the bananas, the rocks and us?',a:'The counter is only a listener. It cannot hurt anyone. Background radiation is tiny. Living things have always been surrounded by it, and the risk from such small amounts is very low. Strong radioactive things are different, and we will learn why. Children never touch or go looking for radioactive things: only trained grown-ups handle them.'},
    {q:'What are the rays from space?',a:'Very fast particles come to Earth from the Sun and from stars far, far away. They are called cosmic rays. When they hit the air high above us they make showers of smaller particles, and some of those reach the roof. A thick floor can block some of them, and that is one reason our cellar clicked less.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'ck-background',uses:['radioactive'],q:'An atom whose nucleus is unstable and sends out a ray or particle all by itself is called ___.',
      bank:['ultraviolet','magnetic','radioactive'],a:'radioactive',
      why:'A radioactive atom has an unstable nucleus. One day it changes by itself and throws out a particle or ray. Ultraviolet is an invisible light wave from the Sun, and a magnetic thing pulls on iron.'},
    {type:'teach',c:'ck-background',uses:['geiger-counter','background-radiation'],q:'(Biscuit stares at the counter clicking in the empty cellar. “Mrrow? Nothing is here. Why does it click?”) What do you teach her?',
      opts:[{t:'The box is broken, so it clicks all by itself',m:'ck-broken'},'Natural rays are always around, even down here',{t:'Someone hid a strong radioactive thing under the floor',m:'ck-needs-source'}],a:1,
      why:'Every place has some natural radioactive atoms nearby, in the walls, the floor and the air. Some of their rays go into the counter, and it clicks. In the toy, the cellar gave about '+M_CELL+' clicks a minute: fewer than the roof, but not none.'},
    {c:'ck-background',uses:['radioactive'],q:'The granite doorstep gave about '+M_GRAN+' clicks a minute, more than the roof. Yet it does not glow at all. What does that tell us?',
      opts:['A radioactive thing does not have to glow in the dark',{t:'The granite cannot be radioactive, as it does not glow',m:'ck-glow'},{t:'The counter must be broken, as the rock looks normal',m:'ck-broken'}],a:0,
      why:'You cannot see, hear or feel radioactive rays, and most radioactive things do not glow. That is why we need a counter. The granite does have a few radioactive atoms: that is why the counter clicks more near it.'},
    {type:'teach',c:'ck-background',uses:['radioactive'],q:'(Mr Gurgle eyes the bananas. Biscuit asks: “Mrrow? The counter gave about the same near the bananas as on the roof. Are bananas radioactive?”) What do you teach her?',
      opts:[{t:'None at all: food never has radioactive atoms in it',m:'ck-food-none'},{t:'Lots, so Zara must throw all the bananas away',m:'ck-danger'},'A tiny bit, too little for the counter to notice'],a:2,
      why:'Bananas hold a tiny amount of a natural radioactive atom, a kind of potassium. It is so little that the counter cannot tell the bananas from the roof (about '+M_BAN+' and about '+M_ROOF+'). It is harmless, and bananas are good to eat.'},
    {type:'num',c:'ck-random',q:'Zara counts clicks for three minutes in the garden soil: 27, then 32, then 31. What is the average number of clicks a minute? (Add the counts, then divide by 3.)',
      a:30,unit:'clicks a minute',min:0,max:60,step:1,wrong:{'31':'ck-one-count'},
      why:'Add the three counts: 27 + 32 + 31 = 90. Then divide by the 3 minutes: 90 ÷ 3 = 30 clicks a minute. The last count (31) is just one random minute, and the average is steadier. The toy soil gives about '+M_SOIL+'.'},
    {c:'ck-random',uses:['background-radiation'],q:'On the roof the background is about '+M_ROOF+' clicks a minute. Which result would make Zara think a strong radioactive source is close?',
      opts:[{t:'One minute that happens to give 31 clicks',m:'ck-one-count'},'About 300 clicks a minute, minute after minute',{t:'The counter clicks even once or twice in a minute',m:'ck-needs-source'}],a:1,
      why:'A source close to the counter makes the count FAR higher than background, not just a little higher. One minute of 31 is normal, because roof counts jump from about 15 to 35. And a few clicks a minute are always there.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {c:'ck-background',q:'Zara takes her Geiger counter into a dark cupboard at midnight. Nothing special is in there. What will she hear?',
      opts:[{t:'No clicks, as there is no sunshine',m:'ck-sun'},'Some clicks, from natural rays around us',{t:'No clicks, as nothing special is near',m:'ck-needs-source'}],a:1,
      why:'Background radiation comes from rocks, soil, air, food and space. It is there day and night, so the counter still clicks.'},
    {c:'ck-background',q:'A girl says: “My own body cannot have any radioactive atoms in it.” What is true?',
      opts:[{t:'She is right: living things have none',m:'ck-food-none'},{t:'Her body has so many that she will glow',m:'ck-glow'},'Her body has a very small amount of them'],a:2,
      why:'Our bodies have a very small amount of radioactive atoms, and so does some food. It is far too little to matter, and nobody glows.'},
    {type:'num',c:'ck-random',q:'Noor counts clicks in one place for four minutes: 14, then 19, then 13, then 18. What is the average number of clicks a minute?',
      a:16,unit:'clicks a minute',min:0,max:80,step:1,
      why:'Add the counts: 14 + 19 + 13 + 18 = 64. Then divide by the 4 minutes: 64 ÷ 4 = 16 clicks a minute.'},
    {c:'ck-random',q:'Bilal counts for one minute in the garden and gets 22. Sami counts for one minute in the shed and gets 27. What can they say?',
      opts:[{t:'The shed must have more, as 27 beats 22',m:'ck-one-count'},'Not sure yet: count more minutes in each','One counter is broken, as they differ'],a:1,
      why:'Clicks come at random, so one count jumps about. They need the average of several minutes in each place before they compare.'},
  ],

  /* extra questions used later as spaced warm-ups (earlier chapters only, and they must make sense without the toy) */
  recall:[
    {c:'ni-count',uses:['proton','electron'],q:'A helium atom has 2 protons and 2 electrons. Then it loses one electron. What is true now?',
      opts:[{t:'It has a negative charge, because something was taken away',m:'ni-lost-negative'},'It has a positive charge, with more plus than minus',{t:'It has turned into hydrogen, as it has one electron left',m:'ni-electrons-decide'}],a:1,
      why:'Electrons are negative. Take one away and there are 2 plus and only 1 minus, so the atom is positive. The protons decide the element, so it is still helium.'},
    {c:'hp-temp',q:'A pan of water on the stove gets hotter. What happens to the tiny particles in the water?',
      opts:[{t:'Each particle swells up bigger',m:'hp-particles-grow'},{t:'Each particle itself turns hot, like a tiny coal',m:'hp-particles-hot'},'They jiggle and zoom about faster, on average'],a:2,
      why:'Heating gives the particles more energy, so they move faster on average. They stay the same size and no new ones appear. A single particle is not hot: temperature is about how fast they move.'},
    {c:'ws-uses',uses:['x-ray'],q:'Sami says: “We cannot see or feel X-rays, so they cannot hurt us.” What do you tell him?',
      opts:['Too much of them can harm the cells in our bodies',{t:'You are right: waves we cannot feel cannot hurt us',m:'ws-xuv-harmless'},{t:'They are harmful only because they heat the body up'}],a:0,
      why:'Our eyes cannot see X-rays and we cannot feel them, but too much can damage the cells inside us. That is why X-ray pictures are kept quick and the staff step behind a shield.'},
    {c:'dt-gradient',uses:['graph'],q:'On a distance-time graph, Biscuit’s line goes perfectly flat for 10 seconds. What is Biscuit doing?',
      opts:['Sitting still, not moving at all',{t:'Walking, but very slowly',m:'dt-flat-slow'},{t:'Walking back towards where she started'}],a:0,
      why:'A flat line means the distance is not changing, so Biscuit is stationary (not moving). Slow walking would still climb a little, and walking back would make the line go down.'}
  ],

  gadget:{id:'counter',name:'Zara’s Geiger counter',line:'Khala Zara hangs the old grey counter on the wall, with its probe on the cable. “About 24 clicks a minute on our roof. That is not a fault, Sami. That is the world, talking very quietly.”'},

  /* the cliffhanger: leads into chapter 5 (the three sealed capsules from Mrs Bhatti) */
  next:{
    beats:[
      {who:'narrator',say:'Sami now said “hello” to every click. “Hello, Kevin! Hello, Kevin’s cousin!” Then the doorbell went DING-DONG, and a delivery rider panted up with a small, very heavy grey box. Its walls were lined with lead, a soft grey metal.'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'It is from Mrs Bhatti, my friend the science teacher. Her note says: “Zara, three sealed capsules A, B and C, three different kinds of rays. I forgot to write down which is which! Grown-ups only. Keep the lead lid on.”'},
      {who:'zara',face:'smug',scene:'garage',say:'Time to sort them out in the workshop downstairs, with tongs, behind the red line. Radioactive things are for trained grown-ups, never for children, not even very curious ones.'},
      {who:'sami',face:'wow',say:'Which is which?'}
    ],
    teaser:'Next: three sealed capsules...'
  }
});
})();
