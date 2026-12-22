/* Physics Lab: World 5 chapter 7 of 7, "Safe and Useful" (ionising rays, dose, time / distance / shielding, and the careful uses).
   The finale of the serial "The Case of the Clicking Counter". World 5 "Inside the Atom", room 5.2.
   Story first, then the toy, then the words. A calm, careful chapter: nobody touches, keeps, collects or opens anything radioactive. */
(function(){
/* ---------- the word this episode introduces ---------- */
PL.word({id:'ionising',w:'ionising',say:'EYE-uh-nye-zing',room:'5.2',mean:'Able to knock electrons out of atoms. Alpha, beta and gamma rays and X-rays are ionising, and too much of them can damage living cells.',ex:'The ionising rays from the capsule are invisible, so Zara keeps her distance and wears a badge.',root:'An “ion” is an atom that has lost or gained electrons, so it has a charge. The word comes from a Greek word that means “going”. Ionising means “making ions”.',ur:'آئنائزنگ (الیکٹران نکال دینے والی)',formal:'Ionising radiation has enough energy to remove electrons from atoms, leaving charged atoms or molecules called ions. Alpha particles, beta particles, gamma rays and X-rays are ionising. In living things, a large dose of ionising radiation can damage or kill cells, or change DNA, so doses are kept as small as possible by limiting the time, increasing the distance and using shielding. Ionisation of a gas is also how a Geiger counter detects radiation and how an ionisation smoke alarm works.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'sy-ionising',name:'Ionising rays: harm, dose and safe use',world:'atom',room:'5.2',
  sum:'The rays from radioactive things are ionising: they have enough energy to knock electrons out of atoms, and a big dose can damage living cells. The danger depends on the DOSE. The tiny natural background dose is normal and very low risk. Radioactive does not mean glowing, and being near a sealed source does not make you radioactive. Children never touch, keep or look for radioactive things, and nobody opens a smoke alarm. Trained adults use small, careful doses to do useful jobs: smoke alarms, hospital tracers and cancer treatment, sterilising instruments, thickness gauges.',
  dinner:'A smoke alarm has a tiny radioactive part inside. How does it work, and why must nobody ever open it? (The sealed source ionises the air so a small current flows. Smoke gets in the way and the current drops, so the alarm sounds. The source is safe while it stays sealed inside.)',
  home:'With a grown-up, find the smoke alarm in your home and press its test button to hear it beep. Never open it or take it apart. Then talk about sunshine: a little is fine, too much burns, so we use a hat (shielding), shade (distance) and less time outside. A similar set of three ideas keeps people safe from radioactive rays.'});
NEXT.concept({id:'sy-rules',name:'Dose, time, distance and shielding',world:'atom',room:'5.2',
  sum:'Dose = dose rate × time. To keep a dose small: spend less TIME, stay further away (DISTANCE) or put SHIELDING in the way. In the toy, capsule C gave 16, 4 and 1 units a minute at 1, 2 and 4 metres (twice as far, a quarter of the rate), and each lead sheet halved the rate, but never to zero. These are pretend toy numbers, and a real shield depends on its thickness. Zara’s limit was 20 units: 4 minutes at 1 m gave 64 units, too much, but 4 minutes at 2 m gave 16.',
  dinner:'You stand next to a campfire, then you stand twice as far away. What happens to the warmth you feel, and why? (It gets much weaker: the heat spreads out over a bigger space. Rays from a small source spread out in the same way, so twice as far gives a quarter.)',
  home:'In a dark room, with a grown-up, shine a torch at a wall from 1 metre, then from 2 metres. The circle of light gets bigger and fainter, because the same light is spread over a bigger area. Rays that spread out from a small source do the same thing. Never play with real radioactive things.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'sy-glow',c:'sy-ionising',
  kid:'Lots of people think radioactive things glow in the dark. But most radioactive things look completely ordinary, like capsule C, a plain little silver capsule. We cannot see, hear or smell the rays. Only a Geiger counter can tell us that they are there.',
  parent:'Your child may think radioactive means glowing, because of films and cartoons.',
  talk:'Ask: “If a rock looked perfectly ordinary, how could we find out whether it was radioactive?” (We would need a Geiger counter and a grown-up expert.)'});
NEXT.misc({id:'sy-catch',c:'sy-ionising',
  kid:'Lots of people think standing near a sealed radioactive source makes you radioactive too. But the capsule keeps its radioactive atoms sealed inside. Its rays can reach you, and that counts as a dose, but they do not turn you into a source. You do not become a torch by standing in torchlight.',
  parent:'Your child may think that being near a sealed radioactive source makes a person radioactive.',
  talk:'Ask: “If you stand in the light of a torch, do you start giving out light? What is different about a sealed capsule?”'});
NEXT.misc({id:'sy-keep',c:'sy-ionising',
  kid:'Lots of people think it is fine to pick up, keep or collect radioactive things if they look small or old. But only trained grown-ups handle them, with tongs, boxes and rules. If you ever see a radiation warning sign, stay away and tell a grown-up.',
  parent:'Your child may think a small or old radioactive object is safe to pick up, keep or collect.',
  talk:'Ask: “If you find something with a yellow warning sign, who should you tell? Why do we not even touch it to check?”'});
NEXT.misc({id:'sy-open-alarm',c:'sy-ionising',
  kid:'Lots of people think it is safe to open a smoke alarm and look at the tiny radioactive part. But that part is only safe because it is sealed inside. Nobody should open a smoke alarm. If one is old or broken, give it to a grown-up.',
  parent:'Your child may think taking a smoke alarm apart is harmless because the radioactive part is tiny.',
  talk:'Ask: “Why is a sealed case important? Who should change an old smoke alarm?”'});
NEXT.misc({id:'sy-any-bad',c:'sy-ionising',
  kid:'Lots of people think any ray at all, even the tiniest, is dangerous. But the danger depends on the DOSE. The tiny natural background dose on the roof is normal everywhere, and the risk from it is very low. A big dose is the problem, like too much sunshine.',
  parent:'Your child may think every bit of radioactive radiation is dangerous, even the tiny natural background.',
  talk:'Ask: “A little sunshine is fine, but a whole day in the hot sun can burn. How is that like the dose of rays?”'});
NEXT.misc({id:'sy-lead-all',c:'sy-rules',
  kid:'Lots of people think lead stops ALL the rays. But in the toy each lead sheet only HALVES the rate: 16, 8, 4, 2 units a minute at 1 m. Lead cuts gamma rays a lot, but some always get through, so the dose is never exactly zero.',
  parent:'Your child may think a lead shield stops every ray, so any lead at all means no dose.',
  talk:'Ask: “If every sheet halves the rays, how many sheets would it take to reach exactly zero? What does that tell us?” (It never quite gets there.)'});
NEXT.misc({id:'sy-dist-half',c:'sy-rules',
  kid:'Lots of people think twice as far gives half as much. But the rays spread out into a bigger and bigger space, so twice as far gives a QUARTER. In the toy, the rate went 16, 4, 1 units a minute at 1 m, 2 m and 4 m.',
  parent:'Your child may think doubling the distance halves the dose rate, instead of cutting it to a quarter.',
  talk:'Ask: “Hold a torch 1 metre from a wall, then 2 metres. The circle of light gets bigger. Why is each part of it fainter?”'});
NEXT.misc({id:'sy-time-ignore',c:'sy-rules',
  kid:'Lots of people think only the distance and the shield matter, and that the time makes no difference. But dose = rate × time. Twice as long means twice the dose. In the toy, 4 minutes at 1 m gave 64 units, and 2 minutes gave 32.',
  parent:'Your child may think how long you stay does not change your dose, only where you stand.',
  talk:'Ask: “You stand in the sun for 5 minutes, or for 5 hours. Which gives the bigger dose? Why do we stay in the shade at midday?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   Capsule C (gamma): the dose rate is 16, 4 and 1 units a minute at 1, 2 and 4 metres (twice as far, a quarter).
   Each lead sheet halves the rate. Dose = rate x minutes. Zara's limit for one job is 20 units (toy numbers).
   Default: 1 m, 4 minutes, no lead = 64 units. The three predict cases, all at 4 minutes: half the time (2 min at 1 m) = 32;
   one lead sheet at 1 m (8 a minute) = 32; twice as far (2 m, 4 a minute) = 16. Only 2 m is under the limit of 20.
   TOY SIMPLIFICATIONS (said in the story): the units are pretend; "each sheet halves it" is a toy rule (a real shield depends on its
   metal and thickness); "twice as far gives a quarter" is the real rule for a small source in open air (the picture is flat). */
var LIM=20;
function fm(x){return String(Math.round(x*1000)/1000);}

/* tiny pictures for the prediction buttons */
function predIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',ray='stroke="#c23b8f" stroke-width="3" stroke-linecap="round" fill="none"';
  if(kind==='time'){
    s+='<rect x="43" y="4" width="14" height="9" rx="2" fill="#6b7480"/><circle cx="50" cy="46" r="31" fill="#fff6dc" stroke="#6b7480" stroke-width="4"/><path d="M50 46 L50 19 A27 27 0 0 1 50 73Z" fill="#2e8a4f" opacity=".5"/><path d="M50 46 L50 22" stroke="#17395c" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="46" r="3.5" fill="#17395c"/><rect x="14" y="82" width="72" height="16" rx="8" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="95" text-anchor="middle" font-size="15" font-weight="800" fill="#2e6b2e" font-family="Quicksand, sans-serif">2 min</text>';
  }else if(kind==='lead'){
    s+='<rect x="6" y="40" width="22" height="16" rx="8" fill="#9aa6b2" stroke="#5d6b79" stroke-width="3"/><path d="M30 44 Q36 40 42 44 M30 48 Q36 44 42 48 M30 52 Q36 48 42 52" '+ray+'/><rect x="46" y="14" width="12" height="68" rx="3" fill="#7d8fa3" stroke="#4a5b6c" stroke-width="3"/><path d="M60 48 Q64 45 68 48" '+ray+'/><circle cx="82" cy="36" r="8" fill="#f2c9a0" stroke="#b9774a" stroke-width="2"/><rect x="73" y="46" width="18" height="30" rx="6" fill="#2a9d8f"/><rect x="14" y="84" width="72" height="14" rx="7" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="96" text-anchor="middle" font-size="14" font-weight="800" fill="#4a5b6c" font-family="Quicksand, sans-serif">1 sheet</text>';
  }else{
    s+='<rect x="4" y="38" width="22" height="16" rx="8" fill="#9aa6b2" stroke="#5d6b79" stroke-width="3"/><path d="M28 62 L82 62" stroke="#17395c" stroke-width="3" stroke-linecap="round"/><path d="M28 56 L28 68 M55 58 L55 66 M82 56 L82 68" stroke="#17395c" stroke-width="3" stroke-linecap="round"/><circle cx="82" cy="30" r="8" fill="#f2c9a0" stroke="#b9774a" stroke-width="2"/><rect x="73" y="40" width="18" height="16" rx="6" fill="#2a9d8f"/><rect x="14" y="80" width="72" height="16" rx="8" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="94" text-anchor="middle" font-size="15" font-weight="800" fill="#17395c" font-family="Quicksand, sans-serif">2 m</text>';
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'atom-safety',title:'Safe and Useful',world:'atom',guest:'meher',scene:'garage',room:'5.2',
  concepts:['sy-ionising','sy-rules'],
  words:['ionising'],

  /* 1. the story hook: starts from Zara's NO. A problem, not a lecture */
  hook:[
    {who:'narrator',say:'Zara’s NO was so loud that Biscuit shot under the workbench and Mr Gurgle dropped his crumb. Sami’s hand froze in the air, just over the red line. Zara swept capsule C into the lead box with her tongs. Clunk went the lid.'},
    {who:'zara',face:'worry',say:'Sami, I am not cross. I am scared FOR you. These capsules are for trained grown-ups only, with tongs, lead boxes and rules. No child ever touches them, keeps them, or goes looking for things like them. Never.'},
    {who:'sami',face:'worry',say:'But Khala, it was a plain little silver capsule! It was not glowing or smoking or anything. How can something so boring be dangerous?'},
    {who:'noor',face:'smug',say:'{{radioactive|Radioactive}} does not mean glowing, Sami. That is mostly in cartoons. Real radioactive things look quite ordinary. We cannot see, hear or smell the rays. Only a {{geiger-counter|Geiger counter}} can tell.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Noor is right, and that is the puzzle: our eyes cannot judge this danger, so we use rules and numbers. Mrs Bhatti collects the capsules tomorrow. Tonight I check capsule C’s seal: 1 metre away, for about 4 minutes.'},
    {who:'meher',face:'think',say:'I heard the shout from the door! Dr Meher, from the museum. Zara asked me to pop by tonight. We never trust our eyes with rays. We trust badges and counters.'},
    {who:'sami',face:'wow',say:'You will stand so CLOSE to it, Khala? Will you become radioactive too? Will you glow in the dark? Biscuit could use you as a night-light!'},
    {who:'narrator',say:'Biscuit peeked out and looked at Zara very carefully. Mr Gurgle hopped to the far corner of the garage, as far away as he could get. “Hroo.” (Translation: “I am only practising my distance. For science.”)'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'No glowing, I promise! But rays WILL reach me, so I wear this badge. It adds up my dose: how much of the rays my body takes in. My limit for one job is 20 units (toy numbers, to keep sums easy).'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s check takes <b>4 minutes</b> at <b>1 metre</b> from capsule C. With nothing in the way, that gives her <b>64 units</b>. Her limit is <b>20</b>. Which ONE change gets her under 20?',
    c:'sy-rules',truth:'far',
    opts:[
      {k:'time',label:'Work half as long (2 minutes)',icon:predIcon('time')},
      {k:'lead',label:'Put one sheet of lead in the way',icon:predIcon('lead'),m:'sy-lead-all'},
      {k:'far',label:'Stand twice as far (2 metres)',icon:predIcon('far')}
    ]
  },
  toyTip:'Set the distance, the minutes and the lead sheets, then press START THE CHECK and watch Zara’s badge fill up. Change ONE thing at a time. Then try “Show the numbers”.',

  /* 3. the toy: keep Zara safe near capsule C. Pretend numbers (units), so the sums are easy.
     Dose rate with no lead: 16, 4, 1 units a minute at 1, 2 and 4 metres (each doubling of distance cuts it to a quarter).
     Each lead sheet halves the rate (so 16, 8, 4, 2 at 1 m). Dose = rate x minutes. Zara's limit is 20 units.
     One minute of story time passes in 0.6 seconds on screen. The picture is flat: the real rays spread out in every direction, which is why the dots grid (shown with "Show the numbers")
     has 16 dots at 1 m, 4 at 2 m and 1 at 4 m.
     api.ran() fires once the child has finished two checks with different settings. */
  toy:function(api){
    var st=api.state;
    var DM=[1,2,4],R0=[16,4,1],BMAX=40,MS=.6,X0=50,PXM=90,FLOOR=232,ZW=72,ZH=120;
    var SHX=[82,91,100],SHW=6,SHTOP=140;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',GREEN='#2e8a4f',RED='#c0392b',MUTE='#46647f',GAMMA='#c23b8f',BROWN='#7a4a12';
    ['happy','think','cheer','worry','wow'].forEach(function(f){ART.charSprite('zara',f,'');});
    ['happy','cheer','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.di=1;st.min=4;st.sh=0;st.show=false;st.runs=0;st.clock=0;st.zx=X0+PXM*DM[0];
    st.sigs={};st.seenD={};st.seenSh=false;st.sawOver=false;st.sawSafe=false;
    function rate(){return R0[st.di-1]/Math.pow(2,st.sh);}
    function total(){return rate()*st.min;}
    function nowDose(){return st.ph==='idle'?0:(st.ph==='done'?total():rate()*st.e);}
    function fm1(x){return String(Math.round(x*10)/10);}
    function un(x){return x===1?'unit':'units';}
    function reset(){st.ph='idle';st.e=0;st.crossed=false;st.ck=0;st.cel=0;}
    reset();
    api.cleanup=function(){reset();};

    function go(){reset();st.ph='run';SFX.swish();}
    function changed(){reset();SFX.pop();}

    /* what Zara says when a check is over, always with the exact numbers the toy showed */
    function finish(){
      var r=rate(),d=total(),over=d>LIM,sig=st.di+'|'+st.min+'|'+st.sh,msg,where;
      st.ph='done';st.runs++;st.sigs[sig]=1;st.seenD[st.di]=true;
      if(st.sh>0)st.seenSh=true;
      if(over)st.sawOver=true;else st.sawSafe=true;
      where=DM[st.di-1]+' m'+(st.sh?' with '+st.sh+' lead sheet'+(st.sh>1?'s':''):'');
      msg='At '+where+' the rate is <b>'+fm(r)+' '+un(r)+' a minute</b>. Dose = '+fm(r)+' × '+st.min+' min = <b>'+fm(d)+' '+un(d)+'</b>. ';
      if(over)msg+=(d>=3*LIM?'Way over my limit of 20! ':'Over my limit of 20! ')+'Change ONE thing (distance, minutes or lead) and check again.';
      else if(d===LIM)msg+='Exactly on my limit of 20, so it is still allowed. Can you find a smaller dose?';
      else msg+='Under my limit of 20: safe! '+(st.runs<3?'Now change something else and compare.':'Which change helped the most?');
      if(!over){st.cel=1.6;SFX.ding();}
      api.say(msg,'zara');
      if(Object.keys(st.sigs).length>=2)api.ran({di:st.di,m:st.min,s:st.sh,rate:r,dose:d,over:over,
        saw:{far:!!(st.seenD[2]||st.seenD[3]),lead:st.seenSh,over:st.sawOver,safe:st.sawSafe}});
    }

    api.stepper('Distance (1, 2, 4 m)',1,3,1,function(v){st.di=v;changed();});
    api.stepper('Minutes',1,10,4,function(v){st.min=v;changed();});
    api.stepper('Lead sheets',0,3,0,function(v){st.sh=v;changed();});
    api.button('▶ START THE CHECK',go,'go big');
    api.toggle('🔢 Show the numbers',function(on){st.show=on;SFX.pop();});

    api.onTick(function(dt){
      var tg;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      tg=X0+PXM*DM[st.di-1];
      st.zx+=(tg-st.zx)*Math.min(1,dt*7);
      if(Math.abs(tg-st.zx)<.3)st.zx=tg;
      if(st.ph==='run'){
        st.e+=dt/MS;
        st.ck+=rate()*.25*dt/MS;                                  /* a gentle clicking, faster when the rate is bigger */
        if(st.ck>=1){st.ck=0;SFX.unwind();}
        if(!st.crossed&&rate()*st.e>LIM){st.crossed=true;SFX.almost();}
        if(st.e>=st.min){st.e=st.min;finish();}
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
    function mixc(a,b,t){t=clamp(t,0,1);var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);function ch(s){return Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t);}return 'rgb('+ch(16)+','+ch(8)+','+ch(0)+')';}
    function badgeCol(d){
      if(d<=10)return mixc('#fffdf6','#ffe36e',d/10);
      if(d<=20)return mixc('#ffe36e','#ff9a3c',(d-10)/10);
      return mixc('#ff9a3c','#d6342a',(d-20)/15);
    }

    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,FLOOR),x,y;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,FLOOR);
      ctx.fillStyle='rgba(150,100,50,.12)';
      for(x=18;x<520;x+=26)for(y=114;y<FLOOR-10;y+=26)ctx.fillRect(x,y,3,3);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,FLOOR,520,108);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,FLOOR,520,5);
    }
    function drawRuler(){
      var k,x,lab;
      line2(X0,238,X0+PXM*4+4,238,'#fff6e0',3);
      for(k=0;k<=4;k++){
        x=X0+PXM*k;line2(x,233,x,243,'#fff6e0',3);
        if(k===3)continue;
        lab=k===0?'0':DM[k===4?2:k-1]+' m';
        if(k>0&&st.show)lab+=': '+R0[k===4?2:k-1];
        txt(lab,x,257,17,'#fff6e0','center');
      }
    }
    function drawTable(){
      rr2(8,208,70,10,3);ctx.fillStyle='#a8683a';ctx.fill();ctx.strokeStyle='#6b4a2a';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#8a5530';ctx.fillRect(14,218,8,14);ctx.fillRect(64,218,8,14);
      rr2(30,174,40,34,14);ctx.fillStyle='#9aa6b2';ctx.fill();ctx.strokeStyle='#5d6b79';ctx.lineWidth=3;ctx.stroke();
      rr2(36,178,28,7,3);ctx.fillStyle='rgba(255,255,255,.45)';ctx.fill();
      txt('C',50,199,22,'#ffffff','center');
      txt('gamma',42,164,17,BROWN,'center');
    }
    function drawSheets(){
      var i;
      for(i=0;i<st.sh;i++){
        rr2(SHX[i],SHTOP,SHW,FLOOR-SHTOP,2);ctx.fillStyle='#7d8fa3';ctx.fill();ctx.strokeStyle='#4a5b6c';ctx.lineWidth=2;ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(SHX[i]+1,SHTOP+3,2,FLOOR-SHTOP-6);
      }
      if(st.show&&st.sh>0)txt('÷2',94,134,17,INK,'center');
    }
    /* eight wavy rays leave the capsule; each lead sheet stops every other one that reaches it */
    function drawRays(){
      var n=st.sh,endX=st.zx-26,j,r,x0,x1,x,y0,pw,first,flash;
      ctx.lineCap='round';ctx.lineJoin='round';
      ctx.globalAlpha=st.ph==='run'?1:.6;
      for(j=0;j<=n;j++){
        x0=j===0?70:SHX[j-1]+SHW;
        x1=j===n?endX:SHX[j];
        pw=Math.pow(2,j);
        for(r=0;r<8;r+=pw){
          y0=174+r*4.6;first=true;
          ctx.beginPath();
          for(x=x0;x<=x1;x+=3){
            if(first){ctx.moveTo(x,y0+1.8*Math.sin((x-st.clock*80)*.38));first=false;}
            else ctx.lineTo(x,y0+1.8*Math.sin((x-st.clock*80)*.38));
          }
          ctx.strokeStyle=GAMMA;ctx.lineWidth=2.2;ctx.stroke();
          if(j===n)circ(x1+1,y0,2.6,GAMMA);
        }
      }
      ctx.globalAlpha=1;
      /* a little flash where a sheet stops a ray */
      for(j=1;j<=n;j++){
        pw=Math.pow(2,j-1);flash=.5+.5*Math.sin(st.clock*9+j);
        for(r=0;r<8;r+=pw){
          if(r%(pw*2)===0)continue;
          circ(SHX[j-1]-1,174+r*4.6,3.2+flash*1.2,'#ffd23a');
        }
      }
    }
    function drawZara(){
      var f,s,y=FLOOR+2-ZH,bob=st.cel>0?Math.abs(Math.sin(st.cel*8))*5:0,sx=ZH/200,d=nowDose();
      if(st.ph==='run')f=st.crossed?'worry':'think';
      else if(st.ph==='done')f=total()>LIM?'worry':'cheer';
      else f='happy';
      ctx.fillStyle='rgba(60,40,20,.2)';ctx.beginPath();ctx.ellipse(st.zx,FLOOR+3,24,5,0,0,7);ctx.fill();
      s=spr('zara',f);
      if(s)ctx.drawImage(s,st.zx-ZW/2,y-bob,ZW,ZH);
      /* the dose badge on her chest: it goes from white to red as the dose grows */
      rr2(st.zx-ZW/2+44*sx,y-bob+96*sx,16,16,3);ctx.fillStyle=badgeCol(d);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();
      line2(st.zx-ZW/2+44*sx+3,y-bob+96*sx+8,st.zx-ZW/2+44*sx+13,y-bob+96*sx+8,INK,2);
    }
    function drawRedLine(){
      var f=st.ph==='done'?(total()>LIM?'worry':'cheer'):'happy',s=spr('biscuit',f);
      line2(458,170,458,236,'#d0402a',4,[8,6]);
      if(s)ctx.drawImage(s,468,FLOOR-44+2,46,46);
    }
    function drawDots(){
      var r=rate(),n=Math.floor(r+1e-9),fr=r-n,i,cx,cy;
      panel(436,42,74,66,'rgba(255,253,246,.96)','#cfae86');
      for(i=0;i<16;i++){
        cx=450+(i%4)*16;cy=54+Math.floor(i/4)*14;
        if(i<n)circ(cx,cy,5,GAMMA,'#ffffff',1.2);
        else if(i===n&&fr>.001)circ(cx,cy,Math.max(1.8,5*Math.sqrt(fr)),GAMMA);
        else circ(cx,cy,2.6,'#e7d9c9');
      }
    }
    function drawDose(){
      var d=nowDose(),BX=164,BW=336,BY=274,BH=18,gw,rw,v,lx=BX+BW*LIM/BMAX,over=d>LIM;
      panel(8,262,504,48,'rgba(255,253,246,.96)',over?'#e0a090':'#cfae86');
      txt('Dose',18,283,17,MUTE,'left');
      v=st.ph==='run'?fm1(d):fm(d);
      txt(v+' '+un(+v),18,304,24,over?RED:INK,'left');
      rr2(BX,BY,BW,BH,9);ctx.fillStyle='#e9dcc0';ctx.fill();
      ctx.save();rr2(BX,BY,BW,BH,9);ctx.clip();
      gw=BW*Math.min(d,LIM)/BMAX;
      if(gw>0){ctx.fillStyle='#5fa84f';ctx.fillRect(BX,BY,gw,BH);}
      if(d>LIM){rw=BW*(Math.min(d,BMAX)-LIM)/BMAX;ctx.fillStyle='#d6342a';ctx.fillRect(lx,BY,rw,BH);}
      ctx.restore();
      rr2(BX,BY,BW,BH,9);ctx.strokeStyle='#b89868';ctx.lineWidth=2;ctx.stroke();
      line2(lx,BY-6,lx,BY+BH+4,RED,3);
      txt('0',BX,306,17,MUTE,'left');
      txt('limit 20',lx,306,17,RED,'center');
      txt('40+',BX+BW,306,17,MUTE,'right');
    }
    function formula(){
      var r=rate(),base=R0[st.di-1],s;
      s=st.sh>0?base+' ÷ '+Math.pow(2,st.sh)+' = '+fm(r)+' a min. ':'';
      return s+fm(r)+(st.sh>0?'':' a min')+' × '+st.min+' min = '+fm(total())+' '+un(total());
    }
    function caption(){
      if(st.ph==='run')return 'The badge is filling up...';
      if(st.ph==='done')return st.show?formula():(total()>LIM?'Too much! Change something and try again':'Safe! Zara stays under her limit');
      if(st.show)return 'Each dot = 1 unit a minute reaching Zara';
      return st.runs?'Change a setting, or press START again':'Press START THE CHECK to fill the badge';
    }
    function statusText(){
      if(st.ph==='run')return st.crossed?'TOO MUCH!':'CHECKING';
      if(st.ph==='done')return total()>LIM?'TOO MUCH':'SAFE';
      return 'READY';
    }

    api.onDraw(function(){
      var sb=CREAM,sf=INK,d=nowDose(),lx;
      drawBack();
      drawRuler();
      drawTable();
      drawSheets();
      drawRays();
      drawZara();
      drawRedLine();
      chip('Limit: 20 units',6,30,'left',CREAM,INK,18);
      chip('Distance: '+DM[st.di-1]+' m',196,30,'left',CREAM,INK,18);
      if(st.ph==='done'||st.crossed){if(d>LIM||st.crossed){sb='#ffd9d3';sf=RED;}else{sb='#e3f4d8';sf=GREEN;}}
      chip(statusText(),514,30,'right',sb,sf,18);
      chip('Rate: '+fm(rate())+' '+un(rate())+' a minute',6,68,'left',CREAM,INK,18);
      lx=chip(st.ph==='idle'?'Time: '+st.min+' min':'Time: '+Math.min(st.min,Math.floor(st.e+.0001))+' of '+st.min+' min',6,98,'left',CREAM,BROWN,18);
      chip('Lead: '+st.sh+(st.sh===1?' sheet':' sheets'),lx+8,98,'left',CREAM,BROWN,18);
      if(st.show)drawDots();
      drawDose();
      chip(caption(),260,331,'center','rgba(255,236,196,.95)',BROWN,18);
    });
  },

  /* 4. the reveal: the word arrives because the story needed it */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      var head=p==='far'?'You guessed <b>twice as far</b>. Right!':(p==='lead'?'You guessed <b>one lead sheet</b>. Not this time!':'You guessed <b>half the time</b>. Not this time!');
      return head+' In the toy, 4 minutes at 1 m gives <b>64 units</b>. Half the time gives 32. One lead sheet gives 32. Twice as far gives <b>16</b>. Only that one gets under my limit of 20!';}},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Why? Dose = dose rate × time. The rate is how fast the dose piles up, in units a minute. It works like {{speed}} × {{time}} = {{distance}}. At 1 m the rate is 16 units a minute, so 4 minutes gives 16 × 4 = 64.'},
    {who:'noor',face:'smug',say:'Distance won this round! The rays spread out in every direction, so twice as far means only a QUARTER reach you. The toy’s rate is 16, then 4, then 1 unit a minute at 1 m, 2 m and 4 m.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Lead helps too. In our toy each sheet HALVES the rate. At 1 m it is 16, 8, 4, 2 units a minute with 0, 1, 2, 3 sheets. Never zero! (A real shield depends on its thickness.) Rules: less TIME, more DISTANCE, SHIELDING.'},
    {who:'meher',face:'smug',say:'At the museum we say it in three words: time, distance, shield. Keep the time short, the distance long, and put something thick in the way.'},
    {who:'sami',face:'wow',say:'But Khala, why do the rays hurt at all? I cannot see them or feel them. And you promised that nobody will glow!'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Nobody glows, and being near a sealed capsule does not make you radioactive. But alpha, beta and gamma rays are {{ionising}}: they knock {{electron|electrons}} out of {{atom|atoms}}. A big dose can harm the tiny living cells in our bodies.'},
    {who:'noor',face:'smug',say:'So is our home dangerous, with all its clicks? No! Danger depends on the DOSE. The tiny natural {{background-radiation|background}} dose is normal and the risk is very low, like a little sunshine. A big dose is like a sunburn.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Used with great care, ionising rays are very useful. Smoke alarms, hospitals and paper factories all use them. But NEVER open or take apart a smoke alarm. Give an old one to a grown-up.'},
    {who:'meher',face:'happy',say:'And never go looking for sources, children. If you ever find a strange metal capsule, do not touch it. Tell a grown-up straight away.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But how does a smoke alarm work, if it has something radioactive inside?',a:'Inside is a tiny sealed source that sends out alpha particles. They are {{ionising}}, so they knock electrons out of air atoms in a small gap. Because of that, a tiny {{current}} flows across it all the time. Smoke drifting in gets in the way, so the current drops and the alarm sounds. The source is sealed, so a closed alarm is safe. But NEVER open or take apart a smoke alarm. Give an old one to a grown-up.'},
    {q:'Who uses radioactive things on purpose?',a:'Trained people, with strict rules: less time, more distance, shielding. Hospitals put a tiny radioactive marker (a tracer) in the body and follow where it goes. One example is iodine-131 ({{half-life}} about 8 days). Gamma rays can kill cancer cells, or the germs on instruments. Factories use beta particles to check how thick paper is: thicker means fewer get through.'},
    {q:'How can scientists tell how old a bone is?',a:'With carbon-14, a wobbly twin ({{isotope}}) of carbon. Living things take in a little of it. After they die it slowly decays, so older wood or bones have less left. Scientists measure what is left. Its half-life is about 5700 years, so it works for things that lived long ago.'},
    {q:'Where does all that energy come from?',a:'From deep inside the {{nucleus}}. A nucleus is tiny, but it holds a huge store of energy. When a very big nucleus splits (fission), a lot of energy is let out. A nuclear power station uses that heat to boil water, and the steam turns a {{generator}}. When very small nuclei join together (fusion), energy is let out too. Which very hot, very bright thing is full of tiny nuclei? We will meet it again soon.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'sy-ionising',uses:['ionising'],q:'Rays with enough energy to knock electrons out of atoms are called ___ rays.',
      bank:['glowing','ionising','magnetic'],a:'ionising',
      why:'Ionising rays have enough energy to knock electrons out of atoms. Alpha, beta and gamma rays are all ionising, and so are X-rays. “Glowing” is not a kind of ray: radioactive things usually look quite ordinary.'},
    {type:'teach',c:'sy-rules',q:'(Biscuit asks: “Mrrow? In the toy each lead sheet halves the rays that reach it. If Zara hides behind THREE sheets, how many of capsule C’s rays still reach her?”) What do you teach her?',
      opts:[{t:'None: three sheets stop every ray',m:'sy-lead-all'},'Half: only the first sheet really works','An eighth: halved three times in a row'],a:2,
      why:'Each sheet halves what reaches it. Three sheets halve the rays three times: a half, then a quarter, then an eighth. Real shields never stop every ray either, so the dose is never exactly zero.'},
    {type:'order',c:'sy-ionising',uses:['ionising'],q:'How does a smoke alarm work? Put the steps in order, from the first to the last.',
      items:['A tiny sealed source sends out alpha particles','The particles ionise the air, so a small current flows','Smoke drifts in and the current drops','The drop in current makes the alarm sound'],
      why:'The sealed source ionises the air in a tiny gap, so a small current flows all the time. Smoke gets in the way and the current drops. The alarm notices the drop and sounds. The source is sealed inside, so nobody ever opens a smoke alarm.'},
    {type:'num',hard:true,c:'sy-rules',q:'Another source gives 24 units a minute at 1 metre. Zara stands 2 metres away for 2 minutes. What is her dose? Dial the units.',
      a:12,unit:'units',min:0,max:48,step:2,wrong:{'24':'sy-dist-half','6':'sy-time-ignore'},
      why:'Twice as far gives a quarter of the rate: 24 ÷ 4 = 6 units a minute. Then dose = rate × time = 6 × 2 = 12 units. (Halving the rate would give 24. And 6 is only the rate, before multiplying by the time.)'},
    {c:'sy-ionising',q:'Noor and Sami argue about rays. Which sentence is true?',
      opts:[{t:'Radioactive things always glow in the dark',m:'sy-glow'},'The tiny natural background dose is normal and very low risk',{t:'Standing near a sealed capsule makes you radioactive too',m:'sy-catch'},{t:'Every ray, even the tiniest, does serious harm to us',m:'sy-any-bad'}],a:1,
      why:'Background rays come from rocks, air, food and space, and the dose is tiny, so it is normal and very low risk. Danger depends on the DOSE. Radioactive things usually look ordinary, so we need a counter. A sealed capsule keeps its radioactive atoms inside. Standing near it does not make you radioactive, but its rays can reach you.'},
    {c:'sy-ionising',q:'Sami finds an old smoke alarm in the junk box. It has a tiny sealed radioactive part inside. What should he do?',
      opts:['Leave it shut and give it to a grown-up',{t:'Take it apart to look at the tiny part',m:'sy-open-alarm'},{t:'Take the tiny part out to keep for luck',m:'sy-keep'}],a:0,
      why:'The radioactive part is tiny and sealed, and it is safe while the alarm stays closed. Opening it is never safe, and nobody keeps or collects radioactive things. Leave it shut and give it to a grown-up, who can pass it on to the right people.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {c:'sy-ionising',q:'A hospital worker stands near a sealed radioactive source for a short time, then goes home. What did the source do?',
      opts:[{t:'It made them send out rays of their own',m:'sy-catch'},'It gave them a dose while they were near',{t:'It made them glow softly in the dark',m:'sy-glow'}],a:1,
      why:'Rays from the source can reach a person, and that is a dose. The atoms stay sealed inside, so the person does not become a source.'},
    {c:'sy-ionising',q:'Noor says: “Rays can harm cells, so a hospital should never use them.” What is true?',
      opts:['Small, careful doses can do useful jobs',{t:'Any dose at all does serious harm to us',m:'sy-any-bad'},{t:'Only rays that glow can ever do harm',m:'sy-glow'}],a:0,
      why:'The danger depends on the dose. Trained people use careful doses for tracers, for treating cancer and for killing germs on instruments.'},
    {type:'num',c:'sy-rules',q:'In a pretend game, a visit of 3 minutes at one spot gives 12 units. What dose would a 9 minute visit at the same spot give?',
      a:36,unit:'units',min:0,max:80,step:2,wrong:{'12':'sy-time-ignore'},
      why:'9 minutes is three times as long, so the dose is three times as big: 12 × 3 = 36 units.'},
    {c:'sy-rules',q:'A trained worker must do a job near a source. Which plan helps to keep the dose small?',
      opts:[{t:'Go up close, as lead will stop every ray',m:'sy-lead-all'},{t:'Keep far off, and stay as long as you like',m:'sy-time-ignore'},'Keep far off, be quick and use a shield'],a:2,
      why:'Less time, more distance and shielding all make the dose smaller. A shield does not stop every ray, and time still counts.'},
  ],

  /* extra questions used later as spaced warm-ups (older chapters only; they must make sense without the toy) */
  recall:[
    {c:'ry-stop',uses:['alpha-particle','beta-particle','gamma-ray'],q:'Sami says: “One sheet of paper stops all three kinds of radioactive rays.” What is true?',
      opts:['Paper stops alpha, but beta and gamma go through',{t:'He is right: paper stops all three kinds',m:'ry-paper-all'},{t:'Nothing can stop them: they go through everything',m:'ry-nothing-stops'}],a:0,
      why:'Paper stops alpha particles. Beta particles need a thin sheet of metal, and gamma rays need thick lead to cut them down. Every kind can be stopped or cut down by something, but not by the same shield.'},
    {type:'num',c:'hl-half',uses:['half-life'],q:'A sample gives 80 clicks a minute above background. Its half-life is 5 days. About how many clicks a minute will it give after 15 days? Dial the clicks.',
      a:10,unit:'clicks a minute',min:0,max:80,step:2,wrong:{'40':'hl-stops-half','0':'hl-two-gone'},
      why:'15 days is three half-lives of 5 days. The clicks halve each time: 80, then 40, then 20, then 10. The count does not stop falling after one half-life (40), and it does not drop to zero (0).'},
    {c:'ec-current',uses:['current'],q:'In a simple loop, a current of 2 amps goes into a bulb. How much current comes out of the bulb on the other side?',
      opts:[{t:'None: the bulb keeps all of the current inside',m:'ec-used-up'},{t:'Less than 2 amps, because the bulb uses some up',m:'ec-used-up'},'The same, 2 amps: current is not used up'],a:2,
      why:'The electrons keep moving all the way round the loop, so the current is the same on both sides of the bulb. It is the energy they carry that the bulb changes into light and heat.'},
    {type:'num',c:'sp-speed',uses:['speed','distance'],q:'A cyclist rides at 4 metres every second. How far does she ride in 6 seconds? Dial the metres.',
      a:24,unit:'metres',min:0,max:40,step:2,wrong:{'10':'sp-add-not-multiply'},
      why:'Distance = speed × time. 4 metres every second for 6 seconds is 4 × 6 = 24 metres. Adding the numbers (4 + 6) would not tell us how many 4-metre steps she took.'}
  ],

  gadget:{id:'badge',name:'Dose Badge',line:'Back home, Khala Zara pins her dose badge on the wall with a card: “Less time, more distance, shielding in the way. The badge counts what I take in, and I always check it.” Under it she adds: “Sami, this badge is for trained grown-ups. You wear a smile, and you stay behind the red line.”'},

  /* the end of the whole serial, and a cliffhanger: leads into a future world, Space. No `to` field. */
  next:{
    beats:[
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Case closed! The clicking counter was never broken. It was listening to atoms in rocks, in air, in bananas, even in us: {{background-radiation|background radiation}}, so small the risk is tiny. Mrs Bhatti collects her capsules tomorrow.'},
      {who:'narrator',say:'Next day Mrs Bhatti came with her dose badge. She carried the lead box away, all three capsules inside. The counter went back on the shelf, still clicking about 24 a minute. “Hello, click,” said Sami. “Hello, click.”'},
      {who:'narrator',scene:'roof',sky:'dusk',say:'At sunset the sky turned orange. Noor climbed up to the roof, sat on the charpai and looked up, never straight at the Sun, because nobody should do that. Then she turned slowly to Zara.'},
      {who:'noor',face:'think',say:'Khala... if one tiny nucleus can hold so much energy, is that how the Sun shines?'}
    ],
    teaser:'Is that how the Sun shines?',to:'space-day'
  }
});
})();
