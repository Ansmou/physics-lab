/* Physics Lab v2 - World 1, rooms 1.5 and 1.6 (Forces Playground, Crash & Bounce)
   Cover ids: the cover checker only accepts "room.number", so the outcomes of room 1.5 are numbered in one running list:
   1.5.1 to 1.5.12 = syllabus 1.5.1 (Effects of forces) outcomes 1 to 12;
   1.5.13 to 1.5.18 = syllabus 1.5.2 (Turning effect of forces) outcomes 1 to 6;
   1.5.19 to 1.5.21 = syllabus 1.5.3 (Centre of gravity) outcomes 1 to 3.
   Room 1.6 uses the syllabus numbers 1.6.1 to 1.6.4 directly.
   This file is wrapped in a function so nothing leaks into the page. */
(function(){
/* small helpers shared by the experiments below */
function pplayer(x,y,col,dir,s){ctx.save();ctx.translate(x,y);if(dir<0)ctx.scale(-1,1);person(0,0,col,s);ctx.restore();}
function nf(v,d){return (Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);}
function relabel(b,html){if(b&&typeof b==='object')b.innerHTML=html;}

/* ---------------- words: room 1.5 Forces Playground ---------------- */
PL.word({id:'force',w:'force',say:'FORSS',room:'1.5',
  mean:'A push or a pull. A force can squash, stretch, speed up, slow down or turn things.',
  ex:'You need a big force to push a heavy door.',
  root:'From Latin "fortis", which means "strong". Think of "fortress" and "comfort".',
  ur:'قوت',
  formal:'A force is a push or a pull on an object. It is measured in {{newton|newtons}} (N). A force can change the size or shape of an object, and it can change its speed or its direction of motion.'});
PL.word({id:'resultant-force',w:'resultant force',say:'rih-ZUL-tunt FORSS',room:'1.5',
  mean:'The one overall force you get when you add up all the pushes and pulls on something, thinking about their directions.',
  ex:'The resultant force on the sledge was 20 newtons to the left.',
  root:'A "result" is what you end up with. The resultant force is the end result of all the forces added together.',
  ur:'حاصل قوت',
  formal:'The single force that has the same effect as all the forces acting on an object. Along one straight line, add forces that point the same way and subtract forces that point opposite ways. Resultant force = {{mass}} × {{acceleration}} (F = ma). It is also the rate of change of {{momentum}}: F = Δp ÷ Δt.'});
PL.word({id:'balanced',w:'balanced',say:'BAL-unst',room:'1.5',
  mean:'Forces are balanced when they push or pull equally in opposite directions, so they cancel each other out.',
  ex:'When two teams pull with the same strength, the forces are balanced.',
  mix:['unbalanced'],mixNote:'Balanced forces cancel out. Unbalanced forces leave something over, so the motion changes.',
  mixQ:[{s:'Two teams pull a rope with exactly the same strength and it does not move. The forces are ___ .',a:'balanced',b:'unbalanced',ans:'a',why:'Equal pulls in opposite directions cancel out, so the forces are balanced.'},
        {s:'One team pulls much harder than the other, so the rope moves. The forces are ___ .',a:'balanced',b:'unbalanced',ans:'b',why:'One pull is bigger, so there is a force left over. The forces are unbalanced.'}],
  ur:'متوازن قوتیں',
  formal:'The forces on an object are balanced when the {{resultant-force|resultant force}} is zero. The object then stays at rest, or keeps moving at constant velocity.'});
PL.word({id:'unbalanced',w:'unbalanced',say:'un-BAL-unst',room:'1.5',
  mean:'Forces are unbalanced when one is bigger than the other, so some force is left over. Then the motion changes.',
  ex:'The forces on the sledge are unbalanced, so it speeds up.',
  mix:['balanced'],mixNote:'Unbalanced forces change the motion. Balanced forces do not.',
  mixQ:[{s:'A footballer kicks a ball that was lying still. Now it rolls away. The forces on it were ___ .',a:'balanced',b:'unbalanced',ans:'b',why:'The ball started to move, so there was a force left over. The forces were unbalanced.'}],
  ur:'غیر متوازن قوتیں',
  formal:'The forces on an object are unbalanced when the resultant force is not zero. The object accelerates in the direction of the resultant force.'});
PL.word({id:'newtons-first-law',w:'Newton’s first law',say:'NYOO-tunz FURST LAW',room:'1.5',
  mean:'Things keep doing what they are doing, staying still or moving steadily in a straight line, unless an overall force changes it.',
  ex:'Newton’s first law says a puck on smooth ice keeps gliding at the same speed.',
  root:'Named after Isaac Newton, a scientist from England who lived more than 300 years ago.',
  ur:'نیوٹن کا پہلا قانونِ حرکت',
  formal:'An object stays at rest, or continues to move in a straight line at constant speed, unless it is acted on by a {{resultant-force|resultant force}}.'});
PL.word({id:'spring',w:'spring',say:'SPRING',room:'1.5',
  mean:'A coil of wire that stretches or squashes when you pull or push it, then springs back.',
  ex:'The spring stretched longer each time we hung another apple on it.',
  ur:'اسپرنگ',
  formal:'A spring is an elastic object, usually a coil of wire. A force changes its length, and it returns to its original length when the force is removed (if it has not been stretched too far).'});
PL.word({id:'load',w:'load',say:'LOHD',room:'1.5',
  mean:'The force you hang on a spring to stretch it, such as a weight hanging from the end.',
  ex:'Each extra mango added to the load made the spring longer.',
  mixNote:'In everyday life a load is anything you carry. In a spring test it is the force pulling the spring.',
  ur:'بوجھ',
  formal:'The force applied to a spring (or other object), for example the {{weight}} of masses hung on it. Measured in newtons (N). It is plotted on a load–extension graph.'});
PL.word({id:'extension',w:'extension',say:'ek-STEN-shun',room:'1.5',
  mean:'How much longer a spring (or a stretchy thing) gets when you pull it. New length minus starting length.',
  ex:'The extension of the spring was 4 centimetres.',
  root:'From Latin "extendere", which means "to stretch out". Think of "extend".',
  formal:'extension = new length − original length. Measured in metres (m) or centimetres (cm). Symbol: x.'});
PL.word({id:'hookes-law',w:'Hooke’s law',say:'HOOKS LAW',room:'1.5',
  mean:'Pull a spring twice as hard and it stretches twice as far, as long as it is not stretched too much.',
  ex:'Hooke’s law says the spring stretches twice as far when we pull twice as hard.',
  root:'Named after Robert Hooke, an English scientist who lived about 350 years ago.',
  ur:'ہک کا قانون',
  formal:'For a spring (up to its {{limit-of-proportionality|limit of proportionality}}) the extension is directly proportional to the load: F = kx.'});
PL.word({id:'spring-constant',w:'spring constant',say:'SPRING KON-stunt',room:'1.5',
  mean:'A number that tells how stiff a spring is: the pull needed to stretch it by one centimetre, or one metre.',
  ex:'A stiff spring has a big spring constant.',
  formal:'The spring constant k is the force per unit extension: k = F ÷ x. Unit: newtons per metre (N/m), or N/cm. It is the gradient of a straight load–extension graph drawn with load up the side and extension along the bottom.'});
PL.word({id:'limit-of-proportionality',w:'limit of proportionality',say:'LIM-it of pruh-POR-shun-AL-ih-tee',room:'1.5',
  mean:'The point where a spring stops stretching in step with the pull. After it, the stretch grows faster than before.',
  ex:'Past the limit of proportionality, the line on the graph bends.',
  formal:'On a load–extension graph, the point beyond which the graph is no longer a straight line through the origin. Below it, extension is directly proportional to load.'});
PL.word({id:'newtons-second-law',w:'Newton’s second law',say:'NYOO-tunz SEK-und LAW',room:'1.5',
  mean:'A bigger overall force gives a bigger speed-up. A heavier object speeds up less for the same force.',
  ex:'Newton’s second law tells us that a heavy trolley speeds up slowly.',
  ur:'نیوٹن کا دوسرا قانونِ حرکت',
  formal:'The resultant force on an object = {{mass}} × {{acceleration}} (F = ma). The acceleration is in the same direction as the resultant force.'});
PL.word({id:'thrust',w:'thrust',say:'THRUST',room:'1.5',
  mean:'The big push from an engine that moves a rocket, a jet plane or a boat.',
  ex:'The rocket’s engine gives it thrust to climb into the sky.',
  mix:['drag'],mixNote:'Thrust pushes a vehicle forwards. Drag pushes back against it.',
  mixQ:[{s:'The jet engine pushes the plane forwards. This push is called ___ .',a:'thrust',b:'drag',ans:'a',why:'An engine gives thrust. Drag is the push back from the air.'},
        {s:'The air pushes back against the moving plane. This push back is called ___ .',a:'thrust',b:'drag',ans:'b',why:'The push back from air or water is drag.'}],
  formal:'The force produced by an engine (such as a rocket or jet engine) that pushes a vehicle. Measured in newtons (N).'});
PL.word({id:'inertia',w:'inertia',say:'in-UR-shuh',room:'1.5',
  mean:'How much an object resists a change in its motion. Heavier things have more inertia.',
  ex:'A heavy lorry has lots of inertia, so it is hard to stop.',
  root:'From Latin "iners", which means "lazy" or "not active". Heavy things are "lazy" about changing.',
  ur:'جمود',
  formal:'The tendency of an object to resist a change in its motion. The greater the {{mass}}, the greater the inertia, so a bigger force is needed for the same acceleration.'});
PL.word({id:'friction',w:'friction',say:'FRIK-shun',room:'1.5',
  mean:'A force that rubs against movement when two surfaces touch. It slows things down and makes them warm.',
  ex:'Friction between the tyres and the road helps a bicycle to stop.',
  mix:['air-resistance','drag'],mixNote:'Friction is rubbing between solid surfaces. Drag is the push back from air or water.',
  mixQ:[{s:'A box slides across a carpet and slows down. The rubbing force between the box and the carpet is ___ .',a:'friction',b:'air-resistance',ans:'a',why:'Two solid surfaces rub together. That is friction.'}],
  root:'From Latin "fricare", which means "to rub".',
  ur:'رگڑ',
  formal:'The force between two surfaces in contact that opposes (impedes) their relative motion. It acts in the direction opposite to the motion, and it produces heating.'});
PL.word({id:'lubricant',w:'lubricant',say:'LOO-brih-kunt',room:'1.5',
  mean:'Something slippery, like oil, put between two surfaces so that they rub less.',
  ex:'Oil is a good lubricant for a squeaky door hinge.',
  root:'From Latin "lubricus", which means "slippery".',
  formal:'A substance (usually a liquid such as oil or grease) placed between two surfaces to reduce friction and wear.'});
PL.word({id:'drag',w:'drag',say:'DRAG',room:'1.5',
  mean:'The force that pushes back on something moving through air or water. Faster movement means more drag.',
  ex:'A big flat sail makes a lot of drag in the wind.',
  mix:['friction'],mixNote:'Drag acts in air and water. Friction is for two solid surfaces rubbing.',
  formal:'Drag (friction in a fluid) is the force that opposes the motion of an object through a liquid or a gas. It gets bigger as the speed increases. Drag in air is called air resistance.'});
PL.word({id:'air-resistance',w:'air resistance',say:'AIR rih-ZIS-tunss',room:'1.5',
  mean:'The push back from air on anything moving through it. It is one kind of drag.',
  ex:'Air resistance slows down a paper plane.',
  mix:['friction'],mixNote:'Air resistance is the push back from air. Friction is for solid surfaces rubbing.',
  mixQ:[{s:'A cyclist crouches low to cut down the push back from the air. The force she is reducing is ___ .',a:'friction',b:'air-resistance',ans:'b',why:'The air pushing back against a moving object is air resistance.'}],
  ur:'ہوا کی مزاحمت',
  formal:'The frictional force (drag) on an object moving through air. It acts opposite to the motion and increases as the speed increases. A {{streamlined}} shape reduces it.'});
PL.word({id:'streamlined',w:'streamlined',say:'STREEM-lined',room:'1.5',
  mean:'Shaped smoothly, with a curved or pointed front, so that air or water flows past easily.',
  ex:'A streamlined fish slips through the water easily.',
  root:'A "stream" is a smooth flow. A streamlined shape lets the flow slide past in smooth lines.',
  formal:'A shape that reduces drag because the fluid (air or water) flows smoothly around it.'});
PL.word({id:'moment',w:'moment',say:'MOH-munt',room:'1.5',
  mean:'How strongly a force tries to turn something. Pushing a door far from its hinges makes a big moment.',
  ex:'A long spanner gives a bigger moment than a short one.',
  mix:['force'],mixNote:'A force pushes or pulls. The moment is its turning effect. (It is not "a moment of time".)',
  mixQ:[{s:'A long spanner turns a stiff nut more easily than a short one. The turning effect is called the ___ .',a:'moment',b:'force',ans:'a',why:'A moment is the turning effect of a force.'}],
  ur:'قوت کا معیارِ اثر',
  formal:'Moment of a force = force × perpendicular distance from the pivot to the line of action of the force (M = F × d). Unit: newton metre (N m).'});
PL.word({id:'pivot',w:'pivot',say:'PIV-ut',room:'1.5',
  mean:'The point something turns around, like the middle of a seesaw or the hinge of a door.',
  ex:'The seesaw turns around its pivot in the middle.',
  formal:'The fixed point about which an object can turn. Moments are measured from the pivot.'});
PL.word({id:'clockwise',w:'clockwise',say:'KLOK-wize',room:'1.5',
  mean:'Turning the same way as the hands of a clock go round.',
  ex:'We turn the tap clockwise to close it.',
  mix:['anticlockwise'],mixNote:'Clockwise follows the clock hands. Anticlockwise goes the other way.',
  mixQ:[{s:'The hands of a clock turn ___ .',a:'clockwise',b:'anticlockwise',ans:'a',why:'Clockwise is the direction the clock hands turn.'},
        {s:'To unscrew a jar lid, you turn it ___ .',a:'clockwise',b:'anticlockwise',ans:'b',why:'Most lids open the opposite way to the clock hands: anticlockwise.'}],
  ur:'گھڑی کی سوئیوں کی سمت',
  formal:'The direction of turning of the hands of a clock. A force that turns an object this way has a clockwise moment.'});
PL.word({id:'anticlockwise',w:'anticlockwise',say:'AN-tee-KLOK-wize',room:'1.5',
  mean:'Turning the opposite way to the hands of a clock.',
  ex:'To open the jar, we turn the lid anticlockwise.',
  root:'"Anti" means "against". American English says "counterclockwise".',
  ur:'گھڑی کی سوئیوں کی مخالف سمت',
  formal:'The direction of turning opposite to the hands of a clock. A force that turns an object this way has an anticlockwise moment.'});
PL.word({id:'principle-of-moments',w:'principle of moments',say:'PRIN-sih-pul of MOH-munts',room:'1.5',
  mean:'When something is balanced, the clockwise moments add up to the same number as the anticlockwise moments.',
  ex:'The principle of moments tells us where to sit so the seesaw balances.',
  formal:'For an object in equilibrium, the sum of the clockwise moments about any point equals the sum of the anticlockwise moments about that same point.'});
PL.word({id:'equilibrium',w:'equilibrium',say:'ee-kwih-LIB-ree-um',room:'1.5',
  mean:'When all the forces and all the turning effects cancel out, so nothing speeds up and nothing starts to turn.',
  ex:'The balanced seesaw is in equilibrium.',
  root:'From Latin "aequus", which means "equal", and "libra", which means "a balance". Equal balance!',
  ur:'توازن',
  formal:'An object is in equilibrium when there is no resultant force and no resultant moment on it.'});
PL.word({id:'centre-of-gravity',w:'centre of gravity',say:'SEN-ter of GRAV-ih-tee',room:'1.5',
  mean:'The point where all of an object’s weight seems to pull from. You can balance the object on this point.',
  ex:'The centre of gravity of a ruler is in its middle.',
  ur:'مرکزِ ثقل',
  formal:'The point through which the {{weight}} of an object appears to act. For a uniform regular object it is at its geometric centre.'});
PL.word({id:'stable',w:'stable',say:'STAY-bul',room:'1.5',
  mean:'Hard to knock over. A stable thing stays standing, or goes back upright when it is nudged.',
  ex:'A wide, low pyramid is very stable.',
  mix:['unstable'],mixNote:'Stable things stay up. Unstable things tip over easily.',
  mixQ:[{s:'A wide, low pyramid does not fall over easily. It is ___ .',a:'stable',b:'unstable',ans:'a',why:'A low centre of gravity and a wide base make it stable.'},
        {s:'A tall, thin stack of cups wobbles and tips over. It is ___ .',a:'stable',b:'unstable',ans:'b',why:'The stack is high and narrow, so it tips easily. It is unstable.'}],
  ur:'مستحکم',
  formal:'An object is stable if, when it is tilted a little, its centre of gravity stays above its base and it returns to its first position. A low centre of gravity and a wide base make an object more stable.'});
PL.word({id:'unstable',w:'unstable',say:'un-STAY-bul',room:'1.5',
  mean:'Easy to knock over. An unstable thing tips over when it is nudged.',
  ex:'A tall stack of cups is unstable.',
  mix:['stable'],mixNote:'Unstable is the opposite of stable.',
  ur:'غیر مستحکم',
  formal:'An object is unstable when a small tilt moves its centre of gravity outside its base, so that it topples over.'});
PL.word({id:'lamina',w:'lamina',say:'LAM-ih-nuh',room:'1.5',
  mean:'A flat, thin sheet of material, such as a piece of card.',
  ex:'We cut a wobbly shape from card to make a lamina.',
  root:'From Latin "lamina", which means "a thin plate or layer".',
  formal:'A thin flat plate of the same thickness all over (a plane lamina), for example card cut into an irregular shape.'});
PL.word({id:'plumb-line',w:'plumb line',say:'PLUM line',room:'1.5',
  mean:'A string with a small weight on the end. It hangs straight down and shows which way is down.',
  ex:'The builder used a plumb line to check that the wall was straight.',
  root:'"Plumb" comes from Latin "plumbum", which means "lead", the heavy metal that weights were once made from.',
  ur:'شاقول',
  formal:'A string with a weight on the end that hangs vertically. It marks the vertical line below the point where it hangs.'});
PL.word({id:'circular-motion',w:'circular motion',say:'SUR-kyuh-lur MOH-shun',room:'1.5',
  mean:'Moving round and round in a circle, like a ball on a string or a ceiling-fan blade.',
  ex:'The ball on the string is in circular motion.',
  ur:'دائروی حرکت',
  formal:'Motion along a circular path. The direction of the {{velocity}} keeps changing, so the object is accelerating. A resultant force acts towards the centre, perpendicular to the motion.'});
PL.word({id:'centripetal-force',w:'centripetal force',say:'sen-TRIP-ih-tul FORSS',room:'1.5',
  mean:'The inward pull or push, towards the centre, that keeps something moving in a circle.',
  ex:'The string gives the centripetal force that keeps the ball in a circle.',
  root:'From Latin "centrum", which means "centre", and "petere", which means "to seek". It is a centre-seeking force.',
  ur:'مرکز مائل قوت',
  formal:'The resultant force, directed towards the centre of a circle, that makes an object move in a circular path. It acts perpendicular to the velocity. (The equation F = mv²/r is not needed for the exam.)'});
PL.word({id:'perpendicular',w:'perpendicular',say:'pur-pen-DIK-yuh-lur',room:'1.5',
  mean:'At a right angle (90°), like the corner of a book.',
  ex:'The flagpole stands perpendicular to the flat ground.',
  root:'From Latin "perpendiculum", which means "a plumb line", the weighted string that hangs straight down.',
  ur:'عمود',
  formal:'At 90° to a given line or surface. A moment uses the perpendicular distance from the pivot to the line of action of the force.'});

/* ---------------- words: room 1.6 Crash & Bounce ---------------- */
PL.word({id:'momentum',w:'momentum',say:'moh-MEN-tum',room:'1.6',
  mean:'The "oomph" of a moving thing: its {{mass}} multiplied by its {{velocity}}. Heavy and fast means lots of momentum.',
  ex:'A fast lorry has far more momentum than a fast bicycle.',
  mix:['speed'],mixNote:'Speed only says how fast. Momentum also depends on how heavy the thing is.',
  mixQ:[{s:'A mouse and an elephant both run at 2 metres each second. The elephant has more ___ .',a:'momentum',b:'speed',ans:'a',why:'Their speeds are the same, but the elephant has much more mass, so it has more momentum.'}],
  root:'From Latin "momentum", which means "movement". The word "moment" in "just a moment" comes from the same place.',
  ur:'معیارِ حرکت',
  formal:'Momentum p = {{mass}} × {{velocity}} (p = mv). Unit: kilogram metre per second (kg m/s). It has a direction, the same as the velocity.'});
PL.word({id:'collision',w:'collision',say:'kuh-LIZH-un',room:'1.6',
  mean:'When two moving things crash into each other.',
  ex:'There was a gentle collision between two bumper cars.',
  root:'From Latin "collidere", which means "to strike together".',
  ur:'تصادم',
  formal:'An interaction in which two objects push on each other for a short time. If no outside force acts, the total {{momentum}} is the same before and after.'});
PL.word({id:'conservation-of-momentum',w:'conservation of momentum',say:'kon-sur-VAY-shun of moh-MEN-tum',room:'1.6',
  mean:'In a crash, the total momentum of everything is the same after as it was before. Nothing is lost.',
  ex:'Conservation of momentum helps us work out how fast two carts move after they crash.',
  root:'To "conserve" means to keep safe and not lose. It comes from Latin "conservare", "to keep".',
  ur:'بقائے معیارِ حرکت',
  formal:'When no external force acts, the total momentum before an interaction equals the total momentum after it (in one dimension, with direction shown by + and − signs).'});
PL.word({id:'recoil',w:'recoil',say:'REE-koyl',room:'1.6',
  mean:'The backward jump of something when it pushes another thing forward, like a skateboard rolling back as you jump off.',
  ex:'The skateboard rolled backwards in recoil when I jumped off.',
  root:'From the old French "reculer", which means "to step back".',
  formal:'When two objects push each other apart, they move in opposite directions with equal and opposite momentum. If they start at rest, the total momentum stays zero, and the lighter object moves faster.'});
PL.word({id:'impulse',w:'impulse',say:'IM-pulss',room:'1.6',
  mean:'The size of a force multiplied by the time it acts. It changes the momentum of whatever it pushes.',
  ex:'A longer push gives a bigger impulse.',
  root:'From Latin "impellere", which means "to push on".',
  formal:'Impulse = force × time for which the force acts (FΔt) = change in momentum Δ(mv). Unit: newton second (N s), the same as kg m/s.'});
PL.word({id:'crumple-zone',w:'crumple zone',say:'KRUM-pul ZOHN',room:'1.6',
  mean:'Parts of a car built to squash slowly in a crash, so that the people inside feel a smaller force.',
  ex:'The crumple zone at the front of the car squashed in the crash.',
  formal:'A part of a vehicle designed to crumple in a collision. It makes the stopping time longer, so the force on the passengers is smaller (F = Δp ÷ Δt).'});
PL.word({id:'airbag',w:'airbag',say:'AIR-bag',room:'1.6',
  mean:'A cushion in a car that fills with air in a crash, giving your body longer to slow down.',
  ex:'The airbag swelled up and cushioned the driver.',
  ur:'ایئر بیگ',
  formal:'A safety cushion that inflates in a collision. It increases the time over which a person stops, so the force on them is smaller.'});

/* ---------------- discoveries: room 1.5 Forces Playground ---------------- */
PL.disc({id:'tug-of-war',room:'1.5',icon:'🪢',title:'Tug of War on Ice',minutes:10,
  words:['force','resultant-force','balanced','unbalanced','newtons-first-law'],
  cover:['1.5.3','1.5.4','1.5.5'],
  spark:'A sledge sits on very slippery ice. Two teams pull it with ropes, one on each side. Slide to choose how hard each team pulls. What happens when one team pulls harder? What if both pull the same? Can you make it glide for ever?',
  sim:function(api){
    var st=api.state,M=20,PX=20;
    st.fr=40;st.fb=40;st.v=0;st.x=0;
    function halt(){st.v=0;}
    function restart(){st.v=0;st.x=0;}
    api.slider('🔴 Red team pulls left',0,60,40,5,function(v){st.fr=v;},function(v){return v+' N';});
    api.slider('🔵 Blue team pulls right',0,60,40,5,function(v){st.fb=v;},function(v){return v+' N';});
    api.button('✋ Stop the sledge',halt);
    api.slowBtn();
    api.onReset(restart);
    api.onTick(function(dt){
      st.v+=(st.fb-st.fr)/M*dt;st.x+=st.v*dt;
    });
    api.onDraw(function(){
      var net=st.fb-st.fr,sp=Math.abs(st.v),k,sx,L,cap;
      skyBg();cloud(60,36,.9);cloud(410,64,.7);
      ctx.fillStyle='#d6e6f3';ctx.beginPath();ctx.moveTo(0,200);ctx.lineTo(70,150);ctx.lineTo(130,188);ctx.lineTo(220,128);ctx.lineTo(310,192);ctx.lineTo(390,156);ctx.lineTo(460,192);ctx.lineTo(520,140);ctx.lineTo(520,200);ctx.closePath();ctx.fill();
      var g=ctx.createLinearGradient(0,200,0,340);g.addColorStop(0,'#eaf8fd');g.addColorStop(1,'#bfe3f3');ctx.fillStyle=g;ctx.fillRect(0,200,520,140);
      /* flags every 5 metres slide past, so you can see the speed */
      for(k=Math.floor((st.x-14)/5);k<=Math.ceil((st.x+14)/5);k++){
        sx=260+(k*5-st.x)*PX;
        line2(sx,212,sx,240,'#17395c',3);
        ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.moveTo(sx,212);ctx.lineTo(sx+14,218);ctx.lineTo(sx,224);ctx.closePath();ctx.fill();
        txt((k*5)+' m',sx,326,18,'#46647f','center');
      }
      pplayer(70,274,'#e2574c',1,.95);pplayer(450,274,'#3f87c9',-1,.95);
      line2(84,244,226,250,'#8a5a2b',3);line2(294,250,436,244,'#8a5a2b',3);
      ctx.fillStyle='#c98d4a';rr2(225,240,70,22,6);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2.5;ctx.stroke();
      line2(218,268,302,268,'#6a7886',4);
      if(st.fr>0){L=Math.max(16,st.fr*1.4);arrow(222,226,222-L,226,'#e2574c',5);txt(st.fr+' N',222-L/2,216,18,'#9a2a20','center');}
      if(st.fb>0){L=Math.max(16,st.fb*1.4);arrow(298,226,298+L,226,'#3f87c9',5);txt(st.fb+' N',298+L/2,216,18,'#245f9a','center');}
      panel(110,6,300,62,'rgba(255,253,246,.95)');
      if(Math.abs(net)<.5){
        txt('overall: 0 N',260,34,22,'#3f6a32','center');txt('the pulls cancel out',260,58,18,'#3f6a32','center');
      }else{
        L=Math.min(110,Math.abs(net)*1.4);arrow(260,26,260+(net>0?L:-L),26,'#5fa84f',7);
        txt('overall: '+Math.abs(net)+' N to the '+(net>0?'right':'left'),260,58,18,'#17395c','center');
      }
      txt('speed: '+nf(sp,1)+' m/s '+(st.v>.05?'→':(st.v<-.05?'←':'')),260,302,20,'#17395c','center');
      if(st.fr===0&&st.fb===0)cap='Nobody is pulling. '+(sp<.05?'The sledge sits still.':'The sledge just keeps gliding at '+nf(sp,1)+' m/s.');
      else if(Math.abs(net)<.5)cap=sp<.05?'Both teams pull with '+st.fr+' N. The pulls cancel out, so the sledge sits still.':'Both teams pull with '+st.fr+' N. The pulls cancel out, so the speed stays the same: '+nf(sp,1)+' m/s.';
      else cap='Red pulls '+st.fr+' N left and blue pulls '+st.fb+' N right. That leaves '+Math.abs(net)+' N to the '+(net>0?'right':'left')+', so the speed keeps changing.';
      api.caption(cap);
    });
  },
  reveal:'Every push or pull is a {{force}}. A force has a size, in {{newton|newtons}} (N), and a direction.\n\nSay red pulls left with 40 N, and blue pulls right with 20 N. The overall force is 20 N to the left. Scientists call it the {{resultant-force}}.\n\nWhen the pulls are equal, the forces are {{balanced}}. They cancel out. When one pull is bigger, the forces are {{unbalanced}}, and the sledge changes its speed.\n\nHere is the surprise. When the forces are balanced, a gliding sledge does not stop. It keeps going at the same speed, in a straight line. Scientists call this {{newtons-first-law}}.',
  story:{title:'The Slip-o-Matic',text:'Khala Zara’s newest invention was the Slip-o-Matic: a wooden cart on wheels so smooth that it hardly rubbed the floor at all. On it sat a tray of hot samosas for the rooftop picnic.\n\n“Pull it to the table,” said Khala Zara. “Sami on the left rope, Noor on the right. Gently!”\n\nSami pulled hard. Noor pulled hard. The cart did not move at all.\n\n“I am winning!” puffed Sami.\n\n“No, I am winning!” puffed Noor.\n\n“It is a draw,” said Khala Zara, sipping her chai. “Your pulls are {{balanced}}. Two equal {{force|forces}} in opposite directions cancel out. The {{resultant-force}} is zero.”\n\nThen Noor let go. The forces were now {{unbalanced}}, and the cart shot towards Sami. Sami squeaked and let go too.\n\nThe cart did not stop. It glided on across the roof at exactly the same speed, with the samosas wobbling.\n\n“Why does it not slow down?” cried Sami.\n\n“{{newtons-first-law}},” said Khala Zara. “Nothing pushes it back, so it keeps going.”\n\nThe cart rolled on until it bumped into Khala Zara’s pile of cushions. The cushions pushed back, and the cart stopped. Not one samosa fell. Biscuit the cat, who had been sleeping on the cushions, ate one anyway.'},
  inside:{title:'Adding forces on a line',text:'A force has a size and a direction, so we draw it as an arrow. To find the {{resultant-force}} along one straight line, <b>add</b> forces that point the same way and <b>subtract</b> forces that point opposite ways.\n\nRed pulls 40 N left. Blue pulls 20 N right. Subtract: 40 − 20 = <b>20 N to the left</b>.\n\nThree forces? 30 N right + 10 N right − 25 N left = <b>15 N to the right</b>.\n\nA resultant force changes the velocity. It can change the <b>speed</b>, the <b>direction</b>, or both. If the resultant force is zero, the velocity cannot change. That is {{newtons-first-law}}. An object stays at rest, or keeps moving steadily in a straight line, unless a resultant force acts on it.\n\nWhat if? On Earth, a sliding box always stops. So something must be pushing back on it. That is the next discovery.'},
  challenge:{text:'Make the sledge glide at <b>3 m/s or faster</b>, with both teams <b>still pulling</b> at the same strength.',
    hint:'First pull harder on one side to speed the sledge up. When it is fast enough, make both teams pull the same. What does the sledge do?',
    check:function(api){var s=api.state;return Math.abs(s.v)>=3&&s.fr===s.fb&&s.fr>=10;}},
  checks:[
    {q:'Red pulls left with 30 N. Blue pulls right with 50 N. What is the resultant force?',opts:['80 N to the right','20 N to the right','20 N to the left'],a:1,why:'Subtract the smaller pull from the bigger one: 50 − 30 = 20. The bigger pull is to the right.'},
    {q:'A puck glides on smooth ice and the forces on it are balanced. What does it do?',opts:['It speeds up and up','It stops at once','It keeps gliding at the same speed in a straight line'],a:2,why:'With no resultant force, the motion does not change. That is Newton’s first law.'},
    {q:'What can an unbalanced force change?',opts:['The speed, the direction, or both','Only the colour of the object','Nothing at all'],a:0,why:'A resultant force changes the velocity, which means the speed, the direction, or both.'}
  ],
  home:'Put a toy car on a smooth floor. Give it one push and let go. How far does it glide, and what do you think finally stops it? Next, push it from both sides at once with a friend, using equal strength. What happens?',
  dinner:'If nothing ever pushed back, would a rolling ball ever stop? Where have you seen something keep moving for a very long time?'});

PL.disc({id:'stretch-spring',room:'1.5',icon:'🌀',title:'Stretch the Spring',minutes:12,
  words:['spring','load','extension','hookes-law','spring-constant','limit-of-proportionality'],
  cover:['1.5.1','1.5.2','1.5.9','1.5.10'],
  spark:'A bouncy coil hangs from a hook. Slide to add weight and watch it stretch. Tap <b>Plot this point</b> to put a dot on the graph. Does it stretch the same amount for every extra weight? Try a very heavy load too.',
  sim:function(api){
    var st=api.state,K=[2,4],LIM=10,Y0=34,PXC=15,L0=6,OX=312,OY=284,GW=190,GH=240,XM=12,YM=15,bSp;
    st.load=4;st.sp=0;st.pts=[];st.vel=0;
    function ext(F){var k=K[st.sp],e=F/k;if(F>LIM)e+=.19*(F-LIM)*(F-LIM)*(2/k);return e;}
    st.disp=ext(st.load);
    function lab(){relabel(bSp,'🔁 Spring: '+(st.sp?'🔴 stiff':'🟢 medium'));}
    function coil(x,ya,yb){
      var n=16,i;ctx.strokeStyle='#5b6670';ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x,ya);
      for(i=0;i<n;i++)ctx.lineTo(x+(i%2?-15:15),ya+(yb-ya)*(i+.5)/n);
      ctx.lineTo(x,yb);ctx.stroke();
    }
    api.slider('🍎 Load hanging on the spring',0,14,4,1,function(v){st.load=v;},function(v){return v+' N';});
    api.button('✏️ Plot this point',function(){
      var F=st.load;
      st.pts=st.pts.filter(function(p){return p.F!==F;});st.pts.push({F:F,x:ext(F)});
      st.pts.sort(function(a,b){return a.F-b.F;});
    },'go');
    api.button('🧽 Clear graph',function(){st.pts=[];});
    bSp=api.button('🔁 Spring: 🟢 medium',function(){st.sp=1-st.sp;st.pts=[];lab();});
    api.onReset(function(){st.pts=[];st.sp=0;lab();});
    api.onTick(function(dt){
      var tg=ext(st.load);
      st.vel+=(220*(tg-st.disp)-14*st.vel)*dt;st.disp+=st.vel*dt;
    });
    api.onDraw(function(){
      var tg=ext(st.load),yb=Y0+L0*PXC+st.disp*PXC,hh=20+st.load*1.2,i,c,y,gx=function(v){return OX+v/XM*GW;},gy=function(v){return OY-v/YM*GH;};
      skyBg();
      /* hook, spring, hanging weight */
      ctx.fillStyle='#6a7886';rr2(18,8,92,12,4);ctx.fill();line2(64,20,64,Y0,'#5b6670',3);
      coil(64,Y0,yb);line2(64,yb,64,yb+12,'#5b6670',3);
      if(st.load>0){ctx.fillStyle='#ffb64d';rr2(42,yb+12,44,hh,6);ctx.fill();ctx.strokeStyle='#c98d4a';ctx.lineWidth=2;ctx.stroke();txt(st.load+' N',64,yb+12+hh/2+6,18,'#17395c','center');}
      /* ruler */
      ctx.fillStyle='#fff3c9';ctx.fillRect(118,Y0+L0*PXC,22,12*PXC+4);ctx.strokeStyle='#c9a64d';ctx.lineWidth=2;ctx.strokeRect(118,Y0+L0*PXC,22,12*PXC+4);
      txt('cm',129,Y0+L0*PXC-6,18,'#46647f','center');
      for(c=0;c<=12;c++){y=Y0+L0*PXC+c*PXC;line2(118,y,c%2?127:135,y,'#17395c',2);if(c%2===0)txt(String(c),145,y+6,18,'#17395c','left');}
      line2(64,yb,118,yb,'#e2574c',2,[4,3]);circ(118,yb,4,'#e2574c');
      /* numbers */
      panel(176,36,104,84);
      txt('load: '+st.load+' N',184,60,18,'#17395c','left');txt('stretch:',184,84,18,'#17395c','left');txt(nf(tg,1)+' cm',184,108,20,'#9a2a20','left');
      /* graph */
      for(i=0;i<=3;i++){line2(OX,gy(i*5),OX+GW,gy(i*5),'#dbe7f1',1);txt(String(i*5),OX-8,gy(i*5)+6,18,'#46647f','right');}
      for(i=0;i<=3;i++){line2(gx(i*4),OY,gx(i*4),OY-GH,'#dbe7f1',1);txt(String(i*4),gx(i*4),OY+22,18,'#46647f','center');}
      line2(OX,OY-GH,OX,OY,'#17395c',2);line2(OX,OY,OX+GW,OY,'#17395c',2);
      txt('load (N)',OX,30,18,'#46647f','left');txt('stretch (cm)',OX+GW/2,326,18,'#46647f','center');
      if(st.pts.length>1){ctx.strokeStyle='#f2a33c';ctx.lineWidth=3;ctx.beginPath();st.pts.forEach(function(p,j){var X=gx(Math.min(p.x,XM)),Y=gy(p.F);if(j===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y);});ctx.stroke();}
      st.pts.forEach(function(p){circ(gx(Math.min(p.x,XM)),gy(p.F),5,'#e2574c');});
      circ(gx(Math.min(tg,XM)),gy(st.load),8,null,'#3f87c9',3);
      var cap='Load '+st.load+' N stretches the spring by '+nf(tg,1)+' cm.';
      if(st.load>0)cap+=' Load ÷ stretch = '+nf(st.load/tg,1)+' N for each cm.';
      if(st.load>LIM)cap+=' Not steady any more!';
      api.caption(cap);
    });
  },
  reveal:'You pulled on a {{spring}}. A force can change the shape or size of an object, and this one made it longer.\n\nThe weight you hang on the spring is the {{load}}. How much longer the spring gets is the {{extension}}.\n\nYou found a pattern. Double the load and the extension doubles. This is {{hookes-law}}. How stiff a spring is has its own name, the {{spring-constant}}. A stiff spring has a big one.\n\nThen the pattern broke. With a heavy load, the dots stopped making a straight line. That point is the {{limit-of-proportionality}}.',
  story:{title:'The Mango-Weigh-o-Matic',text:'The market was full of mangoes, and Khala Zara had a plan.\n\n“I shall invent a mango scale,” she said, “from a long {{spring}} out of my junk box!”\n\nShe hung the spring from a hook. She hung one mango on it. The spring stretched by 2 centimetres.\n\n“Two mangoes,” she said. The spring stretched by 4 centimetres. Three mangoes made 6.\n\n“Double the {{load}}, double the {{extension}}!” cried Noor, who loved a good pattern. “It is {{hookes-law}}!”\n\n“Hooke’s what?” asked Sami. He was already hanging a fourth mango, a fifth, a sixth...\n\n“Careful,” said Khala Zara. “Every spring has a limit.”\n\nToo late. By the tenth mango, the spring was behaving very strangely. Each new mango made it stretch more and more. It dangled there, long and floppy, like a sad noodle.\n\n“You have gone past the {{limit-of-proportionality}},” said Khala Zara. “That is a very grand way of saying: you have broken my scale.”\n\nNoor, who had just finished her book about a giant peach, sighed. “A peach as big as a house would need a spring as big as a house.”\n\nMr Gurgle landed on the mango pile and took a large bite. The spring, free of its load at last, pinged back, a little bit tired but still alive.\n\n“Next time,” said Khala Zara, “we use a bigger spring. And fewer pigeons.”'},
  inside:{title:'Load, stretch and slope',text:'In a school lab, you hang masses on a spring one at a time. Each time, you measure the extension with a ruler: <b>new length − original length</b>. Then you plot a <b>load–extension graph</b>, with load (N) up the side and extension (cm) along the bottom.\n\nBelow the {{limit-of-proportionality}}, the dots make a straight line through the origin. That is {{hookes-law}}: <b>F = kx</b>.\n\nThe {{spring-constant}} k is the slope of the line: <b>k = F ÷ x</b>. Example: a load of 6 N gives 3 cm of extension. So k = 6 ÷ 3 = 2 N for each cm (that is 200 N/m). A stiffer spring has a bigger k and a steeper line.\n\nPast the limit, the line bends: the spring stretches more for each extra newton.\n\nA spring is elastic: it springs back when you take the force away. Forces can also squash, bend or twist things, so a force can change the size and shape of an object.'},
  challenge:{text:'Plot at least <b>six points</b>, including some at 12 N or more. Then set the load slider to the <b>biggest load that is still on the straight line</b>, where the line starts to bend.',
    hint:'Plot a dot for loads from 0 N up to 14 N. Look for the place where the dots stop making a straight line. Put the slider there.',
    check:function(api){var s=api.state,mx=0;if(!s.pts||s.pts.length<6)return false;s.pts.forEach(function(p){mx=Math.max(mx,p.F);});return mx>=12&&Math.abs(s.load-10)<=1;}},
  checks:[
    {q:'A spring stretches 2 cm with a load of 4 N. How far will it stretch with 8 N, if Hooke’s law still works?',opts:['2 cm','8 cm','4 cm'],a:2,why:'Double the load, double the extension: 2 cm × 2 = 4 cm.'},
    {q:'A load of 10 N stretches a spring by 5 cm. What is the spring constant?',opts:['0.5 N per cm','2 N per cm','50 N per cm'],a:1,why:'k = F ÷ x = 10 ÷ 5 = 2 N for each centimetre.'},
    {q:'On a load–extension graph the line starts to bend. What does that tell you?',opts:['The spring has passed its limit of proportionality','The spring has become lighter','The ruler is broken'],a:0,why:'Past the limit of proportionality, the extension is no longer in step with the load.'}
  ],
  home:'Ask a grown-up to take the spring out of an old ballpoint pen. Hang a small paper cup from it, and add one coin at a time. Measure the spring’s length each time with a ruler. Does every coin stretch it by the same amount?',
  dinner:'Which things at home use springs? What would go wrong if a spring was stretched too far?'});

PL.disc({id:'friction-drag',room:'1.5',icon:'🛷',title:'Slippery or Sticky?',minutes:12,
  words:['friction','lubricant','drag','air-resistance','streamlined'],
  cover:['1.5.6','1.5.7','1.5.8'],
  spark:'Push a block along ice, wood and carpet. Which surface lets it slide the furthest? Then try the oil can! Next, visit the second lab. Pull a card through air, then through water. Is it easier or harder? Does the shape matter?',
  sim:function(api){
    var st=api.state,G=10,MASS=2,PX=36,MU=[.05,.35,.7],SN=['🧊 Ice','🪵 Wood','🧶 Carpet'],bSurf,bOil,bMed,bShape;
    st.scene=0;st.surf=0;st.oil=false;st.v0=4;st.vs=4;st.x=0;st.v=0;st.run=false;st.done=false;st.dist=0;st.best=0;st.heat=0;
    st.med=0;st.shape=0;st.sp=2;st.t=0;
    function mu(){var m=MU[st.surf];return st.oil?m*(st.surf===0?.4:.3):m;}
    function clearBlock(){st.x=0;st.v=0;st.run=false;st.done=false;st.dist=0;st.heat=0;}
    function drag(){var rho=st.med?1000:1.2,cd=st.shape?.4:1.1;return .5*rho*cd*.01*st.sp*st.sp;}
    function fs(F){return F>=10?nf(F,0):(F>=1?nf(F,1):(F>=.1?nf(F,2):nf(F,3)));}
    function lab(){relabel(bSurf,'Surface: '+SN[st.surf]);relabel(bOil,'🛢️ Oil: '+(st.oil?'ON':'off'));relabel(bMed,'Fluid: '+(st.med?'💧 water':'💨 air'));relabel(bShape,'Card: '+(st.shape?'🔺 pointed':'▮ flat'));}
    api.button('🏠 Floor lab',function(){st.scene=0;});
    api.button('🌊 Water and air lab',function(){st.scene=1;});
    bSurf=api.button('Surface: 🧊 Ice',function(){st.surf=(st.surf+1)%3;clearBlock();lab();});
    bOil=api.button('🛢️ Oil: off',function(){st.oil=!st.oil;clearBlock();lab();});
    api.button('🛷 Push!',function(){clearBlock();st.scene=0;st.vs=st.v0;st.v=st.v0;st.run=true;},'go');
    bMed=api.button('Fluid: 💨 air',function(){st.med=1-st.med;lab();});
    bShape=api.button('Card: ▮ flat',function(){st.shape=1-st.shape;lab();});
    api.slider('🛷 Floor lab: starting speed',1,6,4,.5,function(v){st.v0=v;},function(v){return v+' m/s';});
    api.slider('🌊 Water and air lab: pulling speed',.5,3,2,.5,function(v){st.sp=v;},function(v){return v+' m/s';});
    api.slowBtn();
    api.onReset(function(){clearBlock();st.surf=0;st.oil=false;st.med=0;st.shape=0;lab();});
    api.onTick(function(dt){
      var nv;
      if(st.scene===1){st.t+=dt;return;}
      if(!st.run)return;
      nv=Math.max(0,st.v-mu()*G*dt);
      st.x+=(st.v+nv)/2*dt;st.v=nv;
      st.heat=st.vs>0?1-(nv*nv)/(st.vs*st.vs):0;
      if(nv<=0){st.run=false;st.done=true;st.dist=st.x;if(st.x>st.best)st.best=st.x;}
    });
    function floorDraw(){
      var cam=Math.max(0,st.x-6),bx=60+(st.x-cam)*PX,w,sx,i,j,al,g,F=mu()*MASS*G,cap;
      skyBg();cloud(80,34,.9);cloud(330,56,.8);
      ctx.fillStyle=['#cfeaf7','#c98d4a','#b8554f'][st.surf];ctx.fillRect(0,232,520,68);
      ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillRect(0,300,520,40);
      if(st.surf===0){for(w=Math.floor(cam)-1;w<cam+16;w++){sx=60+(w-cam)*PX;line2(sx+4,244,sx+18,258,'rgba(255,255,255,.95)',3);line2(sx+20,268,sx+30,278,'rgba(255,255,255,.85)',2);}}
      else if(st.surf===1){for(w=Math.floor(cam)-1;w<cam+16;w++){sx=60+(w-cam)*PX;line2(sx,232,sx,300,'#9a6a35',2);}line2(0,266,520,266,'#9a6a35',1);}
      else{ctx.fillStyle='#8f3a36';for(j=0;j<4;j++)for(i=0;i<46;i++)ctx.fillRect(((i*12-cam*PX)%552+552)%552-12,240+j*16+(i%2)*6,6,3);}
      if(st.oil){ctx.fillStyle='rgba(40,30,10,.3)';ctx.fillRect(0,232,520,9);for(w=Math.floor(cam)-1;w<cam+16;w++){sx=60+(w-cam)*PX;line2(sx+6,235,sx+22,235,'rgba(255,240,170,.95)',2);}}
      line2(0,232,520,232,'#17395c',3);
      for(w=Math.floor(cam)-1;w<cam+16;w++){
        if(w<0)continue;sx=60+(w-cam)*PX;line2(sx,300,sx,w%5===0?318:309,'#17395c',2);
        if(w%5===0)txt(w+' m',sx,336,18,'#17395c','center');
      }
      sx=60+(12-cam)*PX;
      if(sx>-40&&sx<540){line2(sx,160,sx,232,'#17395c',3);ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(sx,160);ctx.lineTo(sx+30,172);ctx.lineTo(sx,184);ctx.closePath();ctx.fill();txt('12 m',sx+4,152,18,'#17395c','left');}
      if(st.run&&st.v>.05){
        al=Math.min(.85,mu()*st.v*.25+.12);g=ctx.createRadialGradient(bx,232,2,bx,232,46);g.addColorStop(0,'rgba(255,140,40,'+al+')');g.addColorStop(1,'rgba(255,140,40,0)');
        ctx.fillStyle=g;ctx.fillRect(bx-50,190,100,60);
      }
      ctx.fillStyle='#f0b65a';rr2(bx-24,202,48,30,6);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2.5;ctx.stroke();
      txt('2 kg',bx,224,18,'#17395c','center');
      if(st.run&&st.v>.05){
        arrow(bx+27,214,bx+27+10+st.v*12,214,'#e2a02c',5);
        arrow(bx-27,228,bx-27-(14+F*4),228,'#e2574c',5);
      }
      panel(6,6,216,104);
      txt('speed: '+nf(st.v,1)+' m/s',16,30,18,'#17395c','left');
      txt('distance: '+nf(st.x,1)+' m',16,52,18,'#17395c','left');
      txt('rubbing: '+fs(F)+' N',16,74,18,'#9a2a20','left');
      txt('heat made',16,98,18,'#17395c','left');
      ctx.fillStyle='#ffe3cf';rr2(112,88,100,12,6);ctx.fill();
      if(st.heat>0.02){ctx.fillStyle='#e8672c';rr2(112,88,Math.max(12,100*st.heat),12,6);ctx.fill();}
      if(st.run)cap='Sliding on '+SN[st.surf].split(' ')[1].toLowerCase()+(st.oil?' with oil':'')+'. The rubbing force is '+fs(F)+' N. It slows the block and makes heat.';
      else if(st.done)cap='It stopped after '+nf(st.dist,1)+' m on '+SN[st.surf].split(' ')[1].toLowerCase()+(st.oil?' with oil':'')+'.'+(st.dist>=12?' It went past the flag!':'');
      else cap='Choose a surface, then press Push!';
      api.caption(cap);
    }
    function fluidDraw(){
      var F=drag(),cx=110+((st.t*st.sp*60)%290),cy=190,L=24+18*Math.log(1+F*20)/Math.LN10,i,g;
      skyBg();
      if(st.med){g=ctx.createLinearGradient(0,96,0,290);g.addColorStop(0,'#8ccdf0');g.addColorStop(1,'#4a9fd6');ctx.fillStyle=g;}
      else ctx.fillStyle='rgba(255,255,255,.6)';
      rr2(24,96,472,194,10);ctx.fill();ctx.strokeStyle='#6f9bbd';ctx.lineWidth=3;ctx.stroke();
      txt(st.med?'💧 water':'💨 air',36,124,20,'#17395c','left');
      line2(24,78,496,78,'#6a7886',5);
      ctx.fillStyle='#ffb64d';rr2(cx-20,66,40,24,6);ctx.fill();ctx.strokeStyle='#c98d4a';ctx.lineWidth=2;ctx.stroke();
      line2(cx,90,cx,cy-35,'#6a7886',3);
      ctx.strokeStyle='rgba(23,57,92,.4)';ctx.lineWidth=2;
      if(st.shape===0){
        for(i=0;i<4;i++){ctx.beginPath();ctx.arc(cx-28-i*18,cy+(i%2?-20:20),7+i*2,0,Math.PI*1.6);ctx.stroke();}
        ctx.fillStyle='#e2574c';rr2(cx-5,cy-35,10,70,3);ctx.fill();
      }else{
        for(i=-2;i<=2;i++)line2(Math.max(32,cx-100),cy+i*16,cx-8,cy+i*16,'rgba(23,57,92,.3)',2);
        ctx.fillStyle='#3f87c9';ctx.beginPath();ctx.moveTo(cx+40,cy);ctx.quadraticCurveTo(cx+4,cy-34,cx-8,cy-35);ctx.lineTo(cx-8,cy+35);ctx.quadraticCurveTo(cx+4,cy+34,cx+40,cy);ctx.closePath();ctx.fill();
      }
      arrow(cx+24,50,cx+24+L,50,'#5fa84f',6);txt('pull',cx+24+L/2,36,18,'#3f6a32','center');
      arrow(cx-14,252,cx-14-L,252,'#e2574c',6);txt('push back',cx-14-L/2,278,18,'#9a2a20','center');
      txt('pull = push back = '+fs(F)+' N',260,320,22,'#17395c','center');
      api.caption('The '+(st.med?'water':'air')+' pushes back on the '+(st.shape?'pointed':'flat')+' card with '+fs(F)+' N at '+st.sp+' m/s. You pull with the same force to keep it steady. (The arrows are squeezed to fit, so read the number!)');
    }
    api.onDraw(function(){if(st.scene===1)fluidDraw();else floorDraw();});
  },
  reveal:'Rubbing between two solid surfaces is called {{friction}}. It pushes against the sliding, and it makes heat. Rough carpet has lots of friction. Smooth ice has very little. A slippery liquid such as oil, called a {{lubricant}}, helps surfaces slide past each other.\n\nAir and water push back too. That push back is {{drag}}. In air we call it {{air-resistance}}. Drag gets bigger when you go faster, and it is much bigger in water than in air.\n\nA smooth, pointed shape lets air or water slide past with less drag. That shape is {{streamlined}}.',
  story:{title:'Noor Goes Skating (Without Skates)',text:'It was monsoon season, and a bottle of cooking oil had tipped over in Khala Zara’s kitchen. The tiles shone like a skating rink.\n\n“Do not walk there!” called Khala Zara.\n\nToo late. Noor was already in the doorway, in her socks.\n\n“Whoooosh!” On the dry tiles her socks gripped well. The {{friction}} between socks and floor kept her slow. But on the oily patch, the oil worked as a {{lubricant}}. The two surfaces hardly rubbed at all, and Noor slid across the kitchen like a runaway rickshaw.\n\nShe slid past Sami, past Biscuit and past the chai kettle. She stopped only when she reached the big woollen rug. Her socks grabbed the wool, and Noor stopped with a small, surprised “oof”.\n\n“Look!” cried Sami, rubbing his hands. “Friction makes things warm!”\n\nOutside, the rain had made a puddle in the courtyard, so the children raced paper boats. Sami’s boat was flat at the front. Noor’s was folded to a sharp point. They gave both boats the same push. Noor’s glided much further.\n\n“It is {{streamlined}},” said Noor smugly. “The water slides past it, so there is less {{drag}}.”\n\n“Is that why cyclists crouch down?” asked Sami.\n\n“Yes. The air pushes back too. That is {{air-resistance}}.”\n\nMr Gurgle, who was standing in the puddle, gave them both a very grumpy look.'},
  inside:{title:'Friction, oil and drag',text:'<b>Friction</b> is a force between two surfaces that touch. It tries to stop them sliding, so it always points <i>against</i> the movement. It also makes heat: rub your hands together fast and feel it.\n\nFriction is not always bad. Without it you could not walk, and bicycle tyres and brakes would not grip.\n\nA <b>lubricant</b> such as oil goes between the surfaces, so they slip past each other. That means less friction and less wear.\n\n<b>Drag</b> is the same idea in a liquid or a gas: the object must push the air or water out of the way. Drag grows with speed (doubling the speed gives about four times the drag). It is bigger in water, because a litre of water is far heavier than a litre of air. Streamlined shapes cut it down.\n\nIn the water and air lab, you pull the card at a steady speed. Your pull and the drag are {{balanced}}, so the speed stays the same.\n\nWhat if? A feather and a hammer fall together on the Moon, where there is no air at all.'},
  challenge:{text:'Make the block slide <b>past the 12 m flag</b>. Choose a surface, and use the oil if you need to. Press <b>Push!</b> and wait for it to stop.',
    hint:'Which surface has the least friction? Try a faster start too. Oil helps surfaces to slip past each other.',
    check:function(api){return api.state.best>=12;}},
  checks:[
    {q:'On which surface does a sliding block stop in the shortest distance?',opts:['Smooth ice','Rough carpet','Oiled wood'],a:1,why:'Carpet has the most friction, so it slows the block fastest.'},
    {q:'Why do we put oil on a squeaky bicycle chain?',opts:['To make it heavier','To make the friction bigger','To make the friction smaller'],a:2,why:'Oil is a lubricant. It lets the metal parts slip past each other.'},
    {q:'A cyclist crouches low and wears a smooth, pointed helmet. What does this reduce?',opts:['Air resistance','The weight of the bike','Friction in the brakes'],a:0,why:'A smaller, smoother shape lets the air slide past, so there is less air resistance.'}
  ],
  home:'Rub your hands together slowly, then very fast, then press hard. When do they get warmest? Next, slide a book across a table, and then across a towel. Which stops sooner, and why?',
  dinner:'Why do swimmers wear smooth, tight suits and cyclists crouch low? What would happen to cars if there were no friction on the road?'});

PL.disc({id:'rocket-launch',room:'1.5',icon:'🚀',title:'Rocket Launch',minutes:12,
  words:['thrust','newtons-second-law','inertia'],
  cover:['1.5.11','1.5.5'],
  spark:'You are the launch chief! Slide to choose how heavy the rocket is and how hard its engine pushes. Press <b>Fire!</b> The engine burns for 2 seconds. Can you make it rise? How high can you go? What happens when it is heavier?',
  sim:function(api){
    var st=api.state,G=10,BURN=2,STEPS=[5,10,20,50,100,200,500,1000];
    st.mSet=4;st.TSet=60;st.ph=0;st.y=0;st.v=0;st.t=0;st.peak=0;st.mF=4;st.TF=60;st.ok30=false;
    function reset(){st.ph=0;st.y=0;st.v=0;st.t=0;st.peak=0;}
    function launch(){st.mF=st.mSet;st.TF=st.TSet;st.ph=1;st.t=0;st.y=0;st.v=0;st.peak=0;}
    function rocket(x,yb,flame){
      if(flame>0){
        ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.moveTo(x-9,yb);ctx.lineTo(x,yb+12+flame);ctx.lineTo(x+9,yb);ctx.closePath();ctx.fill();
        ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(x-5,yb);ctx.lineTo(x,yb+6+flame*.6);ctx.lineTo(x+5,yb);ctx.closePath();ctx.fill();
      }
      ctx.fillStyle='#e2574c';
      ctx.beginPath();ctx.moveTo(x-12,yb-6);ctx.lineTo(x-23,yb+4);ctx.lineTo(x-12,yb-20);ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.moveTo(x+12,yb-6);ctx.lineTo(x+23,yb+4);ctx.lineTo(x+12,yb-20);ctx.closePath();ctx.fill();
      ctx.fillStyle='#f4f7fb';rr2(x-12,yb-52,24,52,8);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(x-12,yb-44);ctx.quadraticCurveTo(x,yb-82,x+12,yb-44);ctx.closePath();ctx.fill();
      circ(x,yb-30,6,'#bfe6ff','#17395c',2);
    }
    api.slider('⚖️ Rocket mass',2,10,4,1,function(v){st.mSet=v;},function(v){return v+' kg';});
    api.slider('🔥 Engine push',0,150,60,5,function(v){st.TSet=v;},function(v){return v+' N';});
    api.button('🚀 Fire!',launch,'go');
    api.button('↺ Reset',reset);
    api.slowBtn();
    api.onReset(reset);
    api.onTick(function(dt){
      var m,W,T,R,a;
      if(st.ph===0||st.ph===3)return;
      st.t+=dt;m=st.mF;W=m*G;T=st.ph===1?st.TF:0;
      if(st.ph===1&&st.t>=BURN){st.ph=2;T=0;}
      R=T-W;a=R/m;
      if(st.y<=0&&st.v<=0&&R<=0){st.y=0;st.v=0;if(st.ph===2)st.ph=3;return;}
      st.v+=a*dt;st.y+=st.v*dt;
      if(st.y>st.peak)st.peak=st.y;
      if(st.peak>=30&&m>=5)st.ok30=true;
      if(st.y<=0&&st.v<0){st.y=0;st.v=0;st.ph=3;}
    });
    api.onDraw(function(){
      var m=st.ph===0?st.mSet:st.mF,Td=st.ph===0?st.TSet:(st.ph===1?st.TF:0),W=m*G,R=Td-W,hold=(st.y<=0&&st.v<=0&&R<=0),a=hold?0:R/m,
          view=Math.max(30,st.peak*1.15),sc=250/view,gy=300,ry=gy-st.y*sc,i,step=1000,h,yy,ym,cap,ov;
      skyBg();
      ctx.fillStyle='rgba(23,57,92,'+Math.min(.5,st.y/300)+')';ctx.fillRect(0,0,520,340);
      [8,20,45,90,180].forEach(function(al){var cy=gy-al*sc;if(cy>20&&cy<290)cloud((al*37)%360+130,cy,.8);});
      for(i=0;i<STEPS.length;i++){if(view/STEPS[i]<=6){step=STEPS[i];break;}}
      for(h=step;h<view;h+=step){yy=gy-h*sc;line2(474,yy,512,yy,'#17395c',2);txt(h+' m',470,yy+6,18,'#17395c','right');}
      grassGround(gy);ctx.fillStyle='#6a7886';rr2(300,gy-6,80,10,4);ctx.fill();
      rocket(340,ry-6,(st.ph===1&&Td>0)?Td*.2:0);
      ym=ry-6-26;
      if(Td>0)arrow(364,ym,364,ym-Math.max(10,Td*.4),'#e2574c',5);
      arrow(316,ym,316,ym+Math.max(10,W*.4),'#3f87c9',5);
      panel(6,6,240,150);
      txt('🔥 engine push: '+Td+' N',14,28,18,'#b3392f','left');
      txt('⬇ weight: '+W+' N',14,50,18,'#245f9a','left');
      if(hold)ov='➜ overall: 0 N';else ov='➜ overall: '+Math.abs(R)+' N '+(R>0?'up':'down');
      txt(ov,14,72,18,'#3f6a32','left');
      txt('mass: '+m+' kg',14,94,18,'#17395c','left');
      txt('acceleration: '+nf(Math.abs(a),1)+' m/s²',14,116,18,'#17395c','left');
      txt('height: '+nf(st.y,1)+' m',14,138,18,'#17395c','left');
      if(st.ph===0)cap=R<=0?'Not enough push yet: the engine pushes with '+Td+' N but the rocket weighs '+W+' N. It would just sit on the pad.':'If you fire now, the overall force is '+R+' N up, so the acceleration is '+R+' ÷ '+m+' = '+nf(a,1)+' m/s². Press Fire!';
      else if(st.ph===1)cap=hold?'The engine pushes with '+Td+' N, but the weight is '+W+' N. The ground holds the rocket down on the pad.':'Engine on! Overall force '+R+' N up, so acceleration = '+R+' ÷ '+m+' = '+nf(a,1)+' m/s². Speed: '+nf(st.v,1)+' m/s.';
      else if(st.ph===2)cap='Engine off. Only the weight is left ('+W+' N down), so the rocket slows down, stops, then falls.';
      else cap=st.peak>.05?'Touchdown! The highest point was '+nf(st.peak,1)+' m.':'The rocket never left the ground. Try more push, or a lighter rocket.';
      api.caption(cap);
    });
  },
  reveal:'The engine’s push is called {{thrust}}. Gravity pulls the rocket down with its weight. The rocket only rises when the thrust is <b>bigger</b> than the weight.\n\nThe leftover push is the {{resultant-force}}. It makes the rocket speed up. That is {{acceleration}}. A bigger resultant force gives a bigger acceleration.\n\nA heavy rocket is harder to speed up. It has more {{inertia}}. Scientists wrote this rule down as {{newtons-second-law}}: <b>force = mass × acceleration</b>, or F = ma. The acceleration points the same way as the force.',
  story:{title:'The Fizzy Lifting Rocket',text:'“In my favourite chocolate book,” said Noor dreamily, “there is a fizzy drink that lifts you up to the ceiling. Could that be true?”\n\n“Let us find out,” said Khala Zara, who never refused an experiment. She stretched a long string across the rooftop and slid a drinking straw onto it. Then she taped a blown-up balloon to the straw. “Behold! The Balloon Rocket 3000.”\n\nShe let go of the balloon’s neck. Air rushed out of the back. That push is called {{thrust}}, and it zoomed the balloon along the string.\n\n“Now,” said Khala Zara, “Sami, add three paper clips.”\n\nThe rocket was slower. “Thirty paper clips.” Now it crawled like a tired snail.\n\n“Same thrust, but more mass,” said Khala Zara. “Heavy things have more {{inertia}}. They are lazy about speeding up. That is {{newtons-second-law}}: force equals mass times acceleration. For the same push, a bigger mass means a smaller acceleration.”\n\n“So a fizzy drink would need a thrust bigger than my weight,” said Noor slowly. “About 300 newtons.”\n\n“Exactly. A few burps will not do it.”\n\nMr Gurgle, who had been listening, hopped onto the balloon for a ride. The rocket did not move at all.\n\n“Too much mass,” said Noor. Mr Gurgle looked insulted. He also looked sorry that he had eaten that second samosa.'},
  inside:{title:'F = ma with numbers',text:'The equation is <b>F = ma</b>. F is the resultant force in newtons (N). m is the mass in kilograms (kg). a is the acceleration in metres per second squared (m/s²). Turn it round: <b>a = F ÷ m</b>.\n\nOne newton is the force that gives a mass of 1 kg an acceleration of 1 m/s².\n\nExample from the sim: mass 4 kg, thrust 60 N. Gravity pulls about 10 N on every kilogram (9.8 N/kg to be exact), so the weight is 4 × 10 = 40 N. The resultant force is 60 − 40 = <b>20 N upwards</b>. So a = 20 ÷ 4 = <b>5 m/s² upwards</b>.\n\nThe acceleration always points the <b>same way</b> as the resultant force. When the engine stops, only the weight is left: 40 N down. So a = 40 ÷ 4 = 10 m/s² <i>downwards</i>.\n\nWhat if thrust equals weight? The resultant force is zero, so there is no acceleration. (This sim has no air, so there is no air resistance.)'},
  challenge:{text:'Launch a rocket with a mass of <b>5 kg or more</b> so that it climbs to <b>30 metres</b> or higher.',
    hint:'A 5 kg rocket weighs 50 N, so the thrust must beat that. A bigger resultant force gives a bigger acceleration. Try a thrust near 100 N.',
    check:function(api){return !!api.state.ok30;}},
  checks:[
    {q:'A rocket weighs 40 N. Its engine pushes up with 60 N. What is the resultant force?',opts:['100 N upwards','20 N upwards','20 N downwards'],a:1,why:'Subtract the weight from the thrust: 60 − 40 = 20 N, and the thrust is bigger, so it points up.'},
    {q:'The same engine is used on a light rocket and on a heavy rocket. Which one speeds up more?',opts:['The light rocket','The heavy rocket','They speed up the same'],a:0,why:'a = F ÷ m. The same force on a smaller mass gives a bigger acceleration.'},
    {q:'A trolley has a mass of 2 kg. A resultant force of 10 N pushes it. What is its acceleration?',opts:['0.2 m/s²','20 m/s²','5 m/s²'],a:2,why:'a = F ÷ m = 10 ÷ 2 = 5 metres per second squared.'}
  ],
  home:'Ask a grown-up to help. Tie a string across a room and thread a drinking straw onto it. Tape a blown-up balloon to the straw, then let the air go. Now tape a coin to the balloon and try again. Which run speeds up more?',
  dinner:'Why is it harder to start pushing a full shopping trolley than an empty one? Is it harder to stop it too?'});

PL.disc({id:'seesaw-moments',room:'1.5',icon:'⚖️',title:'Balance the Seesaw',minutes:12,
  words:['moment','pivot','clockwise','anticlockwise','principle-of-moments','equilibrium'],
  cover:['1.5.13','1.5.14','1.5.15','1.5.16','1.5.17','1.5.18'],
  spark:'A long plank rests on a block, like a seesaw. Drag the sandbags from the shelf onto the plank. Try heavy bags near the middle and light bags far out. Can you make the plank sit level? What do you notice?',
  sim:function(api){
    var st=api.state,PX=32,PVX=260,PVY=196,B=[],W=[10,10,20,20,30,30],COL={10:'#8ed17d',20:'#ffc965',30:'#ee7a6e'},i;
    for(i=0;i<6;i++)B.push({w:W[i],s:0});
    B[4].s=-4;
    st.B=B;st.drag=-1;st.px=0;st.py=0;st.ang=0;st.M2=0;st.nb=0;st.nl=0;st.nr=0;st.L=0;st.R=0;st.tot=0;
    function sums(){
      var l=0,r=0,nl=0,nr=0,m2=0,t=0;
      B.forEach(function(b,k){
        if(k===st.drag||b.s===0)return;
        m2+=b.w*b.s;t+=b.w;
        if(b.s<0){l+=b.w*(-b.s)/2;nl++;}else{r+=b.w*b.s/2;nr++;}
      });
      st.M2=m2;st.L=l;st.R=r;st.nl=nl;st.nr=nr;st.nb=nl+nr;st.tot=t;
    }
    function pos(k){
      var b=B[k],a=st.ang,lx,ly=-20;
      if(k===st.drag)return {x:st.px,y:st.py};
      if(b.s===0)return {x:70+k*76,y:306};
      lx=b.s*PX;
      return {x:PVX+lx*Math.cos(a)-ly*Math.sin(a),y:PVY+lx*Math.sin(a)+ly*Math.cos(a)};
    }
    function occ(s){return B.some(function(b,k){return k!==st.drag&&b.s===s;});}
    function bagDraw(x,y,w,rot){
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      ctx.fillStyle=COL[w];rr2(-15,-14,30,28,7);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      txt(String(w),0,6,18,'#17395c','center');
      ctx.restore();
    }
    function clearAll(){B.forEach(function(b){b.s=0;});st.drag=-1;}
    sums();
    api.button('🧹 Take all bags off',clearAll);
    api.button('↺ Start again',function(){clearAll();B[4].s=-4;});
    api.onReset(function(){clearAll();B[4].s=-4;});
    api.onPointer({
      down:function(x,y){
        var k,p;
        for(k=B.length-1;k>=0;k--){p=pos(k);if(Math.abs(x-p.x)<=19&&Math.abs(y-p.y)<=19){st.drag=k;B[k].s=0;st.px=x;st.py=y;return;}}
      },
      move:function(x,y){if(st.drag>=0){st.px=x;st.py=y;}},
      up:function(x,y){
        var k=st.drag,sl,d;
        if(k<0)return;
        st.drag=-1;
        if(y<252&&Math.abs(x-PVX)<=6.5*PX){
          sl=Math.round((x-PVX)/PX);if(sl===0)sl=x>=PVX?1:-1;sl=clamp(sl,-6,6);
          for(d=0;d<=12;d++){
            if(sl+d<=6&&sl+d!==0&&!occ(sl+d)){B[k].s=sl+d;break;}
            if(sl-d>=-6&&sl-d!==0&&!occ(sl-d)){B[k].s=sl-d;break;}
          }
        }
      }
    });
    api.onTick(function(dt){
      var tg;
      sums();
      tg=clamp(st.M2/2*.4,-14,14)*Math.PI/180;
      st.ang+=(tg-st.ang)*(1-Math.exp(-7*dt));
    });
    api.onDraw(function(){
      var a=st.ang,k,p,s,bal=st.M2===0&&st.nb>0,cap,stat;
      skyBg();cloud(60,60,.9);cloud(420,80,.8);
      grassGround(262);
      ctx.fillStyle='#8a93a1';ctx.beginPath();ctx.moveTo(PVX,PVY+6);ctx.lineTo(PVX-32,262);ctx.lineTo(PVX+32,262);ctx.closePath();ctx.fill();
      ctx.save();ctx.translate(PVX,PVY);ctx.rotate(a);
      ctx.fillStyle='#b98046';rr2(-208,-6,416,12,5);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2;ctx.stroke();
      for(s=-6;s<=6;s++){if(s===0)continue;line2(s*PX,-6,s*PX,-1,'#8a5a2b',2);if(s%2===0)txt(Math.abs(s)/2+' m',s*PX,28,18,'#17395c','center');}
      ctx.restore();
      circ(PVX,PVY,5,'#17395c');
      if(st.tot>0){arrow(PVX,258,PVX,258-Math.min(46,10+st.tot*.4),'#5fa84f',5);txt('pushes up '+st.tot+' N',PVX+40,254,18,'#17395c','left');}
      panel(10,272,500,62,'rgba(255,253,246,.95)');
      txt('weights in newtons (N): drag a bag onto the plank',260,292,18,'#46647f','center');
      for(k=0;k<B.length;k++){if(k===st.drag)continue;p=pos(k);bagDraw(p.x,p.y,B[k].w,B[k].s===0?0:a);}
      if(st.drag>=0)bagDraw(st.px,st.py,B[st.drag].w,0);
      txt('turn on left: '+st.L+' N m',10,26,18,'#245f9a','left');
      txt('turn on right: '+st.R+' N m',510,26,18,'#9a2a20','right');
      if(st.nb===0)stat='The plank is empty.';
      else if(bal)stat='✔ Level! Both sides turn the same.';
      else stat=st.M2<0?'The left side goes down.':'The right side goes down.';
      txt(stat,260,60,20,bal?'#3f6a32':'#17395c','center');
      if(st.nb===0)cap='Drag a sandbag onto the plank. Each bag turns the plank by its weight × its distance from the middle.';
      else cap='The left side turns with '+st.L+' N m. The right side turns with '+st.R+' N m.'+(bal?' They match, so the plank is level. The block pushes up with '+st.tot+' N, the same as the weight of the bags (the plank is very light).':'');
      api.caption(cap);
    });
  },
  reveal:'A seesaw turns around a {{pivot}}. Each sandbag tries to turn the plank. Scientists call this turning effect the {{moment}} of a force. You work it out like this: <b>moment = force × distance from the pivot</b>. The unit is the newton metre (N m).\n\nA bag on the right turns the plank {{clockwise}}, the same way as a clock. A bag on the left turns it {{anticlockwise}}.\n\nThe plank is level when the two sides match: total clockwise moment = total anticlockwise moment. This is the {{principle-of-moments}}.\n\nWhen the plank is level, nothing is speeding up and nothing is turning. It is in {{equilibrium}}.',
  story:{title:'The Chai-Saw',text:'In the courtyard behind the workshop, Khala Zara laid a long plank across a brick and called it the Chai-Saw.\n\n“A seesaw turns around a {{pivot}},” she announced, pouring tea into three cups at once. “Today we balance a sack of mangoes against Sami.”\n\nThe sack weighed 200 N. Sami weighed 300 N, and he was very proud of it.\n\nSami sat 2 metres from the pivot. Noor dragged the sack to 3 metres on the other side. The plank wobbled once... and stayed perfectly level.\n\n“Why?” gasped Sami.\n\n“Every push has a {{moment}},” said Noor, who loved to show off. “Force times distance. Yours is 300 × 2 = 600 N m, {{anticlockwise}}. The sack’s is 200 × 3 = 600 N m, {{clockwise}}. The same number, so they cancel out!”\n\n“The {{principle-of-moments}},” nodded Khala Zara. “The plank is in {{equilibrium}}.”\n\nJust then Mr Gurgle swooped down and landed right on the brick. Everyone froze. Nothing tipped.\n\n“He is at the pivot,” said Noor. “Distance zero means moment zero. He cannot turn it at all.”\n\nMr Gurgle looked disappointed. He had been hoping to cause a disaster.\n\nBiscuit padded out and sat on top of the mango sack. Sami rose slowly into the air, a hand’s width, shouting “Whoa!”\n\n“Extra moment,” said Noor, and offered him a samosa.'},
  inside:{title:'Moments, step by step',text:'<b>Moment = force × perpendicular distance from the pivot</b>. In symbols, M = F × d. The unit is the newton metre (N m). The distance must be {{perpendicular}}: measured at a right angle to the line of the force. A bigger distance gives a bigger moment. That is why a door handle is far from the hinges.\n\nA balanced beam has <b>no resultant force</b> and <b>no resultant moment</b>. That is {{equilibrium}}. Here the block pushes up with a force equal to the total weight of the bags.\n\nSeveral bags? Add them up on each side. Example: 20 N at 1 m and 10 N at 3 m on the left makes 20 + 30 = 50 N m anticlockwise. A 25 N bag at 2 m on the right makes 50 N m clockwise. Balanced!\n\nTry it in a school lab: balance a metre rule on a pivot at its middle. Hang weights on both sides, move them until the rule is level, and measure each distance. Work out weight × distance for each. The two totals match.\n\nWe pretend the plank is very light. A heavy plank would add no moment either, because its weight acts at the middle, right over the pivot.'},
  challenge:{text:'Balance the plank using <b>three or more bags</b>, with <b>at least two bags on one side</b>.',
    hint:'Work out weight × distance for each bag. Make the left total equal the right total. For example, a 30 N bag 2 m away gives 60 N m.',
    check:function(api){var s=api.state;return s.M2===0&&s.nb>=3&&(s.nl>=2||s.nr>=2);}},
  checks:[
    {q:'A 20 N sandbag sits 3 m from the pivot. What is its moment?',opts:['23 N m','60 N m','6.7 N m'],a:1,why:'Moment = force × distance = 20 × 3 = 60 N m.'},
    {q:'A 40 N child sits 1 m left of the pivot. Where must a 20 N child sit on the right to balance?',opts:['1 m','4 m','2 m'],a:2,why:'40 × 1 = 40 N m on the left. On the right, 20 × 2 = 40 N m. They match.'},
    {q:'A plank has no resultant force and no resultant moment on it. We say it is in ...',opts:['equilibrium','a muddle','free fall'],a:0,why:'Equilibrium means all the forces and all the turning effects cancel out.'}
  ],
  home:'Balance a ruler on a pencil to make a mini seesaw. Put two coins on one side, 5 cm from the middle. Where must one coin go on the other side to balance? Check that coins × distance matches on both sides.',
  dinner:'Why is a door handle on the side far from the hinges? Where would you put the handle if you wanted the door to be very hard to open?'});

PL.disc({id:'balance-point',room:'1.5',icon:'🎯',title:'Find the Balance Point',minutes:12,
  words:['centre-of-gravity','lamina','plumb-line','stable','unstable'],
  cover:['1.5.19','1.5.20','1.5.21'],
  spark:'Hang a wobbly card shape on a pin and watch it swing. Tap another hole to hang it again. Where is its balance point? Then switch to the truck. Tilt the road and pile mango sacks on the roof. When does it tip over?',
  sim:function(api){
    var st=api.state,POLY=[[0,0],[150,10],[160,70],[90,60],[100,150],[10,140]],HOLES=[[16,16],[145,28],[22,128],[88,132]],PIN={x:262,y:46};
    var HALF=32,BODY_M=60,BODY_H=34,SACK_M=16,A=0,cx=0,cy=0,n=POLY.length,j,p,q,cr,C;
    for(j=0;j<n;j++){p=POLY[j];q=POLY[(j+1)%n];cr=p[0]*q[1]-q[0]*p[1];A+=cr;cx+=(p[0]+q[0])*cr;cy+=(p[1]+q[1])*cr;}
    A/=2;C=[cx/(6*A),cy/(6*A)];
    st.scene=0;st.hole=0;st.phi=0;st.w=0;st.eq=0;st.lines=[];st.settled=false;st.msg='';st.msgT=0;
    st.tilt=0;st.sacks=0;st.toppled=false;st.psi=0;st.om=0;st.toppleAt=0;
    function eqFor(h){return Math.PI/2-Math.atan2(C[1]-HOLES[h][1],C[0]-HOLES[h][0]);}
    function hang(h,swing){st.hole=h;st.eq=eqFor(h);st.phi=st.eq+swing;st.w=0;st.settled=false;}
    hang(0,.9);
    function toScreen(pt){var h=HOLES[st.hole],dx=pt[0]-h[0],dy=pt[1]-h[1];return [PIN.x+dx*Math.cos(st.phi)-dy*Math.sin(st.phi),PIN.y+dx*Math.sin(st.phi)+dy*Math.cos(st.phi)];}
    function cogH(){var m=BODY_M,mh=BODY_M*BODY_H,k;for(k=1;k<=st.sacks;k++){m+=SACK_M;mh+=SACK_M*(52+20*k);}return mh/m;}
    function say(t){st.msg=t;st.msgT=3;}
    function drawLine(){
      if(st.scene!==0){st.scene=0;return;}
      if(!st.settled){say('Wait until the card stops swinging, then draw the line.');return;}
      if(st.lines.indexOf(st.hole)<0){st.lines.push(st.hole);say(st.lines.length<2?'Line drawn! Now hang the card from a different hole.':'Two lines cross at the balance point!');}
      else say('You already drew a line from this hole. Try another hole.');
    }
    function standUp(){st.toppled=false;st.psi=0;st.om=0;}
    api.button('📍 Hang the card',function(){st.scene=0;});
    api.button('🚚 Tip the truck',function(){st.scene=1;});
    api.button('✏️ Draw the plumb line',drawLine,'go');
    api.button('🧽 Rub out the lines',function(){st.lines=[];});
    api.slider('🛣️ Tilt the road',0,50,0,1,function(v){st.tilt=v;},function(v){return v+'°';});
    api.slider('🥭 Mango sacks on the roof',0,4,0,1,function(v){st.sacks=v;},function(v){return v+(v===1?' sack':' sacks');});
    api.button('🔄 Stand the truck up',standUp);
    api.slowBtn();
    api.onReset(function(){st.lines=[];standUp();hang(0,.9);});
    api.onPointer({
      down:function(x,y){
        var h,s;
        if(st.scene!==0)return;
        for(h=0;h<HOLES.length;h++){s=toScreen(HOLES[h]);if(Math.hypot(x-s[0],y-s[1])<=22){hang(h,h%2?.9:-.9);return;}}
      }
    });
    api.onTick(function(dt){
      var h,th;
      if(st.msgT>0)st.msgT-=dt;
      st.w+=(-60*Math.sin(st.phi-st.eq)-2.6*st.w)*dt;st.phi+=st.w*dt;
      st.settled=Math.abs(Math.sin(st.phi-st.eq))<.03&&Math.abs(st.w)<.12;
      if(st.scene===1&&!st.toppled){
        h=cogH();th=st.tilt*Math.PI/180;
        if(h*Math.tan(th)>HALF){st.toppled=true;st.toppleAt=st.tilt;st.psi=0;st.om=0;}
      }
      if(st.toppled&&st.psi<Math.PI/2){st.om+=9*dt;st.psi=Math.min(Math.PI/2,st.psi+st.om*dt);}
    });
    function cardDraw(){
      var s,cap;
      skyBg();cloud(60,50,.9);cloud(420,70,.8);
      ctx.fillStyle='#6a7886';rr2(PIN.x-46,12,92,12,4);ctx.fill();line2(PIN.x,24,PIN.x,PIN.y,'#6a7886',4);
      ctx.save();ctx.translate(PIN.x,PIN.y);ctx.rotate(st.phi);ctx.translate(-HOLES[st.hole][0],-HOLES[st.hole][1]);
      ctx.beginPath();POLY.forEach(function(pt,i){if(i===0)ctx.moveTo(pt[0],pt[1]);else ctx.lineTo(pt[0],pt[1]);});ctx.closePath();
      ctx.fillStyle='#ffe29a';ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=3;ctx.stroke();
      ctx.save();ctx.clip();
      st.lines.forEach(function(h){var H=HOLES[h],dx=C[0]-H[0],dy=C[1]-H[1],l=Math.hypot(dx,dy)||1;line2(H[0]-dx/l*5,H[1]-dy/l*5,H[0]+dx/l*400,H[1]+dy/l*400,'#e2574c',3);});
      ctx.restore();
      HOLES.forEach(function(H,h){circ(H[0],H[1],h===st.hole?5:8,h===st.hole?'#17395c':'#fff7df','#8a5a2b',2);});
      ctx.restore();
      circ(PIN.x,PIN.y,5,'#e2574c','#17395c',2);
      line2(PIN.x,PIN.y,PIN.x,296,'#17395c',2,[6,5]);circ(PIN.x,304,7,'#17395c');
      if(st.lines.length>=2){
        s=toScreen(C);
        line2(s[0]-10,s[1]-10,s[0]+10,s[1]+10,'#e2574c',5);line2(s[0]-10,s[1]+10,s[0]+10,s[1]-10,'#e2574c',5);
        txt('balance point',s[0]+16,s[1]-12,18,'#9a2a20','left');
      }
      txt('Tap a hole to hang the card from it',260,332,18,'#17395c','center');
      if(st.msgT>0)cap=st.msg;
      else cap='The card hangs from one hole. '+(st.settled?'It has stopped: its balance point is on the line straight below the pin. ':'It is swinging. ')+'Lines drawn: '+st.lines.length+'.';
      api.caption(cap);
    }
    function truckDraw(){
      var th=st.tilt*Math.PI/180,h=cogH(),crit=Math.atan(HALF/h)*180/Math.PI,foot=h*Math.tan(th),inside=foot<=HALF,k,cap;
      skyBg();cloud(80,40,.9);cloud(390,70,.8);
      grassGround(300);
      ctx.fillStyle='#8a93a1';ctx.beginPath();ctx.moveTo(260,216);ctx.lineTo(236,300);ctx.lineTo(284,300);ctx.closePath();ctx.fill();
      ctx.save();ctx.translate(260,212);ctx.rotate(th);
      ctx.fillStyle='#b98046';rr2(-150,0,300,14,5);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2;ctx.stroke();
      line2(-HALF,2,HALF,2,'#5fa84f',6);
      ctx.save();
      if(st.toppled){ctx.translate(HALF,0);ctx.rotate(st.psi);ctx.translate(-HALF,0);}
      circ(-HALF,-12,12,'#28211c');circ(HALF,-12,12,'#28211c');circ(-HALF,-12,5,'#9aa5b1');circ(HALF,-12,5,'#9aa5b1');
      ctx.fillStyle='#e2574c';rr2(-46,-62,92,50,6);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#ffb64d';ctx.fillRect(-44,-44,88,8);ctx.fillStyle='#5fa84f';ctx.fillRect(-44,-33,88,4);
      for(k=1;k<=st.sacks;k++){ctx.fillStyle='#d9b26f';rr2(-28,-62-20*k,56,20,7);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2;ctx.stroke();txt('🥭',0,-62-20*k+15,18,'#17395c','center');}
      ctx.restore();
      if(!st.toppled){circ(0,-h,7,'#e2574c','#fff',2);line2(0,-h,foot,0,inside?'#3f6a32':'#e2574c',3,[6,4]);}
      ctx.restore();
      panel(6,6,214,84);
      txt('tilt: '+st.tilt+'°',16,30,18,'#17395c','left');
      txt('sacks: '+st.sacks,16,52,18,'#17395c','left');
      txt('tips over at: '+nf(crit,0)+'°',16,76,18,'#9a2a20','left');
      if(st.toppled)txt('💥 TOPPLED!',510,30,22,'#9a2a20','right');
      else txt(inside?'✔ the line lands between the wheels':'✘ the line lands outside the wheels',510,30,18,inside?'#3f6a32':'#9a2a20','right');
      if(st.toppled)cap='The truck toppled when the road tilted '+st.toppleAt+'°. The line down from its centre of gravity fell outside the wheels. Press Stand the truck up to try again.';
      else cap='The red dot is the truck’s balance point. The dashed line from it must land between the wheels, or the truck topples.';
      api.caption(cap);
    }
    api.onDraw(function(){if(st.scene===1)truckDraw();else cardDraw();});
  },
  reveal:'The red cross is the {{centre-of-gravity}}: the point where the whole weight seems to pull from. A card hangs with this point straight below the pin. A {{plumb-line}} shows straight down, so every line you drew passed through it. The card was a thin flat sheet, called a {{lamina}}.\n\nThe truck shows why it matters. Pile sacks on the roof and the centre of gravity moves up. When the line from it falls outside the wheels, the truck topples. A low centre of gravity and a wide base make a thing {{stable}}. A high one makes it {{unstable}}.',
  story:{title:'The Tipsy Tea Tower',text:'Khala Zara loved tall things. Her newest invention was the Tea Tower: a thin wooden stand, taller than Sami, with a teapot on top.\n\nEvery time Biscuit brushed past it, the Tea Tower fell over. CRASH! Chai everywhere.\n\n“It is {{unstable}},” said Noor, mopping the floor. “Its {{centre-of-gravity}} is much too high, and its feet are much too close together.”\n\n“Its what?” asked Khala Zara.\n\n“The point where all its weight seems to pull from,” said Noor. “Sami, show her.”\n\nSami cut a wobbly shape from a cereal box. That was his {{lamina}}. He hung it on a pin and tied a nut to a thread. That was his {{plumb-line}}. He drew where the thread hung. Then he hung the card from another hole and drew again.\n\nThe two lines crossed. “X marks the spot!” cried Sami. “That is the centre of gravity!”\n\n“Now we lower it,” said Khala Zara. She put a heavy brick at the bottom of the tower and fixed a wide plank under it for feet. The centre of gravity dropped, and the base grew wide.\n\nBiscuit walked straight into the tower, bounced off, and left in a huff. The Tea Tower was {{stable}} at last.\n\nMr Gurgle perched on the top, hoping for a crash. The tower leaned a little, and stayed up. Mr Gurgle had never been so disappointed in a piece of furniture.'},
  inside:{title:'Finding and using the balance point',text:'The <b>centre of gravity</b> is the point where the weight of an object seems to act. A regular, even shape, like a ruler or a square of card, has it in the middle. For a wobbly shape you must find it by experiment:\n\n1. Make three or more holes near the edge of a card {{lamina}}.\n2. Hang the card from a pin, so it swings freely.\n3. Hang a plumb line from the same pin. When the card stops, draw along the string.\n4. Repeat from the other holes. The lines cross at the centre of gravity.\n\nWhy? A hanging card only stops when its weight acts straight below the pin. So the centre of gravity must be on the vertical line.\n\n<b>Stability:</b> an object topples when the vertical line from its centre of gravity falls outside its base. A low centre of gravity and a wide base give stability. Real double-decker buses are tested on a tilting platform. They must not topple until it tilts about 28°. Their heavy parts sit low down.'},
  challenge:{text:'Two missions. First, draw plumb lines from <b>two different holes</b> so they cross. Second, in the truck test, load the truck so it topples <b>before the road tilts 30°</b>.',
    hint:'Mission 1: wait for the card to stop swinging, then press Draw the plumb line. Do it from two holes. Mission 2: where does the centre of gravity go when you pile sacks on the roof?',
    check:function(api){var s=api.state;return s.lines.length>=2&&s.toppleAt>0&&s.toppleAt<30;}},
  checks:[
    {q:'A card hangs freely from a pin. Where is its centre of gravity?',opts:['Anywhere on the card','At the pin hole','On the vertical line straight below the pin'],a:2,why:'A hanging card stops with its weight acting straight below the pin. So the centre of gravity is on that line.'},
    {q:'Which of these is the most stable?',opts:['A wide, low pyramid','A tall, thin tower','A pencil standing on its point'],a:0,why:'It has a wide base and a low centre of gravity.'},
    {q:'A bus is loaded with heavy bags on its roof. What happens to its centre of gravity?',opts:['It moves down','It moves up','It stays the same'],a:1,why:'The extra weight is high up, so the centre of gravity rises and the bus is less stable.'}
  ],
  home:'Ask a grown-up to help you cut a wobbly shape from cardboard and poke three holes near the edge. Hang it from a pencil through one hole, with a small weight on a string as a plumb line. Draw the line, then repeat from the other holes. Where do the lines meet? Try balancing the card on your fingertip at that spot.',
  dinner:'Why are racing cars built so low and wide? Why are we told not to stand up in a small boat?'});

PL.disc({id:'whirl-it',room:'1.5',icon:'🎡',title:'Whirl It Round',minutes:10,
  words:['circular-motion','centripetal-force','perpendicular'],
  cover:['1.5.12','1.5.5'],
  spark:'A ball whirls round on a string. You are looking down from above. Slide to change the pull on the string and how heavy the ball is. Then press <b>Let go!</b> Which way does the ball fly off?',
  sim:function(api){
    var st=api.state,CX=340,CY=172,PX=30,RFIX=3,VFIX=5,b0,b1,i;
    st.F=20;st.m=1;st.mode=0;st.th=0;st.rel=false;st.bx=0;st.by=0;st.bvx=0;st.bvy=0;st.px0=0;st.py0=0;st.v=0;st.r=3;
    function calc(){
      if(st.mode===0){st.r=RFIX;st.v=Math.sqrt(st.F*RFIX/st.m);}
      else{st.v=VFIX;st.r=st.m*VFIX*VFIX/st.F;}
    }
    calc();
    function lab(){relabel(b0,(st.mode===0?'✔ ':'')+'⭕ Same circle size');relabel(b1,(st.mode===1?'✔ ':'')+'⚡ Same speed');}
    function catchIt(){st.rel=false;}
    api.slider('🧶 Pull on the string',10,36,20,2,function(v){st.F=v;calc();},function(v){return v+' N';});
    api.slider('⚽ How heavy the ball is',1,2,1,.5,function(v){st.m=v;calc();},function(v){return v+' kg';});
    b0=api.button('✔ ⭕ Same circle size',function(){st.mode=0;calc();catchIt();lab();});
    b1=api.button('⚡ Same speed',function(){st.mode=1;calc();catchIt();lab();});
    api.button('✋ Let go!',function(){
      var r=st.r*PX;
      if(st.rel)return;
      st.rel=true;st.bx=CX+r*Math.cos(st.th);st.by=CY+r*Math.sin(st.th);st.px0=st.bx;st.py0=st.by;
      st.bvx=-st.v*PX*Math.sin(st.th);st.bvy=st.v*PX*Math.cos(st.th);
    },'go');
    api.button('🧲 Catch it',catchIt);
    api.slowBtn();
    api.onReset(function(){st.mode=0;calc();catchIt();lab();});
    api.onTick(function(dt){
      if(st.rel){
        if(Math.abs(st.bx-CX)<1500&&Math.abs(st.by-CY)<1500){st.bx+=st.bvx*dt;st.by+=st.bvy*dt;}
      }else{
        st.th+=st.v/st.r*dt;if(st.th>6.2832)st.th-=6.2832;
      }
    });
    api.onDraw(function(){
      var r=st.r*PX,bx,by,br=9+st.m*4,ux,uy,tx,ty,L1,L2,cap;
      ctx.fillStyle='#f1e6cf';ctx.fillRect(0,0,520,340);
      for(i=0;i<=520;i+=40)line2(i,0,i,340,'#e8dcc2',1);
      for(i=0;i<=340;i+=40)line2(0,i,520,i,'#e8dcc2',1);
      txt('seen from above',510,330,18,'#8a7a5a','right');
      ctx.strokeStyle='#cdbb94';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.arc(CX,CY,r,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
      circ(CX,CY,11,'#8a5a2b','#17395c',2);
      if(st.rel){bx=st.bx;by=st.by;line2(st.px0,st.py0,bx,by,'#e2a02c',3,[6,6]);}
      else{
        bx=CX+r*Math.cos(st.th);by=CY+r*Math.sin(st.th);
        line2(CX,CY,bx,by,'#8a5a2b',3);
        ux=-Math.cos(st.th);uy=-Math.sin(st.th);tx=-Math.sin(st.th);ty=Math.cos(st.th);
        L1=14+st.F*1.4;L2=14+st.v*5;
        arrow(bx+ux*br,by+uy*br,bx+ux*(br+L1),by+uy*(br+L1),'#e2574c',5);
        arrow(bx+tx*br,by+ty*br,bx+tx*(br+L2),by+ty*(br+L2),'#e2a02c',5);
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();
        ctx.moveTo(bx+ux*(br+8),by+uy*(br+8));ctx.lineTo(bx+ux*(br+8)+tx*(br+8),by+uy*(br+8)+ty*(br+8));ctx.lineTo(bx+tx*(br+8),by+ty*(br+8));ctx.stroke();
      }
      circ(bx,by,br,'#3f87c9','#17395c',2);
      panel(6,6,204,104);
      txt('pull: '+st.F+' N',16,30,18,'#9a2a20','left');
      txt('ball: '+st.m+' kg',16,52,18,'#17395c','left');
      txt('speed: '+nf(st.v,1)+' m/s'+(st.mode===1?' 🔒':''),16,74,18,'#8a5a00','left');
      txt('radius: '+nf(st.r,1)+' m'+(st.mode===0?' 🔒':''),16,96,18,'#17395c','left');
      if(st.rel)cap='No pull now, so nothing bends the ball’s path. It flies off in a straight line, the way it was moving.';
      else if(st.mode===0)cap='The string pulls with '+st.F+' N. The '+st.m+' kg ball goes round a circle of radius '+nf(st.r,1)+' m at '+nf(st.v,1)+' m/s.';
      else cap='The ball keeps a steady '+nf(st.v,1)+' m/s. With a pull of '+st.F+' N, the '+st.m+' kg ball goes round a circle of radius '+nf(st.r,1)+' m.';
      api.caption(cap);
    });
  },
  reveal:'The ball moved in a circle. This is {{circular-motion}}. The ball’s direction keeps changing, so its velocity keeps changing, even at a steady speed. A resultant force must be causing it.\n\nThe string pulls the ball inwards, towards the centre. This force is the {{centripetal-force}}. It is always {{perpendicular}} to the way the ball is moving, at a right angle. So it changes the direction, but not the speed.\n\nWhen you let go, the force is gone. The ball flies off in a straight line, just as {{newtons-first-law}} says.',
  story:{title:'The Flying Schoolbag',text:'Sami was bored, so he did what bored boys do. He swung his schoolbag round and round his head by its strap.\n\n“Stop that,” said Noor, without looking up from her book. “You will hit Biscuit.”\n\n“I am doing {{circular-motion}},” said Sami grandly. “It is science.”\n\nKhala Zara popped up from behind her workbench. “Quite right. Now tell me, what is making the bag go round?”\n\n“Me,” said Sami.\n\n“Your hand pulls the strap. The strap pulls the bag towards the middle of the circle. That is the {{centripetal-force}}. It is always {{perpendicular}} to the way the bag is moving, at a right angle, like the corner of a book.”\n\n“Cen-tri-what?” said Sami, spinning faster. The strap tugged harder on his fingers. “Ow! It pulls more when I go faster!”\n\n“Of course,” said Khala Zara. “A faster bag needs a bigger pull to stay in the circle.”\n\nSami’s fingers slipped. The bag let go.\n\nIt did not curve. It flew off in a perfectly straight line, over Noor’s head, past Mr Gurgle, and into a bucket of Khala Zara’s paint. Bloop.\n\n“{{newtons-first-law}},” said Noor, still reading. “No pull, no circle. Straight on.”\n\nSami looked at his dripping bag. “Is it still science if Amma finds out?”\n\n“Yes,” said Khala Zara, “but it is a different kind of science.”'},
  inside:{title:'Why a circle needs a force',text:'Without any force, a moving object goes in a straight line ({{newtons-first-law}}). To bend its path into a circle, a resultant force must keep pulling it towards the centre. The force is perpendicular to the velocity, so it turns the ball but does not speed it up.\n\nTry three things in the sim:\n• A bigger pull on the same ball in the same circle makes it go <b>faster</b>.\n• A bigger pull on a ball at the same speed makes the circle <b>smaller</b>. The radius decreases.\n• A heavier ball needs a <b>bigger pull</b> to keep the same speed and the same circle.\n\nReal examples: gravity pulls the Moon round the Earth. Friction between its tyres and the road pulls a car round a corner.\n\nBonus for sharp minds: the sim uses F = mv² ÷ r. For m = 1 kg, v = 4 m/s and r = 2 m, F = 1 × 16 ÷ 2 = 8 N. You do not need this equation for the exam.'},
  challenge:{text:'Choose <b>Same circle size</b>. Whirl the <b>2 kg ball</b> at <b>6 m/s or faster</b>.',
    hint:'Press Same circle size and set the ball to 2 kg. Then pull harder on the string until the speed reaches 6 m/s. How much pull did you need?',
    check:function(api){var s=api.state;return s.mode===0&&s.m>=2&&s.v>=6;}},
  checks:[
    {q:'A ball whirls on a string. The string breaks. Which way does the ball go?',opts:['Straight on, the way it was moving','Straight in towards the centre','Round and round in a circle'],a:0,why:'With no force on it, the ball moves in a straight line. That is Newton’s first law.'},
    {q:'The pull on a whirling ball acts ...',opts:['along its motion','against its motion','at a right angle to its motion'],a:2,why:'The centripetal force is perpendicular to the motion, so it changes the direction but not the speed.'},
    {q:'You whirl a ball at a steady speed in a circle. You swap it for a heavier ball. To keep the same speed and circle, you must ...',opts:['pull with a smaller force','pull with a bigger force','pull with the same force'],a:1,why:'A heavier ball needs a bigger force to keep going round in the same circle at the same speed.'}
  ],
  home:'Put a soft toy or a tennis ball in an old sock. Ask a grown-up to check you have lots of space, far from people and windows. Swing it slowly round in a circle and feel the pull on your hand. Swing it faster. Does the pull get bigger or smaller?',
  dinner:'When a car turns a sharp corner, what pulls it round? What do you think happens on a very icy road?'});

/* ---------------- discoveries: room 1.6 Crash & Bounce ---------------- */
PL.disc({id:'crash-carts',room:'1.6',icon:'💥',title:'Crash Carts',minutes:12,
  words:['momentum','collision','conservation-of-momentum','recoil'],
  cover:['1.6.1','1.6.3'],
  spark:'Two carts roll towards each other. Choose how heavy each cart is and how fast it goes. Press <b>Go!</b> What happens in the crash? Try heavy against light. Try sticky bumpers, bouncy bumpers, and a spring that pushes them apart.',
  sim:function(api){
    var st=api.state,PXM=36,U=4,b0,b1,b2;
    st.m1=2;st.m2=1;st.v1=3;st.v2=-2;st.mode=0;
    st.M1=2;st.M2=1;st.V1=3;st.V2=-2;st.ph=0;st.hit=false;st.x1=3;st.x2=10.4;st.vx1=0;st.vx2=0;st.vAfter=0;st.pB=0;st.pA=0;st.fl=0;
    function wid(m){return (30+10*m)/PXM;}
    function pm(v){return (v<-0.005?'−':'')+nf(Math.abs(v),1);}
    function setup(){
      var d;
      st.M1=st.m1;st.M2=st.m2;st.V1=st.v1;st.V2=st.v2;
      st.ph=0;st.hit=false;st.vx1=0;st.vx2=0;st.fl=0;st.vAfter=0;st.pA=0;
      if(st.mode===2){d=(wid(st.M1)+wid(st.M2))/2+.5;st.x1=6.2-d/2;st.x2=6.2+d/2;st.pB=0;}
      else{st.x1=3;st.x2=10.4;st.pB=st.M1*st.V1+st.M2*st.V2;}
    }
    function lab(){
      relabel(b0,(st.mode===0?'✔ ':'')+'🧲 Sticky bumpers');
      relabel(b1,(st.mode===1?'✔ ':'')+'🏀 Bouncy bumpers');
      relabel(b2,(st.mode===2?'✔ ':'')+'💥 Spring pushes apart');
    }
    function go(){
      if(st.ph!==0)setup();
      st.ph=1;
      if(st.mode===2){
        st.vx1=-st.M2*U/(st.M1+st.M2);st.vx2=st.M1*U/(st.M1+st.M2);
        st.hit=true;st.ph=2;st.pA=st.M1*st.vx1+st.M2*st.vx2;st.fl=.5;
      }else{st.vx1=st.V1;st.vx2=st.V2;}
    }
    function coil(xa,xb,y){
      var n=10,i;
      ctx.strokeStyle='#5b6670';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(xa,y);
      for(i=0;i<n;i++)ctx.lineTo(xa+(xb-xa)*(i+.5)/n,y+(i%2?-9:9));
      ctx.lineTo(xb,y);ctx.stroke();
    }
    function cart(cx,w,col,label){
      circ(cx-w/2+12,246,8,'#28211c');circ(cx+w/2-12,246,8,'#28211c');
      ctx.fillStyle=col;rr2(cx-w/2,214,w,28,6);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      txt(label,cx,235,18,'#fff','center');
    }
    api.slider('🔴 Red cart: how heavy',1,5,2,1,function(v){st.m1=v;if(st.ph===0)setup();},function(v){return v+' kg';});
    api.slider('🔴 Red cart: speed to the right',0,5,3,.5,function(v){st.v1=v;if(st.ph===0)setup();},function(v){return v+' m/s →';});
    api.slider('🔵 Blue cart: how heavy',1,5,1,1,function(v){st.m2=v;if(st.ph===0)setup();},function(v){return v+' kg';});
    api.slider('🔵 Blue cart: which way and how fast',-5,2,-2,.5,function(v){st.v2=v;if(st.ph===0)setup();},function(v){return v<0?'← '+(-v)+' m/s':(v>0?v+' m/s →':'standing still');});
    b0=api.button('✔ 🧲 Sticky bumpers',function(){st.mode=0;setup();lab();});
    b1=api.button('🏀 Bouncy bumpers',function(){st.mode=1;setup();lab();});
    b2=api.button('💥 Spring pushes apart',function(){st.mode=2;setup();lab();});
    api.button('▶ Go!',go,'go');
    api.button('↺ Again',setup);
    api.slowBtn();
    api.onReset(function(){st.mode=0;setup();lab();});
    setup();
    api.onTick(function(dt){
      var h,m1,m2,u1,u2,vc,cm;
      if(st.fl>0)st.fl-=dt;
      if(st.ph===0)return;
      st.x1+=st.vx1*dt;st.x2+=st.vx2*dt;
      if(st.ph===1&&!st.hit){
        h=(wid(st.M1)+wid(st.M2))/2;
        if(st.x2-st.x1<=h&&st.vx1>st.vx2){
          m1=st.M1;m2=st.M2;u1=st.vx1;u2=st.vx2;
          if(st.mode===0){vc=(m1*u1+m2*u2)/(m1+m2);st.vx1=vc;st.vx2=vc;st.vAfter=vc;}
          else{st.vx1=((m1-m2)*u1+2*m2*u2)/(m1+m2);st.vx2=((m2-m1)*u2+2*m1*u1)/(m1+m2);}
          cm=(st.x1+st.x2)/2;st.x1=cm-h/2;st.x2=cm+h/2;
          st.hit=true;st.ph=2;st.pA=m1*st.vx1+m2*st.vx2;st.fl=.5;
        }
      }
      if(st.x1<-8||st.x1>22)st.vx1=0;
      if(st.x2<-8||st.x2>22)st.vx2=0;
    });
    api.onDraw(function(){
      var w1=wid(st.M1)*PXM,w2=wid(st.M2)*PXM,x1=st.x1*PXM,x2=st.x2*PXM,cap,p1,p2,tot,ok;
      skyBg();cloud(430,120,.7);cloud(90,130,.6);
      ctx.fillStyle='#5b6670';ctx.fillRect(0,252,520,34);
      ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.setLineDash([14,12]);ctx.beginPath();ctx.moveTo(0,270);ctx.lineTo(520,270);ctx.stroke();ctx.setLineDash([]);
      grassGround(286);
      if(st.ph===0&&st.mode===2)coil(x1+w1/2,x2-w2/2,228);
      if(st.mode===0){ctx.fillStyle='#ffd24d';ctx.fillRect(x1+w1/2-3,218,5,20);ctx.fillRect(x2-w2/2-2,218,5,20);}
      if(st.mode===1){circ(x1+w1/2+1,228,6,'#28211c');circ(x2-w2/2-1,228,6,'#28211c');}
      cart(x1,w1,'#e2574c',st.M1+' kg');cart(x2,w2,'#3f87c9',st.M2+' kg');
      if(Math.abs(st.vx1)>.05)arrow(x1,198,x1+st.vx1*11,198,'#9a2a20',5);
      if(Math.abs(st.vx2)>.05)arrow(x2,198,x2+st.vx2*11,198,'#245f9a',5);
      if(st.fl>0)txt('💥',(x1+x2)/2,206,34,'#17395c','center');
      p1=st.mode===2?0:st.M1*st.V1;p2=st.mode===2?0:st.M2*st.V2;
      panel(6,6,508,80);
      txt('before: 🔴 '+pm(p1)+'  +  🔵 '+pm(p2)+'  =  '+pm(st.pB)+' kg m/s',16,34,20,'#17395c','left');
      if(st.hit)txt('after:   🔴 '+pm(st.M1*st.vx1)+'  +  🔵 '+pm(st.M2*st.vx2)+'  =  '+pm(st.pA)+' kg m/s',16,66,20,'#3f6a32','left');
      else txt('after:   press Go!',16,66,20,'#46647f','left');
      if(st.ph===0)cap='Choose the masses, the speeds and the bumpers. Then press Go!';
      else if(!st.hit)cap=st.V1<=st.V2?'Red is not faster than blue, so they never meet. Try a faster red cart.':'Here they come...';
      else{
        ok=Math.abs(st.pA-st.pB)<.001;
        cap='Momentum before: '+pm(st.pB)+' kg m/s. After: '+pm(st.pA)+' kg m/s. '+(ok?'The same!':'');
      }
      api.caption(cap);
    });
  },
  reveal:'A moving cart has {{momentum}}. You work it out like this: <b>momentum = mass × velocity</b>. Heavy and fast means lots of momentum. Direction counts too, so we use a minus sign for left.\n\nWhen the carts crash in a {{collision}}, one cart gains momentum and the other loses it. But the total never changes. This is {{conservation-of-momentum}}: total momentum before = total momentum after.\n\nWhen a spring pushes two carts apart from rest, the total is zero before, so it is zero after. The carts fly off in opposite directions. This is {{recoil}}. The lighter cart moves faster.',
  story:{title:'The Bumper Rickshaw Crash',text:'At the village mela, Khala Zara paid for three rides on the bumper rickshaws.\n\n“Mine has more {{momentum}}!” boasted Sami, steering his rickshaw straight at Noor’s.\n\n“Prove it,” said Noor, who was parked and waving.\n\nBoth rickshaws, with their drivers, had a mass of 200 kg. Sami’s was moving at 2 metres each second. Noor’s was not moving at all.\n\nCRASH! The {{collision}} was gentle, but very dramatic. Sami’s rickshaw almost stopped dead. Noor’s rolled away at about 2 metres each second.\n\n“Where did my momentum go?” wailed Sami.\n\n“It did not go anywhere,” said Khala Zara, brushing sugar off her sleeve. “Before the crash, yours had 200 × 2 = 400 kg m/s, and Noor’s had none. After the crash, yours has almost none, and Noor’s has about 400. That is {{conservation-of-momentum}}. The total stays the same. Your momentum simply moved over to Noor.”\n\n“So I won,” said Noor.\n\nSami climbed out of his rickshaw onto the platform. As he jumped forward, his empty rickshaw rolled backwards.\n\n“{{recoil}},” said Khala Zara. “You pushed it back as you jumped forward.”\n\n“I am getting very tired of science,” said Sami, and went to buy a jalebi.'},
  inside:{title:'Momentum sums',text:'<b>Momentum p = mass × velocity</b>, or p = mv. The unit is kg m/s. A 2 kg cart at 3 m/s has p = 2 × 3 = <b>6 kg m/s</b>.\n\nVelocity has a direction, so momentum has one too. Pick one way as positive. Here, right is + and left is −. A 1 kg cart going left at 2 m/s has p = 1 × (−2) = −2 kg m/s.\n\nIn a straight line, when no outside force (such as friction) acts: <b>total momentum before = total momentum after</b>.\n\nExample: a red 2 kg cart at 3 m/s hits a blue 1 kg cart at rest, and they stick. Total p = 6 kg m/s. Their mass is now 3 kg, so v = 6 ÷ 3 = <b>2 m/s</b>.\n\nRecoil: two carts at rest push apart, so total p = 0 before. After, 2 kg at +1 m/s and 1 kg at −2 m/s gives 2 − 2 = 0. The lighter cart goes faster.\n\nWhat if the carts bounce? The total is still the same. Try it!'},
  challenge:{text:'Choose <b>Sticky bumpers</b>. Make the carts crash, stick together and <b>stop dead</b>. Their total momentum must be zero!',
    hint:'Work out mass × velocity for each cart. For the carts to stop, the two momenta must be the same size but in opposite directions.',
    check:function(api){var s=api.state;return s.mode===0&&s.hit&&Math.abs(s.vAfter)<.05;}},
  checks:[
    {q:'A 3 kg trolley moves at 4 m/s. What is its momentum?',opts:['7 kg m/s','12 kg m/s','0.75 kg m/s'],a:1,why:'Momentum = mass × velocity = 3 × 4 = 12 kg m/s.'},
    {q:'A 2 kg cart at 3 m/s hits a 1 kg cart at rest, and they stick together. How fast do they move?',opts:['1 m/s','3 m/s','2 m/s'],a:2,why:'Total momentum = 2 × 3 = 6 kg m/s. Total mass = 3 kg. So v = 6 ÷ 3 = 2 m/s.'},
    {q:'Two skaters at rest push each other apart. What is their total momentum afterwards?',opts:['Zero','Twice as much as one skater','We cannot know'],a:0,why:'It was zero before, and the total stays the same. One skater goes one way, the other goes the other way.'}
  ],
  home:'Roll a marble along a smooth table so that it hits another marble sitting still. Watch what happens. Now let a big marble hit a small one, and then a small one hit a big one. Which marble bounces back?',
  dinner:'If a lorry and a bicycle go at the same speed, which one has more momentum? Why do big lorries need such a long way to stop?'});

PL.disc({id:'catch-the-ball',room:'1.6',icon:'🏏',title:'The Cricket Catch',minutes:10,
  words:['impulse','crumple-zone','airbag'],
  cover:['1.6.2','1.6.4'],
  spark:'A fast cricket ball flies towards your hands. Slide to choose how fast it comes and how long your hands take to stop it. Press <b>Catch!</b> Watch the force meter. How can you make the catch hurt less?',
  sim:function(api){
    var st=api.state,MB=.16,PXM=120,HX=300,HY=222;
    st.vs=20;st.ts=.03;st.v=20;st.t=.03;st.F=MB*20/.03;st.ph=0;st.bx=40;st.u=0;st.done=false;st.Fc=0;st.vc=0;
    function again(){st.ph=0;st.bx=40;st.u=0;st.done=false;}
    api.slider('⚡ How fast the ball comes',10,25,20,1,function(v){st.vs=v;},function(v){return v+' m/s';});
    api.slider('🧤 Time your hands take to stop it',.01,.06,.03,.005,function(v){st.ts=v;},function(v){return nf(v,3)+' s';});
    api.button('🏏 Catch!',function(){st.v=st.vs;st.t=st.ts;st.F=MB*st.v/st.t;st.ph=1;st.bx=40;st.u=0;st.done=false;},'go');
    api.button('↺ Again',again);
    api.slowBtn();
    api.onReset(again);
    api.onTick(function(dt){
      if(st.ph===1){st.bx+=st.v*14*dt;if(st.bx>=HX-14){st.bx=HX-14;st.ph=2;st.u=0;}}
      else if(st.ph===2){st.u+=dt/(st.t*25);if(st.u>=1){st.u=1;st.ph=3;st.done=true;st.Fc=st.F;st.vc=st.v;}}
    });
    api.onDraw(function(){
      var pre=(st.ph===0),v=pre?st.vs:st.v,t=pre?st.ts:st.t,F=MB*v/t,off=0,hx,bxx,face='🙂',cap,fr=Math.min(1,F/400),g;
      if(st.ph>=2)off=(v*t/2)*PXM*(2*st.u-st.u*st.u);
      if(st.ph>=2)face=F<80?'🙂':(F<200?'😬':'😖');
      skyBg();cloud(80,40,.9);cloud(250,70,.7);
      grassGround(290);
      pplayer(446,292,'#3f87c9',-1,1.4);
      hx=HX+off;
      line2(430,234,hx,HY,'#f2c9a0',9);
      ctx.fillStyle='#f2c9a0';rr2(hx-8,HY-20,16,40,7);ctx.fill();
      bxx=st.ph<=1?st.bx:HX-14+off;
      circ(bxx,HY,12,'#c0392b','#7b241c',2);line2(bxx-9,HY-3,bxx+9,HY-3,'#fff',2);
      txt(face,446,150,34,'#17395c','center');
      if(st.ph>=2)arrow(hx+12,HY-34,hx+12+Math.min(70,10+F*.2),HY-34,'#e2574c',6);
      panel(6,6,276,104);
      txt('ball speed: '+v+' m/s',16,30,18,'#17395c','left');
      txt('ball momentum: '+nf(MB*v,1)+' kg m/s',16,52,18,'#17395c','left');
      txt('stopping time: '+nf(t,3)+' s',16,74,18,'#17395c','left');
      txt('force on hand: '+nf(F,0)+' N',16,98,20,'#9a2a20','left');
      g=ctx.createLinearGradient(20,0,500,0);g.addColorStop(0,'#5fa84f');g.addColorStop(.5,'#ffb64d');g.addColorStop(1,'#e2574c');
      ctx.fillStyle='rgba(255,255,255,.7)';rr2(20,314,480,18,9);ctx.fill();
      ctx.fillStyle=g;rr2(20,314,Math.max(18,480*fr),18,9);ctx.fill();
      txt('ouch meter',20,308,18,'#17395c','left');
      if(st.ph===0)cap='The ball has momentum '+nf(MB*v,1)+' kg m/s. If your hands stop it in '+nf(t,3)+' s, the force is '+nf(MB*v,1)+' ÷ '+nf(t,3)+' = '+nf(F,0)+' N. Press Catch!';
      else if(st.ph===1)cap='Here it comes...';
      else if(st.ph===2)cap='Slow motion! The hands move back '+nf(v*t/2,2)+' m while they stop the ball.';
      else cap='Caught! The force on your hand was '+nf(F,0)+' N. A longer stopping time would make the force smaller.';
      api.caption(cap);
    });
  },
  reveal:'To stop the ball, your hands must take away all of its {{momentum}}. A ball at 20 m/s has 3.2 kg m/s of momentum, and your hands must bring it down to zero. A force acting for some time does this. Scientists call force × time the {{impulse}}. The impulse needed is the same every time.\n\nBut if the push lasts longer, the force is smaller. That is why good fielders pull their hands back as they catch. Cars use the same trick. A {{crumple-zone}} squashes slowly in a crash, and an {{airbag}} gives your body longer to stop. A longer time means a smaller force and a safer crash.\n\nThe rule: <b>force = change in momentum ÷ time</b>.',
  story:{title:'Sami’s Sore Hands',text:'Sami was fielding in the lane cricket match, and he was having a bad day.\n\n“Catch it!” shouted Noor, the captain, rather bossily.\n\nThe ball whizzed in, hard and red. Sami held out two stiff hands. SMACK. The ball stopped in a blink, and Sami’s hands felt as if a bee had stung them.\n\n“OWWW!” said Sami, hopping about.\n\nKhala Zara strolled over with a bowl of chana. “Your hands stopped the ball very fast,” she said. “A big change of momentum in a tiny time needs a huge force. It is the same {{impulse}}, but a short time means a big force.”\n\n“So what do I do?” asked Sami.\n\n“Spread the impulse over more time. Let your hands go back with the ball, like catching a falling pillow.”\n\nThe next ball came. Sami caught it, and drew his hands back, soft and slow. The ball stopped. His hands said nothing at all.\n\n“That,” said Khala Zara, “is why cars have a {{crumple-zone}}, and why your father’s car has an {{airbag}}. They give people longer to stop, so the force is smaller.”\n\nMr Gurgle swooped down to catch a flying samosa. He held his neck stiff. The samosa bounced off his beak and into the drain.\n\n“He needs a crumple zone,” said Noor, and wrote it in the scorebook.'},
  inside:{title:'Impulse and the rate of change of momentum',text:'<b>Impulse = force × time = FΔt = Δ(mv)</b>. The sign Δ (delta) means "change in". So impulse is the change in momentum. Its unit is the newton second (N s), the same as kg m/s.\n\nExample: a cricket ball of mass 0.16 kg moves at 20 m/s. Its momentum is 0.16 × 20 = 3.2 kg m/s. Catching it takes all of that away, so the impulse needed is 3.2 N s.\n\nIf the hands stop it in 0.01 s: F = 3.2 ÷ 0.01 = <b>320 N</b>. If they take 0.05 s: F = 3.2 ÷ 0.05 = <b>64 N</b>. Five times longer means five times less force.\n\nTurn the equation round: <b>F = Δp ÷ Δt</b>. The resultant force is the <b>rate of change of momentum</b>: the change in momentum for each second.\n\nFor a steady mass, Δ(mv) = mΔv, so F = mΔv ÷ Δt = ma. It is the same law as F = ma, in a more powerful form!'},
  challenge:{text:'Catch a ball that comes at <b>15 m/s or faster</b>, but keep the force on your hand <b>below 60 N</b>.',
    hint:'The force is the momentum divided by the stopping time. A longer stopping time gives a smaller force. Do not choose the very fastest ball, because it needs an even longer time.',
    check:function(api){var s=api.state;return !!s.done&&s.Fc<60&&s.vc>=15;}},
  checks:[
    {q:'A ball has momentum 4 kg m/s. It is stopped in 0.5 s. What is the average force?',opts:['8 N','2 N','0.125 N'],a:0,why:'F = change in momentum ÷ time = 4 ÷ 0.5 = 8 N.'},
    {q:'Why does an airbag make a crash safer?',opts:['It makes the car heavier','It gives your body longer to stop, so the force is smaller','It stops the car from moving'],a:1,why:'The same change in momentum over a longer time means a smaller force on you.'},
    {q:'Impulse is the same as the ...',opts:['speed of the ball','mass of the ball','change in momentum'],a:2,why:'Impulse = force × time = the change in momentum.'}
  ],
  home:'Roll up a sock into a soft ball and ask a friend to throw it to you. First catch it with stiff, straight arms. Then catch it again, pulling your hands back as it arrives. Which feels gentler?',
  dinner:'Why do we bend our knees when we jump down from a low wall? Why are playground floors made soft?'});

})();
