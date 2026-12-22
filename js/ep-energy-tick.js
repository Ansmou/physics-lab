/* Physics Lab: World 1 "Move, Push & Power", chapter 9 of 10, "The Ticking Crate" (energy and work).
   Serial: "The Case of the Ticking Crate", room 1.7. The tick-tock starts here. Nobody learns what is inside the crate yet.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'energy',w:'energy',say:'EN-er-jee',room:'1.7',mean:'What makes things happen. It lets a thing move, glow, make a sound or get warm. Energy can be stored, moved and changed from one kind to another. It is never made from nothing and never destroyed.',ex:'The lifted crate stored energy, and when it fell the energy turned into movement.',root:'From the Greek "energeia", which means "being at work". Energy is what lets something do work.',ur:'توانائی',formal:'Energy is what makes things happen. It is kept in stores: height (gravitational potential) energy in a raised object, movement (kinetic) energy in a moving object, spring (elastic) energy in a stretched or wound spring, chemical energy in food and fuel, and thermal energy in hot things. Energy is moved or changed from one store to another, and the total stays the same: it is never created or destroyed (conservation of energy). It is measured in joules (J).'});
PL.word({id:'work',w:'work',say:'WURK',room:'1.7',mean:'What a force does when it moves something. Work done = force × distance moved in the direction of the force. Pulling a rope that lifts a crate is work. Holding the crate still is not, because nothing moves.',ex:'Sami did 120 joules of work to lift the crate 2 metres.',root:'From an old English word, "weorc", which means "something done". In science, work needs a push or pull that really moves something.',ur:'کام',formal:'Work done is the energy transferred when a force moves an object. Work done = force × distance moved in the direction of the force. It is measured in joules (J). If the object does not move, no work is done on it. The work done in lifting an object is stored as its height (gravitational potential) energy: weight × height raised.'});
PL.word({id:'joule',w:'joule',say:'JOOL',room:'1.7',mean:'The unit for energy and work. One joule is about the work of lifting a small apple (1 newton) up by 1 metre. Its symbol is J.',ex:'The 60 newton crate needed 120 joules of work to be lifted 2 metres.',root:'Named after James Prescott Joule, an English scientist who measured energy in the 1840s.',ur:'جول',formal:'The SI unit of energy and work. Symbol: J. One joule is the work done when a force of 1 newton moves an object 1 metre in the direction of the force: 1 J = 1 N × 1 m.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'en-store',name:'Energy is stored, moved and changed, never used up',world:'mfe',room:'1.7',
  sum:'Energy is what makes things happen. A lifted crate stores height energy, even when it sits perfectly still. When it falls, height energy turns into movement energy, and at the THUD into heat and a little sound, which spread out. The total stays the same: energy is never made from nothing and never destroyed. Anything that runs by itself, such as a wound spring, is letting out energy that was stored earlier.',
  dinner:'A wind-up toy runs by itself for a minute and then stops. Where did its energy come from, and where did it go? (From the wound spring, a store of energy put there when someone wound the key. It turned into movement, a little heat and sound. It is not destroyed.)',
  home:'Smooth a tray of flour. Drop the same marble into it from 10 cm up, then from 40 cm up. The higher drop makes a deeper dent, because it had more height energy to turn into movement. Keep your feet away, and never stand under something you lift.'});
NEXT.concept({id:'en-work',name:'Work: a force moving something (force × distance, in joules)',world:'mfe',room:'1.7',
  sum:'Work is done when a force moves something in the direction of the force. Work done = force × distance moved, measured in joules (J). Lifting a 60 N crate through 2 m takes 120 J of work, and that energy is stored in the lifted crate. Holding something still does no work, because nothing moves.',
  dinner:'Which is more work: lifting a 10 N bag up 3 m, or holding a 100 N sack still for an hour? (Lifting: 10 N × 3 m = 30 J. Holding the sack moves it 0 m, so no work is done on it, even though your arms get tired.)',
  home:'A 1 litre bottle of water weighs about 10 N. Lift it from the floor onto a table 1 m high: about 10 J of work. Lift it onto a shelf 2 m high: about 20 J. Bend your knees, and ask a grown-up to help with anything heavy.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'en-used-up',c:'en-store',
  kid:'Lots of people think energy gets used up and is gone for good. But energy is never destroyed. When the crate hit the floor, its movement energy turned into heat and a little sound, which spread out. In the toy the total stayed the same from the lift to the THUD.',
  parent:'Your child may think energy is used up, or fades away, when something stops or waits, instead of being stored or changed into another kind (often thermal energy, which spreads out).',
  talk:'Ask: “A ball bounces lower each time and finally stops. Where did its energy go?” (Into heat and sound, in the floor and the air. It spread out. It was not destroyed.)'});
NEXT.misc({id:'en-still-none',c:'en-store',
  kid:'Lots of people think only moving things have energy. But a crate sitting perfectly still on a high shelf has energy stored in it: height energy. It waits, like a stretched rubber band, and turns into movement the moment the crate falls.',
  parent:'Your child may think an object that is not moving has no energy, so they miss stored energy such as height or spring energy.',
  talk:'Ask: “A rubber band is stretched and held still. Is there energy in it? What happens when you let go?”'});
NEXT.misc({id:'en-free-run',c:'en-store',
  kid:'Lots of people think something that keeps going by itself must make its own energy, or needs none. But nothing runs without energy. A thing that runs on its own lets out energy that was stored earlier. A wound spring and a lifted weight are stores.',
  parent:'Your child may think a toy or machine that runs without being pushed makes its own energy or needs no energy at all.',
  talk:'Ask: “Sami’s wind-up rickshaw runs by itself for a minute. Where did its energy come from, and who put it there?” (From the spring. Sami put it there when he wound the key.)'});
NEXT.misc({id:'en-energy-force',c:'en-store',
  kid:'Lots of people think energy is a kind of force or push. But a force is a push or a pull, measured in newtons. Energy is what makes things happen, and it is measured in joules. They are different things.',
  parent:'Your child may mix up energy and force, or think energy turns into a force.',
  talk:'Ask: “What unit do we use for a force? And for energy?” (Newtons for a force, joules for energy.) A force can do work, and work moves energy around.'});
NEXT.misc({id:'en-force-only',c:'en-work',
  kid:'Lots of people think the work done depends only on how big the force is. But work needs the force AND the distance it moves something. In the toy, the crate (60 N) lifted 2 m took 120 J. Lifted 4 m, it took 240 J.',
  parent:'Your child may think work depends only on the size of the force (or the weight), and forget the distance moved.',
  talk:'Ask: “You lift the same box 1 metre, and then 3 metres. Which is more work? Why?” (3 metres: the same force moves through a longer distance.)'});
NEXT.misc({id:'en-distance-only',c:'en-work',
  kid:'Lots of people think the work depends only on how far something moves. But the force matters too. In the toy, the big sack (80 N) lifted 2 m took 160 J. The bag of rice (20 N) lifted 2 m took only 40 J.',
  parent:'Your child may think the work depends only on the distance moved, and forget the size of the force.',
  talk:'Ask: “You lift a feather and a brick, each up 1 metre. Is it the same work? Why not?” (The brick needs a much bigger force for the same distance.)'});
NEXT.misc({id:'en-hold-works',c:'en-work',
  kid:'Lots of people think holding something heavy still is hard work in physics, because it makes you tired. But work needs movement. If the crate moves 0 m, the work done on it is 0 J. Your muscles still use energy and get tired, but the crate gains nothing.',
  parent:'Your child may think that effort or tiredness is the same as work in physics, so holding a heavy thing still counts as work.',
  talk:'Ask: “You hold a heavy bag still for a minute and your arms ache. Did the bag gain any height energy?” (No. It did not move, so no work was done on it.)'});
NEXT.misc({id:'en-unit-mix',c:'en-work',
  kid:'Lots of people measure work or energy in newtons. But the newton is the unit of FORCE. Work and energy are measured in joules (J). A pull of 60 N through 2 m does 120 J of work.',
  parent:'Your child may use the newton (force) as the unit of work or energy, instead of the joule.',
  talk:'Ask: “Newtons measure how hard you pull. What do joules measure?” (How much work was done, or how much energy there is.)'});
NEXT.misc({id:'en-pulley-magic',c:'en-work',
  kid:'Lots of people think a pulley does some of the work, so the work is smaller. But the single pulley in the toy only turned the pull around, so you can pull down instead of up. The pull was still 60 N and the rope still moved 2 m. The work was still 120 J. (Pulleys with more ropes make the pull smaller, but then you pull more rope.)',
  parent:'Your child may think a pulley (or any simple machine) reduces the work needed. A pulley changes the direction of the pull, and several ropes can make the pull smaller, but then the rope moves further, so the work stays the same.',
  talk:'Ask: “Does a pulley make the crate lighter? Does the crate end up with less height energy?” (No. It ends up with the same energy.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy is a smooth pulley: no rubbing, no weight for the rope, a slow steady lift at 0.8 m a second (so the pull equals the weight).
   work done = pull (N) x height (m).  Loads on the stepper: 1 = bag of rice 20 N, 2 = water bucket 40 N, 3 = the crate 60 N, 4 = big sack 80 N.
   Height stepper: 1, 2, 3 or 4 m. The first press of LIFT IT uses the crate and 2 m.
   While the crate falls, height energy = weight x height now, movement energy = what is left, so the total never changes.
   The fall is shown in slow motion (the toy uses a fall acceleration of 1.6 m a second each second, real life is 10). */
function J(W,H){return W*H;}
var J_CRATE=J(60,2),J_HALF=J(60,1),J_SACK=J(80,2),J_BAG=J(20,2),J_HIGH=J(60,4);   /* 120, 60, 160, 40, 240 */

/* tiny pictures for the prediction buttons: a crate on a shelf above an energy bar */
function crateIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">';
  s+='<rect x="12" y="52" width="76" height="8" rx="2" fill="#a8683a"/><path d="M22 60 L22 72 M78 60 L78 72" stroke="#8a5530" stroke-width="4" stroke-linecap="round"/>';
  s+='<rect x="34" y="24" width="32" height="28" rx="3" fill="#d9a45a" stroke="#8a5530" stroke-width="3"/><path d="M34 38 L66 38 M50 24 L50 52" stroke="#8a5530" stroke-width="2.4"/>';
  s+='<rect x="14" y="80" width="72" height="14" rx="5" fill="#fff6dc" stroke="#8a6a2a" stroke-width="2.4"/>';
  if(kind==='stays')s+='<rect x="17" y="83" width="66" height="8" rx="3" fill="#f2b134"/><path d="M50 8 L47 18 L53 18 L50 28" fill="none" stroke="#f2b134" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  if(kind==='none')s+='<path d="M70 12 L90 32 M90 12 L70 32" stroke="#e2574c" stroke-width="5" stroke-linecap="round"/>';
  if(kind==='fades')s+='<rect x="17" y="83" width="22" height="8" rx="3" fill="#f2b134"/><path d="M52 85 L58 85 M64 85 L70 85 M76 85 L80 85" stroke="#c9a46a" stroke-width="4" stroke-linecap="round"/>';
  return s+'</svg>';
}

NEXT.episode({
  id:'energy-tick',title:'The Ticking Crate',world:'mfe',scene:'museum',serial:'The Case of the Ticking Crate',room:'1.7',
  concepts:['en-store','en-work'],
  words:['energy','work','joule'],

  /* 1. the story hook: picks up at the tick-tock. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Nobody dared to touch the crate, not even in the quiet museum hall. It went on ticking, steady as a sleepy heartbeat. Mr Gurgle edged along the wall and hid behind a big model engine, with one eye peeping out.'},
    {who:'sami',face:'worry',say:'Energy? What IS energy, Khala? Nobody pushed the crate. Nobody touched it. Nobody fed it. Is there a very small drummer in there?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A drummer would want chai. Energy is the stuff that makes things happen. It lets things move, glow, get warm and make sounds. Nothing happens without it. So the crate must be getting some, from somewhere.'},
    {who:'sami',face:'cheer',say:'FISH! Biscuit runs about all day because she eats fish. Maybe the crate is full of fish!'},
    {who:'biscuit',face:'worry',say:'Mrrow. (She sniffed along every edge of the crate, twice. No fish. Not even a fishy smell. She looked very disappointed.)'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Energy can be stored, like water in a tank. Biscuit stores hers in fish. A lifted thing stores some too. Let us test it on my smooth rope-and-pulley model. A good detective measures first. And nobody EVER stands under a lifted load!'},
    {who:'gurgle',face:'happy',say:'Hroo. (Mr Gurgle sat on the end of the rope, to help. He weighs almost nothing. The rope did not even notice.)'},
    {who:'sami',face:'wow',say:'But what does lifting DO to a thing? Does it get something for all that pulling? And what has that got to do with the tick?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami pulls a crate up to a high shelf and ties the rope. It sits there, perfectly still. Did the lifting put any energy (the stuff that makes things happen) into the crate?',
    c:'en-store',truth:'stays',
    opts:[
      {k:'stays',label:'Yes: it stays stored in the crate',icon:crateIcon('stays')},
      {k:'none',label:'No: it is not moving, so it has none',icon:crateIcon('none'),m:'en-still-none'},
      {k:'fades',label:'Yes, but it slowly fades away up there',icon:crateIcon('fades'),m:'en-used-up'}
    ]
  },
  toyTip:'Press LIFT IT! and watch the numbers. Then press DROP IT and watch the energy bar. The pulley is smooth and the fall is in slow motion. Try other loads and heights, and Hold still in the middle of a lift.',

  /* 3. the toy: a smooth pulley and rope lift a load, then the load is dropped.
     Pull (N) = weight of the load. Work done (J) = pull x height lifted. The lifted load stores height energy = work done.
     While it falls: height energy + movement energy = the work done. At the THUD the movement energy becomes heat and a little sound (the total is still the same).
     Load stepper 1..4 = 20, 40, 60 (the crate), 80 N. Height stepper 1..4 m. The lift goes at 0.8 m a second. The fall is shown in slow motion. */
  toy:function(api){
    var st=api.state,PI=Math.PI;
    var INK='#17395c',CW='rgba(255,253,246,.95)',BRN='#6b4a2a',ROPE='#8a6a3a',BLUE='#2f6fb8',GOLD='#f2b134',RED='#e2574c',VIO='#9b6bc9';
    var CX=155,PUX=170,PUY=38,PUR=15,RX=185,PXM=46,FLOOR=300,HY0=96,LV=.8,AF=1.6;
    var LOADS=[
      {n:'Bag of rice',the:'the bag of rice',W:20,hw:19,hh:34,ar:5,k:'bag'},
      {n:'Water bucket',the:'the water bucket',W:40,hw:19,hh:32,ar:14,k:'bucket'},
      {n:'The crate',the:'the crate',W:60,hw:22,hh:40,ar:0,k:'crate'},
      {n:'Big sack',the:'the big sack',W:80,hw:25,hh:46,ar:5,k:'sack'}
    ];
    var goBtn,k;
    ['happy','wow','cheer','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    ['happy','worry','cheer','wow','think'].forEach(function(f){ART.charSprite('sami',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.wi=3;st.H=2;st.ph='rest';st.h=0;st.vel=0;st.top=0;st.landT=99;st.topT=0;st.hold=false;st.holdT=0;st.saidHold=false;st.show=false;
    st.clock=0;st.cel=0;st.tickN=0;st.log=[];st.runs=0;st.sawHold=false;st.sawChange=false;

    function L(){return LOADS[st.wi-1];}
    function resetRun(){st.ph='rest';st.h=0;st.vel=0;st.top=0;st.landT=99;st.topT=0;st.holdT=0;st.saidHold=false;st.tickN=0;}
    api.cleanup=function(){resetRun();};
    function info(){return {W:L().W,H:q1(st.top),T:Math.round(L().W*q1(st.top)),runs:st.runs,sawHold:st.sawHold,sawChange:st.sawChange};}

    /* the lift has reached the top: say what the numbers show */
    function liftDone(){
      var W=L().W,H=st.H,T=W*H,prev=null,again=st.log.length>0,n,e,dd=0,msg;
      for(n=st.log.length-1;n>=0;n--){e=st.log[n];if(e.W!==W||e.H!==H){prev=e;break;}}
      st.log.push({W:W,H:H,T:T});
      if(prev)dd=(prev.W!==W?1:0)+(prev.H!==H?1:0);
      SFX.ding();st.cel=.8;
      if(!prev&&!again)msg='Pull <b>'+W+' N</b>, up <b>'+H+' m</b>: work done <b>'+T+' J</b>. That energy is now stored in '+L().the+' as height energy. Holding it up does no more work. Press DROP IT!';
      else if(!prev)msg='Same settings, same work: <b>'+T+' J</b>. Change the load or the height, then lift again!';
      else if(dd===1&&prev.W!==W)msg='Pull <b>'+W+' N</b> through <b>'+H+' m</b> is <b>'+T+' J</b>. A '+prev.W+' N pull gave '+prev.T+' J. '+(W>prev.W?'A bigger force, more work!':'A smaller force, less work!');
      else if(dd===1)msg='Up <b>'+H+' m</b> with <b>'+W+' N</b> is <b>'+T+' J</b>. Up '+prev.H+' m gave '+prev.T+' J. '+(H>prev.H?'Further, more work!':'Not so far, less work!');
      else msg='<b>'+W+' N</b> × <b>'+H+' m</b> = <b>'+T+' J</b> of work, now stored as height energy. Press DROP IT!';
      api.say(msg,'zara');
    }
    /* the load has hit the floor */
    function landed(){
      var W=L().W,T=Math.round(W*q1(st.top)),msg;
      SFX.thud();
      if(st.top<.5){api.say('That was only a tiny drop, so there was hardly any energy to see. Lift it higher first!','zara');return;}
      st.runs++;
      if(st.runs===1)msg='THUD! The <b>'+T+' J</b> of height energy became movement while it fell, then <b>heat and a little sound</b>. The total was <b>'+T+' J</b> all the way down. The toy shows the fall in slow motion. Try another load!';
      else msg='THUD! <b>'+T+' J</b> of height energy became movement, then heat and sound. The total stayed <b>'+T+' J</b>.';
      api.say(msg,'zara');
      api.ran(info());
    }

    function go(){
      if(st.ph==='rest'||st.ph==='down'){
        st.ph='lift';st.h=0;st.vel=0;st.top=0;st.landT=99;st.topT=0;st.holdT=0;st.saidHold=false;st.tickN=0;SFX.swish();
      }else if(st.ph==='top')api.say('The load is already up here. Press DROP IT to let it fall!','zara');
    }
    function drop(){
      if(st.ph==='lift'||st.ph==='top'){
        if(st.h<.3){api.say('It has hardly left the floor. Lift it higher first!','zara');return;}
        st.ph='fall';st.vel=0;st.top=st.h;SFX.whoosh();
      }else if(st.ph==='rest'||st.ph==='down')api.say('Lift it first, then drop it!','zara');
    }
    goBtn=api.button('⬆ LIFT IT!',go,'go big');
    api.button('💥 DROP IT',drop);
    api.stepper('Weight of the load',1,4,3,function(v){st.wi=v;st.sawChange=true;resetRun();SFX.pop();});
    api.stepper('How high to lift',1,4,2,function(v){st.H=v;st.sawChange=true;resetRun();SFX.pop();});
    api.toggle('✋ Hold still',function(on){st.hold=on;SFX.pop();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});

    /* ---------- time ---------- */
    api.onTick(function(dt){
      var n;
      dt=clamp(dt,.001,.05);st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.ph==='lift'){
        if(st.hold){
          st.holdT+=dt;
          if(!st.saidHold&&st.holdT>=1.2&&st.h>.05){
            st.saidHold=true;st.sawHold=true;
            api.say('Holding still! The pull is still <b>'+L().W+' N</b>, but the load moves <b>0 m</b>, so no more work is done. The counter stays at <b>'+Math.round(L().W*q1(st.h))+' J</b>. No movement, no work. Switch Hold still off to go on.','zara');
          }
        }else{
          st.h+=LV*dt;
          n=Math.floor(st.h*2);if(n>st.tickN){st.tickN=n;SFX.wind(Math.min(8,n));}
          if(st.h>=st.H){st.h=st.H;st.ph='top';st.topT=0;st.top=st.h;liftDone();}
        }
        if(st.ph==='lift')st.top=st.h;
      }else if(st.ph==='top'){
        st.topT+=dt;
      }else if(st.ph==='fall'){
        st.vel+=AF*dt;st.h-=st.vel*dt;
        if(st.h<=0){st.h=0;st.ph='down';st.landT=0;st.cel=1.2;landed();}
      }else if(st.ph==='down'){
        st.landT=Math.min(99,st.landT+dt);
      }
    });

    /* ---------- the numbers on the right ---------- */
    function energies(){
      var W=L().W,Tot=Math.round(W*q1(st.top)),Eh=Tot,Ek=0,Eq=0,f;
      if(st.ph==='fall'){Eh=Math.min(Tot,Math.round(W*q1(st.h)));Ek=Tot-Eh;}
      else if(st.ph==='down'){f=clamp(st.landT/1.4,0,1);Eq=Math.round(Tot*f);Ek=Tot-Eq;Eh=0;}
      else Eh=Math.min(Tot,Math.round(W*q1(st.h)));
      return {Tot:Tot,Eh:Eh,Ek:Ek,Eq:Eq};
    }
    function fm(x){return String(Math.round(x*10)/10);}
    function q1(x){return Math.round(x*10)/10;}   /* heights are shown to 0.1 m, and the work is worked out from the shown height, so the numbers always agree */

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function outlined(s,cx,y,col,size,al){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,cx,y);
      ctx.fillStyle=col;ctx.fillText(s,cx,y);ctx.textAlign='left';
    }
    function drawLoad(baseY,squash){
      var l=L(),x=CX,hw=l.hw,hh=l.hh*(squash||1),topY=baseY-hh,n;
      ctx.fillStyle='rgba(60,30,10,.18)';ctx.beginPath();ctx.ellipse(x+3,FLOOR+3,hw+6,5,0,0,PI*2);ctx.fill();
      if(l.k==='crate'){
        rr2(x-hw,topY,hw*2,hh,4);ctx.fillStyle='#d9a45a';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=3;ctx.stroke();
        line2(x-hw+2,topY+hh*.34,x+hw-2,topY+hh*.34,'#8a5530',2);line2(x-hw+2,topY+hh*.68,x+hw-2,topY+hh*.68,'#8a5530',2);
        rr2(x-9,topY+hh*.4,18,hh*.22,2);ctx.fillStyle='#fff6dc';ctx.fill();
      }else if(l.k==='bucket'){
        ctx.beginPath();ctx.moveTo(x-hw,topY);ctx.lineTo(x+hw,topY);ctx.lineTo(x+hw-5,baseY);ctx.lineTo(x-hw+5,baseY);ctx.closePath();
        ctx.fillStyle='#8e9aa6';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=3;ctx.stroke();
        ctx.beginPath();ctx.ellipse(x,topY+2,hw-3,4,0,0,PI*2);ctx.fillStyle='#6fb6e8';ctx.fill();
        ctx.strokeStyle='#6b7480';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,topY,hw-1,PI,0);ctx.stroke();
      }else{
        ctx.beginPath();ctx.moveTo(x-6,topY);ctx.quadraticCurveTo(x-hw-6,topY+hh*.35,x-hw,baseY-4);ctx.quadraticCurveTo(x,baseY+4,x+hw,baseY-4);
        ctx.quadraticCurveTo(x+hw+6,topY+hh*.35,x+6,topY);ctx.closePath();
        ctx.fillStyle=l.k==='bag'?'#f4ead0':'#c9a46a';ctx.fill();ctx.strokeStyle=l.k==='bag'?'#b89868':'#8a6a3a';ctx.lineWidth=3;ctx.stroke();
        line2(x-7,topY+3,x+7,topY+3,'#8a5530',3);
        for(n=0;n<3;n++)line2(x-hw*.5+n*hw*.5,topY+hh*.45,x-hw*.5+n*hw*.5+4,topY+hh*.75,'rgba(120,80,30,.35)',2);
      }
      return topY-l.ar;
    }
    function drawScene(){
      var g=ctx.createLinearGradient(0,0,0,FLOOR),n,m,yH=FLOOR-st.H*PXM,l=L(),hy=HY0+st.h*PXM,baseY=FLOOR-st.h*PXM,sq=1,ropeY,a,s,face,bob;
      g.addColorStop(0,'#fbefd5');g.addColorStop(1,'#f3deb4');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,FLOOR);
      ctx.strokeStyle='rgba(150,100,50,.1)';ctx.lineWidth=2;
      for(n=1;n<11;n++){ctx.beginPath();ctx.moveTo(n*52,0);ctx.lineTo(n*52,FLOOR);ctx.stroke();}
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,FLOOR,520,40);ctx.fillStyle='#c4764a';ctx.fillRect(0,FLOOR,520,6);
      ctx.fillStyle='rgba(120,70,30,.18)';ctx.fillRect(90,FLOOR+6,2,34);ctx.fillRect(220,FLOOR+6,2,34);ctx.fillRect(350,FLOOR+6,2,34);ctx.fillRect(480,FLOOR+6,2,34);
      /* the ruler, the goal line and the shelf */
      line2(44,FLOOR,44,FLOOR-4*PXM,BRN,3);
      for(m=0;m<=4;m++){line2(44,FLOOR-m*PXM,54,FLOOR-m*PXM,BRN,3);txt(m+' m',38,FLOOR-m*PXM+6,17,m?BRN:'#4a2410','right');}
      line2(54,yH,84,yH,'#2f7d4f',3,[6,5]);
      ctx.fillStyle='#a8683a';ctx.fillRect(84,yH,48,8);ctx.fillStyle='#8a5530';ctx.fillRect(84,yH+8,48,3);
      ctx.fillStyle='#8a5530';ctx.beginPath();ctx.moveTo(90,yH+11);ctx.lineTo(104,yH+11);ctx.lineTo(90,yH+24);ctx.closePath();ctx.fill();
      if(st.show&&st.h>.1)line2(44,FLOOR,44,FLOOR-st.h*PXM,BLUE,7);
      /* the beam, the pulley and the rope */
      ctx.fillStyle='#8a5a2a';ctx.fillRect(110,0,120,12);
      line2(PUX,12,PUX,PUY-PUR+2,'#6b7480',5);
      if(st.ph==='down'&&st.landT<.3)sq=1-.2*(1-st.landT/.3);
      ropeY=drawLoad(baseY,sq);
      line2(CX,PUY,CX,ropeY,ROPE,4);
      line2(RX,PUY,RX,hy-8,ROPE,4);
      circ(PUX,PUY,PUR,'#aab4bd','#6b7480',4);
      a=st.h*PXM/PUR;
      for(n=0;n<3;n++){s=a+n*PI/3;line2(PUX+Math.cos(s)*(PUR-3),PUY+Math.sin(s)*(PUR-3),PUX-Math.cos(s)*(PUR-3),PUY-Math.sin(s)*(PUR-3),'#6b7480',2.5);}
      circ(PUX,PUY,4,'#6b7480');
      ctx.strokeStyle=ROPE;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.arc(PUX,PUY,PUR+1,PI,0);ctx.stroke();
      /* the handle and the hands */
      rr2(RX-6,hy-8,12,8,3);ctx.fillStyle='#a8683a';ctx.fill();
      circ(RX+7,hy-14,6.5,'#f2c9a0','#c9976a',2);circ(RX+7,hy-27,6.5,'#f2c9a0','#c9976a',2);
      /* Sami pulls, Biscuit watches (not underneath) */
      bob=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      face=st.ph==='lift'?(l.W>=60?'worry':'happy'):(st.ph==='top'?'cheer':(st.ph==='fall'?'wow':(st.ph==='down'?'think':'happy')));
      s=spr('sami',face);if(s)ctx.drawImage(s,206,222-bob,50,78);
      face=st.ph==='lift'?'wow':(st.ph==='fall'?'worry':(st.ph==='down'?'cheer':'happy'));
      s=spr('biscuit',face);if(s)ctx.drawImage(s,254,FLOOR-36-(st.ph==='down'?bob:0),34,34);
      /* the idea: two forces on the load, and how far it went */
      if(st.show){
        var tY=baseY-l.hh,len=Math.min(34,FLOOR-6-baseY);
        if(st.ph==='lift'||st.ph==='top'){arrow(CX-12,tY-2,CX-12,tY-36,RED,4);outlined('pull',CX-18,tY-14,'#b53a30',17,'right');}
        if((st.ph==='lift'||st.ph==='top'||st.ph==='fall')&&len>14){arrow(CX,baseY+3,CX,baseY+3+len,BLUE,4);outlined('weight',CX-10,baseY+len-2,BLUE,17,'right');}
      }
      /* the thud */
      if(st.ph==='down'&&st.landT<2.6){
        var t=st.landT,al=clamp(1.3-t*.5,.25,1);
        if(t<1.2){
          for(n=-1;n<=1;n+=2)circ(CX+n*(24+t*38),FLOOR-5-t*8,6+t*10,'rgba(235,215,185,'+(.75*(1-t/1.2))+')');
          ctx.strokeStyle='rgba(74,163,255,'+(1-t/1.2)+')';ctx.lineWidth=3;
          ctx.beginPath();ctx.arc(CX,FLOOR-8,30+t*60,PI*1.1,PI*1.9);ctx.stroke();
          ctx.beginPath();ctx.arc(CX,FLOOR-8,48+t*60,PI*1.15,PI*1.85);ctx.stroke();
          outlined('THUD!',CX,FLOOR-62,'#b53a30',26,'center');
        }
        ctx.fillStyle='rgba(255,130,50,'+(.4*al)+')';ctx.beginPath();ctx.ellipse(CX,FLOOR+8,l.hw+30,8,0,0,PI*2);ctx.fill();
        ctx.strokeStyle='rgba(226,87,76,'+al+')';ctx.lineWidth=3;ctx.lineCap='round';
        for(n=-1;n<=1;n++){
          ctx.beginPath();
          for(m=0;m<=10;m++){var yy=FLOOR-4-m*3,xx=CX+n*26+Math.sin(m*.9+st.clock*5)*4;if(m)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy);}
          ctx.stroke();
        }
      }
    }

    /* ---------- the readout panel ---------- */
    function row(lab,val,y,hl){
      if(hl){rr2(298,y-20,206,28,8);ctx.fillStyle='rgba(255,226,140,.7)';ctx.fill();}
      txt(lab,306,y,18,INK,'left');txt(val,496,y,20,hl?'#7a4a12':INK,'right');
    }
    function legend(col,lab,val,y){
      rr2(302,y-13,13,13,3);ctx.fillStyle=col;ctx.fill();
      txt(lab,321,y,17,INK,'left');txt(val,498,y,18,INK,'right');
    }
    function drawPanel(){
      var W=L().W,e=energies(),P=W*st.H,x0=304,bw=192,y0=178,bh=24,pull=(st.ph==='lift'||st.ph==='top')?W:0,wk=Math.round(W*q1(st.top)),w1,w2,w3,form;
      ctx.fillStyle='rgba(60,30,10,.18)';rr2(294,10,222,320,12);ctx.fill();
      panel(290,6,222,320,'rgba(255,253,246,.97)','#cfae86');
      txt(L().n+' ('+W+' N)',401,30,18,'#7a4a12','center');
      row('Pull on rope',pull+' N',56,false);
      row('Height',fm(q1(st.h))+' m',84,false);
      row('Work done',wk+' J',112,true);
      if(st.show){
        form=st.ph==='rest'?'force × distance = work':(W+' N × '+fm(q1(st.top))+' m = '+wk+' J');
        txt(form,401,138,17,BLUE,'center');
      }
      line2(300,146,502,146,'#e3d3b2',2);
      txt('Where is the energy?',401,168,17,INK,'center');
      /* one bar that always shows the same total, in three colours */
      ctx.save();rr2(x0,y0,bw,bh,8);ctx.clip();
      ctx.fillStyle='#efe6d2';ctx.fillRect(x0,y0,bw,bh);
      w1=bw*e.Eh/P;w2=bw*e.Ek/P;w3=bw*e.Eq/P;
      ctx.fillStyle=GOLD;ctx.fillRect(x0,y0,w1,bh);
      ctx.fillStyle=RED;ctx.fillRect(x0+w1,y0,w2,bh);
      ctx.fillStyle=VIO;ctx.fillRect(x0+w1+w2,y0,w3,bh);
      ctx.restore();
      rr2(x0,y0,bw,bh,8);ctx.strokeStyle='#8a6a2a';ctx.lineWidth=2.5;ctx.stroke();
      legend(GOLD,'Height',e.Eh+' J',228);
      legend(RED,'Movement',e.Ek+' J',254);
      legend(VIO,'Heat + sound',e.Eq+' J',280);
      line2(300,291,502,291,'#e3d3b2',2);
      txt('Total',306,314,18,INK,'left');txt(e.Tot+' J',496,314,20,'#7a4a12','right');
    }

    function status(){
      var p=st.ph;
      if(p==='rest')return 'Press LIFT IT!';
      if(p==='lift')return st.hold?(st.h>.05?'Holding still: no new work':'Hold is ON: switch it off'):'Lifting at a steady pace';
      if(p==='top')return 'Up high: energy stored';
      if(p==='fall')return 'Falling in slow motion';
      return st.landT<1.3?'THUD!':'Landed: energy spread out';
    }
    api.onDraw(function(){
      drawScene();
      drawPanel();
      chip(status(),6,330,'left',st.ph==='lift'&&st.hold?'#fff0c2':CW,st.ph==='lift'&&st.hold?'#7a4a12':INK,17);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred;
      var head=p==='stays'?'You guessed the lifting stored energy in the crate. Right!':(p==='none'?'You guessed a still crate has no energy. Not this time!':'You guessed the energy fades away up there. Not this time!');
      return head+' In the toy, the 60 N crate lifted 2 m needed a pull of <b>60 N</b>. The work done was <b>'+J_CRATE+' J</b>, and the stored energy stayed at <b>'+J_CRATE+' J</b> while it waited.';}},
    {who:'zara',face:'cheer',say:'Pulling moved the crate, so you did {{work}}. Work done = force × distance moved along the pull: 60 N × 2 m = '+J_CRATE+' {{joule|joules}} (J). The joule is the unit of work and of energy. Big sack (80 N) up 2 m: '+J_SACK+' J. Crate up 4 m: '+J_HIGH+' J.'},
    {who:'noor',face:'think',say:'But all that pulling cannot just vanish. Where did the '+J_CRATE+' J go?'},
    {who:'zara',face:'smug',say:'Into the crate! A lifted crate stores {{energy}}: the stuff that makes things happen. We call it height energy. It sits quietly up there, ready. It is the same size as the work you did to lift it.'},
    {who:'zara',face:'cheer',say:'Then DROP! In slow motion, halfway down, the numbers read <b>'+J_HALF+' J</b> of height energy and <b>'+J_HALF+' J</b> of movement energy. At the THUD the movement became heat and a little sound. The total stayed '+J_CRATE+' J all the way.'},
    {who:'noor',face:'smug',say:'So the energy did not vanish! It spread out as {{thermal-energy|thermal energy}}, warmth in the floor and the crate, and as the sound of the THUD. It is too small and too spread out to feel.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Right. Energy is never made from nothing and never destroyed. It is stored, moved and changed. And holding the crate still does no work on it: it moves 0 m. Your muscles still use energy and get tired. Try Hold still in the toy.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So the TICK needs a store of energy too, filled earlier and let out bit by bit. Sami’s wind-up rickshaw works like that: he winds the key, and the spring slowly lets the energy out. Nothing runs without energy. So who filled THIS store?'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'Why must the pull be exactly 60 N? Why not just 10 N?',a:'The crate weighs 60 N: the Earth pulls it down with 60 N. To lift it at a steady pace, you must pull up with the same 60 N, so the two forces are {{balanced}}. With only 10 N, the crate would not leave the floor. (The toy pulley is smooth, with no rubbing. A real one needs a little extra.)'},
    {q:'My arms ache when I hold a heavy bag. Is that not work?',a:'Your muscles use energy from food just to stay tight, and they warm up, so you get tired. But the bag does not move, so you do no work ON the bag, and its energy does not change. In physics, work needs a force AND movement. Bend your knees, and ask a grown-up for help with heavy things.'},
    {q:'So where does a tick get its energy? Can it run without any?',a:'No. A tick needs a store of energy that was filled earlier. Think of Sami’s wind-up rickshaw. His work goes into the spring. The spring lets the energy out as movement, a little heat and sound, until the store is empty. Nothing runs for free.'},
    {q:'Does a pulley make lifting easier, so there is less work?',a:'The single pulley in the toy only turns the pull around. You pull DOWN instead of up, so you can use your own weight. The pull was still 60 N, the rope still moved 2 m, and the work was still '+J_CRATE+' J. Pulleys with more ropes make the pull smaller, but then you pull more rope. The work stays the same.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'en-work',uses:['joule','newton'],q:'Work and energy are measured in ___.',
      bank:[{t:'newtons',m:'en-unit-mix'},'joules','metres'],a:'joules',
      why:'The joule (J) is the unit of work and of energy. The newton measures force, and the metre measures distance. In the toy, the 60 N crate lifted 2 m took '+J_CRATE+' J.'},
    {type:'teach',c:'en-store',uses:['energy'],q:'(Biscuit asks: “Mrrow? The crate went THUD and stopped. Where did all its energy go?”) What do you teach her?',
      opts:[{t:'It was used up, so it is gone for ever',m:'en-used-up'},'It became heat and sound, and spread out',{t:'It turned into a force that pushed the floor',m:'en-energy-force'}],a:1,
      why:'Energy is never destroyed. At the THUD the movement energy became heat in the floor and the crate, and a little sound. It spread out, so we cannot feel it. In the toy the total stayed the same, from the lift to the THUD.'},
    {type:'num',c:'en-work',uses:['work','joule'],q:'Noor pulls a bag of rice weighing 20 N straight up 3 m with a rope. How many joules of work does she do?',
      a:60,unit:'joules',min:0,max:100,step:1,wrong:{'20':'en-force-only','3':'en-distance-only'},
      why:'Work = force × distance = 20 N × 3 m = 60 J. An answer of 20 forgets the distance, and an answer of 3 forgets the force. Both of them matter.'},
    {c:'en-work',uses:['work'],q:'Sami holds the 60 N crate still in his arms for a whole minute, without moving it. How much work does he do ON the crate?',
      opts:[{t:'A lot: the longer he holds it, the more work',m:'en-hold-works'},'None: the crate does not move, so 0 metres',{t:'60 J: one joule for each newton of its weight',m:'en-force-only'}],a:1,
      why:'Work needs movement. The crate moves 0 m, so 60 N × 0 m = 0 J. His muscles get tired, but the crate gains no energy. In the toy, Hold still froze the work counter in the middle of the lift.'},
    {type:'teach',c:'en-work',uses:['work'],q:'(Biscuit asks: “Mrrow? Sami pulls the rope DOWN and the crate goes UP. Did the pulley do some of the work for him?”) What do you teach her?',
      opts:['No: it just changed the direction of the pull',{t:'Yes: the pulley shares the work, so Sami does less',m:'en-pulley-magic'},'Yes: it made the crate lighter, so less pulling'],a:0,
      why:'The single pulley in the toy only turns the pull around. The pull was still 60 N, the rope still moved 2 m, and the work was still '+J_CRATE+' J. Pulleys with more ropes make the pull smaller, but then you pull more rope.'},
    {c:'en-store',uses:['energy'],q:'Noor winds the key of a toy mouse and puts it on the floor. It scurries away by itself and nobody pushes it. Where does its energy come from?',
      opts:[{t:'The mouse makes new energy as it runs',m:'en-free-run'},{t:'From a force inside it: energy is a kind of push',m:'en-energy-force'},'From the spring: winding stored energy in it'],a:2,
      why:'Winding is work done on the spring, so the spring stores that energy. It lets the energy out slowly as movement, a little heat and sound. Nothing runs for free: the mouse stops when the stored energy has all been let out.'}
  ],

  /* extra practice, used only in review */
  more:[
    {c:'en-store',q:'A rock sits perfectly still at the top of a cliff. Does it have any stored energy?',
      opts:[{t:'No: only things that are moving have energy',m:'en-still-none'},'Yes: it has height energy, ready to be let out','Only while somebody is still pushing on it'],a:1,
      why:'The high rock stores height energy. If it falls, that turns into movement energy.'},
    {c:'en-store',q:'A bouncy ball bounces lower and lower, then stops on the floor. What happened to its energy?',
      opts:[{t:'It was used up and does not exist now',m:'en-used-up'},{t:'It turned into a force inside the ball',m:'en-energy-force'},'It spread out as heat and a little sound'],a:2,
      why:'Energy is never destroyed. Each bounce turned some of it into heat and sound, which spread out.'},
    {type:'num',c:'en-work',q:'Sami uses a rope to lift a 40 N box straight up 5 m. How many joules of work does he do?',
      a:200,unit:'joules',min:0,max:400,step:10,
      why:'Work = force × distance = 40 N × 5 m = 200 J.'},
    {c:'en-work',q:'Noor lifts a 10 N bag up 6 m. Sami lifts a 50 N bag up 2 m. Who does more work?',
      opts:['Sami, because 100 J is more than 60 J',{t:'Noor, because she lifted her bag further up',m:'en-distance-only'},'Both the same, as each one lifted a bag'],a:0,
      why:'Work needs force and distance. Noor does 10 × 6 = 60 J. Sami does 50 × 2 = 100 J.'}
  ],

  /* extra questions used later as spaced warm-ups (older World 1 ideas, with new objects; they must make sense without the toy) */
  recall:[
    {c:'fo-balanced',uses:['force','newton','balanced'],q:'A lamp hangs perfectly still from a string. Gravity pulls it down with 15 newtons. How hard does the string pull up?',
      opts:[{t:'With no force: the lamp is not moving',m:'fo-stopped-no-force'},'With 15 newtons: the two forces are balanced','With more than 15 newtons, or the lamp would fall'],a:1,
      why:'The lamp is not moving, so the forces on it are balanced. The string pulls up with 15 N and gravity pulls down with 15 N. A still thing does have forces on it. They are equal and opposite, so they cancel out.'},
    {type:'num',c:'mw-weight',uses:['mass','weight','newton'],q:'A pumpkin has a mass of 7 kg. On Earth, gravity pulls with about 10 N on every kilogram. Dial the weight of the pumpkin in newtons.',
      a:70,unit:'newtons',min:0,max:100,step:1,wrong:{'7':'mw-copy-number'},
      why:'Weight = mass × 10 on Earth, so 7 × 10 = 70 N. The 7 is in kilograms, which measure mass. The 70 is in newtons, which measure the pull of gravity on the pumpkin.'},
    {c:'pr-force-area',uses:['pressure'],q:'A heavy tractor sinks into soft mud on thin wheels, but not on wide wheels. Why do wide wheels help?',
      opts:[{t:'Wide wheels make the tractor weigh less',m:'pr-snowshoe-lighter'},{t:'Wide wheels press harder, so they grip the mud',m:'pr-bigger-area'},'They spread its weight over a bigger area'],a:2,
      why:'The tractor weighs the same either way. Wide wheels spread that weight over a bigger area. So each square centimetre of mud gets a smaller push (a smaller pressure), and the tractor sinks less.'},
    {type:'num',c:'ac-accel',uses:['acceleration'],q:'A cart rolls down a ramp. Its speed is 3 m/s after 1 second, 6 m/s after 2 seconds and 9 m/s after 3 seconds. Dial its acceleration.',
      a:3,unit:'m/s²',min:0,max:12,step:1,wrong:{'9':'ac-first-sec'},
      why:'Acceleration is how much the speed changes every second. The speed grows by 3 m/s each second: 3, 6, 9. So the acceleration is 3 m/s². The 9 is only the speed at the end.'}
  ],

  gadget:{id:'pulley',name:'Rope-and-Pulley Lift',line:'Back home, Khala Zara hangs a little pulley on the wall, with a rope and a tiny red crate. “Pull the rope down, and the crate goes up,” she says. “Never stand underneath it. Mr Gurgle, you are not a tiny red crate. No sitting on the rope.”'},

  /* the cliffhanger: leads into chapter 10 (the winch with the label 30 W) */
  next:{
    beats:[
      {who:'zara',face:'smug',holds:{zara:'mug'},scene:'garage',say:'Now the crate cannot stay down here, where Biscuit sits on it and Mr Gurgle pecks it. Bilal Bhai’s garage has a strong high shelf, 2 metres above the floor. It goes UP there. Out of reach until Friday. And nobody climbs on it!'},
      {who:'narrator',say:'They ran the rope over the pulley. Everyone stood well back, never under the crate. Zara clicked her stopwatch. Sami pulled and puffed like a very small steam engine. Clunk! On the shelf: 60 newtons, 2 metres, '+J_CRATE+' joules stored.'},
      {who:'noor',face:'wow',say:'Khala! Look what I found in the junk box: an old winch. It is a little motor that winds up a rope. And it has a label on it: “30 W”.'},
      {who:'sami',face:'wow',say:'Watt? WHAT?'}
    ],
    teaser:'Next: the old winch that says 30 W…'
  }
});
})();
