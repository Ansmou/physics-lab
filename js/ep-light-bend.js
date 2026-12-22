/* Physics Lab: chapter 3 of "The Case of the Rainbow Spanner", "The Bent Straw" (refraction, things looking bent and shallow).
   World 3 "Waves, Light & Sound", room 3.2. Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'refraction',w:'refraction',say:'ree-FRAK-shun',room:'3.2',mean:'When light bends because it goes from one transparent material into another, for example from air into water. It bends because its speed changes.',ex:'Refraction makes a straw look snapped in a glass of water.',root:'From the Latin "refringere", which means "to break up". Think of the light breaking away from its straight path at the surface.',ur:'انعطاف',formal:'Refraction is the change in direction of a wave when it passes from one medium into another, caused by a change in the speed of the wave. A ray going into a medium where light is slower (such as water or glass) bends towards the normal. A ray going into a medium where light is faster bends away from the normal. A ray travelling along the normal is not bent.'});
PL.word({id:'medium',w:'medium',say:'MEE-dee-um',room:'3.2',mean:'The material that light (or sound) travels through. Air, water and glass are all media for light. “Media” is the plural of medium.',ex:'The ray goes from one medium, air, into another medium, water.',root:'From the Latin "medius", which means "middle". It is the stuff in the middle, between the thing that sends the light and the thing that gets it.',ur:'واسطہ',formal:'A medium is the material through which a wave travels. The plural is media. Light can travel through transparent media such as air, water and glass. Refraction happens at the boundary between two different media.'});
PL.word({id:'transparent',w:'transparent',say:'tranz-PAIR-ent',room:'3.2',mean:'Letting light pass straight through, so you can see clearly through it. Clear glass, clean water and air are transparent.',ex:'A window is transparent, so Biscuit can watch the pigeons.',root:'From the Latin "trans", which means "through", and "parere", which means "to appear". Things can be seen through it.',ur:'شفاف',formal:'A transparent material lets light pass through it with very little scattering or absorbing, so objects can be seen clearly through it. Examples are clear glass, clean water and air.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'lb-refract',name:'Refraction: light bends when it changes medium',world:'wave',room:'3.2',
  sum:'Light changes speed when it goes from one transparent material (a medium) into another. It is slower in water and glass than in air. This makes the ray change direction: that is refraction. Going into water or glass the ray bends towards the normal. Coming out it bends away from the normal. A ray that travels along the normal does not bend.',
  dinner:'A ray of light goes from air into water at a slant. Does it bend towards the upright line or away from it? And what happens to the speed of the light? (Towards the upright line, because light is slower in water.)',
  home:'Stand a pencil in a clear glass of water and look at it from the side. It seems to snap at the surface. Lift it out: it is straight! Now move your head up and down and watch how the bend changes.'});
NEXT.concept({id:'lb-seen',name:'Things in water look bent and shallow',world:'wave',room:'3.2',
  sum:'Because of refraction, things in water look shallower than they really are, and a straw or a spoon looks bent where it meets the water. The object is not bent. The light bends at the surface, and your brain follows it back in a straight line to the wrong place. Looking straight down, water looks about three quarters as deep as it is.',
  dinner:'A swimming pool is 4 metres deep. Looking straight down from the edge, does the bottom look deeper or shallower than 4 metres? Why is it risky to jump into water that looks shallow? (It looks shallower than it is, so it can be deeper than it seems.)',
  home:'Put a coin at the bottom of a plain mug. Step back until the coin just disappears behind the rim, and stay still. Ask a grown-up to pour water gently into the mug. The coin comes back into view, because the light bends at the water surface.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'lb-really-bent',c:'lb-seen',
  kid:'Lots of people think the straw is really bent in the water. But pull it out and it is straight! The light bends at the surface, so your eyes are fooled. The straw never changes.',
  parent:'Your child thinks a straw, spoon or spanner is really bent when part of it is in water.',
  talk:'Dip a pencil in a glass of water, then lift it out. Ask: “Is the pencil bent now?” Then ask what changed: the pencil, or the light?'});
NEXT.misc({id:'lb-away-in',c:'lb-refract',
  kid:'Lots of people think light bends away from the normal when it goes into water. But going in, it bends TOWARDS the normal, because it slows down. It bends AWAY when it comes back out into the air.',
  parent:'Your child thinks a ray that enters water or glass bends away from the normal, when it bends towards it.',
  talk:'Ask: “Going into water, does the ray stand up straighter or lie flatter?” (Straighter: towards the normal.) Then ask what happens when it comes out.'});
NEXT.misc({id:'lb-faster',c:'lb-refract',
  kid:'Lots of people think light speeds up in water, because sound does. But light is the opposite: it is slower in water and glass than in air. That slowing down is what makes the ray turn.',
  parent:'Your child thinks light travels faster in water or glass than in air.',
  talk:'Ask: “Light is fastest in air. What happens to it in water?” Use Sami’s rickshaw: a wheel that drives from the road onto thick sand slows down.'});
NEXT.misc({id:'lb-pool-deeper',c:'lb-seen',
  kid:'Lots of people think the bottom of a pool looks deeper than it is. It is the other way round! Water makes the bottom look shallower, so a pool can be deeper than it looks. Take care near deep water.',
  parent:'Your child thinks things under water look deeper than they are, when they look shallower. This matters for safety near ponds, rivers and pools.',
  talk:'Ask: “If a pool looks one metre deep, could it be deeper? Which way does the water fool you?” Then agree: always check the depth with a grown-up first.'});
NEXT.misc({id:'lb-same-reflect',c:'lb-refract',
  kid:'Lots of people think refraction is the same as reflection. But reflection is light bouncing BACK off a surface, like in a mirror. Refraction is light going THROUGH a surface and turning because it changes speed.',
  parent:'Your child mixes up refraction (light going through a surface and bending) with reflection (light bouncing back).',
  talk:'Hold a spoon in water for refraction, and a torch at a mirror for reflection. Ask: “Which one goes through? Which one bounces back?”'});
NEXT.misc({id:'lb-bends-normal',c:'lb-refract',
  kid:'Lots of people think a ray always bends when it goes into water. But a ray that goes in along the normal, straight down, does not bend at all. It slows down, but it keeps its direction.',
  parent:'Your child thinks light always bends at a water surface, even when it hits the surface head on.',
  talk:'Ask: “A rickshaw rolls straight onto sand with both wheels at once. Does it turn?” (No: both wheels slow down together.) Light along the normal does the same.'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var NI={air:1,water:1.33,glass:1.5};                     /* how much each material slows the light (1 = no slowing) */
var ANG=[0,20,40,60];                                    /* the four angles the child can choose */
function bendDeg(n1,n2,a){var s=n1/n2*Math.sin(a*Math.PI/180);return s>1?null:Math.asin(s)*180/Math.PI;}   /* Snell’s law: null means the ray cannot get out */
function bendR(n1,n2,a){var d=bendDeg(n1,n2,a);return d===null?null:Math.round(d);}
function depthRatio(n,a){var w;if(a<1e-6)return 1/n;w=bendDeg(1,n,a)*Math.PI/180;return Math.tan(w)/Math.tan(a*Math.PI/180);}
var W40=bendR(1,NI.water,40),G40=bendR(1,NI.glass,40);   /* going in at 40 degrees: water 29, glass 25 */
var WO20=bendR(NI.water,1,20),GO20=bendR(NI.glass,1,20); /* coming out from 20 degrees: water 27, glass 31 */
var PCT_W=Math.round(100*depthRatio(NI.water,0));        /* straight down into water: 75 per cent as deep */

/* tiny pictures for the prediction buttons: a ray from the air hitting water, then leaving at three different angles */
function rayIcon(end){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="50" width="88" height="44" rx="8" fill="#9fd4f2"/><line x1="6" y1="50" x2="94" y2="50" stroke="#2a7bbd" stroke-width="3"/><line x1="50" y1="10" x2="50" y2="94" stroke="#6e4326" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M14 10 L50 50 L'+end+'" fill="none" stroke="#f2a31b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

NEXT.episode({
  id:'light-bend',title:'The Bent Straw',world:'wave',room:'3.2',scene:'park',
  concepts:['lb-refract','lb-seen'],
  words:['refraction','medium','transparent'],

  /* 1. the story hook: picks up from the flashing spanner. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The spanner looked SNAPPED! Khala Zara had dipped it into the clear glass of water on the picnic blanket, to rinse it. Under the water it bent sideways, like a broken biscuit. Mr Gurgle stared. It was HIS drinking glass.'},
    {who:'sami',face:'wow',say:'KHALA! You snapped your spanner! It was not me. I was standing over here the whole time. Mostly.'},
    {who:'narrator',say:'Zara lifted the spanner out. It was perfectly straight. She dipped it in again: SNAP, bent! She lifted it out: straight! Biscuit watched the glass with great suspicion, then dipped one paw in. The paw looked bent too.'},
    {who:'gurgle',face:'worry',say:'Hroo.'},
    {who:'noor',face:'think',say:'So the spanner is not broken. It only LOOKS broken. Like the straw in Sami’s lemonade, which always looks bent. I have read forty books, and not one of them explains it.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'The spanner is fine. Something strange happens to LIGHT at the water. Last time we watched light bounce off my spanner. Today we watch light go INTO water, with a torch, a glass block, a water tank and a striped straw.'},
    {who:'zara',face:'happy',say:'We aim a ray at the water, at a slant, and we watch. One rule: never shine a torch into anyone’s eyes. Not Sami’s, not Noor’s, and not Mr Gurgle’s, even though he blinks at everything.'},
    {who:'sami',face:'worry',say:'But what will the ray DO when it reaches the water? Go straight on? Turn one way? Turn the other way?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara shines a torch at a slant, from the air into a tank of water. The dashed line is the normal: it stands straight up from the surface. What will the ray do at the water? (Steeper means closer to the dashed line. Flatter means further from it.)',
    c:'lb-refract',truth:'toward',
    opts:[
      {k:'straight',label:'Straight on',icon:rayIcon('86 90')},
      {k:'toward',label:'Steeper',icon:rayIcon('60 92')},
      {k:'away',label:'Flatter',icon:rayIcon('96 68'),m:'lb-away-in'}
    ]
  },
  toyTip:'Press SHINE! and watch the ray hit the water, then try glass, other angles, the Experiment stepper and Show the normal and angles.',

  /* 3. the toy: a ray of light at a flat surface (3 experiments). Snell’s law is used inside, and the story quotes the same rounded numbers.
     Light dots move at the true ratio of speeds (air 1, water 0.75, glass 0.67), slowed right down so a child can watch them. */
  toy:function(api){
    var st=api.state;
    var SY=170,OX=260,BX=40,BW=440,BB=300,LT1=100,LT2=80,L2=112,VA=170,FX=300,DEP=110,TAL=Math.tan(35*Math.PI/180),LE=95,HOLD=.6;
    var MATN=['air','water','glass'],MATU=['AIR','WATER','GLASS'],MATS=['fast','slower','slower still'];
    var MODES=['Torch above','Lamp below','The straw'];
    var goBtn;
    ['happy','cheer','think','wow'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    st.mode=1;st.mat=2;st.ai=2;st.show=false;st.ang=40;st.phase='idle';st.t=0;st.clock=0;st.cel=0;st.hit=false;st.res='';
    st.runs=0;st.seen={};st.nudged=false;
    function nOf(){return NI[MATN[st.mat-1]];}
    function dist2(a,b){return Math.hypot(b.x-a.x,b.y-a.y);}
    function unit(a,b){var d=dist2(a,b)||1;return {x:(b.x-a.x)/d,y:(b.y-a.y)/d};}
    function reset(){st.phase='idle';st.t=0;st.hit=false;st.res='';st.good=false;}
    function change(){reset();SFX.pop();}
    reset();
    api.cleanup=function(){reset();};

    /* the whole picture of one ray: where it starts, where it bends, where it ends, and how fast it goes in each medium */
    function geo(){
      var th=st.ang,n=nOf(),r=th*Math.PI/180,sr=Math.sin(r),cr=Math.cos(r),g={mode:st.mode,th:th,n:n},f,fr,below=st.mode===2,n1,n2,L1,d1,d2;
      if(st.mode===3){
        /* the straw: light goes from the tip, up through the surface, to the eye */
        f=bendDeg(1,n,th);fr=f*Math.PI/180;
        g.P0={x:FX,y:SY+DEP};g.PM={x:FX+DEP*Math.tan(fr),y:SY};g.P2={x:g.PM.x+LE*sr,y:SY-LE*cr};
        g.v1=VA/n;g.v2=VA;g.a1=f;g.a2=th;g.tir=false;
        g.ratio=depthRatio(n,th);g.Fp={x:FX,y:SY+DEP*g.ratio};
      }else{
        n1=below?n:1;n2=below?1:n;
        f=bendDeg(n1,n2,th);g.tir=f===null;g.a1=th;g.a2=g.tir?null:f;
        L1=below?LT2:LT1;
        d1=below?{x:sr,y:-cr}:{x:sr,y:cr};
        if(g.tir)d2={x:sr,y:cr};
        else{fr=f*Math.PI/180;d2=below?{x:Math.sin(fr),y:-Math.cos(fr)}:{x:Math.sin(fr),y:Math.cos(fr)};}
        g.PM={x:OX,y:SY};g.P0={x:OX-d1.x*L1,y:SY-d1.y*L1};g.P2={x:OX+d2.x*L2,y:SY+d2.y*L2};g.d1=d1;g.d2=d2;
        g.v1=VA/n1;g.v2=g.tir?g.v1:VA/n2;
      }
      g.len1=dist2(g.P0,g.PM);g.len2=dist2(g.PM,g.P2);g.t1=g.len1/g.v1;g.t2=g.len2/g.v2;
      return g;
    }

    function go(){
      st.ang=ANG[st.ai];st.phase='run';st.t=0;st.hit=false;st.res='';SFX.whoosh();
    }
    function finish(){
      var g=geo(),th=ANG[st.ai],mode=st.mode,mat=st.mat,mn=MATN[mat-1],good=false,msg,pct,out=g.tir||g.a2===null?null:Math.round(g.a2),inn=Math.round(g.a1);
      st.phase='done';st.cel=1.4;st.runs++;
      if(mode===3){
        if(mat===1){msg='Straw in air: the light does not change medium, so it does not bend. The straw looks exactly where it is. Now try water or glass.';st.res='No change';SFX.almost();}
        else{
          pct=Math.round(100*g.ratio);good=true;st.res=th===0?'Looks shallow!':'Looks bent!';SFX.ding();
          if(th===0)msg='Looking straight down, the tip looks only <b>'+pct+'%</b> as deep as it really is. The dashed line is the real, straight straw. Try a bigger angle: then the bend is easier to see.';
          else msg='The straw LOOKS bent, and its tip looks only <b>'+pct+'%</b> as deep as it really is. The dashed line is the real, straight straw. Your eye follows the light straight back, so it puts the tip too high.';
        }
      }else if(mat===1){
        msg='Air into air: the light does not change medium, so the ray goes straight on. Try water or glass.';st.res='No change';SFX.almost();
      }else if(g.tir){
        msg='At '+th+'° the ray cannot get out of the '+mn+'. It bounces back inside, like in a mirror! Try a smaller angle.';st.res='Bounced back!';SFX.almost();
      }else if(th===0){
        msg='Along the normal, 0°: the ray changes speed but does NOT bend. Now tilt it with the Angle stepper.';st.res='No bend';SFX.almost();
      }else{
        good=true;SFX.ding();
        if(mode===1){msg='The torch was at <b>'+th+'°</b>. In the '+mn+' the ray is at <b>'+out+'°</b>: it bent TOWARDS the normal, because it slowed down.';st.res='Towards normal!';}
        else{msg='In the '+mn+' the ray was at <b>'+th+'°</b>. In the air it is at <b>'+out+'°</b>: it bent AWAY from the normal, because it sped up.';st.res='Away from normal';}
      }
      st.good=good;
      if(good){
        st.seen[mode]=true;if(mat===3)st.seen.glass=true;if(st.show)st.seen.show=true;
        if(!st.show&&!st.nudged){msg+=' Switch on “Show the normal and angles” to see the dashed line.';st.nudged=true;}
        else if(!st.seen[2]&&mode===1)msg+=' Next, try Experiment 2.';
        else if(!st.seen[3]&&mode!==3)msg+=' Then try Experiment 3.';
        api.ran({mode:mode,mat:mn,ang:th,inn:inn,out:out,runs:st.runs,sawBelow:!!st.seen[2],sawStraw:!!st.seen[3],sawGlass:!!st.seen.glass,sawShow:!!st.seen.show});
      }
      api.say(msg,'zara');
    }

    api.stepper('Experiment',1,3,1,function(v){st.mode=v;if(goBtn)goBtn.innerHTML=v===3?'👁 LOOK!':'🔦 SHINE!';change();});
    api.stepper('Angle of the ray',0,3,2,function(v){st.ai=v;change();});
    api.stepper('Material',1,3,2,function(v){st.mat=v;change();});
    goBtn=api.button('🔦 SHINE!',go,'go big');
    api.toggle('📐 Show the normal and angles',function(on){st.show=on;if(on)st.seen.show=true;SFX.pop();});

    api.onTick(function(dt){
      var tgt=ANG[st.ai],g;
      st.clock+=dt;if(st.cel>0)st.cel-=dt;
      if(st.phase==='idle'){st.ang+=(tgt-st.ang)*Math.min(1,dt*9);if(Math.abs(tgt-st.ang)<.05)st.ang=tgt;}
      else st.ang=tgt;
      if(st.phase==='run'){
        g=geo();st.t+=dt;
        if(!st.hit&&st.t>=g.t1){st.hit=true;SFX.swish();}
        if(st.t>=g.t1+g.t2+HOLD)finish();
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function halo(s,x,y,size,col,al){
      ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'left';
      ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(15,22,48,.75)';ctx.strokeText(s,x,y);
      ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.textAlign='left';
    }
    function posAt(g,a){
      var u;
      if(a<=g.t1){u=g.t1>0?a/g.t1:1;return {x:g.P0.x+(g.PM.x-g.P0.x)*u,y:g.P0.y+(g.PM.y-g.P0.y)*u};}
      u=clamp((a-g.t1)/g.t2,0,1);return {x:g.PM.x+(g.P2.x-g.PM.x)*u,y:g.PM.y+(g.P2.y-g.PM.y)*u};
    }
    function strokePoly(pts,col,w){
      var i;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke();
    }
    function background(){
      var g1=ctx.createLinearGradient(0,0,0,BB);g1.addColorStop(0,'#232c52');g1.addColorStop(1,'#46568a');
      ctx.fillStyle=g1;ctx.fillRect(0,0,520,BB);
      ctx.fillStyle='#8a5530';ctx.fillRect(0,BB,520,40);ctx.fillStyle='#a8683a';ctx.fillRect(0,BB,520,5);
    }
    function tank(){
      var m=st.mat,gr;
      if(m===2){
        gr=ctx.createLinearGradient(0,SY,0,BB);gr.addColorStop(0,'#5db8ee');gr.addColorStop(1,'#2a7bbd');
        ctx.save();rr2(BX,SY-30,BW,BB-SY+30,18);ctx.clip();ctx.fillStyle=gr;ctx.fillRect(BX,SY,BW,BB-SY);ctx.restore();
        ctx.strokeStyle='#d6eefa';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
        ctx.beginPath();ctx.moveTo(BX,SY-26);ctx.lineTo(BX,BB-18);ctx.arcTo(BX,BB,BX+18,BB,18);ctx.lineTo(BX+BW-18,BB);ctx.arcTo(BX+BW,BB,BX+BW,BB-18,18);ctx.lineTo(BX+BW,SY-26);ctx.stroke();
        line2(BX+3,SY,BX+BW-3,SY,'#e8f7ff',4);
      }else if(m===3){
        gr=ctx.createLinearGradient(0,SY,0,BB);gr.addColorStop(0,'#8fd6cf');gr.addColorStop(1,'#4e9fa0');
        rr2(BX,SY,BW,BB-SY,14);ctx.fillStyle=gr;ctx.fill();
        ctx.save();rr2(BX,SY,BW,BB-SY,14);ctx.clip();
        ctx.fillStyle='rgba(255,255,255,.18)';
        ctx.beginPath();ctx.moveTo(BX+60,SY);ctx.lineTo(BX+100,SY);ctx.lineTo(BX+30,BB);ctx.lineTo(BX-10,BB);ctx.closePath();ctx.fill();
        ctx.beginPath();ctx.moveTo(BX+130,SY);ctx.lineTo(BX+146,SY);ctx.lineTo(BX+116,BB);ctx.lineTo(BX+100,BB);ctx.closePath();ctx.fill();
        ctx.restore();
        rr2(BX,SY,BW,BB-SY,14);ctx.strokeStyle='#e6fbf8';ctx.lineWidth=4;ctx.stroke();
        line2(BX+8,SY+3,BX+BW-8,SY+3,'rgba(255,255,255,.9)',3);
      }else{
        line2(BX,SY,BX+BW,SY,'rgba(255,255,255,.55)',2.5,[10,8]);
      }
      halo('AIR: fast',BX+12,SY-12,18,'#ffffff','left');
      halo(MATU[m-1]+': '+MATS[m-1],BX+12,BB-12,18,'#ffffff','left');
    }
    function stick(x1,y1,x2,y2,al){
      ctx.save();ctx.globalAlpha=al;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);
      ctx.strokeStyle='#7a2b24';ctx.lineWidth=12;ctx.stroke();
      ctx.strokeStyle='#fff6dc';ctx.lineWidth=8;ctx.stroke();
      ctx.strokeStyle='#e2574c';ctx.lineWidth=8;ctx.lineCap='butt';ctx.setLineDash([10,10]);ctx.stroke();
      ctx.restore();
    }
    function strawDraw(g,mo){
      var S={x:FX-DEP*TAL,y:SY},U={x:S.x-100*TAL,y:SY-100},F={x:FX,y:SY+DEP};
      var Fc={x:F.x+(g.Fp.x-F.x)*mo,y:F.y+(g.Fp.y-F.y)*mo};
      stick(U.x,U.y,S.x,S.y,1);
      stick(S.x,S.y,Fc.x,Fc.y,.95);
      if(mo>0&&st.mat>1){
        ctx.globalAlpha=mo;line2(S.x,S.y,F.x,F.y,'#ffffff',3,[8,6]);ctx.globalAlpha=1;
        if(mo>.9){
          circ(Fc.x,Fc.y,9,'rgba(255,246,168,0)','#fff6a8',3);circ(F.x,F.y,9,'rgba(255,255,255,0)','#ffffff',3);
          halo(st.show?'Looks '+Math.round(100*g.ratio)+'% as deep':'Looks here',Fc.x-30,Fc.y+6,18,'#fff6a8','right');
          halo('Really here',F.x+18,F.y+6,18,'#ffffff','left');
        }
      }
    }
    function eyeDraw(g){
      var e=g.P2,u=unit(e,g.PM);
      ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.ellipse(e.x,e.y,19,12,0,0,7);ctx.fill();ctx.strokeStyle='#3a2418';ctx.lineWidth=3;ctx.stroke();
      circ(e.x+u.x*6,e.y+u.y*4,7,'#8a5530');circ(e.x+u.x*7,e.y+u.y*5,3.5,'#1c1210');circ(e.x+u.x*7-1.5,e.y+u.y*5-2,1.4,'#ffffff');
      line2(e.x-10,e.y-11,e.x-14,e.y-17,'#3a2418',2.5);line2(e.x,e.y-12,e.x,e.y-19,'#3a2418',2.5);line2(e.x+10,e.y-11,e.x+14,e.y-17,'#3a2418',2.5);
      halo('Your eye',e.x,e.y-26,17,'#ffffff','center');
    }
    function sourceDraw(g,on){
      var d=unit(g.P0,g.PM),ang=Math.atan2(d.y,d.x),lamp=st.mode===2;
      ctx.save();ctx.translate(g.P0.x,g.P0.y);ctx.rotate(ang);
      if(on){ctx.fillStyle='rgba(255,236,140,.35)';ctx.beginPath();ctx.arc(2,0,19,0,7);ctx.fill();}
      ctx.fillStyle=lamp?'#5d6b7c':'#e2574c';rr2(-46,-9,40,18,6);ctx.fill();ctx.strokeStyle=lamp?'#2d3641':'#7a2b24';ctx.lineWidth=2.5;ctx.stroke();
      ctx.fillStyle=lamp?'#8794a6':'#f2b134';ctx.beginPath();ctx.moveTo(-9,-9);ctx.lineTo(0,-14);ctx.lineTo(0,14);ctx.lineTo(-9,9);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle=on?'#fffbd0':'#efe6bd';ctx.beginPath();ctx.ellipse(0,0,3.5,10.5,0,0,7);ctx.fill();
      ctx.fillStyle=lamp?'#2d3641':'#7a2b24';rr2(-34,-12,10,4,2);ctx.fill();
      ctx.restore();
    }
    /* the ray: a glowing beam that grows at the speed of light in each medium, with light dots that bunch up where light is slower */
    function rayDraw(g,head){
      var pts=[g.P0],D=.3,ph=st.clock%D,j,age,p;
      if(head<=g.t1)pts.push(posAt(g,head));else{pts.push(g.PM);pts.push(posAt(g,head));}
      strokePoly(pts,'rgba(255,214,60,.38)',14);strokePoly(pts,'#ffd23f',6);strokePoly(pts,'#fff8d0',2.5);
      for(j=0;ph+j*D<=head;j++){age=ph+j*D;p=posAt(g,age);circ(p.x,p.y,5,'#ffffff','#e0a500',2);}
    }
    function arcAt(p,u,v,r,col){
      var a=Math.atan2(u.y,u.x),b=Math.atan2(v.y,v.x),d=b-a;
      while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
      if(Math.abs(d)<.02)return;
      ctx.strokeStyle=col;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.arc(p.x,p.y,r,a,a+d,d<0);ctx.stroke();
    }
    /* an arc between the normal and a ray, with its number beside the ray (sg = which side of the normal the ray is on; big angles put the number inside the wedge) */
    function angleMark(p,nrm,u,val,col,rad,sg){
      var a={x:-u.y,y:u.x},b={x:u.y,y:-u.x},out=(a.x*sg>=b.x*sg)?a:b,q=val>=50?{x:-out.x,y:-out.y}:out;
      arcAt(p,nrm,u,40,col);
      halo(val+'°',p.x+u.x*rad+q.x*26,p.y+u.y*rad+q.y*26+6,19,col,'center');
    }
    /* the idea overlay: the dashed normal, the two angles, and the path the light would take if it did not bend */
    function overlay(g,passed,shown){
      var pm=g.PM,nin=st.mode===1?{x:0,y:-1}:{x:0,y:1},nout={x:-nin.x,y:-nin.y},u1=unit(pm,g.P0),u2=unit(pm,g.P2),a1=Math.round(g.a1);
      line2(pm.x,SY-96,pm.x,SY+104,'rgba(255,255,255,.85)',2.5,[8,6]);
      if(st.mode===1)halo('normal',pm.x+28,SY-100,17,'#ffffff','left');else halo('normal',pm.x+16,st.mode===3?SY+76:SY+92,17,'#ffffff','left');
      if(st.mode===3){
        angleMark(pm,nout,u2,ANG[st.ai],'#ffb347',56,1);
        if(shown&&passed){arcAt(pm,nin,u1,40,'#8fe388');halo(a1+'°',pm.x+34,SY+46,19,'#8fe388','center');}
        if(shown&&passed&&st.mat>1)line2(g.P2.x,g.P2.y,g.Fp.x,g.Fp.y,'rgba(255,255,255,.8)',3,[2,7]);
        return;
      }
      angleMark(pm,nin,u1,ANG[st.ai],'#ffb347',st.mode===1?62:52,-1);
      if(shown&&passed&&!g.tir){
        if(st.mode===1){arcAt(pm,nout,u2,40,'#8fe388');halo(Math.round(g.a2)+'°',g.P2.x+10,g.P2.y+6,19,'#8fe388','left');}
        else angleMark(pm,nout,u2,Math.round(g.a2),'#8fe388',80,1);
        if(st.mat>1&&ANG[st.ai]>0)line2(pm.x,pm.y,pm.x+g.d1.x*56,pm.y+g.d1.y*56,'rgba(255,255,255,.7)',3,[2,7]);
      }
    }
    function statusText(){
      if(st.phase==='idle')return st.mode===3?'Press LOOK!':'Press SHINE!';
      if(st.phase==='run')return st.mode===3?'Looking…':'Shining…';
      return st.res||'Done!';
    }
    function captionText(){
      var m=st.mode;
      if(st.phase==='idle')return m===3?'Press LOOK! to see the straw':(m===2?'The lamp sits under the surface':'Tilt the torch, then press SHINE!');
      if(st.phase==='run')return m===3?'Light goes from the straw to your eye':'The dots show how fast the light goes';
      if(!st.show)return 'Try Show the normal and angles';
      return m===3?'Dashed: the real straw. Dotted: eye’s line':'Dashed: normal. Dotted: no bend';
    }

    api.onDraw(function(){
      var g=geo(),m3=st.mode===3,run=st.phase==='run',done=st.phase==='done',shown=run||done,total=g.t1+g.t2;
      var head=run?Math.min(st.t,total):(done?total:0),passed=shown&&head>=g.t1-1e-6,mo=0,s,face,bounce,age;
      if(m3&&shown)mo=done?1:clamp((st.t-total)/.6,0,1);
      background();tank();
      if(m3)strawDraw(g,mo);
      /* before the light is switched on: a faint aiming line */
      if(!shown){
        line2(g.P0.x,g.P0.y,g.PM.x,g.PM.y,'rgba(255,255,255,.55)',3,[6,6]);
        if(m3)line2(g.PM.x,g.PM.y,g.P2.x,g.P2.y,'rgba(255,255,255,.45)',3,[6,6]);
        circ(g.PM.x,g.PM.y,7+Math.sin(st.clock*5)*1.5,'rgba(255,255,255,.0)','rgba(255,255,255,.8)',2.5);
      }
      if(st.show)overlay(g,passed,shown);
      if(shown)rayDraw(g,head);
      /* a little flash where the light meets the surface */
      if(run&&passed){age=st.t-g.t1;if(age<.4)circ(g.PM.x,g.PM.y,8+age*40,'rgba(255,255,255,0)','rgba(255,255,255,'+(.9*(1-age/.4))+')',3);}
      if(g.tir&&done&&st.mode===2)halo('Bounces back inside!',g.PM.x+20,SY-16,18,'#ffe27a','left');
      if(m3){
        if(shown&&mo<1&&head>0)circ(g.P0.x,g.P0.y,9,'rgba(255,236,140,.55)');
        eyeDraw(g);
      }else sourceDraw(g,shown);
      /* the top bar and Biscuit */
      chip(MODES[st.mode-1]+'  '+ANG[st.ai]+'°',6,30,'left','rgba(255,253,246,.95)','#17395c',20);
      chip(statusText(),460,30,'right','rgba(255,253,246,.95)',done&&st.good?'#2e8a4f':'#17395c',18);
      face=run?'think':(done?(st.cel>0?'cheer':'happy'):'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0;
      s=ART.charSprite('biscuit',face,'');
      if(s.complete&&s.naturalWidth)ctx.drawImage(s,468,6-bounce,44,44);
      txt(captionText(),260,328,18,'#fff6e8','center');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,tail=' In the toy, a ray at 40° turned to <b>'+W40+'°</b> in water and <b>'+G40+'°</b> in glass. The dashed line is the {{normal}}, and the ray bent <b>towards</b> it.';
      if(p==='toward')return 'You guessed <b>steeper</b>, and you were right!'+tail;
      if(p==='straight')return 'You guessed <b>straight on</b>. Not this time!'+tail;
      return 'You guessed <b>flatter</b>. Not this time!'+tail;}},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Why? Light is slower in water and glass than in air. (My toy slows it down so you can watch the glowing dots get closer together.) A change of speed at a slant makes the ray change direction. That is called {{refraction}}.'},
    {who:'noor',face:'smug',say:'I read this in a book. Air, water and glass are all {{transparent}}: light passes through them and we see clearly. Each one is a {{medium}}, the stuff the light travels through. The bend happens where one medium meets the next.'},
    {who:'sami',face:'wow',holds:{sami:'rickshaw'},say:'Like my rickshaw! If it drives onto a thick rug at a slant, the wheel that reaches the rug first slows down. The other wheel is still fast, so the whole rickshaw swings round!'},
    {who:'zara',face:'happy',say:'Exactly! If BOTH wheels reach the rug together, nothing swings. That is the 0° ray: it slows down but does not bend. A mirror is different: it bounces light BACK. That is {{reflection}}. Refraction goes THROUGH.'},
    {who:'zara',face:'cheer',say:'Coming OUT is the opposite. The light speeds up again, so it bends <b>away</b> from the normal. Under water at 20°, the ray left at <b>'+WO20+'°</b>. Under glass at 20°, it left at <b>'+GO20+'°</b>. At 60° it bounced back inside!'},
    {who:'zara',face:'think',say:'Now the straw, and my spanner! Light from the part under water bends away from the normal as it leaves. Your brain thinks light goes straight, so it puts that part too high. It looks bent, but it stays straight.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So water makes things look <b>shallower</b>. Straight down in water, the straw’s tip looked <b>'+PCT_W+'%</b> as deep. From straight above, a 4 metre pool looks about 3 metres. It can be deeper than it looks: ask a grown-up before you jump in!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why is light slower in water than in air?',a:'Light is fastest in empty space: about 300,000 kilometres every second! In air it is almost as fast. In water it is about 225,000 km a second, and in glass about 200,000. Light has to pass through all the tiny {{particle|particles}} in the water or glass, and that holds it back a little. In my toy the light is slowed right down, so you can watch it.'},
    {q:'Why does my brain not notice that the light bent?',a:'Your brain cannot feel the bend. It always assumes light travels in a straight line. So it follows the light back, in a straight line, to where it seems to come from. That place is higher than the real straw, so the straw looks bent and shallow. The mirror trick was the same.'},
    {q:'So is a pool deeper than it looks? Can I jump in?',a:'No jumping! Water makes the bottom look shallower than it is. Looking straight down, it looks about '+PCT_W+'% as deep, so a 4 metre pool looks like 3 metres. If you are not sure how deep it is, ask a grown-up and never jump in.'},
    {q:'Why did my ray bounce back inside the water at 60°?',a:'Coming out, a ray bends away from the normal. A ray that is far from the normal bends so much that it cannot get out at all, so all of the light bounces back inside, like in a mirror. In the toy, a 40° ray got out of both water and glass, but a 60° ray did not. Shiny fibre cables use this trick to carry light along.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'lb-refract',uses:['medium'],q:'A ray of light goes from one medium, air, into another medium, water, at a slant. What does the light do at the surface?',
      opts:[{t:'It slows down and bends away from the normal',m:'lb-away-in'},'It slows down and bends towards the normal',{t:'It speeds up and bends towards the normal',m:'lb-faster'}],a:1,
      why:'Water is slower for light than air is. A ray that slows down at a slant turns towards the normal. In the toy, a ray at 40° turned to '+W40+'° in water.'},
    {type:'fill',c:'lb-refract',uses:['refraction'],q:'When a ray of light changes direction as it passes from one medium into another, it is called ___.',
      bank:[{t:'reflection',m:'lb-same-reflect'},'refraction','expansion'],a:'refraction',
      why:'Refraction is light bending as it goes through a surface into a new medium. Reflection is different: that is light bouncing back off a surface, like in a mirror.'},
    {type:'teach',c:'lb-seen',q:'(Biscuit asks: “Mrrow? Why did Khala’s spanner look snapped in the water?”) What do you teach her?',
      opts:[{t:'The water really bends anything dipped in it',m:'lb-really-bent'},{t:'The water works like a mirror and fools our eyes',m:'lb-same-reflect'},'Light bends at the surface, so it looks bent'],a:2,
      why:'The spanner is straight: Zara pulled it out whole. Light from the part under water bends at the surface, and your eyes follow it back in a straight line. That puts the spanner in the wrong place, so it looks bent.'},
    {type:'order',c:'lb-refract',q:'Light goes at different speeds in different media. Put these in order, from the FASTEST to the slowest.',
      items:['Air','Water','Glass'],
      why:'Light is fastest in air, slower in water and slowest in glass. The glowing dots in the toy got closest together in glass. That is why glass bends a ray the most: at 40°, water turned it to '+W40+'° but glass to '+G40+'°.'},
    {type:'num',c:'lb-seen',q:'A pool is 4 metres deep. Sami looks straight down into it from the edge. About how deep does it LOOK? Dial the number.',
      a:3,unit:'metres',min:0,max:6,step:1,wrong:{'5':'lb-pool-deeper','6':'lb-pool-deeper'},
      why:'Looking straight down, water looks about three quarters as deep as it is, so 4 metres looks like 3. In the toy, the straw’s tip looked '+PCT_W+'% as deep at 0°. A pool is deeper than it looks, so ask a grown-up before you jump in.'},
    {c:'lb-refract',q:'A ray of light hits the water surface exactly along the normal, at 0°. What happens to it?',
      opts:['It slows down but does not bend',{t:'It slows down and bends a little',m:'lb-bends-normal'},{t:'It speeds up and does not bend',m:'lb-faster'}],a:0,
      why:'The whole beam reaches the water at the same moment, so nothing swings round. It slows down but keeps its direction. In the toy, a ray at 0° stayed at 0°.'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {c:'lb-refract',uses:['refraction'],q:'A ray in the air makes 50° with the normal. It goes into water. Which could be its angle with the normal in the water?',
      opts:[{t:'65 degrees',m:'lb-away-in'},'35 degrees','50 degrees'],a:1,
      why:'Light slows down in water, so the ray bends towards the normal. That makes the angle with the normal smaller than 50°.'},
    {c:'lb-refract',uses:['refraction'],q:'A torch under water shines straight up, along the normal, into the air. What happens to the ray at the surface?',
      opts:[{t:'It speeds up and swings off to one side',m:'lb-bends-normal'},{t:'It bounces straight back down, like a mirror',m:'lb-same-reflect'},'It speeds up and carries on straight'],a:2,
      why:'Light speeds up as it leaves the water. But a ray along the normal does not bend, so it goes straight on.'},
    {type:'num',c:'lb-seen',q:'Looking straight down, water looks about three quarters as deep as it is. A diving pool is 8 metres deep. About how deep does it LOOK?',
      a:6,unit:'metres',min:0,max:16,step:1,
      why:'A quarter of 8 is 2, so three quarters of 8 is 6 metres. The pool is really deeper than it looks.'},
    {c:'lb-seen',q:'From a bridge, Noor sees a fish that seems to be just under the surface of a clear pond. Where is the fish really?',
      opts:['Deeper than it looks',{t:'Higher than it looks',m:'lb-pool-deeper'},'Just where it looks to be'],a:0,
      why:'Light from the fish bends as it leaves the water. Your brain traces it straight back, to a place higher than the real fish.'}
  ],

  /* extra questions used later as spaced warm-ups (must make sense without the toy) */
  recall:[
    {c:'lb-seen',q:'Sami looks into a clear stream from the bank. The stream is really 1 metre deep. How deep does it LOOK?',
      opts:[{t:'Exactly 1 metre, because light does not change'},{t:'Deeper than 1 metre',m:'lb-pool-deeper'},'Shallower than 1 metre'],a:2,
      why:'Light from the bottom bends away from the normal as it leaves the water. Your eyes follow it back in a straight line, so the bottom seems higher up. Streams can be deeper than they look, so take care.'},
    {type:'fill',c:'lb-refract',uses:['transparent'],q:'Clear glass, clean water and air all let light pass through, so we can see clearly. We call them ___ materials.',
      bank:['solid','transparent','reflective'],a:'transparent',
      why:'Transparent materials let light pass through so you can see clearly. Glass, clean water and air are all transparent. A mirror is different: it bounces the light back.'},
    {c:'lb-refract',q:'A ray of light is inside a glass block. It reaches the flat top at a slant and leaves into the air. What does it do as it comes out?',
      opts:[{t:'It bends towards the normal, as it did going in'},'It bends away from the normal and speeds up',{t:'It does not bend: only light going in bends'}],a:1,
      why:'Going in, light slows down and bends towards the normal. Coming out, it speeds up again and bends away from the normal. In the toy, a ray at 20° inside glass came out at '+GO20+'°.'},
    {type:'teach',c:'lb-refract',q:'(Biscuit asks: “Mrrow? Why does a ray of light turn when it goes into a bowl of water?”) What do you teach her?',
      opts:['Light slows down in water, so the ray turns',{t:'Light speeds up in water, so it swings round',m:'lb-faster'},{t:'The water bounces the ray back, like a mirror',m:'lb-same-reflect'}],a:0,
      why:'Light is slower in water than in air. When it slows down at a slant, the ray turns. It does not bounce back: it goes through. Bouncing back is reflection.'}
  ],

  gadget:{id:'straw',name:'Bent Straw',line:'Back home, Khala Zara hangs a striped straw in a little glass of water on the wall. “It looks snapped, but it is whole. It is the light that bends. And no, Sami, you may not drink the water. It is for the straw.”'},

  /* the cliffhanger: leads into chapter 4 (the rainbow in the glass) */
  next:{
    beats:[
      {who:'narrator',scene:'library',say:'The next evening Noor dragged everyone to the library to look up bending light. Zara had left the glass of water on the windowsill and gone to find a book. (Never look straight at the Sun. It can hurt your eyes!)'},
      {who:'narrator',say:'Golden sunlight slid sideways through the big window and the glass of water. And on a bookshelf, right beside the window, something small and glowing appeared: red, orange, yellow, green, blue. Biscuit sat down in front of it and stared.'},
      {who:'sami',face:'wow',say:'The rainbow! It is the SAME one! But there is no spanner here...'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Hmm. Only a glass of water, a beam of sunlight, and a rainbow. And light bends when it goes into water. Let us look MUCH more closely.'}
    ],
    teaser:'The rainbow is back, with no spanner in sight…'
  }
});
})();
