/* Physics Lab v2 - World 3, rooms 3.1 (Wiggle Waves) and 3.4 (Sound Studio)
   This file is wrapped in a function so nothing leaks into the page. */
(function(){
/* ---------------- words: room 3.1 ---------------- */
PL.word({id:'wave',w:'wave',say:'WAYV',room:'3.1',
  mean:'A wiggle that travels from one place to another and carries {{energy}} with it.',
  ex:'We made a wave by flicking one end of a long rope.',
  mix:['vibration'],mixNote:'A vibration shakes in one place. A wave is a vibration that travels on.',
  ur:'لہر',
  formal:'A wave transfers energy from one place to another without transferring matter. Waves are produced by vibrations (oscillations).'});
PL.word({id:'vibration',w:'vibration',say:'vy-BRAY-shun',room:'3.1',
  mean:'A quick shaking to and fro, again and again, in the same small space.',
  ex:'When I pluck a guitar string, I can see the vibration.',
  mix:['wave'],mixNote:'A vibration stays near its home. A wave is what travels away from it.',
  mixQ:[{s:'The drum skin shakes to and fro in one place. That is a ___ .',a:'vibration',b:'wave',ans:'a',why:'The skin stays near its home, shaking to and fro. That is a vibration.'}],
  root:'From Latin “vibrare”, which means “to shake”.',ur:'ارتعاش',
  formal:'Vibration: a repeated to-and-fro movement (oscillation) about a fixed position. Vibrating sources produce waves.'});
PL.word({id:'crest',w:'crest',say:'KREST',room:'3.1',
  mean:'The very top of a wave, where it is highest.',
  ex:'The little boat rose up to the crest of the wave.',
  mix:['trough'],mixNote:'The crest is the top. The trough is the bottom.',
  mixQ:[{s:'The highest point of a water wave is called the ___ .',a:'crest',b:'trough',ans:'a',why:'A crest is the top of a wave. A trough is the dip.'}],
  formal:'Crest (peak): the point of a wave with the greatest upward displacement from the rest position.'});
PL.word({id:'trough',w:'trough',say:'TROFF',room:'3.1',
  mean:'The lowest point of a wave, like a dip or a valley.',
  ex:'Between two big waves there is a deep trough.',
  mix:['crest'],mixNote:'The trough is the dip. The crest is the top.',
  mixQ:[{s:'The lowest point of a water wave is called the ___ .',a:'crest',b:'trough',ans:'b',why:'A trough is the dip between two crests.'}],
  root:'Cows and goats drink from a trough too. It is a long dip that holds water.',
  formal:'Trough: the point of a wave with the greatest downward displacement from the rest position.'});
PL.word({id:'amplitude',w:'amplitude',say:'AM-plih-tyood',room:'3.1',
  mean:'How big a wave is: the height from its middle line up to its {{crest}}.',
  ex:'A big splash makes waves with a large amplitude.',
  mix:['wavelength'],mixNote:'Amplitude is how tall a wave is. Wavelength is how long one wave is.',
  mixQ:[{s:'You shake the rope harder, so the wave gets taller. The ___ got bigger.',a:'amplitude',b:'wavelength',ans:'a',why:'Taller means bigger amplitude. Wavelength is the length from crest to crest.'}],
  root:'From Latin “amplus”, which means “large” or “wide”.',ur:'حیطہ',
  formal:'Amplitude: the maximum displacement of a wave from its rest (middle) position. For a rope or water wave it is measured in metres.'});
PL.word({id:'transverse',w:'transverse',say:'tranz-VERSS',room:'3.1',
  mean:'A wave that shakes sideways, across the way it travels. A wave on a rope is like this.',
  ex:'A wave on a skipping rope is transverse: the rope goes up and down while the wave runs along.',
  mix:['longitudinal'],mixNote:'Transverse shakes across the way the wave goes. Longitudinal shakes along it.',
  mixQ:[{s:'A cork bobs up and down while the water wave moves along. The wave is ___ .',a:'transverse',b:'longitudinal',ans:'a',why:'The cork moves across the way the wave travels, so it is transverse.'}],
  root:'From Latin “trans”, which means “across”, and “vertere”, which means “to turn”.',ur:'عرضی لہر',
  formal:'Transverse wave: the direction of vibration is at right angles to the direction of propagation. Electromagnetic waves, water waves and seismic S-waves can be modelled as transverse.'});
PL.word({id:'longitudinal',w:'longitudinal',say:'lon-jih-TYOO-dih-nul',room:'3.1',
  mean:'A wave that pushes and pulls along the way it travels, like a long spring being squashed and stretched.',
  ex:'A sound wave is longitudinal: the air moves to and fro along the way the sound goes.',
  mix:['transverse'],mixNote:'Longitudinal shakes along the way the wave goes. Transverse shakes across it.',
  mixQ:[{s:'The coils of a spring move to and fro along the spring. That wave is ___ .',a:'transverse',b:'longitudinal',ans:'b',why:'The coils move along the way the wave travels, so it is longitudinal.'}],
  root:'From “longitude”, which means “length-wise”, along the length.',ur:'طولی لہر',
  formal:'Longitudinal wave: the direction of vibration is parallel to the direction of propagation. Sound waves and seismic P-waves can be modelled as longitudinal.'});
PL.word({id:'propagation',w:'propagation',say:'prop-uh-GAY-shun',room:'3.1',
  mean:'The travelling of a wave: how it moves along and spreads out from where it began.',
  ex:'The ripples from the stone show the propagation of a wave across the pond.',
  root:'From Latin “propagare”, which means “to spread”. Gardeners use the same word for growing new plants from cuttings.',ur:'انتشار',
  formal:'Propagation: the travelling of a wave. The direction of propagation is the direction in which the wave (its energy) moves.'});
PL.word({id:'p-wave',w:'P-wave',say:'PEE-wayv',room:'3.1',
  mean:'The faster earthquake wave, which arrives first. It pushes and pulls the ground along its path.',
  ex:'The machine drew a wiggly line when the P-wave arrived from far away.',
  mix:['s-wave'],mixNote:'P arrives first and is push-pull. S arrives second and shakes sideways.',
  mixQ:[{s:'The earthquake wave that arrives first and pushes and pulls the ground is the ___ .',a:'p-wave',b:'s-wave',ans:'a',why:'P stands for primary, the first to arrive. It is longitudinal.'}],
  formal:'P-wave (primary wave): a seismic longitudinal wave. It travels faster than the S-wave, so it arrives first.'});
PL.word({id:'s-wave',w:'S-wave',say:'ESS-wayv',room:'3.1',
  mean:'The slower earthquake wave, which arrives second. It shakes the ground from side to side.',
  ex:'A little later the machine drew a bigger wiggle for the S-wave.',
  mix:['p-wave'],mixNote:'S arrives second and shakes sideways. P arrives first and is push-pull.',
  mixQ:[{s:'The slower earthquake wave that shakes the ground sideways is the ___ .',a:'p-wave',b:'s-wave',ans:'b',why:'S stands for secondary, the second to arrive. It is transverse.'}],
  formal:'S-wave (secondary wave): a seismic transverse wave. It travels more slowly than the P-wave, so it arrives second.'});
PL.word({id:'wavelength',w:'wavelength',say:'WAYV-length',room:'3.1',
  mean:'The length of one whole wave: the distance from one {{crest}} to the next crest.',
  ex:'A long, lazy wave on the rope has a big wavelength.',
  mix:['amplitude'],mixNote:'Wavelength is how long one wave is. Amplitude is how tall it is.',
  mixQ:[{s:'The distance from one crest to the next crest is the ___ .',a:'amplitude',b:'wavelength',ans:'b',why:'Crest to crest along the wave is the wavelength. Amplitude is the height.'}],
  ur:'طول موج',
  formal:'Wavelength (symbol λ): the distance between two neighbouring points that are in step on a wave, for example crest to crest. Unit: metre (m).'});
PL.word({id:'frequency',w:'frequency',say:'FREE-kwen-see',room:'3.1',
  mean:'How many whole waves go past a spot every second.',
  ex:'Wiggle the rope faster and the frequency goes up.',
  mix:['wave-period'],mixNote:'Frequency counts waves each second. The wave period is the time one wave takes.',
  mixQ:[{s:'Four waves pass the flag every second. That number is the ___ .',a:'frequency',b:'wave-speed',ans:'a',why:'Waves counted each second is the frequency. Wave speed is how far the wave travels each second.'}],
  root:'From Latin “frequens”, which means “often”. High frequency means the waves come very often.',ur:'تعدد',
  formal:'Frequency (symbol f): the number of complete waves (or vibrations) passing a point each second. Unit: hertz (Hz).'});
PL.word({id:'hertz',w:'hertz',say:'HERTS',room:'3.1',
  mean:'The unit for frequency. One hertz means one wave every second.',
  ex:'My hand wiggled the rope at two hertz, so two waves left every second.',
  root:'Named after Heinrich Hertz, a German scientist who made and detected radio waves.',ur:'ہرٹز',
  formal:'Hertz (symbol Hz): the SI unit of frequency. 1 Hz = 1 wave (cycle) per second. 1 kHz = 1000 Hz.'});
PL.word({id:'wave-period',w:'wave period',say:'WAYV PEER-ee-ud',room:'3.1',
  mean:'The time one whole wave takes to pass by.',
  ex:'One wave comes every half second, so the wave period is half a second.',
  mix:['frequency'],mixNote:'The wave period is the time for one wave. Frequency is the number of waves each second.',
  formal:'Period (symbol T): the time taken for one complete wave (one vibration). T = 1 ÷ f. Unit: second (s).'});
PL.word({id:'wave-speed',w:'wave speed',say:'WAYV SPEED',room:'3.1',ur:'لہر کی رفتار',
  mean:'How far a wave travels each second.',
  ex:'The wave speed on the tight rope was four metres each second.',
  mix:['frequency'],mixNote:'Wave speed is how far the wave goes each second. Frequency is how many waves pass each second.',
  formal:'Wave speed (symbol v): the distance travelled by a wave each second. v = f × λ (wave speed = frequency × wavelength). Unit: metre per second (m/s).'});
PL.word({id:'wavefront',w:'wavefront',say:'WAYV-frunt',room:'3.1',
  mean:'A line on the water that joins all the {{crest|crests}} that are side by side. It moves along with the wave.',
  ex:'On the pond we saw a straight wavefront roll towards the bank.',
  formal:'Wavefront: a line (or surface) joining points on a wave that are in step, for example all at a crest. It moves at right angles to itself, in the direction the wave travels.'});
PL.word({id:'ripple-tank',w:'ripple tank',say:'RIP-ul TANK',room:'3.1',
  mean:'A shallow tray of water with a lamp above it, used to see water waves clearly.',
  ex:'In the ripple tank the wavefronts look like bright and dark stripes.',
  formal:'Ripple tank: a shallow tank of water used to show wave behaviour: reflection at a plane surface, refraction when the depth changes, and diffraction at a gap or an edge.'});
PL.word({id:'diffraction',w:'diffraction',say:'dih-FRAK-shun',room:'3.1',
  mean:'When waves spread out as they go through a gap or past the edge of a barrier.',
  ex:'Diffraction is why you can hear someone talking round a corner.',
  root:'From Latin “diffringere”, which means “to break into pieces”. The waves seem to break up and spread.',ur:'انعراج',
  formal:'Diffraction: the spreading of waves when they pass through a gap or past an edge. It is greatest when the gap is about the same size as the wavelength, or smaller. Longer wavelengths diffract more.'});

/* ---------------- discoveries: room 3.1 ---------------- */
PL.disc({id:'rope-wave',room:'3.1',icon:'🪢',title:'Pass It On',minutes:10,
  words:['wave','vibration','crest','trough','amplitude','transverse'],
  cover:['3.1.1','3.1.2','3.1.3','3.1.5'],
  spark:'Wiggle one end of a long rope. Choose a quick flick, or keep wiggling. Watch the three coloured dots on the rope. Do they travel along with the wiggle? What happens to the bell at the end?',
  sim:function(api){
    var st=api.state;st.size=30;st.f=.8;st.mode='wave';st.t=0;st.bell=false;
    var V=120,X0=52,Y0=186,BELL=450,DOTS=[150,250,350],COL=['#e2574c','#ffb64d','#5fa84f'];
    function src(tau){
      if(tau<0)return 0;
      if(st.mode==='flick')return tau<.6?st.size*Math.sin(Math.PI*tau/.6):0;
      return st.size*Math.sin(2*Math.PI*st.f*tau);
    }
    function yAt(x,t){return Y0-src(t-(x-X0)/V);}
    api.slider('📏 How big you wiggle',10,50,30,5,function(v){st.size=v;},function(v){return 'size '+Math.round(v/10)+' of 5';});
    api.slider('🤚 How fast you wiggle',.4,1.6,.8,.2,function(v){st.f=v;},function(v){return v.toFixed(1)+' wiggles each second';});
    api.button('🌊 Keep wiggling',function(){st.mode='wave';st.t=0;st.bell=false;api.caption('');},'go');
    api.button('👆 One flick',function(){st.mode='flick';st.t=0;st.bell=false;api.caption('');});
    api.slowBtn();
    api.onReset(function(){st.t=0;st.bell=false;});
    api.onTick(function(dt){
      st.t+=dt;
      if(!st.bell&&st.t>(BELL-X0)/V+.1)st.bell=true;
    });
    api.onDraw(function(){
      skyBg();cloud(360,34,.7);
      ctx.fillStyle='#d9b88a';ctx.fillRect(0,262,520,78);
      ctx.fillStyle='#c4a073';ctx.fillRect(0,262,520,8);
      person(28,262,'#e2574c',1.25);
      line2(X0,Y0,508,Y0,'rgba(23,57,92,.25)',2,[6,6]);
      /* the rope */
      ctx.strokeStyle='#8a5a2b';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();
      var hi=1e9,hiX=0,lo=-1e9,loX=0;
      for(var x=X0;x<=508;x+=3){
        var y=yAt(x,st.t);
        if(x===X0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        if(x>X0+30&&x<400){if(y<hi){hi=y;hiX=x;}if(y>lo){lo=y;loX=x;}}
      }
      ctx.stroke();
      circ(X0,yAt(X0,st.t),8,'#f2c9a0','#c4966b',2);
      /* the three dots stay in their own up-and-down lanes */
      for(var i=0;i<3;i++){
        var dx=DOTS[i];
        line2(dx,Y0-62,dx,Y0+62,'rgba(23,57,92,.3)',2,[4,5]);
        circ(dx,yAt(dx,st.t),9,COL[i],'#fff',2);
      }
      /* the bell */
      var by=yAt(BELL,st.t),ang=Math.atan2(yAt(BELL+4,st.t)-yAt(BELL-4,st.t),8);
      ctx.save();ctx.translate(BELL,by);ctx.rotate(ang);
      line2(0,0,0,12,'#8a5a2b',3);
      ctx.font='32px serif';ctx.textAlign='left';ctx.fillStyle='#17395c';ctx.fillText('🔔',-16,40);
      ctx.restore();
      /* labels in plain words */
      arrow(150,84,270,84,'#5fa84f',4);
      txt('the wave goes this way',210,66,18,'#2f6a22','center');
      if(Y0-hi>12){
        line2(hiX,Y0,hiX,hi,'#e2574c',3);
        txt('height',hiX+8,(Y0+hi)/2+6,18,'#9a2a20','left');
        txt('top',hiX,hi-10,18,'#9a2a20','center');
      }
      if(lo-Y0>12)txt('dip',loX,lo+26,18,'#245f9a','center');
      txt('The dots only go up and down.',270,304,18,'#17395c','center');
      api.caption(st.bell?'The bell is shaking! The wiggle reached it, but the dots only went up and down.':'The wiggle is on its way to the bell…');
    });
  },
  reveal:'The wiggle ran along the rope, but the dots only bobbed <b>up and down</b>. Each dot stayed home!\n\nScientists call a wiggle that travels a {{wave}}. A wave is made by a {{vibration}}: a quick shaking to and fro. The wave carried {{energy}} to the bell, but it did not carry any rope with it.\n\nThe highest point of the wave is the {{crest}}. The lowest point is the {{trough}}. The height from the middle line up to a crest is the {{amplitude}}.\n\nThis rope wave is a {{transverse}} wave. The rope shakes <b>across</b> the way the wave travels.',
  story:{title:'The Great Samosa Telegram',text:'Khala Zara had a problem. Her rooftop was crowded with pots, pipes and one very grumpy pigeon. Sami was stuck at the far end, guarding a plate of hot samosas, and nobody could hear a word over Mr Gurgle’s cooing.\n\n“Then we shall send a message by {{wave}},” said Noor, as dramatically as a spy in a novel. She tied a long washing line to a brass bell next to Sami. Then she gave her end one quick flick.\n\nA hump ran along the line like a mouse under a carpet. It was a {{transverse}} wave. At its {{crest}} the line was high. At its {{trough}} the line was low. When it reached the bell, ting! The {{vibration}} had arrived.\n\n“Brilliant!” cried Sami. Then he had a wicked idea. He tied his best red sandal to the middle of the line. “I will ride the wave across the roof!”\n\nNoor flicked again. The hump rolled up to the sandal. The sandal went up. It came down. It stayed exactly where it was.\n\n“Where is my ride?” said Sami.\n\n“The wave carries {{energy}},” said Noor. “It does not carry sandals.”\n\nHer next flick was bigger, with a much bigger {{amplitude}}. The bell rang so loudly that Biscuit the cat leapt off the wall and knocked the whole plate of samosas into Mr Gurgle’s lap.\n\nEveryone agreed that the message had arrived. Rather too well.'},
  inside:{title:'Waves carry energy, not stuff',text:'Look at one dot on the rope. It goes up, then down, then back to the start. It never travels along the rope. We say each bit of rope <b>vibrates</b> about its own place.\n\nBut the wave moves on. Each bit of rope pulls on its neighbour and makes it vibrate too. It is like passing a parcel along a line of children. The children stay in their places, but the parcel travels.\n\n<b>Exam words:</b> a wave transfers {{energy}} without transferring matter. In a transverse wave, the direction of vibration is at right angles to the direction of {{propagation}} (the way the wave travels). Water waves, light and other electromagnetic waves, and earthquake S-waves can be modelled as transverse.\n\n<b>What if?</b> Make the wiggle bigger and the amplitude gets bigger. A bigger wave carries more energy to the bell.'},
  challenge:{text:'Make a <b>big, quick</b> wave. Use the biggest size and a fast wiggle (1.2 or more). Press <b>Keep wiggling</b> and wait for the bell to shake.',
    hint:'Slide both sliders to the right. Press “Keep wiggling” and wait until the wave reaches the bell.',
    check:function(api){var s=api.state;return s.mode==='wave'&&s.size>=50&&s.f>=1.2&&s.bell;}},
  checks:[
    {q:'In the rope wave, what does a coloured dot on the rope do?',opts:['It travels all the way to the bell','It only goes up and down','It disappears'],a:1,why:'The wave travels along the rope, but each bit of rope only vibrates up and down.'},
    {q:'What does a wave carry from one place to another?',opts:['Bits of rope','The coloured dots','Energy'],a:2,why:'A wave transfers energy without moving the rope or anything on it along.'},
    {q:'What do we call the highest point of a wave?',opts:['Crest','Trough','Bell'],a:0,why:'The crest is the top of the wave. The trough is the dip.'}
  ],
  home:'Tie a long rope or scarf to a door handle. Hold the other end and flick it up and down. Tie a ribbon in the middle. Does the ribbon travel along the rope, or only bob up and down? (Clear the space of breakable things first.)',
  dinner:'When you throw a stone into a pond, a ring of ripples spreads out. Does the water itself travel to the edge of the pond? How could a floating leaf help us find out?'});

PL.disc({id:'spring-wave',room:'3.1',icon:'🌀',title:'Squash and Stretch',minutes:10,
  words:['longitudinal','propagation','p-wave','s-wave'],
  cover:['3.1.1','3.1.2','3.1.5','3.1.6'],
  spark:'A long, floppy spring lies on the table. Push and pull one end, then try shaking it sideways. Watch the <b>red coil</b>. Which way does it move, compared with the way the wiggle travels? Can you tell the two kinds apart?',
  sim:function(api){
    var st=api.state;st.mode='long';st.size=3;st.f=.7;st.t=0;st.sawLong=true;st.sawTrans=false;
    var V=100,X0=40,N=44,D=10,Y0=156,MARK=20;
    function s(tau){return tau<0?0:Math.sin(2*Math.PI*st.f*tau);}
    function amp(){return st.mode==='long'?2*st.size:8*st.size;}
    api.slider('💪 How hard you push',1,5,3,.5,function(v){st.size=v;},function(v){return 'strength '+v.toFixed(1);});
    api.slider('⏱ How fast you wiggle',.4,1.2,.7,.1,function(v){st.f=v;},function(v){return v.toFixed(1)+' wiggles each second';});
    api.button('↔ Push and pull',function(){st.mode='long';st.sawLong=true;st.t=0;},'go');
    api.button('↕ Shake sideways',function(){st.mode='trans';st.sawTrans=true;st.t=0;});
    api.slowBtn();
    api.onReset(function(){st.t=0;});
    api.onTick(function(dt){st.t+=dt;});
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#c9a06b';ctx.fillRect(0,Y0+52,520,40);
      ctx.fillStyle='#b58a56';ctx.fillRect(0,Y0+52,520,6);
      var A=amp(),i,xs=[],ys=[];
      for(i=0;i<N;i++){
        var tau=st.t-(i*D)/V,d=A*s(tau);
        if(st.mode==='long'){xs.push(X0+i*D+d);ys.push(Y0);}
        else{xs.push(X0+i*D);ys.push(Y0-d);}
      }
      var h=A*s(st.t);
      /* the hand */
      ctx.fillStyle='#f2c9a0';
      if(st.mode==='long')rr2(X0-30+h,Y0-22,22,44,6);else rr2(X0-30,Y0-22-h,22,44,6);
      ctx.fill();
      if(st.mode==='long'){
        ctx.lineWidth=3;
        for(i=0;i<N;i++){
          ctx.strokeStyle=i===MARK?'#e2574c':'rgba(63,135,201,.85)';
          if(i===MARK)ctx.lineWidth=5;
          ctx.beginPath();ctx.ellipse(xs[i],Y0,4,34,0,0,Math.PI*2);ctx.stroke();
          ctx.lineWidth=3;
        }
        /* where it is squashed and where it is stretched */
        var dev=D*A*2*Math.PI*st.f/V,sq=-1,stt=-1;
        if(dev>2){
          for(i=10;i<N-3;i++){
            var gap=xs[i+1]-xs[i];
            if(sq<0&&gap<D-.7*dev)sq=i;
            if(stt<0&&gap>D+.7*dev)stt=i;
          }
        }
        if(sq>=0)txt('squashed',clamp(xs[sq],50,470),Y0-48,18,'#245f9a','center');
        if(stt>=0)txt('stretched',clamp(xs[stt],60,460),Y0+74,18,'#6e1a12','center');
        arrow(xs[MARK]-2,Y0-44,xs[MARK]+30,Y0-44,'#e2574c',3);
        arrow(xs[MARK]+2,Y0-44,xs[MARK]-30,Y0-44,'#e2574c',3);
      }else{
        ctx.strokeStyle='#3f87c9';ctx.lineWidth=4;ctx.lineJoin='round';ctx.beginPath();
        for(i=0;i<N;i++){if(i)ctx.lineTo(xs[i],ys[i]);else ctx.moveTo(xs[i],ys[i]);}
        ctx.stroke();
        for(i=0;i<N;i+=1)circ(xs[i],ys[i],i===MARK?8:4,i===MARK?'#e2574c':'#245f9a');
        line2(xs[MARK],Y0-64,xs[MARK],Y0+64,'rgba(23,57,92,.3)',2,[4,5]);
        arrow(xs[MARK]+24,Y0-4,xs[MARK]+24,Y0-34,'#e2574c',3);
        arrow(xs[MARK]+24,Y0+4,xs[MARK]+24,Y0+34,'#e2574c',3);
      }
      arrow(150,52,290,52,'#5fa84f',4);
      txt('the wave goes this way',220,34,18,'#2f6a22','center');
      panel(14,262,492,66,'rgba(255,253,246,.95)');
      txt(st.mode==='long'?'The red coil moves to and fro along the spring.':'The red coil moves up and down, across the spring.',260,290,18,'#17395c','center');
      txt(st.mode==='long'?'The wave goes along the spring too: the same line.':'The wave goes along, but the coil goes across.',260,316,18,'#46647f','center');
      api.caption(st.mode==='long'?'Push and pull: the coils squash together and stretch apart as the wave goes by.':'Shake sideways: the coils go up and down as the wave goes by.');
    });
  },
  reveal:'When you push and pull, the coils squash together and stretch apart. The red coil moves <b>along</b> the spring, in the same line as the wave. That is a {{longitudinal}} wave.\n\nWhen you shake sideways, the red coil moves <b>across</b> the wave’s path. That is a {{transverse}} wave, just like the rope.\n\nThe travelling of a wave is called its {{propagation}}. Sound makes longitudinal waves. Earthquakes send out two kinds: the fast push-pull {{p-wave}} and the slower sideways {{s-wave}}.',
  story:{title:'The Wobble-o-Matic',text:'Khala Zara had built a new machine. She called it the Wobble-o-Matic: a long spring, a tin cup of marbles and a very serious label that said DO NOT BLINK.\n\n“It tells me when the ground shivers,” she said proudly. “Even tiny shivers, far away, that nobody feels.”\n\nSami pushed the end of the spring in and out. The coils squashed together, then stretched apart, and the squash ran along the spring like a caterpillar. “That is a {{longitudinal}} wave,” said Noor, reading from her notebook. “The coils move to and fro, along the way the wave goes.”\n\nSami shook the spring sideways instead. “And that is a {{transverse}} wave.”\n\nJust then a big painted truck rumbled down the lane. The marbles rattled, tick, tick, and the cup swayed.\n\n“Little ground waves from the truck,” said Khala Zara. “In a real earthquake the ground sends out two kinds, and they race each other. The fast {{p-wave}} arrives first and pushes and pulls the ground. The slower {{s-wave}} arrives second and shakes it sideways.”\n\n“Like two postmen,” said Sami. “One sprints. One strolls.”\n\nMr Gurgle, who had been standing on the spring all along, looked deeply offended. Nobody had told him he was part of the experiment.\n\nKhala Zara wrote in her notebook: Pigeon causes minor wobbles.'},
  inside:{title:'Two kinds of wave, one question',text:'To tell the two kinds apart, ask: <b>which way does each bit vibrate, compared with the way the wave travels?</b>\n\n<b>Longitudinal:</b> the vibration is <b>parallel</b> to the direction of {{propagation}}. The coils go to and fro along the spring. Sound waves and earthquake P-waves can be modelled as longitudinal.\n\n<b>Transverse:</b> the vibration is at <b>right angles</b> to the direction of propagation. Water waves, light (all electromagnetic waves) and earthquake S-waves can be modelled as transverse.\n\nIn both kinds the wave moves {{energy}} along without moving the spring itself. The red coil always ends up where it started.\n\n<b>Fun fact:</b> P stands for primary (first to arrive) and S stands for secondary (second to arrive). Scientists use the time gap between them to work out how far away an earthquake was.'},
  challenge:{text:'Try <b>both</b> kinds of wave. Then finish on <b>Push and pull</b>, where the red coil moves along the <b>same line</b> as the wave travels. Let it run for a few seconds.',
    hint:'Press “Shake sideways”, then press “Push and pull” and wait a little.',
    check:function(api){var s=api.state;return s.sawLong&&s.sawTrans&&s.mode==='long'&&s.t>2;}},
  checks:[
    {q:'You push and pull a spring, and the coils move along the spring. What kind of wave is this?',opts:['Transverse','Longitudinal','Neither of these'],a:1,why:'The coils move along the way the wave travels, so it is longitudinal.'},
    {q:'Which earthquake wave arrives first?',opts:['The P-wave','The S-wave','Both at the same time'],a:0,why:'The P-wave is faster, so it arrives first. P stands for primary.'},
    {q:'A cork bobs up and down on the water while a wave moves along. What kind of wave is it?',opts:['Longitudinal','Transverse'],a:1,why:'The cork goes up and down, across the way the wave travels. Water waves are transverse.'}
  ],
  home:'Stretch a long, loose spring toy on the floor with a friend. Push the end in and out, then shake it sideways. Tie a ribbon on one coil. Which way does the ribbon move each time?',
  dinner:'Sound travels as a push-pull wave. When someone talks to you across the room, does the air itself travel from their mouth to your ear? How could we find out?'});

PL.disc({id:'wave-speed-machine',room:'3.1',icon:'🚀',title:'Wave Speed Machine',minutes:10,
  words:['wavelength','frequency','hertz','wave-period','wave-speed'],
  cover:['3.1.3','3.1.4'],
  spark:'This machine sends waves along a rope. Pull the rope tighter or looser, and wiggle the hand slowly or quickly. A flag counts the waves that go past. Which settings make long waves? Short waves? Fast waves?',
  sim:function(api){
    var st=api.state,FS=[.5,1,2,4];
    st.v=2;st.f=1;st.t=0;st.lam=2;
    var PX=56,X0=36,Y0=116,A=32,POST=6;
    function fm(x){return String(Math.round(x*100)/100);}
    api.slider('🪢 Pull the rope tight',1,4,2,1,function(v){st.v=v;st.lam=st.v/st.f;},function(v){return 'waves run '+v.toFixed(0)+' m each second';});
    api.slider('🤚 How fast you wiggle',1,4,2,1,function(v){st.f=FS[Math.round(v)-1];st.lam=st.v/st.f;},function(v){return fm(FS[Math.round(v)-1])+' wiggles each second';});
    api.button('▶ Start again',function(){st.t=0;},'go');
    api.slowBtn();
    api.onReset(function(){st.t=0;});
    api.onTick(function(dt){st.t+=dt;});
    function yAt(x){return Y0-(x<=st.v*st.t?A*Math.sin(2*Math.PI*st.f*(st.t-x/st.v)):0);}
    api.onDraw(function(){
      skyBg();cloud(380,30,.6);
      /* ruler */
      ctx.fillStyle='#d9b88a';ctx.fillRect(0,170,520,14);
      for(var m=0;m<=8;m++){
        var rx=X0+m*PX;line2(rx,170,rx,184,'#17395c',2);
        if(m%2===0)txt(m+(m===8?' m':''),rx,206,18,'#17395c','center');
      }
      line2(X0,Y0,X0+8*PX,Y0,'rgba(23,57,92,.25)',2,[6,6]);
      /* the rope wave */
      ctx.strokeStyle='#8a5a2b';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
      for(var x=0;x<=8.001;x+=2/PX){
        var py=yAt(x);
        if(x===0)ctx.moveTo(X0,py);else ctx.lineTo(X0+x*PX,py);
      }
      ctx.stroke();
      circ(X0,yAt(0),8,'#f2c9a0','#c4966b',2);
      /* the flag that counts waves */
      var fx=X0+POST*PX;
      line2(fx,60,fx,170,'#17395c',3);
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(fx,60);ctx.lineTo(fx+30,70);ctx.lineTo(fx,80);ctx.closePath();ctx.fill();
      var n=st.t>POST/st.v?Math.floor(st.f*(st.t-POST/st.v)+.75):0;
      /* show one whole wave */
      var found=-1;
      for(var k=0;k<400;k++){
        var xc=st.v*(st.t-(k+.25)/st.f);
        if(xc<=7.9&&xc-st.lam>=.05){found=xc;break;}
      }
      if(found>0){
        var ax1=X0+(found-st.lam)*PX,ax2=X0+found*PX,ay=Y0-A-18;
        circ(ax1,Y0-A,5,'#e2574c');circ(ax2,Y0-A,5,'#e2574c');
        line2(ax1,ay,ax2,ay,'#e2574c',3);
        line2(ax1,ay-6,ax1,ay+6,'#e2574c',3);line2(ax2,ay-6,ax2,ay+6,'#e2574c',3);
        txt(fm(st.lam)+' m',clamp((ax1+ax2)/2,40,480),ay-8,18,'#9a2a20','center');
      }
      txt('⏱ '+st.t.toFixed(1)+' s',14,30,18,'#17395c','left');
      txt('waves past the flag: '+n,510,30,18,'#17395c','right');
      /* the sum */
      panel(8,224,152,104,'rgba(255,253,246,.95)');panel(188,224,152,104,'rgba(255,253,246,.95)');panel(368,224,144,104,'rgba(255,248,226,.97)','#e2b06a');
      txt(fm(st.f),84,262,26,'#245f9a','center');txt('wiggles',84,288,18,'#46647f','center');txt('each second',84,310,18,'#46647f','center');
      txt(fm(st.lam)+' m',264,262,26,'#9a2a20','center');txt('one wave',264,288,18,'#46647f','center');txt('is this long',264,310,18,'#46647f','center');
      txt(fm(st.v)+' m/s',440,262,26,'#2f6a22','center');txt('wave goes',440,288,18,'#46647f','center');txt('this fast',440,310,18,'#46647f','center');
      txt('×',174,272,26,'#17395c','center');txt('=',354,272,26,'#17395c','center');
      api.caption('Wiggles each second × length of one wave = how far the wave goes each second: '+fm(st.f)+' × '+fm(st.lam)+' m = '+fm(st.v)+' m each second.');
    });
  },
  reveal:'Count the waves that pass the flag in one second. That count is the {{frequency}}. We measure it in {{hertz}}, written Hz. One hertz means one wave every second.\n\nThe length of one wave, from {{crest}} to crest, is the {{wavelength}}. The time one whole wave takes to pass is the {{wave-period|wave period}}. The distance the wave travels each second is the {{wave-speed|wave speed}}.\n\nYou found the secret: <b>wave speed = frequency × wavelength</b>. With 2 wiggles each second and waves 2 metres long, the wave speed is 4 metres each second!',
  story:{title:'The Lassi Rope',text:'On the hottest afternoon of the year, the lassi seller shouted up from the street. “Ring the bell when you want a glass!”\n\nKhala Zara had stretched a rope across the lane to his cart, with a little bell on the end. Sami was in charge of the ringing. He flicked the rope once. The wave set off and took three whole seconds to reach the bell.\n\n“Too slow!” cried Sami. “I will make the wave go faster by wiggling harder.”\n\nHe wiggled at two {{hertz}}: two waves every second. The {{frequency}} was high, and Sami’s arm was soon as floppy as a noodle. But the first wave still took three seconds to arrive.\n\n“Wiggling faster only squashes the waves together,” said Noor, who was reading on a cushion. “Each {{wavelength}} gets shorter. The {{wave-speed|wave speed}} stays exactly the same.”\n\n“Then what makes the wave go faster?”\n\n“The rope,” said Khala Zara, pulling it tight. “Tight rope, fast wave. Loose rope, slow wave.”\n\nOne tug later, the next wave raced to the bell in one second. Ting! The lassi seller waved and began to pour.\n\nSami sank onto the roof like a deflated balloon.\n\n“Wave speed equals frequency times wavelength,” announced Noor. “It is the only sum in the world that comes with a free lassi.”'},
  inside:{title:'The wave equation',text:'<b>v = f × λ</b>\n\n<i>v</i> is the wave speed in metres per second (m/s). <i>f</i> is the frequency in hertz (Hz). The Greek letter <i>λ</i> (say “LAM-duh”) is the wavelength in metres (m).\n\n<b>Worked example:</b> a rope wave has f = 2 Hz and λ = 3 m. Then v = 2 × 3 = 6 m/s.\n\nYou can turn it round: λ = v ÷ f and f = v ÷ λ. If the wave speed is 6 m/s and you wiggle at 3 Hz, each wave is 6 ÷ 3 = 2 m long.\n\nThe wave period, <i>T</i>, is the time for one wave. If 2 waves pass each second, one wave takes half a second. So T = 1 ÷ f = 0.5 s.\n\nThe {{medium}} (here, the rope) decides the wave speed. Your hand decides the frequency. The wavelength follows!'},
  challenge:{text:'Make each wave exactly <b>4 metres</b> long. Look at the red measuring line to check.',
    hint:'Wavelength = wave speed ÷ wiggles each second. For long waves you want a fast rope and slow wiggles. Which settings give 4?',
    check:function(api){var s=api.state;return Math.abs(s.v/s.f-4)<.01;}},
  checks:[
    {q:'A rope wave has a frequency of 2 Hz and a wavelength of 3 m. What is its wave speed?',opts:['5 m/s','6 m/s','1.5 m/s'],a:1,why:'Wave speed = frequency × wavelength = 2 × 3 = 6 m/s.'},
    {q:'You wiggle the same rope faster. What gets shorter?',opts:['The wavelength','The wave speed','The rope'],a:0,why:'The rope sets the wave speed. More waves each second must squeeze into the same distance, so each one is shorter.'},
    {q:'What is the unit of frequency?',opts:['Second','Metre','Hertz'],a:2,why:'One hertz means one wave every second.'}
  ],
  home:'Fill the sink or a baking tray with a little water. Tap the middle with one finger every second, then twice as fast. Are the ripple rings closer together or further apart when you tap faster?',
  dinner:'Why do you think pulling a rope tighter makes waves run along it faster? Think about a tug-of-war rope.'});

PL.disc({id:'ripple-tank',room:'3.1',icon:'💧',title:'The Ripple Tank',minutes:12,
  words:['wavefront','ripple-tank','diffraction'],
  cover:['3.1.2','3.1.3','3.1.7','3.1.8','3.1.9','3.1.10'],
  spark:'Welcome to a tray of water with a lamp above it. Flat waves roll across. Try four experiments: a wall, a shallow patch, a gap in a barrier, and the edge of a barrier. What do the waves do each time?',
  sim:function(api){
    var st=api.state;st.mode='bounce';st.f=3;st.tilt=30;st.shallow=60;st.gap=60;st.t=0;
    var TX=10,TY=8,TW=500,TH=250,V1=120,WX=440,XB=250,BX=190,BW=14,EDGE_Y=140,L=800;
    st.lam=V1/st.f;
    function ctl(el,on){try{if(el&&el.parentNode&&el.parentNode.style)el.parentNode.style.display=on?'':'none';}catch(e){}}
    var sF=api.slider('💧 How fast the dipper wiggles',2,6,3,.5,function(v){st.f=v;st.lam=V1/v;},function(v){return v.toFixed(1)+' wiggles each second';});
    var sT=api.slider('↗ Tilt of the waves',0,60,30,5,function(v){st.tilt=v;},function(v){return v+' degrees';});
    var sS=api.slider('🏖 How shallow the right side is',0,100,60,10,function(v){st.shallow=v;},function(v){return 'level '+Math.round(v/10)+' of 10';});
    var sG=api.slider('🕳 Size of the gap',20,160,60,10,function(v){st.gap=v;},function(v){return (v/10).toFixed(0)+' cm wide';});
    function setMode(m){
      st.mode=m;st.t=0;
      ctl(sT,m==='bounce'||m==='depth');ctl(sS,m==='depth');ctl(sG,m==='gap');
    }
    api.button('🧱 Wall',function(){setMode('bounce');},'go');
    api.button('🏖 Shallow patch',function(){setMode('depth');});
    api.button('🕳 Gap',function(){setMode('gap');});
    api.button('📐 Edge',function(){setMode('edge');});
    api.slowBtn();
    setMode('bounce');
    api.onReset(function(){st.t=0;});
    api.onTick(function(dt){st.t+=dt;});

    /* ---- helpers: a set of straight wavefront lines n.(x,y)=p ---- */
    function prange(nx,ny,x0,y0,x1,y1){
      var a=nx*x0+ny*y0,b=nx*x1+ny*y0,c=nx*x0+ny*y1,d=nx*x1+ny*y1;
      return [Math.min(a,b,c,d),Math.max(a,b,c,d)];
    }
    function lines(nx,ny,p0,lam,color,lw,rg){
      if(!(lam>1))return;
      var start=rg[0]+((((p0-rg[0])%lam)+lam)%lam);
      ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.lineCap='butt';ctx.beginPath();
      for(var p=start;p<=rg[1];p+=lam){
        ctx.moveTo(nx*p-ny*L,ny*p+nx*L);ctx.lineTo(nx*p+ny*L,ny*p-nx*L);
      }
      ctx.stroke();
    }
    function wavesIn(nx,ny,p0,lam,x0,y0,x1,y1,crest){
      ctx.save();ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();
      var rg=prange(nx,ny,x0,y0,x1,y1);
      lines(nx,ny,p0+lam/2,lam,'rgba(20,70,120,.35)',7,rg);
      lines(nx,ny,p0,lam,crest,4,rg);
      ctx.restore();
    }
    function tank(fill){rr2(TX,TY,TW,TH,10);ctx.fillStyle=fill;ctx.fill();}
    function frame(){rr2(TX,TY,TW,TH,10);ctx.strokeStyle='#17395c';ctx.lineWidth=5;ctx.stroke();}
    function mod(a,m){return ((a%m)+m)%m;}

    /* ---- shaded water for the gap and the edge ---- */
    function shade(ys,ye){
      var lam=st.lam,k=2*Math.PI/lam,ph=2*Math.PI*st.f*st.t,C=7;
      var N=clamp(Math.ceil((ye-ys)/Math.max(lam/3,5)),3,56),dl=(ye-ys)/N,xs=BX+BW/2,sy=[],i;
      for(i=0;i<N;i++)sy.push(ys+(i+.5)*dl);
      var w=dl/Math.sqrt(lam);
      for(var cx=TX;cx<TX+TW;cx+=C){
        for(var cy=TY;cy<TY+TH;cy+=C){
          var x=cx+C/2,y=cy+C/2,E=0;
          if(x<BX+BW){
            if(x>=BX&&(y<ys||y>ye))continue;
            E=Math.cos(k*x-ph);
          }else{
            for(i=0;i<N;i++){
              var dx=x-xs,dy=y-sy[i],r=Math.sqrt(dx*dx+dy*dy);
              if(r<4)r=4;
              E+=Math.cos(k*(xs+r)-ph-Math.PI/4)*w/Math.sqrt(r);
            }
          }
          var tt=clamp(.5+.42*E,0,1);
          ctx.fillStyle='rgb('+Math.round(28+204*tt)+','+Math.round(98+149*tt)+','+Math.round(158+97*tt)+')';
          ctx.fillRect(cx,cy,C+.5,C+.5);
        }
      }
    }
    function barrier(x,y,w,h){ctx.fillStyle='#8a8f98';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#5e636b';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);}

    api.onDraw(function(){
      skyBg();
      var lam=st.lam,ym=TY+TH/2,l1='',l2='',cap='';
      var th=st.tilt*Math.PI/180,c=Math.cos(th),s=Math.sin(th);
      if(st.mode==='bounce'){
        tank('#7cc3ea');
        var p0=mod(lam/4+V1*st.t,lam);
        wavesIn(c,s,p0,lam,TX,TY,WX,TY+TH,'rgba(255,255,255,.95)');
        wavesIn(-c,s,p0-2*WX*c,lam,TX,TY,WX,TY+TH,'rgba(255,182,77,.95)');
        barrier(WX,TY,16,TH);
        line2(WX-140,ym,WX,ym,'#17395c',2,[5,5]);
        arrow(WX-120*c,ym-120*s,WX-6*c,ym-6*s,'#17395c',3);
        arrow(WX-6*c,ym+6*s,WX-120*c,ym+120*s,'#b86a00',3);
        frame();
        l1='Angle coming in: '+st.tilt+'°     Angle going out: '+st.tilt+'°';
        l2='white: coming in      gold: bouncing back';
        cap='The waves bounce off the wall. The angle coming in matches the angle going out.';
      }else if(st.mode==='depth'){
        var r=1-.6*st.shallow/100,lam2=lam*r,v2=V1*r,s2=r*s,c2=Math.sqrt(1-s2*s2);
        tank('#7cc3ea');
        ctx.fillStyle='rgba(240,226,160,.5)';ctx.fillRect(XB,TY,TX+TW-XB,TH);
        wavesIn(c,s,mod(lam/4+V1*st.t,lam),lam,TX,TY,XB,TY+TH,'rgba(255,255,255,.95)');
        wavesIn(c2,s2,mod(lam2/4+v2*st.t-XB*(r*c-c2),lam2),lam2,XB,TY,TX+TW,TY+TH,'rgba(255,255,255,.95)');
        line2(XB,TY,XB,TY+TH,'#17395c',2,[6,6]);
        line2(XB-120,ym,XB+120,ym,'#17395c',2,[5,5]);
        arrow(XB-110*c,ym-110*s,XB-5*c,ym-5*s,'#17395c',3);
        arrow(XB+5*c2,ym+5*s2,XB+110*c2,ym+110*s2,'#b86a00',3);
        txt('deep',TX+14,TY+28,18,'#17395c','left');txt('shallow',TX+TW-14,TY+28,18,'#6b5a10','right');
        frame();
        l1='Deep: '+(lam/10).toFixed(1)+' cm for one wave.  Shallow: '+(lam2/10).toFixed(1)+' cm.';
        l2=st.shallow<5?'Same depth on both sides, so no change.':'Slower in the shallow part: bunched up and bent.';
        cap='In the shallow water the waves slow down, so each wave is shorter'+(st.tilt>0&&st.shallow>5?' and the waves change direction.':'.');
      }else if(st.mode==='gap'){
        var gy=TY+TH/2,g0=gy-st.gap/2,g1=gy+st.gap/2;
        shade(g0,g1);
        barrier(BX,TY,BW,g0-TY);barrier(BX,g1,BW,TY+TH-g1);
        line2(BX+BW+8,g0,BX+BW+8,g1,'#e2574c',3);line2(BX+BW+2,g0,BX+BW+14,g0,'#e2574c',3);line2(BX+BW+2,g1,BX+BW+14,g1,'#e2574c',3);
        frame();
        l1='Gap: '+(st.gap/10).toFixed(1)+' cm wide.   One wave: '+(lam/10).toFixed(1)+' cm long.';
        l2=st.gap<lam?'The gap is narrower than one wave: they spread out!':(st.gap<2*lam?'A little wider than one wave: they spread out some.':'A wide gap: most of the waves go straight on.');
        cap=l2;
      }else{
        shade(EDGE_Y,TY+TH+80);
        barrier(BX,TY,BW,EDGE_Y-TY);
        circ(BX+BW/2,EDGE_Y,6,'#e2574c','#fff',2);
        frame();
        l1='One wave: '+(lam/10).toFixed(1)+' cm long.';
        l2=st.f<=3?'Long waves bend a lot round the edge.':'Short waves bend only a little round the edge.';
        cap=l2;
      }
      panel(8,264,504,70,'rgba(255,253,246,.96)');
      txt(l1,260,292,18,'#17395c','center');txt(l2,260,320,18,'#46647f','center');
      api.caption(cap);
    });
  },
  reveal:'The lines of waves you saw are called {{wavefront|wavefronts}}. A wavefront joins all the crests that are side by side.\n\nA {{ripple-tank|ripple tank}} lets us see water waves clearly. It showed us three things.\n\nWaves can {{reflection|bounce}} off a flat wall. Waves can {{refraction|bend}} when the water gets shallower, because they slow down. And waves can spread out when they go through a gap or past an edge. That spreading is called {{diffraction}}.\n\nA narrow gap spreads waves the most. Long waves spread out more than short waves.',
  story:{title:'The Monsoon Mystery',text:'It was the first night of the monsoon, and something was disturbing the water in Khala Zara’s big {{ripple-tank|ripple tank}}.\n\n“A secret splasher!” whispered Sami, hugging a cushion.\n\n“Every mystery has a sensible answer,” said Noor, who had read nine mystery books this month and trusted none of them. She shone a torch on the water. Neat, straight {{wavefront|wavefronts}} rolled across the tray, one after another.\n\n“They hit the wall and come back,” said Sami, peeping over the cushion. “They are going backwards!”\n\n“That is {{reflection}},” said Noor. “The waves bounce off the wall.”\n\nNext they saw something stranger. In the shallow end, the waves slowed down and bunched up. “{{refraction|Refraction}},” murmured Khala Zara, polishing her glasses on her dupatta. “Slower waves, shorter wavelength, a bend in the path.”\n\nFinally, the waves squeezed through a narrow gap in the divider and spread out into little half-circles on the other side. That was {{diffraction}}.\n\n“Follow the wavefronts back,” said Noor. “They all start in one place.”\n\nThe torch swung to the corner. There sat Mr Gurgle, dipping one wing in the tank and flapping it in and out, looking very pleased with his new hobby.\n\n“Case closed,” said Noor. “The splasher is a pigeon.”'},
  inside:{title:'What the ripple tank shows',text:'A ripple tank is a shallow tray of water. A little bar, the dipper, taps the surface to make straight wavefronts. A lamp shines through the water onto a white sheet below, so crests and troughs show up as bright and dark stripes.\n\n<b>Reflection:</b> waves hit a flat barrier and bounce back. The angle coming in equals the angle going out.\n\n<b>Refraction:</b> when waves go from deep water into shallow water, they slow down. The frequency stays the same, so the wavelength gets shorter. If the waves arrive at a slant, they change direction.\n\n<b>Diffraction at a gap:</b> waves spread out as they pass through. The effect is biggest when the gap is about as wide as one wavelength, or narrower. A wide gap lets most of the wave go straight on.\n\n<b>Diffraction at an edge:</b> waves bend a little round the corner of a barrier. Longer wavelengths bend more.'},
  challenge:{text:'Press <b>Gap</b>. Make the gap <b>narrower than one wave</b> (smaller than the distance from one wave-top to the next). Watch the waves fan out.',
    hint:'Press “Gap”, then slide the gap size to the left. You can also slow the dipper to make longer waves.',
    check:function(api){var s=api.state;return s.mode==='gap'&&s.gap<s.lam*.95;}},
  checks:[
    {q:'Waves go from deep water into shallow water. What happens to their speed?',opts:['They slow down','They speed up','They stay exactly the same'],a:0,why:'Shallow water slows the waves down. That is what makes them bunch up and bend.'},
    {q:'Which gap makes waves spread out the most?',opts:['A gap much wider than one wave','A gap as wide as the whole tank','A gap about as wide as one wave, or narrower'],a:2,why:'Diffraction is greatest when the gap is about the same size as the wavelength, or smaller.'},
    {q:'Which waves bend the most round the edge of a barrier?',opts:['Short waves','Long waves','They all bend the same'],a:1,why:'The longer the wavelength, the more the waves bend round an edge.'}
  ],
  home:'Put about 1 cm of water in a baking tray. Stand a ruler or a flat plastic lid in it as a wall. Tap the water at one end and watch the ripples bounce off the wall. Try making a gap with two lids. Keep the tray away from anything electric.',
  dinner:'You can hear a friend talking from round a corner, but you cannot see them. Sound and light are both waves. Why do you think sound bends round corners much more than light does?'});

/* ---------------- words: room 3.4 ---------------- */
PL.word({id:'sound',w:'sound',say:'SOWND',room:'3.4',
  mean:'What we hear. It starts when something shakes and the shaking travels through the air to our ears.',
  ex:'The drum made a loud sound when I hit it.',
  ur:'آواز',
  formal:'Sound: a longitudinal wave produced by a vibrating source. It needs a medium to travel through. Humans can hear frequencies from about 20 Hz to 20 000 Hz.'});
PL.word({id:'compression',w:'compression',say:'kum-PRESH-un',room:'3.4',
  mean:'A place in a sound wave where the air is squashed closer together.',
  ex:'When the drum skin moves out, it makes a compression: a squashed patch of air.',
  mix:['rarefaction'],mixNote:'A compression is squashed air. A rarefaction is stretched-out air.',
  mixQ:[{s:'In a sound wave, a place where the air is squashed together is a ___ .',a:'compression',b:'rarefaction',ans:'a',why:'Squashed together is a compression. Spread thin is a rarefaction.'}],
  ur:'تکثیف',
  formal:'Compression: a region in a longitudinal wave (such as sound) where the particles are closer together than normal, so the pressure is higher.'});
PL.word({id:'rarefaction',w:'rarefaction',say:'rair-ih-FAK-shun',room:'3.4',
  mean:'A place in a sound wave where the air is stretched out and spread thin.',
  ex:'Between two squashed patches there is a rarefaction, where the air is spread thin.',
  mix:['compression'],mixNote:'A rarefaction is stretched-out air. A compression is squashed air.',
  mixQ:[{s:'In a sound wave, a place where the air is spread thin is a ___ .',a:'compression',b:'rarefaction',ans:'b',why:'Spread thin is a rarefaction. Squashed together is a compression.'}],
  root:'From Latin “rarus”, which means “thin” or “not close together”. The word “rare” comes from it too.',ur:'تخلخل',
  formal:'Rarefaction: a region in a longitudinal wave where the particles are further apart than normal, so the pressure is lower.'});
PL.word({id:'medium',w:'medium',say:'MEE-dee-um',room:'3.4',
  mean:'The stuff a wave travels through, such as air, water or metal.',
  ex:'Air is the medium that carries your voice to your friend.',
  root:'From Latin “medium”, which means “middle”. The medium is the stuff in the middle, between the sender and the listener. More than one is “media”.',ur:'واسطہ',
  formal:'Medium: the substance (solid, liquid or gas) through which a wave travels. Sound needs a medium to travel through, so it cannot travel through a vacuum.'});
PL.word({id:'pitch',w:'pitch',say:'PICH',room:'3.4',
  mean:'How high or low a sound is. A mouse squeaks with a high pitch. A lion roars with a low pitch.',
  ex:'The little flute has a higher pitch than the big drum.',
  mix:['loudness'],mixNote:'Pitch is how high or low a sound is. Loudness is how strong it is.',
  mixQ:[{s:'A tiny whistle and a deep drum sound different in ___ .',a:'pitch',b:'loudness',ans:'a',why:'High or low is pitch. Loud or quiet is loudness.'}],
  ur:'تیزی',
  formal:'Pitch: how high or low a note sounds. A higher frequency gives a higher pitch.'});
PL.word({id:'loudness',w:'loudness',say:'LOWD-ness',room:'3.4',
  mean:'How strong a sound seems to your ears: quiet or noisy.',
  ex:'Clap softly, then clap hard, to change the loudness.',
  mix:['pitch'],mixNote:'Loudness is how strong a sound is. Pitch is how high or low it is.',
  mixQ:[{s:'You turn the volume knob up, so the music gets bigger in ___ .',a:'pitch',b:'loudness',ans:'b',why:'The volume knob changes loudness. It does not make the notes higher or lower.'}],
  ur:'بلندی',
  formal:'Loudness: how loud a sound seems. A larger amplitude of the sound wave gives a louder sound.'});
PL.word({id:'audible',w:'audible',say:'AW-dih-bul',room:'3.4',
  mean:'Able to be heard. A sound you can hear is audible.',
  ex:'A whisper is barely audible across a noisy room.',
  root:'From Latin “audire”, which means “to hear”. Think of audio and audience.',ur:'قابل سماعت',
  formal:'Audible: able to be heard. The range of frequencies audible to humans is approximately 20 Hz to 20 000 Hz (20 kHz).'});
PL.word({id:'infrasound',w:'infrasound',say:'IN-fruh-sound',room:'3.4',
  mean:'Sound that is too low for people to hear: fewer than 20 {{hertz|wiggles}} each second.',
  ex:'Elephants use infrasound to talk to each other from far away.',
  mix:['ultrasound'],mixNote:'Infrasound is too low to hear. Ultrasound is too high to hear.',
  root:'From Latin “infra”, which means “below”.',
  formal:'Infrasound: sound with a frequency below 20 Hz, lower than the range of human hearing.'});
PL.word({id:'kilohertz',w:'kilohertz',say:'KIL-oh-herts',room:'3.4',
  mean:'One thousand {{hertz}}. We write it kHz.',
  ex:'A dog whistle can make a sound of 25 kilohertz, which is too high for most people to hear.',
  root:'The part “kilo-” means one thousand, as in kilometre and kilogram.',ur:'کلو ہرٹز',
  formal:'Kilohertz (symbol kHz): 1 kHz = 1000 Hz. So 20 kHz = 20 000 Hz.'});
PL.word({id:'echo',w:'echo',say:'EK-oh',room:'3.4',
  mean:'A sound you hear again after it bounces off a hard surface far away.',
  ex:'I shouted in the empty hall and heard my echo.',
  root:'From Greek “ēchō”, which means “sound”.',ur:'گونج',
  formal:'Echo: a sound heard again after the sound wave has been reflected from a surface.'});
PL.word({id:'speed-of-sound',w:'speed of sound',say:'SPEED of SOWND',room:'3.4',
  mean:'How far sound travels each second. In air it is about 340 metres each second.',
  ex:'The speed of sound is why thunder arrives after the lightning.',
  ur:'آواز کی رفتار',
  formal:'Speed of sound in air: approximately 330–350 m/s. In general, sound travels faster in solids than in liquids, and faster in liquids than in gases (about 1500 m/s in water and about 5000 m/s in steel).'});
PL.word({id:'ultrasound',w:'ultrasound',say:'UL-truh-sound',room:'3.4',
  mean:'Sound that is too high for people to hear. Bats and dolphins use it.',
  ex:'Some bats find insects in the dark by using ultrasound.',
  mix:['infrasound'],mixNote:'Ultrasound is too high to hear. Infrasound is too low to hear.',
  mixQ:[{s:'A sound of 40 000 hertz is too high for us to hear. It is ___ .',a:'ultrasound',b:'infrasound',ans:'a',why:'Above 20 000 hertz (20 kHz) is ultrasound. Below 20 hertz is infrasound.'}],
  root:'From Latin “ultra”, which means “beyond”.',ur:'ماورائے صوت',
  formal:'Ultrasound: sound with a frequency higher than 20 kHz (20 000 Hz), above the range of human hearing.'});
PL.word({id:'sonar',w:'sonar',say:'SO-nar',room:'3.4',
  mean:'A way to find things under water by sending out a ping of sound and timing the {{echo}}.',
  ex:'The fishing boat used sonar to find a shoal of fish.',
  root:'It is short for SOund Navigation And Ranging.',ur:'سونار',
  formal:'Sonar: uses pulses of ultrasound and their echoes to find the depth of water or the position of objects. depth = (wave speed × time for the echo) ÷ 2.'});
PL.word({id:'non-destructive-testing',w:'non-destructive testing',say:'non-dis-TRUK-tiv TEST-ing',room:'3.4',
  mean:'Checking inside a machine part for hidden cracks without breaking or cutting it open.',
  ex:'Engineers used non-destructive testing to check the bridge for cracks.',
  formal:'Non-destructive testing: ultrasound pulses sent into a material are reflected by cracks or faults inside it. The time for the echoes to return shows where a fault is, without damaging the material.'});

/* ---------------- discoveries: room 3.4 ---------------- */
PL.disc({id:'sound-air',room:'3.4',icon:'🔔',title:'Wiggle the Air',minutes:10,
  words:['sound','compression','rarefaction','medium'],
  cover:['3.4.1','3.4.2','3.4.4','3.4.10'],
  spark:'A speaker shakes at one end of a long glass pipe. An ear waits at the other end. Watch the tiny bits of air. Then pump the air out of the pipe, a little at a time. What does the ear hear?',
  sim:function(api){
    var st=api.state;st.air=100;st.size=7;st.t=0;st.loud=.7;st.sawSilent=false;
    var X0=110,X1=440,TY=62,TH=100,NP=170,LAM=100,V=110,K=2*Math.PI/LAM,W=K*V;
    var seed=7,P=[],i;
    function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
    P.push({x:290,y:TY+TH/2,th:.001,red:true});
    for(i=1;i<NP;i++)P.push({x:X0+rnd()*(X1-X0),y:TY+9+rnd()*(TH-18),th:rnd()});
    function mod(a,m){return ((a%m)+m)%m;}
    function amp(x){var a=st.air/100;return st.size*a*Math.exp(-3*(1-a)*(x-X0)/(X1-X0));}
    function calc(){var a=st.air/100;st.loud=(st.size/10)*a*Math.exp(-3*(1-a));if(st.air<=10)st.sawSilent=true;}
    api.slider('🫧 Air in the pipe (pump it out!)',0,100,100,5,function(v){st.air=v;calc();},function(v){return Math.round(v)+'% air left';});
    api.slider('🔊 How hard the speaker pushes',3,10,7,1,function(v){st.size=v;calc();},function(v){return 'push '+Math.round(v);});
    api.button('👂 Hear it',function(){
      calc();
      if(st.loud>.03&&typeof tone==='function'){try{tone(330,.6,'sine',.04+.2*st.loud);}catch(e){}}
      api.caption(st.loud>.03?'The ear hears a note.':'The ear hears nothing at all.');
    },'go');
    api.slowBtn();
    api.onReset(function(){st.t=0;});
    api.onTick(function(dt){st.t+=dt;calc();});
    api.onDraw(function(){
      skyBg();
      var a=st.air/100,th0=W*st.t,j;
      /* the pipe */
      rr2(90,TY-6,X1-90+8,TH+12,12);ctx.fillStyle='rgba(207,230,246,.5)';ctx.fill();ctx.strokeStyle='#7fa8c9';ctx.lineWidth=4;ctx.stroke();
      /* the speaker */
      var xc=96+st.size*.8*Math.sin(-th0);
      ctx.fillStyle='#4a5568';rr2(18,TY-4,52,TH+8,8);ctx.fill();
      ctx.fillStyle='#8896ab';ctx.beginPath();ctx.moveTo(70,TY+10);ctx.lineTo(70,TY+TH-10);ctx.lineTo(xc,TY+TH-28);ctx.lineTo(xc,TY+28);ctx.closePath();ctx.fill();
      /* tiny bits of air */
      for(j=0;j<P.length;j++){
        var p=P[j];
        if(p.th>=a)continue;
        var px=p.x+amp(p.x)*Math.sin(K*(p.x-X0)-th0);
        if(p.red)circ(px,p.y,6,'#e2574c','#fff',2);else dot(px,p.y,3.5,'#3f87c9');
      }
      var red=P[0];
      if(a>.02)line2(red.x-30,red.y,red.x+30,red.y,'rgba(226,87,76,.45)',2,[3,4]);
      /* squashes and stretches as a strip */
      var sx;
      for(sx=X0;sx<X1;sx+=3){
        var A=amp(sx),dens=-A*K*Math.cos(K*(sx-X0)-th0);
        var al=clamp(.45+dens*.9,.04,.95)*(.2+.8*a);
        ctx.fillStyle='rgba(36,95,154,'+al.toFixed(3)+')';ctx.fillRect(sx,172,3.5,20);
      }
      ctx.strokeStyle='#7fa8c9';ctx.lineWidth=2;ctx.strokeRect(X0,172,X1-X0,20);
      if(amp(X0+60)>1.5){
        var xs=X0+mod(Math.PI+th0,2*Math.PI)/K;if(xs<X0+40)xs+=LAM;
        var xr=xs+LAM/2;if(xr>X1-30)xr=xs-LAM/2;
        if(xs<X1-20)txt('squashed',xs,214,18,'#245f9a','center');
        if(xr>X0+30)txt('stretched',xr,236,18,'#9a2a20','center');
      }
      /* the ear */
      ctx.font='38px serif';ctx.textAlign='left';ctx.fillStyle='#17395c';ctx.fillText('👂',462,TY+TH/2+14);
      arrow(130,40,250,40,'#5fa84f',4);txt('sound goes this way',190,24,18,'#2f6a22','center');
      /* the two bars */
      txt('air left',14,270,18,'#17395c','left');
      ctx.fillStyle='#dbe7f1';rr2(110,254,250,20,6);ctx.fill();ctx.fillStyle='#3f87c9';rr2(110,254,Math.max(2,250*a),20,6);ctx.fill();
      txt(Math.round(st.air)+'%',372,270,18,'#17395c','left');
      txt('ear hears',14,306,18,'#17395c','left');
      var lv=clamp(st.loud,0,1);
      ctx.fillStyle='#dbe7f1';rr2(110,290,250,20,6);ctx.fill();ctx.fillStyle='#5fa84f';rr2(110,290,Math.max(2,250*lv),20,6);ctx.fill();
      txt(st.loud<.03?'nothing!':(st.loud<.2?'very quiet':(st.loud<.5?'quiet':'loud')),372,306,18,'#17395c','left');
      api.caption(st.air<=10?'No air, no sound! The speaker still shakes, but nothing carries the shaking to the ear.':(st.air<70?'Less air to pass the shaking on, so a quieter sound reaches the ear.':'The speaker squashes the air, then stretches it. The squashes and stretches travel to the ear.'));
    });
  },
  reveal:'Your speaker shook the air in front of it. The shaking squashed the air in some places and stretched it in others. These squashes and stretches ran along the pipe to the ear.\n\nThat is {{sound}}: a wave made by a {{vibration}}. The squashed places are {{compression|compressions}}. The stretched places are {{rarefaction|rarefactions}}. Each bit of air moves to and fro along the way the sound travels, so sound is a {{longitudinal}} wave.\n\nWhen you pumped the air out, the sound faded away. Sound needs a {{medium}} to travel through. Air is a medium. Water and metal are media too. Empty space is not.',
  story:{title:'The Silencer-o-Matic',text:'Khala Zara lifted a big glass dome off the shelf, as grandly as a magician. Under it sat a little brass bell.\n\n“This is my Silencer-o-Matic,” she said. “Sami, press the button.”\n\nSami pressed. Ting-ting-ting! The brass shook and shook, and the tinkly {{sound}} floated out through the air to everybody’s ears.\n\n“Each shake squashes the air in front of it,” whispered Noor, “and that is a {{compression}}. Then the air stretches out again, and that is a {{rarefaction}}. The squashes and stretches run all the way to our ears.”\n\n“Now watch,” said Khala Zara, and she began to pump the air out of the dome. The bell was still jumping about. Sami could see it. But the ringing grew fainter… and fainter… and then it was gone.\n\n“It broke!” cried Sami.\n\n“It is working perfectly,” said Khala Zara.\n\nNoor was already scribbling. “The bell still has a {{vibration}}. But there is no air left to carry it. No {{medium}}, no sound!”\n\n“So on the Moon, nobody could hear a bell at all,” said Sami, delighted.\n\nKhala Zara let the air back in. Ting-ting-ting! The bell rang so suddenly that Mr Gurgle fell off the shelf and landed in the chai.\n\nHe did not say thank you.'},
  inside:{title:'Particles passing it on',text:'Air is made of tiny {{particle|particles}}. When the speaker cone moves out, it pushes the particles in front of it closer together. That is a compression: the pressure there is higher. Those particles then push the ones in front of them, and so on down the pipe.\n\nWhen the cone moves back, the particles spread out. That is a rarefaction: the pressure is lower.\n\nEach particle only moves a tiny bit to and fro, <b>parallel</b> to the way the sound travels. That is why sound is a longitudinal wave. The compressions and rarefactions travel along. The air particles do not.\n\nSound can travel through solids, liquids and gases, because they all have particles. In a vacuum (empty space) there are no particles, so there is nothing to pass the push along.\n\n<b>Check it:</b> a harder push makes bigger squashes, and your ear hears a louder sound.'},
  challenge:{text:'Pump out almost <b>all</b> the air, until the ear hears <b>nothing</b>. Then let the air <b>back in</b> (90% or more) and hear the sound come back.',
    hint:'Slide the air slider to 10% or less. Then slide it back up to 90% or more.',
    check:function(api){var s=api.state;return s.sawSilent&&s.air>=90;}},
  checks:[
    {q:'Sound is made when something…',opts:['vibrates','stays very still','gets very bright'],a:0,why:'Every sound starts with a vibration.'},
    {q:'You pump the air out of a pipe between a ringing bell and your ear. What do you hear?',opts:['A louder bell','Almost nothing','A higher bell'],a:1,why:'With no air to carry the vibration, almost no sound reaches your ear.'},
    {q:'In a sound wave, the bits of air move…',opts:['at right angles to the way the sound travels','in big circles','to and fro along the way the sound travels'],a:2,why:'Sound is a longitudinal wave. The air moves to and fro, parallel to the way the sound goes.'}
  ],
  home:'Put your fingers lightly on your throat and hum. Can you feel the vibration? Now stop humming. What happens? Then hold a ruler over the edge of a table, pluck the end, and watch it blur.',
  dinner:'Astronauts on the Moon talk to each other by radio, not by shouting. Why would shouting not work there?'});

PL.disc({id:'pitch-loud',room:'3.4',icon:'🎶',title:'High and Loud',minutes:10,
  words:['pitch','loudness','audible','infrasound','kilohertz'],
  cover:['3.4.3','3.4.7'],
  spark:'Turn the first dial to change how many wiggles happen each second. Turn the second dial to change how big the wiggles are. Press the button to hear the note. What does each dial change? Can your ears hear every note?',
  sim:function(api){
    var st=api.state;
    function fOf(s){return Math.pow(10,1+3.5*s/100);}
    function grp(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
    function nice(f){return f<100?Math.round(f):(f<1000?Math.round(f/10)*10:(f<10000?Math.round(f/100)*100:Math.round(f/500)*500));}
    function xOf(f){return clamp(30+460*(Math.log(Math.max(f,10))/Math.LN10-1)/3.5,30,490);}
    st.s=45;st.f=fOf(45);st.amp=.6;st.t=0;
    api.slider('🎵 Pitch dial',0,100,45,1,function(v){st.s=v;st.f=fOf(v);},function(v){return grp(nice(fOf(v)))+' wiggles each second';});
    api.slider('📢 Loudness dial',10,100,60,5,function(v){st.amp=v/100;},function(v){return Math.round(v)+'%';});
    api.button('▶ Play the note',function(){
      if(st.f>=50&&st.f<=9000&&typeof tone==='function'){try{tone(st.f,.7,'sine',.03+.14*st.amp);}catch(e){}}
      else api.caption('This little speaker cannot play a note that low or that high. Look at the picture instead!');
    },'go');
    api.slowBtn();
    api.onReset(function(){st.t=0;});
    api.onTick(function(dt){st.t+=dt;});
    api.onDraw(function(){
      skyBg();
      panel(10,10,500,196,'rgba(255,253,246,.95)');
      var f=st.f,cyc=1.5+12.5*st.s/100,Ah=12+44*st.amp,cy=122,ph=st.t*cyc*1.2;
      txt(grp(nice(f))+' wiggles each second',22,42,22,'#245f9a','left');
      txt('loudness '+Math.round(st.amp*100)+'%',498,42,22,'#9a2a20','right');
      line2(20,cy,500,cy,'rgba(23,57,92,.2)',2,[5,5]);
      ctx.strokeStyle='#3f87c9';ctx.lineWidth=4;ctx.lineJoin='round';ctx.beginPath();
      for(var x=20;x<=500;x+=2){
        var y=cy-Ah*Math.sin(2*Math.PI*cyc*(x-20)/480-ph);
        if(x===20)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.stroke();
      txt('higher pitch: waves squeezed closer',260,196,18,'#46647f','center');
      /* the hearing bar (each step to the right is ten times more wiggles) */
      var xl=xOf(20),xh=xOf(20000);
      ctx.fillStyle='#ecc9c4';ctx.fillRect(30,250,xl-30,30);ctx.fillRect(xh,250,490-xh,30);
      ctx.fillStyle='#bfe3b4';ctx.fillRect(xl,250,xh-xl,30);
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(30,250,460,30);
      txt('too low',(30+xl)/2,242,18,'#9a2a20','center');
      txt('you can hear these',(xl+xh)/2,242,18,'#2f6a22','center');
      txt('too high',470,242,18,'#9a2a20','center');
      txt('20 Hz',xl,304,18,'#17395c','center');
      txt('20 000 Hz',xh-6,304,18,'#17395c','center');
      txt('(20 kHz)',xh-6,326,18,'#46647f','center');
      ctx.font='24px serif';ctx.textAlign='left';ctx.fillStyle='#17395c';
      ctx.fillText('🐘',xOf(15)-12,274);ctx.fillText('🦇',xOf(28000)-12,274);
      var px=xOf(f);
      line2(px,250,px,284,'#e2574c',4);circ(px,250,6,'#e2574c','#fff',2);
      api.caption(f<20?'Too low for people to hear. Elephants can use sounds this low to talk to each other!':(f>20000?'Too high for people to hear. Bats and dogs can hear sounds this high!':'People can hear this sound. More wiggles each second gives a higher note.'));
    });
  },
  reveal:'The pitch dial changed how many wiggles happen each second. More wiggles each second gave a higher note. We call how high or low a note is its {{pitch}}.\n\nThe loudness dial changed how big the wiggles were. Bigger wiggles gave a louder sound. That is the {{loudness}}.\n\nPitch and loudness are different! You can make a high quiet squeak or a low loud boom.\n\nPeople can only hear notes from about 20 to 20 000 wiggles each second. Those sounds are {{audible}}. We count wiggles in {{hertz}}, so 20 000 hertz is 20 {{kilohertz}}. Notes that are too low are {{infrasound}}. Notes that are too high are {{ultrasound}}.',
  story:{title:'The Silent Whistle',text:'Sami proudly held up a little silver whistle. “It is a silent whistle!” he said. “I blew and blew, and nothing came out!”\n\n“Nothing came out for YOU,” said Noor, who knew a plot twist when she heard one. “Its {{pitch}} is so high that people cannot hear it.”\n\nJust then Pappu, the neighbour’s dog, bounded up the stairs with his ears pricked and his tail whirling like a ceiling fan.\n\n“He heard it!” said Khala Zara, delighted. “A dog can hear notes much higher than we can. We can only hear from 20 {{hertz}} up to 20 {{kilohertz}}. This whistle is higher than that. It is no problem for Pappu.”\n\nSami blew again. Pappu’s tail whirled faster. Biscuit the cat’s ears swivelled like two little radar dishes. Mr Gurgle did not flinch, because he was fast asleep with a samosa in his beak.\n\n“And what about {{loudness}}?” asked Sami. He banged a tin lid. Then he banged it harder.\n\n“Louder,” said Noor, “but the same pitch. Pitch is how many wiggles each second. Loudness is how big the wiggles are.”\n\nSami blew the whistle as hard as he could. Pappu raced round the roof in delight. It was the loudest silent whistle in the world.'},
  inside:{title:'Frequency, amplitude and your ears',text:'A sound wave has a <b>frequency</b>: the number of vibrations each second, measured in hertz (Hz). A higher frequency makes a higher pitch. A middle note on a piano is about 260 Hz.\n\nA sound wave also has an <b>amplitude</b>: the biggest push of the air away from its rest position. A larger amplitude makes a louder sound. The amplitude does not change the pitch.\n\nHuman ears can hear approximately 20 Hz to 20 000 Hz (20 kHz). Below 20 Hz is infrasound. Above 20 kHz is ultrasound. Older people hear fewer high notes than children, so you may hear higher notes than your grandparents!\n\n<b>Units:</b> 1 kHz = 1000 Hz. A sound of 500 vibrations each second has f = 500 Hz = 0.5 kHz.\n\n<b>What if?</b> Double the frequency and the note rises by an octave, as musicians say.'},
  challenge:{text:'Show that pitch and loudness are <b>different</b>. Make a sound that is <b>high</b> (more than 5 000 wiggles each second) and <b>quiet</b> (loudness 30% or less).',
    hint:'Turn the pitch dial well to the right, and the loudness dial down to the left.',
    check:function(api){var s=api.state;return s.f>=5000&&s.amp<=.3;}},
  checks:[
    {q:'Which change makes a sound higher in pitch?',opts:['Bigger wiggles','More wiggles each second','Fewer wiggles each second'],a:1,why:'More vibrations each second means a higher frequency and a higher pitch.'},
    {q:'A drum is hit harder. Which gets bigger?',opts:['Loudness','Pitch','The speed of sound'],a:0,why:'A harder hit makes bigger vibrations, so the sound is louder.'},
    {q:'Which sound can a healthy young person hear?',opts:['5 Hz','30 000 Hz','15 000 Hz'],a:2,why:'People hear about 20 Hz to 20 000 Hz. 15 000 Hz is inside that range.'}
  ],
  home:'Stretch a rubber band between two fingers and pluck it. Stretch it tighter and pluck again. Is the note higher or lower? Now pluck it harder. What changes this time? (Keep the band away from your face.)',
  dinner:'A dog can hear a whistle that you cannot hear at all. Why might animals need to hear different sounds from us? What could a bat or an elephant be listening for?'});

PL.disc({id:'echo-cliff',room:'3.4',icon:'⛰️',title:'Echo Cliff',minutes:10,
  words:['echo','speed-of-sound'],
  cover:['3.4.5','3.4.6','3.4.8'],
  spark:'You are standing in front of a big cliff. Slide to move the cliff nearer or further away, then clap! Watch the stopwatch. How long does the clap take to come back? Does a far cliff take longer?',
  sim:function(api){
    var st=api.state;st.d=100;st.temp=20;st.t=-1;st.T=0;st.done=false;
    var S=2.4,X0=60,SLOW=5,CY=190;
    function sp(){return 331.3+.606*st.temp;}
    api.slider('📏 How far away the cliff is',40,170,100,5,function(x){st.d=x;st.t=-1;st.done=false;},function(x){return Math.round(x)+' metres';});
    api.slider('🌡 How warm the air is',10,35,20,5,function(x){st.temp=x;st.t=-1;st.done=false;},function(x){return Math.round(x)+' °C';});
    api.button('👏 Clap!',function(){st.t=0;st.done=false;api.caption('');},'go');
    api.slowBtn();
    api.onReset(function(){st.t=-1;st.done=false;});
    api.onTick(function(dt){
      if(st.t<0||st.done)return;
      st.t+=dt/SLOW;
      var T=2*st.d/sp();
      if(st.t>=T){st.t=T;st.T=T;st.done=true;}
    });
    function pulses(cx,r,a0,a1,col,limitX,left){
      for(var i=0;i<3;i++){
        var rr=r-i*14;
        if(rr<=2)continue;
        var edge=left?cx-rr:cx+rr;
        if(left?(edge>limitX||edge<X0):(edge>=limitX))continue;
        var half=Math.min(.6,100/rr);
        ctx.strokeStyle=col;ctx.globalAlpha=1-i*.3;ctx.lineWidth=5-i;ctx.lineCap='round';
        ctx.beginPath();ctx.arc(cx,CY,rr,a0-half,a0+half);ctx.stroke();
      }
      ctx.globalAlpha=1;
    }
    api.onDraw(function(){
      skyBg();cloud(250,50,.9);cloud(90,86,.7);
      grassGround(250);
      var xc=X0+st.d*S,v=sp();
      /* the cliff */
      ctx.fillStyle='#8f8576';ctx.beginPath();
      ctx.moveTo(xc,250);ctx.lineTo(xc,96);ctx.lineTo(xc+16,70);ctx.lineTo(xc+34,98);ctx.lineTo(xc+54,64);ctx.lineTo(xc+78,92);ctx.lineTo(560,80);ctx.lineTo(560,250);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#6d6558';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(xc,250);ctx.lineTo(xc,96);ctx.stroke();
      person(X0,250,'#e2574c',1.1);
      if(st.t>=0&&st.t*SLOW<.5)txt('👏',X0+14,CY-30,28,'#17395c','left');
      /* the sound pulses: the first goes out, the second comes back */
      if(st.t>=0){
        var r=v*st.t*S;
        ctx.save();ctx.beginPath();ctx.rect(0,0,xc-2,250);ctx.clip();
        pulses(X0+12,r,0,0,'#3f87c9',xc,false);
        var xi=2*xc-(X0+12);
        pulses(xi,r,Math.PI,Math.PI,'#e2574c',xc,true);
        ctx.restore();
      }
      /* distance */
      arrow(X0+8,274,xc-6,274,'#17395c',2);arrow(xc-8,274,X0+10,274,'#17395c',2);
      txt(Math.round(st.d)+' m',(X0+xc)/2,266,18,'#17395c','center');
      panel(10,8,170,40,'rgba(255,253,246,.95)');
      txt('⏱ '+(st.t<0?'0.00':st.t.toFixed(2))+' s',95,36,22,'#17395c','center');
      var tr=Math.round(st.T*100)/100,two=Math.round(2*st.d);
      if(st.done){
        txt('There and back: '+two+' m.  Time: '+tr.toFixed(2)+' s.',260,304,18,'#17395c','center');
        txt('Speed = '+two+' ÷ '+tr.toFixed(2)+' = about '+Math.round(two/tr)+' m/s',260,330,18,'#2f6a22','center');
        api.caption('The clap went to the cliff and back in '+tr.toFixed(2)+' seconds. It travelled '+two+' metres, so sound goes about '+Math.round(two/tr)+' metres each second.');
      }else{
        txt(st.t<0?'Press Clap! and watch the stopwatch.':'The sound goes to the cliff, then comes back…',260,304,18,'#17395c','center');
        txt('The animation is slowed down 5 times.',260,330,18,'#46647f','center');
      }
    });
  },
  reveal:'You timed how long a clap took to reach the cliff and come back. The sound you heard again is an {{echo}}. An echo is sound that has been {{reflection|reflected}}: it bounced off a hard surface.\n\nThe sound went there <b>and</b> back, so it travelled <b>2 × the distance to the cliff</b>. Divide that by the time and you get the {{speed-of-sound|speed of sound}}: about 340 metres each second in air.\n\nWarm air makes sound a little faster. Cold air makes it a little slower.',
  story:{title:'The Polite Cliff',text:'Khala Zara took the children on a picnic to the hills, where a tall grey cliff stood across the valley like a giant’s wall.\n\n“How far away is that cliff?” she asked, unwrapping a mountain of parathas. “No tape measure allowed.”\n\nSami clapped. A moment later the cliff clapped back, smaller and cheekier. “It copied me!” he squealed.\n\n“That is an {{echo}},” said Noor. “The {{sound}} hit the cliff and bounced back.” She held up Khala Zara’s stopwatch. “Clap again, and I will time it.”\n\nClap. One second later, the echo came home. Noor stopped the watch. “One second!”\n\n“The {{speed-of-sound|speed of sound}} is about 340 metres each second,” said Khala Zara. “So in one second, sound travels 340 metres.”\n\n“So the cliff is 340 metres away!” shouted Sami, and he began to pack up the parathas, ready for a very long walk.\n\n“Half,” said Noor, snatching a paratha back. “The sound went there AND back. So the cliff is only 170 metres away.”\n\nSami unpacked everything again with great relief. Mr Gurgle, who had hitched a lift in the picnic basket, ate the last paratha in one gulp.\n\n“Paratha!” shouted Sami, to test the cliff.\n\n“Paratha!” said the cliff, politely.'},
  inside:{title:'Measuring the speed of sound',text:'<b>Method 1: use an echo.</b><br>1. Stand far from a big, flat wall, say 100 m away. Measure the distance with a long tape.<br>2. Clap once and start a stopwatch. Stop it when you hear the echo.<br>3. The sound went there and back: 2 × 100 = 200 m.<br>4. Speed = distance ÷ time = 200 ÷ 0.59 = about 340 m/s.\n\nRepeat several times and take an average, because people are slow at pressing stopwatches.\n\n<b>Method 2: two people far apart.</b> One bangs two wooden blocks together. The other starts the stopwatch when they SEE the bang and stops it when they HEAR it. Light takes almost no time, so the time is the sound’s journey. Speed = distance ÷ time.\n\nIn air the speed of sound is approximately 330–350 m/s, and a little higher in warm air. For a clear echo, the wall must be more than about 17 m away.'},
  challenge:{text:'Make the echo take about <b>1 second</b> to come back (between 0.95 and 1.05 seconds). Clap to check the stopwatch!',
    hint:'Sound goes about 340 metres each second. In 1 second the clap must go there AND back. So how far away is the cliff?',
    check:function(api){var s=api.state;return s.done&&s.T>=.95&&s.T<=1.05;}},
  checks:[
    {q:'Sound travels about 340 m/s in air. A clap takes 1 second to reach a cliff and come back. About how far away is the cliff?',opts:['340 m','170 m','680 m'],a:1,why:'The sound goes there and back, 340 m in all. So the cliff is half of that: 170 m.'},
    {q:'Sound travels about 340 m/s in air. How far does it go in 2 seconds?',opts:['170 m','340 m','680 m'],a:2,why:'Distance = speed × time = 340 × 2 = 680 m.'},
    {q:'What is an echo?',opts:['Sound that has bounced off a surface','A sound that is too high to hear','A very loud sound'],a:0,why:'An echo is sound that is reflected back from a surface, such as a cliff or a wall.'}
  ],
  home:'Find a big, flat wall or a large empty hall, well away from roads (ask a grown-up). Stand a few big steps back and clap. Can you hear an echo? Try again from further away. When is the echo easier to hear separately from your clap?',
  dinner:'In a storm we see the lightning first and hear the thunder later. Why? How could the gap between them tell us how far away the storm is?'});

PL.disc({id:'ping-machine',room:'3.4',icon:'🚢',title:'Ping!',minutes:12,
  words:['ultrasound','sonar','non-destructive-testing'],
  cover:['3.4.5','3.4.9','3.4.11','3.4.12'],
  spark:'This machine sends a ping down through air, sea water or steel. The ping bounces off the bottom and comes back. Choose a material and a depth, then press Ping! Which material brings the echo back fastest?',
  sim:function(api){
    var st=api.state;st.mat='sea';st.D=100;st.t=-1;st.T=0;st.done=false;st.rec={air:0,sea:0,steel:0};
    var SPD={air:340,sea:1500,steel:5000},NAME={air:'air',sea:'sea water',steel:'steel'};
    var S=1.2,YT=70,CX0=142,CX1=366,SLOW=10;
    function clear(){st.t=-1;st.done=false;}
    api.slider('📏 How deep the target is',10,150,100,5,function(v){st.D=v;st.rec={air:0,sea:0,steel:0};clear();},function(v){return Math.round(v)+' metres';});
    api.button('🌬 Air',function(){st.mat='air';clear();});
    api.button('🌊 Sea water',function(){st.mat='sea';clear();},'go');
    api.button('🔩 Steel',function(){st.mat='steel';clear();});
    api.button('📡 Ping!',function(){st.t=0;st.done=false;api.caption('');},'go');
    api.slowBtn();
    api.onReset(function(){clear();});
    api.onTick(function(dt){
      if(st.t<0||st.done)return;
      st.t+=dt/SLOW;
      var T=2*st.D/SPD[st.mat];
      if(st.t>=T){st.t=T;st.T=T;st.done=true;st.rec[st.mat]=T;}
    });
    function f3(x){return x.toFixed(3);}
    api.onDraw(function(){
      skyBg();
      var v=SPD[st.mat],yt=YT+st.D*S,i;
      /* the column of material */
      var fill=st.mat==='air'?'#f4f9ff':(st.mat==='sea'?'#4f9fd8':'#b4bcc6');
      ctx.fillStyle=fill;ctx.fillRect(CX0,YT,CX1-CX0,yt-YT);
      if(st.mat==='steel'){for(i=0;i<12;i++)line2(CX0,YT+i*(yt-YT)/12+4,CX1,YT+i*(yt-YT)/12-2,'rgba(255,255,255,.35)',3);}
      if(st.mat==='sea'){for(i=0;i<6;i++)line2(CX0+8,YT+14+i*(yt-YT)/6,CX1-8,YT+14+i*(yt-YT)/6,'rgba(255,255,255,.22)',2,[10,12]);}
      ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.strokeRect(CX0,YT,CX1-CX0,yt-YT);
      /* the target */
      if(st.mat==='air'){ctx.fillStyle='#b5651d';ctx.fillRect(CX0-6,yt,CX1-CX0+12,14);}
      else if(st.mat==='sea'){ctx.fillStyle='#d9b878';ctx.fillRect(CX0-6,yt,CX1-CX0+12,14);}
      else{
        ctx.strokeStyle='#3a1f14';ctx.lineWidth=5;ctx.lineJoin='round';ctx.beginPath();
        for(i=0;i<=8;i++){var cx=CX0+i*(CX1-CX0)/8,cy=yt+(i%2?-5:5);if(i)ctx.lineTo(cx,cy);else ctx.moveTo(cx,cy);}
        ctx.stroke();
      }
      var tl=st.mat==='air'?'wall':(st.mat==='sea'?'sea floor':'crack');
      txt(tl,(CX0+CX1)/2,st.D>=30?yt-10:yt+34,18,st.mat==='sea'?'#ffffff':'#17395c','center');
      /* the probe */
      var pe=st.mat==='air'?'📣':(st.mat==='sea'?'🚢':'🔎');
      ctx.font='34px serif';ctx.textAlign='left';ctx.fillStyle='#17395c';ctx.fillText(pe,(CX0+CX1)/2-17,YT-8);
      /* the ping going down and coming back */
      if(st.t>=0&&!st.done){
        var m=v*st.t,down=m<=st.D,pos=down?m:2*st.D-m,py=YT+pos*S;
        for(i=0;i<3;i++){
          var yy=down?py-i*10:py+i*10;
          if(yy<YT||yy>yt)continue;
          line2(CX0+6,yy,CX1-6,yy,down?'#ffd24d':'#ff6a55',6-i*2);
        }
        if(down)arrow((CX0+CX1)/2,py-26,(CX0+CX1)/2,py-6,'#17395c',3);else arrow((CX0+CX1)/2,py+26,(CX0+CX1)/2,py+6,'#17395c',3);
      }
      /* left: the speed in this material, and the stopwatch */
      panel(8,58,128,104,'rgba(255,253,246,.95)');
      txt('sound goes',72,84,18,'#46647f','center');
      txt(v+' m/s',72,116,24,'#2f6a22','center');
      txt('in '+NAME[st.mat],72,146,18,'#46647f','center');
      panel(8,170,128,50,'rgba(255,253,246,.95)');
      txt('⏱ '+f3(st.t<0?0:st.t)+' s',72,203,20,'#17395c','center');
      /* right: the echo times recorded for this depth */
      panel(376,58,136,170,'rgba(255,248,226,.97)','#e2b06a');
      txt('echo times',444,84,18,'#17395c','center');
      var rows=[['air','air'],['sea','sea'],['steel','steel']];
      for(i=0;i<3;i++){
        txt(rows[i][1],386,116+i*30,18,'#17395c','left');
        txt(st.rec[rows[i][0]]>0?f3(st.rec[rows[i][0]])+' s':'—',504,116+i*30,18,'#9a2a20','right');
      }
      txt('slow-mo: 10×',444,214,18,'#46647f','center');
      /* the sum */
      panel(8,262,504,70,'rgba(255,253,246,.96)');
      var all=st.rec.air>0&&st.rec.sea>0&&st.rec.steel>0;
      if(st.done){
        txt('depth = '+v+' × '+f3(st.T)+' ÷ 2 = about '+Math.round(st.D)+' m',260,290,18,'#2f6a22','center');
        txt('The ping goes down and back up, so we divide by 2.',260,318,18,'#46647f','center');
      }else{
        txt('Pick a material, choose a depth, then press Ping!',260,290,18,'#17395c','center');
        txt(all?'Look at the three echo times: which is shortest?':'Try all three materials at the same depth.',260,318,18,'#46647f','center');
      }
      api.caption(st.done?(all?'Same depth, three materials: the echo is quickest in steel, then sea water, and slowest in air.':'The echo came back after '+f3(st.T)+' seconds in '+NAME[st.mat]+'.'):'');
    });
  },
  reveal:'In steel the echo came back fastest. In sea water it was slower, and in air it was slowest. Sound travels faster in a solid than in a liquid, and faster in a liquid than in a gas.\n\nYou can measure distance with sound: <b>depth = speed × time ÷ 2</b>. We divide by 2 because the ping goes down and back up.\n\nBoats use this in {{sonar}}. They send out a ping of {{ultrasound}}: sound too high for us to hear. They time the {{echo}}. Engineers use it for {{non-destructive-testing|non-destructive testing}}: an echo from a crack shows where a hidden fault is, without breaking anything. Doctors use it to scan soft parts of the body.',
  story:{title:'The Squeak-o-Scope',text:'One morning, a mysterious drip, drip, drip began somewhere inside Khala Zara’s old steel water pipe. The pipe ran behind a wall, along a ceiling and under three floors of flowerpots.\n\n“I shall knock the wall down,” said Sami, finding a hammer from somewhere.\n\n“Absolutely not,” said Khala Zara. She fetched a box with a red button. “This is my Squeak-o-Scope. It sends a ping of {{ultrasound}} into the pipe. That is sound so high that nobody can hear it.”\n\n“Then how do you know it works?” asked Sami.\n\n“By the {{echo}}.”\n\nShe pressed the button. The screen drew two blips. The first echo came back after 0.002 seconds, from a crack inside the pipe. The second came back later, from the far end.\n\n“Sound goes about 5000 metres each second in steel,” said Noor, reading the box. “So the crack is 5000 × 0.002 ÷ 2 = 5 metres away.”\n\nShe counted five long steps along the pipe and stopped under the second flowerpot. Khala Zara tapped the spot with a spoon, and out came one fat drip. Mr Gurgle, who was sitting there, hopped away, suddenly very wet.\n\n“That is {{non-destructive-testing|non-destructive testing}},” said Khala Zara. “We found the crack without breaking anything. Boats use the same idea, and they call it {{sonar}}. Doctors use it to look inside people.”\n\nSami put the hammer down. “It is a very good idea,” he said. “But I did want to hit something.”'},
  inside:{title:'Echoes that measure',text:'<b>Depth from an echo:</b> depth = (wave speed × time for the echo) ÷ 2.\n\n<b>Example (sonar):</b> a ship sends a ping down. The echo comes back after 0.2 s. Sound goes about 1500 m/s in sea water. Depth = 1500 × 0.2 ÷ 2 = 150 m.\n\n<b>Why ultrasound?</b> It has a frequency above 20 kHz. It makes sharp, clear echoes, and it does not bother our ears.\n\n<b>Uses:</b><br>• Sonar: finding the depth of the sea, or a shoal of fish. <br>• Non-destructive testing: echoes from cracks inside metal show where they are, without cutting the metal. <br>• Medical scanning: echoes from the edges between soft parts of the body build up a safe picture of what is inside.\n\n<b>Speeds:</b> about 340 m/s in air, 1500 m/s in water and 5000 m/s in steel. Sound travels faster in solids than in liquids, and faster in liquids than in gases. The particles in a solid are packed closer, so they pass the vibration on more quickly.'},
  challenge:{text:'Press <b>Sea water</b>. Set the sea floor <b>120 metres</b> down and press <b>Ping!</b> Then use depth = speed × time ÷ 2 to check the depth.',
    hint:'Choose Sea water, slide the depth to 120 metres, then press Ping! and wait for the echo.',
    check:function(api){var s=api.state;return s.done&&s.mat==='sea'&&Math.abs(s.D-120)<1;}},
  checks:[
    {q:'A ship’s sonar ping comes back after 0.4 s. Sound goes 1500 m/s in sea water. How deep is the sea?',opts:['150 m','300 m','600 m'],a:1,why:'Depth = 1500 × 0.4 ÷ 2 = 300 m. We divide by 2 because the ping goes down and back.'},
    {q:'Sound travels fastest in…',opts:['steel','sea water','air'],a:0,why:'Sound is fastest in solids, then liquids, then gases.'},
    {q:'Ultrasound is sound with a frequency…',opts:['below 20 Hz','between 20 Hz and 20 kHz','above 20 kHz'],a:2,why:'Ultrasound is higher than 20 kHz, too high for people to hear.'}
  ],
  home:'Ask a grown-up for a whole mug and an old cracked one (with no sharp edges). Tap each one gently with a spoon. A whole mug rings, but a cracked one sounds dull. Engineers use ultrasound to find hidden cracks in a similar way, without damaging the thing.',
  dinner:'Bats and dolphins find their way using echoes of very high sounds. How could a bat use the time an echo takes to know how far away a moth is?'});

})();
