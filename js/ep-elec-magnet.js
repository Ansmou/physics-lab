/* Physics Lab: World 4 chapter 3, "The Pointing Needle" (magnets, poles, magnetic fields and the compass).
   Serial: "The Case of the Dancing Compass". World 4 "Sparks & Magnets", room 4.1.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'magnet',w:'magnet',say:'MAG-net',room:'4.1',mean:'An object that pulls iron and steel towards it, and pulls or pushes other magnets. It can do this without touching them.',ex:'Biscuit’s fish magnet stuck to the fridge door.',root:'From the Greek "magnetis lithos", which means "stone from Magnesia". Magnesia is a place in Greece where people found the first magnet stones.',ur:'مقناطیس',formal:'A magnet is an object that produces a magnetic field. It attracts magnetic materials such as iron, steel, nickel and cobalt, and it attracts or repels other magnets. Every magnet has two poles, a north pole and a south pole.'});
PL.word({id:'magnetic',w:'magnetic',say:'mag-NET-ik',room:'4.1',mean:'Able to be pulled by a magnet. Iron and steel are magnetic. Copper, aluminium, wood and plastic are not.',ex:'A steel paperclip is magnetic, so the magnet picks it up.',root:'From “magnet”. “Magnetic” means “like a magnet” or “pulled by a magnet”.',ur:'مقناطیسی',formal:'A magnetic material is attracted by a magnet. The magnetic metals are iron, steel (which is mostly iron), nickel and cobalt. Most other materials, including copper, aluminium, wood, glass and plastic, are not magnetic.'});
PL.word({id:'pole',w:'pole',say:'POHL',room:'4.1',mean:'One of the two ends of a magnet, where its pull and push are strongest. One end is the north pole (N) and the other is the south pole (S).',ex:'The red end of the bar magnet is its north pole.',root:'From the Greek "polos", which means the pin that something turns on. The Earth has two poles too, at the very top and the very bottom.',ur:'قطب',formal:'A magnet has two poles, a north pole and a south pole. Like poles repel each other and unlike poles attract. The magnetic effect is strongest near the poles. A pole cannot be separated from the other one: cutting a magnet in half makes two smaller magnets, each with two poles.'});
PL.word({id:'magnetic-field',w:'magnetic field',say:'mag-NET-ik FEELD',room:'4.1',mean:'The invisible space around a magnet where it can push or pull on other magnets and on magnetic things. You cannot see it, but you can see what it does.',ex:'The compass needle swung round because it was inside the magnet’s magnetic field.',root:'A “field” is an open area, like a cricket field. A magnetic field is an invisible area full of magnetic push and pull.',ur:'مقناطیسی میدان',formal:'A magnetic field is a region where a magnet or a magnetic material feels a force. We draw it with field lines that leave the north pole of a magnet and enter the south pole. The closer the lines are, the stronger the field. The direction of the field at a point is the direction in which the north end of a compass needle points there.'});
PL.word({id:'compass',w:'compass',say:'KUM-pus',room:'4.1',mean:'A tiny magnet on a pin that can spin freely. It lines up with the magnetic field around it, so it shows which way north is.',ex:'Sami used the compass to find north in the park.',root:'From an old word that means "to measure with steps". Sailors used compasses to find their way across the sea.',ur:'قطب نما',formal:'A magnetic compass has a small magnet, the needle, that is free to turn. It lines up with the magnetic field it is in. Far from other magnets, the Earth’s magnetic field makes the needle point north. Near a magnet, the needle lines up with that magnet’s field instead.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'mg-poles',name:'Magnets: poles, pushes, pulls and what sticks',world:'elec',room:'4.1',
  sum:'Every magnet has two poles, a north pole and a south pole, and the pull and push are strongest near them. Like poles push each other apart (repel). Unlike poles pull together (attract). A magnet only pulls magnetic materials: iron, steel, nickel and cobalt. Copper, aluminium, wood, glass and plastic are not magnetic.',
  dinner:'Two bar magnets snap together when you hold them one way, and slide apart when you turn one round. Why? And will a magnet pick up a copper wire or a piece of aluminium foil? (Unlike poles pull and like poles push. Copper and aluminium are metals but they are not magnetic.)',
  home:'Use bar magnets or fridge magnets (never tiny strong ones: they are dangerous to swallow). Test ten things around the house, such as a paperclip, foil, a plastic cup and a wooden spoon, and sort them into “sticks” and “does not stick”. Then push two magnets together and turn one round.'});
NEXT.concept({id:'mg-field',name:'Magnetic field and the compass',world:'elec',room:'4.1',
  sum:'The invisible space around a magnet where it pushes or pulls is its magnetic field. It reaches through the air, it is strongest near the poles, and it gets weaker with distance. A compass needle is a tiny magnet that lines up with the field it sits in. The Earth acts like a giant magnet, so far from other magnets a compass needle points north.',
  dinner:'A compass on your table points north. Now a strong magnet sits right next to it. Where does the needle point, and why? (It lines up with the magnet’s field, because close to the magnet that field is much stronger than the Earth’s.)',
  home:'If you have a small compass, put it on a table and see where it points. Slowly bring a bar magnet near it from different sides and watch the needle swing. Then move the magnet away and watch the needle go back to north. Keep magnets away from phones, watches and cards.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'mg-all-metals',c:'mg-poles',
  kid:'Lots of people think a magnet picks up every metal. But only a few metals are magnetic: iron and steel, and also nickel and cobalt. Copper and aluminium are metals, but a magnet ignores them. “Metal” does not always mean “magnetic”.',
  parent:'Your child thinks magnets stick to all metals, instead of only to iron, steel, nickel and cobalt.',
  talk:'Ask: “Does a magnet stick to a paperclip? To aluminium foil? To a copper wire?” Test them with a magnet and sort the things into “sticks” and “does not stick”.'});
NEXT.misc({id:'mg-all-attract',c:'mg-poles',
  kid:'Lots of people think two magnets always stick together. But a north pole pushes another north pole away, and a south pole pushes another south pole away. Only a north pole and a south pole pull together. Turn one magnet round and the push becomes a pull.',
  parent:'Your child thinks two magnets always attract, forgetting that like poles push each other apart.',
  talk:'Give them two bar magnets. Ask: “Why do they sometimes snap together and sometimes slide away?” Let them turn one round and feel the push and the pull in their hands.'});
NEXT.misc({id:'mg-points-at',c:'mg-field',
  kid:'Lots of people think a compass needle points straight AT a magnet. But the needle lines up with the magnet’s field. Beside the middle of a bar magnet, it lies along the magnet. Near an end, it points towards that pole or away from it.',
  parent:'Your child thinks a compass needle points straight at a magnet, instead of lining up with the magnetic field around it.',
  talk:'Ask: “If the compass is beside the middle of the magnet, does the needle point at the magnet or lie along it?” Try it with a small compass and a bar magnet, and look from above.'});
NEXT.misc({id:'mg-ignores',c:'mg-field',
  kid:'Lots of people think a compass needle always points north, whatever is near it. But a magnet has a field too, and close up it is much stronger than the Earth’s. The needle follows the stronger field, so it swings away from north.',
  parent:'Your child thinks a compass always points north, even right next to a magnet.',
  talk:'Ask: “What happens to a compass when you hold a magnet next to it? Where does the needle point when the magnet is far away again?” It goes back to north.'});
NEXT.misc({id:'mg-middle',c:'mg-field',
  kid:'Lots of people think a magnet is strongest in the middle. But the pull is strongest near the poles, at the ends. That is where the field lines crowd together, and where most paperclips stick. Only a few stick in the middle.',
  parent:'Your child thinks a bar magnet is strongest in its middle, instead of near its poles.',
  talk:'Dip a magnet into a box of paperclips or pins and lift it out. Ask: “Where did most of them stick? Why do you think the ends are special?”'});
NEXT.misc({id:'mg-touch',c:'mg-field',
  kid:'Lots of people think a magnet only works when it touches something. But its magnetic field reaches through the air around it, so it can pull a nail across a gap. The pull just gets weaker as the gap gets bigger.',
  parent:'Your child thinks a magnet has to touch things to affect them, instead of acting across a gap through its magnetic field.',
  talk:'Slide a magnet slowly towards a paperclip on a table. Ask: “When does the paperclip start to move? Did the magnet need to touch it?”'});
NEXT.misc({id:'mg-sun',c:'mg-field',
  kid:'Lots of people think the Sun or the stars pull a compass needle north. But the Sun has nothing to do with it. The Earth itself acts like a giant magnet, and the needle lines up with the Earth’s magnetic field. A compass works at night and indoors too.',
  parent:'Your child thinks a compass points north because of the Sun or the stars, instead of the Earth’s own magnetic field.',
  talk:'Ask: “Does a compass still work at night, or inside a cupboard? If it does, what is making the needle turn?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var GAPS=[1,2,4,6];                    /* toy B: the four gaps between the two magnets, in cm (1 cm is 20 pixels) */
var ITEMS=[                            /* toy C: the six things on Zara’s tray: 3 stick, 3 do not */
  {n:'iron nail',s:1,w:'Iron is magnetic. The nail jumped up to the magnet before they even touched.'},
  {n:'steel paperclip',s:1,w:'Steel is mostly iron, so it is magnetic too. Up jumped the paperclip!'},
  {n:'steel spanner',s:1,w:'Zara’s other spanner is steel, so it is magnetic. The magnet grabbed it at once!'},
  {n:'copper wire',s:0,w:'Copper is a metal, but it is not magnetic. The magnet ignores it.'},
  {n:'aluminium foil',s:0,w:'Aluminium is a metal too, but it is not magnetic. The foil stays put.'},
  {n:'plastic spoon',s:0,w:'Plastic is not magnetic. The spoon does not move.'}];

/* tiny pictures for the prediction buttons: a compass above a bar magnet (red end = north pole, blue end = south pole) */
function pIcon(ang){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="72" width="38" height="20" rx="4" fill="#3f87c9"/><rect x="50" y="72" width="38" height="20" rx="4" fill="#e2574c"/>'
    +'<circle cx="50" cy="35" r="27" fill="#fff6dc" stroke="#c9972f" stroke-width="5"/>'
    +'<g transform="rotate('+ang+' 50 35)"><path d="M50 28 L76 35 L50 42Z" fill="#e2574c"/><path d="M50 28 L24 35 L50 42Z" fill="#ffffff" stroke="#8a95a0" stroke-width="2"/></g>'
    +'<circle cx="50" cy="35" r="3" fill="#6e4326"/></svg>';
}

NEXT.episode({
  id:'elec-magnet',title:'The Pointing Needle',world:'elec',room:'4.1',scene:'park',
  concepts:['mg-poles','mg-field'],
  words:['magnet','magnetic','pole','magnetic-field','compass'],

  /* 1. the story hook: picks up from the dancing compass at the end of the lamp chapter. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Click, click! Sami flipped the switch of Mr Gurgle’s night lamp: ON, OFF, ON, OFF. Each time, the needle of Khala Zara’s old compass jumped and wobbled, as if it were dancing to a drum.'},
    {who:'sami',face:'wow',say:'Khala, your compass is DANCING! But what IS a compass? It looks like a little clock with only one hand.'},
    {who:'gurgle',face:'happy',say:'Hroo. (Mr Gurgle turned round twice, then pointed his beak at the chai. That is not north, Mr Gurgle. That is breakfast.)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Stop flipping, Sami, before the poor needle gets dizzy! A compass shows which way north is. Carry it all round the park, and the needle always settles pointing the same way.'},
    {who:'noor',face:'smug',say:'I know that. I read it. But the page about HOW is under Biscuit, and Biscuit will not move. She has chosen that page as her bed.'},
    {who:'sami',face:'wow',say:'But how does a needle KNOW where north is? It has no eyes! It has no battery! Maybe a tiny bird lives inside and shouts “this way, this way!”'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'No bird. Let us find out with proper tools: a bar magnet, my tray of odd things, and a little cart on wheels. Rule one: magnets never go in mouths, and they stay away from phones, watches and cards.'},
    {who:'sami',face:'worry',say:'But what will the needle do when a big magnet comes close? Still point north? Or point AT it? And what is making it dance when there is no magnet near the lamp?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara lays a bar magnet flat on the table. Far away, the compass needle points north (up the page). Now she puts the compass right beside the middle of the magnet. What does the needle do?',
    c:'mg-field',truth:'along',
    opts:[
      {k:'north',label:'Keeps pointing north',icon:pIcon(-90),m:'mg-ignores'},
      {k:'at',label:'Points straight at the magnet',icon:pIcon(90),m:'mg-points-at'},
      {k:'along',label:'Lines up with the magnet',icon:pIcon(180)}
    ]
  },
  toyTip:'Press GO and watch the compass walk round the magnet. Then drag it yourself, turn the magnet round, take it away, and try the other two experiments.',

  /* 3. the toy: three experiments on Zara’s table, seen from above.
     A: a compass round a bar magnet. The magnet’s two poles each push or pull the needle, and the Earth pulls it north with a weaker, steady pull.
        The needle always lines up with the SUM of the two (a real compass does too), so it points nearly north far away and follows the magnet close up.
     B: a clamped magnet and a free magnet on a little cart. The four poles push and pull with a force that drops quickly with distance.
        The cart has sticky wheels, so a very weak pull cannot move it. Gaps of 1, 2, 4 and 6 cm: only at 6 cm does nothing happen.
     C: a magnet on a string over six things. The three iron and steel things jump up to it, and the other three do not. */
  toy:function(api){
    var st=api.state,PI=Math.PI;
    var W=520,TOP=52,BOT=304,CR=28;
    var INK='#17395c',CW='rgba(255,253,246,.95)',RED='#e2574c',BLU='#3f87c9';
    /* experiment A: the compass walk */
    var CX=260,CY=176,PA=28,HL=42,HT=15,QA=27000,B0=1,SOFT=196,KS=170,KD=11;
    var S0={x:34,y:80},RX=100,RY=70,PH0=-PI*.75,WT=5.8,WAPP=1.1,GHT=.3;
    /* experiment B: two magnets */
    var FX=40,FY=172,FL=100,FH=15,PB=14,PCM=20,KB=1.2e6,MU=14,FS=22,XW=500;
    /* experiment C: what sticks */
    var IX=150,IY=262,MY0=128,MY1=216,ML=74,MW=30,TC=3.1,PAV=25,IL=[32,26,35];   /* IL: half the length of the nail, paperclip and spanner: the three that hang from the magnet */
    function sgn(v){return v>0?1:(v<0?-1:0);}
    function wrapA(a){while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a;}
    function ease(u){u=clamp(u,0,1);return u*u*(3-2*u);}
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    ['happy','wow','think'].forEach(function(f){ART.charSprite('biscuit',f,'');ART.charSprite('sami',f,'');ART.charSprite('zara',f,'');});

    st.mode='A';st.clock=0;st.show=false;st.sawShow=false;st.sawAway=false;
    st.px=S0.x;st.py=S0.y;st.ang=-PI/2;st.av=0;st.tg=-PI/2;st.ratio=0;st.th=0;st.thT=0;st.away=false;st.walk=false;st.wt=0;st.gt=0;st.ghosts=[];st.drag=false;
    st.walks=0;st.magWalks=0;st.awayWalks=0;st.flips=0;st.dragRan=false;
    st.gi=2;st.cf=0;st.cxl=FX+FL+GAPS[1]*PCM;st.v=0;st.bp='idle';st.bt=0;st.rest=0;st.stuck=false;st.wall=false;st.moved=0;st.bout='';st.pulled=0;st.pushed=0;st.still=0;st.bF=0;
    st.ti=1;st.cm=0;st.cp='idle';st.ct=0;st.cfire=false;st.res=[0,0,0,0,0,0];st.nStick=0;st.nNo=0;

    function resetA(){st.walk=false;st.drag=false;st.ghosts=[];}
    function resetB(){st.cxl=FX+FL+GAPS[st.gi-1]*PCM;st.v=0;st.bp='idle';st.bt=0;st.rest=0;st.stuck=false;st.wall=false;st.moved=0;st.bout='';}
    function resetC(){st.cp='idle';st.ct=0;st.cfire=false;}
    function resetAll(){resetA();resetB();resetC();}
    function setMode(m){st.mode=m;resetAll();}
    api.cleanup=function(){resetAll();};

    /* ----- the physics of A ----- */
    function polesA(){var c=Math.cos(st.th),s=Math.sin(st.th);return [{x:CX+PA*c,y:CY+PA*s,q:1,b:st.th},{x:CX-PA*c,y:CY-PA*s,q:-1,b:st.th+PI}];}
    function bField(src,x,y){
      var bx=0,by=0,i,dx,dy,r2,r;
      for(i=0;i<src.length;i++){dx=x-src[i].x;dy=y-src[i].y;r2=dx*dx+dy*dy+SOFT;r=Math.sqrt(r2);bx+=src[i].q*QA*dx/(r2*r);by+=src[i].q*QA*dy/(r2*r);}
      return {x:bx,y:by};
    }
    function magField(x,y){return st.away?{x:0,y:0}:bField(polesA(),x,y);}
    function aim(){var f=magField(st.px,st.py);st.tg=Math.atan2(f.y-B0,f.x);st.ratio=Math.hypot(f.x,f.y)/B0;}
    aim();st.ang=st.tg;
    function walkPos(t){
      var P1={x:CX+RX*Math.cos(PH0),y:CY+RY*Math.sin(PH0)},u,ph;
      if(t<WAPP){u=ease(t/WAPP);return {x:S0.x+(P1.x-S0.x)*u,y:S0.y+(P1.y-S0.y)*u};}
      u=Math.min(1,(t-WAPP)/(WT-WAPP));ph=PH0+u*2*PI;
      return {x:CX+RX*Math.cos(ph),y:CY+RY*Math.sin(ph)};
    }
    function place(x,y){
      var px=clamp(x,CR+4,W-CR-4),py=clamp(y,TOP+CR,BOT-CR),dx,dy,ox,oy;
      if(!st.away){
        dx=px-CX;dy=py-CY;
        if(Math.abs(dx)<HL+CR&&Math.abs(dy)<HT+CR){
          ox=HL+CR-Math.abs(dx);oy=HT+CR-Math.abs(dy);
          if(ox<oy)px=CX+(dx<0?-1:1)*(HL+CR);else py=CY+(dy<0?-1:1)*(HT+CR);
        }
      }
      st.px=px;st.py=py;
    }
    function startWalk(){
      st.walk=true;st.wt=0;st.gt=GHT;st.ghosts=[];st.drag=false;
      st.px=S0.x;st.py=S0.y;SFX.swish();
    }
    function finishWalk(){
      var msg;
      st.walk=false;st.walks++;if(st.away){st.awayWalks++;}else{st.magWalks++;}
      st.ghosts.push({x:st.px,y:st.py,a:st.tg});
      if(st.away)msg='No magnet on the table, so the needle pointed north all the way round. It did not matter where the compass went.';
      else if(st.flips%2)msg='The magnet is turned round, so the needles curl the other way. Far away they still point north.';
      else msg='Far from the magnet the needle pointed (nearly) north. Close to it, the needle swung round and lined up with the magnet.';
      api.say(msg+(st.show?'':' Try “Show the magnetic field”!'),'zara');
      api.ran(info());
    }

    /* ----- the physics of B ----- */
    function polesB(){
      var ls=st.cf?1:-1;
      return [{x:FX+PB,y:FY,q:-1,b:PI},{x:FX+FL-PB,y:FY,q:1,b:0},{x:st.cxl+PB,y:FY,q:ls,b:PI},{x:st.cxl+FL-PB,y:FY,q:-ls,b:0}];
    }
    function forceB(xl){      /* positive pushes the cart to the right (away), negative pulls it to the left (towards the clamped magnet) */
      var ls=st.cf?1:-1,a=[[FX+PB,-1],[FX+FL-PB,1]],b=[[xl+PB,ls],[xl+FL-PB,-ls]],F=0,i,j,d;
      for(i=0;i<2;i++)for(j=0;j<2;j++){d=b[j][0]-a[i][0];F+=KB*a[i][1]*b[j][1]/(d*d);}
      return F;
    }
    function startB(){resetB();st.bp='run';SFX.pop();}
    function finishB(){
      var kind=st.stuck?'pull':(st.moved>3?'push':'still'),g=GAPS[st.gi-1],face=st.cf?'N and N':'N and S',msg;
      st.bp='done';st.bout=kind;
      if(kind==='pull'){st.pulled++;msg='Pulled together! The facing ends were '+face+', and the gap was '+g+' cm. Now turn the magnet round and try again.';}
      else if(kind==='push'){st.pushed++;msg='Pushed away! The facing ends were '+face+', and the gap was '+g+' cm. Turn the magnet round to see the difference.';}
      else{st.still++;msg='Nothing moved. At '+g+' cm the push or pull is too weak for this cart (its wheels are a bit sticky). Try a smaller gap!';}
      api.say(msg,'zara');
      api.ran(info());
    }

    /* ----- the physics of C ----- */
    function startC(){resetC();st.cp='run';SFX.swish();}
    function finishC(){
      var it=ITEMS[st.ti-1];
      st.cp='done';st.res[st.ti-1]=it.s?1:-1;if(it.s)st.nStick++;else st.nNo++;
      api.say(it.w,'zara');
      api.ran(info());
    }
    function myC(t){
      if(t<1)return MY0+(MY1-MY0)*ease(t);
      if(t<1.6)return MY1;
      if(t<2.6)return MY1+(MY0-MY1)*ease(t-1.6);
      return MY0;
    }

    function info(){
      var tried=0,i;for(i=0;i<6;i++)if(st.res[i])tried++;
      return {mode:st.mode,walks:st.walks,magWalks:st.magWalks,awayWalks:st.awayWalks,flips:st.flips,showed:st.sawShow,
        pulled:st.pulled,pushed:st.pushed,still:st.still,gap:GAPS[st.gi-1],kind:st.bout,
        stick:st.nStick,nostick:st.nNo,tried:tried,item:ITEMS[st.ti-1].n};
    }

    /* ----- the controls ----- */
    function go(){
      if(st.mode==='A')startWalk();else if(st.mode==='B')startB();else startC();
    }
    api.button('GO!',go,'go big');
    api.button('🔀 Next experiment',function(){setMode(st.mode==='A'?'B':(st.mode==='B'?'C':'A'));SFX.pop();});
    api.button('🔄 Turn the magnet round',function(){
      if(st.mode==='A'){st.thT+=PI;st.flips++;resetA();SFX.swish();}
      else if(st.mode==='B'){st.cf=1-st.cf;resetB();SFX.swish();}
      else{st.cm=1-st.cm;resetC();SFX.swish();}
    });
    api.stepper('Gap between magnets',1,4,2,function(v){st.gi=v;if(st.mode!=='B')setMode('B');resetB();SFX.pop();});
    api.stepper('Thing to test',1,6,1,function(v){st.ti=v;if(st.mode!=='C')setMode('C');resetC();SFX.pop();});
    api.toggle('👁 Show the magnetic field',function(on){st.show=on;if(on)st.sawShow=true;SFX.pop();});
    api.toggle('🚫 Take the magnet away',function(on){st.away=on;if(on)st.sawAway=true;if(st.mode!=='A')setMode('A');resetA();SFX.pop();});
    api.onPointer({
      down:function(x,y){if(st.mode!=='A'||y<TOP||y>BOT+6)return;st.walk=false;st.drag=true;st.ghosts=[];place(x,y);},
      move:function(x,y){if(st.drag)place(x,y);},
      up:function(){
        var was=st.drag;st.drag=false;aim();
        if(was&&st.mode==='A'&&!st.away&&st.ratio>=3&&!st.dragRan){
          st.dragRan=true;api.say('You put the compass close to the magnet, and the needle swung round to line up with it! Press GO to watch a whole walk.','zara');api.ran(info());
        }
      }
    });

    /* ----- time ----- */
    api.onTick(function(dt){
      var n,h,i,F,a,nv,p,d;
      st.clock+=dt;
      if(st.th!==st.thT){d=st.thT-st.th;h=dt*5.2;st.th=Math.abs(d)<=h?st.thT:st.th+sgn(d)*h;}
      if(st.mode==='A'){
        if(st.walk){
          st.wt+=dt;p=walkPos(Math.min(st.wt,WT));st.px=p.x;st.py=p.y;
        }
        aim();
        if(st.walk){
          st.gt+=dt;
          if(st.gt>=GHT&&st.wt<WT-.1){st.gt=0;st.ghosts.push({x:st.px,y:st.py,a:st.tg});}
        }
        d=wrapA(st.tg-st.ang);st.av+=(KS*d-KD*st.av)*dt;st.av=clamp(st.av,-25,25);st.ang=wrapA(st.ang+st.av*dt);
        if(st.walk&&st.wt>=WT)finishWalk();
      }else if(st.mode==='B'){
        st.bF=forceB(st.cxl);
        if(st.bp==='run'){
          st.bt+=dt;n=3;h=dt/n;
          for(i=0;i<n&&st.bp==='run';i++){
            F=forceB(st.cxl);
            if(st.v===0){if(Math.abs(F)>FS)st.v=(F-MU*sgn(F))*h;}
            else{a=F-MU*sgn(st.v);nv=st.v+a*h;st.v=(nv*st.v<0)?0:nv;}
            st.cxl+=st.v*h;
            if(st.cxl<=FX+FL){st.cxl=FX+FL;st.v=0;if(!st.stuck){st.stuck=true;SFX.thud();}}
            else if(st.cxl+FL>=XW){st.cxl=XW-FL;st.v=0;if(!st.wall){st.wall=true;SFX.pop();}}
            st.moved=Math.max(st.moved,Math.abs(st.cxl-(FX+FL+GAPS[st.gi-1]*PCM)));
          }
          st.bF=forceB(st.cxl);
          if(st.v===0&&(st.stuck||st.wall||Math.abs(st.bF)<=FS))st.rest+=dt;else st.rest=0;
          if(st.rest>=1||st.bt>12)finishB();
        }
      }else if(st.cp==='run'){
        st.ct+=dt;
        if(!st.cfire&&st.ct>=1){st.cfire=true;if(ITEMS[st.ti-1].s)SFX.sparkle();else SFX.almost();}
        if(st.ct>=TC){st.ct=TC;finishC();}
      }
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return w;
    }
    function table(){
      var i;
      ctx.fillStyle='#e6bd86';ctx.fillRect(0,0,W,340);
      ctx.strokeStyle='#d3a468';ctx.lineWidth=2;
      for(i=1;i<7;i++){ctx.beginPath();ctx.moveTo(0,i*52);ctx.lineTo(W,i*52);ctx.stroke();}
      ctx.strokeStyle='#a8723a';ctx.lineWidth=8;rr2(3,3,W-6,334,10);ctx.stroke();
    }
    /* a bar magnet drawn flat, from -hl to +hl and -ht to +ht: the right half is red (north pole), the left half is blue (south pole) */
    function bar(x,y,th,hl,ht){
      ctx.fillStyle='rgba(60,30,10,.22)';rr2(x-hl+3,y-ht+6,2*hl,2*ht,7);ctx.fill();
      ctx.save();ctx.translate(x,y);ctx.rotate(th);
      rr2(-hl,-ht,2*hl,2*ht,7);ctx.fillStyle=BLU;ctx.fill();
      ctx.fillStyle=RED;ctx.beginPath();ctx.moveTo(0,-ht);ctx.lineTo(hl-7,-ht);ctx.arcTo(hl,-ht,hl,-ht+7,7);ctx.lineTo(hl,ht-7);ctx.arcTo(hl,ht,hl-7,ht,7);ctx.lineTo(0,ht);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-hl+6,-ht+3,2*hl-12,4);
      ctx.restore();
    }
    function letters(x,y,th,off){
      var c=Math.cos(th)*off,s=Math.sin(th)*off;
      txt('N',x+c,y+s+7,20,'#ffffff','center');txt('S',x-c,y-s+7,20,'#ffffff','center');
    }
    function needle(x,y,a,L,al){
      var c=Math.cos(a),s=Math.sin(a),w=L*.3;
      ctx.globalAlpha=al;
      ctx.fillStyle=RED;ctx.beginPath();ctx.moveTo(x+c*L,y+s*L);ctx.lineTo(x-s*w,y+c*w);ctx.lineTo(x+s*w,y-c*w);ctx.closePath();ctx.fill();
      ctx.fillStyle='#f6f6f6';ctx.beginPath();ctx.moveTo(x-c*L,y-s*L);ctx.lineTo(x-s*w,y+c*w);ctx.lineTo(x+s*w,y-c*w);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#6b7480';ctx.lineWidth=1.5;ctx.stroke();
      ctx.globalAlpha=1;
    }
    function compass(x,y,a){
      circ(x+2,y+4,CR,'rgba(60,30,10,.22)');
      circ(x,y,CR,'#fff6dc','#c9972f',5);
      ctx.fillStyle='#6e4326';ctx.beginPath();ctx.moveTo(x-5,y-CR-9);ctx.lineTo(x+5,y-CR-9);ctx.lineTo(x,y-CR);ctx.closePath();ctx.fill();
      needle(x,y,a,21,1);
      circ(x,y,3.5,'#6e4326');
    }
    /* field lines: start next to every north pole and follow the push of all the poles until they reach a south pole or leave the table */
    function dirAt(src,x,y){var f=bField(src,x,y),m=Math.hypot(f.x,f.y);return m<.05?null:{x:f.x/m,y:f.y/m};}
    var DP=[0,40,-40,75,-75,110,-110,145,-145],DM=[0,40,-40,75,-75],DP2=[0,60,-60,110,-110],DM2=[0,60,-60];   /* where the lines start, in degrees away from the other pole of the same magnet */
    function lines(src,sparse){
      var i,k,j,a,p,u,mid,pts,dead,s,dir,list;
      ctx.lineCap='round';ctx.lineJoin='round';
      for(i=0;i<src.length;i++){
        dir=src[i].q>0?1:-1;list=dir>0?(sparse?DP2:DP):(sparse?DM2:DM);       /* north poles: follow the field forwards. South poles: follow it backwards */
        for(k=0;k<list.length;k++){
          a=src[i].b+list[k]*PI/180;
          p={x:src[i].x+Math.cos(a)*9,y:src[i].y+Math.sin(a)*9};pts=[p];
          for(j=0;j<130;j++){
            u=dirAt(src,p.x,p.y);if(!u)break;
            mid={x:p.x+dir*u.x*3.5,y:p.y+dir*u.y*3.5};u=dirAt(src,mid.x,mid.y);if(!u)break;
            p={x:p.x+dir*u.x*7,y:p.y+dir*u.y*7};pts.push(p);
            if(p.x<6||p.x>W-6||p.y<TOP-6||p.y>BOT+6)break;
            dead=false;for(s=0;s<src.length;s++)if(src[s].q*dir<0&&Math.hypot(p.x-src[s].x,p.y-src[s].y)<10){dead=true;break;}
            if(dead)break;
          }
          if(pts.length<4)continue;
          ctx.strokeStyle='rgba(47,111,184,.8)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
          for(j=1;j<pts.length;j++)ctx.lineTo(pts[j].x,pts[j].y);
          ctx.stroke();
          if(pts.length>8){
            j=Math.floor(pts.length*.5);
            if(dir>0)arrow(pts[j-2].x,pts[j-2].y,pts[j+2].x,pts[j+2].y,'#2f6fb8',3.5);
            else arrow(pts[j+2].x,pts[j+2].y,pts[j-2].x,pts[j-2].y,'#2f6fb8',3.5);
          }
        }
      }
    }

    /* ---------- experiment A: the compass walk ---------- */
    function drawA(){
      var i,g,s,txtL,r=st.ratio,stat;
      table();
      if(st.show&&!st.away)lines(polesA());
      for(i=0;i<st.ghosts.length;i++){g=st.ghosts[i];needle(g.x,g.y,g.a,16,.55);}
      if(st.away){
        ctx.strokeStyle='rgba(120,80,40,.5)';ctx.lineWidth=3;ctx.setLineDash([8,6]);rr2(CX-HL,CY-HT,2*HL,2*HT,7);ctx.stroke();ctx.setLineDash([]);
        txt('no magnet',CX,CY+6,17,'#7a4a12','center');
      }else{
        bar(CX,CY,st.th,HL,HT);letters(CX,CY,st.th,21);
      }
      compass(st.px,st.py,st.ang);
      /* north is up the page */
      arrow(494,104,494,72,INK,4);txt('N',494,66,20,INK,'center');
      s=spr('biscuit',st.walk?'wow':'happy');if(s)ctx.drawImage(s,466,282,46,46);
      chip('Compass walk',6,30,'left',CW,INK,20);
      if(st.show&&!st.away)stat='Lines close together = strong';
      else if(st.walk)stat='The compass is walking';
      else if(st.away)stat='Needles all point the same way';
      else stat='Drag the compass, or press GO!';
      chip(stat,514,30,'right',CW,INK,17);
      if(st.away)txtL='No magnet: needle points north';
      else if(r<.3)txtL='Far from the magnet: nearly north';
      else if(r<1)txtL='Magnet’s pull here: weak';
      else if(r<5)txtL='Magnet’s pull here: medium';
      else txtL='Magnet’s pull here: strong';
      chip(txtL,6,330,'left',CW,INK,17);
    }

    /* ---------- experiment B: two magnets ---------- */
    function drawB(){
      var xl=st.cxl,gap=xl-(FX+FL),ls=st.cf?1:-1,F=st.bF,len,mid,lab,s,word,pol,stat,gcm,fx;
      table();
      ctx.strokeStyle='#b98650';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(22,FY+FH+24);ctx.lineTo(XW+6,FY+FH+24);ctx.stroke();
      rr2(XW+2,FY-FH-10,16,2*FH+38,5);ctx.fillStyle='#8a5530';ctx.fill();
      if(st.show)lines(polesB(),true);
      /* the clamped magnet */
      rr2(FX-8,FY+FH-2,FL+16,16,5);ctx.fillStyle='#6b7480';ctx.fill();
      bar(FX+FL/2,FY,0,FL/2,FH);letters(FX+FL/2,FY,0,26);
      /* the cart and its magnet */
      rr2(xl-4,FY+FH-2,FL+8,12,5);ctx.fillStyle='#a8683a';ctx.fill();
      circ(xl+20,FY+FH+17,7,'#3a2418');circ(xl+FL-20,FY+FH+17,7,'#3a2418');
      bar(xl+FL/2,FY,st.cf?PI:0,FL/2,FH);letters(xl+FL/2,FY,st.cf?PI:0,26);
      /* the gap */
      gcm=gap/PCM;mid=FX+FL+gap/2;
      if(gap>4){arrow(mid,FY-FH-12,FX+FL+2,FY-FH-12,INK,3);arrow(mid,FY-FH-12,xl-2,FY-FH-12,INK,3);}
      chip(gap<1?'Touching!':'Gap: '+(Math.abs(gcm-Math.round(gcm))<.05?Math.round(gcm):gcm.toFixed(1))+' cm',clamp(mid,90,430),FY-FH-26,'center',CW,INK,17);
      /* the idea: how big the push or pull on the cart is */
      if(st.show){
        len=clamp(Math.abs(F)*.16,8,82);fx=xl+FL/2;
        if(F<0){arrow(fx,FY+FH+46,fx-len,FY+FH+46,'#e2574c',6);}else{arrow(fx,FY+FH+46,fx+len,FY+FH+46,'#e2574c',6);}
        word=Math.abs(F)<FS?'tiny':(Math.abs(F)<80?'weak':(Math.abs(F)<200?'medium':'strong'));
        lab=word+(F<0?' pull':' push');
        chip(lab,clamp(fx,80,380),FY+FH+82,'center','rgba(255,236,196,.95)','#7a3a10',20);
      }
      s=spr('sami',st.bp==='run'?'wow':'happy');if(s)ctx.drawImage(s,452,236,42,70);
      chip('Two magnets',6,30,'left',CW,INK,20);
      if(st.bp==='idle')stat='Press GO to let the cart go';
      else if(st.bp==='run')stat=st.stuck?'Stuck together!':(st.v!==0?(F<0?'Pulled towards it':'Pushed away'):'Is it moving?');
      else stat=st.bout==='pull'?'Pulled together!':(st.bout==='push'?'Pushed away!':'It did not move');
      chip(stat,514,30,'right',st.bp==='done'&&st.bout==='still'?'#fff0c2':CW,st.bp==='done'&&st.bout==='still'?'#7a4a12':INK,17);
      pol=st.cf?'N and N':'N and S';
      chip('Facing ends: '+pol,6,330,'left',CW,INK,17);
    }

    /* ---------- experiment C: what sticks ---------- */
    function drawItem(k,x,y,rot){
      var i;
      ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);x=0;y=0;
      ctx.lineCap='round';
      if(k===0){
        ctx.strokeStyle='#8d99a5';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x-26,y);ctx.lineTo(x+22,y);ctx.stroke();
        ctx.fillStyle='#8d99a5';rr2(x-32,y-9,8,18,3);ctx.fill();
        ctx.beginPath();ctx.moveTo(x+20,y-3);ctx.lineTo(x+32,y);ctx.lineTo(x+20,y+3);ctx.closePath();ctx.fill();
      }else if(k===1){
        ctx.strokeStyle='#9aa5b1';ctx.lineWidth=3.5;rr2(x-26,y-11,44,22,11);ctx.stroke();rr2(x-14,y-5,40,12,6);ctx.stroke();
      }else if(k===2){
        ctx.fillStyle='#7d8a96';rr2(x-34,y-6,50,12,6);ctx.fill();circ(x+20,y,14,'#7d8a96');
        ctx.fillStyle='#e6bd86';ctx.fillRect(x+22,y-5,14,10);
      }else if(k===3){
        ctx.strokeStyle='#c8702a';ctx.lineWidth=4;
        for(i=0;i<5;i++){ctx.beginPath();ctx.ellipse(x-24+i*12,y,6,12,0,0,7);ctx.stroke();}
      }else if(k===4){
        circ(x,y,16,'#dfe4e8','#aeb6be',2);
        ctx.strokeStyle='#aeb6be';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-9,y-6);ctx.lineTo(x+2,y+2);ctx.lineTo(x-4,y+10);ctx.moveTo(x+4,y-10);ctx.lineTo(x+10,y);ctx.stroke();
      }else{
        ctx.fillStyle=BLU;ctx.beginPath();ctx.ellipse(x-18,y,13,10,0,0,7);ctx.fill();rr2(x-6,y-3,38,6,3);ctx.fill();
      }
      ctx.restore();
    }
    function drawC(){
      var t=st.ct,my=myC(t),it=ITEMS[st.ti-1],il=IL[st.ti-1]||0,iy=IY,rot=0,glued=false,i,y0,top=my-ML,s,u,res,name;
      table();
      if(it.s&&st.cp!=='idle'){
        if(t>=1.25)glued=true;
        if(glued){iy=my+il;rot=PI/2;}
        else if(t>=1){u=(t-1)/.25;iy=IY+(MY1+il-IY)*u*u;rot=PI/2*ease(u);}
      }
      if(st.show){
        lines([{x:IX,y:top+PAV,q:st.cm?1:-1,b:-PI/2},{x:IX,y:my-PAV,q:st.cm?-1:1,b:PI/2}]);
      }
      /* the tray, with the thing on it */
      rr2(IX-62,IY+12,124,14,6);ctx.fillStyle='#8a5530';ctx.fill();
      if(!glued)drawItem(st.ti-1,IX,iy,rot);
      /* the magnet on its string */
      line2(IX,46,IX,top,'#6e4326',3);circ(IX,46,5,'#6e4326');
      ctx.fillStyle='rgba(60,30,10,.22)';rr2(IX-MW/2+3,top+4,MW,ML,7);ctx.fill();
      rr2(IX-MW/2,top,MW,ML,7);ctx.fillStyle=st.cm?BLU:RED;ctx.fill();
      ctx.fillStyle=st.cm?RED:BLU;ctx.beginPath();ctx.moveTo(IX-MW/2,top+ML/2);ctx.lineTo(IX-MW/2,top+7);ctx.arcTo(IX-MW/2,top,IX-MW/2+7,top,7);ctx.lineTo(IX+MW/2-7,top);ctx.arcTo(IX+MW/2,top,IX+MW/2,top+7,7);ctx.lineTo(IX+MW/2,top+ML/2);ctx.closePath();ctx.fill();
      txt(st.cm?'N':'S',IX,top+27,20,'#ffffff','center');txt(st.cm?'S':'N',IX,top+ML-12,20,'#ffffff','center');
      if(glued)drawItem(st.ti-1,IX,iy,rot);
      /* the list of things */
      panel(290,56,224,222,CW,'#cfae86');
      txt('Zara’s tray',302,80,17,'#7a4a12','left');
      for(i=0;i<6;i++){
        y0=106+i*29;
        if(i===st.ti-1){rr2(296,y0-19,212,26,8);ctx.fillStyle='rgba(255,226,160,.85)';ctx.fill();}
        name=ITEMS[i].n;res=st.res[i];
        txt(name,304,y0,17,INK,'left');
        txt(res>0?'✓':(res<0?'✗':'·'),498,y0,20,res>0?'#2e8b2e':(res<0?'#b04a2f':'#9aa7b5'),'right');
      }
      s=spr('zara','happy');if(s)ctx.drawImage(s,10,238,42,70);
      chip('What sticks?',6,30,'left',CW,INK,20);
      if(st.cp==='idle')u='Press GO to try the '+it.n.split(' ')[1];
      else if(t<1)u='The magnet comes down';
      else u=it.s?'It sticks!':'It does not stick';
      chip(u,514,30,'right',CW,st.cp!=='idle'&&t>=1?(it.s?'#2e6b2e':'#b04a2f'):INK,17);
      chip('Magnet end down: '+(st.cm?'S':'N'),6,330,'left',CW,INK,17);
    }

    api.onDraw(function(){
      if(st.mode==='A')drawA();else if(st.mode==='B')drawB();else drawC();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='along'?'You guessed the needle <b>lines up with the magnet</b>. Right!':(p==='north'?'You guessed it <b>keeps pointing north</b>. Not this time!':'You guessed it <b>points at the magnet</b>. Close, but not this time!');
      var tail=(L.mode==='A'&&L.magWalks)?' You saw it on your walk: the needle swung round and lay along the magnet.':' In the toy, beside the magnet the needle swung round and lay along it.';
      return head+tail+' Far away, it pointed nearly north.';}},
    {who:'zara',face:'cheer',say:'The needle of a {{compass}} is a tiny {{magnet}} on a pin. A magnet pulls iron and steel, and pulls or pushes other magnets, without touching them. That push or pull is a {{force}}. So a big magnet can turn a small one!'},
    {who:'zara',face:'think',say:'Every magnet has two {{pole|poles}}, one at each end: north (N, red) and south (S, blue). Unlike poles (N and S) {{attract}}. Like poles (N and N) {{repel}}. In the toy at 2 cm, N and S pulled the cart in. N and N pushed it away.'},
    {who:'noor',face:'smug',say:'Only some things are {{magnetic}}: iron and steel, and also two other metals, nickel and cobalt. In Zara’s tray the magnet grabbed the nail, the paperclip and the spanner. It ignored the copper wire, the foil and the plastic spoon.'},
    {who:'biscuit',face:'smug',say:'Mrrow. (Biscuit’s fish magnet sticks to the fridge. It does not stick to a real fish. She is very disappointed.)'},
    {who:'zara',face:'cheer',say:'The space around a magnet where it can push or pull is its {{magnetic-field|magnetic field}}. The field lines (switch them on!) leave the north pole and enter the south pole. They crowd together near the poles, where the pull is strongest.'},
    {who:'zara',face:'think',say:'A needle is a magnet too. Its red end is pulled towards a blue end and pushed away from a red end. So it lines up with the {{magnetic-field|magnetic field}} it sits in. Near the bar magnet, that field is much stronger than the Earth’s.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Far from the bar magnet, the Earth’s field wins. Take the magnet away and the needle points north anywhere in the park. The whole Earth acts like a giant magnet with its own field. Sailors used this long ago to cross the sea.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the needle point NORTH, and not east or west?',a:'The Earth acts like a giant magnet, with a {{magnetic-field|magnetic field}} all around it. The needle is a tiny magnet, so it lines up with that field. One odd fact: near the Earth’s North Pole, the giant magnet has a magnetic <b>south</b> pole. The needle’s north end is pulled towards it, because unlike poles attract.'},
    {q:'Why does a magnet pick up a nail but not a copper wire?',a:'Iron and steel are made of tiny parts that act like tiny magnets. When a {{magnet}} comes near, they all line up the same way. Then the nail becomes a magnet for a while, and the two pull together. Copper, aluminium, wood and plastic cannot do this, so the magnet ignores them, even though copper and aluminium are metals.'},
    {q:'How can a magnet pull a nail without touching it?',a:'A magnet is surrounded by its {{magnetic-field|magnetic field}}. Anything {{magnetic}} that comes inside the field feels a pull, even across a gap of air. The field gets weaker with distance. In the toy, at 6 cm the push or pull was too weak to move the cart with its sticky wheels. At 2 cm it moved.'},
    {q:'If I cut a magnet in half, do I get a lone north pole and a lone south pole?',a:'No! You get two smaller magnets, and each one has its own north {{pole}} and its own south pole. Cut again and the same thing happens. Nobody has ever found a magnet with only one pole.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'mg-poles',uses:['pole'],q:'The two ends of a magnet, where its pull is strongest, are called its ___.',
      bank:['poles','needles','fields'],a:'poles',
      why:'The ends of a magnet are its poles: a north pole (N) and a south pole (S). The pull is strongest near them. A needle is the pointer of a compass, and a field is the space around a magnet.'},
    {c:'mg-poles',uses:['pole','repel'],q:'Sami holds two bar magnets. He pushes the north (red) end of one towards the north (red) end of the other. What do they do?',
      opts:[{t:'They pull together and stick fast',m:'mg-all-attract'},'They push each other away',{t:'Nothing happens until they touch',m:'mg-touch'}],a:1,
      why:'Like poles push each other apart. A north pole and a south pole pull together. And the push or pull works across a gap, before the magnets touch.'},
    {type:'teach',c:'mg-field',uses:['compass','magnetic-field'],q:'(Biscuit asks: “Mrrow? Nobody put a magnet near the compass. So why does its needle still point north?”) What do you teach her?',
      opts:[{t:'The Sun is in the north and pulls it',m:'mg-sun'},{t:'One end of the needle is heavier'},'The Earth acts like a giant magnet'],a:2,
      why:'The Earth acts like a giant magnet with its own magnetic field. A compass needle is a tiny magnet, so it lines up with that field and points north. The Sun has nothing to do with it, and a compass works at night too.'},
    {type:'order',c:'mg-field',uses:['compass','magnetic-field'],q:'Put these in order: what happens when Zara brings a bar magnet close to the compass?',
      items:['The magnet is far away, and the needle points north','Zara brings the bar magnet close','Near the magnet, its field is stronger than the Earth’s','The needle swings round and lines up with the magnet'],
      why:'Far away, only the Earth’s field matters, so the needle points north. Close to the magnet, the magnet’s own field is much stronger, so the needle swings round and lines up with it.'},
    {c:'mg-field',uses:['magnet','magnetic-field'],q:'Zara holds a magnet a little way above a steel nail. The nail jumps up and sticks to it. What does this show?',
      opts:['A magnet works across a gap of air',{t:'A magnet only works on things it touches',m:'mg-touch'},{t:'The magnet blows air onto the nail'}],a:0,
      why:'A magnet has a magnetic field around it, and the field reaches through the air. Anything magnetic that enters it feels a pull, even before touching. The pull gets weaker the further away the nail is.'},
    {type:'num',c:'mg-poles',uses:['magnetic'],q:'On Zara’s tray: an iron nail, a steel paperclip, a steel spanner, a copper wire, aluminium foil and a plastic spoon. How many will stick to a magnet?',
      a:3,unit:'things',min:0,max:6,step:1,wrong:{'5':'mg-all-metals'},
      why:'Only iron and steel are magnetic here: the nail, the paperclip and the spanner make 3. Copper and aluminium are metals, but they are not magnetic, and plastic is not either. (An answer of 5 counts every metal.)'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {c:'mg-poles',q:'Which of these pairs of magnet poles will push each other apart?',opts:['Two south poles','One north, one south',{t:'None: all pairs pull',m:'mg-all-attract'}],a:0,why:'Like poles repel, so two south poles push apart. A north and a south pull together.'},
    {c:'mg-poles',q:'A magnet does not pull a shiny rod at all. What could the rod be made of?',opts:[{t:'It cannot be any metal at all',m:'mg-all-metals'},'It could be made of iron','It could be made of copper'],a:2,why:'Copper is a metal but it is not magnetic. Iron is magnetic, so a magnet would pull an iron rod.'},
    {c:'mg-field',q:'Aisha slides a steel pin further and further away from a magnet. What happens to the magnet’s pull on it?',opts:['It stays just as strong','It gets weaker and weaker',{t:'It is nothing unless they touch',m:'mg-touch'}],a:1,why:'The magnetic field reaches through the air, but it gets weaker with distance.'},
    {c:'mg-field',q:'A compass sits just past the south (blue) end of a strong bar magnet, in line with it. Where does the needle’s red end point?',opts:['Towards the blue end of the magnet','Away from the blue end of the magnet',{t:'Still north, as a compass always does',m:'mg-ignores'}],a:0,why:'The needle’s red end is a north pole. Unlike poles attract, so it is pulled towards the blue south end.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'mg-poles',uses:['magnetic'],q:'Noor sweeps the workshop floor. Which of these can she pick up with a magnet?',
      opts:['A heap of steel screws',{t:'A pile of copper pipe pieces',m:'mg-all-metals'},{t:'A bag of wooden beads'}],a:0,
      why:'Steel is mostly iron, so it is magnetic and a magnet picks up the screws. Copper is a metal, but it is not magnetic, and wood is not magnetic either.'},
    {c:'mg-field',uses:['pole'],q:'Sami dips a long bar magnet into a box of tiny steel pins, then lifts it out. Where do most of the pins stick?',
      opts:[{t:'In the middle, where the pull is strongest',m:'mg-middle'},'Near the two ends, the poles',{t:'Evenly all the way along it'}],a:1,
      why:'The pull of a magnet is strongest near its poles, at the ends. That is where the field lines crowd together. Only a few pins stick in the middle.'},
    {type:'fill',c:'mg-field',uses:['compass','magnet'],q:'The needle of a compass is a tiny ___ that can spin freely on a pin.',
      bank:['magnet','mirror','spring'],a:'magnet',
      why:'A compass needle is a tiny magnet. It lines up with the magnetic field around it, which is why it can show us where north is.'},
    {c:'mg-field',uses:['compass','magnetic-field'],q:'A compass lies on a table and points north. Biscuit knocks a strong bar magnet down right beside it, level with the middle of the magnet. What does the needle do?',
      opts:[{t:'It keeps pointing north, whatever is near',m:'mg-ignores'},{t:'It turns to point straight at the middle of the magnet',m:'mg-points-at'},'It swings round and lines up with the magnet'],a:2,
      why:'Close to the magnet, the magnet’s field is much stronger than the Earth’s, so the needle lines up with it. When the magnet moves away, the needle swings back to north.'}
  ],

  gadget:{id:'compass',name:'Brass Compass',line:'Back home, Khala Zara hangs the old brass compass on the wall by the door. “It knows where north is, if no magnet is near,” she says. “Which is more than Sami knows. Sami thinks north is wherever the biryani is.”'},

  /* the cliffhanger: leads into chapter 4 (the wire that pulled) */
  next:{
    beats:[
      {who:'narrator',scene:'playground',say:'At the playground, the lamp was OFF. The needle pointed north. The kids carried the compass past the swings and the slide, with the lamp wire trailing behind it like a long tail. Biscuit chased the tail. North, north, north!'},
      {who:'sami',face:'wow',say:'It never changes its mind! Now watch. Lamp ON!'},
      {who:'narrator',say:'Click! The needle swung away from north and wobbled. Click! OFF, and it swung straight back. ON: away. OFF: back. Mr Gurgle’s head went left and right, left and right.'},
      {who:'noor',face:'think',say:'There is no magnet in that wire. It is only copper and electricity!'}
    ],
    teaser:'Coming next: a wire with a secret…'
  }
});
})();
