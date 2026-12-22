/* Physics Lab: World 7 "Scientist Skills", chapter 4 of 6, "The Fair Test" (variables; change ONE thing, measure one thing, keep the rest the same).
   Serial: "The Case of the Too-Good Results" (the serial name lives in the engine, so no `serial` field). World 7 "Scientist Skills", room S.1.
   Story first, then the toy, then the words. Starts from Sami's "red planes are faster" (his red plane was cut from a bigger sheet);
   ends with Mr Gurgle's scribbled list of bean heights and Zara's "A list hides patterns. A picture shows them." */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'variable',w:'variable',say:'VAIR-ee-uh-bul',room:'S.1',
  mean:'Anything in a test that can change, like the colour of a plane, the size of its paper or how hard it is thrown.',
  ex:'In Sami’s plane test, the colour was one variable and the paper size was another.',
  root:'It comes from the Latin word “variare”, which means “to change”.',
  ur:'متغیر (وہ چیز جو بدل سکتی ہے)',
  formal:'A variable is any quantity or condition in an investigation that can take different values. Variables have three jobs. The independent variable is the one the investigator changes on purpose. The dependent variable is the one that is measured, and its value depends on the change. The control variables are all the other variables, which are kept the same so that they cannot affect the result.'});
PL.word({id:'fair-test',w:'fair test',say:'FAIR test',room:'S.1',
  mean:'A test in which you change only ONE variable and keep every other variable the same, so you can trust what the result shows.',
  ex:'Painting a plane red and also cutting it from bigger paper is not a fair test of colour.',
  root:'Here “fair” means even, with no hidden advantage for either side, like a fair game of cricket.',
  ur:'منصفانہ تجربہ',
  formal:'A fair test (also called a controlled investigation) changes only the independent variable, measures the dependent variable and keeps all the control variables the same. If two or more variables change together, a difference in the result could come from any of them, so the investigator cannot say which one is the cause. A fair test can show that a variable makes no difference at all. Fair does not mean that the result is the one hoped for, and one run is still not enough: good tests are repeated.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ft-fair',name:'A fair test changes only one thing',world:'sci',room:'S.1',
  sum:'A fair test changes only ONE thing and keeps everything else the same. Then a difference in the result must come from that one thing. On Zara’s bench, plane A (blue, small paper, gentle spring) flew 4.0 m. With only the colour different, plane B also flew 4.0 m: colour made no difference. A bigger sheet gave 2.0 m more and a harder spring gave 3.0 m more. Sami was fooled because his red plane also had the big sheet. The checklist light is green when exactly one thing differs and red when two or more differ. The launcher throws exactly the same way every time, so the toy shows fairness without any wobble. The paper rule is a toy rule: real planes are messier, and real throws wobble, so real tests are also repeated.',
  dinner:'Sami’s red plane flew farther than his blue plane. Name two things, apart from the colour, that might have made the difference. How would you test the colour fairly? (Paper size, how hard it was thrown, the wind, the folds. Keep all of them the same and change only the colour.)',
  home:'Fold two paper planes in exactly the same way from two sheets of the same size. Colour one with a crayon and leave the other plain. Stand on the same spot, throw both with the same gentle push (away from people and from any edge), and measure each landing with a tape measure. Then make a third plane from a bigger sheet. What did you change this time?'});
NEXT.concept({id:'ft-roles',name:'Change one thing, measure one thing, keep the rest the same',world:'sci',room:'S.1',
  sum:'In a fair test every variable has a job. The one you CHANGE on purpose is the independent variable (here the paper size, or the colour). The one you MEASURE is the dependent variable (here how far the plane flies, in metres), because it depends on the change. All the others you KEEP the same: the control variables. A variable that looks small can still matter. On Zara’s bench a hard spring gave 3.0 m more, even more than the big sheet (2.0 m). If you forget to control one variable, you cannot tell which change did the work.',
  dinner:'You want to find out which of two biscuits goes soggy faster in cold milk. What do you change? What do you measure? Name three things you must keep the same. (Change: the kind of biscuit. Measure: the time until it goes soggy. Keep the same: the cup, the milk, how deep you dunk it.)',
  home:'Which of two kinds of paper towel soaks up more water? Cut a strip of each, the same size. Stand one end of each strip in a saucer with the same amount of water for the same 20 seconds. Measure how high the wet patch climbs with a ruler. What did you change, what did you measure, and what did you keep the same?'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ft-colour-matters',c:'ft-fair',
  kid:'Lots of people think the colour of a thing decides how far or how fast it goes, because red feels like the colour of fast things. But on Zara’s bench, with only the colour different, red and blue planes both flew 4.0 m. Paint is not a speed button.',
  parent:'Your child may think the colour of a toy changes how far or how fast it goes, often because of one unfair comparison.',
  talk:'Ask: “If we painted a toy car red, would it roll down a ramp faster? What else could make one car roll farther than another?” (The wheels, the weight, the shape, the ramp.)'});
NEXT.misc({id:'ft-change-lots',c:'ft-roles',
  kid:'Lots of people think that changing many things at once is quicker and teaches more. It is quicker, but then you cannot tell which change did it. A red plane on a big sheet flew 6.0 m, and that could be the colour OR the paper. One change at a time gives a clear answer.',
  parent:'Your child may think a test that changes several things at once teaches more, when it actually makes the cause impossible to find.',
  talk:'Ask: “If you add sugar, milk and cardamom to your chai all at once and it tastes better, which one made it better? How could you find out?”'});
NEXT.misc({id:'ft-fair-means-tie',c:'ft-fair',
  kid:'Lots of people think a test is fair only when both sides finish equal. But fair is about the SET-UP, not the result. On Zara’s bench a fair test with only the paper changed gave 4.0 m and 6.0 m, and it was still a fair test. A fair test can end in a tie or in a clear winner.',
  parent:'Your child may think “fair” means both sides get the same result, instead of meaning that only one thing was changed.',
  talk:'Ask: “In a fair race, does everybody finish at the same time? So what makes a race fair?” (The same start line, the same track, the same rules.)'});
NEXT.misc({id:'ft-fair-turns',c:'ft-fair',
  kid:'Lots of people think a fair test means everyone gets a turn, or an equal chance to win. That is the playground meaning of “fair”. In science a fair test means every variable is kept the same except ONE. It is not about turns, and it is not about who wins.',
  parent:'Your child may use “fair” in the playground sense (taking turns, equal chances) instead of the science sense (only one thing changed).',
  talk:'Ask: “In the playground, fair means taking turns. In a science test, what must we keep the same so that no plane gets a head start?”'});
NEXT.misc({id:'ft-expected-answer',c:'ft-fair',
  kid:'Lots of people think a test went wrong if it does not give the answer they hoped for, or that it was a good test because it did. But a fair test tells the truth, even when the truth is a surprise or a tie. Red and blue tied, and that was a true and useful answer.',
  parent:'Your child may judge a test by whether the result matches what they hoped for, instead of by how the test was set up.',
  talk:'Ask: “Sami hoped red would win. When the fair test gave a tie, was the test broken, or was it telling the truth? Which is more useful to know?”'});
NEXT.misc({id:'ft-small-things',c:'ft-roles',
  kid:'Lots of people think small-looking differences do not matter, so they only keep the big things the same. But on Zara’s bench a hard spring gave 3.0 m more, even more than the big sheet (2.0 m). You cannot guess which variable matters, so keep every other variable the same.',
  parent:'Your child may think only the obvious variables need to be controlled, and that little differences (like how hard something is pushed) can be ignored.',
  talk:'Ask: “Two kids race, but one starts a little way ahead. Does a small head start matter? How would you make the race fair?”'});
NEXT.misc({id:'ft-measure-what-changed',c:'ft-roles',
  kid:'Lots of people mix up what you change and what you measure. You CHANGE the independent variable on purpose (for example, the paper size). You MEASURE the dependent variable (how far the plane flies), because it depends on the change.',
  parent:'Your child may swap the variable that is changed with the variable that is measured.',
  talk:'Ask: “In our plane test, what did we change on purpose? What did we measure to see what happened?” (Change: the paper size. Measure: the distance in metres.)'});
NEXT.misc({id:'ft-change-nothing',c:'ft-roles',
  kid:'Lots of people think a fair test keeps EVERYTHING the same, even the thing you want to test. But then nothing could ever show a difference! You must change that one variable on purpose, and keep every other variable the same.',
  parent:'Your child may think a fair test means changing nothing at all, instead of changing exactly one variable.',
  talk:'Ask: “To find out whether a bigger sheet makes a plane fly farther, could we use the same sheet for both planes? What must be different?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   THE HIDDEN RULE (deterministic; the launcher throws exactly the same way every time, there is no wobble):
     distance in metres = 4 + 2 (if the paper is BIG) + 3 (if the spring is HARD). The COLOUR does nothing.
   Plane A is fixed: blue, small paper, gentle spring, so it always flies 4.0 m. The child sets plane B (colour, paper, spring).
     B differs from A in 0, 1, 2 or 3 things. The checklist light: 0 = grey "NO TEST", 1 = green "FAIR TEST", 2 or 3 = red "UNFAIR".
     colour only: B = 4.0 m (a tie)    paper only: B = 6.0 m (+2.0)    spring only: B = 7.0 m (+3.0)
     red + big paper (Sami's test): B = 6.0 m (and the light is red)    big paper + hard spring: 9.0 m
   The default set-up for B is red, small paper, gentle spring (only the colour differs: a fair test, a tie).
   The big sheet is drawn 1.4 times as wide, so about twice the area ("nearly twice as big"). It is a toy rule: real planes are more complicated.
   api.ran() fires after a throw once the child has seen the colour-only tie (a green light with only the colour different, so the prediction
   is answered by the toy itself) AND a red-light (unfair) throw. The toy is a TOY: "a big sheet adds 2 m" is a bench rule, not real physics (said in the story). */
var BASE=4,PAPER=2,SPRING=3;
function dist(sz,th){return BASE+PAPER*sz+SPRING*th;}
function f1(x){return (Math.round(x*10)/10).toFixed(1);}

/* tiny pictures for the prediction buttons: two planes landing, red lane and blue lane */
function predIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',xb,xr,lab;
  function plane(x,y,c){
    var L={b:'#8fbbe6',r:'#f19a90'},M={b:'#3f87c9',r:'#e2574c'},D={b:'#245e9c',r:'#a02a1c'};
    return '<path d="M'+x+' '+y+' L'+(x-27)+' '+(y-11)+' L'+(x-16)+' '+y+'Z" fill="'+L[c]+'" stroke="'+D[c]+'" stroke-width="1.8" stroke-linejoin="round"/>'
      +'<path d="M'+x+' '+y+' L'+(x-16)+' '+y+' L'+(x-23)+' '+(y+6)+'Z" fill="'+M[c]+'" stroke="'+D[c]+'" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  if(kind==='red'){xb=52;xr=84;lab='red wins';}
  else if(kind==='same'){xb=70;xr=70;lab='a tie';}
  else{xb=84;xr=52;lab='blue wins';}
  s+='<rect x="8" y="10" width="84" height="26" rx="6" fill="#fff6dc" stroke="#d9c9a0" stroke-width="2"/><rect x="8" y="40" width="84" height="26" rx="6" fill="#fff6dc" stroke="#d9c9a0" stroke-width="2"/>';
  s+='<path d="M12 33 H88 M12 63 H88" stroke="#d98b5f" stroke-width="3" stroke-linecap="round"/>';
  s+=plane(xb,25,'b')+plane(xr,55,'r');
  s+='<path d="M'+xb+' 12 V33 M'+xr+' 42 V63" stroke="#17395c" stroke-width="2" stroke-dasharray="3 3"/>';
  s+='<rect x="12" y="73" width="76" height="22" rx="11" fill="#fff6dc" stroke="#b89868" stroke-width="2"/><text x="50" y="89" text-anchor="middle" font-size="15" font-weight="800" fill="#17395c" font-family="Quicksand, sans-serif">'+lab+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'sci-fair',title:'The Fair Test',world:'sci',guest:'amna',scene:'school',room:'S.1',
  concepts:['ft-fair','ft-roles'],
  words:['variable','fair-test'],

  /* 1. the story hook: continues from Zara's question "what ELSE did you change?". A problem, not a lecture */
  hook:[
    {who:'amna',face:'happy',say:'Welcome to the school lab! I am Ms Amna, the science teacher, and the fair is on Friday. Zara told me about Sami’s red plane. First question, Sami: what ELSE did you change?'},
    {who:'sami',face:'wow',say:'Nothing else! Only the colour. I painted it myself, look, my fingers are still red. Red is the colour of FAST things: fire engines, race cars, chillies.'},
    {who:'noor',face:'smug',say:'Chillies do not fly, Sami. They just make you run for water. And look at your planes: the red one is a whole sheet of paper. The blue one is only half a sheet.'},
    {who:'sami',face:'worry',say:'It is only some extra paper! A little bit does not count! Khala, tell her!'},
    {who:'narrator',say:'Mr Gurgle hopped onto the red plane and sat there like a proud captain. “Hroo.” (Translation: “I am on Sami’s side. Red is a very nice colour to sit on.”) Biscuit sat on the blue plane. Nobody had asked her side.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'A detective does not argue. A detective tests. But a test must be FAIR, like a cricket match. You cannot give one team twelve players and then say they are the better team.'},
    {who:'zara',face:'cheer',say:'So for the fair I built a toy plane launcher, with simple toy rules. A spring throws the plane, gentle or hard, the same every time. No tired arms, no wind. A tape shows how far it flies. Ms Amna cleared a long table for it.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Plane A is blue, with the small sheet and the gentle spring. You set up plane B. The checklist (a list of things to check) shows a green light if your test is fair. First, change ONLY the colour.'},
    {who:'sami',face:'think',say:'Same paper, same spring, only the colour different. I say red wins. Noor says it will be a tie. Pick one, then let us throw!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Plane A is <b>blue</b> and plane B is <b>red</b>. The paper size and the spring are the same for both. <b>Only the colour is different.</b> How far will each plane fly?',
    c:'ft-fair',truth:'same',
    opts:[
      {k:'red',label:'Red flies farther',icon:predIcon('red'),m:'ft-colour-matters'},
      {k:'same',label:'They fly the same distance',icon:predIcon('same')},
      {k:'blue',label:'Blue flies farther',icon:predIcon('blue'),m:'ft-colour-matters'}
    ]
  },
  toyTip:'Press THROW BOTH and watch the light on the checklist. Then tap the three buttons to change plane B, and throw again. Try “Show the idea” too. The launcher throws exactly the same way every time.',

  /* 3. the toy: the plane test bench. Plane A is fixed (blue, small, gentle). The child sets plane B with three buttons.
     The hidden rule is in the notes above: colour does nothing, paper and spring add metres. */
  toy:function(api){
    var st=api.state,btnC,btnS,btnT;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',MUTE='#46647f',BROWN='#7a4a12',GREEN='#2e8a4f',AMBER='#b45a00',BLUE='#3f87c9',REDP='#e2574c';
    var X0=96,SC=38,START=.3,FLY=1.9,LIFT=8;
    var LANES=[{top:4,h:78,g:66,tag:'A'},{top:86,h:78,g:148,tag:'B'}];
    var ROWS=[['Colour','blue','red'],['Paper','small','big'],['Spring','gentle','hard']];
    ['happy','cheer','worry'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.col=1;st.sz=0;st.th=0;st.ph='idle';st.t=0;st.thr=null;st.runs=0;st.sawTie=false;st.sawSpring=false;st.sawUnfair=false;st.show=false;st.clock=0;
    api.cleanup=function(){st.ph='idle';};

    function nd(){return st.col+st.sz+st.th;}
    function reset(){st.ph='idle';st.t=0;st.thr=null;}
    function labels(){
      if(btnC)btnC.innerHTML='🎨 B colour: <b>'+(st.col?'red':'blue')+'</b>';
      if(btnS)btnS.innerHTML='📄 B paper: <b>'+(st.sz?'big':'small')+'</b>';
      if(btnT)btnT.innerHTML='🔧 B spring: <b>'+(st.th?'hard':'gentle')+'</b>';
    }
    function joinList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}

    function go(){
      st.thr={col:st.col,sz:st.sz,th:st.th,n:nd(),dA:dist(0,0),dB:dist(st.sz,st.th)};
      st.ph='fly';st.t=0;SFX.whoosh();
    }
    /* what Zara suggests next, so that every child sees the colour-only tie, a red light and the spring on its own */
    function nudgeFair(r){
      if(!st.sawTie)return ' Next test ONLY the colour: small paper, gentle spring, B red.';
      if(!st.sawUnfair)return r.col?' So what made Sami’s red plane win? Tap PAPER, then throw again.':(r.sz?' Now try something unfair: change the colour too.':' Now try something unfair: change two things.');
      if(!st.sawSpring)return ' Is the spring too small to matter? Test the SPRING on its own.';
      return '';
    }
    function land(){
      var r=st.thr,list=[],diff=r.dB-r.dA,msg;
      st.ph='done';st.runs++;
      if(r.col)list.push('colour');
      if(r.sz)list.push('paper');
      if(r.th)list.push('spring');
      if(r.n===0){
        msg='Nothing was different, so both planes flew <b>'+f1(r.dA)+' m</b>. A test needs ONE change. Tap a button to change plane B.';
        SFX.almost();
      }else if(r.n===1){
        SFX.ding();
        if(r.col)st.sawTie=true;
        if(r.th)st.sawSpring=true;
        if(r.col)msg='Green light! Only the colour was different, and both planes flew <b>'+f1(r.dA)+' m</b>: a tie. Colour made no difference.'+nudgeFair(r);
        else if(r.sz)msg='Green light! Only the paper was different. A flew <b>'+f1(r.dA)+' m</b> and B flew <b>'+f1(r.dB)+' m</b>, so the big sheet gave <b>'+f1(diff)+' m</b> more.'+nudgeFair(r);
        else msg='Green light! Only the spring was different. A flew <b>'+f1(r.dA)+' m</b> and B flew <b>'+f1(r.dB)+' m</b>, so the hard spring gave <b>'+f1(diff)+' m</b> more.'+nudgeFair(r);
      }else{
        SFX.almost();
        msg='Red light! <b>'+r.n+' things</b> were different ('+joinList(list)+'). B flew <b>'+f1(r.dB)+' m</b> and A flew <b>'+f1(r.dA)+' m</b>, but which change did it?'+((r.col&&r.sz&&!r.th)?' This is just like Sami’s test!':'')+' Change things back to get a green light.'+(!st.sawTie?' Then test ONLY the colour.':(!st.sawSpring?' Then test the SPRING on its own.':''));
        st.sawUnfair=true;
      }
      api.say(msg,'zara');
      if(st.sawTie&&st.sawUnfair)api.ran({n:r.n,dA:r.dA,dB:r.dB,col:r.col,sz:r.sz,th:r.th});
    }

    btnC=api.button('🎨 B colour',function(){st.col=1-st.col;labels();reset();},'sm');
    btnS=api.button('📄 B paper',function(){st.sz=1-st.sz;labels();reset();},'sm');
    btnT=api.button('🔧 B spring',function(){st.th=1-st.th;labels();reset();},'sm');
    api.button('▶ THROW BOTH',go,'go big');
    api.toggle('💡 Show the idea',function(on){st.show=on;});
    labels();

    api.onTick(function(dt){
      dt=Math.min(dt,.05);st.clock+=dt;
      if(st.ph==='fly'){st.t+=dt;if(st.t>=START+FLY)land();}
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function paper(x,y,s,ang,col){
      var dk=shade2(col,-55);
      ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineWidth=2/s;ctx.strokeStyle=dk;
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-38,-15);ctx.lineTo(-23,-1);ctx.closePath();ctx.fillStyle=shade2(col,40);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-23,-1);ctx.lineTo(-33,8);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.stroke();
      ctx.restore();
    }
    /* where the nose of a plane is, u = 0 (on the launcher) to 1 (landed) */
    function posOf(ground,s,d,u){
      var yR=ground-22-8*s,yL=ground-8*s,e=1-(1-u)*(1-u),de=2*(1-u),
          x=X0+d*SC*e,y=yR+(yL-yR)*u-LIFT*Math.sin(Math.PI*u),
          dx=d*SC*de,dy=(yL-yR)-LIFT*Math.PI*Math.cos(Math.PI*u),a=clamp(Math.atan2(dy,Math.max(dx,1)),-.35,.5);
      if(u>.85)a*=1-(u-.85)/.15;
      return {x:x,y:y,a:a};
    }
    function uNow(){return st.ph==='idle'?0:(st.ph==='done'?1:clamp((st.t-START)/FLY,0,1));}
    function drawLane(L,hard,fill){
      var m,x;
      ctx.save();rr2(6,L.top,508,L.h,10);ctx.clip();
      ctx.fillStyle='rgba(255,253,246,.62)';ctx.fillRect(6,L.top,508,L.h);
      ctx.fillStyle='#d98b5f';ctx.fillRect(6,L.g,508,L.top+L.h-L.g);
      ctx.fillStyle='#b9683e';ctx.fillRect(6,L.g,508,3);
      for(m=2;m<=10;m+=2){x=X0+m*SC;line2(x,L.top,x,L.g,'rgba(23,57,92,.14)',2);}
      line2(X0,L.top,X0,L.g,GREEN,3,[6,4]);
      ctx.restore();
      rr2(6,L.top,508,L.h,10);ctx.strokeStyle='#cfae86';ctx.lineWidth=2;ctx.stroke();
      /* the launcher: a wooden box with a spring (a tight spring is a hard push) */
      rr2(22,L.g-22,78,22,5);ctx.fillStyle='#a8683a';ctx.fill();ctx.strokeStyle='#7a4a1a';ctx.lineWidth=2;ctx.stroke();
      rr2(22,L.g-22,78,6,3);ctx.fillStyle='#c98a4f';ctx.fill();
      var n=hard?9:4,x0=30,x1=92,yc=L.g-8,k,pass;
      for(pass=0;pass<2;pass++){
        ctx.beginPath();ctx.moveTo(x0,yc);
        for(k=0;k<n*2;k++)ctx.lineTo(x0+(x1-x0)*(k+.5)/(n*2),yc+(k%2?4:-4));
        ctx.lineTo(x1,yc);ctx.lineJoin='round';ctx.strokeStyle=pass?'#e8edf2':'#6b7480';ctx.lineWidth=pass?2:4.5;ctx.stroke();
      }
      circ(22,L.top+17,11,fill);txt(L.tag,22,L.top+23,17,'#ffffff','center');
    }
    function drawFlyer(L,s,col,d,fill,fg){
      var u=uNow(),p=posOf(L.g,s,d,u),k;
      if(u>0){for(k=0;k<u;k+=.06){var q=posOf(L.g,s,d,k);circ(q.x-6,q.y+1,2.2,'rgba(23,57,92,.32)');}}
      paper(p.x,p.y,s,st.ph==='done'?0:p.a,col);
      if(st.ph==='done')chip(f1(d)+' m',p.x+12,L.g-16,'left',fill,fg,18);
    }
    function drawTape(){
      var m,x;
      rr2(40,168,466,12,3);ctx.fillStyle='#f2d27a';ctx.fill();ctx.strokeStyle='#b78a1a';ctx.lineWidth=2;ctx.stroke();
      for(m=0;m<=10;m++){
        x=X0+m*SC;line2(x,168,x,168+(m%2?6:11),'#6b4a2a',2);
        if(m%2===0)txt(String(m),x,197,17,INK,'center');
      }
      txt('metres',12,197,17,MUTE,'left');
      if(st.show){ctx.strokeStyle='rgba(255,138,31,'+(.55+.35*Math.sin(st.clock*4))+')';ctx.lineWidth=3;rr2(37,165,472,18,5);ctx.stroke();}
    }
    function tick(x,y){ctx.strokeStyle=GREEN;ctx.lineWidth=3.5;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x-2,y+5);ctx.lineTo(x+7,y-6);ctx.stroke();}
    /* "differs" is neutral amber, not a red cross: exactly ONE difference is what a fair test wants */
    function diamond(x,y){ctx.beginPath();ctx.moveTo(x,y-7);ctx.lineTo(x+7,y);ctx.lineTo(x,y+7);ctx.lineTo(x-7,y);ctx.closePath();ctx.fillStyle=AMBER;ctx.fill();}
    function drawTable(){
      var cfg=[st.col,st.sz,st.th],i,y,diff;
      panel(6,204,320,104,CREAM,'#cfae86');
      circ(104,222,11,BLUE);txt('A',104,228,17,'#ffffff','center');
      circ(172,222,11,st.col?REDP:BLUE);txt('B',172,228,17,'#ffffff','center');
      for(i=0;i<3;i++){
        y=250+i*24;diff=cfg[i]===1;
        if(i)line2(14,y-18,318,y-18,'rgba(184,152,104,.35)',1.5);
        txt(ROWS[i][0],12,y,18,INK,'left');
        txt(ROWS[i][1],82,y,18,MUTE,'left');
        txt(ROWS[i][1+cfg[i]],150,y,18,diff?AMBER:MUTE,'left');
        if(st.show){
          if(diff)chip('CHANGE',234,y,'left','#d9ecff','#245e9c',17);
          else chip('KEEP',234,y,'left','#e3f4d8','#2e6b2e',17);
        }else if(diff){diamond(228,y-6);txt('differs',242,y,18,AMBER,'left');}
        else{tick(228,y-6);txt('same',242,y,18,GREEN,'left');}
      }
    }
    function drawLamp(){
      var n=nd(),col,dk,head,sub,hc,g;
      panel(332,204,182,104,CREAM,'#cfae86');
      if(n===0){col='#c9c3b8';dk='#8e887c';head='NO TEST';hc=MUTE;sub='nothing differs';}
      else if(n===1){col='#3cb371';dk='#1f7a4a';head='FAIR TEST';hc='#1f7a4a';sub='one thing differs';}
      else{col='#e2574c';dk='#a02a1c';head='UNFAIR';hc='#c43d2e';sub=n+' things differ';}
      if(n>0){g=ctx.createRadialGradient(423,224,4,423,224,30);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,255,255,0)');ctx.globalAlpha=.55;ctx.fillStyle=g;ctx.beginPath();ctx.arc(423,224,30,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
      circ(423,224,14,col,dk,3);circ(418,219,4,'rgba(255,255,255,.7)');
      txt(head,423,262,20,hc,'center');
      txt(sub,423,283,17,INK,'center');
      if(st.show)txt('measure: distance',423,302,17,BROWN,'center');
    }
    function caption(){
      var r=st.thr,d;
      if(st.ph==='fly')return 'Whoosh! Watch both planes…';
      if(st.ph==='done'){
        d=r.dB-r.dA;
        if(r.n===0)return 'Both planes flew '+f1(r.dA)+' m';
        return d===0?'A tie! Both flew '+f1(r.dA)+' m':'Plane B flew '+f1(d)+' m farther';
      }
      if(st.show)return 'CHANGE one. KEEP the rest. MEASURE the distance.';
      return st.runs?'Change plane B, then throw again':'Press THROW BOTH and watch!';
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340),r=st.thr,u=uNow(),bcol=st.col?REDP:BLUE,gf,face,s,bfill,bfg;
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      drawLane(LANES[0],false,BLUE);
      drawLane(LANES[1],!!st.th,bcol);
      /* the flyers: after a throw they use the settings that were thrown */
      drawFlyer(LANES[0],1,BLUE,dist(0,0),'#d9ecff','#245e9c');
      if(r){
        bcol=r.col?REDP:BLUE;
        bfill=r.col?'#ffd9d3':'#d9ecff';bfg=r.col?'#a02a1c':'#245e9c';
        drawFlyer(LANES[1],r.sz?1.4:1,bcol,r.dB,bfill,bfg);
      }else{
        paper(posOf(LANES[1].g,st.sz?1.4:1,0,0).x,posOf(LANES[1].g,st.sz?1.4:1,0,0).y,st.sz?1.4:1,0,bcol);
      }
      drawTape();
      drawTable();
      drawLamp();
      face='happy';
      if(st.ph==='done'&&r)face=r.n===1?'cheer':(r.n>=2?'worry':'happy');
      s=spr('gurgle',face);
      if(s)ctx.drawImage(s,468,8,40,40);
      chip(caption(),260,329,'center','rgba(255,236,196,.97)',BROWN,18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{},head,tail='';
      head=p==='same'?'You guessed <b>a tie</b>. Right!':(p==='red'?'You guessed <b>red</b>. Not this time!':'You guessed <b>blue</b>. Not this time!');
      if(typeof L.dB==='number')tail=L.n===0?' Your last throw had nothing different: both planes flew <b>'+f1(L.dA)+' m</b>.':' Your last throw: A flew <b>'+f1(L.dA)+' m</b> and B flew <b>'+f1(L.dB)+' m</b>, with '+L.n+(L.n===1?' thing':' things')+' different ('+(L.n===1?'a green light':'a red light')+').';
      return head+' With only the colour different, both planes flew <b>4.0 metres</b>. The paint made no difference.'+tail;}},
    {who:'noor',face:'smug',say:'A tie is not boring, Sami. It is the TRUTH. A fair test can give a surprise, and it still counts. On this bench, colour does not change how far the planes fly.'},
    {who:'sami',face:'worry',say:'But my red plane DID fly farther at home! If it was not the paint, what made it win?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Look at the checklist. Your red plane ALSO used the big sheet. On my toy bench, with the same spring, a big sheet gave B <b>6.0 m</b>, in red or in blue. That is <b>2.0 m</b> more than A. Real planes are messier: test them.'},
    {who:'zara',face:'cheer',say:'You changed TWO things at once, so you could not tell which one mattered. Anything that can change in a test is a {{variable}}. A {{fair-test|fair test}} changes only ONE variable and keeps all the others the same.'},
    {who:'amna',face:'think',say:'In my class we say it like a song: change ONE thing, measure ONE thing, keep everything else the same. Now write that in your notebook!'},
    {who:'noor',face:'smug',say:'In the paper test, you CHANGE the paper: the <b>independent</b> variable. You MEASURE the distance, which depends on the paper: the <b>dependent</b> variable. You KEEP colour and spring the same: the <b>control</b> variables.'},
    {who:'sami',face:'think',say:'But the spring is only a little push. Is that not too small to matter?'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'On the bench, with only the spring different, B flew <b>7.0 m</b>, which is <b>3.0 m</b> more than A. That beats the big sheet. Never guess which variables are small. Keep ALL the others the same.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'Why not change lots of things at once? It would be much quicker!',a:'It is quicker, but you learn nothing clear. Say you add sugar, milk and cardamom to your chai all at once, and it tastes better. Which one did it? You cannot tell! If you want to test three things, do three fair tests.'},
    {q:'But I can never keep EVERYTHING the same. Wind, tiny bends in the paper… What then?',a:'Nobody can make everything perfect. Scientists keep the important variables the same and pick a calm place. Then they repeat the test and take the {{mean}} (the average). My launcher is a toy with no wobble. Real planes wobble.'},
    {q:'I said red planes are FASTER. Why did the bench only measure how far they flew?',a:'Good catch! Farther is not the same as faster. 6 metres in 3 seconds is slower than 4 metres in 1 second. To say “faster”, you need the {{distance}} AND the {{time}}, which give the {{speed}}. We measured only distance, so we say “farther”.'},
    {q:'If colour does nothing for a plane, does colour never matter?',a:'Sometimes it does! On my bench, paint made no difference to the planes. But a black mug {{absorb|absorbs}} more of the Sun’s {{infrared}} than a shiny silver one, so it warms up faster. Test each variable in its own fair test. Never guess.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'ft-roles',uses:['variable'],q:'Sami rolls two toy rickshaws down a ramp and MEASURES how far each one rolls. The distance is the ___ variable.',
      bank:[{t:'independent',m:'ft-measure-what-changed'},'dependent','control'],a:'dependent',
      why:'The distance depends on what Sami changed, so it is the dependent variable. The one he changes on purpose is the independent variable. The ones he keeps the same are the control variables.'},
    {c:'ft-fair',uses:['fair-test'],q:'What makes a plane test a FAIR test?',
      opts:[{t:'Both planes must fly the same distance',m:'ft-fair-means-tie'},{t:'Every plane gets its turn to be thrown',m:'ft-fair-turns'},'Only one thing differs between them'],a:2,
      why:'In a fair test only ONE thing differs and everything else is kept the same. It is about how the test is set up, not about turns or who wins. A fair test can end in a tie or with a clear winner.'},
    {type:'teach',c:'ft-roles',q:'(Biscuit asks: “Mrrow? I want to test big paper against small paper. I will give the big plane the HARD spring. A spring is a tiny thing, yes?”) What do you teach her?',
      opts:['No. Keep the spring the same for both planes',{t:'Yes. A spring is too small a thing to matter',m:'ft-small-things'},{t:'No. Use the same paper for both, so nothing differs',m:'ft-change-nothing'}],a:0,
      why:'On the bench, a hard spring gave 3.0 m more, even more than the big sheet (2.0 m). So the spring is NOT too small to matter. To test the paper, change only the paper. Same paper for both would test nothing.'},
    {c:'ft-fair',q:'Noor paints one of two matching paper boats red. Both cross the pond. Only the colour is different. Both take exactly 10 seconds. What does this show?',
      opts:[{t:'The test went wrong, because red should win',m:'ft-expected-answer'},'Colour made no difference in this test',{t:'Red is better, but the water hid it',m:'ft-colour-matters'}],a:1,
      why:'Only the colour was different, and the boats took the same time. So colour made no difference in this test. A fair test tells the truth even when it is a surprise. A tie is a real answer, not a broken test.'},
    {type:'order',c:'ft-fair',q:'Sami wants to test whether the PAPER SIZE changes how far a plane flies. Put his steps in order.',
      items:['Choose to change only the paper size','Keep the colour and the spring the same','Throw both planes','Measure how far each one flew'],
      why:'First decide the ONE thing to change. Then keep every other variable the same, so the test is fair. Only then throw the planes. Measuring the distances comes last, because there is nothing to measure before the throw.'},
    {type:'fill',c:'ft-roles',uses:['variable'],q:'In a fair test, you change ___ variable on purpose and keep the others the same.',
      bank:[{t:'every',m:'ft-change-lots'},{t:'no',m:'ft-change-nothing'},'one'],a:'one',
      why:'Change exactly ONE variable. If you change no variable, nothing differs and you learn nothing. If you change every variable, you cannot tell which change did it.'}
  ],

  more:[
    {c:'ft-fair',q:'Sami wants to know if a bigger sail makes a toy boat faster. The boat with the bigger sail also has a different shape. He says the test is fair because each boat gets three goes. Is he right?',
      opts:[{t:'Yes: equal turns are what make a test fair',m:'ft-fair-turns'},'No: more than one thing differs between the boats',{t:'Yes, as long as the race ends in a tie',m:'ft-fair-means-tie'}],a:1,
      why:'A fair test changes only ONE thing. These boats differ in sail AND shape, so we could not tell which one mattered. Equal turns cannot fix that.'},
    {c:'ft-fair',q:'In a fair test, Noor changes only the shape of a paper boat. She hoped the new shape would cross the pond sooner, but it takes longer. What does this mean?',
      opts:['The result still counts: the new shape took longer',{t:'The test was spoilt, as she did not get her wish',m:'ft-expected-answer'},{t:'The boat’s colour must have slowed it down',m:'ft-colour-matters'}],a:0,
      why:'Only the shape was different, so the shape made the difference. A fair test tells the truth, even when it is not what you hoped.'},
    {c:'ft-roles',q:'Noor tests whether the size of a toy parachute changes how long it takes to fall. What should she MEASURE?',
      opts:[{t:'The size of each parachute she made',m:'ft-measure-what-changed'},'The height she drops each one from','The time each parachute takes to fall'],a:2,
      why:'She changes the size on purpose, and she measures the fall time, which depends on it. The drop height is kept the same.'},
    {c:'ft-roles',q:'Sami tests which of two balls bounces higher. He drops one from a little higher than the other. “It is only a little,” he says. What should he do?',
      opts:[{t:'Carry on: a small difference cannot matter',m:'ft-small-things'},'Drop both balls from exactly the same height',{t:'Use the very same ball for both of the drops',m:'ft-change-nothing'}],a:1,
      why:'Even a small difference in height can change the bounce, so keep the height the same. The ball is the one thing he is testing, so that must change.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only (chapters 2 and 3 of this world, and the main chain), and must make sense without the toy */
  recall:[
    {type:'num',c:'sp-speed',uses:['speed','distance','time'],q:'Mr Gurgle flies 5 metres every second. How far does he fly in 4 seconds? Dial the metres.',
      a:20,unit:'metres',min:0,max:40,step:1,wrong:{'9':'sp-add-not-multiply'},
      why:'5 metres, four times: 5 × 4 = 20 metres. Adding (5 + 4 = 9) does not count how many 5-metre steps he took.'},
    {type:'num',c:'rp-repeat',uses:['mean'],q:'Noor times a toy tortoise crossing the classroom three times: 7 s, 9 s and 11 s. What is the mean time? Dial the seconds.',
      a:9,unit:'seconds',min:0,max:40,step:1,wrong:{'27':'rp-no-divide','11':'rp-pick-best'},
      why:'Add the three times: 7 + 9 + 11 = 27 s. Then divide by 3, the number of times: 27 ÷ 3 = 9 s. The total is not the mean, and the biggest time is not either.'},
    {c:'pd-length',uses:['pendulum'],q:'Noor hangs a stone on a string to make a pendulum. She wants one full swing to take LESS time. What should she change?',
      opts:[{t:'Use a heavier stone',m:'pd-heavy-faster'},'Use a shorter string',{t:'Pull the stone back a little farther',m:'pd-wide-faster'}],a:1,
      why:'A shorter string gives a shorter time for one swing. A heavier stone makes no difference, and neither does a slightly wider swing. The length of the string is what changes the time.'},
    {c:'dt-gradient',q:'Noor draws a distance-time graph of Mr Gurgle’s walk across the classroom floor. For ten seconds the line is flat. What was he doing?',
      opts:['Standing still',{t:'Walking very slowly',m:'dt-flat-slow'},{t:'Walking along flat ground',m:'dt-picture'}],a:0,
      why:'A flat line means the distance did not change, so he was standing still. Walking slowly would make a gentle slope that still climbs. A graph is not a picture of the ground.'}
  ],

  gadget:{id:'checklist',name:'Fair Test Checklist',line:'Back home, Khala Zara pins a long checklist beside the plane launcher. “Change ONE thing. Measure one thing. Keep the rest the same,” she reads. “And a pigeon sitting on the plane is a variable, Mr Gurgle. Kindly get off.”'},

  /* the cliffhanger: leads into chapter 5, graphs (Gurgle's list of bean heights) */
  next:{
    beats:[
      {who:'narrator',say:'Sami swapped the colours, just to be sure: the big plane blue, the small plane red. The big plane still flew farther. He sighed. “My paint has no superpowers.” Biscuit curled up in the paint box and agreed.'},
      {who:'narrator',say:'A loud flapping! Mr Gurgle landed on the lab table and dropped a crumpled paper on Zara’s lap. It was covered in scribbled numbers, with a feather stuck on. “Hroo.” (Translation: “My fair entry. Gold Seed beans. You are welcome.”)'},
      {who:'noor',face:'think',say:'These must be the heights of his Gold Seed beans. But it is just a long list of numbers. I cannot see any pattern in a list. Can you?'},
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'A list hides patterns. A picture shows them. I will pin it up in the library, so we can all see it. And Mr Gurgle, please do NOT sit on the numbers.'}
    ],
    teaser:'What is hiding in Gurgle’s list?'
  }
});
})();
