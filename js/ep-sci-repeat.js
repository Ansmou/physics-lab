/* Physics Lab: World 7 chapter 2 of 6, "Again and Again" (repeat a measurement; the mean; the anomaly; results that agree can be trusted more).
   World 7 "Scientist Skills", room S.2. Serial: "The Case of the Too-Good Results" (already named in the engine, so no `serial` field).
   Story first, then the toy, then the words. Starts from Sami's proud single throw (4.2 m) and his second throw (3.9 m): "Which is the real number?!".
   Ends with Noor's pendulum timing problem ("Your thumb is slow."). */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'mean',w:'mean',say:'MEEN',room:'S.2',mean:'The fair-share number for a set of results. Add all the results together, then divide by how many results there are. It is the most common kind of average.',ex:'Sami’s four ordinary flights add up to 16.2 metres. Shared between 4 flights, the mean is 4.05 metres.',root:'This “mean” comes from an old word for “in the middle”. It is a number in the middle of your results. (It has nothing to do with being unkind!)',ur:'اوسط (سب نتائج کو جمع کر کے ان کی تعداد پر تقسیم کرنا)',formal:'The mean (the arithmetic mean, often just called the average) of a set of results is the sum of the results divided by the number of results. Scientists repeat a measurement several times (at least three) and work out the mean, because a single measurement can be a little too high or a little too low. The mean does not have to be one of the measured values. Any anomalous result is checked first and, if there is a reason, left out of the mean, and the report says so.'});
PL.word({id:'anomaly',w:'anomaly',say:'uh-NOM-uh-lee',room:'S.2',mean:'A result that is far away from all the other results: the odd one out. Check it first. It may be a slip or a gust of wind, or even a real surprise. With a good reason, leave it out of the mean and say so.',ex:'The 6.5 metre flight, pushed along by a gust of wind, was an anomaly. The other four flights were all near 4 metres.',root:'From Greek words meaning “not even” or “not level”: a result that does not sit level with the rest. The plural is “anomalies”.',ur:'غیر معمولی نتیجہ (باقی نتائج سے بہت ہٹ کر)',formal:'An anomalous result (an anomaly) is a measurement that does not fit the pattern of the other results: it is much bigger or much smaller than the rest. It is never left out just because it is unwelcome. The scientist first checks it and looks for a cause (a mistake, a gust of wind, a misread scale), or repeats the measurement. If a reason is found, the result may be left out of the mean, and the report says so. Sometimes an anomaly turns out to be a real discovery, so it is never deleted unseen. A result that is only a little bigger or smaller than the others is not an anomaly: small differences are normal.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'rp-repeat',name:'Repeat a measurement and take the mean',world:'sci',room:'S.2',
  sum:'Every measurement wobbles a little, so one number can be a bit too high or too low. A scientist repeats a measurement at least three times and works out the mean: add up the results, then divide by how many there are. In the toy, Sami’s four ordinary flights are 4.2, 3.9, 4.0 and 4.1 m. They add up to 16.2 m, so the mean is 4.05 m. Results that agree closely can be trusted more than results that are spread far apart.',
  dinner:'We measured how far a paper plane flies and got a different number on every throw. Why do scientists repeat a measurement, and how do they turn many numbers into one? (Every measurement wobbles a little. Repeat at least three times, add the results and divide by how many there are.)',
  home:'Throw a paper plane (or roll a toy car down a slope) five times and measure each distance with a tape or a ruler. Write the results in a table. Add them up and divide by five. Does the mean match any single throw? Compare it with your first throw on its own.'});
NEXT.concept({id:'rp-anomaly',name:'Anomalies: check the odd one, leave it out and say so',world:'sci',room:'S.2',
  sum:'An anomaly is a result far away from all the others, like Sami’s 6.5 m flight that a gust of wind pushed (the other four were near 4 m). Check it for a reason. If there is one, leave it out of the mean and say so out loud. With the anomaly the mean was 4.54 m, higher than all four ordinary flights. Without it the mean was 4.05 m. A result that is only a little higher or lower is a normal wobble and stays in. Check an anomaly; do not just delete it. Never leave out a result just because you dislike it.',
  dinner:'In a set of results, one is far away from all the others. What should you do with it? (Find out why first. If there is a reason, leave it out of the mean and say so. Never hide it, and never drop a result just because you dislike it.)',
  home:'Time a toy rolling down a slope five times. If one result is far from the rest, think about why (a late stop? a slip of the thumb?). Work out the mean with it, and then without it. How much does one odd result change the mean? Write down what you left out and why.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'rp-one-enough',c:'rp-repeat',
  kid:'Lots of people think one careful measurement is enough. But Sami threw the same plane twice and got 4.2 m, then 3.9 m. Every measurement wobbles a little, so we repeat it and compare the results.',
  parent:'Your child may think one careful measurement is exactly right, so repeating it is a waste of time. In fact measurements wobble a little, so scientists repeat them and compare.',
  talk:'Ask: “If you measure your height twice and get two slightly different numbers, which one is the real one? How could you find out?” (Measure again and use the mean.)'});
NEXT.misc({id:'rp-pick-best',c:'rp-repeat',
  kid:'Lots of people think the best result is the biggest one, or the one you like. But a scientist does not pick a favourite. Sami’s biggest throw was 6.5 m, and that was a gust of wind. The mean of the ordinary flights, 4.05 m, is the number to trust.',
  parent:'Your child may pick the biggest or most impressive result instead of working out the mean. Choosing the result you like is wishing, not measuring.',
  talk:'Ask: “If you ran a race five times and wrote down only your fastest time, would that tell the truth about how fast you usually run?”'});
NEXT.misc({id:'rp-no-divide',c:'rp-repeat',
  kid:'Lots of people add the results up and then stop. But the total is not the mean. Sami’s four flights add up to 16.2 m, and no plane flew that far! The mean shares the total between the throws: 16.2 ÷ 4 = 4.05 m.',
  parent:'Your child may add up the results and forget to divide by how many there are. The total is not a typical result.',
  talk:'Ask: “If four friends share 16 sweets equally, how many does each one get? How is that like working out a mean?”'});
NEXT.misc({id:'rp-broken-tape',c:'rp-repeat',
  kid:'Lots of people think that different numbers mean something is broken, or that someone did it wrong. But small wobbles are normal in measurements. Sami’s tape was fine. The plane just landed in a slightly different place each time.',
  parent:'Your child may think that when repeated measurements differ, the instrument is faulty or a mistake was made. Small differences are normal. Only a result far from the rest needs checking.',
  talk:'Ask: “Do you take exactly the same number of seconds to walk to the shop every day? Is your watch broken when the times are different?”'});
NEXT.misc({id:'rp-two-enough',c:'rp-repeat',
  kid:'Lots of people think two results are enough. But with two different numbers you cannot tell which one is odd, or whether either is. Three or more show which results agree. Sami’s first two throws, 4.2 m and 3.9 m, did not settle it.',
  parent:'Your child may think two measurements are enough to be sure. With only two different results nobody can tell which one is odd, so scientists repeat at least three times.',
  talk:'Ask: “Two clocks in the house show different times. Which one is right? What if you ask a third clock?”'});
NEXT.misc({id:'rp-keep-all',c:'rp-anomaly',
  kid:'Lots of people think every result must go into the mean, even one that we KNOW went wrong. But with the gust-of-wind flight the mean was 4.54 m, higher than all four ordinary flights. Left out, it was 4.05 m. We leave an anomaly out when there is a reason, and we say so.',
  parent:'Your child may think every single result must always be used in the mean, even one with a known cause for being wrong. A checked anomaly may be left out, if the report says so openly.',
  talk:'Ask: “You time a runner five times, but on one try your finger slipped on the stopwatch. Should that slip count? What should you tell people?”'});
NEXT.misc({id:'rp-drop-quiet',c:'rp-anomaly',
  kid:'Lots of people think you can quietly leave out a result you do not like, and nobody needs to know. That is cheating, not measuring! A result may be left out only for a real reason, such as a gust of wind, and you must say so out loud.',
  parent:'Your child may think a result can be dropped quietly because it does not fit what they hoped. Honest science keeps every result in the notes and explains any that are left out.',
  talk:'Ask: “If someone shows you only the results they like, can you trust their report? What would you ask them?”'});
NEXT.misc({id:'rp-extreme-odd',c:'rp-anomaly',
  kid:'Lots of people think the biggest or the smallest result is always the anomaly. But some number always has to be the biggest! An anomaly is far away from ALL the others. Noor’s jumps of 31 to 33 cm differ by only 2 cm, so none of them is odd.',
  parent:'Your child may think the highest or the lowest result is automatically an anomaly. An anomaly must be far from the others, not just the biggest or smallest.',
  talk:'Ask: “In a class, someone is always the tallest. Is that child an anomaly? When would they be?” (Only if they were MUCH taller than everyone else.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy: Sami throws his paper plane up to 5 times (a stepper chooses 1 to 5). The flights are FIXED, in this order, in metres:
   4.2, 3.9, 4.0, 4.1, 6.5. Throw 5 is helped by a big gust of wind (wind streaks, Mr Gurgle and Biscuit look surprised).
   Running mean as results arrive: 1 result 4.2; 2 results 4.05; 3 results 4.0333 (shown 4.03, rounded); 4 results 4.05; all 5 results 4.54.
   Sums: 4.2 + 3.9 = 8.1; first 3 = 12.1; first 4 = 16.2; all 5 = 22.7.  Mean of all five = 22.7 / 5 = 4.54 m.
   Odd one: a result is flagged as odd when it is more than 1 m away from the mean of the others (needs 3 or more results). Only throw 5 (6.5 m) ever is.
   "Leave out the odd one" then gives 16.2 / 4 = 4.05 m. Spread (biggest minus smallest, of the results in use): 0.3 m for the first 2, 3 or 4 throws; 2.6 m for all five;
   0.3 m again with the odd one left out. The 6.5 m flight is 2.3 m beyond the biggest ordinary flight (4.2 m).
   The scene is a model: the plane flies in the same smooth way every time, and the numbers come from the list above. */
var FL=[4.2,3.9,4.0,4.1,6.5];
var COLS=['#e2574c','#3b8fd6','#2e9a5f','#e8a400','#8e5fd6'];

/* the three prediction pictures: a tape with the five flights as dots, and a ring round the number chosen */
function tapeIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',m,x,pile=[[51,68,1],[62,68,0],[56.5,60,2],[56.5,52,3]],lab=kind==='longest'?'longest':(kind==='first'?'first only':'middle');
  s+='<rect x="6" y="75" width="88" height="14" rx="3" fill="#fff6dc" stroke="#8a6a4a" stroke-width="2.5"/>';
  for(m=0;m<=7;m++){x=(10+m*11.6).toFixed(1);s+='<line x1="'+x+'" y1="75" x2="'+x+'" y2="81" stroke="#8a6a4a" stroke-width="1.8"/>';}
  pile.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.2" fill="'+COLS[p[2]]+'" stroke="#17395c" stroke-width="1.2"/>';});
  s+='<circle cx="86" cy="68" r="4.2" fill="'+COLS[4]+'" stroke="#17395c" stroke-width="1.2"/>';
  if(kind==='middle')s+='<ellipse cx="56.5" cy="60" rx="13" ry="19" fill="none" stroke="#2e8a4f" stroke-width="3" stroke-dasharray="5 3"/>';
  else if(kind==='first')s+='<circle cx="62" cy="68" r="8" fill="none" stroke="#e8a400" stroke-width="3.2"/>';
  else s+='<circle cx="86" cy="68" r="8" fill="none" stroke="#d0442f" stroke-width="3.2"/>';
  s+='<text x="50" y="30" text-anchor="middle" font-size="15" font-weight="800" fill="#17395c" font-family="Quicksand, sans-serif">'+lab+'</text>';
  s+='<text x="50" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="#46647f" font-family="Quicksand, sans-serif">0 1 2 3 4 5 6 7 m</text></svg>';
  return s;
}

NEXT.episode({
  id:'sci-repeat',title:'Again and Again',world:'sci',scene:'playground',room:'S.2',
  concepts:['rp-repeat','rp-anomaly'],
  words:['mean','anomaly'],

  /* 1. the story hook: continues from Sami's second throw (3.9 m) and his cry "Which is the real number?!". A problem, not a lesson. */
  hook:[
    {who:'narrator',say:'Sami stared at the tape measure as if it had told a fib. First 4.2 m, now 3.9 m. Same plane, same Sami, same playground. Biscuit sniffed the tape. “Mrrow.” (Translation: “Do not look at me.”)'},
    {who:'noor',face:'smug',say:'Easy. Keep the first number. It came first, so it is the real one. The second throw does not count.'},
    {who:'sami',face:'think',say:'But I threw the second one just as hard! And if I keep the bigger number, my poster looks much better. Why would I write the smaller one?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Here is a secret of science. Every measurement wobbles a little, because hands, eyes and planes are never exactly the same twice. So a scientist does not trust just ONE number. And she never picks the one she likes best.'},
    {who:'narrator',say:'Mr Gurgle nodded wisely from the top of the slide. “Hroo.” (Translation: “I always pick the biggest bean.”) Zara gave him a long look. He found something very interesting to peck on the slide.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'New plan. Throw the plane three more times, so you have FIVE numbers. Write down EVERY number, even the ones you do not like. Then we find the one number that tells the truth. Noor, you hold the tape.'},
    {who:'narrator',say:'Sami threw. Noor read the tape from straight above (no {{parallax}} mistakes, she said, three times). Biscuit chased the plane every time and caught it zero times. The table filled up: four close numbers, and one very strange one.'},
    {who:'sami',face:'wow',say:'Khala, look at my table! Which number goes on my poster? The best one? The first one? Or some NEW number that I never threw?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Sami’s five throws were <b>4.2 m, 3.9 m, 4.0 m, 4.1 m</b> and <b>6.5 m</b>. A big gust of wind pushed the last one. Which single number should go on his poster as how far the plane flies?',
    c:'rp-repeat',truth:'middle',
    opts:[
      {k:'longest',label:'The longest flight: 6.5 m',icon:tapeIcon('longest'),m:'rp-pick-best'},
      {k:'middle',label:'About 4 m, near the close ones',icon:tapeIcon('middle')},
      {k:'first',label:'The first throw: 4.2 m',icon:tapeIcon('first'),m:'rp-one-enough'}
    ]
  },
  toyTip:'Press THROW to watch all five throws again, and the table fill up. Then try the three switches: work out the mean, leave out the odd one, and show the idea.',

  /* 3. the toy: Sami's paper plane. See the numbers above. THROW makes the set of throws (1 to 5, the stepper) one after another and fills the table.
     The mean panel always uses the results so far. "Work out the mean" shows the adding and sharing. "Leave out the odd one" takes the 6.5 m flight out of the mean.
     "Show the idea" adds the mean marker and the bar that shows how far apart the results in use are (the spread). */
  toy:function(api){
    var st=api.state,goBtn;
    var INK='#17395c',MUTE='#46647f',CREAM='rgba(255,253,246,.95)',GREEN='#2e8a4f',RED='#d0442f';
    var TX0=50,PPM=62,TY=110,FLT=1.0,REST=.35;
    var TBX=6,TBY=170,TBW=300,TBH=88,MPX=312,MPW=202,MSY=266,MSH=70;
    ['happy','cheer','wow','worry'].forEach(function(f){ART.charSprite('sami',f,'');ART.charSprite('biscuit',f,'');});
    ['happy','wow'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    function f1(x){return (Math.round(x*10)/10).toFixed(1);}
    function f2(x){var s=String(Math.round(x*100)/100);return s.indexOf('.')<0?s+'.0':s;}

    st.n=5;st.drop=false;st.sum=false;st.show=false;
    st.res=[];st.run=false;st.k=0;st.t=0;st.clock=0;st.cel=0;st.landT=9;st.fin=false;
    function clearAll(){st.res=[];st.run=false;st.k=0;st.t=0;st.landT=9;st.fin=false;if(goBtn)goBtn.innerHTML='🛩️ THROW';}
    api.cleanup=function(){st.run=false;};

    /* a result is odd when it is more than 1 m away from the mean of all the others (needs 3 or more results) */
    function oddIdx(r){
      var n=r.length,i,j,s;
      if(n<3)return -1;
      for(i=0;i<n;i++){s=0;for(j=0;j<n;j++)if(j!==i)s+=r[j];if(Math.abs(r[i]-s/(n-1))>1)return i;}
      return -1;
    }
    function stats(){
      var r=st.res,o=oddIdx(r),inc=[],i,sum=0,mn=99,mx=-99;
      for(i=0;i<r.length;i++){if(st.drop&&i===o)continue;inc.push(i);sum+=r[i];mn=Math.min(mn,r[i]);mx=Math.max(mx,r[i]);}
      return {n:r.length,odd:o,inc:inc,k:inc.length,sum:sum,mean:inc.length?sum/inc.length:0,min:mn,max:mx,spread:inc.length?mx-mn:0};
    }
    function sayText(S){
      var r=st.res;
      if(S.n===1)return 'One throw: <b>'+f1(r[0])+' m</b>. That is only ONE number, and one number can wobble. Raise the throws and try again!';
      if(S.n===2)return 'Two throws: <b>4.2 m</b> and <b>3.9 m</b>. Different! The mean is <b>4.05 m</b>. But with only two, can you tell which one is odd? Try three or more throws.';
      if(S.n===3)return 'Three throws: 4.2, 3.9 and 4.0 m. They wobble a little. The mean is about <b>4.03 m</b> (rounded). Nothing sticks out.';
      if(S.n===4)return 'Four close flights: 4.2, 3.9, 4.0 and 4.1 m. They differ by only 0.3 m. The mean is <b>4.05 m</b>.';
      if(st.drop)return 'The odd throw is left out. The mean of the other four is <b>4.05 m</b>. Now say out loud what you left out, and why!';
      return 'Whoa, throw 5 flew <b>6.5 m</b>: a gust of wind! The mean of all five is <b>4.54 m</b>. Try “Leave out the odd one” and watch the mean.';
    }
    function startSet(){
      if(st.run)return;
      clearAll();st.run=true;st.k=0;st.t=0;SFX.swish();
      if(goBtn)goBtn.innerHTML='🛩️ …';
    }
    function finish(){
      var S;
      st.run=false;st.fin=true;st.cel=2.2;st.k=st.n;SFX.ding();
      if(goBtn)goBtn.innerHTML='🛩️ AGAIN';
      S=stats();
      api.say(sayText(S),'zara');
      if(S.n>=3)api.ran({n:S.n,res:st.res.slice(),mean:S.mean,drop:st.drop});
    }

    api.stepper('Number of throws',1,5,5,function(v){st.n=v;clearAll();SFX.pop();});
    goBtn=api.button('🛩️ THROW',startSet,'go big');
    api.button('🔄 Start again',function(){clearAll();SFX.pop();});
    api.toggle('➗ Work out the mean',function(on){st.sum=on;SFX.pop();});
    api.toggle('🗑️ Leave out the odd one',function(on){st.drop=on;SFX.pop();});
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(y<110&&!st.run)startSet();}});

    api.onTick(function(dt){
      var prev;
      dt=Math.min(dt,.05);
      st.clock+=dt;st.landT+=dt;if(st.cel>0)st.cel-=dt;
      if(st.run){
        prev=st.t;st.t+=dt;
        if(prev<FLT&&st.t>=FLT){st.res.push(FL[st.k]);st.landT=0;SFX.pop();}
        if(st.t>=FLT+REST){
          st.k++;st.t=0;
          if(st.k>=st.n)finish();
          else{SFX.swish();if(st.k===4)SFX.whoosh();}
        }
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function fitTxt(s,x,y,maxW,size,col){
      ctx.font='800 '+size+'px Quicksand, sans-serif';
      while(size>17&&ctx.measureText(s).width>maxW){size--;ctx.font='800 '+size+'px Quicksand, sans-serif';}
      txt(s,x,y,size,col,'left');
    }
    function planePos(k,t){
      var xl=TX0+FL[k]*PPM,x0=50,y0=62,yl=100,arch=k===4?34:20,u=1-Math.pow(1-t,1.7);
      return {x:x0+(xl-x0)*u,y:y0+(yl-y0)*t*t-arch*Math.sin(Math.PI*t)};
    }
    function drawPlane(x,y,ang,col){
      ctx.save();ctx.translate(x,y);ctx.rotate(ang);
      ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(-11,-8);ctx.lineTo(-5,0);ctx.lineTo(-11,8);ctx.closePath();
      ctx.fillStyle='#fffaf0';ctx.fill();ctx.strokeStyle='#6b7480';ctx.lineWidth=2;ctx.lineJoin='round';ctx.stroke();
      ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(-5,0);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(-11,-8);ctx.lineTo(-8,-1);ctx.closePath();ctx.fillStyle=col;ctx.fill();
      ctx.restore();
    }
    function levels(){
      var L=[],i,j,lv,ok;
      for(i=0;i<st.res.length;i++){
        lv=0;
        for(;;){ok=true;for(j=0;j<i;j++)if(L[j]===lv&&Math.abs(st.res[j]-st.res[i])*PPM<12){ok=false;break;}if(ok)break;lv++;}
        L.push(lv);
      }
      return L;
    }
    function drawScene(){
      var g=ctx.createLinearGradient(0,0,0,104),m,x,i;
      g.addColorStop(0,'#bfe0f5');g.addColorStop(1,'#eaf4ff');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,104);
      cloud(120,40,1);cloud(310,30,.8);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,102,520,238);ctx.fillStyle='#b86f45';ctx.fillRect(0,102,520,5);
      rr2(470,46,46,58,6);ctx.fillStyle='#3b4752';ctx.fill();ctx.strokeStyle='#27303a';ctx.lineWidth=2;ctx.stroke();
      line2(471,64,515,64,'#4d5b69',3);line2(471,84,515,84,'#4d5b69',3);
      /* the tape measure, 0 to 7 metres */
      rr2(30,TY,462,22,4);ctx.fillStyle='#fff3cf';ctx.fill();ctx.strokeStyle='#8a6a4a';ctx.lineWidth=2;ctx.stroke();
      for(m=0;m<=7;m++){
        x=TX0+m*PPM;line2(x,TY,x,TY+6,'#8a6a4a',2);txt(String(m),x,TY+20,17,'#6b4a2a','center');
        if(m<7)line2(x+PPM/2,TY,x+PPM/2,TY+4,'#b08a62',1.5);
      }
      txt('m',505,TY+20,17,'#6b4a2a','center');
      /* the gust of wind on throw 5 */
      if(st.run&&st.k===4)for(i=0;i<7;i++){x=((st.clock*300+i*83)%600)-60;line2(x,24+i*11.5+(i%2)*4,x+46+(i%3)*14,24+i*11.5+(i%2)*4,'rgba(255,255,255,.9)',3);}
    }
    function drawDots(S){
      var lev=levels(),i,x,y,out;
      for(i=0;i<st.res.length;i++){
        x=TX0+st.res[i]*PPM;y=104-lev[i]*13;out=st.drop&&i===S.odd;
        if(out){circ(x,y,6,'#e9e2d6','#9a9285',2);line2(x-3.5,y-3.5,x+3.5,y+3.5,'#9a9285',2);line2(x-3.5,y+3.5,x+3.5,y-3.5,'#9a9285',2);}
        else circ(x,y,6.5,COLS[i],shade2(COLS[i],-60),2);
        if(i===st.res.length-1&&st.landT<.4){ctx.globalAlpha=1-st.landT/.4;circ(x,y,6+st.landT*30,null,COLS[i],3);ctx.globalAlpha=1;}
      }
    }
    function drawIdea(S){
      var lev,mx,x1,x2,x,y;
      if(!st.show||!S.k)return;
      mx=TX0+S.mean*PPM;
      line2(mx,58,mx,TY,GREEN,3,[6,5]);
      chip('mean',mx,52,'center','#ffffff',GREEN,18);
      ctx.beginPath();ctx.moveTo(mx,TY+23);ctx.lineTo(mx-7,TY+33);ctx.lineTo(mx+7,TY+33);ctx.closePath();ctx.fillStyle=GREEN;ctx.fill();
      if(S.k<2)return;
      x1=TX0+S.min*PPM;x2=TX0+S.max*PPM;
      rr2(x1-5,141,x2-x1+10,6,3);ctx.fillStyle='rgba(46,138,79,.35)';ctx.fill();ctx.strokeStyle=GREEN;ctx.lineWidth=2;ctx.stroke();
      txt('spread '+f1(S.spread)+' m',(x1+x2)/2,163,17,GREEN,'center');
      if(S.odd>=0&&!st.drop){
        lev=levels();x=TX0+st.res[S.odd]*PPM;y=104-lev[S.odd]*13;
        ctx.setLineDash([4,3]);circ(x,y,11,null,RED,3);ctx.setLineDash([]);
        chip('odd one',x-16,90,'right','#ffffff',RED,18);
      }
    }
    function drawTable(S){
      var i,cx,landed,isOdd,out,fly,bx=TBX+13;
      panel(TBX,TBY,TBW,TBH,CREAM,'#cfae86');
      txt('Flights, in metres',TBX+10,TBY+20,17,MUTE,'left');
      for(i=0;i<5;i++){
        cx=bx+25+i*56;landed=i<st.res.length;isOdd=landed&&i===S.odd;out=isOdd&&st.drop;fly=st.run&&st.k===i&&!landed;
        circ(cx,TBY+39,11,landed?COLS[i]:'#e4ddd0',landed?shade2(COLS[i],-60):(fly?INK:'#b9b1a4'),fly?3:2);
        txt(String(i+1),cx,TBY+45,17,landed?'#ffffff':MUTE,'center');
        rr2(cx-25,TBY+54,50,30,8);ctx.fillStyle=out?'#ece6da':'#ffffff';ctx.fill();
        ctx.strokeStyle=isOdd&&!out?RED:'#cfae86';ctx.lineWidth=isOdd&&!out?3.5:2;ctx.stroke();
        if(landed){
          txt(f1(st.res[i]),cx,TBY+76,21,out?'#9a9285':INK,'center');
          if(out)line2(cx-17,TBY+69,cx+17,TBY+69,'#9a9285',2.5);
        }else txt('–',cx,TBY+76,21,'#b9b1a4','center');
        if(isOdd&&!out){circ(cx+22,TBY+54,9,RED,'#ffffff',2);txt('!',cx+22,TBY+60,17,'#ffffff','center');}
      }
    }
    function drawMean(S){
      panel(MPX,TBY,MPW,TBH,CREAM,'#cfae86');
      txt('Mean',MPX+12,TBY+20,17,MUTE,'left');
      txt(S.k?f2(S.mean)+' m':'– m',MPX+12,TBY+58,34,st.show&&S.k?GREEN:INK,'left');
      txt(S.k?'from '+S.k+' result'+(S.k===1?'':'s'):'Throw first!',MPX+12,TBY+80,17,MUTE,'left');
    }
    function lines(S){
      var vals,exact,L;
      if(st.run){
        if(st.k===4)return ['Throw 5 of '+st.n+': WHOOSH! A big gust!','Look where the plane lands…'];
        return ['Throw '+(st.k+1)+' of '+st.n+'…','Noor reads the tape and writes it down.'];
      }
      if(!S.n)return ['Press THROW: Sami throws '+st.n+(st.n===1?' time.':' times.'),'Every flight goes in the table.'];
      if(st.sum){
        if(S.k<2)return ['Only one result: '+f1(st.res[S.inc[0]])+' m.','You cannot share out one number. Throw more!'];
        vals=S.inc.map(function(i){return f1(st.res[i]);});
        exact=Math.abs(S.mean*100-Math.round(S.mean*100))<1e-6;
        L=['Add: '+vals.join(' + ')+' = '+f1(S.sum),'Share out: '+f1(S.sum)+' ÷ '+S.k+' = '+f2(S.mean)+' m'+(exact?'':' (rounded)')];
        if(S.odd>=0&&st.drop)L.push('Left out: '+f1(st.res[S.odd])+' m, the gust throw.');
        return L;
      }
      if(S.n===1)return ['One throw: '+f1(st.res[0])+' m. Is it the real one?','Raise the throws, then press AGAIN.'];
      if(S.odd>=0&&!st.drop)return ['Throw 5 ('+f1(st.res[S.odd])+' m) is odd: far from the rest.','The gust pushed it. Try the “Leave out” switch.'];
      if(S.odd>=0)return ['Odd one left out. Mean: '+f2(S.mean)+' m.','Always say out loud what you left out.'];
      if(S.n===2)return ['Two throws, two different numbers!','Which one is odd? You cannot tell yet.'];
      return ['Close together: spread '+f1(S.spread)+' m.',st.drop?'Nothing is odd, so nothing to leave out.':'A little wobble is normal. Nothing is odd.'];
    }
    function drawMsg(S){
      var L=lines(S),i,sz=L.length>2?18:20;
      panel(6,MSY,434,MSH,'rgba(255,236,196,.97)','#cfae86');
      for(i=0;i<L.length;i++){
        if(L.length>2)fitTxt(L[i],18,MSY+22+i*21,408,18,i===0?INK:'#7a4a12');
        else fitTxt(L[i],18,MSY+(i?56:28),408,i?18:sz,i?'#7a4a12':INK);
      }
    }
    api.onDraw(function(){
      var S=stats(),sf,bf,gf,sm,bi,gi,bob=0,tt,p,p1,p2,hdr;
      drawScene();
      drawDots(S);
      drawIdea(S);
      /* characters */
      if(st.run&&st.t<.25)bob=Math.sin(st.t/.25*Math.PI)*5;
      sf=st.run?'happy':(st.fin?(S.odd>=0&&!st.drop?'worry':'cheer'):'happy');
      sm=spr('sami',sf);if(sm)ctx.drawImage(sm,2,34-bob,44,73);
      gf=st.run&&st.k===4?'wow':'happy';gi=spr('gurgle',gf);if(gi)ctx.drawImage(gi,470,8,44,44);
      bf=st.run&&st.k===4?'wow':(st.cel>0?'cheer':'happy');bi=spr('biscuit',bf);if(bi)ctx.drawImage(bi,452,274,60,60);
      /* the plane in the air, or in Sami's hand */
      if(st.run&&st.t<FLT){
        tt=st.t/FLT;p=planePos(st.k,tt);p1=planePos(st.k,Math.max(0,tt-.04));p2=planePos(st.k,Math.min(1,tt+.04));
        drawPlane(p.x,p.y,Math.atan2(p2.y-p1.y,p2.x-p1.x),COLS[st.k]);
      }else if(!st.run)drawPlane(52,68,-.35,COLS[Math.min(4,st.res.length)]);
      hdr=st.run?'Throw '+(st.k+1)+' of '+st.n:(S.n?S.n+(S.n===1?' throw':' throws')+' done':'Ready!');
      chip(hdr,6,24,'left',CREAM,INK,18);
      drawTable(S);
      drawMean(S);
      drawMsg(S);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head;
      head=p==='middle'?'You guessed <b>about 4 m</b>, near the close ones. Well done!':(p==='longest'?'You guessed <b>6.5 m</b>, the longest flight. A tempting pick, but a scientist does not choose her favourite!':'You guessed <b>the first throw, 4.2 m</b>. It is close to the others, but it is only one number.');
      return head+' The table has four flights near 4 m: 4.2, 3.9, 4.0 and 4.1. Close, but never the same.';}},
    {who:'zara',face:'cheer',say:'To get ONE number, we use the {{mean}}. Add up the results, then divide by how many there are. 4.2 + 3.9 + 4.0 + 4.1 = 16.2. Share 16.2 between 4 throws: <b>4.05 m</b>. The toy’s “Work out the mean” switch shows the steps.'},
    {who:'noor',face:'think',say:'And throw five was 6.5 m. All five add up to 22.7, so the mean is 22.7 ÷ 5 = <b>4.54 m</b>. But that is bigger than EVERY ordinary flight! One strange throw made the mean too big.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'That strange throw is an {{anomaly}}: a result far from all the others. A gust pushed it. Check an anomaly; never just delete it. It may be a slip, or even a real surprise! With a good reason, leave it out of the mean and SAY so.'},
    {who:'sami',face:'wow',say:'Oh! So I can leave out the short throws I do not like, and my mean goes UP! Brilliant! Golden Spanner, here I come!'},
    {who:'zara',face:'worry',say:'No, no, NO! Only leave a result out for a real reason, like the gust, and always say it out loud. Never because you do not like it. That is not science. That is wishing.'},
    {who:'noor',face:'smug',say:'Results that agree closely are <b>reliable</b>: we can trust them more. The toy’s “spread” is biggest minus smallest: 0.3 m for our four flights, 2.6 m with the gust. So repeat at least three times, find the mean, check any anomaly.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Sami’s poster now says: “My plane flies 4.05 m. Mean of 4 throws. One throw (6.5 m, gust of wind) left out.” Less showy than 6.5 m. But TRUE. At a science fair, true is better than showy.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does the same plane land in a different place every time?',a:'Nothing is ever exactly the same twice. Your arm throws a tiny bit harder or softer. The air moves a little. The plane tilts a little. Your eye reads the tape a little differently. Lots of tiny differences add up: our four ordinary flights landed up to 0.3 m apart. Scientists expect this wobble in nearly every measurement, so they repeat it.'},
    {q:'Why do we divide by the number of throws? Why not just add them up?',a:'Adding gives the TOTAL of all the flights put end to end: 16.2 m. No single flight went that far! Dividing shares the total out equally between the throws. If every throw had been the same, each one would be 4.05 m. That is why the mean is called a fair share.'},
    {q:'How do we know a result is an anomaly, and not just a normal wobble?',a:'An anomaly sticks out a long way from ALL the others. The four ordinary flights differ by only 0.3 m. The gust flight is more than 2 m away from every one of them. A result that is only a little higher or lower is a normal wobble, and it stays in. Then ask why it is odd: a gust, a slip, a misread tape? Sometimes it is a real surprise, so check it and do not just delete it.'},
    {q:'Why repeat at least three times, and not just twice?',a:'With two different results, such as 4.2 m and 3.9 m, you cannot tell which one is odd, or whether either is. With three or more you can see which results agree. More throws also make the mean steadier. If the results still scatter widely, repeat even more.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'rp-repeat',uses:['mean'],q:'Add up all the results, then divide by how many results there are. The answer is called the ___.',
      bank:['mean',{t:'total',m:'rp-no-divide'},'anomaly'],a:'mean',
      why:'The mean is the fair share of all the results: add them up, then share the total out equally. The total on its own is all the flights put end to end, not a typical flight. And the anomaly is the odd one out, not the answer.'},
    {type:'num',c:'rp-repeat',uses:['mean'],q:'Sami throws his second plane three times: 3 m, 4 m and 5 m. What is the mean flight? Dial the number.',
      a:4,unit:'metres',min:0,max:15,step:1,wrong:{'12':'rp-no-divide','5':'rp-pick-best'},
      why:'Add them: 3 + 4 + 5 = 12. Share 12 between 3 throws: 12 ÷ 3 = 4 m. The 12 is only the total, and 5 m is just the best throw. The mean uses every result.'},
    {type:'teach',c:'rp-repeat',q:'(Biscuit sniffs at Sami’s first throw, 4.2 m. “Mrrow? Why not just trust this one number?”) What do you teach her?',
      opts:[{t:'A careful measurement with a good tape is always exactly right',m:'rp-one-enough'},{t:'If two throws give different numbers, the tape must be broken',m:'rp-broken-tape'},'Every measurement wobbles a little, so one could be off'],a:2,
      why:'Even a careful measurement wobbles a little: the arm, the air and your eyes are never exactly the same twice. A different number on the second throw does not mean the tape is broken. It means we should repeat and compare.'},
    {c:'rp-anomaly',uses:['anomaly'],q:'Noor jumps five times and measures: 31 cm, 33 cm, 32 cm, 33 cm and 32 cm. Which result is the anomaly?',
      opts:[{t:'33 cm, because it is the biggest result',m:'rp-extreme-odd'},'None: all five results are close together',{t:'Every one, as the numbers are not all the same',m:'rp-broken-tape'}],a:1,
      why:'An anomaly sticks out a long way from the others. All five jumps are within 2 cm of each other, so none is odd, not even the biggest or the smallest. Small wobbles like these are normal.'},
    {type:'teach',c:'rp-anomaly',uses:['anomaly','mean'],q:'(Noor times five bounces: 1.2 s, 1.1 s, 1.2 s, 2.9 s and 1.1 s. Mr Gurgle looks guilty: he bumped the stopwatch on the 2.9 s one. Biscuit tilts her head: “Mrrow?”) What do you teach her to do with 2.9 s?',
      opts:[{t:'Keep it in: every result must go into the mean',m:'rp-keep-all'},'Leave it out of the mean, and write down the reason',{t:'Leave it out and say nothing, so nobody argues',m:'rp-drop-quiet'}],a:1,
      why:'The bump is a real reason, so 2.9 s is an anomaly and it goes out of the mean. We say so out loud, with the reason. Without it the mean is (1.2 + 1.1 + 1.2 + 1.1) ÷ 4 = 1.15 s. With it the mean would be 1.5 s, bigger than four of the five results.'},
    {c:'rp-repeat',q:'Noor times Mr Gurgle flying from the tank to the washing line, twice: 2.0 s and 3.4 s. What is the best next step?',
      opts:[{t:'Stop here: two results are enough to be sure',m:'rp-two-enough'},{t:'Leave out the slower one, because we do not like it',m:'rp-drop-quiet'},'Time him a few more times and compare all the results'],a:2,
      why:'Two different results cannot tell us which one is wrong, or whether either is. A few more timings show where the results agree, and then we can work out the mean. Leaving out the slower one just because we do not like it would be cheating.'}
  ],

  more:[
    {type:'num',c:'rp-repeat',q:'Noor rolls a toy car four times. It goes 21 cm, 23 cm, 22 cm and 22 cm. What is the mean distance? Dial the number.',
      a:22,unit:'cm',min:0,max:100,step:1,wrong:{'88':'rp-no-divide','23':'rp-pick-best'},
      why:'Add them: 21 + 23 + 22 + 22 = 88. Share 88 between 4 rolls: 88 ÷ 4 = 22 cm.'},
    {c:'rp-repeat',q:'Team A times a marble and gets 5.0 s, 5.1 s and 5.0 s. Team B gets 3 s, 7 s and 5 s. Whose results can we trust more?',
      opts:[{t:'Team B, because it has the biggest result',m:'rp-pick-best'},{t:'Neither: different numbers mean a broken watch',m:'rp-broken-tape'},'Team A, because its results agree closely'],a:2,
      why:'Small wobbles are normal. Results that agree closely can be trusted more than results that are spread far apart.'},
    {type:'num',c:'rp-anomaly',q:'Noor times Sami’s run four times: 12 s, 14 s, 13 s and 3 s. She started the watch very late for the 3 s one. Leave it out. What is the mean?',
      a:13,unit:'seconds',min:0,max:40,step:1,
      why:'Leave out the anomaly and say why. Then 12 + 14 + 13 = 39, and 39 ÷ 3 = 13 seconds.'},
    {c:'rp-anomaly',q:'Sami times a toy boat: 20 s, 21 s, 35 s and 19 s. Which result should he check as an anomaly?',
      opts:['35 s, as it is far from all the others',{t:'19 s, as it is the smallest of them all',m:'rp-extreme-odd'},{t:'None: every result must go in the mean',m:'rp-keep-all'}],a:0,
      why:'The other three are close together, but 35 s is far from them all. Check it for a reason before you decide what to do.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {c:'mz-reading',uses:['parallax'],q:'Sami reads a jug that holds exactly 100 ml of water. He looks DOWN at the water from above. What does his reading come out as?',
      opts:[{t:'Exactly 100 ml: he looks carefully from above',m:'mz-look-down'},{t:'Less than 100 ml: the water seems lower'},'More than 100 ml: the water seems higher'],a:2,
      why:'From above, the line from your eye crosses the scale at a higher mark, so the water seems higher. That is {{parallax}}. The water has not moved. To read the true 100 ml, put your eye level with the water.'},
    {c:'ss-tilt',q:'Sami asks why the playground feels so cold in December. What is the real reason?',
      opts:[{t:'The Earth is much farther away from the Sun in winter',m:'ss-closer'},{t:'The Sun itself shines less brightly in winter',m:'ss-hotter-sun'},'Our half of the Earth is tilted away from the Sun'],a:2,
      why:'Earth’s axis is tilted, so in December our half leans away from the Sun. The Sun is lower, the days are shorter and the sunlight is spread out. The distance changes very little, and the Sun shines about the same all year.'},
    {c:'wr-measure',uses:['wavelength','frequency'],q:'Sami shakes a long skipping rope twice as fast as before, with the same size of shake. The waves still run at the same speed. What happens to the waves?',
      opts:[{t:'The waves get longer, because he shakes faster',m:'wr-faster-longer'},'More waves fit on the rope, each one shorter',{t:'The waves get taller, as a quick shake is a big one',m:'wr-freq-height'}],a:1,
      why:'Twice the frequency squeezes twice as many waves into the same rope, so each wavelength is shorter. The size of the shake did not change, so the waves are not taller. How fast a wave travels depends on the rope.'},
    {c:'ec-current',uses:['current','ampere'],q:'A battery pushes current round a loop with a lamp in it. A current meter before the lamp reads 2 A. What does a meter just after the lamp read?',
      opts:['Still 2 A: it is the same all the way round',{t:'Less than 2 A, because the lamp uses some up',m:'ec-used-up'},{t:'More than 2 A, because the battery keeps pouring in',m:'ec-pour'}],a:0,
      why:'Current is the same all the way round a simple loop. The electrons keep going round. It is the energy they carry that the lamp changes into light and heat.'}
  ],

  gadget:{id:'stopwatch',name:'The Stopwatch',line:'Back home, Khala Zara hangs a silver stopwatch on the wall, next to the tape measure. “One number can wobble. Many numbers tell the truth. Repeat, find the mean, and say out loud which result you left out. And no, Mr Gurgle, it is not an egg timer.”'},

  /* the cliffhanger: leads into chapter 3 (starts from Zara's "Your thumb is slow.") */
  next:{
    beats:[
      {who:'narrator',scene:'garage',say:'Sami copied his poster in four pens. Meanwhile, in the garage workshop, Noor hung her pendulum (a toy pigeon on a string) from a beam, stopwatch in hand. “My turn! I will time ONE swing.”'},
      {who:'noor',face:'smug',say:'Start, stop: 2.2 seconds. Again: 1.9 seconds. Again: 2.1 seconds. Why does it keep changing?! The pigeon swings the same way every time!'},
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'Noor, now you know how Sami felt. Three tries, three answers. But this wobble has another cause. It is not the pigeon. You are the problem. <b>Your thumb is slow.</b>'},
      {who:'noor',face:'wow',say:'My THUMB?!'}
    ],
    teaser:'Next: why Noor’s thumb is slow…'
  }
});
})();
