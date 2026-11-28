/* Physics Lab v2 - World 1, rooms 1.3 (Heavy or Light? - mass and weight) and 1.4 (Sink or Float? - density).
   Wrapped in a function so nothing leaks into the page. */
(function(){
/* ---------------- small helpers shared by the experiments ---------------- */
function pickOn(btns,i){btns.forEach(function(b,k){if(b&&b.classList)b.classList.toggle('on',k===i);});}
function n1(v){return String(Math.round(v*10)/10);}                       /* 6.4 -> "6.4", 16 -> "16" */
function fd(d){return d%1===0?d.toFixed(1):String(d);}                     /* density text: 1 -> "1.0", 0.95 -> "0.95" */
function dye(c,t){return '<span style="color:'+c+'">■</span> '+t;}         /* a coloured square in a button label */
var STARS=[];(function(){var s=11,i,x;for(i=0;i<30;i++){s=(s*9301+49297)%233280;x=s/233280*520;s=(s*9301+49297)%233280;STARS.push([x,s/233280*250]);}})();

/* ---------------- words: room 1.3 ---------------- */
PL.word({id:'matter',w:'matter',say:'MAT-uh',room:'1.3',
  mean:'All the stuff that things are made of. Stones, water and even air are matter.',
  ex:'A balloon is full of air, and air is matter too.',
  root:'From Latin “materia”, which means “the stuff something is made from”.',ur:'مادہ',
  formal:'Matter is anything that has mass and takes up space.'});
PL.word({id:'mass',w:'mass',say:'MASS',room:'1.3',
  mean:'How much {{matter}} is inside something. It stays the same wherever you take it.',
  ex:'The bag of mangoes has a mass of two kilograms.',
  mix:['weight'],mixNote:'Mass is how much stuff there is. Weight is how hard gravity pulls on that stuff.',
  mixQ:[{s:'A bag of rice has the same ___ on the Moon as on Earth.',a:'mass',b:'weight',ans:'a',why:'The bag still holds the same amount of matter, so its mass is the same. Only its weight changes.'}],
  ur:'کمیت',
  formal:'Mass is a measure of the quantity of {{matter}} in an object at rest relative to the observer. Unit: {{kilogram}} (kg). It does not change from place to place.'});
PL.word({id:'weight',w:'weight',say:'WAIT',room:'1.3',
  mean:'How hard {{gravity}} pulls an object down. We measure it in {{newton|newtons}}.',
  ex:'Your weight on the Moon is much smaller than your weight on Earth.',
  mix:['mass'],mixNote:'Weight can change from place to place. Mass never does.',
  mixQ:[{s:'The same bag of mangoes feels lighter on the Moon because its ___ is smaller there.',a:'weight',b:'mass',ans:'a',why:'The Moon pulls less than Earth, so the weight is smaller. The mass is still the same.'}],
  ur:'وزن',
  formal:'Weight is the gravitational force on an object that has mass: the effect of a gravitational field on a mass. W = m × g. Unit: {{newton}} (N). Weight is a {{vector}}: it points down, towards the centre of the planet.'});
PL.word({id:'newton',w:'newton',say:'NYOO-tun',room:'1.3',
  mean:'The unit for measuring a {{force}} such as weight. A small apple weighs about one newton.',
  ex:'The spring scale showed a weight of forty newtons.',
  root:'Named after the scientist Isaac Newton, who studied gravity and forces.',ur:'نیوٹن',
  formal:'The SI unit of force. Symbol: N. On Earth, a mass of 1 kg has a weight of about 10 N (more exactly 9.8 N).'});
PL.word({id:'gravity',w:'gravity',say:'GRAV-ih-tee',room:'1.3',
  mean:'The pull that a planet or a moon has on everything near it. It makes things fall.',
  ex:'Gravity pulled the dropped ball back down to the ground.',
  mix:['weight'],mixNote:'Gravity is the pull itself. Weight is how big that pull is on one object.',
  root:'From Latin “gravis”, which means “heavy”.',ur:'کشش ثقل',
  formal:'Gravity is the force of attraction between objects that have mass. Near a planet it pulls objects towards the centre of the planet.'});
PL.word({id:'balance',w:'balance',say:'BAL-unss',room:'1.3',
  mean:'A see-saw scale. Put one thing on each side. If both sides are level, they have the same mass.',
  ex:'We put the mangoes on one side of the balance and blocks on the other.',
  ur:'ترازو',
  formal:'A beam balance is level when the weights on its two pans are equal. Gravity pulls on both pans equally, so equal weights mean equal masses. A beam balance gives the same answer on the Moon as on Earth. A spring balance (newton meter) measures weight in newtons.'});
PL.word({id:'gravitational-field',w:'gravitational field',say:'grav-ih-TAY-shun-ul FEELD',room:'1.3',
  mean:'The space around a planet or moon where its {{gravity}} pulls on things.',
  ex:'The Moon has a weaker gravitational field than the Earth.',
  ur:'ثقلی میدان',
  formal:'A gravitational field is a region in which a mass feels a force because of gravity. Weight is the effect of a gravitational field on a mass.'});
PL.word({id:'gravitational-field-strength',w:'gravitational field strength',say:'grav-ih-TAY-shun-ul FEELD STRENGTH',room:'1.3',
  mean:'How hard a planet pulls on each {{kilogram}}. On Earth it is about 10 {{newton|newtons}} for every kilogram.',
  ex:'The Moon’s gravitational field strength is smaller than Earth’s, so things weigh less there.',
  mix:['weight'],mixNote:'Weight is a pull in newtons (N). Gravitational field strength is the pull for each kilogram (N/kg).',
  mixQ:[{s:'A 2 kg ball weighs 20 N, so each kilogram is pulled by 10 N. That number is the ___ .',a:'gravitational-field-strength',b:'weight',ans:'a',why:'The pull for each kilogram is the gravitational field strength. The 20 N is the weight.'}],
  formal:'Gravitational field strength g = force per unit mass = W ÷ m. Unit: newton per kilogram (N/kg). On Earth g is about 10 N/kg (more exactly 9.8 N/kg). It is equal to the {{acceleration}} of free fall, in m/s². It is a {{vector}}.'});
PL.word({id:'newton-per-kilogram',w:'newton per kilogram',say:'NYOO-tun per KIL-oh-gram',room:'1.3',
  mean:'The unit for {{gravitational-field-strength|gravitational field strength}}. It tells how many {{newton|newtons}} of pull each {{kilogram}} feels.',
  ex:'We write gravitational field strength in newton per kilogram, or N/kg for short.',
  formal:'Symbol: N/kg. 1 N/kg = 1 m/s². Earth: about 10 N/kg. Moon: about 1.6 N/kg.'});
/* ---------------- words: room 1.4 ---------------- */
PL.word({id:'density',w:'density',say:'DEN-sih-tee',room:'1.4',
  mean:'How much {{mass}} is packed into every {{cubic-centimetre}} of something. Heavy for its size means high density.',
  ex:'Gold has a high density, so a tiny lump feels very heavy.',
  mix:['mass','volume'],mixNote:'Density compares the two: how much mass sits in how much volume.',
  mixQ:[{s:'A big balloon is light for its size, so it has a very low ___ .',a:'density',b:'volume',ans:'a',why:'Not much mass is packed into its large space. That means low density.'},
        {s:'A tiny gold ring is heavy for its size, so gold has a high ___ .',a:'density',b:'mass',ans:'a',why:'Heavy for its size means a lot of mass in a small space. That is high density.'}],
  root:'From Latin “densus”, which means “thick” or “crowded together”.',ur:'کثافت',
  formal:'Density is mass per unit volume: density = mass ÷ volume, ρ = m ÷ V (ρ is the Greek letter rho). Units: g/cm³ or kg/m³. Water: 1 g/cm³ = 1000 kg/m³.'});
PL.word({id:'volume',w:'volume',say:'VOL-yoom',room:'1.4',
  mean:'How much space something takes up. We can count it in little cubes.',
  ex:'The volume of water in the jug is one litre.',
  mix:['mass'],mixNote:'Volume is the space something takes up. Mass is how much matter is inside it.',
  mixQ:[{s:'A big balloon takes up more space than a small stone. The balloon has the bigger ___ .',a:'volume',b:'mass',ans:'a',why:'Volume is the space something takes up, and the balloon takes up more space.'}],
  ur:'حجم',
  formal:'Volume is the amount of space an object takes up. Units: cm³ or m³ (1 cm³ = 1 mL; 1000 cm³ = 1 litre). For a box, V = length × width × height. Liquids are measured in a measuring cylinder.'});
PL.word({id:'gram',w:'gram',say:'GRAM',room:'1.4',
  mean:'A small unit of {{mass}}. A paperclip has a mass of about one gram.',
  ex:'A teaspoon of sugar has a mass of about four grams.',
  ur:'گرام',
  formal:'A unit of mass. Symbol: g (written after a number, like 54 g). 1000 g = 1 kg, so 1 g = 0.001 kg.'});
PL.word({id:'cubic-centimetre',w:'cubic centimetre',say:'KYOO-bik SEN-tih-mee-tuh',room:'1.4',
  mean:'The space inside a little cube that is one centimetre long, wide and tall. We write it cm³.',
  ex:'One cubic centimetre of water has a mass of about one gram.',
  ur:'مکعب سینٹی میٹر',
  formal:'A unit of volume. Symbol: cm³. 1 cm³ = 1 mL. 1 000 000 cm³ = 1 m³.'});
PL.word({id:'float',w:'float',say:'FLOAT',room:'1.4',
  mean:'To stay up on a liquid instead of going down to the bottom. It can also stay up between two liquids.',
  ex:'A wooden spoon will float on water.',
  mix:['sink'],mixNote:'Float means stay up. Sink means go down.',
  mixQ:[{s:'A wooden block is less dense than water, so it will ___ .',a:'float',b:'sink',ans:'a',why:'Less dense than the liquid means it floats.'}],
  ur:'تیرنا',
  formal:'An object floats in a liquid if its density is less than the density of the liquid. A liquid floats on another liquid that it does not mix with if it is less dense.'});
PL.word({id:'sink',w:'sink',say:'SINK',room:'1.4',
  mean:'To go down through a liquid and rest at the bottom.',
  ex:'A stone will sink in a bowl of water.',
  mix:['float'],mixNote:'Sink goes down. Float stays up.',
  mixQ:[{s:'A stone is denser than water, so it will ___ .',a:'sink',b:'float',ans:'a',why:'Denser than the liquid means it sinks.'}],
  ur:'ڈوبنا',
  formal:'An object sinks in a liquid if its density is greater than the density of the liquid.'});
PL.word({id:'upthrust',w:'upthrust',say:'UP-thrust',room:'1.4',
  mean:'The push upwards that a liquid gives to anything in it. It holds up a floating boat.',
  ex:'The upthrust from the water holds up the floating boat.',
  root:'It is “up” plus “thrust”. A thrust is a push, so upthrust is an upward push.',
  formal:'The upward force from a liquid (or gas) on an object in it. It equals the weight of the liquid the object pushes aside. For a floating object, upthrust = weight.'});
PL.word({id:'displacement',w:'displacement',say:'dis-PLAYSS-ment',room:'1.4',
  mean:'Pushing water out of its place. A stone dropped in water pushes aside water the same size as itself.',
  ex:'The water level rose because of the displacement of water by the stone.',
  root:'To “displace” something is to push it out of its place.',
  formal:'The displacement method finds the volume of an irregular solid that sinks: volume of solid = new liquid level − old liquid level (V = V₂ − V₁), or the volume of liquid that overflows.'});
PL.word({id:'eureka-can',w:'eureka can',say:'yoo-REE-kuh can',room:'1.4',
  mean:'A can with a spout. Lower a stone into it and the water that spills out has the stone’s volume.',
  ex:'We lowered the stone into the eureka can and caught the spilled water in a cup.',
  root:'“Eureka” is Greek for “I have found it!” The old story says the thinker Archimedes shouted it in his bath.',
  formal:'A displacement (overflow) can. The volume of water that spills out equals the volume of the object. It is measured in a measuring cylinder.'});
PL.word({id:'cubic-metre',w:'cubic metre',say:'KYOO-bik MEE-tuh',room:'1.4',
  mean:'The space inside a giant cube that is one metre long, wide and tall. It could hold 1000 one-litre bottles of water.',
  ex:'The water tank on our roof holds about one cubic metre of water.',
  ur:'مکعب میٹر',
  formal:'A unit of volume. Symbol: m³. 1 m³ = 1 000 000 cm³. Water has a density of 1000 kg/m³.'});

/* ======================= 1.3 a: Moon Mangoes ======================= */
PL.disc({id:'moon-mangoes',room:'1.3',icon:'🥭',title:'Moon Mangoes',minutes:10,
  words:['matter','mass','gravity','weight','newton','balance'],
  cover:['1.3.1','1.3.2','1.3.4','1.3.5'],
  spark:'Two identical bags of mangoes sit on two kinds of scale. Pick a place: Earth, Moon, Mars or Jupiter. Slide to change the mangoes. Watch the spring scale, and watch the see-saw scale. What changes? What stays the same?',
  sim:function(api){
    var st=api.state,G=[10,1.6,3.7,25],NAMES=['🌍 Earth','🌙 Moon','🔴 Mars','🪐 Jupiter'],ON=['On Earth','On the Moon','On Mars','On Jupiter'];
    var SKY=[['#bfe0f5','#eaf4ff'],['#0b1530','#27386a'],['#f0b48a','#f8dcc0'],['#f3dba6','#e8b878']],GND=['#7fc26a','#8d9399','#b5532f','#d9a066'];
    var PX=385,PY=126,HL=96,SL=100,btns=[];
    st.place=0;st.g=10;st.m=4;st.b=0;st.tilt=0;st.tv=0;st.W=40;
    function setPlace(i){st.place=i;st.g=G[i];pickOn(btns,i);}
    NAMES.forEach(function(nm,i){btns.push(api.button(nm,function(){setPlace(i);},i===0?'on':''));});
    api.slider('🥭 Mangoes in each bag',1,10,4,1,function(v){st.m=v;},function(v){return v+' kg';});
    api.slider('🧱 Blocks on the see-saw',0,12,0,1,function(v){st.b=v;},function(v){return v+' kg of blocks';});
    api.onTick(function(dt){
      st.W=st.m*st.g;
      var target=0.34*Math.tanh((st.b-st.m)*0.7);
      st.tv+=(60*(target-st.tilt)-9*st.tv)*dt;st.tilt+=st.tv*dt;
      var s=ON[st.place]+' the '+st.m+' kg bag is pulled down with '+n1(st.W)+' N. ';
      s+=st.b===st.m?'The see-saw scale is level, so the blocks have the same mass as the bag.':(st.b<st.m?'The bag side is down. Add more blocks!':'The blocks side is down. Take some away!');
      api.caption(s);
    });
    function bag(x,y,r,m){
      ctx.fillStyle='#e0a95a';ctx.beginPath();ctx.ellipse(x,y+2,r,r*.92,0,0,7);ctx.fill();
      ctx.strokeStyle='#a9763a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y+2,r,r*.92,0,0,7);ctx.stroke();
      dot(x-r*.35,y-r*.9,r*.28,'#ffb64d');dot(x+r*.1,y-r*1.0,r*.3,'#ff8f3d');dot(x+r*.5,y-r*.85,r*.26,'#8fc85a');
      txt(m+' kg',x,y+8,18,'#17395c','center');
    }
    function pan(x,y){var top=y+SL;line2(x,y,x-32,top,'#17395c',2);line2(x,y,x+32,top,'#17395c',2);rr2(x-36,top,72,9,4);ctx.fillStyle='#4b5563';ctx.fill();}
    function scene(){
      var p=st.place,gr=ctx.createLinearGradient(0,0,0,340);
      gr.addColorStop(0,SKY[p][0]);gr.addColorStop(1,SKY[p][1]);ctx.fillStyle=gr;ctx.fillRect(0,0,520,340);
      if(p===1)STARS.forEach(function(s){dot(s[0],s[1],1.6,'#fff');});
      ctx.fillStyle=GND[p];ctx.fillRect(0,302,520,38);
      if(p===0){ctx.fillStyle='#6bae5b';ctx.fillRect(0,302,520,4);}
      if(p===1){circ(60,322,12,'#7d838a');circ(300,324,9,'#7d838a');circ(470,320,14,'#7d838a');}
      if(p===2){circ(250,322,9,'#8e3f22');circ(480,322,12,'#8e3f22');}
      if(p===3){ctx.fillStyle='#c27d3d';ctx.fillRect(0,314,520,6);ctx.fillStyle='#f0cf9e';ctx.fillRect(0,326,520,6);}
    }
    function dial(){
      var i,a,c,s,r1;
      line2(30,46,180,46,'#4b5563',8);line2(105,46,105,62,'#4b5563',4);
      circ(105,100,38,'#fffdf6','#17395c',3);
      for(i=0;i<=10;i++){a=(135+270*i/10)*Math.PI/180;c=Math.cos(a);s=Math.sin(a);r1=i%2?31:27;line2(105+c*34,100+s*34,105+c*r1,100+s*r1,'#17395c',2);}
      a=(135+270*clamp(st.W/250,0,1))*Math.PI/180;
      line2(105,100,105+Math.cos(a)*29,100+Math.sin(a)*29,'#e2574c',4);circ(105,100,5,'#17395c');
      line2(105,138,105,158,'#4b5563',4);
    }
    function seesaw(){
      var a=st.tilt,c=Math.cos(a),s=Math.sin(a),lx=PX-HL*c,ly=PY-HL*s,rx=PX+HL*c,ry=PY+HL*s,r=18+st.m*1.8,i;
      ctx.fillStyle='#8a5a2b';ctx.fillRect(PX-5,PY,10,176);rr2(PX-34,296,68,10,4);ctx.fill();
      pan(lx,ly);pan(rx,ry);
      line2(lx,ly,rx,ry,'#b9814a',8);circ(PX,PY,8,'#ffb64d','#17395c',2);
      bag(lx,ly+SL-3-r*.92,r,st.m);
      for(i=0;i<st.b;i++){ctx.fillStyle='#6f7a86';ctx.fillRect(rx-32+(i%5)*13,ry+SL-(Math.floor(i/5)+1)*13-1,12,12);}
    }
    api.onDraw(function(){
      var lvl=st.b===st.m,r=18+st.m*1.8;
      scene();
      panel(6,6,430,34);txt(NAMES[st.place]+': a pull of '+st.g+' N on each kg',14,30,19,'#17395c');
      dial();bag(105,160+r,r,st.m);
      seesaw();
      panel(6,250,156,50);txt('bag: '+st.m+' kg',14,273,20,'#17395c');txt('pull: '+n1(st.W)+' N',14,294,20,'#9a2a20');
      panel(282,46,206,34);txt(lvl?'✅ level: same mass!':(st.b<st.m?'bag side is down':'blocks side is down'),385,70,18,lvl?'#2f6a2c':'#17395c','center');
      panel(262,274,116,28);txt('bag '+st.m+' kg',372,295,18,'#17395c','right');
      panel(392,274,122,28);txt('blocks '+st.b+' kg',398,295,18,'#17395c','left');
    });
  },
  reveal:'The bag has the same amount of {{matter}} on every world. That amount is its {{mass}}, and we measure it in {{kilogram|kilograms}}. The see-saw scale is a {{balance}}. It stays level because it compares masses.\n\nThe spring scale feels something else. {{gravity}} pulls the bag down, and the Moon pulls less than Earth. That pull is the bag’s {{weight}}.\n\nWe measure weight in {{newton|newtons}}, written N. On Earth, gravity pulls each kilogram with a force of about 10 N. On the Moon it pulls with only 1.6 N.\n\nSo mass stays the same everywhere, but weight changes from world to world!',
  story:{title:'The Mango Weigh-In',text:'Khala Zara’s cousin in the next city wanted a bag of mangoes, and the parcel office wanted to know how heavy it was.\n\n“Easy,” said Khala Zara. She hung the bag on her rooftop spring scale. The needle swung to 40 {{newton|newtons}}. “That is its {{weight}}: the pull of {{gravity}} on it.”\n\n“Forty what?” asked Sami.\n\n“Newtons! Named after a clever man who thought hard about apples.”\n\nNoor looked up from her book. “On the Moon the same bag would weigh only 6.4 newtons. Maybe we should post it from there.”\n\n“The parcel office does not take its sums from the Moon,” said Khala Zara. “It cares about {{mass}}. Mass is how much mango there is, and that never changes.”\n\nTo prove it, she built a {{balance}} from a plank and a brick. The mangoes went on one side. Biscuit the cat, who had been planning to eat the mangoes, hopped onto the other side.\n\nThe plank sat perfectly level.\n\n“Four kilograms of mangoes and four kilograms of cat,” said Khala Zara. “Biscuit, you are exactly as heavy as your lunch.”\n\nBiscuit looked deeply insulted and sulked behind the water tank for the rest of the day.'},
  inside:{title:'Two scales, two answers',text:'A spring scale measures <b>weight</b>. The bag stretches a spring, and the needle shows the pull of gravity in newtons. Every planet has a {{gravitational-field}} around it. Weight is the effect of that field on a mass.\n\nOn Earth the pull is about 10 N for every kilogram. The exact number is 9.8, but we round it to 10 for easy sums. So a 4 kg bag has a weight of 4 × 10 = <b>40 N</b>. On the Moon the pull is 1.6 N for every kilogram: 4 × 1.6 = <b>6.4 N</b>.\n\nA balance works differently. It compares two weights. Gravity pulls on both sides by the same amount for each kilogram, so equal weights mean equal masses. That is why the balance stays level on the Moon too.\n\nMass is a measure of the quantity of matter in an object at rest relative to the observer. It is the same everywhere.\n\n<b>What if</b> you could stand on Jupiter? (Pretend: it has no solid ground.) Gravity pulls with 25 N on each kilogram, so you would feel 2.5 times heavier!'},
  challenge:{text:'Make the <b>spring scale</b> read exactly <b>16 N</b>, and make the <b>see-saw scale</b> perfectly level at the same time.',
    hint:'Try the Moon. Each kilogram is pulled by 1.6 N there. How many kilograms make 16 N? Then add the same number of blocks.',
    check:function(api){var s=api.state;return Math.abs(s.m*s.g-16)<0.01&&s.b===s.m;}},
  checks:[
    {q:'A bag of rice has a mass of 2 kg on Earth. What is its mass on the Moon?',opts:['About 0.3 kg','About 2 kg','Zero'],a:1,why:'Mass is how much matter is in the bag. It does not change when you move it.'},
    {q:'You carry the same bag from Earth to the Moon. What happens to its weight?',opts:['It stays the same','It gets bigger','It gets smaller'],a:2,why:'The Moon pulls less than Earth, so the weight is smaller.'},
    {q:'A see-saw balance is level on Earth, with a bag on one side and blocks on the other. You carry it all to the Moon. What happens?',opts:['It stays level','The bag side goes down','The blocks side goes down'],a:0,why:'Gravity is weaker on both sides by the same amount, so equal masses still balance.'}
  ],
  home:'Balance a ruler across a pencil that is taped to a table, with the middle of the ruler on the pencil. Put 3 coins on one end. How many identical coins on the other end make it level? Then ask: would it still be level on the Moon?',
  dinner:'If you visited the Moon for a day, what would feel different: your mass, your weight, or both? How would you walk and jump?'});

/* ======================= 1.3 b: Gravity Race ======================= */
PL.disc({id:'gravity-race',room:'1.3',icon:'🍎',title:'Gravity Race',minutes:10,
  words:['gravitational-field','gravitational-field-strength','newton-per-kilogram','free-fall'],
  cover:['1.3.3','1.3.5'],
  spark:'A heavy ball and a light feather are about to be dropped from the same height. Pick a place: Earth with air, Earth with the air pumped out, or the Moon. Press <b>Drop!</b> Which lands first? Can you make them land together?',
  sim:function(api){
    var st=api.state,btns=[];
    var MD=[{n:'Earth + air',g:10,air:true},{n:'Earth, no air',g:10,air:false},{n:'The Moon',g:1.6,air:false}];
    st.mode=0;st.m=5;st.mb=5;
    function reset(){st.run=false;st.t=0;st.sB=0;st.vB=0;st.sF=0;st.vF=0;st.tB=-1;st.tF=-1;st.done=false;}
    reset();
    [['🌍 Earth with air',0],['🫧 Air pumped out',1],['🌙 The Moon',2]].forEach(function(o){
      btns.push(api.button(o[0],function(){st.mode=o[1];pickOn(btns,o[1]);reset();api.caption('');},o[1]===0?'on':''));
    });
    api.slider('🔴 Ball’s mass',1,10,5,1,function(v){st.m=v;},function(v){return v+' kg';});
    api.button('⬇️ Drop!',function(){reset();st.mb=st.m;st.run=true;api.caption('');},'go');
    api.button('↺ Again',function(){reset();api.caption('');});
    api.slowBtn();
    api.onReset(function(){reset();});
    function msg(){
      if(Math.abs(st.tB-st.tF)<0.1)return 'They landed together after '+n1(st.tB)+' s! Heavy or light, they speed up in the same way.';
      return 'The ball landed after '+n1(st.tB)+' s. The feather took '+n1(st.tF)+' s, because the air pushes against it.';
    }
    api.onTick(function(dt){
      if(!st.run)return;
      var M=MD[st.mode],g=M.g;
      st.t+=dt;
      if(st.tB<0){
        st.vB+=(g-(M.air?0.009/st.mb*st.vB*st.vB:0))*dt;st.sB+=st.vB*dt;
        if(st.sB>=20){st.sB=20;st.tB=st.t;}
      }
      if(st.tF<0){
        st.vF+=(g-(M.air?g/16*st.vF*st.vF:0))*dt;st.sF+=st.vF*dt;
        if(st.sF>=20){st.sF=20;st.tF=st.t;}
      }
      if(st.tB>=0&&st.tF>=0){st.run=false;st.done=true;api.caption(msg());}
      else if(st.tB>=0)api.caption('The ball has landed after '+n1(st.tB)+' s. Wait for the feather!');
    });
    function feather(x,y,rot){
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      ctx.fillStyle='#8cc8ee';ctx.beginPath();ctx.ellipse(0,0,7,18,0,0,7);ctx.fill();
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(0,21);ctx.stroke();
      ctx.restore();
    }
    function nF(v){return String(parseFloat(v.toFixed(3)));}
    api.onDraw(function(){
      var M=MD[st.mode],mode=st.mode,i,y,bm=(st.run||st.done)?st.mb:st.m;
      var gr=ctx.createLinearGradient(0,0,0,340);
      if(mode===2){gr.addColorStop(0,'#0b1530');gr.addColorStop(1,'#27386a');}
      else if(mode===1){gr.addColorStop(0,'#d9e6f7');gr.addColorStop(1,'#f1e9fb');}
      else{gr.addColorStop(0,'#bfe0f5');gr.addColorStop(1,'#eaf4ff');}
      ctx.fillStyle=gr;ctx.fillRect(0,0,520,340);
      if(mode===2)STARS.forEach(function(s){dot(s[0],s[1],1.6,'#fff');});
      ctx.fillStyle=mode===2?'#8d9399':'#7fc26a';ctx.fillRect(0,308,520,32);
      if(mode===2){circ(230,326,9,'#7d838a');circ(500,324,7,'#7d838a');}
      if(mode===1){
        rr2(280,8,210,300,16);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fill();ctx.strokeStyle='#8fb7d6';ctx.lineWidth=4;ctx.stroke();
        txt('air pumped out',385,331,18,'#17395c','center');
      }
      /* ruler */
      for(i=0;i<=4;i++){y=34+i*5*13;line2(222,y,234,y,'#17395c',2);if(i>0)txt(i*5+' m',238,y+6,18,'#17395c','left');}
      line2(228,34,228,294,'#17395c',2);
      ctx.fillStyle='#8a5a2b';rr2(290,12,150,9,3);ctx.fill();
      /* ball and feather */
      var by=34+st.sB*13,fy=34+st.sF*13,sw=(M.air&&st.run&&st.tF<0)?Math.sin(st.t*3.5):0;
      circ(310,by,14,'#e2574c','#9a2a20',3);dot(305,by-5,4,'rgba(255,255,255,.6)');
      feather(420+sw*10,fy,sw*.4);
      if(st.tB>=0)txt('✔ '+st.tB.toFixed(1)+' s',334,by+6,18,'#9a2a20','left');
      else if(st.run)txt(n1(st.vB)+' m/s',334,by+6,18,'#9a2a20','left');
      if(st.tF>=0)txt('✔ '+st.tF.toFixed(1)+' s',438,fy+6,18,'#245f9a','left');
      else if(st.run)txt(n1(st.vF)+' m/s',438,fy+6,18,'#245f9a','left');
      /* numbers panel */
      panel(6,8,200,196);
      txt(M.n,14,32,20,'#17395c');
      txt('pull: '+M.g+' N per kg',14,56,18,'#46647f');
      txt('🔴 ball: '+bm+' kg',14,88,18,'#9a2a20');
      txt('pulled down by '+n1(bm*M.g)+' N',14,110,18,'#17395c');
      txt('feather: 0.01 kg',14,142,18,'#245f9a');
      txt('pulled down by '+nF(0.01*M.g)+' N',14,164,18,'#17395c');
      txt('⏱ '+st.t.toFixed(1)+' s',14,194,20,'#17395c');
    });
  },
  reveal:'With no air, the heavy ball and the feather landed <b>together</b>! Only the air slowed the feather down.\n\nEvery planet and moon has a {{gravitational-field}}: the space around it where it pulls on things. How hard does it pull on each kilogram? That is the {{gravitational-field-strength|gravitational field strength}}, called g. On Earth it is about 10 {{newton-per-kilogram|newtons per kilogram}}. On the Moon it is only 1.6.\n\nA ball with only gravity pulling it is in {{free-fall}}. On Earth its speed grows by about 10 metres per second, every second. That is the {{acceleration}} of free fall, and it is the same number as g!',
  story:{title:'The Whoosh-o-Matic',text:'“Heavy things fall faster,” said Sami, with his mouth full of samosa. “Everybody knows that.”\n\n“Everybody is wrong,” said Noor, who had read it in a library book, which is the best sort of knowing.\n\nKhala Zara cackled and fetched her latest invention: the Whoosh-o-Matic. It was a long glass tube with a coin and a feather inside. An old bicycle pump, fitted backwards, was stuck on one end to suck the air out.\n\nFirst she turned the tube over. The coin dropped like a stone. The feather drifted down like a lazy leaf.\n\n“See?” said Sami. “Heavy wins.”\n\n“That is only the air,” said Khala Zara. She pumped and pumped until her chai went cold and almost all the air was gone. Then she flipped the tube again.\n\nThe coin and the feather fell side by side and landed together with a tiny click.\n\n“But the coin has more {{weight|weight}}!” cried Sami.\n\n“Yes,” said Khala Zara. “Gravity pulls it harder. But it also has more mass to get moving. Every kilogram feels the same pull: about 10 {{newton-per-kilogram|newtons per kilogram}}. That is the {{gravitational-field-strength|gravitational field strength}} of Earth. So both of them speed up together. We call it {{free-fall}}.”\n\nBiscuit, who believed that every object on a table was an experiment waiting to happen, patted the tube off the shelf.\n\n“Everything falls together,” sighed Khala Zara, “including my tube.” It landed on a cushion, which was lucky.'},
  inside:{title:'Why heavy things do not win',text:'A 5 kg ball has a weight of 5 × 10 = 50 N. A 1 kg ball weighs 10 N. The heavy ball has 5 times the pull. But it also has 5 times the mass to get moving.\n\nPull for each kilogram: 50 N ÷ 5 kg = 10 N/kg. And 10 N ÷ 1 kg = 10 N/kg. The same answer! This is the equation <b>g = W ÷ m</b>, or <b>W = m × g</b>.\n\nThe number 10 N/kg is the same as 10 m/s². Each second, a falling ball gains 10 m/s of speed. After 2 seconds it moves at 20 m/s. On Earth g is really 9.8, as in The Big Drop. We round it to 10 for easy sums.\n\nOn the Moon, g = 1.6 N/kg. The ball gains only 1.6 m/s each second, so a 20 m fall takes 5 seconds, not 2. In 1971 an astronaut dropped a hammer and a feather on the Moon. They landed together!\n\n<b>What if</b> a planet had g = 20 N/kg? Every weight would be double what it is on Earth.'},
  challenge:{text:'Make a ball of <b>5 kg or more</b> and the feather land <b>together</b>. Press Drop! to check.',
    hint:'The feather is only held back when there is air. Which two places have no air?',
    check:function(api){var s=api.state;return s.done&&Math.abs(s.tB-s.tF)<0.1&&s.mb>=5;}},
  checks:[
    {q:'On Earth, a 2 kg ball has a weight of 20 N. What is the gravitational field strength?',opts:['40 N/kg','2 N/kg','10 N/kg'],a:2,why:'g = W ÷ m = 20 N ÷ 2 kg = 10 N/kg.'},
    {q:'There is no air. A heavy hammer and a light feather are dropped from the same height. What happens?',opts:['The hammer lands first','They land together','The feather lands first'],a:1,why:'With no air, every mass speeds up at the same rate.'},
    {q:'On the Moon, g is 1.6 N/kg. A rock with a mass of 10 kg sits there. What is its weight?',opts:['16 N','100 N','6.25 N'],a:0,why:'W = m × g = 10 kg × 1.6 N/kg = 16 N.'}
  ],
  home:'Hold a flat sheet of paper and a small book at the same height, over a soft rug and well away from your toes. Drop both. The book lands first. Now lay the paper flat on top of the book and drop them together. What happens, and why?',
  dinner:'If you could drop two things on the Moon, what would you choose? What do you predict will happen? Why does a feather float down so slowly on Earth?'});

/* ======================= 1.4 a: Heavy for Its Size ======================= */
PL.disc({id:'heavy-for-size',room:'1.4',icon:'🧱',title:'Heavy for Its Size',minutes:10,
  words:['density','volume','gram','cubic-centimetre'],
  cover:['1.4.1'],
  spark:'Build a block out of little cubes. Slide to make it longer, deeper or taller. Choose what it is made of. How heavy is each little cube? Does that change when the block gets bigger?',
  sim:function(api){
    var st=api.state,btns=[];
    var RHO=[.6,.9,2.7,7.8,19.3],NM=['wood','ice','stone','iron','gold'],COL=['#c9955c','#bfe6ff','#9aa3ab','#6f7a86','#ffcc33'];
    st.mat=2;st.L=3;st.D=2;st.H=2;st.V=12;st.mass=32.4;
    NM.forEach(function(nm,i){btns.push(api.button(dye(COL[i],nm),function(){st.mat=i;pickOn(btns,i);},i===2?'on':''));});
    api.slider('↔️ Length',1,6,3,1,function(v){st.L=v;},function(v){return v+' little cubes';});
    api.slider('↗️ Depth',1,6,2,1,function(v){st.D=v;},function(v){return v+' little cubes';});
    api.slider('↕️ Height',1,6,2,1,function(v){st.H=v;},function(v){return v+' little cubes';});
    api.onTick(function(){
      st.V=st.L*st.D*st.H;st.mass=RHO[st.mat]*st.V;
      api.caption('A block of '+NM[st.mat]+' with '+st.V+' little cubes has a mass of '+n1(st.mass)+' g. Each little cube has a mass of '+fd(RHO[st.mat])+' g, whatever the size.');
    });
    function block(x0,y0,L,D,H,u,col){
      var ox=9,oy=-9,fy=y0-H*u,i,j,k;
      ctx.fillStyle=col;ctx.fillRect(x0,fy,L*u,H*u);
      ctx.fillStyle=shade2(col,28);ctx.beginPath();ctx.moveTo(x0,fy);ctx.lineTo(x0+L*u,fy);ctx.lineTo(x0+L*u+D*ox,fy+D*oy);ctx.lineTo(x0+D*ox,fy+D*oy);ctx.closePath();ctx.fill();
      ctx.fillStyle=shade2(col,-34);ctx.beginPath();ctx.moveTo(x0+L*u,y0);ctx.lineTo(x0+L*u+D*ox,y0+D*oy);ctx.lineTo(x0+L*u+D*ox,fy+D*oy);ctx.lineTo(x0+L*u,fy);ctx.closePath();ctx.fill();
      ctx.strokeStyle=shade2(col,-70);ctx.lineWidth=1;ctx.beginPath();
      for(i=0;i<=L;i++){ctx.moveTo(x0+i*u,fy);ctx.lineTo(x0+i*u,y0);ctx.moveTo(x0+i*u,fy);ctx.lineTo(x0+i*u+D*ox,fy+D*oy);}
      for(j=0;j<=H;j++){ctx.moveTo(x0,y0-j*u);ctx.lineTo(x0+L*u,y0-j*u);ctx.moveTo(x0+L*u,y0-j*u);ctx.lineTo(x0+L*u+D*ox,y0-j*u+D*oy);}
      for(k=0;k<=D;k++){ctx.moveTo(x0+k*ox,fy+k*oy);ctx.lineTo(x0+L*u+k*ox,fy+k*oy);ctx.moveTo(x0+L*u+k*ox,y0+k*oy);ctx.lineTo(x0+L*u+k*ox,fy+k*oy);}
      ctx.stroke();
    }
    api.onDraw(function(){
      var i,y,m=st.mat,tcol=shade2(COL[m],-90);
      skyBg();
      ctx.fillStyle='#d9c3a0';ctx.fillRect(0,304,226,36);
      ctx.fillStyle='#cdd3d8';rr2(8,292,st.L*22+st.D*9+28,12,4);ctx.fill();
      block(22,292,st.L,st.D,st.H,22,COL[m]);
      panel(232,10,280,152);
      txt('size: '+st.L+' × '+st.D+' × '+st.H,246,40,20,'#17395c');
      txt('little cubes: '+st.V,246,68,20,'#17395c');
      txt('scale reads: '+n1(st.mass)+' g',246,106,24,'#17395c');
      txt('each little cube: '+fd(RHO[m])+' g',246,142,20,tcol);
      txt('mass of one little cube (g):',236,190,18,'#46647f');
      for(i=0;i<5;i++){
        y=216+i*24;
        if(i===m){rr2(234,y-19,278,25,6);ctx.fillStyle='rgba(255,182,77,.3)';ctx.fill();ctx.strokeStyle='#e2574c';ctx.lineWidth=2;ctx.stroke();}
        txt(NM[i],242,y,18,'#17395c');
        ctx.fillStyle=COL[i];ctx.fillRect(294,y-13,Math.max(3,RHO[i]*8),14);
        txt(RHO[i].toFixed(1),294+RHO[i]*8+6,y,18,'#17395c');
      }
    });
  },
  reveal:'You counted little cubes and weighed the block. The space a block takes up is its {{volume}}. We count volume in {{cubic-centimetre|cubic centimetres}}: one little cube is 1 cubic centimetre, or 1 cm³. The number on the scale is the block’s mass, in {{gram|grams}}.\n\nHow much mass is packed into each cubic centimetre? That is {{density}}. For stone it is 2.7 grams in every cubic centimetre, so we write 2.7 g/cm³. Make the block bigger and the mass grows, but the density stays the same!\n\nDensity = mass ÷ volume. Gold has a huge density, so a tiny lump feels very heavy.',
  story:{title:'The Three Red Cubes',text:'Khala Zara had painted three solid cubes bright red. Each one was exactly 5 centimetres wide, long and tall. They looked like triplets.\n\n“One is wood, one is stone and one is iron,” she said. “Mr Gurgle sat on them all, and now I cannot remember which is which.”\n\n“Easy,” said Noor, who had once read about a famous detective. She lifted the first cube. It felt light and friendly. The second was heavier. The third made her arms drop like two wet noodles.\n\n“All three take up the same space,” said Sami. “The same {{volume}}: 125 {{cubic-centimetre|cubic centimetres}}. But they are not equally heavy.”\n\n“Right,” said Khala Zara. “Heavy for its size means high {{density}}.” She weighed them on her scale: 75 {{gram|grams}}, 337.5 grams and 975 grams.\n\nNoor did the sums. 975 ÷ 125 = 7.8. “Iron!” she cried.\n\nBiscuit curled up on the wooden cube and went to sleep. Mr Gurgle tried the iron cube and found it far too hard and far too cold. He moved over to sit on Biscuit, who did not approve.'},
  inside:{title:'A worked example',text:'Take a stone block 4 cm long, 3 cm wide and 2 cm tall.\n\n<b>Volume</b> = 4 × 3 × 2 = 24 cm³. The scale says the mass is 64.8 g.\n\n<b>Density = mass ÷ volume</b> = 64.8 g ÷ 24 cm³ = <b>2.7 g/cm³</b>. In symbols: <b>ρ = m ÷ V</b>. (ρ is the Greek letter “rho”.)\n\nNow imagine cutting the block in half. The mass is 32.4 g and the volume is 12 cm³. Density = 32.4 ÷ 12 = 2.7 g/cm³. The same! Density belongs to the <i>material</i>, not to the size.\n\nYou can turn the sum around: <b>m = ρ × V</b> and <b>V = m ÷ ρ</b>.\n\nScientists also use kilograms and cubic metres. The idea is the same: 1 g/cm³ = 1000 kg/m³. Water is 1 g/cm³, or 1000 kg/m³.\n\n<b>What if</b> the block were gold? Gold has a density of 19.3 g/cm³: about 7 times more than stone!'},
  challenge:{text:'Choose <b>stone</b>. Build a block with a mass of exactly <b>54 g</b>.',
    hint:'Each little cube of stone has a mass of 2.7 g. How many little cubes make 54 g? Then pick a length, depth and height that multiply to that number.',
    check:function(api){var s=api.state;return s.mat===2&&Math.abs(s.L*s.D*s.H*2.7-54)<0.05;}},
  checks:[
    {q:'A block of 10 cm³ has a mass of 50 g. What is its density?',opts:['5 g/cm³','500 g/cm³','0.2 g/cm³'],a:0,why:'Density = mass ÷ volume = 50 g ÷ 10 cm³ = 5 g/cm³.'},
    {q:'You cut a block of stone in half. What happens to the density of each half?',opts:['It halves','It stays the same','It doubles'],a:1,why:'Half the mass and half the volume give the same density. Density belongs to the material.'},
    {q:'A big balloon and a small marble: which has the greater density?',opts:['The big balloon','The small marble','They are the same'],a:1,why:'The marble packs much more mass into each cubic centimetre.'}
  ],
  home:'Fill three identical small cups or yoghurt pots right to the top: one with flour, one with rice and one with salt. Ask a grown-up to weigh each one on a kitchen scale. Same space, different mass. Which packs the most mass into the cup?',
  dinner:'Why does a small bag of coins feel so much heavier than a big bag of popcorn?'});

/* ======================= 1.4 b: The Layer Jar ======================= */
PL.disc({id:'layer-jar',room:'1.4',icon:'🧪',title:'The Layer Jar',minutes:10,
  words:['float','sink','upthrust'],
  cover:['1.4.3','1.4.4'],
  spark:'Pour oil, water and honey into the jar. Then drop things in. Where does each thing end up? Can something stop in the middle? Can you make a thing hover between two liquids?',
  sim:function(api){
    var st=api.state,JX=40,JW=170,JB=300,LH=72,S=32,lbtn=[];
    var LQ=[{n:'oil',d:.9,c:'#f2d252'},{n:'water',d:1,c:'#6fbfe8'},{n:'honey',d:1.4,c:'#d98a1c'}];
    var TH=[{n:'cork',d:.2,c:'#d2a679'},{n:'wood',d:.6,c:'#b07a45'},{n:'cap',d:.95,c:'#e2574c'},{n:'grape',d:1.1,c:'#8e4fb3'},{n:'stone',d:2.7,c:'#8a949e'},{n:'iron',d:7.8,c:'#4a5560'}];
    st.on=[false,true,false];st.ly=[0,JB-LH,0];st.pour=[0,0,0];st.obj=[null,null,null,null];st.cnt=0;st.mid=false;st.last=null;st.LS=[1];
    function toggle(i){
      st.on[i]=!st.on[i];
      if(st.on[i]){st.ly[i]=40;st.pour[i]=1;}else st.pour[i]=0;
      var b=lbtn[i];if(b&&b.classList)b.classList.toggle('on',st.on[i]);
    }
    LQ.forEach(function(q,i){lbtn.push(api.button(dye(q.c,q.n),function(){toggle(i);},i===1?'on':''));});
    TH.forEach(function(t,i){api.button(dye(t.c,t.n),function(){drop(i);});});
    api.button('🧹 Clear things',function(){st.obj=[null,null,null,null];st.last=null;});
    function drop(k){var sl=st.cnt%4;st.cnt++;st.obj[sl]={k:k,x:JX+JW/4*(sl+.5),y:40,vy:0,calm:0,done:false};}
    /* what is at height y? [density, stickiness, how much liquid]. Edges are 1 px soft so objects settle smoothly */
    var VIS=[3,3,10];
    function samp(y){
      var sd=0,sv=0,sw=0,i,w;
      for(i=0;i<3;i++){if(!st.on[i])continue;w=clamp(y-st.ly[i]+.5,0,1)*clamp(st.ly[i]+LH-y+.5,0,1);sd+=LQ[i].d*w;sv+=VIS[i]*w;sw+=w;}
      if(sw>1){sd/=sw;sv/=sw;sw=1;}
      return [sd,sv,sw];
    }
    function describe(o){
      var T=TH[o.k],d=T.d,LS=st.LS,i=0;
      if(!LS.length)return 'There is no liquid, so the '+T.n+' just falls to the bottom.';
      if(d<LQ[LS[0]].d)return 'The '+T.n+' ('+fd(d)+') is less dense than the '+LQ[LS[0]].n+' ('+fd(LQ[LS[0]].d)+'), so it floats on top.';
      while(i<LS.length&&d>=LQ[LS[i]].d)i++;
      if(i>=LS.length)return 'The '+T.n+' ('+fd(d)+') is denser than every liquid here, so it sinks to the bottom.';
      return 'The '+T.n+' ('+fd(d)+') is denser than the '+LQ[LS[i-1]].n+' ('+fd(LQ[LS[i-1]].d)+') but less dense than the '+LQ[LS[i]].n+' ('+fd(LQ[LS[i]].d)+'), so it floats between them.';
    }
    api.onTick(function(dt){
      var present=[];
      LQ.forEach(function(q,i){if(st.on[i])present.push(i);});
      present.forEach(function(i){
        var rank=0,tgt;
        present.forEach(function(j){if(LQ[j].d>LQ[i].d)rank++;});
        tgt=JB-(rank+1)*LH;
        st.ly[i]+=clamp(tgt-st.ly[i],-320*dt,320*dt);
        if(st.pour[i]&&Math.abs(tgt-st.ly[i])<2)st.pour[i]=0;
      });
      present.sort(function(a,b){return LQ[a].d-LQ[b].d;});
      st.LS=present;
      st.obj.forEach(function(o){
        if(!o)return;
        var T=TH[o.k],sum=0,wet=0,vis=0,s,y,q,rho,f,floor=JB-S/2;
        for(s=0;s<24;s++){y=o.y-S/2+S*(s+.5)/24;q=samp(y);sum+=q[0];vis+=q[1];wet+=q[2];}
        rho=sum/24;f=wet/24;
        /* gravity pulls it down, the liquid pushes up (upthrust), and the liquid slows it down */
        o.vy+=((500+820*f)*(1-rho/T.d)-(0.3+vis/24+16*f*(1-f)+0.02*f*Math.abs(o.vy))*o.vy)*dt;o.y+=o.vy*dt;
        if(o.y>floor){o.y=floor;if(o.vy>0)o.vy=0;}
        if(Math.abs(o.vy)<3)o.calm+=dt;else{o.calm=0;o.done=false;}
        if(o.calm>0.7&&!o.done){
          o.done=true;st.last=o;
          if(present.length>1&&T.d>=LQ[present[0]].d&&T.d<LQ[present[present.length-1]].d)st.mid=true;
        }
      });
      api.caption(st.last?describe(st.last):'Tap a liquid to pour it in, or tap it again to take it out. Then drop things in!');
    });
    api.onDraw(function(){
      var i,o,T;
      skyBg();
      ctx.fillStyle='#c9a77a';ctx.fillRect(0,308,520,32);
      /* pour streams */
      [0,1,2].forEach(function(j){if(st.on[j]&&st.pour[j])line2(JX+JW/2,8,JX+JW/2,st.ly[j]+10,LQ[j].c,6);});
      ctx.save();rr2(JX,76,JW,JB-76,10);ctx.clip();
      ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(JX,76,JW,JB-76);
      [2,1,0].forEach(function(j){if(st.on[j]){ctx.fillStyle=LQ[j].c;ctx.fillRect(JX,st.ly[j],JW,LH+1);}});
      [0,1,2].forEach(function(j){if(st.on[j])line2(JX,st.ly[j],JX+JW,st.ly[j],'rgba(255,255,255,.7)',2);});
      ctx.restore();
      st.obj.forEach(function(ob){
        if(!ob)return;var t=TH[ob.k];
        rr2(ob.x-S/2,ob.y-S/2,S,S,6);ctx.fillStyle=t.c;ctx.fill();ctx.strokeStyle=shade2(t.c,-60);ctx.lineWidth=2;ctx.stroke();
        dot(ob.x-8,ob.y-8,3,'rgba(255,255,255,.5)');
      });
      /* a see-through wash of liquid over the parts of things that are under the surface */
      ctx.save();rr2(JX,76,JW,JB-76,10);ctx.clip();
      ctx.globalAlpha=.3;
      [2,1,0].forEach(function(j){if(st.on[j]){ctx.fillStyle=LQ[j].c;ctx.fillRect(JX,st.ly[j],JW,LH);}});
      ctx.globalAlpha=1;
      ctx.restore();
      rr2(JX-6,70,JW+12,238,16);ctx.strokeStyle='rgba(110,150,185,.95)';ctx.lineWidth=5;ctx.stroke();
      line2(JX+14,92,JX+14,282,'rgba(255,255,255,.6)',4);
      /* legend */
      panel(228,8,284,324);
      txt('Liquids (g per cm³)',238,34,18,'#46647f');
      LQ.forEach(function(q,k){
        var y=60+k*24,on=st.on[k];
        ctx.fillStyle=q.c;ctx.fillRect(240,y-14,16,16);
        txt(q.n,264,y,18,on?'#17395c':'#9ab0c4');txt(fd(q.d),500,y,18,on?'#17395c':'#9ab0c4','right');
      });
      txt('Things (g per cm³)',238,150,18,'#46647f');
      TH.forEach(function(t,k){
        var y=176+k*24;
        ctx.fillStyle=t.c;ctx.fillRect(240,y-14,16,16);
        txt(t.n,264,y,18,'#17395c');txt(fd(t.d),500,y,18,'#17395c','right');
      });
    });
  },
  reveal:'Each thing found its own place! Some stayed on top. Some sank to the bottom. Some stopped in the middle.\n\nTo {{float}} means to stay up on a liquid. To {{sink}} means to go down. The secret is {{density}}. A thing floats if its density is less than the liquid’s. It sinks if its density is greater.\n\nLiquids follow the same rule. Oil is less dense than water, so oil floats on water. Honey is denser than water, so it sinks below it. This works for liquids that do not mix.\n\nThe liquid pushes up on everything in it. That push is {{upthrust}}. It holds up a floating thing.',
  story:{title:'The Three-Storey Jar',text:'Khala Zara held up a tall glass jar and a bottle of honey.\n\n“Welcome,” she said grandly, “to the Three-Storey Jar. Honey on the ground floor. Water on the middle floor. Oil on the roof.”\n\nShe poured slowly, one liquid at a time. The honey sat at the bottom. The water settled on top of it. The oil {{float|floated}} over the water like a golden hat.\n\n“They are not mixing,” said Sami, “and they stay in order. Why?”\n\n“{{density|Density}},” said Khala Zara. “Honey is the densest, so it stays at the bottom. Oil is the least dense, so it floats on top.”\n\nNoor dropped in a grape. It {{sink|sank}} through the oil and the water, then stopped on top of the honey.\n\n“A fizzy lifting drink would be handy,” said Noor, thinking of Charlie and the Chocolate Factory. Khala Zara smiled and dropped a raisin into a glass of fizzy lemonade instead. Tiny bubbles clung to it and lifted it up, up, up. At the top the bubbles popped, and the raisin sank again.\n\n“The bubbles make the raisin less dense overall,” she said. “Then the {{upthrust}} from the lemonade can lift it.”\n\nMr Gurgle watched the dancing raisin for an hour. Then he asked, very grumpily, for a raisin of his own.'},
  inside:{title:'Comparing densities',text:'The rule is simple: compare the thing’s density with the liquid’s density. If it is less dense than the liquid, it <b>floats</b>. If it is more dense than the liquid, it <b>sinks</b>.\n\nWater has a density of 1.0 g/cm³. Wood (0.6) floats on water. Stone (2.7) sinks.\n\nLiquids that do not mix follow the same rule. Oil (0.9) is less dense than water (1.0), so oil floats on water. Honey (1.4) is denser than water, so it sinks under it.\n\nA thing can stop in the middle. The plastic cap (0.95) is denser than oil but less dense than water, so it rests between them.\n\nWhy does it work? A liquid pushes up on anything in it. A floating object sinks until the liquid it pushes aside weighs as much as the object. A wooden block with a density of 0.6 sinks 60% of the way down in water.\n\nHoney and water do slowly mix if stirred, so pour gently.\n\nA steel ship floats because the ship and all the air inside it are, on average, less dense than water.'},
  challenge:{text:'Make something <b>float in the middle</b> of the jar, with one liquid above it and a different liquid below it.',
    hint:'Pour two or three liquids. Then drop something that is denser than the top liquid but less dense than the liquid underneath.',
    check:function(api){return api.state.mid===true;}},
  checks:[
    {q:'Wood has a density of 0.6 g/cm³. Water has a density of 1.0 g/cm³. What will the wood do in water?',opts:['Float','Sink','Hover in the middle'],a:0,why:'Less dense than the water means it floats.'},
    {q:'Oil has a density of 0.9 g/cm³ and honey has a density of 1.4 g/cm³. They do not mix. Which one is on top?',opts:['Honey','Oil','They mix together'],a:1,why:'The less dense liquid floats on the denser one.'},
    {q:'A grape (1.1 g/cm³) goes into a jar with oil (0.9), water (1.0) and honey (1.4). Where does it stop?',opts:['On top of the oil','At the very bottom','Between the water and the honey'],a:2,why:'It is denser than water but less dense than honey, so it floats on the honey.'}
  ],
  home:'Half-fill a clear glass with water, then slowly pour a little cooking oil on top (ask a grown-up to help). Drop in a grape, a coin and a small piece of cork or dry wood. Where does each thing stop?',
  dinner:'Why do you think it is easier to float in the sea than in a swimming pool?'});

/* ======================= 1.4 c: Density Detective ======================= */
PL.disc({id:'density-detective',room:'1.4',icon:'🕵️',title:'Density Detective',minutes:10,
  words:['displacement','eureka-can','cubic-metre'],
  cover:['1.4.2'],
  spark:'Some mystery things have lost their labels! Can you work out what each is made of? Weigh it. Measure the space it takes up. Try all three tools: a measuring jar, a ruler and a jug of water. Then press <b>Do the sums</b>.',
  sim:function(api){
    var st=api.state,mb=[],CX=46,CW=52,CB=290,PXC=1.05;
    var DATA=[
      [{n:'oil',d:.9},{n:'water',d:1},{n:'honey',d:1.4}],
      [{n:'wood',d:.6,l:5,w:4,h:1},{n:'iron',d:7.8,l:5,w:2,h:2},{n:'gold',d:19.3,l:2,w:2,h:2.5}],
      [{n:'stone',d:2.7,V:20},{n:'iron',d:7.8,V:12},{n:'copper',d:8.9,V:10}]
    ];
    var TAB=[['wood',.6],['oil',.9],['water',1],['honey',1.4],['stone',2.7],['iron',7.8],['copper',8.9],['gold',19.3]];
    var LUMP=[1,.88,.97,.84,1,.9,.95,.86,1,.92];
    st.mode=0;st.k=[0,0,0];st.pour=40;st.low=0;st.sums=false;st.hint='';st.done=[false,false,false];
    function setSl(sl,v){if(sl){sl.value=v;if(sl.dispatchEvent&&typeof Event==='function')sl.dispatchEvent(new Event('input'));}}
    ['🧪 Liquid','📦 Box','🪨 Stone'].forEach(function(l,i){mb.push(api.button(l,function(){st.mode=i;st.sums=false;st.hint='';pickOn(mb,i);},i===0?'on':''));});
    var slPour=api.slider('🧪 Pour in liquid',0,200,40,10,function(v){st.pour=v;st.sums=false;st.hint='';},function(v){return v+' cm³';});
    var slLow=api.slider('🪨 Lower the stone',0,100,0,1,function(v){st.low=v;st.sums=false;st.hint='';},function(v){return v+'% of the way down';});
    api.button('🔀 Next mystery',function(){st.k[st.mode]=(st.k[st.mode]+1)%3;st.sums=false;st.hint='';st.low=0;setSl(slLow,0);});
    api.button('🧮 Do the sums',function(){
      var m=st.mode;
      if(m===0&&st.pour<=0){st.hint='Pour in some liquid first, using the slider.';return;}
      if(m===2&&st.low<99){st.hint='Lower the stone all the way down first.';return;}
      st.hint='';st.sums=true;st.done[m]=true;
    },'go');
    function cur(){
      var m=st.mode,o=DATA[m][st.k[m]],r={o:o};
      if(m===0){r.V=st.pour;r.mass=o.d*r.V;r.tot=70+r.mass;}
      else if(m===1){r.V=o.l*o.w*o.h;r.mass=o.d*r.V;}
      else{r.V=o.V;r.mass=o.d*r.V;r.rad=8+o.V*.7;}
      return r;
    }
    /* stone position and water level (pixels) for the stone mode */
    function stoneState(r){
      var ys0=36,ys1=CB-1-r.rad,ys=ys0+st.low/100*(ys1-ys0),wy0=CB-PXC*100;
      var s=clamp((ys+r.rad-wy0)/(2*r.rad-PXC*r.V),0,1);
      return {ys:ys,s:s,wy:wy0-PXC*r.V*s};
    }
    function levelCm(r){if(st.mode===0)return r.V;var ss=stoneState(r);return (CB-ss.wy)/PXC;}
    function sumLines(r){
      var m=st.mode,o=r.o,dd=(r.mass/r.V).toFixed(1);
      if(m===0)return ['mass: '+n1(r.tot)+' − 70 = '+n1(r.mass)+' g','volume: '+r.V+' cm³','density: '+n1(r.mass)+' ÷ '+r.V,'= '+dd+' g/cm³','It is: '+o.n+'!'];
      if(m===1)return ['volume: '+o.l+' × '+o.w+' × '+o.h,'= '+n1(r.V)+' cm³','density: '+n1(r.mass)+' ÷ '+n1(r.V),'= '+dd+' g/cm³','It is: '+o.n+'!'];
      return ['volume: '+n1(100+r.V)+' − 100','= '+r.V+' cm³','density: '+n1(r.mass)+' ÷ '+r.V,'= '+dd+' g/cm³','It is: '+o.n+'!'];
    }
    api.onTick(function(){
      var r=cur(),m=st.mode,t;
      if(st.hint)t=st.hint;
      else if(st.sums)t='Density = mass ÷ volume = '+n1(r.mass)+' g ÷ '+n1(r.V)+' cm³ = '+(r.mass/r.V).toFixed(1)+' g/cm³. Look in the table: it is '+r.o.n+'!';
      else if(m===0)t='Pour in some liquid with the slider. The scale shows the mass of the cylinder and the liquid together.';
      else if(m===1)t='The box sits on the scale and the ruler shows its length. Read its size, then press Do the sums.';
      else t='Weigh the stone, then lower it slowly into the water and watch the water level rise.';
      api.caption(t);
    });
    function cylinder(r){
      var i,y,m=st.mode,lv=levelCm(r),ly=CB-PXC*lv,ss;
      if(m===0||m===2){
        ctx.fillStyle='#c8cdd2';rr2(22,CB,100,12,4);ctx.fill();
        ctx.fillStyle='rgba(155,213,184,.9)';ctx.fillRect(CX,ly,CW,CB-ly);
        if(m===2){
          ss=stoneState(r);
          line2(CX+CW/2,14,CX+CW/2,ss.ys-r.rad+3,'#17395c',2);
          ctx.beginPath();for(i=0;i<10;i++){var a=i/10*6.2832,q=r.rad*LUMP[i];if(i)ctx.lineTo(CX+CW/2+Math.cos(a)*q,ss.ys+Math.sin(a)*q);else ctx.moveTo(CX+CW/2+q,ss.ys);}
          ctx.closePath();ctx.fillStyle='#a0a8b0';ctx.fill();ctx.strokeStyle='#5d666e';ctx.lineWidth=2;ctx.stroke();
          ctx.fillStyle='rgba(155,213,184,.35)';ctx.fillRect(CX,ss.wy,CW,CB-ss.wy);
        }
        line2(CX,80,CX,CB,'#17395c',3);line2(CX+CW,80,CX+CW,CB,'#17395c',3);line2(CX-4,CB,CX+CW+4,CB,'#17395c',4);
        for(i=0;i<=200;i+=10){
          y=CB-PXC*i;line2(CX+CW-(i%20===0?14:8),y,CX+CW,y,'#17395c',2);
          if(i%40===0&&i>0)txt(String(i),CX-5,y+6,18,'#17395c','right');
        }
        arrow(122,ly,CX+CW+3,ly,'#e2574c',3);
      }else{
        /* box on the scale, with a ruler */
        var o=r.o,u=18,x0=24,y0=252,k;
        ctx.fillStyle='#c8cdd2';rr2(10,y0,140,12,4);ctx.fill();
        ctx.fillStyle='#9fb3c8';ctx.fillRect(x0,y0-o.h*u,o.l*u,o.h*u);
        ctx.fillStyle=shade2('#9fb3c8',28);ctx.beginPath();ctx.moveTo(x0,y0-o.h*u);ctx.lineTo(x0+o.l*u,y0-o.h*u);ctx.lineTo(x0+o.l*u+o.w*6,y0-o.h*u-o.w*6);ctx.lineTo(x0+o.w*6,y0-o.h*u-o.w*6);ctx.closePath();ctx.fill();
        ctx.fillStyle=shade2('#9fb3c8',-34);ctx.beginPath();ctx.moveTo(x0+o.l*u,y0);ctx.lineTo(x0+o.l*u+o.w*6,y0-o.w*6);ctx.lineTo(x0+o.l*u+o.w*6,y0-o.h*u-o.w*6);ctx.lineTo(x0+o.l*u,y0-o.h*u);ctx.closePath();ctx.fill();
        ctx.strokeStyle='#4b6580';ctx.lineWidth=2;ctx.strokeRect(x0,y0-o.h*u,o.l*u,o.h*u);
        ctx.fillStyle='#ffe08a';ctx.fillRect(x0,270,6*u+4,22);
        for(k=0;k<=6;k++){line2(x0+k*u,270,x0+k*u,279,'#17395c',2);}
        for(k=0;k<=6;k++){txt(String(k),x0+k*u,290,18,'#17395c','center');}
      }
    }
    api.onDraw(function(){
      var r=cur(),m=st.mode,o=r.o,i,y,lines,base,hit;
      skyBg();
      ctx.fillStyle='#d9c3a0';ctx.fillRect(0,304,520,36);
      cylinder(r);
      /* middle panel */
      panel(150,66,244,266);
      txt('Mystery '+(st.k[m]+1)+' of 3',160,90,18,'#46647f');
      if(m===0)base=['scale reads: '+n1(r.tot)+' g','empty cylinder: 70 g','liquid: '+r.V+' cm³'];
      else if(m===1)base=['scale reads: '+n1(r.mass)+' g','length: '+o.l+' cm','width: '+o.w+' cm','height: '+o.h+' cm'];
      else base=['stone mass: '+n1(r.mass)+' g','water at start: 100 cm³','water now: '+n1(levelCm(r))+' cm³'];
      for(i=0;i<base.length;i++)txt(base[i],160,120+i*26,20,'#17395c');
      line2(160,214,384,214,'#cfe0ee',2);
      if(st.sums){
        lines=sumLines(r);
        for(i=0;i<lines.length;i++)txt(lines[i],160,238+i*22,20,'#2f6a2c');
      }else txt('👆 Press “Do the sums”',160,246,20,'#9ab0c4');
      /* density table */
      panel(396,8,120,226);
      txt('g per cm³',404,32,18,'#46647f');
      for(i=0;i<TAB.length;i++){
        y=58+i*22;hit=st.sums&&TAB[i][0]===o.n;
        if(hit){rr2(399,y-17,114,23,6);ctx.fillStyle='rgba(95,168,79,.35)';ctx.fill();ctx.strokeStyle='#5fa84f';ctx.lineWidth=2;ctx.stroke();}
        txt(TAB[i][0],404,y,18,'#17395c');txt(fd(TAB[i][1]),508,y,18,'#17395c','right');
      }
    });
  },
  reveal:'You found three ways to measure density. Each time you needed two things: a mass and a volume.\n\nFor a liquid, pour it into a measuring cylinder and read its volume. For a box, multiply length × width × height. For a lumpy stone, use {{displacement}}: the stone pushes water out of its way, so the water level rises by exactly the stone’s volume. A {{eureka-can}} catches that pushed-out water instead.\n\nThen: density = mass ÷ volume. Look in the table to name the mystery!\n\nHuge things need a bigger unit. A {{cubic-metre}} holds 1000 litres of water.',
  story:{title:'Mr Gurgle’s Treasure',text:'Mr Gurgle the pigeon waddled across the workshop table, dragging a shiny yellow lump behind him. He puffed out his chest.\n\n“Gold,” whispered Sami.\n\n“Let us check,” said Noor. She weighed the lump: 89 grams.\n\nKhala Zara filled a tall measuring jar with water up to 100 cm³ and lowered the lump in on a thread. The water rose to 110. “The lump pushed aside 10 cm³ of water,” she said. “That is {{displacement}}. So the lump’s volume is 10 cm³.”\n\n“Then its density is 89 ÷ 10 = 8.9 grams in every cubic centimetre,” said Sami.\n\nKhala Zara ran her finger down her table of densities. “Gold is 19.3. This is copper.”\n\n“Real gold this size would weigh 193 grams,” said Noor. “And one whole {{cubic-metre}} of it would weigh over 19 tonnes. It would flatten the roof!”\n\nMr Gurgle looked at his lump, then at the roof, then at his lump again. He dragged it away, still sure that it was treasure.\n\nKhala Zara polished her old {{eureka-can}} and smiled. A detective, she thought, needs only two things: a scale and some water.'},
  inside:{title:'Three ways to find density',text:'Every method needs <b>mass</b> and <b>volume</b>. Then density = mass ÷ volume.\n\n<b>1. A liquid.</b> Weigh an empty measuring cylinder. Pour in some liquid and read its volume. Weigh again. Liquid mass = new reading − empty reading. Example: (130 − 70) g ÷ 60 cm³ = 1.0 g/cm³.\n\n<b>2. A regular solid</b> (a box). Measure its length, width and height with a ruler. Volume = l × w × h. Weigh it. Example: 12 g ÷ (5 × 4 × 1) cm³ = 0.6 g/cm³.\n\n<b>3. An irregular solid that sinks.</b> Weigh it. Read the water level in a measuring cylinder (V₁). Lower the solid in on a thread and read the level again (V₂). Volume = V₂ − V₁. Example: 54 g ÷ (120 − 100) cm³ = 2.7 g/cm³.\n\nA eureka can works too: the water that spills out is the volume.\n\nRemember: 1 cm³ is 1 mL. And 1 g/cm³ = 1000 kg/m³.'},
  challenge:{text:'Solve <b>one mystery with each tool</b>: a liquid, a box and a stone. Press <b>Do the sums</b> every time.',
    hint:'Use the three tool buttons. For the stone, lower it all the way down before you do the sums.',
    check:function(api){var d=api.state.done;return !!(d&&d[0]&&d[1]&&d[2]);}},
  checks:[
    {q:'A stone has a mass of 60 g. It pushes the water in a measuring cylinder up from 50 cm³ to 80 cm³. What is its density?',opts:['0.5 g/cm³','1.2 g/cm³','2 g/cm³'],a:2,why:'Volume = 80 − 50 = 30 cm³. Density = 60 g ÷ 30 cm³ = 2 g/cm³.'},
    {q:'Why does the water level rise when you lower a stone into it?',opts:['The stone pushes water out of its way','The stone is warm','The water gets heavier'],a:0,why:'This is displacement: the stone takes up space, so the water has to go somewhere.'},
    {q:'A box is 5 cm long, 2 cm wide and 2 cm tall. What is its volume?',opts:['9 cm³','20 cm³','156 cm³'],a:1,why:'Volume = 5 × 2 × 2 = 20 cm³.'}
  ],
  home:'With a grown-up, find the volume of a small stone. Pour water into a measuring jug, lower the stone in on a thread, and read the new level. The rise is the stone’s volume (1 mL is 1 cm³). Weigh the stone on a kitchen scale, then work out its density.',
  dinner:'The old story says a king asked Archimedes to check whether his crown was pure gold, without damaging it. How could weighing and displacement help?'});
})();
