/* Physics Lab: World 5 chapter 2 of 7, "Inside the Atom" (the nucleus, protons, neutrons and electrons; the protons decide the element; plus and minus decide the charge).
   World 5 "Inside the Atom", room 5.1.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'nucleus',w:'nucleus',say:'NYOO-klee-us',room:'5.1',mean:'The tiny, heavy middle of an atom. The protons and the neutrons are packed together in it.',ex:'If the nucleus were a pea, the whole atom around it would be as wide as ten football pitches.',root:'From a Latin word that means the kernel: the small hard part inside a nut. The nucleus is the small hard part in the middle of an atom.',ur:'مرکزہ',formal:'The nucleus is the very small, dense, positively charged centre of an atom. It contains the protons and the neutrons, and it holds almost all of the atom’s mass. It is about 100 000 times smaller across than the atom itself. The electrons move around outside it.'});
PL.word({id:'proton',w:'proton',say:'PROH-ton',room:'5.1',mean:'A tiny piece in the nucleus with a positive (+) charge. The number of protons decides which element an atom is.',ex:'A helium atom has 2 protons, and a carbon atom has 6 protons.',root:'From the Greek word "protos", which means first. The simplest atom, hydrogen, has just one proton in its middle.',ur:'پروٹان',formal:'A proton is a particle in the nucleus with a charge of +1. The number of protons in an atom is called its proton number (or atomic number), and it decides which element the atom is. A neutral atom has as many electrons as protons.'});
PL.word({id:'neutron',w:'neutron',say:'NYOO-tron',room:'5.1',mean:'A tiny piece in the nucleus with no charge at all. It is about as heavy as a proton.',ex:'A neutron has no charge, so adding one does not change the charge of an atom.',root:'From “neutral”, which means taking neither side: no plus and no minus. Tiny pieces often end in “-on”, like proton and electron.',ur:'نیوٹران',formal:'A neutron is a particle in the nucleus with no charge (0). It is about as heavy as a proton, and about 2000 times heavier than an electron. Atoms of the same element can have different numbers of neutrons.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'ni-parts',name:'Inside the atom: a tiny nucleus, with electrons around it',world:'atom',room:'5.1',
  sum:'An atom has a tiny nucleus in the middle. It is made of protons (positive) and neutrons (no charge) packed together. The electrons (negative) whizz around it. The nucleus is about 100 000 times smaller across than the atom, so an atom is mostly empty space. A picture of an atom is a model, not a photo.',
  dinner:'If the nucleus of an atom were a pea, how wide would the atom be, and what is in between? (About 1 km, ten football pitches. In between there is only empty space, with the electrons far out at the edge.)',
  home:'With a grown-up, take a pea to a park or a long straight road. Put the pea on the ground: that is the nucleus. Now walk away from it for about 6 minutes. You have reached the edge of the atom (about 500 metres). Almost all of the space you crossed is empty.'});
NEXT.concept({id:'ni-count',name:'Counting pieces: the protons decide the element, the electrons decide the charge',world:'atom',room:'5.1',
  sum:'The number of protons decides which element an atom is. A neutral atom has as many electrons as protons, so the plus and the minus cancel. Take an electron away and the atom is left positive. Add one and it is negative. Neutrons have no charge, so they change neither the element nor the charge.',
  dinner:'An atom has 8 protons and 9 electrons. Which element is it, and is it neutral, positive or negative? (8 protons is oxygen. 8 plus and 9 minus leaves one extra minus, so it is negative.)',
  home:'Make an atom kit in the kitchen: red lentils for protons, white beans for neutrons, rice grains for electrons. Build helium with 2 lentils, 2 beans and 2 rice grains. Add one lentil and one rice grain to make lithium. Then take one rice grain away. What charge has your lithium now? (Positive: 3 plus and only 2 minus.)'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'ni-electrons-decide',c:'ni-count',
  kid:'Lots of people think the blue beads, the electrons, decide which element an atom is. But in the toy, adding or taking away a blue bead never changed the name. It only changed the charge. The RED beads, the protons, decide the element.',
  parent:'Your child may think the number of electrons decides the element, perhaps because the electrons are the outside part we meet first.',
  talk:'Ask: “A helium atom has 2 protons. If it loses an electron, is it still helium? What would you have to change to make it lithium?” (Yes, still helium. Add a proton.)'});
NEXT.misc({id:'ni-neutrons-decide',c:'ni-count',
  kid:'Lots of people think any extra bead in the middle makes a new element. But grey beads, the neutrons, have no charge, and in the toy the name stayed the same however many you added. Only the number of protons changes the element.',
  parent:'Your child may think adding a neutron, or any piece in the middle, turns an atom into a different element.',
  talk:'Ask: “If we add a neutron to a carbon atom, what do we get? What would we have to change to make a different element?” (Still carbon. Change the protons.)'});
NEXT.misc({id:'ni-solid-ball',c:'ni-parts',
  kid:'Lots of people picture an atom as a tiny solid ball, like a marble. But an atom is mostly empty space. If the nucleus were a pea, the atom would be about 1 km across, with the electrons whizzing far out at the edge.',
  parent:'Your child may think an atom is a tiny solid ball with no empty space in it.',
  talk:'Ask: “If an atom is mostly empty space, why does a table feel hard?” (The electrons of your hand push on the electrons of the table.)'});
NEXT.misc({id:'ni-big-middle',c:'ni-parts',
  kid:'Lots of people think the nucleus is a big part of the atom. But it is far, far smaller: about 100 000 times smaller across than the whole atom. Pictures draw it far too big, or you could not see it at all.',
  parent:'Your child may think the nucleus fills most of the atom, instead of being a tiny speck in the middle of mostly empty space.',
  talk:'Ask: “If the nucleus were a pea, how far away would the electrons be?” (About 500 metres, which is why a picture cannot show it to scale.)'});
NEXT.misc({id:'ni-count-all',c:'ni-count',
  kid:'Lots of people count every piece in the middle to find the electrons. But neutrons have no charge, so they need no electron partner. In the toy, the charge only depends on the protons and the electrons: 2 protons and 2 electrons gave neutral, whatever the neutrons were.',
  parent:'Your child may think a neutral atom has as many electrons as protons plus neutrons together.',
  talk:'Ask: “Which pieces have a charge? So which pieces have to match to make the atom neutral?” (Protons and electrons.)'});
NEXT.misc({id:'ni-neutron-balance',c:'ni-count',
  kid:'Lots of people think the neutrons balance out an extra plus, so the atom is neutral. But a neutron has no charge, so it can balance nothing. Only an electron, which is minus, can cancel a proton, which is plus.',
  parent:'Your child may think neutrons cancel out extra positive charge, instead of having no charge at all.',
  talk:'Ask: “Is a neutron plus, minus or neither? So can it cancel a proton?” (Neither. No.)'});
NEXT.misc({id:'ni-lost-negative',c:'ni-count',
  kid:'Lots of people think losing an electron makes an atom negative, because something was taken away. But an electron is itself NEGATIVE. Take one away and there is more plus than minus left, so the atom turns positive.',
  parent:'Your child may think an atom that loses an electron becomes negative, instead of positive.',
  talk:'Ask: “Electrons are minus. If an atom loses one, does it have more plus or more minus left over?” (More plus.)'});
NEXT.misc({id:'ni-photo',c:'ni-parts',
  kid:'Lots of people think the picture of an atom, with electrons on neat rings, is a photo. But it is a model: a simple picture that helps us think. Real electrons are not tiny planets on rails, and the real middle is far smaller than the picture shows.',
  parent:'Your child may think the usual drawing of an atom is a photograph of what an atom really looks like.',
  talk:'Ask: “Why do scientists draw models of atoms if they are not exact? What is a model good for?” (It helps us think and predict. It is simpler than the real thing.)'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
/* The toy: 1 to 10 protons (red), 0 to 10 neutrons (grey), 0 to 12 electrons (blue). The name comes from the protons ONLY: 1 hydrogen, 2 helium, 3 lithium,
   4 beryllium, 5 boron, 6 carbon, 7 nitrogen, 8 oxygen, 9 fluorine, 10 neon. The charge is protons minus electrons: 0 is neutral, more protons is positive,
   more electrons is negative. Neutrons never change the name or the charge. The pea picture says: nucleus = a pea (1 cm), atom = about 1 km across, 100 000 times.
   The toy lets you build ANY mix of neutrons (real atoms are fussier: the story says so). */
var EL=[null,['H','Hydrogen'],['He','Helium'],['Li','Lithium'],['Be','Beryllium'],['B','Boron'],['C','Carbon'],['N','Nitrogen'],['O','Oxygen'],['F','Fluorine'],['Ne','Neon']];
function ename(p){return EL[p]?EL[p][1]:'?';}
function plu(n){return n===1?'':'s';}
function qword(q){return q===0?'neutral':(q>0?'positive +'+q:'negative −'+(-q));}
var GOALS=[
  {txt:'a neutral carbon atom',ok:function(p,n,e){return p===6&&e===6;}},
  {txt:'a positive lithium atom (+1)',ok:function(p,n,e){return p===3&&e===2;}},
  {txt:'a negative oxygen atom (−2)',ok:function(p,n,e){return p===8&&e===10;}},
  {txt:'a neutral neon atom',ok:function(p,n,e){return p===10&&e===10;}},
  {txt:'neutral hydrogen with no neutrons',ok:function(p,n,e){return p===1&&n===0&&e===1;}},
  {txt:'a neutral helium atom',ok:function(p,n,e){return p===2&&e===2;}}
];

/* tiny pictures for the prediction buttons: one bead each */
function ico(inner){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+inner+'</svg>';}
var ICON_RED=ico('<circle cx="50" cy="52" r="31" fill="#e2574c" stroke="#a8381f" stroke-width="4"/><ellipse cx="40" cy="40" rx="8" ry="11" fill="#fff" opacity=".45"/>');
var ICON_GREY=ico('<circle cx="50" cy="52" r="31" fill="#9aa6b0" stroke="#5d6b7c" stroke-width="4"/><ellipse cx="40" cy="40" rx="8" ry="11" fill="#fff" opacity=".45"/>');
var ICON_BLUE=ico('<circle cx="50" cy="52" r="38" fill="none" stroke="#9db4c8" stroke-width="3" stroke-dasharray="5 6"/><circle cx="81" cy="30" r="14" fill="#2a7fc9" stroke="#17539a" stroke-width="3"/><ellipse cx="77" cy="25" rx="4" ry="5" fill="#fff" opacity=".5"/>');

NEXT.episode({
  id:'atom-inside',title:'Inside the Atom',world:'atom',guest:'meher',scene:'museum',room:'5.1',
  concepts:['ni-parts','ni-count'],
  words:['nucleus','proton','neutron'],

  /* 1. the story hook: picks up from the clicking counter and Zara's "we must look INSIDE an atom". A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The grey counter sat on a table in the city museum’s atom corner, still clicking. Mr Gurgle sat beside it and looked very cross. “Hroo.” (Translation: “It talks and says nothing. Rude.”)'},
    {who:'meher',face:'happy',say:'Welcome! I am Dr Meher, and I look after the atoms in this museum. A counter that clicks by itself? Lovely! Tell me, what is bothering you?'},
    {who:'sami',face:'worry',say:'Khala, how do we look INSIDE an {{atom}}? Even your zoom machine only showed tiny balls. An atom is too small to see! How can anyone look inside something that nobody can look at?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'We build a model. A model is a simple copy or picture of something too small, too big or too far to see. Engineers build model bridges before they build the real one. Dr Meher, may we see your kit?'},
    {who:'narrator',say:'Dr Meher fetched a dusty tin from a cupboard and popped the lid with a coin. The lid said ATOM KIT. Inside: red beads, grey beads, blue beads and a ring board. Mr Gurgle pecked a red bead. “Hroo.” (Translation: “Not a berry.”)'},
    {who:'noor',face:'smug',say:'My book has a picture of an atom. There is a ball in the middle, and tiny balls go round it, like planets round the Sun. I bet an atom looks exactly like that.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A good picture, but only a picture! Look: two red and two grey beads in the middle, and two blue beads on the ring. That is helium, the gas in party balloons.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Now a puzzle. If I add just ONE bead to the helium, it turns into lithium, a soft metal found inside some batteries. Which bead do I add: red, grey or blue?'},
    {who:'biscuit',face:'happy',say:'Mrrow. (This means: “Blue. It is the shiniest. That is science.”)'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s helium atom has 2 red beads and 2 grey beads in the middle, and 2 blue beads on the ring. She adds just ONE bead, and the name changes from helium to lithium. Which bead did she add?',
    c:'ni-count',truth:'red',
    opts:[
      {k:'red',label:'A red bead',icon:ICON_RED},
      {k:'grey',label:'A grey bead',icon:ICON_GREY,m:'ni-neutrons-decide'},
      {k:'blue',label:'A blue bead',icon:ICON_BLUE,m:'ni-electrons-decide'}
    ]
  },
  toyTip:'Press BUILD IT! Then change the red, grey and blue beads and build again. Try “Show the charges”, the “Pea picture” and the “Goal game”.',

  /* 3. the toy: an atom kit. Steppers for the red beads (protons, 1 to 10), the grey beads (neutrons, 0 to 10) and the blue beads (electrons, 0 to 12).
     The picture follows the steppers at once (a new bead flies in). The card on the right shows "?" until you press BUILD IT!, then it shows the element
     (from the protons only) and the charge (protons minus electrons). "Show the charges" puts + and − on the beads, arrows for the pull, and a tally.
     "Pea picture" swaps the stage for the scale picture: the nucleus is a pea (1 cm) and the atom is about 1 km across, so the nucleus is 100 000 times smaller.
     The goal game sets goals (a neutral carbon atom, a +1 lithium atom, a −2 oxygen atom, a neutral neon atom, neutral hydrogen with 0 neutrons, neutral helium)
     and judges them when you press BUILD IT!. The first two different element builds (or 4 builds, or one goal) unlock "I think I get it". */
  toy:function(api){
    var st=api.state;
    var SX=6,SY=44,SW=332,SH=250,CX=172,CY=169,KX=346,KY=44,KW=168,KH=250;
    var RR=[62,90,116],RS=[1.4,.9,.65],ER=7;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',PC='#e2574c',NC='#9aa6b0',EC='#2a7fc9';
    var TRAY={p:[70,318],n:[172,318],e:[274,318]};
    var goBtn,i;
    ['happy','wow','cheer','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.nuc=[];st.pl=[];st.nl=[];st.els=[];st.gone=[];st.ph=[0,1.1,2.2];
    st.p=0;st.n=0;st.e=0;
    st.phase='idle';st.t=0;st.T=2;st.clock=0;st.known=false;st.built=null;st.nk=0;st.ek=0;st.seed=1;
    st.show=false;st.pea=false;st.peaSaid=false;st.goalOn=false;st.goal=0;st.gi=-1;st.gwon=false;st.gT=0;st.wins=0;st.cel=0;
    st.builds=0;st.ps=[];st.sawPea=false;st.sawOv=false;

    function beadR(N){return N<=2?15:(N<=4?13.5:(N<=8?12:(N<=13?10:8.2)));}
    function nucSlots(N){
      var rb=beadR(N),c=rb*(N<=8?1.28:1.16),out=[],k,a,r,mx=0,my=0;
      for(k=0;k<N;k++){a=k*2.39996+.5;r=c*Math.sqrt(k+.35);out.push({x:r*Math.cos(a),y:r*Math.sin(a)});mx+=out[k].x;my+=out[k].y;}
      mx/=N;my/=N;
      for(k=0;k<N;k++){out[k].x=CX+out[k].x-mx;out[k].y=CY+out[k].y-my;}
      return out;
    }
    function scat(k,salt){
      var a=k*2.399+salt*1.7,rx=118+((k*37+salt*11)%40),ry=88+((k*53+salt*7)%36);
      return {x:clamp(CX+rx*Math.cos(a),SX+16,SX+SW-16),y:clamp(CY+ry*Math.sin(a),SY+16,SY+SH-16)};
    }
    function nucTargets(){var N=st.nuc.length,sl=nucSlots(N),k;for(k=0;k<N;k++){st.nuc[k].tx=sl[k].x;st.nuc[k].ty=sl[k].y;}}
    function elTargets(){
      var e=st.els.length,cn=[Math.min(e,2),clamp(e-2,0,8),clamp(e-10,0,2)],ring,j,k=0,a;
      for(ring=0;ring<3;ring++)for(j=0;j<cn[ring];j++){
        a=st.ph[ring]+ring*.9+2*Math.PI*j/cn[ring];
        st.els[k].tx=CX+RR[ring]*Math.cos(a);st.els[k].ty=CY+RR[ring]*Math.sin(a);k++;
      }
    }
    function mk(t,fly){var b={t:t,x:0,y:0,tx:0,ty:0,rel:0,sx:0,sy:0};if(fly){b.x=TRAY[t][0];b.y=TRAY[t][1];}return b;}
    /* the nucleus mixes the red and grey beads evenly, so the middle looks like a bunch and not like a red skin round a grey core */
    function compose(){
      var P=st.pl.length,N=P+st.nl.length,k,ip=0,iq=0,out=[];
      for(k=0;k<N;k++){
        if(Math.floor((k+1)*P/N)>Math.floor(k*P/N)&&ip<P)out.push(st.pl[ip++]);
        else if(iq<st.nl.length)out.push(st.nl[iq++]);
        else out.push(st.pl[ip++]);
      }
      st.nuc=out;
    }
    function addBead(t,fly){
      var b=mk(t,fly);
      if(t==='e')st.els.push(b);else{(t==='p'?st.pl:st.nl).push(b);compose();}
      if(t==='p')st.p++;else if(t==='n')st.n++;else st.e++;
    }
    function removeBead(t){
      var arr=t==='e'?st.els:(t==='p'?st.pl:st.nl),b;
      if(!arr.length)return;
      b=arr.pop();if(t!=='e')compose();
      st.gone.push({t:t,x:b.x,y:b.y,life:.45});
      if(t==='p')st.p--;else if(t==='n')st.n--;else st.e--;
    }
    function setCount(t,v){
      var cur=t==='p'?st.p:(t==='n'?st.n:st.e);
      while(cur<v){addBead(t,true);cur++;}
      while(cur>v){removeBead(t);cur--;}
    }
    ['p','n','p','n'].forEach(function(t){addBead(t,false);});
    addBead('e',false);addBead('e',false);
    nucTargets();elTargets();
    st.nuc.concat(st.els).forEach(function(b){b.x=b.tx;b.y=b.ty;});

    function reset(){st.phase='idle';st.t=0;st.known=false;}
    api.cleanup=function(){reset();};
    function changed(){st.phase='idle';st.known=false;SFX.pop();}

    function info(){
      var c=st.built||{p:st.p,n:st.n,e:st.e};
      return {p:c.p,n:c.n,e:c.e,name:ename(c.p),q:c.p-c.e,builds:st.builds,np:st.ps.length,sawPea:st.sawPea,sawOv:st.sawOv,wins:st.wins};
    }
    function maybeRan(){if(st.ps.length>=2||st.wins>0||st.builds>=4)api.ran(info());}
    function nextGoal(){
      var n=0;
      do{st.gi=(st.gi+1)%GOALS.length;n++;}while(GOALS[st.gi].ok(st.p,st.n,st.e)&&n<=GOALS.length);
      st.goal=st.gi;st.gwon=false;st.gT=0;
    }

    /* ---------- the controls ---------- */
    api.stepper('Red beads: protons',1,10,2,function(v){setCount('p',v);changed();});
    api.stepper('Grey beads: neutrons',0,10,2,function(v){setCount('n',v);changed();});
    api.stepper('Blue beads: electrons',0,12,2,function(v){setCount('e',v);changed();});
    function go(){
      var N=st.nuc.length,E=st.els.length,k,b,mx=0,top,sc;
      st.seed++;st.phase='build';st.t=0;st.known=false;st.nk=0;st.ek=0;
      for(k=0;k<N;k++){
        b=st.nuc[k];b.rel=.15+Math.min(.07*k,1);mx=Math.max(mx,b.rel);
        top=scat(k,st.seed);b.sx=top.x;b.sy=top.y;b.x=top.x;b.y=top.y;
      }
      top=mx;
      for(k=0;k<E;k++){
        b=st.els[k];b.rel=mx+.35+.08*k;top=Math.max(top,b.rel);
        sc=scat(k+30,st.seed);b.sx=sc.x;b.sy=sc.y;b.x=sc.x;b.y=sc.y;
      }
      st.T=top+.8;
      SFX.whoosh();
      if(goBtn)goBtn.innerHTML='🔨 BUILD IT!';
    }
    goBtn=api.button('🔨 BUILD IT!',go,'go big');
    api.toggle('➕➖ Show the charges',function(on){st.show=on;if(on)st.sawOv=true;SFX.pop();});
    api.toggle('📏 Pea picture',function(on){
      st.pea=on;SFX.pop();
      if(on){
        st.sawPea=true;
        if(!st.peaSaid){st.peaSaid=true;api.say('If the nucleus were a <b>pea</b> (1 cm), the atom would be about <b>1 km</b> across: ten football pitches! The picture cannot show that to scale, so the pea is drawn too big. In between is only empty space.','zara');}
      }
    });
    api.toggle('🎯 Goal game',function(on){
      st.goalOn=on;SFX.pop();
      if(on){nextGoal();api.say('Goal game! Build <b>'+GOALS[st.goal].txt+'</b>. Change the beads, then press BUILD IT!','zara');}
      else{st.gwon=false;st.gT=0;}
    });

    /* what Zara says after each build: always the exact numbers the toy shows */
    function msgBuild(c,pv){
      var q=c.p-c.e,nm=ename(c.p),m,ch;
      if(q===0)ch='<b>Neutral</b>: '+c.p+' plus and '+c.e+' minus cancel.';
      else if(q>0)ch='<b>Positive +'+q+'</b>: '+c.p+' plus, but only '+c.e+' minus.';
      else ch='<b>Negative −'+(-q)+'</b>: only '+c.p+' plus, but '+c.e+' minus.';
      if(!pv){
        return 'Built! The middle holds <b>'+c.p+' proton'+plu(c.p)+'</b> and <b>'+c.n+' neutron'+plu(c.n)+'</b>. <b>'+c.e+' electron'+plu(c.e)+'</b> whizz around it. It is <b>'+nm+'</b>. '+ch+' Now change a bead and build again!';
      }
      if(c.p===pv.p&&c.n===pv.n&&c.e===pv.e)return 'The same beads make the same atom: <b>'+nm+'</b>. '+ch+' Change a bead and build again!';
      if(c.p!==pv.p)m='Protons: '+pv.p+' to '+c.p+'. A new element: <b>'+nm+'</b>! The protons decide the element. ';
      else m='Still <b>'+nm+'</b>: the protons did not change. ';
      if(c.p===pv.p&&c.n!==pv.n)m+='Neutrons have no charge, so they change neither the name nor the charge. ';
      m+=ch;
      if(c.p===pv.p)m+=' Now try changing the red beads!';
      return m;
    }
    function settle(){
      var c={p:st.p,n:st.n,e:st.e},pv=st.built,msg,G=GOALS[st.goal],won=false;
      st.phase='done';st.known=true;st.built=c;st.builds++;
      if(st.ps.indexOf(c.p)<0)st.ps.push(c.p);
      msg=msgBuild(c,pv);
      if(st.goalOn&&!st.gwon){
        if(G.ok(c.p,c.n,c.e)){won=true;st.gwon=true;st.wins++;st.cel=2.2;st.gT=3;msg+=' <b>Goal reached!</b> Here comes a new goal.';}
        else msg+=' Not the goal yet: <b>'+G.txt+'</b>.';
      }
      if(won)SFX.tada();else SFX.ding();
      api.say(msg,'zara');
      maybeRan();
    }

    api.onTick(function(dt){
      var k,b,tx,ty,ek,pk;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      for(k=0;k<3;k++)st.ph[k]+=RS[k]*dt;
      nucTargets();elTargets();
      if(st.phase==='build')st.t+=dt;
      pk=1-Math.exp(-dt*9);ek=1-Math.exp(-dt*14);
      for(k=0;k<st.nuc.length;k++){
        b=st.nuc[k];
        if(st.phase==='build'&&st.t<b.rel){tx=b.sx;ty=b.sy;}else{tx=b.tx;ty=b.ty;}
        b.x+=(tx-b.x)*pk;b.y+=(ty-b.y)*pk;
      }
      for(k=0;k<st.els.length;k++){
        b=st.els[k];
        if(st.phase==='build'&&st.t<b.rel){tx=b.sx;ty=b.sy;}else{tx=b.tx;ty=b.ty;}
        b.x+=(tx-b.x)*ek;b.y+=(ty-b.y)*ek;
      }
      for(k=st.gone.length-1;k>=0;k--){st.gone[k].life-=dt;st.gone[k].y-=dt*40;if(st.gone[k].life<=0)st.gone.splice(k,1);}
      if(st.phase==='build'){
        while(st.nk<st.nuc.length&&st.t>=st.nuc[st.nk].rel){if(st.nk%2===0)SFX.tap();st.nk++;}
        while(st.ek<st.els.length&&st.t>=st.els[st.ek].rel){if(st.ek%2===0)SFX.pop();st.ek++;}
        if(st.t>=st.T)settle();
      }
      if(st.gwon){st.gT-=dt;if(st.gT<=0&&st.goalOn)nextGoal();}
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return w;
    }
    function outlined(s,cx,y,col,size,al){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';ctx.textAlign=al||'center';ctx.lineJoin='round';
      ctx.lineWidth=5;ctx.strokeStyle='rgba(255,246,230,.95)';ctx.strokeText(s,cx,y);
      ctx.fillStyle=col;ctx.fillText(s,cx,y);ctx.textAlign='left';
    }
    function bead(x,y,r,col,edge,sign,alpha){
      if(alpha!=null)ctx.globalAlpha=alpha;
      ctx.fillStyle='rgba(60,30,10,.18)';ctx.beginPath();ctx.ellipse(x+1.5,y+2.5,r,r*.9,0,0,7);ctx.fill();
      circ(x,y,r,col,edge,2);
      ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.arc(x-r*.32,y-r*.34,r*.28,0,7);ctx.fill();
      ctx.lineCap='round';
      if(sign==='+'){line2(x-r*.5,y,x+r*.5,y,'#ffffff',2.6);line2(x,y-r*.5,x,y+r*.5,'#ffffff',2.6);}
      else if(sign==='-'){line2(x-r*.5,y,x+r*.5,y,'#ffffff',2.6);}
      ctx.globalAlpha=1;
    }
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,300);
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,300);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,300,520,40);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,300,520,5);
    }
    function drawAtom(){
      var N=st.nuc.length,E=st.els.length,rb=beadR(N),k,b,sg,dx,dy,d,rings=1+(E>2?1:0)+(E>10?1:0),gr,q=st.p-st.e,tl,col;
      panel(SX,SY,SW,SH,'rgba(255,253,246,.97)','#cfae86');
      /* the rings the electrons whizz round (a model, not a photo) */
      ctx.strokeStyle='rgba(110,140,175,.5)';ctx.lineWidth=2;ctx.setLineDash([4,7]);
      for(k=0;k<rings;k++){ctx.beginPath();ctx.arc(CX,CY,RR[k],0,Math.PI*2);ctx.stroke();}
      ctx.setLineDash([]);
      /* a soft glow behind the heavy middle */
      gr=ctx.createRadialGradient(CX,CY,4,CX,CY,rb*3.4);
      gr.addColorStop(0,'rgba(255,205,110,.40)');gr.addColorStop(1,'rgba(255,205,110,0)');
      ctx.fillStyle=gr;ctx.beginPath();ctx.arc(CX,CY,rb*3.4,0,Math.PI*2);ctx.fill();
      /* beads that were just taken away drift off */
      for(k=0;k<st.gone.length;k++){b=st.gone[k];bead(b.x,b.y,b.t==='e'?ER:rb,b.t==='p'?PC:(b.t==='n'?NC:EC),b.t==='p'?'#a8381f':(b.t==='n'?'#5d6b7c':'#17539a'),null,clamp(b.life/.45,0,1)*.8);}
      /* the nucleus */
      for(k=0;k<N;k++){
        b=st.nuc[k];
        if(b.t==='p')bead(b.x,b.y,rb,PC,'#a8381f',st.show?'+':null);
        else bead(b.x,b.y,rb,NC,'#5d6b7c',null);
      }
      /* the electrons, and (with the idea on) the pull of the nucleus on them */
      for(k=0;k<E;k++){
        b=st.els[k];
        if(st.show){
          dx=CX-b.x;dy=CY-b.y;d=Math.hypot(dx,dy)||1;
          arrow(b.x+dx/d*(ER+3),b.y+dy/d*(ER+3),b.x+dx/d*(ER+19),b.y+dy/d*(ER+19),'#f29a4a',3);
        }
      }
      for(k=0;k<E;k++){b=st.els[k];bead(b.x,b.y,ER,EC,'#17539a',st.show?'-':null);}
      /* the tally */
      if(st.show){
        if(q===0){tl='+'+st.p+' and −'+st.e+' make 0: neutral';col='#2e6b2e';}
        else if(q>0){tl='+'+st.p+' and −'+st.e+' leave +'+q;col='#a8381f';}
        else{tl='+'+st.p+' and −'+st.e+' leave −'+(-q);col='#17539a';}
        chip(tl,CX+22,286,'center',q===0?'#e3f4d8':(q>0?'#ffe3c9':'#d9ecfb'),col,18);
      }
    }
    function drawPea(){
      var wx=6*Math.sin(st.clock*2.2),wy=9*Math.sin(st.clock*3.1);
      panel(SX,SY,SW,SH,'rgba(255,253,246,.97)','#cfae86');
      outlined('If the middle were a pea...',CX,76,INK,20,'center');
      outlined('(the picture cannot be to scale)',CX,104,'#7a4a12',17,'center');
      line2(50,162,160,162,'#9db4c8',3,[6,8]);line2(184,162,294,162,'#9db4c8',3,[6,8]);
      outlined('empty space',105,144,'#46647f',17,'center');outlined('empty space',239,144,'#46647f',17,'center');
      bead(34+wx,162+wy,ER+1,EC,'#17539a',null);bead(310-wx,162-wy,ER+1,EC,'#17539a',null);
      circ(CX,162,6,'#6cbf4a','#3d7f2a',2);ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(CX-2,160,2,0,7);ctx.fill();
      outlined('pea: 1 cm',CX,194,'#2e8a4f',18,'center');
      outlined('electron',12,194,'#17539a',17,'left');outlined('electron',328,194,'#17539a',17,'right');
      line2(34,224,310,224,'#d4600f',3);arrow(172,224,34,224,'#d4600f',3);arrow(172,224,310,224,'#d4600f',3);
      outlined('atom: about 1 km across',CX+10,254,'#a8481a',19,'center');
      outlined('about 10 football pitches',CX+10,279,'#a8481a',17,'center');
    }
    function drawCard(){
      var cx=KX+KW/2,q=st.p-st.e,b=st.known,k,ly=[247,267,287],lc=[PC,NC,EC],lb=['proton +','neutron 0','electron −'];
      panel(KX,KY,KW,KH,'rgba(255,253,246,.97)','#cfae86');
      rr2(KX+22,KY+10,KW-44,74,14);ctx.fillStyle=b?'#fff3c4':'#eef1f4';ctx.fill();
      ctx.strokeStyle=b?'#d9a93a':'#b9c4cf';ctx.lineWidth=3;ctx.stroke();
      txt(b?EL[st.p][0]:'?',cx,KY+66,50,b?INK:'#8895a3','center');
      if(st.phase==='build'){
        txt('Building...',cx,KY+112,24,INK,'center');
      }else if(b){
        txt(ename(st.p),cx,KY+114,26,INK,'center');
        txt(st.p+' proton'+plu(st.p),cx,KY+138,19,'#b03a2e','center');
        rr2(KX+12,KY+148,KW-24,36,12);ctx.fillStyle=q===0?'#e3f4d8':(q>0?'#ffe3c9':'#d9ecfb');ctx.fill();
        txt(qword(q),cx,KY+173,21,q===0?'#2e6b2e':(q>0?'#a8381f':'#17539a'),'center');
      }else{
        txt('Which atom?',cx,KY+114,24,INK,'center');
        txt('Press BUILD IT!',cx,KY+142,19,'#7a4a12','center');
      }
      for(k=0;k<3;k++){
        circ(KX+22,ly[k]-6,6.5,lc[k],k===0?'#a8381f':(k===1?'#5d6b7c':'#17539a'),1.5);
        txt(lb[k],KX+36,ly[k],17,INK,'left');
      }
    }
    function captionText(){
      var q=st.p-st.e;
      if(st.pea)return 'The middle is 100 000 times smaller';
      if(st.goalOn&&!st.gwon)return 'Goal: '+GOALS[st.goal].txt;
      if(st.goalOn&&st.gwon)return 'Goal reached! Well done!';
      if(st.phase==='build')return 'Building...';
      if(st.known)return ename(st.p)+': '+qword(q);
      return st.builds?'Change a bead, then BUILD IT!':'Press BUILD IT!';
    }

    api.onDraw(function(){
      var q=st.p-st.e,face,bounce,s,x;
      drawBack();
      if(st.pea)drawPea();else drawAtom();
      drawCard();
      face=st.phase==='build'?'wow':(st.cel>0?'cheer':((st.known&&q!==0)?'wow':'happy'));
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,12,248-bounce,44,44);
      x=6;
      x+=chip('Protons: '+st.p,x,30,'left','#ffe3c9','#a8381f',18)+6;
      x+=chip('Neutrons: '+st.n,x,30,'left','#e6ebf0','#46525e',18)+6;
      chip('Electrons: '+st.e,x,30,'left','#d9ecfb','#17539a',18);
      chip(captionText(),260,328,'center','rgba(255,236,196,.95)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='red'?'You guessed a <b>red bead</b>. Right!':(p==='grey'?'You guessed a <b>grey bead</b>. Not this time!':'You guessed a <b>blue bead</b>. Not this time!');
      var tail=(L.name&&!(L.p===2&&L.n===2&&L.e===2))?' Your last build: '+L.p+' red, '+L.n+' grey and '+L.e+' blue beads. It was <b>'+L.name+'</b>.':'';
      return head+' In the toy, 2 red beads make <b>helium</b> and 3 make <b>lithium</b>. A grey or a blue bead never changed the name.'+tail;}},
    {who:'zara',face:'cheer',say:'The red beads are {{proton|protons}}. The grey beads are {{neutron|neutrons}}. Together they make a tiny, heavy middle called the {{nucleus}}. The blue beads are {{electron|electrons}}, the same pieces that hopped onto Sami’s balloon.'},
    {who:'noor',face:'think',say:'So the red beads are the ID card! The number of protons decides which {{element}} it is. In the toy: 1 is hydrogen, 2 helium, 3 lithium, 6 carbon, 8 oxygen and 10 neon.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Each proton has a plus {{charge}}. Each electron has a minus charge. A neutron has no charge at all. When the plus and the minus match, the atom is neutral. In the toy, 2 protons and 2 electrons gave a neutral helium.'},
    {who:'zara',face:'think',say:'Now the electrons. Take one away, and the helium has 2 plus but only 1 minus, so it turns positive. Add one, and it turns negative. Rubbing a balloon moves electrons only. The protons stay locked in the middle.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'And the grey beads? A neutron has no charge, so it changes neither the element nor the charge. But it is as heavy as a proton, and an electron is about 2000 times lighter. So nearly all the heavy stuff of an atom sits in the nucleus.'},
    {who:'zara',face:'cheer',say:'Now the Pea picture! If the nucleus were a pea (1 cm), the atom would be about 1 km across: ten football pitches! That is 100 000 times wider. In between is only empty space, like Sami’s school bag on Monday.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Noor, your book picture is a model: useful, but not a photo. Real electrons are not tiny planets on rails, and my kit draws the middle far too big. My kit also lets you build ANY neutron mix. Real atoms are fussier. More soon!'},
    {who:'meher',face:'smug',say:'Every picture of an atom in this museum is a model. Scientists keep making better ones. So never stop asking Sami’s kind of question!'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why do the electrons not fly away?',a:'The nucleus has a plus charge, from its protons, and the electrons have a minus charge. Opposite charges {{attract}}, so the nucleus keeps pulling the electrons in. The electrons are always moving, which helps them stay around the middle. (This is a model: real electrons do not follow neat rings.)'},
    {q:'If an atom is mostly empty space, why does a table feel hard?',a:'Your hand does not touch the table the way we picture it. The electrons around the atoms of your hand are negative, and so are the electrons around the atoms of the table. Same charges {{repel}}. So when you push the table, electrons push back on electrons. The hard feeling is a push, not a bump.'},
    {q:'Why do the protons decide the element, and not the neutrons or the electrons?',a:'The number of protons is the atom’s ID card: it does not change unless the nucleus itself changes. A neutral atom has as many electrons as protons, and the electrons decide how the atom joins with other atoms. Neutrons add no charge, and electrons can come and go, so neither changes the element.'},
    {q:'How do we know what is inside an atom, if nobody can see one?',a:'Scientists fired tiny, fast pieces at a very thin sheet of gold. Almost all of them flew straight through, so atoms must be mostly empty space. A very few bounced straight back, so each atom must have a tiny, hard middle: the nucleus. One of those scientists was called Geiger, like the counter in the corner.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'ni-parts',uses:['nucleus','electron'],q:'An atom has a tiny, heavy middle, with the electrons whizzing round it. The middle is called the ___.',
      bank:['proton','nucleus','neutron'],a:'nucleus',
      why:'The middle of an atom is the nucleus. The protons and the neutrons are packed together in it. A proton is only one kind of piece inside the nucleus, and so is a neutron.'},
    {type:'teach',c:'ni-parts',uses:['nucleus'],q:'(Biscuit asks: “Mrrow? Is an atom a tiny solid ball, like a marble?”) What do you teach her?',
      opts:[{t:'Yes: it is packed full, like a tiny marble',m:'ni-solid-ball'},'No: it is mostly empty space, with a tiny nucleus',{t:'No: the nucleus is huge and fills most of the atom',m:'ni-big-middle'}],a:1,
      why:'The nucleus is about 100 000 times smaller than the atom, and the electrons whizz far out. Nearly all of an atom is empty space. In the Pea picture, a pea-sized nucleus has about 1 km of atom around it.'},
    {type:'num',c:'ni-count',uses:['proton','neutron','electron'],q:'A neutral atom has 5 protons and 6 neutrons. How many electrons does it have? Dial the number.',
      a:5,unit:'electrons',min:0,max:16,step:1,wrong:{'11':'ni-count-all'},
      why:'A neutral atom has as many electrons as protons, so 5 plus and 5 minus cancel. The 6 neutrons have no charge, so they need no partner. Counting every piece in the middle (5 + 6 = 11) is a common mix-up.'},
    {c:'ni-count',uses:['proton','neutron','electron'],q:'Zara’s chart: 6 protons is carbon, 7 is nitrogen, 8 is oxygen. Sami builds an atom with 7 protons, 8 neutrons and 6 electrons. Which element is it?',
      opts:['Nitrogen: it has 7 protons',{t:'Carbon: it has 6 electrons',m:'ni-electrons-decide'},{t:'Oxygen: it has 8 grey neutrons',m:'ni-neutrons-decide'}],a:0,
      why:'Only the protons decide the element, and 7 protons is nitrogen. The 6 electrons make this atom positive (+1), but they do not change the name. The 8 neutrons have no charge and do not change it either.'},
    {c:'ni-count',uses:['electron','neutron'],q:'Noor’s lithium atom has 3 protons, 4 neutrons and 2 electrons. What is its overall charge?',
      opts:[{t:'Neutral: the 4 neutrons balance the extra plus',m:'ni-neutron-balance'},{t:'Negative: an electron is missing',m:'ni-lost-negative'},'Positive: 3 plus and only 2 minus'],a:2,
      why:'The charge is the plus minus the minus: 3 plus and 2 minus leaves +1, so it is positive. Neutrons have no charge, so they cannot balance anything. Taking an electron away leaves MORE plus, not more minus.'},
    {c:'ni-parts',uses:['electron','nucleus'],q:'Noor’s book draws electrons going round the middle on neat rings, like planets. How should we think about that picture?',
      opts:[{t:'A photo: the real atom looks exactly like this',m:'ni-photo'},'A model: the real middle is far smaller than drawn',{t:'A model: the real middle is even bigger than it is drawn',m:'ni-big-middle'}],a:1,
      why:'A model is a simple picture that helps us think. It is not a photo. The real nucleus is about 100 000 times smaller than the atom. Any picture must draw it far too big, or you could not see it.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {c:'ni-parts',q:'Where is nearly all of the heavy stuff in an atom?',
      opts:['In the tiny nucleus in the middle','In the electrons that whizz around',{t:'Spread evenly all through a solid ball',m:'ni-solid-ball'}],a:0,
      why:'Protons and neutrons are packed in the nucleus. Electrons are about 2000 times lighter, so the nucleus holds nearly all the mass.'},
    {c:'ni-parts',q:'A scientist fires many tiny, fast pieces at a very, very thin sheet of metal. What do most of them do?',
      opts:[{t:'They bounce off, as atoms are solid all through',m:'ni-solid-ball'},'They fly through, as atoms are mostly empty',{t:'They hit a nucleus, as it fills each atom',m:'ni-big-middle'}],a:1,
      why:'An atom is mostly empty space, with a very tiny nucleus. Most of the fast pieces miss every nucleus and fly through.'},
    {type:'num',c:'ni-count',q:'A neutral atom has 8 electrons and 9 neutrons. How many protons does it have? Dial the number.',
      a:8,unit:'protons',min:0,max:30,step:1,wrong:{'17':'ni-count-all'},
      why:'A neutral atom has as many protons as electrons, so there are 8. The neutrons have no charge and need no partner.'},
    {c:'ni-count',q:'A carbon atom has 6 protons, 6 neutrons and 6 electrons. It gains one extra neutron. What is it now?',
      opts:['Still carbon, with no overall charge',{t:'A new element, as it gained a piece',m:'ni-neutrons-decide'},'Still carbon, but now it is negative'],a:0,
      why:'It still has 6 protons, so it is still carbon. A neutron has no charge, so 6 plus and 6 minus still cancel.'},
  ],

  /* extra questions used later as spaced warm-ups (earlier chapters only; must make sense without the toy) */
  recall:[
    {c:'es-charge',uses:['electron','charge'],q:'Zara rubs a glass rod with a silk cloth. The rod ends up positive. What moved?',
      opts:[{t:'Positive charges moved from the silk onto the rod',m:'es-plus-moves'},'Electrons moved from the rod onto the silk',{t:'Rubbing made new positive charge',m:'es-made'}],a:1,
      why:'The rod lost electrons, which are negative, so it was left with more plus than minus. The positive charges stay put in the middle of their atoms, and no new charge is made.'},
    {c:'es-force',uses:['repel'],q:'Noor hangs two plastic combs on threads. She rubs both on wool in the same way, so both get a negative charge. What do the combs do?',
      opts:['They swing away from each other',{t:'They swing towards each other',m:'es-mixup'},{t:'They hang still, because plastic is not a magnet',m:'es-only-magnets'}],a:0,
      why:'Both combs have the same kind of charge, and the same kinds repel: they push apart. A comb does not need to be a magnet to push or pull.'},
    {type:'num',c:'sk-element',uses:['atom','element'],q:'Mr Gurgle’s bowl holds plain water. Water is made of tiny atoms joined together. How many different KINDS of atom are joined in it?',
      a:2,unit:'kinds',min:0,max:5,step:1,wrong:{'1':'sk-water-element'},
      why:'Water has two kinds of atom joined: hydrogen and oxygen. An element has only one kind of atom, so water is not an element. Looking plain and pure is not the same as being one kind of atom.'},
    {c:'ec-current',uses:['current','ampere'],q:'In Mr Gurgle’s lamp, the current is 2 amperes just before the bulb. What is it just after the bulb, on its way back to the battery?',
      opts:[{t:'Less than 2 amperes, because the bulb used some up',m:'ec-used-up'},{t:'More than 2 amperes, because the bulb adds some'},'Still 2 amperes: it is the same all the way round'],a:2,
      why:'In a simple loop the current is the same all the way round, because the electrons keep going. The bulb does not use up current. It changes the energy the electrons carry into light and heat.'}
  ],

  gadget:{id:'atomkit',name:'The Atom Kit',line:'Back home, Khala Zara hangs the atom board on the wall: red and grey beads packed in a tiny bunch, blue beads on the rings. “The red ones decide who you are,” she says. “The blue ones, counted against the red, decide your charge. And the rest is empty space.” Mr Gurgle pecks the red one. “Hroo.”'},

  /* the cliffhanger: leads into chapter 3 (two carbon atoms, one of them wobbly) */
  next:{
    beats:[
      {who:'narrator',scene:'library',say:'The grey counter clicked all the way to the library next door: click... click-click... click. By a big chalkboard, Zara drew two atoms in chalk. Each had 6 protons in the middle. One nucleus had 6 grey neutrons. The other had 8.'},
      {who:'noor',face:'think',say:'Six red ones each. So... are they both carbon?'},
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'Twins. But one twin is a bit wobbly.'},
      {who:'sami',face:'wow',say:'Wobbly?!'}
    ],
    teaser:'Next: twin atoms, and one is wobbly…'
  }
});
})();
