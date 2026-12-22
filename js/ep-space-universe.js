/* Physics Lab: World 6 chapter 7 of 7, "The Expanding Sky" (galaxies, the Universe, the Big Bang, space that stretches, red-shift).
   The finale of the serial "The Case of the Wandering Light" (the serial name is already in the engine, so no `serial` field). World 6 "Space", room 6.2.
   Story first, then the toy, then the words. No `to` field in `next`: the engine owner wires the next world. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'galaxy',w:'galaxy',say:'GAL-uk-see',room:'6.2',mean:'A huge family of stars, gas and dust, held together by gravity. Our own galaxy is called the Milky Way.',ex:'The Sun is one star among hundreds of billions in our galaxy.',root:'From a Greek word, “galaxias”, which means “milky”. The Milky Way got its name from its pale, milky look.',ur:'کہکشاں',formal:'A galaxy is a very large collection of stars, gas and dust held together by gravity. Our galaxy, the Milky Way, is a spiral about 100 000 light-years across that contains a few hundred billion stars. The Sun is one of them, out in one of the spiral arms. There are billions of galaxies in the Universe.'});
PL.word({id:'universe',w:'universe',say:'YOO-nih-vurss',room:'6.2',mean:'Everything that exists: all of space, and every galaxy, star and planet in it. It is about 14 billion years old.',ex:'There are billions of galaxies in the universe.',root:'From the Latin “universus”, which means “all together” or “the whole”.',ur:'کائنات',formal:'The Universe is all of space and time and everything in it: matter, energy, galaxies, stars and planets. It is about 13.8 billion years old. It is expanding: the distances between faraway galaxies keep growing.'});
PL.word({id:'big-bang',w:'Big Bang',say:'BIG bang',room:'6.2',mean:'The start of the Universe, about 14 billion years ago, when all of space was very hot and squeezed together. Space has been stretching ever since. It was not an explosion in empty space.',ex:'Galaxies are still moving apart today because space has been stretching since the Big Bang.',root:'The astronomer Fred Hoyle used the name “big bang” on the radio in 1949. The name stuck, even though it was not really a bang.',ur:'بگ بینگ (کائنات کا آغاز)',formal:'The Big Bang theory says that the Universe began about 13.8 billion years ago from an extremely hot, dense state, and that space itself has been expanding ever since. It was not an explosion of matter into empty space, and it has no centre. Evidence for it includes the red-shift of distant galaxies and the faint glow of microwaves that fills the whole sky (the cosmic microwave background radiation).'});
PL.word({id:'red-shift',w:'red-shift',say:'RED-shift',room:'6.2',mean:'The way light from a faraway galaxy is stretched on its long trip, so its colours slide towards the red end of the spectrum. The farther away the galaxy, the bigger the red-shift.',ex:'The farther the galaxy, the bigger the red-shift of its light.',root:'Just “red” and “shift”. The colours shift (slide) towards red, the long-wave end of the spectrum.',ur:'سرخ منتقلی (روشنی کا سرخ رنگ کی طرف کھسکنا)',formal:'Red-shift is the increase in the wavelength of light from distant galaxies, so that the features of their spectra are shifted towards the red end. Light from almost all distant galaxies is red-shifted, and the further away a galaxy is, the greater its red-shift and the faster it is moving away from us. This is evidence that the Universe is expanding, and so evidence for the Big Bang.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'un-galaxy',name:'Galaxies and the Universe: how big is the sky?',world:'space',room:'6.2',
  sum:'Stars come in huge families called galaxies, held together by gravity. Our galaxy is the Milky Way. It has a few hundred billion stars and is about 100 000 light-years across, with the Sun far out in one arm. The pale stripe across a dark sky is us looking along it from inside. There are billions of other galaxies, and the Universe is everything: every galaxy and all the space between. It is about 14 billion years old. From small to big: Earth, the Solar System, the Milky Way, the Universe.',
  dinner:'Which is bigger, the Solar System or the Milky Way? And which is bigger, the Milky Way or the Universe? (Make a ladder: Earth, Solar System, Milky Way, Universe. Each step is hugely bigger than the one before.)',
  home:'Sprinkle a pinch of salt on a dark tray. From across the room the grains blur into a pale cloud, like the Milky Way’s stripe. Step closer and they separate into single grains, like stars. With a grown-up, look for the real stripe on a clear, dark night, away from bright lights.'});
NEXT.concept({id:'un-expand',name:'The expanding Universe: Big Bang and red-shift',world:'space',room:'6.2',
  sum:'Space itself is stretching. It has been since the Big Bang about 14 billion years ago, when all of space was very hot and squeezed together. Faraway galaxies are carried apart as the space between them stretches. From every galaxy it looks the same: the others move away, and the farther ones move away faster. There is no middle. Light from faraway galaxies is stretched on its long trip, so its colours slide towards the red end of the spectrum: red-shift. The farther the galaxy, the bigger the red-shift. In the toy the cloth doubled in size. A galaxy 4 steps from Home moved 4 steps, and a galaxy 1 step away moved 1 step.',
  dinner:'If you could stand on any galaxy, what would you see? (The others moving away, just like from here.) Is there a middle of the Universe? Why is “a firework in the dark” the wrong picture of the Big Bang? (Space itself began and stretched everywhere. There was no empty outside for it to explode into.)',
  home:'Draw a wavy line on a wide rubber band with a marker, then stretch the band slowly. The waves spread out: their wavelength gets longer, like the light from faraway galaxies (red-shift). Then mark dots 1 cm apart along the band, stretch it to double, and measure from the first dot. Which dot moved the most?'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'un-sun-all',c:'un-galaxy',
  kid:'Lots of people think the Milky Way is our Solar System. But the Solar System is only the Sun and its planets. The Milky Way is a galaxy with a few hundred billion stars. The whole Solar System is a tiny speck inside it.',
  parent:'Your child may mix up the Solar System (the Sun and its planets) with the Milky Way (our galaxy). The Milky Way holds hundreds of billions of stars.',
  talk:'Ask: “Is the Sun one star, or the whole Milky Way? Are the planets part of the Milky Way too?” (The Sun is one star among hundreds of billions. The Solar System is a tiny part of the Milky Way.)'});
NEXT.misc({id:'un-galaxy-one',c:'un-galaxy',
  kid:'Lots of people think the Milky Way is the whole Universe, because it holds so many stars. But it is only one galaxy. Telescopes show billions of other galaxies, each one a huge family of stars.',
  parent:'Your child may think our galaxy is everything there is. Or they may use “galaxy” and “Universe” as if they meant the same thing.',
  talk:'Ask: “If the Milky Way is one city of stars, what would you call all the cities and all the space between them?” (The Universe.)'});
NEXT.misc({id:'un-nebula-galaxy',c:'un-galaxy',
  kid:'Lots of people think a galaxy is a big cloud of gas, like a nebula. But a nebula is one cloud of gas and dust inside a galaxy, where new stars can be born. A galaxy is the whole family of stars, with many clouds like that among them.',
  parent:'Your child may mix up a nebula with a galaxy. A nebula is one cloud of gas and dust where stars are born. A galaxy is a huge family of stars.',
  talk:'Ask: “Which is bigger: one cloud where stars are born, or a whole city of stars with lots of clouds in it?”'});
NEXT.misc({id:'un-centre',c:'un-expand',
  kid:'Lots of people think the galaxies run away because Earth is in the middle of everything. But it looks the same from every galaxy: all the others seem to run away. In the toy, whichever Home you pick, the others run away from it. There is no middle.',
  parent:'Your child may think Earth is at the centre of the Universe, because the faraway galaxies move away from us.',
  talk:'Ask: “Dots on a stretching cloth: from any dot, do the others move away? Is any dot the middle?” (Every dot sees the same thing.)'});
NEXT.misc({id:'un-bang-spot',c:'un-expand',
  kid:'Lots of people think the Big Bang was an explosion at one spot, with galaxies flying out into empty space. But all of space was squeezed together and started to stretch everywhere at once. There was no empty outside to explode into, and no middle spot.',
  parent:'Your child may picture the Big Bang as a firework in the dark, with a middle and an outside.',
  talk:'Ask: “On the toy cloth, was there one middle spot where the stretching started?” (No. Every part of the cloth stretches. There is no middle.)'});
NEXT.misc({id:'un-same-speed',c:'un-expand',
  kid:'Lots of people think all the galaxies run away at the same speed. But the farther ones run away faster, because there is more stretching space between us and them. In the toy, the galaxy 4 steps from Home moved 4 steps. The 1-step galaxy moved 1 step in the same time.',
  parent:'Your child may think every galaxy moves away at the same speed, instead of seeing that the speed grows with the distance.',
  talk:'Ask: “Draw 4 dots 1 cm apart on a rubber band. Stretch the band to double its length. Which dot moved the farthest from the first dot?” (The farthest one: it had the most band between.)'});
NEXT.misc({id:'un-near-fast',c:'un-expand',
  kid:'Lots of people think the nearest galaxies run away the fastest, because they are the closest to us. It is the other way round. A faraway galaxy has more stretching space between us and it, so it is carried away faster. The 1-step galaxy moved just 1 step in the toy.',
  parent:'Your child may think nearby galaxies move away faster than faraway ones. In fact the farther the galaxy, the faster it moves away.',
  talk:'Ask: “Is there more rubber band, or less, between you and a faraway dot? Which dot moves more when the band stretches?”'});
NEXT.misc({id:'un-galaxy-fly',c:'un-expand',
  kid:'Lots of people think the galaxies are racing through space like rockets. But mostly the space between them is stretching, and the galaxies are carried along with it. On the toy cloth the dots never run across it: the cloth itself stretches.',
  parent:'Your child may picture galaxies as rockets flying through space, instead of being carried apart as space itself stretches.',
  talk:'Ask: “Stretch a rubber band with dots on it. Do the dots walk along the band, or does the band between them get longer?”'});
NEXT.misc({id:'un-redshift-paint',c:'un-expand',
  kid:'Lots of people think a red-shifted galaxy looks red because it is red-hot or burning. But the galaxy has not changed. Its light waves were stretched on the long trip, so their wavelength got longer and the colours slid towards red.',
  parent:'Your child may think red-shift means the galaxy is red, hot or on fire, instead of its light waves having been stretched.',
  talk:'Ask: “Stretch a wavy line drawn on a rubber band. What happens to the distance from one crest to the next?” (It gets longer. The same happens to light waves.)'});
NEXT.misc({id:'un-redshift-near',c:'un-expand',
  kid:'Lots of people think the nearest galaxies have the biggest red-shift. It is the other way round. The farther the galaxy, the longer its light has travelled through stretching space, so the bigger its red-shift.',
  parent:'Your child may think a bigger red-shift means a nearer galaxy. A bigger red-shift means a more distant galaxy.',
  talk:'Ask: “Light from a faraway galaxy travels for a very long time while space stretches. Is it stretched more, or less, than light from a near galaxy?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy: a stretchy cloth covered with galaxies in a regular net, drawn as seen from one galaxy, HOME (chosen by the Home stepper, 1 to 4).
   Home is always drawn in the middle of the picture. One "step" is the gap between neighbouring galaxies at the start: the story calls it about a
   billion light-years (a toy size). STRETCH SPACE doubles the cloth (1.0x to 2.0x) in 4 seconds, so EVERY distance from Home doubles:
   a galaxy 1 step away ends 2 steps away (it moved 1 step), 2 steps -> 4 (moved 2), 3 -> 6 (moved 3), 4 -> 8 (moved 4), all in the same 4 seconds.
   So the speed is proportional to the distance (twice as far, twice as fast). The galaxies never move on the cloth: the cloth stretches.
   The WATCHED galaxy (drawn with a pink ring; Home has a gold ring and the label HOME) is the one k steps away to the right of Home (stepper, k = 1 to 4, default 3).
   A light wave runs from it to Home along the cloth and its wavelength grows along the way. The strip shows the colour of one dark stripe in that galaxy's light.
   In a lab on Earth the stripe sits in the BLUE (470 nm, a toy value).
   Red-shift in the toy = 28 nm for every step of distance NOW (a toy rule). That is close to real for a galaxy about a billion light-years away
   (real red-shift is about 7 in 100, which would be about 33 nm for a 470 nm stripe), so the story does NOT say the toy exaggerates the size of the shift.
   Stripe colours at the start (1.0x): 1 step 498 nm blue (just under 500), 2 steps 526 green, 3 steps 554 green, 4 steps 582 yellow.
   Stripe colours at the end (2.0x): 1 step 526 green, 2 steps 582 yellow, 3 steps 638 red, 4 steps 694 deep red. The strip runs from violet (400 nm) to red (700 nm).
   Colour names used by the toy: under 500 blue, 500 to 570 green, 570 to 590 yellow, 590 to 620 orange, 620 and over red.
   TOY SIMPLIFICATIONS (said in the story): 4 seconds stand for billions of years; one step is about a billion light-years; the cloth is flat but real space has three
   directions; the galaxies are drawn far too big for the gaps between them. api.ran() fires after every finished stretch. */
var LABNM=470,PERNM=28,SMAX=2;
function nmAt(k,s){return LABNM+PERNM*k*s;}
function colName(nm){return nm<450?'violet':(nm<500?'blue':(nm<570?'green':(nm<590?'yellow':(nm<620?'orange':'red'))));}

/* tiny pictures for the prediction buttons: Home on the left, a near dot and a far dot, and arrows showing how far each one is carried away */
function sheetIcon(kind,label,col){
  var L={near:[26,8],far:[8,26],same:[16,16]}[kind],s='<svg viewBox="0 0 100 100" aria-hidden="true">',a=L[0],b=L[1];
  s+='<rect x="4" y="8" width="92" height="64" rx="9" fill="#1d2155" stroke="#6b7480" stroke-width="3"/>';
  s+='<path d="M4 54 H96 M28 8 V72 M50 8 V72 M72 8 V72" stroke="#6a74d6" stroke-width="1.5" opacity=".55"/>';
  s+='<circle cx="14" cy="54" r="7.5" fill="#fff3b0" stroke="#ffd23a" stroke-width="3"/>';
  s+='<ellipse cx="36" cy="54" rx="6.5" ry="3.4" fill="#ffc8e0"/><ellipse cx="64" cy="54" rx="6.5" ry="3.4" fill="#b9e3ff"/>';
  s+='<path d="M36 36 H'+(36+a)+' M'+(36+a)+' 36 l-6 -5 M'+(36+a)+' 36 l-6 5" stroke="#ffb02e" stroke-width="4" stroke-linecap="round" fill="none"/>';
  s+='<path d="M64 36 H'+(64+b)+' M'+(64+b)+' 36 l-6 -5 M'+(64+b)+' 36 l-6 5" stroke="#ffb02e" stroke-width="4" stroke-linecap="round" fill="none"/>';
  s+='<rect x="12" y="78" width="76" height="18" rx="9" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'space-universe',title:'The Expanding Sky',world:'space',guest:'yusuf',scene:'park',room:'6.2',sky:'night',
  concepts:['un-galaxy','un-expand'],
  words:['galaxy','universe','big-bang','red-shift'],

  /* 1. the story hook: starts from Sami's "What is that cloudy stripe?" A problem, not a lecture. */
  hook:[
    {who:'narrator',say:'Nobody spoke. Even Mr Gurgle lifted his head to stare at the pale stripe. “Hroo.” (Translation: “Has that always been up there? Nobody tells me anything.”)'},
    {who:'yusuf',face:'wow',say:'That pale stripe is the Milky Way! At the club we only see it from the darkest places. This park has a lovely dark patch tonight.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'A good detective does not guess, Sami. A good detective looks. Take my binoculars and follow the stripe slowly. (The night sky only, remember. Never the Sun, not even through binoculars.)'},
    {who:'sami',face:'cheer',say:'It is not a cloud, it is STARS! Thousands and thousands, so close together that they blur. I tried to count them. I got to nine.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'We live inside a huge family of stars, called a {{galaxy}}. The stripe is us looking along it. Ours is the Milky Way: hundreds of billions of stars, about 100 000 {{light-year|light-years}} across. The Sun is just one of them.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'And far beyond it are billions of other galaxies, each with its own stars. All of them, and all the space between them, make up the {{universe|Universe}}.'},
    {who:'noor',face:'think',say:'I read something odd in my book. Telescopes show that almost all the faraway galaxies are moving AWAY from us. And the farther away they are, the faster they go. Why us?'},
    {who:'narrator',say:'Sami gasped. “Away? Did we say something rude?” Biscuit sniffed her paw, in case it was her fault. Mr Gurgle puffed out his chest. “Hroo.” (Translation: “Everybody runs away from a pigeon.”)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A model! Mr Gurgle’s hammock (he never uses it) is stretchy cloth, and chalk dots are galaxies. We live on the dot marked HOME. I stretch the cloth evenly. Is a near dot or a far dot carried away more?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara stretches the cloth evenly, so it grows bigger everywhere. You live on the dot marked <b>HOME</b>. One galaxy is <b>1 step</b> from Home and another is <b>4 steps</b> away. Which one is carried away from Home the MOST?',
    c:'un-expand',truth:'far',
    opts:[
      {k:'near',label:'The near one (1 step)',icon:sheetIcon('near','near dot','#7a4a12'),m:'un-near-fast'},
      {k:'far',label:'The far one (4 steps)',icon:sheetIcon('far','far dot','#2e6b2e')},
      {k:'same',label:'Both the same amount',icon:sheetIcon('same','the same','#7a4a12'),m:'un-same-speed'}
    ]
  },
  toyTip:'Press STRETCH SPACE and watch the trails, the pink-ringed galaxy and the light strip. Then try a new Home, a different galaxy to watch, and Show the idea.',

  /* 3. the toy: the stretchy cloth. See the numbers above.
     The view is always "from Home": Home sits in the middle and the picture glides when you pick another Home, so every galaxy gets its turn.
     STRETCH SPACE runs the cloth from 1.0x to 2.0x in 4 seconds. Faint trails show how far each galaxy was carried from where it started.
     The watched galaxy (pink ring) sends a light wave to Home. The wave is stretched on the way and the dark stripe on the colour strip slides towards red.
     "Show the idea" adds a ruler that does not stretch (distance from Home in steps), speed arrows (longer arrow, faster away) and the stripes of all four galaxies on the strip.
     api.ran() fires after every finished stretch. */
  toy:function(api){
    var st=api.state;
    var WX=6,WY=38,WW=508,WH=166,CX=WX+WW/2,CY=WY+WH/2;           /* the sheet window; Home is always drawn at (CX, CY) */
    var SP=30,RUN=4;                                                /* pixels per step at 1.0x; seconds for the stretch */
    var PX=6,PY=212,PW=508,PH=82,BX0=70,BW=380,BY=242,BH=24;        /* the colour strip: 400 nm at BX0, 700 nm at BX0+BW */
    var LAM0=16,AMP=5;                                              /* the picture of the light wave: crest to crest at the start, and the height */
    var HOMES=[[0,0],[3,1],[-3,-1],[-5,1]];                         /* the four galaxies you can live on (positions in the net) */
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',BROWN='#7a4a12',GOLD='#ffd23a',AMB='#ffb02e',MUTE='#46647f',PINK='#ff6fb5',RED='#c0392b';
    var GCOL=['#ffe9a8','#ffc8e0','#b9e3ff','#d9c8ff'],STARS=[],q;
    ['happy','cheer','wow'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    for(q=0;q<44;q++)STARS.push([(q*97+13)%520,(q*53+29)%340,1+(q%3)*.6]);

    st.home=0;st.hx=HOMES[0][0];st.hy=HOMES[0][1];st.k=3;st.s=1;st.ph='idle';st.t=0;st.show=false;st.clock=0;st.cel=0;st.runs=0;st.homesRun={};
    var goBtn;
    function reset(){st.s=1;st.t=0;st.ph='idle';st.cel=0;}
    api.cleanup=function(){reset();};

    function hash(i,j){var h=Math.imul(i+1000,374761)+Math.imul(j+1000,668265);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;}
    function sx(i){return CX+(i-st.hx)*SP*st.s;}
    function sy(j){return CY+(j-st.hy)*SP*st.s;}
    function nmX(nm){return BX0+(nm-400)/300*BW;}
    function dF(x){return Math.abs(x-Math.round(x))<.05?String(Math.round(x)):x.toFixed(1);}
    function spec(nm){
      var r=0,g=0,b=0,f=1;
      if(nm<440){r=(440-nm)/60;b=1;}
      else if(nm<490){g=(nm-440)/50;b=1;}
      else if(nm<510){g=1;b=(510-nm)/20;}
      else if(nm<580){r=(nm-510)/70;g=1;}
      else if(nm<645){r=1;g=(645-nm)/65;}
      else r=1;
      if(nm<420)f=.3+.7*(nm-380)/40;else if(nm>700)f=.3+.7*(780-nm)/80;
      return 'rgb('+Math.round(255*Math.pow(r*f,.8))+','+Math.round(255*Math.pow(g*f,.8))+','+Math.round(255*Math.pow(b*f,.8))+')';
    }

    /* ---------- the run ---------- */
    function go(){
      reset();st.ph='run';SFX.whoosh();
      if(goBtn)goBtn.innerHTML='▶ STRETCH AGAIN';
    }
    function finishMsg(){
      var k=st.k,a=colName(nmAt(k,1)),b=colName(nmAt(k,SMAX)),m;
      m='The cloth doubled. The watched galaxy went from <b>'+k+'</b> to <b>'+(2*k)+'</b> steps from Home, so it moved '+k+(k===1?' step. Now try a farther galaxy: it will move more.':' steps. The 1-step galaxy moved only 1.');
      m+=(a===b?' Its stripe slid a little but stayed <b>'+b+'</b>.':' Its stripe slid from <b>'+a+'</b> to <b>'+b+'</b>.');
      if(Object.keys(st.homesRun).length>=2)m+=' And it looks the same from every Home!';
      return m;
    }
    function finish(){
      st.s=SMAX;st.ph='done';st.runs++;st.cel=1.8;st.homesRun[st.home]=1;SFX.ding();
      api.say(finishMsg(),'zara');
      api.ran({k:st.k,home:st.home+1,runs:st.runs,homes:Object.keys(st.homesRun).length});
    }

    api.stepper('Home galaxy (1 to 4)',1,4,1,function(v){st.home=v-1;reset();SFX.pop();if(goBtn)goBtn.innerHTML='▶ STRETCH SPACE';});
    api.stepper('Galaxy to watch (steps away)',1,4,3,function(v){st.k=v;SFX.pop();});
    goBtn=api.button('▶ STRETCH SPACE',go,'go big');
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});

    api.onTick(function(dt){
      var hh=HOMES[st.home],e;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      e=Math.min(1,dt*6);
      st.hx+=(hh[0]-st.hx)*e;st.hy+=(hh[1]-st.hy)*e;
      if(Math.abs(hh[0]-st.hx)<.003)st.hx=hh[0];
      if(Math.abs(hh[1]-st.hy)<.003)st.hy=hh[1];
      if(st.ph==='run'){
        st.t+=dt;
        st.s=1+(SMAX-1)*Math.min(1,st.t/RUN);
        if(st.t>=RUN)finish();
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return x0+w;
    }
    function glyph(x,y,i,j,big){
      var h=hash(i,j),r=(5.2+(h%4)*.7)*(big||1),ang=(h%12)*.26;
      ctx.save();ctx.translate(x,y);ctx.rotate(ang);
      ctx.beginPath();ctx.ellipse(0,0,r*1.55,r*.62,0,0,7);ctx.fillStyle=GCOL[(h>>3)%4];ctx.fill();
      ctx.beginPath();ctx.ellipse(0,0,r*.7,r*1.05,.5,0,7);ctx.fillStyle='rgba(255,255,255,.45)';ctx.fill();
      circ(0,0,r*.38,'#fffdf0');
      ctx.restore();
    }
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,340),k;
      g.addColorStop(0,'#0f1646');g.addColorStop(1,'#241a56');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      for(k=0;k<STARS.length;k++)circ(STARS[k][0],STARS[k][1],STARS[k][2],'rgba(255,248,214,.8)');
    }
    function drawSheet(){
      var sp=SP*st.s,i0=Math.floor(st.hx-(CX-WX)/sp)-1,i1=Math.ceil(st.hx+(WX+WW-CX)/sp)+1,j0=Math.floor(st.hy-(CY-WY)/sp)-1,j1=Math.ceil(st.hy+(WY+WH-CY)/sp)+1;
      var i,j,x,y,x1,y1,hh=HOMES[st.home],hxs,hys,tx,ty,h,k,m,xr,pulse;
      rr2(WX,WY,WW,WH,12);ctx.fillStyle='#1b2160';ctx.fill();
      ctx.save();rr2(WX,WY,WW,WH,12);ctx.clip();
      /* the cloth: a net that stretches */
      ctx.strokeStyle='rgba(150,165,255,.28)';ctx.lineWidth=1.5;ctx.beginPath();
      for(i=i0;i<=i1;i++){x=sx(i);ctx.moveTo(x,WY);ctx.lineTo(x,WY+WH);}
      for(j=j0;j<=j1;j++){y=sy(j);ctx.moveTo(WX,y);ctx.lineTo(WX+WW,y);}
      ctx.stroke();
      /* trails (where each galaxy started) and the galaxies */
      for(j=j0;j<=j1;j++)for(i=i0;i<=i1;i++){
        x=sx(i);y=sy(j);
        if(x<WX-14||x>WX+WW+14||y<WY-14||y>WY+WH+14)continue;
        if(st.s>1.001){x1=CX+(i-st.hx)*SP;y1=CY+(j-st.hy)*SP;line2(x1,y1,x,y,'rgba(169,184,255,.6)',2.2);}
        glyph(x,y,i,j,1);
      }
      /* the other galaxies you could live on, with their numbers */
      for(k=0;k<4;k++){
        if(k===st.home)continue;
        x=sx(HOMES[k][0]);y=sy(HOMES[k][1]);
        if(x<WX+10||x>WX+WW-10||y<WY+10||y>WY+WH-10)continue;
        circ(x,y,9.5,'#fff6dc','#b89868',2);txt(String(k+1),x,y+6,17,INK,'center');
      }
      /* the light wave from the watched galaxy to Home */
      tx=sx(hh[0]+st.k);ty=sy(hh[1]);hxs=sx(hh[0]);hys=sy(hh[1]);
      drawLight(tx,ty,hxs,hys);
      pulse=1+.12*Math.sin(st.clock*5);
      circ(tx,ty,13*pulse,null,PINK,3.2);
      /* Home */
      circ(hxs,hys,15.5,null,GOLD,3.5);circ(hxs,hys,10,'rgba(255,210,58,.22)');glyph(hxs,hys,hh[0],hh[1],1.35);
      rr2(hxs-26,hys-42,52,22,10);ctx.fillStyle='rgba(255,210,58,.97)';ctx.fill();txt('HOME',hxs,hys-25,17,INK,'center');
      /* the idea: speed arrows (longer arrow, faster away) and a ruler that does NOT stretch */
      if(st.show){
        if(st.ph!=='idle')for(m=1;m<=4;m++){
          x=sx(hh[0]+m);y=sy(hh[1])-17;
          if(x<WX+WW-8)arrow(x,y,x+8*m,y,AMB,3.2);
        }
        rr2(CX-14,WY+WH-40,WX+WW-CX+6,36,8);ctx.fillStyle='rgba(8,10,36,.86)';ctx.fill();
        line2(CX,WY+WH-24,CX+8*SP,WY+WH-24,'#fff6dc',3);
        for(m=0;m<=8;m++){
          xr=CX+m*SP;line2(xr,WY+WH-29,xr,WY+WH-19,'#fff6dc',2.5);
          if(m%2===0)txt(String(m),xr,WY+WH-5,17,'#fff6dc','center');
        }
        line2(tx,ty+14,tx,WY+WH-30,PINK,2.2,[3,4]);
        ctx.fillStyle=PINK;ctx.beginPath();ctx.moveTo(tx,WY+WH-24);ctx.lineTo(tx-6,WY+WH-33);ctx.lineTo(tx+6,WY+WH-33);ctx.closePath();ctx.fill();
      }
      ctx.restore();
      rr2(WX,WY,WW,WH,12);ctx.strokeStyle='#6a74d6';ctx.lineWidth=2;ctx.stroke();
    }
    /* a light wave: its wavelength (and colour) grows along the trip from the galaxy to Home. It is stretched by the cloth. */
    function drawLight(tx,ty,hx,hy){
      var dx=hx-tx,dy=hy-ty,L=Math.hypot(dx,dy),ux,uy,nx,ny,z,n,i,f,ph=0,w,pts=[];
      if(L<4)return;
      ux=dx/L;uy=dy/L;nx=-uy;ny=ux;
      z=PERNM*st.k*st.s/LABNM;n=Math.max(2,Math.ceil(L/3));
      for(i=0;i<=n;i++){
        f=i/n;
        if(i>0)ph+=(L/n)*6.2832/(LAM0*(1+z*f));
        w=AMP*Math.sin(ph-st.clock*7);
        pts.push({x:tx+ux*L*f+nx*w,y:ty+uy*L*f+ny*w,nm:LABNM*(1+z*f)});
      }
      ctx.lineCap='round';ctx.lineJoin='round';
      ctx.strokeStyle='rgba(8,10,36,.9)';ctx.lineWidth=6.5;ctx.beginPath();
      for(i=0;i<pts.length;i++){if(i)ctx.lineTo(pts[i].x,pts[i].y);else ctx.moveTo(pts[i].x,pts[i].y);}
      ctx.stroke();
      ctx.lineWidth=3.4;
      for(i=1;i<pts.length;i++){ctx.strokeStyle=spec(pts[i].nm);ctx.beginPath();ctx.moveTo(pts[i-1].x,pts[i-1].y);ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke();}
    }
    function drawStrip(){
      var nm=nmAt(st.k,st.s),xg=nmX(nm),xl=nmX(LABNM),x,m;
      panel(PX,PY,PW,PH,CREAM,'#cfae86');
      txt('Light of the watched galaxy',16,234,17,INK,'left');
      txt('Stripe: '+colName(nm),504,234,17,INK,'right');
      for(x=0;x<BW;x+=3){ctx.fillStyle=spec(400+(x+1.5)/BW*300);ctx.fillRect(BX0+x,BY,3.4,BH);}
      rr2(BX0,BY,BW,BH,4);ctx.strokeStyle='#8a6a4a';ctx.lineWidth=2;ctx.stroke();
      txt('violet',10,BY+18,17,'#7a3fb0','left');txt('red',BX0+BW+8,BY+18,17,RED,'left');
      if(xg-xl>8)arrow(xl+4,BY+BH/2,xg-6,BY+BH/2,INK,3.4);
      line2(xl,BY-5,xl,BY+BH+5,'#ffffff',4.5);line2(xl,BY-5,xl,BY+BH+5,INK,2,[4,3]);
      txt('lab',xl,BY+BH+22,17,INK,'center');
      if(st.show)for(m=1;m<=4;m++){
        x=nmX(nmAt(m,st.s));
        line2(x,BY,x,BY+BH,'rgba(26,11,51,.8)',3);
        txt(String(m),x,BY+BH+22,17,m===st.k?PINK:MUTE,'center');
      }
      rr2(xg-3.5,BY-7,7,BH+14,2);ctx.fillStyle='#1a0b33';ctx.fill();ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.stroke();
    }
    function captionText(){
      if(st.ph==='run')return st.show?'Longer arrow = faster away':'Space is stretching…';
      if(st.ph==='done')return st.show?'Every distance doubled: 1→2, 2→4, 3→6, 4→8':'The watched galaxy moved '+st.k+(st.k===1?' step':' steps');
      if(st.show)return 'The ruler does not stretch';
      return st.runs?'Change something, or stretch again':'Press STRETCH SPACE and watch';
    }
    api.onDraw(function(){
      var face=st.cel>0?'cheer':(st.ph==='run'?'wow':'happy'),bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0,s;
      drawBack();
      chip('Home '+(st.home+1)+'   Stretch '+st.s.toFixed(1)+'×',6,26,'left',CREAM,INK,18);
      chip('Watched galaxy: '+dF(st.k*st.s)+(st.k*st.s===1?' step':' steps'),514,26,'right',CREAM,BROWN,18);
      drawSheet();
      drawStrip();
      s=spr('biscuit',face);if(s)ctx.drawImage(s,466,294-bounce,46,46);
      chip(captionText(),236,326,'center','rgba(255,236,196,.97)',BROWN,18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head=p==='far'?'You guessed <b>the far dot</b>. Right!':(p==='near'?'You guessed <b>the near dot</b>. Not this time!':'You guessed <b>both the same</b>. Not this time!');
      return head+' The cloth doubled. The 1-step galaxy ended 2 steps away: it moved <b>1</b> step. The 4-step galaxy ended 8 steps away: it moved <b>4</b> steps. Twice as far, twice as fast!';}},
    {who:'noor',face:'think',say:'Wait. Everything runs away from Home, and the far ones run fastest. So Home must be the middle of it all! Are we special, Khala?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'No! Try the Home stepper. From Home 1, 2, 3 or 4, every dot sees the others run away, the far ones fastest. A far dot has more cloth in between, and every bit of that cloth stretches. There is no middle.'},
    {who:'zara',face:'cheer',say:'Play the film backwards: the dots come together. About 14 billion years ago, all of space was very hot and squeezed together: the {{big-bang|Big Bang}}. It was not a firework in empty space. Space itself has been stretching ever since.'},
    {who:'sami',face:'wow',say:'And the dots do not run at all! The CLOTH stretches and carries them! But Khala, the far galaxies are SO far away. How can anybody know they are going away?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'We read their light! Light is a wave. It crosses stretching space for a very long time, so its waves get stretched too. A longer {{wavelength}} slides the colours towards the red end of the {{spectrum}}. That is {{red-shift}}.'},
    {who:'noor',face:'smug',say:'Look at the strip! The dark stripe is an atom’s fingerprint. In a lab it sits in the blue. After the stretch, the 1-step galaxy’s stripe ends in the green, but the 4-step galaxy’s ends deep in the red. Farther means more red-shift.'},
    {who:'yusuf',face:'smug',say:'My club leader says every telescope is a window on the past. Every time we look farther, we learn more. Keep looking up!'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'The toy is a model, a simple picture. One step is about a billion light-years, and billions of years pass in 4 seconds. The cloth is flat, but real space has three directions. Real space also holds far more galaxies. The pattern is real.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But how do we know the far galaxies are moving, if nobody can go there?',a:'By their light. Each kind of atom leaves its own dark stripes in light, like a fingerprint. In a lab on Earth we know exactly where those stripes sit. In a faraway galaxy the same stripes are slid towards red. The bigger the slide, the farther away the galaxy is.'},
    {q:'But where is the middle of the Universe? Where did the Big Bang happen?',a:'Everywhere! The Big Bang was not in one place. All of space was squeezed together, and every part of it has been stretching ever since. On the toy cloth every spot stretches, so no spot is the middle. Scientists have found no middle and no edge. Earth is not special.'},
    {q:'How do scientists know the Universe is about 14 billion years old?',a:'They play the stretching backwards, like a film. The galaxies come closer and closer, until about 14 billion years ago everything was very hot and squeezed together. The Big Bang also left a faint glow of {{microwave|microwaves}} all over the sky, and radio telescopes can pick it up.'},
    {q:'Is the stretching making ME bigger? Or the Earth?',a:'No! Things held together by gravity or by the forces inside atoms do not stretch. You, the Earth, the Solar System and even the Milky Way stay the same size. On the toy cloth the galaxies stay the same size too. The stretching only matters in the huge gaps between faraway galaxies.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'un-galaxy',uses:['galaxy'],q:'A huge family of stars, gas and dust, held together by gravity, is called a ___.',
      bank:[{t:'universe',m:'un-galaxy-one'},'galaxy',{t:'nebula',m:'un-nebula-galaxy'},{t:'Solar System',m:'un-sun-all'}],a:'galaxy',
      why:'A galaxy is a huge family of stars with gas and dust, held together by gravity. The Universe is everything: every galaxy and all the space between. A nebula is one cloud of gas and dust inside a galaxy, where stars can be born. The Solar System is only the Sun and its planets.'},
    {type:'order',c:'un-galaxy',uses:['galaxy','universe'],q:'Put these in order, from the smallest to the biggest.',
      items:['Earth','The Solar System','The Milky Way','The Universe'],
      why:'Earth is one planet. The Solar System holds the Sun and all its planets. The Milky Way holds hundreds of billions of stars, and the Solar System is a speck inside it. The Universe holds every galaxy and all the space between them.'},
    {type:'teach',c:'un-expand',q:'(Biscuit watches the stretchy cloth. “Mrrow? The dots keep getting farther apart. Are they running across the cloth, like cats?”) What do you teach her?',
      opts:[{t:'Yes. Each dot runs across the cloth by itself',m:'un-galaxy-fly'},'No. The cloth stretches and carries the dots apart',{t:'No. They were flung out from the middle, like a firework',m:'un-bang-spot'}],a:1,
      why:'The dots stay put on the cloth. It is the cloth between them that stretches, so the dots are carried apart. Real galaxies work the same way: space itself stretches. They are not rockets racing across space, and they were not flung out from a middle spot like a firework.'},
    {type:'num',c:'un-expand',q:'The cloth doubles in size. A galaxy 1 step from Home is carried 1 step farther away. Another galaxy was 5 steps from Home. How many steps farther away from Home is it carried? Dial the steps.',
      a:5,unit:'steps',min:0,max:10,step:1,wrong:{'1':'un-same-speed'},
      why:'Every distance doubles, so 5 steps becomes 10 steps: the galaxy is carried 5 steps farther. The 1-step galaxy was carried only 1 step in the same time. Farther galaxies move more, so they are faster. (1 would mean every galaxy moves the same amount.)'},
    {c:'un-expand',q:'From Earth, almost every faraway galaxy seems to be moving away. Sami asks: “Is Earth in the middle of the Universe?” What is the best answer?',
      opts:[{t:'Yes. Everything runs away from us because we are in the middle',m:'un-centre'},{t:'No. The middle is the spot where the Big Bang happened',m:'un-bang-spot'},'No. Astronomers in other galaxies would see the same thing'],a:2,
      why:'On the stretching cloth, every dot sees the others move away, and the far ones move away fastest. So an astronomer on any galaxy would see just what we see. There is no middle: the Big Bang was not at one spot. All of space was squeezed together, and all of it has been stretching.'},
    {c:'un-expand',uses:['red-shift','wavelength'],q:'Light from a faraway galaxy arrives with its colours slid towards red. Which sentence is true?',
      opts:['Its light waves were stretched on the long trip',{t:'The galaxy is burning red-hot, so it glows red',m:'un-redshift-paint'},{t:'A nearer galaxy would have an even bigger red-shift',m:'un-redshift-near'}],a:0,
      why:'The light crosses stretching space for a very long time, so its waves are stretched and the wavelength gets longer. That slides the colours towards red. The galaxy has not changed. The farther the galaxy, the longer the trip, so the bigger the red-shift. A nearer galaxy has a smaller one.'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {c:'un-galaxy',q:'A telescope picture shows a huge family of billions of stars, far outside the Milky Way. What is it?',opts:[{t:'A nebula, which is a cloud of gas and dust',m:'un-nebula-galaxy'},'Another galaxy, like our own Milky Way','Another Solar System, with a single Sun'],a:1,why:'A huge family of stars held together by gravity is a galaxy. There are billions of them besides ours.'},
    {c:'un-galaxy',q:'Sami says: “The Milky Way has so many stars that there can be nothing outside it.” What is true?',opts:[{t:'He is right: it is the whole Universe',m:'un-galaxy-one'},'Outside it there is only the Solar System','There are billions of other galaxies'],a:2,why:'The Milky Way is just one galaxy. The Universe holds billions of them, and our Solar System is inside the Milky Way.'},
    {type:'num',c:'un-expand',q:'The toy cloth doubles in size. One galaxy was 6 steps from Home and another was 2 steps. How many more steps is the far one carried than the near one?',a:4,unit:'steps',min:0,max:20,step:1,why:'The far galaxy is carried 6 steps and the near one 2 steps. 6 − 2 = 4 more steps.'},
    {c:'un-expand',q:'Light from galaxy A has a much bigger red-shift than light from galaxy B. What does this tell us?',opts:['Galaxy A is farther away than galaxy B',{t:'Galaxy A is nearer to us than galaxy B',m:'un-redshift-near'},{t:'Galaxy A is hotter and redder than B',m:'un-redshift-paint'}],a:0,why:'Light from a farther galaxy travels longer through stretching space. Its waves are stretched more, so its red-shift is bigger.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {c:'wr-measure',uses:['wavelength'],q:'On a long rope, Sami measures the distance from the top of one wave to the top of the next. What is he measuring?',
      opts:[{t:'The amplitude: how tall the wave is',m:'wr-amp-wavelength'},'The wavelength: crest to crest','The frequency: how many waves pass each second'],a:1,
      why:'The distance from one crest to the next is the wavelength. The amplitude is how high the wave goes above the rest line, and the frequency counts how many waves pass every second.'},
    {c:'ws-spectrum',uses:['wavelength'],q:'Noor lines up three kinds of waves from the same family. Which has the LONGEST wavelength?',
      opts:['Radio waves','Visible light',{t:'X-rays',m:'ws-gamma-longest'}],a:0,
      why:'In the electromagnetic family the order, from longest waves to shortest, is radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. The most powerful waves are not the longest: X-rays are very short.'},
    {c:'st-lightyear',q:'Sami says: “Stars look like tiny dots, so they must be small lamps, not very far away.” What is the best answer?',
      opts:[{t:'He is right: stars are small, nearby lamps',m:'st-close'},{t:'Night stars are a different kind of thing from the Sun',m:'su-not-star'},'Stars are huge suns, but they are very far away'],a:2,
      why:'Every star is a sun, a huge ball of hot gas. It looks like a tiny dot only because it is so far away: even the nearest star after the Sun is 4.2 light-years away. The Sun looks big because it is the star next door.'},
    {c:'pt-wander',q:'Noor lists three bright things in the sky: Venus, the Moon and the Sun. Which one makes its OWN light?',
      opts:[{t:'Venus, because it is the brightest planet',m:'pt-own-light'},'The Sun, a star that makes its own light',{t:'The Moon, because it glows in the night sky',m:'sm-own-light'}],a:1,
      why:'The Sun is a star, and a star makes its own light. Venus and the Moon make none. They only bounce sunlight back to us, which is why each of them can look like a crescent.'}
  ],

  gadget:{id:'galaxy',name:'Spiral Galaxy',line:'Back home, Khala Zara pins a swirly picture of a spiral galaxy beside her telescope. “Out in one arm is a small yellow star. Its third planet has a park, a blanket and a very surprised pigeon.” Mr Gurgle looked hard. “Hroo.” (Translation: “I cannot find my nest.”)'},

  /* the end of the whole serial, and a cliffhanger into the next world (the Rooftop Science Fair). No `to` field: the engine owner wires it. */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Case closed, detectives! The wandering light was Venus, our neighbour planet, shining with borrowed sunlight. We began with one bright dot and ended with the whole Universe. All that, from one blanket on the grass.'},
      {who:'narrator',say:'The park was quiet at last. Sami lay on the blanket with Biscuit curled on his tummy, looking up at the stars, his eyes nearly closed. Mr Gurgle was already asleep. “Hroo-hroo.” (Translation: “Do not wake me for the Big Bang.”)'},
      {who:'zara',face:'happy',holds:{zara:'mug'},say:'Sami, you have asked “why?” every single day this week, and that is exactly right. But real scientists must be as careful about HOW they find things out as about WHAT they find out.'},
      {who:'noor',face:'smug',say:'Like measuring properly? Fair tests?'}
    ],
    teaser:'Next: the Rooftop Science Fair',to:'sci-measure'
  }
});
})();
