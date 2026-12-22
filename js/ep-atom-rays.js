/* Physics Lab: World 5 chapter 5 of 7, "Three Kinds of Rays" (alpha, beta and gamma: what each one is, and what stops it).
   World 5 "Inside the Atom", room 5.2. Serial (named in the engine): "The Case of the Clicking Counter".
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'alpha-particle',w:'alpha particle',say:'AL-fuh PAR-tih-kul',room:'5.2',mean:'A heavy lump thrown out of some unstable nuclei: 2 protons and 2 neutrons stuck together. It does not go far. A sheet of paper, or a few centimetres of air, stops it.',ex:'One sheet of paper stopped the alpha particles, so the clicks fell back to the usual background.',root:'Alpha is the first letter of the Greek alphabet, like our A. These rays got the first letter because they are stopped soonest: they get the least far.',ur:'الفا ذرہ',formal:'An alpha particle is two protons and two neutrons bound together. It is the same as a helium nucleus. It is emitted by some unstable nuclei. It carries a positive charge and is strongly ionising, but it has the least penetrating power of the three kinds of nuclear radiation. It is stopped by a sheet of paper or by a few centimetres of air.'});
PL.word({id:'beta-particle',w:'beta particle',say:'BAY-tuh PAR-tih-kul',room:'5.2',mean:'A tiny, very fast electron thrown out of the nucleus of some unstable atoms. It goes through paper, but a few millimetres of aluminium stop it.',ex:'The beta particles went through the paper, but the aluminium sheet stopped them.',root:'Beta is the second letter of the Greek alphabet, like our B. These rays got the second letter because they get further than alpha rays do.',ur:'بیٹا ذرہ',formal:'A beta particle (beta-minus) is a high-speed electron emitted from the nucleus of some unstable atoms. Inside the nucleus a neutron changes into a proton, and the new electron is thrown out. It carries a negative charge. It is more penetrating than an alpha particle and less ionising. It passes through paper but is stopped by a few millimetres of aluminium.'});
PL.word({id:'gamma-ray',w:'gamma ray',say:'GAM-uh ray',room:'5.2',mean:'A ray of pure energy sent out by some unstable nuclei. It is in the same family as light and X-rays, but with even more energy. It goes through paper and thin metal. Thick lead cuts it down a lot, but never stops all of it.',ex:'Even behind the thick lead the counter clicked more than usual, because some gamma rays got through.',root:'Gamma is the third letter of the Greek alphabet, just as C is the third letter of ours. These rays got the third letter because they get the furthest of the three.',ur:'گاما شعاع',formal:'A gamma ray is a very short-wavelength electromagnetic wave emitted by an unstable nucleus when it settles to a lower energy. It has no mass and no charge. It is the most penetrating of the three kinds of nuclear radiation and the least ionising. Thick lead or concrete reduces its intensity a great deal, but never absorbs all of it. Alpha, beta and gamma were named in the order of how far they penetrate.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ry-stop',name:'Three kinds of rays, three different shields',world:'atom',room:'5.2',
  sum:'Radioactive rays come in three kinds, and each kind is stopped by something different. In the toy, with nothing in the way, all three capsules gave about 420 clicks a minute: the usual background of about 24 plus about 400. A sheet of paper took capsule A (alpha) down to background. Paper did nothing to B (beta), but 3 mm of aluminium took B down to background. Paper and aluminium did almost nothing to C (gamma), and even 2 cm of lead left about 60 clicks: thick lead cuts gamma a lot, but never stops all of it. Only shields can tell the kinds apart.',
  dinner:'A sealed capsule makes a Geiger counter click a lot, and a sheet of paper makes the clicks fall back to normal. Which kind of ray is it, and which kind would need a thick block of lead to cut it down? (Paper stops alpha. Gamma needs thick lead, and even that only cuts it down.)',
  home:'Do not look for anything radioactive: only trained grown-ups ever handle that. Make a safe model with a torch instead (a torch is NOT radioactive). Shine it at a wall through one sheet of paper, then through a sheet of kitchen foil, then through a thick book. Write down how much light gets through each time. Different shields let through different amounts, and that is the idea.'});
NEXT.concept({id:'ry-what',name:'What alpha, beta and gamma are made of',world:'atom',room:'5.2',
  sum:'An alpha particle is a heavy lump of 2 protons and 2 neutrons stuck together (a helium nucleus). A beta particle is a tiny, very fast electron thrown out of the nucleus. A gamma ray is not a lump at all: it is a ray of pure energy, in the same family as light and X-rays but with even more energy. The names go in the order of how far the rays get: alpha the least, gamma the most. All three come from the nucleus of an unstable atom, and all three can knock electrons out of atoms. Being stopped by paper does not make a ray harmless, so children never touch a source.',
  dinner:'Which of alpha, beta and gamma is a ray of energy, like light and X-rays, and which one is a lump of 2 protons and 2 neutrons? (Gamma is the ray of energy. Alpha is the lump.) Why is it a good rule that only trained adults handle radioactive sources?',
  home:'Draw the three rays as three pictures. For alpha, draw a lump made of four balls: 2 red ones for protons and 2 grey ones for neutrons. For beta, draw one tiny dot with a speed trail. For gamma, draw a wavy line. Then colour in which shield stops each: paper, aluminium or lead. Never look for real radioactive things.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ry-paper-all',c:'ry-stop',
  kid:'Lots of people think one sheet of paper stops every kind of radioactive ray. But in the toy paper stopped only capsule A. The rays from B and C went straight through it, and the clicks hardly changed.',
  parent:'Your child may think a thin shield, such as a sheet of paper, stops all radioactive rays.',
  talk:'Ask: “Paper stopped capsule A. Did it stop B and C? What did they need instead?”'});
NEXT.misc({id:'ry-nothing-stops',c:'ry-stop',
  kid:'Lots of people think radioactive rays go through everything and nothing can stop them. But every kind can be stopped, or cut down, by something. Paper stops alpha, a thin sheet of aluminium stops beta, and thick lead cuts gamma down a lot.',
  parent:'Your child may think nothing can stop radioactive rays, so shielding is pointless.',
  talk:'Ask: “Each capsule needed a different shield. What stopped capsule A? What stopped B? What helped with C?”'});
NEXT.misc({id:'ry-lead-zero',c:'ry-stop',
  kid:'Lots of people think a thick block of lead stops gamma rays completely. But gamma rays are stopped by chance, bit by bit. In the toy, 2 cm of lead still left about 60 clicks a minute, which is more than the usual background of about 24. Thick lead cuts gamma down a lot, but never to nothing.',
  parent:'Your child may think a thick enough shield stops every single gamma ray, instead of reducing them a lot.',
  talk:'Ask: “The lead took C from about 420 clicks down to about 60. Was that zero? What would you do to get even fewer?” (A thicker block, or more distance.)'});
NEXT.misc({id:'ry-big-through',c:'ry-what',
  kid:'Lots of people think the biggest, heaviest ray must go through the most. It is the other way round! The big alpha lump keeps bumping into atoms and is stopped soonest. Gamma is a ray of energy, not a lump, and it goes the furthest.',
  parent:'Your child may think the biggest or heaviest ray is the most penetrating, when alpha (the biggest) is the least penetrating.',
  talk:'Ask: “Who gets through a crowded market faster, a very wide person or a slim one? What does that tell you about alpha and gamma?”'});
NEXT.misc({id:'ry-gamma-bits',c:'ry-what',
  kid:'Lots of people think a gamma ray is a tiny lump of stuff, like alpha and beta. But a gamma ray is not made of anything you could hold. It is a ray of pure energy, in the same family as light and X-rays, with even more energy.',
  parent:'Your child may think gamma rays are tiny particles of matter, like alpha and beta particles, instead of electromagnetic waves.',
  talk:'Ask: “Light and X-rays are rays of energy. Which of the three radioactive rays belongs with them?” (Gamma.)'});
NEXT.misc({id:'ry-beta-shell',c:'ry-what',
  kid:'Lots of people think a beta particle is one of the electrons that whirl round the outside of an atom. But it comes from inside the nucleus. The nucleus makes a very fast electron and throws it out.',
  parent:'Your child may think a beta particle is one of the atom’s outer electrons, instead of an electron emitted from the nucleus.',
  talk:'Ask: “The nucleus is in the middle of the atom. Where did the beta particle start its journey?”'});
NEXT.misc({id:'ry-alpha-safe',c:'ry-what',
  kid:'Lots of people think a ray that paper can stop must be harmless. But all three kinds can knock electrons out of atoms, which can hurt living cells. If a source got inside a body, there would be no paper in the way. That is why only trained adults handle sources, and children never touch them.',
  parent:'Your child may think alpha rays are harmless because a sheet of paper stops them.',
  talk:'Ask: “Paper stops alpha outside the body. What would happen if a source got inside? Why do we keep sources sealed and use tongs?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The usual background is 24 clicks a minute. A capsule with nothing in the way adds about 400, so the counter shows about 424.
   Mean clicks in one minute (rows: capsule A, B, C; columns: no shield, paper, aluminium 3 mm, lead 2 cm):
       A (alpha):  424    24    24    24      paper takes A down to background
       B (beta):   424   424    24    24      aluminium takes B down to background
       C (gamma):  424   424   400    60      aluminium barely changes C; lead cuts C a lot, but not to 24
   Every count is random: it is the mean plus or minus about the square root of the mean (so about 424 +/- 21, 24 +/- 5, 60 +/- 8).
   One minute is sped up to 4.2 seconds. The practice capsule ? is secretly a copy of A, B or C. */

/* tiny pictures for the prediction buttons: three rays (alpha red, beta blue, gamma gold) meeting one sheet of paper */
function shieldIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',cols=['#e2574c','#3f87c9','#e0a000'],ys=[28,50,72],i,stop,x2;
  s+='<rect x="4" y="16" width="12" height="68" rx="5" fill="#8e9aa6"/>';
  s+='<rect x="52" y="12" width="6" height="76" rx="2" fill="#ffffff" stroke="#b8a98f" stroke-width="2.5"/>';
  for(i=0;i<3;i++){
    stop=kind==='all'||(kind==='one'&&i===0);
    if(stop){
      s+='<line x1="18" y1="'+ys[i]+'" x2="46" y2="'+ys[i]+'" stroke="'+cols[i]+'" stroke-width="5" stroke-linecap="round"/>';
      s+='<path d="M41 '+(ys[i]-6)+' L51 '+(ys[i]+6)+' M51 '+(ys[i]-6)+' L41 '+(ys[i]+6)+'" stroke="#17395c" stroke-width="3" stroke-linecap="round"/>';
    }else{
      x2=88;
      s+='<line x1="18" y1="'+ys[i]+'" x2="'+(x2-4)+'" y2="'+ys[i]+'" stroke="'+cols[i]+'" stroke-width="5" stroke-linecap="round"/>';
      s+='<path d="M'+(x2+6)+' '+ys[i]+' L'+(x2-6)+' '+(ys[i]-7)+' L'+(x2-6)+' '+(ys[i]+7)+'Z" fill="'+cols[i]+'"/>';
    }
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'atom-rays',title:'Three Kinds of Rays',world:'atom',scene:'garage',room:'5.2',
  concepts:['ry-stop','ry-what'],
  words:['alpha-particle','beta-particle','gamma-ray'],

  /* 1. the story hook: picks up at the lead box and the red line. A problem, not a lesson. Children never touch a capsule. */
  hook:[
    {who:'narrator',say:'Zara stuck a red line of tape across the workshop floor, far from the bench. Sami, Noor and Biscuit stood behind it. Biscuit stood VERY neatly.'},
    {who:'zara',face:'think',say:'Good question, Sami. The capsules stay sealed, and the line stays red. Nobody crosses it. Not for chai. Not even for a samosa. First, let us just listen to each capsule, one at a time.'},
    {who:'noor',face:'smug',say:'Three KINDS of rays? A ray is a ray, Khala. That is like saying there are three kinds of wet.'},
    {who:'narrator',say:'With the long tongs, Zara held capsule A 2 cm from the {{geiger-counter|Geiger counter}}’s window. Click-click-click! About 420 clicks a minute: the usual 24 plus about 400 from the capsule. Then B. Then C. About the same!'},
    {who:'sami',face:'wow',say:'They ALL click the same! Maybe the three are one kind, and Mrs Bhatti made a mistake. Or maybe I am just hungry.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Maybe! But two cups of chai can look the same and taste very different. To tell the capsules apart, give them a test. Mine: put something in the way of the rays, and listen to the clicks.'},
    {who:'narrator',say:'Hroo! Mr Gurgle had hopped onto the lead box to “help”. Zara sent him behind the red line, where pigeons belong. He sat on Biscuit. Biscuit allowed it for one whole minute.'},
    {who:'sami',face:'think',say:'Khala, hold a plain sheet of paper in the way first! Will it stop the clicks from all three capsules, or only some? I cannot guess!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara holds one sheet of paper between the counter and a capsule. She tries capsule A, then B, then C. What does the paper do to the clicks?',
    c:'ry-stop',truth:'one',
    opts:[
      {k:'all',label:'Paper stops all three',icon:shieldIcon('all'),m:'ry-paper-all'},
      {k:'one',label:'Paper stops just one',icon:shieldIcon('one')},
      {k:'none',label:'Paper stops none',icon:shieldIcon('none'),m:'ry-nothing-stops'}
    ]
  },
  toyTip:'Press GO! to count one minute (sped up). Try every capsule with every shield, and fill the notebook. Then test the pretend capsule ? for practice: which of A, B or C does it copy?',

  /* 3. the toy: a test bench. A capsule (held in tongs by Zara, children behind the red line), a shield and a Geiger counter.
     GO counts clicks for one minute, sped up to 4.2 seconds. The counts are random, so the notebook keeps the average of every run.
     The practice capsule ? is secretly a copy of A, B or C. Test it with shields, press My guess to choose A, B or C, then Check.
     Show the rays draws the invisible rays: A sends heavy lumps (2 protons, 2 neutrons), B tiny fast dots, C rays of energy. */
  toy:function(api){
    var st=api.state,PI=Math.PI,i,j;
    var INK='#17395c',CW='rgba(255,253,246,.95)';
    var CAPN=['A','B','C','?'],CAPC=['#e2574c','#3f87c9','#d99a14','#8e9aa6'];
    var SHN=['none','paper','alum.','lead'],SHL=['no shield','paper','aluminium 3 mm','lead 2 cm'],SHS=['nothing','the paper','the aluminium','the lead'];
    var KCAP=['Rays: a heavy lump','Rays: a tiny fast dot','Rays: a ray of energy','Rays: ?'];
    var HALF=[0,2,4,12],RH=[10,6,11,6];
    var BG=24,T=4.2;
    var MEAN=[[424,24,24,24],[424,424,24,24],[424,424,400,60]];
    var LY=156,CAPX=93,SHX=156,WINX=214,RAYV=170;
    var NBX=300,NBY=32,NBW=216,LW=62,CWD=38,RDY=30,RY0=106;
    ['think','happy','wow','cheer'].forEach(function(f){ART.charSprite('zara',f,'');ART.charSprite('sami',f,'');ART.charSprite('noor',f,'');ART.charSprite('biscuit',f,'');});
    ART.charSprite('gurgle','happy','');ART.charSprite('noor','smug','');
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.cap=0;st.sh=0;st.show=false;st.clock=0;st.run=null;st.shown=-1;st.guess=-1;st.wins=0;
    st.sum=[];for(i=0;i<4;i++){st.sum.push([]);for(j=0;j<4;j++)st.sum[i].push([0,0]);}
    st.kind=Math.floor(Math.random()*3);st.rays=[];st.puffs=[];st.sp=0;st.wf=0;st.flash=0;st.cel=0;st.lastSnd=-1;
    st.sawBase=false;st.saidKinds=false;st.saidPractice=false;st.runs=0;st.hr=0;
    var guessBtn;

    function kindOf(c){return c===3?st.kind:c;}
    function cls(a){return a<=40?0:(a>=300?2:1);}
    function avg(c,s){var e=st.sum[c][s];return e[1]?Math.round(e[0]/e[1]):-1;}
    function gauss(){var u=1-Math.random(),v=Math.random();return clamp(Math.sqrt(-2*Math.log(u))*Math.cos(2*PI*v),-2.5,2.5);}
    function nameOf(c){return c===3?'The practice capsule':'Capsule '+CAPN[c];}
    function cancelRun(){st.run=null;st.shown=-1;st.rays.length=0;st.puffs.length=0;st.sp=0;}
    function setGuess(){if(guessBtn)guessBtn.innerHTML='🤔 My guess: '+(st.guess<0?'?':CAPN[st.guess]);}
    function known(){var n=0;for(i=0;i<4;i++)for(j=0;j<4;j++)if(st.sum[i][j][1])n++;return n;}
    function info(){return {tested:known(),runs:st.runs,wins:st.wins,sawBase:st.sawBase};}
    api.cleanup=function(){cancelRun();};

    /* a new minute of counting: the count is the average for this capsule and shield, plus or minus the usual wobble */
    function go(){
      var cap=st.cap,sh=st.sh,kind=kindOf(cap),mean=MEAN[kind][sh],N,k,times=[];
      N=Math.max(0,Math.round(mean+Math.sqrt(mean)*gauss()));
      for(k=0;k<N;k++)times.push(Math.random()*T);
      times.sort(function(a,b){return a-b;});
      st.run={cap:cap,sh:sh,kind:kind,mean:mean,N:N,times:times,idx:0,t:0,cnt:0};
      st.shown=-1;st.rays.length=0;st.puffs.length=0;st.sp=0;SFX.swish();
    }
    /* the minute is over: say exactly what the counter showed */
    function finish(r){
      var e=st.sum[r.cap][r.sh],c=cls(r.N),msg,a,b,s,again=false;
      e[0]+=r.N;e[1]++;st.shown=r.N;st.run=null;st.runs++;st.cel=1.1;SFX.ding();
      if(r.sh===0){
        if(!st.sawBase)msg=nameOf(r.cap)+': <b>'+r.N+'</b> clicks in one minute, with nothing in the way. The usual background is about 24, so it adds about 400. Now put a shield in the way!';
        else msg='<b>'+r.N+'</b> clicks with nothing in the way: far more than the usual background of about 24. Now try a shield on it!';
        st.sawBase=true;
      }else{
        if(c===0)msg='<b>'+r.N+'</b> clicks. Back to the usual background of about 24: '+SHS[r.sh]+' STOPPED the rays from '+(r.cap===3?'the practice capsule':'capsule '+CAPN[r.cap])+'!';
        else if(c===2)msg='<b>'+r.N+'</b> clicks. Hardly any change: the rays went straight through '+SHS[r.sh]+'.';
        else msg='<b>'+r.N+'</b> clicks. A big drop, but still more than the usual 24. Some rays got through '+SHS[r.sh]+'.';
      }
      if(!st.saidKinds){
        for(s=0;s<4&&!again;s++)for(a=0;a<3&&!again;a++)for(b=a+1;b<3;b++)if(avg(a,s)>=0&&avg(b,s)>=0&&cls(avg(a,s))!==cls(avg(b,s))){again=true;break;}
        if(again){st.saidKinds=true;msg+=' Look at the notebook: two of the capsules do NOT behave alike!';}
      }
      if(r.sh>0&&r.cap<3&&!st.saidKinds){for(a=0;a<3;a++)if(avg(a,r.sh)<0){msg+=' Now try capsule '+CAPN[a]+' with '+SHS[r.sh]+' too.';break;}}
      api.say(msg,'zara');
      if(r.sh>0&&st.sawBase)api.ran(info());
    }
    function newKind(){
      st.kind=(st.kind+1+Math.floor(Math.random()*2))%3;
      for(j=0;j<4;j++)st.sum[3][j]=[0,0];
      st.guess=-1;setGuess();
      if(st.cap===3){cancelRun();}
    }
    /* which other capsules can the practice capsule's tests so far NOT yet be told apart from? (a test tells two capsules apart if their usual counts fall in different bands) */
    function unresolved(k){
      var o,s,res=[],ok;
      for(o=0;o<3;o++){
        if(o===k)continue;
        ok=false;
        for(s=0;s<4;s++)if(st.sum[3][s][1]&&cls(MEAN[k][s])!==cls(MEAN[o][s])){ok=true;break;}
        if(!ok)res.push(o);
      }
      return res;
    }
    function helpShield(k,o){var s;for(s=1;s<4;s++)if(cls(MEAN[k][s])!==cls(MEAN[o][s]))return SHL[s];return 'another shield';}
    function check(){
      var g=st.guess,k=st.kind,s,a,b,mism=-1,ov=0,have=0,msg,u;
      for(s=0;s<4;s++)if(st.sum[3][s][1])have++;
      if(g<0){api.say('First press “My guess” to choose A, B or C. Then press Check.','zara');SFX.almost();return;}
      if(!have){api.say('Test the practice capsule first. Pick ? with the capsule buttons, choose a shield and press GO!','zara');SFX.almost();return;}
      for(s=0;s<4;s++){a=avg(3,s);b=avg(g,s);if(a>=0&&b>=0){ov++;if(mism<0&&cls(a)!==cls(b))mism=s;}}
      if(g===k){
        if(!ov){st.cel=0;SFX.almost();api.say('Test capsule '+CAPN[g]+' with the same shields as the practice capsule, then compare their columns in the notebook.','zara');return;}
        u=unresolved(k);
        if(u.length){
          SFX.almost();
          api.say('Maybe! But your tests cannot yet tell capsule '+CAPN[g]+' from capsule '+CAPN[u[0]]+'. Try the '+helpShield(k,u[0])+' on the practice capsule too, then press Check again.','zara');
          return;
        }
        st.wins++;st.cel=1.8;SFX.tada();
        api.say('Yes! The practice capsule behaves just like capsule '+CAPN[k]+'. A real detective! Here comes a new practice capsule.','zara');
        newKind();api.ran(info());return;
      }
      if(mism>=0)msg='Not '+CAPN[g]+'! With '+SHL[mism]+' the practice capsule gave about '+avg(3,mism)+' clicks, but capsule '+CAPN[g]+' gave about '+avg(g,mism)+'. They do not match. Try another guess!';
      else if(!ov)msg='Test capsule '+CAPN[g]+' with the same shields as the practice capsule, then compare their columns in the notebook.';
      else msg='Not '+CAPN[g]+'! On the shields you tried they look alike. Test the practice capsule with one more shield, and compare again.';
      st.cel=0;SFX.almost();api.say(msg,'zara');
    }

    api.button('▶ GO!',go,'go big');
    api.stepper('Capsule A B C ?',1,4,1,function(v){
      cancelRun();st.cap=v-1;SFX.pop();
      if(st.cap===3&&!st.saidPractice){st.saidPractice=true;api.say('Capsule ? is a pretend capsule, only in this game, just for practice. I hold it with the tongs. You work out which of A, B or C it copies.','zara');}
    });
    api.stepper('Shield: none, paper, alum., lead',1,4,1,function(v){cancelRun();st.sh=v-1;SFX.pop();});
    api.toggle('👁 Show the rays',function(on){st.show=on;SFX.pop();});
    guessBtn=api.button('🤔 My guess: ?',function(){st.guess=st.guess>=2?-1:st.guess+1;setGuess();SFX.pop();});
    api.button('✔ Check',check);

    /* ---------- time ---------- */
    function spawn(r){
      var f=clamp((r.mean-BG)/400,0,1),k=r.cap===3?3:r.kind;
      st.rays.push({x:CAPX+26,y:LY+(Math.random()-.5)*28,k:k,pass:r.sh===0||Math.random()<f,sx:SHX-HALF[r.sh]-2});
    }
    api.onTick(function(dt){
      var r=st.run,n,q,k;
      dt=clamp(dt,.001,.05);
      st.clock+=dt;
      if(st.flash>0)st.flash=Math.max(0,st.flash-dt*7);
      if(st.wf>0)st.wf=Math.max(0,st.wf-dt*4);
      if(st.cel>0)st.cel-=dt;
      if(r){
        r.t+=dt;k=0;
        while(r.idx<r.N&&r.times[r.idx]<=r.t){r.idx++;r.cnt++;k++;}
        if(k){st.flash=1;if(st.clock-st.lastSnd>.14){st.lastSnd=st.clock;SFX.tap();}}
        if(st.show){st.sp+=dt*9;while(st.sp>=1){st.sp-=1;spawn(r);}}else st.sp=0;
      }
      for(n=st.rays.length-1;n>=0;n--){
        q=st.rays[n];q.x+=RAYV*dt;
        if(!q.pass&&q.x+RH[q.k]>=q.sx){st.puffs.push({x:q.sx,y:q.y,t:0});st.rays.splice(n,1);}
        else if(q.x+RH[q.k]>=WINX){st.wf=1;st.rays.splice(n,1);}
      }
      for(n=st.puffs.length-1;n>=0;n--){st.puffs[n].t+=dt;if(st.puffs[n].t>.4)st.puffs.splice(n,1);}
      if(r&&r.t>=T)finish(r);
    });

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
    function spriteAt(who,f,x,y,w,h){var s=spr(who,f);if(s)ctx.drawImage(s,x,y,w,h);}
    function colX(c){return NBX+LW+CWD*(c+.5);}
    function rowY(s){return RY0+s*RDY;}
    /* one ray: A a heavy lump (2 protons, red, and 2 neutrons, grey), B a tiny fast dot, C a ray of energy, ? an unknown dot */
    function drawRay(k,x,y){
      var n,xx,yy;
      if(k===0){
        circ(x-4.5,y-4.5,5,'#e2574c','#8a3a30',1.2);circ(x+4.5,y-4.5,5,'#aab4bd','#6b7480',1.2);
        circ(x-4.5,y+4.5,5,'#aab4bd','#6b7480',1.2);circ(x+4.5,y+4.5,5,'#e2574c','#8a3a30',1.2);
      }else if(k===1){
        line2(x-16,y,x-5,y,'rgba(63,135,201,.5)',3);circ(x,y,4.5,'#3f87c9','#17395c',1.5);
      }else if(k===2){
        ctx.strokeStyle='#e0a000';ctx.lineWidth=3.5;ctx.lineCap='round';ctx.beginPath();
        for(n=-11;n<=11;n+=2){xx=x+n;yy=y+Math.sin((n+st.clock*60)*.55)*5;if(n===-11)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);}
        ctx.stroke();
      }else circ(x,y,5,'#aab4bd','#6b7480',1.5);
    }
    function drawShield(){
      var s=st.sh,h=HALF[s],x=SHX;
      rr2(x-18,190,36,8,3);ctx.fillStyle='#8a5530';ctx.fill();
      if(s===0){line2(x,120,x,190,'rgba(23,57,92,.45)',3,[6,7]);return;}
      ctx.fillStyle='rgba(60,30,10,.2)';rr2(x-h+3,122,2*h,68,2);ctx.fill();
      rr2(x-h,118,2*h,72,s===1?1:3);
      ctx.fillStyle=s===1?'#ffffff':(s===2?'#d3dae0':'#6b7480');ctx.fill();
      ctx.strokeStyle=s===1?'#b8a98f':(s===2?'#8e9aa6':'#3a4350');ctx.lineWidth=2.5;ctx.stroke();
      if(s===2)line2(x-h+2,124,x-h+2,184,'rgba(255,255,255,.8)',2);
      if(s===3){line2(x-6,126,x-6,182,'rgba(255,255,255,.18)',3);}
    }
    function drawCounter(){
      var r=st.run,p=r?clamp(r.t/T,0,1):(st.shown>=0?1:0),txtv=r?String(r.cnt):(st.shown>=0?String(st.shown):'--'),n,a;
      ctx.fillStyle='rgba(60,30,10,.2)';rr2(226,116,70,84,10);ctx.fill();
      rr2(222,112,70,86,10);ctx.fillStyle='#8e9aa6';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=3;ctx.stroke();
      rr2(230,119,54,28,5);ctx.fillStyle='#1f3b2c';ctx.fill();
      txt(txtv,257,141,22,'#a6ffb0','center');
      circ(257,172,14,'#fff6dc','#6b7480',2.5);
      if(p>0){ctx.fillStyle='rgba(226,87,76,.85)';ctx.beginPath();ctx.moveTo(257,172);ctx.arc(257,172,11,-PI/2,-PI/2+p*2*PI);ctx.closePath();ctx.fill();}
      line2(257,172,257,162,INK,2);
      /* the window the rays go into */
      rr2(214,134,12,44,3);ctx.fillStyle='#e4f3fb';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2.5;ctx.stroke();
      for(n=0;n<3;n++)line2(216,144+n*11,224,144+n*11,'rgba(107,116,128,.55)',1.5);
      if(st.wf>0)circ(WINX,LY,10+8*st.wf,'rgba(255,230,120,'+(.55*st.wf)+')');
      /* a click flashes yellow lines above the counter */
      if(st.flash>0){
        ctx.globalAlpha=st.flash;
        for(n=0;n<3;n++){a=-PI/2+(n-1)*.7;line2(257+Math.cos(a)*38,112+Math.sin(a)*14+8,257+Math.cos(a)*50,112+Math.sin(a)*24+2,'#f2a81d',3.5);}
        ctx.globalAlpha=1;
      }
    }
    function drawCapsule(){
      var c=st.cap,col=CAPC[c];
      /* the tongs, from Zara's hand */
      ctx.strokeStyle='#6b7480';ctx.lineWidth=3.5;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(48,166);ctx.lineTo(82,LY-5);ctx.stroke();
      ctx.beginPath();ctx.moveTo(48,170);ctx.lineTo(82,LY+5);ctx.stroke();
      rr2(CAPX-14,LY-9,30,18,9);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='rgba(23,57,92,.55)';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(CAPX-8,LY-6,20,3);
      txt(CAPN[c],CAPX+1,LY+6,17,'#ffffff','center');
    }
    function drawScene(){
      var r=st.run,n,q,z,face,fSami,fNoor,y;
      /* wall and floor */
      ctx.fillStyle='#f3dfb8';ctx.fillRect(0,0,520,340);
      ctx.strokeStyle='#e6cb9c';ctx.lineWidth=2;
      for(n=1;n<5;n++){ctx.beginPath();ctx.moveTo(0,n*44);ctx.lineTo(300,n*44);ctx.stroke();}
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,218,520,122);ctx.fillStyle='#c4764a';ctx.fillRect(0,218,520,4);
      ctx.fillStyle='rgba(120,70,30,.18)';ctx.fillRect(100,224,2,116);ctx.fillRect(200,224,2,116);
      /* Zara behind the bench */
      spriteAt('zara',r?'think':'happy',6,114,50,84);
      /* the invisible rays, drawn only when asked */
      if(st.show){
        for(n=0;n<st.rays.length;n++){q=st.rays[n];drawRay(q.k,q.x,q.y);}
        if(!r&&!st.rays.length)drawRay(st.cap,CAPX+40,LY);
        for(n=0;n<st.puffs.length;n++){
          z=st.puffs[n];ctx.globalAlpha=1-z.t/.4;circ(z.x,z.y,4+z.t*34,null,'#e2574c',3);ctx.globalAlpha=1;
        }
      }
      drawCapsule();
      drawShield();
      drawCounter();
      /* the bench top, over Zara's feet */
      rr2(4,198,292,10,3);ctx.fillStyle='#c68a4e';ctx.fill();
      ctx.fillStyle='#a8683a';ctx.fillRect(8,208,284,10);
      /* the red line and the children behind it */
      ctx.fillStyle='#e2574c';ctx.fillRect(0,262,298,7);line2(0,265.5,298,265.5,'#ffffff',3,[10,14]);
      outlined('Stay behind the red line',290,252,'#b8352b',17,'right');
      fSami=r?'wow':(st.cel>0?'cheer':'happy');fNoor=st.cel>0?'smug':'think';
      spriteAt('noor',fNoor,22,272,40,66);
      spriteAt('sami',fSami,72,272,40,66);
      spriteAt('biscuit',r?'wow':(st.cel>0?'cheer':'happy'),128,290-(st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0),46,46);
      spriteAt('gurgle','happy',186,290,46,46);
      /* words on the scene */
      chip('Test bench',6,30,'left',CW,INK,20);
      y=64;
      outlined(r?'Counting a minute (sped up!)':(st.shown>=0?'One minute: '+st.shown+' clicks':'Press GO! to count a minute'),8,y,INK,17,'left');
      outlined(st.show?KCAP[st.cap]:'Rays are invisible!',8,y+24,st.show?'#7a4a12':'#46647f',17,'left');
      outlined(SHL[st.sh],SHX,112,'#7a4a12',17,'center');
      outlined(st.cap===3?'Practice ?':'Capsule '+CAPN[st.cap],CAPX+6,LY+34,'#7a4a12',17,'center');
    }

    /* ---------- the notebook and the practice game ---------- */
    function drawNotebook(){
      var c,s,x,y,a,k;
      panel(NBX,NBY,NBW,206,CW,'#cfae86');
      txt('Clicks in one minute',NBX+10,NBY+22,17,'#7a4a12','left');
      rr2(colX(st.cap)-19,NBY+36,38,160,8);ctx.fillStyle='rgba(255,224,150,.55)';ctx.fill();
      rr2(NBX+4,rowY(st.sh)-17,NBW-8,34,8);ctx.fillStyle='rgba(255,224,150,.55)';ctx.fill();
      for(c=0;c<4;c++){circ(colX(c),NBY+48,11,CAPC[c]);txt(CAPN[c],colX(c),NBY+54,17,'#ffffff','center');}
      for(s=0;s<4;s++){
        y=rowY(s);
        txt(SHN[s],NBX+10,y+6,17,s===st.sh?'#7a4a12':INK,'left');
        for(c=0;c<4;c++){
          x=colX(c);a=avg(c,s);
          if(a<0){rr2(x-17,y-13,34,26,6);ctx.strokeStyle='rgba(23,57,92,.25)';ctx.lineWidth=1.5;ctx.stroke();txt('-',x,y+6,17,'#9aa6b0','center');continue;}
          k=cls(a);
          rr2(x-17,y-13,34,26,6);ctx.fillStyle=k===0?'#c8ecc9':(k===1?'#fff0b3':'#ffd2a8');ctx.fill();
          ctx.strokeStyle=k===0?'#5aa65c':(k===1?'#d9b200':'#e08a3c');ctx.lineWidth=2;ctx.stroke();
          txt(String(a),x,y+6,17,INK,'center');
        }
      }
      rr2(colX(st.cap)-18,rowY(st.sh)-14,36,28,7);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
      txt('Background: about 24',NBX+10,NBY+198,17,'#46647f','left');
    }
    function drawPractice(){
      var y0=246;
      panel(NBX,y0,NBW,88,CW,'#cfae86');
      txt('Practice capsule ?',NBX+10,y0+24,17,'#7a4a12','left');
      txt('It copies A, B or C.',NBX+10,y0+46,17,INK,'left');
      txt('My guess: '+(st.guess<0?'?':CAPN[st.guess]),NBX+10,y0+70,17,INK,'left');
      txt('Won: '+st.wins,NBX+NBW-10,y0+70,17,'#2e6b2e','right');
    }
    api.onDraw(function(){
      drawScene();drawNotebook();drawPractice();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred;
      var head=p==='one'?'You guessed the paper would stop just one. Right!':(p==='all'?'You guessed the paper would stop all three. Not this time!':'You guessed the paper would stop none. Not this time!');
      return head+' In the toy, paper took capsule A down to the usual background of about 24 clicks a minute. B and C stayed at about 420.';}},
    {who:'zara',face:'cheer',say:'Next, a thin aluminium sheet (the metal in kitchen foil), 3 mm thick. It stopped B as well, back to about 24. But C still gave about 400. Only 2 cm of lead cut C a lot, to about 60. Even lead did not take C all the way to 24.'},
    {who:'noor',face:'think',say:'So A, B and C really ARE three different kinds. Each one needs a different shield. Do they have names?'},
    {who:'zara',face:'smug',say:'They do! Scientists use Greek letters, in the order of how far the rays get. A is the {{alpha-particle|alpha particle}}. B is the {{beta-particle|beta particle}}. C is the {{gamma-ray|gamma ray}}. Alpha, beta, gamma: A, B, C!'},
    {who:'zara',face:'think',say:'An alpha particle is a heavy lump: 2 {{proton|protons}} and 2 {{neutron|neutrons}} stuck together. A beta particle is a tiny, very fast {{electron}}, thrown out of the {{nucleus}} of an unstable atom.'},
    {who:'zara',face:'cheer',say:'A gamma ray is not a lump at all. It is a ray of pure energy, in the {{electromagnetic}} family with light and {{x-ray|X-rays}}, but with even more energy than X-rays.'},
    {who:'sami',face:'wow',say:'Why is the BIG lump stopped first? I thought big things push through everything!'},
    {who:'zara',face:'smug',say:'A big lump keeps bumping into atoms, so it soon runs out of energy. A ray of energy slips past them more easily. Careful: all three can knock electrons out of atoms, so none is safe to touch.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does paper stop the big lump, and not the ray of energy?',a:'Think of walking through a crowded market. A big, wide person bumps into people all the time and soon has to stop. A slim, quick person slips through. An alpha particle is a big, heavy lump. It keeps bumping into the atoms in the paper, and soon runs out of energy. A gamma ray is not a lump, so it slips past most atoms, and an atom is mostly empty space. It is only a picture, but it is a good one.'},
    {q:'If lead cannot stop gamma rays completely, why do people use it?',a:'Each bit of lead stops some of the gamma rays and lets the rest go on to the next bit. More lead means fewer rays left. But a few always get through. In the toy, 2 cm of lead took capsule C from about 420 clicks a minute down to about 60. Of those 60, about 24 are just the usual background. Lead is a very good shield, but never a perfect one.'},
    {q:'But why does Zara hold each capsule so close to the counter?',a:'Alpha particles are stopped by just a few centimetres of air. So the capsule must be very close, or the counter would hear nothing. Beta particles can travel about a metre through air. Gamma rays go further still, but they get weaker with distance. At 2 cm, all three reach the counter.'},
    {q:'Where do the rays come from?',a:'From the nucleus of an unstable atom. Some nuclei are a bit wobbly, and one day they change. They throw out a heavy lump, a fast electron or a ray of energy. An atom that throws out an alpha or a beta particle turns into a different kind of atom. Its number of protons changes. A gamma ray just carries away some extra energy.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'ry-stop',q:'Zara puts a thick block of lead in front of capsule C. What does the Geiger counter show?',
      opts:[{t:'Only the usual background clicks',m:'ry-lead-zero'},'Far fewer, but more than background',{t:'About the same as before: lead is no use',m:'ry-nothing-stops'}],a:1,
      why:'Thick lead cuts gamma rays down a lot, but it never stops every one. In the toy, 2 cm of lead left about 60 clicks a minute. That is more than the usual background of about 24.'},
    {type:'teach',c:'ry-what',uses:['gamma-ray','alpha-particle'],q:'(Biscuit studies the notebook. “Mrrow? Why can gamma go through paper when alpha cannot?”) What do you teach her?',
      opts:['It is a ray of pure energy, not a lump at all',{t:'It is a bigger, heavier lump than alpha',m:'ry-big-through'},{t:'It is a smaller lump of the same stuff',m:'ry-gamma-bits'}],a:0,
      why:'A gamma ray is not a lump of matter at all. It is a ray of pure energy, so it slips past atoms much more easily than a heavy lump can. The big alpha lump is stopped soonest, not last.'},
    {c:'ry-stop',uses:['alpha-particle','beta-particle','gamma-ray'],q:'A mystery capsule gives about 420 clicks with nothing in the way, and about 420 with paper. With 3 mm of aluminium it gives about 24. What is it?',
      opts:[{t:'Alpha: the biggest lump goes through the most',m:'ry-big-through'},{t:'Gamma: nothing can stop gamma rays at all',m:'ry-nothing-stops'},'Beta: it passes paper, aluminium stops it'],a:2,
      why:'Paper let the rays through, so it is not alpha. Aluminium stopped them, so it is not gamma, which goes through thin aluminium. That leaves beta. The three capsules in the toy show exactly this pattern.'},
    {type:'order',c:'ry-stop',uses:['alpha-particle','beta-particle','gamma-ray'],q:'Put the rays in order, from the one that is stopped first to the one that goes the furthest.',
      items:['alpha particle','beta particle','gamma ray'],
      why:'Alpha is stopped by one sheet of paper. Beta goes through paper but is stopped by a few millimetres of aluminium. Gamma goes through both, and only thick lead cuts it down. The names are in the order of how far the rays get.'},
    {c:'ry-what',uses:['beta-particle'],q:'Where does a beta particle come from?',
      opts:[{t:'From the outer electrons of atoms',m:'ry-beta-shell'},'From the air near the capsule','From inside the nucleus of the atom'],a:2,
      why:'A beta particle is a very fast electron, and the nucleus makes it and throws it out. It is not one of the electrons whirling round the outside of the atom. The air around the capsule has nothing to do with it.'},
    {type:'teach',c:'ry-what',uses:['alpha-particle'],q:'(Biscuit sniffs capsule A from behind the red line. “Mrrow? Paper stops it, so it is safe to play with, yes?”) What do you teach her?',
      opts:[{t:'Yes: what paper stops cannot hurt you',m:'ry-alpha-safe'},'No: only trained adults handle capsules','Yes: a sealed capsule sends out no rays'],a:1,
      why:'No. All three kinds can knock electrons out of atoms, and that can hurt living cells. Paper stopping alpha outside the body does not make it safe. A sealed capsule still sends out rays, which is why the counter clicks. Only trained adults handle sources, with tongs.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {c:'ry-stop',q:'Zara wants to cut down the rays from a gamma capsule as much as she can. What should go in front of it?',
      opts:[{t:'A single sheet of paper',m:'ry-paper-all'},'A thick block of lead',{t:'Nothing, as none can help',m:'ry-nothing-stops'}],a:1,
      why:'Gamma goes through paper. Thick lead cuts it down a lot, though it never stops every last ray.'},
    {c:'ry-stop',q:'Zara puts one sheet of paper in front of a mystery capsule. The clicks drop to the usual background. Which ray was it sending out?',
      opts:[{t:'Any of them, as paper stops all three',m:'ry-paper-all'},'Gamma, as it is the easiest one to stop','Alpha, as paper is enough to stop it'],a:2,
      why:'Paper stops alpha particles. Beta and gamma go through paper, so the clicks would have stayed high.'},
    {type:'num',c:'ry-what',q:'Count the protons and the neutrons in one alpha particle. How many pieces is that altogether?',
      a:4,unit:'pieces',min:0,max:12,step:1,
      why:'An alpha particle is 2 protons and 2 neutrons stuck together. 2 + 2 = 4 pieces.'},
    {c:'ry-what',q:'Which sentence about beta particles and gamma rays is right?',
      opts:[{t:'Beta is an outer electron; gamma is a ray like light',m:'ry-beta-shell'},'Beta comes from the nucleus; gamma is a ray like light',{t:'Beta comes from the nucleus; gamma is a tiny lump',m:'ry-gamma-bits'}],a:1,
      why:'A beta particle is a very fast electron thrown out of the nucleus. A gamma ray is not a lump. It is in the same family as light, but with far more energy.'},
  ],

  /* extra questions used later as spaced warm-ups (they test EARLIER chapters, and must make sense without the toy) */
  recall:[
    {c:'ck-background',uses:['geiger-counter','background-radiation'],q:'Noor carries the Geiger counter into a quiet school hall. Nothing special is near it, but it still clicks about 20 times a minute. Why?',
      opts:[{t:'The counter is broken, so it clicks all by itself',m:'ck-broken'},{t:'Someone has hidden a strong radioactive thing nearby',m:'ck-needs-source'},'Natural background radiation is in every place'],a:2,
      why:'Rocks, soil, air, food and space all give off a few natural rays, so a working counter clicks everywhere. About 20 clicks a minute is normal. A strong source close by would give hundreds.'},
    {c:'ni-count',uses:['proton','neutron','electron'],q:'Zara finds an atom she cannot name. Which of its pieces should she count, to find out which element it is?',
      opts:['The protons packed in the nucleus',{t:'The electrons round the outside',m:'ni-electrons-decide'},{t:'The neutrons in the middle',m:'ni-neutrons-decide'}],a:0,
      why:'Only the number of protons decides the element: 6 protons is carbon, and 8 protons is oxygen. Electrons change the charge, and neutrons change the mass, but neither changes the name.'},
    {c:'hr-radiation',uses:['infrared'],q:'Sami feels the Sun’s warmth on his face. Between him and the Sun there is a very long stretch of empty space. What carries the warmth?',
      opts:[{t:'Hot air that blows down from the Sun',m:'hr-air-carries'},'Infrared waves, which need no air',{t:'Nothing: empty space blocks all warmth',m:'hr-space-blocks'}],a:1,
      why:'The Sun’s warmth crosses empty space as infrared waves. They need no air or other material to carry them. Hot air only rises, and there is almost no air between us and the Sun.'},
    {c:'ws-uses',uses:['ultraviolet','x-ray'],q:'Sami says: “Ultraviolet and X-rays are invisible, so they cannot hurt me.” What is true?',
      opts:[{t:'He is right: waves we cannot see cannot hurt',m:'ws-xuv-harmless'},{t:'Only waves we feel as heat can hurt us'},'Too much can still harm skin and cells'],a:2,
      why:'Invisible waves can still do harm. Too much ultraviolet burns skin, and too much X-ray harms the cells inside us. That is why we use hats, sun cream and careful doctors.'}
  ],

  gadget:{id:'shields',name:'The Three Doors',line:'Back home, Khala Zara paints three shields on the wall: a sheet of paper, a strip of aluminium and a thick block of lead. “Three doors,” she says. “Alpha gets stuck at the paper door. Beta gets stuck at the metal door. Gamma needs a very thick door.” Mr Gurgle pecked the lead one. It is not tasty.'},

  /* the cliffhanger: leads into chapter 6 (the half-life game) */
  next:{
    beats:[
      {who:'narrator',say:'Zara put capsules A and C back in the lead box with the tongs. Mr Gurgle sat on the lid at once. She held capsule B far away while she read the back of Mrs Bhatti’s note. A P.S.: “Capsule B was twice as busy last year.”'},
      {who:'noor',face:'think',say:'Busy? Capsules do not have jobs. Mrs Bhatti is a science teacher, and she never uses a word by accident.'},
      {who:'gurgle',face:'happy',say:'Hroo. (Translation: “I am busy too. Sitting is a very big job.”)'},
      {who:'sami',face:'worry',say:'Busy? Does it get tired? Will capsule B keep on clicking for ever?'}
    ],
    teaser:'Next: what does “twice as busy” mean?'
  }
});
})();
