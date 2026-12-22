/* Physics Lab next: episode 4, "The Great Spanner Tug" (forces). Balanced forces and the resultant force.
   The finale of the serial "The Missing Spanner". Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'force',w:'force',say:'FORSS',room:'1.5',mean:'A push or a pull.',ex:'Sami uses a force to pull the rope.',root:'From Latin "fortis", which means "strong".',ur:'قوت',formal:'A push or a pull on an object. A force can change the speed, the direction or the shape of an object. Measured in newtons (N).'});
PL.word({id:'newton',w:'newton',say:'NYOO-tun',room:'1.5',mean:'The unit we use to measure force. The Earth pulls a small apple down with a force of about one newton.',ex:'Noor pulls the rope with a force of three newtons.',root:'Named after Isaac Newton, the great scientist who studied forces and how things move.',ur:'نیوٹن',formal:'The SI unit of force. Symbol: N.'});
PL.word({id:'balanced',w:'balanced',say:'BAL-unst',room:'1.5',mean:'Forces are balanced when they are equal and pull or push in opposite directions. They cancel each other out.',ex:'The rope did not move because the two pulls were balanced.',root:'From Latin "bilanx": "bi" means two and "lanx" means a flat dish. Think of the two dishes of a weighing scale.',ur:'متوازن',formal:'Forces are balanced when they are equal in size and opposite in direction. The resultant force is zero.'});
PL.word({id:'resultant-force',w:'resultant force',say:'ree-ZUL-tunt FORSS',room:'1.5',mean:'The one force that does the job of all the forces together. Pulls the same way add up. Pulls the opposite way take away.',ex:'The kids pulled with 9 newtons and the pigeons with 4, so the resultant force was 5 newtons.',root:'It comes from the word "result": what you are left with at the end.',ur:'حاصل قوت',formal:'The single force that has the same effect as all the forces acting on an object. For two opposite forces on a straight line, take the smaller from the bigger: it points the way of the bigger force. A resultant force can change the speed or the direction of an object.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'fo-balanced',name:'Balanced forces',world:'mfe',room:'1.5',
  sum:'When two forces are equal and pull or push in opposite directions, they cancel out. Both forces are still there, but how the thing moves does not change: a still thing stays still and a steadily moving thing keeps its steady speed.',
  dinner:'Two people pull a rope equally hard from opposite ends and it does not move. Are there any forces on the rope? (Yes, two. They cancel out.)',
  home:'Hang a small bag of rice from a rubber band on a hook or a door handle. The band stretches, then the bag hangs still. The Earth pulls the bag down and the band pulls it up, and they balance. Add a second bag: the band stretches more, then the bags hang still again.'});
NEXT.concept({id:'fo-resultant',name:'Resultant force',world:'mfe',room:'1.5',
  sum:'The resultant force is the one force that does the job of all the forces together. For two pulls in opposite directions, take the smaller from the bigger: it points the way of the bigger one. A resultant force makes things speed up, slow down or change direction.',
  dinner:'In a tug of war one team pulls with 9 newtons and the other with 6. Which way does the rope go, and how big is the left-over pull? (Towards the 9 N team, with 3 N.)',
  home:'Tie a ribbon in the middle of a long soft string. You and a friend each hold one end and pull gently. Pull equally and the ribbon stays in the middle. Now one of you pulls a little harder: the ribbon moves towards the harder puller.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'fo-bigger-wins',c:'fo-balanced',
  kid:'Lots of people think the bigger team always wins. But it is the bigger PULL that wins, not the bigger team. If both pulls are exactly equal, nobody wins and nothing moves.',
  parent:'Your child thinks the bigger or stronger-looking side wins a tug of war even when the two pulls are equal.',
  talk:'Ask: “If a big kid pulls gently and a small kid pulls hard, who wins?” What matters is the size of the pull, not the size of the person.'});
NEXT.misc({id:'fo-no-forces',c:'fo-balanced',
  kid:'Lots of people think “balanced” means there are no forces at all. But both forces are still there! They are just equal and opposite, so they cancel each other out.',
  parent:'Your child thinks that when nothing moves, no forces are acting. In fact two or more forces are acting and they cancel out.',
  talk:'Stretch a rubber band between your two hands and hold it still. Ask: “It is not moving. Are my hands pulling?” Then count the forces together.'});
NEXT.misc({id:'fo-add-opposite',c:'fo-resultant',
  kid:'Lots of people add the two pulls together. But when two pulls go in OPPOSITE directions they fight each other, so you take the small one away from the big one.',
  parent:'Your child adds the two forces even when they point in opposite directions, instead of taking the smaller from the bigger.',
  talk:'Use a tug of war: “8 newtons this way and 5 the other way. Do they help each other or fight each other?” Fighting means take away. Helping (same direction) means add.'});
NEXT.misc({id:'fo-stopped-no-force',c:'fo-balanced',
  kid:'Lots of people think a thing that is not moving has no forces on it. But a book on a table has forces: the Earth pulls it down and the table pushes it up. They are balanced.',
  parent:'Your child thinks a still object has no forces acting on it.',
  talk:'Point at a book on a table: “Is anything pushing or pulling it?” Find the two forces together: down from the Earth, up from the table.'});
NEXT.misc({id:'fo-heavier-drifts',c:'fo-balanced',
  kid:'Lots of people think the rope drifts a little toward the heavier person. But if the two pulls are exactly equal, the rope does not move at all, whoever is heavier.',
  parent:'Your child believes that with equal pulls the heavier person still “wins a bit”.',
  talk:'Ask: “If the two pulls are exactly the same, what is left over after they cancel?” (Nothing, so nothing moves.)'});
NEXT.misc({id:'fo-steady-needs-more',c:'fo-balanced',
  kid:'Lots of people think something moving at a steady speed needs a bigger push forwards than backwards. But then it would keep speeding up! At a steady speed the forces are balanced.',
  parent:'Your child thinks a steady speed needs a bigger forward force than backward force.',
  talk:'Ask: “If the push forward were bigger than the drag, what would happen to the speed?” (It would go up.) So at a steady speed the two must be equal.'});

var H={sami:''};
/* a tiny picture of the rope: where is the flag? (dx = how far it moved), arr = a little arrow underneath */
function ropeIcon(dx,arr){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><line x1="6" y1="62" x2="94" y2="62" stroke="#c9a15a" stroke-width="7" stroke-linecap="round"/>'
   +'<line x1="50" y1="22" x2="50" y2="84" stroke="#8a5530" stroke-width="3" stroke-dasharray="5 5"/>'
   +'<g transform="translate('+dx+' 0)"><line x1="50" y1="62" x2="50" y2="26" stroke="#6b4a2a" stroke-width="4"/><path d="M50 26 L74 34 L50 42Z" fill="#f2b134"/><circle cx="50" cy="62" r="5" fill="#6b4a2a"/></g>'+arr+'</svg>';
}

NEXT.episode({
  id:'tug-war',title:'The Great Spanner Tug',world:'mfe',room:'1.5',
  concepts:['fo-balanced','fo-resultant'],
  words:['force','newton','balanced','resultant-force'],

  /* 1. the story hook: a problem, not a lesson */
  hook:[
    {who:'narrator',holds:H,say:'Back on the roof, behind the water tank, Mr Gurgle sat on his nest. Under him, somewhere, was Khala Zara’s missing spanner. It had crashed in earlier. Now he would not move.'},
    {who:'zara',face:'think',holds:H,say:'Mr Gurgle, that spanner is mine. Please stand up. I will give you a whole roti.'},
    {who:'gurgle',say:'Hroo.'},
    {who:'zara',face:'smug',holds:H,say:'He said no. He also said something rude about my roti. I will not repeat it. Fetch the rope!'},
    {who:'narrator',holds:H,say:'Zara tied the middle of a long rope to the spanner’s scarf. (Yes, the spanner has a scarf. Do not ask.) Team Kids took one end. Then Mr Gurgle went “Hroo!” very loudly, and every pigeon in the street grabbed the other end.'},
    {who:'noor',face:'smug',holds:H,say:'A tug of war! Kids against pigeons! I have read about this in a book. The bigger team always wins. Obviously.'},
    {who:'zara',face:'happy',holds:H,say:'Let us measure, not guess. My spring balance reads every pull in newtons, N for short. Sami pulls 3 N. Noor pulls 3 N. I pull 5 N. Each pigeon pulls 1 N. Mr Gurgle pulls 2 N. He is not strong, just stubborn.'},
    {who:'sami',face:'worry',holds:H,say:'But who wins? Does the bigger team always win? And what if both sides pull EXACTLY the same?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami and Noor pull with <b>3 N</b> each. Mr Gurgle sits this one out, so it is <b>6 pigeons</b> pulling 1 N each. Zara blows the whistle. What happens to the flag on the rope?',
    c:'fo-balanced',truth:'still',
    opts:[
      {k:'kids',label:'Kids win',icon:ropeIcon(-22,'<path d="M62 88 H26 M36 78 L26 88 L36 98" fill="none" stroke="#3f87c9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),m:'fo-bigger-wins'},
      {k:'pigeons',label:'Pigeons win',icon:ropeIcon(22,'<path d="M38 88 H74 M64 78 L74 88 L64 98" fill="none" stroke="#7d6aa8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),m:'fo-bigger-wins'},
      {k:'still',label:'Nobody moves',icon:ropeIcon(0,'<path d="M36 82 H64 M36 94 H64" stroke="#5fa84f" stroke-width="5" stroke-linecap="round"/>')}
    ]
  },
  toyTip:'Press PULL!, then change the teams and pull again: can you drag the flag across the blue line?',

  /* 3. the toy: a tug of war */
  toy:function(api){
    var st=api.state;
    var CX=260,RY=248,PXM=42,FINM=2,DRAG=.5,PULLT=4,READY=.9,KFEET=272,GX=392,GN=2;
    var KIDS=[{who:'sami',n:3,x:40,name:'Sami'},{who:'noor',n:3,x:88,name:'Noor'},{who:'zara',n:5,x:136,name:'Zara'}];
    var PS=[[428,240],[428,288],[459,264],[459,240],[459,288],[490,264],[490,240],[490,288]];
    var PCOL=['#8e9aa6','#a3adb8','#7f8b97','#98a4b0','#8a95a1','#a8b1bc','#7b8793','#929eaa'];
    st.kids=2;st.pig=6;st.gur=false;st.show=false;
    st.sawEq=false;st.sawKids=false;st.sawPig=false;st.mission=false;
    st.phase='idle';st.cnt=0;st.t=0;st.x=0;st.v=0;st.net=0;st.kN=0;st.pN=0;st.res='';st.cross=false;st.cel=0;st.conf=[];
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    /* every face is made up front, so nobody blinks out of sight while a new picture loads */
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:ART.charSprite(who,'happy','');}
    ['sami','noor','zara'].forEach(function(w){['happy','smug','think','cheer','worry','wow'].forEach(function(f){ART.charSprite(w,f,'');});});
    ART.charSprite('gurgle','happy','');
    function kidsPull(k){var s=0;for(var i=0;i<k;i++)s+=KIDS[i].n;return s;}
    function pigPull(){return st.pig+(st.gur?GN:0);}
    function reset(){st.phase='idle';st.cnt=0;st.t=0;st.x=0;st.v=0;st.res='';st.cross=false;st.cel=0;st.conf=[];}
    api.cleanup=function(){reset();};
    function burst(x,y,cols,n,feather){
      for(var i=0;i<n;i++)st.conf.push({x:x,y:y,vx:(Math.random()-.5)*240,vy:-90-Math.random()*170,c:cols[i%cols.length],a:1,f:!!feather});
    }
    function react(res,c){
      if(res==='still')api.say('Look at the flag! Both teams pulled hard, but it did not move at all. Equal pulls. Spooky, no?','zara');
      else if(res==='kids'&&c)api.say(st.sawEq?'Across the blue line! Now switch on “Show the forces” and look at what is left over when the pulls are not equal.':'Across the blue line! Now try something sneaky: make both teams pull exactly the same. What will the flag do?','zara');
      else if(res==='kids')api.say('The flag crept towards Team Kids, but not across the line. A small difference pulls slowly. Try a bigger one!','zara');
      else if(c)api.say('The pigeons win this round! Mr Gurgle looks very pleased with himself. Can you beat him?','zara');
      else api.say('The flag crept towards the pigeons. A small difference pulls slowly. Add more kids!','zara');
    }
    function finish(c){
      st.phase='done';st.cross=c;st.v=0;
      var net=st.net,res=net>0?'kids':(net<0?'pigeons':'still'),fxp=CX-st.x*PXM;
      st.res=res;
      if(res==='still')st.sawEq=true;else if(res==='kids')st.sawKids=true;else st.sawPig=true;
      if(res==='kids'&&c){st.mission=true;st.cel=2.6;burst(fxp,RY-30,['#e2574c','#f2b134','#3f87c9','#5fa84f','#ffffff'],26,false);SFX.tada();}
      else if(res==='pigeons'&&c){st.cel=2.6;burst(fxp,RY-30,['#ffffff','#cfd6dd','#aab4bd'],18,true);SFX.coo();}
      else if(res==='still')SFX.almost();
      else SFX.ok();
      react(res,c);
      api.ran({kids:st.kN,pigs:st.pN,net:net,res:res,cross:c,sawEq:st.sawEq,sawKids:st.sawKids,sawPig:st.sawPig,mission:st.mission});
    }
    function go(){
      var k=kidsPull(st.kids),p=pigPull();
      reset();
      if(k===0&&p===0){api.say('Nobody is pulling! Add a kid or a pigeon first.','zara');return;}
      st.kN=k;st.pN=p;st.net=k-p;st.phase='count';st.cnt=READY;SFX.countdown(false);
    }
    api.stepper('Kids pulling',0,3,2,function(v){st.kids=v;reset();SFX.pop();});
    api.stepper('Pigeons pulling',0,8,6,function(v){st.pig=v;reset();SFX.pop();});
    api.toggle('🐦 Mr Gurgle joins (2 N)',function(on){st.gur=on;reset();SFX.pop();});
    api.button('💪 PULL!',go,'go big');
    api.toggle('🔍 Show the forces',function(on){st.show=on;});

    api.onTick(function(dt){
      if(st.phase==='count'){
        st.cnt-=dt;
        if(st.cnt<=0){st.phase='pull';st.t=0;st.x=0;st.v=0;SFX.countdown(true);}
      }else if(st.phase==='pull'){
        st.t+=dt;
        /* resultant force = kids minus pigeons. acceleration = force / 4, with a little drag so the flag never flies off */
        st.v+=(st.net/4-DRAG*st.v)*dt;st.x+=st.v*dt;
        if(st.net!==0&&Math.abs(st.x)>=FINM){st.x=st.x>0?FINM:-FINM;finish(true);}
        else if(st.t>=PULLT)finish(false);
      }
      if(st.cel>0)st.cel-=dt;
      st.conf.forEach(function(p){p.vy+=300*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a-=dt*.5;});
      st.conf=st.conf.filter(function(p){return p.a>0&&p.y<360;});
    });

    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function pigeon(x,y,col){
      ctx.save();ctx.translate(x,y);ctx.scale(.86,.86);
      ctx.fillStyle='rgba(60,40,20,.2)';ctx.beginPath();ctx.ellipse(0,0,15,4,0,0,7);ctx.fill();
      ctx.strokeStyle='#d98a8a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-3,-7);ctx.lineTo(-3,0);ctx.moveTo(5,-7);ctx.lineTo(5,0);ctx.stroke();
      ctx.fillStyle=shade2(col,-40);ctx.beginPath();ctx.moveTo(12,-19);ctx.lineTo(23,-14);ctx.lineTo(12,-9);ctx.closePath();ctx.fill();
      ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(2,-14,14,10,-.15,0,7);ctx.fill();
      ctx.fillStyle=shade2(col,-28);ctx.beginPath();ctx.ellipse(6,-14,8,6,-.15,0,7);ctx.fill();
      ctx.fillStyle=col;ctx.beginPath();ctx.arc(-9,-24,7,0,7);ctx.fill();
      ctx.fillStyle='#4fae9b';ctx.beginPath();ctx.ellipse(-6,-19,5,3,.4,0,7);ctx.fill();
      ctx.fillStyle='#f2c3a0';ctx.beginPath();ctx.moveTo(-15,-26);ctx.lineTo(-22,-23);ctx.lineTo(-15,-21);ctx.closePath();ctx.fill();
      ctx.fillStyle='#f29a4a';ctx.beginPath();ctx.arc(-11,-26,2.4,0,7);ctx.fill();
      ctx.fillStyle='#2b1d16';ctx.beginPath();ctx.arc(-11.6,-26,1.1,0,7);ctx.fill();
      ctx.restore();
    }
    function kidFace(i,on){
      if(!on)return 'happy';
      if(st.phase==='idle')return i===1?'smug':'happy';
      if(st.phase==='count')return 'think';
      if(st.net>0)return 'cheer';
      if(st.net<0)return 'worry';
      return st.phase==='done'?'wow':'worry';
    }
    function statusText(){
      if(st.phase==='idle')return 'Press PULL!';
      if(st.phase==='count')return 'Ready…';
      if(st.phase==='pull')return 'PULL!';
      if(st.res==='still')return 'Nobody moves!';
      if(st.res==='kids')return st.cross?'Kids win!':'Kids pull ahead';
      return st.cross?'Pigeons win!':'Pigeons pull ahead';
    }

    api.onDraw(function(){
      var fx=CX-st.x*PXM,slide=(fx-CX)*.12,pulling=st.phase==='pull',sh=pulling?Math.sin(st.t*24)*1.4:0;
      var won=st.phase==='done'&&st.cross?st.res:'';
      var bobK=st.cel>0&&won==='kids'?-Math.abs(Math.sin(st.cel*9))*8:0,bobP=st.cel>0&&won==='pigeons'?-Math.abs(Math.sin(st.cel*9))*8:0;
      var ry=RY+(pulling?Math.sin(st.t*30)*.8:0),kx=370+slide+sh,i;
      /* sky and rooftop floor */
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* centre line and the two finish lines */
      line2(CX-FINM*PXM,196,CX-FINM*PXM,304,'#3f87c9',5,[8,6]);
      line2(CX+FINM*PXM,196,CX+FINM*PXM,304,'#7d6aa8',5,[8,6]);
      line2(CX,196,CX,304,'#ffffff',4,[4,6]);
      /* Mr Gurgle's gang: strings first, then the birds from back to front */
      var order=[0,1,2,3,4,5,6,7].sort(function(a,b){return PS[a][1]-PS[b][1];});
      ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2;
      order.forEach(function(j){if(j<st.pig){ctx.beginPath();ctx.moveTo(kx,ry);ctx.lineTo(PS[j][0]+slide+sh-19,PS[j][1]+bobP-20);ctx.stroke();}});
      order.forEach(function(j){ctx.globalAlpha=j<st.pig?1:.16;pigeon(PS[j][0]+slide+sh,PS[j][1]+bobP,PCOL[j]);});
      ctx.globalAlpha=st.gur?1:.28;
      var gs=spr('gurgle','happy');
      if(gs.complete&&gs.naturalWidth)ctx.drawImage(gs,GX-28+slide+sh,226+bobP,56,56);
      chip('2 N',GX+slide+sh,218,'center','rgba(125,106,168,.92)','#ffffff');
      ctx.globalAlpha=1;
      /* Team Kids */
      KIDS.forEach(function(k,n){
        var on=n<st.kids,s=spr(k.who,kidFace(n,on));
        ctx.globalAlpha=on?1:.25;
        if(s.complete&&s.naturalWidth)ctx.drawImage(s,k.x-22+slide+(on?sh:0),KFEET-73+(on?bobK:0),44,73);
        chip(k.n+' N',k.x+slide,190,'center','rgba(63,135,201,.92)','#ffffff');
        txt(k.name,k.x+slide,298,17,'#4a2410','center');
      });
      ctx.globalAlpha=1;
      /* the rope, with the flag (the spanner's scarf) sliding along it */
      line2(14+slide+sh,ry+3,kx,ry+3,'rgba(60,30,10,.25)',8);
      line2(14+slide+sh,ry,kx,ry,'#c9a15a',7);
      ctx.strokeStyle='#9c7a3c';ctx.lineWidth=2;
      for(var rx=20+slide+sh;rx<kx-4;rx+=9){ctx.beginPath();ctx.moveTo(rx,ry-3);ctx.lineTo(rx+4,ry+3);ctx.stroke();}
      var wv=pulling?Math.sin(st.t*14)*3:0;
      ctx.strokeStyle='#6b4a2a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(fx,ry);ctx.lineTo(fx,ry-46);ctx.stroke();
      ctx.fillStyle='#f2b134';ctx.beginPath();ctx.moveTo(fx,ry-46);ctx.lineTo(fx+27,ry-40+wv);ctx.lineTo(fx+22,ry-34);ctx.lineTo(fx+27,ry-28-wv);ctx.lineTo(fx,ry-22);ctx.closePath();ctx.fill();
      ctx.fillStyle='#d99a1f';ctx.beginPath();ctx.moveTo(fx,ry-36);ctx.lineTo(fx+22,ry-34);ctx.lineTo(fx,ry-30);ctx.closePath();ctx.fill();
      circ(fx,ry,6,'#6b4a2a');
      /* words on the floor */
      txt(st.pig+(st.pig===1?' pigeon':' pigeons')+', 1 N each',512,326,17,'#4a2410','right');
      /* the top bar: who wins where, and what is happening */
      chip('KIDS WIN',63,33,'center','#3f87c9','#ffffff');
      chip('PIGEONS WIN',444,33,'center','#7d6aa8','#ffffff');
      chip(statusText(),260,34,'center','rgba(255,253,246,.95)','#17395c',20);
      /* the idea: arrows for each pull, and the pull that is left over */
      if(st.show){
        var k=kidsPull(st.kids),p=pigPull(),net=k-p;
        panel(6,48,508,122,'rgba(255,253,246,.94)');
        if(k>0)arrow(fx,92,fx-14*k,92,'#3f87c9',9);
        if(p>0)arrow(fx,92,fx+14*p,92,'#7d6aa8',9);
        txt('Kids '+k+' N',fx-8,74,18,'#3f87c9','right');
        txt('Pigeons '+p+' N',fx+8,74,18,'#7d6aa8','left');
        if(net!==0)arrow(fx,146,fx-14*net,146,'#e2574c',9);
        if(net>0)txt('Left over '+net+' N',fx-8,128,18,'#e2574c','right');
        else if(net<0)txt('Left over '+(-net)+' N',fx+8,128,18,'#e2574c','left');
        else txt('Left over 0 N',fx,128,18,'#e2574c','center');
        circ(fx,92,5,'#17395c');circ(fx,146,5,'#17395c');
      }
      /* confetti and feathers */
      st.conf.forEach(function(q){
        ctx.globalAlpha=Math.max(0,q.a);ctx.fillStyle=q.c;
        if(q.f){ctx.beginPath();ctx.ellipse(q.x,q.y,6,3,q.x*.05,0,7);ctx.fill();}
        else ctx.fillRect(q.x-3,q.y-3,7,7);
      });
      ctx.globalAlpha=1;
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:H,say:function(E){
      var p=E.pred,L=E.last||{},w=p==='kids'?'the <b>kids</b>':'the <b>pigeons</b>';
      var tail=L.sawEq?'You saw it yourself: equal pulls, and the flag did not move.':'When two teams pull exactly the same, the flag does not move, even if everyone pulls hard.';
      if(p==='still')return 'You guessed <b>nobody moves</b>, and you were right! '+tail;
      return 'You guessed '+w+' would win. Not this time! '+tail+' A guess is how every scientist starts.';}},
    {who:'noor',face:'worry',holds:H,say:'But both teams pulled HARD, and the flag did not move. Did the pulls just disappear?'},
    {who:'zara',face:'cheer',holds:H,say:'No! A push or a pull is called a {{force}}. We measure force in {{newton|newtons}}, named after Isaac Newton. One newton is about how hard the Earth pulls down on a small apple.'},
    {who:'zara',face:'smug',holds:H,say:'Nothing disappeared. Kids pulled one way, pigeons pulled the other way, both with the same force. Equal and opposite forces cancel out. We say they are {{balanced}}, so the flag stays still.'},
    {who:'sami',face:'wow',holds:H,say:'So balanced does NOT mean no forces! The forces are all still there. They just cancel each other out!'},
    {who:'zara',face:'cheer',holds:H,say:'Exactly! Balanced forces do not change how a thing moves. A still thing stays still. A thing moving steadily keeps its steady {{speed}}. To change that, the forces must be UNEQUAL.'},
    {who:'zara',face:'think',holds:H,say:'Kids pull 9 N, pigeons pull 4 N. Take the small pull from the big one: 9 − 4 = 5 N, towards the kids. That left-over is the {{resultant-force|resultant force}}. It makes things speed up, slow down or turn.'},
    {who:'narrator',holds:H,say:'Team Kids pulled 11 N. Mr Gurgle and all 8 pigeons pulled 10 N. Resultant: 1 N our way. Slowly the scarf crept closer. Then Mr Gurgle sneezed, lost his grip, and POP! The spanner shot out of the nest.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why do we take one pull AWAY from the other?',a:'Because pulls in opposite directions fight each other. If the kids pull 10 N and the pigeons pull 6 N, the pigeons undo 6 N of the kids’ pull. Only 4 N is left. Pulls in the SAME direction help each other, so those you add: 3 N + 3 N = 6 N.'},
    {q:'Why did the flag go faster when the pulls were very different?',a:'A bigger resultant force makes things speed up more quickly. Speeding up is called {{acceleration}}. A small left-over pull makes the flag speed up slowly. A big left-over pull makes it speed up fast. Equal pulls leave nothing over, so there is no speeding up.'},
    {q:'Can something move when the forces on it are balanced?',a:'Yes! Balanced forces mean the movement does not CHANGE. A rickshaw cruising at a steady {{speed}} has balanced forces: the push forward and the drag backwards (from the air and the road) are equal. It does not speed up or slow down.'},
    {q:'Does it matter if one team is bigger or heavier?',a:'Only the size of the PULL matters. A small kid pulling 5 N beats a big kid pulling 3 N. In a real tug of war, heavy people can grip the ground better, so they can pull harder. But it is the pull that counts, not the person.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'fo-balanced',q:'Sami and Noor pull a rope in opposite directions, both with 4 N. Noor is taller and older. What does the rope do?',
      opts:[{t:'Noor wins, because she is bigger',m:'fo-bigger-wins'},'Nobody wins: the rope does not move',{t:'It slides a little toward Noor',m:'fo-heavier-drifts'}],a:1,
      why:'The two pulls are equal, so they cancel out. Only the size of the pull matters, not who is bigger.'},
    {type:'fill',c:'fo-balanced',uses:['balanced'],q:'Two forces are equal but opposite, so they cancel out. We say the forces are ___.',
      bank:['resultant','faster','balanced','heavier'],a:'balanced',
      why:'Balanced forces are equal and opposite. Both are still there, but they cancel each other out.'},
    {type:'teach',c:'fo-balanced',q:'Biscuit asks: “Mrrow? Both teams pulled hard, but the rope did not move. WHY?” What do you teach her?',
      opts:[{t:'No forces. If nothing moves, nobody is pulling.',m:'fo-no-forces'},{t:'The bigger team pulled and the others gave up.',m:'fo-bigger-wins'},'Both pulled, but equal pulls cancel each other out.'],a:2,
      why:'Both teams really were pulling. The two forces were equal and opposite, so they cancelled out. Nothing was left over to move the rope.'},
    {type:'num',c:'fo-resultant',uses:['resultant-force','newton'],q:'Team A pulls a rope with 8 N. Team B pulls the other way with 5 N. What is the resultant force, in newtons?',
      a:3,unit:'N',min:0,max:15,step:1,wrong:{'13':'fo-add-opposite'},
      why:'Opposite pulls fight each other. Take the small one from the big one: 8 − 5 = 3 N, the way Team A pulls.'},
    {c:'fo-resultant',q:'Team Kids pull right with 7 N. The pigeons pull left with 12 N. What is the resultant force?',
      opts:['5 N to the left','5 N to the right',{t:'19 N to the left',m:'fo-add-opposite'}],a:0,
      why:'The pulls are opposite, so take away: 12 − 7 = 5 N. It points the way of the bigger pull, to the left.'},
    {type:'order',c:'fo-resultant',q:'Put these four tug of war games in order, from the SLOWEST flag to the FASTEST flag.',
      items:['Kids 5 N, pigeons 5 N','Kids 6 N, pigeons 4 N','Kids 9 N, pigeons 3 N','Kids 11 N, pigeons 0 N'],
      why:'The flag speeds up more when the left-over pull is bigger. The left-over pulls are 0 N, 2 N, 6 N and 11 N.'}
  ],

  /* extra practice, used only in review */
  more:[
    {type:'num',c:'fo-balanced',q:'Two teams pull a rope in opposite directions and it does not move. Team A pulls with 15 N. How hard does Team B pull?',
      a:15,unit:'N',min:0,max:40,step:1,
      why:'The rope stays still, so the pulls are balanced. Team B must pull with 15 N too.'},
    {c:'fo-balanced',q:'A boat moves at a steady speed. Its engine pushes it forward with 300 N. How big is the drag pulling it back?',
      opts:[{t:'Less than 300 N, or it could not keep moving',m:'fo-steady-needs-more'},'Exactly 300 N, so the forces are balanced',{t:'0 N, as a steady boat has no forces on it',m:'fo-no-forces'}],a:1,
      why:'A steady speed means balanced forces. The drag is as big as the push.'},
    {type:'num',c:'fo-resultant',q:'Sami and Noor both pull a sledge to the right, with 6 N each. Mr Gurgle pulls it left with 5 N. What is the resultant force?',
      a:7,unit:'N',min:0,max:25,step:1,
      why:'Pulls the same way add up: 6 + 6 = 12 N. Then take away the opposite pull: 12 − 5 = 7 N.'},
    {c:'fo-resultant',q:'A box on smooth ice is pulled left with 3 N and right with 10 N. What happens to it?',
      opts:[{t:'It speeds up to the right, with 13 N left over',m:'fo-add-opposite'},'It speeds up to the left, with 7 N left over','It speeds up to the right, with 7 N left over'],a:2,
      why:'The pulls are opposite, so take away: 10 − 3 = 7 N. It points the way of the bigger pull.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'fo-balanced',q:'A book lies still on a table. The Earth pulls it down. What does the table do?',
      opts:[{t:'Nothing. A still book has no forces on it.',m:'fo-stopped-no-force'},'It pushes the book up with an equal force.',{t:'It pushes up, but less than the Earth pulls down.'}],a:1,
      why:'The book stays still, so the forces are balanced. The table pushes up exactly as hard as the Earth pulls down.'},
    {type:'num',c:'fo-resultant',uses:['resultant-force'],q:'Sami pulls a toy cart to the left with 13 N. Noor pulls it to the right with 7 N. What is the resultant force, in newtons?',
      a:6,unit:'N',min:0,max:25,step:1,wrong:{'20':'fo-add-opposite'},
      why:'The pulls are opposite, so take away: 13 − 7 = 6 N, in the direction of the bigger pull.'},
    {type:'teach',c:'fo-balanced',q:'Biscuit asks: “Mrrow? A cyclist rides at a steady speed. Is the push forward bigger than the drag backward (from the air and the road)?” What do you teach her?',
      opts:['No. The push and the drag are equal, so they balance.',{t:'Yes. Moving things always need a bigger push forward.',m:'fo-steady-needs-more'},{t:'No. A cyclist moving steadily has no forces on her.',m:'fo-no-forces'}],a:0,
      why:'At a steady speed the forces are balanced. If the push were bigger, the cyclist would keep speeding up.'},
    {type:'fill',c:'fo-resultant',uses:['resultant-force'],q:'The one force that does the job of all the forces together is the ___ force.',
      bank:['balanced','steady','resultant'],a:'resultant',
      why:'The resultant force is what is left over when the forces are added up (or taken away from each other).'}
  ],

  gadget:{id:'spring',name:'Spring Balance',line:'Khala Zara hangs her spring balance on the wall. “It stretches more when the pull is bigger. Mr Gurgle, you may NOT hang from it. I want an honest reading.”'},

  /* the cliffhanger into the next adventure */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'',sami:''},say:'My spanner! My very own spanner! Come to Khala, you beautiful... OUCH!'},
      {who:'narrator',holds:H,say:'Zara dropped it. CLANG! She blew on her fingers and hopped on one leg. Biscuit watched with great interest.'},
      {who:'zara',face:'worry',holds:H,say:'It is HOT! But nobody lit a fire! WHO heated my spanner?'},
      {who:'gurgle',say:'Hroo-hoo-hoo. (Mr Gurgle is whistling. Pigeons cannot whistle. He is trying very hard to look innocent.)'}
    ],
    teaser:'Who heated the spanner, if nobody lit a fire?',to:'hot-particles'
  }
});
})();
