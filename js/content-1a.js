/* Physics Lab v2 - World 1, rooms 1.1 to 1.4 (Measure It, On the Move, Heavy or Light?, Sink or Float?)
   This file is wrapped in a function so nothing leaks into the page. */
(function(){
/* ---------------- words ---------------- */
PL.word({id:'distance',w:'distance',say:'DISS-tuns',room:'1.1',
  mean:'How far it is from one place to another.',
  ex:'The distance from our house to the park is 500 metres.',
  root:'From Latin "distare", which means "to stand apart".',ur:'فاصلہ',
  formal:'The length between two points, measured in metres (m).'});
PL.word({id:'time',w:'time',say:'TIME',room:'1.1',
  mean:'How long something takes. We measure it with a clock or a stopwatch.',
  ex:'The race took a short time: only five seconds.',
  ur:'وقت',formal:'The time interval for an event, measured in seconds (s).'});
PL.word({id:'metre',w:'metre',say:'MEE-tuh',room:'1.1',
  mean:'The unit we use to measure distance. A big step is about one metre.',
  ex:'The classroom door is about two metres tall.',
  root:'The ending "-meter" or "metre" comes from Greek "metron", which means "a measure". Think of thermometer and kilometre.',ur:'میٹر',
  formal:'The SI unit of length. Symbol: m.'});
PL.word({id:'second',w:'second',say:'SEK-und',room:'1.1',
  mean:'The unit we use to measure time. About as long as one slow heartbeat.',
  ex:'It took one second to clap my hands.',
  mixNote:'Here "second" means a tiny bit of time, not "the one after the first".',ur:'سیکنڈ',
  formal:'The SI unit of time. Symbol: s.'});
PL.word({id:'speed',w:'speed',say:'SPEED',room:'1.2',
  mean:'How much distance something covers in a certain time.',
  ex:'A cheetah runs at a very high speed.',
  mix:['velocity'],mixNote:'Speed only says how fast. Velocity also says which way.',
  ur:'رفتار',formal:'Speed = distance ÷ time. Measured in metres per second (m/s).',
  mixQ:[{s:'A car goes 20 metres every second. That tells us its ___ .',a:'speed',b:'velocity',ans:'a',why:'It only says how fast, with no direction. That is speed.'}]});

/* ---------------- discoveries ---------------- */
PL.disc({id:'speed-race',room:'1.2',icon:'🏎️',title:'Speed Racer',minutes:8,
  words:['distance','time','metre','second','speed'],
  cover:['1.1.6','1.2.1'],
  spark:'Two cars are about to race for <b>5 seconds</b>. Slide to choose how hard each car pushes, then press <b>Race!</b> Which car wins? Can you make a car win by a lot? Or make it a tie?',
  sim:function(api){
    var st=api.state;st.s1=3;st.s2=2;st.t=-1;st.d1=0;st.d2=0;st.done=false;
    var X0=36,PX=14.5;
    api.slider('🏎️ Red car pushes',1,6,3,.1,function(v){st.s1=v;},function(v){return v.toFixed(1)+' m each second';});
    api.slider('🚙 Blue car pushes',1,6,2,.1,function(v){st.s2=v;},function(v){return v.toFixed(1)+' m each second';});
    api.button('🏁 Race!',function(){st.t=0;st.d1=0;st.d2=0;st.done=false;api.caption('');},'go');
    api.button('↺ Again',function(){st.t=-1;st.d1=0;st.d2=0;st.done=false;api.caption('');});
    api.slowBtn();
    api.onTick(function(dt){
      if(st.t<0||st.done)return;
      st.t+=dt;
      if(st.t>=5){st.t=5;st.d1=st.s1*5;st.d2=st.s2*5;st.done=true;
        api.caption('After 5 seconds: red went '+st.d1.toFixed(1)+' metres, blue went '+st.d2.toFixed(1)+' metres.');}
      else{st.d1=st.s1*st.t;st.d2=st.s2*st.t;}
    });
    api.onDraw(function(){
      skyBg();cloud(70,40,1);cloud(330,28,.8);
      ctx.fillStyle='#8bc97a';ctx.fillRect(0,96,520,244);
      [150,226].forEach(function(y){
        ctx.fillStyle='#5b6670';ctx.fillRect(0,y,520,58);
        ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.setLineDash([14,12]);ctx.beginPath();ctx.moveTo(0,y+29);ctx.lineTo(520,y+29);ctx.stroke();ctx.setLineDash([]);
      });
      for(var m=0;m<=30;m+=5){
        var x=X0+m*PX;line2(x,208,x,216,'#17395c',2);line2(x,284,x,294,'#17395c',2);
        txt(m+' m',x,318,17,'#17395c','center');
      }
      /* finish line */
      var fx=X0+25*PX+18;
      for(var k=0;k<6;k++){ctx.fillStyle=k%2?'#fff':'#17395c';ctx.fillRect(fx,150+k*9.67,7,9.67);ctx.fillStyle=k%2?'#17395c':'#fff';ctx.fillRect(fx+7,150+k*9.67,7,9.67);}
      for(var k2=0;k2<6;k2++){ctx.fillStyle=k2%2?'#fff':'#17395c';ctx.fillRect(fx,226+k2*9.67,7,9.67);ctx.fillStyle=k2%2?'#17395c':'#fff';ctx.fillRect(fx+7,226+k2*9.67,7,9.67);}
      drawCar(X0+st.d1*PX,200,'#e2574c',1);
      drawCar(X0+st.d2*PX,276,'#3f87c9',1);
      panel(140,8,240,38,'rgba(255,253,246,.95)');
      txt('⏱ time: '+(st.t<0?'0.0':st.t.toFixed(1))+' s',260,35,22,'#17395c','center');
      if(st.done){
        flag(X0+st.d1*PX,'#e2574c',st.d1);flag(X0+st.d2*PX,'#3f87c9',st.d2);
      }
      txt('🏎️ red: '+st.d1.toFixed(1)+' m',10,146,18,'#9a2a20');
      txt('🚙 blue: '+st.d2.toFixed(1)+' m',10,222,18,'#245f9a');
    });
    function flag(x,col,d){line2(x,100,x,150,col,3,[4,4]);txt(d.toFixed(1)+' m',x,92,18,col,'center');}
  },
  reveal:'Both cars raced for the <b>same time</b>: 5 seconds. The car that went further in that time was the faster one.\n\nScientists describe this with one word: {{speed}}. Speed tells us how much {{distance}} something covers in a certain {{time}}.\n\nWe measure distance in {{metre|metres}} and time in {{second|seconds}}. So the number you set, "metres each second", is the car’s speed!',
  story:{title:'The Rooftop Rickshaw Race',text:'Khala Zara’s rooftop workshop smelled of oil, chai and slightly burnt toast.\n\n“Today,” she announced, waving a spanner, “we find out which of my clockwork rickshaws has the greater {{speed|speed}}!”\n\nSami’s rickshaw was red and rattled like a bag of spoons. Noor’s was blue and hummed like a bee with a secret. Khala Zara lined them up on the long plank and clicked her stopwatch. “Ready, steady, TICK-TOCK!”\n\nBoth rickshaws shot forward. At exactly five {{second|seconds}}, she shouted, “STOP!”\n\nRed had covered ten {{metre|metres}}. Blue had covered fifteen.\n\n“Blue covered more {{distance}} in the same {{time}},” said Khala Zara. “So blue is faster.”\n\n“But mine makes a much better noise!” wailed Sami.\n\n“Noise,” said Noor sweetly, “is not speed.” Then her rickshaw drove straight into the chai tray, and everybody agreed that speed was only half the story.'},
  inside:{title:'Speed is a "how much, for each" number',text:'Speed answers one question: <b>how far do you go in each second?</b>\n\nIf red goes 3 metres in every second, then after 5 seconds it has gone 3 + 3 + 3 + 3 + 3 = 15 metres. We can find speed by doing the sum the other way round: <b>15 metres ÷ 5 seconds = 3 metres per second</b>.\n\nThe word <i>per</i> means "for each". So "3 metres per second" means "3 metres for each second". We write it as <b>3 m/s</b>.\n\nTry it: set blue to 2. How far will it go in 5 seconds? Race and check your guess!'},
  challenge:{text:'Make the <b>red car</b> go exactly <b>10 metres</b> in the 5 seconds. Race to check!',
    hint:'Each second red goes its number of metres. After 5 seconds, which number gives 10?',
    check:function(api){var s=api.state;return s.done&&Math.abs(s.d1-10)<0.15;}},
  checks:[
    {q:'Blue went 15 metres in 5 seconds. Red went 10 metres in 5 seconds. Which car has the greater speed?',opts:['Red','Blue','They are the same'],a:1,why:'Blue covered more distance in the same time.'},
    {q:'A snail crawls 1 metre in 10 seconds. A beetle crawls 1 metre in 5 seconds. Who is faster?',opts:['The snail','The beetle','Neither'],a:1,why:'The beetle takes less time for the same distance, so it has the greater speed.'}
  ],
  home:'Put two pieces of tape on the floor, 2 metres apart. Time your family walking from one to the other with a phone stopwatch. Who has the greatest speed? Could you walk faster?',
  dinner:'Who in our family is the fastest at walking from the front door to the table? How could we find out fairly?'});
})();
