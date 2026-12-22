/* Physics Lab: chapter 1 of "The Case of the Rainbow Spanner", "The Wobbling Rope" (what a wave carries, amplitude, wavelength, frequency).
   World 3 "Waves, Light & Sound", room 3.1. Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'wave',w:'wave',say:'WAYV',room:'3.1',mean:'A wobble that travels from one place to another and carries energy with it. The rope or the water only wobbles on the spot. It does not travel along.',ex:'The wave ran along the rope, but the rope stayed in Sami’s hand.',root:'From an old English word, "wafian", which means to wave the hand. A wave moves back and forth.',ur:'موج',formal:'A wave transfers energy from one place to another without transferring matter. In a transverse wave (a rope, water ripples, light) the vibrations are at right angles to the direction the wave travels. In a longitudinal wave (sound, a pushed spring) they are along the direction of travel.'});
PL.word({id:'amplitude',w:'amplitude',say:'AM-plih-tyood',room:'3.1',mean:'The biggest distance a point on the wave moves away from its resting place. A bigger shake makes a bigger amplitude, so a taller wave.',ex:'A big shake gave the rope wave a big amplitude.',root:'From the Latin "amplus", which means "large". Think of an amplifier, which makes sounds bigger.',ur:'ارتعاش کی وسعت',formal:'The amplitude of a wave is the maximum displacement of a point on the wave from its rest (undisturbed) position. For a wave on a rope, it is the height of a crest above the rest line. It is measured in metres.'});
PL.word({id:'wavelength',w:'wavelength',say:'WAYV-length',room:'3.1',mean:'The distance from one crest (the top of a wave) to the next crest. It is the length of one whole wave.',ex:'The crests were 3 metres apart, so the wavelength was 3 metres.',root:'Just "wave" and "length". It is the length of one wave.',ur:'طول موج',formal:'The wavelength is the distance between two matching points on neighbouring waves, for example crest to crest or trough to trough. It is measured in metres. Its symbol is the Greek letter lambda.'});
PL.word({id:'frequency',w:'frequency',say:'FREE-kwun-see',room:'3.1',mean:'How many whole waves pass a point every second. A quick shake makes a high frequency.',ex:'The ribbon bobbed twice every second, so the frequency was two.',root:'From the Latin "frequens", which means "often". High frequency means it happens often.',ur:'تعدد',formal:'The frequency of a wave is the number of complete waves that pass a point each second. It equals the number of vibrations the source makes each second. It is measured in hertz (Hz).'});
PL.word({id:'hertz',w:'hertz',say:'HURTS',room:'3.1',mean:'The unit for frequency. One hertz is one wave every second. We write it Hz.',ex:'The ribbon bobbed 3 times a second, so the frequency was 3 hertz.',root:'Named after Heinrich Hertz, a German scientist who made the first radio waves on purpose, in 1887.',ur:'ہرٹز',formal:'The hertz (Hz) is the SI unit of frequency. 1 Hz is one cycle, or one complete wave, each second. 1 kHz is 1000 Hz.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'wr-wave',name:'Waves carry energy, not material',world:'wave',room:'3.1',
  sum:'A wave carries energy from place to place, without carrying the material along. A rope (or water) only wobbles on the spot while the pattern travels. In a transverse wave (rope, water ripples, light) the wobble is at right angles to the way the wave travels. In a longitudinal wave (sound, a pushed spring) it is along the way the wave travels.',
  dinner:'When a ripple crosses a pond, a floating leaf just bobs up and down. Why does the ripple not carry the leaf to the edge? And what DID travel across the pond? (Energy did, not the water.)',
  home:'Float a small cork or a dry leaf in a washing-up bowl of water. Tap the water gently with one finger at one side, again and again. The ripples reach the edge of the bowl, but the cork only bobs up and down near the middle.'});
NEXT.concept({id:'wr-measure',name:'Amplitude, wavelength and frequency',world:'wave',room:'3.1',
  sum:'Amplitude is the biggest distance a point moves from its rest position, so a bigger shake makes a taller wave. Wavelength is the distance from one crest to the next. Frequency is how many waves pass a point each second, in hertz. If the wave speed is fixed, a higher frequency means a shorter wavelength: speed = frequency × wavelength.',
  dinner:'On a long rope, how can you make shorter waves without changing the rope? (Shake faster.) Why do the waves get shorter when their speed has not changed?',
  home:'Tie one end of a long rope to a chair leg and hold the other end. Shake it up and down slowly, then twice as fast, and count how many waves fit along the rope. Faster shaking squeezes in more, shorter waves. Tie a ribbon on: it only bobs.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'wr-rope-travels',c:'wr-wave',
  kid:'Lots of people think the rope runs along with the wave. But every bit of rope only moves up and down, and stays where it is. The wave is the pattern that travels, and the energy goes with it.',
  parent:'Your child thinks the material (the rope, or the water) travels along with the wave, instead of only wobbling on the spot while the energy moves on.',
  talk:'Tie a sock to the middle of a long skipping rope on the floor and shake one end. Ask: “Did the sock travel to the far end, or did it only bob up and down?”'});
NEXT.misc({id:'wr-water-shore',c:'wr-wave',
  kid:'Lots of people think a sea wave carries the water to the beach. But far out at sea, the water just bobs up and down as the wave goes by. The wave carries energy to the shore, not the sea itself.',
  parent:'Your child thinks the water in a wave travels along with it, so that waves carry water to the shore.',
  talk:'Watch a toy duck in the bath, or a leaf on a pond, when a ripple passes. Ask: “Does it travel with the ripple, or does it only bob?”'});
NEXT.misc({id:'wr-bigger-faster',c:'wr-measure',
  kid:'Lots of people think a bigger or harder shake sends the wave along faster. But a bigger shake only makes a TALLER wave. How fast the wave runs depends on the rope, not on how you shake it.',
  parent:'Your child thinks shaking harder (or quicker) makes the wave travel faster. The speed is set by the material the wave travels along.',
  talk:'Ask a friend to hold the far end of a long rope. Shake gently, then hard, and count “one, two, three” until the wave arrives. Ask: “Did the harder shake arrive sooner?”'});
NEXT.misc({id:'wr-faster-longer',c:'wr-measure',
  kid:'Lots of people think shaking faster makes longer waves. It is the other way round! The waves run at the same speed, so a faster shake squeezes more waves into the same rope, and each one is shorter.',
  parent:'Your child thinks a higher frequency gives a longer wavelength. When the wave speed is fixed, a higher frequency gives a shorter wavelength.',
  talk:'Shake a rope slowly, then quickly. Ask: “When are the waves closer together? Which shake makes more waves every second?”'});
NEXT.misc({id:'wr-amp-wavelength',c:'wr-measure',
  kid:'Lots of people mix up amplitude and wavelength. Amplitude is how far UP the wave goes from the rest line. Wavelength is how far apart the crests are, ALONG the rope. One is up and down. The other is along.',
  parent:'Your child mixes up amplitude (the height from the rest line) with wavelength (the distance along the wave, from one crest to the next).',
  talk:'Draw a wave on paper. Ask your child to point UP AND DOWN for the amplitude and SIDEWAYS for the wavelength.'});
NEXT.misc({id:'wr-freq-height',c:'wr-measure',
  kid:'Lots of people think frequency is how tall the wave is. But frequency counts how many waves pass every second. The height is the amplitude. You can shake very fast with tiny waves, or slowly with huge ones.',
  parent:'Your child links frequency with how tall the wave is. Frequency counts waves per second. The height is the amplitude.',
  talk:'Clap fast but softly, then slowly but loudly. Ask: “Which clapping has the higher frequency? Which has the bigger shake?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var V=6,FLAGM=9,FRONT=FLAGM/V;            /* wave speed 6 m/s; the flag stands 9 m from the hand; the wave front reaches it after 1.5 s */
function r2(x){return Math.round(x*100)/100;}
function ampOf(size){return Math.round(.2*size*10)/10;}      /* Shake size 1 to 4 gives 0.2, 0.4, 0.6, 0.8 m */
function lamOf(hz){return r2(V/hz);}                         /* Shake speed 1 to 4 hertz gives 6, 3, 2, 1.5 m */
function times(n){return n===1?'1 time':n+' times';}
function nums(L){L=L||{};var sz=L.size||2,hz=L.hz||2;return {size:sz,hz:hz,amp:ampOf(sz),lam:lamOf(hz)};}

/* tiny pictures for the prediction buttons: a rope, Noor’s bright ribbon, and an arrow for where it goes */
function pth(d,col){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';}
function ropeIcon(kind){
  var rope='<path d="M4 64 Q16 42 28 64 T52 64 T76 64 T98 64" fill="none" stroke="#8a5530" stroke-width="6" stroke-linecap="round"/>';
  var bow='<g transform="translate(50 64)"><path d="M0 0 L-14 -9 L-14 9Z M0 0 L14 -9 L14 9Z" fill="#ff3d8b" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><circle r="5" fill="#c2185b" stroke="#fff" stroke-width="2"/></g>';
  var arr;
  if(kind==='bob')arr=pth('M50 14 V44 M42 24 L50 14 L58 24 M42 34 L50 44 L58 34','#3f87c9');
  else if(kind==='ride')arr=pth('M14 30 H84 M74 21 L85 30 L74 39','#e2574c');
  else arr=pth('M12 38 L32 16 L52 38 L72 16 M64 14 L74 15 L73 26','#e2574c');
  return '<svg viewBox="0 0 100 100" aria-hidden="true">'+rope+bow+arr+'</svg>';
}

NEXT.episode({
  id:'wave-rope',title:'The Wobbling Rope',world:'wave',guest:'leila',room:'3.1',
  concepts:['wr-wave','wr-measure'],
  words:['wave','amplitude','wavelength','frequency','hertz'],

  /* 1. the story hook: picks up right after the rainbow on the wall. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The tiny rainbow had faded from the wall. Sami still stared at the spot. Biscuit stared at it too. She was waiting for the light to come back, and she was ready to be very cross with it.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Here is a clue, children. Rainbows are all about light. And light is a <b>wave</b>.'},
    {who:'sami',face:'wow',say:'A wave? Like at the sea? A wave of WHAT? Water? There is no water in a spanner! Is the light wet?'},
    {who:'noor',face:'smug',say:'Obviously a wave is water, Sami. The sea sends big waves up the beach. They carry the water to the shore. It is in a book. With a picture.'},
    {who:'leila',face:'happy',say:'Hi! I am Leila, from the flat upstairs. I heard thumping and came to look. Waves? I play with those every day!'},
    {who:'narrator',say:'Khala Zara dragged a very long rope out from under the charpai. “Spare rope. For emergencies.” Nobody asked what kind. She tied one end to the water tank, far across the roof, and gave the other end to Sami.'},
    {who:'narrator',say:'Noor tied her bright ribbon on the rope. Mr Gurgle hopped on for a better view. “Hroo.” Sami gave one big shake. FLUMP! A bump ran along the rope, and Mr Gurgle shot up like a very surprised cushion.'},
    {who:'sami',face:'wow',say:'Khala! My bump ran all the way along the rope! But the rope in my hand stayed in my hand! So what travelled?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Good question. Keep shaking, Sami, again and again. Watch Noor’s ribbon. Will it ride along with the waves to the tank, or will it do something else?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami shakes the rope up and down, again and again. Noor’s ribbon is tied on the rope. What will the ribbon do while the waves run past it?',
    c:'wr-wave',truth:'bob',
    opts:[
      {k:'bob',label:'Up and down',icon:ropeIcon('bob')},
      {k:'ride',label:'Ride to the tank',icon:ropeIcon('ride'),m:'wr-rope-travels'},
      {k:'both',label:'Up, down and along',icon:ropeIcon('both'),m:'wr-rope-travels'}
    ]
  },
  toyTip:'Press SHAKE and watch the ribbon. Then change the shake, go again, and switch on Show the measurements.',

  /* 3. the toy: a long rope, shaken at the left end. Wave speed is fixed at 6 m/s, so wavelength = 6 divided by the shake speed.
        A SHAKE lasts 6 s, then the rope freezes like a photo (the same photo is the preview before the first shake). */
  toy:function(api){
    var st=api.state;
    var PXM=40,X0=60,XE=520,LM=(XE-X0)/PXM,YB=136,TP=6,TRUN=6,TW=2*Math.PI;
    var RIBM=3,GURM=6.5,XA=260,YBR=186,TAPE=220;
    ['happy','wow','cheer'].forEach(function(f){ART.charSprite('sami',f,'');ART.charSprite('biscuit',f,'');ART.charSprite('zara',f,'mug');});
    ['happy','wow'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    st.size=2;st.hz=2;st.meas=false;st.sawM=false;st.clock=0;st.runs=0;st.sizeSet={};st.hzSet={};
    function reset(){st.mode='idle';st.t=TP;st.cel=0;st.flash=0;st.arr=false;st.hroo=0;st.cooed=false;st.ping=0;}
    reset();
    api.cleanup=function(){reset();};

    /* the maths of the wave: a point xm metres from the hand starts to move xm/V seconds after the hand does */
    function sx(xm){return X0+xm*PXM;}
    function apx(){return ampOf(st.size)*PXM;}
    function dsp(xm,t){var tt=t-xm/V;return tt<=0?0:apx()*Math.sin(TW*st.hz*tt);}
    function bobs(t){var rt=t-RIBM/V;return rt<=0?0:Math.floor(st.hz*rt+1e-9);}
    function crests(t){var o=[],lam=V/st.hz,n,xm;for(n=0;n<60;n++){xm=V*t-(n+.25)*lam;if(xm<0)break;if(xm<=LM)o.push(xm);}return o.reverse();}

    function go(){reset();st.mode='run';st.t=0;SFX.whoosh();}
    function change(){reset();SFX.pop();}
    function finish(){
      var hz=st.hz,hint;
      st.mode='done';st.t=TP;st.flash=.4;st.cel=2;st.runs++;st.sizeSet[st.size]=1;st.hzSet[hz]=1;
      SFX.ding();
      if(!st.sawM)hint='Now switch on “Show the measurements”.';
      else if(Object.keys(st.hzSet).length<2)hint='Now try a different Shake speed.';
      else if(Object.keys(st.sizeSet).length<2)hint='Now try a different Shake size.';
      else hint='Look at the numbers. What stays the same?';
      api.say('The front of the wave reached the 9 m flag in <b>'+FRONT+' s</b>. The ribbon bobbed <b>'+times(hz)+'</b> every second, but it never left its place. '+hint,'zara');
      api.ran({size:st.size,amp:ampOf(st.size),hz:hz,lam:lamOf(hz),speed:V,arrive:FRONT,runs:st.runs,sawM:st.sawM,sizes:Object.keys(st.sizeSet).length,hzs:Object.keys(st.hzSet).length});
    }

    api.stepper('Shake size',1,4,2,function(v){st.size=v;change();});
    api.stepper('Shake speed',1,4,2,function(v){st.hz=v;change();});
    api.button('👋 SHAKE!',go,'go big');
    api.toggle('📏 Show the measurements',function(on){st.meas=on;if(on)st.sawM=true;SFX.pop();});

    api.onTick(function(dt){
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.flash>0)st.flash-=dt;
      if(st.hroo>0)st.hroo-=dt;
      if(st.ping>0)st.ping-=dt;
      if(st.mode==='run'){
        var t0=st.t;st.t+=dt;
        if(!st.cooed&&st.t>=GURM/V){st.cooed=true;st.hroo=1;SFX.coo();}
        if(!st.arr&&st.t>=FRONT){st.arr=true;SFX.pop();}
        if(bobs(st.t)>bobs(t0))st.ping=.2;
        if(st.t>=TRUN)finish();
      }
    });

    /* ---------- drawing ---------- */
    function spr(who,f,h){var s=ART.charSprite(who,f,h||'');return s.complete&&s.naturalWidth?s:null;}
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function fit(s,maxw,size){ctx.font='800 '+size+'px Quicksand, sans-serif';while(size>17&&ctx.measureText(s).width>maxw){size--;ctx.font='800 '+size+'px Quicksand, sans-serif';}return size;}
    function tile(x,y,w,col,s){
      rr2(x,y,w,28,9);ctx.fillStyle='rgba(255,253,246,.96)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();
      txt(s,x+14,y+20,fit(s,w-24,19),'#3a2418','left');
    }
    function ribbon(x,y){
      var fl=Math.sin(st.clock*9)*2;
      ctx.save();ctx.fillStyle='#ff3d8b';ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(x-3,y+3);ctx.lineTo(x-10+fl,y+26);ctx.lineTo(x-3+fl,y+22);ctx.lineTo(x+1,y+29);ctx.lineTo(x+4,y+3);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-15,y-10);ctx.lineTo(x-15,y+10);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+15,y-10);ctx.lineTo(x+15,y+10);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.restore();
      circ(x,y,5,'#c2185b','#ffffff',2);
    }
    function rope(t){
      var px,y,k;
      ctx.lineJoin='round';ctx.lineCap='round';
      ctx.beginPath();
      for(px=X0;px<=XE;px+=2){y=YB-dsp((px-X0)/PXM,t);if(px===X0)ctx.moveTo(px,y);else ctx.lineTo(px,y);}
      ctx.strokeStyle='rgba(60,30,10,.28)';ctx.lineWidth=9;ctx.save();ctx.translate(0,4);ctx.stroke();ctx.restore();
      for(k=0;k<3;k++){
        ctx.strokeStyle=k===0?'#6e4326':(k===1?'#c98a4f':'#f0d9a8');ctx.lineWidth=k===0?8:(k===1?5:2.5);
        if(k===2)ctx.setLineDash([3,7]);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    function flag(){
      var x=sx(FLAGM);
      line2(x,70,x,TAPE,'#6e4326',3);
      ctx.fillStyle='#f2b134';ctx.beginPath();ctx.moveTo(x,70);ctx.lineTo(x+24,78);ctx.lineTo(x,86);ctx.closePath();ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=2;ctx.stroke();
      txt('9 m',x+28,86,17,'#4a2410','left');
    }
    function tape(){
      var i,x;
      rr2(X0-6,TAPE,XE-X0+12,28,6);ctx.fillStyle='#f6d36e';ctx.fill();ctx.strokeStyle='#b8872a';ctx.lineWidth=2;ctx.stroke();
      for(i=0;i<=11;i++){x=sx(i);line2(x,TAPE+2,x,TAPE+(i%2?8:11),'#8a5530',2);}
      [0,2,4,6,8,10].forEach(function(m){txt(String(m),sx(m),TAPE+25,17,'#4a2410','center');});
      txt('m',sx(11.1),TAPE+25,17,'#4a2410','center');
    }
    /* behind the rope: the resting line and the edges of the wave */
    function guides(){
      var a=apx();
      line2(X0,YB,XE,YB,'rgba(60,40,20,.5)',2,[3,6]);
      line2(X0,YB-a,XE,YB-a,'rgba(42,106,166,.85)',2,[8,6]);
      line2(X0,YB+a,XE,YB+a,'rgba(42,106,166,.85)',2,[8,6]);
    }
    /* in front of the rope: a dot on every crest, the amplitude arrow, and (on the photo) the wavelength */
    function measures(t,frozen){
      var a=apx(),cr=crests(t),i,x1,x2,cy,lam=V/st.hz;
      for(i=0;i<cr.length;i++)circ(sx(cr[i]),YB-a,5.5,'#e2574c','#ffffff',2);
      arrow(XA,YB,XA,YB-a,'#2a6aa6',4);
      chip(ampOf(st.size)+' m',XA,YB-a-12,'center','rgba(255,253,246,.96)','#2a6aa6',18);
      if(frozen&&cr.length>1){
        x1=sx(cr[0]);x2=sx(cr[1]);cy=YB-a;
        line2(x1,cy+7,x1,YBR,'rgba(226,87,76,.75)',2,[4,4]);line2(x2,cy+7,x2,YBR,'rgba(226,87,76,.75)',2,[4,4]);
        arrow((x1+x2)/2,YBR,x1,YBR,'#e2574c',3);arrow((x1+x2)/2,YBR,x2,YBR,'#e2574c',3);
        chip(r2(lam)+' m',(x1+x2)/2,YBR+22,'center','rgba(255,253,246,.96)','#b03a30',18);
      }
    }
    function panelTiles(t){
      var rt=t-RIBM/V,c,sp=st.hz+' × '+r2(V/st.hz)+' = '+V+' m/s';
      if(st.mode==='idle')c='Bobs in 1 s: ?';
      else if(rt<1)c='Counting bobs: '+bobs(t);
      else c='Bobs in 1 s: '+st.hz;
      tile(62,254,222,'#2a6aa6','Rest to crest: '+ampOf(st.size)+' m');
      tile(292,254,222,'#e2574c','Crest to crest: '+r2(V/st.hz)+' m');
      tile(62,286,222,'#2e8a4f',c);
      tile(292,286,222,'#e08a1e','Speed: '+sp);
    }

    api.onDraw(function(){
      var run=st.mode==='run',frozen=!run,t=st.t,i,g,fy,rx,ry,gx,gy,ang,gs,s,face,a=apx();
      /* sky, a soft skyline, the parapet wall and the rooftop floor */
      g=ctx.createLinearGradient(0,0,0,190);g.addColorStop(0,'#8fd0f4');g.addColorStop(1,'#e8f5ff');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,190);
      ctx.fillStyle='rgba(217,139,95,.25)';
      [[6,152,44],[56,160,30],[92,148,46],[144,158,36],[186,162,40],[330,156,38],[372,146,44],[422,158,34],[462,150,50]].forEach(function(b){ctx.fillRect(b[0],b[1],b[2],176-b[1]);});
      cloud(120,62,.8);cloud(250,54,.6);
      ctx.fillStyle='#c97a4e';ctx.fillRect(0,170,520,18);ctx.fillStyle='#e0a276';ctx.fillRect(0,168,520,5);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* the photo frame (when the rope is frozen) */
      if(frozen){
        ctx.save();ctx.setLineDash([10,7]);ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=3;rr2(4,62,512,154,12);ctx.stroke();ctx.restore();ctx.setLineDash([]);
        chip('Photo',72,86,'left','rgba(255,253,246,.9)','#6e4326',17);
      }
      flag();
      if(st.meas)guides();
      /* the ribbon path: it can only move up and down this line */
      line2(sx(RIBM),YB-a-16,sx(RIBM),YB+a+34,'rgba(110,60,30,.45)',2,[3,5]);
      rope(t);
      if(st.meas)measures(t,frozen);
      /* the front of the wave, running along the rope */
      if(run&&V*t<=LM)circ(sx(V*t),YB,6.5,'#ffffff','#e08a1e',3);
      /* Sami and his shaking arm */
      fy=YB-dsp(0,t);
      s=spr('sami',run?'wow':(st.mode==='done'?'cheer':'happy'));
      if(s)ctx.drawImage(s,0,0,s.naturalWidth,s.naturalHeight*.78,0,YB-52,60,78);
      ctx.strokeStyle='#e2574c';ctx.lineWidth=13;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(45,YB+2);ctx.lineTo(X0-8,fy);ctx.stroke();
      circ(X0-2,fy,9,'#c98a5a','#8a5530',2);
      /* the ribbon and Mr Gurgle both ride the rope up and down, and stay in their places */
      rx=sx(RIBM);ry=YB-dsp(RIBM,t);
      if(st.ping>0&&st.meas)circ(rx,ry,12+(1-st.ping/.2)*14,null,'rgba(46,138,79,'+(st.ping/.2)+')',4);
      ribbon(rx,ry);
      gx=sx(GURM);gy=YB-dsp(GURM,t);
      ang=Math.atan2((YB-dsp(GURM+.05,t))-(YB-dsp(GURM-.05,t)),.1*PXM)*.6;
      gs=spr('gurgle',(run&&t>=GURM/V)?'wow':'happy');
      if(gs){ctx.save();ctx.translate(gx,gy);ctx.rotate(ang);ctx.drawImage(gs,-23,-45,46,46);ctx.restore();}
      if(st.hroo>0)chip('HROO!',gx+28,gy-8,'left','#fff6dc','#6e4326',18);
      tape();
      if(st.arr||st.mode==='done')chip(FRONT+' s',sx(FLAGM)+8,TAPE-10,'left','#fff6dc','#8a4a10',18);
      if(st.meas)panelTiles(t);
      /* the clock, the banner, Biscuit and Khala Zara */
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(6,4,112,34,12);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt('⏱ '+(st.mode==='idle'?'0.0':t.toFixed(1))+' s',62,29,22,'#3a2418','center');
      ctx.fillStyle='rgba(255,246,230,.96)';rr2(124,4,336,34,12);ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
      txt(run?'The wave is running…':(st.mode==='done'?'Photo! Look at the waves':'Press SHAKE!'),292,29,20,st.mode==='done'?'#2e8a4f':'#6e4326','center');
      face=run?'wow':(st.mode==='done'?'cheer':'happy');
      s=spr('biscuit',face);if(s)ctx.drawImage(s,468,0+(st.cel>0?-Math.abs(Math.sin(st.cel*9))*4:0),44,44);
      s=spr('zara',face,'mug');if(s)ctx.drawImage(s,2,250-(st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0),48,80);
      txt(run?'Watch the ribbon and Mr Gurgle':(st.mode==='done'?'Change the shake and go again':(st.meas?'Press SHAKE, then count the bobs':'Press SHAKE and watch the ribbon')),290,332,18,'#fff6e8','center');
      /* a camera flash when the photo is taken */
      if(st.flash>0){ctx.fillStyle='rgba(255,255,255,'+(st.flash/.4*.7)+')';ctx.fillRect(0,0,520,340);}
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,n=nums(E.last);
      var head=p==='bob'?'You guessed the ribbon would go <b>up and down</b>. Right!':(p==='ride'?'You guessed the ribbon would <b>ride along</b> to the tank. Not this time!':'You guessed it would go <b>up, down and along</b>. Not quite!');
      return head+' On your last shake it bobbed <b>'+times(n.hz)+' every second</b>. Waves ran past it again and again, but it stayed exactly where Noor tied it.';}},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Each bit of rope only goes up and down, and the next bit copies it a moment later. The <b>pattern</b> runs along the rope. It carries energy (it bounced Mr Gurgle!) but not the rope. A pattern like that is a {{wave}}.'},
    {who:'noor',face:'think',say:'So my book was wrong! A bottle floating far out at sea only bobs up and down as a wave goes by. The wave brings energy to the beach, but the sea does not run there. I am cross with that book AGAIN.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Right, Noor. Our rope wobbles up and down, at right angles to the way the wave runs. That is a <b>transverse</b> wave, like ripples and light. A pushed slinky wobbles along the wave’s way: <b>longitudinal</b>, like sound.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var n=nums(E.last);
      return 'Now your shake. On Shake size '+n.size+', the waves rose <b>'+n.amp+' m</b> above the rope’s resting line. That biggest distance from the resting place is the {{amplitude}}. A bigger shake means a bigger amplitude and a taller wave.';}},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:function(E){
      var n=nums(E.last);
      return 'The distance from one crest (the top of a wave) to the next crest is the {{wavelength}}. On your last shake it was <b>'+n.lam+' m</b>. It goes ALONG the rope. Amplitude goes UP from the resting line. Do not mix them up!';}},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:function(E){
      var n=nums(E.last);
      return 'Now count the ribbon. It bobbed <b>'+times(n.hz)+'</b> in one second. The number of whole waves passing a point each second is the {{frequency}}. We count it in {{hertz|hertz (Hz)}}. So that was <b>'+n.hz+' Hz</b>.';}},
    {who:'leila',face:'cheer',say:'Frequency is my whole life! A flute note shakes many times a second, so it is high. A big drum shakes slowly, so it is low.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:function(E){
      var n=nums(E.last);
      return 'Every time, the front of the wave reached the 9 m flag in 1.5 s. That is a {{speed}} of 6 m/s, however you shook. The rope sets the speed. Speed = frequency × wavelength: '+n.hz+' × '+n.lam+' = 6. So a faster shake makes shorter waves.';}}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the ribbon only go up and down? Nobody is pulling it along!',a:'Each bit of rope is tied to its neighbours. When one bit goes up, it pulls the next bit up a moment later, then lets go. Think of children holding hands in a long line. A jump can run all along the line, but nobody changes places.'},
    {q:'Why does a faster shake make SHORTER waves? The waves still run at the same speed!',a:'That is exactly why! In one second a wave runs 6 m along this rope. If your hand sends one wave in that second, the wave is 6 m long. Send 2 waves and they share the 6 m: 3 m each. Send 4 and each one is only 1.5 m long.'},
    {q:'Can I make the wave run faster by shaking harder?',a:'No. The speed depends on the rope, not on your shake. A tighter rope makes waves run faster. A heavier rope makes them run slower. Shaking harder makes the waves taller. Shaking faster makes more waves every second, so each one is shorter.'},
    {q:'Hertz? Does it hurt?',a:'Ha! No, it does not hurt. It is named after Heinrich Hertz, a German scientist who made the first radio waves on purpose, in 1887. One {{hertz}} is one wave every second. We write it Hz.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'wr-wave',q:'A wave runs along Zara’s rope, from Sami’s hand towards the tank. What travels along the rope?',
      opts:[{t:'Little pieces of rope run from hand to tank',m:'wr-rope-travels'},'The wave pattern travels along, carrying energy',{t:'Nothing travels. The whole rope lifts together'}],a:1,
      why:'The rope only wobbles up and down. What runs along it is the wave pattern, and the energy goes with it. No bit of rope moves along to the tank.'},
    {type:'teach',c:'wr-wave',q:'(Biscuit asks: “Mrrow? A bottle floats far out at sea. Big waves roll past it, but it is not carried to the beach. Why not?”) What do you teach her?',
      opts:[{t:'Waves carry water to the beach, but bottles are too heavy',m:'wr-water-shore'},{t:'The bottle is too small for a wave to move it'},'A wave carries energy, not water, so it just bobs'],a:2,
      why:'A wave carries energy, not water. Far out at sea the water, and a bottle floating on it, just bobs up and down as each wave goes by. The energy reaches the beach, but the sea does not run there.'},
    {type:'fill',c:'wr-measure',uses:['wavelength'],q:'The distance from one crest (the top of a wave) to the next crest is called the ___.',
      bank:['frequency',{t:'amplitude',m:'wr-amp-wavelength'},'wavelength'],a:'wavelength',
      why:'The wavelength is the distance from crest to crest, along the rope. The amplitude is different: it is how far UP the wave goes from the resting line.'},
    {c:'wr-measure',q:'Sami shakes the rope FASTER, with the same size of shake. The waves run at the same speed. What happens to the waves?',
      opts:[{t:'They get longer, as a faster shake pushes them further',m:'wr-faster-longer'},{t:'They get taller, because a quick shake is a big shake',m:'wr-freq-height'},'They get shorter, because more waves are made each second'],a:2,
      why:'The speed stays the same, but your hand makes more waves every second. They share the same stretch of rope, so each one is shorter. The height stays the same, because the shake size did not change.'},
    {type:'num',c:'wr-measure',q:'Zara shakes a different rope. Her hand makes 2 waves every second, and each wave is 4 m long. How fast do the waves run?',
      a:8,unit:'m/s',min:0,max:20,step:1,
      why:'Speed = frequency × wavelength. 2 waves every second, each 4 m long, gives 2 × 4 = 8 m/s.'},
    {think:'Noor says: “If I shake the rope HARDER, my waves will reach the tank sooner.” Is she right?',peek:'No! A harder shake makes taller waves, but they run at the same speed. The rope decides the speed. In our toy, the front of every wave reached the 9 m flag in 1.5 s, whatever the shake size.',c:'wr-measure'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {c:'wr-wave',q:'At a match, people stand up and sit down in turn, so a wave goes round the stadium. What travels round?',opts:[{t:'The people, who move along from seat to seat',m:'wr-rope-travels'},'Only the pattern, while each person stays put','The whole crowd, all standing at the same time'],a:1,why:'Each person only goes up and down at their own seat. The pattern is what travels, just like a wave on a rope.'},
    {c:'wr-wave',q:'A stone drops into a pond. Soon the ripples reach a leaf far away and make it bob. What did the ripples carry to the leaf?',opts:['Energy from the place the stone fell',{t:'Water from the place the stone fell',m:'wr-water-shore'},'Mud stirred up where the stone fell'],a:0,why:'A wave carries energy without carrying the water along. The water by the leaf just bobs on the spot.'},
    {type:'num',c:'wr-measure',q:'Waves run along a rope at 12 m/s. Bilal’s hand makes 4 waves every second. How long is each wave?',a:3,unit:'metres',min:0,max:20,step:1,why:'In one second the waves cover 12 m, shared between 4 waves. 12 ÷ 4 = 3 m each.'},
    {c:'wr-measure',q:'Two waves run on the same rope. Their crests are the same distance apart, but wave A rises higher than wave B. What is true?',opts:[{t:'Wave A has the longer wavelength',m:'wr-amp-wavelength'},{t:'Wave A has the higher frequency',m:'wr-freq-height'},'Wave A has the bigger amplitude'],a:2,why:'Amplitude is how far the wave goes from its rest line. The crests are the same distance apart, so the wavelength is the same.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'wr-measure',q:'A girl in the park shakes a long skipping rope with a small swing. Then she shakes it with a much BIGGER swing, with the same number of swings each second. What changes about the waves?',
      opts:[{t:'They run faster, because the shake is stronger',m:'wr-bigger-faster'},'They get taller, but run at the same speed',{t:'Nothing changes, because the rope is the same'}],a:1,
      why:'A bigger swing means a bigger amplitude, so taller waves. The speed depends on the rope, not on the swing, so it stays the same.'},
    {c:'wr-wave',q:'A slinky spring lies on a table. Sami pushes one end in and out, along its length, again and again. How do the coils move?',
      opts:[{t:'They run right along the table, all the way to the far end',m:'wr-rope-travels'},{t:'They move up and down, across the way the wave runs'},'They move back and forth, along the way the wave runs'],a:2,
      why:'This is a longitudinal wave. The coils only move back and forth, along the way the wave travels, and stay near their places. The squeeze pattern runs along the slinky. Sound waves work like this.'},
    {c:'wr-measure',uses:['amplitude'],q:'A toy duck bobs on a pond. Each wave lifts it 0.3 m above its resting level, then drops it 0.3 m below. Which of these is the amplitude?',
      opts:[{t:'The distance from one crest to the next crest',m:'wr-amp-wavelength'},'0.3 m: the distance from rest up to a crest',{t:'0.6 m: the distance from the dip up to the crest'}],a:1,
      why:'Amplitude is the biggest distance a point moves from its resting place. The duck moves 0.3 m up from rest, so the amplitude is 0.3 m. The distance between two crests is the wavelength.'},
    {type:'num',c:'wr-measure',uses:['frequency','hertz'],q:'A cork on a pond bobs up and down 12 times in 4 seconds. What is the frequency of the waves, in hertz?',
      a:3,unit:'hertz',min:0,max:15,step:1,
      why:'Frequency is the number of waves every second. 12 bobs in 4 seconds is 12 ÷ 4 = 3 every second, which is 3 hertz.'}
  ],

  gadget:{id:'rope',name:'Wobbly Rope',line:'Khala Zara coils the long rope and hangs it on the wall, with Noor’s ribbon still tied on. “Waves can run along it,” she says, “but the ribbon always stays home. Unlike Biscuit, who leaves the moment anyone says the word bath.”'},

  /* the cliffhanger: leads into chapter 2 (the flashing spanner: reflection) */
  next:{
    beats:[
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'You asked “a wave of WHAT?”, Sami. Light needs no rope and no water. It can even cross empty space. We cannot hold it like a rope, but we CAN steer it. Watch the wall.'},
      {who:'narrator',scene:'playground',say:'Zara led everyone down to the playground. The evening sun turned the slide orange. (Never look straight at the Sun!) Her shiny spanner threw a bright spot of light, and Biscuit chased it very seriously.'},
      {who:'narrator',say:'Zara tilted the spanner, just a little. The spot of light JUMPED across the slide. Biscuit skidded, spun round, and sat down as if she had meant to.'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Hmm. Why does the light jump when I tilt the spanner? And where will it land next?'}
    ],
    teaser:'Coming next: a spot of light that jumps…'
  }
});
})();
