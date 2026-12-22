/* Physics Lab: World 5 chapter 1 of 7, "The Speck of Dust" (everything is made of atoms; elements).
   World 5 "Inside the Atom", room 5.1. The first chapter of the serial "The Case of the Clicking Counter" (the serial name lives in the engine).
   Story first, then the toy, then the words. It picks up right after the electricity serial: Noor, a magnifying glass and a speck of copper. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'atom',w:'atom',say:'AT-um',room:'5.1',mean:'The tiny building block that everything is made of. Atoms are far too small to see: millions of them fit in a row across one millimetre.',ex:'One speck of copper dust holds more atoms than there are people on Earth.',root:'From the Greek "atomos", which means "cannot be cut". Long ago, thinkers guessed that cutting something again and again must end at a last piece. Today we know that atoms have even tinier parts inside.',ur:'ایٹم',formal:'An atom is the smallest part of an element that still has the properties of that element. Atoms are about 0.1 to 0.3 nanometres across. Each atom has a tiny central nucleus made of protons and neutrons, with electrons around it. Everything is made of atoms. Atoms can pack into crystals, or join in small groups called molecules.'});
PL.word({id:'element',w:'element',say:'EL-ih-ment',room:'5.1',mean:'A substance made of only ONE kind of atom, like copper, gold or oxygen. There are about 100 different elements.',ex:'Gold is an element, because it is made only of gold atoms.',root:'From the Latin "elementum", which means a basic part or a first thing. Long ago, people used it for the basic ingredients of the whole world.',ur:'عنصر',formal:'An element is a substance made of atoms that all have the same number of protons, so all its atoms are of one kind. About 90 elements are found in nature, and about 118 are known. Atoms of different elements can join to make compounds, such as water (hydrogen and oxygen). A compound is not an element.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'sk-tiny',name:'Everything is made of tiny atoms',world:'atom',room:'5.1',
  sum:'Everything is made of atoms, and atoms are far too small to see, even with a magnifying glass or an ordinary microscope. Millions of atoms fit side by side across one millimetre. In a solid crystal such as copper they sit in neat rows and jiggle on the spot. Zoom into a speck far enough and you reach one atom, the smallest piece that is still copper. Drawing atoms as little coloured balls is only a model, a simple picture.',
  dinner:'We cut a speck of copper in half, and again, and again. Where do we have to stop, and why can we not see what is left? (At one copper atom. It is far too small for any ordinary microscope.)',
  home:'With a grown-up, look at a few grains of table salt through a magnifying glass. Most grains are tiny cubes with flat sides and sharp corners, because their atoms are stacked in neat rows. Then imagine how many atoms one grain holds. Never taste or handle powders that you do not know.'});
NEXT.concept({id:'sk-element',name:'Elements: only one kind of atom',world:'atom',room:'5.1',
  sum:'An element is a substance made of only one kind of atom, such as copper, gold or oxygen. There are about 100 elements, and each has its own kind of atom. Atoms of different elements can join together to make other things. Water is hydrogen atoms and oxygen atoms joined, so water is not an element.',
  dinner:'Is water an element? Is the oxygen we breathe one? How do you decide? (Count the kinds of atom. Water has two kinds joined, so it is not an element. Oxygen has only oxygen atoms, even though they come in pairs, so it is an element.)',
  home:'With a grown-up, look around the kitchen. Aluminium foil and a copper pot are mostly one element each. Salt, sugar and water are each made of more than one kind of atom joined together. Make two lists, with three things in each.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'sk-smooth',c:'sk-tiny',
  kid:'Lots of people think a speck of metal is smooth and solid all the way down, like a lump of clay. But zoom in far enough and it is made of tiny separate balls, packed in neat rows. They are just too small for our eyes to see.',
  parent:'Your child may think a solid is smooth and continuous, with no tiny parts inside it.',
  talk:'Ask: “A beach looks smooth from a plane. What do you see when you kneel down in the sand? What might a copper speck look like if we could get much closer?”'});
NEXT.misc({id:'sk-forever',c:'sk-tiny',
  kid:'Lots of people think you can cut copper smaller and smaller for ever, and every bit is still copper. But there is a smallest piece: ONE atom of copper. If you could cut an atom, what is left is not copper any more.',
  parent:'Your child may think matter can be divided for ever and still stay the same stuff.',
  talk:'Ask: “If we cut a chapati in half, and again, and again, how far could we go? What is the very smallest piece of copper that is still copper?”'});
NEXT.misc({id:'sk-see',c:'sk-tiny',
  kid:'Lots of people think a strong magnifying glass or a school microscope can show atoms. But atoms are hundreds of times too small for any microscope that uses light. Scientists need very special microscopes, and even then atoms look like blurry bumps.',
  parent:'Your child may think atoms can be seen with an ordinary magnifying glass or a school microscope.',
  talk:'Ask: “A school microscope can show a germ. An atom is thousands of times smaller than a germ. Can the microscope show it?”'});
NEXT.misc({id:'sk-solid-ball',c:'sk-tiny',
  kid:'Lots of people think atoms are really hard little balls, like marbles, and have colours. But the balls and colours are only a simple picture, called a model. Real atoms are far too small to have a colour, and they have even tinier parts inside. The next chapter looks inside one.',
  parent:'Your child may think atoms really are small, hard, coloured balls.',
  talk:'Ask: “A map is not the real town. What is the same, and what is different? How is a picture of an atom like a map?”'});
NEXT.misc({id:'sk-water-element',c:'sk-element',
  kid:'Lots of people think water is an element, because it looks like one plain, pure thing. But water is made of two kinds of atom joined together: hydrogen and oxygen. An element has only ONE kind of atom.',
  parent:'Your child may think any pure-looking substance, such as water, is an element.',
  talk:'Ask: “How many kinds of atom are in water? So can water be an element?”'});
NEXT.misc({id:'sk-one-atom',c:'sk-element',
  kid:'Lots of people think an element means just one single atom. But an element is a kind of stuff, like a whole speck, a wire or a balloon of oxygen. It is made of countless atoms, and every one of them is the same kind.',
  parent:'Your child may think an element means a single atom, instead of a substance made of only one kind of atom.',
  talk:'Ask: “Is a thin copper wire an element? How many atoms is it made of? Are they all the same kind?”'});
NEXT.misc({id:'sk-joined-not',c:'sk-element',
  kid:'Lots of people think atoms that are joined together can never make an element. But the oxygen we breathe has its atoms joined in pairs, and every atom is still oxygen. Only one kind of atom means an element, joined or not.',
  parent:'Your child may think an element must be made of single atoms, never atoms joined together.',
  talk:'Ask: “Two children holding hands: are they a different kind of person now? Two oxygen atoms holding hands: are they a different kind of atom?”'});
NEXT.misc({id:'sk-metals',c:'sk-element',
  kid:'Lots of people think only shiny metals, like copper and gold, are elements. But oxygen and hydrogen are gases, and carbon (in a pencil lead) is black and crumbly. They are all elements, because each has only one kind of atom.',
  parent:'Your child may think elements are always metals.',
  talk:'Ask: “The black part of a pencil is mostly the element carbon. Is it a metal? So what really makes something an element?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   One atom is drawn a quarter of a nanometre wide, so 4 atoms make a row 1 nm long (a nanometre is a millionth of a millimetre).
   The speck is 0.1 mm across. The five zoom pictures are 0.2 mm, 0.002 mm, 100 nm, 5 nm and 1 nm wide,
   with about 800 000, 8 000, 400, 20 and 4 atoms across. Before the story names them, the toy calls atoms "balls". */
var STEPS=[
  {w:'0.2 mm',n:'800 000',bar:'0.1 mm',c1:'Looks smooth and',c2:'solid. Or does it?'},
  {w:'0.002 mm',n:'8 000',bar:'0.001 mm',c1:'Lumpy and scratchy!',c2:'Not smooth at all.'},
  {w:'100 nm',n:'400',bar:'50 nm',c1:'A bumpy blur. No',c2:'balls to see yet.'},
  {w:'5 nm',n:'20',bar:'2.5 nm',c1:'Dots in neat rows!',c2:'Each one jiggles.'},
  {w:'1 nm',n:'4',bar:'0.5 nm',c1:'Tiny balls in rows!',c2:'All the same kind.'}
];

/* tiny pictures for the prediction buttons */
function pIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="12" fill="#fff6e4" stroke="#8a5530" stroke-width="4"/>',i,j,x,y;
  if(kind==='smooth'){
    s+='<ellipse cx="52" cy="57" rx="30" ry="26" fill="#a8501f"/><ellipse cx="50" cy="53" rx="30" ry="26" fill="#e48a4b"/><ellipse cx="39" cy="42" rx="11" ry="6" fill="#ffd9b0" opacity=".85"/>';
  }else if(kind==='forever'){
    s+='<circle cx="50" cy="50" r="35" fill="#e48a4b" stroke="#a8501f" stroke-width="3"/><circle cx="50" cy="50" r="23" fill="#d87a3d" stroke="#a8501f" stroke-width="3"/><circle cx="50" cy="50" r="12" fill="#c46a2f" stroke="#a8501f" stroke-width="3"/><circle cx="50" cy="50" r="5" fill="#a8501f"/>';
  }else{
    for(i=0;i<4;i++)for(j=0;j<4;j++){x=23+j*17+(i%2?8:0);y=24+i*17;s+='<circle cx="'+x+'" cy="'+y+'" r="7.5" fill="#e48a4b" stroke="#a8501f" stroke-width="2"/><circle cx="'+(x-2.2)+'" cy="'+(y-2.4)+'" r="2" fill="#ffffff" opacity=".55"/>';}
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'atom-speck',title:'The Speck of Dust',world:'atom',room:'5.1',
  concepts:['sk-tiny','sk-element'],
  words:['atom','element'],

  /* 1. the story hook: picks up from Noor and the magnifying glass. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The magnifying glass made the speck of copper look as big as a pea. It was shiny and orange-brown, and smooth as a pebble. Biscuit sat on the white card to help. Nobody had asked her to help.'},
    {who:'sami',face:'smug',say:'Easy! The speck is made of COPPER. It came off the old wire. Next question please, Noor.'},
    {who:'noor',face:'think',say:'That is like saying a house is made of house. What is the copper made of? If I cut the speck in half, and in half again, and again, where does it stop? (And my electron question is still waiting.)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'People have asked that for over two thousand years. Some said you can cut for ever. Some said there is a last piece that cannot be cut. For a very long time nobody could look, because the pieces are far too small for any glass.'},
    {who:'gurgle',face:'smug',say:'Hroo. (He looked at the speck. Then he looked at his sandwich. He decided that the sandwich was the bigger mystery.)'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'So today we use a trick! Meet my ZOOM-O-SCOPE, a pretend machine that zooms far past any microscope. Its pictures are drawn to show the idea, not real photos. A nanometre (nm) is a millionth of a millimetre.'},
    {who:'narrator',say:'It was a cardboard tube, a spare lens and a great deal of tape (left over from the Shrink-o-scope). Mr Gurgle had already eaten one corner. It still worked. Mostly.'},
    {who:'sami',face:'wow',say:'Khala, what is at the very END of the zoom? A smooth lump? Smaller and smaller specks, for ever? Or something else? Do not tell us. We will guess first!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Noor zooms in on the copper speck again and again, far past any microscope. What does she see at the very end?',
    c:'sk-tiny',truth:'balls',
    opts:[
      {k:'smooth',label:'Still a smooth lump, only bigger',icon:pIcon('smooth'),m:'sk-smooth'},
      {k:'forever',label:'Smaller and smaller copper specks, for ever',icon:pIcon('forever'),m:'sk-forever'},
      {k:'balls',label:'Tiny balls packed in neat rows',icon:pIcon('balls')}
    ]
  },
  toyTip:'Press ZOOM IN! to dive into the speck, then press Other stuff to zoom into gold, oxygen and water.',

  /* 3. the toy: a pretend magnifier, two pictures.
     Z: the copper speck, zoomed in five steps (GO runs all five; the Zoom dial stops at any one). The speck is 0.1 mm across, so it fills half of picture 1.
        Pictures are 0.2 mm, 0.002 mm, 100 nm, 5 nm and 1 nm wide, with about 800 000, 8 000, 400, 20 and 4 balls across.
     S: pick copper, gold, oxygen or water, press ZOOM IN, and see the balls it is made of, with the kinds counted.
        Copper 1 kind, gold 1 kind, oxygen 1 kind (in pairs), water 2 kinds (hydrogen and oxygen joined).
     Everything is drawn: a model, not a photo. The balls and colours are only to show the idea. */
  toy:function(api){
    var st=api.state,PI=Math.PI,TAU=PI*2;
    var LX=150,LY=178,LR=118;                         /* the lens: centre and radius (diameter 236 = the picture width) */
    var PX=292,PY=48,PW=222,PH=218;                   /* the reading panel */
    var INK='#17395c',CW='rgba(255,253,246,.95)';
    var CU='#e48a4b',CUD='#a8501f',GOLD='#f2c230',GOLDD='#9a7208',RED='#e2574c',REDD='#8f2a24',WH='#f4f7fb',WHD='#6b86a3';
    var TRANS=.9,HOLD1=1.1,HOLD=1.5,ZT=1;             /* seconds: one zoom step, rest on picture 1, rest on the others, zoom for the stuff */
    var STUFF=[
      {nm:'Copper',kinds:[['Cu','copper',CU,CUD]],real:'a copper wire',one:true,note:'In neat rows.'},
      {nm:'Gold',kinds:[['Au','gold',GOLD,GOLDD]],real:'a gold ring',one:true,note:'In neat rows.'},
      {nm:'Oxygen',kinds:[['O','oxygen',RED,REDD]],real:'a puff of gas',one:true,note:'In pairs, but all O.'},
      {nm:'Water',kinds:[['H','hydrogen',WH,WHD],['O','oxygen',RED,REDD]],real:'a glass of water',one:false,note:'Joined: 1 O and 2 H.'}
    ];
    var SAYS=[
      'Copper: <b>1 kind</b> of ball (Cu), all in neat rows. One kind only!',
      'Gold: <b>1 kind</b> of ball (Au). A different kind from copper, but still only one kind.',
      'Oxygen: <b>1 kind</b> of ball (O). They hold hands in pairs, and every ball is still O. Only one kind!',
      'Water: <b>2 kinds</b> of ball joined together: a big O and two small H. Not just one kind!'
    ];
    var seed=11,lumps=[],scr=[],specks=[],i,goBtn,modeBtn,zStep=null;
    function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
    for(i=0;i<64;i++)lumps.push({x:(rnd()-.5)*620,y:(rnd()-.5)*620,r:16+rnd()*34,t:rnd()});
    for(i=0;i<16;i++)scr.push({x:(rnd()-.5)*560,y:(rnd()-.5)*560,a:rnd()*PI,l:50+rnd()*110});
    for(i=0;i<190;i++)specks.push({x:(rnd()-.5)*520,y:(rnd()-.5)*520,r:8+rnd()*11});   /* soft bumps for the blurry picture 3 */
    ['happy','wow','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.mode='Z';st.pos=1;st.tgt=1;st.spd=1/TRANS;st.auto=false;st.hold=0;st.zDone=false;st.vis=[0,1,0,0,0,0];st.runsZ=0;
    st.stuff=1;st.sp='idle';st.sz=0;st.dt=0;st.sDone=false;st.seen={};st.runsS=0;st.gp=[];
    st.show=false;st.clock=0;st.cel=0;
    st.sv=1;st.sync=false;                            /* the number shown inside the Zoom stepper, and a flag for moving it from code */

    /* a run moves the picture by itself: move the Zoom stepper's own number too (the engine keeps it inside the control), so the two always agree */
    function syncZoom(k){
      var bs=zStep&&zStep.querySelectorAll?zStep.querySelectorAll('.step'):null,n=0;
      if(!bs||bs.length<2||typeof bs[0].onclick!=='function'||typeof bs[1].onclick!=='function')return;
      st.sync=true;
      try{while(st.sv!==k&&n++<8){if(st.sv>k){bs[0].onclick();st.sv--;}else{bs[1].onclick();st.sv++;}}}catch(e){}
      st.sync=false;
    }

    function seedGas(){
      var k,a;st.gp=[];
      for(k=0;k<3;k++){a=k*TAU/3+.5;st.gp.push({x:Math.cos(a)*46,y:Math.sin(a)*46,vx:(rnd()-.5)*130,vy:(rnd()-.5)*130,th:rnd()*TAU,w:(rnd()-.5)*2.6});}
    }
    seedGas();
    function stepGas(dt){
      var g=st.gp,k,j,p,q,d,nx,ny,dv,o,lim=LR-40;
      for(k=0;k<g.length;k++){
        p=g[k];p.x+=p.vx*dt;p.y+=p.vy*dt;p.th+=p.w*dt;d=Math.hypot(p.x,p.y);
        if(d>lim){nx=p.x/d;ny=p.y/d;dv=p.vx*nx+p.vy*ny;if(dv>0){p.vx-=2*dv*nx;p.vy-=2*dv*ny;}p.x=nx*lim;p.y=ny*lim;}
      }
      for(k=0;k<g.length;k++)for(j=k+1;j<g.length;j++){
        p=g[k];q=g[j];d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<66&&d>.01){
          nx=(q.x-p.x)/d;ny=(q.y-p.y)/d;dv=(p.vx-q.vx)*nx+(p.vy-q.vy)*ny;
          if(dv>0){p.vx-=dv*nx;p.vy-=dv*ny;q.vx+=dv*nx;q.vy+=dv*ny;}
          o=(66-d)/2;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o;
        }
      }
    }
    function setMode(m){
      st.mode=m;st.auto=false;
      if(modeBtn)modeBtn.innerHTML=m==='Z'?'🧪 Other stuff':'🔎 The copper speck';
    }
    api.cleanup=function(){st.auto=false;};

    /* what the toy says when a run is over, always with the exact numbers it showed */
    function finishZ(){
      st.runsZ++;st.cel=1.2;SFX.ding();
      api.say('Zoom 5! The picture is only <b>1 nm</b> wide, and <b>4</b> tiny balls fit across it, in neat rows (Cu is short for copper). The pictures are drawn to show the idea. Now press <b>Other stuff</b>!','zara');
      api.ran({mode:'Z',runs:st.runsZ,balls:4,width:'1 nm'});
    }
    function finishS(){
      var S=STUFF[st.stuff-1],n=0,k;
      st.seen[st.stuff]=1;for(k in st.seen)n++;
      st.runsS++;st.cel=1.2;SFX.ding();
      api.say(SAYS[st.stuff-1]+(n<4?' Try the other stuff!':' Now you have seen all four.'),'zara');
      api.ran({mode:'S',stuff:st.stuff,kinds:S.kinds.length,seen:n});
    }
    function go(){
      if(st.mode==='Z'){
        st.pos=1;st.tgt=1;st.hold=0;st.spd=1/TRANS;st.auto=true;st.zDone=false;st.vis=[0,1,0,0,0,0];syncZoom(1);SFX.whoosh();
      }else{
        st.sp='zoom';st.sz=0;st.dt=0;st.sDone=false;seedGas();SFX.whoosh();
      }
    }
    goBtn=api.button('🔍 ZOOM IN!',go,'go big');
    modeBtn=api.button('🧪 Other stuff',function(){setMode(st.mode==='Z'?'S':'Z');SFX.pop();});
    zStep=api.stepper('Zoom',1,5,1,function(v){
      if(st.sync)return;
      st.sv=v;
      if(st.mode!=='Z')setMode('Z');
      st.auto=false;st.tgt=v;st.spd=1.3;st.hold=0;SFX.pop();
    });
    api.stepper('Stuff',1,4,1,function(v){
      if(st.mode!=='S')setMode('S');
      st.stuff=v;st.sp='idle';st.sDone=false;st.sz=0;SFX.pop();
    });
    api.toggle('🔍 Show the idea',function(on){st.show=on;SFX.pop();});
    api.onPointer({down:function(x,y){if(Math.hypot(x-LX,y-LY)<LR+6)go();}});

    /* ---------- time ---------- */
    function tickZ(dt){
      var k;
      if(st.pos<st.tgt-1e-6)st.pos=Math.min(st.tgt,st.pos+dt*st.spd);
      else if(st.pos>st.tgt+1e-6)st.pos=Math.max(st.tgt,st.pos-dt*2.4);
      for(k=1;k<=5;k++)if(Math.abs(st.pos-k)<.15)st.vis[k]=1;
      if(Math.abs(st.pos-st.tgt)>1e-6){st.hold=0;if(st.pos<4.8)st.zDone=false;return;}
      st.hold+=dt;
      if(st.auto&&st.tgt<5&&st.hold>=(st.tgt===1?HOLD1:HOLD)){st.tgt++;st.hold=0;st.spd=1/TRANS;syncZoom(st.tgt);SFX.swish();}
      if(st.tgt===5&&st.hold>=.4&&!st.zDone&&st.vis[1]&&st.vis[2]&&st.vis[3]&&st.vis[4]){st.zDone=true;st.auto=false;finishZ();}
    }
    function tickS(dt){
      if(st.sp==='zoom'){st.sz+=dt/ZT;if(st.sz>=1){st.sz=1;st.sp='done';st.dt=0;}}
      else if(st.sp==='done'){st.dt+=dt;if(!st.sDone&&st.dt>=.7){st.sDone=true;finishS();}}
      stepGas(dt);
    }
    api.onTick(function(dt){
      dt=clamp(dt,.001,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.mode==='Z')tickZ(dt);else tickS(dt);
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    function outlined(s,cx,y,col,size,al){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,cx,y);
      ctx.fillStyle=col;ctx.fillText(s,cx,y);ctx.textAlign='left';
    }
    function lab(s,x,y,size,fg,bg){
      ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
      ctx.lineWidth=3;ctx.strokeStyle=bg;ctx.strokeText(s,x,y+1);ctx.fillStyle=fg;ctx.fillText(s,x,y+1);
      ctx.textAlign='left';ctx.textBaseline='alphabetic';
    }
    function sm(x,a,b){return clamp((x-a)/(b-a),0,1);}
    function blob(cx,cy,r,amp,ph){
      var k,a,rr;amp=amp||1;ph=ph||0;ctx.beginPath();
      for(k=0;k<=48;k++){a=k/48*TAU;rr=r*(1+amp*(.05*Math.sin(3*a+1+ph)+.035*Math.sin(5*a+2+ph*2)+.02*Math.sin(7*a+ph*3)));if(k)ctx.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));else ctx.moveTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));}
      ctx.closePath();
    }
    function ball(x,y,r,fill,edge,lw){
      circ(x,y,r,fill,edge,lw||2.5);
      circ(x-r*.3,y-r*.32,r*.26,'rgba(255,255,255,.5)');
    }
    /* a neat hex crystal of balls with the ball at the middle of the lens at (0,0); each ball jiggles on the spot */
    function crystal(sp,rad,ext,col,edge,sym,fg,bg,sc){
      var rows=Math.ceil(ext/(sp*.866))+1,cols=Math.ceil(ext/sp)+1,lim=(ext+rad)*(ext+rad),jg=rad>20?1.6:.7,r,c,x,y;
      for(r=-rows;r<=rows;r++)for(c=-cols;c<=cols;c++){
        x=c*sp+((r&1)?sp/2:0);y=r*sp*.866;
        if(x*x+y*y>lim)continue;
        x+=Math.sin(st.clock*5+c*1.7+r*2.3)*jg;y+=Math.cos(st.clock*4.6+c*2.9+r*1.3)*jg;
        if(rad>20)ball(x,y,rad,col,edge,2.5);else circ(x,y,rad,col,edge,1.2);
        if(sc>.85&&rad>20)lab(sym,x,y+1,20,fg,bg);
      }
    }
    /* a scene is drawn around the lens centre, scaled by sc, faded by al */
    function scene(fn,sc,al){
      ctx.save();ctx.globalAlpha=al;ctx.translate(LX,LY);ctx.scale(sc,sc);
      fn(LR/sc+14,sc);
      ctx.restore();
    }
    function rays(p){
      var n,a;ctx.strokeStyle='rgba(255,255,255,'+(.55*p)+')';ctx.lineWidth=3;ctx.lineCap='round';
      for(n=0;n<16;n++){
        a=n*TAU/16+.2;ctx.beginPath();ctx.moveTo(LX+Math.cos(a)*LR*(.4+.2*p),LY+Math.sin(a)*LR*(.4+.2*p));ctx.lineTo(LX+Math.cos(a)*LR*(.8+.18*p),LY+Math.sin(a)*LR*(.8+.18*p));ctx.stroke();
      }
    }

    /* ---------- the five pictures of the copper speck ---------- */
    function z1(){
      var n,x,y;
      ctx.fillStyle='#fff8ea';ctx.fillRect(-340,-340,680,680);
      ctx.strokeStyle='rgba(190,160,110,.35)';ctx.lineWidth=1.5;
      for(n=0;n<22;n++){x=-300+((n*97)%600);y=-300+((n*53)%600);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+26*Math.cos(n*1.9),y+26*Math.sin(n*1.9));ctx.stroke();}
      ctx.fillStyle='rgba(80,50,20,.22)';ctx.beginPath();ctx.ellipse(7,LR*.5+6,LR*.5,12,0,0,TAU);ctx.fill();
      blob(0,0,LR*.5);ctx.fillStyle=CU;ctx.fill();ctx.strokeStyle=CUD;ctx.lineWidth=3;ctx.stroke();
      ctx.fillStyle='rgba(255,236,210,.7)';ctx.beginPath();ctx.ellipse(-20,-22,19,10,-.6,0,TAU);ctx.fill();
      circ(-34,-6,4,'rgba(255,255,255,.55)');
    }
    function z2(ext){
      var n,l,tone=['#c8743a','#d58246','#bd6a31','#cf7a40'];
      ctx.fillStyle='#b4602a';ctx.fillRect(-340,-340,680,680);
      for(n=0;n<lumps.length;n++){
        l=lumps[n];if(Math.abs(l.x)>ext+l.r||Math.abs(l.y)>ext+l.r)continue;
        blob(l.x+4,l.y+5,l.r,3.2,l.t*6);ctx.fillStyle='rgba(60,25,5,.4)';ctx.fill();
        blob(l.x,l.y,l.r,3.2,l.t*6);ctx.fillStyle=tone[(l.t*4)|0];ctx.fill();ctx.strokeStyle='#7f3c14';ctx.lineWidth=2.5;ctx.stroke();
        blob(l.x-l.r*.25,l.y-l.r*.3,l.r*.45,3.2,l.t*9);ctx.fillStyle='rgba(255,225,185,.28)';ctx.fill();
      }
      ctx.strokeStyle='rgba(60,25,5,.5)';ctx.lineWidth=2.5;ctx.lineCap='round';
      for(n=0;n<scr.length;n++){l=scr[n];ctx.beginPath();ctx.moveTo(l.x,l.y);ctx.lineTo(l.x+Math.cos(l.a)*l.l,l.y+Math.sin(l.a)*l.l);ctx.stroke();}
    }
    /* picture 3: a drawn "bumpy blur" (soft dark and light bumps with no clear edges and no balls). It is made up to show the idea, not a real image. */
    function z3(ext){
      var n,b,k;
      ctx.fillStyle='#c26d36';ctx.fillRect(-340,-340,680,680);
      for(n=0;n<specks.length;n++){
        b=specks[n];if(Math.abs(b.x)>ext+b.r||Math.abs(b.y)>ext+b.r)continue;
        for(k=3;k>=1;k--){
          circ(b.x+b.r*.3,b.y+b.r*.35,b.r*k/3,'rgba(70,28,6,.12)');
          circ(b.x-b.r*.25,b.y-b.r*.3,b.r*k/3*.8,'rgba(255,225,180,.14)');
        }
      }
    }
    function z4(ext,sc){
      ctx.fillStyle='#c9753a';ctx.fillRect(-340,-340,680,680);
      crystal(LR*2/20,5.4,ext,CU,CUD,'',INK,INK,sc);
    }
    function z5(ext,sc){
      ctx.fillStyle='#c9753a';ctx.fillRect(-340,-340,680,680);
      crystal(LR*2/4,28,ext,CU,CUD,'Cu','#ffffff','#7a3a12',sc);
    }
    var ZS=[z1,z2,z3,z4,z5];

    /* ---------- the stuff: a picture of the real thing, and a picture of its balls ---------- */
    function realThing(k){
      var n,y;
      ctx.fillStyle='#fff8ea';ctx.fillRect(-340,-340,680,680);
      ctx.fillStyle='rgba(80,50,20,.18)';ctx.beginPath();ctx.ellipse(0,74,70,12,0,0,TAU);ctx.fill();
      if(k===1){
        rr2(-48,-58,96,116,12);ctx.fillStyle='#d9c6a0';ctx.fill();
        for(n=0;n<7;n++){y=-46+n*15;line2(-54,y+7,54,y-7,CUD,11);line2(-54,y+7,54,y-7,CU,7);line2(-54,y+4,54,y-10,'rgba(255,225,180,.6)',2);}
        line2(54,-46,88,-70,CU,6);line2(-54,59,-88,76,CU,6);
      }else if(k===2){
        ctx.lineCap='round';
        ctx.strokeStyle=GOLDD;ctx.lineWidth=18;ctx.beginPath();ctx.ellipse(0,8,54,38,0,0,TAU);ctx.stroke();
        ctx.strokeStyle=GOLD;ctx.lineWidth=12;ctx.beginPath();ctx.ellipse(0,8,54,38,0,0,TAU);ctx.stroke();
        ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,8,50,PI*1.05,PI*1.4);ctx.stroke();
        line2(34,-44,34,-26,'#ffd84a',4);line2(25,-35,43,-35,'#ffd84a',4);
      }else if(k===3){
        circ(0,0,64,'rgba(200,232,250,.6)','#8fb8d0',4);
        ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,50,PI*1.1,PI*1.45);ctx.stroke();
        circ(22,18,5,'rgba(255,255,255,.8)');circ(-18,24,3.5,'rgba(255,255,255,.8)');circ(8,-14,4,'rgba(255,255,255,.8)');
      }else{
        ctx.beginPath();ctx.moveTo(-42,-62);ctx.lineTo(42,-62);ctx.lineTo(32,66);ctx.lineTo(-32,66);ctx.closePath();
        ctx.fillStyle='rgba(228,243,251,.85)';ctx.fill();ctx.strokeStyle='#8fb8d0';ctx.lineWidth=4;ctx.stroke();
        ctx.beginPath();ctx.moveTo(-39,-24);ctx.lineTo(39,-24);ctx.lineTo(32,66);ctx.lineTo(-32,66);ctx.closePath();
        ctx.fillStyle='rgba(111,182,232,.7)';ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-30,-48);ctx.lineTo(-24,40);ctx.stroke();
      }
    }
    function pair(p,sc){
      var dx=Math.cos(p.th)*16,dy=Math.sin(p.th)*16;
      ball(p.x-dx,p.y-dy,17,RED,REDD,2.5);ball(p.x+dx,p.y+dy,17,RED,REDD,2.5);
      if(sc>.85){lab('O',p.x-dx,p.y-dy,22,'#ffffff','#6b1b16');lab('O',p.x+dx,p.y+dy,22,'#ffffff','#6b1b16');}
      if(st.show){ctx.strokeStyle='rgba(23,57,92,.7)';ctx.lineWidth=2.5;ctx.setLineDash([5,5]);ctx.beginPath();ctx.ellipse(p.x,p.y,36,22,p.th,0,TAU);ctx.stroke();ctx.setLineDash([]);}
    }
    function water(sc){
      var k,cx,cy,x,y,th,a,hx1,hy1,hx2,hy2;
      for(k=0;k<7;k++){
        a=k?(k-1)*PI/3+.26:0;cx=k?Math.cos(a)*68:0;cy=k?Math.sin(a)*68:0;
        x=cx+Math.sin(st.clock*.9+k*1.3)*8;y=cy+Math.cos(st.clock*.8+k*2.1)*8;th=k*1.1+Math.sin(st.clock*.5+k)*.5;
        hx1=x+Math.cos(th-.91)*27;hy1=y+Math.sin(th-.91)*27;hx2=x+Math.cos(th+.91)*27;hy2=y+Math.sin(th+.91)*27;
        ball(x,y,22,RED,REDD,2.5);
        ball(hx1,hy1,13,WH,WHD,2.5);ball(hx2,hy2,13,WH,WHD,2.5);
        if(sc>.85){lab('O',x,y,22,'#ffffff','#6b1b16');lab('H',hx1,hy1,17,INK,'#ffffff');lab('H',hx2,hy2,17,INK,'#ffffff');}
        if(st.show){ctx.strokeStyle='rgba(23,57,92,.7)';ctx.lineWidth=2.5;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc((x+hx1+hx2)/3,(y+hy1+hy2)/3,36,0,TAU);ctx.stroke();ctx.setLineDash([]);}
      }
    }
    function stuffBalls(ext,sc){
      var k=st.stuff,i;
      ctx.fillStyle=k===4?'#cfe6f5':(k===3?'#e3f1fa':'#c9753a');ctx.fillRect(-340,-340,680,680);
      if(k===1)crystal(LR*2/4,28,ext,CU,CUD,'Cu','#ffffff','#7a3a12',sc);
      else if(k===2)crystal(66,31,ext,GOLD,GOLDD,'Au','#ffffff','#6a4e00',sc);
      else if(k===3)for(i=0;i<st.gp.length;i++)pair(st.gp[i],sc);
      else water(sc);
    }

    /* ---------- the whole picture ---------- */
    function drawBack(){
      var n;
      ctx.fillStyle='#e6bd86';ctx.fillRect(0,0,520,340);
      ctx.strokeStyle='#d3a468';ctx.lineWidth=2;
      for(n=1;n<7;n++){ctx.beginPath();ctx.moveTo(0,n*52);ctx.lineTo(520,n*52);ctx.stroke();}
      ctx.strokeStyle='#a8723a';ctx.lineWidth=8;rr2(3,3,514,334,10);ctx.stroke();
    }
    function drawLens(){
      var a,f,e,k;
      /* the handle and the brass ring */
      line2(LX-(LR+6)*.707,LY+(LR+6)*.707,LX-(LR+6)*.707-36,LY+(LR+6)*.707+36,'#6b4a2a',18);
      line2(LX-(LR+6)*.707,LY+(LR+6)*.707,LX-(LR+6)*.707-36,LY+(LR+6)*.707+36,'#aa6b3a',11);
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.arc(LX+4,LY+6,LR+8,0,TAU);ctx.fill();
      circ(LX,LY,LR+6,null,'#c98a22',13);
      /* what is inside the lens */
      ctx.save();ctx.beginPath();ctx.arc(LX,LY,LR,0,TAU);ctx.clip();
      ctx.fillStyle='#ffffff';ctx.fillRect(LX-LR,LY-LR,2*LR,2*LR);
      if(st.mode==='Z'){
        a=Math.floor(st.pos+1e-6);f=st.pos-a;if(a>=5){a=5;f=0;}
        if(f<.002)scene(ZS[a-1],1,1);
        else{
          e=f*f*(3-2*f);
          scene(ZS[a-1],1+e*1.5,1-sm(e,.4,1));scene(ZS[a],.55+.45*e,sm(e,0,.6));rays(Math.sin(f*PI));
        }
      }else{
        k=st.stuff;
        if(st.sp==='idle')scene(function(){realThing(k);},1,1);
        else if(st.sp==='zoom'){
          e=st.sz*st.sz*(3-2*st.sz);
          scene(function(){realThing(k);},1+e*1.5,1-sm(e,.4,1));scene(stuffBalls,.55+.45*e,sm(e,0,.6));rays(Math.sin(st.sz*PI));
        }else scene(stuffBalls,1,1);
      }
      ctx.restore();
      circ(LX,LY,LR+1,null,'#8a5c10',3);
      ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.arc(LX,LY,LR-9,PI*1.12,PI*1.38);ctx.stroke();
    }
    /* the "show the idea" layer: a ruler bar and one ring in the speck picture, rings and rows in the stuff picture */
    function drawIdea(){
      var k,x0=LX-LR*.5,x1=LX+LR*.5,yb=LY+LR-30;
      if(!st.show)return;
      if(st.mode==='Z'){
        k=clamp(Math.round(st.pos),1,5);
        line2(x0,yb,x1,yb,INK,5);line2(x0,yb-8,x0,yb+8,INK,4);line2(x1,yb-8,x1,yb+8,INK,4);
        outlined(STEPS[k-1].bar+' long',LX,yb-14,INK,18,'center');
        if(k>=4){
          ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(LX,LY,k===5?31:8,0,TAU);ctx.stroke();ctx.setLineDash([]);
          outlined('ring = one ball',LX,LY-LR+34,INK,18,'center');
        }
      }else if(st.sp==='done'||st.sp==='zoom'){
        k=st.stuff;
        if(k<=2){
          line2(LX-100,LY,LX+100,LY,'#e2574c',3,[6,5]);
          outlined('a neat row',LX,LY-LR+34,'#b02a22',18,'center');
        }else outlined('dashed ring = joined group',LX,LY-LR+34,INK,18,'center');
      }
    }
    function drawPanel(){
      var x=PX+14,k,S,n,ky,sy;
      panel(PX,PY,PW,PH,'rgba(255,253,246,.96)','#cfae86');
      if(st.mode==='Z'){
        k=clamp(Math.round(st.pos),1,5);S=STEPS[k-1];
        txt('ZOOM '+k+' of 5',x,PY+32,22,'#7a4a12');
        txt('Picture width:',x,PY+62,17,'#46647f');
        txt(S.w,x,PY+94,28,INK);
        txt('Balls across it:',x,PY+124,17,'#46647f');
        txt('about '+S.n,x,PY+153,24,INK);
        txt(S.c1,x,PY+186,18,'#a8560a');txt(S.c2,x,PY+208,18,'#a8560a');
      }else{
        S=STUFF[st.stuff-1];
        txt(S.nm,x,PY+32,24,'#7a4a12');
        if(st.sp==='idle'){
          txt('Real size:',x,PY+64,17,'#46647f');txt(S.real,x,PY+90,18,INK);
          txt('What is it made of?',x,PY+130,18,INK);txt('Press ZOOM IN!',x,PY+158,20,'#a8560a');
        }else if(st.sp==='zoom'){
          txt('Zooming in...',x,PY+70,20,'#a8560a');
        }else{
          for(n=0;n<S.kinds.length;n++){
            sy=PY+66+n*28;circ(x+10,sy-6,10,S.kinds[n][2],S.kinds[n][3],2);
            txt(S.kinds[n][0]+' = '+S.kinds[n][1],x+28,sy,18,INK);
          }
          ky=PY+66+S.kinds.length*28+12;
          txt('Kinds of ball: '+S.kinds.length,x,ky,20,INK);
          chip(S.one?'ONE kind only':'TWO kinds joined',x-8,PY+168,'left',S.one?'#e3f4d8':'#ffe3c9',S.one?'#2e7a40':'#a8560a',20);
          txt(S.note,x,PY+204,17,'#46647f');
        }
      }
    }
    function drawHud(){
      var S=STUFF[st.stuff-1],face,s,moving,st1,st2;
      if(st.mode==='Z'){
        moving=Math.abs(st.pos-st.tgt)>1e-6;
        chip('Copper speck (drawn)',6,30,'left',CW,INK,20);
        chip(moving?'Zooming in...':(st.runsZ?'Press ZOOM IN! again':'Press ZOOM IN!'),514,30,'right',CW,INK,17);
        chip('The speck is 0.1 mm across',6,330,'left',CW,INK,17);
      }else{
        chip('Stuff (drawn)',6,30,'left',CW,INK,20);
        st1=st.sp==='idle'?'Press ZOOM IN!':(st.sp==='zoom'?'Zooming in...':S.nm+(S.one?': one kind':': two kinds'));
        chip(st1,514,30,'right',CW,INK,17);
        chip('Real size: '+S.real,6,330,'left',CW,INK,17);
      }
      chip('Tap the lens to zoom',514,286,'right','rgba(255,246,230,.9)','#7a4a12',17);
      if(st.mode==='Z')moving=Math.abs(st.pos-st.tgt)>1e-6;else moving=st.sp==='zoom';
      face=st.cel>0?'cheer':(moving?'wow':'happy');
      s=spr('biscuit',face);if(s)ctx.drawImage(s,462,292-(st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0),46,46);
    }
    api.onDraw(function(){
      var p;
      drawBack();
      drawLens();
      drawIdea();
      drawPanel();
      drawHud();
      /* a pulse to say "press me" until the first run */
      if(st.mode==='Z'&&!st.runsZ&&!st.auto&&Math.abs(st.pos-1)<.01){
        p=Math.sin(st.clock*5)*3;ctx.strokeStyle='rgba(226,87,76,.75)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(LX,LY,LR*.5+12+p,0,TAU);ctx.stroke();
      }
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E&&E.pred;
      var head=p==='balls'?'You guessed <b>tiny balls in neat rows</b>. Right!':(p==='smooth'?'You guessed <b>a smooth lump</b>. Not this time!':'You guessed <b>smaller and smaller specks</b>. Not this time!');
      return head+' At zoom 2 the drawing showed it lumpy and scratchy. By zoom 5 the picture was only <b>1 nm</b> wide, and <b>4</b> tiny balls fitted across it.';}},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Those tiny balls are {{atom|atoms}}. Everything is made of atoms: copper, chai, Biscuit, even Mr Gurgle’s sandwich. One copper atom is about a quarter of a nanometre wide, so 4 of them make a row 1 nm long.'},
    {who:'noor',face:'wow',say:'So there IS a last piece! Cut and cut, and at the end you hold ONE atom. If you could cut that, it would not be copper any more. That answers my question. (Almost. The electron is still waiting.)'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A millimetre is a million nanometres, so millions of atoms fit in a row across just 1 mm. The speck holds about a hundred thousand million million atoms (a 1 with 17 zeros). Counting one a second would take about three billion years!'},
    {who:'sami',face:'wow',say:'In neat rows, like parathas stacked on a plate! But Khala, the balls in the toy are orange. Is a copper atom really orange?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'No! Balls and colours are a model, a simple picture. Real atoms are far too small to have a colour, and they have tinier parts inside. The “particles” of the heat chapters were atoms, or small joined groups.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Every atom in the speck is a copper atom. Stuff made of only ONE kind of atom is an {{element}}. Copper, gold and oxygen are elements. There are about 100 elements, each with its own kind of atom.'},
    {who:'noor',face:'smug',say:'Water has TWO kinds of atom joined, hydrogen (a very light gas) and oxygen, so water is not an element. Oxygen gas is one: its atoms hold hands in pairs, but every atom in it is oxygen.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why can we not see atoms with a magnifying glass, or even a school microscope?',a:'Atoms are far too small. A good light microscope shows things down to about 200 nm. An atom is only about a quarter of 1 nm. Light is a {{wave}}. Its {{wavelength}} is about two thousand times longer than an atom, so light cannot make a clear picture of one. Scientists use special microscopes, with beams of {{electron|electrons}} or a super-sharp needle. Even then the atoms look like fuzzy bumps in rows, not shiny balls.'},
    {q:'But why do the copper atoms sit in neat rows?',a:'Atoms in a solid pull on each other. They settle into the tidiest way to pack, like oranges in a box. A pattern like that is called a crystal. The atoms never stop jiggling. Heat makes them jiggle faster. At about 1085 degrees Celsius the pattern breaks and the copper melts.'},
    {q:'But Khala, the heat chapters said “particles”. Are particles the same as atoms?',a:'Often, yes! In copper, each particle is one atom. In water, each particle is a little group of three atoms joined: one oxygen and two hydrogen. “Particle” is the everyday word for any tiny piece. “Atom” is the name for the smallest piece of an {{element}}. So the particle model you learned is still right. It just has a more exact name now.'},
    {q:'If there are only about 100 elements, how can there be so many different things?',a:'Atoms join in different ways, like a few kinds of building block can make a castle, a car or a ship. Water is hydrogen and oxygen. Sugar is carbon, hydrogen and oxygen. The same atoms can also join in different ways. A diamond and graphite, the black stuff in a pencil, are both made of carbon atoms and nothing else!'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'sk-tiny',uses:['atom'],q:'Everything, even a speck of dust, is made of tiny building blocks called ___.',
      bank:['atoms','cells','crystals'],a:'atoms',
      why:'Everything is made of atoms. Atoms are far too small to see. In the toy, only 4 of them fitted in a row 1 nm long.'},
    {type:'order',c:'sk-tiny',uses:['atom'],q:'Put these in order, from the BIGGEST to the SMALLEST.',
      items:['A rickshaw, about 3 metres long','A grain of rice, about 6 millimetres long','The copper speck, 0.1 millimetre across','One copper atom, about a quarter of a nanometre'],
      why:'A rickshaw is about 3 m and the rice grain about 6 mm. The speck is only 0.1 mm, and one atom is about 0.25 nm. Each one is far smaller than the one before. A millimetre is a million nanometres.'},
    {type:'teach',c:'sk-tiny',uses:['atom'],q:'(Biscuit asks: “Mrrow? In the toy the atoms are orange balls. Are real atoms little orange balls?”) What do you teach her?',
      opts:[{t:'Yes: atoms are tiny hard balls, and copper ones are orange',m:'sk-solid-ball'},'No: the balls and colours are a model, a simple picture',{t:'Yes: a good microscope shows them as tiny orange balls',m:'sk-see'}],a:1,
      why:'The balls and the colours are a model: a simple picture to show the idea. Real atoms have no colour, and they have tinier parts inside. Even the best microscopes show atoms only as fuzzy bumps. The next chapter looks inside an atom.'},
    {c:'sk-tiny',uses:['atom'],q:'Zara has a pretend knife that can cut anything. She cuts a speck of copper in half, and in half again, and again. What happens at last?',
      opts:[{t:'She can cut for ever, and every bit is still copper',m:'sk-forever'},{t:'She reaches a tiny grain that a microscope can still see',m:'sk-see'},'She reaches one atom, the smallest bit that is copper'],a:2,
      why:'There is a smallest piece of copper: one copper atom. If you could cut an atom, you would not get smaller bits of copper any more. And one atom is far too small for any ordinary microscope to show.'},
    {c:'sk-element',uses:['element'],q:'Noor asks: “What is an element?” Which answer is best?',
      opts:['Stuff made of one kind of atom, like gold',{t:'A single atom, floating all on its own',m:'sk-one-atom'},{t:'Pure stuff that looks the same, like water',m:'sk-water-element'}],a:0,
      why:'An element is a substance made of only one kind of atom, such as copper, gold or oxygen. It is not one atom: a speck has countless atoms, all the same kind. Water looks plain and pure, but it has two kinds of atom joined, so it is not an element.'},
    {type:'teach',c:'sk-element',uses:['element'],q:'(Biscuit asks: “Mrrow? I breathe oxygen, and its atoms hold hands in pairs. Is oxygen an element?”) What do you teach her?',
      opts:[{t:'No: joined atoms can never be an element',m:'sk-joined-not'},'Yes: every atom in it is an oxygen atom',{t:'No: only shiny metals can be elements',m:'sk-metals'}],a:1,
      why:'An element has only one kind of atom. In a pair of oxygen atoms, both atoms are oxygen, so oxygen is an element. Joined does not mean different. Gases such as oxygen, and black carbon in a pencil, are elements too. Elements are not only metals.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {c:'sk-tiny',q:'Noor looks at a gold ring with a strong magnifying glass. Will she see its atoms?',
      opts:[{t:'Yes, as little gold balls in rows',m:'sk-see'},'No, as atoms are far too small for it',{t:'No, as gold is smooth all the way down',m:'sk-smooth'}],a:1,
      why:'Gold is made of atoms, like everything else. They are far too small to see with a magnifying glass.'},
    {type:'num',c:'sk-tiny',q:'A row of 4 copper atoms is 1 nm long. How many copper atoms make a row 10 nm long?',
      a:40,unit:'atoms',min:0,max:100,step:1,
      why:'Each 1 nm holds 4 atoms. 10 nm is ten lots of that: 4 × 10 = 40 atoms.'},
    {c:'sk-element',q:'A lump of pure carbon is black and crumbly. It has only carbon atoms. Is carbon an element?',
      opts:['Yes: it has only one kind of atom',{t:'No: only shiny metals are elements',m:'sk-metals'},{t:'No: an element is just a single atom',m:'sk-one-atom'}],a:0,
      why:'An element is made of only one kind of atom. It does not need to be shiny, and a lump holds countless atoms.'},
    {c:'sk-element',q:'A black powder is made of copper atoms and oxygen atoms joined together. Is the powder an element?',
      opts:[{t:'Yes: it looks like one plain thing',m:'sk-water-element'},'No: it has two kinds of atom in it',{t:'No: joined atoms are never an element',m:'sk-joined-not'}],a:1,
      why:'An element has only one kind of atom. This powder has two kinds, copper and oxygen, so it is not an element.'},
  ],

  /* extra questions used later as spaced warm-ups (older worlds only; they must make sense without the toy) */
  recall:[
    {c:'hp-model',uses:['liquid'],q:'A bottle of cooking oil stands on the shelf. Oil is a liquid. What do the particles in a liquid do?',
      opts:[{t:'They are far apart and zoom about, like steam',m:'hp-liquid-far'},'They sit in a fixed pattern and jiggle on the spot','They stay close and slide past each other freely'],a:2,
      why:'In a liquid the particles stay close together, but they can slide past each other. That is why oil flows when you pour it. In steam they are far apart. In a solid they sit in a pattern.'},
    {c:'es-charge',uses:['electron'],q:'Noor rubs a plastic ruler on her woolly scarf, and the ruler now picks up tiny bits of paper. What moved between the scarf and the ruler?',
      opts:['Electrons hopped from one to the other',{t:'Positive charges slid from one to the other',m:'es-plus-moves'},{t:'New charge was made from nothing',m:'es-made'}],a:0,
      why:'Rubbing moves electrons from one thing to the other. The positive charges stay in the middle of the atoms and do not move. Charge is never made from nothing: one thing gains electrons and the other loses the same number.'},
    {c:'ec-current',uses:['battery'],q:'A battery torch slowly gets dimmer and then goes dark. Sami says the battery has run out. What has run out?',
      opts:[{t:'The electrons, which were stored inside the battery',m:'ec-pour'},'The energy that pushes the electrons round the loop',{t:'The current, which the bulb used up on the way round',m:'ec-used-up'}],a:1,
      why:'The electrons were in the wire all the time. The battery gives them energy to push them round. A flat battery has run out of that energy, not out of electrons. The bulb does not use up the current either: it is the same all the way round the loop.'},
    {c:'ws-spectrum',uses:['electromagnetic'],q:'Which waves belong to the same family as the colours of light that we can see?',
      opts:[{t:'Only the colours we can see, nothing else',m:'ws-only-visible'},{t:'Sound waves from a radio set',m:'ws-radio-sound'},'Radio waves, infrared and X-rays'],a:2,
      why:'Visible light is a small part of the electromagnetic family. Radio waves, microwaves, infrared, ultraviolet, X-rays and gamma rays are in the same family. Sound is a different kind of wave: it needs air or another material to travel through.'}
  ],

  gadget:{id:'magnifier',name:'Noor’s Magnifier',line:'Khala Zara hangs Noor’s magnifying glass on the wall, with a card in her writing: “It shows you a lot. It will never show you an atom. For that, we need big machines and bigger imagination.” Mr Gurgle peeks through it and sees one giant eye looking back: Biscuit. He flaps away.'},

  /* the cliffhanger: leads into chapter 2 (inside the atom) */
  next:{
    beats:[
      {who:'narrator',say:'That evening Zara climbed down from the loft (the storage room under the roof) with a dusty grey box. It had a little tube on a cable, and a speaker. “My old Geiger counter!” she said, and put in fresh batteries.'},
      {who:'narrator',say:'Click... click-click... click. Nothing was near it. Nobody touched it. Biscuit’s fur stood up. Mr Gurgle pecked the dial to see if it was a biscuit. Click. “Hroo.”'},
      {who:'sami',face:'worry',say:'It is BROKEN! It is clicking at nothing at all!'},
      {who:'zara',face:'think',holds:{zara:'mug'},say:'Or it is listening to something inside atoms that we cannot hear. To find out, we must look INSIDE an atom.'},
      {who:'zara',face:'happy',say:'Tomorrow we take the counter to the city museum. Dr Meher works there, and she knows atoms better than anyone I know.'}
    ],
    teaser:'An old grey box that clicks all by itself…'
  }
});
})();
