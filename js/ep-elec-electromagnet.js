/* Physics Lab: World 4 chapter 4 of 6, "The Wire That Pulled" (a current makes a magnetic field; coil, iron core, electromagnet).
   Serial: "The Case of the Dancing Compass". World 4 "Sparks & Magnets", room 4.5. This chapter SOLVES the dancing compass.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'electromagnet',w:'electromagnet',say:'ee-LEK-troh-MAG-net',room:'4.5',mean:'A magnet made with electricity. It is a coil of wire, usually with an iron core, and it is a magnet only while a current flows. You can switch it off.',ex:'The crane used an electromagnet to lift the old car, then switched it off to drop it.',root:'From "electro", which is about electricity, and "magnet". So it is an electricity magnet.',ur:'برقی مقناطیس',formal:'An electromagnet is a coil of wire, usually wound round a soft iron core, that becomes a magnet when a current flows in the wire. Its magnetism almost disappears when the current is switched off. Its strength is increased by more turns on the coil, a bigger current and an iron core. Do not confuse it with "electromagnetic" waves such as light and radio waves: that is a different idea.'});
PL.word({id:'coil',w:'coil',say:'KOYL',room:'4.5',mean:'Wire wound round and round in many loops, like a spring. Each loop is called a turn.',ex:'Zara wound the copper wire into a coil round the nail.',root:'From the Old French "coillir", which means "to gather" or "to wind up". Think of a coiled rope or a coiled snake.',ur:'کنڈلی',formal:'A coil is a wire wound into many loops, called turns. The magnetic fields of all the turns add together, so a coil makes a much stronger field than a straight wire or a single loop. The field of a long coil is strong inside it and at its ends, like the field of a bar magnet.'});
PL.word({id:'core',w:'core',say:'KOR',room:'4.5',mean:'The rod in the middle of a coil. An iron core makes the magnet much stronger. A wooden or copper core does not.',ex:'Zara pushed an iron nail into the coil as its core.',root:'It means the centre or the heart of something, like the core of an apple.',ur:'قلب',formal:'The core of an electromagnet is the rod inside the coil. It must be made of a magnetic material, such as soft iron, which is easy to magnetise and loses most of its magnetism when the current stops. Wood, plastic and copper are not magnetic materials, so they add almost nothing.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'em-field',name:'A current makes a magnetic field',world:'elec',room:'4.5',
  sum:'A current in a wire makes a magnetic field around the wire, even a copper wire, which is not a magnetic material. The field is there only while the current flows. That is why a compass needle swings when a circuit is switched ON and swings back when it is switched OFF. Winding the wire into a coil adds the fields of all the turns together, so the field gets stronger.',
  dinner:'A compass sits next to a wire, and a switch turns the current ON and OFF. When does the needle move, and why can a copper wire do this when copper is not a magnet? (Only while the current flows. The current makes the magnetic field, not the copper.)',
  home:'Ask a grown-up to join a small battery, a small bulb and a switch with wire. Wind part of the wire 5 times round a compass. Switch ON and OFF and watch the needle: it swings while the current flows. Small batteries only. Never use a wall socket. Never join the two ends of a battery with a bare wire: it gets hot.'});
NEXT.concept({id:'em-electromagnet',name:'Electromagnets: coil, iron core and a switch',world:'elec',room:'4.5',
  sum:'A coil of wire wound round an iron core is an electromagnet. It is a magnet only while a current flows, so it can be switched ON and OFF. It gets stronger with more turns of wire, more current and an iron core. A wooden or copper core is not magnetic, so it does not help. Cranes in scrapyards and doorbells use electromagnets.',
  dinner:'A scrapyard crane lifts a car with a big magnet and then drops it somewhere else. What kind of magnet is it, and how does it let go? How could you make it stronger? (An electromagnet: switch off the current and it lets go. More turns or more current make it stronger.)',
  home:'Ask a grown-up to help you wind about 20 turns of thin insulated wire round an iron nail (the ends need bare metal). Touch the ends to one small torch battery for a few seconds at a time and pick up paperclips. Disconnect and watch them drop. Try a pencil instead of the nail: it picks up nothing. Never leave it connected, because the wire and battery get warm.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'em-copper-nothing',c:'em-field',
  kid:'Lots of people think a copper wire cannot affect a compass, because copper is not a magnetic material. But a current makes a magnetic field around ANY wire. The field comes from the moving charges, not from the copper being a magnet.',
  parent:'Your child may think a copper wire (not a magnetic metal) cannot have any magnetic effect, mixing up "being pulled by a magnet" with "making a magnetic field".',
  talk:'Ask: “A magnet does not stick to copper. So why did the needle move when the current flowed?” Then agree: the current makes the field, not the copper.'});
NEXT.misc({id:'em-wire-magnet',c:'em-field',
  kid:'Lots of people think the wire is a magnet, like a bar magnet. But the wire is only copper. It makes a magnetic field only while a current flows. When the lamp goes OFF, the needle swings back to north.',
  parent:'Your child may think the copper wire is a permanent magnet, instead of seeing that it makes a field only while a current flows.',
  talk:'Ask: “If the wire were a magnet, what would the needle do when the lamp is OFF?” The needle goes back to north, so the wire is not a magnet. Only the current makes the field.'});
NEXT.misc({id:'em-heat-light',c:'em-field',
  kid:'Lots of people think the heat or the light of the lamp pushed the needle. But a hot or glowing thing cannot push a compass needle. It is the current in the wire that makes the magnetic field. A coil with no lamp at all would do the same.',
  parent:'Your child may think the glow or heat of a lamp moved the compass needle, rather than the current in the wire.',
  talk:'Ask: “Does a hot cup of chai move a compass needle? What is different about a wire with a current in it?”'});
NEXT.misc({id:'em-always-on',c:'em-electromagnet',
  kid:'Lots of people think an electromagnet stays magnetic with the current OFF, like a fridge magnet. But take away the current and its magnetic field goes too. That is why a crane can let go of a car.',
  parent:'Your child may think an electromagnet is a magnet all the time, like a permanent magnet, instead of only while a current flows.',
  talk:'Ask: “A fridge magnet always sticks. What is special about a magnet that you can switch OFF? Why would a crane need one?”'});
NEXT.misc({id:'em-any-core',c:'em-electromagnet',
  kid:'Lots of people think any rod inside the coil will do, like wood or plastic. But the core must be a magnetic material like iron. Wood and copper are not magnetic, so they do not make the magnet stronger.',
  parent:'Your child may think any rod works as the core of an electromagnet, instead of needing a magnetic material such as iron.',
  talk:'Ask: “Why do we use an iron nail and not a wooden stick?” Then check at home: a magnet sticks to the nail but not to the stick.'});
NEXT.misc({id:'em-same-strength',c:'em-electromagnet',
  kid:'Lots of people think an electromagnet has just one strength. But more turns of wire and more current make it stronger, and an iron core makes it much stronger still. You can change it, which an ordinary magnet cannot do.',
  parent:'Your child may think the strength of an electromagnet cannot be changed, or that turns and batteries make no difference.',
  talk:'Ask: “How could we make Zara’s nail pick up more paperclips? Which things could we change?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var TURNS=[5,10,20,40];                                   /* the four coil sizes */
var CORES=['empty','wooden stick','copper rod','iron nail'];
var DISH=12,KIRON=20,REFS=100;                            /* the dish holds 12 clips; iron makes the field 20 times bigger; the Earth's pull on the needle counts as 100 */
function nClips(T,I,c){return c===4?Math.min(DISH,Math.floor(T*I/4)):0;}   /* only an iron core lifts clips: T x I / 4, rounded down, at most 12 */
function fieldOf(T,I,c){return T*I*(c===4?KIRON:1);}
function swing(T,I,c){return Math.round(Math.atan(fieldOf(T,I,c)/REFS)*180/Math.PI);}   /* how far the compass needle swings, in degrees */
var N_DEF=nClips(10,1,4),N_T20=nClips(20,1,4),N_B3=nClips(10,3,4),N_MAX=nClips(40,3,4);   /* 2, 5, 7 and 12 clips */
var D_IRON=swing(10,1,4),D_AIR=swing(10,1,1),D_AIR40=swing(40,3,1),D_IRON40=swing(40,3,4);  /* 63, 6, 50 and 88 degrees */

/* tiny pictures for the prediction buttons: a nail with a coil, a dish of paperclips and a switch */
function clipSvg(x,y,r){return '<rect x="'+x+'" y="'+y+'" width="13" height="6" rx="3" fill="none" stroke="#6b7480" stroke-width="2.4" transform="rotate('+r+' '+(x+6)+' '+(y+3)+')"/>';}
function nailIcon(hang,closed){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="68" cy="90" rx="27" ry="7" fill="#5b7fa6"/>',i;
  s+='<rect x="8" y="36" width="5" height="16" rx="2" fill="#6b7480"/><rect x="11" y="40" width="70" height="8" rx="4" fill="#b8c2cb" stroke="#6b7480" stroke-width="2.4"/>';
  for(i=0;i<6;i++)s+='<path d="M'+(28+i*7)+' 56 L'+(33+i*7)+' 32" stroke="#c8642d" stroke-width="3.6" stroke-linecap="round"/>';
  if(hang)s+=clipSvg(80,50,80)+clipSvg(74,60,100)+clipSvg(84,64,70);
  else s+=clipSvg(52,84,10)+clipSvg(66,87,-15)+clipSvg(80,84,20);
  s+='<circle cx="12" cy="82" r="3.5" fill="#d9b36a"/><circle cx="36" cy="82" r="3.5" fill="#d9b36a"/>';
  s+=closed?'<path d="M12 82 L36 82" stroke="#6b7480" stroke-width="4.4" stroke-linecap="round"/>':'<path d="M12 82 L30 66" stroke="#6b7480" stroke-width="4.4" stroke-linecap="round"/>';
  return s+'</svg>';
}
var ICON_NONE=nailIcon(false,true),ICON_ON=nailIcon(true,true),ICON_STAY=nailIcon(true,false);

NEXT.episode({
  id:'elec-electromagnet',title:'The Wire That Pulled',world:'elec',room:'4.5',scene:'playground',
  concepts:['em-field','em-electromagnet'],
  words:['electromagnet','coil','core'],

  /* 1. the story hook: picks up from the pointing needle. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Lamp OFF: the compass needle pointed north. The kids carried it all round the playground, and it always pointed the same way. Then Sami flicked the lamp switch ON. The needle swung sideways, wobbled and stopped. OFF: it swung back.'},
    {who:'noor',face:'think',say:'There is NO magnet in that wire! It is only copper and electricity. Copper is not a magnetic material. I tried my fridge magnet on it, and it did not even stick.'},
    {who:'sami',face:'wow',say:'Then the needle is shy of the lamp! It runs away every time the light comes on!'},
    {who:'narrator',say:'Biscuit sat beside the compass like a very serious scientist, then patted the lamp switch with her paw. The needle swung. Mr Gurgle said “Hroo.” Biscuit now believes she is magic.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Good puzzle. Look at the facts. Lamp ON, needle swings. Lamp OFF, needle swings back. So the wire does something only while the lamp is lit. My other spanner would have solved this by now.'},
    {who:'zara',face:'smug',say:'Let us test it. If a wire with electricity can push a needle, maybe a COIL of wire round an iron nail can pull on things. Small batteries only today. NEVER touch wires to a wall socket: that is very dangerous.'},
    {who:'noor',face:'smug',say:'A nail with wire round it? It will not pick up anything. It is only copper and a nail. My bookmark is more magnetic than that.'},
    {who:'sami',face:'worry',say:'But what will the nail do when the switch goes ON? Will it pick up the paperclips? Or will it just sit there, looking like a nail?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara winds copper wire round an iron nail and joins it to a battery and a switch. A dish of paperclips sits under the tip. She switches ON, waits, and then switches OFF. What happens to the paperclips?',
    c:'em-field',truth:'on',
    opts:[
      {k:'none',label:'Nothing happens',icon:ICON_NONE,m:'em-copper-nothing'},
      {k:'on',label:'Stick only while ON',icon:ICON_ON},
      {k:'stay',label:'Stick, even when OFF',icon:ICON_STAY,m:'em-always-on'}
    ]
  },
  toyTip:'Press SWITCH ON and watch the nail and the compass. Then press SWITCH OFF. Try other turns, batteries and cores, and Show the idea.',

  /* 3. the toy: a nail with a coil on Zara's bench, a dish of 12 paperclips and a small compass seen from above.
     Clips lifted = turns x batteries / 4, rounded down, at most 12, and only with the iron nail. 1 battery gives 1 ampere.
     The needle swings by atan(strength / 100), where strength = turns x batteries (x 20 with the iron nail). The toy keeps the current the same when you change the turns. */
  toy:function(api){
    var st=api.state;
    var NX0=118,NX1=374,CY=128,CXS=200,CXE=310,CR=14,TIP={x:380,y:132},DISHC={x:402,y:248};
    var SET=2,SPAN=.07,LH=120,GAP=26;
    var CW='rgba(255,253,246,.95)',INK='#17395c';
    var HO=[[4,10],[-5,19],[13,20],[4,29],[-13,32],[22,33],[-3,40],[11,42],[-20,46],[28,48],[4,53],[-10,56]];
    var DP=[[-46,-2],[-30,4],[-14,-4],[2,5],[18,-3],[34,3],[48,-2],[-38,-7],[-6,-8],[26,-8],[-22,9],[12,10]];
    var CA=[.3,-.5,.9,-.2,.6,-.9,.1,-.4,.7,-.7,.4,-.1];
    var WA=[{x:112,y:276},{x:134,y:276},{x:166,y:276},{x:184,y:276},{x:184,y:142},{x:200,y:142}];
    var WB=[{x:310,y:142},{x:318,y:142},{x:318,y:314},{x:8,y:314},{x:8,y:276},{x:22,y:276}];
    var CNOTE=['An empty coil has nothing magnetic inside','Wood is not a magnetic material','Copper is not a magnetic material'];
    var goBtn,helixCache={},i;
    ['happy','cheer','wow','think'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    function lens(a){var c=[0],k;for(k=1;k<a.length;k++)c.push(c[k-1]+Math.hypot(a[k].x-a[k-1].x,a[k].y-a[k-1].y));return c;}
    var CA_=lens(WA),CB_=lens(WB),LA=CA_[CA_.length-1],LB=CB_[CB_.length-1];

    st.ti=2;st.bat=1;st.core=4;st.on=false;st.show=false;st.onT=0;st.clock=0;st.nd=0;st.nv=0;st.flow=0;
    st.pr=[];for(i=0;i<DISH;i++)st.pr.push(0);
    st.landed=0;st.held=0;st.sig='';st.stab=0;st.said=false;st.log=[];st.warn=false;st.cel=0;st.spark=0;
    st.sawOff=false;st.sawNoIron=false;st.sawTurns=false;st.sawBat=false;st.runs=0;

    function turns(){return TURNS[st.ti-1];}
    function info(dropped){
      var T=turns(),I=st.bat,c=st.core,off=dropped!=null;
      return {n:off?dropped:nClips(T,I,c),T:T,I:I,core:CORES[c-1],iron:c===4,deg:swing(T,I,c),off:off,sawOff:st.sawOff,sawNoIron:st.sawNoIron,sawTurns:st.sawTurns,sawBat:st.sawBat};
    }
    function reset(){st.on=false;st.onT=0;st.sig='';st.stab=0;st.said=false;st.warn=false;if(goBtn)goBtn.innerHTML='⚡ SWITCH ON';}
    api.cleanup=function(){reset();};

    function flip(){
      var d;
      if(!st.on){
        st.on=true;st.onT=0;st.sig='';st.stab=0;st.said=false;st.warn=false;st.spark=.5;SFX.pop();
      }else{
        d=st.landed;st.on=false;st.onT=0;st.sig='';st.warn=false;SFX.pop();
        if(d>0){
          st.sawOff=true;
          api.say('Click! The current stops, so the magnetic field stops too. '+(d===1?'The <b>1 clip falls</b>':'All <b>'+d+' clips fall</b>')+': the nail is only a nail again.','zara');
          api.ran(info(d));
        }
      }
      if(goBtn)goBtn.innerHTML=st.on?'⏻ SWITCH OFF':'⚡ SWITCH ON';
    }
    /* what happened once the switch has been ON for a moment with the same settings */
    function settle(){
      var T=turns(),I=st.bat,c=st.core,n=nClips(T,I,c),d=swing(T,I,c),prev=null,same=false,e,k,msg,cl,bt;
      for(k=st.log.length-1;k>=0;k--){e=st.log[k];if(e.c===4&&(e.T!==T||e.I!==I)&&!prev)prev=e;if(e.T===T&&e.I===I&&e.c===c)same=true;}
      st.log.push({T:T,I:I,c:c,n:n});
      if(c!==4){
        st.sawNoIron=true;
        api.say(CNOTE[c-1]+', so it lifts <b>0 clips</b>. The needle swung <b>'+d+'°</b>. With the iron nail it would swing <b>'+swing(T,I,4)+'°</b>. Try the iron nail!','zara');
        return;
      }
      st.runs++;
      cl=n+(n===1?' clip':' clips');bt=I+(I===1?' battery':' batteries');
      if(!prev&&!same)msg='Switch ON: <b>'+cl+'</b> jumped up to the nail, and the needle swung <b>'+d+'°</b>. Now press SWITCH OFF!';
      else if(!prev)msg='Same again: <b>'+cl+'</b> while the switch is ON. Try other turns or batteries!';
      else if(n===prev.n&&n===DISH)msg='Still the whole dish: <b>'+DISH+' clips</b>. The dish has no more!';
      else if(prev.T!==T&&prev.I===I){st.sawTurns=true;msg=T+' turns: <b>'+cl+'</b>. Before, '+prev.T+' turns lifted '+prev.n+'. '+(T>prev.T?'More turns, more clips!':'Fewer turns, fewer clips!');}
      else if(prev.I!==I&&prev.T===T){st.sawBat=true;msg=bt+': <b>'+cl+'</b>. Before, '+prev.I+(prev.I===1?' battery':' batteries')+' lifted '+prev.n+'. '+(I>prev.I?'More current, more clips!':'Less current, fewer clips!');}
      else msg=T+' turns and '+bt+': <b>'+cl+'</b>.';
      st.cel=1.2;
      if(n===DISH)SFX.tada();else SFX.ding();
      api.say(msg,'zara');
      if(st.sawOff)api.ran(info());   /* the idea needs the OFF as well as the ON, so the first run counts only when the switch goes OFF */
    }

    api.stepper('Turns of wire',1,4,2,function(v){st.ti=v;SFX.pop();});
    api.stepper('Batteries',1,3,1,function(v){st.bat=v;SFX.pop();});
    api.stepper('Core inside',1,4,4,function(v){st.core=v;SFX.pop();});
    goBtn=api.button('⚡ SWITCH ON',flip,'go big');
    api.toggle('🧲 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(x>124&&x<178&&y>244&&y<296)flip();}});

    api.onTick(function(dt){
      var T=turns(),I=st.bat,c=st.core,n=st.on?nClips(T,I,c):0,k,up,land=0,held=0,tgt,sg;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.spark>0)st.spark-=dt;
      if(st.on)st.onT+=dt;
      tgt=st.on?swing(T,I,c):0;
      st.nv+=(-(st.nd-tgt)*60-st.nv*5.5)*dt;st.nd+=st.nv*dt;
      if(st.on)st.flow+=dt*38*I;
      for(k=0;k<DISH;k++){
        up=k<n&&st.onT>.2+k*SPAN;
        st.pr[k]=up?Math.min(1,st.pr[k]+dt/.5):Math.max(0,st.pr[k]-dt/.28);
        if(st.pr[k]>=1)land++;
        if(st.pr[k]>0)held++;
      }
      if(land>st.landed&&st.on)SFX.tap();
      if(held===0&&st.held>0)SFX.thud();
      st.landed=land;st.held=held;
      sg=st.on?(st.ti+'|'+st.bat+'|'+st.core):'';
      if(sg!==st.sig){st.sig=sg;st.stab=0;st.said=false;}
      else if(st.on){
        st.stab+=dt;
        if(!st.said&&st.stab>=SET&&land>=n){st.said=true;settle();}
      }
      if(st.on&&st.onT>12&&!st.warn){
        st.warn=true;
        api.say('Real coils get warm if you leave them ON. Switch OFF to save the battery, and keep fingers off warm wire.','zara');
      }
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
    function poly(a,col,w){
      var k;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(a[0].x,a[0].y);for(k=1;k<a.length;k++)ctx.lineTo(a[k].x,a[k].y);ctx.stroke();
    }
    function along(a,cum,s){
      var k;
      for(k=1;k<a.length;k++)if(s<=cum[k]){var u=(s-cum[k-1])/(cum[k]-cum[k-1]||1);return {x:a[k-1].x+(a[k].x-a[k-1].x)*u,y:a[k-1].y+(a[k].y-a[k-1].y)*u,back:false};}
      return {x:a[a.length-1].x,y:a[a.length-1].y,back:false};
    }
    /* the coil seen from the front: x moves along the nail, y goes round the nail, z tells front (above 0) from back */
    function helix(T){
      if(helixCache[T])return helixCache[T];
      var pts=[],N=T*14,k,u,th;
      for(k=0;k<=N;k++){u=k/N;th=2*Math.PI*T*u;pts.push({x:CXS+(CXE-CXS)*u,y:CY+CR*Math.cos(th),z:Math.sin(th)});}
      helixCache[T]=pts;return pts;
    }
    function posAt(s,hx){
      var u,k;
      if(s<LA)return along(WA,CA_,s);
      if(s<LA+LH){u=(s-LA)/LH;k=Math.round(u*(hx.length-1));return {x:hx[k].x,y:hx[k].y,back:hx[k].z<0};}
      return along(WB,CB_,s-LA-LH);
    }
    function strands(hx,front){
      var k,a,b,z,lw=turns()>=40?2.4:3.4;
      ctx.lineCap='round';
      for(k=0;k<hx.length-1;k++){
        a=hx[k];b=hx[k+1];z=a.z+b.z;
        if((z>=0)!==front)continue;
        ctx.strokeStyle=front?'#c8642d':'#8a4220';ctx.lineWidth=lw;
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        if(front&&lw>3){ctx.strokeStyle='rgba(255,196,140,.7)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(a.x,a.y-1);ctx.lineTo(b.x,b.y-1);ctx.stroke();}
      }
    }
    function drawRod(){
      var c=st.core;
      if(c===4){
        rr2(NX0-6,CY-11,6,22,2);ctx.fillStyle='#8a95a0';ctx.fill();
        rr2(NX0,CY-4.5,NX1-NX0,9,4);ctx.fillStyle='#a9b3bd';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.stroke();
        ctx.beginPath();ctx.moveTo(NX1-4,CY-4.5);ctx.lineTo(NX1+6,CY+3);ctx.lineTo(NX1-4,CY+4.5);ctx.closePath();ctx.fillStyle='#a9b3bd';ctx.fill();ctx.stroke();
        line2(NX0+30,CY-2,NX1-12,CY-2,'rgba(255,255,255,.65)',2);
      }else if(c===2){
        rr2(NX0,CY-5,NX1-NX0+6,10,5);ctx.fillStyle='#d7a86b';ctx.fill();ctx.strokeStyle='#8a5a2a';ctx.lineWidth=2;ctx.stroke();
        line2(NX0+20,CY-1,NX0+90,CY-1,'rgba(138,90,42,.5)',1.5);line2(NX0+120,CY+2,NX1-10,CY+2,'rgba(138,90,42,.5)',1.5);
      }else if(c===3){
        rr2(NX0,CY-5.5,NX1-NX0+6,11,5);ctx.fillStyle='#e8924f';ctx.fill();ctx.strokeStyle='#9a4a1d';ctx.lineWidth=2;ctx.stroke();
        line2(NX0+30,CY-2.5,NX1-12,CY-2.5,'rgba(255,230,190,.7)',2);
      }else{
        line2(NX0+40,CY,NX1,CY,'rgba(138,90,42,.5)',2,[4,7]);
      }
    }
    function drawClip(x,y,a,al){
      ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=al||1;
      rr2(-8.5,-4,17,8,4);ctx.strokeStyle='#7d8a96';ctx.lineWidth=2.6;ctx.stroke();
      rr2(-4,-1.2,8,2.4,1.2);ctx.strokeStyle='#c4ced6';ctx.lineWidth=1.4;ctx.stroke();
      ctx.restore();
    }
    function clipPos(k){
      var p=st.pr[k],e=p*p*(3-2*p),D=DP[k],H=HO[k],dx=DISHC.x+D[0],dy=DISHC.y+D[1],hx=TIP.x+H[0],hy=TIP.y+H[1];
      return {x:dx+(hx-dx)*e,y:dy+(hy-dy)*e-Math.sin(p*Math.PI)*22,a:CA[k]*(1-e)+(Math.PI/2+CA[k]*.35)*e};
    }
    function drawRoom(){
      var g=ctx.createLinearGradient(0,0,0,214),x,y;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,214);
      ctx.fillStyle='rgba(150,100,50,.16)';
      for(x=20;x<520;x+=26)for(y=84;y<206;y+=26)ctx.fillRect(x,y,3,3);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,214,520,126);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,214,520,6);
      ctx.fillStyle='rgba(120,70,30,.22)';ctx.fillRect(130,220,2,120);ctx.fillRect(260,220,2,120);ctx.fillRect(390,220,2,120);
    }
    function drawStand(){
      rr2(66,226,44,12,4);ctx.fillStyle='#4a4f57';ctx.fill();
      rr2(84,112,8,118,3);ctx.fillStyle='#6b7480';ctx.fill();
      rr2(88,117,56,22,5);ctx.fillStyle='#8794a6';ctx.fill();ctx.strokeStyle='#5d6b7c';ctx.lineWidth=2;ctx.stroke();
      circ(100,128,4,'#5d6b7c');
    }
    function drawBattery(){
      var k,x,I=st.bat;
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(68,298,48,6,0,0,7);ctx.fill();
      rr2(22,256,90,40,8);ctx.fillStyle='#4a4f57';ctx.fill();
      for(k=0;k<3;k++){
        x=28+k*27;
        if(k<I){rr2(x,262,22,28,5);ctx.fillStyle='#f2b134';ctx.fill();ctx.strokeStyle='#b07a10';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#8a95a0';ctx.fillRect(x+7,259,8,4);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(x+4,266,3,20);}
        else{rr2(x,262,22,28,5);ctx.fillStyle='#3a3f47';ctx.fill();ctx.strokeStyle='#2a2e34';ctx.lineWidth=2;ctx.stroke();}
      }
      circ(112,276,5,'#e2574c','#7a2b24',2);circ(22,276,5,'#3f5f86','#1d2f48',2);
    }
    function drawSwitch(){
      rr2(128,270,44,14,5);ctx.fillStyle='#6b7480';ctx.fill();
      circ(134,276,4.5,'#d9b36a','#8a6a2a',1.5);circ(166,276,4.5,'#d9b36a','#8a6a2a',1.5);
      if(st.on){line2(134,276,166,276,'#cfd8e0',5);circ(150,276,5.5,'#e2574c','#7a2b24',1.5);}
      else{line2(134,276,158,252,'#cfd8e0',5);circ(158,252,5.5,'#e2574c','#7a2b24',1.5);}
      if(st.spark>0){
        var k,an,u=1-st.spark/.5;
        ctx.strokeStyle='rgba(255,210,60,'+clamp(st.spark/.5,0,1)+')';ctx.lineWidth=3;ctx.lineCap='round';
        for(k=0;k<8;k++){an=k*Math.PI/4;ctx.beginPath();ctx.moveTo(150+Math.cos(an)*8,276+Math.sin(an)*8);ctx.lineTo(150+Math.cos(an)*(14+16*u),276+Math.sin(an)*(14+16*u));ctx.stroke();}
      }
    }
    function drawDish(){
      var k,q;
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(DISHC.x+4,DISHC.y+10,80,17,0,0,7);ctx.fill();
      ctx.fillStyle='#4f7396';ctx.beginPath();ctx.ellipse(DISHC.x,DISHC.y+4,76,17,0,0,7);ctx.fill();
      ctx.fillStyle='#7fa6c9';ctx.beginPath();ctx.ellipse(DISHC.x,DISHC.y,70,13,0,0,7);ctx.fill();
      for(k=0;k<DISH;k++)if(st.pr[k]<=0)drawClip(DISHC.x+DP[k][0],DISHC.y+DP[k][1],CA[k]);
    }
    function drawDots(hx){
      var tot=LA+LH+LB,k,s,p;
      if(!st.on)return;
      for(k=0;k<tot/GAP;k++){
        s=((-st.flow-k*GAP)%tot+tot)%tot;p=posAt(s,hx);
        ctx.globalAlpha=p.back?.4:1;circ(p.x,p.y,4,'#4aa3ff','#ffffff',1.5);
      }
      ctx.globalAlpha=1;
    }
    function head(x,y,dir,col){
      ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x+dir*9,y);ctx.lineTo(x-dir*5,y-7);ctx.lineTo(x-dir*5,y+7);ctx.closePath();ctx.fill();
    }
    /* the idea: loops of magnetic field round the coil, only while the current flows */
    function drawIdea(){
      var T=turns(),I=st.bat,c=st.core,S=fieldOf(T,I,c),cnt=clamp(1+Math.floor(Math.sqrt(S)/6),1,5),xc=(NX0+NX1)/2,rx=(NX1-NX0)/2+10,k,ry,dx,dy,col='rgba(40,110,200,.8)',al;
      if(!st.on){outlined('No current: no magnetic field',250,206,'#b04a2f',17,'center');return;}
      al=clamp(st.onT*3,0,1);ctx.globalAlpha=al;
      ctx.strokeStyle=col;ctx.lineWidth=3;
      for(k=1;k<=cnt;k++){
        ry=16+k*13;dx=-40+k*24;dy=ry*Math.sqrt(1-dx*dx/(rx*rx));
        ctx.beginPath();ctx.ellipse(xc,CY,rx,ry,0,0,Math.PI*2);ctx.stroke();
        head(xc+dx,CY-dy,1,col);head(xc+dx,CY+dy,1,col);
      }
      head(166,CY,-1,col);
      ctx.globalAlpha=1;
      outlined('magnetic field',250,236,'#1f5fa6',17,'center');
      outlined('charges moving',150,306,'#1f5fa6',17,'left');
    }
    function drawCompass(){
      var cx=478,cy=130,r=32,a=st.nd*Math.PI/180,tgt=st.on?swing(turns(),st.bat,st.core):0;
      circ(cx+2,cy+4,r+2,'rgba(60,30,10,.2)');
      circ(cx,cy,r,'#fffdf6','#6b7480',5);
      outlined('N',cx,cy-r-4,'#b04a2f',17,'center');
      ctx.save();ctx.translate(cx,cy);ctx.rotate(a);
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(5.5,0);ctx.lineTo(-5.5,0);ctx.closePath();ctx.fill();
      ctx.fillStyle='#f2ece0';ctx.strokeStyle='#8a8f96';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,26);ctx.lineTo(5.5,0);ctx.lineTo(-5.5,0);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.restore();
      circ(cx,cy,3.5,'#3a2418');
      if(st.show)outlined('Needle: '+tgt+'°',514,cy+r+26,'#17395c',17,'right');
    }
    function statusChip(){
      var s,fill=CW,fg=INK;
      if(!st.on)s='Switch is OFF';
      else if(st.onT>12){s='Warm! Switch OFF';fill='#fff0c2';fg='#7a4a12';}
      else if(st.core!==4){s='ON, but no iron';fill='#fff0c2';fg='#7a4a12';}
      else{s='Switch is ON';fill='#e3f4d8';fg='#2e6b2e';}
      chip(s,514,30,'right',fill,fg,20);
    }
    function caption(){
      var s;
      if(!st.on)s=st.runs?'Switch ON again, or change something':'Press SWITCH ON!';
      else if(st.core===1)s='An empty coil lifts no clips';
      else if(st.core!==4)s='Wood and copper are not magnetic';
      else if(!st.show)s='Try Show the idea';
      else s='The current makes the magnetic field';
      txt(s,300,334,18,'#4a2410','center');
    }

    api.onDraw(function(){
      var T=turns(),I=st.bat,c=st.core,hx=helix(T),k,p,s,face,bob;
      drawRoom();drawStand();
      poly(WA,'#8a4220',5);poly(WB,'#8a4220',5);poly(WA,'#c8642d',3);poly(WB,'#c8642d',3);
      drawBattery();drawSwitch();drawDish();
      if(st.on&&st.onT>12){ctx.fillStyle='rgba(255,140,60,'+(.18+.08*Math.sin(st.clock*6))+')';ctx.beginPath();ctx.ellipse((CXS+CXE)/2,CY,66,26,0,0,7);ctx.fill();}
      strands(hx,false);
      drawRod();
      strands(hx,true);
      for(k=0;k<DISH;k++)if(st.pr[k]>0){p=clipPos(k);drawClip(p.x,p.y,p.a);}
      drawDots(hx);
      if(st.show)drawIdea();
      /* labels on the things */
      outlined(c===1?'no core':CORES[c-1],100,CY-30,'#4a2410',17,'left');
      outlined(T+' turns',268,CY-34,'#8a3a10',17,'center');
      outlined(I+(I===1?' battery':' batteries'),67,253,'#4a2410',17,'center');
      /* the compass, and Biscuit watching */
      drawCompass();
      face=st.cel>0?'cheer':(st.on?'wow':'happy');
      bob=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,462,262-bob,48,48);
      /* the words on the canvas */
      chip('Clips held: '+st.landed,6,30,'left',CW,INK,20);
      chip('Current: '+(st.on?I:0)+' A',6,64,'left',CW,INK,18);
      chip('Compass from above',514,64,'right','#d9ecfb','#17539a',18);
      statusChip();
      caption();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='on'?'You guessed they stick only while it is ON, and you were right!':(p==='none'?'You guessed nothing happens. Not this time!':'You guessed they stay stuck when it is OFF. Not this time!');
      var tail=L.n?' Your last run: '+L.T+' turns, '+L.I+(L.I===1?' battery':' batteries')+', '+L.n+(L.n===1?' clip.':' clips.'):'';
      return head+' In the toy, 10 turns and 1 battery lifted <b>'+N_DEF+' clips</b> while ON. Switch OFF and they all dropped.'+tail;}},
    {who:'noor',face:'think',say:'But copper is not magnetic! My fridge magnet did not stick to it. How can a copper wire push a compass, or help a nail pick up paperclips?'},
    {who:'zara',face:'cheer',say:'Mystery solved! The copper is not the magnet. The {{current}} is what matters. A current in ANY wire makes a {{magnetic-field|magnetic field}} around it. That pushed the needle. Lamp OFF: no current, no field, needle back to north.'},
    {who:'zara',face:'smug',say:'One loop of wire makes only a weak field. Wind the wire into a {{coil}}, with many loops called turns, and all the little fields add up. The tidy turns of wire round my old compass were a coil! They helped the needle to swing.'},
    {who:'zara',face:'cheer',say:'Now push an iron nail into the coil. It is the {{core}}. Iron is a magnetic material, so the coil’s field turns the nail into a magnet too, and the two add up. A coil with an iron core is an {{electromagnet}}!'},
    {who:'zara',face:'smug',say:'Look at the toy. With 10 turns and 1 battery and an empty coil: <b>0 clips</b>, needle swung <b>'+D_AIR+'°</b>. Add the iron nail: <b>'+N_DEF+' clips</b>, needle <b>'+D_IRON+'°</b>. A wooden or copper core did not help: they are not magnetic.'},
    {who:'zara',face:'cheer',say:'More turns, more clips: 10 turns lifted '+N_DEF+', 20 turns lifted '+N_T20+'. More current too: 10 turns with 3 batteries lifted '+N_B3+'. (My toy uses a simple made-up rule for clips and needle, and keeps the current fixed when turns change. Real coils differ.)'},
    {who:'zara',face:'think',say:'And the best part: switch OFF and the current stops, so the field stops and the clips drop. A fridge magnet cannot do that. A crane in a scrapyard (a yard for old metal) lifts a car with an electromagnet, then switches OFF to drop it.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does a wire with a current make a magnetic field? The wire is not a magnet!',a:'A magnetic field is made by moving charges. In a wire the charges (electrons) move round the circuit, and every moving charge makes a tiny magnetic field. All the tiny fields add up to a field around the whole wire. When the current stops, the charges stop moving along the wire, and the field goes away. Even an ordinary magnet gets its field from tiny moving charges inside its atoms, the tiny pieces that everything is made of.'},
    {q:'Why does the iron nail make the electromagnet so much stronger?',a:'Iron is a magnetic material. Inside it are millions of tiny magnets, all pointing different ways, so they cancel out. The coil’s field turns most of them to point the same way, so their fields add to the coil’s field. In the toy, with 10 turns and 1 battery, the iron nail made the needle swing '+D_IRON+'° instead of '+D_AIR+'°. Soft iron, the kind that is easy to turn into a magnet, loses almost all of this when the current stops. Steel keeps some, which is how ordinary magnets are made.'},
    {q:'Why not use a thousand turns and fifty batteries? That would be a super magnet!',a:'More turns and more current do make it stronger, but wires have limits. A longer, thinner wire is harder for the current to get through. So more turns can mean LESS current from the same battery. (My toy keeps the current the same, so you can compare turns fairly.) A big current also makes a wire hot. So we keep it small and safe: small batteries, short times, and fingers off a warm wire.'},
    {q:'Why does a crane that lifts old cars use an electromagnet and not an ordinary magnet?',a:'An ordinary magnet is always a magnet, so the crane could pick up a car but could not let go of it. An electromagnet can be switched off. Switch ON, lift and carry the car. Switch OFF, the field disappears, and the car drops exactly where the driver wants it. A big current and thousands of turns give a very strong pull.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'em-electromagnet',uses:['electromagnet'],q:'A coil of wire round an iron core is a magnet only while a current flows. It is called an ___.',
      bank:['insulator','electromagnet','electron'],a:'electromagnet',
      why:'An electromagnet is a magnet made with electricity: a coil with an iron core. An insulator does not let current pass, and an electron is a tiny charge that moves in the wire.'},
    {c:'em-field',uses:['current'],q:'Mr Gurgle’s lamp is ON and the compass needle swings. The lamp goes OFF and the needle swings back. What makes the needle swing?',
      opts:[{t:'The wire is a magnet, because it is made of metal',m:'em-wire-magnet'},'The current in the wire makes its own magnetic field',{t:'The heat from the glowing lamp pushes the needle',m:'em-heat-light'}],a:1,
      why:'The needle swings only while a current flows. A current makes a magnetic field around the wire, and that field pushes the needle. The copper is not a magnet: with the lamp OFF there is no current and no field, so the needle goes back to north.'},
    {type:'teach',c:'em-electromagnet',q:'(Biscuit asks: “Mrrow? A fridge magnet always sticks. Why do the paperclips fall off Khala’s nail when she switches OFF?”) What do you teach her?',
      opts:[{t:'The nail is always a magnet, so the clips got shaken off',m:'em-always-on'},{t:'Switching OFF makes the nail push them away'},'No current means no magnetic field, so no pull'],a:2,
      why:'The nail is only a magnet while the current flows in the coil. Switch OFF and the field goes, so there is nothing left to hold the paperclips. In the toy, the '+N_DEF+' clips dropped at once.'},
    {type:'order',c:'em-electromagnet',uses:['coil','core','electromagnet'],q:'Put the steps in order, from making Zara’s electromagnet to dropping the paperclips.',
      items:['Wind the wire into a coil round an iron nail','Join the coil to a battery and a switch','Switch ON: the current makes a magnetic field','The nail picks up the paperclips','Switch OFF: the paperclips drop'],
      why:'First build it: a coil round an iron core, joined to a battery and a switch. Switch ON and the current makes the field, so the nail lifts the clips. Switch OFF and the field goes, so the clips drop.'},
    {c:'em-electromagnet',uses:['core'],q:'Zara swaps the iron nail for a wooden stick inside the same coil. She switches ON. How many paperclips does it lift?',
      opts:['None, because wood is not a magnetic material',{t:'The same as the nail, because any rod will do',m:'em-any-core'},{t:'A few, because wood is a little bit magnetic too'}],a:0,
      why:'The core must be a magnetic material like iron. Wood is not, so the coil alone is too weak to lift a clip. In the toy, the wooden stick lifted 0 clips, even with 40 turns and 3 batteries.'},
    {type:'num',c:'em-electromagnet',uses:['current'],q:'In Zara’s toy, each battery in the row makes 1 ampere flow in the coil. She puts in 3 batteries. How many amperes flow?',
      a:3,unit:'amperes',min:0,max:6,step:1,
      why:'Three batteries in a row push 3 times as hard, so 3 amperes flow: 1 ampere for each battery. More current makes a stronger magnetic field. In the toy, 10 turns with 3 batteries lifted '+N_B3+' clips.'}
  ],

  /* more: extra practice on this chapter’s own ideas, used only in later review */
  more:[
    {c:'em-field',q:'Which of these wires has a magnetic field around it because of electricity?',opts:[{t:'A copper wire with no current in it',m:'em-wire-magnet'},'A copper wire with a current in it',{t:'A copper wire beside a warm cup',m:'em-heat-light'}],a:1,why:'It is the current that makes the field. Copper is not a magnet, and warmth does not make a field.'},
    {c:'em-field',q:'Noor winds a wire with a current into many turns. Why is its magnetic field now stronger?',opts:[{t:'Each turn changes the copper into a magnet',m:'em-wire-magnet'},{t:'The turns trap heat, which pushes harder',m:'em-heat-light'},'The fields of all the turns add together'],a:2,why:'Every turn has a small field from the current. Wound together in a coil, the small fields add up.'},
    {c:'em-electromagnet',q:'Bilal wants his electromagnet to lift more nails. Which change will help?',opts:['Use more current in the coil',{t:'Swap the iron core for a copper one',m:'em-any-core'},{t:'None: it only has one strength',m:'em-same-strength'}],a:0,why:'More current makes a stronger electromagnet. Copper is not magnetic, so a copper core does not help.'},
    {c:'em-electromagnet',q:'A big electromagnet has held up a heavy steel pipe for a whole hour. Now its switch is opened. What happens?',opts:[{t:'It holds on, after being ON so long',m:'em-always-on'},'It lets go, as no current flows now','It holds on, but with half its pull'],a:1,why:'The strong pull is there only while a current flows. An open switch stops the current, however long it was ON, so the pipe drops.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'em-field',uses:['current'],q:'Sami says: “A copper wire cannot move a compass, because copper is not magnetic.” Is he right?',
      opts:[{t:'Yes. Only a magnet or iron can move a compass',m:'em-copper-nothing'},'No. A current in the wire makes a magnetic field',{t:'No. A warm wire pushes the needle with heat',m:'em-heat-light'}],a:1,
      why:'A current in any wire makes a magnetic field, even a copper wire. The field comes from the moving charges, not from the copper being a magnet. That field can move a compass needle.'},
    {c:'em-electromagnet',uses:['electromagnet'],q:'A crane lifts an old car with a huge electromagnet. How does the driver make it let go of the car?',
      opts:['Turn the whole magnet upside down',{t:'It cannot: the magnet stays on for good',m:'em-always-on'},'Switch off the current in the coil'],a:2,
      why:'An electromagnet is a magnet only while a current flows. Switch off the current and the magnetic field goes, so the car drops. An ordinary magnet cannot be switched off.'},
    {type:'fill',c:'em-electromagnet',uses:['core'],q:'The iron rod in the middle of a coil is called its ___.',
      bank:['coil','core','current'],a:'core',
      why:'The core is the rod in the middle of the coil. The coil is the wound wire, and the current is the flow of charge in it.'},
    {c:'em-electromagnet',uses:['coil'],q:'Noor makes two electromagnets with the same iron nail and the same current. Coil A has 10 turns. Coil B has 40 turns. Which picks up more paperclips?',
      opts:['Coil B, because more turns make a stronger magnet',{t:'Both pick up the same, because the nail is the same',m:'em-same-strength'},{t:'Coil A, because fewer turns make a stronger magnet'}],a:0,
      why:'With the same current, more turns add up more of the little magnetic fields, so the electromagnet is stronger. More current would help too.'}
  ],

  gadget:{id:'nail',name:'Nail Electromagnet',line:'Back home, Khala Zara hangs a big iron nail wrapped in copper wire on the wall. “Not a magnet until you switch it on,” she says. “Like Sami, who only wakes up when somebody opens the biscuit tin.”'},

  /* the cliffhanger: leads into chapter 5 (the pencil that made everything weaker) */
  next:{
    beats:[
      {who:'narrator',scene:'school',say:'Next day at school, Zara joined her nail electromagnet, Mr Gurgle’s night lamp, a switch and one battery in a single loop. Switch ON: the lamp glowed, and the nail grabbed eight paperclips. Switch OFF: plink, plink, they all fell.'},
      {who:'noor',face:'smug',say:'My turn! The black stick inside a pencil, the lead, is made of graphite (soft black stuff), and it lets current through too. I will swap a piece of the copper wire for a long thin pencil lead.'},
      {who:'narrator',say:'Click. The lamp glowed only a faint orange. The nail let go of nearly all its paperclips. Only two still clung on, swaying.'},
      {who:'sami',face:'wow',say:'Same battery! Why is everything weaker now? What did the pencil do?'}
    ],
    teaser:'Next: the pencil that made everything weaker…'
  }
});
})();
