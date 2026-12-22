/* Physics Lab: World 7 "Scientist Skills", chapter 1 of 6, "The Shoe Ruler" (units, reading a scale, parallax).
   The start of the serial "The Case of the Too-Good Results" (already named in the engine, so no `serial` field). World 7 "Scientist Skills", room S.2.
   Story first, then the toy, then the words. It continues from the last beats of ep-space-universe.js (Zara: real scientists must be as careful about
   HOW they find out as about WHAT they find; Noor: "Like measuring properly? Fair tests?") and ends with Sami's second throw (3.9 m after 4.2 m). */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'unit',w:'unit',say:'YOU-nit',room:'S.2',mean:'A fixed amount that everybody agrees on, used to measure things. The metre, the second and the kilogram are units.',ex:'We measure length in a unit called the metre, and time in a unit called the second.',root:'From the Latin “unus”, which means one. A unit is “one” of something, like one metre or one second.',ur:'اکائی (ناپنے کی طے شدہ مقدار)',formal:'A unit is a standard amount used to measure a quantity, agreed so that everybody who measures the same thing gets the same number. In science we use SI units: the metre (m) for length, the kilogram (kg) for mass and the second (s) for time. A measurement is a number AND a unit. The same length gives a bigger number in a smaller unit and a smaller number in a bigger unit: 1 m = 100 cm = 1000 mm.'});
PL.word({id:'parallax',w:'parallax',say:'PA-ruh-laks',room:'S.2',mean:'A reading mistake: when your eye is not level with the mark, the thing you look at seems to sit at the wrong place on the scale.',ex:'From above, the water seemed to be at 65 ml, but parallax was fooling me. It was really at 60 ml.',root:'From the Greek “parallaxis”, which means a change. The thing seems to change its place when you move your eye.',ur:'اختلافِ منظر (آنکھ کی جگہ بدلنے سے ریڈنگ کا فرق)',formal:'Parallax is the apparent shift in the position of an object against a background when it is seen from different positions. When you read a scale (a ruler, a measuring cylinder or a meter dial), your eye must be level with the mark and look straight at it. Otherwise parallax gives a wrong reading, too high or too low. Astronomers use the same idea: a near star seems to shift a little against far-away stars as the Earth moves round the Sun.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'mz-unit',name:'Units: the same size for everybody',world:'sci',room:'S.2',
  sum:'A measurement is a number AND a unit. The same length gives a bigger number in a smaller unit and a smaller number in a bigger unit, so scientists use units that everybody agrees on: the metre, the centimetre and the millimetre. One metre is 100 centimetres, and one centimetre is 10 millimetres. In the toy, one flight was 20 of Sami’s shoes, 15 of Noor’s and 12 of Khala’s sandals (three numbers), but 4.2 metres for everybody with real rulers.',
  dinner:'A friend says a table is “ten pencils long”. Could you build a cupboard to fit under it? What would you need to ask first? (How long one pencil is. A number is only useful when we know its unit.)',
  home:'With a grown-up, measure the length of your sofa with your own shoe, then with a grown-up’s shoe, then with a tape measure. Write all three numbers WITH their units. Why do the shoe counts differ, while your tape and your friend’s tape would agree?'});
NEXT.concept({id:'mz-reading',name:'Reading a scale carefully',world:'sci',room:'S.2',
  sum:'To read a scale well, put your eye level with the mark and look straight at it. If your eye is higher or lower, parallax shifts the reading, so it is wrong unless your eye is level. Also read the smallest division, the little lines, and write the unit. In the toy the water was really at 60 ml. From a bit too high you read 65 ml, from way up high 70 ml, from a bit too low 55 ml and from way down low 50 ml (the toy exaggerates the mistake so you can see it). The little lines on the toy’s scale were 5 ml apart.',
  dinner:'You read the water in a measuring jug while standing up and looking down at it. Is your reading safe to trust? How could you fix it? (Not quite: it is only right when your eye is level with the water. Bend down.)',
  home:'With a grown-up, fill a clear measuring jug with water. Look at the water from above, then from the side at the same height as the water, then from a bit below. Does the number you read change? Which view gives the true reading?'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'mz-same-count',c:'mz-unit',
  kid:'Lots of people think one flight must always give one number. But the number you COUNT depends on the size of what you count with. A bigger shoe fits fewer times along the same flight. The flight did not change. Only the shoe did.',
  parent:'Your child may expect the same count whatever is used to measure, and forget that the size of the unit changes the number.',
  talk:'Ask: “If you fill a bath with a spoon or with a bucket, which one do you need more of? Why? What does that tell us about counting shoes?”'});
NEXT.misc({id:'mz-bigger-more',c:'mz-unit',
  kid:'Lots of people think a bigger shoe or a bigger unit gives a bigger number. It is the other way round! A bigger unit covers more each time, so you need FEWER of them. 15 big shoes can cover the same flight as 20 small ones.',
  parent:'Your child may think a bigger measuring unit gives a bigger number. For the same length, a bigger unit gives a smaller number.',
  talk:'Ask: “To cross the room, do you need more small steps or more giant steps? Which one gives the bigger count?”'});
NEXT.misc({id:'mz-my-way',c:'mz-unit',
  kid:'Lots of people think any unit is fine if you count carefully. Careful counting is good, but then nobody else can compare your number with theirs unless they use the same size of unit. That is why scientists agree on units.',
  parent:'Your child may think it does not matter which unit people use, as long as each person counts carefully.',
  talk:'Ask: “If I say the shop is 20 of my shoes away, could you walk there? What would you need to know first?”'});
NEXT.misc({id:'mz-big-number',c:'mz-unit',
  kid:'Lots of people think a bigger number always means a longer length. But 24 cm and 240 mm are exactly the same length! A smaller unit just needs a bigger number. Always check the unit before you compare.',
  parent:'Your child may compare numbers without comparing their units, so 240 mm seems longer than 24 cm.',
  talk:'Ask: “Which is longer: 100 centimetres or 1 metre? Why does 100 look bigger than 1?”'});
NEXT.misc({id:'mz-skip-lines',c:'mz-reading',
  kid:'Lots of people read only the numbered marks and skip the little lines. But the little lines are the smallest division, and they matter! On a ruler they are 1 millimetre apart. Count them, and your answer gets much closer to the truth.',
  parent:'Your child may read only the numbered marks of a scale and ignore the small divisions in between.',
  talk:'Hold a ruler and ask: “What is the smallest step on this ruler? How many little lines are between the 3 and the 4?”'});
NEXT.misc({id:'mz-lines-cm',c:'mz-reading',
  kid:'Lots of people count each little line as a whole centimetre. But on a ruler there are 10 little lines in every centimetre, so each little line is just 1 millimetre. Read what the little lines stand for, then add them to the last number.',
  parent:'Your child may treat the small divisions of a ruler as the same size as the big ones, mixing up centimetres and millimetres.',
  talk:'Ask: “How many little lines fit between 0 and 1 on a ruler? So how big is one little line?”'});
NEXT.misc({id:'mz-any-angle',c:'mz-reading',
  kid:'Lots of people think it does not matter where your eye is, because the water stays where it is. True, the water does not move! But your line of sight crosses the scale at a different mark when your eye is higher or lower. That is parallax. Get your eye level.',
  parent:'Your child may think the reading is the same from any viewing angle, and not know about parallax.',
  talk:'Hold a pencil at arm’s length in front of a wall mark. Close one eye, then the other. Ask: “Did the pencil seem to jump against the wall? What does that say about where we should put our eye?”'});
NEXT.misc({id:'mz-look-down',c:'mz-reading',
  kid:'Lots of people think looking down from above is the most careful way, because you can see the water better. But from above, the water lines up with the wrong mark (in the toy, a mark that is too high). The best view is level with the water, looking straight at the mark.',
  parent:'Your child may believe that looking down on a scale from above is the most accurate way to read it.',
  talk:'Ask: “When you read the water in a measuring jug, where should your eye be: above, level or below the water? Try all three and see.”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   BENCH 1, "Shoes": Sami's best throw of the red plane flew 4.2 m = 420 cm. Three people lay their own shoes heel to toe along it:
   Sami's shoe 21 cm (20 shoes), Noor's shoe 28 cm (15 shoes), Khala's sandal 35 cm (12 sandals). 20 x 21 = 15 x 28 = 12 x 35 = 420 cm.
   The sizes are cartoon sizes picked so that the sums are tidy (said in the story). One MEASURE press runs both acts: shoes first, then all three lay
   metre rulers: 4 rulers and 20 cm = 4.2 m, the same answer for everybody. One 100 cm ruler = 100 cm = 1000 mm; 4.2 m = 420 cm = 4200 mm (said in the story, not drawn).
   BENCH 2, "Water level": a measuring cylinder, 0 to 100 ml, with marks every 5 ml (the smallest division). The water is really at 60 ml.
   The scale is on the FRONT wall of the glass and the water surface is seen at the BACK wall (60 px behind it; the eye is 120 px in front of the scale),
   so the sight line crosses the scale one third of the eye's height difference above or below the real level.
   Eye height 1 to 5: way down low, a bit low, level, a bit high, way up high: Sami reads 50, 55, 60, 65 and 70 ml.
   TOY SIMPLIFICATIONS (said in the story): the shoe sizes are tidy cartoon sizes; the cylinder is drawn from the side, much wider than a real one,
   and the toy exaggerates the parallax mistake (a real cylinder is thinner, so the error is smaller, but it is still wrong unless the eye is level).
   The toy's water surface is drawn flat; a real surface curves a little, and you read the bottom of the curve (said in a why entry). */

/* tiny pictures for the prediction buttons: the same blue tile, more or fewer of them */
function predIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',n=kind==='more'?10:(kind==='same'?6:3),cols=kind==='same'?3:5,i,row,cnt,x,y,lbl=kind==='more'?'more':(kind==='same'?'same':'fewer'),tx=kind==='fewer'?'#2e6b2e':'#7a4a12';
  for(i=0;i<n;i++){
    row=Math.floor(i/cols);cnt=Math.min(cols,n-row*cols);
    x=(100-(cnt*17-3))/2+(i-row*cols)*17;y=(n>5?16:30)+row*20;
    s+='<rect x="'+x+'" y="'+y+'" width="14" height="16" rx="4" fill="#3f87c9" stroke="#fff" stroke-width="1.5"/>';
  }
  return s+'<rect x="10" y="78" width="80" height="20" rx="10" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="93" text-anchor="middle" font-size="15" font-weight="800" fill="'+tx+'" font-family="Quicksand, sans-serif">'+lbl+'</text></svg>';
}

NEXT.episode({
  id:'sci-measure',title:'The Shoe Ruler',world:'sci',room:'S.2',
  concepts:['mz-unit','mz-reading'],
  words:['unit','parallax'],

  /* 1. the story hook: continues straight from Noor's "Like measuring properly? Fair tests?". A problem, not a lecture */
  hook:[
    {sky:'night',who:'zara',face:'cheer',holds:{zara:'mug'},say:'Exactly, Noor! And that gives me an idea. This Saturday, right here on the roof, we hold the first ever ROOFTOP SCIENCE FAIR!'},
    {sky:'night',who:'sami',face:'wow',say:'I am AWAKE! A fair?! With rides? With samosas? With a PRIZE?!'},
    {sky:'night',who:'zara',face:'smug',holds:{zara:'mug'},say:'One prize: the Golden Spanner. (It is my other spanner, in gold paint.) It goes to the best SCIENCE, not the biggest result. And judges need numbers they can trust.'},
    {who:'narrator',say:'Next morning a banner flapped on the water tank: SCIENCE FAIR, SATURDAY! Entries: Sami’s paper planes (“Mine fly the farthest!”), Noor’s pendulum, Mr Gurgle’s Gold Seed beans and Biscuit’s mouse test (after a nap, on the judge’s chair).'},
    {who:'narrator',say:'Sami threw his best plane. Whoosh! It looped once, wobbled, and landed. Then he walked beside the flight, heel to toe, counting his shoes. Mr Gurgle watched with great suspicion.'},
    {who:'sami',face:'cheer',say:'TWENTY shoes! My plane flew twenty shoes! That is SO far! Write it on the poster!'},
    {who:'noor',face:'smug',say:'Twenty? Whose shoes? Mine are bigger than yours, Sami. Khala’s sandals are bigger than both (they are nearly boats). Would we all count twenty for the same flight?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Nobody is counting badly. But a judge cannot give the Golden Spanner to “twenty”. Twenty WHAT? Let us test it: the same flight, measured with three different pairs of feet.'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami’s best flight was 20 of Sami’s shoes long. Noor’s shoes are bigger than Sami’s. How many of Noor’s shoes will fit along the same flight?',
    c:'mz-unit',truth:'fewer',
    opts:[
      {k:'more',label:'More than 20',icon:predIcon('more'),m:'mz-bigger-more'},
      {k:'same',label:'Exactly 20',icon:predIcon('same'),m:'mz-same-count'},
      {k:'fewer',label:'Fewer than 20',icon:predIcon('fewer')}
    ]
  },
  toyTip:'Bench 1: press MEASURE and watch the shoes, and then the real rulers. Bench 2: change the eye height with − and +, and press READ IT. Try both benches!',

  /* 3. the toy: two benches. See the numbers above.
     Bench 1 is one run in two acts, so nobody can miss the contrast: act 1 lays shoes (or sandals) along the same 4.2 m flight for three people
     (20, 15 and 12), and act 2 lays one real metre ruler for all three (4.2 m for everybody). Bench 2 shows how the eye height changes a reading.
     api.ran() fires once the whole run of bench 1 (both acts) and one reading of bench 2 have been played. */
  toy:function(api){
    var st=api.state;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',MUTE='#46647f',BROWN='#7a4a12',GREEN='#2e7d32',RED='#b3321f',BLUE='#1f5f99';
    var X0=40,X1=440,FL=420,PX=(X1-X0)/FL,LY=96,LP=46;
    var LANES=[
      {who:'sami',cm:21,n:20,col:'#e2574c',word:'shoes',one:'shoe'},
      {who:'noor',cm:28,n:15,col:'#3f87c9',word:'shoes',one:'shoe'},
      {who:'zara',cm:35,n:12,col:'#2f9e6a',word:'sandals',one:'sandal'}
    ];
    /* bench 1 timeline in seconds: shoes are laid until 2.5, the three answers stay on show until 4.4, rulers are laid until 6.1, then the run ends at 6.4 */
    var T_HOLD=4.4,T_END=6.4;
    var CB=228,PPM=1.8,TRUE=60,CXL=192,CXR=252,EX=72;
    var EYE_Y=[0,174,147,120,93,66],READ=[0,50,55,60,65,70],EN=['','way down low','a bit low','level with the water','a bit high','way up high'];
    var elEye=null,goBtn=null;
    st.bench=1;st.show=false;st.eye=4;st.ph='idle';st.t=0;st.lt=0;st.stg=0;st.clock=0;st.d1=false;st.b2=false;
    ['sami','noor','zara'].forEach(function(w){['think','wow','happy','cheer'].forEach(function(f){ART.charSprite(w,f,'');});});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    api.cleanup=function(){st.ph='idle';};

    /* bench 1 stage: 0 waiting, 1 laying shoes, 2 the three shoe answers on show, 3 laying real rulers, 4 finished */
    function stage(){
      if(st.ph==='idle')return 0;
      if(st.ph==='done')return 4;
      return st.t<2.6?1:(st.t<T_HOLD?2:3);
    }

    /* ---------- what the controls do ---------- */
    function ui(){
      if(elEye&&elEye.style)elEye.style.display=st.bench===2?'':'none';
      if(goBtn)goBtn.innerHTML=st.bench===1?'▶ MEASURE':'▶ READ IT';
    }
    function halt(){st.ph='idle';st.t=0;st.lt=0;st.stg=0;}
    function chk(){if(st.d1&&st.b2)api.ran({shoes:st.d1,real:st.d1,eye:st.eye});}
    function go(){
      if(st.ph==='run')return;
      st.ph='run';st.t=0;st.lt=0;st.stg=1;SFX.swish();
    }
    function fin1(){
      st.ph='done';st.d1=true;SFX.ding();
      api.say('Shoes gave <b>20</b>, <b>15</b> and <b>12</b>. Real metre rulers gave <b>4.2 metres</b> for everybody. A unit that everybody shares gives the same number!','zara');
      chk();
    }
    function fin2(){
      var r=READ[st.eye];
      st.ph='done';st.b2=true;
      if(r===TRUE){SFX.ding();api.say('Eye level: the sight line is flat, so you read the true mark: <b>60 ml</b>.','zara');}
      else{SFX.almost();api.say('You read <b>'+r+' ml</b>, but the water is really at <b>60 ml</b>. Move your eye and try again!','zara');}
      chk();
    }
    api.stepper('Bench',1,2,1,function(v){st.bench=v;halt();ui();SFX.pop();});
    elEye=api.stepper('Eye height',1,5,4,function(v){st.eye=v;halt();SFX.pop();});
    goBtn=api.button('▶ MEASURE',go,'go big');
    api.toggle('💡 Show the idea',function(on){st.show=on;SFX.pop();});
    ui();

    api.onTick(function(dt){
      var k,s;
      dt=Math.min(dt,.05);st.clock+=dt;
      if(st.ph!=='run')return;
      st.t+=dt;
      if(st.bench===1){
        s=stage();
        if(s!==st.stg){st.stg=s;if(s===2)SFX.almost();if(s===3){SFX.swish();st.lt=100;}}
        k=s===1?Math.min(20,Math.floor(st.t*8)):(s===3?100+Math.min(5,Math.floor((st.t-T_HOLD)*3)):st.lt);
        if(k>st.lt&&(s===1||s===3))SFX.tap();
        st.lt=k;
        if(st.t>=T_END)fin1();
      }else if(st.t>=1.6)fin2();
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return x0+w;
    }
    function tick(x,y,col){
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x-2,y+5);ctx.lineTo(x+6,y-5);ctx.stroke();
    }
    function plane(x,y,col){
      ctx.save();ctx.translate(x,y);
      ctx.fillStyle='#ffffff';ctx.strokeStyle='#8f9eac';ctx.lineWidth=1.8;
      ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-14,-9);ctx.lineTo(-8,0);ctx.lineTo(-14,8);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(-14,-9);ctx.lineTo(1,-3.5);ctx.closePath();ctx.fill();
      ctx.restore();
    }
    function shoeTile(x,y,w,col){
      rr2(x+1,y,w-2,24,7);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;ctx.stroke();
      line2(x+5,y+7,x+w-5,y+7,'rgba(255,255,255,.55)',2);
    }
    function stick(x,y,cm){
      var w=cm*PX,c;
      rr2(x+1,y,w-2,24,4);ctx.fillStyle='#f2d27a';ctx.fill();ctx.strokeStyle='#b78a1a';ctx.lineWidth=2;ctx.stroke();
      for(c=10;c<cm-1;c+=10)line2(x+c*PX,y+1,x+c*PX,y+(c%50===0?15:9),'#6b4a2a',2);
    }
    function head(x,y){
      rr2(x-14,y+14,28,24,8);ctx.fillStyle='#ff8a3c';ctx.fill();ctx.strokeStyle='#fff6e0';ctx.lineWidth=1.5;ctx.stroke();
      circ(x,y,15,'#f2c9a0','#b88a62',2);
      ctx.fillStyle='#3a2a20';ctx.beginPath();ctx.arc(x-1,y-4,15,Math.PI,2*Math.PI);ctx.fill();
      ctx.fillStyle='#ffffff';ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x+8,y+1,6,5,0,0,7);ctx.fill();ctx.stroke();
      circ(x+10,y+1,2.6,INK);
    }

    /* ---------- the header: two tabs and a progress note ---------- */
    function header(){
      var i,names=['1 Shoes','2 Water level'],xs=[6,124],ws=[112,170],on,done=[st.d1,st.b2];
      for(i=0;i<2;i++){
        on=st.bench===i+1;
        rr2(xs[i],4,ws[i],30,10);ctx.fillStyle=on?'#ffe08a':'rgba(255,253,246,.9)';ctx.fill();
        ctx.strokeStyle=on?'#c98a22':'#cfae86';ctx.lineWidth=on?3:2;ctx.stroke();
        txt(names[i],xs[i]+10,26,17,on?INK:MUTE,'left');
        if(done[i])tick(xs[i]+ws[i]-18,19,GREEN);
      }
      if(st.d1&&st.b2)chip('Both benches done!',514,24,'right','#dff3df',GREEN,17);
      else txt('Try both benches',514,26,17,MUTE,'right');
    }

    /* ---------- bench 1: shoes, then real rulers ---------- */
    function laid(k){
      var s=stage();
      if(s===0)return 0;
      if(s===1)return Math.min(LANES[k].n,Math.floor(st.t*8));
      if(s===2)return LANES[k].n;
      if(s===3)return Math.min(5,Math.floor((st.t-T_HOLD)*3));
      return 5;
    }
    function lane(k){
      var L=LANES[k],y=LP*k+LY,n=laid(k),s=stage(),real=s>=3,i,face,sp,big,small,sub,hl;
      rr2(X0,y+3,X1-X0,24,6);ctx.fillStyle='rgba(255,255,255,.45)';ctx.fill();
      if(n===0){
        ctx.globalAlpha=.45;
        if(real)stick(X0,y+3,100);else shoeTile(X0,y+3,L.cm*PX,L.col);
        ctx.globalAlpha=1;
      }else for(i=0;i<n;i++){
        if(real)stick(X0+i*100*PX,y+3,Math.min(100,FL-i*100));
        else shoeTile(X0+i*L.cm*PX,y+3,L.cm*PX,L.col);
      }
      face=s===4?'cheer':(s===0?'think':'wow');
      sp=spr(L.who,face);
      if(sp)ctx.drawImage(sp,6,y+1,26,43);else circ(19,y+16,10,L.col,'#fff6e0',2);
      if(real){big=n===0?'?':(n>=5?'4.2':String(n));small=n===1?'metre':'metres';}
      else{big=n===0?'?':String(n);small=n===1?L.one:L.word;}
      txt(big,482,y+23,24,L.col,'center');
      txt(small,482,y+43,17,MUTE,'center');
      hl=false;
      if(real){
        if(st.show&&n>=5){sub='4 × 100 cm + 20 cm = 420 cm';hl=true;}
        else sub=s===4?'before: '+L.n+' '+L.word:'each ruler: 100 cm';
      }else if(st.show&&s===2){sub=L.n+' × '+L.cm+' cm = 420 cm';hl=true;}
      else sub='each '+L.one+': '+L.cm+' cm';
      txt(sub,X0+4,y+43,17,hl?L.col:MUTE,'left');
    }
    function drawShoes(){
      var k;
      panel(6,38,508,52,'#f0d3a6','#cfae86');
      line2(X0,40,X0,238,'#8a6a4a',2,[5,5]);line2(X1,40,X1,238,'#8a6a4a',2,[5,5]);
      ctx.setLineDash([3,7]);ctx.strokeStyle='#9a7b5a';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(X0+8,66);ctx.quadraticCurveTo(240,26,X1-34,62);ctx.stroke();ctx.setLineDash([]);
      plane(X1-14,62,'#e2574c');
      txt('start',X0+6,86,17,MUTE,'left');txt('landed',X1-6,86,17,MUTE,'right');
      txt('Sami’s best throw',240,86,17,INK,'center');
      for(k=0;k<3;k++)lane(k);
    }

    /* ---------- bench 2: the water level ---------- */
    function drawWater(){
      var v=st.eye,ey=EYE_Y[v],yw=CB-PPM*TRUE,ml,y,len,p,py,yc,showRead,r,verdict,vcol,i;
      rr2(6,38,508,198,10);ctx.fillStyle='rgba(255,253,246,.55)';ctx.fill();
      /* the eye rail */
      line2(24,EYE_Y[5],24,EYE_Y[1],'#cfae86',2);
      for(i=1;i<=5;i++)circ(24,EYE_Y[i],i===v?7:4,i===v?'#ffd23a':'#cfae86','#8a6a4a',2);
      /* the water, the glass and its scale */
      ctx.fillStyle='rgba(96,170,230,.7)';ctx.fillRect(CXL+1,yw,CXR-CXL-2,CB-yw);
      line2(CXL+1,yw,CXR-1,yw,'#3b86c9',3);
      ctx.strokeStyle='#7aa6c4';ctx.lineWidth=3;ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(CXL,42);ctx.lineTo(CXL,CB);ctx.lineTo(CXR,CB);ctx.lineTo(CXR,42);ctx.stroke();
      rr2(CXL-10,CB,CXR-CXL+20,9,4);ctx.fillStyle='#9fb7c9';ctx.fill();
      for(ml=0;ml<=100;ml+=5){
        y=CB-PPM*ml;len=ml%20===0?20:(ml%10===0?14:8);
        line2(CXL,y,CXL+len,y,INK,2);
        if(ml%20===0&&ml>0)txt(String(ml),CXL+24,y+6,17,INK,'left');
      }
      /* the real level, if the idea is on */
      if(st.show){line2(EX+14,yw,CXL,yw,GREEN,3,[6,5]);txt('real level',CXL-16,yw+23,17,GREEN,'right');}
      /* the sight line */
      showRead=st.ph==='done'||(st.ph==='run'&&st.t>=.9);
      if(st.ph!=='idle'){
        p=st.ph==='done'?1:clamp(st.t/.9,0,1);py=ey+(yw-ey)*p;
        line2(EX,ey,EX+(CXR-EX)*p,py,'#e2574c',3);
        if(showRead){
          yc=yw+(ey-yw)*(CXR-CXL)/(CXR-EX);
          line2(CXL-10,CB-PPM*READ[v],CXL+26,CB-PPM*READ[v],'#e2574c',4);
          circ(CXL,yc,6,'#ffffff','#e2574c',3);
        }
      }
      head(56,ey);
      /* the reading card */
      r=READ[v];
      chip('Eye: '+EN[v],272,64,'left',CREAM,INK,17);
      txt('You read',276,102,17,MUTE,'left');
      txt(showRead?r+' ml':'?',276,148,44,showRead?(r===TRUE?GREEN:RED):MUTE,'left');
      if(showRead){
        txt('Straight on: '+TRUE+' ml',276,182,17,GREEN,'left');
        verdict=r===TRUE?'Just right!':(r>TRUE?'Too high!':'Too low!');vcol=r===TRUE?GREEN:(r>TRUE?RED:BLUE);
        chip(verdict,276,214,'left','#fff6dc',vcol,17);
      }
    }

    function caption(){
      var r,s;
      if(st.bench===1){
        s=stage();
        if(s===1)return 'Laying shoes heel to toe along the flight...';
        if(s===2)return 'One flight, three answers: 20, 15 and 12! A bigger shoe fits fewer times along the flight.';
        if(s===3)return 'Now all three lay the same real metre ruler, end to end...';
        if(s===4)return 'Same flight, same answer: 4.2 metres for everybody! A shared unit makes the numbers match.';
        return 'Three people measure the same flight with their own shoes, then with one real ruler. Press MEASURE.';
      }
      r=READ[st.eye];
      if(st.ph==='run')return 'Looking at the water...';
      if(st.ph==='done'){
        if(r===TRUE)return 'Eye level: the sight line is flat, so Sami reads the true mark, 60 ml.';
        return (r>TRUE?'From above, the water seems to sit higher on the scale. Sami reads ':'From below, the water seems to sit lower on the scale. Sami reads ')+r+' ml, but it is really 60 ml.';
      }
      return 'Sami looks at the water from this height. Press READ IT to see which mark he reads.';
    }

    api.onDraw(function(){
      ctx.fillStyle='#f6e3c3';ctx.fillRect(0,0,520,340);
      header();
      if(st.bench===1)drawShoes();else drawWater();
      panel(6,242,508,92,'rgba(255,236,196,.95)','#cfae86');
      ctx.font='800 17px Quicksand, sans-serif';ctx.fillStyle=BROWN;ctx.textAlign='left';
      wrap(caption(),18,268,484,24);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred;
      var head=p==='fewer'?'You guessed <b>fewer</b>. Right!':(p==='more'?'You guessed <b>more</b>. Not this time!':'You guessed <b>exactly 20</b>. Not this time!');
      return head+' In the toy, one flight was <b>20</b> of Sami’s shoes, <b>15</b> of Noor’s bigger shoes and <b>12</b> of Khala’s giant sandals. Bigger shoe, fewer shoes.';}},
    {who:'noor',face:'smug',say:'The flight never changed. Only the size of the thing we counted with changed. Check: 20 × 21 cm is 420 cm, and 15 × 28 cm is 420 cm, too. (Real shoes are not this tidy. The toy picked sizes that make neat sums.)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Scientists fix this with a {{unit}}: a fixed amount that EVERYBODY agrees on. Length uses the {{metre}}, time uses the {{second}}, and mass (how much stuff there is) uses the kilogram.'},
    {who:'sami',face:'wow',say:'And when we all laid the same real metre ruler in the toy, we ALL got 4.2 metres! (A number needs its unit, too. “4.2” alone could mean metres, shoes or elephants.)'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'A metre is 100 centimetres, and a centimetre is 10 millimetres. So 4.2 m is 420 cm, or 4200 mm. A smaller unit needs a BIGGER number for the same length. It is the same metre you met in the rooftop race.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Bench two! Even a perfect scale can be fooled by your own EYE. In the toy the water is really at 60 ml. A bit too high, Sami reads 65; way up high, 70; a bit too low, 55; way down low, 50. (The toy exaggerates this.)'},
    {who:'noor',face:'smug',say:'That is {{parallax}}. In the toy, the scale is on the front of the glass and the water is at the back. From the wrong height, the water seems to line up with the wrong mark. The cure: put your eye LEVEL with the water.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Two more habits. Read the smallest division: the little lines (5 ml apart here, 1 mm apart on a ruler). And pick the right tool: tape for long things, ruler for short, cylinder for water, stopwatch for time.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why can’t we just use feet and shoes? Everybody has feet!',a:'Feet come in different sizes, just like in the toy. Long ago every town had its own “foot”, and a foot of cloth could be a different length in the next town. Traders could be cheated. So people agreed on one metre for everybody. Today the metre is fixed by how far light travels in a tiny fraction of a second, so it never changes.'},
    {q:'But why are there 100 centimetres in a metre? Why not 10, or 12?',a:'Because scientists like tens, so changing units is easy. “Centi” means a hundredth, “milli” means a thousandth, and “kilo” means a thousand. So 1 m is 100 cm, or 1000 mm. A kilometre is 1000 m, a kilogram is 1000 g, and a litre is 1000 ml.'},
    {q:'But why does the water look higher when I look from above? Does it really move?',a:'No, the water stays where it is. In the toy, your line of sight goes from your eye to the water at the BACK of the glass. It crosses the scale on the FRONT. From above it crosses a higher mark, from below a lower one, and from level the true one. (A real water surface curves a little: read the bottom of the curve, with your eye level.)'},
    {q:'But how do I know which tool to use?',a:'Use the tool made for the job, with little lines small enough to help you. Use a ruler for a wing (millimetres) and a tape for a room. Use a measuring cylinder for water (millilitres), a balance for mass (grams) and a stopwatch for time (seconds). A 30 cm ruler is a poor tool for a 4.2 m flight. You would need to lay it down 14 times, and every move could add a small mistake.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'mz-unit',uses:['unit'],q:'A fixed amount that everybody agrees on, like the metre or the second, is called a ___.',
      bank:['wavelength','unit','parallax'],a:'unit',
      why:'A unit is a fixed amount that everybody agrees on, so everybody gets the same number. Parallax is a reading mistake that comes from where your eye is. A wavelength is the length of one wave.'},
    {type:'teach',c:'mz-unit',uses:['unit','metre'],q:'(Biscuit asks: “Mrrow? Why is the metre a better ruler than Sami’s shoe?”) What do you teach her?',
      opts:['Everybody agrees on its size, so all the numbers match',{t:'It is not better: any ruler works if you count well',m:'mz-my-way'},{t:'A metre is longer, so it gives you a bigger number',m:'mz-bigger-more'}],a:0,
      why:'A unit only works when everybody agrees on its size. Then everybody who measures the same flight gets the same number. Shoes come in different sizes. And a longer unit gives a SMALLER number, not a bigger one.'},
    {c:'mz-unit',uses:['unit'],q:'Three friends measure the same pencil. Ali says “24 cm”. Bina says “240 mm”. Chand says “0.24 m”. Who is right?',
      opts:[{t:'Only Bina: 240 is the biggest number, so it is longest',m:'mz-big-number'},'All three: it is one length, written in three units',{t:'Nobody: one pencil must always give one number',m:'mz-same-count'}],a:1,
      why:'24 cm = 240 mm = 0.24 m. There are 10 mm in each cm, and 100 cm in each metre. A smaller unit needs a bigger number for the same length, so a bigger number does not mean a longer pencil.'},
    {type:'num',c:'mz-reading',uses:['unit'],q:'A paper plane’s wing starts at 0 on a ruler and ends 6 little lines after the 8 cm mark. The little lines are 1 millimetre apart. How many millimetres long is the wing? Dial the number.',
      a:86,unit:'millimetres',min:0,max:200,step:1,wrong:{'80':'mz-skip-lines','140':'mz-lines-cm'},
      why:'8 cm is 80 mm, and 6 little lines are 6 more millimetres: 80 + 6 = 86 mm. Skipping the little lines gives 80. Counting each little line as a whole centimetre gives 8 + 6 = 14 cm, which is 140 mm.'},
    {c:'mz-reading',uses:['parallax'],q:'Sami wants to read the water in a measuring cylinder as exactly as he can. What should he do?',
      opts:[{t:'Look down from above, so he can see the top of the water',m:'mz-look-down'},{t:'Look from anywhere: the water stays where it is',m:'mz-any-angle'},'Bend down until his eye is level with the water’s surface'],a:2,
      why:'When your eye is level with the water, you look straight at the mark, so there is no {{parallax}}. From any other height you read a wrong mark (in the toy, too high from above and too low from below). The water never moved.'},
    {type:'order',c:'mz-unit',uses:['unit','metre'],q:'Put these units in order, from the SHORTEST to the LONGEST.',
      items:['1 millimetre','1 centimetre','1 metre','1 kilometre'],
      why:'A millimetre is a thousandth of a metre, and a centimetre is a hundredth of a metre. A kilometre is 1000 metres. Smaller units need bigger numbers to make the same length.'}
  ],

  more:[
    {type:'num',c:'mz-unit',q:'Noor’s skipping rope is 3 metres long. How many centimetres is that? Dial the number.',
      a:300,unit:'centimetres',min:0,max:1000,step:10,
      why:'1 metre is 100 centimetres, so 3 metres is 3 × 100 = 300 centimetres. A smaller unit needs a bigger number.'},
    {c:'mz-unit',q:'Sami measures his table in small paper clips, and then in long pencils. Which count is the bigger number?',
      opts:[{t:'The pencils, as a bigger unit gives more',m:'mz-bigger-more'},'The paper clips, as each one covers less',{t:'Neither: one table always gives one number',m:'mz-same-count'}],a:1,
      why:'A paper clip is shorter than a pencil, so more of them are needed to cover the same table. The table has not changed.'},
    {type:'num',c:'mz-reading',q:'A jug has marks at 100 ml and 200 ml. The little lines are 10 ml apart. The water is at the third little line above 100 ml. How much water is there?',
      a:130,unit:'ml',min:0,max:400,step:5,
      why:'Three little lines of 10 ml make 30 ml. Add that to the 100 ml mark: 130 ml.'},
    {c:'mz-reading',q:'Sami lies on the floor and looks UP at the water in a measuring cylinder on the table. What happens to his reading?',
      opts:['It comes out less than the true amount',{t:'It is right, as the water does not move',m:'mz-any-angle'},'It comes out more than the true amount'],a:0,
      why:'From too low, your line of sight crosses the scale at a lower mark. That is parallax. Put your eye level with the water.'}
  ],

  /* extra questions used later as spaced warm-ups (older chapters only; they must make sense without the toy) */
  recall:[
    {c:'sp-speed',uses:['speed','metre','second'],q:'Hamza runs 40 metres in 10 seconds. Ayesha runs 30 metres in 5 seconds. Who has the greater speed?',
      opts:[{t:'Hamza, because he ran further',m:'sp-further-faster'},'Ayesha: 6 metres each second beats 4',{t:'Hamza, because he ran for much longer',m:'sp-more-time-faster'}],a:1,
      why:'Speed is distance ÷ time. Ayesha runs 30 ÷ 5 = 6 metres every second. Hamza runs 40 ÷ 10 = 4 metres every second. Running further, or for longer, does not make you faster.'},
    {c:'dt-gradient',uses:['graph','stationary'],q:'A toy car’s distance-time graph climbs steeply, then goes perfectly flat for five seconds. What is the car doing on the flat part?',
      opts:['It is stationary: it has stopped',{t:'It is moving, but very slowly',m:'dt-flat-slow'},'It is rolling back towards the start'],a:0,
      why:'On a distance-time graph, a flat line means the distance is not changing, so the car is not moving. A slow car would still climb a little. A car rolling back would make the line go down.'},
    {c:'st-lightyear',uses:['light-year','distance'],q:'Mr Gurgle reads that a star is “twenty light-years away”. What kind of measurement is a light-year?',
      opts:[{t:'A time: how long the star has lived',m:'st-time-unit'},{t:'A speed: how fast the light travels',m:'st-speed-unit'},'A distance: light’s trip in a year'],a:2,
      why:'A light-year is a DISTANCE: how far light travels in one year. The word “year” only tells us how long the light travels. It is not an amount of time, and it is not the speed of light.'},
    {c:'hp-temp',uses:['particle','temperature'],q:'A cold bowl of soup is warmed on the stove. What happens to the tiny particles in the soup?',
      opts:[{t:'Each particle swells and gets bigger',m:'hp-particles-grow'},'On average, they start moving faster',{t:'More particles appear in the soup',m:'hp-more-particles'}],a:1,
      why:'Warming gives the particles more energy, so they jiggle and move faster on average. The particles do not get bigger, and no new ones appear. Only their speed changes.'}
  ],

  gadget:{id:'ruler',name:'The Fair Ruler',line:'Khala Zara hangs a metre ruler on the wall. Under it she nails one old shoe with a label: “NOT A UNIT. (Sami, stop measuring the cat with it.)” Biscuit sniffs the shoe, sneezes, and walks away.'},

  /* the cliffhanger: Sami's second throw (hand-over to chapter 2) */
  next:{
    beats:[
      {who:'narrator',scene:'playground',say:'Next morning, on the playground, Zara laid the long tape along the ground: zero at the start, eyes straight on. The plane had landed at 4.2 metres. Sami wrote on his poster: “MY PLANE FLIES 4.2 m!” He underlined it twice.'},
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'From ONE throw? Hmm. Throw it again, Sami.'},
      {who:'narrator',say:'Sami shrugged and threw again. The plane wobbled, dipped and landed. Noor stretched the tape, eyes straight on, and read it carefully: 3.9 metres. Mr Gurgle looked at the poster. “Hroo.”'},
      {who:'sami',face:'worry',say:'Three point nine?! But it was four point two! Which one is the REAL number?!'}
    ],
    teaser:'A second throw, a different number'
  }
});
})();
