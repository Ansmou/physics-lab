/* Physics Lab: World 4 chapter 1, "The Crackling Cat" (static charge, electrons, attract and repel).
   Serial: "The Case of the Dancing Compass". World 4 "Sparks & Magnets", room 4.2.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'charge',w:'charge',say:'CHARJ',room:'4.2',mean:'A tiny bit of electricity that things can carry. There are two kinds: positive (+) and negative (−).',ex:'After Sami rubbed the balloon on Biscuit, the balloon had a negative charge.',root:'From an old French word, "charger", which means to load something up. A charged thing is loaded with extra electricity.',ur:'برقی بار',formal:'Electric charge comes in two kinds, positive and negative. An object with equal amounts of both has no overall charge. Charge is never made or destroyed: it only moves from one place to another. Charge is measured in coulombs (C).'});
PL.word({id:'static',w:'static',say:'STAT-ik',room:'4.2',mean:'Staying still. Static electricity is charge that stays on an object, instead of flowing along a wire.',ex:'The static on the balloon pulled it against the wall, with no tape.',root:'From the Greek "statikos", which means "causing to stand". Think of a statue, which stands still.',ur:'ساکن برقی بار',formal:'Static electricity is electric charge that builds up on an insulator and stays there. It can be made by rubbing two different materials together. The charge is lost when it leaks away, or when it jumps across a gap as a spark.'});
PL.word({id:'electron',w:'electron',say:'ee-LEK-tron',room:'4.2',mean:'A tiny piece of an atom that carries a negative charge. Electrons can hop from one thing to another.',ex:'Rubbing moved electrons from Biscuit’s fur onto the balloon.',root:'From the Greek "elektron", which means amber. The old Greeks found that a rubbed piece of amber picked up tiny bits of fluff.',ur:'الیکٹران',formal:'An electron is a very small particle with a negative charge. Electrons orbit the middle of an atom, and they can be rubbed off one material and onto another. The material that gains electrons becomes negative. The material that loses them becomes positive. The positive charges stay in the middle of the atoms and do not move.'});
PL.word({id:'attract',w:'attract',say:'uh-TRAKT',room:'4.2',mean:'To pull something closer. Charges of opposite kinds attract each other.',ex:'The negative balloon and the positive fur attract each other.',root:'From the Latin "attrahere": "ad" means towards and "trahere" means to pull.',ur:'کھینچنا',formal:'Objects with opposite charges, one positive and one negative, attract each other: they pull together. A charged object also attracts small objects that have no overall charge, such as bits of paper.'});
PL.word({id:'repel',w:'repel',say:'ree-PEL',room:'4.2',mean:'To push something away. Charges of the same kind repel each other.',ex:'Two balloons with the same charge repel each other, so they swing apart.',root:'From the Latin "repellere": "re" means back and "pellere" means to push.',ur:'دور دھکیلنا',formal:'Objects with the same kind of charge, both positive or both negative, repel each other: they push apart. Like charges repel, and unlike charges attract.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'es-charge',name:'Static charge: rubbing moves electrons',world:'elec',room:'4.2',
  sum:'Things carry tiny charges, positive and negative. Rubbing two different things together moves electrons (negative) from one to the other. The one that gains them becomes negative and the one that loses them becomes positive. Charge is never made or destroyed, only moved. An insulator keeps its charge, which is called static. A spark is charge jumping back across a small gap.',
  dinner:'Sami rubs a balloon on his hair and it stays on the wall. Where did the balloon’s charge come from? And why does his hair stand up? (Electrons moved from his hair to the balloon. All the hairs are now positive, so they push each other apart.)',
  home:'Blow up a balloon. Rub it on dry hair or a woolly jumper for ten seconds, then hold it against a wall. Hold it above tiny bits of paper, never near anyone’s eyes. Try again on a damp day. Does it work as well?'});
NEXT.concept({id:'es-force',name:'Attract and repel',world:'elec',room:'4.2',
  sum:'Charges of the same kind repel (push apart). Charges of different kinds attract (pull together). A charged object also pulls on small things that have no overall charge, such as bits of paper. More charge gives a stronger push or pull.',
  dinner:'Two balloons rubbed in the same way hang side by side on threads. Do they swing together or apart? Why? And why does a rubbed balloon still pick up paper? (Apart: same charges repel. The paper’s own charges shift a little, so the near side is pulled.)',
  home:'Rub two balloons on your hair and hang them side by side on threads. Watch them swing apart. Then bring a bare hand slowly near one of them and see what it does.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'es-made',c:'es-charge',
  kid:'Lots of people think rubbing makes brand-new charge, or that a spark uses charge up. But charge is never made from nothing and never destroyed. Rubbing only moves electrons, and a spark only moves them back.',
  parent:'Your child thinks charge is created by rubbing, or destroyed by a spark, instead of being moved from one place to another.',
  talk:'Ask: “When a balloon gets 6 extra electrons, where did they come from?” (From the thing it was rubbed on, which lost 6.) Then add up the plus and minus charges: the total is still zero.'});
NEXT.misc({id:'es-plus-moves',c:'es-charge',
  kid:'Lots of people think positive charges slide from one thing to the other. But positive charges stay put, in the middle of each atom. Only the tiny electrons hop across. The thing that loses electrons is left positive.',
  parent:'Your child thinks positive charges travel when things are rubbed, instead of electrons (negative charges) moving.',
  talk:'Ask: “When a balloon turns negative, what moved?” (Electrons.) Then ask: “So why is the fur now positive?” (It lost electrons.)'});
NEXT.misc({id:'es-only-magnets',c:'es-force',
  kid:'Lots of people think only magnets can pull things without touching them. But a charged balloon pulls paper too, and a balloon is not a magnet at all. Charges can push and pull all on their own. (Magnets come later in this adventure.)',
  parent:'Your child thinks only magnets can push or pull without touching, so charged things would do nothing.',
  talk:'Ask: “Is a balloon a magnet? Then why does it lift paper?” Rub a balloon on hair and try it together over tiny bits of paper.'});
NEXT.misc({id:'es-mixup',c:'es-force',
  kid:'Lots of people swap them over, and think the SAME kinds of charge pull together. But the same kinds push each other apart. It is the OPPOSITE kinds, one plus and one minus, that pull together.',
  parent:'Your child mixes up which charges attract and which repel, and thinks like charges attract.',
  talk:'Ask: “Two balloons both rubbed on hair: do they come together or swing apart?” Then try it, and say the rule out loud: same kinds push, different kinds pull.'});
NEXT.misc({id:'es-spark-fire',c:'es-charge',
  kid:'Lots of people think a spark is a tiny fire. But a static spark is not burning anything. It is charge jumping across a small gap. It makes a little light, a crackle and a tiny bit of heat.',
  parent:'Your child thinks a static spark is a tiny flame, instead of charge jumping across a gap.',
  talk:'Ask: “Is the crackle in Biscuit’s fur burning her?” (No.) Then ask what is jumping across the gap. (Electrons.)'});
NEXT.misc({id:'es-metal-best',c:'es-charge',
  kid:'Lots of people think metal holds on to charge best because it is strong. But metal is a conductor, so charge runs through it easily, and away through your hand. An insulator, like plastic or rubber, is the one that keeps its charge.',
  parent:'Your child thinks metals keep static charge best, instead of insulators.',
  talk:'Ask: “Why can a balloon stay stuck on a wall for hours, but a metal spoon never would?” (Rubber keeps its charge. Metal lets charge run away.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var EPR=2;       /* electrons moved by each rub (real balloons move billions) */
var NB=8;        /* bits of paper on the table */
var LPR=2;       /* bits of paper lifted for each rub, up to all 8 */
var SWD=6;       /* degrees the hanging balloon swings for each rub */
var SPK=3;       /* rubs needed before the balloon makes a spark with Biscuit */
function lifts(s){return Math.min(NB,LPR*s);}

/* tiny pictures for the prediction buttons: a balloon above a table with paper bits */
function bIcon(inner){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+inner+'</svg>';}
var BAL='<ellipse cx="50" cy="24" rx="17" ry="21" fill="#e2574c"/><path d="M50 45 L46 52 L54 52Z" fill="#c9443a"/><path d="M50 52 Q46 60 50 66" stroke="#6b4a2a" stroke-width="2" fill="none"/><ellipse cx="43" cy="16" rx="4" ry="7" fill="#fff" opacity=".5"/><rect x="8" y="88" width="84" height="7" rx="3" fill="#a8683a"/>';
function bit(x,y){return '<rect x="'+x+'" y="'+y+'" width="10" height="7" rx="2" fill="#fffdf6" stroke="#cfae86" stroke-width="1.5"/>';}
function ar(x1,y1,x2,y2){
  var a=Math.atan2(y2-y1,x2-x1),h=7;
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="#f29a4a" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M'+x2+' '+y2+' L'+(x2-h*Math.cos(a-.5)).toFixed(1)+' '+(y2-h*Math.sin(a-.5)).toFixed(1)+' L'+(x2-h*Math.cos(a+.5)).toFixed(1)+' '+(y2-h*Math.sin(a+.5)).toFixed(1)+'Z" fill="#f29a4a"/>';
}
var ICON_JUMP=bIcon(BAL+bit(24,81)+bit(66,81)+bit(34,62)+bit(56,58)+ar(39,78,39,70)+ar(61,76,61,66));
var ICON_STAY=bIcon(BAL+bit(18,81)+bit(34,81)+bit(50,81)+bit(66,81));
var ICON_FLY=bIcon(BAL+bit(10,56)+bit(80,56)+bit(18,81)+bit(72,81)+ar(26,64,14,76)+ar(76,64,88,76));

NEXT.episode({
  id:'elec-static',title:'The Crackling Cat',world:'elec',room:'4.2',
  concepts:['es-charge','es-force'],
  words:['charge','static','electron','attract','repel'],

  /* 1. the story hook: picks up from the crackling cat and the standing feathers. A problem, not a lesson */
  hook:[
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Hmm! Nobody lit a fire this time, and nobody plugged in anything. So who is making sparks? Noor, stroke Biscuit’s back slowly. Sami, watch her fur in the dusk.'},
    {who:'narrator',say:'Noor stroked Biscuit. CRACKLE! Tiny sparks winked in her fur, and the fur stood straight up. On the water tank, Mr Gurgle looked like a grey feather duster. “Hroo,” he said.'},
    {who:'biscuit',face:'worry',say:'Mrrow. (This means: “Stop it. I am a cat, not a firework.”)'},
    {who:'noor',face:'smug',say:'I know this one! It is called static electricity. I read it in a book. Well, on a cereal box. But it was a very long cereal box.'},
    {who:'sami',face:'wow',say:'But what IS static? Once I rubbed a balloon on my hair and it stuck to the wall. Then my hair stood up too! I thought it was magic!'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Not magic. Magic is just science that has not finished its chai. Sami, fetch a balloon. Noor, cut some paper into tiny bits. Biscuit, hold still for one fish treat.'},
    {who:'narrator',say:'Biscuit sniffed the fish treat. Then she sniffed Sami. “Mrrow,” she said. (This means: “Two fish treats, or no deal.”) Biscuit got two.'},
    {who:'sami',face:'think',say:'If I rub the balloon on Biscuit, and hold it above the paper bits, what will the bits do? And what will two balloons do to each other?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami rubs a balloon on Biscuit’s fur a few times. Then he holds the balloon just above 8 tiny bits of paper on a table. What will the paper bits do?',
    c:'es-force',truth:'jump',
    opts:[
      {k:'jump',label:'Jump up to the balloon',icon:ICON_JUMP},
      {k:'stay',label:'Stay on the table',icon:ICON_STAY,m:'es-only-magnets'},
      {k:'fly',label:'Fly away from it',icon:ICON_FLY}
    ]
  },
  toyTip:'Choose the number of rubs and the test (1 is paper bits, 2 is a second balloon, 3 is Biscuit), press RUB, then switch on “Show the charges”.',

  /* 3. the toy: Sami rubs a balloon on Biscuit (each rub moves 2 electrons from her fur to the balloon), then brings it close to paper bits,
     to a second balloon, or back to Biscuit. 2 electrons a rub; paper lifted: 2 bits a rub (all 8 at 4 rubs); the hanging balloon swings 6 degrees a rub;
     a spark with Biscuit needs 3 rubs or more (6 electrons or more), and then the charges go back to 0. */
  toy:function(api){
    var st=api.state;
    var STR=.7,RET=.35,WK=.9,RX=22,RY=26,SX0=124,BO=28,BY0=252,FD=.3;
    var TX0=292,TXS=11,TY=294,PB=330,PBY=214;            /* the paper bits, and where the balloon floats above them (the table is left of Sami, so he never hides a bit) */
    var HK={x:392,y:12},HL=146;                          /* the hook and thread of the hanging balloon */
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',NEG='#2a7fc9',POS='#e2574c',QR=5.5;
    var TN=['paper bits','a second balloon','Biscuit’s fur'];
    var ORDER=[3,4,2,5,1,6,0,7];                         /* which bits jump first: the ones in the middle */
    var SLOT=[[-5,0],[5,0],[-15,0],[15,0],[-5,1],[5,1],[-15,1],[15,1]];   /* where the lifted bits hang under the balloon (x offset, row), so every bit can be counted */
    var BA=[22,202,112,292,67,247,157,337];              /* angles round the balloon where the extra electrons sit, spread out so each one can be counted */
    var FUR=[[57,271],[64,268],[71,267],[78,269],[83,272],[88,278],[92,285]];           /* where hairs of Biscuit’s fur start */
    var FP=[[66,293],[80,277],[94,293],[108,277],[80,293],[66,277],[108,293],[94,277]];   /* where the + marks sit on her fur */
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    ['happy','think','wow','cheer'].forEach(function(f){ART.charSprite('sami',f,'');});
    ['happy','wow'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function lerp(a,b,u){return a+(b-a)*u;}
    function ease(u){u=clamp(u,0,1);return u*u*(3-2*u);}

    st.rubs=2;st.test=1;st.ov=false;st.phase='idle';st.t=0;st.clock=0;st.runs=0;st.cel=0;
    st.s=2;st.tt=1;st.spark=false;st.T={rubEnd:0,wEnd:0,end:0,fin:0};st.pose={sx:SX0,by:BY0};st.from={sx:SX0,by:BY0};
    st.sk=0;st.pp=0;st.a1=false;st.a2=false;st.cr=0;
    st.sawOv=false;st.sawPaper=false;st.sawBalloon=false;st.sawBiscuit=false;st.sawSpark=false;st.sawZero=false;

    function tm(s,tt){
      var rubEnd=RET+s*STR,wEnd=rubEnd+WK,D=tt===1?2.4:(tt===2?3.2:2.2);
      return {rubEnd:rubEnd,wEnd:wEnd,end:wEnd+D,fin:wEnd+D+.5};
    }
    function stand(tt){return tt===1?{sx:PB+BO,by:PBY}:(tt===2?{sx:344,by:164}:{sx:SX0+78,by:BY0});}
    function poseAt(t){
      var T=st.T,a=st.from,g=stand(st.tt),u;
      if(t<RET){u=ease(t/RET);return {sx:lerp(a.sx,SX0,u),by:lerp(a.by,BY0,u)};}
      if(t<T.rubEnd){u=((t-RET)%STR)/STR;return {sx:SX0+12*Math.sin(6.2832*u),by:BY0};}
      if(t<T.wEnd){u=ease((t-T.rubEnd)/WK);return {sx:lerp(SX0,g.sx,u),by:lerp(BY0,g.by,u)};}
      if(st.tt===3){u=clamp((t-T.wEnd)/.5,0,1);u=u*u;return {sx:lerp(g.sx,st.spark?SX0-2:SX0+46,u),by:g.by};}   /* with a spark the balloon reaches the fur; without one it stops just short, pulled but not touching */
      return {sx:g.sx,by:g.by};
    }
    function reset(){
      st.phase='idle';st.t=0;st.pose={sx:SX0,by:BY0};st.from={sx:SX0,by:BY0};st.cel=0;st.cr=0;
      st.sk=0;st.pp=0;st.a1=false;st.a2=false;
    }
    api.cleanup=function(){reset();};

    /* when each electron leaves the fur, lands on the balloon, and (if there is a spark) jumps back */
    function eStart(i){return RET+Math.floor(i/2)*STR+.2*STR+(i%2)*.1*STR;}
    function eEnd(i){return eStart(i)+FD;}
    function eBack(i){return st.T.wEnd+.5+.03*i;}
    function nAway(t){
      var n=0,i;
      if(st.phase==='idle')return 0;
      for(i=0;i<EPR*st.s;i++)if(t>=eStart(i)&&!(st.spark&&t>=eBack(i)+FD))n++;
      return n;
    }
    function leanAt(t){
      var u;
      if(st.tt!==3||st.s===0||t<st.T.wEnd-.2)return 0;
      if(st.spark&&t>=st.T.wEnd+.5)return 0;
      u=clamp((t-(st.T.wEnd-.2))/.7,0,1);return u;
    }
    function swingAt(t){
      var u=t-(st.T.wEnd-.3);
      if(st.tt!==2||st.s===0||u<0)return 0;
      return SWD*st.s*(1-Math.exp(-4*u)*Math.cos(7*u));   /* swings out, overshoots a little, settles at 6 degrees for each rub */
    }
    function bitPos(idx,t){
      var rx=TX0+idx*TXS,rank=ORDER.indexOf(idx),tx,ty,p,wob=0,sl;
      var L=lifts(st.s);
      if(st.phase==='idle'||st.tt!==1||rank>=L||st.s===0)return {x:rx,y:TY,up:0};
      sl=SLOT[rank];
      p=ease((t-(st.T.wEnd-.3)-.05*rank)/.5);
      tx=PB+sl[0];
      ty=PBY+RY*Math.sqrt(Math.max(0,1-Math.pow(sl[0]/RX,2)))+7+9*sl[1];
      if(p<1)wob=3*Math.sin(st.clock*16+idx*2)*(1-p);else wob=.8*Math.sin(st.clock*9+idx);
      return {x:lerp(rx,tx,p)+wob,y:lerp(TY,ty,p),up:p};
    }

    /* ---------- the controls ---------- */
    api.stepper('Rubs on the fur',0,4,2,function(v){st.rubs=v;reset();SFX.pop();});
    api.stepper('Test with',1,3,1,function(v){st.test=v;reset();SFX.pop();});
    function go(){
      st.s=st.rubs;st.tt=st.test;st.spark=(st.tt===3&&st.s>=SPK);
      st.T=tm(st.s,st.tt);st.from={sx:st.pose.sx,by:st.pose.by};
      st.phase='run';st.t=0;st.sk=0;st.pp=0;st.a1=false;st.a2=false;st.cr=0;st.cel=0;
      SFX.whoosh();
    }
    api.button('🎈 RUB IT!',go,'go big');
    api.toggle('➕➖ Show the charges',function(on){st.ov=on;if(on)st.sawOv=true;SFX.pop();});

    function finish(){
      var s=st.s,tt=st.tt,e=EPR*s,L=lifts(s),msg;
      st.phase='done';st.t=st.T.fin;st.pose=poseAt(st.t);st.runs++;
      if(s===0)st.sawZero=true;
      else if(tt===1)st.sawPaper=true;
      else if(tt===2)st.sawBalloon=true;
      else{st.sawBiscuit=true;if(st.spark)st.sawSpark=true;}
      if(s===0)msg='No rubs, so no charge: 0 extra electrons. Nothing happened! A balloon you have not rubbed has no charge. Now try 2 rubs.';
      else if(tt===1)msg='The balloon lifted <b>'+L+' of the 8</b> paper bits. '+s+' rub'+(s>1?'s':'')+' moved <b>'+e+' electrons</b> onto it. More rubs, more charge, more bits!';
      else if(tt===2)msg='The hanging balloon was rubbed the same way before. Both balloons have <b>'+e+' extra electrons</b>: the same kind of charge. They PUSH apart! The hanging one swung <b>'+(SWD*s)+'°</b>. More rubs, a bigger push.';
      else if(!st.spark)msg='The balloon is <b>−'+e+'</b> and Biscuit’s fur is <b>+'+e+'</b>. Different kinds PULL together. Not enough charge for a spark yet: try '+SPK+' rubs or more!';
      else msg='Crackle! The <b>'+e+' electrons</b> jumped back to Biscuit’s fur, and both charges went back to <b>0</b>. A spark is charge jumping back!';
      st.cel=s>0?1.6:0;
      api.say(msg,'zara');
      if(s>0)api.ran({s:s,test:tt,e:e,lifts:L,angle:SWD*s,spark:st.spark,sawOv:st.sawOv,sawPaper:st.sawPaper,sawBalloon:st.sawBalloon,sawBiscuit:st.sawBiscuit,sawSpark:st.sawSpark,sawZero:st.sawZero,runs:st.runs});
    }

    api.onTick(function(dt){
      var T=st.T,k;
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.cr>0){st.cr-=dt;if(st.cr<=0){SFX.tap();SFX.sparkle();}}
      if(st.phase==='idle'){st.pose={sx:SX0,by:BY0};return;}
      if(st.phase==='run'){
        st.t+=dt;
        while(st.sk<st.s&&st.t>=RET+st.sk*STR){SFX.swish();st.sk++;}
        while(st.pp<st.s&&st.t>=eEnd(2*st.pp)){SFX.pop();st.pp++;}
        if(!st.a1&&st.t>=T.wEnd){
          st.a1=true;
          if(st.s===0)SFX.almost();
          else if(st.tt===1)SFX.ding();
          else if(st.tt===2)SFX.boing();
          else SFX.whoosh();
        }
        if(st.spark&&!st.a2&&st.t>=T.wEnd+.5){st.a2=true;SFX.pop();SFX.tap();st.cr=.2;}
        st.pose=poseAt(st.t);
        if(st.t>=T.fin)finish();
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
    function outlined(s,cx,y,col,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign='center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,cx,y);
      ctx.fillStyle=col;ctx.fillText(s,cx,y);ctx.textAlign='left';
    }
    function minus(x,y,r){circ(x,y,r,NEG,'#ffffff',1.5);line2(x-r*.55,y,x+r*.55,y,'#ffffff',2.6);}
    function plus(x,y,r){circ(x,y,r,POS,'#ffffff',1.5);line2(x-r*.55,y,x+r*.55,y,'#ffffff',2.6);line2(x,y-r*.55,x,y+r*.55,'#ffffff',2.6);}
    function drawBalloon(cx,cy,rot,col,up){
      var d=up?-1:1;
      ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);
      ctx.fillStyle='rgba(60,30,10,.14)';ctx.beginPath();ctx.ellipse(3,4,RX,RY,0,0,7);ctx.fill();
      ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,RX,RY,0,0,7);ctx.fill();
      ctx.fillStyle=shade2(col,-30);ctx.beginPath();ctx.moveTo(-4,d*(RY+6));ctx.lineTo(4,d*(RY+6));ctx.lineTo(0,d*(RY-2));ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.42)';ctx.beginPath();ctx.ellipse(-8,-10,4,8,.4,0,7);ctx.fill();
      ctx.restore();
    }
    function drawBit(x,y,shift){
      rr2(x-4.5,y-4,9,8,2);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#cfae86';ctx.lineWidth=1.5;ctx.stroke();
      if(shift){ctx.fillStyle=POS;ctx.fillRect(x-4,y-3.4,8,2.6);ctx.fillStyle=NEG;ctx.fillRect(x-4,y+.8,8,2.6);}
    }
    function drawFur(n,lean){
      var k,a,L=6+.9*n;
      ctx.lineCap='round';
      for(k=0;k<FUR.length;k++){
        a=(-90+(k-3)*n*2.3+lean*28)*Math.PI/180;
        line2(FUR[k][0],FUR[k][1],FUR[k][0]+Math.cos(a)*L,FUR[k][1]+Math.sin(a)*L,'#d9772a',3);
      }
    }
    function drawCharges(t,bx,by){
      var i,n=EPR*st.s,a,q,u,x,y;
      for(i=0;i<n;i++){
        a=BA[i]*Math.PI/180;q={x:bx+.76*RX*Math.cos(a),y:by+.76*RY*Math.sin(a)};
        if(t>=eStart(i)&&!(st.spark&&t>=eBack(i)+FD))plus(FP[i][0],FP[i][1],QR);
        if(t>=eStart(i)&&t<eEnd(i)){u=ease((t-eStart(i))/FD);minus(lerp(FP[i][0],q.x,u),lerp(FP[i][1],q.y,u)-14*Math.sin(Math.PI*u),QR);}
        else if(t>=eEnd(i)&&!(st.spark&&t>=eBack(i)))minus(q.x,q.y,QR);
        else if(st.spark&&t>=eBack(i)&&t<eBack(i)+FD){u=ease((t-eBack(i))/FD);minus(lerp(q.x,FP[i][0],u),lerp(q.y,FP[i][1],u)-14*Math.sin(Math.PI*u),QR);}
      }
    }
    function drawSpark(t){
      var u=(t-(st.T.wEnd+.5))/.45,k,an,cx=90,cy=274;
      if(!st.spark||u<0||u>1)return;
      circ(cx,cy,10+30*u,'rgba(255,240,150,'+(.6*(1-u)).toFixed(2)+')');
      ctx.lineCap='round';
      for(k=0;k<9;k++){an=k*.7+.3;line2(cx+Math.cos(an)*(8+10*u),cy+Math.sin(an)*(8+10*u),cx+Math.cos(an+.12)*(18+26*u),cy+Math.sin(an+.12)*(18+26*u),'rgba(255,190,30,'+(1-u).toFixed(2)+')',4);}
      outlined('Crackle!',66,204,'#d4600f',24);
    }

    /* ---------- the picture ---------- */
    api.onDraw(function(){
      var run=st.phase!=='idle',t=run?st.t:0,tt=run?st.tt:st.test,s=run?st.s:st.rubs,T=st.T,P=st.pose;
      var bx=P.sx-BO,by=P.by,n=nAway(t),ov=st.ov,i,j,p,q,rot,sp,face,th,hx,hy,react,stat;
      /* sky, parapet and floor */
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      react=run&&t>=T.wEnd-.3&&s>0;
      /* the test: a table with paper bits, or a balloon on a thread */
      if(tt===1){
        ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(PB-1,324,70,8,0,0,7);ctx.fill();   /* the table itself is drawn after Sami, so it stands in front of him and no bit is hidden */
      }else if(tt===2){
        th=swingAt(t);hx=HK.x+HL*Math.sin(th*Math.PI/180);hy=HK.y+HL*Math.cos(th*Math.PI/180);
        rr2(372,4,148,9,3);ctx.fillStyle='#6b7480';ctx.fill();
        line2(HK.x,13,hx-Math.sin(th*Math.PI/180)*(RY+2),hy-Math.cos(th*Math.PI/180)*(RY+2),'#6b4a2a',2);
        drawBalloon(hx,hy,-th*Math.PI/180,'#3f87c9',true);
        if(ov){   /* the hanging balloon was charged the same way before the test, so its electrons are there from the start and nothing appears from nowhere */
          for(i=0;i<EPR*s;i++){
            j=BA[i]*Math.PI/180;rot=-th*Math.PI/180;q={x:.76*RX*Math.cos(j),y:.76*RY*Math.sin(j)};
            minus(hx+q.x*Math.cos(rot)-q.y*Math.sin(rot),hy+q.x*Math.sin(rot)+q.y*Math.cos(rot),QR);
          }
          if(run&&t>=T.rubEnd&&th>1){
            arrow(bx-RX-2,by,bx-RX-32,by,'#f29a4a',4);
            arrow(hx+RX+4,hy,hx+RX+30,hy,'#f29a4a',4);
          }
        }
      }
      /* Biscuit (her fur stands up as electrons leave it) */
      ctx.fillStyle='rgba(60,30,10,.16)';ctx.beginPath();ctx.ellipse(62,314,50,7,0,0,7);ctx.fill();
      sp=spr('biscuit',(st.spark&&t>=T.wEnd+.5&&t<T.wEnd+1.4)?'wow':'happy');if(sp)ctx.drawImage(sp,6,206,112,112);
      drawFur(n,leanAt(t));
      /* Sami and the balloon on its string */
      face=!run?'happy':(t<T.rubEnd?'think':(t<T.fin?'wow':(st.cel>0?'cheer':'happy')));
      sp=spr('sami',face);
      if(sp)ctx.drawImage(sp,P.sx,242-(st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0),48,80);
      ctx.strokeStyle='#6b4a2a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(P.sx+8,284);ctx.quadraticCurveTo((P.sx+bx)/2,Math.max(by+RY+24,286),bx,by+RY+4);ctx.stroke();
      drawBalloon(bx,by,0,'#e2574c',false);
      if(tt===1){   /* the table and the paper bits, in front of Sami; the bits that jumped hang under the balloon */
        ctx.fillStyle='#8a5530';ctx.fillRect(PB-53,306,8,16);ctx.fillRect(PB+43,306,8,16);
        rr2(PB-61,298,120,11,4);ctx.fillStyle='#a8683a';ctx.fill();
        for(i=0;i<NB;i++){p=bitPos(i,t);if(!p.up)drawBit(p.x,p.y,ov&&react);}
        for(i=0;i<NB;i++){p=bitPos(i,t);if(p.up)drawBit(p.x,p.y,ov&&react);}
        if(ov&&react){
          for(i=0;i<NB;i++){p=bitPos(i,t);if(p.up>0&&p.up<1)arrow(p.x,p.y-6,p.x,p.y-20,'#f29a4a',3);}
        }
      }
      /* the idea: the electrons, the + marks on the fur, and the push or pull */
      if(ov&&run)drawCharges(t,bx,by);
      if(ov&&run&&tt===3&&s>0&&t>=T.wEnd-.2&&!(st.spark&&t>=T.wEnd+.5)){
        arrow(bx-RX-2,by-8,bx-RX-28,by-8,'#f29a4a',4);arrow(112,290,136,290,'#f29a4a',4);
      }
      if(run)drawSpark(t);
      /* the words */
      chip('Rubs: '+s,6,30,'left',CREAM,INK,20);
      chip('Test: '+TN[tt-1],104,30,'left',CREAM,INK,20);
      if(!run)stat='Choose, then press RUB IT!';
      else if(t<T.rubEnd)stat=s>0?'Rubbing...':'No rubbing this time';
      else if(t<T.wEnd-.3)stat='Bringing the balloon close...';
      else if(s===0)stat='Nothing happens!';
      else if(tt===1)stat='PULL! The paper jumps up';
      else if(tt===2)stat='PUSH! Same charges repel';
      else stat=(st.spark&&t>=T.wEnd+.5)?'CRACKLE! Back to 0':'PULL! Opposite charges attract';
      chip(stat,6,62,'left',run&&t>=T.wEnd-.3&&s>0?'#fff0c2':CREAM,run&&t>=T.wEnd-.3&&s>0?'#7a4a12':INK,18);
      if(ov){
        j=chip('Balloon: '+(n?'−'+n:'0'),6,94,'left','#d9ecfb','#17539a',18);
        if(tt===2){chip('Hanging: '+(s?'−'+EPR*s:'0'),6+j+6,94,'left','#d9ecfb','#17539a',18);}
        else{
          i=chip('Biscuit: '+(n?'+'+n:'0'),6+j+6,94,'left','#ffe3c9','#a8381f',18);
          chip('Total: 0',6+j+6+i+6,94,'left','#e3f4d8','#2e6b2e',18);
        }
        chip(tt===1?'Paper: + side near, − side far':(tt===2?'Both balloons are −: push!':'Balloon −, fur +: pull!'),6,126,'left',CREAM,INK,17);
        chip('Toy: 2 electrons a rub',6,158,'left','rgba(255,236,196,.95)','#7a4a12',17);
      }
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='jump'?'You guessed the paper bits <b>jump up to the balloon</b>. Right!':(p==='stay'?'You guessed the bits <b>stay on the table</b>. Not this time!':'You guessed the bits <b>fly away</b>. Not this time!');
      var tail=(L.test===1&&L.s>0)?' On your paper run, '+L.s+' rub'+(L.s>1?'s':'')+' lifted '+L.lifts+' of the 8 bits.':' In the toy, 2 rubs lift 4 of the 8 bits, and 4 rubs lift all 8.';
      return head+tail+' With no rubs, nothing moves at all.';}},
    {who:'zara',face:'cheer',say:'Everything is made of atoms, which are tiny particles. Atoms have bits with {{charge}}: positive (+) and negative (−). Usually a thing has equal amounts of each. Negative charge rides on tiny {{electron|electrons}}, and they can hop.'},
    {who:'noor',face:'think',say:'But Khala, if rubbing makes the balloon negative, did the rubbing make new charge out of nothing? That would be magic!'},
    {who:'zara',face:'smug',say:'No new charge! Each rub in the toy moved 2 electrons from the fur to the balloon. After 3 rubs the balloon is −6 and the fur is +6. Add them up: 0. Only the electrons moved. The positive charges stayed put. (Real rubbing moves billions.)'},
    {who:'zara',face:'cheer',say:'The extra electrons stay on the rubber balloon, because rubber is an {{insulator}}: charge does not run through it. Charge that stays put is {{static}} charge. Biscuit’s hairs got the same charge, so they push apart. Her fur stands up!'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Two balloons with the same kind of charge {{repel}}: they push apart. In the toy the hanging one swings 6° for each rub. The balloon and Biscuit, different kinds, {{attract}}: they pull together. Same kinds push, different kinds pull.'},
    {who:'zara',face:'think',say:'But paper is not charged! Its plus and minus are equal. The balloon pushes the paper’s electrons a little away, so the near side is a bit +. It is closer, so the pull wins. Mr Gurgle’s light feathers felt the same pull from the shawl.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'And the crackle? When enough charge piles up, the electrons jump back across a tiny gap. CRACKLE! In the toy, the balloon sparked with Biscuit at 3 rubs or more, and both charges fell back to 0. Biscuit and the shawl did just the same.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the paper jump to the balloon if the paper is not charged?',a:'Paper has plus and minus charges too, in equal amounts. The balloon’s minus charge pushes the paper’s electrons a tiny bit to the far side. So the near side of the paper is now a little plus. The balloon pulls that near side harder than it pushes the far side, because it is closer. So the paper is pulled up. A charged thing can pull on something that is not charged.'},
    {q:'Why does a rubbed balloon stay stuck to the wall for so long?',a:'Rubber is an {{insulator}}, so the extra electrons do not run away through it. They stay put. That is {{static}} charge. The balloon’s charge makes the wall’s surface shift a little, so the balloon is pulled to it. It is a pull, not glue. On a damp day, water in the air helps the charge leak away, and the balloon falls sooner.'},
    {q:'Why do the electrons move, and not the positive charges?',a:'Electrons are very light, and they sit on the outside of an atom, so they can be rubbed off. The positive charges are in the heavy middle of each atom, held in tight. So rubbing moves electrons. The thing that loses some is left with more plus than minus, so it is positive.'},
    {q:'Is lightning a giant spark?',a:'Yes! Inside a storm cloud, tiny pieces of ice rub together and charge builds up. Then a huge spark jumps: lightning. It is far, far bigger than Biscuit’s crackle, and it is dangerous. In a thunderstorm, always stay indoors, inside a building.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'es-charge',uses:['electron'],q:'When Sami rubs a balloon on Biscuit’s fur, tiny ___ hop from the fur onto the balloon.',
      bank:['electrons','magnets','sparks'],a:'electrons',
      why:'Electrons are tiny pieces of atoms with a negative charge. They are loose enough to hop from one thing to another. A spark is what they can make when they jump back, but it is not what moves in the rub.'},
    {type:'teach',c:'es-charge',uses:['charge','electron'],q:'(Biscuit asks: “Mrrow? My fur lost something and the balloon got something. Did the rubbing make new charge out of nothing?”) What do you teach her?',
      opts:[{t:'Yes. The rubbing made brand new charge from nothing',m:'es-made'},'No. Electrons moved over from your fur to the balloon',{t:'No. Positive charges slid from your fur to the balloon',m:'es-plus-moves'}],a:1,
      why:'Charge is never made from nothing. Electrons moved from Biscuit’s fur to the balloon. The positive charges stay in the middle of their atoms and do not move. The balloon gained electrons, so it is negative. The fur lost them, so it is positive.'},
    {type:'num',c:'es-charge',uses:['electron'],q:'After rubbing, Sami’s balloon has 6 extra electrons. How many electrons did Biscuit’s fur lose?',
      a:6,unit:'electrons',min:0,max:12,step:1,wrong:{'0':'es-made'},
      why:'Electrons are not made, they are moved. The balloon gained 6, so the fur lost 6. The balloon is −6 and the fur is +6, and together that is 0. The total charge is the same as before the rubbing.'},
    {c:'es-force',uses:['repel'],q:'Noor rubs two balloons on Biscuit in the same way and hangs them side by side on threads. What do the balloons do?',
      opts:[{t:'They swing in, towards each other',m:'es-mixup'},{t:'They hang still: they are not magnets',m:'es-only-magnets'},'They swing apart, further from each other'],a:2,
      why:'Both balloons took electrons, so both have the same kind of charge: negative. Same kinds repel, which means they push apart. In the toy the hanging balloon swung 6° for each rub.'},
    {type:'order',c:'es-charge',uses:['electron','charge'],q:'Put the story in order, from the first rub to the crackle.',
      items:['Sami rubs the balloon on Biscuit’s fur','Electrons hop from the fur onto the balloon','The balloon is negative and the fur is positive','The charges pull together and electrons jump back with a spark'],
      why:'First the rub moves electrons. That leaves the balloon negative and the fur positive. Opposite kinds pull together, and when enough charge has piled up, the electrons jump back across the gap as a crackling spark.'},
    {c:'es-charge',uses:['static'],q:'Biscuit’s fur crackles and winks with tiny lights in the dark. What is the spark?',
      opts:['Electrons jumping across a small gap',{t:'A tiny flame that the rubbing has lit',m:'es-spark-fire'},{t:'Charge being used up and destroyed for good',m:'es-made'}],a:0,
      why:'A static spark is not a fire. When a lot of charge has piled up, electrons jump across a tiny gap, back to where they came from. The jump makes light and a crackle. Nothing is burning, and no charge is destroyed: it is only moved back.'}
  ],

  /* extra practice, used only in review */
  more:[
    {c:'es-charge',q:'Noor rubs a glass rod with a silk cloth. The rod ends up positive. What happened during the rubbing?',
      opts:['Electrons moved from the rod onto the cloth',{t:'Positive charges hopped from cloth to rod',m:'es-plus-moves'},{t:'The rubbing made new charge on the glass rod',m:'es-made'}],a:0,
      why:'The rod lost electrons, so it has more plus than minus. The positive charges stay put, and no new charge is made.'},
    {type:'num',c:'es-charge',q:'Pretend each rub moves 3 electrons from a cloth onto a rod. Sami rubs 4 times. How many electrons has the cloth lost?',
      a:12,unit:'electrons',min:0,max:40,step:1,
      why:'4 rubs of 3 electrons each is 12. They are not used up or made new. They have all moved onto the rod.'},
    {c:'es-force',q:'Zara hangs a positive ball on a thread. She brings another positive ball close to it. What does the hanging ball do?',
      opts:[{t:'It swings in towards the other ball',m:'es-mixup'},{t:'It stays still, as neither one is a magnet',m:'es-only-magnets'},'It swings away from the other ball'],a:2,
      why:'Both balls have the same kind of charge. Same kinds repel, so they push each other apart.'},
    {c:'es-force',q:'Sami holds a charged rod over paper bits. Then he rubs it lots more, so it gains much more charge. What changes?',
      opts:[{t:'Nothing, because only magnets can pull harder',m:'es-only-magnets'},'The rod pulls the paper bits more strongly','The rod pulls the paper bits more weakly'],a:1,
      why:'More charge gives a stronger pull or push. The rod now tugs harder on the paper.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'es-force',uses:['attract'],q:'Zara rubs a plastic comb on her woolly shawl. The comb becomes negative. A tiny bit of tissue paper lies on the table. What does the comb do to it?',
      opts:[{t:'Nothing, as only magnets can pull',m:'es-only-magnets'},'It pulls the tissue up towards the comb',{t:'It pushes the tissue off: both are negative'}],a:1,
      why:'A charged object pulls on small things that have no overall charge. The paper’s own electrons shift a little, so the side near the comb is pulled harder than the far side is pushed. The tissue is not charged, so it is not pushed away.'},
    {type:'fill',c:'es-force',uses:['attract','repel'],q:'A positive object and a negative object ___ each other.',
      bank:['attract',{t:'repel',m:'es-mixup'},'ignore'],a:'attract',
      why:'Opposite kinds of charge attract: they pull together. The same kinds repel: they push apart. A positive thing and a negative thing are opposite kinds, so they pull.'},
    {c:'es-charge',uses:['insulator'],q:'Which keeps extra charge for longer: a plastic ruler or a metal spoon, both held in a bare hand?',
      opts:[{t:'Both, for exactly the same length of time'},{t:'The metal spoon, because metal is strong',m:'es-metal-best'},'The plastic ruler, because it is an insulator'],a:2,
      why:'Plastic is an insulator, so the extra electrons stay where they were rubbed. Metal is a conductor: electrons run through it easily, and away through your hand. So the metal spoon cannot keep its charge.'},
    {c:'es-charge',q:'On a dry evening Sami pulls a woolly jumper over his head and hears crackles in the dark. What is making the crackles?',
      opts:['Electrons jumping back across tiny gaps',{t:'Tiny fires lit by the heat of the rubbing',m:'es-spark-fire'},{t:'The jumper makes new charge and uses it up',m:'es-made'}],a:0,
      why:'Rubbing the jumper against his hair moves electrons. When enough charge has piled up, the electrons jump back across tiny gaps and make little sparks and crackles. Nothing is burning.'}
  ],

  gadget:{id:'balloon',name:'Rubbed Balloon',line:'Back home, Khala Zara rubs a red balloon on her shawl and holds it to the wall. It stays up with no tape and no glue. “Static,” she says. “A little pull, and no hook needed.” Biscuit stares at it for an hour, waiting for it to fall.'},

  /* the cliffhanger: leads into chapter 2 (the lamp that would not light) */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'So a spark is one quick jump of charge. Zip, and it is gone. To light a lamp steadily you need a steady flow of charge, not one jump. The charge must keep moving, round and round.'},
      {who:'narrator',scene:'garage',say:'At Uncle Tariq’s garage, Zara took a little lamp from her tool belt: a small battery, a switch, a bulb and wire. She built it for Mr Gurgle’s nest box, so he is not scared of the dark. (He says he is not scared. He is a little scared.)'},
      {who:'narrator',say:'“A small battery only,” said Zara. “Wires never go near a wall socket. Never, ever.” She pressed the switch. Click. The little bulb stayed dark. Mr Gurgle peeped out of his nest box. “Hroo?”'},
      {who:'sami',face:'worry',say:'Khala, Mr Gurgle’s lamp is broken!'}
    ],
    teaser:'Coming next: a lamp that will not light…'
  }
});
})();
