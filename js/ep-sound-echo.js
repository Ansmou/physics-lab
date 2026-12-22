/* Physics Lab: chapter 6 of 6, "The Echo on the Platform" (sound, pitch, loudness and echoes). World 3 "Waves, Light & Sound", room 3.4.
   The finale of the serial "The Case of the Rainbow Spanner". Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'vibration',w:'vibration',say:'vy-BRAY-shun',room:'3.4',mean:'A very fast shaking back and forth. Every sound starts with something that vibrates.',ex:'When Sami plucks a rubber band, it vibrates and makes a sound.',root:'From the Latin "vibrare", which means "to shake". A phone vibrates in your pocket when it shakes.',ur:'ارتعاش',formal:'A vibration is a rapid back-and-forth movement of an object. Sound is made by vibrating objects. The vibrating object pushes on the air (or another material) and starts a sound wave.'});
PL.word({id:'pitch',w:'pitch',say:'PITCH',room:'3.4',mean:'How high or low a sound is. A mouse squeak has a high pitch. A lion’s roar has a low pitch.',ex:'The whistle has a high pitch, and the big drum has a low pitch.',ur:'سُر',formal:'The pitch of a sound depends on its frequency. A higher frequency (more vibrations each second) gives a higher pitch. Frequency is measured in hertz (Hz).'});
PL.word({id:'loudness',w:'loudness',say:'LOWD-nus',room:'3.4',mean:'How loud or quiet a sound is. A shout has a big loudness. A whisper has a small one.',ex:'The loudness of the drum made Biscuit jump.',ur:'آواز کی بلندی',formal:'The loudness of a sound depends on the amplitude of the vibration. A bigger amplitude gives a louder sound. Very loud sounds can damage the ears.'});
PL.word({id:'echo',w:'echo',say:'EK-oh',room:'3.4',mean:'A sound that bounces off a hard surface and comes back, so you hear it again a moment later.',ex:'We shouted in the empty hall and heard an echo.',root:'From the Greek "ēchō", which means "a sound that comes back".',ur:'گونج',formal:'An echo is a reflection of sound. It is heard when sound waves hit a hard surface and bounce back after a delay. For a surface at distance d, the echo time is t = 2d ÷ v, so d = v × t ÷ 2, where v is about 330 m/s in air.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'se-sound',name:'Sound: vibrations that travel',world:'wave',room:'3.4',
  sum:'Sound is made by vibrations. It travels as a longitudinal wave (the particles shake forwards and backwards along the way it goes) through air, water or metal, by pushing particles together and apart, so it cannot cross empty space. It goes about 330 metres every second in air, and faster in liquids and solids. A higher frequency gives a higher pitch, and a bigger amplitude gives a louder sound. Very loud sound can hurt ears.',
  dinner:'An astronaut floats far from her ship and shouts, but nobody hears her. Why not? And what is the difference between a HIGH sound and a LOUD sound? (No air to carry the vibrations. High means faster vibrations. Loud means bigger vibrations.)',
  home:'Hold a ruler flat on a table with half of it hanging over the edge, and twang the free end. Listen to the note. Slide more ruler onto the table, so less hangs over, and twang again: the pitch gets higher. Twang harder: it gets louder, but the pitch stays the same. Touch the ruler and the sound stops.'});
NEXT.concept({id:'se-echo',name:'Echo: sound bouncing back',world:'wave',room:'3.4',
  sum:'An echo is sound that bounces off a hard surface and comes back. It arrives late because the sound went there AND back. The distance to the wall = speed of sound × time ÷ 2. For example, 330 m/s × 1 s ÷ 2 = 165 metres. It is the same idea as speed = distance ÷ time.',
  dinner:'You shout in a quiet valley and hear your echo after 2 seconds. Sound goes about 330 metres every second. How far away is the cliff? (330 × 2 = 660 metres there and back, so the cliff is 330 metres away.)',
  home:'Find a big, hard wall outdoors, at least 30 big steps away. Clap once and listen for the echo. Walk further back and clap again: the echo comes later. Then clap in a room full of curtains and cushions: no echo, because soft things soak up the sound.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'se-instant',c:'se-sound',
  kid:'Lots of people think sound arrives at the very moment it is made. But sound takes time to travel. It goes about 330 metres every second in air. That is quick, but not instant. A far firework flashes first, and its bang comes later.',
  parent:'Your child may think sound arrives instantly, so that a far-away sound is heard the very moment it is made.',
  talk:'Ask: “When we see a far-away firework, do we hear the bang at the same moment as the flash? Why not?” Sound is much slower than light.'});
NEXT.misc({id:'se-loud-high',c:'se-sound',
  kid:'Lots of people think a louder sound has a higher pitch. But pitch and loudness are different things. Pitch is how FAST the vibration is. Loudness is how BIG the vibration is. A big drum can be loud and low.',
  parent:'Your child may think that turning a sound up makes its pitch higher, mixing up loudness and pitch.',
  talk:'Ask: “Is a big drum high or low? Is it loud or quiet? Is a tiny whistle high or low?” Then try a loud low hum and a quiet high squeak.'});
NEXT.misc({id:'se-vacuum',c:'se-sound',
  kid:'Lots of people think sound can cross empty space, like sunlight does. But sound is a vibration that has to be passed on by particles of air, water or something solid. In a vacuum there is nothing to pass it on, so there is no sound.',
  parent:'Your child may think sound can travel through empty space, like light can.',
  talk:'Ask: “We can see the Sun, but can we hear it? Why not?” Talk about why astronauts need radios to speak to each other in space.'});
NEXT.misc({id:'se-one-trip',c:'se-echo',
  kid:'Lots of people forget that the echo has to go there AND come back. The echo clock times the whole trip, so the sound travelled TWICE as far as the wall. The wall is only half of that distance.',
  parent:'Your child may use the whole echo time to find the distance to the wall, forgetting to halve it because the sound goes there and back.',
  talk:'Ask: “If I walk to the shop and back in 10 minutes, how long did the walk TO the shop take?” The echo works the same way.'});
NEXT.misc({id:'se-high-loud',c:'se-sound',
  kid:'Lots of people think a high sound must be a loud sound. But a high note can be very quiet, like a tiny squeak, and a low note can be very loud, like a big drum. Pitch is how fast the vibration is. Loudness is how big it is.',
  parent:'Your child may think a high-pitched sound is the same as a loud sound.',
  talk:'Ask: “Can you whisper a high note? Can you shout a low note?” Try both at home and notice that pitch and loudness change separately.'});
NEXT.misc({id:'se-solid-slow',c:'se-sound',
  kid:'Lots of people think sound is slower in hard, heavy things like metal. It is the other way round! The particles in a solid are packed close together, so the push passes along quickly. Sound goes about 330 m/s in air, about 1500 in water and about 5000 in steel.',
  parent:'Your child may think sound travels slower in solids than in air, because solids feel heavy and hard.',
  talk:'Ask: “If I tap one end of a long metal fence and you listen at the other end, will you hear it through the fence or through the air first?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var C=330;                                   /* speed of sound in air, metres each second */
var WALLS=[66,99,132,165,198];               /* the five wall distances in the toy: echo times 0.4, 0.6, 0.8, 1.0, 1.2 s */
function tt(d){return (2*d/C).toFixed(1);}   /* echo time for a wall d metres away, as text */

/* tiny pictures of a stopwatch for the prediction buttons */
function timeIcon(txt,col){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="42" y="8" width="16" height="9" rx="3" fill="'+col+'"/><circle cx="50" cy="56" r="35" fill="#fff6dc" stroke="'+col+'" stroke-width="6"/><text x="50" y="66" font-size="27" text-anchor="middle" fill="#3a2418" font-weight="700">'+txt+'</text></svg>';
}

NEXT.episode({
  id:'sound-echo',title:'The Echo on the Platform',world:'wave',guest:'leila',room:'3.4',scene:'station',
  concepts:['se-sound','se-echo'],
  words:['vibration','pitch','loudness','echo'],

  /* 1. the story hook: picks up from the rainbow chapter. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Everyone was still cheering “We solved the rainbow!” Mr Gurgle climbed on top of the station clock, puffed out his chest and gave his proudest coo. “Hroo-oo-oo!” A moment later, the same coo came back from across the tracks. Late.'},
    {who:'sami',face:'wow',say:'Khala! Somebody is COPYING Mr Gurgle! A spy pigeon, on the far platform! It waits until he finishes, and then it copies him. How rude!'},
    {who:'gurgle',face:'worry',say:'Hroo.'},
    {who:'noor',face:'think',say:'Mr Gurgle is very upset. Nobody copies him. I looked through the binoculars (a small telescope for two eyes), and there is NO bird. There is only one huge, flat wall with no windows.'},
    {who:'zara',face:'think',holds:{zara:'stopwatch'},say:'No bird, only a wall? Then let us test the wall. Sami, one big clap at it, please. Everybody listen.'},
    {who:'narrator',say:'CLAP! A moment later, the wall clapped back, soft and late: clap. Biscuit shot onto the bench with her fur all fluffed up. Mr Gurgle did not even turn round.'},
    {who:'sami',face:'wow',say:'THE WALL CLAPPED! Khala, walls cannot clap! Walls cannot do anything! They just stand there and hold up the station!'},
    {who:'leila',face:'happy',say:'Ha! Echoes! I hear them in our stairwell when I practise. My drum always comes back a little late.'},
    {who:'zara',face:'smug',holds:{zara:'stopwatch'},say:'A copy that is always late. Very strange. My clap-stopwatch starts when it hears a clap and stops when it hears the copy. If the wall were twice as far, how late would the copy be? Guess first!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami claps at a wall <b>66 metres</b> away. The copy comes back after <b>'+tt(66)+' seconds</b>. Now the wall is moved to <b>132 metres</b>, twice as far. When does the copy come back?',
    c:'se-echo',truth:'twice',
    opts:[
      {k:'same',label:'After '+tt(66)+' s again',icon:timeIcon(tt(66),'#f29a4a')},
      {k:'bit',label:'After '+tt(99)+' s',icon:timeIcon(tt(99),'#3f87c9')},
      {k:'twice',label:'After '+tt(132)+' s',icon:timeIcon(tt(132),'#5fa84f')}
    ]
  },
  toyTip:'Press CLAP and watch the sound go to the wall and back (the toy slows the sound down so you can see it), then try other walls, pitches, loudness and the hidden wall.',

  /* 3. the toy: a rooftop, a big wall far away, and a clap whose sound you can watch. The picture is slowed down 4 times;
     the echo clock shows real seconds. Wall distances 66, 99, 132, 165, 198 m give echo times 0.4, 0.6, 0.8, 1.0, 1.2 s. */
  toy:function(api){
    var st=api.state;
    var ANIM=4,PXM=1.9,SX=64,SY=198,GY=238,WTOP=88,WW=70,STEP=33;
    var CPX=PXM*C/ANIM;                                   /* how fast the rings move on the screen (pixels each second) */
    var HID=[99,198,132,165,66];                          /* the hidden walls, one for each new mission */
    var SPC=[30,19,11],NRG=[4,6,9],LWD=[2,3.5,5.5],ALP=[.5,.75,1],HH=[24,30,36],AMP=[.7,1,1.3];
    var PN=['low','medium','high'],LN=['quiet','medium','loud'];
    var OUT='#e8743b',BACK='#2f7fc4',INK='#17395c',CREAM='rgba(255,253,246,.95)';
    ['happy','think','wow','cheer'].forEach(function(f){ART.charSprite('sami',f,'');});
    ['happy','wow'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.wi=0;st.p=2;st.l=2;st.ans=1;st.maths=false;st.mis=false;st.mn=0;st.hd=0;st.won=false;st.wonN=0;st.wonD=0;st.wrong=0;st.mt=0;st.fog=0;
    st.phase='idle';st.t=0;st.echoed=false;st.cd=WALLS[0];st.cp=2;st.cl=2;st.cm=false;st.log=[];
    st.clock=0;st.flash=0;st.cel=0;st.burst=0;st.noteT=0;

    function dist(){return st.mis?st.hd:WALLS[st.wi];}
    function hidden(){return st.mis&&!st.won;}
    function tEcho(d){return 2*d*ANIM/C;}                                   /* picture seconds until the echo is back */
    function tEnd(d,p){return tEcho(d)+(NRG[p-1]-1)*SPC[p-1]/CPX;}          /* ...and until the last ring is back */
    function reset(){st.phase='idle';st.t=0;st.echoed=false;st.flash=0;st.burst=0;}
    reset();
    api.cleanup=function(){reset();};

    function diff(k){
      var i,j,a,b;
      for(i=0;i<st.log.length;i++)for(j=i+1;j<st.log.length;j++){a=st.log[i];b=st.log[j];if(!a.mis&&!b.mis&&a.d===b.d&&a[k]!==b[k])return true;}
      return false;
    }
    function info(){
      var c=st.log[st.log.length-1]||{};
      return {d:c.d,t:c.t,p:c.p,l:c.l,mis:!!c.mis,won:st.wonN>0,wonD:st.wonD,n:st.log.length,vp:diff('p'),vl:diff('l')};
    }
    function react(c){
      var ts=c.t.toFixed(1)+' s',i,prev=null;
      if(c.mis&&!st.won)return 'The echo clock says <b>'+ts+'</b>. How far away is the hidden wall? Sound goes <b>330 m</b> every second. Try “Show the maths” if you want a hand.';
      for(i=st.log.length-2;i>=0;i--){if(!st.log[i].mis){prev=st.log[i];break;}}
      if(prev&&prev.d===c.d&&(prev.p!==c.p||prev.l!==c.l))return 'A new pitch or loudness, the same wall, and the echo still took <b>'+ts+'</b>! Pitch and loudness do not change the time.';
      if(prev&&prev.d!==c.d)return c.d+' m: <b>'+ts+'</b>. Before, '+prev.d+' m took <b>'+prev.t.toFixed(1)+' s</b>. '+(c.d>prev.d?'A further wall gives a later echo!':'A nearer wall gives a sooner echo!');
      return 'The echo came back after <b>'+ts+'</b> from a wall <b>'+c.d+' m</b> away. The picture is slowed down, but the clock shows real seconds. Now try a wall twice as far!';
    }
    /* the front of the sound has made the trip there and back */
    function arrived(){
      var d=st.cd,c={d:d,t:2*d/C,p:st.cp,l:st.cl,mis:st.cm};
      st.echoed=true;st.flash=1.4;st.log.push(c);if(st.cm&&!st.won)st.mt=c.t;
      SFX.pop();
      api.ran(info());
      api.say(react(c),'zara');
    }
    function clap(){
      st.cd=dist();st.cp=st.p;st.cl=st.l;st.cm=st.mis;
      st.phase='run';st.t=0;st.echoed=false;st.burst=.35;st.flash=0;
      SFX.pop();
    }
    function startMission(on){
      st.mis=on;reset();
      if(on){
        st.hd=HID[st.mn%HID.length];st.mn++;st.won=false;st.wrong=0;st.mt=0;st.fog=.01;
        api.say('Fog! A wall is hiding in it. Clap, read the echo clock, and work out how far away the wall is. Then pick your answer.','zara');
      }else{st.fog=0;}
    }
    function check(){
      var a=st.ans*STEP,d=st.hd,t=(2*d/C).toFixed(1);
      if(!st.mis){api.say('First switch on “Hidden wall mission”. Then clap, and work out how far the wall is.','zara');SFX.tap();return;}
      if(st.won){api.say('You already found it! Switch the mission off and on again for a new hidden wall.','zara');SFX.tap();return;}
      if(!st.mt){api.say('Clap first! The echo clock will tell you the time.','zara');SFX.tap();return;}
      if(a===d){
        st.won=true;st.wonN++;st.wonD=d;st.cel=2.2;SFX.tada();
        api.say('Yes! <b>330 × '+t+' ÷ 2 = '+d+' m</b>. You found a wall you could not even see! Switch the mission off and on for a new one.','zara');
        api.ran(info());
      }else if(a===2*d){
        st.wrong++;SFX.almost();
        api.say('Close! 330 × '+t+' = '+(2*d)+' m is how far the sound went there AND back. The wall is only half of that.','zara');
      }else{
        st.wrong++;SFX.almost();
        api.say('Not quite. Use the echo time: distance = 330 × time ÷ 2.'+(st.wrong>=3?(a<d?' The wall is further than that.':' The wall is nearer than that.'):''),'zara');
      }
    }

    api.stepper('Wall distance',1,5,1,function(v){st.wi=v-1;reset();SFX.pop();});
    api.stepper('Pitch',1,3,2,function(v){st.p=v;SFX.pop();});
    api.stepper('Loudness',1,3,2,function(v){st.l=v;if(v===3)st.noteT=3.2;SFX.pop();});
    api.button('👏 CLAP!',clap,'go big');
    api.toggle('🧮 Show the maths',function(on){st.maths=on;SFX.pop();});
    api.toggle('🌫 Hidden wall mission',function(on){startMission(on);SFX.pop();});
    api.stepper('My answer',1,12,1,function(v){st.ans=v;SFX.pop();});
    api.button('✔ Check my answer',check);
    api.onPointer({down:function(x,y){if(x<84&&y>150&&y<250)clap();}});

    api.onTick(function(dt){
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.flash>0)st.flash-=dt;
      if(st.burst>0)st.burst-=dt;
      if(st.noteT>0)st.noteT-=dt;
      if(hidden())st.fog=Math.min(1,st.fog+dt*3);else if(st.fog>0)st.fog=Math.max(0,st.fog-dt*.9);
      if(st.phase==='run'){
        st.t+=dt;
        if(!st.echoed&&st.t>=tEcho(st.cd))arrived();
        if(st.t>=tEnd(st.cd,st.cp)){st.t=tEnd(st.cd,st.cp);st.phase='done';}
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return w;
    }
    function outlined(s,cx,y,col,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign='center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,cx,y);
      ctx.fillStyle=col;ctx.fillText(s,cx,y);ctx.textAlign='left';
    }
    function ringShape(x,y,dir,h,col,lw,a){
      ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(x-dir*7,y-h);ctx.quadraticCurveTo(x+dir*10,y,x-dir*7,y+h);
      ctx.globalAlpha=a*.55;ctx.strokeStyle='#ffffff';ctx.lineWidth=lw+3;ctx.stroke();
      ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.stroke();
      ctx.globalAlpha=1;
    }
    /* where every ring of the sound is right now: out towards the wall, or back again */
    function ringList(){
      var out=[],d=st.cd,L=d*PXM,p=st.cp-1,n=NRG[p],sp=SPC[p],i,s;
      if(st.phase!=='run')return out;
      for(i=n-1;i>=0;i--){
        s=CPX*st.t-i*sp;
        if(s<0||s>2*L)continue;
        out.push(s>L?{x:SX+L-(s-L),back:true}:{x:SX+s,back:false});
      }
      return out;
    }
    function drawRings(){
      var rl=ringList(),l=st.cl-1,k,r,L=st.cd*PXM,s0=CPX*st.t-L,u,a;
      for(k=0;k<rl.length;k++){
        r=rl[k];
        ringShape(r.x,SY,r.back?-1:1,HH[l],r.back?BACK:OUT,LWD[l],ALP[l]*(r.back?.7:1));
      }
      /* a little flash where the sound hits the wall */
      if(st.phase==='run'&&s0>=0&&s0<26){
        u=s0/26;a=1-u;ctx.strokeStyle='rgba(255,210,60,'+a+')';ctx.lineWidth=4;ctx.lineCap='round';
        for(k=0;k<8;k++){
          var an=k*Math.PI/4;ctx.beginPath();ctx.moveTo(SX+L+Math.cos(an)*8,SY+Math.sin(an)*8);ctx.lineTo(SX+L+Math.cos(an)*(14+16*u),SY+Math.sin(an)*(14+16*u));ctx.stroke();
        }
      }
    }
    /* a few rows of dots for the air: they bunch up where the sound goes by */
    function drawAir(){
      var wx=SX+dist()*PXM,rl=ringList(),amp=AMP[st.cl-1]||1,x0,k,u,dx,row;
      for(x0=SX+16;x0<wx-8;x0+=8){
        dx=0;
        for(k=0;k<rl.length;k++){u=rl[k].x-x0;if(u>-24&&u<24)dx+=u*.9*amp*Math.exp(-u*u/120);}
        for(row=-1;row<=1;row++)circ(x0+dx+(row?3:0),SY+row*12,2.5,'#fff3d8','#8a5530',1);
      }
    }
    function drawWall(wx){
      var y;
      ctx.fillStyle='#e4b7a6';ctx.fillRect(wx,WTOP,WW,GY-WTOP);
      ctx.fillStyle='rgba(150,80,60,.28)';for(y=WTOP+12;y<GY;y+=12)ctx.fillRect(wx,y,WW,2);
      ctx.fillStyle='#bd6a47';ctx.fillRect(wx-4,WTOP-9,WW+8,11);
      ctx.fillStyle='#f6d9cb';ctx.fillRect(wx,WTOP,6,GY-WTOP);
    }
    function drawFog(){
      var a=st.fog,i;
      if(a<=.01)return;
      ctx.globalAlpha=a;
      ctx.fillStyle='#eef1f6';ctx.fillRect(150,84,370,186);
      for(i=0;i<7;i++)circ(150,100+i*26,28,'#eef1f6');
      for(i=0;i<7;i++)circ(180+i*56,88,30,'#eef1f6');
      for(i=0;i<7;i++)circ(180+i*56,268,24,'#eef1f6');
      txt('?',335,190,64,'#9aa7b5','center');
      ctx.globalAlpha=1;
    }
    function clockText(){
      if(st.phase==='idle')return '0.0';
      return (Math.min(st.t,tEcho(st.cd))/ANIM).toFixed(1);
    }
    function statusText(){
      if(st.won&&st.cel>0)return 'You found it!';
      if(st.phase==='idle')return hidden()?'Mission: hidden wall!':'Press CLAP!';
      if(!st.echoed)return 'The sound is travelling';
      return hidden()?'Now work it out!':'The echo is back!';
    }
    function drawMaths(){
      var hid=hidden(),t=(st.phase!=='idle'&&st.echoed)?(2*st.cd/C).toFixed(1):null,l3,w;
      panel(6,270,508,68,'rgba(255,253,246,.97)','#cfae86');
      txt('Sound goes 330 metres every second',20,293,18,'#3a2418','left');
      txt('distance = 330 × time ÷ 2',20,315,20,INK,'left');
      ctx.font='800 20px Quicksand, sans-serif';w=ctx.measureText('distance = 330 × time ÷ 2').width;
      txt('(there AND back)',20+w+12,315,17,'#b04a2f','left');
      if(t===null)l3='Clap to get the echo time!';
      else l3='330 × '+t+' ÷ 2 = '+(hid?'?':st.cd+' metres');
      txt(l3,20,335,18,'#2e6b2e','left');
    }
    function drawHud(){
      var hid=hidden(),w,x,i,list,seen={},e;
      /* top rows: the wall, the echo clock, what is happening, and a note about the slow motion */
      chip('Wall: '+(hid?'? m':dist()+' m'),84,30,'left',CREAM,INK,20);
      chip('⏱ Echo: '+clockText()+' s',514,30,'right',st.echoed?'#e3f4d8':CREAM,st.echoed?'#2e6b2e':INK,20);
      chip(statusText(),84,64,'left',CREAM,INK,18);
      chip('Slowed down 4×',514,64,'right','rgba(255,236,196,.95)','#7a4a12',17);
      if(st.maths){drawMaths();return;}
      /* bottom rows: how the clap is set, and then the echo times so far, the answer, or a safety note */
      x=6;
      w=chip('Pitch: '+PN[st.p-1],x,296,'left','#ffe3c9','#7a3a10',18);x+=w+8;
      chip('Loudness: '+LN[st.l-1],x,296,'left','#d9ecfb','#17539a',18);
      if(st.noteT>0){chip('Loud is only for the toy. Never shout near ears!',6,330,'left','#fff0c2','#7a4a12',17);return;}
      if(hid){chip('My answer: '+(st.ans*STEP)+' m',6,330,'left','#fff0c2','#7a4a12',20);return;}
      list=[];
      for(i=st.log.length-1;i>=0&&list.length<4;i--){e=st.log[i];if(e.mis||seen[e.d])continue;seen[e.d]=1;list.push(e);}
      list.sort(function(a,b){return a.d-b.d;});
      if(!list.length){chip('Clap, then try a wall that is further away',6,330,'left',CREAM,INK,17);return;}
      x=6;
      for(i=0;i<list.length;i++){w=chip(list[i].d+' m: '+list[i].t.toFixed(1)+' s',x,330,'left',CREAM,INK,17);x+=w+6;}
    }
    function drawRuler(){
      var wx=SX+dist()*PXM,mid=(SX+wx)/2;
      if(hidden()&&st.fog>.3)return;
      if(st.maths){
        var Lw=wx-SX;
        arrow(SX+4,246,wx-4,246,OUT,4);arrow(wx-4,260,SX+4,260,BACK,4);
        outlined('there',SX+Lw*.3,252,'#b04a10',17);outlined('back',SX+Lw*.7,266,'#17539a',17);
      }else{
        line2(SX,250,wx,250,'#fff6e8',3);line2(SX,243,SX,257,'#fff6e8',3);line2(wx,243,wx,257,'#fff6e8',3);
        chip(dist()+' m',mid,256,'center',CREAM,INK,17);
      }
    }

    api.onDraw(function(){
      var i,g,s,bob,wx=SX+dist()*PXM,face;
      /* sky and a soft skyline */
      g=ctx.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#8fd0f5');g.addColorStop(1,'#ffe7c2');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,GY);
      ctx.fillStyle='rgba(212,160,144,.45)';
      [[100,176,34],[134,160,26],[164,186,40],[212,168,30],[270,190,38],[320,172,28],[354,188,44],[412,164,34]].forEach(function(b){ctx.fillRect(b[0],b[1],b[2],GY-b[1]);});
      cloud(180,132,.9);cloud(316,118,.7);cloud(430,142,.8);
      /* the station platform, with its yellow safety line */
      ctx.fillStyle='#a9b0b6';ctx.fillRect(0,GY,520,340-GY);
      ctx.fillStyle='#f2c230';ctx.fillRect(0,GY,520,5);
      ctx.strokeStyle='#959ca3';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,GY+5);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* the big hard wall of the next building */
      drawWall(wx);
      /* the platform sign, with Mr Gurgle on top (behind Sami) */
      ctx.fillStyle='#6b7480';ctx.fillRect(12,134,5,GY-134);ctx.fillRect(56,134,5,GY-134);
      ctx.fillStyle='#2c5aa0';rr2(6,98,62,38,6);ctx.fill();
      ctx.fillStyle='#fff';rr2(14,112,46,8,3);ctx.fill();
      /* the sound, and the air it moves */
      drawRings();
      drawAir();
      drawFog();
      /* Sami and Mr Gurgle */
      bob=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      face=st.won&&st.cel>0?'cheer':(st.phase==='run'?(st.echoed?'wow':'think'):'happy');
      s=spr('sami',face);if(s)ctx.drawImage(s,16,GY-80-bob,48,80);
      s=spr('gurgle',st.flash>0?'wow':'happy');if(s)ctx.drawImage(s,14,55,44,44);
      if(st.burst>0){
        var k,an,len=8+7*st.cl*(1+st.burst*2);
        ctx.strokeStyle='rgba(255,210,60,'+clamp(st.burst/.35,0,1)+')';ctx.lineWidth=3+st.cl;ctx.lineCap='round';
        for(k=0;k<7;k++){an=-1.1+k*.37;ctx.beginPath();ctx.moveTo(SX+4+Math.cos(an)*6,SY+Math.sin(an)*6);ctx.lineTo(SX+4+Math.cos(an)*len,SY+Math.sin(an)*len);ctx.stroke();}
      }
      if(st.flash>0)txt('Echo!',76,150-Math.abs(Math.sin(st.flash*8))*5,24,BACK,'left');
      drawRuler();
      drawHud();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'stopwatch'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='twice'?'You guessed <b>'+tt(132)+' s</b>, and you were right!':(p==='bit'?'You guessed <b>'+tt(99)+' s</b>. A good thought, but not this time!':'You guessed <b>'+tt(66)+' s again</b>. Not this time!');
      var tail=(L.d&&!L.mis)?' Your last clap: wall '+L.d+' m, echo after '+L.t.toFixed(1)+' s.':'';
      return head+' In the toy, a wall 66 m away gave an echo after <b>'+tt(66)+' s</b>. A wall 132 m away gave <b>'+tt(132)+' s</b>. Twice as far, twice as long.'+tail;}},
    {who:'noor',face:'think',say:'But HOW can a wall copy a clap? Walls have no hands! And the copy of Mr Gurgle sounded just like him, only softer.'},
    {who:'zara',face:'cheer',say:'It is not copying! The sound hit the big hard wall and BOUNCED back. A sound that bounces back is an {{echo}}. It is a {{reflection}}, like the spanner’s light bouncing off the mirror. Mr Gurgle heard himself!'},
    {who:'zara',face:'smug',holds:{zara:'stopwatch'},say:'So why is the echo late? Sound is quick, but not instant. In air it goes about <b>330 metres every second</b>. That is its {{speed}}. Remember: speed = {{distance}} ÷ {{time}}, like Sami’s rickshaw race!'},
    {who:'zara',face:'cheer',holds:{zara:'stopwatch'},say:function(E){
      var L=E.last||{};
      var won=(L.won&&L.wonD)?' You used it to find a hidden wall at '+L.wonD+' m!':'';
      return 'The echo goes to the wall AND back. A wall 165 m away: 165 m there plus 165 m back is 330 m, which takes exactly 1 second. So <b>distance = 330 × time ÷ 2</b>. Always halve!'+won;}},
    {who:'zara',face:'think',say:'Every sound starts with a {{vibration}}, a fast shake back and forth. More shakes each second (a higher {{frequency}}) make a higher {{pitch}}. Bigger shakes (a bigger {{amplitude}}) make a {{loudness|louder}} sound.'},
    {who:'leila',face:'think',say:'That is why a short flute pipe sounds high and a big drum sounds low. Fast shakes make high notes. Slow shakes make low ones.'},
    {who:'zara',face:'smug',say:function(E){
      var L=E.last||{};
      var seen=(L.vp||L.vl)?'You saw it: a higher pitch squeezed the rings closer. A louder clap made them thicker. The echo time stayed the same.':'In the toy, a higher pitch squeezes the rings closer and a louder clap makes them thicker, but the echo time stays the same.';
      return seen+' Sound goes 330 m every second, high or low, loud or quiet. Very loud sound can hurt ears: never shout near anyone.';}},
    {who:'zara',face:'think',say:'Sound is a {{wave}} that pushes {{particle|particles}} together and apart. Water and metal carry it too, and faster than air. In empty space (a vacuum) there are no particles, so there is no sound. People hear about 20 to 20 000 {{hertz}}.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why can sound not travel through empty space? Light can!',a:'Sound is a vibration that must be passed on by particles. Each particle of air pushes the next one, a bit like friends passing a bucket along a line. The particles shake forwards and backwards along the way the sound goes. Scientists call this a longitudinal wave. In a vacuum, an empty space with no air, there are no particles, so the push has nothing to pass on. Light does not need particles, so we can see the Sun but never hear it.'},
    {q:'Why is sound faster in water and in metal than in air?',a:'The particles in a liquid or a solid are packed much closer together than in air. So each one passes the push to its neighbour sooner. Sound goes about 330 metres each second in air, about 1500 in water and about 5000 in steel. If a friend taps a long metal pipe, you hear it through the metal first, and through the air a moment later.'},
    {q:'Why does my voice echo in an empty hall, but not in a room with sofas and curtains?',a:'Hard, smooth things like walls and tiles bounce sound back, which is {{reflection}}. Soft, bumpy things like curtains, sofas and clothes {{absorb}} (soak up) most of the sound, so very little comes back. An empty hall is full of echoes. A cosy bedroom is not.'},
    {q:'The loud clap and the quiet clap came back at the same time. Why does LOUD not mean FAST?',a:'Loudness is how big the vibration is, which tells how much energy the sound carries. It does not tell how fast the sound travels. In air, sound moves at the same speed whether it is loud or quiet, high or low. A shout and a whisper reach the wall together.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'order',c:'se-echo',uses:['echo'],q:'Sami claps at the big wall. Put the echo’s trip in order, from the clap to the echo.',
      items:['Sami claps and the air shakes','The sound travels to the wall','The wall bounces the sound back','The sound travels back to Sami','Sami hears the echo'],
      why:'The clap starts a sound that travels to the wall. The hard wall reflects it, so it comes back. The echo is late because the sound went there AND back.'},
    {type:'fill',c:'se-echo',uses:['echo'],q:'A sound that bounces off a hard wall and comes back to you is called the ___.',
      bank:['vibration','echo','pitch'],a:'echo',
      why:'An echo is sound that has bounced off a hard surface. A vibration is the shaking that makes a sound, and pitch tells how high or low a sound is.'},
    {type:'teach',c:'se-sound',uses:['pitch'],q:'(Biscuit asks: “Mrrow? A tiny whistle goes eeee. A big drum goes boom. Why does the whistle sound HIGHER?”) What do you teach her?',
      opts:[{t:'It is louder than the drum, and loud means high',m:'se-loud-high'},'It vibrates faster: more shakes every second',{t:'Its sound moves through the air faster'}],a:1,
      why:'A higher pitch means a faster vibration, with more shakes each second. A whistle shakes the air much faster than a big drum does. Loudness is a different thing: it is about how BIG the shake is.'},
    {c:'se-sound',uses:['loudness'],q:'Sami turns the radio volume UP. The same song plays, only louder. What changed about the vibrations?',
      opts:[{t:'The sound now moves faster across the room'},{t:'They got faster, so the song sounds higher',m:'se-loud-high'},'The vibrations got bigger, but not faster'],a:2,
      why:'A louder sound has bigger vibrations (a bigger amplitude). The pitch stays the same, because the vibrations are not faster. And the sound still moves at the same speed.'},
    {type:'num',hard:true,c:'se-echo',uses:['echo'],q:'Zara’s clap-stopwatch shows an echo after 0.6 seconds. Sound goes 330 metres every second. How far away is the wall?',
      a:99,unit:'metres',min:0,max:396,step:33,wrong:{'198':'se-one-trip'},
      why:'330 × 0.6 = 198 metres. That is the trip there AND back. The wall is only half as far: 99 metres.'},
    {c:'se-sound',uses:['vibration'],q:'Zara rings a bell inside a glass jar. Then a pump slowly sucks all the air out of the jar. What happens to the sound we hear?',
      opts:['It fades away until we hear almost nothing',{t:'It stays the same, because the bell still shakes',m:'se-vacuum'},{t:'It gets louder, with less air in the way'}],a:0,
      why:'Sound is passed on by particles. With the air pumped out, almost nothing is left to carry the bell’s shaking to our ears. So we hear less and less. In a vacuum, sound cannot travel.'}
  ],

  more:[
    {type:'num',c:'se-sound',q:'Sound goes about 330 metres every second in air. A whistle blows 990 metres away. After how many seconds do you hear it?',
      a:3,unit:'seconds',min:0,max:20,step:1,
      why:'Sound takes time to travel. 990 ÷ 330 = 3 seconds. It only goes one way here, so there is no halving.'},
    {c:'se-sound',q:'A tiny bell makes a very quiet, very high “ting”. What are its vibrations like?',
      opts:[{t:'Fast shakes that must also be big ones',m:'se-high-loud'},'Fast shakes, but only small ones',{t:'Slow shakes, as quiet always means low',m:'se-loud-high'}],a:1,
      why:'High pitch means fast shakes. Quiet means small shakes. Pitch and loudness are two different things.'},
    {type:'num',c:'se-echo',q:'Sami shouts at a cliff and hears the echo 4 seconds later. Sound goes 330 metres every second. How far away is the cliff?',
      a:660,unit:'metres',min:0,max:2640,step:33,wrong:{'1320':'se-one-trip'},
      why:'The sound goes 330 × 4 = 1320 metres, there AND back. The cliff is half of that: 660 metres.'},
    {c:'se-echo',q:'Noor stands 165 metres from a big wall and claps. Sound goes 330 metres every second. When does the echo reach her?',
      opts:[{t:'After half a second',m:'se-one-trip'},'After 2 whole seconds','After 1 second'],a:2,
      why:'The sound goes there AND back: 165 + 165 = 330 metres. At 330 metres each second, that takes 1 second.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'se-sound',q:'Sami taps one end of a long metal pipe. Noor presses her ear to the other end. The tap reaches her through the metal and through the air. Which arrives first?',
      opts:[{t:'The sound that goes through the air',m:'se-solid-slow'},{t:'Both arrive at exactly the same moment'},'The sound that goes through the metal'],a:2,
      why:'Sound travels faster in solids than in air, because the particles are packed closer and pass the push on sooner. It is about 5000 m/s in steel, but only 330 m/s in air.'},
    {c:'se-sound',q:'A firework bursts far away. You see the flash first, then hear the bang a few seconds later. Why?',
      opts:['Sound takes time to travel, and light is much faster',{t:'Sound is instant, so the bang is made after the flash',m:'se-instant'},{t:'Your eyes work faster than your ears, that is all'}],a:0,
      why:'The flash and the bang happen together. Light is extremely fast, so it reaches us almost at once. Sound takes time to travel: about 330 metres every second.'},
    {type:'num',hard:true,c:'se-echo',uses:['echo'],q:'A girl shouts across a quiet valley and hears her echo after 1.6 seconds. Sound goes 330 metres every second. How far away is the cliff?',
      a:264,unit:'metres',min:0,max:660,step:33,wrong:{'528':'se-one-trip'},
      why:'330 × 1.6 = 528 metres. That is how far the sound went there AND back. The cliff is half of that: 264 metres.'},
    {c:'se-sound',uses:['loudness'],q:'Which kind of sound is most likely to hurt your ears?',
      opts:[{t:'Any high sound, because high sounds are loud',m:'se-high-loud'},'A very loud sound, whether it is high or low',{t:'Only a very low sound, like a rumble of thunder'}],a:1,
      why:'Very loud sounds have big vibrations, and they can hurt ears whether the pitch is high or low. A high note can be quiet. So never shout or blow a whistle close to anyone’s ear.'}
  ],

  gadget:{id:'bell',name:'Little Brass Bell',line:'Back home, Khala Zara hangs a little brass bell by the door. “Ring it, then touch the rim. Feel the tickle? That is the vibration. Hold it still and the sound stops. And Sami, no ringing at midnight.”'},

  /* the end of the serial, and a cliffhanger: leads into a future world, Sparks and Magnets */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Case closed! A rainbow from a glass of water, invisible rays beyond red, and an echo from a wall. Mr Gurgle has even made a friend: he coos at the wall, and it coos back. Chai for the people, and a fish treat for Biscuit!'},
      {who:'narrator',scene:'roof',say:'That evening, back home, Biscuit rubbed against Zara’s woolly shawl. CRACKLE! Tiny sparks flickered in her fur. Then Zara walked past Mr Gurgle. All his feathers stood straight up, as if somebody had blown him up like a balloon.'},
      {who:'gurgle',face:'wow',say:'Hroo!'},
      {who:'sami',face:'wow',say:'Khala! Why is Biscuit CRACKLING? And why are Mr Gurgle’s feathers reaching out for your shawl, as if they want to hold hands?'}
    ],
    teaser:'Why is Biscuit crackling?',
    to:'elec-static'
  }
});
})();
