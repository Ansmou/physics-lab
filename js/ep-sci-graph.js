/* Physics Lab: World 7 "Scientist Skills", chapter 5 of 6, "Dots and Lines" (graphs: plotting dots, the line of best fit, proportional, curves, odd dots).
   Room S.3. Part of the serial "The Case of the Too-Good Results" (already named in the engine, so no `serial` field).
   Story first, then the toy, then the words. It continues from the last beats of chapter 4 (Gurgle shows his long list of bean heights and Zara says
   "A list hides patterns. A picture shows them.") and ends with Zara noticing that the Gold Seed numbers look too good (hand-over to chapter 6). */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'line-of-best-fit',w:'line of best fit',say:'LINE uv BEST fit',room:'S.3',mean:'A smooth line (or curve) drawn through the middle of the dots on a graph. It goes as near to all the dots as it can, with about as many dots above it as below. It does not join the dots.',ex:'The line of best fit went up through the middle of the dots, even though some dots sat a little off it.',root:'“Fit” means to match well, like a shoe that fits your foot. The line of best fit is the line that matches your dots best.',ur:'بہترین موزوں لکیر (نقطوں کے بیچ میں سے گزرنے والی ہموار لکیر)',formal:'A line of best fit is a smooth straight line or curve drawn on a graph so that it passes as close as possible to all the plotted points, with roughly equal numbers of points above and below it. It need not pass through every point, and it is not drawn by joining the points. A point that lies far from the line is an anomaly: it is checked, and it is left out when the line is drawn.'});
PL.word({id:'proportional',w:'proportional',say:'pro-POR-shun-ul',room:'S.3',mean:'Two things are proportional when doubling one doubles the other too. On a graph, their dots make a straight line that starts at the corner, where both are zero.',ex:'The water in the bucket was proportional to the time: twice as many minutes gave twice as many litres.',root:'From the Latin “pro portione”, which means “in share”. Proportional things grow in the same share, so twice as much of one gives twice as much of the other.',ur:'راست متناسب (ایک دگنا ہو تو دوسرا بھی دگنا)',formal:'Two quantities are directly proportional if their ratio stays constant: doubling one doubles the other. The graph of two directly proportional quantities is a straight line through the origin (0, 0). A straight line that does not pass through the origin shows a steady change, but not a proportional one.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'gr-plot',name:'Graphs: dots show the pattern that a list hides',world:'sci',room:'S.3',
  sum:'A list of numbers hides its pattern. A graph turns every row of the list into one dot. The thing you change (or time) goes along the line at the bottom, and the thing you measure goes up the side. Then a climb, a bend or an odd dot shows up at once. Reading between two dots is a good guess. Reading far past the last dot is only a guess, because nobody measured there. In the toy, four lists became graphs: Sami’s paper plane (6 dots), the bucket (5 dots), Noor’s pendulum (6 dots) and Gurgle’s Gold Seed beans (10 dots).',
  dinner:'A tap fills a bucket: 1 minute 2 litres, 2 minutes 4 litres, 3 minutes 6 litres, 4 minutes 8 litres. If you draw dots for this list, which numbers go along the bottom? And about how many litres at 3 and a half minutes? (The minutes go along the bottom. About 7 litres: between two dots is a safe guess.)',
  home:'With a grown-up, stand at a line and take 1 big step, then 2, then 3, then 4 and 5 big steps. Measure each distance with a tape or a piece of string. Write the numbers in a table, then draw one dot for each row on squared paper: steps along the bottom, metres up the side. Do the dots climb in a pattern?'});
NEXT.concept({id:'gr-fit',name:'The line of best fit, proportional, and curves',world:'sci',room:'S.3',
  sum:'A line of best fit is a smooth line (or curve) through the middle of the dots, as near to all of them as it can get, with about as many above as below. It does not join the dots, and it is not drawn from the first dot to the last. A dot far off the line is an anomaly: circle it, check it, leave it out of the line, and say so. A straight line through the corner (0, 0) means the two things are proportional: double one, double the other. Dots that bend, like the pendulum (25, 100 and 225 cm of string gave 1.0, 2.0 and 3.0 s), need a smooth curve, and then the two things are not proportional. In the toy, the bucket filled 2 litres every minute, and its line started at the corner.',
  dinner:'A rickshaw ride costs 20 rupees to sit down, plus 10 rupees for each kilometre. So 1 km costs 30 rupees and 2 km costs 40 rupees. Is the cost proportional to the distance? (No. Doubling the distance from 1 km to 2 km did not double the cost from 30 to 40. The line does not start at zero.)',
  home:'With a grown-up, hang a small weight on a string and let it swing, away from people. Time 20 swings with a phone clock for a 25 cm string and for a 100 cm string, and divide each time by 20. The string that is 4 times longer takes only about 2 times as long for one swing. Try a few lengths and plot them as dots: is it a straight line or a curve?'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'gr-swap',c:'gr-plot',
  kid:'The thing you CHANGE (and time) goes along the line at the bottom of the graph. The thing you MEASURE goes up the side. Read the label on each line before you read the dots.',
  parent:'Your child may swap the two lines of a graph. The thing that was changed (or time) belongs along the bottom, and the thing that was measured goes up the side.',
  talk:'Ask: “If we measure how tall a bean is on each day, what goes along the bottom, the days or the heights? Which one did we choose, and which one did we find out?”'});
NEXT.misc({id:'gr-join',c:'gr-fit',
  kid:'It is easy to think the line must touch every dot, joined one to the next. But every measurement wobbles a little, and a zigzag copies every wobble. A line of best fit runs through the middle of the dots and shows the pattern behind the wobbles.',
  parent:'Your child may join the dots with a zigzag instead of drawing a smooth line of best fit.',
  talk:'Ask: “A friend draws a zigzag through ten wobbly dots. Does the zigzag tell us the pattern, or only where every wobble happened?”'});
NEXT.misc({id:'gr-ends',c:'gr-fit',
  kid:'Join just the first dot to the last, and the dots in between can all end up on one side. A line of best fit uses ALL the dots, with about as many above it as below it.',
  parent:'Your child may draw the line from the first dot to the last dot and ignore the dots in between.',
  talk:'Ask: “If the first and last dots are a little low and the middle dots are higher, will a line from the first dot to the last go through the middle ones?”'});
NEXT.misc({id:'gr-odd-pull',c:'gr-fit',
  kid:'You are not alone if you want to tilt the line to catch an odd dot. But one far-off dot drags the line away from all the others. Leave the odd dot off the line, circle it, and find out what went wrong. Then say that you left it out.',
  parent:'Your child may bend or tilt the line to reach an anomaly (an odd result), which pulls the line away from the pattern in all the other dots.',
  talk:'Ask: “One dot is far from the rest. If you tilt the line to reach it, what happens to the other five dots?”'});
NEXT.misc({id:'gr-hide-odd',c:'gr-fit',
  kid:'Good scientists never hide a result, even to look neat. They circle the odd dot, try to find out why it happened, leave it out of the line, and say so out loud.',
  parent:'Your child may think an odd result should simply be erased. Honest practice is to show it, check it, and say why it was left out of the line.',
  talk:'Ask: “If a friend hid one of their results, could you trust the rest? Why does saying ‘I left this one out, and here is why’ make people trust you more?”'});
NEXT.misc({id:'gr-far-sure',c:'gr-plot',
  kid:'A line is only checked where there are dots. Between two dots it is a good guess. Far past the last dot it is only a guess, because nobody measured there. In the toy, that part of the line is dotted.',
  parent:'Your child may treat a line that is extended far beyond the data as if it had been measured.',
  talk:'Ask: “A bean plant grew 1 cm a day for 10 days. Will it be 365 cm tall after a year? What might stop it?”'});
NEXT.misc({id:'gr-all-straight',c:'gr-fit',
  kid:'Many people first think every graph line must be drawn with a ruler. But some dots really do bend, like the pendulum dots. A ruler line then misses the middle dots. Draw a smooth curve through the middle instead.',
  parent:'Your child may force a straight line through dots that clearly curve.',
  talk:'Ask: “If the dots bend like a banana, will a straight ruler line go near most of them?”'});
NEXT.misc({id:'gr-prop-up',c:'gr-fit',
  kid:'A plant is 4 cm tall on day 0 and grows 1 cm a day. Its line is straight, but day 1 is 5 cm and day 2 is 6 cm. Twice the days did not give twice the height (10 cm). So a straight line that climbs is not always proportional. It must also start at the corner, where both numbers are zero.',
  parent:'Your child may call every rising straight line proportional. A proportional line must also pass through the corner (0, 0).',
  talk:'Ask: “A rickshaw costs 20 rupees to sit down, plus 10 rupees for each km. Does 2 km cost double the price of 1 km?” (It costs 30 for 1 km and 40 for 2 km, so no.)'});
NEXT.misc({id:'gr-prop-curve',c:'gr-fit',
  kid:'The pendulum curve starts at the corner, but 4 times the string gave only 2 times the swing time. So starting at the corner is not enough. A proportional line must be STRAIGHT too.',
  parent:'Your child may think that starting at (0, 0) is enough to make something proportional, even if the line is a curve.',
  talk:'Ask: “If you make a pendulum string twice as long, does one swing take twice as long? What does the bend in the graph tell us?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   Four lists become graphs (the stepper chooses which one). Each has a table on the left, a graph on the right, and a line the child places by tapping:
   a tap on the LEFT half of the graph moves the left end of the line, a tap on the RIGHT half moves the right end (the end heights snap to a grid:
   0.5 for the plane, bucket and beans, 0.25 for the pendulum). The line is drawn solid as far as the last dot and dotted after it ("only a guess").
   1. Sami's paper plane, run-up steps 1 to 6 -> distance in metres: 0.8, 2.3, 3.3, 4.2, 7.0, 5.7. The fifth dot is the odd one (Biscuit pounced on
      the plane): it is ringed in orange and left out of the scoring. The best line through the other five dots is 0.2 + 0.96 x steps, about one metre
      more for each extra step; its misses are 0.4, 0.2, 0.2, 0.2 and 0.2 metres. The quick line from the first dot to the last (left end 0, right
      end 6.5) has every middle dot above it: the toy holds it at 2 stars ("every dot is on the same side"). Three stars: the ends 0 and 7, 0.5 and 6.5,
      0.5 and 7, or 0 and 7.5.
   2. The bucket under the tap, 1 to 5 minutes -> 2, 4, 6, 8, 10 litres (a pretend steady tap, read to the nearest litre). The line through the
      corner climbs 2 litres every minute: proportional. In the toy the line ends at 6 minutes, 12 litres.
   3. Noor's pendulum, string length 9, 25, 49, 100, 169, 225 cm -> period 0.6, 1.0, 1.4, 2.0, 2.6, 3.0 s (timed over 20 swings, rounded to 0.1 s).
      These follow period = square root of the length / 5. A ruler line cannot follow them (the best ruler line gets one star at most); the
      "Bendy line" with the left end at 0 and the right end at 3.0 s fits every dot exactly.
   4. Gurgle's Gold Seed bean, days 1 to 10 -> 1.0, 2.0, ... 10.0 cm: every dot sits exactly on a straight line through the corner. (Too good: next chapter.)
   Stars: 3 / 2 / 1 / 0, from how near the line is to the dots (the odd dot is not counted). Three stars become two when every dot (3 or more) sits on
   one side of the line, and the wrong kind of line (a ruler on the bend, or a bend on a straight row) gets one star at most. The toy is a model: the
   bucket, pendulum and bean numbers are neat on purpose, and real dots wobble more, as the plane dots do. */

function gIcon(kind){
  /* a schematic picture of Sami's six dots (the fifth is odd), a little wobblier than the real data so that the three lines look different */
  var P=[[24,80],[37,60],[50,52],[63,44],[76,16],[89,36]],s='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 6 V90 H98" fill="none" stroke="#8a5530" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',i,ln;
  if(kind==='mid')ln='M16 80 L96 24';
  else if(kind==='zig')ln='M'+P.map(function(p){return p[0]+' '+p[1];}).join(' L');
  else ln='M24 80 L89 36';
  s+='<path d="'+ln+'" fill="none" stroke="#e2574c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  for(i=0;i<P.length;i++)s+='<circle cx="'+P[i][0]+'" cy="'+P[i][1]+'" r="6" fill="'+(i===4?'#e07a1f':'#3f87c9')+'" stroke="#fff" stroke-width="2"/>';
  return s+'</svg>';
}

NEXT.episode({
  id:'sci-graph',title:'Dots and Lines',world:'sci',guest:'amna',scene:'library',room:'S.3',
  concepts:['gr-plot','gr-fit'],
  words:['line-of-best-fit','proportional'],

  /* 1. the story hook: continues straight from "A list hides patterns. A picture shows them." A problem, not a lesson */
  hook:[
    {who:'narrator',scene:'library',say:'In the library, Zara pinned Gurgle’s long list of numbers up. It looked like a boring shopping list. Mr Gurgle puffed out his chest. “Hroo.” (Translation: “Please start clapping. I am a famous scientist now.”)'},
    {who:'sami',face:'think',say:'But Khala, how can a picture show a pattern? The numbers are the numbers! If I draw them, they are still just numbers.'},
    {who:'amna',face:'smug',say:'Hello again! I came by with the fair rosettes. I tell my class: a graph is a picture that talks. So let us make it talk!'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Remember Biscuit’s pawprint graph? One dot for each number. Time, or the thing you change, goes along the bottom. The thing you measure goes up the side. Gurgle’s list is long, so let us practise on something smaller first.'},
    {who:'narrator',say:'Sami threw his paper plane six times. Each throw had a longer run-up (the steps he took before it): 1 step, then 2, 3, 4, 5 and 6. Noor measured every flight with a tape. Her list, in metres: 0.8, 2.3, 3.3, 4.2, 7.0, 5.7.'},
    {who:'narrator',say:'On the fifth throw, Biscuit pounced on the plane and sent it skidding under the reading tables. “Mrrow.” (Translation: “Seven metres? You are welcome.”)'},
    {who:'sami',face:'cheer',say:'Easy! Make a dot for each number, then join the dots, one to the next, like in my colouring book. A zigzag through every dot!'},
    {who:'noor',face:'think',say:'Or draw one quick line from the first dot to the last? Fewer scribbles. Khala, which one is right? Or is it neither?'}
  ],

  /* 2. a guess before the experiment: the line through wobbly dots */
  predict:{
    q:'Sami’s six plane dots wobble a little, and one dot is odd (Biscuit’s pounce). Zara holds a ruler and chalk. Which line shows the pattern best?',
    c:'gr-fit',truth:'mid',
    opts:[
      {k:'zig',label:'A zigzag from dot to dot',icon:gIcon('zig'),m:'gr-join'},
      {k:'mid',label:'A smooth line through the middle',icon:gIcon('mid')},
      {k:'ends',label:'One line from the first dot to the last',icon:gIcon('ends'),m:'gr-ends'}
    ]
  },
  toyTip:'Press PLOT THE DOTS, then tap the graph to place your line, and press CHECK. Try all four data sets, the bendy line and Show the idea!',

  /* 3. the toy: a list becomes dots, the child places a line, and the toy counts how near it is. See the numbers above.
     api.ran() fires after each CHECK of a line on plotted dots. */
  toy:function(api){
    var st=api.state;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',MUTE='#46647f',BROWN='#7a4a12',BLUE='#3f87c9',ORG='#e07a1f',RED='#e2574c',GREEN='#2f9a52',PINK='#d6336c',PURPLE='#8a3fb3',GOLD='#ffc83d';
    var TX=6,TY=34,TW=144,TH=234,GX=156,GY=34,GW=358,GH=234,PX0=216,PX1=498,PY0=50,PY1=214;
    var DATA=[
      {name:'Sami’s paper plane',h1:'steps',h2:'m',xl:'run-up (steps)',yl:'distance (m)',xmax:7,ymax:8,xt:1,yt:2,dec:1,snap:.5,odd:4,curve:false,
        pts:[[1,.8],[2,2.3],[3,3.3],[4,4.2],[5,7],[6,5.7]],t3:.4,t2:.8,t1:1.6},
      {name:'Sami’s bucket',h1:'min',h2:'litres',xl:'time (min)',yl:'water (litres)',xmax:6,ymax:12,xt:1,yt:2,dec:0,snap:.5,odd:-1,curve:false,
        pts:[[1,2],[2,4],[3,6],[4,8],[5,10]],t3:.55,t2:1.1,t1:2.2},
      {name:'Noor’s pendulum',h1:'cm',h2:'s',xl:'string length (cm)',yl:'period (s)',xmax:225,ymax:3.5,xt:75,yt:1,dec:1,snap:.25,odd:-1,curve:true,
        pts:[[9,.6],[25,1],[49,1.4],[100,2],[169,2.6],[225,3]],t3:.1,t2:.14,t1:.35},
      {name:'Gurgle’s Gold Seed',h1:'day',h2:'cm',xl:'time (days)',yl:'height (cm)',xmax:10,ymax:12,xt:2,yt:2,dec:1,snap:.5,odd:-1,curve:false,
        pts:[[1,1],[2,2],[3,3],[4,4],[5,5],[6,6],[7,7],[8,8],[9,9],[10,10]],t3:.55,t2:1.1,t1:2.2}
    ];
    /* the best line for each list: the least-squares line without the odd dot (a ruler line), or the exact pendulum curve (period = square root of length / 5) */
    function lsq(d){
      var xs=[],ys=[],n,mx=0,my=0,i,sxy=0,sxx=0,b,a;
      d.pts.forEach(function(p,i2){if(i2!==d.odd){xs.push(p[0]);ys.push(p[1]);}});
      n=xs.length;for(i=0;i<n;i++){mx+=xs[i];my+=ys[i];}mx/=n;my/=n;
      for(i=0;i<n;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sxx+=(xs[i]-mx)*(xs[i]-mx);}
      b=sxy/sxx;a=my-b*mx;return {yL:a,yR:a+b*d.xmax,b:0};
    }
    DATA.forEach(function(d){d.ref=d.curve?{yL:0,yR:Math.sqrt(d.xmax)/5,b:4}:lsq(d);});

    st.set=0;st.ph='idle';st.t=0;st.heard=0;st.plotted=false;st.checked=false;st.stars=0;st.idea=false;st.join=false;st.bendy=false;
    st.drag=0;st.moved=false;st.cel=0;st.clock=0;st.checks=0;st.L={yL:4,yR:4};
    api.cleanup=function(){st.ph='idle';st.drag=0;};

    function D(){return DATA[st.set];}
    function snapV(v){var d=D();return clamp(Math.round(v/d.snap)*d.snap,0,d.ymax);}
    function startLine(){var m=snapV(D().ymax/2);st.L={yL:m,yR:m};}
    function cur(){return {yL:st.L.yL,yR:st.L.yR,b:st.bendy?4:0};}
    /* the line is a smooth bend between its two end heights: b = 0 is a ruler line, b = 4 is the curve that fits the pendulum */
    function sOf(d,L,x){var A=d.xmax*L.b/4,B=d.xmax-A;return A<1e-9?x/B:(-B+Math.sqrt(B*B+4*A*x))/(2*A);}
    function lineY(d,L,x){return L.yL+(L.yR-L.yL)*sOf(d,L,x);}
    function rms(d,L){var s=0,n=0;d.pts.forEach(function(p,i){if(i===d.odd)return;var e=p[1]-lineY(d,L,p[0]);s+=e*e;n++;});return Math.sqrt(s/n);}
    function starsOf(d,L){var r=rms(d,L);return r<=d.t3?3:(r<=d.t2?2:(r<=d.t1?1:0));}
    /* how many dots (the odd one left out) sit above, below or on the line: a line of best fit has about as many above as below */
    function balance(d,L){
      var a=0,b=0,o=0;
      d.pts.forEach(function(p,i){var e;if(i===d.odd)return;e=p[1]-lineY(d,L,p[0]);if(Math.abs(e)<.02*d.ymax)o++;else if(e>0)a++;else b++;});
      return {above:a,below:b,on:o};
    }
    function iv(d){return Math.min(.45,2.6/d.pts.length);}
    function nVis(){var d=D();if(st.plotted)return d.pts.length;if(st.ph!=='plot')return 0;return Math.min(d.pts.length,Math.floor(st.t/iv(d))+1);}
    function gx(d,v){return PX0+v/d.xmax*(PX1-PX0);}
    function gy(d,v){return PY1-v/d.ymax*(PY1-PY0);}
    function fmt(v,dec){return dec?v.toFixed(dec):String(Math.round(v));}

    /* ---------- what the controls do ---------- */
    function newSet(v){st.set=v;st.ph='idle';st.t=0;st.heard=0;st.plotted=false;st.checked=false;st.stars=0;st.moved=false;st.drag=0;st.cel=0;startLine();}
    function plotMsg(d){
      if(st.set===0)return 'Six numbers, six dots. See the climb? The list hid it. The <b>orange</b> dot is odd: that was Biscuit’s pounce.';
      if(st.set===1)return 'Sami’s bucket under a tap. Five dots in a neat row, climbing from the corner. Where would you lay your ruler?';
      if(st.set===2)return 'Noor’s pendulum: string length and the time of one swing. Do the six dots climb in a straight row, or do they bend?';
      return 'Gurgle’s beans: ten dots, one for each day. Where would you lay your ruler?';
    }
    function go(){
      st.ph='plot';st.t=0;st.heard=0;st.plotted=false;st.checked=false;st.stars=0;st.moved=false;st.cel=0;startLine();SFX.swish();
    }
    function donePlot(){st.ph='idle';st.plotted=true;st.t=0;SFX.ok();api.say(plotMsg(D()),'zara');}
    function react(d,s,lop){
      if(d.curve&&!st.bendy)return 'These dots <b>bend</b>, and a ruler line cannot follow a bend. Press <b>Bendy line</b>, then place the ends again!';
      if(!d.curve&&st.bendy)return 'Your line is bent, but these dots go in a <b>straight</b> row. Switch the bendy line off.';
      if(lop)return 'Close! But every dot is on the same side of your line. A line of best fit has about <b>as many dots above as below</b>. Nudge it towards the middle.';
      if(s===3){
        if(st.set===0)return 'Three stars! Your line runs through the middle of the dots, and the odd dot is left out.';
        if(st.set===1)return 'Three stars! The line starts at the corner and climbs <b>2 litres every minute</b>.';
        if(st.set===2)return 'Three stars! A smooth curve through the middle of every dot. Each extra second needs a lot more string.';
        return 'Three stars! Every dot sits right on the line: <b>1 cm taller every day</b>.';
      }
      if(s===2)return 'A good line! Make the dashed misses a little shorter: nudge one end.';
      if(s===1)return 'Getting nearer. The dashed lines show how far your line is from each dot. Make them shorter.';
      return 'Not near yet. Tap the left of the graph to move the left end, and the right of the graph to move the right end.';
    }
    function check(){
      var d=D(),L=cur(),s,bal,lop;
      if(st.ph==='plot')return;
      if(!st.plotted){api.say('Press <b>PLOT THE DOTS</b> first. Then your line has something to fit!','zara');SFX.almost();return;}
      s=starsOf(d,L);bal=balance(d,L);
      if(d.curve!==st.bendy)s=Math.min(s,1);   /* the wrong kind of line (ruler on a bend, or a bend on a straight row) never scores well */
      /* a line with every dot on one side (like a quick line from the first dot to the last) cannot win three stars */
      lop=(d.curve===st.bendy)&&s===3&&bal.above+bal.below>=3&&(bal.above===0||bal.below===0);
      if(lop)s=2;
      st.checked=true;st.stars=s;st.checks++;st.cel=s===3?1.6:0;
      if(s===3)SFX.tada();else if(s===2)SFX.ding();else if(s===1)SFX.ok();else SFX.almost();
      api.say(react(d,s,lop),'zara');
      api.ran({set:st.set,stars:s,bendy:st.bendy,checks:st.checks});
    }
    function setEnd(y){
      var d=D(),v=snapV((PY1-y)/(PY1-PY0)*d.ymax),k=st.drag===1?'yL':'yR';
      if(v!==st.L[k]){st.L[k]=v;st.checked=false;st.moved=true;SFX.tap();}
    }
    /* the same two ends moved by buttons, one grid step a press, for a child who plays with the keyboard */
    function nudge(k,dir){
      var v;
      if(st.ph==='plot')return;
      if(!st.plotted){api.say('Press <b>PLOT THE DOTS</b> first. Then you can move your line!','zara');SFX.almost();return;}
      v=snapV(st.L[k]+dir*D().snap);
      if(v!==st.L[k]){st.L[k]=v;st.checked=false;st.moved=true;SFX.tap();}
    }
    /* a stepper with no dots of its own: the line can also be dragged, so each press moves the line from where it is now */
    function endCtl(name,k){
      var d=api.stepper(name+' end',0,0,0,function(v,dir){nudge(k,dir);}),lab=d.querySelector('.lab');
      Array.prototype.forEach.call(d.querySelectorAll('.step'),function(b,i){
        b.innerHTML=i?'▲':'▼';b.setAttribute('aria-label',name+' end '+(i?'up':'down'));b.onclick=function(){nudge(k,i?1:-1);};
      });
      d.style.gap='4px';d.style.padding='6px 4px';lab.style.minWidth='0';lab.style.width='44px';
    }
    api.stepper('Data set (1 to 4)',1,4,1,function(v){newSet(v-1);SFX.pop();});
    api.button('▶ PLOT THE DOTS',go,'go big');
    endCtl('Left','yL');
    endCtl('Right','yR');
    api.button('✔ CHECK MY LINE',check,'');
    api.toggle('💡 Show the idea',function(on){st.idea=on;SFX.pop();});
    api.toggle('🌀 Bendy line',function(on){st.bendy=on;st.checked=false;SFX.pop();});
    api.toggle('✏ Join the dots',function(on){st.join=on;SFX.pop();});
    api.onPointer({
      down:function(x,y){
        if(!st.plotted||st.ph==='plot')return;
        if(x<GX||x>GX+GW||y<PY0-18||y>PY1+18)return;
        st.drag=x<(PX0+PX1)/2?1:2;setEnd(y);
      },
      move:function(x,y){if(st.drag)setEnd(y);},
      up:function(){st.drag=0;}
    });

    api.onTick(function(dt){
      var d,n,v;
      dt=Math.min(dt,.05);st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.ph==='plot'){
        d=D();n=d.pts.length;st.t+=dt;
        v=Math.min(n,Math.floor(st.t/iv(d))+1);
        if(v>st.heard){st.heard=v;SFX.pop();}
        if(st.t>=(n-1)*iv(d)+.55)donePlot();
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
    function star(cx,cy,r,fill,stroke){
      var i,a,rr;
      ctx.beginPath();
      for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;rr=i%2?r*.45:r;if(i)ctx.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));else ctx.moveTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));}
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();
    }
    function pathS(d,L,s0,s1){
      var A=d.xmax*L.b/4,B=d.xmax-A,i,N=36,s,x,y;
      ctx.beginPath();
      for(i=0;i<=N;i++){s=s0+(s1-s0)*i/N;x=A*s*s+B*s;y=L.yL+(L.yR-L.yL)*s;if(i)ctx.lineTo(gx(d,x),gy(d,y));else ctx.moveTo(gx(d,x),gy(d,y));}
    }
    /* a line: solid as far as the last dot, dotted after it (only a guess). dash = a dashed ghost line instead */
    function drawLine(d,L,col,w,dash){
      var last=d.pts[d.pts.length-1][0],sl=clamp(sOf(d,L,last),0,1);
      ctx.lineCap='round';ctx.strokeStyle=col;ctx.lineWidth=w;
      if(dash){ctx.setLineDash([9,7]);pathS(d,L,0,1);ctx.stroke();ctx.setLineDash([]);return;}
      ctx.setLineDash([]);pathS(d,L,0,sl);ctx.stroke();
      if(sl<1){ctx.setLineDash([2,8]);pathS(d,L,sl,1);ctx.stroke();ctx.setLineDash([]);}
    }

    function drawTable(d,n){
      var i,y,pitch=d.pts.length<=6?30:19,col,hl;
      panel(TX,TY,TW,TH,CREAM,'#cfae86');
      txt(d.h1,72,TY+22,17,MUTE,'right');txt(d.h2,140,TY+22,17,MUTE,'right');
      line2(TX+8,TY+29,TX+TW-8,TY+29,'#cfae86',2);
      for(i=0;i<d.pts.length;i++){
        y=TY+52+i*pitch;
        hl=st.ph==='plot'&&i===n-1;
        if(hl){rr2(TX+5,y-18,TW-10,pitch>=24?26:21,6);ctx.fillStyle='#ffe9a8';ctx.fill();}
        col=(st.plotted&&i===d.odd)?ORG:INK;
        txt(fmt(d.pts[i][0],0),72,y,17,col,'right');
        txt(fmt(d.pts[i][1],d.dec),140,y,17,col,'right');
      }
    }

    function caption(){
      var d=D();
      if(st.ph==='plot')return 'One row of the list, one dot on the graph...';
      if(!st.plotted)return 'Press PLOT THE DOTS: every row of the list becomes one dot.';
      if(st.join)return st.set===0?'A zigzag copies every wobble, even the odd dot.':'Joining dot to dot just copies every wobble in the dots.';
      if(st.idea){
        if(st.set===0)return 'Dashed misses. The line leaves the odd dot out, with about as many dots above as below.';
        if(st.set===1)return 'Double the minutes, double the litres. A straight line through the corner means proportional.';
        if(st.set===2)return '4 times the string (25 to 100 cm) gives only 2 times the swing time (1.0 to 2.0 s).';
        return 'Every dot sits exactly on the line: 1 cm taller every day.';
      }
      if(st.checked)return st.stars===3?'Great line! The dashed misses are small.':'The dashed misses show how far your line is from the dots.';
      return 'Tap left or right of the graph to move that end of your line. Then press CHECK.';
    }

    api.onDraw(function(){
      var d=D(),i,v,x,y,p,n=nVis(),L=cur(),show=st.plotted,age,r,e,bl,above=0,below=0,on=0,txs,hx,hy,k,bob;
      ctx.fillStyle='#f6e3c3';ctx.fillRect(0,0,520,340);
      chip(d.name,6,23,'left',CREAM,INK,17);
      chip('data set '+(st.set+1)+' of 4',514,23,'right',CREAM,MUTE,17);
      drawTable(d,n);

      /* the graph: the line along the bottom is what we change, the line up the side is what we measure */
      panel(GX,GY,GW,GH,CREAM,'#cfae86');
      for(v=0;v<=d.xmax+1e-6;v+=d.xt){x=gx(d,v);if(v>0)line2(x,PY0,x,PY1,'rgba(23,57,92,.10)',1);txt(String(v),x,PY1+22,17,MUTE,'center');}
      for(v=0;v<=d.ymax+1e-6;v+=d.yt){y=gy(d,v);if(v>0)line2(PX0,y,PX1,y,'rgba(23,57,92,.10)',1);txt(String(v),PX0-8,y+6,17,MUTE,'right');}
      line2(PX0,PY0-6,PX0,PY1,INK,3);line2(PX0,PY1,PX1+8,PY1,INK,3);
      txt(d.xl,(PX0+PX1)/2,PY1+44,17,INK,'center');
      ctx.save();ctx.translate(GX+20,(PY0+PY1)/2+4);ctx.rotate(-Math.PI/2);txt(d.yl,0,0,17,INK,'center');ctx.restore();

      /* the lines (clipped to the graph) */
      if(show){
        ctx.save();ctx.beginPath();ctx.rect(PX0-2,PY0-10,PX1-PX0+10,PY1-PY0+12);ctx.clip();
        if(st.checked)drawLine(d,d.ref,GREEN,4,true);
        drawLine(d,L,RED,5,false);
        ctx.restore();
        bl=balance(d,L);above=bl.above;below=bl.below;on=bl.on;
        if(st.checked||st.idea){
          for(i=0;i<d.pts.length;i++){
            p=d.pts[i];y=lineY(d,L,p[0]);
            line2(gx(d,p[0]),gy(d,p[1]),gx(d,p[0]),gy(d,y),i===d.odd?'rgba(224,122,31,.6)':PINK,3,[4,4]);
          }
        }
        if(st.join){
          ctx.strokeStyle=PURPLE;ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();
          for(i=0;i<d.pts.length;i++){x=gx(d,d.pts[i][0]);y=gy(d,d.pts[i][1]);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}
          ctx.stroke();
        }
      }

      /* the dots: each pops in with a guide to the line along the bottom and the line up the side */
      for(i=0;i<n;i++){
        p=d.pts[i];x=gx(d,p[0]);y=gy(d,p[1]);
        age=st.plotted?9:st.t-i*iv(d);
        r=age<.3?6.5+9*(1-age/.3):6.5;
        if(age<.45){line2(x,y,x,PY1,'rgba(23,57,92,'+(.5*(1-age/.45)).toFixed(2)+')',2,[4,4]);line2(PX0,y,x,y,'rgba(23,57,92,'+(.5*(1-age/.45)).toFixed(2)+')',2,[4,4]);}
        circ(x,y,r,(i===d.odd&&st.plotted)?ORG:BLUE,'#ffffff',2);
        if(i===d.odd&&st.plotted){circ(x,y,13,null,ORG,3);txt('odd?',x,y-19,17,ORG,'center');}
      }

      /* the two ends of the child's line */
      if(show){
        hx=[PX0,PX1];hy=[gy(d,L.yL),gy(d,L.yR)];
        for(k=0;k<2;k++){
          if(!st.moved){ctx.globalAlpha=.55;circ(hx[k],hy[k],13+4*Math.abs(Math.sin(st.clock*4)),null,RED,3);ctx.globalAlpha=1;}
          circ(hx[k],hy[k],9,'#ffffff',RED,3);
          ctx.fillStyle=RED;
          ctx.beginPath();ctx.moveTo(hx[k],hy[k]-17);ctx.lineTo(hx[k]-5,hy[k]-11);ctx.lineTo(hx[k]+5,hy[k]-11);ctx.closePath();ctx.fill();
          ctx.beginPath();ctx.moveTo(hx[k],hy[k]+17);ctx.lineTo(hx[k]-5,hy[k]+11);ctx.lineTo(hx[k]+5,hy[k]+11);ctx.closePath();ctx.fill();
        }
        if(st.idea){
          txs=(above+below===0&&on>0)?'all dots on the line':'above '+above+' · below '+below;
          chip(txs,PX0+3,PY0+26,'left',CREAM,INK,17);
        }
      }

      /* the score and the caption */
      bob=st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0;
      panel(6,272,144,62,CREAM,'#cfae86');
      txt('How near?',16,292,17,INK,'left');
      for(i=0;i<3;i++)star(32+i*44,317-(st.checked&&i<st.stars?bob:0),13,(st.checked&&i<st.stars)?GOLD:'#efe6d2',(st.checked&&i<st.stars)?'#c98a22':'#bfae8a');
      panel(156,272,358,62,'rgba(255,236,196,.95)','#cfae86');
      ctx.font='800 17px Quicksand, sans-serif';ctx.fillStyle=BROWN;ctx.textAlign='left';
      wrap(caption(),168,291,334,19);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head=p==='mid'?'You guessed <b>a smooth line through the middle</b>. Yes!':(p==='zig'?'You guessed <b>a zigzag from dot to dot</b>. Not this time! It copies every wobble.':'You guessed <b>one line from the first dot to the last</b>. Not this time! It ignores the dots between.');
      return head+' In the toy, the lines through the <b>middle</b> of the dots scored best.'+(E.last&&E.last.stars===3?' And you won three stars!':'');}},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The line through the middle has a name: the {{line-of-best-fit|line of best fit}}. It goes as near to all the dots as it can, with about as many dots above as below. It does not need to touch every dot.'},
    {who:'noor',face:'smug',say:'But what about the odd dot, the one where Biscuit pounced? Should we tilt the line up to catch it? It is a measurement too!'},
    {who:'zara',face:'cheer',say:'No. A dot far off the line is an {{anomaly}}. Leave it off the line, but never hide it. Circle it, find out why, and say that you left it out. (Biscuit has promised to pounce on nothing else.)'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'The bucket dots made a straight row from the corner, where both numbers are 0. The pretend tap gave 2 litres every minute. Twice the minutes gave twice the litres: they are {{proportional}}. The {{gradient}} shows how fast it fills.'},
    {who:'sami',face:'wow',say:'So a straight line that starts at the corner means proportional? What if the line starts higher up, and climbs?'},
    {who:'zara',face:'think',say:'Then it is straight, but not proportional: double the time would not double the number. The pendulum dots bent, so a ruler line missed them. Strings of 25, 100 and 225 cm gave 1.0, 2.0 and 3.0 seconds: a curve.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Between two dots, the line is a good guess. Far past the last dot it is only a guess, so the toy dotted it. A pattern is a clue, not a sure answer. Now, Sami, pass me a ruler. No, not my other spanner. A RULER.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why not just look at the list? I can read numbers!',a:'You can, but eyes are slow at comparing lots of numbers and very quick at seeing shapes. In a graph, a climb, a bend or an odd dot jumps out at once. Try spotting Biscuit’s 7.0 in the list, and then on the graph.'},
    {q:'But why can’t we just join the dots? That touches every dot!',a:'Every measurement wobbles a little: a tape slips, a hand shakes, a plane meets a puff of wind. A zigzag copies each wobble as if it were real. The line of best fit smooths the wobbles out and shows what the dots are really saying.'},
    {q:'But why must a proportional line start at the corner?',a:'The corner means 0 and 0: zero minutes, zero litres, because nothing has dripped yet. If a line started at 3 litres and added 2 each minute, one minute would give 5 litres and two minutes 7. Doubling the time would not double the litres.'},
    {q:'But why does the pendulum make a curve and not a straight line?',a:'For 1, 2 and 3 seconds of swing you need 25, 100 and 225 cm of string. From 1 to 2 seconds you add 75 cm. From 2 to 3 seconds you add 125 cm. Each extra second needs more string than the last, so the dots bend.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'gr-plot',q:'On a graph of bean height against days, the days go along the line at the ___ of the graph.',
      bank:['bottom',{t:'side',m:'gr-swap'},'top'],a:'bottom',
      why:'The thing you choose to change, and also time, goes along the line at the bottom. The thing you measure goes up the side. So the days go along the bottom and the heights go up the side.'},
    {type:'teach',c:'gr-fit',q:'(Biscuit stares at Noor’s pendulum dots. They bend like a banana. “Mrrow? Should I get a ruler and force a straight line?”) What do you teach her?',
      opts:[{t:'Yes: a graph line must always be drawn with a ruler',m:'gr-all-straight'},'No: draw one smooth curve through the middle of the dots',{t:'No: join the bendy dots with little straight zigzags',m:'gr-join'}],a:1,
      why:'The dots bend, so a ruler line would miss the middle ones. A smooth curve through the middle follows the bend. A zigzag would copy every wobble instead of showing the pattern.'},
    {type:'teach',c:'gr-fit',uses:['anomaly'],q:'(Biscuit looks at her paws. “Mrrow.” Her pounce made the odd 7.0 m dot, an {{anomaly}}, on Sami’s graph. She wants to know what to do with it.) What do you teach her?',
      opts:['Leave it off the line, circle the dot and say why it is odd',{t:'Tilt the line upwards so that it also catches the dot',m:'gr-odd-pull'},{t:'Rub the dot out and do not tell anybody about it',m:'gr-hide-odd'}],a:0,
      why:'One far-off dot would drag the line away from all the other dots, so we leave it off the line. But we never hide it. We circle it, say why it was left out, and measure again if we can.'},
    {type:'num',c:'gr-plot',q:'Sami’s bucket fills at 2 litres every minute, and its dots sit on a straight line. How many litres will the line show at 4 and a half minutes?',
      a:9,unit:'litres',min:0,max:14,step:1,
      why:'Halfway between the dot at 4 minutes (8 litres) and the dot at 5 minutes (10 litres) is 9 litres. Reading between two dots is a safe and good guess.'},
    {c:'gr-plot',q:'Gurgle’s bean line stops at day 10. He says: “On day 100 my bean will be 100 cm tall!” What is the best reply?',
      opts:[{t:'Yes: the line shows it, so day 100 is just as sure',m:'gr-far-sure'},'The graph cannot say anything at all past day 10','It is only a guess: nobody measured past day 10'],a:2,
      why:'A line is only checked where there are dots. Past day 10, nobody measured, so the line is a guess. Beans do not grow for ever, so that guess could be badly wrong. We may guess a little past the dots, but never call it sure.'},
    {c:'gr-fit',uses:['proportional'],q:'Which graph shows two things that are <b>proportional</b>?',
      opts:[{t:'A straight line that starts a little way up the side, then climbs',m:'gr-prop-up'},'A straight line that starts at the corner, where both are 0',{t:'A smooth curve from the corner that then bends over',m:'gr-prop-curve'}],a:1,
      why:'Proportional means that doubling one doubles the other. That needs a straight line that starts at the corner, where both are zero. A line that starts higher up is straight but not proportional, and a curve is not proportional either.'}
  ],

  more:[
    {c:'gr-plot',q:'Noor measures how far a toy car has rolled after 1, 2, 3 and 4 seconds. On her graph, what goes up the side?',
      opts:[{t:'The time in seconds',m:'gr-swap'},'The distance it has rolled','The colour of the car'],a:1,
      why:'The thing you measure goes up the side, so that is the distance. Time goes along the line at the bottom.'},
    {type:'num',c:'gr-plot',q:'Noor’s plant is 6 cm tall on day 2 and 10 cm tall on day 4. Her straight line of best fit goes through both dots. What height does it show for day 3?',
      a:8,unit:'cm',min:0,max:30,step:1,
      why:'Day 3 is halfway between day 2 and day 4, so read halfway between 6 cm and 10 cm: 8 cm. It is a good guess between two dots.'},
    {c:'gr-fit',q:'Sami’s dots climb in a straight row, with small wobbles. He draws a line. Four dots are above it, two are on it and none are below. What should he do?',
      opts:[{t:'Keep it, as it runs from the first dot to the last',m:'gr-ends'},{t:'Join all six dots with short zigzag pieces',m:'gr-join'},'Move the line up, so dots lie above and below'],a:2,
      why:'A line of best fit goes through the middle of the dots, with about as many above it as below. It does not have to join any of them.'},
    {type:'num',c:'gr-fit',q:'On a graph, a straight line from the corner shows 5 litres after 2 minutes. How many litres does the same line show after 6 minutes?',
      a:15,unit:'litres',min:0,max:50,step:1,
      why:'A straight line from the corner means proportional. 6 minutes is 3 times 2 minutes, so there are 3 times 5 = 15 litres.'}
  ],

  /* extra questions used later as spaced warm-ups (earlier chapters only; they must make sense without the toy) */
  recall:[
    {c:'dt-gradient',q:'Mr Gurgle flies at a steady speed for 10 seconds. Then he lands on a branch and sits still for 10 seconds. What does his distance-time graph look like?',
      opts:[{t:'A rising line, then a falling line',m:'dt-picture'},'A rising line, then a flat line',{t:'A rising line, then a slower climb',m:'dt-flat-slow'}],a:1,
      why:'Flying at a steady speed gives a straight, rising line. Sitting still means the distance does not change, so the line goes flat. A graph is a record of how far and when, so it never dips just because he rests.'},
    {type:'num',c:'rp-repeat',uses:['mean'],q:'Sami rolls a marble down a ramp four times and Noor times it: 3 s, 4 s, 4 s and 5 s. What is the mean time? Dial the seconds.',
      a:4,unit:'seconds',min:0,max:20,step:1,wrong:{'16':'rp-no-divide','5':'rp-pick-best'},
      why:'Add the times: 3 + 4 + 4 + 5 = 16. Share 16 between 4 rolls: 16 ÷ 4 = 4 s. The total, 16, is not one roll, and 5 s is only the slowest roll. The mean uses every result.'},
    {c:'ft-roles',uses:['fair-test'],q:'Noor wants to find out if warm water melts ice faster than cold water. Which plan is a fair test?',
      opts:['The same ice cube in a warm cup and in a cold cup',{t:'A slightly bigger ice cube in the warm cup',m:'ft-small-things'},{t:'The same ice cube in two cups of the same warm water',m:'ft-change-nothing'}],a:0,
      why:'A fair test changes only ONE thing: here, the water temperature. A bigger cube would be a second change, so we could not tell which one did it. Two cups of the same warm water change nothing, so they teach nothing.'},
    {type:'num',hard:true,c:'ev-resistance',uses:['volt','ohm'],q:'A 12 volt battery is joined to a 6 ohm resistor. How much current goes round? Dial the amps.',
      a:2,unit:'amps',min:0,max:6,step:.5,wrong:{'0.5':'ev-flip'},
      why:'Current = voltage ÷ resistance. 12 volts ÷ 6 ohms = 2 amps. Dividing the wrong way round (6 ÷ 12 = 0.5) cannot be right: more resistance must give a smaller current.'}
  ],

  gadget:{id:'plot',name:'Dot Board',line:'Back home, Khala Zara hangs a board with dots and a red line on the wall. “A list hides it. A picture shows it. The line tells the story, and an odd dot tells you where to look. Biscuit, you may NOT sit on the odd dot.”'},

  /* the cliffhanger: the Gold Seed numbers look too good (hand-over to chapter 6) */
  next:{
    beats:[
      {who:'narrator',scene:'roof',say:'That afternoon, back on the roof, Noor plotted Gurgle’s list on the big sheet, one dot for each day. Mr Gurgle watched with his chest puffed out. The dots climbed from the corner in one tidy row, like children waiting in line for chai.'},
      {who:'noor',face:'cheer',say:'A perfect straight line! Day 1 is 1.0 cm, day 2 is 2.0 cm, all the way to 10.0 cm on day 10. Every dot sits exactly on the line of best fit. Gold Seed beans really do grow!'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Hm. Every single dot exactly on the line. Not one wobble. Remember how Sami’s plane dots wandered? Those results are too good. Real measurements wobble.'},
      {who:'sami',face:'wow',say:'Khala... did Gurgle <b>cheat</b>?'}
    ],
    teaser:'Next: did Gurgle cheat?'
  }
});
})();
