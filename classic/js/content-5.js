/* Physics Lab v2 - World 5 "Inside the Atom": rooms 5.1 (Atom Builder) and 5.2 (Unstable Atoms).
   Cover ids: outcomes are numbered straight through each room, in syllabus order.
   5.1.1-5.1.3 = 5.1.1 The atom (1-3); 5.1.4-5.1.11 = 5.1.2 The nucleus (1-8).
   5.2.1-5.2.5 = Detection (1-5); 5.2.6-5.2.9 = Three emissions (1-4); 5.2.10-5.2.14 = Decay (1-5);
   5.2.15-5.2.17 = Half-life (1-3); 5.2.18-5.2.20 = Safety (1-3). */
(function(){
/* ---------------- small shared helpers for the sims ---------------- */
var EL=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg'];
var ELN=['Hydrogen','Helium','Lithium','Beryllium','Boron','Carbon','Nitrogen','Oxygen','Fluorine','Neon','Sodium','Magnesium'];
function elSym(z){return z>=1&&z<=EL.length?EL[z-1]:'?';}
function elName(z){return z>=1&&z<=ELN.length?ELN[z-1]:'unknown';}
/* draw nucleons packed in a small ball; p red (+), n grey (0), mixed evenly. r = size of one nucleon (auto if left out) */
function drawNucleus(cx,cy,p,n,t,r){
  var tot=p+n,i,a,rad,x,y,isP;
  if(!r)r=clamp(40/(1.75*Math.sqrt(Math.max(1,tot-1))+1),3.5,11);
  for(i=0;i<tot;i++){
    a=i*2.4+(t||0)*.35;rad=r*1.75*Math.sqrt(i);
    isP=Math.floor((i+1)*p/tot)>Math.floor(i*p/tot);
    x=cx+Math.cos(a)*rad;y=cy+Math.sin(a)*rad;
    circ(x,y,r,isP?'#e2574c':'#9aa5b5','#fff',1.5);
    if(isP&&r>=5.5){line2(x-r*.45,y,x+r*.45,y,'#fff',2);line2(x,y-r*.45,x,y+r*.45,'#fff',2);}
  }
}
/* number of neutrons from A and Z */
function nCount(A,Z){return Math.max(0,A-Z);}

/* ---------------- words: room 5.1 ---------------- */
PL.word({id:'atom',w:'atom',say:'AT-um',room:'5.1',
  mean:'A tiny, tiny piece of stuff. Everything around you is built from atoms.',
  ex:'A single atom is far too small to see, even with a school microscope.',
  root:'From the Greek "atomos", which means "cannot be cut". People once thought atoms could not be split.',ur:'ایٹم',
  formal:'The smallest particle of an element. It has a small positively charged nucleus surrounded by negatively charged electrons, and has no overall charge.'});
PL.word({id:'nucleus',w:'nucleus',say:'NYOO-klee-us',room:'5.1',
  mean:'The tiny heavy lump in the middle of an atom. It is made of protons and neutrons.',
  ex:'In the middle of every atom sits a nucleus, much smaller than the atom itself.',
  root:'Latin "nucleus" means "the kernel inside a nut". The plural is "nuclei" (NYOO-klee-eye).',ur:'مرکزہ',
  formal:'The central part of an atom. It contains protons and neutrons, is positively charged and holds almost all of the mass of the atom.'});
PL.word({id:'proton',w:'proton',say:'PRO-ton',room:'5.1',
  mean:'A particle inside the nucleus that has a positive (+) charge.',
  ex:'Every atom of carbon has six protons in its nucleus.',ur:'پروٹون',
  mix:['neutron','electron'],mixNote:'A proton is positive and lives in the nucleus. An electron is negative and whizzes around outside.',
  mixQ:[{s:'The particle with a positive charge, inside the nucleus, is the ___ .',a:'proton',b:'electron',ans:'a',why:'Protons are positive and sit in the nucleus. Electrons are negative and move around it.'}],
  formal:'A particle in the nucleus with relative charge +1 and relative mass 1.'});
PL.word({id:'neutron',w:'neutron',say:'NYOO-tron',room:'5.1',
  mean:'A particle inside the nucleus that has no charge at all. It is neither positive nor negative.',
  ex:'A neutron sits in the nucleus next to the protons and has no charge.',ur:'نیوٹران',
  root:'It sounds like "neutral", which means "on neither side". A neutron is neutral.',
  formal:'A particle in the nucleus with relative charge 0 and relative mass 1.'});
PL.word({id:'electron',w:'electron',say:'ih-LEK-tron',room:'5.1',
  mean:'A tiny particle with a negative (−) charge that whizzes around the outside of the nucleus.',
  ex:'Each electron is much, much lighter than a proton.',ur:'الیکٹران',
  mix:['proton'],mixNote:'An electron is negative and very light. A proton is positive and much heavier.',
  mixQ:[{s:'The tiny negative particle that moves around the nucleus is the ___ .',a:'proton',b:'electron',ans:'b',why:'Electrons are negative and orbit the nucleus. Protons are positive and stay inside it.'}],
  formal:'A particle with relative charge −1 and a tiny mass (about 1/1840 of a proton). Electrons orbit the nucleus.'});
PL.word({id:'ion',w:'ion',say:'EYE-on',room:'5.1',
  mean:'An atom that has lost or gained electrons, so it is no longer balanced. It has a charge.',
  ex:'When an atom loses an electron it becomes an ion.',ur:'آئن',
  root:'From Greek "ion", which means "going". Ions were first noticed "going" through water to the two ends of a battery.',
  formal:'An atom (or group of atoms) with an overall electric charge because it has lost or gained electrons.'});
PL.word({id:'positive-ion',w:'positive ion',say:'POZ-ih-tiv EYE-on',room:'5.1',
  mean:'An atom that has lost one or more electrons. It has more + than −, so it is positive.',
  ex:'If a sodium atom loses an electron, it becomes a positive ion.',mix:['negative-ion'],
  formal:'An atom that has lost one or more electrons, so it has more protons than electrons and an overall positive charge.'});
PL.word({id:'negative-ion',w:'negative ion',say:'NEG-uh-tiv EYE-on',room:'5.1',
  mean:'An atom that has gained one or more extra electrons. It has more − than +, so it is negative.',
  ex:'When a chlorine atom gains an electron, it becomes a negative ion.',mix:['positive-ion'],
  mixQ:[{s:'An atom that has GAINED an extra electron is a ___ .',a:'positive-ion',b:'negative-ion',ans:'b',why:'Extra electrons are negative, so the atom ends up negative.'}],
  formal:'An atom that has gained one or more electrons, so it has more electrons than protons and an overall negative charge.'});
PL.word({id:'overall-charge',w:'overall charge',say:'OH-ver-awl CHARJ',room:'5.1',
  mean:'What you get when you add up all the + charges and all the − charges. Equal amounts cancel to zero.',
  ex:'The overall charge of a balanced atom is zero.',
  formal:'Overall charge = (number of protons) − (number of electrons), in units of the proton charge. A neutral atom has overall charge 0.'});
PL.word({id:'scatter',w:'scatter',say:'SKAT-er',room:'5.1',
  mean:'To be knocked off a straight path and sent flying in different directions.',
  ex:'When the ball hit the skittles, they began to scatter all over the floor.',
  formal:'Scattering: particles change direction after hitting or passing close to something. In alpha-particle scattering, a thin gold foil scatters some alpha particles through large angles.'});
PL.word({id:'scientific-model',w:'model',say:'MOD-ul',room:'5.1',
  mean:'An idea or picture that helps us explain things we cannot see directly. Better evidence can change it.',
  ex:'Scientists draw a model of the atom because nobody can see one directly.',
  formal:'A scientific model is a simplified description that explains observations and can be improved when new evidence is found.'});
PL.word({id:'nuclear-model',w:'nuclear model',say:'NYOO-klee-ur MOD-ul',room:'5.1',
  mean:'The picture of an atom as a tiny, heavy, positive nucleus with electrons around it and mostly empty space.',
  ex:'The nuclear model says that an atom is mostly empty space.',
  formal:'The nuclear model of the atom: a very small, positively charged nucleus containing most of the mass, surrounded by orbiting electrons, with mostly empty space between.'});
PL.word({id:'element',w:'element',say:'EL-ih-ment',room:'5.1',
  mean:'A kind of stuff made of only one kind of atom, like gold, iron or oxygen.',
  ex:'Gold is an element because it is made of gold atoms and nothing else.',ur:'عنصر',
  formal:'A substance made of atoms that all have the same proton number. Each element has its own symbol, such as C for carbon.'});
PL.word({id:'nucleon',w:'nucleon',say:'NYOO-klee-on',room:'5.1',
  mean:'A name for any particle in the nucleus: a proton or a neutron.',
  ex:'A nucleon is either a proton or a neutron.',
  root:'It means "a particle of the nucleus", from the word "nucleus".',
  formal:'A particle in the nucleus. Protons and neutrons are both nucleons, and each has a relative mass of 1.'});
PL.word({id:'proton-number',w:'proton number',say:'PRO-ton NUM-ber',room:'5.1',
  mean:'How many protons are in the nucleus. It tells you which element the atom is.',
  ex:'The proton number of carbon is 6, so every carbon atom has six protons.',ur:'ایٹمی عدد',
  mix:['nucleon-number'],mixNote:'Proton number counts only the protons. Nucleon number counts protons and neutrons together.',
  formal:'Proton number (atomic number) Z = number of protons in the nucleus. The relative charge on the nucleus is +Z.'});
PL.word({id:'nucleon-number',w:'nucleon number',say:'NYOO-klee-on NUM-ber',room:'5.1',
  mean:'How many protons and neutrons there are, added together, in the nucleus.',
  ex:'The nucleon number of helium-4 is 4: two protons plus two neutrons.',ur:'کمیتی عدد',
  mix:['proton-number'],
  mixQ:[{s:'The number of protons AND neutrons together is the ___ .',a:'proton-number',b:'nucleon-number',ans:'b',why:'Nucleon means proton or neutron, so the nucleon number counts both.'}],
  formal:'Nucleon number (mass number) A = number of protons + number of neutrons. The relative mass of a nucleus is about A. Number of neutrons = A − Z.'});
PL.word({id:'nuclide',w:'nuclide',say:'NYOO-klide',room:'5.1',
  mean:'One particular kind of nucleus, with a certain number of protons and a certain number of neutrons.',
  ex:'Carbon-12 and carbon-14 are two different nuclides.',
  formal:'Nuclide notation writes the symbol X of the element with the nucleon number A at the top left and the proton number Z at the bottom left. Example: carbon-12 is written ¹²₆C (A = 12, Z = 6).'});
PL.word({id:'isotope',w:'isotope',say:'EYE-so-tohp',room:'5.1',
  mean:'Atoms of the same element that have different numbers of neutrons, so they have different masses.',
  ex:'Carbon-12 and carbon-14 are two isotopes of carbon.',ur:'آئسوٹوپ',
  root:'From Greek "isos" (equal) and "topos" (place): the same place in the periodic table.',
  formal:'Isotopes are atoms of the same element (same proton number) with different numbers of neutrons (different nucleon numbers). An element may have more than one isotope.'});
PL.word({id:'nuclear-fission',w:'nuclear fission',say:'NYOO-klee-ur FISH-un',room:'5.1',
  mean:'A big nucleus splits into two smaller nuclei. Energy is let out.',
  ex:'In nuclear fission, one heavy nucleus splits into two lighter ones.',
  root:'"Fission" comes from Latin "fissio", which means "splitting".',
  formal:'The splitting of a large nucleus into two smaller nuclei, usually with extra neutrons, releasing energy. The total mass of the products is slightly less than before.'});
PL.word({id:'nuclear-fusion',w:'nuclear fusion',say:'NYOO-klee-ur FYOO-zhun',room:'5.1',
  mean:'Two small nuclei join to make one bigger nucleus. Energy is let out.',
  ex:'The Sun shines because of nuclear fusion in its middle.',
  root:'"Fusion" comes from Latin "fusio", which means "melting together".',
  formal:'The joining of two small nuclei to form a larger nucleus, releasing energy. The total mass of the product is slightly less than before. It needs very high temperature and pressure.'});
PL.word({id:'nuclear-equation',w:'nuclear equation',say:'NYOO-klee-ur ih-KWAY-zhun',room:'5.1',
  mean:'A sum showing which nuclei go in and which come out. The numbers must balance on both sides.',
  ex:'A nuclear equation must balance, just like a pair of weighing scales.',
  formal:'An equation using nuclide notation. The total nucleon number and the total proton number are the same on both sides of the arrow.'});

/* ---------------- discoveries: room 5.1 ---------------- */
function fmtCh(c){return c>0?'+'+c:(c<0?'−'+(-c):'0');}

PL.disc({id:'atom-builder',room:'5.1',icon:'🧱',title:'Build an Atom',
  words:['atom','nucleus','proton','neutron','electron'],
  cover:['5.1.1','5.1.4','5.1.5'],
  spark:'Build your own atom! Drag the red, grey and blue balls from the tray onto the picture, or just tap them. Watch the name at the top change when you add red balls. What happens to the “charge in total” number?',
  sim:function(api){
    var st=api.state;st.p=0;st.n=0;st.e=0;st.t=0;st.drag=null;
    var CX=260,CY=124,MAXP=12,MAXN=14,MAXE=14;
    var BINS=[{k:'p',x:100,c:'#e2574c',l:'proton +'},{k:'n',x:260,c:'#9aa5b5',l:'neutron'},{k:'e',x:420,c:'#3f87c9',l:'electron −'}];
    function say(){
      if(st.p===0){api.caption('Drag a red proton into the middle to begin.');return;}
      api.caption('This is '+elName(st.p).toLowerCase()+'. Protons '+fmtCh(st.p)+', electrons '+fmtCh(-st.e)+', so the charge in total is '+fmtCh(st.p-st.e)+'.');
    }
    function add(k){if(k==='p'&&st.p<MAXP)st.p++;else if(k==='n'&&st.n<MAXN)st.n++;else if(k==='e'&&st.e<MAXE)st.e++;say();}
    function rem(k){if(k==='p'&&st.p>0)st.p--;else if(k==='n'&&st.n>0)st.n--;else if(k==='e'&&st.e>0)st.e--;say();}
    function clear(){st.p=0;st.n=0;st.e=0;st.drag=null;say();}
    api.button('➖ proton',function(){rem('p');});
    api.button('➖ neutron',function(){rem('n');});
    api.button('➖ electron',function(){rem('e');});
    api.button('↺ Clear',clear);
    api.onReset(clear);
    api.onTick(function(dt){st.t+=dt;});
    api.onPointer({
      down:function(x,y){BINS.forEach(function(b){if(Math.hypot(x-b.x,y-292)<34)st.drag={k:b.k,x:x,y:y,sx:x,sy:y};});},
      move:function(x,y){if(st.drag){st.drag.x=x;st.drag.y=y;}},
      up:function(x,y){
        var d=st.drag;if(!d)return;st.drag=null;
        var moved=Math.hypot(x-d.sx,y-d.sy),dist=Math.hypot(x-CX,y-CY);
        if(moved<14||dist<(d.k==='e'?150:90))add(d.k);
        else api.caption(d.k==='e'?'Drop the electron around the atom.':'Protons and neutrons belong in the nucleus. Drop them in the middle.');
      }});
    api.onDraw(function(){
      skyBg();
      circ(CX,CY,118,'rgba(255,255,255,.55)');
      var rings=[48,78,108],caps=[2,8,8],left=st.e,i,k,put,a;
      for(i=0;i<3;i++){
        if(i===0||left>0)circ(CX,CY,rings[i],null,'rgba(63,135,201,.4)',2);
        put=Math.min(caps[i],left);left-=put;
        for(k=0;k<put;k++){a=st.t*(1.5-i*.35)+k*Math.PI*2/put+i;
          var ex=CX+Math.cos(a)*rings[i],ey=CY+Math.sin(a)*rings[i];
          circ(ex,ey,8,'#3f87c9','#fff',1.5);line2(ex-4,ey,ex+4,ey,'#fff',2);}
      }
      drawNucleus(CX,CY,st.p,st.n,st.t);
      if(st.drag&&st.drag.k!=='e')circ(CX,CY,90,null,'rgba(226,87,76,.5)',2);
      panel(8,8,206,62,'rgba(255,253,246,.92)');
      txt(st.p?elName(st.p):'(add a proton)',18,36,22,'#17395c');
      var ch=st.p-st.e;
      txt('charge in total: '+fmtCh(ch),18,60,18,ch===0?'#3f6a32':(ch>0?'#9a2a20':'#245f9a'));
      panel(386,8,126,86,'rgba(255,253,246,.92)');
      txt('protons '+st.p,396,32,18,'#9a2a20');txt('neutrons '+st.n,396,56,18,'#46647f');txt('electrons '+st.e,396,80,18,'#245f9a');
      panel(8,262,504,74,'rgba(255,253,246,.95)');
      BINS.forEach(function(b){
        circ(b.x,292,16,b.c,'#fff',2);
        if(b.k==='p'){line2(b.x-7,292,b.x+7,292,'#fff',3);line2(b.x,285,b.x,299,'#fff',3);}
        if(b.k==='e')line2(b.x-7,292,b.x+7,292,'#fff',3);
        txt(b.l,b.x,326,18,'#17395c','center');
      });
      if(st.drag){var c=BINS.filter(function(b){return b.k===st.drag.k;})[0].c;circ(st.drag.x,st.drag.y,12,c,'#fff',2);}
    });
    say();
  },
  reveal:'Everything you can touch is made of tiny pieces called {{atom|atoms}}.\n\nIn the middle of every atom is a tiny, heavy lump: the {{nucleus}}. The red balls are {{proton|protons}}. They have a positive (+) charge. The grey balls are {{neutron|neutrons}}. They have no charge at all.\n\nWhizzing around the outside are the blue balls: {{electron|electrons}}. They have a negative (−) charge.\n\nA + and a − cancel each other out. So an atom with as many electrons as protons has no charge in total. The number of protons decides which kind of stuff the atom is!',
  story:{title:'The Samosa That Would Not Stop Shrinking',text:'“How small can I cut a samosa?” asked Sami, holding the knife very carefully, which meant Khala Zara was holding it too.\n\n“Keep cutting for ever,” she said, “and you would end up with an {{atom}}. Billions and billions of them would fit on the full stop at the end of this sentence.”\n\n“Impossible!” breathed Noor, who had read about shrinking potions.\n\nKhala Zara needed a model. She fetched Biscuit the cat and plonked her on the rug. “Biscuit is the {{nucleus}}. He is heavy, he sits in the middle, and he does not want to move.”\n\nBiscuit yawned, which meant yes.\n\n“The {{electron|electrons}} are tiny and fast, and they zoom round the outside,” she said. She pointed at Mr Gurgle the grumpy pigeon, who was flapping crossly around the cat.\n\n“Why does Mr Gurgle not fly away?” asked Sami.\n\n“Electrons are negative and the middle is positive,” said Khala Zara. “Opposite charges pull on each other, so the pull keeps him circling.” Inside the nucleus, she added, the positive {{proton|protons}} and the {{neutron|neutrons}} are squashed together like peas in a pod.\n\n“So an atom is mostly empty, with a cat in the middle?” said Noor.\n\n“Real atoms have no cats, thank goodness,” said Khala Zara.\n\nMr Gurgle landed on the samosa and ate it. “Even pigeons,” said Noor, “are made of atoms.”'},
  inside:{title:'Atoms are mostly empty space',text:'Here are the three particles, with their <b>relative charge</b> and <b>relative mass</b>:\n\n<b>Proton:</b> charge +1, mass 1.<br><b>Neutron:</b> charge 0, mass 1.<br><b>Electron:</b> charge −1, mass about 1/1840 (almost nothing).\n\nSo the nucleus holds nearly all of the mass. One proton is about 1840 times heavier than one electron!\n\nIn a normal atom, the number of electrons equals the number of protons. Carbon has 6 protons and 6 electrons: (+6) + (−6) = 0. No charge in total.\n\nHow big is an atom? About 0.0000000001 metres across. The nucleus is about 100 000 times smaller still. If an atom were a huge stadium, the nucleus would be a grain of sand in the middle.\n\nTry it: what happens to the charge in total if you add a seventh electron to carbon? You will meet that in the next discovery.'},
  challenge:{text:'Build a <b>helium</b> atom: 2 red protons, 2 grey neutrons and 2 blue electrons. Then press Check.',
    hint:'Helium has 2 protons. A balanced atom has the same number of electrons. Add 2 neutrons to the nucleus too.',
    check:function(api){var s=api.state;return s.p===2&&s.n===2&&s.e===2;}},
  checks:[
    {q:'Which particle has a positive (+) charge?',opts:['Electron','Proton','Neutron'],a:1,why:'Protons are positive. Electrons are negative and neutrons have no charge.'},
    {q:'A balanced carbon atom has 6 protons. How many electrons does it have?',opts:['0','3','6'],a:2,why:'Six + and six − cancel out, so the charge in total is zero.'},
    {q:'Where is the nucleus?',opts:['In the middle of the atom','Whizzing round the outside','Spread evenly all through the atom'],a:0,why:'The nucleus is the tiny, heavy lump at the centre.'}
  ],
  home:'Get a bowl of dried chickpeas or lentils and a few big stones. Make a model atom on the table: a small clump in the middle for the nucleus and a few tiny seeds spread far away for electrons. Notice how much empty table there is!',
  dinner:'If an atom is mostly empty space, why does a table feel solid when you push on it?'});

PL.disc({id:'ion-maker',room:'5.1',icon:'⚡',title:'Charge Swap',
  words:['overall-charge','ion','positive-ion','negative-ion'],
  cover:['5.1.2'],
  spark:'Here are two balanced atoms: sodium and fluorine. Drag a blue electron from one atom onto the other, or use the buttons. Watch the colours and the “charge in total” number. Can you make one atom red and the other blue?',
  sim:function(api){
    var st=api.state;st.p=[11,9];st.n=[12,10];st.e=[11,9];st.t=0;st.drag=null;st.moves=0;
    var CY=140,CXS=[125,395],NAMES=['Sodium','Fluorine'];
    function ch(i){return st.p[i]-st.e[i];}
    function say(){
      api.caption(NAMES[0]+': '+fmtCh(st.p[0])+' and '+fmtCh(-st.e[0])+' is '+fmtCh(ch(0))+' in total. '+NAMES[1]+': '+fmtCh(st.p[1])+' and '+fmtCh(-st.e[1])+' is '+fmtCh(ch(1))+' in total.');
    }
    function put(i){if(st.e[i]<16)st.e[i]++;}
    function reset(){st.e=[11,9];st.drag=null;st.moves=0;say();}
    api.button('➡ Send one across',function(){if(st.e[0]>0){st.e[0]--;put(1);st.moves++;}say();},'go');
    api.button('⬅ Send one back',function(){if(st.e[1]>0){st.e[1]--;put(0);st.moves++;}say();});
    api.button('↺ Start again',reset);
    api.onReset(reset);
    api.onTick(function(dt){st.t+=dt;});
    api.onPointer({
      down:function(x,y){for(var i=0;i<2;i++){if(Math.hypot(x-CXS[i],y-CY)<100&&st.e[i]>0){st.e[i]--;st.drag={from:i,x:x,y:y};break;}}},
      move:function(x,y){if(st.drag){st.drag.x=x;st.drag.y=y;}},
      up:function(x,y){
        var d=st.drag;if(!d)return;st.drag=null;
        var t=d.from,best=130;
        for(var i=0;i<2;i++){var dd=Math.hypot(x-CXS[i],y-CY);if(dd<best){best=dd;t=i;}}
        put(t);if(t!==d.from)st.moves++;say();
      }});
    api.onDraw(function(){
      skyBg();
      var i,k,j,c;
      for(i=0;i<2;i++){
        c=ch(i);
        circ(CXS[i],CY,96,c>0?'rgba(226,87,76,.22)':(c<0?'rgba(63,135,201,.25)':'rgba(95,168,79,.18)'));
        var rings=[44,64,84],caps=[2,8,8],left=st.e[i];
        for(k=0;k<3;k++){
          if(left>0)circ(CXS[i],CY,rings[k],null,'rgba(63,135,201,.4)',2);
          var put_=Math.min(caps[k],left);left-=put_;
          for(j=0;j<put_;j++){var a=st.t*(1.4-k*.3)+j*Math.PI*2/put_+k+i;
            var ex=CXS[i]+Math.cos(a)*rings[k],ey=CY+Math.sin(a)*rings[k];
            circ(ex,ey,7,'#3f87c9','#fff',1.5);line2(ex-3.5,ey,ex+3.5,ey,'#fff',2);}
        }
        drawNucleus(CXS[i],CY,st.p[i],st.n[i],st.t,3.3);
        txt(NAMES[i],CXS[i],34,22,'#17395c','center');
        txt(fmtCh(st.p[i])+' and '+fmtCh(-st.e[i]),CXS[i],262,18,'#46647f','center');
        txt('charge in total: '+fmtCh(c),CXS[i],290,18,c===0?'#3f6a32':(c>0?'#9a2a20':'#245f9a'),'center');
      }
      txt('drag an electron ➜',260,326,18,'#46647f','center');
      if(st.drag)circ(st.drag.x,st.drag.y,9,'#3f87c9','#fff',2);
    });
    say();
  },
  reveal:'Normally an atom has the same number of + and −. Its {{overall-charge}} is zero.\n\nBut electrons can move! If an atom <b>loses</b> an electron, it has more + than −. It becomes a {{positive-ion}}.\n\nIf an atom <b>gains</b> an electron, it has more − than +. It becomes a {{negative-ion}}.\n\nBoth kinds are called {{ion|ions}}. Only the electrons move. The nucleus stays exactly the same, so sodium is still sodium.',
  story:{title:'Biscuit and the Naughty Balloon',text:'Load-shedding struck again. The fan stopped, the lights went out, and the rooftop workshop was lit only by Khala Zara’s torch and Sami’s very loud yawn.\n\n“Fun time,” said Khala Zara, producing a balloon from her tool belt. “Noor, rub this on your hair.”\n\nNoor rubbed. Her hair, which had never obeyed anyone, rose up to meet the balloon like a startled hedgehog.\n\n“It is alive!” cried Sami.\n\n“It is {{electron|electrons}},” said Khala Zara. “When you rub, some electrons jump from your hair onto the balloon. Your hair loses them, so it ends up with more + than −. The balloon gains them, so it ends up with more − than +.”\n\n“Like a {{positive-ion}} and a {{negative-ion}}?” said Noor, who had been paying attention.\n\n“Very like,” said Khala Zara. “Opposite charges pull, so hair and balloon stick together. The nuclei stay exactly the same; only the electrons move.”\n\nBiscuit the cat crept up to sniff the balloon. Whoosh! His fur stood up like a dandelion clock.\n\n“Biscuit has a new {{overall-charge}},” announced Noor. “Fluffy.”\n\nBiscuit left the roof in a very dignified puff.'},
  inside:{title:'Counting + and − to find the charge',text:'To find the <b>overall charge</b>, subtract: <b>protons − electrons</b>.\n\nA sodium atom has 11 protons and 11 electrons. (+11) + (−11) = 0.\n\nLet it lose one electron. Now it has 11 protons and 10 electrons: (+11) + (−10) = <b>+1</b>. That is a positive ion. We write it Na⁺.\n\nA fluorine atom has 9 protons and 9 electrons. Let it gain one electron: (+9) + (−10) = <b>−1</b>. That is a negative ion. We write it F⁻.\n\nSome toothpastes contain sodium fluoride, made of these two kinds of ions.\n\nWhat if an atom loses two electrons? Then it is +2. Count and see!'},
  challenge:{text:'Make sodium a <b>+1</b> ion and fluorine a <b>−1</b> ion at the same time. Then press Check.',
    hint:'Move one electron from sodium over to fluorine. Use the button, or drag it across.',
    check:function(api){var s=api.state;return s.e[0]===10&&s.e[1]===10;}},
  checks:[
    {q:'An atom has 8 protons and 9 electrons. What is its overall charge?',opts:['+1','0','−1'],a:2,why:'Eight + and nine − leaves one extra −, so it is −1.'},
    {q:'A sodium atom loses one electron. What is it now?',opts:['A negative ion','A positive ion','Still balanced'],a:1,why:'It has more + than −, so it is a positive ion.'},
    {q:'When an atom becomes an ion, what changes?',opts:['Nothing changes at all','The number of protons','The number of electrons'],a:2,why:'Only the electrons move. The nucleus stays the same.'}
  ],
  home:'Ask a grown-up to blow up a balloon. Rub it on your dry hair or a woolly jumper for 10 seconds. Hold it near small bits of paper, or near a thin trickle of water from a tap. What does it do?',
  dinner:'Why does a rubbed balloon stick to the wall for a while, but fall off later?'});

PL.disc({id:'gold-foil',room:'5.1',icon:'🥇',title:'Surprise in the Gold',
  words:['scatter','scientific-model','nuclear-model'],
  cover:['5.1.3'],
  spark:'Tiny red balls are aimed at a very thin sheet of gold. Send some across! Where do they go? Most of them? A few of them? Then switch to the “old idea” and send some more. What changes?',
  sim:function(api){
    var st=api.state;st.mode=0;st.queue=0;st.cnt=[0,0,0,0];st.total=0;st.t=0;st.spawn=0;st.n=0;
    var V=260,K=0.25*V*V,EPS=.3,R=22,bul=[],trails=[],atoms=[];
    [[270,[50,106,162,218,274]],[300,[78,134,190,246]],[330,[40,96,152,208,264]]].forEach(function(L){L[1].forEach(function(y){atoms.push({x:L[0],y:y});});});
    function say(){
      api.caption(st.total?'Balls sent so far: '+st.total+'. Straight on: '+st.cnt[0]+'. Bent a little: '+st.cnt[1]+'. Bent a lot: '+st.cnt[2]+'. Bounced back: '+st.cnt[3]+'.':'Press Send to aim tiny balls at the gold foil.');
    }
    function clearAll(){bul.length=0;trails.length=0;st.queue=0;st.cnt=[0,0,0,0];st.total=0;say();}
    function fire(n){st.queue=Math.min(300,st.queue+n);}
    api.button('🔴 Send 20',function(){fire(20);},'go');
    api.button('🔴 Send 100',function(){fire(100);});
    api.button('🔁 Real foil / old idea',function(){st.mode=st.mode?0:1;clearAll();});
    api.button('🧹 Clear',clearAll);
    api.onReset(function(){st.mode=0;clearAll();});
    function finish(b){
      var ang=Math.abs(Math.atan2(b.vy,b.vx))*180/Math.PI,c=ang<5?0:(ang<30?1:(ang<90?2:3));
      st.cnt[c]++;st.total++;trails.push({pts:b.path,c:c,life:2.2});if(trails.length>140)trails.shift();
    }
    api.onTick(function(dt){
      st.t+=dt;st.spawn+=dt;
      while(st.queue>0&&st.spawn>=1/30){st.spawn-=1/30;st.queue--;var y0=26+Math.random()*264;bul.push({x:26,y:y0,vx:V,vy:0,path:[[26,y0]],age:0});}
      if(st.queue<=0)st.spawn=Math.min(st.spawn,1/30);
      var i,j,done=false;
      for(i=bul.length-1;i>=0;i--){
        var b=bul[i],rem=dt,guard=0;b.age+=dt;
        while(rem>1e-6&&guard<400){
          guard++;
          var rmin=1e9,ax=0,ay=0,sp=Math.max(1,Math.hypot(b.vx,b.vy));
          for(j=0;j<atoms.length;j++){
            var dx=b.x-atoms[j].x,dy=b.y-atoms[j].y,r=Math.hypot(dx,dy);
            if(r<rmin)rmin=r;
            if(r<130){var f=st.mode?(r<R?K*r/(R*R*R):K/(r*r+1)):K/(r*r+EPS*EPS);ax+=f*dx/Math.max(r,1e-6);ay+=f*dy/Math.max(r,1e-6);}
          }
          var h=Math.min(rem,1/240,.1*Math.max(rmin,.3)/sp);
          b.vx+=ax*h;b.vy+=ay*h;b.x+=b.vx*h;b.y+=b.vy*h;rem-=h;
        }
        var lp=b.path[b.path.length-1];
        if(Math.hypot(b.x-lp[0],b.y-lp[1])>7)b.path.push([b.x,b.y]);
        if(b.x>525||b.x<-10||b.y<-10||b.y>350||b.age>10){b.path.push([b.x,b.y]);finish(b);bul.splice(i,1);done=true;}
      }
      for(i=trails.length-1;i>=0;i--){trails[i].life-=dt;if(trails[i].life<=0)trails.splice(i,1);}
      if(done)say();
    });
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='rgba(255,224,150,.28)';ctx.fillRect(246,28,108,272);
      txt('thin gold foil',300,20,18,'#8a5a00','center');
      atoms.forEach(function(a){
        if(st.mode===0){circ(a.x,a.y,R,'rgba(63,135,201,.2)','rgba(63,135,201,.35)',1.5);}
        else{circ(a.x,a.y,R,'rgba(226,87,76,.3)','rgba(226,87,76,.5)',1.5);circ(a.x-8,a.y+4,3,'#3f87c9');circ(a.x+7,a.y-8,3,'#3f87c9');circ(a.x+8,a.y+9,3,'#3f87c9');}
      });
      trails.forEach(function(t){
        ctx.globalAlpha=Math.min(1,t.life)*(t.c===0?.35:.85);
        ctx.strokeStyle=['#7fb3e0','#ffb64d','#e2574c','#9a2a20'][t.c];ctx.lineWidth=t.c>=2?3:2;
        ctx.beginPath();t.pts.forEach(function(p,k){if(k)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);});ctx.stroke();
      });
      ctx.globalAlpha=1;
      if(st.mode===0)atoms.forEach(function(a){circ(a.x,a.y,3.5,'#e2574c','#fff',1);});
      bul.forEach(function(b){circ(b.x,b.y,4.5,'#e2574c','#fff',1.5);});
      ctx.fillStyle='#46647f';ctx.fillRect(0,22,14,274);
      for(var y=40;y<296;y+=42)arrow(2,y,22,y,'#fff',3);
      panel(8,6,226,32,'rgba(255,253,246,.94)');
      txt(st.mode?'old idea: spread-out +':'real foil: tiny + dot',16,29,18,'#17395c');
      panel(8,298,504,42,'rgba(255,253,246,.96)');
      txt('straight on: '+st.cnt[0]+'    bent a little: '+st.cnt[1],20,317,18,'#17395c');
      txt('bent a lot: '+st.cnt[2]+'    bounced back: '+st.cnt[3],20,336,18,st.cnt[3]?'#9a2a20':'#17395c');
    });
    say();
  },
  reveal:'Most of the tiny balls went <b>straight through</b> the gold. So an atom must be mostly empty space!\n\nBut a few were knocked off course. Scientists say they {{scatter}}. A very few bounced almost straight back. Something small, heavy and positive had got in their way.\n\nThat something is the nucleus. This {{evidence}} made scientists build a new {{scientific-model|model}} of the atom: the {{nuclear-model}}. The old idea of a spread-out blob of + could not explain the balls that bounced back.',
  story:{title:'The Mystery Behind the Sheet',text:'“There is something behind that sheet,” announced Khala Zara, “and nobody is allowed to peep.”\n\nShe had hung a big white bedsheet across the doorway of the workshop. Sami and Noor sat on the floor with a bag of marbles each.\n\n“We cannot see it,” said Noor, “so we will roll marbles at it and watch where they come out. That is how scientists find things too.”\n\nThey rolled. Click, rattle, rattle. Almost every marble went straight under the sheet and out the other side.\n\n“So most of the space is empty,” said Sami.\n\nA few marbles shot off to the left or right, as if something had flicked them. Then one marble came flying back with a PING and bounced off Mr Gurgle’s head. He complained loudly in pigeon.\n\n“Something small, hard and heavy is hiding in the middle,” said Noor. “It must be tiny, or most marbles would have hit it.”\n\n“Splendid,” said Khala Zara. “You just made a {{scientific-model|model}} from {{scatter|scattering}}. Scientists did the same with gold and tiny particles, and found the {{nucleus}}. They called it the {{nuclear-model}} of the atom.”\n\nShe pulled back the sheet. Behind it sat a very small, very heavy iron weight, and a very cross pigeon.'},
  inside:{title:'How Rutherford’s team found the nucleus',text:'In the real experiment, tiny positive {{alpha|alpha particles}} were aimed at a very thin gold foil, in a sealed box with the air taken out. A screen flashed when a particle hit it.\n\nThree surprises, three conclusions:\n\n<b>1.</b> Most particles went straight through. So an atom is <b>mostly empty space</b>, and the nucleus is very small.<br><b>2.</b> A few were turned through large angles, and only about 1 in 8000 came almost straight back. Something very heavy was in the way, so the <b>nucleus has most of the mass</b>.<br><b>3.</b> Alpha particles are positive and they were pushed away. Like charges push apart, so the <b>nucleus is positive</b>.\n\nThe older idea, a smooth blob of + with electrons dotted in it, could not make a single particle bounce back. It had to be replaced. That is how science works: better evidence, better model.\n\nIn this game, the foil is drawn only three atoms thick, and the bounces happen more often, so that you can see them.'},
  challenge:{text:'Using the <b>real foil</b>, send tiny balls until at least <b>one bounces back</b>. Then press Check.',
    hint:'Bounces back are rare. Press Send 100 a few times. Make sure it says “real foil”, not “old idea”.',
    check:function(api){var s=api.state;return s.mode===0&&s.cnt[3]>=1;}},
  checks:[
    {q:'Most alpha particles went straight through the gold foil. What does that show?',opts:['An atom is mostly empty space','An atom is solid all the way through','The gold was too thick'],a:0,why:'If atoms were solid, the particles would have been stopped or bent. Most went straight through.'},
    {q:'A few particles bounced almost straight back. Why?',opts:['They hit an electron','The foil was moving','They hit a tiny, heavy, positive nucleus'],a:2,why:'Only something small, heavy and positive could push a particle right back.'},
    {q:'Why does the nucleus push alpha particles away?',opts:['Gold is magnetic','Both are positive, so they push apart','Both are very heavy'],a:1,why:'Like charges push each other away. The nucleus and the alpha particle are both positive.'}
  ],
  home:'Ask a grown-up to cut two gaps in opposite sides of a big cardboard box. Hide a small tin in the middle and cover the top so you cannot see in. Roll a marble in through one gap 20 times. Can you tell where the tin is from the way the marble comes out?',
  dinner:'We cannot see atoms, even with a school microscope. So how can scientists know what is inside them?'});

PL.disc({id:'number-detectives',room:'5.1',icon:'🔢',title:'Number Detectives',
  words:['element','proton-number','nucleon','nucleon-number','nuclide'],
  cover:['5.1.6','5.1.7','5.1.10','5.1.11'],
  spark:'Slide to choose how many red protons and grey neutrons are in the nucleus. Watch the name of the atom, and the little code on the right. What happens to the code when you add a neutron? What about when you add a proton?',
  sim:function(api){
    var st=api.state;st.p=6;st.n=6;st.t=0;
    api.slider('🔴 Protons',1,12,6,1,function(v){st.p=v;},function(v){return v+' protons';});
    api.slider('⚪ Neutrons',0,14,6,1,function(v){st.n=v;},function(v){return v+' neutrons';});
    var last='';
    api.onTick(function(dt){
      st.t+=dt;
      var A=st.p+st.n,s=elName(st.p)+'-'+A+': '+st.p+' protons + '+st.n+' neutrons = '+A+' in the nucleus.';
      if(s!==last){last=s;api.caption(s);}
    });
    api.onReset(function(){st.p=6;st.n=6;});
    api.onDraw(function(){
      skyBg();
      var cx=124,cy=128,rings=[52,80,106],caps=[2,8,8],left=st.p,i,k,put,a;
      circ(cx,cy,112,'rgba(255,255,255,.5)');
      for(i=0;i<3;i++){
        if(left>0)circ(cx,cy,rings[i],null,'rgba(63,135,201,.4)',2);
        put=Math.min(caps[i],left);left-=put;
        for(k=0;k<put;k++){a=st.t*(1.4-i*.3)+k*Math.PI*2/put+i;
          var ex=cx+Math.cos(a)*rings[i],ey=cy+Math.sin(a)*rings[i];circ(ex,ey,6,'#3f87c9','#fff',1.5);}
      }
      drawNucleus(cx,cy,st.p,st.n,st.t);
      var A=st.p+st.n;
      panel(246,10,266,230,'rgba(255,253,246,.95)');
      txt(elName(st.p)+'-'+A,379,40,22,'#17395c','center');
      txt(String(A),344,84,32,'#17395c','right');
      txt(String(st.p),344,128,32,'#e2574c','right');
      txt(elSym(st.p),352,128,72,'#17395c','left');
      txt('neutrons: '+A+' − '+st.p+' = '+st.n,379,170,18,'#46647f','center');
      txt('charge of nucleus: +'+st.p,379,198,18,'#9a2a20','center');
      txt('mass of nucleus: about '+A,379,226,18,'#17395c','center');
      for(i=0;i<12;i++){
        var bx=8+i*42.2;
        rr2(bx,252,40,34,6);ctx.fillStyle=(i+1===st.p)?'#ffb64d':'#fff';ctx.fill();ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
        txt(EL[i],bx+20,276,18,'#17395c','center');
        txt(String(i+1),bx+20,306,18,'#46647f','center');
      }
      txt('elements in order of proton number',260,332,18,'#46647f','center');
    });
  },
  reveal:'Count the red protons. That number is the {{proton-number}}. It tells you which {{element}} you have. Six protons is always carbon!\n\nNow count all the red and grey balls together. Each one is a {{nucleon}}. The total is the {{nucleon-number}}.\n\nScientists write each {{nuclide}} as a short code. The nucleon number goes on top. The proton number goes underneath. Then comes the letter for the element.\n\nTo find the neutrons, take away: <b>nucleon number − proton number</b>.',
  story:{title:'The Labelled Drawers',text:'Khala Zara’s workshop had a wall of little drawers. Each drawer had a label with two numbers and a letter, written in her wobbly handwriting.\n\n“Why do the labels look like secret codes?” asked Sami, who liked secret codes.\n\n“The top number says how many things are in the drawer altogether,” said Khala Zara. “The bottom number says how many of them are bolts. The letter says what the drawer is for.”\n\nNoor read a label aloud: “Twelve on top, six underneath. So there are twelve things and six are bolts. The other six must be nuts!”\n\n“Top minus bottom,” said Khala Zara, delighted. “That is exactly how scientists count the {{neutron|neutrons}} in a nucleus. The top number is the {{nucleon-number}}. The bottom number is the {{proton-number}}. The letter tells you the {{element}}.”\n\n“So the drawer is a {{nuclide}}!” said Noor.\n\n“A very tidy one,” said Khala Zara.\n\nMr Gurgle swooped down and stole one bolt. Sami checked the label. “The top number is now eleven, and the bottom is five. It is a different drawer!”\n\n“And a different element,” said Khala Zara, “if it were a real nucleus. Please give back the bolt, Mr Gurgle.”'},
  inside:{title:'The code on the periodic table',text:'Every element has a <b>symbol</b> (C for carbon) and a <b>proton number Z</b>. The nucleon number is <b>A</b>. We write the nuclide with A at the top left and Z at the bottom left.\n\nWorked example, carbon-12: A = 12 and Z = 6. So neutrons = A − Z = 12 − 6 = <b>6</b>.\n\nAnother, oxygen-16: A = 16 and Z = 8, so neutrons = 16 − 8 = <b>8</b>.\n\nTwo more facts:<br>• The relative charge of a nucleus is <b>+Z</b>. Oxygen’s nucleus is +8.<br>• The relative mass of a nucleus is about <b>A</b>, because protons and neutrons each have mass 1 and electrons weigh almost nothing.\n\nThe periodic table lines up the elements by proton number. The game lets you build any mix of protons and neutrons, but in nature only some mixes last.'},
  challenge:{text:'Build the nucleus with <b>proton number 8</b> and <b>nucleon number 16</b>. Then press Check.',
    hint:'Set the protons to 8. Nucleon number is protons + neutrons, so how many neutrons make 16?',
    check:function(api){var s=api.state;return s.p===8&&s.p+s.n===16;}},
  checks:[
    {q:'An atom has nucleon number 23 and proton number 11. How many neutrons does it have?',opts:['34','11','12'],a:2,why:'Neutrons = nucleon number − proton number = 23 − 11 = 12.'},
    {q:'What does the proton number tell you?',opts:['How heavy the atom is','Which element it is','How many electrons are lost'],a:1,why:'The number of protons decides the element. Six protons is carbon.'},
    {q:'A nucleus has 8 protons. What is its relative charge?',opts:['+8','−8','0'],a:0,why:'Each proton is +1 and neutrons are 0, so the charge on the nucleus equals the proton number.'}
  ],
  home:'Find two colours of buttons, beads or dried beans. Make a “nucleus” on the table with 6 of one colour and 6 of the other. Write its code on paper, like a drawer label. Now make one with 7 and 8. Which numbers changed?',
  dinner:'Every gold atom has 79 protons. An atom with 80 protons is mercury. Why is adding just one proton such a big change?'});

PL.word({id:'deuterium',w:'deuterium',say:'dyoo-TEER-ee-um',room:'5.1',
  mean:'A heavier kind of hydrogen. Its nucleus has one proton and also one neutron.',
  ex:'Deuterium is hydrogen with one extra neutron in its nucleus.',
  root:'From Greek "deuteros", which means "second".',
  formal:'Deuterium is the isotope hydrogen-2, written ²₁H: 1 proton and 1 neutron.'});
PL.word({id:'tritium',w:'tritium',say:'TRIT-ee-um',room:'5.1',
  mean:'An even heavier kind of hydrogen. Its nucleus has one proton and two neutrons.',
  ex:'Tritium is hydrogen with two extra neutrons.',
  root:'From Greek "tritos", which means "third".',
  formal:'Tritium is the isotope hydrogen-3, written ³₁H: 1 proton and 2 neutrons. It is radioactive.'});

PL.disc({id:'isotope-twins',room:'5.1',icon:'👯',title:'Nuclear Twins',
  words:['isotope','deuterium','tritium'],
  cover:['5.1.8'],
  spark:'These eight nuclei each have a code on them. Tap two of them to compare. Some pairs are “twins” and some are not. What makes two nuclei twins? Can you find three different pairs of twins?',
  sim:function(api){
    var st=api.state;st.sel=[];st.found={};st.nf=0;st.msg=['Tap two nuclei to compare them.',''];
    var CARDS=[{s:'C',z:6,a:12},{s:'C',z:6,a:13},{s:'C',z:6,a:14},{s:'N',z:7,a:14},{s:'H',z:1,a:1},{s:'H',z:1,a:2},{s:'O',z:8,a:16},{s:'O',z:8,a:18}];
    function pos(i){return {x:8+(i%4)*127,y:i<4?36:146};}
    function compare(){
      var a=CARDS[st.sel[0]],b=CARDS[st.sel[1]];
      if(a.z===b.z&&a.a!==b.a){
        var key=Math.min(st.sel[0],st.sel[1])+'-'+Math.max(st.sel[0],st.sel[1]);
        if(!st.found[key]){st.found[key]=true;st.nf++;}
        st.msg=['Twins! Same protons, different neutrons.','Protons '+a.z+' and '+b.z+'. Neutrons '+(a.a-a.z)+' and '+(b.a-b.z)+'.'];
      }else if(a.a===b.a){
        st.msg=['Not twins. Same top number ('+a.a+'), but','different protons: '+a.z+' and '+b.z+'. Different elements.'];
      }else{
        st.msg=['Not twins. Different protons: '+a.z+' and '+b.z+'.','So they are different elements.'];
      }
    }
    function say(){api.caption(st.msg[0]+' '+st.msg[1]+(st.nf?' Pairs of twins found: '+st.nf+'.':''));}
    function startOver(){st.sel=[];st.found={};st.nf=0;st.msg=['Tap two nuclei to compare them.',''];say();}
    api.button('↺ Start over',startOver);
    api.onReset(startOver);
    api.onPointer({down:function(x,y){
      for(var i=0;i<CARDS.length;i++){
        var p=pos(i);
        if(x>=p.x&&x<=p.x+120&&y>=p.y&&y<=p.y+104){
          var k=st.sel.indexOf(i);
          if(k>=0)st.sel.splice(k,1);
          else{if(st.sel.length>=2)st.sel=[];st.sel.push(i);}
          if(st.sel.length===2)compare();else st.msg=[st.sel.length?'Now tap a second nucleus.':'Tap two nuclei to compare them.',''];
          say();return;
        }
      }
    }});
    api.onDraw(function(){
      skyBg();
      txt('Tap two nuclei. Are they twins?',260,26,18,'#17395c','center');
      var inFound={};
      Object.keys(st.found).forEach(function(k){k.split('-').forEach(function(n){inFound[n]=true;});});
      CARDS.forEach(function(c,i){
        var p=pos(i),sel=st.sel.indexOf(i)>=0,good=sel&&st.sel.length===2&&st.msg[0].charAt(0)==='T';
        rr2(p.x,p.y,120,104,10);ctx.fillStyle=sel?'#fff7e0':'#fff';ctx.fill();
        ctx.strokeStyle=sel?(st.sel.length===2?(good?'#5fa84f':'#ffb64d'):'#ffb64d'):'#cfe0ee';ctx.lineWidth=sel?4:2;ctx.stroke();
        var tot=c.a,rr=clamp(26/(1.75*Math.sqrt(Math.max(1,tot-1))+1),3.2,9);
        drawNucleus(p.x+60,p.y+36,c.z,c.a-c.z,0,rr);
        txt(String(c.a),p.x+50,p.y+80,18,'#17395c','right');
        txt(String(c.z),p.x+50,p.y+99,18,'#e2574c','right');
        txt(c.s,p.x+56,p.y+99,30,'#17395c','left');
        if(inFound[i])txt('★',p.x+114,p.y+22,20,'#ffb64d','right');
      });
      panel(8,262,504,76,'rgba(255,253,246,.96)');
      txt(st.msg[0],20,286,18,'#17395c');
      txt(st.msg[1],20,310,18,'#46647f');
      txt('pairs of twins found: '+st.nf,20,332,18,'#3f6a32');
    });
    say();
  },
  reveal:'The twins you found have the <b>same number of protons</b> but a <b>different number of neutrons</b>. They are the same element, but one is heavier.\n\nScientists call them {{isotope|isotopes}}. Carbon-12, carbon-13 and carbon-14 are three isotopes of carbon. Their top numbers are different. The bottom number is always 6.\n\nHydrogen has two isotopes with their own names: {{deuterium}} (one neutron) and {{tritium}} (two neutrons). An {{element}} can have more than one isotope.',
  story:{title:'The Two Rickshaws',text:'Sami had a clockwork rickshaw. Noor had a clockwork rickshaw. They looked the same, they sounded the same, and they both had one of Khala Zara’s Wobble-o-Matic engines inside.\n\n“Mine is lighter,” said Noor. “Yours is carrying two sandbags.”\n\nSami had indeed put two sandbags in the back, because he wanted to see what would happen.\n\n“Interesting,” said Khala Zara. “The engine decides what kind of rickshaw it is. That is like the {{proton-number}}. The sandbags are like {{neutron|neutrons}}. They make it heavier, but it is still the same kind of rickshaw. Two rickshaws like that are {{isotope|isotopes}}.”\n\n“So sandbags do not change what it is?” asked Sami.\n\n“Not a bit. But swap the engine for a different one and you have a different thing altogether. A different {{element}}.”\n\nSami considered this. Then he threw two more sandbags into the back, just to be sure. The rickshaw sagged, squeaked, and did not move at all.\n\n“Too many neutrons,” said Noor wisely, “can make a nucleus unhappy.”\n\nBiscuit the cat climbed onto the sandbags and agreed.'},
  inside:{title:'Same electrons, same behaviour',text:'<b>Isotopes</b> of one element have the same proton number but different nucleon numbers.\n\nCarbon: ¹²₆C has 6 neutrons, ¹³₆C has 7, ¹⁴₆C has 8. All have 6 protons.<br>Hydrogen: ¹₁H has 0 neutrons, ²₁H (deuterium) has 1, ³₁H (tritium) has 2.<br>Chlorine: ³⁵₁₇Cl has 18 neutrons, ³⁷₁₇Cl has 20. Chlorine in nature is a mixture of both.\n\nSame protons means same number of electrons in a balanced atom. So isotopes of an element behave in almost the same way in everyday chemistry. They only differ in mass, and sometimes in how stable the nucleus is.\n\nWatch the code: if the <b>bottom</b> number changes, the element changes. If only the <b>top</b> number changes, it is an isotope of the same element.'},
  challenge:{text:'Find <b>three different pairs of twins</b>. A star appears on twin nuclei.',
    hint:'Twins have the same bottom number (protons) but a different top number. Try the three carbons, or the two hydrogens, or the two oxygens.',
    check:function(api){return api.state.nf>=3;}},
  checks:[
    {q:'Carbon-12 and carbon-14 are isotopes. What is different about them?',opts:['The number of neutrons','The number of protons','They are different elements'],a:0,why:'Isotopes have the same protons but different neutrons.'},
    {q:'Which pair are isotopes of the same element?',opts:['¹⁴₆C and ¹⁴₇N','¹²₆C and ¹⁴₆C','¹⁶₈O and ¹²₆C'],a:1,why:'¹²₆C and ¹⁴₆C both have 6 protons (bottom number) but different top numbers.'},
    {q:'Hydrogen-2 (deuterium) has 1 proton and 1 neutron. What is its nucleon number?',opts:['0','2','1'],a:1,why:'Nucleon number = protons + neutrons = 1 + 1 = 2.'}
  ],
  home:'Find two identical empty plastic bottles with lids. Put a handful of rice or sand in one. They look exactly the same, but one feels heavier. The bottle is like the protons, and the rice is like the extra neutrons.',
  dinner:'Two people wear the same school uniform, but one carries a very heavy bag. How is that a bit like isotopes?'});

PL.disc({id:'split-and-join',room:'5.1',icon:'✂️',title:'Split and Join',
  words:['nuclear-fission','nuclear-fusion','nuclear-equation'],
  cover:['5.1.9'],
  spark:'Two experiments with nuclei! Press <b>Split</b> to see what happens when a neutron hits a very big nucleus. Press <b>Join</b> to crash two tiny nuclei together. Slide the speed. Do they always stick?',
  sim:function(api){
    var st=api.state;st.mode=0;st.t=0;st.speed=3;st.didFission=false;st.didFusion=false;st.fs=0;st.ft=0;st.x1=40;st.x2=480;st.v1=0;st.v2=0;st.fx=260;
    var KC=1.05e6,CY=104;
    api.slider('🌡️ How fast they crash (for Join)',1,10,3,1,function(v){st.speed=v;},function(v){return 'speed '+v;});
    api.button('✂️ Split a big nucleus',function(){st.mode=1;st.t=0;api.caption('A neutron is heading for the big nucleus…');},'go');
    api.button('🤝 Join two small nuclei',function(){
      st.mode=2;st.fs=1;st.ft=0;st.x1=40;st.x2=480;st.v1=30*st.speed;st.v2=-30*st.speed;api.caption('Two positive nuclei are rushing towards each other…');});
    api.onReset(function(){st.mode=0;st.fs=0;st.t=0;});
    api.onTick(function(dt){
      if(st.mode===0)st.t+=dt;
      if(st.mode===1){
        st.t+=dt;
        if(st.t>=2&&!st.didFission){st.didFission=true;api.caption('Split! One big nucleus became two smaller ones, plus 3 spare neutrons and energy.');}
      }else if(st.mode===2){
        if(st.fs===1||st.fs===3){
          var n=6,h=dt/n,i,d,F;
          for(i=0;i<n&&(st.fs===1||st.fs===3);i++){
            d=st.x2-st.x1;
            if(st.fs===1&&d<30){st.fs=2;st.ft=0;st.fx=(st.x1+st.x2)/2;st.didFusion=true;api.caption('Joined! Two small nuclei became one bigger nucleus, plus a neutron and energy.');break;}
            F=KC/(Math.max(d,30)*Math.max(d,30));
            st.v1-=F*h;st.v2+=F*h;st.x1+=st.v1*h;st.x2+=st.v2*h;
            if(st.fs===1&&st.v1<0){st.fs=3;api.caption('They are both positive, so they pushed each other away. Try crashing them faster!');}
          }
          if(st.fs===3&&(st.x1<-80||st.x2>600))st.fs=4;
        }else if(st.fs===2)st.ft+=dt;
      }
    });
    function blob(x,y,r,label,fill,stroke){circ(x,y,r,fill,stroke,3);if(label)txt(label,x,y+6,18,'#17395c','center');}
    function neut(x,y){circ(x,y,7,'#9aa5b5','#fff',1.5);}
    function glow(x,y,t,tx){
      var a=Math.max(0,1-t/1.4);
      if(a>0){ctx.globalAlpha=a;circ(x,y,20+t*150,null,'#ffb64d',5);circ(x,y,10+t*100,null,'#ffe08a',3);ctx.globalAlpha=1;}
      if(t<2.4)txt('energy!',tx,26,20,'#b36b00','center');
    }
    function lines(a){panel(8,222,504,116,'rgba(255,253,246,.96)');a.forEach(function(s,i){txt(s,20,248+i*24,18,i===0?'#17395c':'#46647f');});}
    api.onDraw(function(){
      skyBg();
      var L=['Press Split to see fission.','Press Join to see fusion.','Both let out energy.'];
      if(st.mode===0){
        blob(130,CY,40,'U-235','#f2b8b0','#e2574c');
        drawNucleus(350,CY,1,1,st.t,9);drawNucleus(440,CY,1,2,st.t,9);
        txt('H-2',350,CY+50,18,'#17395c','center');txt('H-3',440,CY+50,18,'#17395c','center');
        lines(L);
      }else if(st.mode===1){
        var t=st.t,e,dt2;
        if(t<1.4){blob(260,CY,40,'U-235','#f2b8b0','#e2574c');neut(20+190*(t/1.4),CY);}
        else if(t<2){blob(260,CY,40+3*Math.sin(t*50),'U-235','#f2b8b0','#e2574c');}
        else{
          dt2=t-2;e=1-Math.exp(-dt2*2);
          blob(260-120*e,CY+26*e,33,'Ba-141','#f7d58e','#d89a2b');
          blob(260+120*e,CY-14*e,28,'Kr-92','#bfe6c0','#5fa84f');
          neut(260+40*e,CY-80*e);neut(260+210*e,CY+56*e);neut(260-200*e,CY-74*e);
          glow(260,CY,dt2,260);
        }
        if(t<2)lines(['A neutron hits the big nucleus…','It wobbles…','','']);
        else lines(['²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energy','top: 235 + 1 = 236 and 141 + 92 + 3 = 236 ✓','bottom: 92 + 0 = 92 and 56 + 36 + 0 = 92 ✓','mass after: a tiny bit LESS. The rest became energy.']);
      }else{
        if(st.fs===1||st.fs===3||st.fs===4){
          drawNucleus(st.x1,CY,1,1,0,9);drawNucleus(st.x2,CY,1,2,0,9);
          txt('H-2',st.x1,CY+50,18,'#17395c','center');txt('H-3',st.x2,CY+50,18,'#17395c','center');
          arrow(st.x1,CY-44,st.x1+clamp(st.v1*.3,-90,90),CY-44,'#e2574c',3);
          arrow(st.x2,CY-44,st.x2+clamp(st.v2*.3,-90,90),CY-44,'#e2574c',3);
          if(st.fs===1&&st.x2-st.x1<260)txt('both positive: they push apart!',260,200,18,'#9a2a20','center');
          lines(st.fs===1?['Crashing together…','Both nuclei are positive.','They push each other away.','']:['Both nuclei are positive, so they pushed apart.','They did not join.','Try crashing them faster!','']);
        }else if(st.fs===2){
          drawNucleus(st.fx,CY,2,2,st.t,9);txt('He-4',st.fx,CY+56,18,'#17395c','center');
          neut(st.fx+st.ft*200,CY-st.ft*80);glow(st.fx,CY,st.ft,st.fx);
          lines(['²₁H + ³₁H → ⁴₂He + ¹₀n + energy','top: 2 + 3 = 5 and 4 + 1 = 5 ✓','bottom: 1 + 1 = 2 and 2 + 0 = 2 ✓','mass after: a tiny bit LESS. The rest became energy.']);
        }else lines(L);
      }
    });
  },
  reveal:'Nuclei can change in two big ways.\n\nIn {{nuclear-fission}}, one big nucleus splits into two smaller nuclei. A few spare neutrons fly out too.\n\nIn {{nuclear-fusion}}, two small nuclei join to make a bigger one. They are both positive, so they push apart. They must crash together very, very fast.\n\nBoth let out {{energy}}. A {{nuclear-equation}} shows what goes in and what comes out. The top numbers add up the same on both sides, and so do the bottom numbers.',
  story:{title:'The Dough Ball Lesson',text:'“How can the Sun shine for billions of years without running out of fuel?” asked Noor, squinting at the sky above the rooftop.\n\nKhala Zara wiped her floury hands on her tool belt. She had been making chapatis, and there were dough balls everywhere.\n\n“Inside the Sun,” she said, “tiny nuclei crash together so hard that they stick. That is {{nuclear-fusion}}. Two small balls make one bigger ball, and a lot of {{energy}} comes out as light and warmth.”\n\n“Show me,” said Sami. He pressed two dough balls gently together. They stuck. “Easy!”\n\n“Pretend they are both prickly,” said Khala Zara. “Real nuclei are both positive, so they push each other away. Only a very hard crash will make them join.”\n\nSami flicked two magnets towards each other. They bounced apart. “Oh,” he said.\n\nKhala Zara tore a big dough ball in two. “And the other way round is {{nuclear-fission}}. A big nucleus splits. Some power stations use it to boil water, and the steam turns a big wheel.”\n\nMr Gurgle swooped, stole half a dough ball, and flew off with it.\n\n“That,” said Noor, “was a very unfair {{nuclear-equation}}. The numbers on the left do not match the ones on the right.”\n\n“Fusion, fission, or pigeon,” sighed Khala Zara. “Never a dull day.”'},
  inside:{title:'The numbers must balance',text:'In a <b>nuclear equation</b>, the nucleon numbers (top) add up the same on both sides. So do the proton numbers (bottom).\n\n<b>Fission:</b> ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energy.<br>Top: 235 + 1 = 236, and 141 + 92 + 3 = 236.<br>Bottom: 92 + 0 = 92, and 56 + 36 + 0 = 92.\n\n<b>Fusion:</b> ²₁H + ³₁H → ⁴₂He + ¹₀n + energy.<br>Top: 2 + 3 = 5, and 4 + 1 = 5.<br>Bottom: 1 + 1 = 2, and 2 + 0 = 2.\n\nWeigh the pieces after the change, and they are a <b>tiny bit lighter</b> than before. That missing mass has become energy.\n\nFusion needs very high temperature and pressure so that nuclei crash fast enough. The middle of the Sun is about 15 million degrees Celsius.'},
  challenge:{text:'Do <b>both</b>! Split the big nucleus, and also make two small nuclei join. Then press Check.',
    hint:'Press Split and wait until it splits. For Join, slide the speed up to 7 or more, then press Join.',
    check:function(api){var s=api.state;return !!(s.didFission&&s.didFusion);}},
  checks:[
    {q:'In nuclear fission, what happens to the nucleus?',opts:['Two small nuclei join','A big nucleus splits','Nothing happens'],a:1,why:'Fission means splitting. One big nucleus becomes two smaller ones.'},
    {q:'Why must nuclei crash together very fast to join?',opts:['They are too heavy','They are both negative','They are both positive and push each other apart'],a:2,why:'Both nuclei are positive, so they push apart unless they crash very fast.'},
    {q:'The top numbers on the left of a nuclear equation add up to 5. What do the top numbers on the right add up to?',opts:['5','4','6'],a:0,why:'The top numbers add up the same on both sides.'}
  ],
  home:'Take two fridge magnets. Push the same ends towards each other and feel them push apart. Now turn one around: they snap together! Nuclei push apart in a similar way, because both are positive.',
  dinner:'The Sun has shone for billions of years. Where does its energy come from?'});

/* ---------------- words: room 5.2 ---------------- */
PL.word({id:'radioactivity',w:'radioactivity',say:'RAY-dee-oh-ak-TIV-ih-tee',room:'5.2',
  mean:'When the middle of an atom changes by itself and sends out tiny bits or rays of energy.',
  ex:'Radioactivity is natural, and even bananas and rocks give out a tiny bit of it.',
  root:'From Latin "radius", which means "a ray". Radioactive things give out rays.',ur:'تابکاری',
  formal:'Radioactivity is the spontaneous and random emission of radiation (alpha particles, beta particles or gamma radiation) from unstable nuclei.'});
PL.word({id:'radioactive',w:'radioactive',say:'RAY-dee-oh-AK-tiv',room:'5.2',
  mean:'Giving out radiation, because the nucleus is not settled and will change by itself.',
  ex:'A radioactive atom has a nucleus that will change by itself one day.',ur:'تابکار',
  formal:'A radioactive isotope has unstable nuclei which decay and emit ionising radiation.'});
PL.word({id:'background-radiation',w:'background radiation',say:'BAK-ground ray-dee-AY-shun',room:'5.2',
  mean:'The small amount of radiation that is always around us, from rocks, air, food and space.',
  ex:'Even in an empty room, a counter clicks a few times because of background radiation.',
  formal:'Radiation that is always present in the environment. Significant sources include radon gas in the air, rocks and buildings, food and drink, and cosmic rays.'});
PL.word({id:'radon',w:'radon',say:'RAY-don',room:'5.2',
  mean:'A natural gas that seeps out of rocks and soil into the air. It gives out a little radiation.',
  ex:'Opening windows lets radon gas drift away from a cellar.',
  formal:'Radon is a radioactive gas found in the air. It comes from rocks and soil and is a significant source of background radiation.'});
PL.word({id:'cosmic-rays',w:'cosmic rays',say:'KOZ-mik RAYZ',room:'5.2',
  mean:'Very fast particles that arrive from space, from the Sun and from far-away stars.',
  ex:'Cosmic rays fall on us all the time, and more of them reach you on a high mountain.',
  root:'"Cosmic" comes from Greek "kosmos", which means "the universe".',
  formal:'High-energy particles from space that hit the Earth. They are a source of background radiation, stronger at high altitude.'});
PL.word({id:'geiger-counter',w:'Geiger counter',say:'GY-ger KOWN-ter',room:'5.2',
  mean:'A machine that clicks each time a ray or particle of radiation goes through its tube.',
  ex:'The Geiger counter clicked three times in one second.',
  root:'Named after Hans Geiger, a scientist who helped to invent it.',ur:'گائیگر کاؤنٹر',
  formal:'A Geiger-Müller (GM) tube connected to a counter or ratemeter. Each ionising particle or ray that enters the tube gives one count.'});
PL.word({id:'count-rate',w:'count rate',say:'KOWNT RAYT',room:'5.2',
  mean:'How many clicks the counter makes in one second, or in one minute.',
  ex:'The count rate was 30 counts every minute.',
  formal:'Count rate = number of counts ÷ time taken. Measured in counts per second (counts/s) or counts per minute (counts/min).'});
PL.word({id:'corrected-count-rate',w:'corrected count rate',say:'kuh-REK-tid KOWNT RAYT',room:'5.2',
  mean:'The count rate from only your source, after you take away the background count rate.',
  ex:'To find the corrected count rate, subtract the background from your reading.',
  formal:'Corrected count rate = measured count rate − background count rate.'});
PL.word({id:'alpha',w:'alpha',say:'AL-fuh',room:'5.2',
  mean:'A heavy, slow bit of radiation with a positive charge. It is a helium nucleus.',
  ex:'An alpha particle cannot get through a sheet of paper.',ur:'الفا',
  mix:['beta','gamma'],
  formal:'An alpha particle (α) is a helium nucleus: 2 protons and 2 neutrons, charge +2, written ⁴₂He. It is strongly ionising and is stopped by thin paper or a few centimetres of air.'});
PL.word({id:'beta',w:'beta',say:'BEE-tuh',room:'5.2',
  mean:'A tiny, fast electron that shoots out of a nucleus. It has a negative charge.',
  ex:'A beta particle is stopped by a thin sheet of metal.',ur:'بیٹا',
  mix:['alpha','gamma'],
  formal:'A beta particle (β⁻) is a fast-moving electron from the nucleus, charge −1. It is moderately ionising and is stopped by a few millimetres of aluminium.'});
PL.word({id:'gamma',w:'gamma',say:'GAM-uh',room:'5.2',
  mean:'A ray of energy, like light but much stronger, sent out by a nucleus. It has no charge.',
  ex:'Gamma rays can pass right through a hand.',ur:'گاما',
  mix:['alpha','beta'],
  mixQ:[{s:'The radiation that is stopped by a sheet of paper is ___ .',a:'alpha',b:'gamma',ans:'a',why:'Alpha is big and slow, so paper stops it. Gamma goes through paper easily.'},
        {s:'The ray with no charge that is very hard to stop is ___ .',a:'beta',b:'gamma',ans:'b',why:'Gamma rays have no charge and pass through most things. Only thick lead or concrete reduces them well.'}],
  formal:'Gamma radiation (γ) is a very high-frequency electromagnetic wave from the nucleus. It has no charge and no mass. It is weakly ionising and very penetrating: reduced by thick lead or concrete.'});
PL.word({id:'penetrate',w:'penetrate',say:'PEN-ih-trate',room:'5.2',
  mean:'To get through something. A ray that can penetrate a thick wall is very strong.',
  ex:'Gamma rays can penetrate a thick wall, but paper stops alpha particles.',
  root:'From Latin "penetrare", which means "to get inside".',
  formal:'Penetrating power is how far radiation can travel through a material before it is absorbed.'});
PL.word({id:'ionising-radiation',w:'ionising radiation',say:'EYE-un-eye-zing ray-dee-AY-shun',room:'5.2',
  mean:'Radiation strong enough to knock electrons off atoms, which turns the atoms into ions.',
  ex:'Alpha, beta and gamma are all kinds of ionising radiation.',
  formal:'Ionising radiation (alpha, beta and gamma radiation) removes electrons from atoms, making ions. The ionising effect is strongest for alpha, then beta, then gamma.'});
PL.word({id:'deflect',w:'deflect',say:'dih-FLEKT',room:'5.2',
  mean:'To be pushed or pulled sideways, off a straight path.',
  ex:'A magnet can deflect a beam of beta particles.',
  root:'From Latin "deflectere", which means "to bend away".',
  formal:'Deflection: a change of direction caused by an electric or magnetic field. α and β particles are deflected in opposite directions; γ-radiation is not deflected.'});
PL.word({id:'charged-particle',w:'charged particle',say:'CHARJD PAR-tih-kul',room:'5.2',
  mean:'A tiny piece of matter that has a + or − charge, like a proton or an electron.',
  ex:'A charged particle is pushed sideways when it moves through a magnetic field.',
  formal:'A particle with an electric charge, such as an alpha particle (+2) or a beta particle (−1). Moving charged particles are deflected by electric and magnetic fields.'});
PL.word({id:'uncharged',w:'uncharged',say:'un-CHARJD',room:'5.2',
  mean:'Having no charge at all: not + and not −.',
  ex:'A neutron is uncharged, so a magnet cannot bend its path.',
  formal:'Uncharged things, such as neutrons and gamma radiation, have zero charge and are not deflected by electric or magnetic fields.'});
PL.word({id:'unstable-nucleus',w:'unstable nucleus',say:'un-STAY-bul NYOO-klee-us',room:'5.2',
  mean:'A nucleus that is not settled. One day, all by itself, it will change and send out radiation.',
  ex:'An unstable nucleus will change into a different nucleus one day.',
  formal:'A nucleus that will decay spontaneously because it has too many neutrons, is too heavy, or has excess energy.'});
PL.word({id:'stable-nucleus',w:'stable nucleus',say:'STAY-bul NYOO-klee-us',room:'5.2',
  mean:'A nucleus that is settled and never changes by itself.',
  ex:'A stable nucleus stays the same for ever.',
  formal:'A stable nucleus does not decay. Decay changes an unstable nucleus into one that is more stable, with fewer excess neutrons.'});
PL.word({id:'decay',w:'decay',say:'dih-KAY',room:'5.2',
  mean:'When an unstable nucleus changes by itself into another nucleus and sends out radiation.',
  ex:'When a nucleus decays, it sends out a particle or a ray.',
  formal:'Radioactive decay is a change in an unstable nucleus that can result in the emission of α-particles, β-particles and/or γ-radiation. It is spontaneous and random. In α-decay or β-decay the nucleus changes into that of a different element.'});
PL.word({id:'spontaneous',w:'spontaneous',say:'spon-TAY-nee-us',room:'5.2',
  mean:'Happening all by itself, with nothing pushing it to start.',
  ex:'The decay was spontaneous: nothing made it happen.',
  root:'From Latin "sponte", which means "of its own free will".',
  formal:'Spontaneous: happening by itself with no outside trigger. Radioactive decay is spontaneous.'});
PL.word({id:'random-event',w:'random',say:'RAN-dum',room:'5.2',
  mean:'Impossible to predict. You cannot tell when it will happen, or which way it will go.',
  ex:'The clicks of a Geiger counter come at random times.',
  formal:'Random: cannot be predicted. We cannot say when a particular nucleus will decay, or in which direction its radiation will be emitted.'});
PL.word({id:'half-life',w:'half-life',say:'HAHF-life',room:'5.2',
  mean:'The time it takes for half of the radioactive atoms in a sample to decay.',
  ex:'The half-life of this sample is two minutes.',ur:'نصف عمر',
  formal:'The half-life of an isotope is the time taken for half of the nuclei of that isotope in any sample to decay. The count rate from the sample also halves in one half-life.'});
PL.word({id:'radioactive-sample',w:'sample',say:'SAM-pul',room:'5.2',
  mean:'A small amount of a material that we are studying.',
  ex:'We kept the sample in a tin, far from everyone.',
  formal:'A sample contains a huge number of nuclei of a radioactive isotope. We cannot say when one nucleus will decay, but we can predict how many of the whole sample will decay in a given time.'});
PL.word({id:'decay-curve',w:'decay curve',say:'dih-KAY KERV',room:'5.2',
  mean:'A graph that shows how the count rate of a radioactive sample falls as time goes by.',
  ex:'The decay curve drops quickly at first and then more slowly.',
  formal:'A graph of count rate (or number of undecayed nuclei) against time. The value halves every half-life. If background radiation has not been subtracted, subtract it first, then find the time for the corrected count rate to halve.'});
PL.word({id:'smoke-alarm',w:'smoke alarm',say:'SMOHK uh-LARM',room:'5.2',
  mean:'A small device on the ceiling that beeps when it senses smoke, to warn people about a fire.',
  ex:'Our smoke alarm beeped when the paratha burned.',
  formal:'Many smoke alarms contain a small alpha source (americium-241). Alpha particles ionise the air so that a small current flows. Smoke absorbs the alpha particles, the current falls and the alarm sounds. Alpha is used because it is strongly ionising but cannot escape from the alarm; the long half-life means the source lasts for many years.'});
PL.word({id:'medical-tracer',w:'tracer',say:'TRAY-ser',room:'5.2',
  mean:'A tiny amount of a radioactive substance put into the body, so a camera can follow where it goes.',
  ex:'The doctor used a tracer to see how the blood was moving.',
  formal:'A gamma-emitting tracer with a short half-life (hours) is swallowed or injected. Gamma rays pass out of the body and are detected by a camera. The short half-life means the radioactivity soon fades.'});
PL.word({id:'irradiate',w:'irradiate',say:'ih-RAY-dee-ate',room:'5.2',
  mean:'To shine radiation on something. It can be done to food, to kill germs.',
  ex:'Some food is irradiated with gamma rays to kill bacteria.',
  formal:'To expose to radiation. Irradiating food with gamma rays kills bacteria so that the food lasts longer. The food does not become radioactive.'});
PL.word({id:'thickness-gauge',w:'thickness gauge',say:'THIK-nus GAYJ',room:'5.2',
  mean:'A machine that checks how thick paper, plastic or metal sheets are, using radiation.',
  ex:'A thickness gauge keeps the paper the same thickness all day.',
  formal:'A source on one side of a moving sheet and a detector on the other. If the sheet gets thicker, more radiation is absorbed and the count rate falls, so the rollers are adjusted. Beta is used for paper and thin sheets, gamma for thick metal. A long half-life keeps the source steady.'});
PL.word({id:'mutation',w:'mutation',say:'myoo-TAY-shun',room:'5.2',
  mean:'A change to the instructions that tell a living cell what to do.',
  ex:'A mutation can make a cell grow in the wrong way.',
  root:'From Latin "mutare", which means "to change".',
  formal:'A mutation is a change in the DNA of a cell. Ionising radiation can cause mutations.'});
PL.word({id:'cancer',w:'cancer',say:'KAN-ser',room:'5.2',
  mean:'An illness where some cells grow out of control and make lumps.',
  ex:'Doctors can treat many kinds of cancer.',
  formal:'Cancer is uncontrolled cell division. A high dose of ionising radiation can cause mutations that lead to cancer. Gamma rays are also used to treat cancer by killing cancer cells.'});
PL.word({id:'shielding',w:'shielding',say:'SHEEL-ding',room:'5.2',
  mean:'A thick wall or cover, like lead or concrete, that soaks up radiation before it reaches you.',
  ex:'The shielding around the box keeps the rays inside.',
  formal:'Shielding absorbs radiation to reduce exposure. Lead or thick concrete is used for gamma rays and a thin sheet of aluminium for beta.'});
PL.word({id:'radiation-exposure',w:'exposure',say:'ik-SPOH-zher',room:'5.2',
  mean:'How much radiation reaches a living thing. It depends on time, distance and what is in the way.',
  ex:'Less exposure means less risk, so a worker keeps away from the source.',
  formal:'Exposure to ionising radiation is reduced by (1) spending less time near the source, (2) increasing the distance between the source and living tissue, and (3) using shielding to absorb the radiation.'});

/* ---------------- discoveries: room 5.2 ---------------- */
PL.disc({id:'click-detective',room:'5.2',icon:'🔍',title:'Click Detective',
  words:['background-radiation','radon','cosmic-rays','geiger-counter','count-rate','corrected-count-rate'],
  cover:['5.2.1','5.2.2','5.2.3','5.2.4','5.2.5'],
  spark:'This counter clicks whenever a tiny ray or particle goes through its tube. Press <b>Start counting</b> and watch the dots arrive. Nothing is near it, yet it still clicks! Where do the dots come from? Then count again with the test source.',
  sim:function(api){
    var st=api.state;st.src=false;st.T=30;st.rt=30;st.run=false;st.el=0;st.cnt=0;st.bg=null;st.meas=null;st.cor=null;st.flash=0;
    var S=6,LBG=.5,LSRC=3,pulses=[];
    var ORIG=[{x:440,y:124,c:'#7b8fc7'},{x:430,y:222,c:'#a8793f'},{x:290,y:222,c:'#d1a800'},{x:300,y:50,c:'#8e5bd1'},{x:250,y:170,c:'#e2574c'}];
    var WT=[.4,.25,.2,.15];
    function poisson(m){var L=Math.exp(-m),k=0,p=1;do{k++;p*=Math.random();}while(p>L&&k<60);return k-1;}
    function pick(){var r=Math.random(),a=0,i;for(i=0;i<4;i++){a+=WT[i];if(r<a)return i;}return 3;}
    function add(o){st.cnt++;st.flash=.15;pulses.push({o:o,t:0});if(pulses.length>70)pulses.shift();}
    function forget(){st.run=false;st.el=0;st.cnt=0;st.bg=null;st.meas=null;st.cor=null;pulses.length=0;api.caption('All results forgotten. Press Start counting.');}
    function finish(){
      st.run=false;st.el=st.rt;
      var rate=st.cnt/st.rt;
      if(st.src)st.meas=rate;else st.bg=rate;
      if(st.bg!==null&&st.meas!==null)st.cor=st.meas-st.bg;
      api.caption('Counted '+st.cnt+' clicks in '+st.rt+' seconds: '+rate.toFixed(2)+' each second ('+(rate*60).toFixed(0)+' each minute).'+(st.cor!==null?' Source only: '+st.cor.toFixed(2)+' each second.':''));
    }
    api.slider('⏱ Counting time',10,60,30,10,function(v){st.T=v;},function(v){return v+' seconds';});
    api.button('▶ Start counting',function(){st.run=true;st.el=0;st.cnt=0;st.rt=st.T;pulses.length=0;api.caption('Counting for '+st.T+' seconds…');},'go');
    api.button('🧪 Test source near / away',function(){st.src=!st.src;st.run=false;st.el=0;st.cnt=0;api.caption(st.src?'The test source is next to the counter. Press Start counting.':'The test source is away. Press Start counting.');});
    api.button('↺ Forget results',forget);
    api.onReset(forget);
    api.onTick(function(dt){
      if(st.flash>0)st.flash-=dt;
      var i;
      for(i=pulses.length-1;i>=0;i--){pulses[i].t+=dt/.45;if(pulses[i].t>=1)pulses.splice(i,1);}
      if(!st.run)return;
      var ds=dt*S,n=poisson(LBG*ds),m;
      for(i=0;i<n;i++)add(pick());
      if(st.src){m=poisson(LSRC*ds);for(i=0;i<m;i++)add(4);}
      st.el+=ds;
      if(st.el>=st.rt)finish();
    });
    api.onDraw(function(){
      skyBg();grassGround(252);
      txt('🌌',300,60,34,'#17395c','center');txt('space',300,86,18,'#17395c','center');
      txt('💨',440,134,34,'#17395c','center');txt('air',440,160,18,'#17395c','center');
      txt('🧱',430,230,34,'#17395c','center');txt('rocks & bricks',430,250,18,'#17395c','center');
      txt('🍌',290,230,34,'#17395c','center');txt('food & drink',290,250,18,'#17395c','center');
      if(st.src){rr2(236,150,28,36,6);ctx.fillStyle='#c9d3df';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffb64d';ctx.fillRect(236,150,28,9);txt('test source',250,206,18,'#17395c','center');}
      rr2(14,98,156,118,14);ctx.fillStyle=st.flash>0?'#5f7d99':'#46647f';ctx.fill();
      rr2(26,108,132,64,8);ctx.fillStyle='#e8f6e0';ctx.fill();
      txt('counts: '+st.cnt,92,138,22,'#17395c','center');
      txt(Math.min(st.rt,Math.floor(st.el))+' of '+st.rt+' s',92,162,18,'#46647f','center');
      rr2(170,142,44,18,8);ctx.fillStyle='#9aa5b5';ctx.fill();
      txt(st.flash>0?'click!':'',92,196,20,'#ffe08a','center');
      txt('Geiger counter',92,242,18,'#17395c','center');
      pulses.forEach(function(p){var o=ORIG[p.o],x=o.x+(214-o.x)*p.t,y=o.y+(151-o.y)*p.t;circ(x,y,4.5,o.c,'#fff',1.5);});
      panel(8,262,504,76,'rgba(255,253,246,.96)');
      txt('background: '+(st.bg===null?'?':st.bg.toFixed(2)+' counts each second'),20,284,18,'#17395c');
      txt('with source: '+(st.meas===null?'?':st.meas.toFixed(2)+' counts each second'),20,308,18,'#17395c');
      txt('source only: '+(st.cor===null?'?':st.cor.toFixed(2)+' counts each second'),20,332,18,st.cor===null?'#46647f':'#3f6a32');
    });
    api.caption('Press Start counting with no source near the counter.');
  },
  reveal:'The counter clicked even with no source near it! It was counting {{background-radiation}}: a small amount of radiation that is always around us. It is natural and normal.\n\nIt comes from four places: {{radon}} gas in the air, rocks and buildings, food and drink, and {{cosmic-rays}} that fall from space.\n\nThe {{geiger-counter}} clicks each time a ray or particle goes through its tube. We measure the {{count-rate}}: clicks each second or each minute.\n\nTo measure only your source, take away the background. That gives the {{corrected-count-rate}}.',
  story:{title:'The Counter That Clicked at Nothing',text:'Khala Zara bought a dusty old {{geiger-counter}} at the junk market for fifty rupees and a smile. She put it on the workshop table and switched it on.\n\nClick. Click-click. Click.\n\n“It is broken!” whispered Noor, who liked a dramatic moment.\n\n“Nothing is near it,” said Sami. “Why is it clicking?”\n\n“Because the world gives out a tiny bit of radiation all the time,” said Khala Zara, “and that is perfectly normal. The clicks are {{background-radiation}}. A little comes from {{radon}} gas in the air, a little from bricks and rocks, and a little from {{cosmic-rays}} that fall from space. There is even some in the banana you are eating, Sami.”\n\nSami held the banana up to the counter. Nothing changed. Click. Click-click.\n\n“Very, very little,” said Khala Zara. “Too little for this counter to notice. A banana is perfectly safe, and delicious.”\n\nNoor wrote down the {{count-rate}}: thirty clicks every minute. Then Khala Zara, using long tongs, put a tiny sealed test source near the counter, and the clicks became a chatter.\n\n“Now take away the thirty you counted before,” she said, “and you get the {{corrected-count-rate}}: just the clicks from the source.”\n\nMr Gurgle landed on the counter. Click. “Even you, Mr Gurgle,” said Noor kindly, “are very slightly radioactive.”\n\nHe was not impressed.'},
  inside:{title:'Counting clicks, taking away the background',text:'A Geiger counter has a tube filled with gas at low pressure. When radiation goes into the tube, it knocks electrons off gas atoms. A tiny pulse of current flows, and the counter clicks once.\n\n<b>Count rate = number of counts ÷ time.</b> If the counter gives 90 counts in 3 minutes, that is 90 ÷ 3 = 30 counts/min. Divide by 60 to get counts each second: 0.5 counts/s.\n\nThe background is always there, so <b>corrected count rate = measured count rate − background count rate</b>. If you measure 100 counts/min near a source, and the background is 30 counts/min, the source gives 100 − 30 = <b>70 counts/min</b>.\n\nClicks come at random, so count for longer to get a steadier answer. Try 10 seconds, then 60 seconds, and watch how much the answer wobbles!'},
  challenge:{text:'Find the <b>corrected count rate</b> of the test source. First count with no source near. Then count with the source. Then press Check.',
    hint:'Press Start with the source away. Then press the test source button and Start again. The answer to take away is the first count rate.',
    check:function(api){var s=api.state;return s.cor!==null&&s.cor>=2&&s.cor<=4;}},
  checks:[
    {q:'A counter clicks 60 times in 2 minutes with nothing near it. What is the count rate?',opts:['30 counts/min','120 counts/min','60 counts/min'],a:0,why:'Count rate = counts ÷ time = 60 ÷ 2 = 30 counts each minute.'},
    {q:'A source gives 100 counts/min. The background is 30 counts/min. What is the corrected count rate?',opts:['130 counts/min','70 counts/min','100 counts/min'],a:1,why:'Take away the background: 100 − 30 = 70 counts/min.'},
    {q:'Which of these is a natural source of background radiation?',opts:['A mobile phone','The Geiger counter','Cosmic rays from space'],a:2,why:'Cosmic rays, radon gas, rocks and food all give out natural background radiation.'}
  ],
  home:'There is nothing radioactive to use at home, so be a detective on paper. Make a poster of the four natural sources: radon in air, rocks and buildings, food and drink, cosmic rays. Draw each one. Which source would be stronger on top of a high mountain?',
  dinner:'If everything gives out a tiny bit of radiation, why is it safe? And why do we count clicks for a long time instead of a few seconds?'});

PL.disc({id:'three-rays',room:'5.2',icon:'☢️',title:'Three Kinds of Rays',
  words:['radioactivity','alpha','beta','gamma','penetrate','ionising-radiation'],
  cover:['5.2.7','5.2.9'],
  spark:'A tin holds a source of three kinds of tiny things: big slow red ones, small fast blue ones and gold rays. Choose a wall and move the counter. What stops each kind? What gets through? Watch the purple dots too.',
  sim:function(api){
    var st=api.state;st.wall=0;st.d=4;st.cnt=[0,0,0];st.t=0;st.acc=[0,0,0];
    var SX=30,WX=64,WTH=[0,5,14,28],CY=170,E=14,parts=[],ions=[],puffs=[];
    var SPD=[90,330,600],SPACE=[6,26,0],PABS=[[0,0,0],[1,.1,0],[1,1,.05],[1,1,.9]],COL=['#e2574c','#3f87c9','#ffb64d'],NAMEW=['no wall','paper','aluminium','thick lead'];
    function cx(){return SX+st.d*24;}
    function say(){
      var w=st.wall,s=[];
      if(w===0)s.push('No wall.');else s.push('Wall: '+NAMEW[w]+'.');
      s.push(st.d>5?'Red ones only fly a few centimetres in air, so the counter is too far away for them to arrive.':(w===0?'All three kinds can reach the counter.':''));
      if(w===1)s.push('Paper stops red. Blue and gold go through.');
      if(w===2)s.push('Aluminium stops red and blue. Gold mostly goes through.');
      if(w===3)s.push('Thick lead stops red and blue, and most of the gold.');
      api.caption(s.join(' '));
    }
    function resetCounts(){st.cnt=[0,0,0];}
    api.slider('🧱 Wall',0,3,0,1,function(v){st.wall=v;resetCounts();parts.length=0;say();},function(v){return NAMEW[v];});
    api.slider('📏 Counter distance',4,16,4,1,function(v){st.d=v;resetCounts();parts.length=0;say();},function(v){return v+' cm';});
    api.button('↺ Reset counts',function(){resetCounts();});
    api.slowBtn();
    api.onReset(function(){st.wall=0;st.d=4;resetCounts();parts.length=0;ions.length=0;say();});
    function emit(k){
      var a=(Math.random()-.5)*.6;
      parts.push({k:k,x:SX+14,y:CY,vx:Math.cos(a)*SPD[k],vy:Math.sin(a)*SPD[k],x0:SX+14,w:false,ls:SX+14,gl:0});
    }
    api.onTick(function(dt){
      st.t+=dt;var k,i;
      for(k=0;k<3;k++){st.acc[k]+=dt*E;while(st.acc[k]>=1){st.acc[k]-=1;emit(k);}}
      var C=cx();
      for(i=parts.length-1;i>=0;i--){
        var p=parts[i],px=p.x,dead=false;
        p.x+=p.vx*dt;p.y+=p.vy*dt;
        if(!p.w&&p.x>=WX&&st.wall>0){p.w=true;if(Math.random()<PABS[st.wall][p.k]){p.x=WX;p.y=p.y;dead=true;puffs.push({x:WX,y:p.y,t:0,c:COL[p.k]});}}
        if(!dead&&p.k===0&&p.x-p.x0>120){dead=true;puffs.push({x:p.x,y:p.y,t:0,c:COL[0]});}
        if(!dead&&p.x>=C&&px<C){if(Math.abs(p.y-CY)<22){st.cnt[p.k]++;dead=true;}}
        if(!dead&&(p.x>540||p.y<-20||p.y>360))dead=true;
        /* ion pairs along the path */
        if(!dead&&p.k<2){while(p.x-p.ls>=SPACE[p.k]){p.ls+=SPACE[p.k];ions.push({x:p.ls,y:p.y,t:0});}}
        else if(!dead&&p.k===2&&Math.random()<dt*2.5)ions.push({x:p.x,y:p.y,t:0});
        if(dead)parts.splice(i,1);
      }
      for(i=ions.length-1;i>=0;i--){ions[i].t+=dt;if(ions[i].t>.5)ions.splice(i,1);}
      if(ions.length>500)ions.splice(0,ions.length-500);
      for(i=puffs.length-1;i>=0;i--){puffs[i].t+=dt;if(puffs[i].t>.35)puffs.splice(i,1);}
    });
    api.onDraw(function(){
      skyBg();
      var C=cx(),i,w=st.wall;
      /* ruler */
      line2(SX,292,SX+16*24,292,'#17395c',2);
      for(i=0;i<=16;i++)line2(SX+i*24,292,SX+i*24,i%4===0?302:297,'#17395c',2);
      for(i=4;i<=16;i+=4)txt(String(i),SX+i*24,322,18,'#17395c','center');
      txt('cm',SX+16*24+22,322,18,'#46647f','center');
      /* source tin */
      rr2(4,150,38,40,6);ctx.fillStyle='#6b7a8c';ctx.fill();ctx.fillStyle='#e8eef5';ctx.fillRect(34,156,10,28);circ(SX+4,CY,4,'#ffb64d');
      txt('source',24,208,18,'#17395c','center');
      /* wall */
      if(w>0){var th=WTH[w];ctx.fillStyle=w===1?'#fff':(w===2?'#b9c4d0':'#4a4f57');ctx.fillRect(WX,70,th,200);ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(WX,70,th,200);txt(NAMEW[w],WX+th/2,60,18,'#17395c','center');}
      /* ions */
      ions.forEach(function(q){ctx.globalAlpha=1-q.t/.5;ctx.fillStyle='#8e5bd1';ctx.fillRect(q.x-1.5,q.y-1.5,3,3);});
      ctx.globalAlpha=1;
      puffs.forEach(function(q){ctx.globalAlpha=1-q.t/.35;circ(q.x,q.y,5+q.t*30,null,q.c,2);});
      ctx.globalAlpha=1;
      /* counter */
      rr2(C,CY-24,56,48,8);ctx.fillStyle='#46647f';ctx.fill();ctx.fillStyle='#e8f6e0';ctx.fillRect(C,CY-22,8,44);
      txt('counter',C+34,CY+46,18,'#17395c','center');
      /* particles */
      parts.forEach(function(p){
        if(p.k===0)circ(p.x,p.y,5.5,COL[0],'#fff',1.5);
        else if(p.k===1)circ(p.x,p.y,3.2,COL[1],'#fff',1);
        else{circ(p.x,p.y,6,'rgba(255,182,77,.35)');circ(p.x,p.y,2.6,COL[2]);}
      });
      panel(364,6,148,82,'rgba(255,253,246,.94)');
      txt('● red: '+st.cnt[0],374,28,18,'#9a2a20');
      txt('● blue: '+st.cnt[1],374,52,18,'#245f9a');
      txt('● gold: '+st.cnt[2],374,76,18,'#a06800');
    });
    say();
  },
  reveal:'These tiny things come out of the middle of unstable atoms. That is called {{radioactivity}}. There are three kinds.\n\n{{alpha}} (red) is big, slow and positive. Paper stops it, and so does a few centimetres of air.\n\n{{beta}} (blue) is a tiny, fast electron. It goes through paper, but a thin sheet of metal stops it.\n\n{{gamma}} (gold) is a ray of energy with no charge. It can {{penetrate}} almost anything. Thick lead or concrete is needed to reduce it.\n\nThe purple dots are ions. Alpha makes the most, so it is the most {{ionising-radiation|ionising}}.',
  story:{title:'Three Visitors at the Door',text:'Khala Zara announced that three very unusual visitors were coming to the workshop that afternoon.\n\n“Their names are Alpha, Beta and Gamma,” she said, “and they like to try every door in town.”\n\nAlpha arrived first. He was a huge, polite, extremely slow elephant. He bumped into every chair, every pot and every pigeon on the way, apologising loudly each time, until he ran out of puff. A single paper curtain stopped him. “Terribly sorry,” he said, and sat down. Noor wrote in her notebook: {{alpha}} is big, slow and stopped by paper.\n\nBeta shot in next, a small and very fast mouse. She zipped straight through the paper curtain, but the thin tin shutter beat her. “Squeak!” she said. Noor wrote: {{beta}} goes through paper but not tin.\n\nGamma did not seem to arrive at all. She simply appeared, like a sunbeam, on the other side of the tin shutter. She glided through the table and the wall as if they were made of mist. Only a very thick lead door slowed her down.\n\n“{{gamma}} can {{penetrate}} almost anything,” said Khala Zara, “but she hardly bumps into anything on the way. The elephant crashes into everything, so he is the most {{ionising-radiation|ionising}}.”\n\nMr Gurgle, who had been sleeping, woke up and complained loudly that the door was very draughty.'},
  inside:{title:'Why alpha stops quickly',text:'Radiation <b>ionises</b> when it knocks electrons off atoms. Each time it does that, it gives away some of its kinetic energy. So the more ions it makes, the sooner it runs out of energy and stops.\n\n<b>Alpha</b> is a helium nucleus (2 protons + 2 neutrons) with charge +2. It is big, heavy and carries a lot of kinetic energy. Its large charge pulls hard on electrons, so it makes a very dense trail of ions. It is stopped by paper or a few centimetres of air.\n\n<b>Beta</b> is a fast electron from the nucleus, charge −1. It makes fewer ions. A few millimetres of aluminium stops it.\n\n<b>Gamma</b> is an electromagnetic wave with no charge. It makes very few ions, so it goes a long way. Thick lead or concrete reduces it, but never stops all of it.\n\nSo: <b>ionising power</b>: alpha > beta > gamma. <b>Penetrating power</b>: gamma > beta > alpha.'},
  challenge:{text:'Choose a wall that stops <b>all the red and blue</b>, but where <b>gold still arrives</b> at the counter (at least 3 gold hits). Then press Check.',
    hint:'Paper lets blue through. Try aluminium or thick lead. Keep the counter fairly close so gold has a good chance to arrive.',
    check:function(api){var s=api.state;return s.wall>0&&s.cnt[0]===0&&s.cnt[1]===0&&s.cnt[2]>=3;}},
  checks:[
    {q:'Which radiation can be stopped by a sheet of paper?',opts:['Gamma','Alpha','Beta'],a:1,why:'Alpha is big and slow, so a sheet of paper stops it.'},
    {q:'Which kind of radiation is the MOST ionising?',opts:['Gamma','Beta','Alpha'],a:2,why:'Alpha has a big charge and a lot of energy, so it makes the most ions.'},
    {q:'A few millimetres of aluminium stop alpha and beta. What can still get through?',opts:['Gamma','Alpha','Beta'],a:0,why:'Gamma is very penetrating. Only thick lead or concrete reduces it a lot.'}
  ],
  home:'Shine a torch through a tissue, then a sheet of paper, then thin card, then a book. See how some things block the light and some let it through? Radiation is also stopped by different amounts of different materials.',
  dinner:'When you have an X-ray picture taken at the dentist, you wear a heavy apron. Why do you think it is made of lead?'});

PL.disc({id:'bendy-rays',room:'5.2',icon:'🧲',title:'Bendy Rays',
  words:['deflect','charged-particle','uncharged'],
  cover:['5.2.8'],
  spark:'A narrow beam of red, blue and gold things is heading for a screen. Switch on the magnet or the electric plates and slide the strength. Which kinds bend? Which way? Which bends most? Try flipping the direction too!',
  sim:function(api){
    var st=api.state;st.mode=0;st.flip=false;st.B=3;st.hits=[[],[],[]];st.acc=[0,0,0];
    var SX=30,CY=170,X0=150,X1=330,Y0=60,Y1=280,SCR=484,E=5,parts=[];
    var SPD=[120,300,500],COL=['#e2574c','#3f87c9','#ffb64d'],RMAG=[5500,1100],AEL=[2.67,50];
    function say(){
      if(st.B===0){api.caption('The field is switched off, so all three go straight.');return;}
      var dirA=(st.flip?'down':'up'),dirB=(st.flip?'up':'down');
      api.caption((st.mode?'Electric plates':'Magnet field')+': red bends '+dirA+' a little, blue bends '+dirB+' a lot, gold goes straight.');
    }
    function resetHits(){st.hits=[[],[],[]];parts.length=0;}
    api.slider('💪 Field strength',0,10,3,1,function(v){st.B=v;resetHits();say();},function(v){return v===0?'off':String(v);});
    api.button('🧲 Magnet field',function(){st.mode=0;resetHits();say();},'go');
    api.button('⚡ Electric plates',function(){st.mode=1;resetHits();say();});
    api.button('🔄 Flip direction',function(){st.flip=!st.flip;resetHits();say();});
    api.onReset(function(){st.mode=0;st.flip=false;resetHits();say();});
    function emit(k){var a=(Math.random()-.5)*.02;parts.push({k:k,x:SX+14,y:CY,vx:Math.cos(a)*SPD[k],vy:Math.sin(a)*SPD[k],tr:[]});}
    api.onTick(function(dt){
      var k,i;
      for(k=0;k<3;k++){st.acc[k]+=dt*5;while(st.acc[k]>=1){st.acc[k]-=1;emit(k);}}
      for(i=parts.length-1;i>=0;i--){
        var p=parts[i],dead=false;
        if(p.k<2&&st.B>0&&p.x>=X0&&p.x<=X1&&p.y>=Y0&&p.y<=Y1){
          var up=(p.k===0)!==st.flip;
          if(st.mode===0){
            var sp=Math.hypot(p.vx,p.vy),w=sp/(RMAG[p.k]/st.B)*(up?-1:1)*dt,c=Math.cos(w),s=Math.sin(w),nx=p.vx*c-p.vy*s,ny=p.vx*s+p.vy*c;
            p.vx=nx;p.vy=ny;
          }else p.vy+=(up?-1:1)*AEL[p.k]*st.B*dt;
        }
        p.x+=p.vx*dt;p.y+=p.vy*dt;
        p.tr.push([p.x,p.y]);if(p.tr.length>22)p.tr.shift();
        if(p.x>=SCR){st.hits[p.k].push(p.y-CY);if(st.hits[p.k].length>30)st.hits[p.k].shift();dead=true;}
        else if(p.x<-20||p.y<-20||p.y>360)dead=true;
        if(dead)parts.splice(i,1);
      }
    });
    api.onDraw(function(){
      skyBg();
      var i,j;
      ctx.fillStyle=st.mode?'rgba(255,182,77,.14)':'rgba(63,135,201,.14)';ctx.fillRect(X0,Y0,X1-X0,Y1-Y0);
      if(st.B>0&&st.mode===0){
        for(i=0;i<5;i++)for(j=0;j<6;j++){
          var gx=168+i*36,gy=84+j*36;
          if(st.flip){circ(gx,gy,6,null,'#245f9a',2);circ(gx,gy,1.8,'#245f9a');}
          else{line2(gx-5,gy-5,gx+5,gy+5,'#245f9a',2);line2(gx-5,gy+5,gx+5,gy-5,'#245f9a',2);}
        }
      }
      if(st.mode===1){
        var topNeg=!st.flip;
        ctx.fillStyle=topNeg?'#3f87c9':'#e2574c';ctx.fillRect(X0,Y0-10,X1-X0,10);
        ctx.fillStyle=topNeg?'#e2574c':'#3f87c9';ctx.fillRect(X0,Y1,X1-X0,10);
        txt(topNeg?'−':'+',X0-14,Y0+2,22,topNeg?'#245f9a':'#9a2a20','center');
        txt(topNeg?'+':'−',X0-14,Y1+12,22,topNeg?'#9a2a20':'#245f9a','center');
        if(st.B>0)for(i=0;i<4;i++){var ax=180+i*42;if(topNeg)arrow(ax,Y1-14,ax,Y0+16,'rgba(23,57,92,.45)',2);else arrow(ax,Y0+16,ax,Y1-14,'rgba(23,57,92,.45)',2);}
      }
      /* source and screen */
      rr2(4,150,38,40,6);ctx.fillStyle='#6b7a8c';ctx.fill();circ(SX+4,CY,4,'#ffb64d');
      ctx.fillStyle='#46647f';ctx.fillRect(SCR,20,10,300);
      txt('screen',SCR-10,14,18,'#17395c','right');
      /* middle line */
      line2(SCR-30,CY,SCR,CY,'rgba(23,57,92,.35)',2,[4,4]);
      /* hits */
      for(i=0;i<3;i++)st.hits[i].forEach(function(h){circ(SCR+5,CY+h,4.5,COL[i],'#fff',1);});
      /* particles */
      parts.forEach(function(p){
        if(p.tr.length>1){ctx.strokeStyle=COL[p.k];ctx.globalAlpha=.35;ctx.lineWidth=2;ctx.beginPath();p.tr.forEach(function(q,n){if(n)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();ctx.globalAlpha=1;}
        circ(p.x,p.y,p.k===0?5.5:(p.k===1?3.2:3),COL[p.k],'#fff',1);
      });
      panel(8,288,504,46,'rgba(255,253,246,.95)');
      txt(st.B===0?'field off':(st.mode?'electric plates, strength ':'magnet field, strength ')+(st.B===0?'':st.B)+(st.mode===0&&st.B>0?(st.flip?'  (out of the page)':'  (into the page)'):''),20,318,18,'#17395c');
    });
    say();
  },
  reveal:'Red and blue bend. Gold goes straight!\n\nA {{charged-particle}} feels a push sideways when it moves through a magnetic field or an electric field. We say its path is {{deflect|deflected}}.\n\nRed {{alpha}} is positive, so it bends one way, but only a little. Blue {{beta}} is negative, so it bends the opposite way, and much more because it is so light.\n\nGold {{gamma}} is {{uncharged}}. It has no charge to push on, so it goes straight on. Flip the field and red and blue swap sides.',
  story:{title:'The Bend-o-Matic',text:'Khala Zara’s newest invention, the Bend-o-Matic, looked like a drainpipe with a magnet strapped on each side and a very worried pigeon on top.\n\n“It sorts things by their charge,” she explained. “Send something through, and if it is a {{charged-particle}}, the magnet pushes it sideways.”\n\nSami loaded it with three toy cars: one red, one blue, one silver.\n\n“Red is heavy and positive, like {{alpha}},” said Khala Zara. “Blue is very light and negative, like {{beta}}. Silver has no charge at all, like {{gamma}}.”\n\nShe pressed the big green button. The red car rolled through and curved a gentle, lazy bend to the left, like a heavy truck on a wide road. The blue car swerved sharply to the right, like a rickshaw on a bendy lane.\n\nThe silver car went straight on and bounced off Mr Gurgle.\n\n“Of course!” said Noor. “The magnet could not {{deflect}} it. It is {{uncharged}}!”\n\n“And if I turn the magnet round?” asked Sami.\n\n“Then red goes right and blue goes left,” said Khala Zara, “and Mr Gurgle goes to find a quieter roof.”'},
  inside:{title:'Positive one way, negative the other',text:'Electric and magnetic fields push on moving charges.\n\nIn an <b>electric field</b> between two plates, positive alpha particles move towards the negative plate and negative beta particles move towards the positive plate.\n\nIn a <b>magnetic field</b>, alpha and beta are pushed in opposite directions, at right angles to the field. You can find the way with Fleming’s left-hand rule. For a beta particle, remember that its movement is opposite to the direction of a conventional current.\n\n<b>Gamma</b> radiation has no charge, so it is not deflected by either kind of field.\n\nWhy does beta bend more? A beta particle has a tiny mass, only about 1/7000 of an alpha particle. Even though its charge is smaller, the push makes a much bigger change to its path, because it is so light.'},
  challenge:{text:'Make the red and the blue land on <b>opposite sides</b> of the gold line, with blue further from the line than red. Wait for at least 2 red and 2 blue dots on the screen. Then press Check.',
    hint:'If the field is too strong, blue curls right off the screen. Try a strength of 1, 2 or 3, and give it a few seconds.',
    check:function(api){
      var s=api.state,a=s.hits[0],b=s.hits[1];
      if(s.B<=0||a.length<2||b.length<2)return false;
      var ma=a[a.length-1],mb=b[b.length-1];
      return Math.abs(ma)>=5&&Math.abs(mb)>Math.abs(ma)+5&&ma*mb<0;
    }},
  checks:[
    {q:'Which radiation is NOT deflected by a magnet?',opts:['Alpha','Beta','Gamma'],a:2,why:'Gamma has no charge, so a magnetic field cannot push on it.'},
    {q:'Alpha is positive and beta is negative. What happens in a magnetic field?',opts:['They bend the same way','They bend in opposite directions','Neither bends'],a:1,why:'Opposite charges are pushed in opposite directions.'},
    {q:'Why does a beta particle bend more than an alpha particle?',opts:['It is much lighter','It is heavier','It has no charge'],a:0,why:'Beta is far lighter, so the same sideways push bends its path much more.'}
  ],
  home:'Roll a small steel marble or ball bearing across a table, past a strong fridge magnet. Watch the path bend. Roll a plastic marble, and it goes straight. (Real radiation bends because of electric charge, but the idea of a path being pushed sideways is the same.)',
  dinner:'Gamma rays are not bent by magnets. How can scientists tell that gamma is a different kind of radiation from alpha and beta?'});

PL.disc({id:'pop-nucleus',room:'5.2',icon:'🍿',title:'Pop Goes the Nucleus',
  words:['radioactive','unstable-nucleus','decay','spontaneous','random-event','stable-nucleus'],
  cover:['5.2.6','5.2.10','5.2.11','5.2.12','5.2.13','5.2.14'],
  spark:'Twelve wobbly nuclei are waiting. Press <b>Wait for the pops</b> and watch. Which one pops first? Do they pop in the same order if you press again? Which way does each one shoot its bit? Then choose another kind of nucleus and try again.',
  sim:function(api){
    var st=api.state;st.type=0;st.pops=0;st.t=0;st.running=false;st.clk=0;st.seen=[false,false,false];
    var N=12,nuc=[],bits=[];
    var KIND=[{name:'radium (too heavy)',sym:'Ra',after:'Rn',col:'#f2a0a0',bit:'#e2574c',r:5.5},
              {name:'carbon-14 (too many neutrons)',sym:'C',after:'N',col:'#f2c48a',bit:'#3f87c9',r:3.4},
              {name:'nickel (extra energy)',sym:'Ni',after:'Ni',col:'#e5e08a',bit:'#ffb64d',r:3.5}];
    var EQ=[
      ['²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He','top: 226 = 222 + 4 ✓','bottom: 88 = 86 + 2 ✓','Too heavy: it throws out 2 protons and 2 neutrons.'],
      ['¹⁴₆C → ¹⁴₇N + ⁰₋₁e','top: 14 = 14 + 0 ✓','bottom: 6 = 7 + (−1) ✓','Too many neutrons: one neutron becomes a proton and an electron.'],
      ['⁶⁰₂₈Ni* → ⁶⁰₂₈Ni + γ','top: 60 = 60 + 0 ✓','bottom: 28 = 28 + 0 ✓','Extra energy leaves as a gamma ray. It is the same kind of nucleus.']];
    function cellPos(i){return {x:70+(i%4)*125,y:50+Math.floor(i/4)*72};}
    function build(){nuc=[];bits=[];st.pops=0;st.t=0;st.running=false;
      for(var i=0;i<N;i++)nuc.push({wait:Math.min(14,.3-Math.log(1-Math.random())*3.5),popped:false,flash:0});}
    function say(){
      if(!st.running&&st.pops===0)api.caption('Press Wait for the pops.');
      else api.caption(st.pops+' of '+N+' have popped'+(st.pops===N?'. Every one went at its own time.':'…'));
    }
    api.slider('🔬 Which nucleus?',0,2,0,1,function(v){st.type=v;build();say();},function(v){return KIND[v].name;});
    api.button('⏳ Wait for the pops',function(){build();st.running=true;say();},'go');
    api.button('↺ Reset',function(){build();say();});
    api.slowBtn();
    api.onReset(function(){st.type=0;build();say();});
    api.onTick(function(dt){
      var i;
      st.clk+=dt;
      if(st.running){
        st.t+=dt;
        for(i=0;i<N;i++){
          var n=nuc[i];
          if(!n.popped&&st.t>=n.wait){
            n.popped=true;n.flash=.5;st.pops++;st.seen[st.type]=true;
            var a=Math.random()*Math.PI*2,c=cellPos(i);
            bits.push({x:c.x,y:c.y,vx:Math.cos(a)*190,vy:Math.sin(a)*190,k:st.type,life:1.6,i:i});
            say();
          }
        }
        if(st.pops>=N)st.running=false;
      }
      for(i=0;i<N;i++)if(nuc[i].flash>0)nuc[i].flash-=dt;
      for(i=bits.length-1;i>=0;i--){var b=bits[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(b.life<=0||b.x<-20||b.x>540||b.y<-20||b.y>360)bits.splice(i,1);}
    });
    api.onDraw(function(){
      skyBg();
      var K=KIND[st.type],i;
      for(i=0;i<N;i++){
        var n=nuc[i],c=cellPos(i),wob=n.popped?0:Math.sin(st.clk*14+i)*2.2;
        if(n.flash>0)circ(c.x,c.y,26+(.5-n.flash)*60,null,'rgba(255,182,77,'+(n.flash*2)+')',4);
        circ(c.x+wob,c.y,25,n.popped?'#bfe6c0':K.col,n.popped?'#5fa84f':'#e2574c',3);
        txt(n.popped?K.after:K.sym,c.x+wob,c.y+6,20,'#17395c','center');
      }
      bits.forEach(function(b){
        ctx.globalAlpha=Math.min(1,b.life);
        line2(b.x,b.y,b.x-b.vx*.05,b.y-b.vy*.05,KIND[b.k].bit,3);
        circ(b.x,b.y,KIND[b.k].r+1.5,KIND[b.k].bit,'#fff',1.5);
      });
      ctx.globalAlpha=1;
      panel(8,226,504,112,'rgba(255,253,246,.96)');
      var e=EQ[st.type],shown=st.pops>0;
      txt(shown?e[0]:'time: '+st.t.toFixed(1)+' s',20,252,18,'#17395c');
      txt(shown?e[1]:'popped: '+st.pops+' of '+N,20,276,18,'#46647f');
      txt(shown?e[2]:'',20,300,18,'#46647f');
      txt(shown?e[3]:'Wobbly nuclei are waiting…',20,324,18,'#3f6a32');
    });
    build();say();
  },
  reveal:'Each wobbly nucleus popped all by itself, at a time nobody could guess, and shot its bit out in any direction. Scientists say it is an {{unstable-nucleus}}. It is {{radioactive}}, and the change is called {{decay}}.\n\nDecay is {{spontaneous}}: nothing starts it. It is also {{random-event|random}}: nobody can say when a nucleus will go, or which way the radiation will fly.\n\nAfter decay, the nucleus is closer to a {{stable-nucleus}}. In alpha or beta decay it becomes a different element. A {{nuclear-equation}} shows the change.',
  story:{title:'The Popcorn Pot',text:'It was a warm evening on the rooftop, and Khala Zara was making popcorn. A grown-up job, she said sternly, so Sami and Noor stood well back while she put a lid on the pot.\n\nPop. Pop-pop. Silence. Pop.\n\n“Which kernel pops next?” asked Sami.\n\n“Nobody knows,” said Khala Zara. “Not even me, and I have been an engineer for forty years.”\n\n“That is just like an {{unstable-nucleus}},” said Noor, who had been reading ahead. “It will change one day, but you can never say when. It is {{random-event|random}}.”\n\n“And nobody pushes a nucleus,” added Khala Zara. “It is {{spontaneous}}: it changes all by itself. Popcorn needs the heat, of course, so it is not a perfect model. But each kernel still pops at its own time, and turns into something quite different.”\n\n“Fluffy!” said Sami.\n\n“A nucleus does the same,” she said. “It changes into a different nucleus, and a bit of {{radioactive}} radiation shoots out in any direction. That is {{decay}}.”\n\nThe lid rattled. A pop sent a tiny puff of steam out of the side, straight into Mr Gurgle’s eye. He made a very rude noise.\n\n“Any direction,” said Noor, writing it down. “See?”'},
  inside:{title:'Why do some nuclei pop?',text:'A nucleus becomes <b>unstable</b> when it has <b>too many neutrons</b>, or is <b>too heavy</b>, or has <b>extra energy</b>. Decay moves it towards a more <b>stable</b> nucleus.\n\n<b>Alpha decay</b> (too heavy): the nucleus loses 2 protons and 2 neutrons. Nucleon number falls by 4 and proton number by 2. ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He.\n\n<b>Beta decay</b> (too many neutrons): a neutron changes into a proton and an electron, and the electron shoots out. neutron → proton + electron. Nucleon number stays the same; proton number goes up by 1. ¹⁴₆C → ¹⁴₇N + ⁰₋₁e.\n\n<b>Gamma emission</b> (extra energy): the nucleus gives out the extra energy as a gamma ray. Nothing changes in the numbers.\n\nAfter alpha or beta decay the proton number is different, so it is a different element!'},
  challenge:{text:'Make <b>all three kinds</b> of nucleus pop at least once. Use the slider to choose each kind, and press Wait for the pops. Then press Check.',
    hint:'Slide to radium and press Wait. Then carbon-14, then nickel. Wait until at least one nucleus pops each time.',
    check:function(api){var s=api.state.seen;return !!(s[0]&&s[1]&&s[2]);}},
  checks:[
    {q:'Radioactive decay is spontaneous. What does that mean?',opts:['It happens all by itself','It only happens in the dark','You can switch it on'],a:0,why:'Spontaneous means nothing makes it start.'},
    {q:'In beta decay, what happens inside the nucleus?',opts:['A proton splits in two','Two neutrons join','A neutron becomes a proton and an electron'],a:2,why:'neutron → proton + electron. The electron shoots out as the beta particle.'},
    {q:'A radium nucleus (88 protons) gives out an alpha particle. How many protons does the new nucleus have?',opts:['84','86','90'],a:1,why:'An alpha particle takes away 2 protons, so 88 − 2 = 86.'}
  ],
  home:'Ask a grown-up to make popcorn in a pot with a lid. Stand well back and listen. Can you tell which kernel will pop next? Count the pops in each 10 seconds. Are they evenly spaced?',
  dinner:'Popcorn kernels pop one at a time, in a random order. How is that like radioactive nuclei? How is it different? (Hint: what makes popcorn pop?)'});

PL.disc({id:'dice-decay',room:'5.2',icon:'🎲',title:'Dice Decay',
  words:['half-life','radioactive-sample','decay-curve'],
  cover:['5.2.15','5.2.16'],
  spark:'A sample of purple atoms is waiting. Press <b>Roll</b>: every atom flips a coin, and the unlucky ones decay. Roll again and again and watch the graph. How many are left after each roll? Then try the curve view!',
  sim:function(api){
    var st=api.state;st.mode=0;st.N0=100;st.alive=[];st.round=0;st.hist=[100];st.T=4;st.mt=0;st.moved=false;st.help=false;st.noise=[];
    var BG=20,R0=160,TS=[2,3,4,5,6],i;
    function count(){var c=0,k;for(k=0;k<st.alive.length;k++)if(st.alive[k])c++;return c;}
    function total(t){return BG+R0*Math.pow(.5,t/st.T);}
    function say(){
      if(st.mode===0)api.caption('Rolls (half-lives) so far: '+st.round+'. Atoms left: '+count()+' of '+st.N0+'.');
      else api.caption('Marker at '+st.mt.toFixed(1)+' minutes. The counter reads '+total(st.mt).toFixed(0)+' counts each minute, which is '+(total(st.mt)-BG).toFixed(0)+' after taking away the background.');
    }
    function newSample(){st.alive=[];for(i=0;i<st.N0;i++)st.alive.push(true);st.round=0;st.hist=[st.N0];say();}
    function newSource(){st.T=TS[Math.floor(Math.random()*TS.length)];st.noise=[];for(i=0;i<=8;i++)st.noise.push((Math.random()-.5)*8);st.mt=0;st.moved=false;say();}
    function roll(){
      if(st.mode!==0){st.mode=0;say();return;}
      if(st.round>=8)return;
      for(var k=0;k<st.alive.length;k++)if(st.alive[k]&&Math.random()<.5)st.alive[k]=false;
      st.round++;st.hist.push(count());say();
    }
    api.slider('🧪 Atoms in the sample',20,100,100,10,function(v){st.N0=v;newSample();},function(v){return v+' atoms';});
    api.button('🎲 Roll: one half-life',roll,'go');
    api.button('🆕 New sample',function(){if(st.mode===0)newSample();else newSource();});
    api.button('📈 / 🎲 Switch view',function(){st.mode=st.mode?0:1;if(st.mode===1&&!st.noise.length)newSource();say();});
    api.button('💡 Hint lines',function(){st.help=!st.help;});
    api.onReset(function(){st.mode=0;st.help=false;newSample();});
    api.onPointer({
      down:function(x,y){if(st.mode===1){st.mt=clamp((x-60)/440*16,0,16);st.moved=true;say();}},
      move:function(x,y){if(st.mode===1&&st.moved){st.mt=clamp((x-60)/440*16,0,16);say();}},
      up:function(){}});
    function dashH(v,x0,x1,col,label,cy){line2(x0,cy(v),x1,cy(v),col,2,[6,5]);if(label)txt(label,x1,cy(v)-5,18,col,'right');}
    api.onDraw(function(){
      skyBg();
      var k,t;
      if(st.mode===0){
        txt('purple atoms: not yet decayed',14,28,18,'#17395c');
        for(k=0;k<st.N0;k++){
          var gx=14+(k%10)*24+12,gy=40+Math.floor(k/10)*24+12;
          if(st.alive[k])circ(gx,gy,9,'#8e5bd1','#fff',1.5);else circ(gx,gy,3.5,'rgba(120,135,155,.5)');
        }
        var X=290,Y=44,W=216,H=190;
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X,Y+H);ctx.lineTo(X+W,Y+H);ctx.stroke();
        var mx=function(v){return X+v/8*W;},my=function(v){return Y+H-v/st.N0*H;};
        txt(String(st.N0),X-6,Y+6,18,'#17395c','right');txt(String(Math.round(st.N0/2)),X-6,my(st.N0/2)+6,18,'#46647f','right');txt('0',X-6,Y+H+6,18,'#17395c','right');
        for(k=0;k<=8;k+=2){line2(mx(k),Y+H,mx(k),Y+H+6,'#17395c',2);txt(String(k),mx(k),Y+H+26,18,'#17395c','center');}
        txt('rolls (half-lives)',X+W/2,Y+H+46,18,'#46647f','center');
        ctx.setLineDash([5,5]);ctx.strokeStyle='rgba(23,57,92,.5)';ctx.lineWidth=2;ctx.beginPath();
        for(t=0;t<=8.01;t+=.25){var px=mx(t),py=my(st.N0*Math.pow(.5,t));if(t===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}
        ctx.stroke();ctx.setLineDash([]);
        ctx.strokeStyle='#8e5bd1';ctx.lineWidth=3;ctx.beginPath();
        st.hist.forEach(function(h,n){if(n)ctx.lineTo(mx(n),my(h));else ctx.moveTo(mx(n),my(h));});ctx.stroke();
        st.hist.forEach(function(h,n){circ(mx(n),my(h),5,'#8e5bd1','#fff',1.5);});
        panel(8,290,504,48,'rgba(255,253,246,.96)');
        txt('rolls so far: '+st.round+'     atoms left: '+count()+' of '+st.N0,20,312,18,'#17395c');
        txt('half of the start: '+(st.N0/2)+'   after '+st.round+' rolls: about '+(st.N0/Math.pow(2,st.round)).toFixed(1),20,332,18,'#46647f');
      }else{
        var cx=function(v){return 60+v/16*440;},cy=function(v){return 230-v/200*200;};
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(60,30);ctx.lineTo(60,230);ctx.lineTo(500,230);ctx.stroke();
        for(k=0;k<=16;k+=4){line2(cx(k),230,cx(k),236,'#17395c',2);txt(String(k),cx(k),256,18,'#17395c','center');}
        for(k=0;k<=200;k+=50){line2(54,cy(k),60,cy(k),'#17395c',2);txt(String(k),50,cy(k)+6,18,'#17395c','right');}
        txt('time (minutes)',280,276,18,'#46647f','center');
        if(st.help){dashH(BG,60,500,'#3f6a32','20 = background',cy);dashH(BG+R0,60,500,'#9a2a20','180 = start',cy);dashH(BG+R0/2,60,500,'#a06800','100 = halfway',cy);}
        ctx.strokeStyle='rgba(63,135,201,.7)';ctx.lineWidth=3;ctx.beginPath();
        for(t=0;t<=16.01;t+=.25){if(t===0)ctx.moveTo(cx(t),cy(total(t)));else ctx.lineTo(cx(t),cy(total(t)));}
        ctx.stroke();
        for(k=0;k<=8;k++)circ(cx(k*2),cy(total(k*2)+st.noise[k]),5,'#3f87c9','#fff',1.5);
        line2(cx(st.mt),30,cx(st.mt),230,'#ffb64d',3,[6,5]);
        circ(cx(st.mt),cy(total(st.mt)),7,'#ffb64d','#fff',2);
        txt(st.mt.toFixed(1)+' min',cx(st.mt),22,18,'#a06800','center');
        panel(8,286,504,52,'rgba(255,253,246,.96)');
        txt('counter reads '+total(st.mt).toFixed(0)+' counts each minute',20,308,18,'#17395c');
        txt('take away background 20: '+(total(st.mt)-BG).toFixed(0)+' counts each minute',20,330,18,'#46647f');
      }
    });
    newSample();
  },
  reveal:'In each roll, every atom had a 50-50 chance of decaying. So about <b>half</b> of the atoms went each time. 100 became about 50, then about 25, then about 12…\n\nThe time it takes for half of a {{radioactive-sample|sample}} to decay is the {{half-life}}. One roll was one half-life.\n\nThe graph you made is a {{decay-curve}}. It falls fast at first, then more and more slowly. On a smooth curve it never quite reaches zero.\n\nThe count rate from a sample halves in each half-life too.',
  story:{title:'Mr Gurgle’s Jalebi Plan',text:'Khala Zara put sixty-four jalebis on the rooftop table and turned her back to find a spanner. This was a mistake.\n\nMr Gurgle the grumpy pigeon had a plan. Every ten minutes he flew down and ate exactly half of the jalebis that were left. He was a very tidy thief.\n\nNoor kept a notebook. “Start: sixty-four. After ten minutes: thirty-two. After twenty: sixteen. After thirty: eight.”\n\n“The plate loses half every ten minutes,” said Sami. “That is like a {{half-life}}!”\n\n“Draw it,” said Khala Zara, who had finally noticed what was going on. Noor drew the numbers on a graph. It dropped quickly at first and then more and more slowly. “A {{decay-curve}}!” she said.\n\n“A radioactive {{radioactive-sample|sample}} does the same,” said Khala Zara. “Its atoms {{decay}} by themselves. I do not think atoms have wings.”\n\nAfter an hour, only one jalebi was left. Biscuit the cat sat down in front of it.\n\n“Half of one jalebi,” said Noor sadly, “is not a thing that exists. Atoms are the same. The very last one goes at a random moment.”\n\nBiscuit solved the problem.'},
  inside:{title:'Halving, again and again',text:'The <b>half-life</b> is the time for half of the nuclei in a sample to decay. The <b>count rate</b> also halves in one half-life.\n\nExample: a sample gives 400 counts/min and its half-life is 3 days. After 3 days: 200. After 6 days: 100. After 9 days: 50.\n\nTo read a half-life from a decay curve, find the start value, halve it, and read across to the time.\n\nBut a counter also counts the <b>background</b>! Say the counter reads 180 counts/min at the start, and the background is 20. The source alone is 180 − 20 = 160. Half of that is 80. So look for the time when the counter reads 80 + 20 = <b>100</b> counts/min. That time is the half-life.\n\nOne atom is unpredictable, but a huge crowd of atoms follows the curve very closely.'},
  challenge:{text:'Switch to the <b>curve view</b>. Drag the marker along the graph to find the <b>half-life</b>: the time when the source alone (counter reading minus 20 background) has fallen to <b>half</b> of its start. Then press Check.',
    hint:'The counter starts at 180, and 20 of that is background. So the source starts at 160, and half is 80. Find where the counter reads 100. Turn on the hint lines.',
    check:function(api){var s=api.state;return s.mode===1&&s.moved&&Math.abs(s.mt-s.T)<=.5;}},
  checks:[
    {q:'A sample has a half-life of 5 days and starts at 80 counts/min. What is the count rate after 10 days?',opts:['20 counts/min','40 counts/min','10 counts/min'],a:0,why:'10 days is two half-lives. 80 halves to 40, then halves again to 20.'},
    {q:'What does the half-life measure?',opts:['The time for all the nuclei to decay','The time for half the nuclei to decay','Half the weight of the sample'],a:1,why:'Half-life is the time taken for half of the nuclei in a sample to decay.'},
    {q:'The counter reads 100 counts/min and the background is 20 counts/min. After one half-life, what should the corrected count rate be?',opts:['50 counts/min','60 counts/min','40 counts/min'],a:2,why:'The source alone starts at 100 − 20 = 80. After one half-life it is 40.'}
  ],
  home:'Toss 32 coins onto the table. Take away every coin that landed on heads: they have “decayed”. Count the rest, toss them again, and repeat. Write down the numbers after each toss. Do they halve each time?',
  dinner:'A sample has a half-life of 1 hour. How much is left after 3 hours? Could it ever reach exactly zero?'});

PL.disc({id:'useful-rays',room:'5.2',icon:'🛠️',title:'The Right Ray for the Job',
  words:['smoke-alarm','irradiate','thickness-gauge','medical-tracer'],
  cover:['5.2.17'],
  spark:'Six jobs need a little radiation. Slide to choose a job. Then choose which kind of radiation to use, and how long the source must last. Does the beam do the job? Can you match all six?',
  sim:function(api){
    var st=api.state;st.job=0;st.rad=0;st.hl=2;st.solved=[false,false,false,false,false,false];st.t=0;
    var parts=[],puffs=[],acc=0;
    var COLS=['#e2574c','#3f87c9','#ffb64d'],RADN=['alpha','beta','gamma'],HLN=['a few hours','a few years','hundreds of years'];
    var JOBS=[
      {n:'🚨 smoke alarm',emo:'🚨',label:'alarm case',hlMin:2,hlMax:3,
       res:[{ok:true,reach:.3,why:'Alpha ionises the air in the gap, then the case stops it. Smoke upsets the tiny current and the alarm sounds.'},
            {ok:false,reach:1,why:'Beta ionises the air only a little, and it can escape through the case.'},
            {ok:false,reach:1,why:'Gamma hardly ionises the air, and goes straight out through the case and the ceiling.'}],
       short:'The source would fade away in days. A smoke alarm must last for years.',good:'And a long half-life keeps it working for years.'},
      {n:'🍛 kill germs in food',emo:'🍛',label:'packaging',hlMin:2,hlMax:3,
       res:[{ok:false,reach:.1,why:'Alpha is stopped at once, even by the packaging. It never reaches the food.'},
            {ok:false,reach:.45,why:'Beta is stopped by the packaging and the outside of the food. It does not get all the way in.'},
            {ok:true,reach:1,why:'Gamma goes through the packaging and all the food and kills bacteria. The food does not become radioactive.'}],
       short:'The source would fade away in days. A food plant needs a source that lasts for years.',good:'The long half-life means the source lasts.'},
      {n:'💉 sterilise equipment',emo:'💉',label:'sealed pack',hlMin:2,hlMax:3,
       res:[{ok:false,reach:.1,why:'Alpha is stopped by the sealed pack. It never reaches the instruments.'},
            {ok:false,reach:.45,why:'Beta is stopped by the sealed pack. It does not reach the instruments.'},
            {ok:true,reach:1,why:'Gamma goes through the sealed pack and kills germs on the instruments inside.'}],
       short:'The source would fade away in days. Hospitals need a source that lasts for years.',good:'The long half-life means the source lasts.'},
      {n:'📄 paper thickness',emo:'📄',label:'paper',hlMin:2,hlMax:3,
       res:[{ok:false,reach:.1,why:'Alpha cannot even get through paper, so the counter gets no counts at all.'},
            {ok:true,reach:.8,why:'Beta goes through paper, and thicker paper absorbs more of it. The counter can tell if the paper changes.'},
            {ok:false,reach:1,why:'Gamma goes straight through paper whatever its thickness, so the counter cannot tell the difference.'}],
       short:'The count would fall as the source fades, so you could not trust the readings. It needs a long half-life.',good:'The long half-life keeps the readings steady.'},
      {n:'🏥 cancer treatment',emo:'🏥',label:'skin',hlMin:2,hlMax:3,
       res:[{ok:false,reach:.1,why:'Alpha is stopped by the skin. It cannot reach a tumour deep inside.'},
            {ok:false,reach:.4,why:'Beta is stopped near the surface of the body. It cannot reach a tumour deep inside.'},
            {ok:true,reach:1,why:'Gamma beams, aimed from different sides, pass through the body and meet at the tumour to kill cancer cells.'}],
       short:'The source would fade away in days. A treatment machine needs a source that lasts for years.',good:'The long half-life means the machine keeps working.'},
      {n:'🔎 tracer scan',emo:'🔎',label:'skin',hlMin:1,hlMax:1,
       res:[{ok:false,reach:.1,why:'Alpha is stopped inside the body, so a camera outside would see nothing.'},
            {ok:false,reach:.4,why:'Beta is stopped inside the body, so a camera outside would see nothing.'},
            {ok:true,reach:1,why:'Gamma passes out of the body, so a camera can see where the tracer has gone.'}],
       short:'',long:'A half-life of years is far too long. The tracer must fade away soon after the scan.',good:'A short half-life means the tracer is gone soon after the scan.'}
    ];
    function ev(){
      var J=JOBS[st.job],R=J.res[st.rad];
      if(!R.ok)return {ok:false,msg:R.why,reach:R.reach};
      if(st.hl<J.hlMin)return {ok:false,msg:J.short,reach:R.reach};
      if(st.hl>J.hlMax)return {ok:false,msg:J.long,reach:R.reach};
      return {ok:true,msg:R.why+' '+J.good,reach:R.reach};
    }
    api.slider('🎯 Job',0,5,0,1,function(v){st.job=v;parts.length=0;},function(v){return JOBS[v].n;});
    api.slider('☢️ Radiation',0,2,0,1,function(v){st.rad=v;parts.length=0;},function(v){return RADN[v];});
    api.slider('⏳ Source must last',1,3,2,1,function(v){st.hl=v;},function(v){return 'half-life: '+HLN[v-1];});
    api.onReset(function(){st.job=0;st.rad=0;st.hl=2;parts.length=0;});
    api.onTick(function(dt){
      st.t+=dt;acc+=dt*7;
      var r=ev(),stop=70+r.reach*340,i;
      if(r.ok)st.solved[st.job]=true;
      while(acc>=1){acc-=1;parts.push({x:70,y:150+(Math.random()-.5)*24,s:stop});}
      for(i=parts.length-1;i>=0;i--){
        var p=parts[i];p.x+=190*dt;
        if(p.x>=p.s||p.x>=410){puffs.push({x:Math.min(p.x,410),y:p.y,t:0,ok:p.s>=410});parts.splice(i,1);}
      }
      for(i=puffs.length-1;i>=0;i--){puffs[i].t+=dt;if(puffs[i].t>.4)puffs.splice(i,1);}
    });
    api.onDraw(function(){
      skyBg();grassGround(184);
      var J=JOBS[st.job],r=ev(),n=0,i;
      for(i=0;i<6;i++)if(st.solved[i])n++;
      txt(J.n,14,30,22,'#17395c');
      txt('matched: '+n+' of 6',506,30,18,'#3f6a32','right');
      rr2(20,134,44,32,6);ctx.fillStyle='#6b7a8c';ctx.fill();circ(42,150,5,COLS[st.rad],'#fff',1.5);
      txt('source',42,208,18,'#17395c','center');
      rr2(200,100,14,84,3);ctx.fillStyle='#b9c4d0';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      txt(J.label,207,90,18,'#17395c','center');
      txt(J.emo,424,176,44,'#17395c','center');
      parts.forEach(function(p){circ(p.x,p.y,st.rad===0?5.5:(st.rad===1?3.4:3.2),COLS[st.rad],'#fff',1.2);});
      puffs.forEach(function(q){ctx.globalAlpha=1-q.t/.4;circ(q.x,q.y,5+q.t*40,null,q.ok?'#5fa84f':COLS[st.rad],3);});
      ctx.globalAlpha=1;
      panel(8,214,504,124,'rgba(255,253,246,.96)');
      txt(r.ok?'✓ It works!':'Not quite. Try another choice.',20,240,22,r.ok?'#3f6a32':'#a06800');
      ctx.font='700 18px Quicksand, sans-serif';ctx.fillStyle='#17395c';
      wrap(r.msg,20,266,480,23);
    });
    api.caption('Slide the three controls and see if the beam does the job.');
  },
  reveal:'Radiation is very useful when we choose the right kind for the right job.\n\nIn a {{smoke-alarm}}, alpha ionises the air. Smoke upsets this, and the alarm sounds. It is safe because the case stops alpha.\n\nGamma goes through packaging, so it can {{irradiate}} food and {{sterilise}} equipment by killing germs. In hospitals, gamma beams treat cancer, and a short-lived {{medical-tracer|tracer}} lets a camera follow it inside the body.\n\nA {{thickness-gauge}} uses beta that goes through paper. Thicker paper lets less through.\n\nThe choice depends on the <b>type</b> of radiation <i>and</i> on the <b>half-life</b>.',
  story:{title:'The Beeping Ceiling',text:'The paratha was only slightly burnt. The {{smoke-alarm}} on the ceiling disagreed, and beeped like an angry bee.\n\nMr Gurgle flapped into a cupboard. Biscuit hid under a charpai. Sami, who took everything apart, gazed up at it while his hand crept towards his screwdriver.\n\n“Hands off,” said Khala Zara. “That alarm stays shut. Inside is a tiny, sealed {{alpha}} source. Only a grown-up opens an alarm, and only to change the battery.”\n\n“Why alpha?” asked Noor.\n\n“Alpha is the most {{ionising-radiation|ionising}}. It turns the air in a little gap into ions, so a tiny current flows. When smoke drifts in, it soaks up the alpha and the current drops. Beep!”\n\n“And why does it never run out?” asked Sami.\n\n“A long {{half-life}}, hundreds of years,” said Khala Zara. “And alpha cannot get out of the case, so the alarm is safe to have in the house. Gamma would go straight through the ceiling and into next door’s garden.”\n\nShe opened the window and fanned the smoke with a tray, and the beeping stopped.\n\n“At the hospital,” she added, “they use gamma to {{sterilise}} instruments in sealed packs, because gamma goes right through the packaging. Each tool for the right job.”\n\n“Including the screwdriver?” asked Sami hopefully.\n\n“Especially not the screwdriver.”'},
  inside:{title:'Type of ray and half-life decide the job',text:'<b>Smoke alarm:</b> alpha. It is strongly ionising and the case stops it. A long half-life means it lasts for years.\n\n<b>Irradiating food and sterilising equipment:</b> gamma. It penetrates packaging and kills bacteria. A half-life of years means the source lasts. The food does not become radioactive.\n\n<b>Thickness control:</b> beta for paper, plastic and thin foil, because it is partly absorbed by the sheet. Gamma is used for thick metal. If the sheet gets thicker, the count rate falls, and the machine moves the rollers. A long half-life keeps the source steady.\n\n<b>Cancer:</b> gamma beams, aimed from several directions, meet at the tumour and kill cancer cells. For a diagnosis, a gamma <b>tracer</b> with a short half-life (hours) is used. A camera outside the body sees where it goes, and it soon fades away.'},
  challenge:{text:'Match <b>all six jobs</b>: find a radiation and half-life that works for each one. A tick counts each job you solve. Then press Check.',
    hint:'Think about each job. Must the ray get through packaging, paper or a body? Should the source last for years, or fade away fast? Read the message each time.',
    check:function(api){var s=api.state.solved;for(var i=0;i<s.length;i++)if(!s[i])return false;return true;}},
  checks:[
    {q:'Why is alpha used in a smoke alarm?',opts:['It is strongly ionising and cannot escape from the case','It goes through walls','It has no charge'],a:0,why:'Alpha ionises the air a lot, and the case stops it, so it is safe.'},
    {q:'Which radiation is used to kill germs on food in sealed packets?',opts:['Alpha','Gamma','Beta'],a:1,why:'Gamma goes through the packaging and the food, and kills bacteria.'},
    {q:'A medical tracer inside a patient should have a ___ half-life.',opts:['very long','no','short (a few hours)'],a:2,why:'A short half-life means the tracer fades away soon after the scan.'}
  ],
  home:'Ask a grown-up to press the test button on a smoke alarm at home or at school, and listen. Never open it. Then count how many sheets of paper make a pile 1 cm thick. A factory needs a thickness gauge to keep every sheet the same.',
  dinner:'Why would a smoke alarm with a source that had a half-life of a few hours be a very bad idea?'});

PL.disc({id:'stay-safe-rays',room:'5.2',icon:'🦺',title:'Staying Safe Near Rays',
  words:['mutation','cancer','shielding','radiation-exposure'],
  cover:['5.2.18','5.2.19','5.2.20'],
  spark:'A worker stands near a small source of gamma rays. Slide the time, the distance and the wall. Watch the amount received and the amber cells in the body. Can you keep it tiny, even for a long job?',
  sim:function(api){
    var st=api.state;st.t=5;st.d=4;st.sh=0;st.D=0;st.rate=0;st.clk=0;
    var SHF=[1,.7,.2,.05],SHN=['no wall','thin metal','thick concrete','thick lead'],WTH=[0,6,18,28],cells=[],rays=[],acc=0,i;
    for(i=0;i<32;i++)cells.push(0);
    function calc(){st.rate=50/(st.d*st.d)*SHF[st.sh];st.D=st.rate*st.t;}
    function say(){calc();api.caption('In '+st.t+' minutes the worker receives '+st.D.toFixed(1)+' units. Less time, more distance or a thicker wall all make it smaller.');}
    function poisson(m){var L=Math.exp(-m),k=0,p=1;do{k++;p*=Math.random();}while(p>L&&k<40);return k-1;}
    api.slider('⏱ Time near the source',1,10,5,1,function(v){st.t=v;say();},function(v){return v+' min';});
    api.slider('📏 Distance',1,10,4,1,function(v){st.d=v;rays.length=0;say();},function(v){return v+' m';});
    api.slider('🧱 Wall',0,3,0,1,function(v){st.sh=v;rays.length=0;say();},function(v){return SHN[v];});
    api.onReset(function(){st.t=5;st.d=4;st.sh=0;rays.length=0;say();});
    api.onTick(function(dt){
      st.clk+=dt;calc();
      var n=poisson(st.rate*.35*dt),k;
      for(k=0;k<n;k++)cells[Math.floor(Math.random()*32)]=1.6;
      for(k=0;k<32;k++)if(cells[k]>0)cells[k]-=dt;
      acc+=dt*14;
      var px=60+st.d*44;
      while(acc>=1){acc-=1;var a=(Math.random()-.5)*1.1;rays.push({x:44,y:152,vx:Math.cos(a)*240,vy:Math.sin(a)*240,w:false});}
      for(k=rays.length-1;k>=0;k--){
        var r=rays[k],dead=false;r.x+=r.vx*dt;r.y+=r.vy*dt;
        if(!r.w&&st.sh>0&&r.x>=66){r.w=true;if(Math.random()>SHF[st.sh])dead=true;}
        if(r.x>=px-14||r.y<30||r.y>200)dead=true;
        if(dead)rays.splice(k,1);
      }
    });
    api.onDraw(function(){
      skyBg();grassGround(200);
      var px=60+st.d*44,k,j;
      rr2(12,132,36,36,6);ctx.fillStyle='#6b7a8c';ctx.fill();circ(30,150,5,'#ffb64d','#fff',1.5);
      txt('source',30,222,18,'#17395c','center');
      if(st.sh>0){ctx.fillStyle=st.sh===1?'#b9c4d0':(st.sh===2?'#a89f91':'#4a4f57');ctx.fillRect(66,80,WTH[st.sh],120);ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(66,80,WTH[st.sh],120);}
      rays.forEach(function(r){circ(r.x,r.y,3,'#ffb64d','#fff',1);});
      person(px,200,'#3f87c9',1);
      panel(318,6,194,130,'rgba(255,253,246,.94)');
      txt('cells in the body',415,28,18,'#17395c','center');
      for(k=0;k<32;k++){
        var cx=330+(k%8)*22,cy=40+Math.floor(k/8)*22;
        rr2(cx,cy,19,19,5);ctx.fillStyle=cells[k]>0?'#ffb64d':'#d8efd2';ctx.fill();
      }
      panel(8,238,504,100,'rgba(255,253,246,.96)');
      txt('received in '+st.t+' min: '+st.D.toFixed(1)+' units',20,264,18,'#17395c');
      ctx.fillStyle='#e6eef5';rr2(20,274,480,16,8);ctx.fill();
      var fr=Math.min(1,st.D/100);
      if(fr>0.01){ctx.fillStyle=fr<.3?'#5fa84f':'#ffb64d';rr2(20,274,Math.max(16,480*fr),16,8);ctx.fill();}
      line2(44,270,44,294,'#3f6a32',2);
      txt('tiny',44,314,18,'#3f6a32','center');
      txt('each minute: '+st.rate.toFixed(2)+' units',500,314,18,'#46647f','right');
      txt('less time · more distance · a wall',260,332,18,'#46647f','center');
    });
    say();
  },
  reveal:'Ionising radiation can harm living things. It can damage or kill cells, cause a {{mutation}} (a change to a cell’s instructions), and a large amount can lead to {{cancer}}. Our bodies repair most tiny damage, which is why the tiny amount of natural background radiation is nothing to worry about.\n\nTo keep {{radiation-exposure|exposure}} small, use three simple tricks:\n<b>1. Less time</b> near the source.<br><b>2. More distance</b> from it.<br><b>3. {{shielding}}</b>: put something thick, like lead or concrete, in the way.',
  story:{title:'Mr Gurgle’s Paper Umbrella',text:'It was a load-shedding evening, so Khala Zara had switched on her biggest battery lamp, and the whole family sat nearby with their chai.\n\n“Too bright!” said Sami, shuffling back. “Now it is just right.”\n\n“You just did something clever,” said Khala Zara. “You moved further away. Who can think of two more ways to get less glare?”\n\n“Stay for a shorter time,” said Noor. “Or put something in the way, like Mr Gurgle’s umbrella.”\n\nMr Gurgle, who had stolen a paper umbrella from a falooda glass, was thrilled to be noticed.\n\n“Exactly,” said Khala Zara. “Distance, time and a screen. Scientists use the very same three tricks with ionising radiation, which can harm living cells. Too much can cause a {{mutation}} or even {{cancer}}, so we keep our {{radiation-exposure|exposure}} small.”\n\n“A screen like lead?” asked Noor.\n\n“That is called {{shielding}},” said Khala Zara. “Sources are kept in thick, lead-lined boxes, picked up with long tongs, marked with a warning sign and locked away. Hospital workers do this every day, calmly and carefully.”\n\nSami shuffled back one more step, just to be sure.\n\n“Nobody,” said Khala Zara, “ever touches a source. Not even Sami.”'},
  inside:{title:'How sources are moved, used and stored',text:'Ionising radiation can <b>kill cells</b>, or change a cell’s DNA (a <b>mutation</b>). If a mutated cell keeps dividing out of control, that is <b>cancer</b>. Small amounts are mostly repaired; large amounts are dangerous.\n\nThree ways to reduce exposure to any ionising radiation:<br>• <b>Shorter time</b> near the source.<br>• <b>Greater distance</b> between the source and living tissue. Twice as far away is about a quarter of the radiation.<br>• <b>Shielding</b> to absorb the radiation, such as lead or thick concrete.\n\nSources are <b>moved</b> in thick, labelled lead or steel containers. They are <b>used</b> with long tongs, pointed away from people, for as short a time as possible. They are <b>stored</b> in a locked, labelled, lead-lined cupboard. Workers wear a badge that measures how much radiation they receive.'},
  challenge:{text:'Make the worker spend <b>at least 5 minutes</b> near the source, but keep the amount received to <b>5 units or less</b>. Then press Check.',
    hint:'Try a long distance, or a thick lead wall, or both. Less time is not allowed here, because the job needs 5 minutes or more.',
    check:function(api){var s=api.state;return s.t>=5&&s.D<=5;}},
  checks:[
    {q:'Which of these helps to reduce exposure to radiation?',opts:['Standing closer','Staying for longer','Standing behind thick lead'],a:2,why:'Thick lead absorbs radiation. Less time and more distance help too.'},
    {q:'You stand twice as far from a small source. About how much radiation do you receive?',opts:['About a quarter','About half','The same'],a:0,why:'The rays spread out, so twice as far away is about a quarter of the radiation.'},
    {q:'How are radioactive sources kept safe?',opts:['In an open drawer','In a thick lead-lined box','In a lunch box'],a:1,why:'A thick, labelled, lead-lined box soaks up the radiation and stops anyone touching the source.'}
  ],
  home:'In a dark room, shine a torch on a wall. Move the torch nearer and further away. Then hold a book in the way. See how distance and a screen change how bright the spot is? Radiation safety uses the same ideas.',
  dinner:'Why do workers who take X-ray pictures go behind a screen or out of the room while the picture is taken?'});

})();
