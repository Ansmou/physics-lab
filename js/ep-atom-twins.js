/* Physics Lab: World 5 chapter 3 of 7, "The Atom Twins" (isotopes: same protons, different neutrons; mass number; steady and wobbly nuclei).
   World 5 "Inside the Atom", room 5.1. The serial name is already in the engine, so there is no `serial` field here.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'isotope',w:'isotope',say:'EYE-so-tohp',room:'5.1',mean:'One of the “twins” of an element. Isotopes of the same element have the same number of protons but different numbers of neutrons.',ex:'Carbon-12 and carbon-14 are two isotopes of carbon.',root:'From the Greek “isos”, which means equal, and “topos”, which means place. Twin atoms sit in the same place, the same box, on the chart that lists all the elements.',ur:'آئسوٹوپ',formal:'Isotopes are atoms of the same element. They have the same number of protons but different numbers of neutrons, so they have different mass numbers. They have the same number of electrons, so they behave in the same way in chemistry. Some isotopes are unstable: their nuclei can change by themselves.'});
PL.word({id:'mass-number',w:'mass number',say:'MASS NUM-ber',room:'5.1',mean:'The number of protons and neutrons in a nucleus, added together. It is the number in a twin’s name: carbon-14 has 6 + 8 = 14.',ex:'Helium-4 has 2 protons and 2 neutrons, so its mass number is 4.',root:'“Mass” tells how much stuff something is made of. The mass number counts the heavy particles in the nucleus, the protons and the neutrons. Electrons are too light to count.',ur:'کمیتی عدد',formal:'The mass number (also called the nucleon number) is the total number of protons and neutrons in the nucleus of an atom. Mass number = proton number + neutron number. It is written as a small number at the top left of the element symbol, and it is the number in names such as carbon-14.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'tw-twins',name:'Isotopes: the same element, a different number of neutrons',world:'atom',room:'5.1',
  sum:'All atoms of one element have the same number of protons, and the protons decide the element. Atom twins, called isotopes, have different numbers of neutrons. A twin with more neutrons has a heavier nucleus, but the same electrons, so it acts the same way. Carbon-12, carbon-13 and carbon-14 are three isotopes of carbon.',
  dinner:'Carbon-12 has 6 protons and 6 neutrons. Carbon-14 has 6 protons and 8 neutrons. Is carbon-14 still carbon? What is different about it? (Yes, it is still carbon, because the protons decide the element. It has two more neutrons, so it is heavier.)',
  home:'Play atom twins with buttons or coins. Use 6 red ones for the protons and 6 dried beans for the neutrons: that is carbon-12. Now add 2 more beans: carbon-14. Count the red ones: they never change. Count everything in the pile: that is the mass number.'});
NEXT.concept({id:'tw-mass',name:'Mass number, and steady or wobbly nuclei',world:'atom',room:'5.1',
  sum:'The mass number is the number of protons plus the number of neutrons. Electrons are too light to count. It is the number in the twin’s name: carbon-14 has 6 protons and 8 neutrons, and 6 + 8 = 14. Not every mix is steady. A wobbly (unstable) nucleus will change by itself one day and throw out a tiny particle or ray. In Zara’s toy, carbon-14 and hydrogen-3 are wobbly. A heavier twin is not always the wobbly one: what matters is the mix of neutrons and protons.',
  dinner:'Hydrogen-3 has 1 proton. How many neutrons does it have, and how do you know? (Mass number 3, minus 1 proton, leaves 2 neutrons.) Is the heavier twin always the wobbly one? (No: carbon-13 is heavier than carbon-12, and it is steady.)',
  home:'Write twin names on cards, such as helium-4 and carbon-13. On the back of each, write the number of protons (helium 2, carbon 6). Shuffle, read a name aloud, and let your child work out the neutrons by taking the protons away from the mass number. Helium-4: 4 − 2 = 2 neutrons.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'tw-new-element',c:'tw-twins',
  kid:'Lots of people think adding neutrons turns an atom into a different element. But the PROTONS decide the element, and they did not change. In the toy, carbon-12 and carbon-14 both had 6 protons, so both were carbon.',
  parent:'Your child may think that changing the number of neutrons makes a different element, instead of a different twin of the same element.',
  talk:'Ask: “If I add two grey beads to carbon, which beads decide what element it is, the red ones or the grey ones?” (The red ones, the protons.)'});
NEXT.misc({id:'tw-proton-differ',c:'tw-twins',
  kid:'Lots of people think the twin with the bigger number in its name has more protons. But twins of one element always have the SAME number of protons. Carbon-14 has 6 protons, just like carbon-12. It has more NEUTRONS.',
  parent:'Your child may think isotopes differ in their number of protons, instead of their number of neutrons.',
  talk:'Ask: “Carbon-12 and carbon-14: what is the same in both, and what is different?” (Same protons, different neutrons.)'});
NEXT.misc({id:'tw-electrons-differ',c:'tw-twins',
  kid:'Lots of people think extra neutrons come with extra electrons. But neutrons have no charge, so a neutral atom needs no extra electrons for them. In the toy, carbon-12 and carbon-14 both had 6 electrons.',
  parent:'Your child may think twin atoms have different numbers of electrons, so that the heavier twin must have more.',
  talk:'Ask: “Neutrons have no charge. Would an atom need any extra electrons to match them?” (No. Electrons match the protons.)'});
NEXT.misc({id:'tw-same-mass',c:'tw-twins',
  kid:'Lots of people think twins of one element are equally heavy, because they have the same name. But neutrons are heavy too, so extra neutrons make a heavier nucleus. Carbon-14 has two more than carbon-12, so it is heavier.',
  parent:'Your child may think that atoms of the same element are always equally heavy, so isotopes would not differ in mass.',
  talk:'Ask: “If I add two beans to a pile of twelve, is the pile heavier, even though the red buttons did not change?” (Yes. The pile is heavier.)'});
NEXT.misc({id:'tw-mass-protons',c:'tw-mass',
  kid:'Lots of people think the mass number counts only the protons. But neutrons are nearly as heavy as protons, and they count too. The mass number is protons PLUS neutrons: carbon-14 is 6 + 8 = 14.',
  parent:'Your child may think the mass number is the number of protons only, and forget the neutrons.',
  talk:'Ask: “Carbon always has 6 protons. If the mass number counted only protons, how could there be a carbon-14?”'});
NEXT.misc({id:'tw-mass-electrons',c:'tw-mass',
  kid:'Lots of people add the electrons as well. But electrons are far too light to count. The mass number is only protons plus neutrons. For carbon-14 that is 6 + 8 = 14, not 6 + 8 + 6.',
  parent:'Your child may include the electrons when working out the mass number.',
  talk:'Ask: “An electron is about 2000 times lighter than a proton. Would it change the total very much?” (No, so we leave it out.)'});
NEXT.misc({id:'tw-name-neutrons',c:'tw-mass',
  kid:'Lots of people think the number in the name is the number of neutrons. But carbon-14 has 8 neutrons. The 14 counts the protons AND the neutrons together: 6 + 8.',
  parent:'Your child may think the number after the element name, as in carbon-14, counts only the neutrons.',
  talk:'Ask: “Carbon always has 6 protons. If a carbon twin is called carbon-14, how many neutrons are left over?” (14 − 6 = 8.)'});
NEXT.misc({id:'tw-heavy-wobbly',c:'tw-mass',
  kid:'Lots of people think the heavier twin is always the wobbly one. But carbon-13 is heavier than carbon-12, and it is steady. Helium-4 is heavier than helium-3, and it is steady too. What matters is the mix of neutrons and protons, not just the weight.',
  parent:'Your child may think that more neutrons, or a bigger mass number, always means a wobbly (unstable) atom.',
  talk:'Ask: “Is the biggest twin always the wobbly one? Which twins in the toy were steady, even though they were heavier?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   hydrogen: 1 proton; twins hydrogen-1 (0 neutrons), hydrogen-2 (1), hydrogen-3 (2, wobbly)
   helium:   2 protons; twins helium-3 (1 neutron), helium-4 (2); both steady
   carbon:   6 protons; twins carbon-12 (6 neutrons), carbon-13 (7), carbon-14 (8, wobbly)
   Every atom is neutral: the electrons equal the protons. The toy has ONLY these real twins, so no other mix can be built. */

/* tiny pictures for the prediction buttons: a nucleus of red protons and grey neutrons */
function nucIcon(p,n,lab){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',pat='NPPNPPNNPNNP',A=p+n,i,r,a,x,y,t;
  for(i=0;i<A;i++){
    r=6.4*Math.sqrt(i+.5);a=i*2.39996;x=50+Math.cos(a)*r;y=38+Math.sin(a)*r;
    t=i<pat.length?pat.charAt(i):'N';
    s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4.8" fill="'+(t==='P'?'#d6453a':'#8c9bab')+'" stroke="'+(t==='P'?'#8f2a22':'#5b6b7c')+'" stroke-width="1.4"/>';
  }
  s+='<rect x="6" y="76" width="88" height="18" rx="9" fill="#fff6dc" stroke="#b89868" stroke-width="2"/>';
  s+='<text x="50" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#17395c" font-family="Quicksand, sans-serif">'+lab+'</text></svg>';
  return s;
}

NEXT.episode({
  id:'atom-twins',title:'The Atom Twins',world:'atom',scene:'library',room:'5.1',
  concepts:['tw-twins','tw-mass'],
  words:['isotope','mass-number'],

  /* 1. the story hook: picks up at the two carbon atoms on the wall. A problem, not a lesson. */
  hook:[
    {who:'sami',face:'wow',say:'Wobbly HOW, Khala? I am watching the chalk and it is not wobbling. Does it shake? Does it fall over? Does it need a little chair?'},
    {who:'noor',face:'smug',say:'And “twins”? Twins are two PEOPLE. Give an atom two more neutrons and what do you get? Carbon? Something new? A biscuit?'},
    {who:'narrator',say:'Biscuit heard her name and opened one eye. She looked for a biscuit. She found only chalk. She closed the eye again, very offended. “Mrrow.”'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'Wobbly comes later, Sami. A detective does not guess, Noor. A detective checks. So I added a tray to my atom kit: red beads are protons, grey beads are neutrons. Noor may be amazed.'},
    {who:'sami',face:'wow',say:'Can I add ten neutrons? A hundred? Can I make an atom as big as the library? Please say yes!'},
    {who:'zara',face:'think',say:'Sorry, Sami. A {{nucleus}} is picky. Only some mixes of {{proton|protons}} and {{neutron|neutrons}} are real, so my kit holds only those. And some of those are, well, a bit wobbly.'},
    {who:'narrator',say:'Click... click-click... click, said the old counter. Mr Gurgle landed on the kit and sat on all the grey beads. “Hroo.” (Translation: “Nest.”) Nobody argued. It is very hard to argue with a pigeon.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So here is our puzzle. Carbon is 6 red beads and 6 grey beads. I add TWO more grey beads, and nothing else. What kind of atom do we get?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s kit shows carbon: <b>6 protons</b> (red) and <b>6 neutrons</b> (grey). She adds <b>2 more neutrons</b> and nothing else. What is the atom now?',
    c:'tw-twins',truth:'twin',
    opts:[
      {k:'new',label:'A new element, not carbon any more',icon:nucIcon(6,8,'a new element'),m:'tw-new-element'},
      {k:'twin',label:'Still carbon, but a heavier twin',icon:nucIcon(6,8,'a heavier twin')},
      {k:'same',label:'Exactly the same carbon, no change at all',icon:nucIcon(6,6,'no change'),m:'tw-same-mass'}
    ]
  },
  toyTip:'Press MEET THE TWINS and watch the neutrons. Then change the Element, add or take away a neutron, and try Show the idea and the Goal game.',

  /* 3. the toy: Zara's nucleus kit. Only the real twins from her list can be built:
       hydrogen (1 proton): hydrogen-1 (0 neutrons), hydrogen-2 (1), hydrogen-3 (2, wobbly)
       helium (2 protons): helium-3 (1 neutron), helium-4 (2); both steady
       carbon (6 protons): carbon-12 (6 neutrons), carbon-13 (7), carbon-14 (8, wobbly)
     Mass number = protons + neutrons. The atom is neutral, so the electrons equal the protons.
     The toy starts on carbon-12. When you change the element it starts on hydrogen-1, helium-4 or carbon-12.
     MEET THE TWINS shows the twins of the chosen element one after another, from the lightest, about 1.9 seconds each.
     The wobble is a cartoon. The nucleus is drawn far too big, and the electrons are a model (the canvas says so). */
  toy:function(api){
    var st=api.state,i,r,a;
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',RED='#d6453a',RED2='#b0302a',GREY='#8c9bab',GREY2='#5b6b7c',BLUE='#2a7fd0',BLUE2='#1f5fa6',ORG='#f08a1c',GRN='#2e8a4f';
    var CX=118,CY=142,BR=10.5,SPR=11.5,GOLD=2.39996,R1X=62,R1Y=54,R2X=88,R2Y=70;
    var PAR=1.9,PHOLD=1.5,SET=1.3;
    var IX0=236,IY0=52,IW=272,IH=184;
    var FAM=[
      {name:'hydrogen',Z:1,pat:'P',def:0,iso:[{n:0,w:0},{n:1,w:0},{n:2,w:1}]},
      {name:'helium',Z:2,pat:'NPP',def:1,iso:[{n:1,w:0},{n:2,w:0}]},
      {name:'carbon',Z:6,pat:'NPPNPPNNPNNP',def:0,iso:[{n:6,w:0},{n:7,w:0},{n:8,w:1}]}
    ];
    var GOALS=[
      {t:'helium-3',ok:function(c){return c.el===1&&c.n===1;}},
      {t:'carbon-13',ok:function(c){return c.el===2&&c.n===7;}},
      {t:'hydrogen-2',ok:function(c){return c.el===0&&c.n===1;}},
      {t:'mass number 14',ok:function(c){return c.A===14;}},
      {t:'a wobbly twin',ok:function(c){return c.w;}},
      {t:'helium, 2 neutrons',ok:function(c){return c.el===1&&c.n===2;}}
    ];
    var POS=[];
    for(i=0;i<14;i++){r=SPR*Math.sqrt(i+.5);a=i*GOLD;POS.push({x:Math.cos(a)*r,y:Math.sin(a)*r});}
    ['happy','cheer','worry'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}
    function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
    function plural(n,w){return n+' '+w+(n===1?'':'s');}
    function ty(f,k){return k<f.pat.length?f.pat.charAt(k):'N';}
    function cur(){var f=FAM[st.el],o=f.iso[st.ix],A=f.Z+o.n;return {el:st.el,ix:st.ix,f:f,Z:f.Z,n:o.n,A:A,w:!!o.w,name:f.name+'-'+A};}
    function sigNow(){return st.el+'|'+st.ix;}

    st.el=2;st.ix=0;st.show=false;st.goalOn=false;st.goal='';st.gi=-1;st.gwon=false;st.gT=0;st.wins=0;
    st.clock=0;st.cel=0;st.flash=0;st.flashTxt='';st.tagTxt='';st.tagT=0;
    st.par=null;st.parDone=0;st.runs=0;st.pair=false;st.hold=0;st.said=true;
    st.seen={'2_0':1};st.vis={2:{0:1}};
    st.bs=[];for(i=0;i<14;i++)st.bs.push(i<12?1:0);
    st.prev=cur();st.last=null;st.sig=sigNow();
    api.cleanup=function(){st.par=null;};

    function info(){var c=st.last||st.prev||cur();return {name:c.name,el:c.f.name,Z:c.Z,n:c.n,A:c.A,w:c.w,wins:st.wins,paraded:st.parDone>0};}
    function maybeRan(){if(st.parDone>0||st.wins>0||st.pair)api.ran(info());}
    function tag(d){
      if(!d)return;
      st.tagTxt=(d>0?'+':'−')+Math.abs(d)+' neutron'+(Math.abs(d)===1?'':'s');st.tagT=1.3;
    }
    function setIx(k){
      var f=FAM[st.el],d=f.iso[k].n-f.iso[st.ix].n;
      st.ix=k;st.seen[st.el+'_'+k]=1;tag(d);SFX.pop();
    }

    /* what Zara says after the child settles on a twin: always the exact numbers the toy shows */
    function settle(){
      var c=cur(),p=st.prev,d,msg,k,n=0;
      st.said=true;st.runs++;st.seen[st.el+'_'+st.ix]=1;
      st.vis[st.el]=st.vis[st.el]||{};st.vis[st.el][st.ix]=1;
      for(k in st.vis[st.el])n++;
      if(n>=2)st.pair=true;
      if(p&&p.el===c.el&&p.ix!==c.ix){
        d=Math.abs(c.n-p.n);
        msg='<b>'+c.name+'</b>: still <b>'+plural(c.Z,'proton')+'</b>, so still '+c.f.name+'! It has '+d+' '+(c.n>p.n?'more':'fewer')+' neutron'+(d===1?'':'s')+' than '+p.name+'. Neutrons: '+c.n+'. Mass number: <b>'+c.A+'</b>.';
      }else{
        msg='<b>'+c.name+'</b>: <b>'+plural(c.Z,'proton')+'</b> + <b>'+plural(c.n,'neutron')+'</b> = mass number <b>'+c.A+'</b>. Add or take away neutrons to meet its twins.';
      }
      msg+=c.w?' It is wobbly: one day it will change.':' It is steady.';
      if(st.goalOn&&!st.gwon)msg+=' Goal: '+st.goal+'.';
      st.prev=c;st.last=c;
      if(c.w)SFX.boing();else SFX.ding();
      api.say(msg,'zara');maybeRan();
    }
    function endParade(){
      var f=FAM[st.el],ns=[],as=[],wl=[],c=cur();
      f.iso.forEach(function(o){var A=f.Z+o.n;ns.push(o.n);as.push(A);if(o.w)wl.push(f.name+'-'+A);});
      st.par=null;st.parDone++;st.said=true;st.hold=0;st.cel=1.8;st.runs++;st.prev=c;st.last=c;st.sig=sigNow();SFX.ding();
      api.say('<b>'+cap(f.name)+' twins</b>: always <b>'+plural(f.Z,'proton')+'</b>. Neutrons: '+ns.join(', ')+'. Mass numbers: '+as.join(', ')+'. '+(wl.length?'Wobbly: '+wl.join(' and ')+'.':'All of them are steady.')+' Now try another element!','zara');
      maybeRan();
    }
    function nextGoal(){
      var n=0,c=cur();
      do{st.gi=(st.gi+1)%GOALS.length;n++;}while(GOALS[st.gi].ok(c)&&n<=GOALS.length);
      st.goal=GOALS[st.gi].t;st.gwon=false;st.gT=0;
    }
    function win(){
      var c=cur();
      st.gwon=true;st.wins++;st.cel=2.2;st.gT=2.8;st.said=true;st.prev=c;st.last=c;SFX.tada();
      api.say('Goal reached: <b>'+c.name+'</b>! '+plural(c.Z,'proton')+' + '+plural(c.n,'neutron')+' = mass number '+c.A+'. Here comes a new goal.','zara');
      maybeRan();
    }
    function resetBalls(){for(var k=0;k<14;k++)st.bs[k]=0;}
    function stepN(dir){
      var f=FAM[st.el],k=st.ix+dir;
      st.par=null;
      if(k<0||k>=f.iso.length){st.flash=1.8;st.flashTxt='No more twins on Zara’s list';SFX.almost();return;}
      setIx(k);
    }
    function pillRect(k,n){var w=150,g=10,x0=(520-(n*w+(n-1)*g))/2;return {x:x0+k*(w+g),y:248,w:w,h:42};}

    api.stepper('Element',1,3,3,function(v){
      st.el=v-1;st.ix=FAM[st.el].def;st.par=null;st.tagT=0;st.flash=0;resetBalls();st.seen[st.el+'_'+st.ix]=1;
      st.prev=cur();st.sig=sigNow();st.hold=0;st.said=true;SFX.pop();
    });
    api.button('➖ Neutron',function(){stepN(-1);});
    api.button('➕ Neutron',function(){stepN(1);});
    api.button('▶ MEET THE TWINS',function(){
      st.par={k:0,t:0};st.ix=0;st.seen[st.el+'_0']=1;st.said=true;st.hold=0;st.sig=sigNow();st.flash=0;
      st.tagT=0;SFX.swish();
    },'go big');
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});
    api.toggle('🎯 Goal game',function(on){
      st.goalOn=on;SFX.pop();
      if(on){nextGoal();api.say('Goal game! Build <b>'+st.goal+'</b>. Use Element and the neutron buttons, then wait a moment.','zara');}
      else{st.gwon=false;st.gT=0;}
    });
    api.onPointer({down:function(x,y){
      var n=FAM[st.el].iso.length,k,q;
      for(k=0;k<n;k++){
        q=pillRect(k,n);
        if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h){if(k!==st.ix){st.par=null;setIx(k);}return;}
      }
    }});

    api.onTick(function(dt){
      var k,tg,sg,f,c;
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.flash>0)st.flash-=dt;
      if(st.tagT>0)st.tagT-=dt;
      c=cur();
      for(k=0;k<14;k++){tg=k<c.A?1:0;st.bs[k]+=(tg-st.bs[k])*Math.min(1,dt*10);if(Math.abs(tg-st.bs[k])<.01)st.bs[k]=tg;}
      if(st.par){
        f=FAM[st.el];st.par.t+=dt;st.sig=sigNow();st.hold=0;
        if(st.par.k<f.iso.length-1){
          if(st.par.t>=PAR){st.par.k++;st.par.t=0;setIx(st.par.k);}
        }else if(st.par.t>=PHOLD)endParade();
      }else{
        sg=sigNow();
        if(sg!==st.sig){st.sig=sg;st.hold=0;st.said=false;}
        else{st.hold+=dt;if(!st.said&&st.hold>=SET)settle();}
        if(st.goalOn&&!st.gwon&&st.hold>=.9&&GOALS[st.gi].ok(cur()))win();
      }
      if(st.gwon){st.gT-=dt;if(st.gT<=0&&st.goalOn)nextGoal();}
    });

    /* ---------- drawing ---------- */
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
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,240);
      g.addColorStop(0,'#f8e6c4');g.addColorStop(1,'#f0d3a0');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,240);
      ctx.fillStyle='#c98a4f';ctx.fillRect(0,240,520,100);
      ctx.fillStyle='#a8683a';ctx.fillRect(0,240,520,6);
      rr2(4,44,512,196,14);ctx.fillStyle='#fff8e6';ctx.fill();ctx.strokeStyle='#cfae86';ctx.lineWidth=3;ctx.stroke();
    }
    function drawAtom(c){
      var k,j,p,x,y,s,t,jx,jy,gr,n1=Math.min(c.Z,2),n2=c.Z-n1,th;
      if(c.w){
        gr=ctx.createRadialGradient(CX,CY,6,CX,CY,80);
        gr.addColorStop(0,'rgba(240,138,28,'+(.3+.14*Math.sin(st.clock*7)).toFixed(2)+')');gr.addColorStop(1,'rgba(240,138,28,0)');
        ctx.fillStyle=gr;ctx.beginPath();ctx.arc(CX,CY,80,0,Math.PI*2);ctx.fill();
      }
      ctx.strokeStyle='rgba(42,127,208,.45)';ctx.lineWidth=2;ctx.setLineDash([5,6]);
      ctx.beginPath();ctx.ellipse(CX,CY,R1X,R1Y,0,0,Math.PI*2);ctx.stroke();
      if(n2>0){ctx.beginPath();ctx.ellipse(CX,CY,R2X,R2Y,0,0,Math.PI*2);ctx.stroke();}
      ctx.setLineDash([]);
      for(k=0;k<14;k++){
        s=st.bs[k];if(s<.03)continue;
        p=POS[k];t=ty(c.f,k);jx=c.w?Math.sin(st.clock*43+k*2.1)*2.2:0;jy=c.w?Math.cos(st.clock*37+k*1.7)*2.2:0;
        x=CX+p.x+jx;y=CY+p.y+jy;
        circ(x,y,BR*s,t==='P'?RED:GREY,t==='P'?RED2:GREY2,2);
        if(t==='P'&&s>.8)txt('+',x,y+6,18,'#ffffff','center');
      }
      for(j=0;j<n1;j++){th=st.clock*1.9+j*Math.PI*2/n1;circ(CX+R1X*Math.cos(th),CY+R1Y*Math.sin(th),6.5,BLUE,'#ffffff',2);}
      for(j=0;j<n2;j++){th=-st.clock*1.1+j*Math.PI*2/n2;circ(CX+R2X*Math.cos(th),CY+R2Y*Math.sin(th),6.5,BLUE,'#ffffff',2);}
      txt('a model, not to scale',CX,233,17,'#7a4a12','center');
      if(st.tagT>0){ctx.globalAlpha=clamp(st.tagT*2,0,1);outlined(st.tagTxt,CX,66,'#7a4a12',20,'center');ctx.globalAlpha=1;}
    }
    function drawInfo(c){
      var vals=[c.Z,c.n,c.Z],labs=['proton','neutron','electron'],cols=[RED,GREY2,BLUE],dk=[RED2,GREY2,BLUE2],fl=['rgba(214,69,58,.15)','rgba(140,155,171,.24)','rgba(42,127,208,.15)'];
      var k,x,u,bx,by,pulse;
      panel(IX0,IY0,IW,IH,'rgba(255,253,246,.97)','#cfae86');
      txt(c.name,IX0+IW/2,IY0+40,32,INK,'center');
      txt(st.show?('mass number '+c.Z+' + '+c.n+' = '+c.A):('mass number '+c.A),IX0+IW/2,IY0+66,20,'#7a4a12','center');
      for(k=0;k<3;k++){
        x=IX0+7+k*88;
        rr2(x,IY0+76,84,52,10);ctx.fillStyle=fl[k];ctx.fill();ctx.strokeStyle=cols[k];ctx.lineWidth=2.5;ctx.stroke();
        txt(String(vals[k]),x+42,IY0+108,28,dk[k],'center');
        txt(labs[k]+(vals[k]===1?'':'s'),x+42,IY0+123,17,INK,'center');
      }
      if(st.show){
        u=(IW-16)/14;bx=IX0+8;by=IY0+134;
        for(k=0;k<c.A;k++){ctx.fillStyle=k<c.Z?RED:GREY;ctx.fillRect(bx+k*u+1,by,u-2,14);}
      }
      pulse=c.w?.5+.5*Math.sin(st.clock*6):0;
      rr2(IX0+8,IY0+154,IW-16,26,13);
      ctx.fillStyle=c.w?'rgba(255,'+Math.round(228-30*pulse)+','+Math.round(194-50*pulse)+',1)':'#e3f4d8';ctx.fill();
      ctx.strokeStyle=c.w?ORG:GRN;ctx.lineWidth=2.5;ctx.stroke();
      txt(c.w?'wobbly: will change one day':'steady: stays as it is',IX0+IW/2,IY0+173,18,c.w?'#9a4a0a':'#2e6b2e','center');
    }
    function drawPills(c){
      var f=c.f,n=f.iso.length,k,q,o,sel,seen,nm;
      for(k=0;k<n;k++){
        q=pillRect(k,n);o=f.iso[k];sel=k===st.ix;seen=st.seen[st.el+'_'+k];nm=f.name+'-'+(f.Z+o.n);
        rr2(q.x,q.y,q.w,q.h,14);ctx.fillStyle=sel?'#ffe9a8':CREAM;ctx.fill();
        ctx.strokeStyle=sel?INK:(seen?(o.w?ORG:GRN):'#cfae86');ctx.lineWidth=sel?3.5:2.5;ctx.stroke();
        txt(nm,q.x+q.w/2,q.y+28,20,sel?INK:'#46647f','center');
      }
    }
    function captionText(c){
      if(st.flash>0)return st.flashTxt;
      if(st.par)return 'Twin '+(st.par.k+1)+' of '+FAM[st.el].iso.length+': '+c.name;
      if(st.goalOn&&!st.gwon)return 'Use Element and the neutron buttons';
      if(st.show)return 'Electrons are far too light to count';
      if(!st.runs)return 'Press MEET THE TWINS!';
      return 'Add or take away a neutron!';
    }

    api.onDraw(function(){
      var c=cur(),face,bounce,s;
      drawBack();
      drawAtom(c);
      drawInfo(c);
      drawPills(c);
      face=st.cel>0?'cheer':(c.w?'worry':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      s=spr('biscuit',face);if(s)ctx.drawImage(s,10,50-bounce,44,44);
      chip(c.f.name,6,30,'left',CREAM,INK,20);
      chip('Twin '+(st.ix+1)+' of '+c.f.iso.length,514,30,'right',CREAM,INK,18);
      if(st.goalOn){
        if(st.gwon)chip('Goal reached!',260,30,'center','#e3f4d8','#2e6b2e',18);
        else chip('Goal: '+st.goal,260,30,'center','#fff0c2','#7a4a12',18);
      }
      chip(captionText(c),260,328,'center','rgba(255,236,196,.95)','#7a4a12',18);
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='twin'?'You guessed <b>still carbon, a heavier twin</b>, and you were right!':(p==='new'?'You guessed <b>a new element</b>. Not this time!':'You guessed <b>no change at all</b>. Not this time!');
      var tail=L.name?' Your last twin in the toy was <b>'+L.name+'</b>.':'';
      return head+' Carbon with 2 more neutrons is <b>carbon-14</b>: still 6 protons, now 8 neutrons.'+tail;}},
    {who:'noor',face:'smug',say:'Look at the red beads: still 6! The protons decide the element, so it is still carbon. Same red beads, same name. Only the grey ones changed. (Sorry, oxygen. Sorry, biscuit.)'},
    {who:'zara',face:'cheer',say:'Atoms of ONE element with different numbers of neutrons are called {{isotope|isotopes}}. That is the science word for my twins. Carbon-12, carbon-13 and carbon-14 are three isotopes of carbon.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The number in the name is the {{mass-number|mass number}}: the protons PLUS the neutrons. Carbon-12 is 6 + 6 = 12. Carbon-13 is 6 + 7 = 13. Carbon-14 is 6 + 8 = 14. Electrons are far too light to count.'},
    {who:'noor',face:'think',say:'And the electrons? A neutral carbon atom always has 6, to match its 6 protons. So every carbon twin has the same electrons on the outside, and joins up with other atoms in the same way. Only the nucleus is different.'},
    {who:'zara',face:'smug',say:'Now the wobble. On my list, carbon-12 and carbon-13 are steady, but carbon-14 is wobbly. Hydrogen-3 is wobbly too. Helium-3 and helium-4 are both steady, even though helium-4 is heavier.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'A wobbly nucleus is called <b>unstable</b>. One day it changes by itself and throws out a tiny piece or a ray. Carbon-14 is just one neutron heavier than carbon-13. Weight is not the whole story: the MIX of neutrons and protons matters.'},
    {who:'zara',face:'happy',say:'One more honest thing. The shaking is only a cartoon: real nuclei do not shake. The toy also draws the nucleus far too big: a real one is about 100 000 times smaller than its atom. The electrons are a model, not tiny planets.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why can’t I add a hundred neutrons?',a:'A nucleus is a very tight crowd. The protons are all positive, and like charges {{repel}}: they push each other away, like two rubbed balloons. A very strong pull between close neighbours holds the crowd together, and neutrons help. With a bad mix of neutrons, the crowd is wobbly, or it cannot last at all.'},
    {q:'Why do we call them twins? And what is an “isotope”?',a:'Twins have the same protons and the same electrons, so they are the same element and act alike. “Isotope” comes from Greek: “isos” means equal and “topos” means place. Isotopes share one place, one box, on the chart that lists every element. Only the neutrons are different.'},
    {q:'How do scientists write carbon-14 in a short way?',a:'They write the letter C for carbon. A small 14 goes at its top left, and a small 6 at its bottom left. The 14 is the mass number: protons plus neutrons. The 6 is the number of protons. So the neutrons are 14 − 6 = 8.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'tw-twins',uses:['isotope'],q:'Atoms of the same element with different numbers of neutrons are called ___.',
      bank:[{t:'elements',m:'tw-new-element'},'isotopes','nuclei'],a:'isotopes',
      why:'Isotopes are twins: the same number of protons, so the same element, but a different number of neutrons. Carbon-12 and carbon-14 are two isotopes of carbon. Different elements would have different numbers of protons.'},
    {c:'tw-twins',q:'Carbon-12 and carbon-14 are twins. What is DIFFERENT about them?',
      opts:[{t:'Their number of protons',m:'tw-proton-differ'},'Their number of neutrons',{t:'Their number of electrons',m:'tw-electrons-differ'}],a:1,
      why:'Both twins have 6 protons and 6 electrons. Carbon-12 has 6 neutrons and carbon-14 has 8. The number of neutrons is the only thing that is different.'},
    {type:'num',c:'tw-mass',uses:['mass-number'],q:'Hydrogen-3 has 1 proton. How many neutrons does it have? Dial the number.',
      a:2,unit:'neutrons',min:0,max:8,step:1,wrong:{'3':'tw-name-neutrons','1':'tw-mass-electrons'},
      why:'The mass number counts protons AND neutrons. Hydrogen-3 has mass number 3 and 1 proton, so 3 − 1 = 2 neutrons. The 3 in the name is not the number of neutrons, and electrons are not counted.'},
    {type:'teach',c:'tw-twins',uses:['isotope'],q:'(Biscuit asks: “Mrrow? Carbon-12 and carbon-14 are twins. Are they equally heavy?”) What do you teach her?',
      opts:[{t:'Yes, because both of them are carbon atoms',m:'tw-same-mass'},{t:'No, because carbon-14 has two more electrons',m:'tw-electrons-differ'},'No, because carbon-14 has two more neutrons'],a:2,
      why:'Carbon-14 has two more neutrons than carbon-12, and neutrons are heavy. Both twins have 6 electrons, so extra neutrons do not bring extra electrons. Being the same element does not make two atoms equally heavy.'},
    {type:'fill',c:'tw-mass',uses:['mass-number'],q:'Protons and neutrons added together make the ___ number of an atom.',
      bank:['mass',{t:'proton',m:'tw-mass-protons'},'charge'],a:'mass',
      why:'The mass number is protons PLUS neutrons: for carbon-14, 6 + 8 = 14. Counting only the protons would give just 6. Electrons are far too light to be counted.'},
    {c:'tw-mass',uses:['isotope'],q:'Carbon-13 has one more neutron than carbon-12. Which of these is true?',
      opts:['Both are carbon, and both of them are steady',{t:'Carbon-13 is wobbly: it is the heavier twin',m:'tw-heavy-wobbly'},{t:'Carbon-13 is not carbon: it has an extra neutron',m:'tw-new-element'}],a:0,
      why:'Carbon-13 still has 6 protons, so it is still carbon. Carbon-12 and carbon-13 are both steady. A heavier twin is not always wobbly: helium-4 is heavier than helium-3 and is steady too. The mix of neutrons and protons matters.'}
  ],

  /* practice questions on this chapter's own ideas, used in later reviews */
  more:[
    {c:'tw-twins',q:'Atom P has 8 protons and 8 neutrons. Atom Q has 8 protons and 10 neutrons. Both are neutral. What is true?',
      opts:[{t:'P and Q are two different elements',m:'tw-new-element'},'P and Q are twins of one element',{t:'Q has more electrons than P has',m:'tw-electrons-differ'}],a:1,
      why:'Both have 8 protons, so they are the same element. Only the neutrons differ, so they are isotopes.'},
    {type:'num',c:'tw-twins',q:'A neutral oxygen atom has 8 protons. Its twin has 2 more neutrons. How many electrons does the neutral twin have?',
      a:8,unit:'electrons',min:0,max:24,step:1,wrong:{'10':'tw-electrons-differ'},
      why:'A twin has the same number of protons, 8. A neutral atom has as many electrons as protons. Neutrons need no electrons.'},
    {type:'num',c:'tw-mass',q:'An atom has 8 protons, 10 neutrons and 8 electrons. What is its mass number?',
      a:18,unit:'',min:0,max:40,step:1,wrong:{'26':'tw-mass-electrons','8':'tw-mass-protons','10':'tw-name-neutrons'},
      why:'The mass number is protons plus neutrons: 8 + 10 = 18. Electrons are too light to count.'},
    {c:'tw-mass',q:'In the name nitrogen-15, what does the 15 count?',
      opts:['Its protons and neutrons together',{t:'Only the neutrons in the nucleus',m:'tw-name-neutrons'},{t:'Only the protons in the nucleus',m:'tw-mass-protons'}],a:0,
      why:'The number in the name is the mass number. It counts protons and neutrons together.'},
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and make sense without the toy */
  recall:[
    {c:'ni-count',uses:['proton','electron'],q:'Zara’s chart: 2 protons is helium and 3 protons is lithium. A neutral lithium atom loses one electron. What is it now?',
      opts:['Still lithium, and now it is positive',{t:'Still lithium, and now it is negative',m:'ni-lost-negative'},{t:'Helium, because it has 2 electrons left',m:'ni-electrons-decide'}],a:0,
      why:'The protons decide the element, so it is still lithium. It now has 3 plus but only 2 minus, so it is positive. An electron is negative: taking one away leaves more plus, not more minus.'},
    {c:'es-force',uses:['attract'],q:'A glass rod hangs on a thread with a positive charge. Which of these would it attract?',
      opts:['A balloon with a negative charge',{t:'A second rod with a positive charge',m:'es-mixup'},{t:'Nothing: only magnets can pull',m:'es-only-magnets'}],a:0,
      why:'Opposite charges attract, so the positive rod pulls on the negative balloon. Two positive rods would repel. And magnets are not the only things that can pull without touching: charges can too.'},
    {c:'sk-element',uses:['element','atom'],q:'Zara lists oxygen, copper and water. Which ONE of these is not an element?',
      opts:[{t:'Oxygen, because it is a gas and not a metal',m:'sk-metals'},{t:'Copper, because a wire has countless atoms',m:'sk-one-atom'},'Water, because it has two kinds of atom'],a:2,
      why:'An element has only one kind of atom. Water has hydrogen atoms and oxygen atoms joined, so it is not an element. Oxygen is an element, though it is a gas. Copper is an element, and a wire is made of countless copper atoms, all the same kind.'},
    {type:'fill',c:'ec-current',uses:['current','circuit'],q:'In a simple loop with one lamp, the current going into the lamp is ___ the current coming out.',
      bank:['smaller than',{t:'bigger than',m:'ec-used-up'},'the same as'],a:'the same as',
      why:'The lamp does not use up the current. The electrons keep going round the whole loop, so the current is the same everywhere. The lamp changes some of the energy the electrons carry into light and heat.'}
  ],

  gadget:{id:'twins',name:'Atom Twins Board',line:'Back home, Khala Zara hangs a little board with two carbon atoms side by side. Both have six red protons. One has six grey neutrons and the other has eight. “Same element, different twins. The one with eight is the wobbly one.”'},

  /* the cliffhanger: leads into chapter 4 (the counter clicks everywhere) */
  next:{
    beats:[
      {who:'noor',face:'think',say:'Khala, wobbly nuclei throw out tiny pieces one day. And this counter listens for tiny pieces. That must be where the clicks come from! But then... where are the wobbly atoms? Near us?'},
      {who:'zara',face:'smug',holds:{zara:'mug'},say:'A very good guess, Noor. To find out, someone would have to carry the counter around and listen. And that someone must NOT be... Sami! Sami, put that down! Do NOT run with it on the stairs!'},
      {who:'narrator',scene:'roof',say:'Too late. Sami was already out of the door, up the stairs and running round the roof with the counter held high, like a torch. It clicked by the water tank. It clicked by the charpai. It clicked EVERYWHERE.'},
      {who:'sami',face:'wow',say:'KHALA! We are SURROUNDED!'}
    ],
    teaser:'Next: the counter clicks everywhere…'
  }
});
})();
