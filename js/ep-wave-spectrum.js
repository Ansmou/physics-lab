/* Physics Lab: chapter 5 of "The Case of the Rainbow Spanner", "The Invisible Colours" (the electromagnetic spectrum).
   World 3 "Waves, Light & Sound", room 3.3. Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'electromagnetic',w:'electromagnetic',say:'ih-LEK-troh-mag-NET-ik',room:'3.3',mean:'The name of a big family of waves that includes radio waves, light and X-rays. All of them can travel through empty space.',ex:'Light and radio waves are both electromagnetic waves.',root:'From “electric” and “magnetic”. These waves are made of electricity and magnetism wobbling together. “Magnet” comes from Magnesia, a place in Greece where strange stones were found.',ur:'برقی مقناطیسی',formal:'Electromagnetic waves are transverse waves made of changing electric and magnetic fields. They carry energy, can travel through a vacuum, and all travel at the same speed there: about 3 × 10⁸ m/s. The electromagnetic spectrum is the whole family, in order of wavelength: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays.'});
PL.word({id:'ultraviolet',w:'ultraviolet',say:'UL-truh-VY-uh-let',room:'3.3',mean:'Invisible waves just beyond violet light. The Sun sends lots of them. They can kill germs, but too much burns skin and harms eyes.',ex:'A sun hat and sun cream protect your skin from ultraviolet.',root:'From the Latin “ultra”, which means “beyond”, and the colour violet. These waves sit just beyond violet in the spectrum.',ur:'بالائے بنفشی',formal:'Ultraviolet (UV) radiation is an electromagnetic wave with a wavelength shorter than violet light and longer than X-rays. It is used to kill germs, to check banknotes and to make some materials glow. Too much UV damages skin cells and eyes.'});
PL.word({id:'microwave',w:'microwave',say:'MY-kroh-wayv',room:'3.3',mean:'Short invisible waves that can warm food in an oven. They also carry satellite and phone signals.',ex:'The microwave oven warmed the roti in one minute.',root:'From the Greek “mikros”, which means “small”, and “wave”. Their wavelength is small compared with radio waves.',ur:'خرد موج',formal:'Microwaves are electromagnetic waves with wavelengths from about a millimetre to some tens of centimetres. The border with radio waves is not sharp. Water in food absorbs microwaves, which heats the food. They are also used for satellite links and mobile phones.'});
PL.word({id:'radio-wave',w:'radio wave',say:'RAY-dee-oh wayv',room:'3.3',mean:'The longest waves in the electromagnetic family. They carry radio, TV and some phone signals through the air.',ex:'Radio waves from the tower carry the cricket commentary to Sami’s radio.',root:'“Radio” comes from the Latin “radius”, which means a ray. A radio set catches the rays that spread out from a transmitter.',ur:'ریڈیائی لہر',formal:'Radio waves are the electromagnetic waves with the longest wavelengths, from about a hand-span to many kilometres. They are used for radio and television broadcasts and some phone signals. They are not sound waves.'});
PL.word({id:'x-ray',w:'X-ray',say:'EX-ray',room:'3.3',mean:'Very short invisible waves that go through skin but not easily through bones, so doctors can take pictures of bones. Too much can harm cells.',ex:'The X-ray picture showed that the bone was only cracked.',root:'The scientist who found them, in 1895, did not know what they were. So he called them “X”, like the unknown number in a maths puzzle.',ur:'ایکس رے',formal:'X-rays are electromagnetic waves with very short wavelengths, shorter than ultraviolet and longer than gamma rays. They pass through soft tissue but bone absorbs more of them, so they are used for medical pictures and for airport bag scanners. Too much exposure damages living cells.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ws-spectrum',name:'The electromagnetic spectrum: one family of waves',world:'wave',room:'3.3',
  sum:'Visible light is only a small part of a big family of waves, the electromagnetic spectrum. From the longest wavelength (lowest frequency) to the shortest (highest frequency): radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. All are transverse waves that carry energy, can cross empty space, and travel at the same speed there: about 300 000 km every second.',
  dinner:'Light, radio waves and X-rays seem so different. What do they have in common? (They are one family of waves. They can all cross empty space, and they all travel at the same speed there.) Which has the longer wavelength, a radio wave or an X-ray?',
  home:'Point a TV remote at the camera of an old phone (the front camera often works best), press a button, and look at the phone screen. You may see a faint purple flicker: that is the infrared your eyes cannot see. If the phone shows nothing, its camera blocks infrared, so try another one.'});
NEXT.concept({id:'ws-uses',name:'Uses and cautions of each wave',world:'wave',room:'3.3',
  sum:'Each part of the spectrum has jobs. Radio waves carry radio, TV and some phone signals. Microwaves cook food and carry satellite and phone links. Infrared works remote controls and heaters. Visible light lets us see. Ultraviolet kills germs and tans skin. X-rays show bones. Gamma rays treat cancer and sterilise tools. Too much ultraviolet, X-ray or gamma radiation harms living cells, so we limit how much we get.',
  dinner:'A hospital X-ray helps doctors see a broken bone, yet the person who takes the pictures stands behind a screen. Why is a careful X-ray still a good idea? (One picture is a tiny amount and helps a lot. The staff take many pictures every day, so they protect themselves.)',
  home:'Hunt for waves at home. Look at a TV remote (infrared), a radio (radio waves), a sun-cream bottle and the label on sunglasses (they protect against ultraviolet). Make a list of three jobs for each wave you can find.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ws-only-visible',c:'ws-spectrum',
  kid:'Lots of people think only the colours we can see are light-type waves. But those colours are a tiny slice of a big family. Radio waves, infrared and X-rays are in the same family. Our eyes just cannot see them.',
  parent:'Your child thinks only visible light belongs to the family of light waves, and that radio waves, infrared, ultraviolet and X-rays are something quite different.',
  talk:'Ask: “A lamp gives out visible light and a TV remote gives out infrared. Are they from the same family?” Then point the remote at a phone camera and look at the screen.'});
NEXT.misc({id:'ws-radio-sound',c:'ws-spectrum',
  kid:'Lots of people think radio waves are sound waves, because the radio plays music. But the waves that reach the radio are not sound. They are electromagnetic waves and can cross empty space. The radio set turns them into sound.',
  parent:'Your child thinks radio waves are sound waves.',
  talk:'Ask: “A radio signal comes from a tower far away with no wire. Which family of waves can do that?” Then say it is the radio’s loudspeaker that makes the sound.'});
NEXT.misc({id:'ws-xuv-harmless',c:'ws-uses',
  kid:'Lots of people think waves we cannot see or feel cannot hurt us. But ultraviolet and X-rays are invisible, and too much of them can harm skin, eyes and the cells inside us. That is why we use hats, sun cream and careful doctors.',
  parent:'Your child thinks invisible waves, such as ultraviolet and X-rays, are harmless.',
  talk:'Ask: “Can you feel a sunburn starting? So how can we protect ourselves from something we cannot see?” (Hats, shade and sun cream.)'});
NEXT.misc({id:'ws-microwave-radioactive',c:'ws-uses',
  kid:'Lots of people think a microwave oven makes food radioactive. It does not! The food only absorbs the microwaves and warms up. When the oven stops, the waves stop, and nothing is left behind.',
  parent:'Your child fears that food warmed in a microwave oven becomes radioactive, or keeps the waves inside it.',
  talk:'Ask: “When you switch off a lamp, is any light left in the room?” It is the same with the oven: the waves are gone when the oven stops.'});
NEXT.misc({id:'ws-gamma-longest',c:'ws-spectrum',
  kid:'Lots of people think the most powerful waves, like gamma rays and X-rays, must be the longest. But it is the other way round! Gamma rays have the SHORTEST waves in the family. Radio waves are the longest.',
  parent:'Your child thinks the most powerful or dangerous waves must have the longest wavelength.',
  talk:'Draw one long lazy wave and one tight squiggle. Ask: “Which is the radio wave, and which is the gamma ray?”'});
NEXT.misc({id:'ws-radio-slower',c:'ws-spectrum',
  kid:'Lots of people think radio waves are slower than light. But in empty space every electromagnetic wave travels at the same speed: about 300 000 km every second. Radio waves and light differ in wavelength, not in speed.',
  parent:'Your child thinks different parts of the spectrum travel at different speeds.',
  talk:'Ask: “In the toy’s speed race, which wave arrived first?” (They all arrived together.) Then talk about how live cricket reaches the radio almost at once.'});

/* tiny pictures of waves for the prediction buttons */
function waveIcon(cycles,col){
  var pts=[],n=140,i,x,y;
  for(i=0;i<=n;i++){x=10+i*80/n;y=50-20*Math.sin(2*Math.PI*cycles*i/n);pts.push(x.toFixed(1)+','+y.toFixed(1));}
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="22" width="92" height="56" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="3"/><polyline points="'+pts.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

NEXT.episode({
  id:'wave-spectrum',title:'The Invisible Colours',world:'wave',guest:'leila',room:'3.3',scene:'school',
  concepts:['ws-spectrum','ws-uses'],
  words:['electromagnetic','ultraviolet','microwave','radio-wave','x-ray'],

  /* 1. the story hook: picks up from the rainbow chapter. A problem, not a lesson. */
  hook:[
    {who:'narrator',say:'The little rainbow glowed on the wall. Sami held the lab thermometer just beyond its red edge, where there was no colour at all, only plain wall. (We look at the wall, never straight at the Sun.) The red line began to creep up.'},
    {who:'sami',face:'wow',say:'Khala! There is NO colour here, only wall. But the thermometer keeps climbing! Something invisible is warm!'},
    {who:'noor',face:'smug',say:'Or the wall is just warm, Sami. Or the thermometer is broken. A scientist always checks the easy answers first.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Remember the hot spanner? The Sun’s warmth crossed space as {{infrared}}. Our eyes cannot see it, but skin and thermometers can feel it. It sits just beyond red. So the rainbow goes on, past what our eyes can see!'},
    {who:'narrator',say:'Zara aimed the TV remote at her old phone camera and pressed a button. A purple spark blinked on the screen! The remote sends infrared to the TV. Our eyes miss it, but the phone camera catches it.'},
    {who:'narrator',say:'Biscuit held up her toy fish to the remote, to see if the fish could see it too. The fish saw nothing. It is a toy fish. Biscuit looked at it as if it had let her down.'},
    {who:'leila',face:'wow',say:'Invisible waves? My little radio uses them! Radio waves carry the music through the air, and nobody sees a thing.'},
    {who:'zara',face:'cheer',say:'So the rainbow is only the slice our EYES can see. It belongs to a whole family of waves, and most of the family is invisible: radio waves, X-rays and more. Let us meet them all!'},
    {who:'sami',face:'worry',say:'A whole family! But who has the LONGEST wave? Who has the shortest? And does the biggest one go the fastest?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara lines up the whole wave family. Which of these three has the <b>longest</b> waves (the most stretched out)?',
    c:'ws-spectrum',truth:'radio',
    opts:[
      {k:'light',label:'Visible light',icon:waveIcon(5,'#f2a81d')},
      {k:'radio',label:'Radio waves',icon:waveIcon(1.5,'#5b7fd1')},
      {k:'gamma',label:'Gamma rays',icon:waveIcon(13,'#c23b8f'),m:'ws-gamma-longest'}
    ]
  },
  toyTip:'Press TUNE IN! to visit the whole family. Then turn the knob yourself, try MATCH, and switch on the speed race.',

  /* 3. the toy: a spectrum bar with a tuner knob. Seven stops, one for each member of the family.
     Every wave moves along at the same speed (60 pixels a second). Only the wavelength is different, so the short waves
     wobble the red dot at the end more times each second. The sizes are squeezed so that they fit on the screen. */
  toy:function(api){
    var st=api.state;
    var SWS=[70,72,86,62,54,66,80],BX0=12,BY=68,BH=28;           /* the spectrum bar: seven stops (visible light is the narrow one) */
    var SX=[],sx0=BX0,sq;for(sq=0;sq<7;sq++){SX.push(sx0);sx0+=SWS[sq];}
    var WX0=18,WX1=272,WY=208,WA=22,VS=60;                       /* the wave stage: the wave runs from WX0 to WX1 and moves VS pixels each second */
    var STEP=1.1;                                                /* seconds on each stop of the tour */
    var LY0=116,LH=29,LX0=98,RX0=100,RXF=474,RV=110,RL=160,RP=6.5; /* the speed race */
    var ORDER=[1,5,2,0,4,6,3];                                   /* the order the jobs come in (each round takes three) */
    var TYPES=[
      {n:'Radio wave',s:'Radio',col:'#5b7fd1',lam:160,use:['Radio and TV','Some phone signals'],size:['From a hand-span to','many metres'],job:'hear the cricket on the radio',care:0},
      {n:'Microwave',s:'Micro',col:'#2fa89a',lam:60,use:['Cooking in an oven','Satellites, phones'],size:['From a pea to','a hand-span'],job:'warm the roti in the oven',care:0},
      {n:'Infrared',s:'Infrared',col:'#d9483b',lam:30,use:['Remote, heaters,','heat cameras'],size:['A pinhead','or smaller'],job:'change channels with the remote',care:0},
      {n:'Visible light',s:'Light',col:'#f2a81d',lam:18,use:['Seeing the world','Photos and lamps'],size:['Much smaller than','a hair’s width'],job:'see the colours of a kite',care:0},
      {n:'Ultraviolet',s:'UV',col:'#8b4fd1',lam:12,use:['Germ-killing lamps','Too much burns skin'],size:['Smaller still, like','a tiny virus'],job:'kill germs in water with a lamp',care:1},
      {n:'X-ray',s:'X-ray',col:'#3b4a6b',lam:9,use:['Pictures of bones','Too much harms cells'],size:['About as small as','an atom'],job:'see a broken bone',care:1},
      {n:'Gamma ray',s:'Gamma',col:'#c23b8f',lam:7,use:['Treats cancer','Kills germs on tools'],size:['Smaller than','an atom'],job:'kill germs on hospital tools',care:1}
    ];
    ['happy','wow','cheer','think'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    st.clock=0;st.matched=0;st.tours=0;st.rounds=0;st.sawRace=false;
    function reset(){st.pos=4;st.tour=null;st.game=null;st.race=false;st.rt=0;st.msg='';st.msgT=0;st.good=false;st.cel=0;st.shake=0;}
    reset();
    api.cleanup=function(){reset();};

    function viewPos(){return st.tour?st.tour.idx+1:st.pos;}
    function info(kind){return {kind:kind,tours:st.tours,matched:st.matched,rounds:st.rounds,race:st.sawRace};}

    /* ---------- the tour: the knob sweeps the whole family, longest wave to shortest ---------- */
    function startTour(){
      st.game=null;st.tour={t:0,idx:0};st.msg='';st.msgT=0;SFX.whoosh();
    }
    function finishTour(){
      st.tour=null;st.tours++;st.cel=1.2;SFX.ding();
      api.say('That is the whole family, from the longest waves to the shortest. The waves got shorter and shorter, but the speed marker never changed. Now try MATCH, or switch on the speed race!','zara');
      api.ran(info('tour'));
    }

    /* ---------- the match game: three jobs, tune to the right wave for each ---------- */
    function startGame(){
      var r=st.rounds,jobs=[0,1,2].map(function(i){return ORDER[(3*r+i)%7];});
      st.tour=null;st.game={jobs:jobs,i:0,wrong:0,hint:false,pause:0};
      st.msg='';st.msgT=0;SFX.whoosh();
    }
    function finishRound(){
      st.game=null;st.rounds++;st.cel=1.6;SFX.tada();
      st.msg='All 3 jobs matched!';st.good=true;st.msgT=3;
      api.say('Three jobs, three matches! Look at the orange Careful flags. They sit on the short waves: ultraviolet, X-rays and gamma rays.','zara');
      api.ran(info('round'));
    }
    function answer(){
      var g=st.game,want;
      if(!g){st.msg='Press MATCH first!';st.good=false;st.msgT=1.8;SFX.pop();return;}
      if(g.pause>0)return;
      want=g.jobs[g.i];
      if(st.pos-1===want){
        g.pause=1.3;st.matched++;st.cel=1.2;SFX.ding();
        st.msg='Yes! '+TYPES[want].n+'!';st.good=true;st.msgT=1.3;
        api.ran(info('match'));
      }else{
        g.wrong++;if(g.wrong>=2)g.hint=true;
        st.shake=.4;SFX.almost();
        st.msg=g.hint?'Not that one. Try the glowing one!':'Not that one. Read the use cards!';st.good=false;st.msgT=1.8;
      }
    }

    api.stepper('Tune the knob',1,7,4,function(v){st.pos=v;SFX.pop();});
    api.button('📻 TUNE IN!',startTour,'go big');
    api.button('🎯 MATCH',startGame);
    api.button('✔ This one!',answer);
    api.toggle('🏁 Show the speed race',function(on){st.race=on;st.rt=0;SFX.whoosh();});

    api.onTick(function(dt){
      var g=st.game,idx;
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.shake>0)st.shake-=dt;
      if(st.msgT>0)st.msgT-=dt;
      if(st.race){st.rt+=dt;if(st.rt>=3.5)st.sawRace=true;if(st.rt>=RP)st.rt=0;}
      if(st.tour){
        st.tour.t+=dt;idx=Math.min(6,Math.floor(st.tour.t/STEP));
        if(idx!==st.tour.idx){st.tour.idx=idx;SFX.pop();}
        if(st.tour.t>=STEP*7+.3)finishTour();
      }
      if(g&&g.pause>0){
        g.pause-=dt;
        if(g.pause<=0){g.i++;g.wrong=0;g.hint=false;if(g.i>=3)finishRound();}
      }
    });

    /* ---------- drawing ---------- */
    function chipC(s,cx,y,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+18,x0=clamp(cx-w/2,4,516-w);
      rr2(x0,y-size-2,w,size+10,9);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+3,size,fg,'center');
    }
    function spr(f){var s=ART.charSprite('biscuit',f,'');return s.complete&&s.naturalWidth?s:null;}
    function rainbow(x0,x1){
      var g=ctx.createLinearGradient(x0,0,x1,0);
      g.addColorStop(0,'#e2574c');g.addColorStop(.2,'#f29a1f');g.addColorStop(.4,'#f2d21d');g.addColorStop(.6,'#5fa84f');g.addColorStop(.8,'#3f87c9');g.addColorStop(1,'#8b4fd1');
      return g;
    }
    /* a little picture of what each wave is used for (drawn around its own centre, about 64 wide) */
    function icon(i,cx,cy,s){
      var k;
      ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
      ctx.lineCap='round';ctx.lineJoin='round';
      if(i===0){                                        /* a radio set with its aerial */
        line2(-14,-12,-6,-27,'#8a95a0',3);circ(-6,-28,3.5,'#8a95a0');
        ctx.strokeStyle='#5b7fd1';ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(-6,-28,9,-1.3,.1);ctx.stroke();ctx.beginPath();ctx.arc(-6,-28,16,-1.3,.1);ctx.stroke();
        rr2(-28,-12,56,38,7);ctx.fillStyle='#3f87c9';ctx.fill();
        rr2(-23,-7,46,28,5);ctx.fillStyle='#2e6ea8';ctx.fill();
        circ(-10,7,9,'#e8d9b0');circ(-10,7,4.5,'#c9b98a');
        ctx.fillStyle='#e8d9b0';ctx.fillRect(5,-1,16,3);ctx.fillRect(5,6,16,3);ctx.fillRect(5,13,16,3);
      }else if(i===1){                                  /* a microwave oven with a roti inside */
        ctx.strokeStyle='#2fa89a';ctx.lineWidth=3;
        for(k=-1;k<=1;k++){ctx.beginPath();ctx.moveTo(k*14-6,-23);ctx.quadraticCurveTo(k*14-3,-30,k*14,-23);ctx.quadraticCurveTo(k*14+3,-16,k*14+6,-23);ctx.stroke();}
        rr2(-30,-12,60,38,6);ctx.fillStyle='#cfd6de';ctx.fill();ctx.strokeStyle='#8a95a0';ctx.lineWidth=2;ctx.stroke();
        rr2(-24,-6,32,26,4);ctx.fillStyle='#37474f';ctx.fill();
        circ(-8,7,10,'#e8b86a');circ(-8,7,5.5,'#f3cf8a');
        circ(18,-1,3.5,'#e2574c');circ(18,8,3.5,'#5fa84f');rr2(14,14,9,5,2);ctx.fillStyle='#8a95a0';ctx.fill();
      }else if(i===2){                                  /* a TV remote that sends infrared */
        ctx.save();ctx.rotate(-.35);
        ctx.strokeStyle='#d9483b';ctx.lineWidth=3;
        for(k=1;k<=3;k++){ctx.beginPath();ctx.arc(0,-24,5+k*5,-2.2,-.94);ctx.stroke();}
        rr2(-10,-22,20,54,7);ctx.fillStyle='#37474f';ctx.fill();
        circ(0,-12,4,'#e2574c');
        [[-4,0],[4,0],[-4,9],[4,9],[-4,18],[4,18]].forEach(function(p){circ(p[0],p[1],3,'#cfd6de');});
        ctx.restore();
      }else if(i===3){                                  /* an eye: this is the one slice we can see */
        ctx.beginPath();ctx.moveTo(-30,2);ctx.quadraticCurveTo(0,-28,30,2);ctx.quadraticCurveTo(0,32,-30,2);ctx.closePath();
        ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
        circ(0,2,12,'#8a5530');circ(0,2,6,'#17395c');circ(-3,-2,2.5,'#ffffff');
      }else if(i===4){                                  /* a germ-killing lamp */
        ctx.strokeStyle='#8b4fd1';ctx.lineWidth=3;
        [[-26,-20,-19,-14],[0,-32,0,-24],[26,-20,19,-14],[-30,-4,-22,-4],[30,-4,22,-4]].forEach(function(p){ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);ctx.stroke();});
        circ(0,-6,15,'#c9a4f3','#8b4fd1',3);
        rr2(-8,8,16,8,3);ctx.fillStyle='#8a95a0';ctx.fill();rr2(-6,16,12,7,3);ctx.fillStyle='#6b7480';ctx.fill();
        circ(23,22,6,'#7fc26a','#3d7a2c',2);
        [[23,12,23,15],[23,29,23,32],[13,22,16,22],[30,22,33,22]].forEach(function(p){line2(p[0],p[1],p[2],p[3],'#3d7a2c',2);});
      }else if(i===5){                                  /* a bone on an X-ray picture */
        rr2(-29,-27,58,54,9);ctx.fillStyle='#2b3f5c';ctx.fill();
        rr2(-17,-4,34,8,4);ctx.fillStyle='#f3f6f9';ctx.fill();
        circ(-19,-6,5.5,'#f3f6f9');circ(-19,6,5.5,'#f3f6f9');circ(19,-6,5.5,'#f3f6f9');circ(19,6,5.5,'#f3f6f9');
      }else{                                            /* a hospital cross */
        circ(0,0,27,'#ffffff','#c23b8f',3);
        rr2(-5,-17,10,34,3);ctx.fillStyle='#e2574c';ctx.fill();rr2(-17,-5,34,10,3);ctx.fill();
      }
      ctx.restore();
    }
    function drawBar(){
      var sel=viewPos()-1,i,x,y,w,h,T,tgt=-1;
      if(st.game&&st.game.hint&&st.game.pause<=0)tgt=st.game.jobs[st.game.i];
      txt('Long waves',12,58,17,'#4a2410','left');txt('Short waves',508,58,17,'#4a2410','right');
      arrow(132,52,384,52,'#6e4326',3);
      for(i=0;i<7;i++){
        T=TYPES[i];x=SX[i];y=BY;h=BH;w=SWS[i]-2;
        if(i===sel){x-=3;w+=6;y-=4;h+=8;}
        rr2(x+1,y,w,h,9);ctx.fillStyle=i===3?rainbow(x,x+w):T.col;ctx.fill();
        ctx.strokeStyle=i===sel?'#17395c':'rgba(60,30,10,.35)';ctx.lineWidth=i===sel?4:2;ctx.stroke();
        if(i===3){rr2(x+6,y+h/2-11,w-10,22,8);ctx.fillStyle='rgba(255,255,255,.9)';ctx.fill();}
        txt(T.s,x+1+w/2,y+h/2+6,17,i===3?'#17395c':'#ffffff','center');
        if(i===tgt){
          rr2(x-1,y-3,w+4,h+6,11);ctx.strokeStyle='rgba(255,226,60,'+(.55+.45*Math.sin(st.clock*8))+')';ctx.lineWidth=6;ctx.stroke();
        }
      }
      /* the pointer under the tuned stop */
      x=SX[sel]+SWS[sel]/2;
      ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(x,101);ctx.lineTo(x-9,113);ctx.lineTo(x+9,113);ctx.closePath();ctx.fill();
    }
    function drawWave(i){
      var T=TYPES[i],k=2*Math.PI/T.lam,ph=VS*st.clock,x,y,p,col=i===3?rainbow(WX0,WX1):T.col,rx=WX0+4,ry=168;
      txt(T.n,18,138,22,'#3a2418','left');
      line2(WX0,WY,WX1,WY,'rgba(110,67,38,.3)',2,[6,6]);
      ctx.lineJoin='round';ctx.lineCap='round';
      for(p=0;p<2;p++){
        if(p===0&&T.lam<14)continue;
        ctx.strokeStyle=p?col:'rgba(255,255,255,.9)';ctx.lineWidth=p?(T.lam<14?3:5):9;
        ctx.beginPath();
        for(x=WX0;x<=WX1;x+=1){y=WY-WA*Math.sin(k*(x-WX0-ph));if(x===WX0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
        ctx.stroke();
      }
      /* a ruler: the length of one wavelength */
      line2(rx,ry,rx+T.lam,ry,'#17395c',3);line2(rx,ry-6,rx,ry+6,'#17395c',3);line2(rx+T.lam,ry-6,rx+T.lam,ry+6,'#17395c',3);
      if(T.lam>=100)txt('one wavelength',rx+T.lam/2,ry-9,17,'#17395c','center');
      else txt('one wavelength',rx+T.lam+10,ry+6,17,'#17395c','left');
      /* the red dot rides the end of the wave: it wobbles faster when the waves are shorter */
      y=WY-WA*Math.sin(k*(WX1-WX0-ph));
      line2(WX1,WY-WA-8,WX1,WY+WA+8,'rgba(110,67,38,.35)',2,[4,4]);
      circ(WX1,y,7,'#e2574c','#ffffff',2);
    }
    function drawUse(i){
      var T=TYPES[i];
      icon(i,352,152,1);
      if(T.care){
        rr2(398,136,108,30,10);ctx.fillStyle='#f29a1f';ctx.fill();
        ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(417,140);ctx.lineTo(429,162);ctx.lineTo(405,162);ctx.closePath();ctx.fill();
        txt('!',417,160,17,'#c9680a','center');
        txt('Careful!',469,157,17,'#ffffff','center');
      }else{
        rr2(398,136,108,30,10);ctx.fillStyle='#5fa84f';ctx.fill();
        ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';
        ctx.beginPath();ctx.moveTo(407,152);ctx.lineTo(414,159);ctx.lineTo(425,143);ctx.stroke();
        txt('Useful',469,157,17,'#ffffff','center');
      }
      txt(T.use[0],302,208,17,'#3a2418','left');
      txt(T.use[1],302,230,17,T.care?'#b04a2f':'#3a2418','left');
    }
    function pips(x,y,on,col){
      for(var i=0;i<7;i++){rr2(x+i*22,y-14,18,16,5);ctx.fillStyle=i<on?col:'#e6dcc4';ctx.fill();ctx.strokeStyle='rgba(110,67,38,.4)';ctx.lineWidth=1.5;ctx.stroke();}
    }
    function drawInfo(i){
      var T=TYPES[i];
      txt('Wavelength',14,263,17,'#4a2410','left');pips(134,263,7-i,'#3f87c9');
      txt('Frequency',14,287,17,'#4a2410','left');pips(134,287,i+1,'#e2574c');
      rr2(12,293,186,25,9);ctx.fillStyle='#fff2c2';ctx.fill();ctx.strokeStyle='#c98a14';ctx.lineWidth=2;ctx.stroke();
      txt('Same speed for all',105,311,17,'#7a4a00','center');
      txt('about 300 000 km every second',14,334,17,'#4a2410','left');
      txt('Size of one wave:',304,264,17,'#6e4326','left');
      txt(T.size[0],304,290,17,'#3a2418','left');txt(T.size[1],304,314,17,'#3a2418','left');
    }
    function drawRace(){
      var t=st.rt,xf=RX0+RV*t,arrived=xf>=RXF,sel=viewPos()-1,k,cy,T,x,u,y,lam,col;
      for(k=0;k<7;k++){
        cy=LY0+k*LH+LH/2;T=TYPES[k];lam=T.lam;
        rr2(12,cy-13,80,26,9);ctx.fillStyle=T.col;ctx.fill();
        txt(T.s,52,cy+6,17,'#ffffff','center');
        rr2(LX0,cy-13,410,26,9);ctx.fillStyle=k===sel?'rgba(255,236,160,.98)':'rgba(255,253,246,.92)';ctx.fill();
        ctx.strokeStyle=k===sel?'#c98a14':'#d9c09a';ctx.lineWidth=k===sel?3:1.5;ctx.stroke();
        ctx.save();ctx.beginPath();ctx.rect(RX0-2,cy-14,412,28);ctx.clip();
        col=k===3?'#f2a81d':T.col;
        ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineJoin='round';ctx.lineCap='round';
        ctx.beginPath();
        for(x=Math.max(RX0-2,xf-RL);x<=Math.min(510,xf);x+=1){
          u=(x-(xf-RL))/RL;y=cy-9*Math.pow(u,.6)*Math.sin(2*Math.PI*(x-xf)/lam);
          if(x===Math.max(RX0-2,xf-RL))ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();ctx.restore();
        if(arrived){
          circ(494,cy,9,'#5fa84f','#ffffff',2);
          ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(489,cy);ctx.lineTo(493,cy+4);ctx.lineTo(500,cy-5);ctx.stroke();
        }
      }
      /* the finish line */
      for(k=0;k<14;k++){ctx.fillStyle=k%2?'#17395c':'#ffffff';ctx.fillRect(RXF+2,LY0+k*LH/2,7,LH/2);}
      txt(arrived?'A tie! Really: 300 000 km every second.':'Slowed down a lot, so we can watch!',260,335,17,arrived?'#2e8a4f':'#4a2410','center');
    }
    function bannerText(){
      if(st.msgT>0&&st.msg)return {s:st.msg,c:st.good?'#2e8a4f':'#b04a2f'};
      if(st.game)return {s:'Job '+(st.game.i+1)+'/3: '+TYPES[st.game.jobs[st.game.i]].job,c:'#17395c'};
      if(st.tour)return {s:'Touring the family: '+(st.tour.idx+1)+' of 7',c:'#17395c'};
      return {s:'Turn the knob, or press TUNE IN!',c:'#6e4326'};
    }

    api.onDraw(function(){
      var i,b,face,s,bounce,shake=st.shake>0?Math.sin(st.shake*60)*3:0;
      /* the rooftop floor and the workbench */
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,0);ctx.lineTo(i*80-20,340);ctx.stroke();}
      ctx.fillStyle='rgba(60,30,10,.2)';rr2(6,112,508,228,16);ctx.fill();
      ctx.fillStyle='#f7ead0';rr2(4,108,512,230,16);ctx.fill();ctx.strokeStyle='#d9c09a';ctx.lineWidth=3;ctx.stroke();
      /* the banner and Biscuit */
      b=bannerText();
      rr2(8+shake,4,452,34,12);ctx.fillStyle='rgba(255,246,230,.96)';ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt(b.s,234+shake,28,19,b.c,'center');
      face=st.cel>0?'cheer':(st.shake>0?'think':(st.tour?'wow':'happy'));
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0;
      s=spr(face);if(s)ctx.drawImage(s,468,2-bounce,46,46);
      drawBar();
      i=viewPos()-1;
      if(st.race){drawRace();}
      else{
        rr2(10,114,282,126,12);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#cfae86';ctx.lineWidth=2;ctx.stroke();
        rr2(298,114,212,126,12);ctx.fillStyle='#fffdf6';ctx.fill();ctx.stroke();
        drawWave(i);drawUse(i);drawInfo(i);
      }
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      if(p==='radio')return 'You guessed <b>radio waves</b>, and you were right! In the toy, radio waves were long and stretched out. Gamma rays were a tight squiggle, and light was in the middle. (The toy squeezes the real sizes to fit.)';
      if(p==='light')return 'You guessed <b>visible light</b>. Not this time! In the toy, light sat in the middle. Radio waves were the longest and gamma rays the shortest. (The toy squeezes the real sizes to fit.) A guess is how every scientist starts.';
      return 'You guessed <b>gamma rays</b>. Not this time! They sound so powerful, but in the toy their waves were the SHORTEST. Radio waves were the longest. (The toy squeezes the real sizes to fit.) A guess is how every scientist starts.';}},
    {who:'zara',face:'cheer',say:'The whole family is the {{electromagnetic}} {{spectrum}}. Longest wave to shortest: {{radio-wave|radio waves}}, {{microwave|microwaves}}, {{infrared}}, visible light, {{ultraviolet}}, {{x-ray|X-rays}}, gamma rays.'},
    {who:'noor',face:'wow',say:'So our rainbow is only a tiny slice! And Sami’s thermometer sat in the {{infrared}} slice, just beyond red. It is the same kind of invisible wave that heated the tank lid!'},
    {who:'zara',face:'smug',say:'Family rules! All are transverse waves, which wobble sideways like our rope. All carry energy. And all can cross empty space, just like sunshine does.'},
    {who:'zara',face:'cheer',say:'And a surprise: in empty space they ALL travel at the same speed, about 300 000 km every second. Switch on the speed race and they arrive together! What changes is the wavelength. The toy slows them down a lot.'},
    {who:'zara',face:'think',say:'Careful: radio waves are NOT sound waves. Sound needs air or another material to travel through. Radio waves can cross empty space. The radio set turns them into sound at the end.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Each member has jobs. {{radio-wave|Radio waves}} carry radio, TV and some phone signals. {{microwave|Microwaves}} warm roti and link satellites and phones. {{infrared}} runs the remote. Light lets us see.'},
    {who:'zara',face:'think',say:'The short end needs care. {{ultraviolet|UV}} kills germs, but too much burns skin and eyes. {{x-ray|X-rays}} show bones, and gamma rays treat cancer, but too much harms cells. So we use small amounts, with care.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why can we not SEE infrared or X-rays?',a:'Our eyes only react to a thin slice of the family: the colours from red to violet. Other waves do not make our eyes react. But a thermometer, a phone camera or an X-ray machine can catch them.'},
    {q:'If they all travel at the same speed, what makes them different?',a:'Their {{wavelength|wavelengths}}. In empty space every member goes the same distance each second. A shorter wave means more waves go past each second. That is a higher {{frequency}}. Watch the red dot on the toy’s wave: it wobbles faster for short waves.'},
    {q:'Does a microwave oven make my food radioactive?',a:'No. “Radioactive” means giving out harmful rays by itself, and the roti does not do that. Its water {{absorb|absorbs}} the microwaves and warms up. When the oven stops, the waves stop, and nothing is left behind.'},
    {q:'If X-rays and gamma rays can harm us, why do doctors use them?',a:'The amount matters. One X-ray picture is a very small amount, and it can show a broken bone that nobody can see. Gamma rays, aimed with great care, can kill the cells of a cancer. The staff stand behind screens because they work with them all day.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'order',c:'ws-spectrum',uses:['radio-wave','ultraviolet'],q:'Put these waves in order, from the LONGEST wavelength to the SHORTEST.',
      items:['Radio waves','Infrared','Visible light','Ultraviolet','Gamma rays'],
      why:'The family runs from the longest waves (radio waves) to the shortest (gamma rays). Visible light is in the middle, with infrared on its long side and ultraviolet on its short side.'},
    {type:'teach',c:'ws-spectrum',q:'(Biscuit hears music on the radio and asks: “Mrrow? Are radio waves a kind of sound?”) What do you teach her?',
      opts:[{t:'Yes. Radio waves are sound waves in the air',m:'ws-radio-sound'},{t:'No, but they are slower than light waves',m:'ws-radio-slower'},'No. They are electromagnetic, like light'],a:2,
      why:'Radio waves are not sound. They belong to the electromagnetic family, cross empty space, and travel at the same speed as light. The radio set changes them into sound.'},
    {type:'fill',c:'ws-spectrum',uses:['electromagnetic'],q:'Radio waves, light and X-rays are all members of one family. It is called the ___ spectrum.',
      bank:['magnetic','electromagnetic','radioactive'],a:'electromagnetic',
      why:'The whole family is the electromagnetic spectrum. Radio waves, light and X-rays are all members of it.'},
    {c:'ws-uses',uses:['ultraviolet'],q:'Sami says: “We cannot see ultraviolet, so it cannot hurt us. I do not need a hat.” Is he right?',
      opts:[{t:'Right. Waves that we cannot see cannot hurt us',m:'ws-xuv-harmless'},'No. Too much ultraviolet burns skin and eyes',{t:'Right. Only waves that feel hot can hurt us',m:'ws-xuv-harmless'}],a:1,
      why:'Ultraviolet is invisible, and we cannot feel it burning us. But too much of it harms skin and eyes. That is why we wear hats, sit in the shade and use sun cream.'},
    {type:'num',c:'ws-spectrum',q:'Light crosses empty space at about 300 thousand km every second. A radio wave leaves at the same moment. How far does it go in that second?',
      a:300,unit:'thousand km',min:0,max:500,step:50,wrong:{'100':'ws-radio-slower','150':'ws-radio-slower','200':'ws-radio-slower'},
      why:'All electromagnetic waves, radio waves too, travel at the same speed in empty space: about 300 000 km every second. Only their wavelengths differ.'},
    {c:'ws-uses',uses:['microwave'],q:'Sami says the roti from the microwave oven is now “radioactive”, which means it gives out harmful rays by itself. Is he right?',
      opts:['No. The waves only warm it, then they stop',{t:'Yes. Microwaves make food radioactive',m:'ws-microwave-radioactive'},{t:'No, but the waves stay inside it for a while',m:'ws-microwave-radioactive'}],a:0,
      why:'The water in the roti absorbs the microwaves, so the roti warms up. When the oven stops, the waves stop. Nothing is left behind, so the roti is safe to eat (once it has cooled a little!).'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {c:'ws-spectrum',q:'Two astronauts float in space with no air between them. Can a radio message get from one to the other?',opts:[{t:'No. Radio is sound, so it needs air',m:'ws-radio-sound'},'Yes. Radio waves can cross empty space','No. Only light we can see can cross it'],a:1,why:'Radio waves are electromagnetic waves, not sound. They cross empty space, and the radio set turns them into sound.'},
    {c:'ws-spectrum',q:'Noor says: “Gamma rays are very powerful, so they must have the longest waves of all.” What is true?',opts:[{t:'Yes, the strongest waves are always longest',m:'ws-gamma-longest'},'No, every wave in the family is the same length','No, gamma rays have the shortest waves of all'],a:2,why:'Gamma rays are at the short end of the family. Radio waves are the longest.'},
    {c:'ws-uses',q:'A hospital uses gamma rays to kill germs on tools. Why must people stay out of the way while it happens?',opts:[{t:'They need not: unseen rays cannot hurt them',m:'ws-xuv-harmless'},'Too much of these rays harms living cells','The rays are very loud and can hurt ears'],a:1,why:'We cannot see or feel gamma rays, but too much of them harms living cells. So people keep away.'},
    {type:'fill',c:'ws-uses',q:'Aisha has hurt an arm. The doctor wants a picture of the bones inside it, so the doctor uses ___.',bank:['X-rays','microwaves','radio waves'],a:'X-rays',why:'X-rays can show the bones inside the body. Only a small amount is used.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'ws-spectrum',q:'Zara lists three waves: a radio signal, a hospital X-ray and the ultraviolet in sunshine. Which one has the LONGEST wavelength?',
      opts:[{t:'The X-ray, because it is the strongest',m:'ws-gamma-longest'},'The radio signal',{t:'All three have the same wavelength'}],a:1,
      why:'The radio signal has the longest wavelength of the three. Ultraviolet is shorter, and X-rays are shorter still. Powerful waves are not long. And a shared speed does not mean a shared wavelength.'},
    {c:'ws-spectrum',q:'A TV remote sends infrared. A lamp gives out visible light. How are they related?',
      opts:[{t:'They are not related. Only the lamp gives out light waves',m:'ws-only-visible'},{t:'Infrared is just heat, not a wave at all'},'Both are waves in the same electromagnetic family'],a:2,
      why:'Infrared and visible light are both members of the electromagnetic family. Infrared has the longer wavelength, and our eyes cannot see it.'},
    {c:'ws-uses',q:'A dentist takes an X-ray picture of Noor’s tooth, then steps behind a screen. Why does the dentist do that?',
      opts:['Too much X-ray harms cells over a whole day',{t:'X-rays are harmless, so the screen is for the camera',m:'ws-xuv-harmless'},{t:'X-rays only harm people who are already ill'}],a:0,
      why:'One X-ray picture is a very small amount, so Noor is safe. But too much X-ray harms cells. The dentist takes many pictures every day, so the dentist stays behind a screen.'},
    {type:'num',c:'ws-spectrum',q:'The family has seven members: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. How many of them are invisible to our eyes?',
      a:6,unit:'members',min:0,max:7,step:1,
      why:'Only visible light can be seen by our eyes. The other six are invisible: radio waves, microwaves, infrared, ultraviolet, X-rays and gamma rays.'}
  ],

  gadget:{id:'spectrum',name:'Wave Family Strip',line:'Back home, Khala Zara pins a long strip of seven names to the wall. “The wave family photo,” she says. “Only one member is showing off in colour. The other six are shy.”'},

  /* the cliffhanger: leads into chapter 6 (sound, the echo on the tank) */
  next:{
    beats:[
      {who:'narrator',scene:'station',say:'The evening glowed gold at the railway station. “We solved the rainbow!” Sami shouted. Noor punched the air. Zara raised her chai mug. Biscuit pretended she had known all along.'},
      {who:'gurgle',face:'cheer',say:'Hrooo-HROOO!'},
      {who:'narrator',say:'Mr Gurgle had puffed out his chest on the station clock, and that was his proud coo. A moment later the very same coo came back from the far end of the platform. Late, and a little quieter.'},
      {who:'sami',face:'worry',say:'Khala... is something copying Mr Gurgle?'}
    ],
    teaser:'A coo that comes back late…'
  }
});
})();
