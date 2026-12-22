/* Physics Lab: World 6 "Space", chapter 1 of 7, "The Spinning Roof" (rotation, axis, day and night, sunrise and sunset, shadows).
   The start of the serial "The Case of the Wandering Light" (already named in the engine, so no `serial` field). World 6 "Space", room 6.1.
   Story first, then the toy, then the words. It continues from the last beats of ep-atom-safety.js (Noor asks at sunset whether the Sun shines
   because of nuclei) and ends with the bright, steady, silvery light that appears low in the west. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'rotation',w:'rotation',say:'roh-TAY-shun',room:'6.1',mean:'One whole turn of something round its own middle line. The Earth makes one rotation every 24 hours.',ex:'One rotation of the Earth gives us one day and one night.',root:'From the Latin “rota”, which means a wheel. A wheel turns round and round, and so does anything that rotates.',ur:'گردش (اپنے ہی گرد ایک پورا چکر)',formal:'Rotation is the turning of an object about an axis that passes through it. The Earth rotates once about its axis every 24 hours, from west to east. This gives us day and night, and it makes the Sun, the Moon and the stars seem to move across the sky from east to west. Rotation is different from orbiting, which is travelling round another object (the Earth orbits the Sun once a year).'});
PL.word({id:'axis',w:'axis',say:'AK-sis',room:'6.1',mean:'The invisible straight line through the middle of something, which it turns around. The Earth’s axis goes through the North Pole and the South Pole.',ex:'A spinning top turns round its axis.',root:'From the Latin “axis”, which means the rod that a wheel turns on.',ur:'محور (گھومنے کی خیالی لکیر)',formal:'An axis is the line about which an object rotates. The Earth’s axis passes through its centre and through the North Pole and the South Pole. It is tilted by 23.5 degrees compared with the flat plane of the Earth’s path round the Sun, and this tilt is what causes the seasons.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'sd-spin',name:'Rotation: the Earth turns once every 24 hours',world:'space',room:'6.1',
  sum:'The Earth turns round once every 24 hours, on an invisible line through the North and South Poles called its axis. One whole turn is one rotation. The half of the Earth facing the Sun has day, and the half facing away has night, so every place gets one day and one night as the Earth turns. The Earth spins from west to east. In the toy, the roof had light from 6 am to 6 pm (12 hours) and dark for the other 12 hours, like a day in March or September. Real days change length through the year.',
  dinner:'It is noon where we live, and the roof faces the Sun. What time is it on the opposite side of the Earth, and is it day or night there? (Midnight, and night. The Earth has to turn half a turn to bring us there, and half a turn takes 12 hours.)',
  home:'In a dark room, with a grown-up, shine a torch (the Sun) at an orange (the Earth). Stick a small paper flag on the orange for your roof. Keep the torch still and slowly turn the orange. The flag goes from the light into the dark and back again, just like our roof in one day. Never use the real Sun for this.'});
NEXT.concept({id:'sd-shadow',name:'The Sun only seems to move: sunrise, sunset and shadows',world:'space',room:'6.1',
  sum:'The Sun does not go round the Earth. It seems to rise in the east, cross the sky and set in the west because the Earth spins from west to east under it, like trees that seem to run backwards past a bus window. The Sun looks highest at noon, so shadows are shortest then. At sunrise and sunset it looks low, so shadows are long. The Moon and the stars seem to wheel across the sky for the same reason. A Sun that went round the Earth once a day would have to travel about 940 million km in 24 hours, about 11 000 km every second.',
  dinner:'Why is your shadow long in the late afternoon and short at midday? (At midday the Sun is high in the sky, so the shadow is short. In the late afternoon the Sun is low, so the shadow stretches out long. The Sun is not closer or bigger at midday: its HEIGHT in the sky changes, because the Earth keeps turning.)',
  home:'On a sunny day, with a grown-up, stand a stick in the ground. Every hour, put a small stone where the tip of its shadow lands. The stones make a curve. The shadow is shortest at midday, longest early and late, and always points away from the Sun. Never look straight at the Sun.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'sd-orbit-day',c:'sd-spin',
  kid:'Lots of people think day and night happen because the Earth goes round the Sun once a day. But going round the Sun takes a whole YEAR. Day and night come from the Earth turning on its own axis once every 24 hours.',
  parent:'Your child may mix up the Earth turning on its axis (one day) with the Earth travelling round the Sun (one year).',
  talk:'Ask: “If the Earth only went round the Sun once a year and never turned, how long would daytime last on one side?” (About half a year! So something must be turning every 24 hours.)'});
NEXT.misc({id:'sd-moon-covers',c:'sd-spin',
  kid:'Lots of people think night comes when the Moon covers the Sun, or when clouds hide it. But the Sun is always shining. Night is just the half of the Earth that is turned away from it. We often see the Moon in the daytime sky too.',
  parent:'Your child may think night happens because the Moon (or a cloud) blocks the Sun.',
  talk:'Ask: “Have you ever seen the Moon in the sky in the daytime? If the Moon made night by covering the Sun, could that happen?”'});
NEXT.misc({id:'sd-sun-goes-round',c:'sd-shadow',
  kid:'Lots of people think the Sun really travels round the Earth. It looks that way from the roof. But the Earth is turning, and that makes the Sun SEEM to move, like trees seem to run past a bus window. To go round us every day, the Sun would have to race about 11 000 km every second.',
  parent:'Your child may think the Sun goes round the Earth, because that is what we see. Even adults say “the Sun rises”.',
  talk:'Ask: “In a moving bus, which looks like it is moving: you or the trees? How could the Sun seem to move when it is really us who are moving?”'});
NEXT.misc({id:'sd-wrong-way',c:'sd-shadow',
  kid:'Lots of people think the Earth must spin from east to west, because that is the way the Sun seems to go. But it is the other way round. The Earth spins from west to east, so the Sun seems to go from east to west. Trees seem to go backwards when your bus goes forwards, too.',
  parent:'Your child may think the Earth turns the same way as the Sun appears to move across the sky. It is the opposite way.',
  talk:'Ask: “From a bus window, when the bus goes forward, which way do the trees seem to go? So if the Sun seems to go east to west, which way are we turning?”'});
NEXT.misc({id:'sd-feel-spin',c:'sd-spin',
  kid:'Lots of people think we would feel it if the Earth were spinning. But we only feel bumps, and speeding up and slowing down. The Earth, the air and you all turn together, smoothly and steadily. And one turn takes a whole day. In a smooth plane you do not feel the speed either.',
  parent:'Your child may think that because we cannot feel the Earth moving, it cannot be moving.',
  talk:'Ask: “When a train glides along smoothly, how do you know it is moving? What do you feel when it speeds up or brakes?”'});
NEXT.misc({id:'sd-fling-off',c:'sd-spin',
  kid:'Lots of people think a spinning Earth would throw us off into space. But gravity, the pull of the Earth on everything near it, holds us down. And the Earth turns very slowly: just one turn a day. Only a FAST spin flings things off, like a playground roundabout going very fast.',
  parent:'Your child may worry that spinning would throw people and things off the Earth.',
  talk:'Ask: “Why do you slide off a playground roundabout when it spins fast, but not when it turns slowly? Does the Earth turn fast or slowly?”'});
NEXT.misc({id:'sd-closer',c:'sd-shadow',
  kid:'Lots of people think shadows are short at noon because the Sun is closer then. But the Sun is about the same distance away all day (150 million km). At noon it is HIGH in the sky, and a high Sun makes a short shadow.',
  parent:'Your child may think the Sun is nearer at midday, which is why the shadow is short and the day is hottest.',
  talk:'Ask: “Hold a torch high above a pencil, then low down at its side. When is the shadow longer? Did the torch need to come closer?”'});
NEXT.misc({id:'sd-noon-long',c:'sd-shadow',
  kid:'Lots of people think shadows are longest at noon, because the Sun is strongest then. But noon shadows are the SHORTEST of the day. Shadows are longest at sunrise and sunset, when the Sun is low.',
  parent:'Your child may think the strong midday Sun casts the longest shadow.',
  talk:'Ask: “When is your shadow longest: in the morning, at noon or in the evening? Look at it on the way home from school.”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy: the Earth seen from far above the North Pole (not to scale), the Sun at the left, and "Sami's roof" at 30 degrees north (about a third of
   the way from the equator to the pole). The picture turns once in 24 hours: one hour is 15 degrees. A spin is played in 8 seconds (3 hours a second).
   Sunrise is at 6 am and sunset at 6 pm (12 hours of light and 12 of dark: a day like one in March or September). The roof view faces south:
   east is on the left, west on the right. The pole's shadow, as a multiple of the pole's height: noon 0.6, 9 am and 3 pm 1.3, and very long at
   sunrise and sunset (the toy draws it at a fixed longest length; it lies on the ground pointing away from the Sun). Stars wheel across the south sky at night.
   The "Sun goes round instead" mode gives the SAME roof view, but the Sun must travel 2 x 3.14 x 150 million km, about 940 million km, in 24 hours:
   940 million km / 86 400 s is about 11 000 km every second.
   TOY SIMPLIFICATIONS (said in the story): sizes and distances are not to scale; the day is a March or September day; the stars turn once in 24
   hours (really about 4 minutes less: said in a why entry); the Earth is drawn upright with no tilt (the tilt comes in the next chapter). */

/* tiny pictures for the prediction buttons */
function predIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',lamp='fill="#ffd23a" stroke="#ff9a3c" stroke-width="3"',globe='fill="#3b86c9" stroke="#17395c" stroke-width="3"',lbl,tx;
  if(kind==='spin'){
    s+='<circle cx="15" cy="40" r="11" '+lamp+'/><circle cx="62" cy="40" r="25" '+globe+'/><path d="M50 30 Q62 22 74 31 Q70 43 58 46 Q49 42 50 30Z" fill="#6bb35a"/><path d="M62 8 L62 72" stroke="#17395c" stroke-width="3" stroke-linecap="round"/><path d="M40 14 Q62 -2 84 14" fill="none" stroke="#e2574c" stroke-width="4" stroke-linecap="round"/><path d="M84 14 L76 14 M84 14 L82 22" stroke="#e2574c" stroke-width="4" stroke-linecap="round"/>';
    lbl='spin it';tx='#2e6b2e';
  }else if(kind==='orbit'){
    s+='<circle cx="50" cy="40" r="11" '+lamp+'/><circle cx="50" cy="40" r="31" fill="none" stroke="#7a4a12" stroke-width="3" stroke-dasharray="6 5"/><circle cx="81" cy="40" r="9" '+globe+'/><path d="M81 40 L81 52 M81 52 L75 47 M81 52 L87 47" stroke="#7a4a12" stroke-width="3" stroke-linecap="round" fill="none"/>';
    lbl='go round';tx='#a02a1c';
  }else{
    s+='<circle cx="15" cy="40" r="12" '+lamp+'/><circle cx="42" cy="40" r="11" fill="#b9bfd0" stroke="#6b7488" stroke-width="3"/><circle cx="76" cy="40" r="17" '+globe+'/><path d="M72 28 Q80 26 86 32 Q82 40 74 40Z" fill="#6bb35a"/>';
    lbl='cover it';tx='#7a4a12';
  }
  return s+'<rect x="10" y="78" width="80" height="20" rx="10" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="93" text-anchor="middle" font-size="15" font-weight="800" fill="'+tx+'" font-family="Quicksand, sans-serif">'+lbl+'</text></svg>';
}

NEXT.episode({
  id:'space-day',title:'The Spinning Roof',world:'space',room:'6.1',sky:'dusk',
  concepts:['sd-spin','sd-shadow'],
  words:['rotation','axis'],

  /* 1. the story hook: continues straight from Noor's question about the Sun and nuclei. A problem, not a lecture */
  hook:[
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Good question, Noor, but one thing at a time. First: why is it sunset at all? Does the Sun move? (The nuclei are coming, I promise. The Sun has waited billions of years. It can wait ten minutes.)'},
    {who:'sami',face:'wow',say:'The Sun moves, Khala! Everybody knows that! It climbs up in the morning, walks across the sky all day, and goes to bed behind the water tank. Look, there it goes now!'},
    {who:'zara',face:'worry',say:'Sami, look away! Never look straight at the Sun, not even at sunset. Not through sunglasses, binoculars (two small telescopes), a telescope or a camera either. We will watch shadows and the sky around it.'},
    {who:'narrator',say:'Biscuit sat on the charpai and looked wise. Her shadow lay across the whole roof, as thin and long as a cat made of spaghetti. At lunchtime it had been a tiny puddle under her paws.'},
    {who:'noor',face:'smug',say:'I read that it is the EARTH that moves, and the Sun does not go round us. But the roof feels perfectly still to me. I never feel dizzy. (Except after Sami’s rickshaw races.)'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So we have two ideas. One: the Sun goes round us. Two: we turn, and the Sun stays in one place. Both can give day and night! I have my little globe, a lamp for the Sun, and a tiny roof to stick on it. Let us test them.'},
    {who:'narrator',say:'Mr Gurgle waddled over and pecked the globe. “Hroo.” (Translation: “I do not care who moves. I only care that dinner arrives on time.”) Biscuit pushed him off with one paw.'},
    {who:'sami',face:'think',say:'Khala, the lamp stays still on the table. So how can night come to my roof? Does something cover the lamp? Does the globe go round it? Or what?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s lamp (the Sun) stays still. Her globe has a tiny roof stuck on it. Every day the roof must go from daytime into night, and back. What should the globe do?',
    c:'sd-spin',truth:'spin',
    opts:[
      {k:'spin',label:'Spin on the spot, once a day',icon:predIcon('spin')},
      {k:'orbit',label:'Go once round the lamp, every day',icon:predIcon('orbit'),m:'sd-orbit-day'},
      {k:'moon',label:'Let the Moon cover the lamp, every day',icon:predIcon('moon'),m:'sd-moon-covers'}
    ]
  },
  toyTip:'Press SPIN ONE DAY and watch the roof and the sky. Use the time steps, or drag the Earth with your finger. Then try “The Sun goes round instead” and “Show the idea”.',

  /* 3. the toy: the Earth from above, and the roof view. See the numbers above.
     The left picture is a model of the Earth seen from high above the North Pole (it turns counter-clockwise, which is west to east). The right picture
     is what Sami sees from the roof, looking south. Both come from the same clock, so they always agree.
     api.ran() fires once one whole spin (24 hours of toy time) has been played. */
  toy:function(api){
    var st=api.state;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',MUTE='#46647f',BROWN='#7a4a12',SPACE='#101a38',GOLD='#ffd23a',PALE='#d6e4ff';
    var DEG=Math.PI/180,LAT=30*DEG,SL=Math.sin(LAT),CL=Math.cos(LAT);
    var LX=6,LY=38,LW=316,LH=224,CX=164,CY=152,ER=52,DS=92,SR=15;
    var RX=330,RY=38,RW=184,RH=224,HOR=188,DCX=RX+RW/2,W2=68,HH=106,PBX=DCX,PBY=214,POLE=40,LMAX=82;
    var RUN=8,RATE=24/RUN;
    var EURASIA=[[-9,37],[-9,43],[-2,47],[3,51],[9,57],[8,63],[20,70],[40,68],[70,73],[100,77],[140,72],[170,69],[178,64],[160,58],[142,53],[135,43],[127,36],[122,30],[120,22],[108,12],[100,8],[95,16],[88,22],[80,12],[77,8],[72,19],[67,24],[58,25],[52,28],[55,24],[52,16],[43,13],[39,21],[34,31],[36,36],[27,37],[20,40],[15,44],[8,44],[0,38],[-5,36]];
    var AFRICA=[[-17,15],[-17,21],[-10,30],[-6,36],[10,37],[22,32],[32,31],[35,24],[38,18],[43,12],[51,12],[42,2],[40,0],[10,0],[9,4],[-8,4],[-14,10]];
    var NAMER=[[-168,66],[-156,71],[-125,70],[-95,72],[-80,63],[-65,60],[-56,52],[-66,45],[-75,38],[-81,31],[-80,25],[-90,29],[-97,26],[-97,19],[-88,16],[-83,10],[-79,8],[-87,13],[-105,20],[-110,24],[-117,32],[-124,40],[-125,49],[-135,58],[-150,60],[-165,63]];
    var SKYLINE=[[0,18,7],[18,14,10],[32,14,6],[46,18,24],[64,16,32],[80,22,18],[102,18,28],[120,22,34],[142,12,12],[154,14,7],[168,16,9]];
    var STARS=[];                                                  /* [declination, hour-angle offset] in degrees: a field of stars that wheel across the south sky */
    var LSTARS=[],seed=7,k,sa,sb;
    for(k=0;k<26;k++){seed=(seed*9301+49297)%233280;sa=seed/233280;seed=(seed*9301+49297)%233280;sb=seed/233280;LSTARS.push([LX+8+sa*(LW-16),LY+8+sb*(LH-16)]);}
    seed=11;for(k=0;k<46;k++){seed=(seed*9301+49297)%233280;sa=seed/233280;seed=(seed*9301+49297)%233280;sb=seed/233280;STARS.push([-40+sa*68,sb*360]);}

    function rel(t){return (t-12)*Math.PI/12;}                       /* the roof's angle minus the Sun's angle, counter-clockwise */
    function wrapAng(a){while(a>Math.PI)a-=2*Math.PI;while(a<=-Math.PI)a+=2*Math.PI;return a;}
    st.t=18;st.t0=18;st.mode=0;st.m0=Math.PI+rel(18);st.show=false;st.ph='idle';st.e=0;st.clock=0;st.cel=0;st.runs=0;st.drag=false;
    function aS(){return st.mode?st.m0-rel(st.t):Math.PI;}           /* direction from the Earth to the Sun (math angle, counter-clockwise) */
    function aM(){return st.mode?st.m0:Math.PI+rel(st.t);}           /* direction from the Earth's middle to the roof */
    function sunVec(t){var H=rel(t);return {E:-Math.sin(H),N:-Math.cos(H)*SL,U:Math.cos(H)*CL};}   /* east, north, up parts of the Sun's direction */
    function sunUp(t){return sunVec(t).U>=-.0005;}
    api.cleanup=function(){st.ph='idle';st.drag=false;};

    /* ---------- colour helpers ---------- */
    function hx(h){var n=parseInt(h.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255];}
    function mx(a,b,t){t=clamp(t,0,1);return [a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t,a[2]*(1-t)+b[2]*t];}
    function rgb(a){return 'rgb('+Math.round(a[0])+','+Math.round(a[1])+','+Math.round(a[2])+')';}

    /* ---------- what the controls do ---------- */
    function halt(){st.ph='idle';st.e=0;st.done=false;}
    function setT(t){st.t=((t%24)+24)%24;}
    function go(){st.t0=st.t;st.e=0;st.ph='run';st.done=false;SFX.swish();}
    function finish(){
      var msg;
      st.e=24;st.t=st.t0;st.ph='done';st.done=true;st.runs++;st.cel=1.4;SFX.ok();
      if(st.mode)msg='Look: the roof view is the SAME! But now the Sun had to race <b>940 million km</b> round the Earth in 24 hours: about <b>11 000 km every second</b>. And so would every star.';
      else msg='One whole spin took <b>24 hours</b>, and the Sun stayed put. Our roof went from the light, through the dark, and back to the light: <b>12 hours of day and 12 of night</b> in the toy.';
      api.say(msg,'zara');
      api.ran({mode:st.mode,runs:st.runs});
    }
    function pointT(x,y){
      var dx=x-CX,dy=CY-y,ang,r;
      if(Math.hypot(dx,dy)<10)return;
      ang=Math.atan2(dy,dx);
      r=st.mode?wrapAng(st.m0-ang):wrapAng(ang-Math.PI);
      setT(12+r*12/Math.PI);
    }
    api.stepper('Time of day (3 hours a step)',1,8,7,function(v){halt();setT((v-1)*3);SFX.pop();});
    api.button('▶ SPIN ONE DAY',go,'go big');
    api.toggle('💡 Show the idea',function(on){st.show=on;SFX.pop();});
    api.toggle('☀ The Sun goes round instead',function(on){halt();st.mode=on?1:0;if(on)st.m0=Math.PI+rel(st.t);SFX.pop();});
    api.onPointer({
      down:function(x,y){if(x>=LX&&x<=LX+LW&&y>=LY&&y<=LY+LH){st.drag=true;halt();pointT(x,y);}},
      move:function(x,y){if(st.drag)pointT(x,y);},
      up:function(){st.drag=false;}
    });

    api.onTick(function(dt){
      var step,a,b;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.ph==='run'){
        step=dt*RATE;a=st.t0+st.e;b=a+step;
        if(Math.floor((b-6)/24)>Math.floor((a-6)/24))SFX.sparkle();     /* sunrise */
        if(Math.floor((b-18)/24)>Math.floor((a-18)/24))SFX.coo();       /* sunset */
        st.e+=step;setT(st.t0+st.e);
        if(st.e>=24)finish();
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
    function fm1(x){return String(Math.round(x*10)/10);}
    function clockText(){
      var h=Math.floor(((st.t%24)+24)%24+1e-6)%24,h12=h%12||12;
      if(h===12)return 'noon';
      if(h===0)return 'midnight';
      return h12+(h<12?' am':' pm');
    }
    function phaseText(){
      var t=((st.t%24)+24)%24;
      if(t>=5.5&&t<6.5)return 'Sunrise';
      if(t>=17.5&&t<18.5)return 'Sunset';
      return sunUp(t)?'Day':'Night';
    }
    function shadow(t){
      var v=sunVec(t),k,x,y,len;
      if(v.U<-.0005)return null;
      /* the shadow lies on the ground, pointing AWAY from the Sun: west of the pole in the morning, and north (towards the viewer, who looks south) at noon */
      k=POLE/Math.max(v.U,.0005);x=v.E*k;y=-.6*v.N*k;len=Math.sqrt(x*x+y*y);
      if(len>LMAX){x*=LMAX/len;y*=LMAX/len;}
      return {x:x,y:y,ratio:v.U<.01?99:Math.sqrt(v.E*v.E+v.N*v.N)/v.U};
    }
    function land(poly,am){
      var i,a,r;
      ctx.beginPath();
      for(i=0;i<poly.length;i++){
        a=am+(poly[i][0]-70)*DEG;r=ER*Math.cos(poly[i][1]*DEG);
        if(i)ctx.lineTo(CX+r*Math.cos(a),CY-r*Math.sin(a));else ctx.moveTo(CX+r*Math.cos(a),CY-r*Math.sin(a));
      }
      ctx.closePath();ctx.fill();
    }
    /* a curved arrow on a circle of radius rad round the Earth's middle, from math angle a1 to a2 (counter-clockwise if a2 > a1) */
    function arcArrow(rad,a1,a2,col){
      var ccw=a2>a1,sg=ccw?1:-1,pa=a2-sg*.14;
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineCap='round';
      ctx.beginPath();ctx.arc(CX,CY,rad,-a1,-pa,ccw);ctx.stroke();
      arrow(CX+rad*Math.cos(pa),CY-rad*Math.sin(pa),CX+rad*Math.cos(a2),CY-rad*Math.sin(a2),col,3);
    }

    /* ---------- the Earth, seen from above ---------- */
    function drawEarth(){
      var am=aM(),as=aS(),dx=Math.cos(as),dy=-Math.sin(as),px=-dy,py=dx,sx=CX+DS*dx,sy=CY+DS*dy,off,e1,s1,j,a,mr,mx0,my0,ts,lx,ly;
      panel(LX,LY,LW,LH,SPACE,'#3b4a7a');
      ctx.save();rr2(LX,LY,LW,LH,10);ctx.clip();
      for(j=0;j<LSTARS.length;j++)circ(LSTARS[j][0],LSTARS[j][1],1.4,'rgba(214,228,255,.7)');
      if(st.mode){ctx.setLineDash([4,6]);ctx.strokeStyle='rgba(255,210,58,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,DS,0,7);ctx.stroke();ctx.setLineDash([]);}
      /* the Sun: a ball with a few spokes */
      for(j=0;j<8;j++){a=j*Math.PI/4+st.clock*.5;line2(sx+(SR+3)*Math.cos(a),sy+(SR+3)*Math.sin(a),sx+(SR+8)*Math.cos(a),sy+(SR+8)*Math.sin(a),'#ffe27a',3);}
      circ(sx,sy,SR,GOLD,'#ff9a3c',3);
      /* parallel rays of sunlight, always from the Sun to the Earth */
      for(off=-48;off<=48;off+=16){
        e1=Math.sqrt(ER*ER-off*off)+5;s1=DS-SR-3;
        if(s1-e1<7)continue;
        arrow(CX+dx*s1+px*off,CY+dy*s1+py*off,CX+dx*e1+px*off,CY+dy*e1+py*off,GOLD,3);
      }
      /* the Earth: sea, land, and a dark half that faces away from the Sun */
      circ(CX,CY,ER,'#3b86c9');
      ctx.save();ctx.beginPath();ctx.arc(CX,CY,ER,0,7);ctx.clip();
      ctx.fillStyle='#6bb35a';land(EURASIA,am);land(AFRICA,am);land(NAMER,am);
      ts=-as-Math.PI;
      ctx.beginPath();ctx.arc(CX,CY,ER+2,ts-Math.PI/2,ts+Math.PI/2);ctx.closePath();ctx.fillStyle='rgba(6,12,44,.62)';ctx.fill();
      ctx.restore();
      circ(CX,CY,ER,null,'#e8f1ff',2);
      circ(CX,CY,4,'#ffffff',INK,2);
      /* the roof: Sami stands on the Earth, with his feet on the ground (up is away from the middle) */
      mr=ER*CL;mx0=CX+mr*Math.cos(am);my0=CY-mr*Math.sin(am);
      ctx.save();ctx.translate(mx0,my0);ctx.rotate(Math.PI/2-am);
      rr2(-9,-1,18,5,2);ctx.fillStyle='#d98b5f';ctx.fill();ctx.strokeStyle='#fff6e0';ctx.lineWidth=1.6;ctx.stroke();
      ctx.fillStyle='#3a4a63';ctx.fillRect(-3.5,-9,3,8);ctx.fillRect(.5,-9,3,8);
      rr2(-5,-17,10,9,3);ctx.fillStyle='#ff8a3c';ctx.fill();ctx.strokeStyle='#fff6e0';ctx.lineWidth=1.2;ctx.stroke();
      circ(0,-21.5,4.6,'#f2c9a0','#fff6e0',1.2);
      ctx.fillStyle='#3a2a20';ctx.beginPath();ctx.arc(0,-22.5,4.7,Math.PI,0);ctx.fill();
      ctx.restore();
      if(st.show){
        ctx.setLineDash([3,5]);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,mr,0,7);ctx.stroke();ctx.setLineDash([]);
        if(st.mode)arcArrow(DS+5,-.1,-.9,GOLD);
        else{
          arcArrow(ER+14,.35,1.2,GOLD);txt('spin',CX+ER+16,CY-ER+10,17,GOLD,'left');
          for(j=-1;j<=1;j+=2){
            a=as+j*Math.PI/2;lx=CX+(ER+(j<0?28:21))*Math.cos(a);ly=CY-(ER+(j<0?28:21))*Math.sin(a);
            txt(j<0?'sunrise':'sunset',lx-12,ly+6,17,PALE,'right');
          }
        }
        line2(CX+3,CY+3,CX+14,CY+17,'#ffffff',2);
        chip('axis',CX+13,CY+35,'left',CREAM,INK,17);
      }
      if(st.mode){
        chip('Sun’s trip: 940 million km',LX+LW/2,LY+LH-11,'center',CREAM,INK,17);
        if(st.show)chip('11 000 km every second',LX+10,LY+25,'left',CREAM,'#a02a1c',17);
      }else if(st.show)chip('Earth: 1 spin = 24 hours',LX+LW/2,LY+LH-11,'center',CREAM,INK,17);
      ctx.restore();
    }

    /* ---------- the roof view (looking south: east on the left, west on the right) ---------- */
    function drawRoof(){
      var sv=sunVec(st.t),q=clamp((sv.U+.12)/.4,0,1),warm=clamp(1-Math.abs(sv.U-.02)/.25,0,1),i,g,top,bot,x,y,v,al,c,sh,r,tt,H,st2;
      ctx.save();rr2(RX,RY,RW,RH,10);ctx.clip();
      top=mx(mx(hx('#0b1736'),hx('#5aaeea'),q),hx('#f0a070'),warm*.25);
      bot=mx(mx(hx('#1b2f5e'),hx('#bfe6fb'),q),hx('#f7a35c'),warm*.75);
      g=ctx.createLinearGradient(0,RY,0,HOR);g.addColorStop(0,rgb(top));g.addColorStop(1,rgb(bot));
      ctx.fillStyle=g;ctx.fillRect(RX,RY,RW,HOR-RY);
      /* stars wheel across the south sky (they come out when the sky is dark) */
      al=clamp((.42-q)/.42,0,1);
      if(al>0){
        for(i=0;i<STARS.length;i++){
          H=(STARS[i][1]+15*st.t)*DEG;c=Math.cos(STARS[i][0]*DEG);
          v={E:-c*Math.sin(H),N:Math.sin(STARS[i][0]*DEG)*CL-c*Math.cos(H)*SL,U:Math.sin(STARS[i][0]*DEG)*SL+c*Math.cos(H)*CL};
          if(v.U>.03&&v.N<.05){x=DCX-v.E*W2;y=HOR-v.U*HH;circ(x,y,1.7+.5*Math.sin(st.clock*3+i),'rgba(255,255,255,'+al.toFixed(2)+')');}
        }
      }
      /* the Sun */
      x=DCX-sv.E*W2;y=HOR-sv.U*HH;
      if(sv.U>-.3){circ(x,y,22,'rgba(255,220,120,.35)');circ(x,y,13,GOLD,'#ff9a3c',2);}
      /* skyline with the water tank, then the roof floor */
      c=rgb(mx(hx('#1c2a4a'),hx('#8a7068'),q));
      ctx.fillStyle=c;
      for(i=0;i<SKYLINE.length;i++)ctx.fillRect(RX+SKYLINE[i][0],HOR-SKYLINE[i][2],SKYLINE[i][1]+1,SKYLINE[i][2]+2);
      ctx.fillStyle='#d98b5f';ctx.fillRect(RX,HOR,RW,RY+RH-HOR);
      ctx.fillStyle='#b8693f';ctx.fillRect(RX,HOR,RW,4);
      /* the pole and its shadow */
      sh=shadow(st.t);
      if(sh){
        ctx.strokeStyle='rgba(60,30,18,.5)';ctx.lineWidth=7;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(PBX,PBY);ctx.lineTo(PBX+sh.x,PBY+sh.y);ctx.stroke();
      }
      ctx.strokeStyle='#6b4a2a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(PBX,PBY);ctx.lineTo(PBX,PBY-POLE);ctx.stroke();
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(PBX,PBY-POLE);ctx.lineTo(PBX+17,PBY-POLE+6);ctx.lineTo(PBX,PBY-POLE+12);ctx.closePath();ctx.fill();
      circ(PBX,PBY,4,'#6b4a2a');
      /* it is dark at night: dim the roof */
      if(q<1){ctx.fillStyle='rgba(8,14,44,'+((1-q)*.55).toFixed(2)+')';ctx.fillRect(RX,HOR,RW,RY+RH-HOR);}
      if(st.show){
        /* the Sun's path across the sky, from east to west */
        ctx.setLineDash([4,6]);ctx.strokeStyle='rgba(255,236,150,.9)';ctx.lineWidth=2.5;ctx.beginPath();
        for(tt=6;tt<=18.01;tt+=.5){v=sunVec(tt);x=DCX-v.E*W2;y=HOR-v.U*HH;if(tt===6)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
        ctx.stroke();ctx.setLineDash([]);
        v=sunVec(17.8);arrow(DCX-sunVec(16.8).E*W2,HOR-sunVec(16.8).U*HH,DCX-v.E*W2,HOR-v.U*HH,'#fff2b0',4);
        if(sh)chip(sh.ratio>=9.5?'Shadow: very long':'Shadow '+fm1(sh.ratio)+' × pole',DCX,RY+26,'center',CREAM,INK,17);
        else chip('No Sun, no shadow',DCX,RY+26,'center',CREAM,INK,17);
      }
      chip('East',RX+6,252,'left',CREAM,INK,17);
      chip('West',RX+RW-6,252,'right',CREAM,INK,17);
      ctx.restore();
      panel(RX,RY,RW,RH,'rgba(0,0,0,0)','#3b4a7a');
    }

    function caption(){
      if(st.ph==='run')return st.mode?'The Sun races round the still Earth...':'The Earth turns. The Sun stays put...';
      if(st.done)return st.mode?'Same day and night, but the Sun raced 940 million km':'24 hours: one whole spin, one day and one night';
      if(st.runs)return st.mode?'The roof view looks the same. Spin again?':'Change the time, or spin another day';
      return 'Press SPIN ONE DAY, or drag the Earth round';
    }

    api.onDraw(function(){
      var bob=st.cel>0?Math.abs(Math.sin(st.cel*8))*3:0;
      ctx.fillStyle='#f6e3c3';ctx.fillRect(0,0,520,340);
      chip('Earth from above',6,24,'left',CREAM,INK,17);
      chip('not to scale',LX+LW,24,'right',CREAM,MUTE,17);
      chip('Sami’s roof view',RX+RW,24,'right',CREAM,INK,17);
      drawEarth();
      drawRoof();
      /* the clock and the caption */
      panel(6,268,152,64,CREAM,'#cfae86');
      txt(clockText(),16,303-bob,30,INK,'left');
      txt(phaseText(),16,324,17,sunUp(st.t)?BROWN:MUTE,'left');
      panel(164,268,350,64,'rgba(255,236,196,.95)','#cfae86');
      ctx.font='800 17px Quicksand, sans-serif';ctx.fillStyle=BROWN;ctx.textAlign='left';
      wrap(caption(),176,296,328,22);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      var head=p==='spin'?'You guessed <b>spin on the spot</b>. Right!':(p==='orbit'?'You guessed <b>go round the lamp</b>. Not this time! (A trip round the Sun takes a whole year.)':'You guessed <b>the Moon covers the lamp</b>. Not this time! (The Moon hides the Sun only rarely.)');
      return head+' In the toy the Sun stayed put. The roof went through sunset, the dark and sunrise, and back to daylight. One spin took <b>24 hours</b>.';}},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The Earth turns round an invisible line through its middle, from the North Pole to the South Pole. That line is the {{axis}}. One whole turn is one {{rotation}}, and a rotation takes 24 hours. That is what we call a day.'},
    {who:'noor',face:'smug',say:'So the half of the Earth facing the Sun has day, and the half facing away has night. Our toy roof had light from 6 am to 6 pm, and dark for 12 hours. (A March or September day. The real Earth leans a little: more later.)'},
    {who:'sami',face:'wow',say:'But in the roof view the Sun really SLID across the sky, from the left to the right! If the Sun stands still, why does it look as if it moves?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Because the roof is carried along. The Earth spins from west to east, so the Sun seems to rise in the east and set in the west. It is like a bus: the trees seem to run backwards, but the TREES do not move.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Shadows follow the Sun. At noon the Sun is high, and in the toy the pole’s shadow was only 0.6 as long as the pole. At 9 am and 3 pm it was 1.3. At sunrise and sunset the Sun is low and the shadow is very long.'},
    {who:'noor',face:'smug',say:'Hmm. But if the Sun went round the Earth, the roof view would look exactly the same. I tried it in the toy! So how do we KNOW it is the Earth that spins?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Good scientist! The Sun is 150 million km away. To go round us in one day, it would have to travel about 940 million km: 11 000 km EVERY SECOND. And so would every star. One spinning Earth is far simpler. (The toy is not to scale.)'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why can’t I feel the Earth spinning?',a:'Because you, the air, the roof and the whole ground turn together, smoothly and steadily. We only feel bumps and changes, like a bus that brakes suddenly. And the spin is slow: one turn takes a whole day. In a smooth plane you do not feel the speed either.'},
    {q:'But in the toy my roof was upside down at sunset! Why don’t we fall off?',a:'In space there is no “up” or “down”. “Down” means towards the middle of the Earth, because of {{gravity}}, the pull of the Earth on everything near it. Our feet always point at the middle, so we never feel upside down. And one turn a day is far too slow to fling anything off.'},
    {q:'But how do we know the Earth spins, and the Sun does not go round us?',a:'Clue one: the Sun is a ball 109 times wider than the Earth. To circle us in a day, it would race about 11 000 km every second. Clue two: the Moon and all the stars wheel across the sky too. One spinning Earth explains it all. Clue three: astronauts watch the Earth turn. (In the toy the stars return after exactly 24 hours. Really it is about 4 minutes less.)'},
    {q:'But does the Sun switch off at night?',a:'No! The Sun shines all the time. Night only means that our half of the Earth is turned away from it. While it is evening on our roof, the other side of the world is having its morning. People in America are waking up and having breakfast.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'sd-spin',uses:['axis'],q:'The invisible line from the North Pole to the South Pole, which the Earth turns around, is called the ___.',
      bank:['axis','rotation','nucleus'],a:'axis',
      why:'The Earth turns round its axis, an invisible line from the North Pole to the South Pole. One whole turn is a rotation, and a nucleus is the tiny middle of an atom. Neither one is the line that the Earth turns around.'},
    {type:'teach',c:'sd-spin',q:'(Biscuit asks: “Mrrow? The roof feels still, and nobody gets thrown off. Does that mean the Earth is not turning?”) What do you teach her?',
      opts:[{t:'Yes: we would surely feel it if the Earth turned at all',m:'sd-feel-spin'},'No: a slow, smooth turn takes us along, so we feel nothing',{t:'Yes: a turning Earth would fling us all out into space',m:'sd-fling-off'}],a:1,
      why:'We feel bumps and changes in speed, not smooth, steady movement. The Earth, the air and we all turn together, and a turn takes a whole day. Gravity holds us on the Earth, and the spin is far too slow to throw anything off.'},
    {c:'sd-shadow',uses:['rotation'],q:'Sami says: “The Sun rises in the east.” Which way does the Earth spin to make this happen?',
      opts:[{t:'From east to west, the way the Sun seems to go',m:'sd-wrong-way'},{t:'It does not spin at all: the Sun goes round the Earth',m:'sd-sun-goes-round'},'From west to east, towards where the Sun rises'],a:2,
      why:'The Earth spins from west to east. So the Sun seems to come up in the east and go down in the west. Trees seem to run backwards when a bus goes forwards, in the same way. The Sun only seems to go round us. We are the ones who turn.'},
    {type:'order',c:'sd-shadow',q:'Put one day on the roof in order, from the first light. (We say what we SEE: the Sun only seems to move.)',
      items:['Sunrise: the Sun is low in the east, shadows are long','Morning: the Sun climbs and shadows get shorter','Noon: the Sun is highest and shadows are shortest','Evening: the Sun sinks in the west, shadows grow long'],
      why:'The Sun seems to start low in the east and climb higher. At noon it is highest, so shadows are shortest. Then it seems to sink towards the west, and shadows grow long again. All of this comes from the Earth turning under the Sun.'},
    {c:'sd-shadow',q:'Sami stands a pole on the roof. Which sentence about its shadow is true?',
      opts:['It is shortest at noon, when the Sun is highest',{t:'It is longest at noon, when the Sun is strongest',m:'sd-noon-long'},{t:'It is short at noon, because the Sun is nearer then',m:'sd-closer'}],a:0,
      why:'At noon the Sun is high in the sky, so the shadow is the shortest of the day. The Sun is not nearer at noon: it is about 150 million km away all day. The Sun being strong is not what changes the shadow. Its height in the sky is.'},
    {type:'num',c:'sd-spin',uses:['rotation'],q:'The Earth makes one whole rotation every 24 hours. How many hours does it take to turn a quarter of the way round? Dial the hours.',
      a:6,unit:'hours',min:0,max:24,step:1,
      why:'A quarter of 24 hours is 24 ÷ 4 = 6 hours. That is why the toy’s roof took 6 hours to go from noon, facing the Sun, to sunset at 6 pm.'}
  ],

  more:[
    {type:'num',c:'sd-spin',q:'The Earth makes one whole rotation every 24 hours. How many hours does it take to make 3 rotations? Dial the hours.',
      a:72,unit:'hours',min:0,max:200,step:1,
      why:'Each rotation takes 24 hours, so 3 rotations take 3 × 24 = 72 hours. That is three days and three nights.'},
    {c:'sd-spin',q:'It is night where Sami lives. Why?',
      opts:[{t:'The Moon has moved in front of the Sun',m:'sd-moon-covers'},'His side of the Earth is turned away from the Sun',{t:'The Earth has gone round to behind the Sun',m:'sd-orbit-day'}],a:1,
      why:'The Sun is always shining. Night is the half of the Earth that faces away from it, and the Earth’s turning carries us there.'},
    {c:'sd-shadow',q:'Noor sees a tree’s shadow getting longer and longer on a sunny day. What time could it be?',
      opts:[{t:'Noon, because the Sun is at its strongest',m:'sd-noon-long'},'Early morning, with the Sun climbing','Late afternoon, with the Sun sinking'],a:2,
      why:'As the Sun seems to sink towards the west, shadows grow longer. In the morning they get shorter, and at noon they are shortest.'},
    {c:'sd-shadow',q:'At night, Sami watches the stars slowly move across the sky. What is the main reason?',
      opts:['The Earth spins, so they only seem to move',{t:'All the stars travel round us once a day',m:'sd-sun-goes-round'},{t:'The Earth spins east to west, as they go',m:'sd-wrong-way'}],a:0,
      why:'The Earth spins from west to east and carries us with it. So the stars seem to wheel across the sky, just as the Sun does.'}
  ],

  /* extra questions used later as spaced warm-ups (older chapters only; they must make sense without the toy) */
  recall:[
    {c:'hr-radiation',uses:['radiation','infrared'],q:'The Sun’s warmth crosses about 150 million km of nearly empty space to reach the Earth. What carries it?',
      opts:[{t:'Hot air that drifts up from the Sun',m:'hr-air-carries'},'Infrared rays, which need no air to travel',{t:'Nothing: space is too empty, so Earth makes its own warmth',m:'hr-space-blocks'}],a:1,
      why:'Infrared is a kind of wave that needs nothing to travel through, so it crosses empty space. Hot air only rises, and it cannot cross space. Space does not stop infrared. It can even warm things there.'},
    {type:'num',c:'sp-speed',uses:['speed','distance','time'],q:'A toy train rolls at 3 metres every second. How far does it go in 9 seconds? Dial the metres.',
      a:27,unit:'metres',min:0,max:40,step:1,wrong:{'12':'sp-add-not-multiply'},
      why:'Distance = speed × time. 3 metres every second for 9 seconds is 3 × 9 = 27 metres. Adding the numbers (3 + 9 = 12) does not count the nine separate 3-metre steps.'},
    {type:'num',c:'lm-reflect',uses:['ray','reflection','normal'],q:'A ray of light hits a flat mirror at 40° to the normal. At what angle to the normal does it bounce away? Dial the degrees.',
      a:40,unit:'degrees',min:0,max:90,step:5,wrong:{'50':'lm-from-surface'},
      why:'In reflection the angle out equals the angle in, both measured from the normal. So the ray leaves at 40°. (50° is the angle between the ray and the mirror itself, and that is not the angle we measure.)'},
    {c:'ni-count',uses:['proton','electron'],q:'A neutral oxygen atom has 8 protons. It picks up one extra electron. What is it now?',
      opts:['Still oxygen, and now it is negative',{t:'A different element, because it has 9 electrons',m:'ni-electrons-decide'},{t:'Still oxygen, and now it is positive'}],a:0,
      why:'The protons decide the element, so it is still oxygen. An electron is negative. With one extra, there are more minus than plus, so the atom is now negative.'}
  ],

  gadget:{id:'globe',name:'Spinning Globe',line:'Khala Zara puts her little globe on the shelf, next to the lamp. On the stand she sticks a label: “THE SUN DOES NOT GO ROUND US. WE TURN. ONE SPIN = ONE DAY.” Biscuit taps the globe to test it. It works. She ends up on the floor.'},

  /* the cliffhanger: the bright steady light low in the west (hand-over to chapter 2) */
  next:{
    beats:[
      {who:'narrator',say:'The last orange faded and the roof turned dark blue. Mr Gurgle, half asleep on the water tank, tucked his head under his wing. Then it popped back out. Low in the west shone a very bright, steady, silvery light. He stared and stared.'},
      {who:'sami',face:'wow',say:'A star?! Look, Khala! It is the first star of the night! And it is SO bright!'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Stars twinkle. This one does not. And it is far too bright. Hm.'},
      {who:'narrator',say:'Biscuit stared at it too, with her tail very still. “Hroo,” said Mr Gurgle. (Translation: “I saw it first.”)'}
    ],
    teaser:'A very bright light that does not twinkle'
  }
});
})();
