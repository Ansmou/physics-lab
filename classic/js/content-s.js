/* Physics Lab v2 - World S "Scientist Skills": rooms S.1 (Fair Test Detectives), S.2 (Measure Master), S.3 (Graphs & Evidence).
   Practical and investigation skills that the Cambridge IGCSE Physics 0625 papers also test (planning, measuring, tables, graphs, conclusions).
   Wrapped in a function so nothing leaks into the page. */
(function(){
/* ---------------- words: S.1 Fair Test Detectives ---------------- */
PL.word({id:'variable',w:'variable',say:'VAIR-ee-uh-bul',room:'S.1',
  mean:'Anything in a test that can change, or that you can choose to change.',
  ex:'In our ramp test, the height of the ramp is one variable.',
  mix:['independent-variable','dependent-variable'],
  root:'From Latin "variare", which means "to change".',ur:'متغیر',
  formal:'A quantity that can take different values in an investigation. The three kinds are the {{independent-variable|independent}}, {{dependent-variable|dependent}} and {{control-variable|control}} variables.'});
PL.word({id:'independent-variable',w:'independent variable',say:'in-dih-PEN-dunt VAIR-ee-uh-bul',room:'S.1',
  mean:'The one thing you choose to change on purpose in a test.',
  ex:'Our independent variable was the height of the ramp.',
  mix:['dependent-variable'],mixNote:'Independent: you change it. Dependent: you measure it, and it depends on what you changed.',
  mixQ:[{s:'We changed the ramp height on purpose. The ramp height is the ___ .',a:'independent-variable',b:'dependent-variable',ans:'a',why:'It is the thing we choose to change.'},
        {s:'We measured how far the ball rolled. The distance is the ___ .',a:'independent-variable',b:'dependent-variable',ans:'b',why:'It is the thing we measure, and it depends on the ramp.'}],
  ur:'آزاد متغیر',
  formal:'The variable that the investigator deliberately changes (the input). It is usually plotted on the horizontal (x) axis of a graph.'});
PL.word({id:'dependent-variable',w:'dependent variable',say:'dih-PEN-dunt VAIR-ee-uh-bul',room:'S.1',
  mean:'The thing you measure, to see what happened when you changed something.',
  ex:'The distance the ball rolled was our dependent variable.',
  mix:['independent-variable'],mixNote:'Dependent means "depends on". Its value depends on what you changed.',
  ur:'تابع متغیر',
  formal:'The variable that is measured in the investigation (the output). Its value depends on the independent variable. It is usually plotted on the vertical (y) axis.'});
PL.word({id:'control-variable',w:'control variable',say:'kun-TROHL VAIR-ee-uh-bul',room:'S.1',
  mean:'A thing you keep the same on purpose, so that the test stays fair.',
  ex:'We used the same ball every time, so the ball was a control variable.',
  mix:['independent-variable'],mixNote:'You change the independent variable. You keep a control variable the same.',
  mixQ:[{s:'We kept the same ball for every roll. The ball is a ___ .',a:'control-variable',b:'independent-variable',ans:'a',why:'We keep it the same, so it is a control.'}],
  formal:'A variable that is deliberately kept constant (the same) so that it does not affect the result.'});
PL.word({id:'fair-test',w:'fair test',say:'FAIR TEST',room:'S.1',
  mean:'A test where you change only one thing and keep everything else the same.',
  ex:'It is only a fair test if we use the same ball every time.',
  formal:'An investigation in which only the {{independent-variable|independent variable}} is changed, the {{dependent-variable|dependent variable}} is measured, and all the other (control) variables are kept the same.'});
PL.word({id:'repeat',w:'repeat',say:'rih-PEET',room:'S.1',
  mean:'To do the same test again, in the same way, to see if you get a similar answer.',
  ex:'We will repeat the test three times to check our answer.',
  ur:'دہرانا',
  formal:'Carry out the measurement again under the same conditions. Repeated readings help to spot mistakes and make a result more reliable.'});

PL.word({id:'investigation',w:'investigation',say:'in-VESS-tih-GAY-shun',room:'S.1',
  mean:'A careful way of finding something out by planning, testing and measuring.',
  ex:'Our investigation asked: does a longer string swing more slowly?',
  ur:'تحقیق',
  formal:'A planned scientific enquiry that answers a question by collecting {{evidence}}, such as observations and measurements.'});
PL.word({id:'prediction',w:'prediction',say:'prih-DIK-shun',room:'S.1',
  mean:'A guess about what will happen, made before you test it.',
  ex:'My prediction is that the ball will roll further down the higher ramp.',
  mix:['hypothesis'],mixNote:'A prediction says what will happen. A hypothesis is an idea that also says why.',
  mixQ:[{s:'"I think ten swings will take 14 seconds." That is a ___ .',a:'prediction',b:'hypothesis',ans:'a',why:'It says what will happen, but it does not say why.'},
        {s:'"A longer string should swing more slowly, because the weight has a longer way to go." That idea explains why, so it is a ___ .',a:'prediction',b:'hypothesis',ans:'b',why:'It gives a reason that we can test.'}],
  root:'From Latin "prae" (before) and "dicere" (to say): to say it before.',ur:'پیش گوئی',
  formal:'A statement of what you expect to happen in an investigation, made before the results are known.'});
PL.word({id:'hypothesis',w:'hypothesis',say:'hy-POTH-uh-sis',room:'S.1',
  mean:'An idea that tries to explain something, and that we can test.',
  ex:'Our hypothesis was that a longer string swings more slowly.',
  mix:['prediction'],mixNote:'A hypothesis is a testable idea. A prediction is what you expect to see.',
  root:'From Greek "hypo" (under) and "tithenai" (to place): an idea placed underneath as a starting point.',ur:'مفروضہ',
  formal:'A testable idea or explanation, often written as "If ... then ... because ...", that an investigation can support or disprove.'});
PL.word({id:'observation',w:'observation',say:'ob-zer-VAY-shun',room:'S.1',
  mean:'Something you notice with your eyes, ears or hands, or measure with a tool.',
  ex:'My observation was that the heavy weight and the light weight took the same time.',
  ur:'مشاہدہ',
  formal:'Information gained during an investigation by using your senses or an instrument. It can be a description or a measurement.'});

PL.word({id:'hazard',w:'hazard',say:'HAZ-urd',room:'S.1',
  mean:'Something that could hurt you or someone else.',
  ex:'A wet floor is a hazard, because someone could slip.',
  mix:['risk'],mixNote:'A hazard is the dangerous thing. The risk is how likely it is to hurt someone.',
  mixQ:[{s:'A sharp knife on the table is a ___ .',a:'hazard',b:'risk',ans:'a',why:'It is a thing that could cause harm.'},
        {s:'The ___ gets smaller when we put the knife away in a drawer.',a:'hazard',b:'risk',ans:'b',why:'The chance of someone getting hurt goes down.'}],
  ur:'خطرہ',
  formal:'Anything that could cause harm, such as hot liquids, sharp objects or things that could fall.'});
PL.word({id:'risk',w:'risk',say:'RISK',room:'S.1',
  mean:'How likely it is that a hazard will really hurt someone, and how badly.',
  ex:'The risk is high if hot chai sits at the edge of the table.',
  mix:['hazard'],mixNote:'A hazard is the dangerous thing. The risk is how likely it is to hurt someone.',
  formal:'The chance that a hazard will cause harm, and how serious that harm would be.'});
PL.word({id:'precaution',w:'precaution',say:'prih-KAW-shun',room:'S.1',
  mean:'Something you do beforehand to stay safe.',
  ex:'Wearing goggles is a precaution when something might splash.',
  root:'From Latin "prae" (before) and "cavere" (to beware).',ur:'احتیاط',
  formal:'An action taken in advance to reduce a {{risk}}, for example wearing safety goggles, tying back long hair, or asking an adult to carry hot things.'});
PL.word({id:'risk-assessment',w:'risk assessment',say:'RISK uh-SESS-ment',room:'S.1',
  mean:'Thinking before you start about what could go wrong, and how to stop it.',
  ex:'Before the experiment we did a risk assessment.',
  formal:'A plan made before an investigation that identifies the {{hazard|hazards}}, judges the {{risk}} and lists the {{precaution|precautions}} to take.'});

/* ---------------- words: S.2 Measure Master ---------------- */
PL.word({id:'unit',w:'unit',say:'YOO-nit',room:'S.2',
  mean:'The name of the size we count in, like metres or seconds.',
  ex:'The unit for length is the metre.',
  ur:'اکائی',
  formal:'A standard quantity used to measure something, for example metre (m), kilogram (kg) and second (s). Every measurement needs a number and a unit.'});
PL.word({id:'prefix',w:'prefix',say:'PREE-fix',room:'S.2',
  mean:'A small word put in front of a unit to make it bigger or smaller.',
  ex:'The prefix in the word kilometre tells us it is a thousand metres.',
  root:'From Latin "prae" (before) and "figere" (to fix): something fixed on the front.',ur:'سابقہ',
  formal:'A word part placed before a unit to show a multiple or fraction of it, for example kilo (k, ×1000), centi (c, ÷100) and milli (m, ÷1000).'});
PL.word({id:'kilo',w:'kilo',say:'KEE-loh',room:'S.2',
  mean:'A prefix that means one thousand. 1 kilometre is 1000 metres.',
  ex:'A kilo of rice is the same as 1000 grams of rice.',
  root:'From Greek "khilioi", which means a thousand.',ur:'کلو',
  formal:'Prefix k, meaning ×1000 (10³). 1 km = 1000 m.'});
PL.word({id:'centi',w:'centi',say:'SEN-tee',room:'S.2',
  mean:'A prefix that means one hundredth. 100 centimetres make 1 metre.',
  ex:'A centimetre is a small part of a metre: 100 of them fill one metre.',
  mix:['milli'],mixNote:'Centi means a hundredth. Milli means a thousandth, which is even smaller.',
  root:'From Latin "centum", which means a hundred. Think of century and centipede.',ur:'سینٹی',
  formal:'Prefix c, meaning ÷100 (10⁻²). 1 cm = 0.01 m.'});
PL.word({id:'milli',w:'milli',say:'MILL-ee',room:'S.2',
  mean:'A prefix that means one thousandth. 1000 millimetres make 1 metre.',
  ex:'The thickness of a coin is a few millimetres.',
  mix:['centi'],mixNote:'Milli means a thousandth. Centi means a hundredth, which is bigger.',
  mixQ:[{s:'1000 of these fit into one metre, so each one is tiny. The prefix is ___ .',a:'centi',b:'milli',ans:'b',why:'Milli means one thousandth.'},
        {s:'Only 100 of these fit into one metre. The prefix is ___ .',a:'centi',b:'milli',ans:'a',why:'Centi means one hundredth.'}],
  root:'From Latin "mille", which means a thousand. Milli- means a thousandth part.',ur:'ملی',
  formal:'Prefix m, meaning ÷1000 (10⁻³). 1 mm = 0.001 m.'});

PL.word({id:'scale',w:'scale',say:'SKAYL',room:'S.2',
  mean:'The row of marks and numbers on a ruler, a measuring cylinder or the side of a graph.',
  ex:'Look carefully at each mark on the scale before you read it.',
  ur:'پیمانہ',
  formal:'The set of marked divisions on an instrument or a graph axis, used to read or plot values. The steps on a graph scale must be equal.'});
PL.word({id:'smallest-division',w:'smallest division',say:'SMAW-lest dih-VIZH-un',room:'S.2',
  mean:'The gap between two neighbouring marks on a scale. It is the smallest step you can read.',
  ex:'On our ruler the smallest division is 1 millimetre.',
  formal:'The value between two neighbouring marks on a {{scale}}. A reading is normally given to the nearest smallest division, or to half of it.'});
PL.word({id:'meniscus',w:'meniscus',say:'meh-NISS-kus',room:'S.2',
  mean:'The curved top surface of water in a narrow tube.',
  ex:'We read the bottom of the meniscus, where the water curve is lowest.',
  root:'From Greek "meniskos", which means "little moon", because the curve looks like a crescent.',
  formal:'The curved surface of a liquid in a narrow tube. For water, read the scale at the bottom of the curve, with your eye level with it.'});
PL.word({id:'parallax',w:'parallax',say:'PA-ruh-laks',room:'S.2',
  mean:'A reading mistake caused by looking from the side instead of straight at the scale.',
  ex:'Looking from the side gave me a parallax error, so I read the wrong number.',
  root:'From Greek "parallaxis", which means a change or alternation.',ur:'اختلافِ منظر',
  formal:'The apparent shift in position of an object when it is viewed from different positions. To avoid parallax error, put your eye directly in line with the mark being read.'});

PL.word({id:'accuracy',w:'accuracy',say:'AK-yoo-ruh-see',room:'S.2',
  mean:'How close a measurement is to the true value.',
  ex:'The accuracy of my ruler was good: I measured 10.0 cm for a pencil that really is 10.0 cm.',
  mix:['precision'],mixNote:'Accuracy is about being close to the truth. Precision is about readings being close to each other.',
  mixQ:[{s:'All my readings were very close to the true length. That shows good ___ .',a:'accuracy',b:'precision',ans:'a',why:'Close to the true value means accurate.'},
        {s:'All my readings were very close to each other. That shows good ___ .',a:'accuracy',b:'precision',ans:'b',why:'Readings that agree with each other are precise.'}],
  formal:'How close a measurement is to the true value. A measurement with a small error is accurate.'});
PL.word({id:'precision',w:'precision',say:'prih-SIZH-un',room:'S.2',
  mean:'How close repeated readings are to each other.',
  ex:'Her readings had good precision: 10.1, 10.1 and 10.2 cm.',
  mix:['accuracy'],mixNote:'Precision is about readings agreeing with each other. Accuracy is about being close to the truth.',
  formal:'How close together repeated measurements are (their spread). High precision does not guarantee high {{accuracy}}.'});
PL.word({id:'average',w:'average',say:'AV-rij',room:'S.2',
  mean:'A fair middle number. Add the readings up, then divide by how many there are.',
  ex:'The average of 4, 5 and 6 is 5.',
  ur:'اوسط',
  formal:'Average (mean) = sum of the readings ÷ number of readings.'});
PL.word({id:'table',w:'table',say:'TAY-bul',room:'S.2',
  mean:'A neat grid of rows and columns where we write our measurements.',
  ex:'We wrote every reading in a table with headings and units.',
  ur:'جدول',
  formal:'A way of recording {{data}} in rows and columns. Each column has a heading with its unit, for example Length (cm) or Time (s). The independent variable is usually in the first column.'});
PL.word({id:'data',w:'data',say:'DAY-tuh',room:'S.2',
  mean:'The numbers and facts we collect in a test.',
  ex:'We collected data by timing every swing.',
  ur:'اعداد و شمار',
  formal:'Measurements and other information gathered in an investigation.'});

/* ---------------- words: S.3 Graphs & Evidence ---------------- */
PL.word({id:'graph',w:'graph',say:'GRAAF',room:'S.3',
  mean:'A picture made from dots and lines that shows how two sets of numbers go together.',
  ex:'We drew a graph of ramp height against distance rolled.',
  ur:'گراف',
  formal:'A diagram showing how two variables are related. The independent variable goes on the horizontal axis and the dependent variable on the vertical axis.'});
PL.word({id:'graph-axis',w:'graph axis',say:'GRAAF AK-sis',room:'S.3',
  mean:'One of the two lines along the bottom and the side of a graph. Each has a scale and a label.',
  ex:'Each graph axis needs a label and a unit.',
  root:'"Axes" (say AK-seez) is the plural of "axis".',ur:'محور',
  formal:'A line along which a variable is measured on a graph: the x-axis (horizontal) and the y-axis (vertical). Each axis has a label with its unit and an evenly spaced {{scale}}.'});
PL.word({id:'plot',w:'plot',say:'PLOT',room:'S.3',
  mean:'To put a dot on a graph, where two numbers meet.',
  ex:'I will plot the point for 30 cm along and 63 cm up.',
  formal:'To mark the position of a pair of values on a graph, using the scales of both axes, for example with a small cross.'});
PL.word({id:'line-of-best-fit',w:'line of best fit',say:'LINE of BEST FIT',room:'S.3',
  mean:'A line drawn through the middle of the dots, with about as many dots above it as below it.',
  ex:'We drew a line of best fit through our dots.',
  formal:'A straight line (or smooth curve) drawn so that the points are spread evenly above and below it. It shows the pattern, and does not have to pass through every point. Its {{gradient}} can be calculated.'});
PL.word({id:'pattern',w:'pattern',say:'PAT-urn',room:'S.3',
  mean:'Something that happens again and again in the same way, so you can say what comes next.',
  ex:'The dots showed a pattern: a higher ramp gave a longer roll.',
  formal:'A regular trend in results, for example "as one variable increases, the other increases". A straight line through the origin (0, 0) shows that two quantities are directly proportional.'});

PL.word({id:'result',w:'result',say:'rih-ZULT',room:'S.3',
  mean:'What you find out from a test, such as a measurement.',
  ex:'Our result was 7.5 cm, and it matched the pattern.',
  formal:'A measurement or observation obtained in an experiment.'});
PL.word({id:'anomaly',w:'anomaly',say:'uh-NOM-uh-lee',room:'S.3',
  mean:'A reading that does not fit the pattern. Often it is a slip or a mistake.',
  ex:'The 9.6 cm dot was an anomaly, so we measured it again.',
  root:'From Greek "anomalos", which means uneven or not matching.',
  formal:'An anomalous result does not fit the pattern of the other results. {{repeat|Repeat}} it to check. If it was a mistake, leave it out of the {{average}} and say why.'});
PL.word({id:'reliable',w:'reliable',say:'rih-LY-uh-bul',room:'S.3',
  mean:'Something you can trust, because you get nearly the same answer when you do it again.',
  ex:'Our results were reliable, because three tests gave nearly the same answer.',
  formal:'A result is reliable if repeating the investigation gives similar results.'});

PL.word({id:'evidence',w:'evidence',say:'EV-ih-dunss',room:'S.3',
  mean:'Facts you can check, like measurements, that show whether an idea is true.',
  ex:'The timings were evidence that a longer string swings more slowly.',
  mix:['opinion'],mixNote:'Evidence can be checked and measured. An opinion is what someone thinks or feels.',
  mixQ:[{s:'"Everyone says it is the best." We cannot call that ___ .',a:'evidence',b:'opinion',ans:'a',why:'Nobody measured anything. It is just what people say.'},
        {s:'Three timings and a graph are good ___ .',a:'evidence',b:'opinion',ans:'a',why:'They were measured, so they can be checked.'}],
  root:'From Latin "videre", which means to see. Evidence is what can be seen.',ur:'ثبوت',
  formal:'{{data}} and observations collected in an investigation that support, or go against, a {{hypothesis}}.'});
PL.word({id:'opinion',w:'opinion',say:'uh-PIN-yun',room:'S.3',
  mean:'What a person thinks or feels. It may be true or not, and nobody has checked.',
  ex:'It is my opinion that mangoes are the best fruit.',
  mix:['evidence'],mixNote:'An opinion is what someone thinks. Evidence is what we can check and measure.',
  ur:'رائے',
  formal:'A personal view or belief that is not supported by measurements. An opinion is not {{evidence}}, but it can start a good question to test.'});
PL.word({id:'claim',w:'claim',say:'KLAYM',room:'S.3',
  mean:'A sentence that says something is true. We should always ask: where is the evidence?',
  ex:'Her claim was that heavy balls roll further, so we tested it.',
  formal:'A statement that something is true. In science a claim is only accepted if the {{evidence}} supports it.'});
PL.word({id:'conclusion',w:'conclusion',say:'kun-KLOO-zhun',room:'S.3',
  mean:'The answer to your question, decided using the evidence from your tests.',
  ex:'Our conclusion was that a longer string makes the swing slower.',
  ur:'نتیجہ',
  formal:'A statement, based on the results, that says whether the {{hypothesis}} was supported. It must only say what the {{evidence}} shows.'});

/* ---------------- discoveries ---------------- */
/* ===== S.1 discovery 1: Fair Test Ramps ===== */
PL.disc({id:'fair-test-ramps',room:'S.1',icon:'🕵️',title:'Fair Test Ramps',minutes:10,
  words:['variable','independent-variable','dependent-variable','control-variable','fair-test','repeat'],
  cover:['S.1.2','S.1.3','S.1.4'],
  spark:'Two balls, two ramps, one question: which ramp makes the ball roll further? Change the <b>ramp heights</b>, the <b>ball</b> or the <b>floor</b> for lane B, then press <b>Roll!</b> Can you set up a test where you could trust the answer?',
  sim:function(api){
    var st=api.state,NZ=[1,.97,1.03,.98,1.02,.99],BF=[1,.75],FF=[1,.4],BN=['marble','tennis ball'],FN=['tile','carpet'],Y=[130,262],LR=130,X1=150;
    st.hA=30;st.hB=30;st.ballB=0;st.floorB=0;st.t=-1;st.done=false;st.runs=0;st.ln=null;st.diff=[];st.fair={height:0,ball:0,floor:0};
    function mk(i){
      var h=i?st.hB:st.hA,b=i?st.ballB:0,f=i?st.floorB:0,nz=NZ[(st.runs*(i?2:1)+(i?3:0))%6];
      var D=4*h*BF[b]*FF[f]*nz,vb=32*Math.sqrt(h);
      return {h:h,hp:h*1.5,D:D,Dp:D*2,vb:vb,Tr:2*LR/vb,Tf:4*D/vb,fy:Y[i],b:b,f:f,r:b?12:9,col:b?'#b7c93a':'#3f87c9'};
    }
    function info(){var n=[];if(st.hA!==st.hB)n.push('ramp height');if(st.ballB)n.push('ball');if(st.floorB)n.push('floor');return n;}
    function idle(){st.t=-1;st.done=false;}
    function pos(l,t){
      if(t<l.Tr){var p=Math.min(1,t*t/(l.Tr*l.Tr));return {x:20+p*LR,y:l.fy-l.hp*(1-p)-l.r};}
      var u=t-l.Tr,d=u<l.Tf?l.vb*u-.5*(l.vb/l.Tf)*u*u:l.Dp;return {x:X1+d,y:l.fy-l.r};
    }
    function finish(){
      var n=st.diff,a=Math.round(st.ln[0].D),b=Math.round(st.ln[1].D),m;
      if(n.length===1){st.fair[n[0]==='ramp height'?'height':n[0]]++;
        m='Fair test! Only the '+n[0]+' was different. A rolled '+a+' cm and B rolled '+b+' cm, so the '+n[0]+' made the difference.';}
      else if(n.length===0)m='Nothing was different, so A and B should match: A rolled '+a+' cm and B rolled '+b+' cm. Real tests wobble a little, so we repeat them!';
      else m='Not a fair test: you changed '+n.length+' things ('+n.join(', ')+'). A rolled '+a+' cm and B rolled '+b+' cm. We cannot tell which change did it.';
      api.caption(m);
    }
    api.slider('🎢 Ramp A height',10,40,30,10,function(v){st.hA=v;idle();},function(v){return v+' cm';});
    api.slider('🎢 Ramp B height',10,40,30,10,function(v){st.hB=v;idle();},function(v){return v+' cm';});
    api.button('🔁 Swap ball B',function(){st.ballB=st.ballB?0:1;idle();api.caption('Lane B now has a '+BN[st.ballB]+'.');});
    api.button('🔁 Swap floor B',function(){st.floorB=st.floorB?0:1;idle();api.caption('Lane B now has a '+FN[st.floorB]+' floor.');});
    api.button('▶ Roll!',function(){st.diff=info();st.ln=[mk(0),mk(1)];st.t=0;st.done=false;api.caption('');},'go');
    api.slowBtn();
    api.onTick(function(dt){
      if(st.t<0||st.done||!st.ln)return;
      st.t+=dt;
      var T=Math.max(st.ln[0].Tr+st.ln[0].Tf,st.ln[1].Tr+st.ln[1].Tf);
      if(st.t>=T){st.t=T;st.done=true;st.runs++;finish();}
    });
    api.onDraw(function(){
      skyBg();cloud(430,40,.8);
      var L=(st.t<0||!st.ln)?[mk(0),mk(1)]:st.ln,t=Math.max(0,st.t),i,q;
      txt('Which ramp rolls the ball further?',260,26,18,'#17395c','center');
      for(i=0;i<2;i++){
        var l=L[i],fy=l.fy,rough=i&&st.floorB;
        ctx.fillStyle='#a98a62';ctx.fillRect(0,fy,X1,16);
        ctx.fillStyle=rough?'#c0563c':'#d9dee3';ctx.fillRect(X1,fy,370,16);
        if(rough){for(q=X1+8;q<520;q+=14)line2(q,fy+3,q+5,fy+12,'#8f3320',2);}
        else{for(q=X1+40;q<520;q+=40)line2(q,fy,q,fy+16,'#aeb7bf',2);}
        ctx.fillStyle='#c8975a';ctx.beginPath();ctx.moveTo(20,fy);ctx.lineTo(20,fy-l.hp);ctx.lineTo(X1,fy);ctx.closePath();ctx.fill();
        var p=pos(l,t);circ(p.x,p.y,l.r,l.col,'#17395c',2);circ(p.x-3,p.y-3,2.5,'rgba(255,255,255,.85)');
        txt(l.h+' cm',26,fy-l.hp-6,18,'#8a5a2b');
        txt((i?'B: ':'A: ')+l.h+' cm ramp, '+BN[l.b]+', '+FN[l.f],510,fy-58,18,'#17395c','right');
        if(st.done&&st.ln){line2(X1+l.Dp,fy-22,X1+l.Dp,fy,'#e2574c',2,[3,3]);txt(Math.round(l.D)+' cm',clamp(X1+l.Dp,40,490),fy-30,18,'#9a2a20','center');}
      }
      var n=info(),ms=n.length===0?'Same set-up: A and B are twins':n.length===1?'Changing ONE thing ('+n[0]+'): fair ✔':'Changing '+n.length+' things: not fair yet';
      txt(ms,260,174,18,n.length===1?'#3f6a32':'#9a5a10','center');
      txt('Fair tests done: height '+st.fair.height+' · ball '+st.fair.ball+' · floor '+st.fair.floor,260,318,18,'#46647f','center');
    });
  },
  reveal:'Look at the message in the middle of the picture. When you changed <b>only one thing</b>, you could tell what made the difference. When you changed lots of things, you could not!\n\nEach thing that can change in a test is called a {{variable}}. The one you change on purpose is the {{independent-variable}}. The one you measure is the {{dependent-variable}}. The things you keep the same are {{control-variable|control variables}}.\n\nA test that changes only one thing is a {{fair-test}}. Notice that two identical lanes still rolled slightly different distances. So scientists {{repeat}} their tests to check the answer.',
  story:{title:'The Great Chopping-Board Dispute',text:'Noor and Sami each built a ramp from Khala Zara’s old chopping boards.\n\n“Mine is higher,” said Sami, “so my ball will roll further. Obviously.”\n\n“Obviously is not a measurement,” said Noor grandly. She set her ramp low, picked a rubber ball and rolled it across the carpet. It stopped almost at once. “So you are wrong!”\n\nMr Gurgle the pigeon tilted his head. Even he looked doubtful.\n\nKhala Zara put down her chai. “Noor, my pearl, you changed the ramp, the ball and the floor. That is three {{variable|variables}} at once! Your ball stopped early, but which change did it?”\n\nNoor opened her mouth. Then she closed it. “I cannot tell,” she admitted.\n\n“So let us make it a {{fair-test}},” said Khala Zara. “The ramp height is the {{independent-variable}}, because we change it. The distance rolled is the {{dependent-variable}}, because we measure it. Same ball, same floor: those are {{control-variable|control variables}}.”\n\nThey tried again, and again, to {{repeat}} the test. The higher ramp won every time. Sami did a victory dance.\n\nMr Gurgle sat on the marble, which was not fair at all, and the test had to start again.'},
  inside:{title:'The three jobs of variables',text:'In every fair test, each variable has its own job.\n\n<b>Independent variable</b>: the one thing you change. Here, the ramp height: 10, 20, 30 or 40 cm.<br><b>Dependent variable</b>: the thing you measure. Here, how far the ball rolls, in centimetres.<br><b>Control variables</b>: everything else, kept the same. Here, the same ball, the same floor, and letting go without a push.\n\nWhy does a higher ramp help? At the bottom, the ball is moving faster, so it takes longer to stop. A carpet stops the ball sooner than a smooth tile, because there is more {{friction}}.\n\nIf you change the ramp <i>and</i> the floor, you cannot tell which one caused the change. A fair test changes one thing at a time. Real tests always wobble a little, so we {{repeat}} them, usually at least three times.'},
  challenge:{text:'Do a fair test of the <b>ramp height</b> twice (that is a repeat!), and one fair test of the <b>floor</b>. Change only ONE thing each time, then press Roll!',
    hint:'For the height: give B a different ramp height, but keep the same ball and the same floor. For the floor: keep both heights equal and swap only the floor.',
    check:function(api){var s=api.state;return !!s.fair&&s.fair.height>=2&&s.fair.floor>=1;}},
  checks:[
    {q:'We want to find out if a higher ramp makes the ball roll further. Which thing is the independent variable?',opts:['The distance the ball rolls','The height of the ramp','The kind of floor'],a:1,why:'The ramp height is the thing we change on purpose.'},
    {q:'In that same test, which one is a control variable?',opts:['The ball we use each time','How far the ball rolls','The ramp height'],a:0,why:'We keep the same ball every time, so the test stays fair.'},
    {q:'Lane A has a high ramp and a marble. Lane B has a low ramp and a tennis ball. Is it a fair test?',opts:['Yes, it is fair','No, nothing is different','No, two things are different'],a:2,why:'The ramp and the ball are both different, so we could not tell which one made the difference.'}
  ],
  home:'Roll a toy car down a tilted book, then down the same book propped higher. Use the same car and the same floor. Measure how far it rolls with a ruler or a piece of string. Do each height three times.',
  dinner:'If you wanted to find out which oil makes the crispiest samosa, what would you keep the same?'});

/* ===== S.1 discovery 2: Guess, Then Swing ===== */
PL.disc({id:'guess-and-swing',room:'S.1',icon:'🔮',title:'Guess, Then Swing',minutes:10,
  words:['investigation','prediction','hypothesis','observation'],
  cover:['S.1.1'],
  spark:'Hang a weight on a string and let it swing. How long will <b>ten swings</b> take? Choose a string length, drag the gold flag along the bottom line to make your guess, then press <b>Test it!</b> Try the heavy weight and the light weight too.',
  sim:function(api){
    var st=api.state,PX=190,PY=34,TX0=24,TS=472/24;
    st.len=50;st.bob=1;st.pred=12;st.touched=false;st.t=-1;st.done=false;st.log=[];st.bobTested=false;st.T10=0;st.drag=false;
    function T10(L){return 20*Math.PI*Math.sqrt(L/980);}
    function idle(){st.t=-1;st.done=false;}
    function mv(x){st.pred=Math.round(clamp((x-TX0)/TS,0,24)*10)/10;st.touched=true;}
    function finish(){
      var act=st.T10,g=st.pred,same=false;
      st.log.push({len:st.len,bob:st.bob,act:act,pred:g});if(st.log.length>8)st.log.shift();
      st.log.forEach(function(e,i){if(i<st.log.length-1&&e.len===st.len&&e.bob!==st.bob)same=true;});
      if(same)st.bobTested=true;
      var d=Math.abs(act-g),m='Ten swings took '+act.toFixed(1)+' s. Your guess was '+g.toFixed(1)+' s'+(d<1?': wow, so close!':', which is '+d.toFixed(1)+' s '+(g>act?'too long.':'too short.'));
      if(same)m+=' Same string, different weight, same time. Surprising?';
      api.caption(m);
    }
    api.slider('📏 String length',10,100,50,5,function(v){st.len=v;idle();},function(v){return v+' cm';});
    api.button('⚖️ Swap the weight',function(){st.bob=st.bob?0:1;idle();api.caption(st.bob?'Heavy weight on the string.':'Light weight on the string.');});
    api.button('▶ Test it!',function(){
      if(!st.touched){api.caption('First drag the gold flag along the bottom line to make your guess!');return;}
      st.T10=T10(st.len);st.t=0;st.done=false;api.caption('Time-lapse: the video is 4 times faster, but the stopwatch shows true seconds.');
    },'go');
    api.button('↺ Clear log',function(){st.log=[];st.bobTested=false;idle();api.caption('');});
    api.slowBtn();
    api.onTick(function(dt){
      if(st.t<0||st.done)return;
      st.t+=dt*4;
      if(st.t>=st.T10){st.t=st.T10;st.done=true;finish();}
    });
    api.onPointer({
      down:function(x,y){if(y>250){st.drag=true;mv(x);}},
      move:function(x,y){if(st.drag)mv(x);},
      up:function(){st.drag=false;}
    });
    api.onDraw(function(){
      skyBg();
      var Tp=(st.t<0?T10(st.len):st.T10)/10,t=Math.max(0,st.t),th=.26*Math.cos(2*Math.PI*t/Tp),i;
      var Lp=st.len*2,bx=PX+Lp*Math.sin(th),by=PY+Lp*Math.cos(th),r=st.bob?20:11;
      ctx.fillStyle='#8a5a2b';ctx.fillRect(PX-60,PY-12,120,12);
      line2(PX,PY,bx,by,'#17395c',2);circ(PX,PY,4,'#17395c');
      circ(bx,by,r,st.bob?'#5a6b7b':'#f2b134','#17395c',2);circ(bx-r*.3,by-r*.3,r*.2,'rgba(255,255,255,.7)');
      panel(335,8,180,154);txt('Test log',345,32,18,'#17395c');
      for(i=0;i<4;i++){var e=st.log[st.log.length-1-i];if(e)txt(e.len+' cm '+(e.bob?'●':'○')+' → '+e.act.toFixed(1)+' s',345,58+i*24,18,'#245f9a');}
      txt('● heavy   ○ light',345,152,18,'#46647f');
      panel(335,170,180,92);
      txt('⏱ '+t.toFixed(1)+' s',345,198,22,'#17395c');
      txt('guess: '+st.pred.toFixed(1)+' s',345,224,18,'#9a6a10');
      txt('real: '+(st.done?st.T10.toFixed(1)+' s':'?'),345,250,18,'#3f6a32');
      line2(TX0,300,TX0+24*TS,300,'#17395c',3);
      for(i=0;i<=24;i+=4){var x=TX0+i*TS;line2(x,294,x,306,'#17395c',2);txt(String(i),x,328,18,'#46647f','center');}
      txt('seconds for 10 swings',TX0+24*TS,282,18,'#46647f','right');
      var fx=TX0+st.pred*TS;
      line2(fx,282,fx,300,'#c88a10',3);ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.moveTo(fx,282);ctx.lineTo(fx+20,288);ctx.lineTo(fx,294);ctx.closePath();ctx.fill();
      if(st.done)circ(TX0+st.T10*TS,300,8,'#5fa84f','#17395c',2);
    });
  },
  reveal:'You asked a question, made a guess, and then tested it. Scientists do exactly this in an {{investigation}}.\n\nYour guess before the test was a {{prediction}}. If you also said <i>why</i> you thought it, that was a {{hypothesis}}: an idea that we can test. For example: “A longer string will swing more slowly, because the weight has a longer way to go.”\n\nWhat you see and measure during the test is an {{observation}}. Did the heavy weight swing faster than the light one? The observation tells you, and it may not be what you predicted. That is not failing. That is discovering!',
  story:{title:'The Swinging Samosa',text:'Khala Zara tied a string to the rooftop beam and hung something on the end. It was a samosa.\n\n“Today’s {{investigation}},” she announced, “is this: does a longer string swing more slowly?”\n\nSami made his {{prediction}} at once. “A longer string will swing faster! I can feel it in my bones.”\n\nNoor frowned. Then she wrote in her notebook and read it out loud. “{{hypothesis|Hypothesis}}. A longer string means a slower swing, because the samosa has further to travel.” She underlined it twice, because she was that sort of girl.\n\nThey timed ten swings with a short string, and then ten with a long one. Biscuit the cat watched the samosa with great interest.\n\nThe long string was slower. Sami scratched his head. “My prediction was wrong.”\n\n“Your {{observation}} was right,” said Khala Zara, “and that is better than a lucky guess.”\n\nThen they swapped the little samosa for a huge one. The time stayed exactly the same. Biscuit, however, jumped up and ate the huge one, so that test was over.'},
  inside:{title:'From question to hypothesis',text:'A good investigation has steps.\n\n1. Ask a question: <i>Does the length of the string change the swing time?</i><br>2. Make a {{prediction}} and a {{hypothesis}}: <i>If the string is longer, the swing will be slower, because the weight has a longer way to travel.</i><br>3. Plan a {{fair-test}}: change only the length.<br>4. Measure the time for 10 swings, then divide by 10. Timing many swings makes your reaction-time error smaller.<br>5. Compare the result with your prediction.\n\nTry it: at 25 cm, ten swings take about 10 s. At 100 cm, which is four times longer, they take about 20 s. That is only two times longer! The weight does not matter at all, and for small swings the width of the swing hardly matters either.\n\nA prediction that turns out wrong is a good result, because now you know something new.'},
  challenge:{text:'Test the <b>same string length</b> with the <b>light</b> weight and then with the <b>heavy</b> weight. Make your guess with the flag each time. What do you notice?',
    hint:'Choose a length, drag the flag, press Test it. Then press Swap the weight, move the flag, and test again.',
    check:function(api){return !!api.state.bobTested;}},
  checks:[
    {q:'“I think ten swings will take 14 seconds.” What is this?',opts:['A prediction','An observation','An investigation'],a:0,why:'It says what we expect to happen, before the test.'},
    {q:'We timed the swings and wrote down “The heavy weight took 14.2 s.” That is an …',opts:['prediction','observation','hypothesis'],a:1,why:'We saw and measured it during the test.'},
    {q:'Which one is a good hypothesis, an idea we can test?',opts:['Pendulums are fun.','The string was 50 cm.','A longer string will swing more slowly.'],a:2,why:'We can test it, by timing a short string and a long string.'}
  ],
  home:'Tie a small weight (a metal nut or a key) to a 30 cm string and to a 90 cm string. Guess first, then time ten swings of each with a phone stopwatch. Were you right?',
  dinner:'Think of a time you made a guess and the answer surprised you. What did you learn?'});

/* ===== S.1 discovery 3: Safe Scientists ===== */
PL.disc({id:'safe-scientists',room:'S.1',icon:'🥽',title:'Safe Scientists',minutes:8,
  words:['hazard','risk','precaution','risk-assessment'],
  cover:['S.1.5'],
  spark:'Khala Zara’s rooftop workshop is busy, and a few things in it could hurt someone. Tap anything that looks risky. Then press <b>Make it safe</b> to fix it. Can you find all five? Some things are fine, so look closely!',
  sim:function(api){
    var st=api.state,IT;
    function init(){
      IT=[
        {k:'puddle',hz:1,x:330,y:302,r:46,risk:'Someone could slip and fall.',fix:'Mop it up and put out a warning sign.'},
        {k:'kettle',hz:1,x:190,y:208,r:26,risk:'Someone could knock it over and get burnt.',fix:'Push it back from the edge. Only a grown-up lifts hot things.'},
        {k:'scissors',hz:1,x:80,y:202,r:26,risk:'Someone could get cut by the sharp points.',fix:'Lay them flat in a box with the points covered.'},
        {k:'fan',hz:1,x:262,y:252,r:40,risk:'The loose scarf could get caught in the spinning blades.',fix:'Switch the fan off and tie the scarf out of the way.'},
        {k:'boxes',hz:1,x:462,y:236,r:52,risk:'The boxes could topple off the roof onto people below.',fix:'Move them back from the edge and stack fewer.'},
        {k:'goggles',hz:0,x:140,y:148,r:26,say:'Safety goggles, hanging ready. Wear them if something could splash or snap.'},
        {k:'toolbox',hz:0,x:120,y:296,r:30,say:'A closed toolbox on the floor. That looks safe.'},
        {k:'cat',hz:0,x:360,y:214,r:26,say:'Biscuit is asleep and out of the way. Safe, and very fluffy.'}
      ];
      st.fixed=[];st.nfixed=0;st.sel=-1;
    }
    st.ts=0;init();
    function pick(x,y){var b=-1,bd=9;IT.forEach(function(it,i){var d=Math.hypot(x-it.x,y-it.y)/it.r;if(d<=1&&d<bd){bd=d;b=i;}});return b;}
    api.onPointer({
      down:function(x,y){
        var i=pick(x,y);
        if(i<0){st.sel=-1;api.caption('Tap anything that looks risky.');return;}
        var it=IT[i];
        if(!it.hz){st.sel=-1;api.caption(it.say);return;}
        if(st.fixed[i]){st.sel=-1;api.caption('Already made safe: '+it.fix);return;}
        st.sel=i;api.caption('Hazard! '+it.risk+' Press “Make it safe” to add a precaution.');
      },
      move:function(){},up:function(){}
    });
    api.button('🔧 Make it safe',function(){
      var i=st.sel;
      if(i<0||!IT[i]||!IT[i].hz||st.fixed[i]){api.caption('First tap a hazard in the picture.');return;}
      st.fixed[i]=true;st.nfixed++;st.sel=-1;
      if(IT[i].k==='kettle')IT[i].x=140;
      if(IT[i].k==='boxes'){IT[i].x=404;IT[i].y=262;IT[i].r=36;}
      api.caption('Precaution: '+IT[i].fix+(st.nfixed>=5?' All five hazards are safe. Risk assessment complete!':''));
    },'go');
    api.button('↺ Start again',function(){init();api.caption('');});
    api.onTick(function(dt){st.ts+=dt;});
    function box(x,yb,w,h){ctx.fillStyle='#d9a860';ctx.fillRect(x-w/2,yb-h,w,h);ctx.strokeStyle='#6b4a22';ctx.lineWidth=2;ctx.strokeRect(x-w/2,yb-h,w,h);line2(x-w/2,yb-h/2,x+w/2,yb-h/2,'#6b4a22',2);}
    function kettle(x,yb){
      ctx.fillStyle='#9aa8b4';rr2(x-17,yb-28,34,28,8);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      circ(x,yb-31,5,'#6f7e8b');
      ctx.fillStyle='#9aa8b4';ctx.beginPath();ctx.moveTo(x+15,yb-20);ctx.lineTo(x+28,yb-31);ctx.lineTo(x+21,yb-10);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#17395c';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x-17,yb-15,10,Math.PI*.5,Math.PI*1.5);ctx.stroke();
      ctx.strokeStyle='rgba(120,140,160,.7)';ctx.lineWidth=3;
      for(var k=0;k<2;k++){var sx=x-6+k*12;ctx.beginPath();ctx.moveTo(sx,yb-40);ctx.quadraticCurveTo(sx+6*Math.sin(st.ts*3+k*2),yb-50,sx,yb-60);ctx.stroke();}
    }
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#a9c3d6';[[20,96,40],[84,80,30],[420,92,34],[486,70,34]].forEach(function(b){ctx.fillRect(b[0],b[1],b[2],130-b[1]);});
      ctx.fillStyle='#dccfb4';ctx.fillRect(0,126,520,70);ctx.fillStyle='#b8a98a';ctx.fillRect(0,120,520,8);
      ctx.fillStyle='#cfc8b8';ctx.fillRect(0,196,520,144);ctx.fillStyle='#bdb5a2';ctx.fillRect(0,196,520,5);
      ctx.fillStyle='#cfe8f7';ctx.fillRect(472,196,48,144);line2(472,196,472,340,'#8f8878',4,[10,6]);
      /* hook and goggles */
      circ(140,126,3,'#6b5a3a');ctx.font='34px sans-serif';ctx.textAlign='center';ctx.fillText('🥽',140,160);
      /* table */
      ctx.fillStyle='#8a5a2b';ctx.fillRect(20,224,180,10);ctx.fillRect(28,234,8,58);ctx.fillRect(184,234,8,58);
      /* scissors */
      if(!st.fixed[2]){line2(80,214,71,184,'#46647f',4);line2(80,214,89,184,'#46647f',4);circ(73,220,5,null,'#e2574c',3);circ(87,220,5,null,'#e2574c',3);}
      else{ctx.fillStyle='#6c8ebf';rr2(52,208,56,16,3);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();}
      /* kettle */
      kettle(st.fixed[1]?140:190,224);
      /* fan, stand and scarf */
      ctx.fillStyle='#7a8794';ctx.fillRect(258,268,8,32);rr2(244,296,36,8,3);ctx.fill();
      circ(262,246,26,'#e8eef3','#17395c',3);
      var ang=st.fixed[3]?.5:st.ts*9;
      for(var k=0;k<3;k++){ctx.save();ctx.translate(262,246);ctx.rotate(ang+k*2.094);ctx.fillStyle='rgba(90,130,170,.75)';ctx.beginPath();ctx.ellipse(0,-12,7,13,0,0,7);ctx.fill();ctx.restore();}
      circ(262,246,4,'#17395c');
      if(!st.fixed[3]){ctx.strokeStyle='#e2574c';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(200,228);ctx.quadraticCurveTo(220,278,250,252);ctx.stroke();ctx.lineCap='butt';}
      else{ctx.fillStyle='#e2574c';rr2(150,214,26,10,3);ctx.fill();txt('OFF',262,326,18,'#3f6a32','center');}
      /* puddle or sign */
      if(!st.fixed[0]){ctx.fillStyle='rgba(63,135,201,.5)';ctx.beginPath();ctx.ellipse(330,302,50,13,0,0,7);ctx.fill();line2(305,298,322,298,'rgba(255,255,255,.7)',3);line2(340,306,358,306,'rgba(255,255,255,.7)',3);}
      else{ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(330,268);ctx.lineTo(354,306);ctx.lineTo(306,306);ctx.closePath();ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();txt('!',330,302,22,'#17395c','center');}
      /* boxes */
      if(!st.fixed[4]){ctx.save();ctx.translate(462,298);ctx.rotate(.07);for(var b=0;b<4;b++)box(0,-b*34,38,34);ctx.restore();}
      else{box(404,298,38,34);box(404,264,38,34);}
      /* toolbox and cat */
      ctx.fillStyle='#c0563c';rr2(100,284,40,24,4);ctx.fill();line2(112,284,128,284,'#17395c',4);
      ctx.font='40px sans-serif';ctx.textAlign='center';ctx.fillText('🐈',360,230);ctx.textAlign='left';
      /* selection ring */
      if(st.sel>=0&&IT[st.sel]){ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.beginPath();ctx.arc(IT[st.sel].x,IT[st.sel].y,IT[st.sel].r,0,7);ctx.stroke();ctx.setLineDash([]);}
      panel(8,8,224,34);txt('Hazards fixed: '+st.nfixed+' / 5',18,32,18,'#17395c');
      txt('Tap anything risky!',512,32,18,'#17395c','right');
    });
  },
  reveal:'Each risky thing you found is called a {{hazard}}. A hazard is anything that could cause harm, like a wet floor or hot chai.\n\nThe {{risk}} is how likely the hazard is to hurt someone, and how badly. Hot chai at the edge of a table has a high risk. Hot chai in the middle of a steady table has a lower risk.\n\nWhat you did to fix each one is a {{precaution}}: something you do beforehand to stay safe. Thinking about all of this before you begin is called a {{risk-assessment|risk assessment}}.',
  story:{title:'The Disaster That Did Not Happen',text:'“Today we boil water for the great tea experiment!” said Khala Zara, rubbing her hands.\n\nSami was already carrying the hot kettle across the roof. Biscuit the cat wound round his ankles.\n\n“STOP!” cried Noor, in her most dramatic voice. “Nobody lifts a kettle until we do a {{risk-assessment|risk assessment}}!”\n\nKhala Zara blinked. “Noor, my pearl, you are quite right. I got carried away.”\n\nThey made a list. The kettle was a {{hazard}}, because it could burn someone. The {{risk}} was high, because Biscuit kept running about under everybody’s feet. A wet patch on the floor was a hazard too. So was the pile of boxes at the roof edge.\n\n“And what is our {{precaution}} for each one?” asked Khala Zara.\n\nThey moved the kettle onto a steady table. Khala Zara, who was the grown-up, did all the pouring. They mopped the floor and moved the boxes back. Sami put on his goggles and looked like a very serious frog.\n\nThen Biscuit leapt off the shelf, bounced on the cushions Khala Zara had put underneath “just in case”, and slid into the mop bucket. Nothing else fell. Not one drop of tea was spilt.\n\n“A disaster,” sighed Noor happily, “that did not happen.”'},
  inside:{title:'Think before you test',text:'A <b>risk assessment</b> asks three questions.\n\n1. What is the <b>hazard</b>? What could hurt someone?<br>2. What is the <b>risk</b>? Who could be hurt, and how badly?<br>3. What <b>precaution</b> will we take? What will we do to stop it?\n\nExample: hot water in a beaker. Hazard: it can scald. Risk: higher if the beaker is wobbly or the table is crowded. Precautions: a grown-up pours it, the beaker stands on a flat mat, and everyone stands back.\n\nWe cannot always remove a hazard, so we make the risk smaller. Safety goggles protect your eyes from splashes. Tying back long hair keeps it away from moving things. A good scientist does the risk assessment first, every time.'},
  challenge:{text:'Find and fix all <b>5 hazards</b> on the rooftop. Tap a hazard, then press <b>Make it safe</b>.',
    hint:'Look for a puddle, something hot, something sharp, something spinning, and something that could fall off the roof.',
    check:function(api){return api.state.nfixed>=5;}},
  checks:[
    {q:'A puddle on the floor could make someone slip. What is the puddle?',opts:['A precaution','A hazard','A prediction'],a:1,why:'It is something that could cause harm, so it is a hazard.'},
    {q:'We mop up the puddle and put out a warning sign. What are we doing?',opts:['Taking a precaution','Making a hazard','Writing a hypothesis'],a:0,why:'A precaution is something we do to stay safe.'},
    {q:'Which action makes the risk of a hot kettle smaller?',opts:['Moving it back from the edge, and a grown-up lifts it','Putting it right at the edge','Leaving it where a little cousin can reach it'],a:0,why:'A steady position and a grown-up make an accident much less likely.'}
  ],
  home:'With a grown-up, walk around your kitchen and spot three hazards. For each one, say a precaution. Then draw a risk assessment table with three columns: hazard, risk and precaution.',
  dinner:'What is one hazard we pass on the way to school each day, and what keeps us safe from it?'});

/* ===== S.2 discovery 1: Unit Zoom ===== */
PL.disc({id:'unit-zoom',room:'S.2',icon:'🔍',title:'Unit Zoom',minutes:9,
  words:['unit','prefix','kilo','centi','milli'],
  cover:['S.2.1'],
  spark:'The same length can be written in different ways! Choose a thing with the slider. Then tap the row whose number looks the <b>neatest</b>. A number like 5 is neat. A number like 0.000005 is messy. Can you find the best row for all six?',
  sim:function(api){
    var st=api.state;
    var OB=[
      {e:'🐜',n:'an ant',mm:5,tool:'a ruler and sharp eyes'},
      {e:'🪙',n:'a coin',mm:25,tool:'a ruler'},
      {e:'✏️',n:'a pencil',mm:180,tool:'a ruler'},
      {e:'🚪',n:'a door',mm:2000,tool:'a tape measure'},
      {e:'🏏',n:'a cricket pitch',mm:20000,tool:'a long tape measure'},
      {e:'🛣️',n:'the road to the shop',mm:2000000,tool:'a car’s trip counter'}];
    var U=[{u:'mm',f:1,rel:'1000 mm = 1 m'},{u:'cm',f:10,rel:'100 cm = 1 m'},{u:'m',f:1000,rel:'the basic unit'},{u:'km',f:1000000,rel:'1 km = 1000 m'}];
    st.i=0;st.found=[];st.n=0;st.flash=-1;st.ft=0;
    function fm(v){var s=v.toFixed(6);s=parseFloat(s).toString();if(s.indexOf('e')>=0)s=v.toFixed(6);var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return p.join('.');}
    function best(o){var b=0;for(var k=0;k<4;k++)if(o.mm/U[k].f>=1)b=k;return b;}
    function tap(k){
      var o=OB[st.i],b=best(o),val=o.mm/U[k].f;
      if(k===b){
        if(!st.found[st.i]){st.found[st.i]=1;st.n++;}
        st.flash=-1;api.caption('Yes! '+fm(val)+' '+U[k].u+' is a neat, easy number. Measure '+o.n+' with '+o.tool+'.');
      }else{
        st.flash=k;st.ft=1.2;
        api.caption(val<1?fm(val)+' '+U[k].u+' is correct, but it is a messy tiny number. Try a smaller unit.':fm(val)+' '+U[k].u+' is correct, but a bigger unit gives a neater number. Try again!');
      }
    }
    api.slider('🔍 Pick a thing',0,5,0,1,function(v){st.i=Math.round(clamp(v,0,5));st.flash=-1;api.caption('');},function(v){return OB[Math.round(clamp(v,0,5))].n;});
    api.button('↺ Start again',function(){st.found=[];st.n=0;st.flash=-1;api.caption('');});
    api.onTick(function(dt){if(st.ft>0)st.ft-=dt;});
    api.onPointer({
      down:function(x,y){
        if(x<50||x>470||y<134)return;
        var k=Math.floor((y-134)/50);
        if(k>=0&&k<4&&(y-134)%50<=42)tap(k);
      },
      move:function(){},up:function(){}
    });
    api.onDraw(function(){
      skyBg();
      var o=OB[st.i],b=best(o),k;
      ctx.font='52px sans-serif';ctx.textAlign='center';ctx.fillText(o.e,64,84);ctx.textAlign='left';
      txt(o.n,112,54,20,'#17395c');
      txt('Measure it with '+o.tool,112,86,18,'#46647f');
      txt('Tap the row with the neatest number',112,116,18,'#9a5a10');
      txt(st.n+' / 6 found',512,28,18,'#3f6a32','right');
      for(k=0;k<4;k++){
        var y=134+k*50,val=o.mm/U[k].f,got=st.found[st.i]&&k===b,fl=st.flash===k&&st.ft>0;
        panel(50,y,420,42,got?'#e3f5d8':fl?'#ffe9cf':'rgba(255,253,246,.95)',got?'#5fa84f':fl?'#e2a44d':'#cfe0ee');
        txt(fm(val)+' '+U[k].u,64,y+29,22,'#17395c');
        txt(U[k].rel,456,y+28,18,'#46647f','right');
        if(got)txt('✔',436,y+29,22,'#3f6a32','center');
      }
    });
  },
  reveal:'Each row used a different {{unit}}: the name of the size we count in. You found that a neat number needs a sensible unit.\n\nThe little words in front of “metre” are called {{prefix|prefixes}}. A prefix changes the size of the unit.\n\n{{kilo}} means one thousand: 1 kilometre is 1000 metres. {{centi}} means one hundredth: 100 centimetres make 1 metre. {{milli}} means one thousandth: 1000 millimetres make 1 metre.\n\nSo a metre is big enough for a door, but a millimetre is better for an ant.',
  story:{title:'The Lassi Stall Map',text:'Sami drew a map for a visiting cousin. At the bottom he wrote: “The lassi stall is 2 000 000 millimetres from our front door.”\n\nThe cousin read it three times. “Is that … near?”\n\n“Very,” said Sami proudly. “I measured it with a {{unit}} that is very, very small.”\n\nNoor snorted. “That is like paying for a mango with a million tiny coins.”\n\nKhala Zara sat Sami down with a tall glass of lassi. “Every measurement needs a number and a unit,” she said. “But the {{prefix}} in front of the unit changes its size. {{milli}} is for tiny things, like an ant. {{centi}} is for things like a pencil. {{kilo}} is for long distances.”\n\n“So the lassi stall is …” Sami counted on his fingers. “Two kilometres!”\n\n“A neat number at last,” said Noor.\n\nThe cousin set off with the corrected map. Forty minutes later she came back, puffing. “Two kilometres,” she gasped, “is further than it sounds.”\n\nSami went to fetch the lassi himself.'},
  inside:{title:'Prefixes are shortcuts',text:'A prefix is a shortcut for a number. It saves us from writing lots of zeros.\n\n<b>kilo (k)</b>: ×1000. 1 km = 1000 m.<br><b>centi (c)</b>: ÷100. 1 cm = 0.01 m.<br><b>milli (m)</b>: ÷1000. 1 mm = 0.001 m.\n\nThe same prefixes work with other units. 1 {{kilogram}} = 1000 g. 1 litre = 1000 ml. 1 second = 1000 milliseconds.\n\nWorked example: a door is 2 m tall. In centimetres: 2 × 100 = 200 cm. In millimetres: 2 × 1000 = 2000 mm. To go to a smaller unit, multiply. To go to a bigger unit, divide.\n\nAnd the right tool? Use a ruler for mm and cm. Use a tape measure for m. A measuring cylinder gives the volume of a liquid (cm³ or ml). A balance gives mass (g or kg). A stopwatch gives time (s). A thermometer gives temperature (°C).'},
  challenge:{text:'Find the <b>neatest unit</b> for all <b>6 things</b>. Pick each thing with the slider, then tap the right row.',
    hint:'A neat number is 1 or more, and not huge. The ant needs a tiny unit. The road needs a big one.',
    check:function(api){return api.state.n>=6;}},
  checks:[
    {q:'Which prefix means one thousand?',opts:['milli','kilo','centi'],a:1,why:'Kilo means one thousand: a kilometre is 1000 metres.'},
    {q:'How many centimetres are there in 1 metre?',opts:['10','1000','100'],a:2,why:'Centi means one hundredth, so 100 centimetres make 1 metre.'},
    {q:'A pencil is 18 cm long. How many millimetres is that?',opts:['180 mm','1.8 mm','18 000 mm'],a:0,why:'1 cm is 10 mm, so 18 × 10 = 180 mm.'}
  ],
  home:'Measure three things at home: a spoon, a book and a room. For each one, choose the best unit and the best tool. Write your answers in a table.',
  dinner:'Why do we say a journey is “5 kilometres” and not “5 000 000 millimetres”?'});

/* ===== S.2 discovery 2: Read It Right ===== */
PL.disc({id:'read-the-scale',room:'S.2',icon:'👁️',title:'Read It Right',minutes:10,
  words:['scale','smallest-division','meniscus','parallax'],
  cover:['S.2.2','S.2.3'],
  spark:'Two jobs need two different tools. Pick the right tool, then read it carefully! <b>Drag on the picture</b> to move your eye, and watch the red dot. Then set your reading with the slider and press <b>Check</b>. Does it matter where your eye is?',
  sim:function(api){
    var st=api.state,X0=40,PXC=44,YS=226,YO=251,EYR=100,CXF=215,CXB=250,EXC=80,YC0=290,CPX=2.4;
    var JOBS=[{q:'How long is the pencil?',tool:0,v:7.4,u:'cm'},{q:'How much juice is in the jar?',tool:1,v:36,u:'cm³'},
              {q:'How long is the pencil?',tool:0,v:5.8,u:'cm'},{q:'How much juice is in the jar?',tool:1,v:62,u:'cm³'}];
    st.job=0;st.picked=false;st.ex=130;st.ey=70;st.ansR=5;st.ansC=50;st.right=0;st.drag=false;
    function appR(){var j=JOBS[st.job],xe=X0+j.v*PXC;return (st.ex+(xe-st.ex)*(YS-EYR)/(YO-EYR)-X0)/PXC;}
    function appC(){var j=JOBS[st.job],yw=YC0-j.v*CPX;return (YC0-(st.ey+(yw-st.ey)*(CXF-EXC)/(CXB-EXC)))/CPX;}
    function pick(t){
      var j=JOBS[st.job];
      if(t===j.tool){st.picked=true;api.caption(t?'Good choice: a measuring cylinder is for liquids. Read the number at the red dot: that is where your eye sees the water level. Drag up or down to move your eye.':'Good choice: a ruler measures length. Read the number at the red dot: that is where your eye sees the pencil tip. Drag left or right to move your eye.');}
      else api.caption(t?'A measuring cylinder is for liquids. This job needs a tool for length.':'A ruler is for length. This job needs a tool for liquids.');
    }
    function check(){
      var j=JOBS[st.job];
      if(!st.picked){api.caption('First choose the right tool for the job.');return;}
      var ans=j.tool?st.ansC:st.ansR,ok=Math.abs(ans-j.v)<(j.tool?1:.06),app=j.tool?appC():appR(),off=Math.abs(app-j.v)>(j.tool?1.5:.12);
      if(ok){st.right++;api.caption('Spot on! '+j.v+' '+j.u+'.'+(off?' You even corrected for the sideways view. Next time, put your eye in line.':'')+(st.right>=3?' You are a Measure Master!':''));}
      else if(off)api.caption('Not quite. Your eye is off to the side, so the red dot is on the wrong mark (parallax). Move your eye '+(j.tool?'level with the bottom of the water curve':'straight above the pencil tip')+', then read again.');
      else api.caption('Not quite. Look at the smallest division: each tiny mark is '+(j.tool?'2 cm³':'0.1 cm')+'. Count the marks and try again!');
    }
    function next(){st.job=(st.job+1)%4;st.picked=false;st.ex=130;st.ey=70;api.caption('A new job! Choose the right tool.');}
    function mv(x,y){if(JOBS[st.job].tool)st.ey=clamp(y,20,300);else st.ex=clamp(x,30,500);}
    api.button('📏 Ruler',function(){pick(0);});
    api.button('🧪 Measuring cylinder',function(){pick(1);});
    api.slider('📏 My ruler reading',0,10,5,.1,function(v){st.ansR=v;},function(v){return v.toFixed(1)+' cm';});
    api.slider('🧪 My cylinder reading',0,100,50,2,function(v){st.ansC=v;},function(v){return Math.round(v)+' cm³';});
    api.button('✔ Check my reading',check,'go');
    api.button('➡ Next job',next);
    api.onPointer({
      down:function(x,y){st.drag=true;mv(x,y);},
      move:function(x,y){if(st.drag)mv(x,y);},
      up:function(){st.drag=false;}
    });
    function eye(x,y){ctx.font='34px sans-serif';ctx.textAlign='center';ctx.fillText('👁️',x,y+10);ctx.textAlign='left';}
    function drawR(j){
      var xe=X0+j.v*PXC,i;
      ctx.fillStyle='#f2b134';ctx.fillRect(X0,244,xe-X0-12,14);ctx.fillStyle='#e58b9a';ctx.fillRect(X0,244,10,14);
      ctx.fillStyle='#e8c89a';ctx.beginPath();ctx.moveTo(xe-12,244);ctx.lineTo(xe,251);ctx.lineTo(xe-12,258);ctx.closePath();ctx.fill();circ(xe-1.5,251,1.8,'#333');
      if(!st.picked)return;
      ctx.fillStyle='rgba(255,224,138,.9)';rr2(30,190,470,36,4);ctx.fill();ctx.strokeStyle='#d6a93a';ctx.lineWidth=2;ctx.stroke();
      for(i=0;i<=100;i++){var x=X0+i*PXC/10;line2(x,226,x,226-(i%10===0?12:i%5===0?9:6),'#17395c',i%10===0?2:1);if(i%10===0)txt(String(i/10),x,210,18,'#17395c','center');}
      line2(st.ex,EYR+6,xe,251,'#e2574c',2,[6,5]);
      circ(X0+appR()*PXC,226,6,'#e2574c','#ffffff',2);
      eye(st.ex,EYR-6);
      txt('Drag left or right to move your eye',260,166,18,'#46647f','center');
    }
    function drawC(j){
      var yw=YC0-j.v*CPX,v;
      if(!st.picked){ctx.fillStyle='#ffb64d';rr2(220,150,60,140,10);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();txt('juice',250,230,18,'#17395c','center');return;}
      ctx.fillStyle='rgba(205,230,245,.6)';ctx.fillRect(CXF,50,70,240);
      ctx.fillStyle='rgba(63,135,201,.6)';ctx.beginPath();ctx.moveTo(CXF,yw-6);ctx.quadraticCurveTo(CXB,yw+6,CXF+70,yw-6);ctx.lineTo(CXF+70,YC0);ctx.lineTo(CXF,YC0);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.strokeRect(CXF,50,70,240);ctx.fillStyle='#6b7d8f';ctx.fillRect(205,290,90,10);
      for(v=0;v<=100;v+=2){var y=YC0-v*CPX;line2(CXF,y,CXF+(v%10===0?16:7),y,'#17395c',v%10===0?2:1);if(v%10===0)txt(String(v),CXF-6,y+6,18,'#17395c','right');}
      txt('cm³',CXF-6,42,18,'#46647f','right');
      var yr=st.ey+(yw-st.ey)*(CXF-EXC)/(CXB-EXC);
      line2(EXC+18,st.ey,CXB,yw,'#e2574c',2,[6,5]);
      circ(CXF,yr,6,'#e2574c','#ffffff',2);
      eye(EXC,st.ey);
      txt('Drag up or down',310,150,18,'#46647f');txt('to move your eye',310,172,18,'#46647f');
    }
    api.onDraw(function(){
      skyBg();
      var j=JOBS[st.job];
      txt('Job: '+j.q,260,26,20,'#17395c','center');
      if(j.tool)drawC(j);else drawR(j);
      txt('Right: '+st.right+' / 3',12,330,18,'#3f6a32');
      if(!st.picked)txt('Pick the right tool below ⬇',260,330,18,'#9a5a10','center');
    });
  },
  reveal:'You read a {{scale}}: a line of marks and numbers. Before reading it, find the {{smallest-division}}: the gap between two neighbouring marks. On the ruler it was 1 millimetre. On the {{measuring-cylinder}} it was 2 cm³.\n\nWhen you looked from the side, the red dot moved to the wrong mark. That mistake is called {{parallax}}. To avoid it, put your eye straight in line with the mark you are reading.\n\nIn a narrow tube, water curves up at the edges. This curve is the {{meniscus}}. Read the bottom of the curve, with your eye level with it.',
  story:{title:'The Wobbly-Eye Mystery',text:'Khala Zara’s workshop had been raided! This morning her jar held 76 cm³ of mango juice. Now there was less.\n\n“Only a careful detective can solve this,” declared Noor, putting on a hat that was far too big.\n\nShe poured the leftover juice into a {{measuring-cylinder|measuring cylinder}}. Then she bent down, put her nose near the top and squinted. “The level is at 44!”\n\nSami lay on the floor and looked up from below. “It is at 34.” Then he stood up and looked down from above. “Now it is at 46!”\n\n“That is {{parallax}},” said Khala Zara, fanning herself with a spanner. “Your eyes see the {{scale}} in a different place when you move. Put your eye level with the water, and read the bottom of the {{meniscus}}.”\n\nThey tried again. The water curve sat exactly on 40.\n\n“So the thief drank 76 minus 40, which is 36,” said Noor.\n\nBiscuit was sitting by the empty jar, licking her whiskers. She had a very orange chin.\n\n“Case closed,” said Sami.'},
  inside:{title:'How to read any scale',text:'Follow these steps every time.\n\n1. Choose the right tool: a ruler for length, a measuring cylinder for liquid.<br>2. Find what one numbered gap is worth. On the cylinder, the marks 0 and 10 are 10 cm³ apart.<br>3. Count the small gaps. There are 5 gaps between 0 and 10, so each one is 10 ÷ 5 = 2 cm³. That is the smallest division.<br>4. Put your eye level with the mark. Looking from above or below shifts your line of sight, so you read the wrong mark.<br>5. For water, read the bottom of the meniscus.<br>6. Write the number and the unit.\n\nWhy does parallax happen? The scale and the thing you measure are at different depths. Your line of sight crosses the scale at a different place when your eye moves. So keep the scale as close to the object as you can.\n\nWhat if the level sits between two marks? Read to the nearest mark, or half-way between.'},
  challenge:{text:'Get <b>3 readings</b> right. Choose the tool, move your eye so the red dot sits straight above (or level with) the thing you are reading, set your reading and press <b>Check</b>.',
    hint:'On the ruler, put your eye straight above the pencil tip. On the cylinder, put your eye level with the bottom of the water curve.',
    check:function(api){return api.state.right>=3;}},
  checks:[
    {q:'You look at a ruler from the side and read the wrong number. What is this mistake called?',opts:['Parallax','Meniscus','Division'],a:0,why:'Looking from the side makes the scale seem to shift. That is parallax.'},
    {q:'Between the 0 mark and the 10 mark on a cylinder there are 5 small gaps. What is each gap worth?',opts:['5 cm³','2 cm³','10 cm³'],a:1,why:'10 divided by 5 is 2, so each small gap is 2 cm³.'},
    {q:'Where do you read the water level in a measuring cylinder?',opts:['The top edge of the glass','The very top of the curve at the wall','The bottom of the curve, with your eye level'],a:2,why:'For water, read the bottom of the meniscus, with your eye level with it.'}
  ],
  home:'Hold a pencil at arm’s length in front of a wall. Close one eye, then the other. The pencil seems to jump sideways! That jump is parallax. Now read a kitchen ruler from the side, and then from straight above.',
  dinner:'Why might two people reading the same thermometer get different numbers?'});

/* ===== S.2 discovery 3: Steady Readings ===== */
PL.disc({id:'steady-readings',room:'S.2',icon:'🎯',title:'Steady Readings',minutes:10,
  words:['accuracy','precision','average','table','data'],
  cover:['S.2.4','S.2.5','S.2.6'],
  spark:'Five readings of a 10 cm pencil are in the table. Use the sliders to change how far off the ruler is, and how shaky the hands are. Can you make the dots clump together? Can you make them land on the green line?',
  sim:function(api){
    var st=api.state,PAT=[[-.6,.2,.9,-.5,0],[.7,-.8,.1,.5,-.5],[-.2,.6,-.9,.3,.2],[.4,-.4,.8,-.7,-.1]];
    st.bias=0;st.spread=.5;st.p=0;st.rd=[];st.mean=10;st.range=0;st.accurate=true;st.precise=false;
    function calc(){
      var i,s=0;st.rd=[];
      for(i=0;i<5;i++){var r=10+st.bias+st.spread*PAT[st.p][i];st.rd.push(r);s+=r;}
      st.mean=s/5;st.range=Math.max.apply(null,st.rd)-Math.min.apply(null,st.rd);
      st.accurate=Math.abs(st.mean-10)<=.15;st.precise=st.range<=.4;
    }
    function say(){
      api.caption(st.accurate&&st.precise?'The readings are close together AND close to the true length: accurate and precise!':
        st.precise?'The readings agree with each other (precise), but the mean is far from 10.0 cm (not accurate).':
        st.accurate?'The mean is close to 10.0 cm (accurate), but the readings are scattered (not precise).':
        'The readings are scattered and the mean is off: not precise and not accurate.');
    }
    calc();say();
    api.slider('📐 The ruler is off by',-1,1,0,.1,function(v){st.bias=Math.round(v*10)/10;calc();say();},function(v){v=Math.round(v*10)/10;return v===0?'exactly right':(v>0?'+':'')+v.toFixed(1)+' cm';});
    api.slider('🤲 Shaky hands',0,1,.5,.05,function(v){st.spread=v;calc();say();},function(v){return v<.1?'very steady':v<.4?'a little shaky':v<.7?'shaky':'very shaky';});
    api.button('🔁 Measure again',function(){st.p=(st.p+1)%4;calc();say();},'go');
    function xp(v){return clamp(40+(v-8)*110,22,498);}
    api.onDraw(function(){
      skyBg();var i;
      panel(8,8,504,92);
      txt('Test',20,38,18,'#46647f');
      for(i=0;i<5;i++)txt(String(i+1),170+i*58,38,18,'#46647f','center');
      txt('Mean',470,38,18,'#46647f','center');
      line2(14,48,506,48,'#cfe0ee',2);
      txt('Reading (cm)',20,80,18,'#17395c');
      for(i=0;i<5;i++)txt(st.rd[i].toFixed(2),170+i*58,80,18,'#245f9a','center');
      txt(st.mean.toFixed(2),470,80,18,'#9a6a10','center');
      /* number line */
      line2(40,198,480,198,'#17395c',3);
      for(i=8;i<=12;i++){var x=40+(i-8)*110;line2(x,192,x,204,'#17395c',2);txt(String(i),x,228,18,'#46647f','center');}
      txt('length (cm)',260,256,18,'#46647f','center');
      line2(260,140,260,198,'#5fa84f',3);txt('true 10 cm',260,134,18,'#3f6a32','center');
      for(i=0;i<5;i++)circ(xp(st.rd[i]),190,9,'rgba(63,135,201,.75)','#17395c',2);
      var xm=xp(st.mean);ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.moveTo(xm-8,160);ctx.lineTo(xm+8,160);ctx.lineTo(xm,174);ctx.closePath();ctx.fill();
      txt('mean',xm>430?xm-12:xm+12,176,18,'#9a6a10',xm>430?'right':'left');
      txt('Accurate: '+(st.accurate?'yes ✔':'not yet'),30,296,20,st.accurate?'#3f6a32':'#9a5a10');
      txt('Precise: '+(st.precise?'yes ✔':'not yet'),290,296,20,st.precise?'#3f6a32':'#9a5a10');
    });
  },
  reveal:'Your five readings are some {{data}}: numbers we collect. We put them in a {{table}}, with a heading and a unit above the numbers.\n\nThe {{average}} is a fair middle value. Add the readings up, then divide by how many there are.\n\nThen you met two big ideas. {{accuracy|Accuracy}} means close to the true value, which is the green line. {{precision|Precision}} means the readings are close to each other.\n\nYou can have one without the other. Dots that clump together far from the green line are precise, but not accurate.',
  story:{title:'Five Stopwatches',text:'Khala Zara kept five old stopwatches in a biscuit tin. Today the family would time Biscuit the cat running across the roof. Everyone timed the same run.\n\nSami’s time was 4.9 seconds. Noor’s was 5.1. Khala Zara’s was 5.0. They wrote the readings in a {{table}} with a unit in the heading, because Noor insisted.\n\n“The {{average}} is 5.0 seconds,” said Khala Zara. “Good {{precision}}, because our readings agree. Good {{accuracy}} too, if our stopwatches are honest.”\n\nThen Sami tried the oldest stopwatch, the rusty one. Three timings later he had 5.5, 5.5 and 5.6 seconds.\n\n“Very precise!” said Noor. “But not {{accuracy|accurate}}. That stopwatch reads half a second too much, every single time.”\n\nKhala Zara nodded. “It is perfectly sure about the wrong answer, like Mr Gurgle.”\n\nMr Gurgle fluffed his feathers and refused to comment.\n\nBiscuit, who had been timed by all of them, yawned and went to sleep. He had no idea that he had made some {{data}}.'},
  inside:{title:'Averages and tables',text:'<b>Average (mean) = sum of the readings ÷ number of readings.</b>\n\nExample: three readings of the same pencil are 4.9 cm, 5.1 cm and 5.0 cm. The sum is 15.0. Divide by 3, and the average is 5.0 cm.\n\nShaky hands give random errors: some readings are too big and some are too small. Averaging cancels much of that out. But a ruler that is wrong in the <i>same</i> way every time, say it always reads 0.5 cm too big, gives readings that agree with each other but not with the truth. Averaging cannot fix that.\n\nA good table has a heading and a unit for every column, like <i>Length (cm)</i>. Do not write the unit after each number. The thing you change goes in the first column. Take at least three readings, and use the same number of decimal places for every reading in a column.'},
  challenge:{text:'Make a set of readings that is <b>precise</b> but <b>not accurate</b>. The readings must agree with each other, but the mean must be far from 10.0 cm.',
    hint:'First make the hands very steady, so the dots clump together. Then make the ruler off by half a centimetre or more.',
    check:function(api){var s=api.state;return !!s.precise&&!s.accurate&&Math.abs(s.bias)>=.5;}},
  checks:[
    {q:'Three readings are 4.9 cm, 5.1 cm and 5.0 cm. What is the average?',opts:['5.0 cm','15.0 cm','4.9 cm'],a:0,why:'4.9 + 5.1 + 5.0 = 15.0, and 15.0 ÷ 3 = 5.0 cm.'},
    {q:'A ruler always reads 0.5 cm too big. Five readings of a 10.0 cm pencil are 10.5, 10.5, 10.4, 10.5 and 10.6 cm. What are they?',opts:['Accurate but not precise','Neither accurate nor precise','Precise but not accurate'],a:2,why:'They agree with each other, but they are all away from the true 10.0 cm.'},
    {q:'Which table heading is the best?',opts:['Time','Time (s)','Time in some seconds maybe'],a:1,why:'A heading should name the quantity and give its unit.'}
  ],
  home:'Time how long it takes to pour a cup of water into a bowl, using a phone stopwatch. Do it five times and write every time in a table with a unit in the heading. Find the average. Which time is the most different from the rest?',
  dinner:'When do you want a very precise measurement, and when is “about right” good enough?'});

/* ===== S.3 discovery 1: Plot It! ===== */
PL.disc({id:'plot-the-points',room:'S.3',icon:'📈',title:'Plot It!',minutes:10,
  words:['graph','graph-axis','plot','line-of-best-fit','pattern'],
  cover:['S.3.1','S.3.2'],
  spark:'Here are the results of a ramp test as numbers. Can you turn them into a picture? <b>Drag each pair</b> from the table to the right spot on the graph. Then drag the yellow handles to draw a line through the middle of the dots.',
  sim:function(api){
    var st=api.state,GX=64,GY=264,PW=270,PH=240;
    var D=[[10,22],[20,38],[30,63],[40,78],[50,101]];
    function gx(v){return GX+v*4.5;}
    function gy(v){return GY-v*2;}
    function hand(k){return {x:k?GX+PW:GX,y:gy(k?st.yR:st.yL)};}
    function fit(){
      var s=0,ab=0,be=0;
      D.forEach(function(p){var e=p[1]-(st.yL+(st.yR-st.yL)*p[0]/60);s+=Math.abs(e);if(e>0)ab++;else be++;});
      st.md=s/5;st.ab=ab;st.be=be;st.grad=(st.yR-st.yL)/60;st.good=st.md<=3.2&&ab>=1&&be>=1;
    }
    function init(){st.pl=[0,0,0,0,0];st.placed=0;st.phase=0;st.drag=-1;st.px=0;st.py=0;st.h=-1;st.yL=20;st.yR=60;st.said=false;fit();}
    init();
    function drop(x,y){
      var i=st.drag,tx=gx(D[i][0]),ty=gy(D[i][1]);
      if(Math.hypot(x-tx,y-ty)<=15){
        st.pl[i]=1;st.placed++;
        if(st.placed>=5){st.phase=1;fit();api.caption('All five dots are plotted! Now drag the two yellow handles so the line runs through the middle of the dots.');}
        else api.caption('Plotted! '+D[i][0]+' cm along and '+D[i][1]+' cm up. '+(5-st.placed)+' to go.');
      }else if(x>GX-12&&x<GX+PW+12&&y>GY-PH-12&&y<GY+12){
        var h=[];if(Math.abs(x-tx)>15)h.push(x<tx?'a bit further right':'a bit further left');if(Math.abs(y-ty)>15)h.push(y<ty?'a bit lower':'a bit higher');
        api.caption('Not quite. Find '+D[i][0]+' along the bottom, then '+D[i][1]+' up the side. Try '+h.join(' and ')+'.');
      }else api.caption('Drop the dot on the graph, where the two numbers meet.');
    }
    function mvH(y){
      var v=Math.round(clamp((GY-y)/2,0,120)*2)/2;
      if(st.h===0)st.yL=v;else st.yR=v;
      fit();
      if(st.good&&!st.said){st.said=true;api.caption('Great line! The dots climb in a straight line: a higher ramp gives a longer roll. That is a pattern.');}
    }
    api.onPointer({
      down:function(x,y){
        var i;
        if(st.phase===0){
          for(i=0;i<5;i++)if(!st.pl[i]&&x>=352&&x<=512&&y>=64+i*46&&y<=102+i*46){st.drag=i;st.px=x;st.py=y;return;}
        }else{
          for(i=0;i<2;i++){var hd=hand(i);if(Math.hypot(x-hd.x,y-hd.y)<=26){st.h=i;mvH(y);return;}}
        }
      },
      move:function(x,y){if(st.drag>=0){st.px=x;st.py=y;}else if(st.h>=0)mvH(y);},
      up:function(x,y){if(st.drag>=0)drop(x,y);st.drag=-1;st.h=-1;}
    });
    api.button('↺ Start again',function(){init();api.caption('');});
    api.onDraw(function(){
      skyBg();var i,v;
      ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(GX,GY-PH,PW,PH);
      for(v=0;v<=60;v+=10){line2(gx(v),GY-PH,gx(v),GY,'#dbe7f0',1);txt(String(v),gx(v),286,18,'#46647f','center');}
      for(v=0;v<=120;v+=20){line2(GX,gy(v),GX+PW,gy(v),'#dbe7f0',1);txt(String(v),GX-6,gy(v)+6,18,'#46647f','right');}
      line2(GX,GY-PH,GX,GY,'#17395c',3);line2(GX,GY,GX+PW,GY,'#17395c',3);
      txt('Ramp height (cm)',GX+PW/2,314,18,'#17395c','center');
      ctx.save();ctx.translate(16,GY-PH/2);ctx.rotate(-Math.PI/2);txt('Distance rolled (cm)',0,0,18,'#17395c','center');ctx.restore();
      if(st.phase===1)line2(gx(0),gy(st.yL),gx(60),gy(st.yR),'#3f87c9',3);
      for(i=0;i<5;i++)if(st.pl[i])circ(gx(D[i][0]),gy(D[i][1]),7,'#e2574c','#17395c',2);
      if(st.phase===1)for(i=0;i<2;i++){var hd=hand(i);circ(hd.x,hd.y,11,'#ffb64d','#17395c',3);}
      if(st.phase===0){
        txt('Table (cm)',360,30,18,'#17395c');txt('height, distance',352,52,18,'#46647f');
        for(i=0;i<5;i++){
          var y=64+i*46;
          panel(352,y,160,38,st.pl[i]?'#e3f5d8':'#fff8e6',st.pl[i]?'#5fa84f':'#e2b06a');
          txt(D[i][0]+' cm, '+D[i][1]+' cm',362,y+26,18,st.pl[i]?'#3f6a32':'#17395c');
        }
        if(st.drag>=0){
          circ(st.px,st.py,8,'#ffb64d','#17395c',2);
          var ro=st.px>380;txt(D[st.drag][0]+', '+D[st.drag][1],ro?st.px-14:st.px+14,st.py-10,18,'#17395c',ro?'right':'left');
        }
      }else{
        panel(352,28,160,230);
        txt('dots above: '+st.ab,362,62,18,'#17395c');
        txt('dots below: '+st.be,362,92,18,'#17395c');
        txt('avg gap: '+st.md.toFixed(1),362,122,18,'#17395c');
        txt('gradient: '+st.grad.toFixed(1),362,152,18,'#245f9a');
        txt(st.good?'Great line! ✔':'Keep adjusting',362,200,18,st.good?'#3f6a32':'#9a5a10');
      }
      txt('Plotted: '+st.placed+' / 5',432,318,18,'#46647f','center');
    });
  },
  reveal:'A {{graph}} turns numbers into a picture. It has two {{graph-axis|axes}}: one along the bottom and one up the side. Each has a {{scale}}, a label and a unit.\n\nTo {{plot}} a point, find the height along the bottom, then go up to the distance. Put a dot where they meet.\n\nYour dots made a {{pattern}}: a higher ramp gave a longer roll. The line through the middle is the {{line-of-best-fit|line of best fit}}. It does not have to touch every dot, but it should have about as many dots above it as below it.',
  story:{title:'The Mystery of the Dots',text:'One windy morning, Khala Zara spread a big sheet of squared paper on the roof and held it down with five mangoes.\n\n“Today we draw a {{graph}},” she said. “Every number needs a place to live.”\n\nShe drew a long line along the bottom and another up the side. “These are the {{graph-axis|axes}}, and each has a {{scale}}.”\n\nSami and Noor {{plot|plotted}} their ramp results, one dot at a time. Biscuit helped by sitting on the corner.\n\n“The dots are all over the place!” cried Sami.\n\n“Look again,” said Khala Zara. “They are not random. They climb, like steps up to the roof.”\n\nNoor laid a ruler through the middle of the dots. “A {{line-of-best-fit|line of best fit}}! The {{pattern}} is clear: the higher the ramp, the longer the roll.”\n\n“A pattern!” said Sami. “Just like the pattern on Mr Gurgle’s …”\n\nA gust of wind lifted the paper, and the mangoes rolled in all directions. Mr Gurgle chased one across the roof. Fortunately, Noor had already copied the dots into her notebook.'},
  inside:{title:'Drawing a good graph',text:'Follow the rules of a good graph.\n\n1. The thing you change goes along the bottom. The thing you measure goes up the side.<br>2. Choose a scale with equal steps: 0, 10, 20, 30. Not 0, 10, 15, 40. Use more than half of the grid.<br>3. Label each axis with the quantity and the unit.<br>4. Plot each point carefully.<br>5. Draw the line of best fit with a ruler. Do not join the dots one by one.\n\nThe steepness of the line is its {{gradient}}. Take two points on your line, say (0, 1) and (50, 101). Gradient = rise ÷ run = (101 − 1) ÷ (50 − 0) = 2. That means each 1 cm of extra height gives about 2 cm more rolling.\n\nIf a straight line also goes through (0, 0), the two quantities are directly proportional: double the height and you double the distance. What if the dots curve? Then draw a smooth curve instead.'},
  challenge:{text:'Plot all <b>5 points</b>. Then place the line of best fit until the readout says <b>Great line!</b>',
    hint:'Drag each pair to where its height (along the bottom) meets its distance (up the side). For the line, aim for a similar number of dots above and below.',
    check:function(api){var s=api.state;return s.placed>=5&&!!s.good;}},
  checks:[
    {q:'Which goes along the bottom axis of a graph: the thing you change, or the thing you measure?',opts:['The thing you measure','The thing you change','Neither one'],a:1,why:'The thing you change on purpose goes along the bottom.'},
    {q:'A line of best fit should …',opts:['join every dot with a zigzag','stay above all the dots','go through the middle of the dots'],a:2,why:'It should have about as many dots above it as below it.'},
    {q:'Which is a good scale for an axis?',opts:['0, 10, 20, 30, 40','0, 10, 15, 40','0, 5, 30, 31'],a:0,why:'A good scale goes up in equal steps.'}
  ],
  home:'Measure the height of a plant, or of someone in the family, once a week for four weeks. Make a table, then draw a graph with the weeks along the bottom. What pattern do you see?',
  dinner:'If a graph goes up in a straight line, what would you expect to happen next? What if it curved?'});

/* ===== S.3 discovery 2: The Odd Dot ===== */
PL.disc({id:'odd-one-out',room:'S.3',icon:'🧐',title:'The Odd Dot',minutes:9,
  words:['result','anomaly','reliable'],
  cover:['S.3.3'],
  spark:'Eight dots show how far a spring stretches when you hang coins on it. One dot looks odd! <b>Tap a dot</b>, then press <b>Repeat this reading</b> to measure it again. Which dot is the odd one? What happens when you repeat it?',
  sim:function(api){
    var st=api.state,GX=60,GY=270,PW=270,PH=238,R0=[1.6,2.9,4.7,6.1,9.6,8.8,10.6,11.9],OFF=[.1,-.1,.1,0,-.1];
    function gx(n){return GX+n*30;}
    function gy(v){return GY-v*17;}
    function kept(i){
      var r=st.rd[i];if(r.length<3)return r.map(function(){return true;});
      var s=r.slice().sort(function(a,b){return a-b;}),n=s.length,med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
      return r.map(function(x){return Math.abs(x-med)<=1;});
    }
    function val(i){var r=st.rd[i],k=kept(i),s=0,c=0;r.forEach(function(x,j){if(k[j]){s+=x;c++;}});return c?s/c:r[0];}
    function init(){st.rd=R0.map(function(x){return [x];});st.sel=-1;st.fixed=false;st.line=false;}
    init();
    api.button('🔁 Repeat this reading',function(){
      var i=st.sel;
      if(i<0){api.caption('First tap a dot on the graph.');return;}
      var r=st.rd[i];
      if(r.length>=6){api.caption('That is plenty of readings for this dot!');return;}
      var nv=Math.round((1.5*(i+1)+OFF[(r.length-1)%5])*10)/10;r.push(nv);
      var v=val(i);
      if(i===4&&r.length>=3){st.fixed=true;api.caption('The first reading, 9.6 cm, does not match the repeats. It was an anomaly: a slip. We leave it out of the average, and the dot moves back to the pattern: '+v.toFixed(1)+' cm.');}
      else if(Math.abs(nv-r[0])>1)api.caption('Reading '+r.length+' is '+nv.toFixed(1)+' cm, very different from the first one! Repeat again to decide which one to trust.');
      else api.caption('Reading '+r.length+': '+nv.toFixed(1)+' cm. '+(r.length>=3?'The readings agree, so this dot is reliable. Mean: '+v.toFixed(1)+' cm.':'It agrees with the first reading. Repeat once more to be sure.'));
    },'go');
    api.button('〰 Show pattern line',function(){st.line=!st.line;});
    api.button('↺ Start again',function(){init();api.caption('');});
    api.onPointer({
      down:function(x,y){
        var b=-1,bd=21,i;
        for(i=0;i<8;i++){var d=Math.hypot(x-gx(i+1),y-gy(val(i)));if(d<bd){bd=d;b=i;}}
        st.sel=b;
        if(b>=0)api.caption('Dot '+(b+1)+': '+(b+1)+(b?' coins':' coin')+'. Press “Repeat this reading” to measure it again.');
      },
      move:function(){},up:function(){}
    });
    api.onDraw(function(){
      skyBg();var i,v;
      ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(GX,GY-PH,PW,PH);
      for(v=0;v<=9;v++){line2(gx(v),GY-PH,gx(v),GY,'#dbe7f0',1);txt(String(v),gx(v),292,18,'#46647f','center');}
      for(v=0;v<=14;v+=2){line2(GX,gy(v),GX+PW,gy(v),'#dbe7f0',1);txt(String(v),GX-6,gy(v)+6,18,'#46647f','right');}
      line2(GX,GY-PH,GX,GY,'#17395c',3);line2(GX,GY,GX+PW,GY,'#17395c',3);
      txt('Coins hung on the spring',GX+PW/2,318,18,'#17395c','center');
      ctx.save();ctx.translate(16,GY-PH/2);ctx.rotate(-Math.PI/2);txt('Stretch (cm)',0,0,18,'#17395c','center');ctx.restore();
      if(st.line)line2(gx(0),gy(0),gx(8.6),gy(12.9),'#5fa84f',2,[6,5]);
      for(i=0;i<8;i++){
        var n=st.rd[i].length;
        circ(gx(i+1),gy(val(i)),8,st.sel===i?'#ffb64d':n>1?'#5fa84f':'#3f87c9','#17395c',2);
      }
      panel(352,8,160,262);
      if(st.sel<0){txt('Tap a dot to',362,40,18,'#17395c');txt('see readings.',362,66,18,'#17395c');}
      else{
        var r=st.rd[st.sel],k=kept(st.sel);
        txt((st.sel+1)+(st.sel?' coins':' coin'),362,34,18,'#17395c');
        r.forEach(function(x,j){txt(x.toFixed(1)+' cm'+(k[j]?'':'  ✗ odd'),362,64+j*28,18,k[j]?'#245f9a':'#9a2a20');});
        txt('mean: '+val(st.sel).toFixed(1)+' cm',362,64+r.length*28+10,18,'#9a6a10');
      }
    });
  },
  reveal:'Each measurement is a {{result}}. Most of your results followed the pattern, but one did not. A result that does not fit the pattern is an {{anomaly}}.\n\nWhen you {{repeat}} the measurement, you find out what happened. Here, the first reading was a slip. The new readings agreed with each other and with the pattern.\n\nResults are {{reliable}} when repeating the test gives nearly the same answer. We leave the anomaly out of the {{average}}, and we say why.',
  story:{title:'Sami and the Cheeky Coin',text:'Sami was hanging coins on Khala Zara’s old spring and measuring how far it stretched. One coin: 1.6 cm. Two coins: 2.9 cm. Three coins: 4.7 cm. Four: 6.1 cm. Five coins: 9.6 cm!\n\n“Ooh,” said Noor, looking at the graph. “Everyone else is walking in a line. This dot is jumping like a goat.”\n\nSami frowned. “Maybe the spring is cross with the number five.”\n\nKhala Zara smiled. “Maybe you misread it, my little detective. We call a result like that an {{anomaly}}. Do not hide it. Do not believe it either. {{repeat|Repeat}} it.”\n\nSami measured five coins again. 7.6 cm. Again. 7.4 cm.\n\n“Those two agree with each other and with the pattern,” said Noor. “So the new {{result|results}} are {{reliable}}.”\n\nSami crossed out 9.6 cm. Beside it he wrote: “Something odd happened here.”\n\nAt that moment, Mr Gurgle the pigeon coughed. He had been sitting on the five coins the first time. Now he became very interested in the sky.'},
  inside:{title:'What to do with an odd result',text:'Why do anomalies happen? Maybe you misread the scale, looked from the side (parallax), started the stopwatch late, or changed something by accident.\n\nWhat should you do?\n\n1. Look at the other results for a pattern.<br>2. Measure the odd one again.<br>3. If the repeats fit the pattern, the first reading was a slip. Leave it out of the average, and write down why.<br>4. Never rub it out in secret!\n\nExample: the readings are 9.6, 7.6 and 7.4 cm. With 9.6 included, the mean is (9.6 + 7.6 + 7.4) ÷ 3 = 8.2 cm, pulled too high. Without it, the mean is (7.6 + 7.4) ÷ 2 = 7.5 cm, which sits on the pattern.\n\nBut be careful. Sometimes an odd result is not a mistake. It can be a real discovery, so scientists always check before throwing it away.'},
  challenge:{text:'Find the <b>anomaly</b>, and repeat its reading until the dot moves back to the pattern.',
    hint:'Press “Show pattern line”. The dot far above the line is the odd one. Tap it, then press “Repeat this reading” twice.',
    check:function(api){return !!api.state.fixed;}},
  checks:[
    {q:'A result that does not fit the pattern of the others is called …',opts:['an anomaly','a prediction','a unit'],a:0,why:'An anomaly is an odd result that does not fit the pattern.'},
    {q:'What should you do FIRST when you spot an odd result?',opts:['Rub it out','Repeat the measurement','Change all the other results'],a:1,why:'Repeating shows whether the odd result was a slip or is real.'},
    {q:'Our results are reliable when …',opts:['we get a big number','one reading looks nice','repeating the test gives nearly the same answer'],a:2,why:'Reliable means we can trust it, because we get a similar answer each time.'}
  ],
  home:'Drop a ball onto a table from the same height five times. Hold a ruler beside the table to see how high it bounces each time. Write each height in a table. Is one bounce odd? Find the average of the others.',
  dinner:'If a friend tells you one surprising story, should you believe it straight away? How could you check?'});

/* ===== S.3 discovery 3: Weigh the Evidence ===== */
PL.disc({id:'weigh-the-evidence',room:'S.3',icon:'⚖️',title:'Weigh the Evidence',minutes:10,
  words:['evidence','opinion','claim','conclusion'],
  cover:['S.3.4','S.3.5'],
  spark:'A pigeon says that long strings swing faster. Does anyone have proof? <b>Drag each card</b> onto a pan of the balance: opinions on the left, evidence on the right. Watch how the balance tips. Which cards are heavy? Which are light as a feather?',
  sim:function(api){
    var st=api.state;
    var C=[
      {t:'I feel it is slower.',e:0,i:'💭'},
      {t:'3 timings: 14 s each.',e:1,i:'📏'},
      {t:'Graph shows a pattern.',e:1,i:'📊'},
      {t:'My friend says so!',e:0,i:'🗣️'},
      {t:'Everyone knows it!',e:0,i:'📢'},
      {t:'A fair test was done.',e:1,i:'🧪'}];
    var CONC=[
      'Conclusion A: “A longer string makes the swing take longer.” Our evidence cards (timings, a graph, a fair test) support this. ✔',
      'Conclusion B: “Heavy weights swing faster.” None of our cards tested weights, so this evidence does not support it.',
      'Conclusion C: “Pendulums are the best thing ever.” That is an opinion. A conclusion must answer the question using evidence.'];
    st.side=[0,0,0,0,0,0];st.ang=0;st.tg=0;st.drag=-1;st.px=0;st.py=0;st.hit=[];st.ok=false;st.seen=[0,0,0];st.nseen=0;st.ci=-1;
    function recalc(){
      var wl=0,wr=0,ok=true,i;
      for(i=0;i<6;i++){var w=C[i].e?1:.2,s=st.side[i];if(s===1)wl+=w;if(s===2)wr+=w;if(s!==(C[i].e?2:1))ok=false;}
      st.tg=clamp((wr-wl)*.12,-.35,.35);st.ok=ok;
    }
    function slot(i){return {x:12+(i%2)*254,y:224+Math.floor(i/2)*38,w:242,h:34};}
    function drop(i,x,y){
      var s=y<218?(x<260?1:2):0,c=C[i];
      st.side[i]=s;recalc();
      if(st.ok)api.caption('All sorted! The evidence side is heavy and the opinion side is light. Now press “Try a conclusion”.');
      else if(s===0)api.caption('Card put back in the tray.');
      else if(s===2&&c.e)api.caption('Heavy! Something was measured or checked. That is evidence.');
      else if(s===1&&!c.e)api.caption('Light as a feather: it is just what someone thinks. That is an opinion.');
      else if(s===2)api.caption('Hmm, that card hardly weighs anything. Nobody measured anything. Is it really evidence?');
      else api.caption('That card is heavy! Something was measured or checked. Does it belong with the opinions?');
    }
    api.button('📝 Try a conclusion',function(){
      st.ci=(st.ci+1)%3;if(!st.seen[st.ci]){st.seen[st.ci]=1;st.nseen++;}
      api.caption(CONC[st.ci]);
    },'go');
    api.button('↺ Start again',function(){st.side=[0,0,0,0,0,0];st.drag=-1;st.seen=[0,0,0];st.nseen=0;st.ci=-1;recalc();api.caption('');});
    api.onPointer({
      down:function(x,y){
        var i,h;
        for(i=0;i<st.hit.length;i++){h=st.hit[i];if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h){st.drag=h.i;st.px=x;st.py=y;st.side[h.i]=0;recalc();return;}}
        for(i=0;i<6;i++){var s=slot(i);if(st.side[i]===0&&x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h){st.drag=i;st.px=x;st.py=y;return;}}
      },
      move:function(x,y){if(st.drag>=0){st.px=x;st.py=y;}},
      up:function(x,y){if(st.drag>=0){var d=st.drag;st.drag=-1;drop(d,x,y);}}
    });
    api.onTick(function(dt){st.ang+=(st.tg-st.ang)*Math.min(1,dt*6);});
    function card(x,y,w,h,i,fill){
      panel(x,y,w,h,fill||'#fff8e6','#e2b06a');
      ctx.font='24px sans-serif';ctx.textAlign='left';ctx.fillText(C[i].i,x+6,y+26);
      ctx.fillStyle='#17395c';ctx.font='800 18px Quicksand, sans-serif';wrap(C[i].t,x+40,y+23,w-46,20);
    }
    function pan(cx,cy,label,side){
      var k=0,i;
      rr2(cx-62,cy-6,124,22,8);ctx.fillStyle='#d9e9f5';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      txt(label,cx,cy+38,18,'#17395c','center');
      for(i=0;i<6;i++)if(st.side[i]===side){
        var tx=cx-60+(k%3)*40,ty=cy-38-Math.floor(k/3)*34;
        panel(tx,ty,32,32,'#fff8e6','#e2b06a');ctx.font='22px sans-serif';ctx.textAlign='center';ctx.fillText(C[i].i,tx+16,ty+24);ctx.textAlign='left';
        st.hit.push({i:i,x:tx,y:ty,w:32,h:32});k++;
      }
    }
    api.onDraw(function(){
      skyBg();var i,a=st.ang,PX=260,PY=96,HL=140,cs=Math.cos(a)*HL,sn=Math.sin(a)*HL;
      st.hit=[];
      txt('Drag each card onto a pan',260,26,18,'#17395c','center');
      ctx.fillStyle='#8a5a2b';ctx.fillRect(PX-3,PY,6,108);ctx.fillRect(PX-26,202,52,10);
      line2(PX-cs,PY-sn,PX+cs,PY+sn,'#8a5a2b',8);circ(PX,PY,8,'#17395c');
      var lx=PX-cs,ly=PY-sn,rx=PX+cs,ry=PY+sn;
      line2(lx,ly,lx-44,ly+26-6,'#17395c',2);line2(lx,ly,lx+44,ly+26-6,'#17395c',2);
      line2(rx,ry,rx-44,ry+26-6,'#17395c',2);line2(rx,ry,rx+44,ry+26-6,'#17395c',2);
      pan(lx,ly+26,'Opinion',1);pan(rx,ry+26,'Evidence',2);
      for(i=0;i<6;i++){
        var s=slot(i);
        if(st.side[i]===0&&st.drag!==i)card(s.x,s.y,s.w,s.h,i);
        else{ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.setLineDash([6,5]);rr2(s.x,s.y,s.w,s.h,10);ctx.stroke();ctx.setLineDash([]);}
      }
      if(st.drag>=0)card(st.px-121,st.py-17,242,34,st.drag,'#fffdf6');
    });
  },
  reveal:'The heavy cards were {{evidence}}: facts we can check, like timings, graphs and fair tests. The light cards were an {{opinion}}: what someone thinks or feels.\n\nWhen someone says “Long strings swing faster!”, that is a {{claim}}. We do not just believe a claim. We ask: where is the evidence?\n\nAfter we test fairly, we write a {{conclusion}}. A conclusion answers our question, and it only says what the evidence shows.',
  story:{title:'The Trial of Mr Gurgle',text:'“Everybody knows,” announced Mr Gurgle from the beam, “that long strings swing FASTER. I have been a pigeon for nine years.”\n\nNoor sniffed. “That is a {{claim}}, not an answer.”\n\nKhala Zara set up the Wobble-o-Matic, a balance with two pans and a very squeaky hinge. “In this court,” she said, “we weigh {{evidence}} against {{opinion|opinions}}.”\n\nMr Gurgle’s card said, “Everyone knows it!” Sami put it on the balance. It floated up like a feather.\n\nThen Noor placed her card: “3 timings: 14 s each.” The pan went down with a thump.\n\n“Three timings, a graph and a fair test,” said Sami. “All heavy.”\n\n“The {{conclusion}} is clear,” said Khala Zara. “A longer string makes the swing slower. The evidence says so.”\n\nMr Gurgle shuffled his feathers. “I would like to appeal.”\n\n“On what evidence?” asked Noor.\n\nMr Gurgle thought for a very long time. Then he flew away to find some.'},
  inside:{title:'How to write a conclusion',text:'A good conclusion has four parts.\n\n1. It answers the question you asked.<br>2. It says what the pattern in your results is.<br>3. It uses numbers from your evidence: “Ten swings took 10 s at 25 cm and 20 s at 100 cm.”<br>4. It does not claim more than the evidence shows.\n\nExample: “A longer string makes the swing take longer.” That is supported by timings, a graph and a fair test. But “Heavy weights make the swing faster” is not supported if your cards never tested weights.\n\nStrong evidence is measured, repeated, and from a fair test. Opinions are not useless. “I feel it is slower” can start a good question. Then we test it, and the evidence decides.'},
  challenge:{text:'Sort all <b>6 cards</b> so the opinions are in the left pan and the evidence is in the right pan. Then press <b>Try a conclusion</b> three times, and read each one.',
    hint:'Evidence has numbers, graphs or fair tests. Opinion cards say what someone feels, or what everyone says.',
    check:function(api){var s=api.state;return !!s.ok&&s.nseen>=3;}},
  checks:[
    {q:'Which of these is evidence?',opts:['“I just know it is true.”','“We timed it three times and got 14 s each time.”','“Everyone says so.”'],a:1,why:'It was measured and repeated, so other people can check it.'},
    {q:'A conclusion should …',opts:['say only what the evidence shows','be as exciting as possible','repeat the prediction, even if the results disagree'],a:0,why:'A conclusion must follow from the evidence.'},
    {q:'Your friend says “Heavier balls always roll further”, but has done no test. This is a …',opts:['unit','conclusion','claim'],a:2,why:'It is a claim. We need evidence before we believe it.'}
  ],
  home:'Pick a claim, like “Paper planes with longer wings fly further”. Plan a fair test, run it three times, and write a conclusion that uses your numbers.',
  dinner:'When you hear something on TV or on a phone, how can you tell if it is evidence or just an opinion?'});

})();
