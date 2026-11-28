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
  ur:'رفتار',formal:'Speed is the distance travelled per unit time: speed = distance ÷ time, or v = s ÷ t. Unit: metres per second (m/s).',
  mixQ:[{s:'A car goes 20 metres every second. That tells us its ___ .',a:'speed',b:'velocity',ans:'a',why:'It only says how fast, with no direction. That is speed.'}]});

/* ---- room 1.1 words (Measure It) ---- */
PL.word({id:'length',w:'length',say:'LENGTH',room:'1.1',
  mean:'How long something is, from one end to the other.',
  ex:'The length of my pencil is about fifteen centimetres.',
  ur:'لمبائی',
  formal:'The distance between two points, or the size of an object from end to end. SI unit: metre (m). Length is a base quantity.'});
PL.word({id:'ruler',w:'ruler',say:'ROO-lur',room:'1.1',
  mean:'A straight stick with marks for measuring length. The big marks are centimetres and the tiny marks are millimetres.',
  ex:'I used a ruler to measure my pencil.',
  formal:'A ruler measures length. It is marked in centimetres (cm) and millimetres (mm): 10 mm = 1 cm and 100 cm = 1 m. Start at the 0 mark (or subtract the start reading) and look straight down at the mark so your reading is not slanted.'});
PL.word({id:'measuring-cylinder',w:'measuring cylinder',say:'MEZH-ur-ing SILL-in-der',room:'1.1',
  mean:'A tall, clear tube with marks up the side. It shows how much liquid is inside.',
  ex:'We poured the water into the measuring cylinder to see how much there was.',
  ur:'پیمائشی سلنڈر',
  formal:'Used to measure the volume of a liquid, in millilitres (mL) or cm³ (1 mL = 1 cm³). Read the scale at eye level, at the bottom of the curved surface of the water. The volume of a small solid is found by lowering it into water: the volume is the rise in the water level.'});
PL.word({id:'measuring-unit',w:'unit',say:'YOO-nit',room:'1.1',
  mean:'The name of one standard amount we measure with, so that numbers make sense. Metres and seconds are units.',
  ex:'A number is not much use without a unit, so say 8 centimetres, not just 8.',
  ur:'اکائی',
  formal:'A standard amount used to measure a quantity. A measurement is a number and a unit, for example 5 m or 3 s.'});
PL.word({id:'kilogram',w:'kilogram',say:'KILL-oh-gram',room:'1.1',
  mean:'The unit for how much stuff is in something. Four mangoes are about one kilogram.',
  ex:'We bought one kilogram of mangoes at the market.',
  root:'"Kilo" comes from a Greek word that means "a thousand". A kilogram is a thousand grams.',ur:'کلوگرام',
  formal:'The SI unit of mass. Symbol: kg. 1 kg = 1000 g. Mass is a base quantity.'});
PL.word({id:'base-quantity',w:'base quantity',say:'BAYSS KWON-tih-tee',room:'1.1',
  mean:'One of the basic things we can measure, like length, mass and time. Other measurements are built from these.',
  ex:'Time is a base quantity, and we measure it in seconds.',
  ur:'بنیادی مقدار',
  formal:'A quantity that is a starting point and is not built from other quantities. Examples: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A) and temperature (kelvin, K). Speed is not a base quantity: it is built from length and time.'});
PL.word({id:'stopwatch',w:'stopwatch',say:'STOP-wotch',room:'1.1',
  mean:'A watch you start and stop with a button. It tells you exactly how long something took.',
  ex:'I pressed the stopwatch when the race began.',
  ur:'اسٹاپ واچ',
  formal:'A clock used to measure a time interval: start it at the beginning of the event and stop it at the end. A digital stopwatch shows tenths or hundredths of a second. Human reaction time (about 0.2 s) adds error, so time many repeats and use the average.'});
PL.word({id:'pendulum',w:'pendulum',say:'PEN-dyoo-lum',room:'1.1',
  mean:'A weight hanging on a string that swings to and fro, like the weight inside an old clock.',
  ex:'The pendulum in the old clock swings once every two seconds.',
  root:'From the Latin word "pendere", which means "to hang". A pendant also hangs.',ur:'پنڈولم',
  formal:'A mass (the bob) hanging on a string from a fixed point. It oscillates, which means it swings to and fro, in a regular way.'});
PL.word({id:'pendulum-period',w:'period',say:'PEER-ee-ud',room:'1.1',
  mean:'The time one full swing takes: out, and back to where it started.',
  ex:'The period of the pendulum was two seconds.',
  formal:'The period of oscillation is the time for one complete swing, out and back. To measure it, time many swings (for example 10) and divide: period = total time ÷ number of swings. Unit: second (s).'});
PL.word({id:'direction',w:'direction',say:'dih-REK-shun',room:'1.1',
  mean:'Which way something points or moves, such as left, right, up, down, north or south.',
  ex:'The wind changed direction and blew from the west.',
  ur:'سمت',
  formal:'The way a vector points. We can give it as a compass point (north), as an angle, or as + and − on a straight line.'});
PL.word({id:'magnitude',w:'magnitude',say:'MAG-nih-tyood',room:'1.1',
  mean:'How big something is: its size or amount, without saying which way.',
  ex:'The magnitude of the wind speed is ten metres per second.',
  root:'From the Latin word "magnus", which means "big". Think of magnify and magnificent.',ur:'مقدار',
  formal:'The size of a quantity. A scalar has magnitude only. A vector has magnitude and direction.'});
PL.word({id:'scalar',w:'scalar',say:'SKAY-lar',room:'1.1',
  mean:'A measurement that only has a size, like 5 metres or 3 seconds. It does not point anywhere.',
  ex:'Time is a scalar because it has a size but no direction.',
  mix:['vector'],mixNote:'A scalar is size only. A vector is size plus direction.',
  mixQ:[{s:'A bag of mangoes has a mass of 2 kg. Mass has a size only, so it is a ___ .',a:'scalar',b:'vector',ans:'a',why:'There is no direction in 2 kg, so mass is a scalar.'},
        {s:'"The wind blows at 10 m/s towards the north." That kind of measurement is a ___ .',a:'scalar',b:'vector',ans:'b',why:'It has a size AND a direction (north), so it is a vector.'}],
  root:'It is related to the word "scale", like the marks on a ruler. A scalar is just a number on a scale.',ur:'غیر سمتی مقدار',
  formal:'A scalar quantity has magnitude (size) only. Scalars: distance, speed, time, mass, energy and temperature.'});
PL.word({id:'vector',w:'vector',say:'VEK-ter',room:'1.1',
  mean:'A measurement with a size AND a direction, like 5 metres per second to the east.',
  ex:'Velocity is a vector because it tells us the size and the direction.',
  mix:['scalar'],mixNote:'A vector is size plus direction. A scalar is size only.',
  root:'From the Latin word "vector", which means "a carrier". A vector carries you somewhere, with a size and a way to go.',ur:'سمتی مقدار',
  formal:'A vector quantity has magnitude and direction. Vectors: force, weight, velocity, acceleration, momentum, electric field strength and gravitational field strength. We draw a vector as an arrow: the length shows the magnitude and the arrowhead shows the direction.'});

/* ---- room 1.2 words (On the Move) ---- */
PL.word({id:'velocity',w:'velocity',say:'vuh-LOSS-ih-tee',room:'1.2',
  mean:'How fast something goes and which way it goes.',
  ex:'The boat’s velocity is three metres per second towards the shore.',
  mix:['speed'],mixNote:'Speed only says how fast. Velocity also says which way.',
  mixQ:[{s:'A cyclist rides at 5 m/s towards the east. This tells us her ___ .',a:'speed',b:'velocity',ans:'b',why:'It gives the size AND the direction (east), so it is velocity.'},
        {s:'A speedometer reads 60 km/h but does not say which way the car is going. It shows the car’s ___ .',a:'speed',b:'velocity',ans:'a',why:'There is no direction, only how fast. That is speed.'}],
  root:'From the Latin word "velox", which means "quick".',ur:'سمتی رفتار',
  formal:'Velocity is speed in a given direction. It is a vector. Unit: metres per second (m/s). On a straight line, opposite directions are shown with + and −, so +4 m/s and −4 m/s are different velocities with the same speed.'});
PL.word({id:'metre-per-second',w:'metre per second',say:'MEE-tuh per SEK-und',room:'1.2',
  mean:'The unit for speed. 3 metres per second means you go 3 metres every second.',
  ex:'A person walking goes about one metre per second.',
  ur:'میٹر فی سیکنڈ',
  formal:'The SI unit of speed and velocity. Symbol: m/s. 1 m/s = 3.6 km/h.'});
PL.word({id:'average-speed',w:'average speed',say:'AV-rij SPEED',room:'1.2',
  mean:'The speed for a whole trip: all the distance divided by all the time, stops included.',
  ex:'Our average speed was low because we stopped for samosas.',
  ur:'اوسط رفتار',
  formal:'Average speed = total distance travelled ÷ total time taken. Unit: m/s. Time spent stopped counts in the total time.'});
PL.word({id:'at-rest',w:'at rest',say:'at REST',room:'1.2',
  mean:'Not moving at all. Perfectly still.',
  ex:'The ball sat at rest on the grass until Sami kicked it.',
  ur:'حالتِ سکون',
  formal:'An object at rest has a speed of zero. On a distance-time graph it is a flat (horizontal) line.'});
PL.word({id:'constant-speed',w:'constant speed',say:'KON-stunt SPEED',room:'1.2',
  mean:'A speed that stays exactly the same. No speeding up and no slowing down.',
  ex:'The train moved at a constant speed of twenty metres every second.',
  ur:'یکساں رفتار',
  formal:'Constant speed: equal distances are covered in equal times. On a distance-time graph it is a straight sloping line. On a speed-time graph it is a flat line.'});
PL.word({id:'distance-time-graph',w:'distance-time graph',say:'DISS-tuns TIME graf',room:'1.2',
  mean:'A picture of a journey. Time goes along the bottom and distance goes up the side.',
  ex:'The distance-time graph of Sami’s walk had a flat part where he stopped.',
  ur:'فاصلہ-وقت گراف',
  formal:'A graph of distance (vertical axis) against time (horizontal axis). Flat line: at rest. Straight sloping line: constant speed. Curve getting steeper: accelerating. Curve getting flatter: decelerating. Speed = gradient of a straight section.'});
PL.word({id:'gradient',w:'gradient',say:'GRAY-dee-unt',room:'1.2',
  mean:'How steep a line is. A steep line has a big gradient.',
  ex:'The gradient of the hill was so steep that my bicycle slowed down.',
  root:'It is linked to the word "grade", which comes from the Latin word "gradus", meaning "a step".',ur:'ڈھلوان',
  formal:'Gradient = change in the vertical value ÷ change in the horizontal value (rise ÷ run). On a distance-time graph, gradient = speed. On a speed-time graph, gradient = acceleration.'});

PL.word({id:'acceleration',w:'acceleration',say:'ak-sell-er-AY-shun',room:'1.2',
  mean:'How fast your speed changes. Going 3 m/s faster every second is an acceleration.',
  ex:'The racing car has a huge acceleration at the start of the race.',
  mix:['speed'],mixNote:'Speed is how fast you go. Acceleration is how quickly that speed changes.',
  mixQ:[{s:'A rocket is going at 100 m/s. That tells us its ___ .',a:'speed',b:'acceleration',ans:'a',why:'It says how fast, not how quickly the speed is changing. That is speed.'},
        {s:'The rocket’s speed goes up by 5 m/s every second. That is its ___ .',a:'speed',b:'acceleration',ans:'b',why:'How quickly the speed changes is acceleration.'}],
  root:'From the Latin word "accelerare", which means "to hurry up".',ur:'اسراع',
  formal:'Acceleration is the change in velocity per unit time: a = Δv ÷ Δt. Unit: metres per second squared (m/s²). It is a vector. On a speed-time graph, acceleration = gradient.'});
PL.word({id:'deceleration',w:'deceleration',say:'dee-sell-er-AY-shun',room:'1.2',
  mean:'Slowing down. If a bike loses 2 m/s every second, it is decelerating.',
  ex:'The brakes gave the bicycle a strong deceleration.',
  mix:['acceleration'],mixNote:'Same idea, opposite sign: speeding up is acceleration, slowing down is deceleration (a negative acceleration).',
  mixQ:[{s:'A cyclist squeezes the brakes and slows from 6 m/s to 2 m/s. This is a ___ .',a:'acceleration',b:'deceleration',ans:'b',why:'The speed is getting smaller, so it is a deceleration.'}],
  root:'The "de-" at the start means "down" or "away", so decelerate means to go less fast.',ur:'منفی اسراع',
  formal:'A deceleration is a negative acceleration: the velocity gets smaller. For example a = −2 m/s² means the speed falls by 2 m/s every second (for something moving in the positive direction).'});
PL.word({id:'metre-per-second-squared',w:'metre per second squared',say:'MEE-tuh per SEK-und SKWAIRD',room:'1.2',
  mean:'The unit for acceleration. 2 m/s² means your speed goes up by 2 m/s every second.',
  ex:'The unit of acceleration is the metre per second squared.',
  ur:'میٹر فی سیکنڈ مربع',
  formal:'The SI unit of acceleration. Symbol: m/s². It means "metres per second, every second".'});
PL.word({id:'constant-acceleration',w:'constant acceleration',say:'KON-stunt ak-sell-er-AY-shun',room:'1.2',
  mean:'Speeding up by exactly the same amount every single second.',
  ex:'The rocket had constant acceleration: five metres per second faster every second.',
  ur:'یکساں اسراع',
  formal:'Constant (uniform) acceleration: the velocity changes by equal amounts in equal times. On a speed-time graph it is a straight sloping line.'});
PL.word({id:'speed-time-graph',w:'speed-time graph',say:'SPEED TIME graf',room:'1.2',
  mean:'A picture of how speed changes on a journey. Time goes along the bottom and speed goes up the side.',
  ex:'On the speed-time graph, the line went up as the car sped up.',
  ur:'رفتار-وقت گراف',
  formal:'A graph of speed (vertical axis) against time (horizontal axis). Flat line: constant speed (a flat line along the bottom: at rest). Straight line sloping up: constant acceleration. Straight line sloping down: constant deceleration. Curve: changing acceleration. Gradient = acceleration. Area under the graph = distance travelled.'});
PL.word({id:'free-fall',w:'free fall',say:'FREE fawl',room:'1.2',
  mean:'Falling with only the pull of the Earth acting. Nothing else pushes or pulls.',
  ex:'In free fall, the ball falls faster and faster.',
  ur:'آزادانہ گرنا',
  formal:'Free fall is motion under gravity alone, with no air resistance. Near the Earth’s surface the acceleration of free fall, g, is approximately constant and about 9.8 m/s². So a falling object’s speed rises by about 9.8 m/s every second, whatever its mass.'});
PL.word({id:'terminal-velocity',w:'terminal velocity',say:'TER-min-ul vuh-LOSS-ih-tee',room:'1.2',
  mean:'The top speed a falling thing reaches, when the air pushes up as hard as gravity pulls down.',
  ex:'The skydiver reached her terminal velocity and stopped speeding up.',
  root:'"Terminal" comes from the Latin word "terminus", which means "an end" or "a limit". It is the limit of the falling speed.',ur:'حدی رفتار',
  formal:'The constant velocity reached by a falling object when the air (or liquid) resistance acting upwards equals the weight acting downwards. The forces balance, so the resultant force and the acceleration are zero. Terminal velocity depends on the shape and size of the object.'});

/* ---------------- discoveries ---------------- */
PL.disc({id:'speed-race',room:'1.2',icon:'🏎️',title:'Speed Racer',minutes:8,
  words:['distance','time','metre','second','speed'],
  cover:['1.2.1'],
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
/* ================= room 1.1: Measure It ================= */
PL.disc({id:'measure-it-right',room:'1.1',icon:'📏',title:'Measure It Right',minutes:10,
  words:['length','ruler','measuring-cylinder','kilogram','measuring-unit','base-quantity'],
  cover:['1.1.1'],
  spark:'Three tools wait on the table: a stick with marks, a tall clear tube and a kitchen scale. Tap each tool and play. Can you measure a pencil, some water and some mangoes <b>exactly</b> right?',
  sim:function(api){
    var st=api.state;st.mode='ruler';st.L=6.5;st.px=2;st.drag=null;st.water=40;st.stone=false;st.mango=0;
    st.okR=false;st.okC=false;st.okS=false;
    var RX=50,RS=28,TX=236,TW=64,TY=40,TH=250;
    function f1(v){return v.toFixed(1);}
    api.slider('✏️ Pencil length',3,12,6.5,.1,function(v){st.L=v;st.px=clamp(st.px,0,15-v);st.mode='ruler';},function(v){return f1(v)+' cm';});
    api.slider('💧 Water poured in',0,75,40,1,function(v){st.water=v;st.mode='tube';},function(v){return v+' mL';});
    api.slider('🥭 Mangoes on the scale',0,8,0,1,function(v){st.mango=v;st.mode='scale';},function(v){return v+(v===1?' mango':' mangoes');});
    api.button('📏 Stick with marks',function(){st.mode='ruler';});
    api.button('🧪 Tall tube',function(){st.mode='tube';});
    api.button('⚖️ Scale',function(){st.mode='scale';});
    api.button('🪨 Stone in / out',function(){st.stone=!st.stone;st.mode='tube';});
    api.onPointer({
      down:function(x,y){
        if(st.mode!=='ruler')return;
        var x0=RX+st.px*RS;
        if(x>=x0-8&&x<=x0+st.L*RS+8&&y>=186&&y<=236)st.drag=x-x0;
      },
      move:function(x,y){
        if(st.drag===null)return;
        var c=(x-st.drag-RX)/RS;c=clamp(c,0,15-st.L);c=Math.round(c*10)/10;if(c<.2)c=0;st.px=c;
      },
      up:function(){st.drag=null;}
    });
    api.onTick(function(){
      var vol=st.water+(st.stone?25:0),cap='';
      if(st.px===0&&Math.abs(st.L-8)<.05)st.okR=true;
      if(vol===60)st.okC=true;
      if(st.mango===4)st.okS=true;
      if(st.mode==='ruler')cap=st.px===0?'The left end is on 0, so the pencil’s length is '+f1(st.L)+' cm.':'Not on 0 yet! Length = '+f1(st.px+st.L)+' − '+f1(st.px)+' = '+f1(st.L)+' cm. Drag the pencil to 0.';
      else if(st.mode==='tube')cap=st.stone?'Water was '+st.water+' mL. With the stone it is '+vol+' mL. The stone’s volume is the rise: 25 mL.':'The water reads '+vol+' mL. Read the bottom of the curve, with your eye level with it.';
      else cap=st.mango+' mango'+(st.mango===1?'':'es')+' = '+(st.mango*.25).toFixed(2)+' kg. Four mangoes make about 1 kg.';
      api.caption(cap);
    });
    function drawRuler(){
      ctx.fillStyle='#f3d79a';rr2(RX-14,236,15*RS+28,68,8);ctx.fill();
      ctx.strokeStyle='#caa05a';ctx.lineWidth=2;ctx.stroke();
      for(var mm=0;mm<=150;mm++){var x=RX+mm*RS/10,len=mm%10===0?24:(mm%5===0?17:10);line2(x,238,x,238+len,'#17395c',mm%10===0?2:1);}
      for(var c=0;c<=15;c++)txt(String(c),RX+c*RS,290,18,'#17395c','center');
      txt('cm',RX+15*RS+26,290,18,'#46647f','left');
      var x0=RX+st.px*RS,x1=x0+st.L*RS,py=190;
      ctx.fillStyle='#f4c542';rr2(x0,py,x1-x0-16,34,4);ctx.fill();
      ctx.fillStyle='#f2a6a0';rr2(x0,py,14,34,4);ctx.fill();
      ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.moveTo(x1-16,py);ctx.lineTo(x1,py+17);ctx.lineTo(x1-16,py+34);ctx.closePath();ctx.fill();
      ctx.fillStyle='#3a3a3a';ctx.beginPath();ctx.moveTo(x1-6,py+12);ctx.lineTo(x1,py+17);ctx.lineTo(x1-6,py+22);ctx.closePath();ctx.fill();
      line2(x0,py+34,x0,268,'#e2574c',2,[4,4]);line2(x1,py+34,x1,268,'#3f87c9',2,[4,4]);
      if(st.px>0)txt('👆 drag the pencil to 0',RX,176,18,'#9a2a20');
      panel(10,8,340,118);
      txt('left end at: '+f1(st.px)+' cm',24,38,20);
      txt('tip at: '+f1(st.px+st.L)+' cm',24,68,20);
      txt(st.px===0?'length = '+f1(st.L)+' cm = '+Math.round(st.L*10)+' mm':'length = '+f1(st.px+st.L)+' − '+f1(st.px)+' = '+f1(st.L)+' cm',24,102,20,'#245f9a');
    }
    function drawTube(){
      var vol=st.water+(st.stone?25:0),bt=TY+TH,wy=bt-vol*2.5;
      ctx.fillStyle='rgba(220,240,255,.55)';rr2(TX,TY,TW,TH,8);ctx.fill();
      ctx.fillStyle='rgba(63,135,201,.6)';ctx.fillRect(TX+3,wy,TW-6,Math.max(0,bt-wy-3));
      if(st.stone){ctx.fillStyle='#8a8f98';ctx.beginPath();ctx.ellipse(TX+TW/2,bt-16,19,13,0,0,7);ctx.fill();}
      ctx.strokeStyle='#17395c';ctx.lineWidth=3;rr2(TX,TY,TW,TH,8);ctx.stroke();
      for(var m=0;m<=100;m+=10){var y=bt-m*2.5;line2(TX+TW,y,TX+TW-(m%50===0?22:13),y,'#17395c',2);txt(String(m),TX+TW+8,y+6,18,'#17395c','left');}
      ctx.strokeStyle='#245f9a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(TX+3,wy-5);ctx.quadraticCurveTo(TX+TW/2,wy+5,TX+TW-3,wy-5);ctx.stroke();
      line2(150,wy,TX+TW/2,wy,'#e2574c',2,[5,5]);
      ctx.font='32px serif';ctx.fillStyle='#17395c';ctx.fillText('👁',108,wy+12);
      txt('eye level',18,wy-18,18,'#9a2a20');
      txt('mL',TX+TW+8,TY-10,18,'#46647f');
      panel(364,40,148,vol===60?118:(st.stone?150:118));
      txt('reads',376,68,19,'#46647f');
      txt(vol+' mL',376,104,30,'#245f9a');
      if(st.stone){txt('before: '+st.water+' mL',376,134,18);txt('after: '+vol+' mL',376,158,18);txt('stone: 25 mL',376,182,18,'#9a2a20');}
    }
    function drawScale(){
      var kg=st.mango*.25;
      txt('each mango ≈ 0.25 kg',260,40,19,'#46647f','center');
      ctx.fillStyle='#17395c';rr2(170,56,180,80,12);ctx.fill();
      txt(kg.toFixed(2)+' kg',260,110,36,'#9ff5a8','center');
      ctx.fillStyle='#d8dde3';rr2(130,262,260,34,10);ctx.fill();
      ctx.fillStyle='#c4955a';rr2(170,238,180,30,12);ctx.fill();
      ctx.font='34px serif';ctx.fillStyle='#17395c';
      for(var i=0;i<st.mango;i++){ctx.fillText('🥭',186+(i%4)*38,236-Math.floor(i/4)*30);}
    }
    api.onDraw(function(){
      skyBg();cloud(60,28,.8);cloud(420,60,.7);
      ctx.fillStyle='#d9b88a';ctx.fillRect(0,298,520,42);
      if(st.mode==='ruler')drawRuler();else if(st.mode==='tube')drawTube();else drawScale();
      txt('jobs done:  '+(st.okR?'✔':'○')+' pencil   '+(st.okC?'✔':'○')+' water   '+(st.okS?'✔':'○')+' mangoes',14,326,18,'#5b3a1a');
    });
  },
  reveal:'Each tool measures a different thing. The {{ruler}} measures {{length}}. The {{measuring-cylinder}} measures how much liquid there is. The scale measures how much stuff is in something, in {{kilogram|kilograms}}.\n\nEvery measurement needs a number and a {{measuring-unit|unit}}: 8 cm, 60 mL, 1 kg. Without the unit, "8" means nothing!\n\nLength, mass and time are three {{base-quantity|base quantities}}. All other measurements are built from the basic ones.',
  story:{title:'The Shelf That Was Too Short',text:'Khala Zara was building a shelf for her chai cups. “It must be eighty-five centimetres long,” she said, “or the Wobble-o-Matic will not fit under it.”\n\nSami grabbed a {{ruler}}. To save time, he laid the wood with one end at the 5 mark. At the other end the ruler said 85. “Eighty-five!” he cheered, and sawed.\n\nNoor peeped over the top of her book. “Sami,” she said, “you did not start at zero.”\n\nThe shelf was exactly eighty centimetres long. It was five centimetres too short, and the Wobble-o-Matic hung out of the end like a tongue.\n\n“Always start at zero,” said Khala Zara, “or subtract the start mark. Eighty-five minus five is eighty. The {{length}} was eighty, not eighty-five.”\n\nTo cheer everybody up, she fetched a bag of mangoes and the kitchen scale. “One {{kilogram}}, please. That is about four mangoes.” Biscuit the cat sprang onto the scale first and stared at the number.\n\n“Four kilograms of cat,” read Noor solemnly. “And not one gram of shame.”\n\n“A number needs a {{measuring-unit|unit}},” said Khala Zara. “Four what? Four metres of cat? Four mangoes? Four kilograms! Always say the unit.”\n\nThe shelf was cut again. This time Sami checked it twice, and Biscuit stayed on the scale until the mangoes arrived.'},
  inside:{title:'Reading a measuring tool',text:'A <b>ruler</b> is marked in centimetres (cm) and tiny millimetres (mm). There are 10 mm in 1 cm and 100 cm in 1 metre. Start at the 0 mark. If you cannot, <b>subtract</b>: tip reading minus start reading. Put your eye straight above the mark, because looking from the side gives a wrong reading.\n\nA <b>measuring cylinder</b> shows {{volume}} in millilitres (mL). 1 mL is the same as 1 cm³. Read it with your eye level with the water. Water curves up the glass, so read the <b>bottom of the curve</b>.\n\nSecret trick for a stone: read the water level, drop the stone in, and read again. The stone’s volume is the <b>rise</b>: 65 − 40 = 25 mL.\n\nLength, mass and time are base quantities. Speed is not, because it is built from distance and time. And what if the unit is missing? Then "8" could be 8 cm, 8 m or 8 kg!'},
  challenge:{text:'Do all three jobs. <b>1.</b> Make a pencil exactly 8.0 cm long and drag it so its left end is on 0. <b>2.</b> Make the water read exactly 60 mL (the stone may help). <b>3.</b> Put exactly 1 kg of mangoes on the scale. The ticks at the bottom of the picture show how you are doing.',
    hint:'Slide the pencil to 8.0 and drag it left until it clicks on 0. Pour 60 mL. Four mangoes make 1 kg.',
    check:function(api){var s=api.state;return !!(s.okR&&s.okC&&s.okS);}},
  checks:[
    {q:'A pencil starts at the 3 cm mark and its tip is at the 12 cm mark. How long is it?',opts:['12 cm','9 cm','15 cm'],a:1,why:'12 − 3 = 9 cm. When you do not start at 0, subtract the start reading.'},
    {q:'Where should your eye be when you read a measuring cylinder?',opts:['Level with the water','Looking down from far above','It does not matter'],a:0,why:'Reading level with the water keeps the number true.'},
    {q:'The water reads 40 mL. You drop in a stone and it rises to 55 mL. What is the stone’s volume?',opts:['95 mL','55 mL','15 mL'],a:2,why:'The rise is 55 − 40 = 15 mL, and that is the stone’s volume.'}
  ],
  home:'Measure your hand, your shoe and your bed with a ruler or tape measure. Write each answer with its unit. Then use a kitchen measuring jug to measure a cup of water, reading it with your eye level with the water.',
  dinner:'Why do shopkeepers and tailors all use the same units? What would go wrong if everybody used their own hand-span?'});
PL.disc({id:'swing-timer',room:'1.1',icon:'⏱️',title:'The Swing Timer',minutes:10,
  words:['stopwatch','pendulum','pendulum-period'],
  cover:['1.1.2','1.1.3'],
  spark:'A weight swings on a string, like the weight inside an old clock. How long does <b>one</b> swing take? Press the timing buttons a few times. Is it easy to time just one swing? What happens if you time ten swings instead?',
  sim:function(api){
    var st=api.state;st.L=1;st.heavy=1;st.fr=0;st.timing=null;st.res1=[];st.res10=[];st.last=null;st.done10ok=false;st.cap='Press a timing button to start the stopwatch.';
    function T(){return 2*Math.PI*Math.sqrt(st.L/9.8);}
    function f2(v){return v.toFixed(2);}
    function avg(a){if(!a.length)return '—';var s=0;a.forEach(function(x){s+=x;});return f2(s/a.length)+' s';}
    function lastTxt(a){return a.length?a.slice(-3).map(f2).join(' '):'—';}
    function start(n){st.timing={n:n,t:0};st.fr=0;st.cap='Timing '+n+(n===1?' swing…':' swings…');}
    api.slider('📏 String length',.2,2,1,.05,function(v){st.L=v;st.timing=null;},function(v){return v.toFixed(2)+' metres';});
    api.slider('🪨 Weight on the string',1,3,1,1,function(v){st.heavy=v;},function(v){return v===1?'light':(v===2?'medium':'heavy');});
    api.button('⏱ Time 1 swing',function(){start(1);},'go');
    api.button('⏱ Time 10 swings',function(){start(10);},'go');
    api.button('🧹 Clear tries',function(){st.res1=[];st.res10=[];st.timing=null;st.last=null;st.cap='Tries cleared. Start again!';});
    api.slowBtn();
    api.onTick(function(dt){
      var P=T();st.fr+=dt/P;
      if(st.timing){
        st.timing.t+=dt;
        if(st.timing.t>=st.timing.n*P){
          var n=st.timing.n,m=Math.max(.1,n*P+(Math.random()*.4-.2)),arr=n===1?st.res1:st.res10;
          st.last=m;arr.push(m/n);if(arr.length>20)arr.shift();
          if(n===10&&Math.abs(P-1)<.06)st.done10ok=true;
          st.cap=n+(n===1?' swing took ':' swings took ')+m.toFixed(2)+' s, so one swing took '+m.toFixed(2)+' ÷ '+n+' = '+f2(m/n)+' s.';
          st.timing=null;
        }
      }
      api.caption(st.cap);
    });
    api.onDraw(function(){
      skyBg();cloud(300,300,.6);
      ctx.fillStyle='#8a5a2b';rr2(60,18,140,14,4);ctx.fill();
      var px=130,py=34,len=st.L*100,th=.26*Math.cos(2*Math.PI*st.fr);
      var bx=px+len*Math.sin(th),by=py+len*Math.cos(th),r=10+st.heavy*4;
      line2(px,py,px,py+len,'rgba(23,57,92,.25)',2,[4,6]);
      line2(px,py,bx,by,'#17395c',3);
      circ(px,py,5,'#17395c');
      circ(bx,by,r,'#e2574c','#9a2a20',3);circ(bx-r*.3,by-r*.3,r*.25,'rgba(255,255,255,.55)');
      panel(244,8,268,266);
      var t=st.timing?st.timing.t:(st.last||0);
      txt('⏱ '+t.toFixed(1)+' s',258,46,30);
      txt('string: '+st.L.toFixed(2)+' m',258,76,19,'#46647f');
      txt('1-swing tries: '+st.res1.length,258,112,19);
      txt('last: '+lastTxt(st.res1),258,134,19,'#245f9a');
      txt('average: '+avg(st.res1),258,156,19,'#245f9a');
      txt('10-swing tries: '+st.res10.length,258,194,19);
      txt('last: '+lastTxt(st.res10),258,216,19,'#9a2a20');
      txt('average: '+avg(st.res10),258,238,19,'#9a2a20');
      txt('(seconds for ONE swing)',258,262,18,'#46647f');
    });
  },
  reveal:'A weight hanging on a string that swings to and fro is a {{pendulum}}. The time it takes to swing out and back to where it started is its {{pendulum-period|period}}.\n\nTiming <b>one</b> swing is tricky. Your thumb is never perfect on the button, and a small mistake is big when the time is short!\n\nSo scientists time <b>many</b> swings, say ten, and divide. The same small mistake is shared between ten swings, so it shrinks. Then they repeat it and take the {{average}}.\n\nThe tool for timing is a {{stopwatch}}.',
  story:{title:'The Clock That Ran Late',text:'Khala Zara had a pendulum clock older than the rickshaw stand outside. Its brass weight swung to and fro all day. Tonight it was running late, and so was supper.\n\n“To fix it, I must know how long one swing takes,” she said. “Noor, you have the {{stopwatch}}.”\n\nNoor clicked it as the weight reached the right, and again when it came back. “Two point four seconds!”\n\nSami tried. “Two point nine!”\n\nNoor tried again. “Two point one!”\n\n“Three answers for one swing,” sighed Khala Zara. “Our thumbs are slow, and a slow thumb matters when the time is tiny. Time ten swings instead.”\n\nNoor clicked at the start and after ten swings. “Twenty-one seconds.”\n\n“Divide by ten,” said Khala Zara. “The {{pendulum-period|period}} of this {{pendulum}} is 2.1 seconds. The thumb mistake is cut into ten tiny pieces.”\n\nSami hung a heavier spanner on the string, hoping to speed things up. Nothing changed: a heavier weight swings at the same rate. So Khala Zara shortened the string by a fingernail instead, because a shorter string swings faster.\n\nSupper was served exactly on time. Even Mr Gurgle cooed.'},
  inside:{title:'Why ten swings beat one',text:'Say your thumb is 0.2 seconds late. On one swing of 2 seconds, that mistake is 10 out of every 100. On ten swings (20 seconds) the same 0.2 s is only 1 out of every 100. Ten times smaller!\n\nTo find the period: <b>period = total time ÷ number of swings</b>. Example: 10 swings take 20.4 s, so one swing takes 20.4 ÷ 10 = 2.04 s. For an even better answer, repeat the whole thing a few times and find the average.\n\nThe same trick measures any tiny length. A stack of 50 sheets of paper is about 5 mm thick, so one sheet is 5 ÷ 50 = 0.1 mm.\n\nWhat changes the period? A longer string makes a longer period: make the string 4 times longer and the period is 2 times longer. A heavier weight does not change it. Try both in the game!'},
  challenge:{text:'Set the string so that <b>one swing takes about 1 second</b>. Then press <b>Time 10 swings</b> and wait until it finishes. Ten swings should take about 10 seconds!',
    hint:'A short string swings quickly. Try a string length near 0.25 metres, then time 10 swings and wait for the result.',
    check:function(api){return !!api.state.done10ok;}},
  checks:[
    {q:'Why do scientists time 10 swings and then divide by 10?',opts:['It is more fun','A small timing mistake gets shared out and shrinks','A pendulum only works for ten swings'],a:1,why:'The same small mistake is spread over ten swings, so each swing’s time is much more exact.'},
    {q:'10 swings of a pendulum take 15 seconds. What is its period?',opts:['15 s','150 s','1.5 s'],a:2,why:'15 ÷ 10 = 1.5 seconds for one swing.'},
    {q:'You make the string shorter. What happens to the time of one swing?',opts:['It gets shorter','It gets longer','It stays the same'],a:0,why:'A shorter string swings faster, so one swing takes less time.'}
  ],
  home:'With a grown-up, hang a key or a small ring on a string from a doorframe or a shelf. Time ten swings with a phone stopwatch. Do it three times and find the average. Then try a longer string.',
  dinner:'At a running race, why do the judges use a timing machine and not just one person with a stopwatch?'});
PL.disc({id:'river-crossing',room:'1.1',icon:'🚤',title:'River Crossing',minutes:10,
  words:['scalar','vector','magnitude','direction'],
  cover:['1.1.4','1.1.5','1.1.6','1.1.7'],
  spark:'A toy boat tries to cross a stream. Its motor pushes it straight across, but the stream pushes it along the bank. Slide both pushes. Where does the boat really go, and how fast?',
  sim:function(api){
    var st=api.state;st.v=2;st.c=3;st.s=0;
    var SX=110,SY=228,K=26;
    api.slider('🚤 Boat motor pushes across',1,6,2,1,function(v){st.v=v;},function(v){return v+' m each second';});
    api.slider('🌊 Stream pushes along',1,6,3,1,function(v){st.c=v;},function(v){return v+' m each second';});
    api.slowBtn();
    api.onTick(function(dt){st.s+=dt*.4;if(st.s>1)st.s=0;});
    api.onDraw(function(){
      var v=st.v,c=st.c,r=Math.sqrt(v*v+c*c),ang=Math.atan2(v,c)*180/Math.PI;
      var ux=SX,uy=SY-v*K,rx=SX+c*K,ry=SY;
      ctx.fillStyle='#8bc97a';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#9fd3f0';ctx.fillRect(0,92,520,164);
      for(var i=0;i<5;i++){line2(20+i*105,120+i%2*50,60+i*105,120+i%2*50,'rgba(255,255,255,.6)',3);line2(60+i*105,196+i%2*30,100+i*105,196+i%2*30,'rgba(255,255,255,.6)',3);}
      ctx.font='30px serif';ctx.fillStyle='#17395c';ctx.fillText('🌳',22,78);ctx.fillText('🌴',180,80);
      line2(ux,uy,rx,uy,'rgba(23,57,92,.45)',2,[5,5]);line2(rx,ry,rx,uy,'rgba(23,57,92,.45)',2,[5,5]);
      arrow(SX,SY,ux,uy,'#3f87c9',5);arrow(SX,SY,rx,ry,'#2f8f4e',5);arrow(SX,SY,rx,uy,'#e2574c',5);
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(SX+3,SY-13,10,10);
      txt(v+' m/s',SX-10,(SY+uy)/2+6,19,'#245f9a','right');
      txt(c+' m/s',(SX+rx)/2,SY+26,19,'#1f6a3a','center');
      txt(r.toFixed(1)+' m/s',(SX+rx)/2+14,(SY+uy)/2+6,20,'#9a2a20','left');
      var bx=SX+(rx-SX)*st.s,by=SY+(uy-SY)*st.s;
      ctx.save();ctx.translate(bx,by);ctx.rotate(Math.atan2(-v,c));
      ctx.fillStyle='#fff';ctx.strokeStyle='#17395c';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(-16,-8);ctx.lineTo(14,-8);ctx.lineTo(22,0);ctx.lineTo(14,8);ctx.lineTo(-16,8);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='#e2574c';ctx.fillRect(-6,-5,12,10);
      ctx.restore();
      panel(298,6,214,86);
      txt('⬆ motor: '+v+' m/s',310,30,19,'#245f9a');
      txt('➡ stream: '+c+' m/s',310,54,19,'#1f6a3a');
      txt('↗ result: '+r.toFixed(1)+' m/s',310,78,19,'#9a2a20');
      panel(10,264,500,68);
      txt('The boat really goes '+r.toFixed(1)+' m/s,',24,292,20);
      txt('slanting '+Math.round(ang)+'° up from the bank.',24,320,20,'#245f9a');
    });
  },
  reveal:'The boat was pushed two ways at once. Every push had a size and a way it pointed.\n\nA measurement with a size and a {{direction}} is a {{vector}}. A measurement with only a size is a {{scalar}}. The size is called the {{magnitude}}.\n\nTime, distance and speed are scalars. Velocity and force are vectors, so we draw them as arrows: a long arrow means a big magnitude.\n\nThe two pushes at right angles join into one slanting arrow. Scientists call it the <b>resultant</b>: the single arrow that does the job of both pushes. For pushes of 3 and 4, the boat really goes at 5 metres each second.',
  story:{title:'The S.S. Samosa',text:'Khala Zara had filled a long rooftop trough with water for Sami’s model boat, the S.S. Samosa. “I have also built a Current-o-Matic,” she said, waving a hose. “It makes a river!”\n\nSami pointed the boat straight across the trough. “It will go straight to the other side!”\n\nIt did not. The hose pushed the boat sideways while it crossed, so it landed far along the bank, right next to a very surprised Biscuit.\n\n“The boat has two pushes,” said Noor, who had read three books about explorers that morning. “Three metres each second across, and four metres each second along. Each push is a {{vector}}, with a {{magnitude}} and a {{direction}}.”\n\n“But how fast is it really going?” asked Sami.\n\nKhala Zara drew a right-angled triangle on the wall in chalk, with sides of 3 and 4. “Join the corners with a slanting arrow and measure it. Five. The boat really goes five metres each second, slanting across.”\n\n“So the five is only a size,” said Noor. “That is a {{scalar}}. Add the direction, and it is a vector again.”\n\nSami turned the hose down a little. This time the S.S. Samosa sailed neatly into the toy harbour, and Biscuit got only slightly damp.'},
  inside:{title:'Adding arrows at right angles',text:'A <b>vector</b> is drawn as an arrow. The length shows the magnitude. The arrowhead shows the direction.\n\nTo add two vectors at right angles, draw them from the same corner, as in the game. The <b>resultant</b> is the long arrow across the corner of the rectangle. You can <b>measure it from a scale drawing</b> or <b>calculate it</b>:\n<b>resultant² = a² + b²</b>\nExample: 3 m/s across and 4 m/s along. 3² + 4² = 9 + 16 = 25. The square root of 25 is 5, so the resultant is 5 m/s. Its angle is found from tan θ = 3 ÷ 4, so θ is about 37° from the bank.\n\n<b>Scalars:</b> distance, speed, time, mass, energy and temperature.<br><b>Vectors:</b> force, weight, velocity, acceleration, momentum, electric field strength and gravitational field strength.\n\nThe same arrow trick works for two forces at right angles. Their {{resultant-force|resultant force}} is found in the same way. What if one push is zero? Then the resultant is just the other push!'},
  challenge:{text:'Make the boat’s real speed exactly <b>5.0 m/s</b> by choosing two whole-number pushes. Look at the number next to "result".',
    hint:'Square each push and add them: you want 25. Which two square numbers (1, 4, 9, 16, 25) add up to 25?',
    check:function(api){var s=api.state;return Math.abs(Math.sqrt(s.v*s.v+s.c*s.c)-5)<.01;}},
  checks:[
    {q:'Which of these is a vector?',opts:['5 seconds','5 kilograms','5 m/s to the north'],a:2,why:'It has a size (5 m/s) and a direction (north). Time and mass have size only.'},
    {q:'A boat has pushes of 6 m/s and 8 m/s at right angles. How fast does it really go?',opts:['14 m/s','10 m/s','2 m/s'],a:1,why:'6² + 8² = 36 + 64 = 100, and the square root of 100 is 10.'},
    {q:'Two runners both run at 4 m/s, one north and one south. What is the same?',opts:['Their speed','Their velocity','Both are the same'],a:0,why:'Both have the same size, 4 m/s, so the same speed. The directions differ, so their velocities are different.'}
  ],
  home:'Draw a treasure map on paper. Walk 3 big steps one way, turn a right angle, then walk 4 big steps. Now walk straight back to the start. How many steps was the shortcut? (It should be about 5.)',
  dinner:'Is "50 kilometres per hour" enough to tell a pilot how to fly? What else does the pilot need to know?'});
/* ================= room 1.2: On the Move (more discoveries) ================= */
PL.disc({id:'there-and-back',room:'1.2',icon:'🚐',title:'There and Back',minutes:10,
  words:['velocity','average-speed','metre-per-second'],
  cover:['1.2.2','1.2.3'],
  spark:'A little van drives to the shop, waits there, then drives back home. Choose how fast it goes each way and how long it waits. Press <b>Go!</b> and watch the numbers. Which number goes minus when the van turns round?',
  sim:function(api){
    var st=api.state;st.s1=4;st.w=4;st.s2=2;st.t=-1;st.pos=0;st.vel=0;st.dist=0;st.avg=0;st.done=false;st.dir=1;
    var D=20,X0=84,PX=19,p={s1:4,w:4,s2:2,t1:5,t2:9,t3:19};
    function reset(){st.t=-1;st.pos=0;st.vel=0;st.dist=0;st.avg=0;st.done=false;st.dir=1;api.caption('');}
    api.slider('🚐 Speed to the shop',1,6,4,.5,function(v){st.s1=v;},function(v){return v.toFixed(1)+' m each second';});
    api.slider('⏸ Wait at the shop',0,10,4,1,function(v){st.w=v;},function(v){return v+(v===1?' second':' seconds');});
    api.slider('🚐 Speed back home',1,6,2,.5,function(v){st.s2=v;},function(v){return v.toFixed(1)+' m each second';});
    api.button('🏁 Go!',function(){p={s1:st.s1,w:st.w,s2:st.s2};p.t1=D/p.s1;p.t2=p.t1+p.w;p.t3=p.t2+D/p.s2;reset();st.t=0;},'go');
    api.button('↺ Again',reset);
    api.slowBtn();
    api.onTick(function(dt){
      if(st.t<0||st.done)return;
      st.t+=dt;
      if(st.t>=p.t3){st.t=p.t3;st.done=true;st.pos=0;st.vel=0;st.dist=2*D;}
      else if(st.t<p.t1){st.pos=p.s1*st.t;st.vel=p.s1;st.dist=st.pos;st.dir=1;}
      else if(st.t<p.t2){st.pos=D;st.vel=0;st.dist=D;}
      else{st.pos=D-p.s2*(st.t-p.t2);st.vel=-p.s2;st.dist=D+p.s2*(st.t-p.t2);st.dir=-1;}
      st.avg=st.t>.05?st.dist/st.t:0;
      if(st.done)api.caption('The whole trip: '+(2*D)+' m in '+p.t3.toFixed(1)+' s. That is '+st.avg.toFixed(1)+' m each second on average.');
    });
    api.onDraw(function(){
      skyBg();cloud(330,170,.7);
      ctx.fillStyle='#8bc97a';ctx.fillRect(0,166,520,174);
      ctx.fillStyle='#5b6670';ctx.fillRect(0,206,520,54);
      ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.setLineDash([14,12]);ctx.beginPath();ctx.moveTo(0,233);ctx.lineTo(520,233);ctx.stroke();ctx.setLineDash([]);
      for(var m=0;m<=D;m+=5){var x=X0+m*PX;line2(x,262,x,272,'#17395c',2);txt(m+' m',x,296,18,'#17395c','center');}
      ctx.font='38px serif';ctx.fillStyle='#17395c';ctx.fillText('🏠',12,200);ctx.fillText('🏪',X0+D*PX-6,200);
      var cx=X0+st.pos*PX;
      drawCar(cx,248,'#ffb64d',st.dir);
      if(st.vel!==0){var sg=st.vel>0?1:-1;arrow(cx-sg*20,214,cx+sg*20,214,'#fff',4);}
      var t=Math.max(0,st.t),sv=st.vel>0?'+'+st.vel.toFixed(1):(st.vel<0?'−'+Math.abs(st.vel).toFixed(1):'0.0');
      panel(10,6,500,150);
      txt('⏱ time: '+t.toFixed(1)+' s',24,36,20);
      txt('📏 gone so far: '+st.dist.toFixed(0)+' m',264,36,20);
      txt('speed: '+Math.abs(st.vel).toFixed(1)+' m/s',24,68,20);
      txt('speed and way: '+sv+' m/s '+(st.vel>0?'→':(st.vel<0?'←':'')),24,100,20,'#245f9a');
      txt((st.done?'whole trip: ':'whole trip so far: ')+st.avg.toFixed(1)+' m/s',24,132,20,'#9a2a20');
    });
  },
  reveal:'The van’s <b>speed</b> was always a plain number. But the number with the way it was going flipped from plus to minus when the van turned round.\n\nA speed with a direction is called {{velocity}}. Going to the shop: +4 {{metre-per-second|metres per second}}. Coming back: −2 metres per second. Same van, different velocities.\n\nWaiting is part of the trip too. It uses up time but no distance. The {{average-speed|average speed}} is all the distance divided by all the time, waiting included.',
  story:{title:'The Samosa Run',text:'It was samosa time, and the corner shop was forty metres from Khala Zara’s gate. “Sami, fetch them,” she said. “Noor, you are the timekeeper.”\n\nSami raced away on his bicycle. “Four metres every second!” Noor called, clicking the stopwatch. “That is a {{speed}} of four metres per second. His {{velocity}} is plus four, because he is heading for the shop.”\n\nAt the shop, Sami chatted with the shopkeeper about cricket for ten whole seconds. Noor sighed and kept the stopwatch running.\n\nThen he rode home with a hot bag balanced on his knees, very slowly, at only two metres per second. “Now his velocity is minus two,” said Noor, “because he is going the other way.”\n\nWhen Sami arrived, Noor read the stopwatch: forty seconds. “You rode eighty metres in forty seconds. Your {{average-speed|average speed}} was two metres per second.”\n\n“But I rode at FOUR!” protested Sami.\n\n“Only for ten seconds,” said Noor. “Chatting counts. Waiting uses up time without using up any distance.”\n\nBiscuit, who did not care about average speed, stole the first samosa.'},
  inside:{title:'Speed, velocity and the whole trip',text:'On a straight line we show direction with + and −. Say "towards the shop" is +. Then the van’s velocity going out is +4 m/s and coming back is −2 m/s. The speeds, 4 and 2, are just sizes. <b>Speed is a scalar. Velocity is a vector.</b>\n\nThe equation for speed is <b>speed = distance ÷ time</b>, or v = s ÷ t. For a whole trip, <b>average speed = total distance ÷ total time</b>.\n\nExample: the shop is 40 m away. Going out at 4 m/s takes 40 ÷ 4 = 10 s. Waiting takes 10 s. Coming back at 2 m/s takes 40 ÷ 2 = 20 s. Total distance 80 m, total time 10 + 10 + 20 = 40 s. Average speed = 80 ÷ 40 = 2 m/s.\n\nNotice that 2 m/s is not the middle of 4 and 2 (that would be 3). The slow part took longer, and the waiting counts too.\n\nUseful fact: 1 m/s = 3.6 km/h, so 4 m/s is about 14 km/h.'},
  challenge:{text:'Make the <b>whole trip</b> average about <b>3 m/s</b> (between 2.9 and 3.1). Press Go! and wait for the van to get home.',
    hint:'Waiting uses up time without using up distance. Try 4 m/s there, 4 m/s back, and a short wait.',
    check:function(api){var s=api.state;return s.done&&Math.abs(s.avg-3)<=.1;}},
  checks:[
    {q:'Sami cycles 100 m in 20 s, then rests for 20 s. What is his average speed for the whole 40 s?',opts:['5 m/s','2.5 m/s','0 m/s'],a:1,why:'100 ÷ 40 = 2.5 m/s. The rest counts as time.'},
    {q:'A van goes to the shop at +5 m/s and comes back at −5 m/s. What is the same on both parts?',opts:['Its speed','Its velocity','Nothing'],a:0,why:'Both have size 5 m/s, so the speed is the same. The directions differ, so the velocities do not match.'},
    {q:'A train goes 120 m in 10 s, then 80 m in 10 s. What is its average speed?',opts:['100 m/s','10 m/s','5 m/s'],a:1,why:'(120 + 80) ÷ (10 + 10) = 200 ÷ 20 = 10 m/s.'}
  ],
  home:'Walk from one end of a room to the other and back while someone times you. How far did you go in total? Divide by the time to get your average speed. Now stop for 5 seconds in the middle and try again. What happens to the average?',
  dinner:'Our car stops at red lights on the way to school. Is the number on the speedometer the same as our average speed for the whole trip? Why not?'});
PL.disc({id:'journey-graph',room:'1.2',icon:'📈',title:'Journey Graph',minutes:10,
  words:['distance-time-graph','at-rest','constant-speed','gradient'],
  cover:['1.2.4','1.2.5','1.2.6'],
  spark:'Sami goes for a walk in three parts. For each part, choose how fast he walks. Slide a part to zero and he stops! Watch the picture draw itself. How can you make a flat line? A steep line? A curve?',
  sim:function(api){
    var st=api.state;st.a=3;st.b=0;st.c=2;st.t=-1;st.done=false;st.sel=0;st.total=0;st.pb=null;
    var OX=72,OY=286,GW=416,GH=150,DM=48,TM=12,p={a:3,b:0,c:2};
    function dist(q,t){
      if(t<=4)return q.a*t;
      if(t<=8)return q.a*4+q.b*(t-4);
      var u=t-8;return q.a*4+q.b*4+q.b*u+(q.c-q.b)*u*u/8;
    }
    function gx(t){return OX+t/TM*GW;}
    function gy(d){return OY-d/DM*GH;}
    function spd(v){return v===0?'stand still':v.toFixed(1)+' m each second';}
    function stageCap(i){
      var t0=i*4,t1=t0+4,v=i===0?p.a:p.b;
      if(i===2&&p.c!==p.b)return 'Part 3 is a curve that '+(p.c>p.b?'gets steeper: Sami is speeding up.':'gets flatter: Sami is slowing down.')+' The steepness keeps changing.';
      if(i===2)v=p.b;
      var rise=dist(p,t1)-dist(p,t0);
      if(v===0)return 'Part '+(i+1)+': the line is flat. Rise 0 m ÷ run 4 s = 0. Sami is standing still.';
      return 'Part '+(i+1)+': rise '+rise.toFixed(0)+' m ÷ run 4 s = '+(rise/4).toFixed(1)+' m/s. The steepness is the speed!';
    }
    api.slider('🚶 Part 1: speed',0,4,3,.5,function(v){st.a=v;},spd);
    api.slider('🚶 Part 2: speed',0,4,0,.5,function(v){st.b=v;},spd);
    api.slider('🏃 Part 3: speed at the end',0,4,2,.5,function(v){st.c=v;},function(v){return v.toFixed(1)+' m each second';});
    api.button('🏁 Go!',function(){p={a:st.a,b:st.b,c:st.c};st.t=0;st.done=false;st.pb=p.b;st.total=0;},'go');
    api.button('↺ Again',function(){st.t=-1;st.done=false;});
    api.slowBtn();
    api.onPointer({
      down:function(x,y){if(x>=OX&&x<=OX+GW&&y>=OY-GH-6&&y<=OY+4)st.sel=clamp(Math.floor((x-OX)/GW*3),0,2);},
      move:function(){},up:function(){}
    });
    api.onTick(function(dt){
      if(st.t>=0&&!st.done){st.t+=dt;if(st.t>=TM){st.t=TM;st.done=true;st.total=dist(p,TM);}}
      if(st.t<0)api.caption('Choose the three speeds, then press Go! The dotted line shows what your graph will look like.');
      else if(!st.done&&st.t<(st.sel+1)*4)api.caption('Walking… watch the graph draw itself. Then tap a part of the graph.');
      else api.caption(stageCap(st.sel));
    });
    api.onDraw(function(){
      var i,k,tt,cur=st.t<0?0:dist(p,st.t);
      skyBg();
      ctx.fillStyle='#8bc97a';ctx.fillRect(0,58,520,62);
      line2(36,88,476,88,'#6a8a4f',4);
      [0,16,32,48].forEach(function(d){var x=36+d*440/DM;line2(x,84,x,94,'#17395c',2);txt(d+' m',x,114,18,'#17395c','center');});
      person(36+cur*440/DM,88,'#e2574c',.55);
      txt('⏱ '+Math.max(0,st.t).toFixed(1)+' s',16,34,22);txt('📏 '+cur.toFixed(0)+' m',160,34,22);
      ctx.fillStyle='rgba(255,255,255,.78)';rr2(OX-6,OY-GH-6,GW+12,GH+12,6);ctx.fill();
      ctx.fillStyle='rgba(255,182,77,.25)';ctx.fillRect(gx(st.sel*4),gy(DM),GW/3,GH);
      [16,32,48].forEach(function(d){line2(OX,gy(d),OX+GW,gy(d),'rgba(23,57,92,.12)',1);});
      [4,8,12].forEach(function(t){line2(gx(t),OY-GH,gx(t),OY,'rgba(23,57,92,.12)',1);});
      line2(OX,OY,OX+GW,OY,'#17395c',2.5);line2(OX,OY-GH,OX,OY,'#17395c',2.5);
      [0,16,32,48].forEach(function(d){txt(String(d),OX-8,gy(d)+6,18,'#17395c','right');});
      [0,4,8,12].forEach(function(t){txt(String(t),gx(t),OY+22,18,'#17395c','center');});
      txt('time (s)',OX+GW/2+60,OY+42,18,'#46647f','center');
      txt('distance (m)',OX+6,OY-GH-12,18,'#46647f');
      var live={a:st.a,b:st.b,c:st.c};
      ctx.strokeStyle='#8aa4bb';ctx.lineWidth=3;ctx.setLineDash([3,7]);ctx.beginPath();
      for(k=0;k<=48;k++){tt=k*.25;if(k)ctx.lineTo(gx(tt),gy(dist(live,tt)));else ctx.moveTo(gx(tt),gy(dist(live,tt)));}
      ctx.stroke();ctx.setLineDash([]);
      if(st.t>=0){
        ctx.strokeStyle='#e2574c';ctx.lineWidth=4;ctx.beginPath();
        var n=Math.max(1,Math.ceil(st.t/.1));
        for(k=0;k<=n;k++){tt=Math.min(st.t,k*.1);if(k)ctx.lineTo(gx(tt),gy(dist(p,tt)));else ctx.moveTo(gx(tt),gy(dist(p,tt)));}
        ctx.stroke();dot(gx(st.t),gy(cur),6,'#e2574c');
        i=st.sel;
        if(st.t>=(i+1)*4&&(i<2||p.c===p.b)){
          var t0=i*4,t1=t0+4,d0=dist(p,t0),d1=dist(p,t1);
          line2(gx(t0),gy(d0),gx(t1),gy(d0),'#d9901a',3,[6,5]);
          txt('run 4 s',(gx(t0)+gx(t1))/2,gy(d0)-8,18,'#9a6a1a','center');
          if(d1>d0){line2(gx(t1),gy(d0),gx(t1),gy(d1),'#d9901a',3,[6,5]);
            if(i<2)txt('rise '+(d1-d0).toFixed(0)+' m',gx(t1)+8,(gy(d0)+gy(d1))/2+6,18,'#9a6a1a','left');
            else txt('rise '+(d1-d0).toFixed(0)+' m',gx(t1)-8,(gy(d0)+gy(d1))/2+6,18,'#9a6a1a','right');}
        }
      }
      txt('1',gx(2),OY-GH+20,20,'#9a6a1a','center');txt('2',gx(6),OY-GH+20,20,'#9a6a1a','center');txt('3',gx(10),OY-GH+20,20,'#9a6a1a','center');
    });
  },
  reveal:'The picture you drew is a {{distance-time-graph}}. Time goes along the bottom, and distance goes up the side.\n\nA <b>flat</b> line means the distance is not changing: Sami is {{at-rest|at rest}}. A <b>straight sloping</b> line means {{constant-speed|constant speed}}. A <b>curve</b> means the speed is changing.\n\nHow steep a line is has a name: its {{gradient}}. The steeper the line, the faster Sami goes. Rise ÷ run gives the speed!',
  story:{title:'The Case of the Missing Jalebis',text:'Someone had eaten Khala Zara’s jalebis. All that was left was a sticky plate and a long strip of paper. It came from her newest gadget, the Snoop-o-Graph, which draws a {{distance-time-graph|graph}} of anything that crosses the rooftop.\n\nNoor, the detective, studied it through a magnifying glass. “First, a straight sloping line. The thief walked at a {{constant-speed|constant speed}}.”\n\n“Then a flat line!” said Sami. “A long, long flat line!”\n\n“Flat means the distance did not change,” said Noor. “The thief was {{at-rest|at rest}}, sitting beside the jalebi plate. Eating.”\n\n“And look at the end,” said Sami. “The line is very, very steep. A huge {{gradient}}!”\n\n“A steep line means a high speed,” said Noor. “The thief ran away fast. A slow walk, a long sticky stop, a speedy escape. Who walks slowly, sits still, then dashes off?”\n\nThey both looked at Biscuit. Biscuit licked a paw. A crumb of jalebi fell off one whisker.\n\n“Case closed,” said Noor. “But let us not tell Khala Zara. Let us help her make some more.”'},
  inside:{title:'Reading the picture',text:'On a distance-time graph:<br>• A <b>flat</b> line means at rest (speed 0). <br>• A <b>straight sloping</b> line means constant speed. <br>• A curve getting <b>steeper</b> means speeding up (accelerating). <br>• A curve getting <b>flatter</b> means slowing down (decelerating).\n\nThe gradient of a straight section is the speed. Pick two points on the line: <b>gradient = change in distance ÷ change in time</b>. Example: from (4 s, 12 m) to (8 s, 20 m), the gradient is 8 m ÷ 4 s = 2 m/s.\n\nThis is the same as speed = distance ÷ time, but now you can read it from a picture. A steeper line means a faster journey.\n\nOn a curve, the steepness changes from point to point, so there is no single speed.\n\nWhat if the line goes down? Then the distance from the start is getting smaller, so the object is coming back.'},
  challenge:{text:'Make a graph with a <b>flat middle part</b> (Part 2 at zero) that ends at exactly <b>20 m</b>. Press Go! and let it finish.',
    hint:'Set Part 2 to 0. Then try Part 1 = 3 and Part 3 = 4. Part 3 starts from rest and ends at its speed, so it covers the average of the two speeds for 4 s.',
    check:function(api){var s=api.state;return s.done&&s.pb===0&&Math.abs(s.total-20)<.1;}},
  checks:[
    {q:'A distance-time graph has a flat line. What is the object doing?',opts:['Moving fast','Standing still','Slowing down'],a:1,why:'The distance is not changing, so the object is at rest.'},
    {q:'A straight line on a distance-time graph rises 30 m in 10 s. What is the speed?',opts:['3 m/s','40 m/s','300 m/s'],a:0,why:'Gradient = 30 ÷ 10 = 3 m/s.'},
    {q:'Line A is steeper than line B on a distance-time graph. Which runner is faster?',opts:['Runner B','The same','Runner A'],a:2,why:'A steeper line has a bigger gradient, which means a higher speed.'}
  ],
  home:'Ask a grown-up to call out the time. Walk 10 steps, stand still for 10 seconds, then take 10 quick steps. Write down how many steps you had taken at 5, 10, 15, 20 and 25 seconds. Draw the graph: time along the bottom, steps up the side. Where is the flat bit?',
  dinner:'If we drew a graph of your whole school day, where would it be flat? Where would it be steepest?'});
PL.disc({id:'speeding-up',room:'1.2',icon:'🚀',title:'Speeding Up, Slowing Down',minutes:10,
  words:['acceleration','deceleration','metre-per-second-squared'],
  cover:['1.2.9','1.2.12'],
  spark:'This little rocket-car starts still. Switch the boost on and it speeds up. Switch the brake on and it slows down. Can you park it in the blue bay without bumping the hay bales?',
  sim:function(api){
    var st=api.state,X0=30,PXM=4.6;
    st.A=3;st.B=4;
    function reset(){st.x=0;st.v=0;st.t=0;st.boost=false;st.brake=false;st.moved=false;st.bumped=false;st.win=false;st.acc=0;st.ghost=[];}
    reset();
    api.slider('🔥 Boost strength',1,5,3,.5,function(v){st.A=v;},function(v){return v.toFixed(1)+' m/s faster each second';});
    api.slider('🛑 Brake strength',1,6,4,.5,function(v){st.B=v;},function(v){return v.toFixed(1)+' m/s slower each second';});
    api.button('🔥 Boost on / off',function(){st.boost=!st.boost;},'go');
    api.button('🛑 Brake on / off',function(){st.brake=!st.brake;});
    api.button('↺ Again',reset);
    api.slowBtn();
    api.onTick(function(dt){
      var a=(st.boost?st.A:0)-(st.brake?st.B:0),nv=Math.max(0,st.v+a*dt),prev=st.t,cap;
      st.acc=(st.v===0&&a<0)?0:a;
      if(st.v>0||a>0){st.t+=dt;if(Math.floor(st.t)>Math.floor(prev)&&st.ghost.length<60)st.ghost.push(st.x);}
      st.x+=(st.v+nv)/2*dt;st.v=nv;
      if(st.v>.3){st.moved=true;st.win=false;}
      if(st.x>=94){st.x=94;st.v=0;st.bumped=true;st.boost=false;}
      if(st.moved&&st.v===0&&!st.bumped&&!st.boost&&st.x>=66&&st.x<=86)st.win=true;
      if(st.bumped)cap='Boing! The hay bales stopped you. Press Again and start braking earlier.';
      else if(st.win)cap='Parked in the bay! Speed 0 at '+st.x.toFixed(0)+' m. Nice and gentle.';
      else if(st.v>0||st.boost)cap='After '+st.t.toFixed(1)+' s the speed is '+st.v.toFixed(1)+' m/s.';
      else cap='Switch the boost on to start moving.';
      api.caption(cap);
    });
    api.onDraw(function(){
      var cx=X0+st.x*PXM,a=st.acc,col=a>0?'#2f8f4e':(a<0?'#c0392b':'#46647f');
      skyBg();cloud(80,40,1);cloud(360,70,.8);
      ctx.fillStyle='#8bc97a';ctx.fillRect(0,170,520,170);
      ctx.fillStyle='#5b6670';ctx.fillRect(0,206,520,66);
      ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.setLineDash([14,12]);ctx.beginPath();ctx.moveTo(0,239);ctx.lineTo(520,239);ctx.stroke();ctx.setLineDash([]);
      var bx0=X0+66*PXM-30,bx1=X0+86*PXM+30;
      ctx.fillStyle='rgba(63,135,201,.35)';ctx.fillRect(bx0,206,bx1-bx0,66);
      ctx.strokeStyle='#3f87c9';ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.strokeRect(bx0,206,bx1-bx0,66);ctx.setLineDash([]);
      txt('PARK HERE',(bx0+bx1)/2,198,18,'#245f9a','center');
      ctx.fillStyle='#e0b95a';rr2(X0+100*PXM,216,30,22,5);ctx.fill();rr2(X0+100*PXM,242,30,22,5);ctx.fill();
      for(var m=0;m<=100;m+=20){var x=X0+m*PXM;line2(x,272,x,282,'#17395c',2);txt(m+' m',x,304,18,'#17395c','center');}
      st.ghost.forEach(function(g){dot(X0+g*PXM,266,4,'#ffb64d');});
      txt('gold dots: one for each second',10,330,18,'#17395c');
      if(st.boost){ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.moveTo(cx-26,242);ctx.lineTo(cx-34-st.A*5,248);ctx.lineTo(cx-26,254);ctx.closePath();ctx.fill();}
      drawCar(cx,252,'#e2574c',1);
      if(st.brake)dot(cx-27,244,4,'#ff2a1a');
      panel(10,6,500,106);
      txt('speed: '+st.v.toFixed(1)+' m/s',24,38,22);txt('⏱ '+st.t.toFixed(1)+' s',340,38,22);
      txt('speed change: '+(a>0?'+':(a<0?'−':''))+Math.abs(a).toFixed(1)+' m/s each second',24,70,20,col);
      txt('boost: '+(st.boost?'ON':'off')+'    brake: '+(st.brake?'ON':'off'),24,98,18,'#46647f');
    });
  },
  reveal:'When the boost was on, the car’s speed went up by the same amount every second. Scientists call this change of speed {{acceleration}}. Acceleration is how quickly the speed changes.\n\nWe measure it in {{metre-per-second-squared|metres per second squared}}, written m/s². An acceleration of 3 m/s² means 3 m/s faster every second.\n\nWhen you brake, the speed goes down. That is {{deceleration}}: acceleration with a minus sign, such as −4 m/s².',
  story:{title:'The Lassi-Lorry',text:'Khala Zara built a trolley called the Lassi-Lorry. A little motor pushed it along the rooftop with a jug of cold lassi on top.\n\n“Watch,” she said. “It starts at rest. After one second it goes 2 metres per second. After two seconds, 4. After three, 6. Every second it gets faster by the same amount.”\n\n“That is {{acceleration}},” said Noor. “Two metres per second, every second. Two {{metre-per-second-squared|metres per second squared}}!”\n\nThe Lassi-Lorry rattled faster and faster. Then Sami noticed something. “Khala… where are the brakes?”\n\nKhala Zara’s face went the colour of a tomato. “I forgot to build them.”\n\nThe Lassi-Lorry was heading straight for the spot where Mr Gurgle was taking his afternoon nap.\n\n“Emergency stopper!” cried Khala Zara. Sami threw a sack of cushions onto the track. The trolley ploughed into it and slowed down by four metres per second, every second.\n\n“That is {{deceleration}},” gasped Noor. “It is acceleration with a minus sign!”\n\nThe Lassi-Lorry stopped one hand-span from Mr Gurgle’s beak. The lassi sloshed forward and splashed over the front, giving him a thick white moustache.\n\nMr Gurgle opened one eye, tasted it, and, being a pigeon of taste, decided it was a very good day.'},
  inside:{title:'Change in speed, every second',text:'<b>acceleration = change in velocity ÷ time taken</b>, or <b>a = Δv ÷ Δt</b>. (The triangle Δ means "change in".)\n\nExample: a car goes from 0 to 12 m/s in 4 s. Δv = 12 − 0 = 12 m/s and Δt = 4 s, so a = 12 ÷ 4 = 3 m/s².\n\nBraking example: 12 m/s to 0 in 3 s. Δv = 0 − 12 = −12 m/s, so a = −12 ÷ 3 = −4 m/s². The minus sign means slowing down. <b>A deceleration is a negative acceleration.</b>\n\nWhat if the boost and the brake are both on? The accelerations add up: +3 and −4 make −1 m/s², so the car slows down gently.\n\nWhy "velocity" in the equation? Because velocity changes when the speed changes OR when the direction changes. A car going round a bend at steady speed is still accelerating! Here we keep to straight lines.'},
  challenge:{text:'Park the car so that it <b>stops completely inside the blue bay</b> (between 66 and 86 metres) without bumping the hay bales. Boost first, then brake at just the right moment.',
    hint:'Boost until the car is going fast, then switch the boost off and the brake on. A stronger brake stops it in a shorter distance.',
    check:function(api){return !!api.state.win;}},
  checks:[
    {q:'A bike speeds up from 0 to 6 m/s in 3 seconds. What is its acceleration?',opts:['18 m/s²','3 m/s²','2 m/s²'],a:2,why:'6 ÷ 3 = 2 m/s². The speed goes up by 2 m/s every second.'},
    {q:'A car slows from 20 m/s to 10 m/s in 5 seconds. What is its acceleration?',opts:['+2 m/s²','−2 m/s²','−10 m/s²'],a:1,why:'Change in speed = 10 − 20 = −10 m/s. Then −10 ÷ 5 = −2 m/s². The minus sign shows deceleration.'},
    {q:'A car is moving forwards. What does a minus sign on its acceleration tell us?',opts:['The car is speeding up','The car is slowing down','The car has stopped'],a:1,why:'A negative acceleration is a deceleration: the speed is falling.'}
  ],
  home:'Next time you ride in a car, bus or rickshaw, sit properly and wear a seat belt if it has one. Notice when you feel pushed back into your seat (speeding up) and when you lean forward (slowing down). Say "accelerating" or "decelerating" out loud!',
  dinner:'Which has the bigger acceleration: a bus pulling away from the stop, or a rocket? What about a tortoise?'});
PL.disc({id:'speed-picture',room:'1.2',icon:'📊',title:'The Speed Picture',minutes:10,
  words:['speed-time-graph','constant-acceleration'],
  cover:['1.2.4','1.2.5','1.2.7','1.2.10','1.2.11'],
  spark:'Drive the car in three parts: speed up, cruise, then brake. A picture of the speed draws itself, and a number counts how far the car has gone. Can you spot what the shaded area under the line has to do with that number?',
  sim:function(api){
    var st=api.state;st.a=3;st.b=3;st.fade=false;st.t=-1;st.done=false;st.dist=0;st.p=null;
    var OX=72,OY=282,GW=416,GH=130,TM=12,VM=24,N=240,H=TM/N;
    function make(a,b,fade){
      var v=[0],d=[0],cur=0,dd=0,i,acc,nv;
      for(i=1;i<=N;i++){
        if(i<=80)acc=fade?a*(1-cur/25):a;else if(i<=160)acc=0;else acc=cur>0?-b:0;
        nv=Math.max(0,cur+acc*H);dd+=(cur+nv)/2*H;cur=nv;v.push(cur);d.push(dd);
      }
      return {v:v,d:d};
    }
    function gx(t){return OX+t/TM*GW;}
    function gy(v){return OY-v/VM*GH;}
    function idxOf(t){return Math.min(N,Math.floor(t/H+1e-9));}
    api.slider('🔥 Part 1: how hard it speeds up',1,5,3,.5,function(v){st.a=v;},function(v){return v.toFixed(1)+' m/s faster each second';});
    api.slider('🛑 Part 3: how hard it brakes',1,5,3,.5,function(v){st.b=v;},function(v){return v.toFixed(1)+' m/s slower each second';});
    api.button('🏁 Drive!',function(){st.p=make(st.a,st.b,st.fade);st.t=0;st.done=false;st.dist=0;},'go');
    api.button('🔁 Part 1: steady or fading push',function(){st.fade=!st.fade;});
    api.button('↺ Again',function(){st.t=-1;st.done=false;st.dist=0;st.p=null;});
    api.slowBtn();
    api.onTick(function(dt){
      var cap;
      if(st.p&&st.t>=0&&!st.done){st.t+=dt;if(st.t>=TM){st.t=TM;st.done=true;}st.dist=st.p.d[idxOf(st.t)];}
      if(!st.p||st.t<0)cap='Choose the push and the brake. The dotted line previews your graph. Then press Drive!';
      else if(!st.done)cap='Driving… the shaded area is growing, and so is the distance.';
      else cap='The car went '+st.dist.toFixed(0)+' m in 12 s. The shaded area under the line is '+st.dist.toFixed(0)+' too!';
      api.caption(cap);
    });
    api.onDraw(function(){
      var pv=make(st.a,st.b,st.fade),idx=0,cv=0,dist=0,acc=0,k,live=st.p&&st.t>=0;
      if(live){idx=idxOf(st.t);cv=st.p.v[idx];dist=st.p.d[idx];acc=idx>=N?(st.p.v[N]-st.p.v[N-1])/H:(st.p.v[idx+1]-st.p.v[idx])/H;}
      var col=acc>.05?'#2f8f4e':(acc<-.05?'#c0392b':'#46647f');
      skyBg();
      ctx.fillStyle='#8bc97a';ctx.fillRect(0,72,520,48);
      drawCar(30+dist*2.2,112,'#e2574c',1);
      panel(8,4,504,62);
      txt('steepness of the line: '+(acc>.05?'+':(acc<-.05?'−':''))+Math.abs(acc).toFixed(1)+' m/s each second',20,28,19,col);
      txt('car has gone: '+dist.toFixed(0)+' m',20,54,19);txt('shaded area: '+dist.toFixed(0)+' m',290,54,19,'#2f6f3a');
      ctx.fillStyle='rgba(255,255,255,.8)';rr2(OX-6,OY-GH-6,GW+12,GH+12,6);ctx.fill();
      [8,16,24].forEach(function(v){line2(OX,gy(v),OX+GW,gy(v),'rgba(23,57,92,.12)',1);});
      [4,8,12].forEach(function(t){line2(gx(t),OY-GH,gx(t),OY,'rgba(23,57,92,.12)',1);});
      ctx.strokeStyle='#8aa4bb';ctx.lineWidth=3;ctx.setLineDash([3,7]);ctx.beginPath();
      for(k=0;k<=N;k+=4){if(k)ctx.lineTo(gx(k*H),gy(pv.v[k]));else ctx.moveTo(gx(0),gy(0));}
      ctx.stroke();ctx.setLineDash([]);
      if(live){
        ctx.fillStyle='rgba(95,168,79,.42)';ctx.beginPath();ctx.moveTo(gx(0),gy(0));
        for(k=0;k<=idx;k++)ctx.lineTo(gx(k*H),gy(st.p.v[k]));
        ctx.lineTo(gx(idx*H),gy(0));ctx.closePath();ctx.fill();
        ctx.strokeStyle='#e2574c';ctx.lineWidth=4;ctx.beginPath();
        for(k=0;k<=idx;k++){if(k)ctx.lineTo(gx(k*H),gy(st.p.v[k]));else ctx.moveTo(gx(0),gy(0));}
        ctx.stroke();dot(gx(idx*H),gy(cv),6,'#e2574c');
        if(!st.fade&&st.t>=4){
          var v4=st.p.v[80];
          line2(gx(4),gy(0),gx(4),gy(v4),'#d9901a',3,[6,5]);
          txt('rise '+v4.toFixed(0)+' m/s',gx(4)+8,(gy(0)+gy(v4))/2+6,18,'#9a6a1a','left');
          txt('run 4 s',gx(2),OY-8,18,'#9a6a1a','center');
        }
      }
      line2(OX,OY,OX+GW,OY,'#17395c',2.5);line2(OX,OY-GH,OX,OY,'#17395c',2.5);
      [0,8,16,24].forEach(function(v){txt(String(v),OX-8,gy(v)+6,18,'#17395c','right');});
      [0,4,8,12].forEach(function(t){txt(String(t),gx(t),OY+22,18,'#17395c','center');});
      txt('time (s)',OX+GW/2,OY+44,18,'#46647f','center');
      txt('speed (m/s)',OX+6,OY-GH-12,18,'#46647f');
      txt('part 1 push: '+(st.fade?'fading':'steady'),OX+GW-4,OY-GH+22,18,'#46647f','right');
    });
  },
  reveal:'The line you drew is a {{speed-time-graph}}. Time goes along the bottom and speed goes up the side.\n\nA flat line means steady speed. A line sloping up means {{constant-acceleration|constant acceleration}}, and a line sloping down means deceleration. A curve means the acceleration is changing.\n\nTwo big secrets: the <b>gradient</b> (steepness) of the line is the {{acceleration}}, and the <b>area</b> under the line is the {{distance}} the car has gone.',
  story:{title:'The Painted Truck',text:'Outside the market, a painted truck with a hundred silver bells rumbled past Khala Zara’s window. Noor grabbed her notebook.\n\n“I will draw its {{speed-time-graph|speed-time graph}}!” she announced. “Time goes along the bottom, speed goes up the side.”\n\nThe truck pulled away slowly. “The line slopes upwards,” said Noor. “That is {{constant-acceleration|constant acceleration}}.”\n\nThen the truck cruised past at a steady speed. “Flat line,” said Sami. “Same speed all the way.”\n\nAt the mango stall, the truck braked. “Now the line slopes down,” said Noor. “That is {{deceleration}}.”\n\n“And the shaded bit under the line?” asked Sami.\n\nKhala Zara tapped the page. “Count the squares. Each one is 1 second wide and 5 metres per second tall, so each square is 1 × 5 = 5 metres. The truck cruised for 6 seconds at 10 m/s. That is twelve squares, so 60 metres.”\n\n“So the area under the line is the distance!” said Sami. “And the steepness is the {{acceleration}}.”\n\n“Exactly,” said Khala Zara.\n\nNoor looked down at her graph. It now had a large sticky mango fingerprint in the corner.\n\n“That,” said Sami proudly, “is the area under my thumb.”'},
  inside:{title:'Gradient and area',text:'On a speed-time graph:<br>• <b>gradient = acceleration</b>, where gradient = Δv ÷ Δt.<br>• A straight line sloping up means constant acceleration. A curve means changing acceleration. The steeper the curve, the bigger the acceleration at that moment.<br>• <b>The area under the line = the distance travelled.</b><br>• A flat line along the bottom (speed 0) means at rest.\n\nExample: the speed climbs from 0 to 12 m/s in 4 s. That is a triangle. Acceleration = 12 ÷ 4 = 3 m/s². Distance = area of the triangle = ½ × base × height = ½ × 4 × 12 = 24 m. Then the car cruises at 12 m/s for 4 s. That is a rectangle: 12 × 4 = 48 m.\n\nSo after 8 s the car has gone 24 + 48 = 72 m.\n\nA line sloping down has a negative gradient, so the acceleration is negative: a deceleration.\n\nWhat if the line is a curve? Count the squares under it. That works for any shape!'},
  challenge:{text:'Make the car travel about <b>120 metres</b> in the 12 seconds (anywhere between 117 and 123). Drive, then read the distance.',
    hint:'More push in part 1 and less brake in part 3 give more distance. Try a push of 3.5 and a brake of 2.5. Use the shaded area to guess before you drive!',
    check:function(api){var s=api.state;return !!(s.done&&s.dist>=117&&s.dist<=123);}},
  checks:[
    {q:'On a speed-time graph, what does a straight line sloping upwards show?',opts:['Constant speed','Constant acceleration','The object has stopped'],a:1,why:'The speed rises by equal amounts each second, which is constant acceleration.'},
    {q:'The speed is 6 m/s for 5 seconds (a flat line). How far does the object travel?',opts:['30 m','11 m','1.2 m'],a:0,why:'Area = 6 × 5 = 30 m.'},
    {q:'The speed goes from 0 to 20 m/s in 5 seconds. What is the gradient of the line?',opts:['100 m/s²','25 m/s²','4 m/s²'],a:2,why:'Gradient = 20 ÷ 5 = 4 m/s². That is the acceleration.'}
  ],
  home:'As a passenger in a car (never the driver!), watch the speedometer for a minute with a grown-up. Write down the speed every 10 seconds. Draw a speed-time graph from your numbers. Where did the line slope up, slope down or stay flat?',
  dinner:'How could you find how far a bus travelled if you only had its speed-time graph?'});
PL.disc({id:'big-drop',room:'1.2',icon:'🪂',title:'The Big Drop',minutes:12,
  words:['free-fall','terminal-velocity'],
  cover:['1.2.8','1.2.13'],
  spark:'A skydiver jumps from a plane. Watch her speed as she falls. Does she keep speeding up for ever? Slide the air all the way down, or open the parachute. What changes?',
  sim:function(api){
    var st=api.state,G=9.8,K0=G/3025,CH=90,SC=3.5;
    st.air=1;st.TS=3;
    function reset(){st.h=1200;st.v=0;st.t=0;st.go=false;st.chute=false;st.open=0;st.landed=false;st.landV=0;st.soft=false;st.sawTerm=false;st.a=0;st.pts=[];st.nextS=0;st.vmax=0;}
    reset();
    function kNow(){return K0*st.air*(1+(CH-1)*st.open);}
    api.slider('💨 How much air',0,1,1,.1,function(v){st.air=v;},function(v){return v<=0?'no air at all':Math.round(v*100)+'% air';});
    api.button('🪂 Jump!',function(){reset();st.go=true;},'go');
    api.button('🪂 Parachute open / shut',function(){if(st.go&&!st.landed)st.chute=!st.chute;});
    api.button('⏩ Film speed ×1 ×3 ×6',function(){st.TS=st.TS===3?6:(st.TS===6?1:3);});
    api.button('↺ Again',reset);
    api.slowBtn();
    api.onTick(function(dt){
      var msg;
      if(st.go&&!st.landed){
        var sdt=dt*st.TS,n=Math.max(1,Math.ceil(sdt/.02)),h=sdt/n,i;
        for(i=0;i<n&&!st.landed;i++){
          st.open=clamp(st.open+(st.chute?h/2.5:-h),0,1);
          st.a=G-kNow()*st.v*st.v;
          st.v=Math.max(0,st.v+st.a*h);
          st.h-=st.v*h;st.t+=h;
          if(st.h<=0){st.h=0;st.landed=true;st.landV=st.v;st.soft=st.v<=8;}
        }
        if(!st.landed&&Math.abs(st.a)<.5&&st.v>10&&st.air>0)st.sawTerm=true;
        if(st.v>st.vmax)st.vmax=st.v;
        while(st.t>=st.nextS&&st.pts.length<600){st.pts.push([st.nextS,st.v]);st.nextS+=.5;}
      }
      if(st.landed)msg=st.soft?'Soft landing at '+st.landV.toFixed(1)+' m/s! The parachute kept the top speed small.':'Landed at '+st.landV.toFixed(1)+' m/s. Pretend the hay was soft! Press Again and open the parachute before you land.';
      else if(st.go){
        if(st.air<=0)msg='No air at all: the speed goes up by 9.8 m/s every second, and nothing stops it.';
        else if(st.open>.5)msg='The parachute catches lots of air, so the air pushes up very hard and the skydiver slows right down.';
        else if(st.sawTerm)msg='The speed stopped going up! The air now pushes up as hard as gravity pulls down.';
        else msg='Falling… the speed keeps rising, but the air pushes back harder and harder.';
      }else msg='Press Jump! Try it with different amounts of air.';
      api.caption(msg);
    });
    function diver(x,y){
      var o=st.open,r,cy;
      if(o>0){r=10+o*38;cy=y-26-o*34;
        ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.arc(x,cy,r,Math.PI,0);ctx.closePath();ctx.fill();ctx.strokeStyle='#d9901a';ctx.lineWidth=2;ctx.stroke();
        line2(x-r,cy,x-6,y-12,'#17395c',1.5);line2(x+r,cy,x+6,y-12,'#17395c',1.5);line2(x,cy,x,y-14,'#17395c',1.5);}
      if(o<.5){line2(x-7,y-8,x-24,y-20,'#e2574c',5);line2(x+7,y-8,x+24,y-20,'#e2574c',5);line2(x-4,y+13,x-16,y+30,'#3a4a63',5);line2(x+4,y+13,x+16,y+30,'#3a4a63',5);}
      else{line2(x-7,y-8,x-10,y+8,'#e2574c',5);line2(x+7,y-8,x+10,y+8,'#e2574c',5);line2(x-4,y+13,x-5,y+32,'#3a4a63',5);line2(x+4,y+13,x+5,y+32,'#3a4a63',5);}
      ctx.fillStyle='#e2574c';rr2(x-7,y-14,14,28,6);ctx.fill();
      circ(x,y-21,7,'#f2c9a0');
    }
    api.onDraw(function(){
      var x=150,y=150,i,gy=y+34+st.h/SC,k=kNow(),wl=44,al=clamp(wl*k*st.v*st.v/G,0,100);
      skyBg();
      [1150,1000,860,720,590,470,350,240].forEach(function(hc,j){var cy=y+(st.h-hc)/SC;if(cy>-30&&cy<370)cloud(30+(j*97)%220,cy,1+(j%3)*.15);});
      var py=y+(st.h-1200)/SC;if(py>-40){ctx.font='44px serif';ctx.fillStyle='#17395c';ctx.fillText('✈️',34,py+6);}
      if(gy<340){ctx.fillStyle='#8bc97a';ctx.fillRect(0,gy,520,340-gy);ctx.fillStyle='#6bae5b';ctx.fillRect(0,gy,520,4);
        if(gy<315){ctx.font='34px serif';ctx.fillStyle='#17395c';ctx.fillText('🌾',70,gy+30);ctx.fillText('🌾',200,gy+30);}}
      diver(x,y);
      arrow(x+62,y-10,x+62,y-10+wl,'#e2574c',5);txt('gravity',x+70,y+14,18,'#9a2a20','left');
      if(al>4){arrow(x-62,y+30,x-62,y+30-al,'#3f87c9',5);txt('air',x-70,y+14,18,'#245f9a','right');}
      panel(298,6,214,328);
      txt('speed: '+st.v.toFixed(1)+' m/s',310,36,21);
      txt('height: '+Math.round(st.h)+' m',310,64,19);
      txt('time: '+st.t.toFixed(1)+' s',310,90,19);
      var GX=346,GY=134,GWd=150,GHt=138,xm=Math.max(20,st.t*1.05),ym=Math.max(30,st.vmax*1.1);
      txt('speed (m/s)',310,122,18,'#46647f');
      line2(GX,GY,GX,GY+GHt,'#17395c',2.5);line2(GX,GY+GHt,GX+GWd,GY+GHt,'#17395c',2.5);
      txt(String(Math.round(ym)),GX-6,GY+6,18,'#17395c','right');txt('0',GX-6,GY+GHt+6,18,'#17395c','right');
      txt(Math.round(xm)+' s',GX+GWd,GY+GHt+22,18,'#17395c','right');
      txt('time (s)',GX+GWd/2,GY+GHt+46,18,'#46647f','center');
      if(st.pts.length>1){
        ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.beginPath();
        for(i=0;i<st.pts.length;i++){var px=GX+st.pts[i][0]/xm*GWd,py2=GY+GHt-st.pts[i][1]/ym*GHt;if(i)ctx.lineTo(px,py2);else ctx.moveTo(px,py2);}
        ctx.stroke();
      }
      txt('⏩ film ×'+st.TS,10,330,18,'#17395c');
    });
  },
  reveal:'With <b>no air</b> in the way, the skydiver’s speed kept going up by about 9.8 m/s every second. This is {{free-fall}}: falling with only {{gravity}} pulling. Near the ground this is always about 9.8 m/s², for a heavy thing or a light thing.\n\nWith air, something pushes back: {{air-resistance|air resistance}}. The faster you fall, the harder the air pushes up. Soon the push up is as big as the pull down. Then the speed stops going up. This top steady speed is the {{terminal-velocity|terminal velocity}}.',
  story:{title:'The Girl Who Fell Forever',text:'Noor was reading a story about a girl who falls down a very deep hole. “She falls for ages,” she said. “She must go faster and faster for ever!”\n\n“Will she?” asked Sami. “Let us test it!”\n\nKhala Zara fetched two sheets of paper. She screwed one into a tight ball and held both at shoulder height, standing safely on the floor. “Ready, steady, drop!”\n\nThe ball hit the floor first. The flat sheet floated down slowly, like a lazy leaf.\n\n“Same paper, same weight, different fall!” said Sami. “Why?”\n\n“{{air-resistance|Air pushes back}} on everything that falls,” said Khala Zara. “The flat sheet catches lots of air, so it soon stops speeding up. It falls at a steady speed, its {{terminal-velocity|terminal velocity}}. If there were no air at all, both sheets would fall together, in {{free-fall}}.”\n\n“So the girl in the book would stop getting faster?” said Noor.\n\n“A real skydiver stops speeding up at about 55 metres every second, as fast as a very fast train,” said Khala Zara. “Then she opens a parachute. It catches even more air, so she floats down gently.”\n\nMr Gurgle, who had been listening, glided down from the water tank on spread wings, without any hurry at all.\n\n“Show-off,” muttered Biscuit.'},
  inside:{title:'Falling: weight against air',text:'Near the Earth’s surface, free-falling things speed up by about <b>9.8 m/s every second</b>. We write <b>g ≈ 9.8 m/s²</b> (about 10 m/s² for quick sums). It is approximately constant near the surface, and it is the same for heavy and light objects when there is no air.\n\nExample: dropped from rest with no air, the speed is 9.8 m/s after 1 s, 19.6 m/s after 2 s and 29.4 m/s after 3 s.\n\nWith air there are two forces. The weight pulls down and stays the same. The air resistance pushes up and grows as you go faster. At first the weight is bigger, so you speed up. As the air resistance grows, the speeding up gets smaller. When air resistance = weight, the forces balance, the acceleration is zero and the speed stays constant: <b>terminal velocity</b>. On a speed-time graph the line starts steep and then flattens out.\n\nA parachute has a big area, so it gives a lot of air resistance at a low speed. Its terminal velocity is much smaller.\n\nWhat about liquids? A marble sinking in honey does the same thing: the liquid resistance grows until the marble sinks at a steady speed.'},
  challenge:{text:'Keep the air at 100%. <b>Jump</b>, wait until the speed <b>stops going up</b>, then open the parachute and land <b>softly</b> (slower than 8 m/s). Use the ⏩ button if it feels slow!',
    hint:'Wait until the speed stops rising (about 14 seconds on the clock). Open the parachute when the height is below about 600 m. Then wait for the landing.',
    check:function(api){var s=api.state;return !!(s.sawTerm&&s.landed&&s.soft);}},
  checks:[
    {q:'A stone falls with no air to push back. After 2 seconds, about how fast is it going?',opts:['About 5 m/s','About 20 m/s','About 100 m/s'],a:1,why:'It gains about 9.8 m/s each second, so after 2 s it is going about 2 × 9.8 = 19.6 m/s.'},
    {q:'A skydiver is falling at her terminal velocity. What is true?',opts:['The air pushes up exactly as hard as gravity pulls down','Gravity has switched off','The air pushes up much harder than gravity pulls'],a:0,why:'The two forces balance, so she stops speeding up.'},
    {q:'Why does a parachute make a landing gentler?',opts:['It makes gravity weaker','It makes the skydiver heavier','It catches lots of air, so the terminal velocity is small'],a:2,why:'A big canopy gives lots of air resistance, so she falls slowly.'}
  ],
  home:'Stand on the floor and drop a flat sheet of paper and a crumpled ball of the same paper from the same height. Which lands first? Now put the flat sheet on top of a flat book and drop them together. What happens to the paper?',
  dinner:'Why does rain not hurt when it falls from very high clouds? (Hint: think about air pushing back.)'});
})();
