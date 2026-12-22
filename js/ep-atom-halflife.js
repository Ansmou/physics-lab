/* Physics Lab: World 5 chapter 6 of 7, "The Half-Life Game" (random decay for one atom, a steady pattern for a crowd; half-life; the falling curve).
   Serial: "The Case of the Clicking Counter" (already named in the engine, so no `serial` field). World 5 "Inside the Atom", room 5.2.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the word this episode introduces ---------- */
PL.word({id:'half-life',w:'half-life',say:'HAHF-life',room:'5.2',mean:'The time it takes for half of the unstable atoms in a lump of material (a sample) to decay. After one half-life about half are left. After two, about a quarter.',ex:'Capsule B has a half-life of about one year, so it clicks half as often every year.',root:'“Half” is one of two equal parts. “Life” is how long something lasts. The half-life is how long it takes for half of the unstable atoms to go.',ur:'نیم عمر (آدھا رہ جانے کا وقت)',formal:'The half-life of a radioactive isotope is the time taken for half of the unstable nuclei in a sample to decay. Equivalently, it is the time for the count rate (the activity) of the sample to fall to half. The decay of any single nucleus is random and cannot be predicted, but a large sample follows a clear pattern: after 1, 2 and 3 half-lives the fraction of unstable nuclei left is one half, one quarter and one eighth. A graph of the count against time is a curve that falls steeply and then flattens out. The half-life is constant for a given isotope and is not changed by temperature, pressure or chemical changes. Half-lives range from tiny fractions of a second to billions of years.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'hl-random',name:'Random decay: one atom is a gamble, a crowd is a pattern',world:'atom',room:'5.2',
  sum:'Each unstable atom decays at a random moment, like a dice roll, and nobody can say when. An atom does not get tired or become “due”. But a big crowd of atoms follows a clear pattern: about the same share decay in the same time. In the toy, 64 atoms lose about half in every round, a little differently in each game. A tiny crowd of 4 atoms jumps about, so the pattern is hard to see.',
  dinner:'Nobody can say when one particular unstable atom will decay. Yet scientists can say very well what a whole capsule will do. How can both be true? (One atom is like one dice roll. A crowd is like a thousand rolls: you cannot call one roll, but you can call about how many will be 1, 2 or 3.)',
  home:'Roll a dice 10 times and tally how many rolls are a 1, 2 or 3. Do it again, and again. The answers jump about. Now add up 10 rounds of 10 rolls, with a grown-up helping: 100 rolls. The total will be close to 50, though rarely exactly 50. One roll tells you nothing. A crowd of rolls tells you a lot.'});
NEXT.concept({id:'hl-half',name:'Half-life: half of the unstable atoms decay in each half-life',world:'atom',room:'5.2',
  sum:'The half-life is the time for half of the unstable atoms in a sample to decay. After one half-life about half are left, after two about a quarter, after three about an eighth. The clicks of a Geiger counter halve too. Capsule B gave about 800 clicks a minute above background a year ago and about 400 now, so its half-life is about 1 year. The count falls fast at first and then more and more slowly. Each kind of atom has its own half-life, from tiny fractions of a second to billions of years, and heat or a lead box does not change it.',
  dinner:'A sample clicks 800 times a minute today and its half-life is 3 days. How many clicks a minute after 6 days? And after 9 days? (6 days is two half-lives, so about 200. 9 days is three half-lives, so about 100.)',
  home:'Tear a sheet of paper in half and put one half aside. Tear the half you still hold in half again, and again. Each tear is like one half-life: the amount left halves every time. Count how many tears you can make. Does the paper ever become exactly nothing by halving?'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'hl-battery',c:'hl-half',
  kid:'Lots of people think a radioactive source works like a battery: it clicks at the same rate and then suddenly stops. But it fades away step by step, with about half as many clicks every half-life. Capsule B gave about 800 clicks a minute a year ago and about 400 now.',
  parent:'Your child may think a radioactive source clicks steadily until it runs flat and stops, like a battery, or that its atoms get tired. In fact the number of unstable atoms halves again and again, so the clicks fade away gradually.',
  talk:'Ask: “A battery is steady, then suddenly flat. Does a radioactive capsule behave like that? What would a graph of its clicks look like?” (It falls quickly at first and then more and more slowly.)'});
NEXT.misc({id:'hl-nopattern',c:'hl-random',
  kid:'Lots of people think that if something is random, then anything can happen and nobody can predict anything. But a big crowd follows a pattern. In the toy, 64 atoms lose about half in every round, even though no one can predict a single atom.',
  parent:'Your child may think random means no prediction at all is possible. Decay is unpredictable for one atom, but very predictable for a large crowd.',
  talk:'Ask: “Nobody can say which popcorn kernel pops next. But can you say the pan will pop fast at first and slowly at the end?” (Yes. A crowd has a pattern.)'});
NEXT.misc({id:'hl-exact',c:'hl-random',
  kid:'Lots of people think exactly half decay every time. But the game is a game of chance, so each game is a little different. After round 1 with 64 atoms you get close to 32, but not the same number every game. Only the average of many games stays close to 32.',
  parent:'Your child may think a half-life means exactly half decay each time, even in a small sample, instead of about half on average.',
  talk:'Ask: “If you flip 10 coins, do you always get exactly 5 heads? What about about 1000 coins?” (Close to half, but not always exactly half.)'});
NEXT.misc({id:'hl-due',c:'hl-random',
  kid:'Lots of people think an atom that has waited a long time is “due” to decay, or that atoms decay in turns. But an unstable atom has no clock inside. In the game, every unstable atom rolls a fresh dice each round, so a long-waiting atom has the same 50:50 chance as any other.',
  parent:'Your child may think an unstable atom becomes more likely to decay the longer it has waited, or that atoms take turns. Decay has no memory.',
  talk:'Ask: “You roll a dice five times and never get a six. Is a six more likely on the sixth roll?” (No. The dice has no memory, and neither has the atom.)'});
NEXT.misc({id:'hl-two-gone',c:'hl-half',
  kid:'Lots of people think two half-lives make a whole one, so everything is gone. But the second half-life only takes half of what was LEFT. In the toy, 64 atoms went to about 32 and then about 16, not to zero.',
  parent:'Your child may think that after two half-lives all of the atoms have decayed, or that the same number go every time, so the count drops in a straight line to zero.',
  talk:'Ask: “You eat half a chocolate bar. Then you eat half of what is left. Then half of that. Is it all gone yet?”'});
NEXT.misc({id:'hl-stops-half',c:'hl-half',
  kid:'Lots of people think only the first half decays and the other half stays for ever. But the atoms that are left are still unstable, and each rolls the dice again every round. After two rounds, half of that half has gone too.',
  parent:'Your child may think that after one half-life the atoms that remain are now safe or steady, instead of being just as unstable as before.',
  talk:'Ask: “After one half-life, are the atoms that have not decayed yet any different from the ones that did? Can they decay later?” (They are the same kind of atom, still unstable. Yes.)'});
NEXT.misc({id:'hl-half-time',c:'hl-half',
  kid:'Lots of people think half-life means how long a lump of it lasts, or half of the time until it is all gone. But it is the time for HALF of the atoms to decay. Then another half-life takes half of the rest, and so on.',
  parent:'Your child may think a half-life is how long a radioactive sample lasts, instead of the time for half of the unstable atoms to decay.',
  talk:'Ask: “If a sample has a half-life of 10 days, how much is left after 10 days? And after 20 days?” (Half. And a quarter.)'});
NEXT.misc({id:'hl-bigger-longer',c:'hl-half',
  kid:'Lots of people think a bigger lump has a longer half-life, because there are more atoms to get through. But every atom has the same chance, so any tray loses about half in one round, big or small. In the toy, 4, 16 and 64 atoms all take one round.',
  parent:'Your child may think the half-life depends on how much material there is, rather than on the kind of atom.',
  talk:'Ask: “Each sweet in a bag has a 50:50 chance of being eaten in one minute. Does a bigger bag need more minutes to lose half of its sweets?” (No. Still one minute.)'});
NEXT.misc({id:'hl-more-clicks',c:'hl-half',
  kid:'Lots of people think a bigger lump has a shorter half-life, because it clicks more often. It does click more, since more atoms means more decays every second. But the half-life is the time for HALF of them to go, and that is the same for a big lump and a small one.',
  parent:'Your child may mix up how busy a sample is (how many clicks a minute) with its half-life. A bigger lump clicks more, but its half-life is the same, because it depends only on the kind of atom.',
  talk:'Ask: “A big bag and a small bag of sweets each lose half of their sweets in one minute. Which bag loses MORE sweets? Which bag takes longer to lose half?” (The big bag loses more, but both take one minute.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy: a tray of 4, 16 or 64 unstable atoms (default 64). Every round (= one half-life) each atom still unstable rolls a dice:
   1, 2 or 3 it decays (a click and a grey dot), 4, 5 or 6 it stays. So the chance to decay is exactly 1 in 2 per round. A game runs 1 to 6 rounds (default 4).
   The dotted "pattern" is 64, 32, 16, 8, 4, 2, 1 (n divided by 2 each round). The real counts wobble round it (round 1 of 64 atoms is usually 27 to 37).
   The grey dots are atoms that have decayed: they changed into another kind of atom and are steady in the game (in real life the new atom is sometimes unstable too).
   Four kinds of atom change only the label of the clock: iodine-131 about 8 days, capsule B about 1 year, carbon-14 about 5700 years, uranium-238 about 4500 million years.
   Capsule B (from Mrs Bhatti's note "twice as busy last year", read as "a year ago"): about 400 clicks a minute above background now, about 800 a year ago,
   so the half-life is about 1 year. The dice is a MODEL (real atoms carry no dice): the story says so. */
var SIZES=[4,16,64];
var KINDS=[
  {nm:'iodine-131',hl:'about 8 days',col:'#8e5fd6',t:function(k){return 'about '+(8*k)+' days';}},
  {nm:'capsule B',hl:'about 1 year',col:'#e8782a',t:function(k){return 'about '+k+(k===1?' year':' years');}},
  {nm:'carbon-14',hl:'about 5700 years',col:'#1f9a86',t:function(k){return 'about '+(5700*k)+' years';}},
  {nm:'uranium-238',hl:'about 4500 million years',col:'#cf3f55',t:function(k){return 'about '+(4500*k)+' million years';}}
];

/* tiny pictures for the prediction buttons: the tray of 64 atoms with some still unstable */
function trayIcon(lit,label,col){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',k,x,y;
  for(k=0;k<64;k++){
    x=14+(k%8)*10.4;y=9+Math.floor(k/8)*8.6;
    s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3.4" fill="'+(k<lit?'#e8782a':'#d2cbc0')+'" stroke="'+(k<lit?'#a8501a':'#b9b1a4')+'" stroke-width="1"/>';
  }
  s+='<rect x="8" y="80" width="84" height="18" rx="9" fill="#fff6dc" stroke="#b89868" stroke-width="2"/>';
  s+='<text x="50" y="94" text-anchor="middle" font-size="14" font-weight="800" fill="'+col+'" font-family="Quicksand, sans-serif">'+label+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'atom-halflife',title:'The Half-Life Game',world:'atom',scene:'garage',room:'5.2',
  concepts:['hl-random','hl-half'],
  words:['half-life'],

  /* 1. the story hook: continues from Sami's question ("Does it get tired? Will it keep clicking forever?"). A problem, not a lesson. */
  hook:[
    {who:'narrator',say:'Nobody answered Sami at first. The old counter on the shelf went click... click-click, which was no help at all. Mr Gurgle hopped off the lead box and pecked its dial. “Hroo.” (Translation: “This is the world’s worst clock.”)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Good question, Sami. Mrs Bhatti’s note says B was twice as busy last year. “Busy” means clicks. Today B gives about 400 clicks a minute above background, so a year ago it gave about 800. Something is changing inside.'},
    {who:'noor',face:'smug',say:'Easy. It is like a battery. It clicks and clicks, and one day it just stops. I have read four books about batteries.'},
    {who:'zara',face:'smug',say:'Lovely guess, Noor, but here is the puzzle. An unstable atom decays at a RANDOM moment, like a dice roll. (To decay is to change and send out a ray, so the counter clicks.) Nobody can say when ONE atom will go.'},
    {who:'sami',face:'wow',say:'Nobody?! Not even you, Khala? Then how does Mrs Bhatti know it was twice as busy last year? She cannot watch every atom!'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Because one atom is a mystery, but a CROWD of atoms follows a pattern. So I built a model, a pretend version: a tray of 64 unstable atoms. Each round, every atom still unstable rolls a dice. A 1, 2 or 3 decays. A 4, 5 or 6 stays.'},
    {who:'narrator',say:'Mr Gurgle waddled over and rolled the dice with his beak. It stopped on a two. “Hroo.” (Translation: “I always roll a six.”) Biscuit batted it off the table. Rolls do not count when a cat is involved.'},
    {who:'sami',face:'think',say:'After TWO rounds, how many of the 64 atoms will still be unstable? Noor says none, because every atom gets two chances. I say... Biscuit, you decide!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s tray holds <b>64</b> unstable atoms. Each round, every atom still unstable rolls a dice: 1, 2 or 3 decays, and 4, 5 or 6 stays. After <b>two rounds</b>, about how many are still unstable?',
    c:'hl-half',truth:'quarter',
    opts:[
      {k:'none',label:'None left',icon:trayIcon(0,'none','#a02a1c'),m:'hl-two-gone'},
      {k:'quarter',label:'About 16 left',icon:trayIcon(16,'about 16','#2e6b2e')},
      {k:'half',label:'About 32 left',icon:trayIcon(32,'about 32','#7a4a12'),m:'hl-stops-half'}
    ]
  },
  toyTip:'Press START and watch the clicks and the graph. Then change the number of atoms, the half-lives and the kind of atom. Try Play 10 games and Show the idea.',
  /* 3. the toy: the half-life game. See the numbers above. Every round the atoms still unstable shake and show a dice face; a 1, 2 or 3 pops
     (a click, a ray, a grey dot), a 4, 5 or 6 stays. The graph shows atoms left against half-lives. "Show the idea" adds the dotted pattern
     (64, 32, 16, 8 ...) and the half-way guide lines. "Play 10 games" draws ten thin lines and their thick average, all at once. */
  toy:function(api){
    var st=api.state,goBtn;
    var ROLL=.45,POP=.7,ROUND=1.4,MULTI_T=1.4,NMULTI=10;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',GREEN='#2e8a4f',RED='#d0442f',MUTE='#46647f',GHOST='#d2cbc0';
    var TX=6,TY=34,TW=212,TH=206,GRID=176,GX0=TX+(TW-GRID)/2,GY0=TY+6;
    var QX=224,QY=34,QW=290,QH=206,AXL=276,AXR=502,AYT=50,AYB=186;
    var PIPS=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]];
    ['happy','worry','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    function fm(x){return String(Math.round(x*10)/10);}
    function pv(v){return String(Math.round(v*100)/100);}
    function nAt(){return SIZES[st.si-1];}
    function kd(){return KINDS[st.ki-1];}
    function aliveN(){var c=0,k;for(k=0;k<st.at.length;k++)if(st.at[k].s===0)c++;return c;}

    st.si=3;st.nr=4;st.ki=2;st.show=false;st.clock=0;st.cel=0;st.lastClick=0;st.runs=0;st.tot=0;st.last=null;st.at=[];
    function resetGame(){
      var n=nAt(),k;
      st.at=[];for(k=0;k<n;k++)st.at.push({s:0,f:1,d:false,pt:0,fl:0,an:Math.random()*6.283});
      st.hist=[n];st.round=0;st.ph='idle';st.t=0;st.clicks=0;st.multi=null;
      if(goBtn)goBtn.innerHTML='🎲 START';
    }
    resetGame();
    api.cleanup=function(){st.ph='idle';st.multi=null;};

    function click(){if(st.clock-st.lastClick>.035){st.lastClick=st.clock;SFX.unwind();}}
    function startRound(){
      st.ph='run';st.t=0;st.clicks=0;
      st.at.forEach(function(a){
        if(a.s===0){a.f=1+Math.floor(Math.random()*6);a.d=a.f<=3;a.pt=ROLL+.05+Math.random()*(POP-.15);a.an=Math.random()*6.283;}
      });
    }
    function startGame(){resetGame();SFX.swish();startRound();}
    function trimZ(h){var o=[],k;for(k=0;k<h.length;k++){o.push(h[k]);if(h[k]===0)break;}return o;}
    function gameMsg(h,n){
      var s=trimZ(h).join(' → ');
      if(n===4)return 'Only 4 atoms: <b>'+s+'</b> left. A tiny crowd can do almost anything, so the next game will look different. Try 16 or 64 atoms!';
      if(h.length===2)return 'Round 1: <b>'+h[1]+'</b> of '+n+' atoms are still unstable. About half! Now try more rounds.';
      return 'Unstable atoms left: <b>'+s+'</b>. About half go in every round, but not exactly half. Press AGAIN: new numbers, same pattern!';
    }
    function finish(){
      var h=st.hist.slice(),n=h[0];
      st.ph='done';st.cel=2.2;st.runs++;st.tot+=st.nr;SFX.ding();
      st.last={n:n,rounds:st.nr,hist:h,ki:st.ki,multi:false,games:st.runs};
      if(goBtn)goBtn.innerHTML='🎲 AGAIN';
      api.say(gameMsg(h,n),'zara');
      if(st.nr>=2||st.tot>=2)api.ran(st.last);
    }
    function endRound(){
      st.hist.push(aliveN());st.round++;
      if(st.round>=st.nr)finish();else startRound();
    }
    function fa(v,n){return n>=16?String(Math.round(v)):fm(v);}
    function playMany(){
      var n=nAt(),runs=[],avg=[],g,k,a,j,c,h,s;
      resetGame();
      for(g=0;g<NMULTI;g++){
        h=[n];a=n;
        for(k=0;k<st.nr;k++){c=0;for(j=0;j<a;j++)if(Math.random()<.5)c++;a-=c;h.push(a);}
        runs.push(h);
      }
      for(k=0;k<=st.nr;k++){s=0;for(g=0;g<NMULTI;g++)s+=runs[g][k];avg.push(s/NMULTI);}
      st.multi={runs:runs,avg:avg,t:0,said:false};
      SFX.whoosh();
    }
    function multiDone(){
      var m=st.multi,n=nAt(),txtv=m.avg.map(function(v){return fa(v,n);}).join(' → ');
      m.said=true;SFX.ding();st.cel=2;
      st.last={n:n,rounds:st.nr,hist:m.avg.slice(),ki:st.ki,multi:true,games:NMULTI};
      if(n===4)api.say('Ten games with only 4 atoms: the lines are all over the place, and even the average wobbles: <b>'+txtv+'</b>. Try 64 atoms!','zara');
      else api.say('Ten games, ten different wobbly lines. But the average of the ten stays close to the pattern: <b>'+txtv+'</b>.','zara');
      api.ran(st.last);
    }

    api.stepper('Atoms: 4, 16 or 64',1,3,3,function(v){st.si=v;resetGame();SFX.pop();});
    api.stepper('Half-lives to watch',1,6,4,function(v){st.nr=v;resetGame();SFX.pop();});
    api.stepper('Kind of atom',1,4,2,function(v){st.ki=v;resetGame();SFX.pop();});
    goBtn=api.button('🎲 START',startGame,'go big');
    api.button('🔁 Play 10 games',playMany);
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(x>=TX&&x<=TX+TW&&y>=TY&&y<=TY+TH&&st.ph!=='run')startGame();}});
    if(goBtn)goBtn.innerHTML='🎲 START';

    api.onTick(function(dt){
      var k,a;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.ph==='run'){
        st.t+=dt;
        for(k=0;k<st.at.length;k++){a=st.at[k];if(a.s===0&&a.d&&st.t>=a.pt){a.s=1;a.fl=0;st.clicks++;click();}}
        if(st.t>=ROUND)endRound();
      }
      for(k=0;k<st.at.length;k++){a=st.at[k];if(a.s===1){a.fl+=dt;if(a.fl>=.45)a.s=2;}}
      if(st.multi){st.multi.t+=dt;if(!st.multi.said&&st.multi.t>=MULTI_T)multiDone();}
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function gx(k){return AXL+(k/st.nr)*(AXR-AXL);}
    function gy(v){return AYB-(v/st.at.length)*(AYB-AYT);}
    function atomPos(i){
      var n=st.at.length,cols=Math.round(Math.sqrt(n)),cell=GRID/cols;
      return {x:GX0+cell*((i%cols)+.5),y:GY0+cell*(Math.floor(i/cols)+.5),r:Math.min(cell*.4,26)};
    }
    function drawFace(x,y,r,f,ring){
      var p=PIPS[f],k,d=r*.46;
      circ(x,y,r,'#fffdf6',ring,2.5);
      for(k=0;k<p.length;k++)circ(x+p[k][0]*d,y+p[k][1]*d,Math.max(1.3,r*.15),'#3a2418');
    }
    function drawBall(x,y,r,col){
      circ(x,y,r,col,shade2(col,-60),2);
      circ(x-r*.32,y-r*.32,r*.22,'rgba(255,255,255,.55)');
    }
    function drawAtoms(){
      var run=st.ph==='run',t=st.t,col=kd().col,k,a,p,u,face,ring,dx,dy,ex,ey;
      ctx.save();rr2(TX,TY,TW,TH,10);ctx.clip();
      for(k=0;k<st.at.length;k++){
        a=st.at[k];p=atomPos(k);
        if(a.s===2){circ(p.x,p.y,p.r*.9,GHOST,'#b9b1a4',1.5);continue;}
        if(a.s===1){
          u=clamp(a.fl/.45,0,1);
          circ(p.x,p.y,p.r*.9,GHOST,'#b9b1a4',1.5);
          ctx.globalAlpha=1-u;
          circ(p.x,p.y,p.r*(1+u*1.1),null,RED,3);
          ex=Math.cos(a.an);ey=Math.sin(a.an);
          line2(p.x+ex*p.r*(.8+u*1.3),p.y+ey*p.r*(.8+u*1.3),p.x+ex*p.r*(1.5+u*2.2),p.y+ey*p.r*(1.5+u*2.2),'#f0a800',3);
          ctx.globalAlpha=1;
          continue;
        }
        dx=0;dy=0;face=0;ring=null;
        if(run){
          if(t<ROLL){face=1+((k*5+Math.floor(st.clock*16)*3+(k>>1))%6);ring=col;dx=Math.sin(st.clock*40+k*1.7)*1.4;dy=Math.cos(st.clock*37+k*1.3)*1.4;}
          else{face=a.f;ring=a.d?RED:GREEN;}
        }
        if(face)drawFace(p.x+dx,p.y+dy,p.r,face,ring);else drawBall(p.x,p.y,p.r,col);
      }
      ctx.restore();
    }
    function drawTray(){
      var col=kd().col;
      panel(TX,TY,TW,TH,CREAM,'#cfae86');
      drawAtoms();
      circ(TX+16,TY+TH-14,6.5,col,shade2(col,-60),1.5);txt('unstable',TX+27,TY+TH-8,17,INK,'left');
      circ(TX+112,TY+TH-14,6.5,GHOST,'#b9b1a4',1.5);txt('changed',TX+123,TY+TH-8,17,INK,'left');
    }
    function poly(h,upTo,col,w,alpha){
      var k,last=Math.floor(upTo+1e-9),f=upTo-last;
      ctx.globalAlpha=alpha||1;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
      for(k=0;k<=last&&k<h.length;k++){if(k)ctx.lineTo(gx(k),gy(h[k]));else ctx.moveTo(gx(k),gy(h[k]));}
      if(f>.001&&last+1<h.length)ctx.lineTo(gx(last+f),gy(h[last]+(h[last+1]-h[last])*f));
      ctx.stroke();ctx.globalAlpha=1;
    }
    function drawGraph(){
      var n=st.at.length,nr=st.nr,col=kd().col,dark=shade2(col,-50),k,x,y,m=st.multi,p,h,last;
      panel(QX,QY,QW,QH,CREAM,'#cfae86');
      [0,.5,1].forEach(function(f){
        y=gy(f*n);
        if(f===0)line2(AXL,y,AXR,y,INK,3);else line2(AXL,y,AXR,y,'rgba(70,100,127,.28)',1.5,[5,5]);
        txt(pv(f*n),AXL-7,y+6,17,MUTE,'right');
      });
      line2(AXL,AYT,AXL,AYB,INK,3);
      for(k=0;k<=nr;k++){x=gx(k);line2(x,AYB,x,AYB+5,INK,2);txt(String(k),x,AYB+24,17,MUTE,'center');}
      txt('half-lives',(AXL+AXR)/2,QY+QH-8,17,INK,'center');
      ctx.save();ctx.translate(QX+15,(AYT+AYB)/2);ctx.rotate(-Math.PI/2);txt('atoms left',0,0,17,INK,'center');ctx.restore();
      /* the idea: the pattern (n halves every half-life) as a dotted curve, and the half-way guide */
      if(st.show){
        y=gy(n/2);
        line2(AXL,y,gx(1),y,GREEN,2.5,[6,5]);line2(gx(1),y,gx(1),AYB,GREEN,2.5,[6,5]);
        ctx.strokeStyle=GREEN;ctx.lineWidth=3;ctx.lineCap='round';ctx.setLineDash([2,7]);ctx.beginPath();
        for(k=0;k<=nr*10;k++){x=gx(k/10);y=gy(n*Math.pow(2,-k/10));if(k)ctx.lineTo(x,y);else ctx.moveTo(x,y);}
        ctx.stroke();ctx.setLineDash([]);
        for(k=0;k<=nr;k++)circ(gx(k),gy(n/Math.pow(2,k)),6,'#ffffff',GREEN,2.5);
        txt('dotted: pattern',AXR,AYT+4,17,GREEN,'right');
      }
      if(m){
        p=Math.min(1,m.t/MULTI_T)*nr;
        m.runs.forEach(function(r){poly(r,p,col,2,.4);});
        poly(m.avg,p,INK,4.5,1);
        for(k=0;k<=Math.floor(p+1e-9)&&k<=nr;k++)circ(gx(k),gy(m.avg[k]),5,INK,'#ffffff',1.5);
        if(!st.show){txt('thin: one game',AXR,AYT+4,17,dark,'right');txt('thick: average',AXR,AYT+24,17,INK,'right');}
      }else{
        h=st.hist;last=h.length-1;
        poly(h,last,col,4.5,1);
        for(k=0;k<=last;k++)circ(gx(k),gy(h[k]),k===last?7:5,col,k===last?'#ffffff':dark,k===last?2.5:1.5);
        if(last>0)txt(String(h[last]),gx(last),gy(h[last])-12,17,dark,'center');
      }
    }
    function pattern(){var n=st.at.length,k,a=[];for(k=0;k<=st.nr;k++)a.push(pv(n/Math.pow(2,k)));return a.join(' ');}
    function captionText(){
      var K=kd();
      if(st.ph==='run')return st.t<ROLL?'Round '+(st.round+1)+' of '+st.nr+': rolling…':'1, 2, 3 decays. 4, 5, 6 stays.';
      if(st.show)return 'Pattern: '+pattern();
      if(st.multi)return st.multi.t<MULTI_T?'Playing 10 games…':'Thin: each game. Thick: average.';
      if(st.ph==='done')return 'Done! '+st.nr+(st.nr===1?' half-life = ':' half-lives = ')+K.t(st.nr);
      return 'Press START and watch the atoms!';
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340),K=kd(),n=st.at.length,al=aliveN(),m=st.multi,face,bounce,s,lt,rt,avgEnd;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,288,520,52);ctx.fillStyle='#a8683a';ctx.fillRect(0,288,520,5);
      chip(K.nm,6,24,'left',CREAM,shade2(K.col,-45),20);
      chip('half-life: '+K.hl,514,24,'right',CREAM,INK,18);
      drawTray();
      drawGraph();
      if(m){
        avgEnd=m.avg[m.avg.length-1];
        lt='10 games played';rt=m.t>=MULTI_T?'Average left: '+fa(avgEnd,n):'Average left: …';
      }else{lt='Unstable left: '+al+' / '+n;rt='Clicks this round: '+st.clicks;}
      panel(6,246,252,34,CREAM,'#cfae86');txt(lt,16,270,20,INK,'left');
      panel(262,246,252,34,CREAM,'#cfae86');txt(rt,272,270,20,INK,'left');
      face=st.cel>0?'cheer':((st.ph==='run'&&st.t>=ROLL&&st.clicks>3)?'worry':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,462,288-bounce,50,50);
      chip(captionText(),230,322,'center','rgba(255,236,196,.97)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the word arrives because the story needed it */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{},head,tail='';
      head=p==='quarter'?'You guessed <b>about 16</b>, and you were right!':(p==='none'?'You guessed <b>none</b>. Not this time!':'You guessed <b>about 32</b>. Not quite!');
      if(L.n===64&&!L.multi&&L.hist&&L.hist.length>=3)tail=' Your last game: <b>'+L.hist[1]+'</b>, then <b>'+L.hist[2]+'</b>. Every game wobbles a little, but the pattern holds.';
      return head+' Round 1 leaves about 32. Round 2 takes half of THOSE, so about <b>16</b> of the 64 are left.'+tail;}},
    {who:'zara',face:'cheer',say:'One round of the game is one {{half-life}}: the time for half of the unstable atoms to decay. In the toy, 64 became about 32, then about 16, then about 8. So a half, a quarter and an eighth are left.'},
    {who:'sami',face:'wow',say:'Every pop is a click! First lots of clicks, then fewer and fewer. And the grey dots are not gone, right? They are just quiet now.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Right! A grey dot has decayed into a different kind of atom. (In the game it is steady. In real life it is sometimes unstable too.) Real atoms carry no dice. The game is a model with a fair 50:50 chance, like a coin flip.'},
    {who:'noor',face:'think',say:'So capsule B: about 800 clicks a minute a year ago, about 400 now, about 200 in a year? Then its half-life is about ONE year. Each click is a ray from a decaying atom, so half as many unstable atoms means about half as many clicks.'},
    {who:'zara',face:'cheer',say:'Yes! Capsule B does not get tired. It has fewer unstable atoms left, so it fades. See the {{graph}}: steep at first, then flatter and flatter. The pattern never quite reaches zero, but the very last atoms go at random moments.'},
    {who:'noor',face:'smug',say:'And every game gave different numbers, but all close to the pattern. Play 10 games: ten wobbly lines, one calm average. With 4 atoms the lines go wild. With 64 they stay together. A bigger crowd gives a smoother pattern.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Each kind of atom has its own half-life: iodine-131 about 8 days, carbon-14 about 5700 years, uranium-238 about 4500 million years. Try the Kind of atom stepper: same dots, same curve, only the clock changes.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why can nobody say when ONE atom will decay?',a:'Nothing inside an unstable atom counts down. It only has a chance, like a dice roll, and that chance does not change however long it waits. Think of popcorn in a hot pan. Nobody can say which kernel pops next, but everybody can say it pops fast at first and slowly at the end.'},
    {q:'Will capsule B ever stop clicking?',a:'It clicks about half as often every year. After 10 years only about one atom in a thousand is still unstable. That is under 1 click a minute above background, far too few to notice beside the roof’s 24 background clicks. The halving pattern never quite reaches zero, but it gets so small that the counter cannot tell. A weak capsule is still for trained grown-ups only.'},
    {q:'Why are some half-lives only seconds and some billions of years?',a:'It depends on how wobbly the nucleus is. A very unstable one lets go in a tiny fraction of a second. A nearly steady one can hold on for billions of years. Uranium-238 has a half-life of about 4500 million years, about as old as the Earth. Iodine-131, which hospitals use, halves in only about 8 days. A short half-life does not tell you if something is safe, so children never touch these things.'},
    {q:'Does heat, or the lead box, change a half-life?',a:'No. A half-life belongs to the kind of atom. Lead stops rays from getting out, so the counter hears fewer clicks, but the atoms inside still decay at the same rate. Heating, freezing or squashing a lump of it does not change its half-life either.'}
  ],

  /* 5b. faded worked examples (optional): watch one, help with one, then solve one alone. Nothing here is recorded */
  worked:{intro:'Watch me use a half-life. Then you help me with one. Then you do one on your own!',
    q:'A sample gives 800 clicks a minute. Its {{half-life}} is 1 day. About how many clicks a minute after 2 days?',
    steps:['In each half-life, the clicks halve.','2 days is 2 half-lives.','After 1 day: 800 ÷ 2 = 400.','After 2 days: 400 ÷ 2 = 200.','About 200 clicks a minute: a quarter of 800, not zero.'],
    a:'Two half-lives leave a quarter: 800, then 400, then 200.'},
  fade:[
    {q:'A sample gives 600 clicks a minute. Its half-life is 1 hour. About how many clicks a minute after 2 hours?',
      steps:['In each half-life, the clicks halve.','2 hours is 2 half-lives.','After 1 hour: 600 ÷ 2 = 300.','After 2 hours: 300 ÷ 2 = 150.','About 150 clicks a minute: a quarter of 600.'],blank:3,
      ask:{type:'num',c:'hl-half',q:'After 1 hour there are about 300 clicks a minute. How many after the second hour?',a:150,unit:'clicks a minute',min:0,max:600,step:50,wrong:{'0':'hl-two-gone','300':'hl-stops-half'},
        hint:'The second half-life halves what is LEFT. What is half of 300?',why:'Half of 300 is 150. Two half-lives leave a quarter: 600, then 300, then 150.'}},
    {q:'A sample gives 1600 clicks a minute. Its half-life is 2 days. About how many clicks a minute after 4 days?',
      steps:['4 days ÷ 2 days = 2 half-lives.','After 2 days: 1600 ÷ 2 = 800.','After 4 days: 800 ÷ 2 = 400.'],
      ask:{type:'num',c:'hl-half',q:'About how many clicks a minute after 4 days?',a:400,unit:'clicks a minute',min:0,max:1600,step:100,wrong:{'0':'hl-two-gone','800':'hl-stops-half'},
        hint:'First find how many half-lives fit into 4 days. Then halve once for each one.',why:'4 days is 2 half-lives of 2 days. 1600, then 800, then 400.'}}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'hl-half',uses:['half-life'],q:'Capsule B’s clicks halve every year. The time for half of its unstable atoms to decay is its ___.',
      bank:['half-life',{t:'lifetime',m:'hl-half-time'},'half-time'],a:'half-life',
      why:'The time for half of the unstable atoms to decay is the half-life. It is not how long the capsule lasts: after one half-life, half of the atoms are STILL unstable. Half-time is what footballers get.'},
    {c:'hl-half',q:'Mrs Bhatti graphs the clicks from capsule B over many years. What shape is the graph?',
      opts:['Falls quickly at first, then more and more slowly',{t:'Falls in a straight line, down to zero',m:'hl-two-gone'},{t:'Stays level for a long time, then drops to zero',m:'hl-battery'}],a:0,
      why:'The count falls fast at first, when many atoms are waiting to decay, and then more and more slowly, because fewer are left. It is not a straight line, and it does not stay level and then suddenly stop, like a battery.'},
    {type:'num',c:'hl-half',uses:['half-life'],q:'Capsule B gives about 400 clicks a minute above background today. Its half-life is about 1 year. About how many clicks a minute above background in 2 years’ time? Dial the number.',
      a:100,unit:'clicks a minute',min:0,max:800,step:50,wrong:{'0':'hl-two-gone','200':'hl-stops-half'},
      why:'One year is one half-life: 400 becomes about 200. Another year is a second half-life: 200 becomes about 100. Two half-lives leave a quarter, not nothing, and 200 is only the first half-life.'},
    {type:'teach',c:'hl-random',q:'(Biscuit points at one atom in the tray. “Mrrow? This atom has not decayed for three rounds. Is it nearly time?”) What do you teach her?',
      opts:[{t:'Yes. It has waited so long that it must decay very soon',m:'hl-due'},{t:'No. It survived, so it is safe from decaying for ever',m:'hl-stops-half'},'No. It has the same chance as any other unstable atom'],a:2,
      why:'An unstable atom has no clock inside, so it cannot count down. In the game, every atom still unstable rolls a fresh dice each round. A long wait changes nothing, and surviving does not make an atom safe: it still has the same 50:50 chance next time.'},
    {type:'fill',c:'hl-random',q:'Sami plays the 16-atom game again and again. After round 1, each game leaves ___ unstable atoms.',
      bank:['about 8',{t:'exactly 8',m:'hl-exact'},{t:'any number at all',m:'hl-nopattern'}],a:'about 8',
      why:'Each game is a little different, but the numbers gather around 8. It is not exactly 8 in every game, and it is not “anything goes”. A crowd of atoms follows a pattern, even though each single atom is random.'},
    {c:'hl-half',uses:['half-life'],q:'Zara has a tiny lump and a huge lump of the same kind of atom. How do their half-lives compare?',
      opts:[{t:'The huge lump’s is longer, as it has more atoms to decay',m:'hl-bigger-longer'},{t:'The huge lump’s is shorter, as it clicks more often',m:'hl-more-clicks'},'They are the same, because both are the same kind of atom'],a:2,
      why:'Every atom of one kind has the same chance to decay. A huge lump does click more often, since it has more atoms. But both lumps lose about half in one half-life. The half-life belongs to the kind of atom, not to how much of it there is. In the toy, 4, 16 and 64 atoms all lose about half in one round.'},
    /* transfer: the same idea in a new, everyday place ("New situation!") */
    {type:'num',c:'hl-half',transfer:true,uses:['half-life'],q:'Doctors use a tiny radioactive tracer to see inside a patient. Its half-life is 6 hours. It starts at 1000 clicks a minute. About how many after 12 hours?',
      a:250,unit:'clicks a minute',min:0,max:1000,step:50,wrong:{'0':'hl-two-gone','500':'hl-stops-half'},
      hint:'How many half-lives of 6 hours fit into 12 hours? Halve once for each one.',
      why:'12 hours is 2 half-lives. 1000, then 500, then 250. Doctors pick tracers with short half-lives, so they fade away quickly.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {c:'hl-random',q:'Atoms decay at random. What can Noor say about a tray of 600 unstable atoms after one half-life?',
      opts:['Close to 300 will still be unstable',{t:'Nothing: any number at all is likely',m:'hl-nopattern'},{t:'Exactly 300 will be left, every time',m:'hl-exact'}],a:0,
      why:'Nobody can say which atom will decay, but a big crowd follows a pattern. About half decay, so close to 300 are left.'},
    {c:'hl-random',q:'Zara starts with just 4 unstable atoms. Each has a 50:50 chance of decaying in one round. What might she see after one round?',
      opts:[{t:'Exactly 2 left, in every single game',m:'hl-exact'},'Often 2, but 0, 1, 3 or 4 can happen',{t:'2 left, as the atoms decay in turns',m:'hl-due'}],a:1,
      why:'Each atom takes its own chance. With only 4 atoms the numbers jump about, so the pattern is hard to see.'},
    {type:'num',c:'hl-half',q:'A sample has 240 unstable atoms. Its half-life is 3 days. About how many are still unstable after 9 days?',
      a:30,unit:'atoms',min:0,max:240,step:10,
      why:'9 days is three half-lives. The number halves each time: 240, then 120, then 60, then 30.'},
    {type:'num',c:'hl-half',q:'A source gives 640 clicks a minute above background. 10 hours later it gives 160. What is its half-life, in hours?',
      a:5,unit:'hours',min:0,max:30,step:1,
      why:'640 halves to 320, then to 160. That is two half-lives in 10 hours, so one half-life is 5 hours.'},
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {c:'dt-gradient',q:'Noor draws a distance-time graph for her paper boat crossing the pond. The line is a straight, steep slope. What does that tell us?',
      opts:[{t:'The boat sailed up a steep hill',m:'dt-picture'},'The boat moved fast, at a steady speed',{t:'The boat went further than all the others',m:'dt-steep-far'}],a:1,
      why:'A steeper line means more distance in each second, so a bigger speed. A straight line means the speed stays the same. A graph is a record of how far and when, not a picture of a hill.'},
    {c:'ck-random',q:'Sami counts the clicks on the roof. He gets 18 in one minute and 31 in the next, with nothing new nearby. What does that tell us?',
      opts:['Normal: clicks are random, so counts jump about',{t:'The counter is faulty: a good one repeats the same count',m:'ck-one-count'},{t:'A radioactive source must have been hidden close by',m:'ck-needs-source'}],a:0,
      why:'Clicks come at random moments, so the count in one minute jumps about. On the roof it can be anything from about 15 to 35. That is why Zara counts for several minutes and takes the average. A source close by would give hundreds of clicks a minute.'},
    {c:'hp-temp',q:'A cup of chai cools down on the workbench. What changes about the particles in it?',
      opts:['On average they now move more slowly',{t:'They get smaller as the chai cools',m:'hp-particles-grow'},{t:'Some particles leave, so fewer remain',m:'hp-more-particles'}],a:0,
      why:'Temperature tells how fast the particles move, on average. Cooling takes energy away, so they move more slowly. They keep their size and their number.'},
    {c:'ry-stop',uses:['alpha-particle','beta-particle','gamma-ray'],q:'Zara tests a mystery capsule. A sheet of paper changes nothing. A thin sheet of aluminium cuts the clicks to background. Which kind of ray is it?',
      opts:[{t:'Alpha: the biggest lump goes through the most',m:'ry-big-through'},'Beta: paper cannot stop it, aluminium can',{t:'Gamma: it is the strongest, so nothing stops it',m:'ry-nothing-stops'}],a:1,
      why:'Paper stops alpha, so it is not alpha. Gamma goes through thin aluminium and needs thick lead to cut it down. A ray that paper cannot stop but thin aluminium can is beta. The biggest lump, alpha, is stopped soonest, not last.'}
  ],

  gadget:{id:'dice',name:'Decay Dice',line:'Back home, Khala Zara hangs a big wooden dice on the wall. “One roll: nobody can say what it will be. A hundred rolls: I can tell you about how many will be a 1, 2 or 3. Atoms are the same. And no, Mr Gurgle, it is not an egg.”'},

  /* the cliffhanger: leads into chapter 7 (starts from Zara's NO) */
  next:{
    beats:[
      {who:'narrator',say:'The game was over. Zara lifted capsule C out of the lead box with the tongs, to check its seal for Mrs Bhatti. Behind her, Sami stepped over the red line, quiet as a cat, his hand reaching out. Biscuit saw it first. Her fur stood up.'},
      {who:'sami',face:'happy',say:'It is so tiny, and it makes the counter click all by itself! Khala, can I keep one in my pocket for luck?'},
      {who:'zara',face:'worry',say:'<b>NO!</b> Not ever! Back behind the red line, Sami. Right now!'}
    ],
    teaser:'Next: why Zara said NO…'
  }
});
})();
