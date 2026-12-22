/* Physics Lab next: episode 2, "The Pawprint Trail" (distance-time graphs). Part 2 of the serial "The Missing Spanner". */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'graph',w:'graph',say:'GRAF',room:'1.2',mean:'A drawing made of lines or dots that shows how two things go together, like time and distance.',ex:'Our graph showed that the cat napped for two seconds.',root:'From the Greek "graphe", which means "writing" or "drawing". Think of photograph.',ur:'گراف',formal:'A diagram that shows how two quantities are related. A distance-time graph has time on the horizontal axis and distance on the vertical axis.'});
PL.word({id:'gradient',w:'gradient',say:'GRAY-dee-unt',room:'1.2',mean:'How steep a line is. A steep line has a big gradient. A flat line has a gradient of zero.',ex:'The slide has a steep gradient, so you whoosh down fast.',root:'From the Latin "gradus", which means "a step". Steps make a slope.',ur:'ڈھلان',formal:'The gradient of a line is the change up the side divided by the change along the bottom. On a distance-time graph, gradient = distance ÷ time = speed.'});
PL.word({id:'stationary',w:'stationary',say:'STAY-shun-air-ee',room:'1.2',mean:'Not moving at all.',ex:'The parked rickshaw was stationary.',root:'From the Latin "stare", which means "to stand". Think of station and statue.',ur:'ساکن',formal:'Not moving, so the speed is 0 m/s. A stationary object gives a horizontal line on a distance-time graph.'});
PL.word({id:'constant',w:'constant',say:'KON-stunt',room:'1.2',mean:'Staying the same. Not changing.',ex:'The train kept a constant speed all the way to Lahore.',root:'From the Latin "constare", which means "to stand firm".',ur:'یکساں',formal:'Not changing. A constant speed gives a straight sloping line on a distance-time graph.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'dt-graph',name:'Reading a distance-time graph',world:'mfe',room:'1.2',
  sum:'A distance-time graph shows how far something has gone (up the side) as time passes (along the bottom). It is a record of the trip, not a picture of the path.',
  dinner:'If I draw a graph of how far you walked to school, what goes along the bottom and what goes up the side?',
  home:'Walk across a room. One person claps once every second while another puts a coin on the floor at each clap. Then draw one dot per coin on paper: seconds across, metres up.'});
NEXT.concept({id:'dt-gradient',name:'Steepness shows speed',world:'mfe',room:'1.2',
  sum:'On a distance-time graph a steeper line means a faster speed, a flat line means not moving (stationary), and a straight line means a steady (constant) speed.',
  dinner:'Two toy cars have lines on a graph and one line is steeper. Which car is faster, and how can you tell?',
  home:'Roll a toy car gently, then push it hard. Clap once a second and put a coin down where the car is at each clap. Wide gaps mean steep and fast. Leave the car still and the coins pile up in one spot.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'dt-picture',c:'dt-graph',
  kid:'Lots of people think the line is a picture of the path, so a line going up means a hill. But a graph is not a picture! Up just means more distance as the seconds tick by.',
  parent:'Your child may read a distance-time graph as a drawing of the route, for example a rising line as a hill.',
  talk:'Ask: if I walk very fast on completely flat ground, what would the line do? Point out that the graph says how far and when, not what the ground looks like.'});
NEXT.misc({id:'dt-axes',c:'dt-graph',
  kid:'Lots of people mix up the two sides of a graph. Time goes ALONG the bottom. Distance goes UP the side. Check which one you are reading!',
  parent:'Your child may read the time value when asked for the distance, or swap the two axes.',
  talk:'Before reading any graph, ask: what does the bottom say? What does the side say? Let them point at each one with a finger.'});
NEXT.misc({id:'dt-flat-slow',c:'dt-gradient',
  kid:'Lots of people think a flat line means going slowly. But slow still creeps upwards. A flat line means not moving at all: stationary!',
  parent:'Your child may confuse a flat line (stopped) with a gentle slope (slow).',
  talk:'Ask: if the line is flat for ten seconds, how far did she move in those ten seconds? Then compare with a gentle slope, where the distance still grows.'});
NEXT.misc({id:'dt-steep-far',c:'dt-gradient',
  kid:'Lots of people think a steeper line means “went further”. But steep means faster. A slow walker can go further than a sprinter if they keep walking for much longer!',
  parent:'Your child may mix up the rate (how steep) with the total (where the line ends up).',
  talk:'Ask: a tortoise walks for an hour and a hare sprints for a minute. Who goes further? Who is faster? Are those the same question?'});

/* a little graph picture for the options (time along the bottom, distance up the side) */
function gIcon(path){return '<svg viewBox="0 0 100 100"><path d="M16 12 V84 H90" fill="none" stroke="#8a5530" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="'+path+'" fill="none" stroke="#e2574c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';}

NEXT.episode({
  id:'dt-trail',title:'The Pawprint Trail',world:'mfe',scene:'park',room:'1.2',
  concepts:['dt-graph','dt-gradient'],
  words:['graph','gradient','stationary','constant'],

  /* 1. the story hook: a problem, not a lesson */
  hook:[
    {who:'narrator',say:'The spanner was gone. In its place was a trail of chalky pawprints, wandering across the park grass like a very confused treasure map.'},
    {who:'noor',face:'smug',say:'Orange fur on the park bench. Pawprints the size of a samosa. It is Biscuit. Case closed. I will have my tea now.'},
    {who:'zara',face:'worry',holds:{zara:'mug'},say:'First my other spanner. Now THIS spanner. Soon I will need a third spanner just to find the other two.'},
    {who:'biscuit',face:'worry',say:'Mrrow. Mrrrrow!'},
    {who:'sami',face:'wow',say:'She says she did NOT do it! And the trail is strange. Tiny steps here, giant jumps there, and then one big chalky blob.'},
    {who:'gurgle',face:'smug',say:'Hroo.'},
    {who:'zara',face:'think',holds:{zara:'stopwatch'},say:'Mr Gurgle says he saw everything. Mr Gurgle also thought a kite was a dragon last week. We need real evidence. Sami, click the stopwatch. Noor, chalk a dot for every second.'},
    {who:'sami',face:'think',say:'And Khala draws Biscuit’s trip on the chalkboard as a line? But what will the line look like when she runs? Or when she stops?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'On the chalkboard, <b>time</b> goes along the bottom and <b>distance</b> goes up the side. Biscuit stops for a nap on the plank. What does her line do while she naps?',
    c:'dt-gradient',truth:'flat',
    opts:[
      {k:'flat',label:'It goes flat',icon:gIcon('M18 82 L38 58 L64 58 L86 30')},
      {k:'slow',label:'It climbs slowly',icon:gIcon('M18 82 L38 58 L64 48 L86 22'),m:'dt-flat-slow'},
      {k:'down',label:'It dips down',icon:gIcon('M18 82 L38 56 L64 72 L86 34'),m:'dt-picture'}
    ]
  },
  toyTip:'Pick Nap, Stroll or Sprint for each part of the trip, then press GO and watch the chalk line grow. Try the Mission button too!',

  /* 3. the toy */
  toy:function(api){
    var st=api.state;
    var X0=40,PX=20,PY=70;                           /* the plank: 0 to 20 m */
    var GX=72,GY=134,GW=288,GH=156,TM=6,DM=20;       /* the chalkboard graph: 0 to 6 s, 0 to 20 m */
    var V=[0,1,3],NM=['Nap','Stroll','Sprint'];      /* metres each second */
    var CH=['#9ec5ff','#ffd36b','#ff8a7a'],DK=['#3d5f99','#9a6200','#b8362b'];
    var TG=[[2,0,1],[0,2,1],[2,2,2]];                /* the three missions */
    var bg=ART.sprite('vista-dt',ART.vistaInner({}),800,340);
    st.ph=[1,0,2];st.run=[1,0,2];st.t=-1;st.count=0;st.done=false;st.num=false;st.mis=-1;st.matched=false;
    st.marks=[];st.puffs=[];st.celeb=0;st.clock=0;st.nm=0;

    function dist(ph,t){var d=0,i;for(i=0;i<3;i++)d+=V[ph[i]]*clamp(t-2*i,0,2);return d;}
    function same(a,b){return a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];}
    function started(){return st.count>0||st.t>=0;}
    function busy(){return st.count>0||(st.t>=0&&!st.done);}
    function reset(){st.t=-1;st.count=0;st.done=false;st.marks=[];st.puffs=[];st.celeb=0;st.matched=false;st.nm=0;}
    function gx(t){return GX+t/TM*GW;}
    function gy(d){return GY+GH-d/DM*GH;}
    function phaseAt(t){return Math.min(2,Math.max(0,Math.floor(t/2)));}
    function puff(x,y){st.puffs.push({x:x,y:y,r:3,a:.7,vx:-16-Math.random()*12,vy:-6-Math.random()*8});}
    api.cleanup=function(){reset();};

    /* controls: three parts of the trip, GO, mission, and the "show the speed" overlay */
    ['Part 1','Part 2','Part 3'].forEach(function(lab,i){
      api.stepper(lab,0,2,st.ph[i],function(v){st.ph[i]=v;if(!busy())reset();SFX.pop();});
    });
    api.button('🏁 GO!',function(){if(busy())return;reset();st.run=st.ph.slice();st.count=1.4;SFX.countdown(false);},'go big');
    api.button('🎯 Mission',function(){reset();st.mis=st.mis>=2?-1:st.mis+1;SFX.swish();});
    api.toggle('📈 Show the speed',function(on){st.num=on;});

    function reactText(tg,m){
      var r=st.run,k;
      if(tg){
        if(m)return 'A perfect match! Steep for a sprint, flat for a nap. You read chalk like a real detective.';
        for(k=0;k<3;k++)if(r[k]!==tg[k])break;
        return 'Nearly! Look at part '+(k+1)+'. Is the chalk line flat, gentle or steep there?';
      }
      if(r[0]===r[1]&&r[1]===r[2])return r[0]===0?'Biscuit slept the whole time. One flat line. Zzz.':'One straight line! The same speed all the way.';
      if(r.indexOf(0)>=0)return 'See the flat bit? Biscuit did not move at all. The chalk dots pile up in one spot!';
      if(r.indexOf(2)>=0)return 'The steep bit is the sprint! Look how far apart the chalk dots are.';
      return 'A gentle climb. The chalk dots are close together because she is strolling.';
    }
    function finish(){
      var tg=st.mis>=0?TG[st.mis]:null,m=!!tg&&same(st.run,tg);
      st.t=TM;st.done=true;st.matched=m;st.celeb=3.5;SFX.ding();
      api.ran({ph:st.run.slice(),total:dist(st.run,TM),mission:st.mis,matched:m});
      api.say(reactText(tg,m),'zara');
      if(m)SFX.tada();
    }

    api.onTick(function(dt){
      st.clock+=dt;
      if(st.count>0){
        st.count-=dt;
        if(st.count<=0){st.count=0;st.t=0;st.nm=0;SFX.countdown(true);}
      }else if(st.t>=0&&!st.done){
        st.t=Math.min(TM,st.t+dt);
        while(st.nm<=TM&&st.t>=st.nm-1e-6){st.marks.push(dist(st.run,st.nm));st.nm++;}
        if(st.t<TM&&st.run[phaseAt(st.t)]===2&&Math.random()<.5)puff(X0+dist(st.run,st.t)*PX-22,PY+2);
        if(st.t>=TM)finish();
      }
      st.puffs.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*8;p.a-=dt*1.4;});
      st.puffs=st.puffs.filter(function(p){return p.a>0;});
      if(st.celeb>0)st.celeb-=dt;
    });

    /* the line on the chalkboard, drawn segment by segment in the colour of each part */
    function plot(ph,upTo,w,dash){
      var i,a,b;
      ctx.lineCap='round';ctx.lineWidth=w;ctx.setLineDash(dash||[]);
      for(i=0;i<3;i++){
        a=2*i;b=Math.min(upTo,a+2);if(b<=a)break;
        ctx.strokeStyle=CH[ph[i]];ctx.beginPath();ctx.moveTo(gx(a),gy(dist(ph,a)));ctx.lineTo(gx(b),gy(dist(ph,b)));ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    api.onDraw(function(){
      var i,m,show=started(),cur=show?st.run:st.ph,tt=Math.max(0,st.t),d=show?dist(st.run,tt):0;
      var running=show&&st.count<=0,pose=running?st.run[phaseAt(tt)]:-1,bx=X0+d*PX;

      /* the rooftop strip: sky, skyline, floor */
      ctx.fillStyle='#ffe7c2';ctx.fillRect(0,0,520,104);
      if(bg.complete&&bg.naturalWidth){var k=bg.naturalWidth/800;ctx.drawImage(bg,0,130*k,800*k,170*k,0,0,520,110);}
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,104,520,236);

      /* the plank with chalk metre marks */
      ctx.fillStyle='rgba(60,30,10,.25)';rr2(28,PY+4,432,26,8);ctx.fill();
      ctx.fillStyle='#b97c43';rr2(24,PY,432,26,8);ctx.fill();
      ctx.strokeStyle='rgba(60,30,10,.22)';ctx.lineWidth=2;
      for(i=1;i<6;i++){ctx.beginPath();ctx.moveTo(24+i*72,PY+2);ctx.lineTo(24+i*72,PY+24);ctx.stroke();}
      for(m=0;m<=20;m+=5){var mx=X0+m*PX;line2(mx,PY+1,mx,PY+7,'rgba(255,255,255,.9)',3);txt(m===0?'0 m':String(m),mx,PY+23,17,'#fff','center');}
      /* Noor's chalk dots: one for every second (they pile up when Biscuit is not moving) */
      st.marks.forEach(function(mk){ctx.fillStyle='rgba(255,255,255,.62)';ctx.beginPath();ctx.arc(X0+mk*PX,PY+9,4.5,0,7);ctx.fill();});

      /* Sami cheers at the end of the plank */
      var sf=st.done&&st.matched?'cheer':(running&&!st.done?'wow':(st.done?'happy':'think'));
      var ss=ART.charSprite('sami',sf,''),sb=st.celeb>0?Math.abs(Math.sin(st.celeb*9))*8:0;
      if(ss.complete&&ss.naturalWidth)ctx.drawImage(ss,468,26-sb,44,73);

      /* the moth she is chasing */
      var mox=432+Math.sin(st.clock*2.1)*6,moy=44+Math.sin(st.clock*3.3)*5,wf=3+4*Math.abs(Math.sin(st.clock*22));
      ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.ellipse(mox-5,moy-2,6,wf,-.5,0,7);ctx.ellipse(mox+5,moy-2,6,wf,.5,0,7);ctx.fill();
      ctx.fillStyle='#6b5a4a';ctx.beginPath();ctx.ellipse(mox,moy+2,2.4,5,0,0,7);ctx.fill();

      /* dust, then Biscuit herself */
      st.puffs.forEach(function(p){ctx.fillStyle='rgba(255,255,255,'+Math.max(0,p.a)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();});
      ctx.fillStyle='rgba(60,30,10,.25)';ctx.beginPath();ctx.ellipse(bx,PY+3,22,4,0,0,7);ctx.fill();
      var spr=ART.charSprite('biscuit','happy',''),bob=0,sq=1;
      if(pose===0)sq=.78;else if(pose===1)bob=Math.abs(Math.sin(st.clock*7))*2;else if(pose===2)bob=Math.abs(Math.sin(st.clock*15))*6;
      ctx.save();ctx.translate(bx,PY+1-bob);ctx.scale(-1,sq);
      if(spr.complete&&spr.naturalWidth)ctx.drawImage(spr,-27,-50,54,54);else circ(0,-14,13,'#f29a4a');
      ctx.restore();
      if(pose===0){var zf=(st.clock*1.1)%1;txt('Z',bx+12,PY-34-zf*14,22,'#6a4fb3','center');txt('z',bx+28,PY-26-((zf+.5)%1)*12,18,'#6a4fb3','center');}
      if(st.num&&pose>=0){ctx.fillStyle='rgba(255,246,230,.95)';rr2(bx-34,1,68,24,8);ctx.fill();txt(V[pose]+' m/s',bx,20,18,DK[pose],'center');}

      /* the chalkboard */
      ctx.fillStyle='#8a5530';rr2(4,102,372,236,12);ctx.fill();
      ctx.fillStyle='#2d5a45';rr2(10,108,360,224,8);ctx.fill();
      if(st.done&&st.matched){ctx.strokeStyle='#ffd166';ctx.lineWidth=4;rr2(4,102,372,236,12);ctx.stroke();}
      for(i=0;i<3;i++){
        ctx.fillStyle=i%2?'rgba(255,255,255,.04)':'rgba(255,255,255,.09)';ctx.fillRect(gx(2*i),GY,GW/3,GH);
        txt((i+1)+': '+NM[cur[i]],gx(2*i+1),128,17,CH[cur[i]],'center');
      }
      for(m=0;m<=20;m+=5){line2(GX,gy(m),GX+GW,gy(m),'rgba(255,255,255,.16)',1);txt(String(m),GX-8,gy(m)+6,17,'#f4f1e6','right');}
      for(m=0;m<=TM;m+=2){if(m>0&&m<TM)line2(gx(m),GY,gx(m),GY+GH,'rgba(255,255,255,.28)',1,[5,5]);txt(String(m),gx(m),GY+GH+20,17,'#f4f1e6','center');}
      line2(GX,GY,GX,GY+GH,'#f4f1e6',3);line2(GX,GY+GH,GX+GW,GY+GH,'#f4f1e6',3);
      txt('time (s)',GX+GW/2,GY+GH+39,17,'#f4f1e6','center');
      ctx.save();ctx.translate(26,GY+GH/2);ctx.rotate(-Math.PI/2);txt('distance (m)',0,0,17,'#f4f1e6','center');ctx.restore();

      /* the mission: a ghost chalk line to match */
      if(st.mis>=0){
        var tg=TG[st.mis];
        ctx.lineCap='round';ctx.lineJoin='round';
        ctx.strokeStyle='rgba(255,255,255,.26)';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(gx(0),gy(0));
        for(i=1;i<=3;i++)ctx.lineTo(gx(2*i),gy(dist(tg,2*i)));ctx.stroke();
        ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;ctx.setLineDash([2,8]);ctx.beginPath();ctx.moveTo(gx(0),gy(0));
        for(i=1;i<=3;i++)ctx.lineTo(gx(2*i),gy(dist(tg,2*i)));ctx.stroke();ctx.setLineDash([]);
      }
      /* what the settings WILL draw (dashed), and what Biscuit really did (solid) */
      if(!show||(st.done&&!same(st.run,st.ph)))plot(st.ph,TM,4,[7,8]);
      if(show)plot(st.run,tt,7);
      /* the "show the speed" overlay: a rise and run triangle and the speed of each part */
      if(st.num){
        for(i=0;i<3;i++){
          var d0=dist(cur,2*i),d1=dist(cur,2*i+2);
          line2(gx(2*i),gy(d0),gx(2*i+2),gy(d0),'rgba(255,255,255,.75)',2,[5,5]);
          line2(gx(2*i+2),gy(d0),gx(2*i+2),gy(d1),'rgba(255,255,255,.75)',2,[5,5]);
          txt(V[cur[i]]+' m/s',gx(2*i+1)-8,gy((d0+d1)/2)-16,18,CH[cur[i]],'center');
        }
      }
      /* Biscuit's dot travelling along the graph */
      if(running){
        line2(gx(tt),gy(d),gx(tt),GY+GH,'rgba(255,255,255,.6)',2,[4,5]);line2(GX,gy(d),gx(tt),gy(d),'rgba(255,255,255,.6)',2,[4,5]);
        circ(gx(tt),gy(d),9,'#f29a4a','#fff',3);
      }

      /* the stopwatch and the distance so far */
      panel(378,104,138,62,'rgba(255,246,230,.95)','#6e4326');
      txt(st.count>0?'Get ready…':'time: '+tt.toFixed(1)+' s',386,130,20,'#3a2418','left');
      txt('far: '+d.toFixed(1)+' m',386,156,20,'#3a2418','left');
      /* what each setting means (the dots match the + and - buttons) */
      panel(378,172,138,94,'rgba(255,246,230,.95)','#6e4326');
      for(i=0;i<3;i++){
        var ry=198+i*26;
        circ(392,ry-6,5.5,i>=1?'#6e4326':null,'#6e4326',2);circ(408,ry-6,5.5,i>=2?'#6e4326':null,'#6e4326',2);
        txt(NM[i],422,ry,17,DK[i],'left');
      }
      /* the mission card */
      panel(378,272,138,66,st.done&&st.matched?'rgba(214,244,214,.97)':'rgba(255,246,230,.95)','#6e4326');
      var ml;
      if(st.mis<0)ml=['Want a','puzzle? Tap','Mission!'];
      else if(st.done&&st.matched)ml=['Matched!','Tap Mission',st.mis>=2?'to stop':'for the next'];
      else ml=['Mission '+(st.mis+1)+'/3','Match the','chalk line!'];
      for(i=0;i<3;i++)txt(ml[i],386,292+i*19,17,st.done&&st.matched&&i===0?'#2f7d3f':'#3a2418','left');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'stopwatch'},say:function(E){
      var p=E.pred;
      if(p==='flat')return 'You guessed a flat line. Right! While Biscuit napped, her line went sideways. The seconds kept ticking, but her distance did not change.';
      if(p==='slow')return 'You guessed a slow climb. Not quite! A sleeping cat is not walking slowly. She is not walking at all, so the line goes sideways.';
      return 'You guessed the line dips. Not this time! Biscuit only walks forwards, so her line never falls. When she naps, it goes sideways.';}},
    {who:'zara',face:'cheer',holds:{zara:'stopwatch'},say:'The picture on the chalkboard is called a {{graph}}. {{time|Time}} runs along the bottom. {{distance|Distance}} climbs up the side. Each chalk dot shows where Biscuit was at that second.'},
    {who:'noor',face:'think',say:'So the line is not a drawing of the park? It is not a hill? It only shows how far she had gone, second by second?'},
    {who:'zara',face:'smug',say:'Right, Noor. A graph is a record, not a picture. Now look at the slopes. A steep climb is a sprint. A gentle climb is a stroll. That steepness has a name: the {{gradient}}.'},
    {who:'zara',face:'cheer',say:'Check the sprint. 6 {{metre|metres}} in 2 {{second|seconds}} is 3 metres every second. The stroll is 1 metre every second. A bigger gradient means a bigger {{speed}}!'},
    {who:'sami',face:'wow',say:'But what about the flat bit? Was Biscuit going super, super slowly?'},
    {who:'zara',face:'happy',say:'No, Sami. A flat line means {{stationary}}: not moving at all. And a straight line means {{constant}} speed, the same speed all the time. If the line bends, her speed changed.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Now read the REAL trail. A stroll, a mad sprint after a moth, then a long nap by my chai pot. She never went near my tool belt. Biscuit is innocent!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does a steeper line mean faster?',a:'A steep line climbs a lot of metres in only a few seconds. Lots of distance in a short time is exactly what fast means.'},
    {q:'Why is a flat line not just very slow?',a:'Slow still creeps upwards, just gently. A flat line means the distance did not change at all while the seconds kept ticking. So nothing moved. That is stationary.'},
    {q:'Does the line show the path Biscuit walked, like a map?',a:'No! The plank is flat and straight, but a hilly path could give the very same line. A graph tells you how far and when. It does not show what the ground looks like.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'dt-gradient',q:'On the chalkboard, Biscuit’s line goes flat for a while. What was Biscuit doing?',opts:[{t:'Walking on flat ground',m:'dt-picture'},{t:'Walking very slowly',m:'dt-flat-slow'},'Not moving at all'],a:2,why:'A flat line means her distance did not change while the seconds ticked on. She was stationary.'},
    {type:'teach',c:'dt-gradient',q:'(Biscuit tilts her head at the chalkboard. “Mrrow?” She wants to know WHY a steep line means a fast cat. What do you teach her?)',opts:['Steep means many metres in a few seconds',{t:'Steep means the path goes up a hill',m:'dt-picture'},{t:'Steep means she ends up the furthest',m:'dt-steep-far'}],a:0,why:'Fast means a lot of distance in a short time. A steep line climbs many metres in just a few seconds.'},
    {type:'fill',c:'dt-gradient',uses:['stationary'],q:'A flat line on a distance-time graph means the cat is ___.',bank:['stationary',{t:'moving slowly',m:'dt-flat-slow'},{t:'on flat ground',m:'dt-picture'}],a:'stationary',why:'Flat means the distance stays the same. Not moving at all is called stationary.'},
    {type:'num',c:'dt-graph',q:'Biscuit naps for the first 2 seconds. Then she sprints at 3 metres every second for 2 seconds. How far has she gone after 4 seconds?',a:6,unit:'metres',min:0,max:20,step:1,wrong:{'4':'dt-axes'},why:'She did not move for 2 seconds. Then 3 metres each second for 2 seconds is 3 × 2 = 6 metres. Careful: 4 is the TIME, not the distance!'},
    {type:'order',c:'dt-gradient',q:'Biscuit’s chalk line starts with a gentle climb, then goes very steep, then goes flat. Put her day in order.',items:['She strolled along the plank','She sprinted after a moth','She curled up for a nap'],why:'Gentle climb: stroll. Steep climb: sprint. Flat line: nap. You read a graph from left to right, like a book.'},
    {q:'Cat A’s line is steeper than Cat B’s line, but Cat B walked for much longer. What does the steeper line tell us?',c:'dt-gradient',opts:[{t:'Cat A is on higher ground',m:'dt-picture'},'Cat A is moving faster',{t:'Cat A has gone further in total',m:'dt-steep-far'}],a:1,why:'A steeper line means more distance in each second. That is a faster speed.'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {c:'dt-graph',q:'Noor makes a distance-time graph for a snail. Its line goes up. What does going UP show?',opts:[{t:'It was climbing up a steep hill',m:'dt-picture'},'It has gone further as time passed',{t:'It shows that more time has passed',m:'dt-axes'}],a:1,why:'Distance goes up the side, so going up means the snail has gone further. Time is read along the bottom.'},
    {type:'num',c:'dt-graph',q:'On the graph of Sami’s walk, one dot is above 5 seconds along the bottom and level with 20 metres up the side. How far had he gone after 5 seconds?',a:20,unit:'metres',min:0,max:60,step:1,wrong:{'5':'dt-axes'},why:'Read distance up the side: 20 metres. The 5 along the bottom is the time.'},
    {c:'dt-gradient',q:'A tortoise walks all afternoon and gets very far. A hare makes one short, fast dash. While they move, whose line is steeper?',opts:[{t:'The tortoise’s, because it goes further',m:'dt-steep-far'},{t:'Both the same, as both are on flat ground',m:'dt-picture'},'The hare’s, because it is going faster'],a:2,why:'Steepness shows speed, not how far. The hare is faster, so its line is steeper.'},
    {type:'num',c:'dt-gradient',q:'A toy car’s line is straight. It has gone 10 metres after 2 seconds. It keeps the same speed. How far has it gone after 6 seconds?',a:30,unit:'metres',min:0,max:80,step:1,why:'10 metres in 2 seconds is 5 metres every second. In 6 seconds that is 6 × 5 = 30 metres.'}
  ],

  /* 7. recall: spaced warm-ups, different story, no toy needed */
  recall:[
    {c:'dt-graph',q:'Zayd draws a distance-time graph of his walk to the shop. Where does he write the time?',opts:[{t:'Up the side of the graph',m:'dt-axes'},'Along the bottom of the graph','On the line itself'],a:1,why:'Time goes along the bottom. Distance goes up the side.'},
    {type:'fill',c:'dt-gradient',uses:['gradient'],q:'How steep a graph line is has a special name: the ___.',bank:['gradient','graph','constant'],a:'gradient',why:'The steepness of a line is called its gradient. On a distance-time graph, the gradient is the speed.'},
    {type:'num',c:'dt-gradient',q:'A toy rickshaw has a straight line on a graph. It travels 12 metres in 4 seconds. How many metres does it go every second?',a:3,unit:'metres every second',min:0,max:12,step:1,wrong:{'4':'dt-axes'},why:'Speed is distance ÷ time: 12 metres ÷ 4 seconds = 3 metres every second. That is also the gradient of the line.'},
    {c:'dt-gradient',q:'Mr Gurgle sits on the park bench for 10 seconds. What does his line look like for those 10 seconds?',opts:[{t:'It climbs slowly',m:'dt-flat-slow'},{t:'It dips down',m:'dt-picture'},'It stays flat'],a:2,why:'Sitting still means the distance does not change, so the line is flat. He is stationary.'}
  ],

  gadget:{id:'chalkboard',name:'Chalkboard Graph',line:'Khala Zara hangs the chalkboard on the wall. “Steep means fast. Flat means stopped. Straight means steady. And nobody tell Biscuit I borrowed her nap.”'},

  /* 8. the cliffhanger */
  next:{
    beats:[
      {who:'narrator',scene:'playground',say:'Biscuit was innocent, and she knew it. She went off to claim a fish treat as an apology. But the trail was not finished. The last prints had three toes, and they stopped at the top of the big playground slide.'},
      {who:'gurgle',face:'worry',say:'Hroo...'},
      {who:'zara',face:'wow',say:'Mr Gurgle. Why are you standing so close to the slide? And what is that rattling noise?'},
      {who:'narrator',say:'RATTLE! CLANG! Something heavy and metal began to roll down the slide. Slowly at first. Then faster. And FASTER...'}
    ],
    teaser:'Something heavy is rolling down the slide…'
  }
});
})();
