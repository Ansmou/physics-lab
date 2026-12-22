/* Physics Lab: World 7 "Scientist Skills", chapter 6 of 6, "Claims and Evidence" (claim, evidence, conclusion, hypothesis, fair re-test, honest results).
   The finale of the serial "The Case of the Too-Good Results" (the serial name is already in the engine, so no `serial` field). World 7 "Scientist Skills", room S.3.
   Story first, then the toy, then the words. It continues from the last beats of chapter 5 (Zara: "Those results are too good. Real measurements wobble."
   Sami: "Did Gurgle cheat?") and SOLVES the case. Gurgle did not cheat on purpose: his test was unfair. No `to` field in `next`: this is the end of the game for now. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'evidence',w:'evidence',say:'EV-ih-denss',room:'S.3',mean:'The measurements and observations that show whether a claim is true or not. Good evidence comes from a fair test, with careful measuring and several tries.',ex:'Gurgle’s claim needed evidence, so Zara grew pots of beans to get some.',root:'From the Latin “evidens”, which means “clear to see”. Evidence is what makes the truth clear.',ur:'ثبوت (دعوے کو پرکھنے والی ناپ تول)',formal:'Evidence is the data and observations collected from measurements and experiments, which are used to support or disprove a claim or a hypothesis. Evidence is stronger when it comes from a fair test, when the measurements are repeated and when they are made carefully.'});
PL.word({id:'conclusion',w:'conclusion',say:'kun-KLOO-zhun',room:'S.3',mean:'A sentence that says what the evidence shows, and how sure we are. A conclusion must match the evidence and must not claim more than the measurements show.',ex:'Our conclusion: in this test, Gold Seed made no difference to the height of the beans.',root:'From the Latin “concludere”, which means “to close”. A conclusion closes an investigation.',ur:'نتیجہ (ثبوت سے نکلنے والی بات)',formal:'A conclusion is a statement, based on the evidence, that says what an investigation has shown. It should say whether the evidence supports the hypothesis, say how confident we can be, and not claim more than the data show.'});
PL.word({id:'hypothesis',w:'hypothesis',say:'hy-POTH-uh-sis',room:'S.3',mean:'An idea that you can test with an experiment. It says what you think will happen, so that you can check it.',ex:'Noor’s hypothesis: beans in the sun grow taller than beans in a dim corner.',root:'From two Greek words that mean “a foundation underneath”. A hypothesis is the idea that an investigation is built on.',ur:'مفروضہ (آزمائش کے قابل خیال)',formal:'A hypothesis is a testable idea that explains something or predicts what will happen. A good hypothesis can be tested by an experiment, and the evidence may support it or not. A hypothesis is not a fact until it has been tested and has held up again and again.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ce-evidence',name:'Claims and evidence: was the test fair?',world:'sci',room:'S.3',
  sum:'A claim is something somebody says is true. To believe it we need evidence: careful measurements from a fair test, on several pots. One lucky result is not enough, and neither is “I am sure”. In the toy, Gurgle’s set-up gave Gold Seed a mean of 10 cm and plain beans 4 cm. But the Gold pots were in the sun and the plain pots in a dim corner, so the test was unfair. With the same light and 3 pots each, both kinds had a mean of 9 cm. With ONE pot each, the same fair test gave 11 cm and 8 cm, which is just a fluke (a lucky accident). More pots help against flukes, but they cannot fix an unfair test. Each GROW plants fresh seeds, so the toy has a small wobble from batch to batch. Gold in the sun gave 10 cm in Gurgle’s set-up and 9 cm in the fair one. The same set-up always gives the same answer. A wrong result usually comes from an honest mistake, not from cheating.',
  dinner:'A friend says: “This new cereal makes me run faster!” What would you ask before you believe it? (How many times did you try? Did anything else change, like the track or your sleep? What are the measurements?)',
  home:'Test a claim: “Sugar dissolves faster in warm water than in cold water.” With a grown-up, fill two identical cups, one with cold tap water and one with warm tap water (never hot). Add one level teaspoon of sugar to each and stir the same way. Time how long until no sugar shows. Do it three times each. Was the evidence strong?'});
NEXT.concept({id:'ce-conclusion',name:'Conclusions, hypotheses and honest results',world:'sci',room:'S.3',
  sum:'A hypothesis is an idea you can test, like “Sunlight makes beans grow taller”. After the test, a conclusion says what the evidence shows and how sure we are. It must match the evidence and must not claim more. In the toy, the same Gold Seed grew 9 cm in the sun and 4 cm in a dim corner. That supports the hypothesis for those beans. Plants use light to make their food, so less light means slower growth. Real beans in very dim light can stretch up long, thin and pale, but they are weak. The toy simply shows them growing less. Two things that rise together do not always cause each other: ice cream sales and sunburn both rise on hot sunny days. A result that goes against your idea is not a failure and is never hidden. Honest scientists show every result.',
  dinner:'On days when more ice creams are sold, more children get sunburnt. Does ice cream cause sunburn? What could be the real reason for both? (Hot, sunny days: the sun makes people buy ice cream AND get burnt.)',
  home:'Look for two things that rise and fall together at home, like how often the fan is on and how hot the day is. Ask: does one cause the other, or does a third thing (the weather) cause both? Then pick one idea and test it with a fair test.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ce-one-enough',c:'ce-evidence',
  kid:'Lots of people think one good result is enough proof. But one result can be a fluke, which means a lucky accident. Real scientists try again, several times. In the toy, ONE fair pot each gave 11 cm and 8 cm. With three pots each, both kinds had a mean of 9 cm.',
  parent:'Your child may think a single measurement or a single try is enough to prove an idea.',
  talk:'Ask: “If you flip a coin once and it lands on heads, is it a coin that only lands on heads? How many flips would you want to see?”'});
NEXT.misc({id:'ce-said-so',c:'ce-evidence',
  kid:'Lots of people think a claim is true if somebody important, or somebody very sure, says it. But being sure is not the same as having evidence. Even Mr Gurgle, who was very sure, needed measurements from a fair test to back up his claim.',
  parent:'Your child may think a claim is true because an adult, a famous person or lots of people say it, instead of because of evidence.',
  talk:'Ask: “Your friend shouts that his team is the best. What could he show you to prove it? Would you believe his shouting or the match scores?”'});
NEXT.misc({id:'ce-looks-good',c:'ce-evidence',
  kid:'Lots of people think a big difference proves the claim. But a result is only as good as the test behind it. Gurgle’s 10 cm against 4 cm looked wonderful, yet the light was not the same. A big gap from an unfair test tells us very little.',
  parent:'Your child may think a big or exciting result proves a claim, whether or not the test was fair.',
  talk:'Ask: “If I race you but you start far behind me, and I win by a mile, does that show I am the faster runner? What was unfair?”'});
NEXT.misc({id:'ce-more-fixes',c:'ce-evidence',
  kid:'Lots of people think more pots fix everything. More pots help against flukes. But if the light is different, five pots in the sun and five in a dim corner are still an unfair test. In the toy, five pots each in different light still got the UNFAIR TEST stamp.',
  parent:'Your child may think a bigger sample cures an unfair test. A bigger sample helps with chance, but it cannot remove a built-in difference between the groups.',
  talk:'Ask: “If I race you with a big head start, does racing you ten times make it fair? What would make it fair?”'});
NEXT.misc({id:'ce-cheat',c:'ce-conclusion',
  kid:'Lots of people think that if a result is wrong, or different, somebody must have cheated. But most bad results come from honest mistakes, like an unfair test or a bent ruler. Gurgle did not cheat. He gave the Gold pots the best spot because he thought they deserved it. A cheat hides or changes results on purpose.',
  parent:'Your child may think that wrong or different results always mean somebody was dishonest, instead of an honest mistake or a different test.',
  talk:'Ask: “Have you ever got a sum wrong? Did you cheat, or did you make a mistake? How could you check?”'});
NEXT.misc({id:'ce-hide-bad',c:'ce-conclusion',
  kid:'Lots of people think a result that goes against your idea should be hidden. But honest scientists show every result, even a surprise. A result that goes against your idea is useful: it tells you something true. If a result looks odd, you check it and say so openly, but you never just hide it.',
  parent:'Your child may think results that do not fit the idea should be left out or hidden.',
  talk:'Ask: “If your football team lost, would you hide the score? Why is a poster that only shows the good results not honest?”'});
NEXT.misc({id:'ce-cause',c:'ce-conclusion',
  kid:'Lots of people think that if two things go up together, one must cause the other. But more ice creams and more sunburn both go up on hot sunny days: the sun causes both. A third thing can be the real cause. In the bean pots, Gold Seed went with tall beans, but the sunshine was the real cause.',
  parent:'Your child may think that two things that rise and fall together must be linked as cause and effect.',
  talk:'Ask: “On rainy days more people carry umbrellas AND more puddles appear. Do umbrellas cause puddles? What causes both?”'});
NEXT.misc({id:'ce-overclaim',c:'ce-conclusion',
  kid:'Lots of people think a conclusion can say more than the test showed. But we only tested beans, in 3 pots, for 10 days. So we can say Gold Seed made no difference to those beans in this test. We cannot say it never works on any plant anywhere, until more tests are done.',
  parent:'Your child may think one small test can prove something for every case, instead of only for what was tested.',
  talk:'Ask: “You tasted one mango from a box and it was sour. Can you say every mango in the world is sour? What can you say?”'});
NEXT.misc({id:'ce-hyp-fact',c:'ce-conclusion',
  kid:'Lots of people think a hypothesis is a fact. But a hypothesis is an idea you can test. After the test, the evidence may support it or not. “Sunlight makes beans grow taller” was only a hypothesis until the pots gave evidence for it.',
  parent:'Your child may think a hypothesis is something already known to be true, instead of an idea waiting to be tested.',
  talk:'Ask: “Is “it will rain tomorrow” a fact or an idea we can check? What would you look at to find out?”'});
NEXT.misc({id:'ce-fail',c:'ce-conclusion',
  kid:'Lots of people think an experiment has “failed” if the result is not what they hoped. But the Gold Seed test did not fail. It gave a true answer: Gold Seed made no difference. Finding out that an idea is wrong is real science, and a real discovery.',
  parent:'Your child may think an experiment is a failure when it does not support the idea they hoped for.',
  talk:'Ask: “If you hoped a path was a shortcut, but it turned out to be longer, did you waste your time? What did you learn?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy: Gurgle's bean lab. Two shelves, GOLD SEED (left) and PLAIN (right), with 1 to 5 pots each (default 3). Each shelf is in the SUN or in a DIM corner
   (the story says "dim" everywhere and the toy label says DIM too). The default is Gurgle's own set-up: Gold in the sun, plain in the dim corner. GROW 10 DAYS plays ten days in 5 seconds.
   In the toy the Gold Seed does nothing: the height depends on the light only (about 9 cm in the sun, 4 cm in the dim corner), plus a little wobble from pot to pot.
   Each GROW plants fresh seeds, so there is a little wobble between batches (Gold in the sun: 10 cm in Gurgle's set-up, 9 cm in the fair re-test), but the SAME set-up always gives the SAME numbers (to keep the sums easy).
   Real beans in very dim light can stretch up long and thin and pale (weak); the toy simply shows less growth, and the why entry says so.
   Pot heights in cm (the first n pots are used), Gold group g and plain group p, by set-up (Gold light, plain light):
     SD (Gurgle's set-up)  g 11, 9, 10, 10, 10   p 3, 4, 5, 4, 4      3 pots: means 10 and 4 (1 pot: 11 and 3)
     SS (the fair re-test) g 11, 8, 8, 9, 9      p 8, 9, 10, 9, 9     3 pots: means 9 and 9  (1 pot: 11 and 8, a fluke; 2 pots: 9.5 and 8.5)
     DS                    g 5, 3, 4, 4, 4       p 8, 9, 10, 9, 9     3 pots: means 4 and 9 (the PLAIN pots win)
     DD                    g 5, 3, 4, 4, 4       p 3, 4, 5, 4, 4      3 pots: means 4 and 4
   With 3, 4 or 5 pots the means are always: SD 10 and 4, SS 9 and 9, DS 4 and 9, DD 4 and 4.
   The claim card says "Gold Seed = twice as tall" and is stamped: UNFAIR TEST (the light differs: SD or DS), TOO FEW POTS (same light, 1 or 2 pots),
   NOT SUPPORTED (same light, 3 or more pots, Gold mean under twice the plain mean: SS or DD) or SUPPORTED (never happens with this data).
   Pot count 3 is "enough" because the earlier chapter taught at least 3 repeats.
   TOY SIMPLIFICATIONS (said in the story): ten days pass in five seconds; the toy always gives the same answer for the same set-up; the dim corner simply gives shorter beans.
   api.ran() fires once the child has seen an UNFAIR grow and a FAIR grow with at least 3 pots each (the two grows that make the point). */
function dF(x){return String(Math.round(x*10)/10);}

/* tiny pictures for the prediction buttons: Gold Seed pot on the left, plain pot on the right, two heights */
function potIcon(kind,label,col){
  var H={gold:[50,25],same:[38,38],plain:[25,50]}[kind],s='<svg viewBox="0 0 100 100" aria-hidden="true">',i,cx,h,top;
  s+='<rect x="4" y="6" width="92" height="70" rx="9" fill="#fff3b8" stroke="#e0b84a" stroke-width="3"/><circle cx="84" cy="18" r="6" fill="#ffd23a"/>';
  for(i=0;i<2;i++){
    cx=i?72:28;h=H[i];top=60-h;
    s+='<path d="M'+cx+' 60 V'+top+'" stroke="#3f9a45" stroke-width="5" stroke-linecap="round"/><ellipse cx="'+(cx-7)+'" cy="'+(top+4)+'" rx="8" ry="3.6" fill="#3f9a45" transform="rotate(-28 '+(cx-7)+' '+(top+4)+')"/><ellipse cx="'+(cx+7)+'" cy="'+(top+4)+'" rx="8" ry="3.6" fill="#3f9a45" transform="rotate(28 '+(cx+7)+' '+(top+4)+')"/>';
    s+='<path d="M'+(cx-14)+' 60 H'+(cx+14)+' L'+(cx+10)+' 74 H'+(cx-10)+'Z" fill="#c98a4f"/><rect x="'+(cx-17)+'" y="57" width="34" height="6" rx="3" fill="#a8683a"/>';
    if(!i)s+='<circle cx="'+cx+'" cy="68" r="3.4" fill="#ffd23a" stroke="#c98a22" stroke-width="1.2"/>';
  }
  s+='<rect x="12" y="78" width="76" height="18" rx="9" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'sci-evidence',title:'Claims and Evidence',world:'sci',guest:'amna',room:'S.3',
  concepts:['ce-evidence','ce-conclusion'],
  words:['evidence','conclusion','hypothesis'],

  /* 1. the story hook: starts from "Those results are too good" and "Did Gurgle cheat?". A problem, not a lecture. */
  hook:[
    {who:'narrator',say:'Mr Gurgle puffed up like a feathery pillow. “Hroo!” (Translation: “CHEAT? Me? I am the most honest pigeon on this roof. Ask me anything. Except where the crumbs went.”)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Nobody says you cheated, Gurgle. A cheat changes results on purpose. But your line was too perfect, so I want to know HOW you got your numbers. Detective question one: which beans did you measure?'},
    {who:'narrator',say:'Mr Gurgle pointed his beak at the tallest bean in each pot. “Hroo.” (Translation: “These. The best ones. Why waste a ruler on the small ones?”)'},
    {who:'narrator',say:'“And how many times did you measure each day?” asked Zara. “Hroo.” (“Once. I am very quick.”) Sami held up Gurgle’s ruler. It was bent like a banana. “Mrrow,” said Biscuit. (Translation: “I sat on it. It was warm.”)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Hm. Only the tallest beans, measured once, with a bent ruler. Now question three, the big one. Where did the pots sit?'},
    {who:'narrator',say:'Mr Gurgle looked at his feet. “Hroo.” (Translation: “The Gold Seed beans are special, so they got the sunny spot. The plain ones got the dim corner behind the water tank. It seemed polite.”)'},
    {who:'noor',face:'smug',say:'So Gurgle’s <b>claim</b>, the thing he says is true, is that Gold Seed makes beans grow twice as tall. But the Gold pots had sunshine and the plain pots did not. Is it the seed, or the sun?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Let us find out fairly: the same sunshine for every pot, three pots of each kind, ten days of growing. Will Gold Seed still grow twice as tall? Make your guess!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara re-tests Gurgle’s claim fairly. She grows <b>3 pots</b> of Gold Seed and <b>3 pots</b> of plain beans, both in the same sunny spot. After 10 days, what will she find?',
    c:'ce-evidence',truth:'same',
    opts:[
      {k:'gold',label:'Gold Seed pots still about twice as tall',icon:potIcon('gold','Gold 2×','#a02a1c'),m:'ce-looks-good'},
      {k:'same',label:'Both kinds about the same height',icon:potIcon('same','the same','#2e6b2e')},
      {k:'plain',label:'The plain pots taller than the Gold ones',icon:potIcon('plain','plain more','#7a4a12')}
    ]
  },
  toyTip:'Press GROW for Gurgle’s set-up. Then move the plain pots into the sun and GROW again. Try other numbers of pots and other lights, and try Show the idea.',

  /* 3. the toy: Gurgle's bean lab. See the numbers above. Default = Gurgle's own set-up (Gold in the sun, plain in the dim corner, 3 pots each).
     The claim card shows the claim, the evidence, a fairness check (same light? at least 3 pots?) and a stamp after each grow.
     "Show the idea" adds a cm ruler, the mean line of each shelf and the "twice as tall" target line that the Gold pots would have to reach.
     Changing any control puts the plants back to seedlings, so the screen never shows stale results. */
  toy:function(api){
    var st=api.state;
    var PX=[6,266],PW=248,PY=40,PH=164,BASE=176,SC=5.6,RUN=5,DAYS=10;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',BROWN='#7a4a12',GREEN='#2e8a4f',RED='#c0392b',ORANGE='#c46a12',PURPLE='#6b3fa0',MUTE='#46647f',PINK='#d6338f';
    var DATA={
      SD:{g:[11,9,10,10,10],p:[3,4,5,4,4]},
      SS:{g:[11,8,8,9,9],p:[8,9,10,9,9]},
      DS:{g:[5,3,4,4,4],p:[8,9,10,9,9]},
      DD:{g:[5,3,4,4,4],p:[3,4,5,4,4]}
    };
    var STAMP={unfair:['UNFAIR TEST',RED,22],few:['TOO FEW POTS',ORANGE,20],no:['NOT SUPPORTED',PURPLE,18],yes:['SUPPORTED',GREEN,22]};
    var gBtn,pBtn,goBtn;
    ART.charSprite('gurgle','happy','');
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.n=3;st.gl='sun';st.pl='dim';st.show=false;st.runs=0;st.sigs={};st.sawFair3=false;st.sawUnfair=false;st.clock=0;
    function reset(){st.ph='idle';st.t=0;st.day=0;st.stampT=0;st.cel=0;}
    reset();
    api.cleanup=function(){reset();};

    function key(){return (st.gl==='sun'?'S':'D')+(st.pl==='sun'?'S':'D');}
    function vals(){var d=DATA[key()];return {g:d.g.slice(0,st.n),p:d.p.slice(0,st.n)};}
    function mean(a){var s=0,i;for(i=0;i<a.length;i++)s+=a[i];return s/a.length;}
    function fair(){return st.gl===st.pl;}
    function verdict(){var v=vals();if(!fair())return 'unfair';if(st.n<3)return 'few';return mean(v.g)>=2*mean(v.p)?'yes':'no';}
    function growth(){var x=clamp(st.day/DAYS,0,1);return 1-(1-x)*(1-x);}

    /* what Zara says when a grow is over, always with the exact numbers the toy showed */
    function sayText(v){
      var d=vals(),G=dF(mean(d.g)),P=dF(mean(d.p)),pots=st.n===1?'1 pot':st.n+' pots',m;
      if(v==='unfair'){
        m='Gold <b>'+G+' cm</b>, plain <b>'+P+' cm</b>. ';
        m+=st.gl==='sun'?'Wow! But the Gold pots had the sun and the plain pots had only the dim corner. UNFAIR TEST. Put the plain pots in the sun too, then grow again.':'This time the plain pots had the sun. It is still an UNFAIR TEST. Give both kinds the same light.';
      }else if(v==='few'){
        m='The same light, but only '+pots+' each: Gold <b>'+G+' cm</b>, plain <b>'+P+' cm</b>. One or two pots can be a fluke (a lucky accident). Try 3 or more.';
      }else if(v==='yes'){
        m='The same light, '+pots+' each: Gold <b>'+G+' cm</b>, plain <b>'+P+' cm</b>. In a fair test, Gold Seed grew twice as tall: SUPPORTED!';
      }else{
        m=st.gl==='sun'?'The same sunlight, '+pots+' each: Gold <b>'+G+' cm</b>, plain <b>'+P+' cm</b>. Gold Seed did NOT grow beans twice as tall. The evidence does not agree with the claim: NOT SUPPORTED.':'Both in the dim corner, '+pots+' each: Gold <b>'+G+' cm</b>, plain <b>'+P+' cm</b>. Equal again, but short beans. The light seems to matter, not the seed.';
      }
      return m;
    }
    function go(){
      reset();st.ph='grow';SFX.swish();
      if(goBtn)goBtn.innerHTML='🌱 GROW AGAIN';
    }
    function finish(){
      var v=verdict(),d=vals();
      st.ph='done';st.day=DAYS;st.stampT=0;st.runs++;st.sigs[key()]=1;
      if(fair()){if(st.n>=3)st.sawFair3=true;}else st.sawUnfair=true;
      if(v==='unfair')SFX.coo();else if(v==='few')SFX.almost();else{SFX.ding();st.cel=1.6;}
      api.say(sayText(v),'zara');
      if(st.sawFair3&&Object.keys(st.sigs).length>=2)api.ran({key:key(),n:st.n,fair:fair(),verdict:v,gm:mean(d.g),pm:mean(d.p),runs:st.runs});
    }
    function changed(){reset();SFX.pop();if(goBtn)goBtn.innerHTML='🌱 GROW 10 DAYS';}

    /* The two light controls are buttons that flip between SUN and DIM (the label always shows the state).
       They are created in the order stepper, Plain, GROW, Gold, idea, and CSS `order` puts them on screen as stepper, Gold, Plain, GROW, idea. */
    function lightLook(b,who,l){if(!b)return;b.innerHTML=(l==='sun'?'☀️ ':'🌥️ ')+who+' pots: '+(l==='sun'?'SUN':'DIM');b.style.background=l==='sun'?'#fff0b3':'#d3d7f3';}
    var stp=api.stepper('Pots in each group',1,5,3,function(v){st.n=v;changed();});
    pBtn=api.button('',function(){st.pl=st.pl==='sun'?'dim':'sun';lightLook(pBtn,'Plain',st.pl);changed();},'sm');
    goBtn=api.button('🌱 GROW 10 DAYS',go,'go big');
    gBtn=api.button('',function(){st.gl=st.gl==='sun'?'dim':'sun';lightLook(gBtn,'Gold',st.gl);changed();},'sm');
    var idBtn=api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    lightLook(gBtn,'Gold',st.gl);lightLook(pBtn,'Plain',st.pl);
    stp.style.order=0;gBtn.style.order=1;pBtn.style.order=2;goBtn.style.order=3;idBtn.style.order=4;

    api.onTick(function(dt){
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.ph==='done')st.stampT+=dt;
      if(st.ph==='grow'){
        st.t+=dt;
        st.day=Math.min(DAYS,st.t/RUN*DAYS);
        if(st.t>=RUN)finish();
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
    function tick(x,y,col){ctx.strokeStyle=col;ctx.lineWidth=3.4;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x-6,y-1);ctx.lineTo(x-2,y+4);ctx.lineTo(x+6,y-7);ctx.stroke();}
    function cross(x,y,col){ctx.strokeStyle=col;ctx.lineWidth=3.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-5,y-6);ctx.lineTo(x+5,y+4);ctx.moveTo(x+5,y-6);ctx.lineTo(x-5,y+4);ctx.stroke();}
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,340);
      g.addColorStop(0,'#fbeacb');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
    }
    function pot(cx,gold){
      ctx.fillStyle='#c98a4f';ctx.beginPath();ctx.moveTo(cx-16,BASE);ctx.lineTo(cx+16,BASE);ctx.lineTo(cx+12,BASE+20);ctx.lineTo(cx-12,BASE+20);ctx.closePath();ctx.fill();
      ctx.fillStyle='#a8683a';rr2(cx-19,BASE-4,38,7,3);ctx.fill();
      if(gold)circ(cx,BASE+12,5,'#ffd23a','#c98a22',1.5);
    }
    function plant(cx,h,sun){
      var top=BASE-h*SC,col=sun?'#3f9a45':'#8fae66',ls=clamp(h*SC/22,.4,1);
      ctx.lineCap='round';
      line2(cx,BASE,cx,top,col,4);
      ctx.save();ctx.translate(cx,top+3);ctx.fillStyle=col;
      ctx.beginPath();ctx.ellipse(-7*ls,0,8*ls,3.6*ls,-.5,0,7);ctx.fill();
      ctx.beginPath();ctx.ellipse(7*ls,0,8*ls,3.6*ls,.5,0,7);ctx.fill();
      ctx.restore();
      circ(cx,top-1,3.2,sun?'#6bd06a':'#b9cf8c');
    }
    function drawPanel(side){
      var px=PX[side],light=side?st.pl:st.gl,sun=light==='sun',arr=side?vals().p:vals().g,n=st.n,x0=px+34,sw=(PW-34-10)/n,g,i,k,r,cx,h,top,y,nm,m,fg;
      rr2(px,PY,PW,PH,12);
      g=ctx.createLinearGradient(0,PY,0,PY+PH);
      if(sun){g.addColorStop(0,'#fff3b8');g.addColorStop(1,'#ffdf84');}else{g.addColorStop(0,'#2c3260');g.addColorStop(1,'#1d2149');}
      ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=sun?'#e0b84a':'#6a74d6';ctx.lineWidth=2.5;ctx.stroke();
      fg=sun?INK:'#fff6dc';
      txt(side?'PLAIN':'GOLD SEED',px+12,PY+25,18,fg,'left');
      /* the light: a turning sun, or a faint sun hidden behind a cloud (the dim corner) */
      if(sun){
        for(k=0;k<8;k++){r=k*.785+st.clock*.4;line2(px+PW-24+Math.cos(r)*14,PY+22+Math.sin(r)*14,px+PW-24+Math.cos(r)*20,PY+22+Math.sin(r)*20,'#ffb02e',3);}
        circ(px+PW-24,PY+22,11,'#ffd23a','#ff9a3c',2.5);
        txt('SUN',px+PW-50,PY+28,17,'#a86a00','right');
      }else{
        circ(px+PW-26,PY+19,10,'#8f96d6');
        circ(px+PW-32,PY+28,8,'#4f5894');circ(px+PW-21,PY+26,10,'#4f5894');circ(px+PW-12,PY+30,7,'#4f5894');
        rr2(px+PW-40,PY+29,34,9,4);ctx.fillStyle='#4f5894';ctx.fill();
        txt('DIM',px+PW-48,PY+28,17,'#c9cdf5','right');
      }
      /* the shelf, the pots and the plants */
      rr2(px+8,BASE+20,PW-16,6,3);ctx.fillStyle=sun?'#a8683a':'#6b4a2a';ctx.fill();
      for(i=0;i<n;i++){
        cx=x0+(i+.5)*sw;
        h=1+(arr[i]-1)*growth();
        plant(cx,h,sun);
        pot(cx,side===0);
      }
      if(st.ph==='done'){
        for(i=0;i<n;i++){
          cx=x0+(i+.5)*sw;top=BASE-arr[i]*SC;
          txt(dF(arr[i]),cx,top-10,17,fg,'center');
        }
      }
      /* the idea: a cm ruler, the mean line, and the "twice as tall" target for the Gold pots */
      if(st.show){
        line2(px+32,BASE,px+32,BASE-12*SC,fg,2);
        for(k=0;k<=12;k++){
          y=BASE-k*SC;line2(px+32-(k%5===0?7:3),y,px+32,y,fg,2);
          if(k===5||k===10)txt(String(k),px+23,y+6,17,fg,'right');
        }
        if(st.ph==='done'){
          m=mean(arr);y=BASE-m*SC;
          line2(px+36,y,px+PW-8,y,RED,2.6,[7,5]);
          if(side===0){
            y=BASE-2*mean(vals().p)*SC;
            line2(px+36,y,px+PW-8,y,PINK,2.6,[2,5]);
          }
        }
      }
    }
    function drawCard(){
      var v=verdict(),d=vals(),gm=mean(d.g),pm=mean(d.p),done=st.ph==='done',S,s,a;
      panel(6,242,508,94,CREAM,'#cfae86');
      txt('Claim: Gold Seed = twice as tall',16,266,18,INK,'left');
      if(!done)txt(st.ph==='grow'?'Growing... collecting evidence':'Press GROW to collect evidence',16,294,17,MUTE,'left');
      else if(st.show){a='Twice plain: '+dF(2*pm)+' cm';txt(a,16,294,17,PINK,'left');txt('Gold: '+dF(gm)+' cm',16+ctx.measureText(a).width+14,294,17,RED,'left');}
      else txt('Gold '+dF(gm)+' cm, plain '+dF(pm)+' cm',16,294,17,INK,'left');
      /* the fairness check */
      if(fair()){tick(22,319,GREEN);txt('Light: same',34,324,17,GREEN,'left');}
      else{cross(22,319,RED);txt('Light: DIFFERENT',34,324,17,RED,'left');}
      if(st.n>=3){tick(212,319,GREEN);txt('Pots: '+st.n+' each',224,324,17,GREEN,'left');}
      else{cross(212,319,ORANGE);txt('Pots: '+st.n+' (few)',224,324,17,ORANGE,'left');}
      /* the stamp */
      if(!done){
        rr2(350,268,160,46,9);ctx.strokeStyle='#b9aa92';ctx.lineWidth=2.5;ctx.setLineDash([7,5]);ctx.stroke();ctx.setLineDash([]);
        txt('WAITING',430,298,17,'#9a8c78','center');
        return;
      }
      S=STAMP[v];s=1+.5*Math.max(0,1-st.stampT/.3);
      ctx.save();ctx.translate(430,291);ctx.rotate(-.1);ctx.scale(s,s);
      rr2(-82,-23,164,46,9);ctx.fillStyle='rgba(255,255,255,.75)';ctx.fill();ctx.strokeStyle=S[1];ctx.lineWidth=4;ctx.stroke();
      rr2(-77,-18,154,36,6);ctx.lineWidth=1.5;ctx.stroke();
      txt(S[0],0,S[2]*.35,S[2],S[1],'center');
      ctx.restore();
    }
    function drawMeans(){
      var d=vals(),done=st.ph==='done',a,b;
      a=done?(st.n===1?'Gold: '+dF(d.g[0])+' cm':'Gold mean: '+dF(mean(d.g))+' cm'):'Gold: ? cm';
      b=done?(st.n===1?'Plain: '+dF(d.p[0])+' cm':'Plain mean: '+dF(mean(d.p))+' cm'):'Plain: ? cm';
      chip(a,12,229,'left',CREAM,BROWN,18);
      chip(b,272,229,'left',CREAM,BROWN,18);
    }
    api.onDraw(function(){
      var lx,s,bob=st.cel>0?Math.abs(Math.sin(st.cel*9))*5:0;
      drawBack();
      lx=chip('Day '+Math.floor(st.day+.0001)+' of '+DAYS,6,26,'left',CREAM,INK,18);
      chip('Pots each: '+st.n,lx+8,26,'left',CREAM,BROWN,18);
      s=spr('gurgle','happy');if(s)ctx.drawImage(s,476,2-bob,36,36);
      drawPanel(0);
      drawPanel(1);
      drawMeans();
      drawCard();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head=p==='same'?'You guessed <b>both about the same</b>. Right!':(p==='gold'?'You guessed <b>Gold Seed twice as tall</b>. Not this time!':'You guessed <b>the plain pots taller</b>. Not this time!');
      return head+' With the same light and 3 pots each, the Gold pots had a {{mean}} (average) of <b>9 cm</b>. The plain pots had <b>9 cm</b> too. Gold Seed did nothing special.';}},
    {who:'noor',face:'think',say:'So where did Gurgle’s result come from? In the toy, his own set-up gave Gold <b>10 cm</b> and plain <b>4 cm</b>. The Gold pots had sunshine. The plain pots sat in the dim corner. The LIGHT was different, not only the seed.'},
    {who:'sami',face:'wow',say:'The sun did all the work, and the Gold Seed just sat there looking shiny! Plants use light to make their food. In the toy, plain pots in the sun beat Gold pots in the dim corner: <b>9 cm against 4 cm</b>. Poor Gold Seed!'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'That is why a {{fair-test|fair test}} changes only ONE thing. Gurgle changed two: the seed AND the light. We could not tell which one mattered. More pots would not fix that. They help against flukes, but not against an unfair test.'},
    {who:'amna',face:'smug',say:'Good scientists ask: who measured it, how many times, and was it fair? I put those three questions on the wall of my classroom.'},
    {who:'zara',face:'cheer',say:'A claim is what somebody says. To believe it we need {{evidence}}: measurements from a fair test, with several pots, read carefully. Gurgle’s evidence was weak: the tallest beans, measured once, with a bent ruler, in unfair light.'},
    {who:'noor',face:'smug',say:'Now we can write a {{conclusion}}: what the evidence shows, and how sure we are. Ours: “In this test, with beans and 3 pots each, Gold Seed made no difference.” It must not say more than that.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Noor’s idea, “sunlight makes beans grow taller”, is a {{hypothesis}}: an idea we can test. In the toy, the same Gold Seed grew <b>9 cm</b> in the sun and <b>4 cm</b> in the dim corner. For these beans, the evidence agrees with the idea.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'So, did Gurgle cheat? No. He made honest mistakes, and anybody can. A cheat hides or changes results on purpose. A good scientist shows ALL the results, even the ones that go against her idea.'},
    {who:'amna',face:'happy',say:'Well done, all of you. Honest mistakes are how science grows. Mr Gurgle, you may keep your ribbon, and next year, a fair test!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why were Gurgle’s numbers “too good”? A perfect line sounds great!',a:'Real beans never grow exactly the same: one seed is a bit quicker, one pot gets a bit more water. So real measurements wobble. In the toy, even the fair Gold pots were 11, 8 and 8 cm. Gurgle’s list had no wobble at all. That does not prove cheating. It means we ask HOW the numbers were found. (The toy plants fresh seeds each time. So Gold in the sun gave 10 cm for Gurgle and 9 cm in the fair test. The same set-up always gives the same answer.)'},
    {q:'But why do the beans in the dim corner grow so little? Do plants need light?',a:'Yes. Plants use light to make their food, so with less light they grow weaker and slower. In the toy, the dim pots grew about 4 cm and the sunny pots about 9 cm. (The toy is simple. Real beans in a very dark place can stretch up long, thin and pale, but they are weak and not healthy.)'},
    {q:'But if two things go up together, does one cause the other?',a:'Not always. Ice cream sales and sunburn both go up on hot, sunny days. The sun makes people buy ice cream AND get burnt. Ice cream does not burn anybody. A third thing can be the real cause. Gold Seed and tall beans went together too, but the sunshine was the real cause. A fair test, changing ONE thing, finds the cause.'},
    {q:'But how many pots are enough? And what if my idea is wrong?',a:'More pots is better, and three is a good start. In the toy, ONE fair pot each gave 11 cm and 8 cm. That is a fluke (a lucky accident), and it made Gold Seed look 3 cm taller. With three pots each, both kinds had a mean of 9 cm. And if your idea is wrong, you did not fail. A true result that goes against your idea is a real discovery.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'ce-conclusion',uses:['hypothesis'],q:'Noor says: “Beans in the sun grow taller than beans in a dim corner.” We can test that idea by growing pots. An idea we can test is called a ___.',
      bank:['conclusion',{t:'fact',m:'ce-hyp-fact'},'hypothesis'],a:'hypothesis',
      why:'A hypothesis is an idea you can test with an experiment. It is not a fact yet: the evidence may support it or not. A conclusion is what you write AFTER the test, to say what the evidence showed.'},
    {type:'teach',c:'ce-evidence',uses:['evidence'],q:'(Biscuit says: “Mrrow! I catch the toy mouse faster after a nap. ONCE after a nap: 3 seconds. ONCE with no nap: 5 seconds. Proof!”) What do you teach her about her evidence?',
      opts:[{t:'Yes. 3 seconds is faster than 5, so it is proven',m:'ce-one-enough'},{t:'Yes. You are very sure, so it must be true',m:'ce-said-so'},'No. One try each could be luck. Try many times'],a:2,
      why:'One try each is only one result. A single result can be a fluke (a lucky accident): maybe the toy mouse slipped. Evidence needs a fair test and several tries. Being sure is not evidence, even for a cat.'},
    {type:'teach',c:'ce-evidence',uses:['fair-test'],q:'(Biscuit asks: “Mrrow? Gurgle wants FIVE pots of each kind, with the Gold pots in the sun and the plain pots in the dim corner. Is that a fair test now?”) What do you teach her?',
      opts:[{t:'Yes. Five pots is a lot, so now it is fair',m:'ce-more-fixes'},'No. The light is still different, so it is unfair',{t:'Yes. A big gap between five pots each proves the claim',m:'ce-looks-good'}],a:1,
      why:'More pots help us spot flukes (lucky accidents), because lucky and unlucky pots even out. But they cannot fix a difference in the light. Five Gold pots in the sun against five plain pots in the dim corner is still unfair. The toy still showed UNFAIR TEST with 5 pots.'},
    {c:'ce-conclusion',uses:['conclusion'],q:'Noor sees that on days when more ice creams are sold, more children get sunburnt. Which conclusion fits this evidence?',
      opts:['Hot, sunny days may be causing both to go up',{t:'Ice cream makes children get sunburnt',m:'ce-cause'},{t:'Sunburn makes children want to buy more ice cream',m:'ce-cause'}],a:0,
      why:'Both go up when the weather is hot and sunny: people buy ice cream AND spend longer in the sun. A pattern shows that two things go together. It does not show that one causes the other. A third thing can be the real cause.'},
    {type:'teach',c:'ce-evidence',uses:['evidence'],q:'(Biscuit asks: “Mrrow? Zara’s fair test gave 9 cm and 9 cm. That goes against Gurgle’s Gold Seed claim. What should Gurgle do with the new numbers?”) What do you teach her?',
      opts:[{t:'Hide them and show only his first set of numbers',m:'ce-hide-bad'},{t:'Say Zara cheated, because her numbers are not the same',m:'ce-cheat'},'Show both sets of numbers and say what he learned'],a:2,
      why:'Honest scientists share every result, even one that goes against their idea. A surprise is useful: it tells us something true. Different numbers do not mean that somebody cheated. They usually mean that the tests were different. (An odd result can be checked and left out, but only if you say so openly.)'},
    {c:'ce-conclusion',uses:['conclusion'],q:'Zara’s fair test: 3 pots of each kind, the same sunlight, 10 days. Both kinds had a mean of 9 cm. Which conclusion matches this evidence?',
      opts:[{t:'Gold Seed never helps any plant, anywhere in the world',m:'ce-overclaim'},'In this test, Gold Seed made no difference to height',{t:'The test failed, because Gold Seed did not win',m:'ce-fail'}],a:1,
      why:'A conclusion must match the evidence and no more. We tested beans, in 3 pots each, for 10 days: Gold Seed made no difference there. We cannot say that it never helps any plant anywhere. And the test did not fail: it gave a true answer.'}
  ],

  more:[
    {c:'ce-evidence',q:'Sami says a new soil makes beans grow taller. He grew one pot in new soil and one in old soil, side by side. What should he do next?',
      opts:['Grow several pots of each soil and compare the means',{t:'Stop now: the taller pot has proved he is right',m:'ce-one-enough'},{t:'Ask a very sure grown-up to agree that it is true',m:'ce-said-so'}],a:0,
      why:'One pot each could be a fluke (a lucky accident). Several pots of each soil give much better evidence. Somebody being sure is not evidence.'},
    {c:'ce-evidence',q:'Noor tests a plant food. Five pots with the food are watered every day. Five pots without it are watered once a week. Is this a fair test?',
      opts:[{t:'Yes: five pots each is enough to make it fair',m:'ce-more-fixes'},'No: the water differs as well as the food',{t:'Yes: if the food pots grow far taller, it works',m:'ce-looks-good'}],a:1,
      why:'Two things differ, the food and the water, so we cannot tell which one made the difference. More pots cannot fix an unfair test.'},
    {c:'ce-conclusion',q:'Sami thinks beans grow taller if he sings to them. In his fair test, the sung-to pots and the quiet pots have the same mean height. What should he do?',
      opts:[{t:'Keep it secret, because his idea did not work',m:'ce-hide-bad'},{t:'Call it a failed test and write nothing down',m:'ce-fail'},'Report that singing made no difference in this test'],a:2,
      why:'A result that goes against your idea is still a true result. The test did not fail. Honest scientists show it.'},
    {c:'ce-conclusion',q:'Before doing any test, Noor says: “Beans grow faster if they get warm water.” What is this sentence?',
      opts:[{t:'A fact, because she has said it very clearly',m:'ce-hyp-fact'},'A hypothesis: an idea she still has to test','A conclusion: it says what her test showed'],a:1,
      why:'It is an idea that can be tested, so it is a hypothesis. A conclusion can only be written after the test.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {type:'num',c:'rp-repeat',uses:['mean'],q:'Sami throws 10 beanbags at a bucket in each of three rounds. He gets 6, 8 and 10 in the bucket. What is his mean score? Dial the number.',
      a:8,unit:'beanbags',min:0,max:30,step:1,wrong:{'24':'rp-no-divide','10':'rp-pick-best'},
      why:'Add the three scores: 6 + 8 + 10 = 24. Share 24 between 3 rounds: 24 ÷ 3 = 8. The 24 is only the total, and 10 is just his best round. The mean uses every result.'},
    {c:'ss-tilt',q:'Sami says: “It is hot in summer because the Earth is closest to the Sun then.” What is the best answer?',
      opts:[{t:'He is right: the Earth is closest to the Sun in summer',m:'ss-closer'},{t:'No: the Sun itself burns a lot hotter in summer',m:'ss-hotter-sun'},'No: in summer our half of Earth leans to the Sun'],a:2,
      why:'The Earth’s axis is tilted. In summer our half leans towards the Sun, so the Sun is higher and the days are longer. Distance hardly matters: Earth is actually closest to the Sun in early January. And the Sun shines about the same all year.'},
    {c:'ft-fair',uses:['fair-test'],q:'Noor wants to know if a heavy ball rolls farther than a light one. She rolls the heavy ball down a steep ramp and the light ball down a gentle ramp. What is wrong?',
      opts:['Two things differ at once: the ball and the ramp',{t:'Nothing: a ramp is too small a thing to matter',m:'ft-small-things'},{t:'Both balls should roll the same distance, to be fair',m:'ft-fair-means-tie'}],a:0,
      why:'A fair test changes only ONE thing. Here the ball AND the ramp differ, so she could not tell which one made the difference. A steeper ramp can change how far a ball rolls, so it is not a small thing. And a fair test can end in a tie or in a clear winner.'},
    {c:'hc-materials',uses:['temperature'],q:'Noor touches a metal tray and a wooden board that have sat in the same room all night. The tray feels colder. What would a thermometer show on each?',
      opts:[{t:'Lower on the metal, since metal is a cold material',m:'hc-metal-colder'},'The same on both. Metal just feels colder to touch',{t:'Higher on the wood, since wood makes its own warmth',m:'hc-insulator-makes-heat'}],a:1,
      why:'In the same room they are the same temperature. Metal feels colder because it carries thermal energy away from your hand faster. Wood is an insulator, so it carries energy away slowly. Wood does not make warmth of its own.'}
  ],

  gadget:{id:'trophy',name:'Golden Spanner',line:'Noor lets Khala Zara hang the Golden Spanner on the wall, beside the ruler and the checklist. “It is for the best SCIENCE,” says Zara, “not the best result.” Mr Gurgle looks at it for a long time. “Hroo.” (Translation: “Next year. With a fair test.”)'},

  /* the end of the whole game for now: the fair is over, the case is closed. No `to` field. */
  next:{
    beats:[
      {who:'narrator',say:'The fair was over. Noor won the Golden Spanner for the best science. Mr Gurgle got a “Brave Failure” ribbon and wore it proudly. “Hroo.” (Translation: “Bravest failure on this roof.”) Sami and Biscuit shared the “Most Improved” ribbon.'},
      {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Every question you asked this year started with “why?” Keep asking. A real scientist keeps asking, measuring and checking, and always tells the truth about what she finds.'},
      {who:'sami',face:'happy',say:'What is next, Khala?'},
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'More cases. Always more cases.'}
    ],
    teaser:'More cases are on their way...'
  }
});
})();
