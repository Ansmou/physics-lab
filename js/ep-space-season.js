/* Physics Lab: World 6 chapter 2 of 7, "The Tilted Year" (the orbit and the year; the tilted axis; why we have seasons; distance is NOT the cause).
   Serial: "The Case of the Wandering Light" (already named in the engine, so no `serial` field). World 6 "Space", room 6.1.
   Story first, then the toy, then the words. Starts from the bright steady light in the west; ends with a thin crescent Moon beside it. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'orbit',w:'orbit',say:'OR-bit',room:'6.1',mean:'The path that a planet or a moon takes round something bigger. Earth goes once round the Sun in one orbit, and that takes a year.',ex:'On its orbit round the Sun, the Earth travels about 30 kilometres every second.',root:'It comes from a Latin word for a wheel track, a path that goes round and round.',ur:'مدار (سورج کے گرد راستہ)',formal:'An orbit is the curved path of one object round another, held in place by gravity. The Earth orbits the Sun once in about 365 days (one year), along a path that is almost a circle, at an average distance of 150 million km and a speed of about 30 km/s. The Moon orbits the Earth. In the Solar System all the planets orbit the Sun in the same direction. One orbit of the Sun (a year) is different from one rotation of the Earth on its axis (a day).'});
PL.word({id:'season',w:'season',say:'SEE-zun',room:'6.1',mean:'One of the parts of the year, each with its own kind of weather and daylight, like summer and winter. The tilt of the Earth makes the seasons.',ex:'In the summer season the days are long and the Sun is high.',root:'It comes from an old French word, “seson”, which meant the time for planting seeds.',ur:'موسم',formal:'A season is one of the parts of the year (in many places spring, summer, autumn and winter) marked by changes in the length of daylight, the height of the Sun at noon and the temperature. Seasons are caused by the tilt of the Earth’s axis, 23.5 degrees, which keeps pointing in the same direction while the Earth orbits the Sun. They are not caused by changes in the distance from the Sun: the Earth is closest to the Sun in early January. The northern and southern halves of the Earth have opposite seasons.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ss-orbit',name:'Orbit: one trip round the Sun takes a year',world:'space',room:'6.1',
  sum:'Earth goes round the Sun along a path called its orbit, and one trip takes about 365 days: one year. The orbit is almost a circle (the toy draws an oval only because we look at it from the side), and Earth moves along it at about 30 km every second. A trip round the Sun (a year) is not the same as one spin on the axis (a day). Earth’s axis keeps pointing the same way all through the trip, so it is the Earth that moves to the other side of the Sun, not the lean that swings round.',
  dinner:'Earth zooms round the Sun at about 30 km every second. Why can we not feel it, and how far does it go in one minute? (Everything moves along with it, smoothly, so it feels like standing still. 30 × 60 = 1800 km.)',
  home:'In a dark room, put a lamp on a table to be the Sun. Hold a ball with a pencil pushed through it, leaning a little, and walk once round the lamp. Keep the pencil pointing at the same corner of the ceiling all the way. Watch when the top of the pencil leans towards the lamp and when it leans away.'});
NEXT.concept({id:'ss-tilt',name:'Seasons: the tilted axis, not the distance',world:'space',room:'6.1',
  sum:'Seasons happen because Earth’s axis is tilted by 23.5 degrees and keeps pointing the same way while Earth goes round the Sun. When our half leans towards the Sun (June) the noon Sun is high and the days are long, so it is summer. When it leans away (December) the Sun is low and the days are short, so it is winter. On Sami’s roof the toy gave a noon Sun of about 84° and 14 hours of daylight in June, but about 37° and 10 hours in December. Distance is NOT the cause: the toy showed Earth 152 million km from the Sun in June and only 147 million km in December. The southern half has the opposite season. With no tilt there would be no seasons.',
  dinner:'Is the Earth closer to the Sun in our summer or in our winter? Many grown-ups get it wrong! (It is closest in early January, in our winter. So distance is not the reason: the tilt is.)',
  home:'In a dark room, shine a torch at a table from straight above, then from a low slant. The bright patch gets longer and dimmer when the light is low. Outside, push a stick upright into the ground and look at its shadow at noon (never look at the Sun): the shadow is short in summer and long in winter.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ss-closer',c:'ss-tilt',
  kid:'Lots of people think summer comes when Earth is closest to the Sun. But in the toy, Earth was 152 million km away in June and only 147 million km away in December. Earth is closest in early January, in our winter! The distance changes very little.',
  parent:'Your child may think that the Earth is closer to the Sun in summer and farther away in winter.',
  talk:'Ask: “When it is summer here, it is winter in Australia. Is Australia farther from the Sun than we are? What could be the real reason?”'});
NEXT.misc({id:'ss-hotter-sun',c:'ss-tilt',
  kid:'Lots of people think the Sun itself burns hotter in summer and cooler in winter. But the Sun shines about the same all year. What changes is how HIGH it is in our sky and how long the day lasts.',
  parent:'Your child may think the Sun gets hotter or brighter in summer and weaker in winter.',
  talk:'Ask: “If the Sun burned hotter in summer, why would Australia have winter at the same time?” (The Sun does not change. Which half of the Earth leans towards it does.)'});
NEXT.misc({id:'ss-tilt-swings',c:'ss-orbit',
  kid:'Lots of people think Earth swings its axis round to lean towards the Sun in summer and away in winter. But the axis always points the same way in space. In the toy’s “Show the idea” picture, every little axis pointed the same way. It is the Earth that moves to the other side of the Sun, so the lean changes.',
  parent:'Your child may think the Earth turns or wobbles its tilt to follow the Sun, instead of keeping the same direction while it moves round the orbit.',
  talk:'Lean a pencil to the right and walk round a lamp, keeping the pencil leaning right. Ask: “When does the top of the pencil lean towards the lamp? When does it lean away? Did the pencil move?”'});
NEXT.misc({id:'ss-same-season',c:'ss-tilt',
  kid:'Lots of people think the whole Earth has the same season at the same time. But when our half leans towards the Sun, the southern half leans away. In the toy, the blue marks for a roof in the south showed 37° and 10 hours in June, while our roof showed 84° and 14 hours.',
  parent:'Your child may think the whole Earth has summer at once and winter at once, instead of the two halves having opposite seasons.',
  talk:'Ask: “Cricket in Australia is played in their summer, which is our winter. How can it be hot there while we wear shawls?”'});
NEXT.misc({id:'ss-spin-orbit',c:'ss-orbit',
  kid:'Lots of people think one trip round the Sun takes a day, because they mix up spinning with going round. Earth SPINS once a day (that gives a day and a night), but it takes a whole year, 365 days, to go once round the Sun.',
  parent:'Your child may mix up the Earth’s rotation (once a day) with its orbit round the Sun (once a year).',
  talk:'Ask: “Which takes longer: one spin of the Earth or one trip round the Sun? How many spins fit into one trip?” (About 365.)'});
NEXT.misc({id:'ss-oval',c:'ss-tilt',
  kid:'Lots of people think Earth’s orbit is a long, squashed oval, so the distance to the Sun changes a lot. But the orbit is almost a perfect circle. The toy draws an oval only because we look at it from the side. The distance changes by only about 5 million km out of about 150 million.',
  parent:'Your child may think Earth’s orbit is very oval, so the distance from the Sun changes a great deal during the year.',
  talk:'Ask: “If you look at a round plate from the side, what shape does it seem to be? Is the plate really oval?”'});
NEXT.misc({id:'ss-tilt-unneeded',c:'ss-tilt',
  kid:'Lots of people think we would still have seasons if the Earth stood upright, just because it goes round the Sun. But in the toy, with the tilt taken away, the noon Sun stayed at 60° and the day stayed 12 hours all year. No tilt, no seasons.',
  parent:'Your child may think the orbit alone makes the seasons, without any tilt.',
  talk:'Ask: “If no half of the Earth ever leaned towards the Sun, would summer and winter happen? What would the weather be like all year?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   THE MODEL (a simple picture, not to scale): Sami's roof is at 30 degrees north. Earth's axis is tilted 23.5 degrees and always points the same way.
   The year is 12 equal steps of 30 degrees round the orbit: step 12 = 21 December (Earth on the right), 3 = 21 March, 6 = 21 June (left), 9 = 21 September.
   Sun's declination = asin(-sin 23.5 x cos(30 x month)). Noon Sun height on the roof (north) = 60 + declination; on a roof 30 degrees SOUTH = 60 - declination.
   Daylight (hours) = 2 x acos(-tan 30 x tan declination) / 15 (south = 24 - north). Distance = 149.6 + 2.5 x cos(2 pi (month - 6.4) / 12) million km.
   What the toy shows (rounded, as on the screen):
     21 Dec: noon Sun 37, daylight 10 h, distance 147 million km (south roof: 84 and 14 h)
     21 Mar and 21 Sep: 60 and 12 h (distance 149 and 150)
     21 Jun: noon Sun 84, daylight 14 h, distance 152 million km (south roof: 37 and 10 h)
     No tilt: 60 and 12 h all year (distance still 147 to 152).
     Sunshine spread (beam width 22 on the roof) = 1 / sin(Sun height): 1.0x in June, 1.7x in December.
   One whole year takes 7.2 seconds on the screen ("about seven seconds"). The Sun and Earth are drawn far too big; the orbit looks oval only because we look from the side.
   api.ran() fires after a whole year with the tilt ON (the no-tilt year only gets a message). */
var TILT=23.5,LAT=30,YR=7.2;
function rad(d){return d*Math.PI/180;}
function rd(x){return Math.round(x+1e-6);}
function f1(x){return (Math.round(x*10)/10).toFixed(1);}

/* tiny pictures for the prediction buttons */
function predIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  function pill(t,col){return '<rect x="12" y="80" width="76" height="17" rx="8.5" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="93" text-anchor="middle" font-size="14" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+t+'</text>';}
  if(kind==='close'){
    s+='<circle cx="24" cy="38" r="19" fill="#ffd23a" stroke="#e0a82a" stroke-width="3"/><circle cx="76" cy="38" r="11" fill="#6fb6e8" stroke="#2e6ea8" stroke-width="2.5"/><path d="M70 34 q5 -5 9 -1 q-1 6 -7 6z" fill="#5fa84f"/><path d="M47 38 H61 M51 33 L46 38 L51 43 M57 33 L62 38 L57 43" fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+pill('nearer','#a8431a');
  }else if(kind==='hot'){
    s+='<g stroke="#ff9d2e" stroke-width="4" stroke-linecap="round"><path d="M42 6 V15 M42 61 V70 M8 38 H17 M67 38 H76 M18 14 l6 6 M66 14 l-6 6 M18 62 l6 -6 M66 62 l-6 -6"/></g><circle cx="42" cy="38" r="19" fill="#ffd23a" stroke="#e0a82a" stroke-width="3"/><rect x="82" y="14" width="8" height="40" rx="4" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><rect x="84" y="30" width="4" height="22" rx="2" fill="#e2574c"/><circle cx="86" cy="58" r="7" fill="#e2574c" stroke="#b89868" stroke-width="2"/>'+pill('hotter','#a8431a');
  }else{
    s+='<g transform="rotate(23.5 42 44)"><path d="M42 8 V82" stroke="#6b7480" stroke-width="3.5" stroke-linecap="round"/><circle cx="42" cy="44" r="25" fill="#6fb6e8" stroke="#2e6ea8" stroke-width="3"/><path d="M17 44 A25 25 0 0 1 67 44Z" fill="#5fa84f"/><path d="M17 44 H67" stroke="#2e6ea8" stroke-width="2" stroke-dasharray="4 3"/></g><circle cx="86" cy="18" r="9" fill="#ffd23a" stroke="#e0a82a" stroke-width="2.5"/><path d="M76 30 L70 38" stroke="#ffb02e" stroke-width="3" stroke-linecap="round"/>'+pill('tilted','#2e6b2e');
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'space-season',title:'The Tilted Year',world:'space',room:'6.1',sky:'dusk',
  concepts:['ss-orbit','ss-tilt'],
  words:['orbit','season'],

  /* 1. the story hook: starts from the bright steady light in the west. A problem, not a lecture */
  hook:[
    {who:'narrator',say:'The silvery light slid lower and lower, and then it was gone behind the rooftops. Mr Gurgle stared at the empty spot for ten whole minutes. “Hroo.” (Translation: “Come back. I was not finished looking.”)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A good detective keeps a diary. Every evening I will mark the light’s place on a card. My old notes say: “December, the Sun set at 5, brr, shawls.” Today the Sun set at 7, and we are all sweating.'},
    {who:'sami',face:'wow',say:'Khala, it is the SAME Sun! Why is June so hot and December so cold? Look at Biscuit. She has turned into a puddle of orange fur.'},
    {who:'noor',face:'smug',say:'Easy. In summer the Earth swings close to the Sun, and in winter it swings far away. It is in my books. I have read four.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Lovely answer, Noor, and many grown-ups say it too. But a detective tests an idea first. So I built a model, a simple picture: the Sun, a little Earth (the green half is OUR half) and one roof. One year takes about seven seconds.'},
    {who:'narrator',say:'Mr Gurgle waddled over and sat down right on the paper Sun. “Hroo.” (Translation: “I am the closest to the Sun. I am the hottest pigeon on the roof.”) He was not. He was just sitting on paper.'},
    {who:'sami',face:'think',say:'So is Earth closer to the Sun in summer, or is something else going on? Pick one, then let us ride round the Sun and find out!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Why is <b>June hot</b> and <b>December cold</b> on Sami’s roof? What do you think is the reason?',
    c:'ss-tilt',truth:'tilt',
    opts:[
      {k:'close',label:'Earth swings nearer the Sun in summer',icon:predIcon('close'),m:'ss-closer'},
      {k:'hot',label:'The Sun burns much hotter in summer',icon:predIcon('hot'),m:'ss-hotter-sun'},
      {k:'tilt',label:'In summer our half leans to the Sun',icon:predIcon('tilt')}
    ]
  },
  toyTip:'Press GO ROUND THE SUN and watch the three bars for one year. Then pick a month, try “Take the tilt away”, and switch on “Show the idea”. Sizes and distances are not to scale.',

  /* 3. the toy: Earth on its orbit. A month stepper, a GO that rides one whole year (7.2 s), a "take the tilt away" test and a "show the idea" overlay.
     Bars: noon Sun height on Sami's roof, hours of daylight, and the distance to the Sun. See the numbers above. */
  toy:function(api){
    var st=api.state;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',MUTE='#46647f',BROWN='#7a4a12',GREEN='#2e8a4f';
    var SX=6,SY=38,SW=292,SH=172,CX=152,CY=124,RX=112,RY=42,ER=19;            /* the space panel */
    var PXL=304,PYT=38,PWD=210,PHT=172,GY=142,PX=409;                           /* the roof panel: ground line GY, the roof spot PX */
    var MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var STARS=[[22,60],[58,92],[96,196],[236,60],[270,104],[26,150],[190,196],[272,172],[214,200],[52,200],[250,142],[120,60]];
    ['happy','worry','wow'].forEach(function(f){ART.charSprite('sami',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.tgt=6;st.ang=6;st.a0=6;st.run=false;st.t=0;st.runs=0;st.flat=false;st.show=false;st.clock=0;st.cel=0;st.ticks=0;
    api.cleanup=function(){st.run=false;};

    /* ----- the model (see the numbers above) ----- */
    function tiltDeg(){return st.flat?0:TILT;}
    function decl(a){return Math.asin(clamp(-Math.sin(rad(tiltDeg()))*Math.cos(rad(30*a)),-1,1))*180/Math.PI;}
    function hN(a){return 60+decl(a);}
    function hS(a){return 60-decl(a);}
    function dayN(a){var x=clamp(-Math.tan(rad(LAT))*Math.tan(rad(decl(a))),-1,1);return 2*Math.acos(x)*180/Math.PI/15;}
    function dist(a){return 149.6+2.5*Math.cos(2*Math.PI*(a-6.4)/12);}
    function cd(a,b){return (((a-b+6)%12)+12)%12-6;}                           /* shortest way round the year, -6 to 6 months */
    function mIdx(a){var m=Math.round(a)%12;if(m<=0)m+=12;return m;}
    function seasonOf(m){
      if(st.flat)return 'NO SEASONS';
      return (m===12||m<=2)?'WINTER':(m<=5?'SPRING':(m<=8?'SUMMER':'AUTUMN'));
    }
    function yearInfo(){
      var m,o={hmax:-1,hmin:999,dmax:-1,dmin:999,rmax:-1,rmin:999};
      for(m=1;m<=12;m++){
        o.hmax=Math.max(o.hmax,hN(m));o.hmin=Math.min(o.hmin,hN(m));
        o.dmax=Math.max(o.dmax,dayN(m));o.dmin=Math.min(o.dmin,dayN(m));
        o.rmax=Math.max(o.rmax,dist(m));o.rmin=Math.min(o.rmin,dist(m));
      }
      return {tilt:!st.flat,hmax:rd(o.hmax),hmin:rd(o.hmin),dmax:rd(o.dmax),dmin:rd(o.dmin),rmax:rd(o.rmax),rmin:rd(o.rmin)};
    }

    /* ----- the run: one whole year, starting from the month the stepper shows ----- */
    function start(){
      st.ang=st.tgt;st.a0=st.tgt;st.t=0;st.run=true;st.ticks=0;SFX.swish();
    }
    function finish(){
      var i=yearInfo(),msg;
      st.run=false;st.ang=st.a0;st.runs++;
      if(st.flat){
        msg='No tilt! All year the noon Sun stayed at <b>'+i.hmax+'°</b> and the day stayed <b>'+i.dmax+' hours</b>. No seasons at all, even though Earth still went round. Press “Take the tilt away” again to put the tilt back.';
        SFX.almost();
      }else{
        msg='A whole year! The noon Sun went from <b>'+i.hmax+'°</b> down to <b>'+i.hmin+'°</b>, and the day from <b>'+i.dmax+'</b> to <b>'+i.dmin+' hours</b>. The distance only went from <b>'+i.rmin+'</b> to <b>'+i.rmax+' million km</b>. Which bars swung a lot?';
        st.cel=1.6;SFX.ding();
      }
      api.say(msg,'zara');
      if(!st.flat)api.ran(i);
    }

    api.stepper('Month (1 = Jan)',1,12,6,function(v){st.run=false;st.tgt=v;SFX.pop();});
    api.button('▶ GO ROUND THE SUN',start,'go big');
    api.toggle('📐 Take the tilt away',function(on){st.flat=on;SFX.pop();});
    api.toggle('💡 Show the idea',function(on){st.show=on;});

    api.onTick(function(dt){
      var k,d,pm;
      dt=Math.min(dt,.05);st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.run){
        pm=Math.floor(st.t/(YR/12));
        st.t+=dt;
        k=Math.min(1,st.t/YR);
        st.ang=st.a0+12*k;
        if(Math.floor(st.t/(YR/12))>pm&&k<1)SFX.tap();                          /* a calendar tick each month */
        if(k>=1)finish();
      }else{
        d=cd(st.tgt,st.ang);
        st.ang+=d*Math.min(1,dt*9);
        if(Math.abs(d)<.02)st.ang=st.tgt;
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
    function earthPos(a){var p=rad(30*a);return {x:CX+RX*Math.cos(p),y:CY-RY*Math.sin(p)};}
    /* a flat picture of the Earth: the lit half faces the Sun, the green half is OUR (northern) half, the axis leans the same way every time */
    function earth(x,y,R,big){
      var t=rad(tiltDeg()),a=Math.atan2(CY-y,CX-x),ux=Math.sin(t),uy=-Math.cos(t),nx=x+ux*(R+(big?12:7)),ny=y+uy*(R+(big?12:7));
      ctx.save();
      ctx.beginPath();ctx.arc(x,y,R,0,Math.PI*2);ctx.clip();
      ctx.fillStyle='#1f3f73';ctx.fillRect(x-R-1,y-R-1,2*R+2,2*R+2);
      ctx.save();ctx.translate(x,y);ctx.rotate(t);ctx.fillStyle='#2c6a45';ctx.fillRect(-R-1,-R-1,2*R+2,R+1);ctx.restore();
      ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#6cc0f2';ctx.fillRect(0,-R-1,R+1,2*R+2);ctx.restore();
      ctx.save();ctx.translate(x,y);ctx.rotate(t);ctx.beginPath();ctx.rect(-R-1,-R-1,2*R+2,R+1);ctx.clip();ctx.rotate(a-t);ctx.fillStyle='#7ccf6a';ctx.fillRect(0,-R-1,R+1,2*R+2);ctx.restore();
      ctx.restore();
      circ(x,y,R,null,'#eaf2ff',big?2:1.5);
      if(big){
        ctx.save();ctx.translate(x,y);ctx.rotate(t);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;ctx.setLineDash([3,3]);
        ctx.beginPath();ctx.moveTo(-R,0);ctx.lineTo(R,0);ctx.stroke();ctx.setLineDash([]);ctx.restore();
      }
      line2(x-ux*(R+(big?9:5)),y-uy*(R+(big?9:5)),nx,ny,'#f4f7ff',big?3:2);
      circ(nx,ny,big?3.6:2.4,'#ff7a59');
      if(big)txt('N',nx+8,ny+6,17,'#ffb39e','left');
    }
    function drawSpace(){
      var i,p,e,lab,dd,lean;
      rr2(SX,SY,SW,SH,12);ctx.fillStyle='#1c2a55';ctx.fill();
      ctx.save();rr2(SX,SY,SW,SH,12);ctx.clip();
      STARS.forEach(function(s,j){circ(s[0],s[1],1.3+(j%3)*.35,'rgba(255,255,255,'+(.45+.3*Math.sin(st.clock*1.6+j))+')');});
      ctx.beginPath();ctx.ellipse(CX,CY,RX,RY,0,0,Math.PI*2);ctx.strokeStyle='rgba(190,205,240,.6)';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.stroke();ctx.setLineDash([]);
      for(i=1;i<=12;i++){p=earthPos(i);circ(p.x,p.y,3,'rgba(220,230,255,.85)');}
      txt('Jun',CX-RX+ER+8,CY+6,17,'#cfd9f5','left');
      txt('Dec',CX+RX-ER-8,CY+6,17,'#cfd9f5','right');
      txt('Mar',CX-24,62,17,'#cfd9f5','right');
      txt('Sep',CX-24,186,17,'#cfd9f5','right');
      /* the Sun */
      e=ctx.createRadialGradient(CX,CY,6,CX,CY,46);e.addColorStop(0,'rgba(255,226,110,.95)');e.addColorStop(1,'rgba(255,226,110,0)');
      ctx.fillStyle=e;ctx.beginPath();ctx.arc(CX,CY,46,0,Math.PI*2);ctx.fill();
      circ(CX,CY,21,'#ffd23a','#ffb02e',3);
      /* ghost Earths: the axis points the same way in every month */
      if(st.show){
        for(i=1;i<=12;i++){
          if(Math.abs(cd(i,st.ang))<.4)continue;
          p=earthPos(i);ctx.globalAlpha=.75;earth(p.x,p.y,7,false);ctx.globalAlpha=1;
        }
      }
      p=earthPos(st.ang);earth(p.x,p.y,ER,true);
      if(st.show){
        dd=decl(st.ang);
        lean=st.flat?'No lean: axis upright':(dd>=3?'We lean TOWARD the Sun':(dd<=-3?'We lean AWAY from the Sun':'We lean SIDEWAYS'));
        txt(lean,14,SY+SH-6,17,'#ffe9a8','left');
      }
      ctx.restore();
      rr2(SX,SY,SW,SH,12);ctx.strokeStyle='#6b7fb8';ctx.lineWidth=2;ctx.stroke();
    }
    function drawRoof(){
      var h=hN(st.ang),hr=rad(h),w=22,L=w/Math.sin(hr),sx=PX+84*Math.cos(hr),sy=GY-84*Math.sin(hr),nx=Math.sin(hr),ny=Math.cos(hr),g,s,fc,mi=mIdx(st.ang),se=seasonOf(mi);
      ctx.save();rr2(PXL,PYT,PWD,PHT,12);ctx.clip();
      g=ctx.createLinearGradient(0,PYT,0,GY);g.addColorStop(0,'#8fcdf3');g.addColorStop(1,'#e4f4ff');
      ctx.fillStyle=g;ctx.fillRect(PXL,PYT,PWD,GY-PYT);
      ctx.fillStyle='#ecd0a8';ctx.fillRect(PXL,GY+18,PWD,PYT+PHT-GY-18);
      ctx.fillStyle='#d98b5f';ctx.fillRect(PXL,GY,PWD,18);
      ctx.fillStyle='#b9683e';ctx.fillRect(PXL,GY+16,PWD,3);
      /* the beam of sunshine and the patch it makes on the roof */
      ctx.beginPath();ctx.moveTo(sx+11*nx,sy+11*ny);ctx.lineTo(PX+L/2,GY);ctx.lineTo(PX-L/2,GY);ctx.lineTo(sx-11*nx,sy-11*ny);ctx.closePath();
      ctx.fillStyle='rgba(255,214,70,.42)';ctx.fill();
      circ(sx,sy,15,'rgba(255,226,110,.5)');
      circ(sx,sy,11,'#ffd23a','#ffb02e',2.5);
      rr2(PX-L/2,GY-3,L,7,3);ctx.fillStyle='#ff8a1f';ctx.fill();
      ctx.beginPath();ctx.arc(PX,GY,28,-hr,0);ctx.strokeStyle='#2e6ea8';ctx.lineWidth=2;ctx.stroke();
      fc=st.run?'wow':((!st.flat&&(se==='SUMMER'||se==='WINTER'))?'worry':'happy');
      s=spr('sami',fc);
      if(s)ctx.drawImage(s,PXL+8,GY-32,26,43);
      txt('Sami’s roof, noon',PXL+8,184,17,'#6b4a2a','left');
      if(st.show)txt('Sunshine spread: '+f1(1/Math.sin(hr))+'×',PXL+8,204,17,BROWN,'left');
      ctx.restore();
      rr2(PXL,PYT,PWD,PHT,12);ctx.strokeStyle='#cfae86';ctx.lineWidth=2;ctx.stroke();
    }
    function bar(y,label,val,max,text,col,south){
      var BX=112,BW=240,BH=16,w=BW*clamp(val/max,0,1),x;
      txt(label,10,y,17,INK,'left');
      rr2(BX,y-BH+2,BW,BH,8);ctx.fillStyle='#e9dcc0';ctx.fill();
      ctx.save();rr2(BX,y-BH+2,BW,BH,8);ctx.clip();ctx.fillStyle=col;ctx.fillRect(BX,y-BH+2,w,BH);ctx.restore();
      rr2(BX,y-BH+2,BW,BH,8);ctx.strokeStyle='#b89868';ctx.lineWidth=2;ctx.stroke();
      txt(text,BX+BW+8,y,17,INK,'left');
      if(south!=null){x=BX+BW*clamp(south/max,0,1);line2(x,y-BH-1,x,y+4,'#1f7ae0',4);}
    }
    function drawBars(){
      var a=st.ang,h=hN(a),d=dayN(a),r=dist(a);
      bar(236,'Noon Sun',h,90,rd(h)+'°','#ff9a3c',st.show?hS(a):null);
      bar(264,'Daylight',d,24,rd(d)+' hours','#f2c23a',st.show?24-d:null);
      bar(292,'Distance',r,160,rd(r)+' million km','#8a63d2',null);
    }
    function caption(){
      if(st.run)return 'Watch the three bars for a whole year';
      if(st.show)return 'Blue marks: a roof in the SOUTH half';
      if(st.runs&&st.flat)return 'No tilt, no seasons. The bars stay put!';
      if(st.runs)return 'Which bar swung a lot? Which hardly moved?';
      return 'Press GO to ride round the Sun for a year';
    }

    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340),m=mIdx(st.ang),se=seasonOf(m),lx,sb,sf;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      drawSpace();
      drawRoof();
      drawBars();
      lx=chip('Month: '+MN[m-1],6,25,'left',CREAM,INK,18);
      sb='#eeeeee';sf=MUTE;
      if(se==='SUMMER'){sb='#ffe0a8';sf='#a8431a';}
      else if(se==='WINTER'){sb='#d9ecff';sf='#245e9c';}
      else if(se==='SPRING'){sb='#e3f4d8';sf=GREEN;}
      else if(se==='AUTUMN'){sb='#ffe9c4';sf='#8a5a12';}
      chip(se,lx+8,25,'left',sb,sf,18);
      chip(st.flat?'No tilt':'Tilt 23.5°',514,25,'right',CREAM,BROWN,18);
      chip(caption(),260,329,'center','rgba(255,236,196,.95)',BROWN,18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      var head=p==='tilt'?'You guessed <b>the tilt</b>. Right!':(p==='close'?'You guessed <b>nearer the Sun</b>. Not this time!':'You guessed <b>a hotter Sun</b>. Not this time!');
      return head+' Remember the Distance bar? In June, our summer, Earth is <b>152 million km</b> from the Sun. In December, our winter, it is <b>147 million km</b>. Earth is FARTHER away in our summer!';}},
    {who:'noor',face:'worry',say:'Farther in SUMMER?! Then I remembered my books wrongly. Hmm. But 147 and 152 are almost the same. The orbit is really nearly a circle: the toy only looks oval from the side. So what DOES change a lot?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Two other bars swing a lot! At noon in June the Sun is <b>84°</b> up (an angle in degrees: 90° is straight overhead) and the day is <b>14 hours</b> long. In December: only <b>37°</b> and <b>10 hours</b>.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Why does a low Sun feel weaker? The same sunshine spreads over a bigger patch of roof. In the toy the patch was about <b>1.7 times</b> longer in December than in June. And a short day gives the roof less time to warm up.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Why is the Sun low in December? Earth’s {{axis}}, the line it spins round, is tilted (leaning over) by <b>23.5°</b>. Earth goes round the Sun along its {{orbit}}, once in <b>365 days</b>. The axis keeps pointing the SAME way.'},
    {who:'noor',face:'smug',say:'So in June our half leans TOWARDS the Sun, and in December AWAY. That is why we have {{season|seasons}}! I also took the tilt away: the roof got <b>60°</b> and <b>12 hours</b> all year. No tilt, no seasons.'},
    {who:'sami',face:'wow',say:'Does the whole Earth have summer at the same time? My friend’s cousin lives in Australia. He says it is HOT there in December!'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Not at all! The southern half leans the other way. A roof in the south (the blue marks in the toy) got only <b>37°</b> and <b>10 hours</b> in June. It is winter there while it is summer here!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'Why does a low Sun feel weaker? It is the same Sun!',a:'Think of a torch. Held straight above a table, it makes a small, bright circle. Held at a slant, it makes a long, dim patch, because the same light is spread out. A low Sun does that to the roof. In winter the days are also shorter, so the roof has less time to warm up.'},
    {q:'Earth zooms along its orbit at about 30 km every second. Why can I not feel it?',a:'Everything moves along with the Earth: you, the roof, the air, even Biscuit. A smooth, steady ride feels like standing still, like a train on a smooth track. Distance = {{speed}} × {{time}}. So 30 km every second for a whole year makes about 940 million km for one lap.'},
    {q:'Why does the axis always point the same way? Why does it not follow the Sun?',a:'Nothing pushes it round. Earth keeps spinning, and its axis keeps pointing at the same spot in the sky. That spot is very near the Pole Star, a star above the North Pole. So the Pole Star seems to stay still all year.'},
    {q:'Why does Earth not fly away from the Sun, or fall into it?',a:'The Sun’s {{gravity}} pulls on Earth all the time. But Earth is also moving sideways, very fast. The pull bends its path into a curve round the Sun, like a ball on a string. If the pull stopped, Earth would shoot off in a straight line.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'ss-orbit',uses:['orbit'],q:'The path Earth takes once round the Sun, which takes a year, is called its ___.',
      bank:['axis',{t:'rotation',m:'ss-spin-orbit'},'orbit'],a:'orbit',
      why:'The path a planet takes round the Sun is its orbit. One orbit of the Earth takes about 365 days: a year. Rotation is different. It is the Earth spinning once round its own axis in 24 hours, and that gives us day and night.'},
    {type:'teach',c:'ss-tilt',q:'(Biscuit asks: “Mrrow? My cousin lives in Australia, in the southern half of the Earth. It is June here. Is it summer there too?”) What do you teach her?',
      opts:['No, it is winter there: her half leans away from the Sun',{t:'Yes, summer there too: the Sun warms the whole Earth at once',m:'ss-same-season'},{t:'Yes, and hotter, because Australia is nearer the Sun',m:'ss-closer'}],a:0,
      why:'When our half of the Earth leans towards the Sun, the southern half leans away. So the seasons are opposite: our summer is their winter. In the toy, the blue marks for a southern roof showed 37° and 10 hours in June. Ours showed 84° and 14 hours.'},
    {c:'ss-tilt',q:'In the toy, Earth is 147 million km from the Sun in December and 152 million km in June. What does that show?',
      opts:[{t:'The orbit is a long oval, so the distance changes a lot',m:'ss-oval'},{t:'Earth is nearer the Sun in summer, and that makes it hot',m:'ss-closer'},'The distance hardly changes, so it cannot be the reason'],a:2,
      why:'The difference is only about 5 million km out of about 150 million, which is tiny. Earth is even a little FARTHER away in our summer. So the distance cannot make the seasons. The orbit is almost a circle (the toy draws an oval only because we look at it from the side).'},
    {type:'order',c:'ss-tilt',q:'How does the tilt give Sami a hot summer? Put the steps in order, from the cause to the result.',
      items:['Earth’s axis keeps pointing the same way all year','In June our half leans towards the Sun','The noon Sun is high and the day is long','The roof gets strong sunshine for many hours: summer'],
      why:'The axis keeps pointing the same way. Because Earth goes round the Sun, in June our half leans towards it. Then the noon Sun is high and the days are long. So the sunshine is strong for many hours, and that is summer.'},
    {c:'ss-orbit',q:'Noor and Sami argue about the tilt. Which sentence is true?',
      opts:[{t:'In summer Earth swings its axis round to lean to the Sun',m:'ss-tilt-swings'},'Earth’s axis keeps pointing the same way all year long',{t:'Without a tilt, the orbit alone would still give seasons',m:'ss-tilt-unneeded'}],a:1,
      why:'The axis keeps pointing the same way in space. It is the Earth that moves to the other side of the Sun, so the lean changes. Without a tilt, no half of the Earth would ever lean towards the Sun. In the toy the noon Sun stayed at 60° and the day at 12 hours all year.'},
    {type:'num',c:'ss-orbit',uses:['speed','distance'],q:'Earth moves about 30 km every second along its orbit. How far does it go in 10 seconds? Dial the kilometres.',
      a:300,unit:'km',min:0,max:600,step:10,wrong:{'40':'sp-add-not-multiply'},
      why:'Distance = speed × time. 30 km every second for 10 seconds is 30 × 10 = 300 km. Adding the numbers (30 + 10 = 40) would not count how many 30-km steps Earth took.'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {c:'ss-orbit',q:'Bilal says: “Earth goes once round the Sun every day. That is why we get night.” What is true?',opts:[{t:'He is right: each trip round the Sun takes one day',m:'ss-spin-orbit'},'Night comes from Earth’s spin. One trip takes a year','Night comes because the Sun circles Earth every day'],a:1,why:'Earth spins once a day, which gives day and night. One trip round the Sun takes about 365 days.'},
    {type:'num',c:'ss-orbit',q:'One trip of Earth round the Sun takes about 365 days. About how many days do two full trips take?',a:730,unit:'days',min:0,max:1500,step:5,why:'One trip is one year, about 365 days. Two trips take 365 + 365 = 730 days.'},
    {c:'ss-tilt',q:'Noor’s roof is in the northern half of the Earth. In which month would a roof in the southern half have long days and a high noon Sun?',opts:[{t:'In June, the same month as on Noor’s roof',m:'ss-same-season'},'In December, when it is winter for Noor',{t:'In any month when the Sun burns hotter',m:'ss-hotter-sun'}],a:1,why:'In December the southern half leans towards the Sun while our half leans away. So their seasons are the opposite of ours.'},
    {c:'ss-tilt',q:'A made-up planet goes round its sun in a perfect circle. Its axis stands straight up, with no tilt. What would you expect?',opts:[{t:'It would still have seasons, as it goes round',m:'ss-tilt-unneeded'},{t:'It would have summer when it got nearer its sun',m:'ss-closer'},'Its day length would stay the same all year'],a:2,why:'In a perfect circle, it never gets nearer its sun. With no tilt, neither half ever leans towards the sun. So the noon sun and the length of the day do not change.'}
  ],

  /* extra questions used later as spaced warm-ups (older chapters only; they must make sense without the toy) */
  recall:[
    {c:'hr-surfaces',uses:['absorb','infrared'],q:'Sami wraps one mug of water in shiny silver foil and another in black cloth. Both stand in the same hot sunshine. Which one warms up faster?',
      opts:[{t:'The foil one, because shiny things sparkle and get hotter',m:'hr-shiny-hotter'},'The black one, because it takes in more infrared',{t:'Both the same, because the Sun is the same for both',m:'hr-same-sun'}],a:1,
      why:'The Sun sends the same infrared to both mugs. Black cloth absorbs most of it, so its mug warms faster. Shiny foil bounces most of it away, so that mug stays cooler. Shiny does not mean hotter.'},
    {type:'fill',c:'ws-spectrum',uses:['ultraviolet','spectrum'],q:'In the spectrum of sunlight, just past the violet end, there are invisible waves that can burn skin. They are called ___ waves.',
      bank:['infrared','radio','ultraviolet'],a:'ultraviolet',
      why:'Ultraviolet waves sit just beyond violet in the spectrum. We cannot see them, but too much ultraviolet burns skin, so we use hats, shade and sun cream. Infrared is beyond the red end, and we feel it as warmth.'},
    {c:'sd-shadow',q:'Biscuit sits on the roof. Is her shadow longer at noon, or at 5 pm in the evening?',
      opts:[{t:'At noon, when the Sun is strongest',m:'sd-noon-long'},{t:'At noon, because the Sun is nearer to us then',m:'sd-closer'},'At 5 pm, because the Sun is low then'],a:2,
      why:'The Sun looks highest at noon, so shadows are shortest then. At 5 pm the Sun is low, so shadows stretch out long. The Sun is not nearer at noon, and being strong does not make a shadow longer. Its height in the sky is what counts.'},
    {type:'num',c:'ck-random',q:'A Geiger counter on the roof gives 20, 28, 22 and 26 clicks in four different minutes. What is the average number of clicks a minute? Dial the clicks.',
      a:24,unit:'clicks a minute',min:0,max:50,step:1,wrong:{'26':'ck-one-count','20':'ck-one-count'},
      why:'Add the four counts: 20 + 28 + 22 + 26 = 96. Then divide by 4 minutes: 96 ÷ 4 = 24 clicks a minute. One single minute can jump about, so an average over several minutes is steadier.'}
  ],

  gadget:{id:'tiltglobe',name:'Tilted Globe',line:'Khala Zara tips a little globe on its stand and puts a paper Sun beside it. “The tilt always points the same way,” she says. “When our half leans to the Sun it is summer, and when it leans away it is winter. Distance is not the reason. And Mr Gurgle, you are no hotter just because you sit on the paper Sun.”'},

  /* the cliffhanger: leads into chapter 3, the Moon's faces */
  next:{
    beats:[
      {who:'narrator',say:'Every evening that week they climbed to the roof after sunset. Zara marked a cross on her card where the bright light sat among the first stars. It was always there, silver and steady, but each cross sat in a slightly different place.'},
      {who:'narrator',say:'On the eighth evening a thin silver curl hung in the west, right beside the bright light. It looked like a clipped fingernail. Biscuit stared at it and licked her lips. “Mrrow.” (Translation: “Is that a fish?”)'},
      {who:'sami',face:'wow',say:'Khala, the Moon has been eaten! Who ate the Moon?'},
      {who:'zara',face:'happy',scene:'park',say:'Let us find out. Grab the blanket! The park has the widest sky in the neighbourhood.'}
    ],
    teaser:'Who ate the Moon?'
  }
});
})();
