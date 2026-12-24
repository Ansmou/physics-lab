/* Physics Lab next: episode 1, "The Great Rooftop Race" (speed). Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'distance',w:'distance',say:'DISS-tuns',room:'1.1',mean:'How far it is from one place to another.',ex:'The distance from our house to the park is 500 metres.',root:'From Latin "distare", which means "to stand apart".',ur:'فاصلہ',formal:'The length between two points, measured in metres (m).'});
PL.word({id:'time',w:'time',say:'TIME',room:'1.1',mean:'How long something takes. We measure it with a clock or a stopwatch.',ex:'The race took a short time: only five seconds.',ur:'وقت',formal:'The time interval for an event, measured in seconds (s).'});
PL.word({id:'metre',w:'metre',say:'MEE-tuh',room:'1.1',mean:'The unit we use to measure distance. A big step is about one metre.',ex:'The classroom door is about two metres tall.',root:'"Metre" comes from the Greek "metron", which means "a measure". Think of thermometer and kilometre.',ur:'میٹر',formal:'The SI unit of length. Symbol: m.'});
PL.word({id:'second',w:'second',say:'SEK-und',room:'1.1',mean:'The unit we use to measure time. About as long as one slow heartbeat.',ex:'It took one second to clap my hands.',ur:'سیکنڈ',formal:'The SI unit of time. Symbol: s.'});
PL.word({id:'speed',w:'speed',say:'SPEED',room:'1.2',mean:'How much distance something covers in a certain time.',ex:'A cheetah runs at a very high speed.',ur:'رفتار',formal:'Speed is distance travelled per unit time: v = s ÷ t. Measured in metres per second (m/s).'});

/* ---------- the ideas this episode teaches, and the common wrong ideas around them ---------- */
NEXT.concept({id:'sp-speed',name:'Speed: distance and time',world:'mfe',room:'1.2',
  sum:'Speed tells how far something goes in each second (distance ÷ time). The faster one covers more distance in the same time.',
  dinner:'Two cars drive for the same time on the same road. How can you tell which was faster without a speedometer?',
  home:'Walk across the room at a normal pace while someone times you with a phone. Then walk it again faster. Count the steps and the seconds each time. Which walk had the greater speed, and how do you know?'});
NEXT.concept({id:'sp-units',name:'Units: metres and seconds',world:'mfe',room:'1.1',
  sum:'We measure distance in metres and time in seconds, so speed is metres each second.',
  dinner:'What would you use to measure the length of our street? And how long a song lasts? Which units?',
  home:'Use a bit of string one metre long (or a metre ruler). Find three things in the house that are about one metre long.'});
NEXT.misc({id:'sp-more-time-faster',c:'sp-speed',kid:'Careful! Taking MORE time does not make you faster. If two things go the same distance, the one that takes longer is slower.',
  parent:'Treats a bigger time number as a bigger speed instead of seeing that more time for the same distance means slower.',talk:'If you take longer to walk to school than your friend, who is moving faster?'});
NEXT.misc({id:'sp-add-not-multiply',c:'sp-speed',kid:'Nearly! Say something goes 3 metres every second for 5 seconds. That is 3 metres, then 3 more, then 3 more… five times. So it is 3 × 5, not 3 + 5.',
  parent:'Adds the speed and the time instead of multiplying them (distance = speed × time).',talk:'If you save 3 rupees every day, how much do you have after 5 days?'});
NEXT.misc({id:'sp-further-faster',c:'sp-speed',kid:'Hmm! Going further is not the whole story. You have to compare them over the SAME time (or the same distance).',
  parent:'Thinks whoever travelled further is faster without checking that the times were equal.',talk:'A tortoise walks for an hour and a cheetah runs for one second. Who went further? Who was faster?'});
NEXT.misc({id:'sp-loud-fast',c:'sp-speed',kid:'Loud is not the same as fast! Speed is only about how much distance you cover in how much time.',
  parent:'Judges speed by noise or effort instead of by distance and time.',talk:'Is a noisy old lorry faster than a quiet bicycle on a downhill road?'});

NEXT.episode({
  id:'speed-race',title:'The Great Rooftop Race',world:'mfe',room:'1.2',concepts:['sp-speed','sp-units'],
  words:['distance','time','metre','second','speed'],

  /* 1. the story hook: a problem, not a lesson */
  hook:[
    {who:'narrator',say:'Morning on Khala Zara’s rooftop. Chai bubbling. Pigeons gossiping. Something was about to go wrong.'},
    {who:'sami',face:'cheer',say:'Khala! Khala! I built a clockwork rickshaw and it is the FASTEST thing in the whole universe!'},
    {who:'noor',face:'smug',holds:{sami:'rickshaw'},say:'Fastest? Mine hums like a bee with a secret. Mine is obviously faster.'},
    {who:'zara',face:'think',holds:{zara:'stopwatch'},say:'Two rickshaws. Two very proud cousins. And one long plank.'},
    {who:'gurgle',face:'worry',say:'Hroo.'},
    {who:'zara',face:'smug',holds:{zara:'stopwatch'},say:'Mr Gurgle is right. We will settle this with SCIENCE. Wind your keys, race for five seconds, and see who goes further.'},
    {who:'sami',face:'worry',say:'But how many times should I wind my key? Is more winding always better?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Here is the question. Sami winds his key <b>5 times</b>. Noor winds hers <b>3 times</b>. Who goes further in 5 seconds?',
    c:'sp-speed',truth:'sami',
    opts:[{k:'sami',label:'Sami',icon:ART.rickshaw('#e2574c')},{k:'noor',label:'Noor',icon:ART.rickshaw('#3f87c9')},{k:'tie',label:'A tie',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#8a5530" font-weight="700">=</text></svg>'}]
  },
  toyTip:'Wind the keys with the + and − buttons, then press GO! Try different windings. Can you make it a tie? (Do not wind the plank.)',

  /* 3. the toy */
  toy:function(api){
    var st=api.state,K=.5,X0=100,PX=24,L1=210,L2=286;
    st.sT=5;st.nT=3;st.t=-1;st.d1=0;st.d2=0;st.done=false;st.count=0;st.num=false;st.puffs=[];st.celeb=0;st.mission=false;st.rot1=0;st.rot2=0;st.eng=null;st.beep=-1;
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    function face(who,f,hold){return ART.charSprite(who,f,hold);}
    function stop(){if(st.eng){st.eng.stop();st.eng=null;}}
    api.cleanup=stop;
    function reset(){stop();st.t=-1;st.d1=0;st.d2=0;st.done=false;st.count=0;st.celeb=0;st.puffs=[];}
    api.stepper("Sami’s key",1,6,5,function(v){if(st.count>0||(st.t>=0&&!st.done))return;st.sT=v;reset();SFX.wind(v);});
    api.stepper("Noor’s key",1,6,3,function(v){if(st.count>0||(st.t>=0&&!st.done))return;st.nT=v;reset();SFX.wind(v);});
    api.button('🏁 GO!',function(){if(st.count>0||(st.t>=0&&!st.done))return;reset();st.count=3.0;st.beep=4;},'go big');
    api.toggle('🔢 Show me the numbers',function(on){st.num=on;});
    api.toggle('➡ Show the speed',function(on){st.arr=on;});
    function puff(x,y){st.puffs.push({x:x,y:y,r:3,a:.7,vx:-14-Math.random()*12,vy:-8-Math.random()*8});}
    api.onTick(function(dt){
      if(st.count>0){
        st.count-=dt;var b=Math.ceil(st.count);if(b!==st.beep&&b>=1&&b<=3){st.beep=b;SFX.countdown(false);}
        if(st.count<=0){st.count=0;st.t=0;SFX.countdown(true);st.eng=SFX.engine();st.eng.set(Math.max(st.sT,st.nT)*.8);}
      }else if(st.t>=0&&!st.done){
        st.t+=dt;if(st.t>=5){st.t=5;st.done=true;stop();SFX.ding();st.celeb=3.5;
          st.d1=st.sT*K*5;st.d2=st.nT*K*5;api.ran({d1:st.d1,d2:st.d2});
          if(st.d1>st.d2)api.say('Look at the plank! <b>Sami</b> went further. Why do you think?','zara');
          else if(st.d2>st.d1)api.say('Look at the plank! <b>Noor</b> went further. Why do you think?','zara');
          else api.say('A tie! Both went exactly as far. Spooky!','zara');
          if(!st.mission&&Math.abs(st.d1-10)<.15){st.mission=true;SFX.tada();}
        }else{st.d1=st.sT*K*st.t;st.d2=st.nT*K*st.t;
          if(Math.random()<.5){puff(X0+st.d1*PX-34,L1+4);puff(X0+st.d2*PX-34,L2+4);}}
      }
      if(st.celeb>0)st.celeb-=dt;
      st.rot1+=st.d1>0&&!st.done&&st.t>=0?(st.sT*K*dt*PX/10):0;st.rot2+=st.d2>0&&!st.done&&st.t>=0?(st.nT*K*dt*PX/10):0;
      st.puffs.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*9;p.a-=dt*1.3;});st.puffs=st.puffs.filter(function(p){return p.a>0;});
    });
    function rick(x,y,col,rot,bounce){
      ctx.save();ctx.translate(x,y+bounce);
      ctx.fillStyle='rgba(40,30,20,.28)';ctx.beginPath();ctx.ellipse(0,3,38,6,0,0,7);ctx.fill();
      ctx.fillStyle=col;rr2(-34,-36,68,26,9);ctx.fill();ctx.fillStyle=shade2(col,24);rr2(-34,-36,68,9,5);ctx.fill();
      ctx.fillStyle='#ffd166';ctx.beginPath();ctx.moveTo(-38,-38);ctx.quadraticCurveTo(0,-72,38,-38);ctx.closePath();ctx.fill();
      ctx.fillStyle='#bfe6ff';rr2(-27,-54,22,14,4);ctx.fill();rr2(3,-54,22,14,4);ctx.fill();
      ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.arc(36,-26,4,0,7);ctx.fill();
      [-20,22].forEach(function(wx){ctx.save();ctx.translate(wx,-7);ctx.rotate(rot);ctx.fillStyle='#2b1d16';ctx.beginPath();ctx.arc(0,0,11,0,7);ctx.fill();ctx.fillStyle='#d9d4cc';ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill();ctx.fillStyle='#e2574c';ctx.beginPath();ctx.arc(5,0,2.4,0,7);ctx.fill();ctx.restore();});
      /* the wind-up key on the back */
      ctx.save();ctx.translate(-38,-26);ctx.rotate(rot*.6);ctx.fillStyle='#aab4bd';ctx.fillRect(-2,-9,4,18);ctx.fillRect(-9,-2,18,4);ctx.beginPath();ctx.arc(-9,0,4,0,7);ctx.arc(9,0,4,0,7);ctx.fill();ctx.restore();
      ctx.restore();
    }
    api.onDraw(function(){
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(var i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* two wooden planks */
      [[L1,'#b97c43'],[L2,'#a8683a']].forEach(function(p){
        ctx.fillStyle='rgba(60,30,10,.25)';rr2(34,p[0]-24,452,52,8);ctx.fill();
        ctx.fillStyle=p[1];rr2(30,p[0]-28,452,50,8);ctx.fill();
        ctx.strokeStyle='rgba(60,30,10,.25)';ctx.lineWidth=2;for(var x=70;x<480;x+=64){ctx.beginPath();ctx.moveTo(x,p[0]-26);ctx.lineTo(x,p[0]+20);ctx.stroke();}
      });
      /* chalk start line and metre marks */
      ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.setLineDash([7,6]);ctx.beginPath();ctx.moveTo(X0,L1-34);ctx.lineTo(X0,L2+26);ctx.stroke();ctx.setLineDash([]);
      for(var m=0;m<=15;m+=5){var mx=X0+m*PX;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mx,L2+24);ctx.lineTo(mx,L2+34);ctx.stroke();if(st.num)txt(m+' m',mx,L2+54,17,'#fff','center');}
      /* characters cheering on the sides */
      var w=st.done?(st.d1>st.d2?1:(st.d2>st.d1?2:0)):-1,bob=st.celeb>0?Math.abs(Math.sin(st.celeb*9))*10:0;
      var ss=face('sami',w===1||w===0?'cheer':(w===2?'worry':'happy'),'rickshaw'),ns=face('noor',w===2||w===0?'cheer':(w===1?'worry':'think'),''),zs=face('zara',st.done?'smug':'happy','stopwatch');
      if(ss.complete)ctx.drawImage(ss,4,L1-64-(w===1?bob:0),44,73);
      if(ns.complete)ctx.drawImage(ns,4,L2-64-(w===2?bob:0),44,73);
      if(zs.complete)ctx.drawImage(zs,470,86,48,80);
      /* rickshaws */
      st.puffs.forEach(function(p){ctx.fillStyle='rgba(255,255,255,'+Math.max(0,p.a)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();});
      var b1=st.t>=0&&!st.done?Math.sin(st.t*28)*1.2:0,b2=st.t>=0&&!st.done?Math.sin(st.t*31)*1.2:0;
      rick(X0+st.d1*PX,L1+18,'#e2574c',st.rot1,b1);rick(X0+st.d2*PX,L2+18,'#3f87c9',st.rot2,b2);
      /* "show the speed": an arrow ahead of each rickshaw. Longer arrow = more metres every second */
      if(st.arr&&st.t>=0&&!st.done){[[st.d1,L1,st.sT*K,'#e2574c'],[st.d2,L2,st.nT*K,'#3f87c9']].forEach(function(a){
        var ax=X0+a[0]*PX+42;arrow(ax,a[1]-34,ax+a[2]*30,a[1]-34,a[3],6);txt((a[2]).toFixed(1)+' m each second',ax,a[1]-44,17,'#fff','left');});}
      /* flags where they stopped */
      if(st.done){[[st.d1,L1,'#e2574c'],[st.d2,L2,'#3f87c9']].forEach(function(f){var fx=X0+f[0]*PX;ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(fx,f[1]-34);ctx.lineTo(fx,f[1]-62);ctx.stroke();ctx.fillStyle=f[2];ctx.beginPath();ctx.moveTo(fx,f[1]-62);ctx.lineTo(fx+22,f[1]-55);ctx.lineTo(fx,f[1]-48);ctx.fill();if(st.num)txt(f[0].toFixed(1)+' m',fx+26,f[1]-50,18,'#fff','left');});}
      /* the stopwatch */
      ctx.fillStyle='rgba(255,246,230,.95)';rr2(190,10,140,48,14);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt(st.count>0?'Get ready…':(st.t<0?'⏱ 0.0 s':'⏱ '+st.t.toFixed(1)+' s'),260,42,st.count>0?20:26,'#3a2418','center');
      if(st.count>0){txt(String(Math.ceil(st.count)),260,150,86,'rgba(255,255,255,.95)','center');}
      if(st.num&&st.t>=0)txt('Sami: '+st.d1.toFixed(1)+' m',70,L1-36,18,'#fff','left');
      if(st.num&&st.t>=0)txt('Noor: '+st.d2.toFixed(1)+' m',70,L2-36,18,'#fff','left');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'stopwatch'},say:function(E){
      var p=E.pred;
      if(p==='sami')return 'You guessed that <b>Sami</b> would go further. And you were right! In our toy, five windings make a faster rickshaw than three.';
      if(p==='noor')return 'You guessed <b>Noor</b>. Not this time! But a guess is exactly how every scientist begins.';
      return 'You guessed a tie. Not this time! But a guess is exactly how every scientist begins.';}},
    {who:'zara',face:'smug',holds:{zara:'stopwatch'},say:'Now look at the plank. Both rickshaws raced for the SAME time: five seconds. The one that went further in that time is the faster one.'},
    {who:'zara',face:'cheer',holds:{zara:'stopwatch'},say:'Scientists have one word for this: {{speed}}. Speed tells us how much {{distance}} you cover in some {{time}}.'},
    {who:'noor',face:'think',say:'So distance is how far. Time is how long. And speed is... how far for each bit of time?'},
    {who:'zara',face:'cheer',say:'Noor, you read too many books. Correct! We measure distance in {{metre|metres}} and time in {{second|seconds}}. Say a rickshaw goes ten metres in five seconds. That is two metres every second.'},
    {who:'sami',face:'wow',say:'So my rickshaw has a SPEED! Do I get a certificate?'},
    {who:'zara',face:'smug',say:'You get a gadget on my wall. But first, your questions. I can see them forming on your faces.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why do we divide the distance by the time?',a:'Speed asks: how far for EACH second? Ten metres shared out across five seconds is two metres for each second. Dividing just shares it out fairly.'},
    {q:'What if the race lasted ten seconds?',a:'Same speed, twice the time, so twice the distance: twenty metres. That is why long races need long tracks!'},
    {q:'Can something be fast and still lose?',a:'Yes! If it starts late, or has further to go. Speed only says how far per second. It does not say who wins.'}
  ],

  /* 5b. faded worked examples (optional): watch one, help with one, then solve one alone. Nothing here is recorded */
  worked:{intro:'Watch me work out a speed. Then you help me with one. Then you do one on your own!',
    q:'A clockwork rickshaw goes 10 metres in 5 seconds. What is its {{speed}}?',
    steps:['Speed tells us how far it goes in EACH second.','So share the 10 metres out over the 5 seconds: 10 ÷ 5.','10 ÷ 5 = 2.','The speed is 2 metres every second.'],
    a:'Speed = distance ÷ time. 10 ÷ 5 = 2 metres every second.'},
  fade:[
    {q:'A toy car goes 12 metres in 4 seconds. What is its speed?',
      steps:['Speed tells us how far it goes in EACH second.','So share the 12 metres out over the 4 seconds: 12 ÷ 4.','12 ÷ 4 = 3.','The speed is 3 metres every second.'],blank:2,
      ask:{type:'num',c:'sp-speed',q:'Work out the missing step: 12 ÷ 4.',a:3,min:0,max:12,step:1,
        hint:'How many 4s make 12? Count up in 4s: 4, 8, 12.',why:'4 + 4 + 4 = 12, so 12 ÷ 4 = 3. The car goes 3 metres every second.'}},
    {q:'A toy train goes 20 metres in 10 seconds. What is its speed?',
      steps:['Speed = distance ÷ time.','20 ÷ 10 = 2.','The speed is 2 metres every second.'],
      ask:{type:'num',c:'sp-speed',q:'What is the toy train’s speed?',a:2,unit:'metres every second',min:0,max:20,step:1,
        hint:'Share the 20 metres out over the 10 seconds. How many metres for each second?',why:'20 ÷ 10 = 2. The train goes 2 metres every second.'}}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'sp-speed',q:'A beetle crawls 1 metre in 10 seconds. A snail crawls 1 metre in 200 seconds. Who has the greater {{speed}}?',opts:['The beetle',{t:'The snail',m:'sp-more-time-faster'},'Neither, they are the same'],a:0,uses:['speed'],why:'The beetle covers the same distance in less time, so it is faster.'},
    {type:'num',c:'sp-speed',q:'A toy rickshaw goes 3 metres every second. How far does it go in 5 seconds?',a:15,unit:'metres',min:0,max:40,step:1,wrong:{'8':'sp-add-not-multiply'},why:'3 metres, five times: 3 × 5 = 15 metres.'},
    {type:'fill',c:'sp-units',q:'We measure {{distance}} in metres, and we measure {{time}} in ___.',bank:['seconds','speed','kilograms'],a:'seconds',uses:['second'],why:'Time is measured in seconds. The two units together give speed: metres every second.'},
    {type:'teach',c:'sp-speed',q:'Biscuit asks: “Two rickshaws race for the same 5 seconds. How do I know which one is faster?”',opts:['The one that goes further in that time is faster.',{t:'The louder one is faster.',m:'sp-loud-fast'},{t:'The one that went further is always faster, even if it raced longer.',m:'sp-further-faster'}],a:0,why:'Same time, so the further one covered more distance each second. Fair races use the SAME time.'},
    {think:'Sami says: “My rickshaw is faster because it is LOUDER.” Is he right? Think about it first.',peek:'No! Speed is about distance and time, not noise. A very loud rickshaw can still be slow.',c:'sp-speed'},
    /* transfer: the same idea in a new, everyday place ("New situation!") */
    {type:'num',c:'sp-speed',transfer:true,q:'A bus drives 60 metres along a straight road in 6 seconds. How many metres does it go each second?',a:10,unit:'metres each second',min:0,max:60,step:1,
      hint:'Share the 60 metres out over the 6 seconds: 60 ÷ 6.',why:'Speed = distance ÷ time. 60 ÷ 6 = 10, so the bus goes 10 metres every second.'},
    {c:'sp-speed',transfer:true,q:'Ali and Bea live on the same street, so they walk the same distance to school. Ali takes 10 minutes. Bea takes 15 minutes. Who walks faster?',
      opts:['Ali, who takes less time',{t:'Bea, because 15 is the bigger number',m:'sp-more-time-faster'},'They walk at the same speed'],a:0,
      why:'Same distance, less time means faster. Ali covers the same distance in 10 minutes, so Ali walks faster.'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {c:'sp-speed',q:'Aisha runs 28 metres in 4 seconds. Bilal runs 50 metres in 10 seconds. Who has the greater speed?',opts:[{t:'Bilal, because 50 metres is much further',m:'sp-further-faster'},{t:'Bilal, as 10 seconds is the longer time',m:'sp-more-time-faster'},'Aisha, who goes more metres each second'],a:2,why:'Aisha goes 28 ÷ 4 = 7 metres each second. Bilal goes 50 ÷ 10 = 5 metres each second.'},
    {type:'num',c:'sp-speed',q:'A red cart goes 5 metres every second. A blue cart goes 3 metres every second. They start together. After 6 seconds, how far ahead is the red cart?',a:12,unit:'metres',min:0,max:60,step:1,why:'Red goes 5 × 6 = 30 metres. Blue goes 3 × 6 = 18 metres. 30 − 18 = 12 metres.'},
    {type:'fill',c:'sp-units',q:'Sami measures how long his rickshaw track is, from one end to the other. He writes the answer in ___.',bank:['metres','seconds','metres each second'],a:'metres',why:'The length of the track is a distance, and we measure distance in metres.'},
    {type:'fill',c:'sp-units',q:'Noor works out how fast a toy boat goes across the tank. Her answer is a speed, so she writes it in ___.',bank:['metres','seconds','metres each second'],a:'metres each second',why:'Speed says how far something goes in each second, so its unit is metres each second.'}
  ],

  /* extra questions kept for later warm-ups (different story, same ideas) */
  recall:[
    {c:'sp-speed',q:'A cyclist rides 20 metres in 4 seconds. A jogger runs 20 metres in 10 seconds. Who has the greater speed?',opts:['The cyclist',{t:'The jogger, because 10 is bigger',m:'sp-more-time-faster'},'They are the same'],a:0,why:'Same distance, but the cyclist needs less time, so the cyclist is faster.'},
    {type:'num',c:'sp-speed',q:'A toy car goes 2 metres every second. How many metres does it cover in 6 seconds?',a:12,unit:'metres',min:0,max:30,step:1,wrong:{'8':'sp-add-not-multiply'},why:'2 metres, six times: 2 × 6 = 12 metres.'},
    {type:'fill',c:'sp-speed',q:'{{speed|Speed}} tells us how much ___ something covers in a certain time.',bank:['distance','weight','colour'],a:'distance',uses:['speed','distance'],why:'Speed is the distance covered in a certain time.'}
  ],

  gadget:{id:'rickshaw',name:'Clockwork Rickshaw',line:'Khala Zara hangs the clockwork rickshaw on the wall. “Do not wind it near Mr Gurgle.”'},

  /* the cliffhanger: leads into the next episode */
  next:{teaser:'Something is missing, and a trail leads to the park…',beats:[
    {who:'narrator',say:'Khala Zara reached for her tool belt to hang up her stopwatch. Her hand found… nothing.'},
    {who:'zara',face:'worry',say:'My spanner! The blue one with the chipped handle. It was here a minute ago!'},
    {who:'sami',face:'wow',say:'Khala, look! Chalk pawprints! Tiny ones, going across the roof and down the stairs!'},
    {who:'gurgle',face:'happy',say:'Hroo.'},
    {who:'noor',face:'think',say:'Pawprints that small… Biscuit? But why would a cat want a spanner?'},
    {who:'zara',face:'smug',holds:{zara:'stopwatch'},say:'There is only one way to find out. We follow the trail. And somebody bring the stopwatch.',scene:'park'}
  ]}
});
})();
