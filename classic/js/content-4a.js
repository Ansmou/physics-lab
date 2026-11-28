/* Physics Lab v2 - World 4, rooms 4.1 (Magnet Magic), 4.2 (Charge, Current & Volts), 4.4 (Stay Safe).
   Cover ids: room 4.1 and 4.4 use the syllabus outcome numbers directly (4.1.1 ... 4.1.11, 4.4.1 ... 4.4.5).
   Room 4.2 has five sub-sections whose outcomes restart at 1, so its cover ids run on in one sequence:
     4.2.1-4.2.10  = 4.2.1 Electric charge, outcomes 1-10
     4.2.11-4.2.16 = 4.2.2 Electric current, outcomes 1-6
     4.2.17-4.2.23 = 4.2.3 e.m.f. and p.d., outcomes 1-7
     4.2.24-4.2.28 = 4.2.4 Resistance, outcomes 1-5
     4.2.29-4.2.32 = 4.2.5 Electrical energy and power, outcomes 1-4
   This file is wrapped in a function so nothing leaks into the page. */
(function(){

/* ---------------- small drawing helpers shared by several sims ---------------- */
/* a bar magnet centred on x,y; nLeft = true puts the red N pole on the left */
function barMag(x,y,w,h,nLeft){
  var l=x-w/2;
  ctx.fillStyle=nLeft?'#e2574c':'#3f87c9';rr2(l,y-h/2,w/2+3,h,6);ctx.fill();
  ctx.fillStyle=nLeft?'#3f87c9':'#e2574c';rr2(x-3,y-h/2,w/2+3,h,6);ctx.fill();
  txt(nLeft?'N':'S',l+w/4,y+7,22,'#fff','center');
  txt(nLeft?'S':'N',x+w/4,y+7,22,'#fff','center');
}
/* field of point poles: poles = [{x,y,q}] (q>0 north, q<0 south); returns {x,y,m} */
function fieldAt(poles,px,py){
  var bx=0,by=0,i,dx,dy,r2,r3;
  for(i=0;i<poles.length;i++){
    dx=px-poles[i].x;dy=py-poles[i].y;r2=dx*dx+dy*dy+90;r3=r2*Math.sqrt(r2);
    bx+=poles[i].q*dx/r3;by+=poles[i].q*dy/r3;
  }
  return {x:bx,y:by,m:Math.sqrt(bx*bx+by*by)};
}
/* follow the field from a start point until it reaches a south pole or leaves the picture */
function traceLine(poles,sx,sy){
  var pts=[[sx,sy]],x=sx,y=sy,k,f,i,dx,dy;
  for(k=0;k<260;k++){
    f=fieldAt(poles,x,y);if(f.m<1e-9)break;
    x+=f.x/f.m*5;y+=f.y/f.m*5;pts.push([x,y]);
    if(x<-10||x>530||y<-10||y>350)break;
    for(i=0;i<poles.length;i++){if(poles[i].q<0){dx=x-poles[i].x;dy=y-poles[i].y;if(dx*dx+dy*dy<64)return pts;}}
  }
  return pts;
}
/* a round meter with a needle (used for ammeters and voltmeters) */
function dial(cx,cy,r,val,range,unit){
  var a,i,v=clamp(val/range,0,1.08);
  ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,0);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,0);ctx.closePath();ctx.stroke();
  for(i=0;i<=4;i++){a=Math.PI+i/4*Math.PI;line2(cx+Math.cos(a)*(r-9),cy+Math.sin(a)*(r-9),cx+Math.cos(a)*r,cy+Math.sin(a)*r,'#17395c',2);}
  a=Math.PI+v*Math.PI;line2(cx,cy,cx+Math.cos(a)*(r-12),cy+Math.sin(a)*(r-12),v>1?'#e2574c':'#e2574c',3);
  circ(cx,cy,5,'#17395c');
  txt('0',cx-r+8,cy+22,17,'#17395c','center');txt(String(range),cx+r-10,cy+22,17,'#17395c','center');
  txt(unit,cx,cy-r*0.35,20,'#17395c','center');
}

/* ================================================================== WORDS: 4.1 Magnet Magic ================================================================== */
PL.word({id:'magnet',w:'magnet',say:'MAG-net',room:'4.1',
  mean:'A piece of metal that can pull some other metals towards it, even without touching them.',
  ex:'My fridge magnet holds my drawing on the door.',
  root:'From Greek "magnetis lithos", the "stone of Magnesia". Magnesia was a place in ancient Greece where natural magnets were found.',ur:'مقناطیس',
  formal:'A magnet is an object that produces a magnetic field. It attracts magnetic materials such as iron, steel, nickel and cobalt.'});
PL.word({id:'pole',w:'pole',say:'POLE',room:'4.1',
  mean:'One of the two ends of a magnet, where its pull and push are strongest.',
  ex:'Every magnet has two poles, one at each end.',
  ur:'قطب',formal:'A pole is the place near each end of a magnet where the magnetic force is strongest. Every magnet has a north pole and a south pole, and you cannot have one without the other.'});
PL.word({id:'north-pole',w:'north pole',say:'north POLE',room:'4.1',
  mean:'The end of a magnet that swings round to point north when the magnet can turn freely.',
  ex:'The north pole of my magnet is painted red.',
  mix:['south-pole'],mixNote:'Both are ends of the same magnet. A north pole and a south pole attract each other.',
  ur:'شمالی قطب',formal:'North pole (N pole): the end of a freely suspended magnet that points towards the Earth’s north. It is the end drawn red or marked N.',
  mixQ:[{s:'The end of a magnet that points north is its ___ .',a:'north-pole',b:'south-pole',ans:'a',why:'It is called the north pole because it points towards the north.'}]});
PL.word({id:'south-pole',w:'south pole',say:'south POLE',room:'4.1',
  mean:'The end of a magnet that swings round to point south when the magnet can turn freely.',
  ex:'The south pole of one magnet pulls on the north pole of another.',
  mix:['north-pole'],mixNote:'A south pole attracts a north pole, but pushes away another south pole.',
  ur:'جنوبی قطب',formal:'South pole (S pole): the end of a freely suspended magnet that points towards the Earth’s south. It is the end drawn blue or marked S.',
  mixQ:[{s:'Two magnets pull each other when a north pole faces a ___ .',a:'south-pole',b:'north-pole',ans:'a',why:'Opposite poles attract: north pole with south pole.'}]});
PL.word({id:'attraction',w:'attraction',say:'uh-TRAK-shun',room:'4.1',
  mean:'A pull that brings two things closer together.',
  ex:'There is an attraction between a magnet and a paper clip.',
  mix:['repulsion'],mixNote:'Attraction pulls things together. Repulsion pushes them apart.',
  root:'From Latin "trahere", which means "to pull". A tractor is a "puller" too!',ur:'کشش',
  formal:'Attraction is a force pulling objects together. Unlike poles (N and S) attract. A magnet also attracts magnetic materials.',
  mixQ:[{s:'A north pole and a south pole come together. That is ___ .',a:'attraction',b:'repulsion',ans:'a',why:'Unlike poles pull together. That is attraction.'}]});
PL.word({id:'repulsion',w:'repulsion',say:'rih-PUL-shun',room:'4.1',
  mean:'A push that makes two things move apart.',
  ex:'You can feel the repulsion when you push two north poles together.',
  mix:['attraction'],mixNote:'Repulsion pushes things apart. Attraction pulls them together.',
  root:'From Latin "pellere", which means "to push".',ur:'دفع',
  formal:'Repulsion is a force pushing objects apart. Like poles (N and N, or S and S) repel.',
  mixQ:[{s:'Two south poles push each other away. That is ___ .',a:'attraction',b:'repulsion',ans:'b',why:'Like poles push apart. That is repulsion.'}]});
PL.word({id:'magnetic-material',w:'magnetic material',say:'mag-NET-ik muh-TEER-ee-ul',room:'4.1',
  mean:'A material that a magnet can pull. Iron, steel, nickel and cobalt are the main ones.',
  ex:'Iron is a magnetic material, so a magnet can pick up iron nails.',
  mix:['non-magnetic-material'],mixNote:'A magnet pulls a magnetic material and ignores a non-magnetic one.',
  formal:'Magnetic materials (iron, steel, nickel, cobalt) are attracted by magnets and can be magnetised.',
  mixQ:[{s:'A steel paper clip jumps to a magnet. Steel is a ___ .',a:'magnetic-material',b:'non-magnetic-material',ans:'a',why:'The magnet pulled it, so steel is a magnetic material.'}]});
PL.word({id:'non-magnetic-material',w:'non-magnetic material',say:'non mag-NET-ik muh-TEER-ee-ul',room:'4.1',
  mean:'A material that a magnet cannot pull, such as plastic, wood, glass, copper or aluminium.',
  ex:'Plastic is a non-magnetic material, so a magnet cannot pick up a plastic spoon.',
  mix:['magnetic-material'],mixNote:'Most materials are non-magnetic. Only a few metals are magnetic.',
  formal:'Non-magnetic materials (for example plastic, wood, glass, copper, aluminium) are not attracted by a magnet.',
  mixQ:[{s:'A magnet does nothing to a wooden pencil. Wood is a ___ .',a:'magnetic-material',b:'non-magnetic-material',ans:'b',why:'The magnet did not pull it, so wood is a non-magnetic material.'}]});
PL.word({id:'magnetised',w:'magnetised',say:'MAG-nuh-tized',room:'4.1',
  mean:'Turned into a magnet. A steel needle becomes magnetised when you stroke it with a magnet.',
  ex:'We magnetised the needle by stroking it with a magnet.',
  mix:['unmagnetised'],mixNote:'Magnetised has a north and a south pole. Unmagnetised has none.',
  formal:'Magnetised: a piece of magnetic material that has become a magnet, with a north pole and a south pole.'});
PL.word({id:'unmagnetised',w:'unmagnetised',say:'un-MAG-nuh-tized',room:'4.1',
  mean:'Not a magnet. It has no north or south pole and cannot pick up a paper clip.',
  ex:'An unmagnetised needle cannot pick up a pin.',
  mix:['magnetised'],
  formal:'Unmagnetised: a piece of magnetic material that is not acting as a magnet. It is still attracted by a magnet.',
  mixQ:[{s:'A new steel needle cannot lift a pin. It is ___ .',a:'magnetised',b:'unmagnetised',ans:'b',why:'It does not pull anything yet, so it is unmagnetised.'}]});
PL.word({id:'induced-magnet',w:'induced magnet',say:'in-DYOOSD MAG-net',room:'4.1',
  mean:'A piece of iron that turns into a magnet just because a magnet is close to it.',
  ex:'The iron nail became an induced magnet when it touched the big magnet.',
  root:'From Latin "inducere", which means "to lead in" or "to bring about".',
  formal:'Induced magnetism: a magnetic material placed in a magnetic field becomes a magnet. The end nearest the magnet gets the opposite pole, so the two attract.'});
PL.word({id:'soft-iron',w:'soft iron',say:'soft EYE-urn',room:'4.1',
  mean:'A kind of iron that becomes a magnet easily and loses its magnetism easily.',
  ex:'A nail made of soft iron drops its paper clips when the magnet goes away.',
  mix:['hard-steel'],mixNote:'Soft iron is a quick, temporary magnet. Steel is slower but keeps its magnetism.',
  formal:'Soft iron is easily magnetised and easily demagnetised, so it makes temporary magnets and is used for the cores of electromagnets.'});
PL.word({id:'hard-steel',w:'hard steel',say:'hard STEEL',room:'4.1',
  mean:'A strong metal made mostly of iron. It is harder to magnetise, but it keeps its magnetism.',
  ex:'A needle made of hard steel stays magnetised for a long time.',
  mix:['soft-iron'],
  formal:'Steel (an alloy of iron) is difficult to magnetise but stays magnetised, so it is used to make permanent magnets.'});
PL.word({id:'temporary-magnet',w:'temporary magnet',say:'TEM-puh-rer-ee MAG-net',room:'4.1',
  mean:'A magnet that works only for a short while, for example soft iron next to a magnet.',
  ex:'The nail was a temporary magnet, so it dropped the clips at once.',
  mix:['permanent-magnet'],mixNote:'Temporary lasts a short time. Permanent lasts a very long time.',
  root:'From Latin "tempus", which means "time". A temporary thing lasts only for a short time.',
  formal:'Temporary magnet: made of soft iron. It is easily magnetised but loses most of its magnetism when the magnetising magnet is taken away.',
  mixQ:[{s:'A soft iron nail loses its magnetism quickly. It makes a ___ magnet.',a:'temporary-magnet',b:'permanent-magnet',ans:'a',why:'Soft iron keeps its magnetism only for a short time.'}]});
PL.word({id:'permanent-magnet',w:'permanent magnet',say:'PUR-muh-nent MAG-net',room:'4.1',
  mean:'A magnet that keeps its magnetism for a very long time, like a fridge magnet.',
  ex:'A fridge magnet is a permanent magnet made of steel.',
  mix:['temporary-magnet'],
  root:'From Latin "permanere", which means "to stay" or "to remain".',
  formal:'Permanent magnet: made of steel. It keeps its magnetism for a long time. Uses: compasses, fridge-door seals, loudspeakers, electric motors.',
  mixQ:[{s:'A steel magnet on the fridge never seems to wear out. It is a ___ magnet.',a:'temporary-magnet',b:'permanent-magnet',ans:'b',why:'Steel keeps its magnetism for years. That is permanent.'}]});
PL.word({id:'magnetic-field',w:'magnetic field',say:'mag-NET-ik FEELD',room:'4.1',
  mean:'The space around a magnet where its pull and push can be felt.',
  ex:'A compass needle turns because it sits in the magnetic field of a magnet.',
  ur:'مقناطیسی میدان',
  formal:'Magnetic field: a region in which a magnetic pole experiences a force. Its direction at a point is the direction of the force on a north pole placed there. Magnetic forces come from the interaction of magnetic fields.'});
PL.word({id:'field-line',w:'field line',say:'FEELD line',room:'4.1',
  mean:'A line with arrows that shows which way a {{magnetic-field}} points. Lines close together mean a strong field.',
  ex:'Each field line shows which way a north pole would be pushed.',
  formal:'Outside a magnet, magnetic field lines leave the N pole, curve round and enter the S pole. The arrow shows the field direction. Closer lines mean a stronger field. Lines never cross.'});
PL.word({id:'compass',w:'compass',say:'KUM-pus',room:'4.1',
  mean:'A tiny magnet needle that spins freely and shows which way a {{magnetic-field}} points.',
  ex:'Sami held a compass and the needle swung round to point north.',
  ur:'قطب نما',
  formal:'A plotting compass is a small magnet on a pivot. Its N end points along the magnetic field. It is used to find the direction of a field and to plot field lines.'});

/* ================================================================== WORDS: 4.2 Charge, Current & Volts ================================================================== */
PL.word({id:'static-electricity',w:'static electricity',say:'STAT-ik ee-lek-TRISS-ih-tee',room:'4.2',
  mean:'Electric charge that stays on an object instead of flowing away, for example on a rubbed balloon.',
  ex:'Rubbing a balloon on my hair gives it static electricity.',
  root:'"Static" comes from Greek "statikos", which means "making something stand still".',
  formal:'Static (electrostatic) charge: charge that builds up on an insulator, usually by rubbing (friction), and stays there.'});
PL.word({id:'charge',w:'charge',say:'CHARJ',room:'4.2',
  mean:'A tiny amount of electricity stored on something. Charge can be positive or negative.',
  ex:'A rubbed balloon carries a negative charge.',
  mix:['current'],mixNote:'Charge is the electricity itself. Current is how fast the charge flows.',
  ur:'برقی بار',formal:'Electric charge (symbol Q): a property of matter that can be positive or negative. Measured in coulombs (C). Like charges repel; unlike charges attract.',
  mixQ:[{s:'The amount of electricity stored on a balloon is its ___ .',a:'charge',b:'current',ans:'a',why:'Stored electricity is charge. Current is charge flowing.'}]});
PL.word({id:'positive-charge',w:'positive charge',say:'POZ-ih-tiv CHARJ',room:'4.2',
  mean:'The kind of charge an object has when it has lost some {{electron|electrons}}. It attracts negative charge.',
  ex:'The wool is left with a positive charge.',
  mix:['negative-charge'],mixNote:'Positive and negative attract. Two positives repel.',
  formal:'Positive charge (+): an object with fewer electrons than normal. Positive repels positive and attracts negative.'});
PL.word({id:'negative-charge',w:'negative charge',say:'NEG-uh-tiv CHARJ',room:'4.2',
  mean:'The kind of charge an object has when it has gained extra {{electron|electrons}}. Electrons carry it.',
  ex:'A balloon gets a negative charge when it picks up electrons from wool.',
  mix:['positive-charge'],
  formal:'Negative charge (−): an object with more electrons than normal. Negative repels negative and attracts positive.',
  mixQ:[{s:'A balloon that has gained electrons has a ___ .',a:'positive-charge',b:'negative-charge',ans:'b',why:'Extra electrons mean a negative charge.'}]});
PL.word({id:'coulomb',w:'coulomb',say:'KOO-lom',room:'4.2',
  mean:'The unit for electric charge. One coulomb is a huge crowd of electrons, about six million million million.',
  ex:'One coulomb is a very big bunch of charge.',
  root:'Named after Charles-Augustin de Coulomb, a French scientist who measured the force between charges.',ur:'کولمب',
  formal:'Coulomb (C): the SI unit of electric charge. One ampere flowing for one second carries one coulomb: 1 C = 1 A × 1 s.'});
PL.word({id:'electroscope',w:'electroscope',say:'ee-LEK-truh-skope',room:'4.2',
  mean:'A glass jar with a metal rod and two thin foil leaves inside. The leaves spread apart when it is charged.',
  ex:'The leaves of the electroscope spread apart when we charge it.',
  root:'From Greek "skopein", which means "to look at". A telescope is a "far looker" too!',
  formal:'Electroscope: detects electric charge. A charged rod and leaves carry the same kind of charge, so they repel and the leaves spread. More charge gives a bigger spread.'});
PL.word({id:'conductor',w:'conductor',say:'kun-DUK-ter',room:'4.2',
  mean:'A material that lets electric charge flow through it easily. Metals are good conductors.',
  ex:'Copper is a good conductor, so wires are made of copper.',
  mix:['insulator'],mixNote:'A conductor lets charge through. An insulator blocks it.',
  ur:'موصل',formal:'Electrical conductor: a material through which charge flows easily because it contains free electrons (for example metals and graphite).',
  mixQ:[{s:'The copper inside a wire lets electricity pass. Copper is a ___ .',a:'conductor',b:'insulator',ans:'a',why:'It lets charge flow, so it is a conductor.'}]});
PL.word({id:'insulator',w:'insulator',say:'IN-syoo-lay-ter',room:'4.2',
  mean:'A material that does not let electric charge flow through it. Plastic and rubber are good insulators.',
  ex:'Rubber is a good insulator, so electric wires are covered in it.',
  mix:['conductor'],
  root:'From Latin "insula", which means "island". An insulator keeps charge stuck on its own little island.',
  ur:'غیر موصل',formal:'Electrical insulator: a material that does not allow charge to flow easily because it has no free electrons (for example plastic, rubber, glass, dry wood).',
  mixQ:[{s:'The plastic coating on a wire stops electricity escaping. Plastic is an ___ .',a:'insulator',b:'conductor',ans:'a',why:'It blocks the flow of charge, so it is an insulator.'}]});
PL.word({id:'free-electron',w:'free electron',say:'free ee-LEK-tron',room:'4.2',
  mean:'An {{electron}} that is not stuck to one atom. It can wander through a metal.',
  ex:'A metal wire is full of free electrons that can drift along.',
  formal:'Free electrons: electrons in a metal that are not bound to one atom. Their movement carries current through the metal. Insulators have almost none.'});
PL.word({id:'electric-field',w:'electric field',say:'ee-LEK-trik FEELD',room:'4.2',
  mean:'The space around a charge where another charge feels a push or a pull.',
  ex:'A charged balloon has an electric field around it.',
  ur:'برقی میدان',formal:'Electric field: a region in which an electric charge experiences a force. Its direction at a point is the direction of the force on a positive charge placed there.'});
PL.word({id:'point-charge',w:'point charge',say:'point CHARJ',room:'4.2',
  mean:'A charge on something so tiny that we can think of it as one single dot.',
  ex:'We draw the field of a point charge as straight lines.',
  formal:'Point charge: a charge treated as a single point. Its field lines are straight and radial: outwards from a positive charge, inwards to a negative charge.'});
PL.word({id:'uniform-field',w:'uniform field',say:'YOO-nih-form FEELD',room:'4.2',
  mean:'A field with the same strength and the same direction everywhere.',
  ex:'Between two flat plates there is a uniform field with evenly spaced lines.',
  root:'From Latin "unus" (one) and "forma" (shape): "of one form", the same everywhere.',
  formal:'Uniform electric field: the field between two oppositely charged parallel conducting plates. Field lines are parallel, evenly spaced and run from + to − (ignoring the edges).'});
PL.word({id:'current',w:'current',say:'KUR-unt',room:'4.2',
  mean:'How much electric charge flows past a point each second.',
  ex:'A bigger current flows when more charge passes every second.',
  mix:['charge','voltage'],mixNote:'Current is the flow. Voltage is the push that makes it flow.',
  ur:'برقی رو',formal:'Electric current: the rate of flow of charge. I = Q ÷ t, where Q is charge in coulombs (C) and t is time in seconds (s). Measured in amperes (A).',
  mixQ:[{s:'The number of coulombs passing a point each second is the ___ .',a:'current',b:'voltage',ans:'a',why:'Charge flowing each second is current.'}]});
PL.word({id:'ampere',w:'ampere',say:'AM-pair',room:'4.2',
  mean:'The unit for current. One ampere means one {{coulomb}} of charge passes each second.',
  ex:'A small phone charger uses less than one ampere.',
  root:'Named after André-Marie Ampère, a French scientist. People often say "amp" for short.',ur:'ایمپیئر',
  formal:'Ampere (A): the unit of current. 1 A = 1 coulomb per second (1 C/s).'});
PL.word({id:'conventional-current',w:'conventional current',say:'kun-VEN-shun-ul KUR-unt',room:'4.2',
  mean:'The way we draw current in diagrams: it goes from the positive end of the battery round to the negative end.',
  ex:'Conventional current is drawn flowing out of the positive end of the battery.',
  root:'"Conventional" means "agreed by everyone". Scientists agreed this direction long before they found electrons!',
  formal:'Conventional current flows from positive to negative. The free electrons really move the opposite way, from negative to positive.'});
PL.word({id:'direct-current',w:'direct current',say:'dih-REKT KUR-unt',room:'4.2',
  mean:'Current that always flows the same way round, like the current from a battery.',
  ex:'A battery gives direct current because it always flows the same way.',
  mix:['alternating-current'],mixNote:'Direct current goes one way. Alternating current keeps swapping direction.',
  formal:'Direct current (d.c.): current that flows in one direction only. Cells and batteries supply d.c.',
  mixQ:[{s:'A torch battery makes current that always flows one way. It is ___ .',a:'direct-current',b:'alternating-current',ans:'a',why:'One-way current is direct current.'}]});
PL.word({id:'alternating-current',w:'alternating current',say:'AWL-ter-nay-ting KUR-unt',room:'4.2',
  mean:'Current that keeps swapping direction, forwards and backwards, many times each second.',
  ex:'The sockets in the wall give alternating current.',
  mix:['direct-current'],
  root:'"To alternate" means "to take turns". It comes from Latin "alter", which means "the other".',
  formal:'Alternating current (a.c.): current that repeatedly reverses direction. Mains electricity is a.c. (50 complete cycles each second, 50 Hz, in Pakistan).',
  mixQ:[{s:'Mains electricity keeps reversing its direction. It is ___ .',a:'alternating-current',b:'direct-current',ans:'a',why:'Reversing again and again is alternating current.'}]});
PL.word({id:'mains',w:'mains',say:'MAYNZ',room:'4.2',
  mean:'The electricity that comes into our homes through the wires and the sockets in the wall.',
  ex:'The mains electricity in our house comes from the sockets in the wall.',
  formal:'Mains supply: the a.c. electricity supplied to homes. In Pakistan it is about 220 to 230 V at 50 Hz. It is dangerous: never touch sockets or bare wires.'});
PL.word({id:'electromotive-force',w:'electromotive force',say:'ee-LEK-troh-MOH-tiv force',room:'4.2',
  mean:'The energy a battery gives to each {{coulomb}} of charge as it pushes the charge round a {{circuit}}.',
  ex:'A new battery has an electromotive force of 1.5 volts.',
  mix:['potential-difference'],mixNote:'The source gives energy to the charge (e.m.f.). A component takes energy from it (p.d.).',
  root:'"Motive" comes from Latin "movere", which means "to move". It is the force that gets the charge moving.',ur:'برقی محرک قوت',
  formal:'Electromotive force (e.m.f., E): the electrical work done by a source in moving a unit charge (1 coulomb) round a complete circuit. E = W ÷ Q. Measured in volts (V).',
  mixQ:[{s:'The battery gives energy to the charge. That is its ___ .',a:'electromotive-force',b:'potential-difference',ans:'a',why:'Energy given by the source is the e.m.f.'}]});
PL.word({id:'potential-difference',w:'potential difference',say:'puh-TEN-shul DIFF-runs',room:'4.2',
  mean:'The energy each {{coulomb}} of charge gives up as it passes through a part of a circuit, such as a bulb.',
  ex:'The potential difference across the bulb is 3 volts.',
  mix:['electromotive-force'],
  formal:'Potential difference (p.d., V): the work done by a unit charge passing through a component (energy transferred per coulomb). V = W ÷ Q. Measured in volts (V).',
  mixQ:[{s:'The bulb uses up energy from each coulomb. The volts across the bulb are its ___ .',a:'electromotive-force',b:'potential-difference',ans:'b',why:'Energy taken by a component is the potential difference.'}]});
PL.word({id:'voltage',w:'voltage',say:'VOL-tij',room:'4.2',
  mean:'A measure of how hard a battery pushes the charge round. We measure it in volts.',
  ex:'The voltage of a torch battery is 1.5 volts.',
  mix:['current'],mixNote:'Voltage is the push. Current is the flow it causes.',
  ur:'وولٹیج',formal:'Voltage is the everyday name for e.m.f. or potential difference. Measured in volts (V) with a voltmeter.',
  mixQ:[{s:'A bigger battery gives a bigger push. We measure that push as ___ .',a:'voltage',b:'current',ans:'a',why:'The push is the voltage.'}]});
PL.word({id:'volt',w:'volt',say:'VOLT',room:'4.2',
  mean:'The unit for voltage. One volt means one {{joule}} of energy for each {{coulomb}} of charge.',
  ex:'A torch battery gives 1.5 volts.',
  root:'Named after Alessandro Volta, an Italian scientist who built one of the first batteries.',ur:'وولٹ',
  formal:'Volt (V): the unit of e.m.f. and potential difference. 1 V = 1 joule per coulomb (1 J/C).'});
PL.word({id:'resistance',w:'resistance',say:'rih-ZIS-tuns',room:'4.2',
  mean:'How much something pushes back against the flow of current. More resistance means less current.',
  ex:'A thin wire has more resistance than a thick wire.',
  root:'From Latin "resistere", which means "to stand against".',ur:'مزاحمت',
  formal:'Resistance R = V ÷ I, measured in ohms (Ω). For a metal wire, R is directly proportional to its length L and inversely proportional to its cross-sectional area A.'});
PL.word({id:'ohm',w:'ohm',say:'OHM',room:'4.2',
  mean:'The unit for resistance. One ohm lets one ampere flow when the voltage is one volt.',
  ex:'The heater wire has a resistance of ten ohms.',
  root:'Named after Georg Ohm, a German teacher who studied electric current.',ur:'اوہم',
  formal:'Ohm (Ω): the unit of resistance. 1 Ω = 1 V per A.'});
PL.word({id:'cross-sectional-area',w:'cross-sectional area',say:'KROSS-SEK-shun-ul AIR-ee-uh',room:'4.2',
  mean:'The size of the flat end you would see if you cut a wire straight across.',
  ex:'A thick wire has a bigger cross-sectional area than a thin wire.',
  formal:'Cross-sectional area (A): the area of the cut end of a wire. For a round wire A = πr². Measured in m² (or mm²). Resistance is inversely proportional to A.'});
PL.word({id:'iv-graph',w:'current-voltage graph',say:'KUR-unt VOLT-ij graf',room:'4.2',
  mean:'A picture that shows how the current through something changes when we change the voltage across it.',
  ex:'A current-voltage graph shows how a lamp behaves as the voltage rises.',
  formal:'Current–voltage (I–V) graph: I plotted against V for a component. A straight line through the origin means constant resistance. A curve or bend means the resistance changes.'});
PL.word({id:'filament-lamp',w:'filament lamp',say:'FIL-uh-ment lamp',room:'4.2',
  mean:'An old-style light bulb with a thin coiled wire inside that glows white-hot when current flows.',
  ex:'The filament lamp glows because its thin wire gets very hot.',
  root:'"Filament" comes from Latin "filum", which means "thread".',
  formal:'Filament lamp: its resistance rises as the filament gets hotter, so its current-voltage graph curves and flattens. It does not have a constant R = V ÷ I.'});
PL.word({id:'kilowatt',w:'kilowatt',say:'KIL-oh-wot',room:'4.2',
  mean:'One thousand {{watt|watts}}. We use it for powerful machines like heaters and air conditioners.',
  ex:'A two-kilowatt heater uses 2000 watts of power.',
  root:'"Kilo-" comes from Greek "chilioi", which means "a thousand".',
  formal:'Kilowatt (kW): 1 kW = 1000 W.'});
PL.word({id:'kilowatt-hour',w:'kilowatt-hour',say:'KIL-oh-wot OW-er',room:'4.2',
  mean:'The "unit" on an electricity bill: the energy used by a one-{{kilowatt}} machine running for one hour.',
  ex:'Our electricity bill counts every kilowatt-hour we use.',
  formal:'Kilowatt-hour (kW h): the energy transferred by a 1 kW appliance in 1 hour. Energy (kW h) = power (kW) × time (h). Cost = number of kW h × price per kW h. 1 kW h = 3 600 000 J.'});
PL.word({id:'power-rating',w:'power rating',say:'POW-er RAY-ting',room:'4.2',
  mean:'The number of {{watt|watts}} printed on an appliance. It tells how fast the appliance uses energy.',
  ex:'The power rating on the iron says 1000 watts.',
  formal:'Power rating: the power an appliance uses when it works normally, in watts (W). P = I × V, so I = P ÷ V.'});

/* ================================================================== WORDS: 4.4 Stay Safe ================================================================== */
PL.word({id:'overloading',w:'overloading',say:'OH-ver-LOH-ding',room:'4.4',
  mean:'Plugging in too many machines to one socket, so too much current flows and the wires get hot.',
  ex:'Overloading a socket with five heaters can start a fire.',
  formal:'Overloading: drawing more current than a plug, extension lead or socket is designed for. The cables overheat. Fuses and trip switches protect against it.'});
PL.word({id:'extension-lead',w:'extension lead',say:'ik-STEN-shun LEED',room:'4.4',
  mean:'A long cable with several sockets on the end, so you can plug machines in far from the wall.',
  ex:'The extension lead on the floor has four sockets.',
  formal:'Extension lead: a cable with one or more sockets. It has a maximum current rating. Adding too many appliances can overload it.'});
PL.word({id:'live-wire',w:'live wire',say:'live WY-er',room:'4.4',
  mean:'The wire in a mains cable that carries the high voltage. It is the dangerous one.',
  ex:'The live wire in the cable is covered in brown plastic.',
  mix:['neutral-wire'],mixNote:'The live wire is at a high voltage. The neutral wire completes the circuit and is near zero volts.',
  formal:'Live wire (line wire, brown): carries the alternating mains voltage (about 230 V) to the appliance. A switch must be in the live wire.',
  mixQ:[{s:'The brown wire carries the high voltage from the mains. It is the ___ .',a:'live-wire',b:'neutral-wire',ans:'a',why:'The live wire is the one at the high voltage.'}]});
PL.word({id:'neutral-wire',w:'neutral wire',say:'NYOO-trul WY-er',room:'4.4',
  mean:'The wire that carries the current back to the supply. It stays near zero volts.',
  ex:'The neutral wire in the cable is covered in blue plastic.',
  mix:['live-wire'],
  formal:'Neutral wire (blue): completes the circuit by carrying current back to the supply. It is at about 0 V.'});
PL.word({id:'earth-wire',w:'earth wire',say:'URTH WY-er',room:'4.4',
  mean:'A safety wire that gives stray current an easy path into the ground. It is green and yellow.',
  ex:'The earth wire is covered in green and yellow plastic.',
  formal:'Earth wire (green and yellow): connects the metal case of an appliance to the ground. It carries current only if a fault occurs, and then the fuse blows or the trip switch opens.'});
PL.word({id:'fuse',w:'fuse',say:'FYOOZ',room:'4.4',
  mean:'A thin wire inside a plug. It melts and breaks the circuit if too much current flows.',
  ex:'The fuse in the plug melted and saved the cable from overheating.',
  root:'From Latin "fundere", which means "to pour" or "to melt".',ur:'فیوز',
  formal:'Fuse: a thin wire in the live wire that melts if the current becomes too large, breaking the circuit. The rating (3 A, 5 A, 13 A) should be just above the normal working current. It must be replaced after it blows.'});
PL.word({id:'circuit-breaker',w:'circuit breaker',say:'SUR-kit BRAY-ker',room:'4.4',
  mean:'A switch in the {{circuit}} that jumps off by itself if too much current flows. You can switch it back on after the fault is fixed.',
  ex:'The circuit breaker clicked off when the heater was too much for the socket.',
  formal:'Circuit breaker (trip switch): an automatic switch that opens when the current is too large. It protects the circuit like a fuse but can be reset instead of replaced.'});
PL.word({id:'earthing',w:'earthing',say:'URTH-ing',room:'4.4',
  mean:'Joining the metal case of a machine to the ground with an earth wire, so a fault cannot make the case dangerous.',
  ex:'Earthing the metal case makes a faulty kettle safer.',
  formal:'Earthing: connecting the metal casing of an appliance to the earth wire. If the live wire touches the case, a large current flows to earth and blows the fuse, so the case never stays live.'});
PL.word({id:'double-insulation',w:'double insulation',say:'DUB-ul in-syoo-LAY-shun',room:'4.4',
  mean:'Two layers of plastic that keep a person away from the live parts. Such a machine needs no earth wire.',
  ex:'The hairdryer uses double insulation, so it has a plastic case.',
  formal:'Double insulation: a non-conducting (plastic) casing plus extra insulation, so the user can never touch a live conductor. A double-insulated appliance has no earth wire; its fuse still protects the cable and circuit.'});

/* ================================================================== DISCOVERIES: 4.1 Magnet Magic ================================================================== */
PL.disc({id:'magnet-poles',room:'4.1',icon:'🧲',title:'Push and Pull',minutes:8,
  words:['magnet','pole','north-pole','south-pole','attraction','repulsion'],
  cover:['4.1.1'],
  spark:'Two magnets sit on a table. Drag the right one towards the left one. Does it pull or push? Press <b>Flip</b> to turn it round. What changes? Can you make them <b>snap</b> together?',
  sim:function(api){
    var st=api.state;st.flip=false;st.x=430;st.v=0;st.drag=false;st.snap=false;st.k=2;
    var LX=140,W=104,Y=165;
    function gap(){return st.x-LX-W;}
    api.slider('💪 Magnet strength',1,3,2,.5,function(v){st.k=v;},function(v){return v<1.5?'weak':(v<2.5?'medium':'strong');});
    api.button('🔄 Flip the right magnet',function(){st.flip=!st.flip;st.snap=false;st.v=0;});
    api.button('↺ Start again',function(){st.x=430;st.v=0;st.snap=false;st.drag=false;st.flip=false;});
    api.slowBtn();
    api.onPointer({
      down:function(x,y){if(Math.abs(x-st.x)<W/2+16&&Math.abs(y-Y)<46){st.drag=true;st.v=0;st.snap=false;}},
      move:function(x,y){if(st.drag)st.x=clamp(x,LX+W,466);},
      up:function(x,y){st.drag=false;}});
    function force(){return 2.6e6*st.k/Math.pow(gap()+30,2);}
    api.onTick(function(dt){
      if(st.drag){st.v=0;return;}
      st.v+=(st.flip?1:-1)*force()*dt;
      st.v*=Math.exp(-1.2*dt);
      st.x+=st.v*dt;
      if(st.x<=LX+W){st.x=LX+W;if(st.v<0){st.v=0;if(!st.flip)st.snap=true;}}
      if(st.x>=466){st.x=466;if(st.v>0)st.v=0;}
    });
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#b98b5a';ctx.fillRect(0,206,520,134);ctx.fillStyle='#a07446';ctx.fillRect(0,206,520,6);
      var g=gap(),L=clamp(force()*.12,16,80),facing=st.flip?'S':'N';
      barMag(LX,Y,W,44,true);
      barMag(st.x,Y,W,44,!st.flip);
      if(!(st.snap&&!st.flip)){
        if(st.flip){arrow(st.x,118,st.x+L,118,'#e2574c',5);arrow(LX,118,LX-L,118,'#e2574c',5);txt('push',st.x+L/2,104,20,'#9a2a20','center');txt('push',LX-L/2,104,20,'#9a2a20','center');}
        else{arrow(st.x,118,st.x-L,118,'#3f87c9',5);arrow(LX,118,LX+L,118,'#3f87c9',5);txt('pull',st.x-L/2,104,20,'#245f9a','center');txt('pull',LX+L/2,104,20,'#245f9a','center');}
      }
      txt('gap: '+(g/10).toFixed(1)+' cm',12,30,20,'#17395c');
      txt('S faces '+facing+(st.flip?': like poles':': different poles'),12,58,20,st.flip?'#9a2a20':'#245f9a');
      if(!st.drag&&st.x>400&&!st.snap)txt('👈 drag me',st.x,250,20,'#17395c','center');
      if(st.snap&&!st.flip)txt('SNAP!',260,262,34,'#3f7a2f','center');
      api.caption(st.flip?'The same poles face each other, so the magnets push apart.':(st.snap?'SNAP! Different poles pulled the magnets together.':'Different poles face each other, so the magnets pull together.'));
    });
  },
  reveal:'You found out that magnets can pull and push without touching!\n\nEvery {{magnet}} has two ends called {{pole|poles}}. One is the {{north-pole}} (N). The other is the {{south-pole}} (S).\n\nDifferent poles pull each other together. That pull is called {{attraction}}. The same poles push each other apart. That push is called {{repulsion}}.\n\nSo the rule is: <b>opposites attract, likes repel</b>. Your arrows also showed that the force gets bigger when the magnets are closer.',
  story:{title:'The Sliding Chai Tray',text:'Something strange was happening on Khala Zara’s rooftop. The chai tray kept sliding across the table all by itself.\n\n“A thief!” whispered Noor, who had just finished a very exciting detective book. “A chai-tray thief!”\n\n“Or Mr Gurgle,” said Sami, pointing at the pigeon, who looked guilty and innocent at the same time.\n\nKhala Zara lifted the tray and laughed. Sami had taped a {{magnet}} under it. Khala Zara had hidden another magnet under the tablecloth for her new invention, the Wobble-o-Matic. Nobody had told anybody.\n\n“Every magnet has two {{pole|poles}},” she said. “Look at the colours. Your red {{north-pole|north pole}} is facing my red north pole. The same poles push each other apart. That is {{repulsion}}!”\n\nSami turned the tray round. Click! It leapt back and stuck to the spot.\n\n“Now a north pole faces a {{south-pole|south pole}},” said Khala Zara. “Different poles pull together. That is {{attraction}}.”\n\nBiscuit the cat, who had been sitting on the tray all along, slid gently on to a cushion with a very rude “Mrrow!”\n\n“No thief,” sighed Noor. Then she brightened. “But a very good mystery.”'},
  inside:{title:'Forces without touching',text:'Magnets push and pull through the air. You can feel a force with nothing touching!\n\nFor any two bar magnets, remember: <b>N and S attract. N and N repel. S and S repel.</b>\n\nThe force gets weaker as the magnets move apart. That is why your arrows got shorter when the gap was big.\n\nA magnet always has two poles. If you break a magnet in half, you do not get one lonely N and one lonely S. You get two smaller magnets, each with its own N and S!\n\nHere is a clever fact. A plain iron bar will also be <i>pulled</i> by a magnet. Only another real magnet can <i>push</i> a magnet away. So repulsion is the sure test for a magnet.'},
  challenge:{text:'Make the two magnets <b>snap together</b>! Then flip one and watch what happens.',
    hint:'Different poles pull. Check the poles facing each other, then let go close by.',
    check:function(api){var s=api.state;return !!s.snap&&!s.flip;}},
  checks:[
    {q:'Two north poles are pushed close together. What happens?',opts:['They pull together','They push apart','Nothing happens'],a:1,why:'The same poles repel, so the magnets push each other apart.'},
    {q:'Which pair of poles attract each other?',opts:['N and N','S and S','N and S'],a:2,why:'Different poles attract: opposites pull together.'},
    {q:'A friend says a bar must be a magnet because it pulls your magnet. Why might they be wrong?',opts:['Magnets never pull','A plain iron bar also gets pulled','Bars cannot be magnets'],a:1,why:'A magnet pulls iron too. Only a push (repulsion) proves that both are magnets.'}
  ],
  home:'Ask a grown-up for two fridge magnets or two bar magnets. Hold them close and feel the pull and the push. Turn one round and feel it change. Keep magnets away from phones, watches and bank cards.',
  dinner:'Why does a fridge magnet stick to the fridge door but not to a wooden kitchen cupboard?'});

PL.disc({id:'magnet-or-not',room:'4.1',icon:'🔍',title:'Magnet or Not?',minutes:8,
  words:['magnetic-material','non-magnetic-material','magnetised','unmagnetised'],
  cover:['4.1.1','4.1.4'],
  spark:'A magnet is hunting for treasure on the table. Drag it over each thing, or slide it with the sliders. Which things jump up to it? Which things just sit there? Can you find them all?',
  sim:function(api){
    var st=api.state,IT=[{n:'nail',m:1,x:55},{n:'clip',m:1,x:137},{n:'screw',m:1,x:219},{n:'copper',m:0,x:301},{n:'plastic',m:0,x:383},{n:'wood',m:0,x:465}],
        SLOT=[[-26,46],[26,46],[0,72]];
    st.mx=260;st.my=110;st.drag=false;st.found=0;st.it=[];
    function reset(){st.it=IT.map(function(d){return {x:d.x,y:262,att:false,ord:0,near:false};});st.found=0;}
    reset();
    api.slider('↔️ Slide the magnet along',30,490,260,5,function(v){st.mx=v;},function(v){return Math.round((v-30)/4.6)+'%';});
    api.slider('↕️ Lower the magnet',60,200,110,5,function(v){st.my=v;},function(v){return v<110?'high up':(v<160?'middle':'low down');});
    api.button('↺ Put everything back',reset);
    api.onPointer({
      down:function(x,y){st.drag=true;st.mx=clamp(x,30,490);st.my=clamp(y,60,200);},
      move:function(x,y){if(st.drag){st.mx=clamp(x,30,490);st.my=clamp(y,60,200);}},
      up:function(x,y){st.drag=false;}});
    api.onTick(function(dt){
      var n=0;
      st.it.forEach(function(o,i){
        var d=IT[i],dx,dy,dist,k,s;
        if(o.att){s=SLOT[o.ord];k=Math.min(1,10*dt);o.x+=(st.mx+s[0]-o.x)*k;o.y+=(st.my+s[1]-o.y)*k;n++;return;}
        dx=st.mx-o.x;dy=st.my+30-o.y;dist=Math.sqrt(dx*dx+dy*dy);o.near=dist<110;
        if(d.m&&dist<110){
          k=Math.min(1,(110-dist)/110*6*dt);o.x+=dx*k;o.y+=dy*k;
          if(dist<28){o.ord=Math.min(2,st.it.filter(function(q){return q.att;}).length);o.att=true;}
        }else{k=Math.min(1,4*dt);o.x+=(d.x-o.x)*k;o.y+=(262-o.y)*k;}
      });
      st.found=n;
    });
    function item(i,x,y){
      if(i===0){line2(x-14,y,x+14,y,'#7d8793',4);circ(x-17,y,6,'#7d8793');}
      else if(i===1){ctx.strokeStyle='#8a94a0';ctx.lineWidth=3;rr2(x-13,y-8,26,16,7);ctx.stroke();rr2(x-6,y-4,18,8,4);ctx.stroke();}
      else if(i===2){line2(x-10,y,x+16,y,'#6f7a86',5);circ(x-13,y,7,'#6f7a86');for(var q=0;q<4;q++)line2(x+q*4,y-4,x+q*4+3,y+4,'#cfd6dd',1.5);}
      else if(i===3){circ(x,y,16,'#c9773a','#8c4f22',3);}
      else if(i===4){ctx.fillStyle='#e86f9a';rr2(x-18,y-11,36,22,6);ctx.fill();}
      else{ctx.fillStyle='#c9a06a';rr2(x-19,y-6,38,12,3);ctx.fill();ctx.fillStyle='#4a3a2a';ctx.fillRect(x+15,y-3,5,6);}
    }
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#b98b5a';ctx.fillRect(0,236,520,104);ctx.fillStyle='#a07446';ctx.fillRect(0,236,520,6);
      IT.forEach(function(d){txt(d.n,d.x,322,17,'#17395c','center');});
      st.it.forEach(function(o,i){
        item(i,o.x,o.y);
        if(!IT[i].m&&o.near&&!o.att)txt('✗ no pull',o.x,o.y-26,17,'#9a2a20','center');
      });
      txt('🧲',st.mx,st.my+16,46,'#17395c','center');
      txt('found: '+st.found+' of 3',12,30,22,'#17395c');
      api.caption(st.found>=3?'All three things that jumped are magnetic. The copper, plastic and wood did not move.':(st.found>0?'The magnet has picked up '+st.found+' of the 3 magnetic things.':'Move the magnet over the things on the table.'));
    });
  },
  reveal:'Some things jumped to the magnet. Others did not move at all.\n\nThings a magnet can pull, like iron and steel, are called {{magnetic-material|magnetic materials}}. Nickel and cobalt are magnetic too. Things a magnet cannot pull, like plastic, wood, copper and aluminium, are {{non-magnetic-material|non-magnetic materials}}.\n\nA magnetic material can be {{magnetised}}. That means it has been turned into a magnet, for example by stroking it with a magnet. Before that, it is {{unmagnetised}}: it has no poles and cannot pick up anything.\n\nNot every metal is magnetic. Copper is a metal, but a magnet ignores it!',
  story:{title:'The Iron-and-Steel Detector',text:'“Metal is metal,” announced Noor, folding her arms. “A magnet picks up all of it.”\n\nKhala Zara raised one eyebrow, which she did when she was about to be proved right. She tied a {{magnet}} to a string and swung it over the workshop floor like a fishing line.\n\nClick! Up jumped a nail. Click! Up jumped a screw. Click! Up jumped three pins, a bottle top and, somehow, one of Sami’s socks (it had a pin in it).\n\n“See?” said Noor.\n\n“Now the copper coin,” said Khala Zara. The magnet hovered. The coin sat there like a very smug brown biscuit. Nothing happened. Next came the foil from yesterday’s samosas. Nothing. Then a plastic comb. Nothing at all.\n\n“Iron and steel are {{magnetic-material|magnetic materials}},” said Khala Zara. “Copper, foil and plastic are {{non-magnetic-material|non-magnetic materials}}. Some metals are magnetic. Many are not.”\n\nNoor looked at the coin for a long moment. “So the magnet is not a metal detector,” she said slowly. “It is an iron-and-steel detector.”\n\n“Exactly,” said Khala Zara, and she handed Noor the string. Mr Gurgle, who had hoped to keep the bottle top, glared in silence.'},
  inside:{title:'Which metals are magnetic?',text:'Only four common metals are strongly magnetic: <b>iron, steel, nickel and cobalt</b>. Steel is mostly iron, so it is magnetic too.\n\nA magnet only <i>pulls</i> an unmagnetised magnetic material. It never pushes it. That is why the nail never jumped away from the magnet.\n\nA magnetic material is not a magnet until it is {{magnetised}}. A steel needle is {{unmagnetised}} at first. Stroke it 20 times, always in the same direction, with one end of a magnet. Now it is a weak magnet with its own N and S poles, and it can pick up a tiny pin.\n\nDo not trust the word "metal". Aluminium cans, copper pipes and gold rings are all non-magnetic.\n\n<b>Remember:</b> a magnet attracts magnetic materials. It ignores non-magnetic materials.'},
  challenge:{text:'Pick up all <b>3 magnetic things</b> with the magnet, without picking up anything else.',
    hint:'Hold the magnet close to each thing. The nail, the clip and the screw are the magnetic ones.',
    check:function(api){return api.state.found>=3;}},
  checks:[
    {q:'Which of these can a magnet pick up?',opts:['A steel paper clip','A copper coin','A plastic spoon'],a:0,why:'Steel is a magnetic material. Copper and plastic are not.'},
    {q:'Is every metal magnetic?',opts:['Yes, all metals','No, only some, such as iron, steel, nickel and cobalt','No, no metals are magnetic'],a:1,why:'Only a few metals are magnetic. Copper and aluminium are metals that a magnet ignores.'},
    {q:'A steel needle cannot pick up any pins. It is...',opts:['a magnet','a non-magnetic material','unmagnetised'],a:2,why:'Steel is a magnetic material, but until it is magnetised it is not acting as a magnet.'}
  ],
  home:'Ask a grown-up for a fridge magnet. Go round the kitchen and test spoons, foil, coins, pots and a pencil. Make two piles: "the magnet pulls it" and "the magnet ignores it". Were you surprised by anything?',
  dinner:'A steel food can and an aluminium drinks can look alike. How could a magnet help a recycling worker to sort them?'});

PL.disc({id:'paperclip-chain',room:'4.1',icon:'📎',title:'The Paper Clip Chain',minutes:9,
  words:['induced-magnet','soft-iron','hard-steel','temporary-magnet','permanent-magnet'],
  cover:['4.1.2','4.1.3','4.1.9'],
  spark:'Hold an iron nail near a big magnet. Does it hold paper clips? Slide the nail away. What happens to the clips? Now try a steel rod. Touch it, <b>stroke</b> it, then slide it away. Is it the same?',
  sim:function(api){
    var st=api.state;st.mat=0;st.d=0;st.p=0;st.m=0;st.held=0;st.acc=0;st.msg='';st.msgT=0;
    var Y=150;
    function newRod(mat){st.mat=mat;st.p=0;st.held=0;st.msgT=0;}
    api.slider('↔️ Rod distance from magnet',0,8,0,.5,function(v){st.d=v;},function(v){return v===0?'touching':v+' cm';});
    api.button('🔩 Use the iron nail',function(){newRod(0);});
    api.button('📏 Use the steel rod',function(){newRod(1);});
    api.button('👋 Stroke the rod with the magnet',function(){
      if(st.mat===0){st.msg='Soft iron does not need stroking. It is a magnet only while the big magnet is close.';}
      else if(st.d>1){st.msg='Slide the steel rod right up to the magnet first, then stroke it.';}
      else{st.p=Math.min(1,st.p+.35);st.msg='Stroke! The steel rod is becoming magnetised.';}
      st.msgT=3;
    });
    api.onTick(function(dt){
      var f=clamp(1-st.d/6,0,1),ind=st.mat===0?f:.5*f,target;
      st.m=Math.max(ind,st.p);target=Math.floor(st.m*4.99);
      st.acc+=dt;if(st.acc>.15){st.acc=0;if(st.held<target)st.held++;else if(st.held>target)st.held--;}
      if(st.msgT>0)st.msgT-=dt;
    });
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#b98b5a';ctx.fillRect(0,312,520,28);
      var rx=150+st.d*18,re=rx+150,i,c;
      barMag(86,Y,120,44,true);
      ctx.fillStyle=st.mat===0?'#7d8793':'#a9bccf';rr2(rx,Y-8,150,16,5);ctx.fill();
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(rx,Y-8,150,16,5);ctx.stroke();
      if(st.m>.25){txt('N',rx+10,Y-16,20,'#e2574c','center');txt('S',re-10,Y-16,20,'#3f87c9','center');}
      for(i=0;i<st.held;i++){ctx.strokeStyle='#6f7a86';ctx.lineWidth=3;rr2(re-16,Y+10+i*24,18,28,8);ctx.stroke();}
      for(i=0;i<4-st.held;i++){ctx.strokeStyle='#6f7a86';ctx.lineWidth=3;rr2(re-70+i*28,300,22,10,5);ctx.stroke();}
      txt(st.mat===0?'iron nail (soft iron)':'steel rod (hard steel)',12,28,20,'#17395c');
      txt('clips held: '+st.held,12,56,22,'#17395c');
      ctx.fillStyle='#fff';rr2(12,68,140,16,6);ctx.fill();ctx.fillStyle='#ffb64d';rr2(12,68,Math.max(2,140*st.m),16,6);ctx.fill();
      txt('magnetism in the rod',12,106,17,'#46647f');
      if(st.msgT>0)c=st.msg;
      else if(st.m<.05)c='The rod is not a magnet now. It dropped its clips.';
      else if(st.mat===1&&st.p>.05&&st.d>=6)c='The steel rod keeps its magnetism after the magnet is far away.';
      else c='The rod is a magnet while the big magnet is close.';
      api.caption(c);
    });
  },
  reveal:'The iron nail turned into a magnet all by itself, just by being close to a big magnet!\n\nThis is called induced magnetism. The nail is an {{induced-magnet}}. Its end nearest the big magnet gets the opposite pole, so they pull together.\n\nThe nail is made of {{soft-iron}}. It makes a {{temporary-magnet}}: when the big magnet goes away, nearly all the magnetism goes too.\n\n{{hard-steel|Steel}} is different. It is harder to magnetise, but once you have stroked it, it keeps its magnetism. It makes a {{permanent-magnet}}.',
  story:{title:'The Paper Clip Competition',text:'“The Great Paper Clip Competition!” announced Khala Zara, banging a spoon on a tin tray. “Whoever hangs the longest chain of clips from a {{magnet}} wins a plate of jalebis!”\n\nSami went first. He touched a big magnet to an iron nail, and the nail dangled four paper clips, one under another, like tiny silver monkeys.\n\n“The nail is a magnet!” cried Noor.\n\n“Lift the big magnet away,” said Khala Zara, grinning.\n\nSami lifted it. Plink, plink, plink, plink. All four clips fell on to Biscuit, who gave them the look that cats save for very rude people.\n\n“The nail was only an {{induced-magnet|induced magnet}},” explained Khala Zara. “It is made of {{soft-iron}}. It works when the magnet is close, then it forgets everything.”\n\nNoor tried something different. She took a steel knitting needle and stroked it twenty times along the magnet. Slowly, the needle picked up two clips. When she moved the big magnet away, the clips stayed!\n\n“Steel is harder to magnetise,” said Khala Zara, “but it remembers. That makes a {{permanent-magnet|permanent magnet}}.”\n\nNoor won the jalebis. Sami got the chai. Biscuit got the last jalebi, as an apology.'},
  inside:{title:'Soft iron or steel?',text:'Inside every magnetic material are tiny magnetic parts. In an unmagnetised piece they point every which way, so they cancel out. A magnet nearby makes them line up, and the piece becomes a magnet.\n\nIn <b>soft iron</b> the tiny parts turn easily and turn back easily. So it magnetises quickly and demagnetises quickly.\n\nIn <b>steel</b> the tiny parts are held tightly. They are hard to turn, but once turned they stay.\n\nThe induced pole is always the <i>opposite</i> of the nearest pole of the magnet, so an induced magnet is always attracted.\n\n<b>Uses.</b> Permanent magnets (steel) are used in compasses, fridge-door seals, loudspeakers and motors. Soft iron is used when magnetism must switch on and off, as in an {{electromagnet}}, such as a scrapyard crane that lifts old cars and drops them.'},
  challenge:{text:'Use the <b>steel rod</b>. Make it a magnet, then slide it <b>far away</b> from the big magnet. Can it still hold <b>2 or more</b> clips?',
    hint:'Slide the rod until it touches the magnet, press Stroke twice, then slide it away to 6 cm or more.',
    check:function(api){var s=api.state;return s.mat===1&&s.d>=6&&s.held>=2;}},
  checks:[
    {q:'The iron nail dropped all its clips when the magnet moved away. So soft iron makes a...',opts:['permanent magnet','temporary magnet','non-magnetic material'],a:1,why:'Soft iron loses its magnetism quickly, so it makes a temporary magnet.'},
    {q:'Which material is best for making a permanent magnet?',opts:['Copper','Soft iron','Steel'],a:2,why:'Steel keeps its magnetism for a long time.'},
    {q:'The south pole of a big magnet touches an iron nail. What pole appears at the nail’s nearest end?',opts:['A south pole','A north pole','No pole'],a:1,why:'An induced pole is the opposite kind, so the nail is pulled towards the magnet.'}
  ],
  home:'Ask a grown-up for a fridge magnet and a few paper clips. Touch one clip to the magnet, then touch a second clip to the first one. How long a chain can you hang? Then pull the magnet away. What happens to the chain?',
  dinner:'Scrapyard cranes use a magnet that can be switched off, not a steel one. Why do you think that is?'});

PL.disc({id:'field-detectives',room:'4.1',icon:'🕵️',title:'Field Detectives',minutes:11,
  words:['magnetic-field','field-line','compass'],
  cover:['4.1.5','4.1.6','4.1.7','4.1.8','4.1.10','4.1.11'],
  spark:'A magnet has an invisible secret all around it. Drag the little <b>compass</b> around the magnet. Watch its red needle. Press <b>Step</b> again and again to follow the needle. Where does it lead you?',
  sim:function(api){
    var st=api.state;st.s=1;st.mode=0;st.show=false;st.cx=90;st.cy=110;st.trail=[];st.lines=[];st.reached=false;st.drag=false;
    var AX=170,BX=360,Y=195,STEP=30;
    function poles(){
      var p=[{x:AX-45,y:Y,q:st.s},{x:AX+45,y:Y,q:-st.s}];
      if(st.mode===1){p.push({x:BX-45,y:Y,q:st.s});p.push({x:BX+45,y:Y,q:-st.s});}
      if(st.mode===2){p.push({x:BX-45,y:Y,q:-st.s});p.push({x:BX+45,y:Y,q:st.s});}
      return p;
    }
    function rebuild(){
      var P=poles(),n=Math.round(8+st.s*4),L=[],i,j,a;
      for(i=0;i<P.length;i++){if(P[i].q>0){for(j=0;j<n;j++){a=(j+.5)/n*Math.PI*2;L.push(traceLine(P,P[i].x+Math.cos(a)*9,P[i].y+Math.sin(a)*9));}}}
      st.lines=L;
    }
    function dir(x,y){var f=fieldAt(poles(),x,y);return f.m<1e-9?{x:1,y:0,m:0}:{x:f.x/f.m,y:f.y/f.m,m:f.m};}
    function stepAlong(){
      if(st.reached)return;
      var d=dir(st.cx,st.cy),d2=dir(st.cx+d.x*STEP/2,st.cy+d.y*STEP/2),nx=st.cx+d2.x*STEP,ny=st.cy+d2.y*STEP,P=poles(),i,dx,dy;
      for(i=0;i<P.length;i++){if(P[i].q<0){dx=nx-P[i].x;dy=ny-P[i].y;if(dx*dx+dy*dy<34*34){nx=P[i].x;ny=P[i].y;st.reached=true;}}}
      nx=clamp(nx,12,508);ny=clamp(ny,12,328);
      if(!st.trail.length)st.trail.push([st.cx,st.cy]);
      st.cx=nx;st.cy=ny;st.trail.push([nx,ny]);
      if(st.trail.length>200)st.trail.shift();
    }
    rebuild();
    api.slider('💪 Magnet strength',.5,2,1,.5,function(v){st.s=v;rebuild();st.reached=false;},function(v){return v<1?'weak':(v<1.6?'medium':'strong');});
    api.button('👣 Step the compass along',stepAlong,'go');
    api.button('🧲 Show / hide field lines',function(){st.show=!st.show;});
    api.button('➕ Second magnet: change it',function(){st.mode=(st.mode+1)%3;rebuild();st.trail=[];st.reached=false;});
    api.button('🧹 Clear the dots',function(){st.trail=[];st.reached=false;});
    api.onPointer({
      down:function(x,y){st.drag=true;st.cx=clamp(x,20,500);st.cy=clamp(y,20,320);st.trail=[[st.cx,st.cy]];st.reached=false;},
      move:function(x,y){if(st.drag){st.cx=clamp(x,20,500);st.cy=clamp(y,20,320);st.trail=[[st.cx,st.cy]];st.reached=false;}},
      up:function(x,y){st.drag=false;}});
    api.onDraw(function(){
      ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,520,340);
      var i,k,pts,d,x,y,px,py,v,lab;
      if(st.show){
        st.lines.forEach(function(pts){
          if(pts.length<3)return;
          ctx.strokeStyle='#5a7fb0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
          for(var j=1;j<pts.length;j++)ctx.lineTo(pts[j][0],pts[j][1]);ctx.stroke();
          k=Math.floor(pts.length/2);if(k+3<pts.length)arrow(pts[k][0],pts[k][1],pts[k+3][0],pts[k+3][1],'#5a7fb0',2);
        });
      }
      barMag(AX,Y,120,36,true);
      if(st.mode===1)barMag(BX,Y,120,36,true);
      if(st.mode===2)barMag(BX,Y,120,36,false);
      if(st.trail.length>1){
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(st.trail[0][0],st.trail[0][1]);
        for(i=1;i<st.trail.length;i++)ctx.lineTo(st.trail[i][0],st.trail[i][1]);ctx.stroke();
      }
      st.trail.forEach(function(p){circ(p[0],p[1],3.5,'#17395c');});
      d=dir(st.cx,st.cy);x=st.cx;y=st.cy;px=-d.y*5;py=d.x*5;
      circ(x,y,23,'#fffdf6','#17395c',3);
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(x+d.x*18,y+d.y*18);ctx.lineTo(x+px,y+py);ctx.lineTo(x-px,y-py);ctx.closePath();ctx.fill();
      ctx.fillStyle='#3f87c9';ctx.beginPath();ctx.moveTo(x-d.x*18,y-d.y*18);ctx.lineTo(x+px,y+py);ctx.lineTo(x-px,y-py);ctx.closePath();ctx.fill();
      circ(x,y,2.5,'#17395c');
      v=clamp(d.m*3000,0,1);lab=v>.6?'strong':(v>.2?'medium':'weak');
      txt('field here: '+lab,508,28,20,'#17395c','right');
      ctx.fillStyle='#e3edf5';rr2(368,38,140,14,6);ctx.fill();ctx.fillStyle='#e2574c';rr2(368,38,Math.max(2,140*v),14,6);ctx.fill();
      api.caption(st.reached?'You plotted a field line! It ran from the north pole round to the south pole.':(st.show?'Field lines leave the N pole and enter the S pole. Lines close together mean a stronger field.':'The red end of the compass needle points along the magnetic field.'));
    });
  },
  reveal:'You found the invisible part of a magnet!\n\nThe space around a magnet where it can push and pull is its {{magnetic-field}}. A {{compass}} is a tiny magnet that shows the field. Its red end points the way a north pole would be pushed.\n\nWe draw the field with {{field-line|field lines}}. They leave the north pole, loop round and come back in at the south pole. The arrows show the direction. Where the lines are close together, the field is strong. Where they spread out, it is weak.\n\nWhen two magnets meet, their fields join up or bend away. That is how the push and the pull happen.',
  story:{title:'The Compass That Went Mad',text:'Khala Zara had hidden a tin of ladoos somewhere on the rooftop. “The clue,” she said, “is: walk north for ten steps from the water tank.”\n\nNoor held up her {{compass}} like a famous explorer. The little red needle swung round, wobbled, and pointed straight at the toolbox.\n\n“North is a toolbox?” she said. “That is not in any book I have read.”\n\n“It is the {{magnetic-field}},” said Sami, who knew exactly what was in the toolbox. “I left my big magnet in there!”\n\nHe explained. A compass needle is a tiny magnet. Near the big magnet, the field was far stronger than the Earth’s own field. So the needle ignored the Earth and followed the toolbox.\n\n“{{field-line|Field lines}} go from the {{north-pole|north pole}} round to the south pole,” said Sami proudly, drawing the shape in the air. “Close together here, far apart over there.”\n\nThey carried the compass away from the toolbox. By the water tank the needle settled and pointed properly north. Ten steps later, Noor found the tin.\n\nThe ladoos were gone. Biscuit sat on the lid, licking her whiskers, looking as innocent as a cat can look.\n\n“A mystery,” sighed Noor happily, “with no field lines at all.”'},
  inside:{title:'Reading the lines',text:'Imagine a tiny north pole placed at any point. The field line there shows which way it would be pushed. It is pushed away from a north pole and pulled towards a south pole, so outside the magnet the lines run from <b>N to S</b>.\n\nThe lines never cross. If they did, a compass would not know which way to point!\n\n<b>Spacing shows strength.</b> Near the poles the lines are crowded, so the field is strong. Far away they spread out, so it is weak.\n\n<b>Plotting a line:</b> put a plotting compass near the N pole and mark where the needle points. Move the compass so its tail is on the mark. Repeat, then join the dots. (Iron filings sprinkled on paper show the same shape.)\n\n<b>Two magnets:</b> magnetic forces come from the interaction of magnetic fields. With N facing S the lines join across the gap: attraction. With the same poles facing, the lines bend away from each other: repulsion.'},
  challenge:{text:'Follow the compass with the <b>Step</b> button all the way from the north pole side to the <b>south pole</b>. You will plot a real field line!',
    hint:'Press “Step the compass along” again and again. The red end leads you from N round to S.',
    check:function(api){return !!api.state.reached;}},
  checks:[
    {q:'Outside a bar magnet, field lines run...',opts:['from the middle to both ends','from the south pole to the north pole','from the north pole to the south pole'],a:2,why:'Field lines leave the north pole and enter the south pole.'},
    {q:'Where are the field lines closest together?',opts:['Far away from the magnet','Near the poles','Everywhere equally'],a:1,why:'Crowded lines mean a strong field, and the poles are where a magnet is strongest.'},
    {q:'In a magnetic field, the red end of a compass needle points...',opts:['in the direction of the field','against the direction of the field','in a random direction'],a:0,why:'The red north end points the way a north pole would be pushed, which is the field direction.'}
  ],
  home:'Ask a grown-up for a compass and a magnet. Hold the compass still, then slowly bring the magnet close. Watch the needle swing. Walk the magnet round the compass: how does the needle follow it?',
  dinner:'Many birds and turtles seem to feel the Earth’s magnetic field to find their way. How might a bird know which way is north?'});

/* ================================================================== DISCOVERIES: 4.2 Charge, Current & Volts ================================================================== */
PL.disc({id:'balloon-charge',room:'4.2',icon:'🎈',title:'Balloon Magic',minutes:10,
  words:['static-electricity','charge','positive-charge','negative-charge','coulomb','electroscope'],
  cover:['4.2.1','4.2.2','4.2.3','4.2.4','4.2.7'],
  spark:'Rub the balloon on the wool again and again. Then hold it low over the bits of paper. What happens? Can you lift five bits at once? Touch the balloon to the glass jar on the right, too!',
  sim:function(api){
    var st=api.state,i;
    st.n=0;st.e=0;st.w=0;st.h=4;st.lifted=0;st.rubT=0;st.bits=[];
    for(i=0;i<6;i++)st.bits.push({x:190+i*24,y:300,up:false});
    function reset(){st.n=0;st.e=0;st.w=0;st.lifted=0;st.rubT=0;st.bits.forEach(function(b,k){b.x=190+k*24;b.y=300;b.up=false;});}
    api.slider('↕️ Balloon height above the paper',1,6,4,.5,function(v){st.h=v;},function(v){return v+' cm';});
    api.button('🤲 Rub the balloon on the wool',function(){if(st.n+st.e<12){st.n++;st.w++;}st.rubT=.35;},'go');
    api.button('🫙 Touch the glass jar with the balloon',function(){var sh=st.n*.5;st.e=Math.min(12,st.e+sh);st.n-=sh;});
    api.button('↺ Start again',reset);
    api.onTick(function(dt){
      var pull=st.n/st.h,bot=270-(st.h-1)*22,k,n=0;
      if(st.rubT>0)st.rubT-=dt;
      st.bits.forEach(function(b,i){
        b.up=pull>.9+.8*i&&st.rubT<=0;if(b.up)n++;
        k=Math.min(1,7*dt);
        b.x+=((b.up?250+(190+i*24-250)*.45:190+i*24)-b.x)*k;
        b.y+=((b.up?bot+12:300)-b.y)*k;
      });
      st.lifted=n;
    });
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#b98b5a';ctx.fillRect(0,306,520,34);
      var bx=st.rubT>0?118+Math.sin(st.rubT*40)*14:250,bot=st.rubT>0?215:270-(st.h-1)*22,bcy=bot-42,j,m,th;
      ctx.fillStyle='#ead9bd';rr2(30,150,100,90,14);ctx.fill();ctx.strokeStyle='#c9b48f';ctx.lineWidth=2;rr2(30,150,100,90,14);ctx.stroke();
      for(j=0;j<3;j++)line2(42,175+j*24,118,175+j*24,'#d8c4a3',2,[6,5]);
      for(m=0;m<Math.min(12,st.w);m++)txt('+',46+(m%4)*26,172+Math.floor(m/4)*24,20,'#c0392b','center');
      txt('wool',80,262,17,'#17395c','center');
      line2(bx,bot+4,bx+6,bot+34,'#8a94a0',2);
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.ellipse(bx,bcy,34,42,0,0,7);ctx.fill();
      ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(bx,bot+6);ctx.lineTo(bx-6,bot+13);ctx.lineTo(bx+6,bot+13);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(bx-12,bcy-16,8,13,.5,0,7);ctx.fill();
      for(m=0;m<Math.min(12,Math.round(st.n));m++)txt('−',bx-20+(m%4)*13,bcy-8+Math.floor(m/4)*17,20,'#fff','center');
      st.bits.forEach(function(b,i){ctx.fillStyle=['#fff','#ffe08a','#bfe0f5','#f9c9c0','#c9f0d8','#fff'][i];ctx.fillRect(b.x-6,b.y-6,12,12);ctx.strokeStyle='#8a94a0';ctx.lineWidth=1;ctx.strokeRect(b.x-6,b.y-6,12,12);});
      th=Math.min(42,st.e*7)*Math.PI/180;
      ctx.strokeStyle='#17395c';ctx.lineWidth=3;rr2(400,195,90,100,16);ctx.stroke();
      line2(445,148,445,210,'#8a94a0',4);circ(445,146,11,'#c9d3dc','#17395c',2);
      line2(445,210,445-Math.sin(th+.12)*44,210+Math.cos(th+.12)*44,'#ffb64d',4);
      line2(445,210,445+Math.sin(th+.12)*44,210+Math.cos(th+.12)*44,'#ffb64d',4);
      txt('electroscope',445,328,17,'#fff','center');
      txt('balloon: −'+(Math.round(st.n*10)/10),12,28,20,'#9a2a20');
      txt('wool: +'+st.w,12,54,20,'#9a2a20');
      txt('lifted: '+st.lifted+' of 6',12,80,20,'#17395c');
      api.caption(st.e>0.5?'The jar’s leaves spread apart. They carry the same kind of charge, so they repel.':(st.lifted>0?'The charged balloon pulls the paper up! Electrons moved from the wool to the balloon.':(st.n>0?'The balloon is charged. Bring it lower to lift the paper.':'Rub the balloon on the wool to charge it.')));
    });
  },
  reveal:'You made {{static-electricity}} with a balloon!\n\nEverything has tiny bits of {{charge}}. There are two kinds: {{positive-charge|positive}} and {{negative-charge|negative}}. Different kinds attract. The same kinds repel.\n\nWhen you rub a balloon on wool, tiny {{electron|electrons}} rub off the wool and on to the balloon. The balloon gains electrons, so it is negative. The wool loses them, so it is positive.\n\nThe {{electroscope}} shows charge: its leaves spread apart when it is charged. We measure charge in {{coulomb|coulombs}}.',
  story:{title:'The Hair-Raising Dust Comb',text:'Khala Zara was in a terrible flap. Her newest invention, the Hair-o-Matic, was supposed to comb hair neatly. Instead it made Noor’s hair stand straight up like a startled hedgehog.\n\n“It is a disaster,” said Noor, from under a cloud of her own hair. “I look like a lamp.”\n\nSami held a balloon over her head. Her hair leapt up to meet it.\n\n“Aha!” said Khala Zara. “The plastic comb rubs {{electron|electrons}} off your hair. The comb gets a {{negative-charge|negative charge}}. Your hair is left with a {{positive-charge|positive charge}}.”\n\n“Different charges attract,” added Sami, “so the hair reaches for the comb.”\n\n“And each hair has the same kind of {{charge}},” said Khala Zara, “so they all repel each other. That is why they stand apart.”\n\nNoor patted her hair down, but it sprang up again. “So it is {{static-electricity}},” she said.\n\n“A little bit of electricity that stays put,” said Khala Zara.\n\nBiscuit jumped on the table, got a fizz of static from the balloon, and bolted down the stairs with every hair standing out like a pom-pom. Mr Gurgle laughed so hard he fell off his perch.'},
  inside:{title:'Only electrons move',text:'Atoms have positive <b>protons</b> stuck in the middle and negative <b>electrons</b> around the outside. Electrons can be rubbed off. Protons cannot.\n\nSo in <b>charging by friction</b>, only <b>negative charge (electrons)</b> moves. The balloon gets extra electrons and becomes negative. The wool loses electrons and becomes positive. The total charge never changes. It only moves from one place to another.\n\nCharge is measured in <b>coulombs</b> (C). One coulomb is about six million million million electrons. A rubbed balloon holds far less than a millionth of a coulomb.\n\n<b>Why does the balloon lift the paper?</b> The paper has no charge overall. But the negative balloon pushes electrons to the far side of each bit, so the near side becomes positive. The near side is closer, so the pull beats the push.\n\n<b>Detecting charge:</b> a charged balloon lifts paper, and it makes the leaves of an electroscope spread apart.'},
  challenge:{text:'Charge the balloon and lift <b>5 or more</b> bits of paper at once!',
    hint:'Rub many times, then slide the balloon height down low, over the paper.',
    check:function(api){return api.state.lifted>=5;}},
  checks:[
    {q:'A balloon is rubbed on wool and becomes negative. What moved?',opts:['Protons moved on to the balloon','Electrons moved on to the balloon','Electrons moved on to the wool'],a:1,why:'Only electrons move. The balloon gained electrons, so it is negative.'},
    {q:'Two balloons with the same kind of charge hang close together. What happens?',opts:['They pull together','Nothing happens','They push each other away'],a:2,why:'The same kinds of charge repel.'},
    {q:'The leaves of a charged electroscope spread apart. Why?',opts:['They have different charges and attract','They have the same charge and repel','They have got hot'],a:1,why:'Both leaves carry the same kind of charge, so they push each other apart.'}
  ],
  home:'Ask a grown-up for a balloon and some tiny bits of paper. Rub the balloon on your hair or a woolly jumper for 20 seconds. Hold it just above the paper. Can you lift the bits? Try on a dry day, because damp air makes it harder.',
  dinner:'Why do you think we get little crackles of static when we take off a woolly jumper, mostly on dry days?'});

PL.disc({id:'conductor-test',room:'4.2',icon:'💡',title:'Does It Conduct?',minutes:9,
  words:['conductor','insulator','free-electron'],
  cover:['4.2.5','4.2.6','4.2.13'],
  spark:'A small battery and a bulb are waiting. The wire has a gap in it. Press a button to put a different material in the gap. Does the bulb glow? Test all six things!',
  sim:function(api){
    var st=api.state,M=[{n:'copper wire',c:true,col:'#c9773a'},{n:'iron nail',c:true,col:'#8a94a0'},{n:'pencil lead',c:true,col:'#3a3a42'},{n:'plastic ruler',c:false,col:'#f2a09a'},{n:'rubber band',c:false,col:'#4a4a4a'},{n:'dry wood',c:false,col:'#c9a06a'}],
        LEN=1040,i;
    st.sel=-1;st.tested=[0,0,0,0,0,0];st.found=0;st.t=0;st.s0=0;
    function pos(s){s=((s%LEN)+LEN)%LEN;if(s<140)return [70,262-s];s-=140;if(s<380)return [70+s,128];s-=380;if(s<140)return [450,128+s];s-=140;return [450-s,262];}
    function test(k){st.sel=k;st.tested[k]=1;var f=0;M.forEach(function(m,q){if(m.c&&st.tested[q])f++;});st.found=f;}
    ['🟠 copper wire','🔩 iron nail','✏️ pencil lead','📏 plastic ruler','🟤 rubber band','🪵 dry wood'].forEach(function(l,k){api.button(l,function(){test(k);});});
    api.button('↺ Clear the gap',function(){st.sel=-1;});
    api.onTick(function(dt){
      st.t+=dt;
      if(st.sel>=0&&M[st.sel].c)st.s0+=70*dt;
    });
    api.onDraw(function(){
      skyBg();
      var on=st.sel>=0&&M[st.sel].c,k,p,x;
      line2(70,262,70,128,'#6b7a8a',6);line2(70,128,200,128,'#6b7a8a',6);line2(320,128,450,128,'#6b7a8a',6);line2(450,128,450,262,'#6b7a8a',6);line2(450,262,295,262,'#6b7a8a',6);line2(225,262,70,262,'#6b7a8a',6);
      /* the gap and the test piece */
      if(st.sel<0){ctx.strokeStyle='#8a94a0';ctx.lineWidth=2;ctx.setLineDash([6,5]);rr2(200,108,120,40,6);ctx.stroke();ctx.setLineDash([]);txt('gap',260,134,20,'#46647f','center');}
      else{
        ctx.fillStyle=M[st.sel].col;rr2(200,108,120,40,6);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(200,108,120,40,6);ctx.stroke();
        for(k=0;k<12;k++)circ(214+(k%6)*20,k<6?118:138,6,'rgba(255,255,255,.75)','#46647f',1.5);
      }
      /* electrons in the wires and in the piece */
      for(k=0;k<16;k++){p=pos(k*LEN/16+st.s0);if(p[0]>=200&&p[0]<=320&&p[1]===128)continue;circ(p[0],p[1],4.5,'#3f87c9','#17395c',1);}
      if(st.sel>=0){
        for(k=0;k<6;k++){
          if(on){x=205+((k*20+st.s0*.7)%110);circ(x,128+Math.sin(st.t*5+k)*3,4.5,'#3f87c9','#17395c',1);}
          else{circ(214+(k%6)*20+Math.cos(st.t*3+k)*8,(k%2?118:138)+Math.sin(st.t*3+k)*8,4.5,'#3f87c9','#17395c',1);}
        }
      }
      /* battery and bulb */
      ctx.fillStyle='#3a4a63';rr2(225,248,70,28,6);ctx.fill();ctx.fillStyle='#e2574c';rr2(275,248,20,28,6);ctx.fill();
      txt('−',236,270,24,'#fff','center');txt('+',285,270,24,'#fff','center');txt('battery',260,302,17,'#17395c','center');
      if(on){ctx.fillStyle='rgba(255,214,90,.55)';ctx.beginPath();ctx.arc(450,195,40+Math.sin(st.t*6)*2,0,7);ctx.fill();}
      circ(450,195,22,on?'#ffe27a':'#dfe6ec','#17395c',3);
      line2(440,200,445,190,'#17395c',2);line2(445,190,455,190,'#17395c',2);line2(455,190,460,200,'#17395c',2);
      txt('bulb',486,200,17,'#17395c','left');
      if(st.sel>=0){txt(M[st.sel].n,260,92,20,'#17395c','center');txt(on?'CONDUCTOR ✅ bulb glows':'INSULATOR 🚫 bulb stays dark',260,64,22,on?'#3f7a2f':'#9a2a20','center');}
      txt('conductors found: '+st.found+' of 3',12,28,20,'#17395c');
      api.caption(st.sel<0?'Pick a material to put in the gap.':(on?'Free electrons in '+M[st.sel].n+' drift along and carry the charge round.':'In '+M[st.sel].n+' every electron is stuck to its atom, so nothing flows.'));
    });
  },
  reveal:'The bulb glowed with copper, iron and pencil lead. It stayed dark with plastic, rubber and wood.\n\nA material that lets charge flow through it is a {{conductor}}. A material that blocks the flow is an {{insulator}}.\n\nWhy? Metals have {{free-electron|free electrons}} that are not stuck to any one atom. When the battery pushes, they drift along the wire. In an insulator, every electron is held tightly by its own atom, so nothing can drift.\n\nPencil “lead” is really graphite, a form of carbon. It is not a metal, but it conducts well too!',
  story:{title:'The Torch in the Dark',text:'The power went off, as it often did in the evening, and the whole rooftop fell dark.\n\n“Load-shedding again,” sighed Khala Zara. “Fetch the torch!”\n\nSami found it, but the torch would not shine. The little switch inside had snapped, leaving a gap in the circuit.\n\n“We need something to bridge the gap,” said Khala Zara. “Something that lets charge through.”\n\nNoor tried a plastic spoon. Nothing. A rubber band. Nothing. Mr Gurgle offered a feather with great pride. Nothing at all.\n\n“Those are all {{insulator|insulators}},” said Khala Zara. “They have no {{free-electron|free electrons}}. Every electron is stuck to its own atom.”\n\nSami pushed a steel paper clip across the gap. The bulb glowed gold, and everyone cheered.\n\n“Metal is a {{conductor}},” said Noor, remembering. “It has free electrons that drift along when the battery pushes them.”\n\n“Correct,” said Khala Zara. “And why is the wire inside the torch wrapped in plastic?”\n\n“So the electricity stays in the wire,” said Sami. “Because plastic is an insulator.”\n\nBiscuit sat in the beam of light, looking rather pleased with herself, as though she had arranged the whole thing.'},
  inside:{title:'The electron model',text:'Every atom has electrons whizzing round it. In an <b>insulator</b> all the electrons are held tight. There is nothing free to carry charge, so nothing flows.\n\nIn a metal, each atom lets go of one or two electrons. These <b>free electrons</b> wander between the atoms like children in a playground. Connect a battery and they drift, all in the same direction. That drift is the electric current.\n\nGood conductors: copper, silver, aluminium, iron, graphite. Good insulators: plastic, rubber, glass, dry wood, air.\n\nThat is why a cable has a copper centre (a conductor) and a plastic coat (an insulator).\n\n<b>The experiment:</b> make a simple circuit with a small battery, a bulb and wires, and leave a gap. Put each material in the gap. If the bulb lights, the material is a conductor. If not, it is an insulator. Only ever use a small battery for this, never the mains.'},
  challenge:{text:'Test the materials and find all <b>3 conductors</b>.',
    hint:'Try every button. The bulb glows only for the conductors.',
    check:function(api){return api.state.found>=3;}},
  checks:[
    {q:'The bulb lights when pencil lead is in the gap. So graphite is...',opts:['an insulator','a conductor','a magnet'],a:1,why:'It let charge flow, so it is a conductor.'},
    {q:'Why can a metal carry an electric current?',opts:['It has free electrons that can drift','It has no electrons at all','It is shiny'],a:0,why:'Free electrons move through the metal and carry the charge.'},
    {q:'Why are electric cables covered in plastic?',opts:['Plastic is a conductor','It makes the wire heavier','Plastic is an insulator, so the electricity stays in the wire'],a:2,why:'The plastic coat blocks the charge from escaping and protects us.'}
  ],
  home:'Ask a grown-up to help you make a circuit from a small torch battery, a little bulb and wires, leaving a gap. Test a coin, a spoon, paper, a rubber band and a pencil in the gap. Only use the battery. Never use a wall socket.',
  dinner:'Why do you think the handles of an electrician’s pliers and screwdrivers are made of plastic or rubber?'});

PL.disc({id:'invisible-push',room:'4.2',icon:'⚡',title:'The Invisible Push',minutes:10,
  words:['electric-field','point-charge','uniform-field'],
  cover:['4.2.8','4.2.9','4.2.10'],
  spark:'A tiny gold ball with a plus sign wants to move. Place it anywhere with your finger, press <b>Release</b>, and watch which way it goes. Try all three pictures. Where does it go in each one?',
  sim:function(api){
    var st=api.state,CX=260,CY=170,R=50;
    st.mode=0;st.sign=1;st.tx=390;st.ty=90;st.vx=0;st.vy=0;st.run=false;st.arr=0;
    function home(){st.tx=st.mode===2?260:390;st.ty=st.mode===2?170:90;st.vx=0;st.vy=0;st.run=false;}
    function force(x,y){
      var dx=x-CX,dy=y-CY,r=Math.sqrt(dx*dx+dy*dy)||1;
      if(st.mode===2){if(x>=120&&x<=400&&y>92&&y<248)return {x:0,y:st.sign,m:1};return {x:0,y:0,m:0};}
      if(st.mode===1&&r<R)return {x:0,y:0,m:0};
      return {x:dx/r*st.sign,y:dy/r*st.sign,m:clamp(3600/(r*r),0.05,2)};
    }
    api.button('🔄 Swap + and −',function(){st.sign=-st.sign;home();});
    api.button('🖼️ Next picture',function(){st.mode=(st.mode+1)%3;home();});
    api.button('🟡 Release the gold ball',function(){st.run=true;st.vx=0;st.vy=0;},'go');
    api.button('↺ Put it back',home);
    api.onPointer({
      down:function(x,y){st.tx=clamp(x,16,504);st.ty=clamp(y,16,324);st.run=false;st.vx=0;st.vy=0;},
      move:function(x,y){},up:function(x,y){}});
    api.onTick(function(dt){
      if(!st.run)return;
      var F=force(st.tx,st.ty),r;
      st.vx+=F.x*F.m*700*dt;st.vy+=F.y*F.m*700*dt;
      st.tx+=st.vx*dt;st.ty+=st.vy*dt;
      if(st.mode===2){
        if(st.ty>=240){st.ty=240;st.run=false;if(st.sign>0)st.arr++;}
        else if(st.ty<=100){st.ty=100;st.run=false;if(st.sign<0)st.arr++;}
      }else{
        r=Math.sqrt((st.tx-CX)*(st.tx-CX)+(st.ty-CY)*(st.ty-CY));
        if(r<18&&st.sign<0){st.run=false;}
        if(st.tx<-20||st.tx>540||st.ty<-20||st.ty>360)home();
      }
    });
    api.onDraw(function(){
      skyBg();
      var j,a,F,L,x,y,col=st.sign>0?'#e2574c':'#3f87c9',sg=st.sign>0?'+':'−',names=['one point charge','a charged metal ball','two flat plates'];
      if(st.mode<2){
        for(j=0;j<12;j++){
          a=j/12*Math.PI*2;x=Math.cos(a);y=Math.sin(a);
          line2(CX+x*(st.mode?R:20),CY+y*(st.mode?R:20),CX+x*140,CY+y*140,'#5a7fb0',2);
          if(st.sign>0)arrow(CX+x*84,CY+y*84,CX+x*104,CY+y*104,'#5a7fb0',2);else arrow(CX+x*104,CY+y*104,CX+x*84,CY+y*84,'#5a7fb0',2);
        }
        if(st.mode===0){circ(CX,CY,17,col,'#17395c',2);txt(sg,CX,CY+9,26,'#fff','center');}
        else{circ(CX,CY,R,st.sign>0?'#f8c9c3':'#c7dff3',col,4);txt('no field inside',CX,CY+6,17,'#17395c','center');for(j=0;j<8;j++){a=j/8*Math.PI*2+.4;txt(sg,CX+Math.cos(a)*(R-9),CY+Math.sin(a)*(R-9)+6,20,col,'center');}}
      }else{
        ctx.fillStyle=col;rr2(120,80,280,12,4);ctx.fill();ctx.fillStyle=st.sign>0?'#3f87c9':'#e2574c';rr2(120,248,280,12,4);ctx.fill();
        txt((st.sign>0?'+ + + + + + +':'− − − − − − −'),260,72,20,col,'center');txt((st.sign>0?'− − − − − − −':'+ + + + + + +'),260,284,20,st.sign>0?'#3f87c9':'#e2574c','center');
        for(j=0;j<7;j++){x=140+j*40;line2(x,94,x,246,'#5a7fb0',2);if(st.sign>0)arrow(x,160,x,182,'#5a7fb0',2);else arrow(x,182,x,160,'#5a7fb0',2);}
      }
      F=force(st.tx,st.ty);L=st.mode===2?42:clamp(F.m*34,0,64);
      if(!st.run&&L>6){arrow(st.tx,st.ty,st.tx+F.x*L,st.ty+F.y*L,'#17395c',4);txt('force',st.tx+F.x*L*1.1+(F.x>=0?4:-4),st.ty+F.y*L*1.1+(F.y>0?18:-8),17,'#17395c',F.x>=0?'left':'right');}
      circ(st.tx,st.ty,11,'#ffb64d','#a8710f',2);txt('+',st.tx,st.ty+7,20,'#17395c','center');
      txt(names[st.mode],12,28,20,'#17395c');
      api.caption(st.mode===2?'Between the plates the field is the same everywhere: straight, parallel, evenly spaced lines.':(st.mode===1?'Outside the metal ball the lines look like those of a point charge. Inside there is no field.':'Around a point charge the lines are straight, like the spokes of a wheel.'));
    });
  },
  reveal:'A charged thing is surrounded by an invisible zone of push and pull. Your gold ball felt it from far away!\n\nScientists call this zone an {{electric-field}}. It is a place where a charge feels a force. We draw it with lines and arrows. The arrows show which way a <b>positive</b> charge would be pushed.\n\nAround a single {{point-charge}} the lines are straight and spread out like the spokes of a wheel: out from +, in towards −.\n\nBetween two flat plates, one + and one −, the lines are straight, parallel and evenly spaced. That is a {{uniform-field}}.',
  story:{title:'The Dust-o-Matic',text:'Khala Zara’s workshop was so dusty that Sami sneezed fourteen times in one minute. Noor counted.\n\n“Time for a new invention,” declared Khala Zara. “The Dust-o-Matic!”\n\nIt looked like two baking trays standing face to face, with a gap between them. One tray was joined to the positive end of her special power supply. The other was joined to the negative end. (Only a trained engineer should ever try this.)\n\n“Between the trays,” she said, “there is an {{electric-field}}. Straight lines, all parallel, all evenly spaced: a {{uniform-field}}.”\n\n“What about around one dust speck?” asked Sami.\n\n“A single speck is like a {{point-charge|point charge}},” said Khala Zara. “Its lines spread out like the spokes of a wheel.”\n\nShe blew a puff of chalk dust between the trays. Each speck had picked up a little positive charge. The specks drifted straight across the gap and stuck to the negative tray.\n\n“A positive charge feels a force in the direction of the field,” said Noor, reading from the instructions. “From the plus tray to the minus tray.”\n\n“Exactly,” said Khala Zara. “Factory chimneys use the same idea to clean their smoke.”\n\nBiscuit, who had been in the way of the chalk dust, looked like a very surprised snowman.'},
  inside:{title:'Field patterns and the direction rule',text:'The rule: <b>the direction of an electric field at a point is the direction of the force on a positive charge placed there.</b>\n\nThat is why field lines come <i>out of</i> positive charges (they push another + away) and go <i>into</i> negative charges (they pull a + in).\n\n<b>Three patterns to know:</b>\n(a) A point charge: straight lines like the spokes of a wheel, outwards or inwards.\n(b) A charged metal sphere: outside, the lines look like those of a point charge at the centre. Inside the metal there is no field.\n(c) Two parallel plates, one + and one −: straight, parallel, evenly spaced lines from + to −. We ignore the lines that bend at the edges.\n\nDo not mix this up with a <i>magnetic</i> field. Magnetic field lines make closed loops. Electric field lines start on + and end on −.'},
  challenge:{text:'Go to the <b>two plates</b> picture. Release the gold ball and see which plate it runs to.',
    hint:'Press “Next picture” twice, then “Release the gold ball”.',
    check:function(api){return api.state.arr>=1;}},
  checks:[
    {q:'The direction of an electric field at a point is the direction of the force on...',opts:['a negative charge','a positive charge','an uncharged object'],a:1,why:'By agreement, field direction is the way a positive charge would be pushed.'},
    {q:'Between two flat charged plates, the field lines are...',opts:['curved like a rainbow','crowded in the middle','straight, parallel and evenly spaced'],a:2,why:'That is a uniform field.'},
    {q:'A positive charge sits near a positive point charge. Which way is it pushed?',opts:['Away from it','Towards it','Sideways'],a:0,why:'The same kinds of charge repel, so the force points away.'}
  ],
  home:'Rub a balloon on your hair. Ask a grown-up to run a very thin, slow stream of water from the tap. Hold the balloon near the stream (do not touch it). Does the stream bend? The balloon’s electric field is pulling on the water.',
  dinner:'Dust sticks to a TV or computer screen. Why do you think the screen attracts dust?'});

PL.disc({id:'charge-flow',room:'4.2',icon:'🌊',title:'A River of Charge',minutes:10,
  words:['current','ampere','ammeter','conventional-current'],
  cover:['4.2.11','4.2.12','4.2.15','4.2.16'],
  spark:'The blue dots are chunks of charge sliding along a wire. Slide the control to send more charge each second. Then press <b>Count</b> and see how many dots pass the counter in 4 seconds.',
  sim:function(api){
    var st=api.state,SP=60,k;
    st.I=2;st.range=10;st.Q=0;st.t=0;st.run=false;st.done=false;st.s0=0;
    api.slider('🎚️ Flow of charge',.5,5,2,.5,function(v){st.I=v;},function(v){return v.toFixed(1)+' coulombs each second';});
    api.button('⏱️ Count charge for 4 seconds',function(){st.Q=0;st.t=0;st.run=true;st.done=false;},'go');
    api.button('🔁 Meter range: 1 A or 10 A',function(){st.range=st.range===10?1:10;});
    api.onTick(function(dt){
      st.s0+=st.I*SP*dt;
      if(st.run){st.t+=dt;st.Q+=st.I*dt;if(st.t>=4){st.Q-=st.I*(st.t-4);st.t=4;st.run=false;st.done=true;}}
    });
    api.onDraw(function(){
      skyBg();
      var x,over=st.I>st.range,q=st.t>0.2?st.Q/st.t:st.I;
      ctx.fillStyle='#eef3f7';rr2(24,112,472,66,33);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;rr2(24,112,472,66,33);ctx.stroke();
      line2(260,96,260,194,'#e2574c',3,[6,5]);txt('counter',260,90,17,'#9a2a20','center');
      for(k=0;k<9;k++){
        x=((k*SP+st.s0)%540)-12;
        if(x<44||x>476)continue;
        circ(x,145,Math.abs(x-260)<10?12:10,Math.abs(x-260)<10?'#ffb64d':'#3f87c9','#17395c',2);txt('−',x,152,20,'#fff','center');
      }
      txt('−',10,154,28,'#3f87c9','left');txt('+',492,154,28,'#e2574c','left');
      arrow(340,66,180,66,'#e2574c',4);txt('conventional current (+ to −)',260,52,17,'#9a2a20','center');
      arrow(180,214,340,214,'#3f87c9',4);txt('electrons move (− to +)',260,240,17,'#245f9a','center');
      dial(90,300,52,st.I,st.range,'A');
      txt(st.I.toFixed(1)+' A',90,334,18,'#17395c','center');
      txt('range 0 to '+st.range+' A',226,296,18,'#17395c','center');
      if(over)txt('⚠ off the scale!',226,320,18,'#9a2a20','center');
      ctx.fillStyle='rgba(255,253,246,.92)';rr2(332,250,180,84,10);ctx.fill();ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;rr2(332,250,180,84,10);ctx.stroke();
      txt('Q = '+st.Q.toFixed(1)+' C',344,276,19,'#17395c');
      txt('t = '+st.t.toFixed(1)+' s',344,300,19,'#17395c');
      txt('Q ÷ t = '+q.toFixed(1)+' A',344,324,19,'#3f7a2f');
      api.caption(over?'The needle is off the scale. Choose the bigger range on the meter.':(st.done?'In 4 seconds '+st.Q.toFixed(1)+' coulombs passed. Current = '+st.Q.toFixed(1)+' ÷ 4 = '+(st.Q/4).toFixed(1)+' amperes.':'Each blue dot is one coulomb. Current is the number of dots passing each second.'));
    });
  },
  reveal:'The more dots that passed the counter each second, the bigger the flow.\n\nThat flow of charge is called {{current}}. We measure it in {{ampere|amperes}} (A). One ampere means one {{coulomb}} of charge passes each second. In the experiment, each dot was one coulomb.\n\nA meter that measures current is an {{ammeter}}. It is put in the wire, so the current flows through it.\n\nThe real charge carriers in a metal are electrons. They move from the negative end to the positive end. But long ago, scientists drew current the other way round, and we still do. That drawn direction is {{conventional-current|conventional current}}: from + to −.',
  story:{title:'The Lassi-o-Matic',text:'Khala Zara’s kitchen was two floors below her rooftop workshop, and she was tired of climbing the stairs for lassi. So she built the Lassi-o-Matic: a long pipe with a pump.\n\n“How fast is it flowing?” asked Sami, with his notebook.\n\n“Count the litres that pass this mark each second,” said Khala Zara. “Flow of lassi in litres per second. It is just like {{current}} in a wire.”\n\n“Current is the flow of {{charge}},” said Noor, “measured in {{ampere|amperes}}. One ampere is one {{coulomb}} every second!”\n\nSami counted. Six litres passed in two seconds. “That is three litres each second!” he cried. “Amount divided by time!”\n\n“Exactly,” said Khala Zara. “If we put an {{ammeter}} in an electric wire, it does the counting for us.”\n\nJust then the pump hiccupped. A huge gulp of lassi arrived on the roof all at once and landed on Mr Gurgle.\n\n“Now that,” said Noor, “is a very large current.”\n\n“And a very surprised pigeon,” said Khala Zara. On her board she wrote: the electrons really go from − to +, but we draw the arrow from + to −. “That is {{conventional-current|conventional current}}. Do not ask me why. Ask a scientist from long ago.”'},
  inside:{title:'I = Q ÷ t',text:'Current is the charge passing a point each second.\n\n<b>I = Q ÷ t</b>\n\nI is the current in amperes (A). Q is the charge in coulombs (C). t is the time in seconds (s).\n\nExample: 12 coulombs pass in 4 seconds. I = 12 ÷ 4 = <b>3 A</b>. Turn it round: Q = I × t, so 3 A for 4 s moves 3 × 4 = 12 C.\n\n<b>Reading an ammeter.</b> It goes {{series|in series}} with the part you are measuring. Choose a range bigger than the current you expect. If the needle goes off the scale, switch to a bigger range. A digital ammeter shows the same reading as numbers.\n\n<b>Direction.</b> Free electrons drift from negative to positive. Conventional current is drawn from positive to negative. Both describe the same flow, with opposite arrows!'},
  challenge:{text:'Let exactly <b>12 coulombs</b> of charge pass the counter in 4 seconds.',
    hint:'Q = I × t. In 4 seconds, which flow of charge gives 12 coulombs?',
    check:function(api){var s=api.state;return !!s.done&&Math.abs(s.Q-12)<.25;}},
  checks:[
    {q:'6 coulombs pass a point in 2 seconds. What is the current?',opts:['3 A','12 A','4 A'],a:0,why:'I = Q ÷ t = 6 ÷ 2 = 3 amperes.'},
    {q:'Which way do the free electrons move in a metal wire?',opts:['From positive to negative','From negative to positive','They do not move at all'],a:1,why:'Electrons are negative, so they move from the negative end towards the positive end.'},
    {q:'What does an ammeter measure?',opts:['Voltage','Resistance','Current'],a:2,why:'An ammeter measures the current in amperes.'}
  ],
  home:'Pour water from a jug into a bowl for 10 seconds while a grown-up times you. Count how many cupfuls you poured, then divide by the seconds. That is a “flow rate”, just as current is the flow rate of charge!',
  dinner:'Why do you think we use the word “current” for electricity, the same word as a river’s current?'});

PL.disc({id:'ac-dc',room:'4.2',icon:'🔁',title:'One Way or Back and Forth?',minutes:8,
  words:['direct-current','alternating-current','mains'],
  cover:['4.2.14'],
  spark:'Two kinds of power supply are waiting. Press each one and watch the dots and the wavy graph. Do the dots always travel the same way? What does the graph do?',
  sim:function(api){
    var st=api.state;st.mode=0;st.f=1;st.tm=0;st.cycles=0;st.hist=[];st.drift=0;st.cur=1;
    api.button('🔋 Battery (d.c.)',function(){st.mode=0;st.hist=[];});
    api.button('🔌 Mains-type supply (a.c.)',function(){st.mode=1;st.hist=[];});
    api.slider('🌊 Waves each second (slowed down)',.5,2.5,1,.5,function(v){st.f=v;},function(v){return v.toFixed(1)+' a second';});
    api.onTick(function(dt){
      st.tm+=dt;
      if(st.mode===1){st.cur=Math.sin(2*Math.PI*st.f*st.tm);st.cycles+=st.f*dt;}
      else{st.cur=1;st.drift+=60*dt;}
      st.hist.push(st.cur);if(st.hist.length>180)st.hist.shift();
    });
    api.onDraw(function(){
      skyBg();
      var k,x,base,disp,i,y0=240;
      ctx.fillStyle='#eef3f7';rr2(30,50,390,50,25);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;rr2(30,50,390,50,25);ctx.stroke();
      for(k=0;k<7;k++){
        base=62+k*48;
        disp=st.mode?-22*Math.cos(2*Math.PI*st.f*st.tm)+22:st.drift%48;
        x=st.mode?base+disp-11:62+((k*48+disp)%336);
        circ(x,75,9,'#3f87c9','#17395c',2);txt('−',x,82,20,'#fff','center');
      }
      circ(462,75,26,'#ffe27a','#17395c',3);
      ctx.fillStyle='rgba(255,214,90,'+(0.15+0.5*Math.abs(st.cur))+')';ctx.beginPath();ctx.arc(462,75,36,0,7);ctx.fill();
      txt('electrons',225,40,17,'#17395c','center');
      /* graph */
      line2(60,y0-80,60,y0+80,'#17395c',2);line2(60,y0,500,y0,'#17395c',2);
      txt('one way',66,y0-70,17,'#46647f');txt('other way',66,y0+82,17,'#46647f');txt('time →',500,y0+22,17,'#46647f','right');
      ctx.strokeStyle=st.mode?'#e2574c':'#3f87c9';ctx.lineWidth=4;ctx.beginPath();
      for(i=0;i<st.hist.length;i++){x=60+(i+180-st.hist.length)/180*440;if(i===0)ctx.moveTo(x,y0-st.hist[i]*65);else ctx.lineTo(x,y0-st.hist[i]*65);}
      ctx.stroke();
      txt(st.mode?'a.c.: waves up and down':'d.c.: a flat line',280,150,22,st.mode?'#9a2a20':'#245f9a','center');
      api.caption(st.mode?'Alternating current: the electrons shuffle forwards and backwards. Real mains in Pakistan makes 50 waves every second.':'Direct current: the electrons always drift the same way, so the graph is a flat line.');
    });
  },
  reveal:'The battery pushed the electrons one way only. The mains-type supply made them shuffle forwards and backwards.\n\nCurrent that flows one way all the time is {{direct-current}} (d.c.). Batteries give d.c.\n\nCurrent that keeps reversing is {{alternating-current}} (a.c.). The {{mains}} electricity in our homes is a.c. In Pakistan it swaps direction 100 times every second. That is 50 full waves, or 50 hertz.\n\nOn a graph, d.c. is a flat line. a.c. is a wave.',
  story:{title:'The Flickering Light',text:'Sami had borrowed Khala Zara’s phone to film Biscuit in slow motion. When he played the video back, something odd happened.\n\n“The tube light is flickering!” he said. “But in real life it looks steady.”\n\nKhala Zara looked up at the old tube light above the workshop table. “Ah, that is the {{mains}}. The wall socket gives {{alternating-current|alternating current}}, a.c. It keeps changing direction. In our country it goes forwards and backwards 100 times every second.”\n\n“Fifty full waves,” said Noor, “which is fifty hertz.”\n\n“And a battery?” asked Sami.\n\n“A battery gives {{direct-current|direct current}}, d.c. The charge always flows one way, like a one-way street. That is why your torch never flickers.”\n\nNoor took a pencil and drew a flat line for d.c. and a wavy line for a.c. “A straight road and a rollercoaster,” she said.\n\n“A very, very fast rollercoaster,” said Khala Zara. “Too fast for your eyes, but not for a phone’s slow-motion camera.”\n\nBiscuit, who was sitting under the light, flicked her tail fifty times a second, or so Sami claimed. Nobody could prove it.'},
  inside:{title:'Reading the graph',text:'Plot current against time.\n\n<b>d.c.</b> is a flat line. The current keeps the same size and direction. Cells, batteries and solar cells give d.c.\n\n<b>a.c.</b> is a wave that goes above the line, then below it. Above means current one way. Below means current the other way. The electrons do not travel round and round. They shuffle backwards and forwards on the spot, yet they still carry energy to the bulb.\n\nOne full wave is one cycle. The number of cycles each second is the {{frequency}}, measured in {{hertz}} (Hz). Pakistan’s mains is 50 Hz.\n\nWhy do homes use a.c.? Its voltage can be changed easily by a {{transformer}}, which you will meet in room 4.5.'},
  challenge:{text:'Switch on the <b>mains-type supply (a.c.)</b> and watch the wave repeat <b>3 times</b>.',
    hint:'Press the a.c. button and wait. A faster wave repeats sooner.',
    check:function(api){return api.state.cycles>=3;}},
  checks:[
    {q:'Which kind of current always flows the same way?',opts:['Direct current','Alternating current','Both kinds'],a:0,why:'Direct current (d.c.) flows in one direction only.'},
    {q:'What does a graph of alternating current look like?',opts:['A flat line','A wave','A single dot'],a:1,why:'a.c. keeps reversing, so the graph goes up and down like a wave.'},
    {q:'A torch battery gives...',opts:['alternating current','mains electricity','direct current'],a:2,why:'Batteries supply direct current.'}
  ],
  home:'Look at the labels on a phone charger and a torch. A grown-up can point out the tiny symbols: a wavy line (~) means a.c. and a straight line with dashes underneath means d.c. Which one plugs into the wall? Which one uses batteries? Do not plug anything in just to look!',
  dinner:'A phone charger plugs into the wall (a.c.), but a phone battery needs d.c. What do you think the charger has to do?'});

PL.disc({id:'volts-push',room:'4.2',icon:'🔋',title:'Volts: The Push',minutes:11,
  words:['electromotive-force','potential-difference','voltage','volt','voltmeter'],
  cover:['4.2.17','4.2.18','4.2.19','4.2.20','4.2.21','4.2.22','4.2.23'],
  spark:'A battery gives each little coin of charge a bundle of energy. The bulb takes it back as light. Slide the controls. How much energy does the battery give in all? Watch the coins glow gold when they are full!',
  sim:function(api){
    var st=api.state,LEN=960;
    st.E=3;st.Q=4;st.range=15;st.t=0;
    function pos(u){u=((u%LEN)+LEN)%LEN;if(u<120)return [80,230-u];u-=120;if(u<360)return [80+u,110];u-=360;if(u<120)return [440,110+u];u-=120;return [440-u,230];}
    function en(u){u=((u%LEN)+LEN)%LEN;if(u<40)return 0;if(u<80)return (u-40)/40;if(u<520)return 1;if(u<560)return 1-(u-520)/40;return 0;}
    api.slider('🔋 Battery push (volts)',1,12,3,.5,function(v){st.E=v;},function(v){return v.toFixed(1)+' V';});
    api.slider('🪙 Coins of charge (coulombs)',1,8,4,1,function(v){st.Q=v;},function(v){return v+' C';});
    api.button('🔁 Meter range: 5 V or 15 V',function(){st.range=st.range===15?5:15;});
    api.onTick(function(dt){st.t+=dt*90;});
    api.onDraw(function(){
      skyBg();
      var k,p,e,n=Math.round(st.Q),W=st.E*st.Q,over=st.E>st.range;
      line2(80,230,80,190,'#6b7a8a',6);line2(80,150,80,110,'#6b7a8a',6);line2(80,110,440,110,'#6b7a8a',6);line2(440,110,440,150,'#6b7a8a',6);line2(440,190,440,230,'#6b7a8a',6);line2(440,230,80,230,'#6b7a8a',6);
      ctx.fillStyle='#3a4a63';rr2(60,146,40,48,6);ctx.fill();txt('+',80,168,22,'#ffb64d','center');txt('−',80,188,24,'#bfe0f5','center');
      ctx.fillStyle='rgba(255,214,90,'+(0.1+0.5*st.E/12)+')';ctx.beginPath();ctx.arc(440,170,38,0,7);ctx.fill();
      circ(440,170,24,'#ffe27a','#17395c',3);
      txt('battery',116,176,17,'#17395c','left');txt('bulb',372,176,17,'#17395c','left');
      for(k=0;k<n;k++){
        p=pos(k*LEN/n+st.t);e=en(k*LEN/n+st.t);
        circ(p[0],p[1],9,e>.5?'#ffb64d':'#3f87c9','#17395c',2);
        if(e>0.05)circ(p[0],p[1],9+e*5,null,'rgba(255,182,77,'+e*.8+')',3);
      }
      txt('each coulomb gets '+st.E.toFixed(1)+' joules',260,52,20,'#17395c','center');
      dial(100,300,48,st.E,st.range,'V');txt('across battery',100,334,17,'#17395c','center');
      dial(250,300,48,st.E,st.range,'V');txt('across bulb',250,334,17,'#17395c','center');
      ctx.fillStyle='rgba(255,253,246,.92)';rr2(346,244,168,90,10);ctx.fill();ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;rr2(346,244,168,90,10);ctx.stroke();
      txt('Q = '+n+' C',358,270,19,'#17395c');txt('E = '+st.E.toFixed(1)+' V',358,294,19,'#17395c');txt('W = '+W.toFixed(1)+' J',358,322,22,'#3f7a2f');
      api.caption(over?'The needle is off the scale. Choose the 15 V range.':'Work done W = voltage × charge = '+st.E.toFixed(1)+' × '+n+' = '+W.toFixed(1)+' joules.');
    });
  },
  reveal:'A battery does not make charge. It gives energy to the charge that is already in the wires!\n\nThe energy the battery gives to each coulomb is its {{electromotive-force}} (e.m.f.). The energy each coulomb gives up in the bulb is the {{potential-difference}} (p.d.). We measure both in {{volt|volts}}. People often call them both {{voltage}}.\n\nOne volt means one {{joule}} of energy for each {{coulomb}}. A {{voltmeter}} measures it. It is joined across the part you are testing.\n\nSo <b>work done = voltage × charge</b>. If 4 coulombs each get 3 joules, the work done is 12 joules.',
  story:{title:'The Pocket Money Bank',text:'On a quiet afternoon Khala Zara ran a pretend bank on the rooftop to explain volts. She sat behind a tray labelled BATTERY BANK and gave each child a handful of paper coins.\n\n“Each coin is one {{coulomb}} of charge,” she said. “When a coin passes my bank, I give it pocket money. The pocket money is energy, measured in {{joule|joules}}. My bank gives one and a half joules to every coin. That is a small battery: one and a half {{volt|volts}}.”\n\n“So volts are pocket money for each coin!” cried Sami.\n\n“Exactly. That is the {{electromotive-force}}, or e.m.f.”\n\nNoor walked her coins over to the lamp shop, a cardboard lamp with a lamp-shaped hole. “And here I spend it,” she said, handing over a coin and getting a tiny gold sticker of light. “The energy spent in the lamp is the {{potential-difference}}.”\n\n“A bigger battery gives bigger pocket money,” said Sami. “Twelve volts means twelve joules for every coin!”\n\n“And the {{voltage}} always matches,” said Khala Zara. “All the energy the bank gives is spent by the shops.”\n\nMr Gurgle waddled up and offered a breadcrumb for a coin. The bank refused. Pigeons, it seems, have no joules.'},
  inside:{title:'E = W ÷ Q and V = W ÷ Q',text:'Both e.m.f. and p.d. mean "energy for each coulomb".\n\n<b>E = W ÷ Q</b> (e.m.f.: work done by the source on each coulomb)\n<b>V = W ÷ Q</b> (p.d.: work done by each coulomb in a component)\n\nW is the energy (work) in joules, Q is the charge in coulombs, and E or V is in volts. Rearranged: <b>W = Q × V</b>.\n\nExample: 5 C pass through a lamp with a p.d. of 6 V. W = 5 × 6 = 30 J turns into heat and light.\n\n<b>Using voltmeters.</b> A voltmeter goes across (in parallel with) the part you measure. Choose a range above the voltage you expect, for example 0 to 15 V for a 12 V battery. An analogue meter has a needle. A digital meter shows numbers.\n\nA circuit transfers energy. The source gives it, the components take it, and it ends up in the surroundings as heat and light.'},
  challenge:{text:'Set the sliders so the battery does exactly <b>24 joules</b> of work.',
    hint:'W = voltage × charge. Which two numbers multiply to make 24? For example 6 × 4.',
    check:function(api){var s=api.state;return Math.abs(s.E*Math.round(s.Q)-24)<.01;}},
  checks:[
    {q:'A battery gives 3 joules to every coulomb. What is its e.m.f.?',opts:['3 V','3 A','3 C'],a:0,why:'1 volt means 1 joule for each coulomb, so 3 joules per coulomb is 3 V.'},
    {q:'2 coulombs pass through a bulb with a p.d. of 6 V. How much energy is transferred?',opts:['3 J','8 J','12 J'],a:2,why:'W = Q × V = 2 × 6 = 12 joules.'},
    {q:'How is a voltmeter connected?',opts:['In the wire so the current passes through it','Across the part being measured','Anywhere, it does not matter'],a:1,why:'A voltmeter goes across the component, in parallel with it.'}
  ],
  home:'Ask a grown-up for some batteries. Read the voltage printed on each one (1.5 V, 9 V and so on). Which has the biggest push? Never test wall sockets or anything plugged into them.',
  dinner:'A 12 V car battery and a 1.5 V torch battery: which one gives more energy to each coulomb? What difference might that make?'});

PL.disc({id:'squeeze-current',room:'4.2',icon:'🧵',title:'Squeezing the Current',minutes:11,
  words:['resistance','ohm','cross-sectional-area'],
  cover:['4.2.24','4.2.25','4.2.26','4.2.28'],
  spark:'A battery pushes charge through a special wire. Make the wire longer or thinner, then change the battery. Watch the two meters. How does the wire change the flow? Write your readings in the table!',
  sim:function(api){
    var st=api.state,k,j;
    st.L=2;st.A=2;st.V=4;st.rows=[];st.s0=0;st.R=1;st.I=4;
    function calc(){st.R=2*st.L/st.A;st.I=st.V/st.R;}
    calc();
    api.slider('📏 Length of the wire',1,4,2,.5,function(v){st.L=v;calc();},function(v){return v.toFixed(1)+' m';});
    api.slider('⭕ Thickness of the wire',1,4,2,.5,function(v){st.A=v;calc();},function(v){return v.toFixed(1)+' mm² across the cut end';});
    api.slider('🔋 Battery voltage',1,6,4,.5,function(v){st.V=v;calc();},function(v){return v.toFixed(1)+' V';});
    api.button('📝 Write down this reading',function(){if(st.rows.length>=3)st.rows.shift();st.rows.push({V:st.V,I:st.I,R:st.R});},'go');
    api.button('🧹 Clear the table',function(){st.rows=[];});
    api.onTick(function(dt){calc();st.s0+=st.I*14*dt;});
    api.onDraw(function(){
      skyBg();
      var xr=70+60*st.L,xm=(70+xr)/2,r=6*Math.sqrt(st.A),h=2*r,n=Math.max(1,Math.round(h/9)),len=60*st.L,x,y;
      line2(70,130,70,205,'#6b7a8a',5);line2(70,205,xm-22,205,'#6b7a8a',5);line2(xm+22,205,xr,205,'#6b7a8a',5);line2(xr,205,xr,130,'#6b7a8a',5);
      line2(70,130,70,72,'#6b7a8a',3);line2(70,72,xm-17,72,'#6b7a8a',3);line2(xm+17,72,xr,72,'#6b7a8a',3);line2(xr,72,xr,130,'#6b7a8a',3);
      ctx.fillStyle='#c9a06a';rr2(70,130-r,len,h,5);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(70,130-r,len,h,5);ctx.stroke();
      for(k=0;k<n;k++){y=130-r+(k+.5)*h/n;for(j=0;j<14;j++){x=76+((j*22+st.s0)%Math.max(20,len-12));if(x<70+len-6)circ(x,y,3.3,'#3f87c9');}}
      ctx.fillStyle='#3a4a63';rr2(xm-22,193,44,24,5);ctx.fill();txt('+',xm+11,212,20,'#ffb64d','center');txt('−',xm-11,211,22,'#bfe0f5','center');
      circ(70,168,17,'#fffdf6','#17395c',2);txt('A',70,175,20,'#17395c','center');
      circ(xm,72,17,'#fffdf6','#17395c',2);txt('V',xm,79,20,'#17395c','center');
      circ(445,92,6*Math.sqrt(st.A)*1.3,'#c9a06a','#17395c',2);txt('cut end',445,150,17,'#17395c','center');
      txt('made-up wire: R = 2 × length ÷ area',12,244,17,'#46647f');
      txt('V = '+st.V.toFixed(1)+' V',12,270,20,'#17395c');txt('I = '+st.I.toFixed(2)+' A',12,296,20,'#17395c');txt('R = V ÷ I = '+st.R.toFixed(2)+' Ω',12,324,22,'#3f7a2f');
      ctx.fillStyle='rgba(255,253,246,.92)';rr2(268,236,246,100,10);ctx.fill();ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;rr2(268,236,246,100,10);ctx.stroke();
      txt('V (V)',300,258,17,'#46647f','center');txt('I (A)',385,258,17,'#46647f','center');txt('R (Ω)',470,258,17,'#46647f','center');
      st.rows.forEach(function(q,i){txt(q.V.toFixed(1),300,282+i*24,18,'#17395c','center');txt(q.I.toFixed(2),385,282+i*24,18,'#17395c','center');txt(q.R.toFixed(2),470,282+i*24,18,'#17395c','center');});
      api.caption('A longer wire has more resistance. A thicker wire has less. Here R = '+st.V.toFixed(1)+' ÷ '+st.I.toFixed(2)+' = '+st.R.toFixed(2)+' ohms.');
    });
  },
  reveal:'You squeezed the current!\n\nA wire pushes back against the flow of charge. This push-back is {{resistance}}. We measure it in {{ohm|ohms}} (Ω).\n\nTo find resistance, divide the voltage across the wire by the current through it: <b>resistance = voltage ÷ current</b>. 4 volts and 2 amperes give 2 ohms.\n\nLong wires have more resistance. Thick wires have less. A thick wire has a big {{cross-sectional-area|cross-sectional area}}, so there is more room for the electrons to flow.',
  story:{title:'The Long Thin Straw',text:'Khala Zara had made lassi for everyone, but she had run out of normal straws. She gave Sami a very long, very thin straw. She gave Noor a short, wide one.\n\n“This is unfair,” puffed Sami, sucking and sucking. Hardly any lassi was arriving. “My straw is fighting me!”\n\n“Your straw has a lot of {{resistance}},” said Khala Zara. “It pushes back against the flow. Wires do the same. A long, thin wire has more resistance than a short, thick one.”\n\n“Why thin?” asked Noor, slurping happily.\n\n“A thin wire is like a narrow straw. Its cross-section is small, so fewer electrons can squeeze through each second. A thick wire has a bigger {{cross-sectional-area|cross-sectional area}}, so there is more room.”\n\nShe wrote on her board: voltage ÷ current = resistance. “The same push, less flow, more resistance. We measure it in {{ohm|ohms}}.”\n\nSami was getting nowhere, so Khala Zara snipped his straw in half. Immediately lassi arrived.\n\n“That,” said Khala Zara, “is not exactly science. But it works.”\n\nNoor’s lassi was gone. Sami’s was nearly gone. Biscuit looked hopeful.'},
  inside:{title:'R = V ÷ I',text:'<b>R = V ÷ I</b>\n\nR is the resistance in ohms (Ω). V is the p.d. across the wire in volts. I is the current in amperes.\n\nExample: 6 V across a wire with 2 A flowing gives R = 6 ÷ 2 = 3 Ω.\n\n<b>The experiment.</b> Join a battery, the wire to test and an ammeter in one loop. Put a voltmeter across the wire. Read both meters and divide V by I. Repeat with different voltages. For a metal wire at constant temperature, R stays the same.\n\n<b>What changes the resistance of a metal wire?</b>\nDouble the length, double the resistance. (R is directly proportional to the length L.)\nDouble the cross-sectional area, halve the resistance. (R is inversely proportional to the area A.)\n\nSo a wire 4 m long has 4 times the resistance of a 1 m wire of the same thickness.'},
  challenge:{text:'Make the wire’s resistance exactly <b>4 ohms</b>, then press <b>Write down this reading</b>.',
    hint:'R = 2 × length ÷ area. Try length 2 m and area 1.',
    check:function(api){return api.state.rows.some(function(q){return Math.abs(q.R-4)<.01;});}},
  checks:[
    {q:'A 6 V battery pushes 3 A through a wire. What is its resistance?',opts:['2 Ω','18 Ω','0.5 Ω'],a:0,why:'R = V ÷ I = 6 ÷ 3 = 2 ohms.'},
    {q:'You double the length of a metal wire but keep it just as thick. The resistance...',opts:['halves','stays the same','doubles'],a:2,why:'Resistance is directly proportional to length, so twice as long means twice the resistance.'},
    {q:'A thicker wire of the same length and material has...',opts:['more resistance','less resistance','the same resistance'],a:1,why:'A bigger cross-sectional area gives more room for the charge, so less resistance.'}
  ],
  home:'Ask a grown-up for two drinking straws. Try sipping water through one short, wide straw. Then tape two straws end to end and sip through the long straw. Which is harder? Resistance in a wire is a bit like that!',
  dinner:'Why do you think the cables that carry electricity over long distances are made thick?'});

PL.disc({id:'iv-graphs',room:'4.2',icon:'📈',title:'Three Kinds of Part',minutes:10,
  words:['iv-graph','filament-lamp'],
  cover:['4.2.27'],
  spark:'Three different parts are waiting: a plain resistor, a glowing lamp and a one-way part. Slide the voltage from small to big. How does the current change for each one? Can you draw their pictures?',
  sim:function(api){
    var st=api.state,NAMES=['fixed resistor','filament lamp','diode'],COL=['#3f87c9','#e2574c','#5fa84f'];
    st.c=0;st.V=1;st.I=.5;st.R=2;st.curve=false;st.pts=[[],[],[]];st.seen=[0,0,0];
    function cur(c,v){return c===0?v/2:(c===1?v/(1+.35*Math.abs(v)):(v>.6?(v-.6)*.8:0));}
    function note(){st.I=cur(st.c,st.V);st.R=Math.abs(st.I)>1e-4?st.V/st.I:0;var p=st.pts[st.c];p.push(Math.round(st.V*10)/10);if(p.length>150)p.shift();}
    api.slider('🔋 Voltage across the part',-4,4,1,.1,function(v){st.V=v;note();},function(v){return v.toFixed(1)+' V';});
    api.button('🟦 Fixed resistor',function(){st.c=0;note();});
    api.button('💡 Filament lamp',function(){st.c=1;note();});
    api.button('➡️ Diode',function(){st.c=2;note();});
    api.button('〰️ Show the whole curve',function(){st.curve=!st.curve;});
    api.onTick(function(dt){st.I=cur(st.c,st.V);st.R=Math.abs(st.I)>1e-4?st.V/st.I:0;if(Math.abs(st.V)>=3)st.seen[st.c]=1;});
    api.onDraw(function(){
      skyBg();
      var ox=190,oy=175,v,x,y,c=st.c,I=st.I,g=clamp(Math.abs(I)/2,0,1);
      line2(ox-165,oy,ox+165,oy,'#17395c',2);line2(ox,oy-95,ox,oy+95,'#17395c',2);
      txt('V (volts)',ox+165,oy-8,17,'#46647f','right');txt('I (amps)',ox+8,oy-82,17,'#46647f','left');
      txt('−4',ox-160,oy+22,17,'#46647f','center');txt('4',ox+160,oy+22,17,'#46647f','center');
      if(st.curve){ctx.strokeStyle='rgba(23,57,92,.35)';ctx.lineWidth=3;ctx.beginPath();for(v=-4;v<=4.001;v+=.1){x=ox+v*40;y=oy-cur(c,v)*30;if(v<-3.95)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}
      st.pts[c].forEach(function(p){circ(ox+p*40,oy-cur(c,p)*30,3.5,COL[c]);});
      circ(ox+st.V*40,oy-I*30,8,'#ffb64d','#17395c',2);
      txt(NAMES[c],12,28,20,COL[c]);
      txt('V = '+st.V.toFixed(1)+' V',380,118,20,'#17395c');txt('I = '+I.toFixed(2)+' A',380,146,20,'#17395c');
      if(Math.abs(I)>1e-4){txt('R = V ÷ I',380,176,20,'#17395c');txt('= '+st.R.toFixed(1)+' Ω',380,204,22,'#3f7a2f');}
      else txt('no current',380,176,20,'#9a2a20');
      if(c===0){ctx.fillStyle='#c9a06a';rr2(420,44,76,24,4);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(420,44,76,24,4);ctx.stroke();}
      else if(c===1){ctx.fillStyle='rgba(255,214,90,'+(0.15+.7*g)+')';ctx.beginPath();ctx.arc(458,56,28,0,7);ctx.fill();circ(458,56,19,'#ffe27a','#17395c',2);line2(450,62,454,50,'#17395c',2);line2(454,50,462,50,'#17395c',2);line2(462,50,466,62,'#17395c',2);}
      else{ctx.fillStyle='#5fa84f';ctx.beginPath();ctx.moveTo(440,40);ctx.lineTo(440,72);ctx.lineTo(472,56);ctx.closePath();ctx.fill();line2(476,38,476,74,'#17395c',4);line2(420,56,440,56,'#17395c',3);line2(476,56,496,56,'#17395c',3);}
      api.caption(c===0?'The resistor’s graph is a straight line through zero. Its resistance stays the same.':(c===1?'The lamp’s line bends over. As the filament gets hotter, its resistance rises.':'The diode lets current flow one way only, and only above about 0.6 V.'));
    });
  },
  reveal:'Each part drew its own picture on the graph!\n\nA {{iv-graph|current–voltage graph}} plots current against voltage.\n\nFor a fixed {{resistor}}, the graph is a straight line through zero. Double the voltage and the current doubles. Its resistance stays the same.\n\nFor a {{filament-lamp}}, the line curves over. As the thin wire glows hot, its resistance rises, so each extra volt adds less current.\n\nA {{diode}} lets current go one way only. The current is zero in the backwards direction. In the forward direction it begins only above about 0.6 volts.',
  story:{title:'The Three Stadium Gates',text:'The cricket match was about to start, and Khala Zara had a plan. To understand how parts of a circuit behave, she would watch the stadium gates.\n\n“Gate One is a plain wide gate,” she said, pointing. “Push twice as hard, and twice as many people come through. That is a fixed resistor. Its graph is a straight line.”\n\nSami drew the line in his notebook with a ruler.\n\n“Gate Two is the old {{filament-lamp|filament lamp}} gate. At first it is easy, but the more people squeeze through, the hotter and stickier it gets. Each extra push brings fewer extra people. The {{iv-graph|graph}} bends over.”\n\n“Because the filament gets hot and its {{resistance}} goes up!” said Noor.\n\n“And Gate Three?” asked Sami.\n\n“A turnstile,” said Khala Zara. “It only turns one way. Push the wrong way and nobody moves. Push the right way hard enough, and the people flood in. That is a {{diode}}.”\n\nSami drew a graph that was flat on the left and shot up on the right. “It looks like a hockey stick.”\n\n“Excellent,” said Khala Zara.\n\nMr Gurgle, who had come only for the samosas, tried the one-way turnstile the wrong way. It did not move. He stood there for some time, thinking about his choices.'},
  inside:{title:'Sketching and explaining the graphs',text:'On a current–voltage graph we plot V along the bottom and I up the side.\n\n<b>Fixed resistor:</b> a straight line through the origin. I is directly proportional to V, so R = V ÷ I is the same at every point. A steeper line means a smaller resistance.\n\n<b>Filament lamp:</b> the line starts steep, then curves and flattens. As the current rises, the filament gets hotter. Its atoms vibrate more and get in the way of the electrons, so the resistance <i>rises</i>.\n\n<b>Diode:</b> almost no current for negative voltages. For positive voltages there is almost none until about 0.6 V, and then the current rises quickly. So its resistance is huge one way and small the other way.\n\nIn every case, the resistance at a point on the graph is V ÷ I at that point. (The numbers in this simulation are simplified.)'},
  challenge:{text:'Try <b>all three parts</b> at a voltage of <b>3 volts or more</b> (or −3 volts or less).',
    hint:'Pick a part, slide the voltage far to one end, then pick the next part.',
    check:function(api){var s=api.state.seen;return !!(s[0]&&s[1]&&s[2]);}},
  checks:[
    {q:'A graph is a straight line through zero. What does that tell us about the part?',opts:['Its resistance is constant','Its resistance keeps rising','It only works one way'],a:0,why:'A straight line through the origin means I is proportional to V, so R stays the same.'},
    {q:'Why does the filament lamp’s graph curve over?',opts:['The battery gets weaker','The filament gets hot, so its resistance rises','The wire gets thicker'],a:1,why:'A hotter filament has a higher resistance, so each extra volt adds less current.'},
    {q:'Which part lets current flow in one direction only?',opts:['Fixed resistor','Filament lamp','Diode'],a:2,why:'A diode is a one-way gate for current.'}
  ],
  home:'Ask a grown-up to show you an old clear light bulb or a torch bulb. Can you see the thin coiled wire (the filament) inside? Why do you think it has to be so thin? Look only. Do not plug anything in.',
  dinner:'A diode is like a one-way turnstile. Where else in daily life do we have one-way gates or doors?'});

PL.disc({id:'power-bill',room:'4.2',icon:'🧾',title:'The Electricity Bill',minutes:10,
  words:['kilowatt','kilowatt-hour','power-rating'],
  cover:['4.2.29','4.2.30','4.2.31','4.2.32'],
  spark:'Every home gets an electricity bill. Pick a machine, say how many hours it is used, and see how much it costs. Which machine makes the biggest bill? Can you make a bill of exactly Rs 120?',
  sim:function(api){
    var st=api.state,AP=[{n:'LED bulb',e:'💡',p:10},{n:'ceiling fan',e:'🌀',p:75},{n:'iron',e:'👕',p:1000},{n:'kettle',e:'☕',p:2000}];
    st.a=2;st.h=3;st.price=40;st.E=0;st.cost=0;st.kw=1;st.I=0;
    function calc(){var p=AP[st.a].p;st.kw=p/1000;st.I=p/230;st.E=st.kw*st.h;st.cost=st.E*st.price;}
    calc();
    AP.forEach(function(x,i){api.button(x.e+' '+x.n,function(){st.a=i;calc();});});
    api.slider('🕒 Hours used',.5,10,3,.5,function(v){st.h=v;calc();},function(v){return v+' hours';});
    api.slider('💰 Price of one unit',20,60,40,10,function(v){st.price=v;calc();},function(v){return 'Rs '+v+' for 1 kW h';});
    api.onTick(function(dt){calc();});
    api.onDraw(function(){
      skyBg();
      var a=AP[st.a],i,fr,x,y,nb=Math.min(20,Math.ceil(st.E-1e-9));
      txt(a.e,480,70,40,'#17395c','center');
      txt(a.n+': power rating '+a.p+' W = '+st.kw+' kW',12,50,21,'#17395c');
      txt('current: I = P ÷ V = '+a.p+' ÷ 230 = '+st.I.toFixed(2)+' A',12,86,20,'#46647f');
      txt('energy: '+st.kw+' kW × '+st.h+' h = '+st.E.toFixed(2)+' kW h',12,122,20,'#17395c');
      txt('cost: '+st.E.toFixed(2)+' × Rs '+st.price+' = Rs '+st.cost.toFixed(0),12,158,22,'#3f7a2f');
      txt('each block = 1 unit (1 kW h)',12,202,17,'#46647f');
      for(i=0;i<nb;i++){
        fr=clamp(st.E-i,0,1);x=12+(i%10)*50;y=214+Math.floor(i/10)*38;
        ctx.fillStyle='#fff';rr2(x,y,44,30,5);ctx.fill();
        ctx.fillStyle='#ffb64d';rr2(x,y,Math.max(4,44*fr),30,5);ctx.fill();
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(x,y,44,30,5);ctx.stroke();
      }
      if(st.E>20)txt('and more…',440,300,18,'#17395c','right');
      txt('bill: Rs '+st.cost.toFixed(0),508,330,26,'#3f7a2f','right');
      api.caption('The '+a.n+' uses '+st.E.toFixed(2)+' kilowatt-hours in '+st.h+' hours, so the cost is Rs '+st.cost.toFixed(0)+'.');
    });
  },
  reveal:'Every machine has a {{power-rating}} in {{watt|watts}}. It tells how fast the machine uses energy. A big heater uses a lot of energy each second. A little bulb uses very little.\n\nOne thousand watts is one {{kilowatt}} (kW).\n\nThe electricity company counts the energy you use in {{kilowatt-hour|kilowatt-hours}} (kW h). One kilowatt-hour is the energy used by a 1 kW machine running for 1 hour. That is the "unit" on your bill.\n\n<b>Energy in kW h = power in kW × time in hours.</b> A 2 kW kettle running for half an hour uses 1 kW h.\n\nAnd <b>power = current × voltage</b>.',
  story:{title:'The Mystery of the Giant Bill',text:'The electricity bill arrived on the rooftop, and Khala Zara went pale. She read the number three times. She read it a fourth time, upside down, in case that helped.\n\n“Four thousand rupees?” she whispered. “Who has been using all my electricity?”\n\nSami and Noor, being detectives, took out a notebook. Noor checked every machine’s {{power-rating|power rating}}. The iron said 1000 {{watt|watts}}, which is one {{kilowatt}}. The kettle said 2000 watts. The ceiling fan said 75 watts, and the bulb only 10.\n\n“Energy equals power times time,” said Sami. “So who has been on the longest?”\n\nNoor found the culprit. A big air conditioner in the empty guest room, rated 1.5 kilowatts, had been running all day.\n\n“Twelve hours at 1.5 kilowatts is eighteen {{kilowatt-hour|kilowatt-hours}},” she worked out. “At forty rupees a unit, that is seven hundred and twenty rupees. Just for one day!”\n\nKhala Zara stared. Then she looked at Biscuit, who was curled up on the guest bed, cool and comfortable, purring like a very small motor.\n\n“Biscuit,” she said slowly, “has been very comfortable. At my expense.”\n\nBiscuit blinked, and went back to sleep.'},
  inside:{title:'P = IV and E = IVt',text:'Power is the rate at which energy is transferred: <b>P = I × V</b>. I is in amperes, V in volts, P in watts.\n\nExample: an iron on a 230 V supply uses 4.3 A. P = 4.3 × 230 ≈ 1000 W.\n\nEnergy is power × time: <b>E = I × V × t</b>, in joules when t is in seconds. The iron in 1 second: 4.3 × 230 × 1 ≈ 1000 J.\n\nElectricity companies use a bigger unit. <b>1 kW h = a 1 kW machine running for 1 hour = 3 600 000 J.</b>\nCost = number of kW h × price per kW h.\n\nExample: a 2 kW kettle runs for 0.5 h. Energy = 2 × 0.5 = 1 kW h. If one unit costs Rs 40, the cost is Rs 40.\n\nA circuit carries energy from a source (a cell or the mains) to the components, and then into the surroundings as heat, light or sound.'},
  challenge:{text:'Make a bill of exactly <b>Rs 120</b>.',
    hint:'Cost = kW × hours × price. Pick a machine, then change the hours or the price until the bill says Rs 120. Several answers work!',
    check:function(api){return Math.abs(api.state.cost-120)<.5;}},
  checks:[
    {q:'A 2 kW heater runs for 3 hours. How many kilowatt-hours is that?',opts:['6 kW h','5 kW h','1.5 kW h'],a:0,why:'Energy = power × time = 2 × 3 = 6 kW h.'},
    {q:'A machine uses 5 A on a 230 V supply. What is its power?',opts:['46 W','1150 W','235 W'],a:1,why:'P = I × V = 5 × 230 = 1150 watts.'},
    {q:'One "unit" on an electricity bill is...',opts:['one watt','one joule','one kilowatt-hour'],a:2,why:'The unit on a bill is the kilowatt-hour.'}
  ],
  home:'With a grown-up, find the power rating (in watts) on the labels of three machines at home. Which uses the most power? Look at labels only. Do not plug anything in or pull anything out, and never touch cables or sockets.',
  dinner:'What are three ways our family could use fewer kilowatt-hours each month?'});

/* ================================================================== DISCOVERIES: 4.4 Stay Safe ================================================================== */
PL.disc({id:'spot-danger',room:'4.4',icon:'🚨',title:'Spot the Danger',minutes:8,
  words:['hazard','overloading','extension-lead'],
  cover:['4.4.1'],
  spark:'This room has four electrical dangers hiding in it. Look carefully and <b>tap</b> anything that looks unsafe. Some things are perfectly fine, so look closely! Tap only on the picture. Never touch real sockets or cables.',
  sim:function(api){
    var st=api.state,
      HZ=[{x:165,y:270,n:'damaged insulation',m:'Found one! Damaged insulation leaves bare wire that could give an electric shock.'},
          {x:275,y:212,n:'too many plugs',m:'Found one! Too many plugs in one socket draw too much current, and the wires overheat.'},
          {x:390,y:287,n:'wet cable',m:'Found one! Water conducts electricity, so damp conditions and mains electricity are a dangerous mix.'},
          {x:455,y:225,n:'coiled hot cable',m:'Found one! A cable that is coiled up cannot lose its heat, so it overheats.'}],
      DC=[{x:60,y:150,m:'That lamp is fine: its cable is whole and plugged in neatly.'},
          {x:250,y:62,m:'The ceiling fan is fine: its wires are hidden inside and covered.'},
          {x:190,y:232,m:'Biscuit is fine. (But keep cats away from cables!)'}];
    st.found=[0,0,0,0];st.n=0;st.t=0;st.hint=0;st.msg='Tap anything that looks dangerous.';
    api.button('💡 Give me a hint',function(){st.hint=3;});
    api.button('↺ Start again',function(){st.found=[0,0,0,0];st.n=0;st.msg='Tap anything that looks dangerous.';});
    api.onPointer({
      down:function(x,y){
        var i,d,best=-1,bd=44*44,isH=false;
        HZ.forEach(function(h,k){d=(h.x-x)*(h.x-x)+(h.y-y)*(h.y-y);if(d<bd){bd=d;best=k;isH=true;}});
        DC.forEach(function(h,k){d=(h.x-x)*(h.x-x)+(h.y-y)*(h.y-y);if(d<bd){bd=d;best=k;isH=false;}});
        if(best<0){st.msg='Nothing dangerous there. Keep looking!';return;}
        if(isH){if(!st.found[best]){st.found[best]=1;st.n++;st.msg=HZ[best].m;}else st.msg='You already found that one.';}
        else st.msg=DC[best].m;
      },move:function(x,y){},up:function(x,y){}});
    api.onTick(function(dt){st.t+=dt;if(st.hint>0)st.hint-=dt;});
    api.onDraw(function(){
      ctx.fillStyle='#fff3dc';ctx.fillRect(0,0,520,232);ctx.fillStyle='#d9b98a';ctx.fillRect(0,232,520,108);ctx.fillStyle='#c4a272';ctx.fillRect(0,232,520,5);
      var i,k,wob=Math.sin(st.t*3)*3,first=-1;
      /* ceiling fan */
      line2(250,30,250,50,'#6b7a8a',4);for(k=0;k<3;k++){ctx.save();ctx.translate(250,62);ctx.rotate(st.t*2+k*2.094);ctx.fillStyle='#8a94a0';ctx.beginPath();ctx.ellipse(26,0,26,6,0,0,7);ctx.fill();ctx.restore();}circ(250,62,8,'#17395c');
      /* neat lamp and its cable */
      ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.moveTo(40,130);ctx.lineTo(80,130);ctx.lineTo(72,160);ctx.lineTo(48,160);ctx.closePath();ctx.fill();line2(60,160,60,196,'#6b7a8a',5);ctx.fillStyle='#c9a06a';ctx.fillRect(40,196,40,8);
      line2(80,200,100,200,'#2a2f36',3);line2(100,200,100,212,'#2a2f36',3);ctx.fillStyle='#fff';rr2(86,208,28,24,3);ctx.fill();ctx.strokeStyle='#8a94a0';ctx.lineWidth=2;rr2(86,208,28,24,3);ctx.stroke();
      /* cat */
      txt('🐱',190,244,36,'#17395c','center');
      /* hazard 0: frayed cable */
      ctx.fillStyle='#fff';rr2(110,192,36,28,3);ctx.fill();ctx.strokeStyle='#8a94a0';ctx.lineWidth=2;rr2(110,192,36,28,3);ctx.stroke();
      line2(128,220,128,262,'#2a2f36',5);line2(128,262,150,270,'#2a2f36',5);line2(182,270,236,282,'#2a2f36',5);
      for(k=0;k<4;k++){line2(150,270,168+k*4,262+k*5,'#e07b39',2);line2(182,270,170-k*3,278-k*3,'#e07b39',2);}
      ctx.fillStyle='#d9d4c4';rr2(236,268,50,32,6);ctx.fill();ctx.strokeStyle='#8a94a0';ctx.lineWidth=2;rr2(236,268,50,32,6);ctx.stroke();
      /* hazard 1: overloaded socket */
      ctx.fillStyle='#fff';rr2(255,160,40,34,4);ctx.fill();ctx.strokeStyle='#8a94a0';ctx.lineWidth=2;rr2(255,160,40,34,4);ctx.stroke();
      ctx.fillStyle='#e9e9e9';rr2(250,196,50,22,4);ctx.fill();ctx.strokeStyle='#8a94a0';rr2(250,196,50,22,4);ctx.stroke();
      for(k=0;k<5;k++){ctx.fillStyle='#8a94a0';ctx.fillRect(254+k*9,216,6,8);line2(257+k*9,224,238+k*19,250,'#2a2f36',3);}
      /* hazard 2: wet cable and puddle */
      ctx.fillStyle='#8fc4ea';ctx.beginPath();ctx.ellipse(392,300,64,15,0,0,7);ctx.fill();
      ctx.fillStyle='#e9e9e9';rr2(366,268,64,20,4);ctx.fill();ctx.strokeStyle='#8a94a0';ctx.lineWidth=2;rr2(366,268,64,20,4);ctx.stroke();
      for(k=0;k<4;k++)circ(378+k*15,278,3,'#6b7a8a');
      line2(366,278,330,250,'#2a2f36',4);
      /* hazard 3: coiled cable that is hot */
      ctx.fillStyle='rgba(226,87,76,.25)';ctx.beginPath();ctx.arc(455,225,36,0,7);ctx.fill();
      for(k=1;k<=4;k++)circ(455,225,k*6.5,null,'#e07b39',3);
      ctx.strokeStyle='#e2574c';ctx.lineWidth=3;for(k=0;k<3;k++){ctx.beginPath();ctx.moveTo(436+k*19,192);ctx.quadraticCurveTo(430+k*19+wob,182,436+k*19,172);ctx.stroke();}
      /* found marks */
      HZ.forEach(function(h,j){if(st.found[j]){circ(h.x,h.y,38,'rgba(226,87,76,.15)','#e2574c',4);txt('!',h.x,h.y+9,28,'#e2574c','center');txt(h.n,h.x,h.y-44,17,'#9a2a20','center');}else if(first<0)first=j;});
      if(st.hint>0&&first>=0)circ(HZ[first].x,HZ[first].y,44+Math.sin(st.t*8)*4,null,'#ffb64d',5);
      txt('dangers found: '+st.n+' of 4',12,28,22,'#17395c');
      api.caption(st.n>=4?'You found all four hazards! Well spotted.':st.msg);
    });
  },
  reveal:'You spotted four electrical hazards! A {{hazard}} is something that could cause harm.\n\nDamaged insulation leaves bare wire. The plastic coat is an insulator, so when it is broken, charge can reach you.\n\nOverheating cables: a current heats a wire. A coiled or covered cable cannot lose its heat.\n\nDamp conditions: water conducts electricity, so water and mains electricity are a bad mix.\n\n{{overloading|Overloading}}: too many machines on one socket or {{extension-lead}} pull too much current, and the wires overheat.\n\nMains electricity can hurt badly. Never touch sockets, plugs or bare wires. Tell a grown-up straight away.',
  story:{title:'One Lead, Four Hazards',text:'It was the hottest day of the summer, and Sami had a brilliant plan. He wanted to run the fan, the kettle, the iron and the heater all together from one {{extension-lead|extension lead}}.\n\n“Sami!” said Khala Zara, appearing out of nowhere like a very worried jack-in-the-box. “That is called {{overloading}}, and it is a {{hazard}}.”\n\n“But the lead has four sockets,” said Sami. “Look, they all fit!”\n\n“Fitting is not the same as being safe. Every machine pulls current. Add them all up, and the lead has to carry far more than it was built for. The wires get hot, and hot wires can melt their plastic.”\n\nNoor stood well back. “I can smell warm plastic,” she announced. “Not warm like a fresh naan. Warm like a burnt toy.”\n\n“A hot smell is a warning,” said Khala Zara. She switched off the main switch herself, because she was the grown-up and that was her job. Then she looked at the floor. “What is that puddle doing next to the lead? And why is this cable peeling like a banana?”\n\n“Damp conditions. Damaged insulation. Overloading. And overheating,” said Noor, counting on her fingers. “That is four hazards on one lead.”\n\n“A new record,” said Khala Zara, and she ordered everyone off the roof until it was all fixed.'},
  inside:{title:'Why each one is dangerous',text:'<b>(a) Damaged insulation.</b> The plastic coat on a wire is an insulator. If it is cracked or worn, the bare live wire can touch you or a metal object. A current can pass through your body. That is an electric shock.\n\n<b>(b) Overheating cables.</b> A current heats a wire. A thin cable carrying a big current, or a cable coiled up and covered, gets too hot. The plastic can melt and start a fire.\n\n<b>(c) Damp conditions.</b> Water conducts electricity, and wet skin conducts much better than dry skin. Water can let current leak where it should not.\n\n<b>(d) Excess current from overloading.</b> Too many appliances on one plug, extension lead or multiple socket draw too much current. That overheats the cables.\n\nNever touch a damaged cable or a socket. Tell a grown-up straight away.'},
  challenge:{text:'Find <b>all four</b> hazards in the picture.',
    hint:'Look for bare wire, too many plugs, water near a lead, and a coiled cable glowing hot. Use the hint button.',
    check:function(api){return api.state.n>=4;}},
  checks:[
    {q:'Why is a cracked plastic coat on a cable dangerous?',opts:['The plastic gets heavier','The bare wire inside can be touched','The wire stops working'],a:1,why:'The plastic is the insulation. When it is damaged, a live wire can give a shock.'},
    {q:'Which of these could overload a socket?',opts:['Plugging many heaters into one lead','Using one small lamp','Switching a fan off'],a:0,why:'Many powerful machines together draw too much current for the lead.'},
    {q:'Why is water near mains electricity dangerous?',opts:['Water makes cables heavier','Water is an insulator','Water conducts electricity'],a:2,why:'Water conducts, so current can flow through it and through a person.'}
  ],
  home:'Walk round your home with a grown-up and look (do not touch) for hazards: cables across the floor, sockets with too many plugs, cables near water. Make a list for the grown-up to fix. Never touch plugs or sockets yourself.',
  dinner:'Why do kitchens and bathrooms need extra care with electricity?'});

PL.disc({id:'plug-wires',room:'4.4',icon:'🔌',title:'Inside the Plug',minutes:11,
  words:['live-wire','neutral-wire','earth-wire','earthing','double-insulation'],
  cover:['4.4.2','4.4.4'],
  spark:'A fan is wired up wrongly! Its switch is OFF, but is it really safe? Look at the red glow. Move the switch to the other wire. Then try the three kinds of case. What changes?',
  sim:function(api){
    var st=api.state;st.pos=1;st.on=false;st.cs=0;st.fault=false;st.blown=false;st.t=0;
    api.button('🔀 Move the switch to the other wire',function(){st.pos=1-st.pos;});
    api.button('🔘 Switch ON or OFF',function(){st.on=!st.on;});
    api.button('📦 Change the case',function(){st.cs=(st.cs+1)%3;st.fault=false;st.blown=false;});
    api.button('⚡ Pretend a wire comes loose',function(){st.fault=true;});
    api.button('🧰 Fix it and start again',function(){st.fault=false;st.blown=false;});
    api.onTick(function(dt){st.t+=dt;if(st.fault&&st.cs===0&&live2())st.blown=true;});
    function live1(){return !st.blown;}
    function live2(){return st.pos===0?(st.on&&!st.blown):!st.blown;}
    function caseLive(){return st.fault&&!st.blown&&st.cs===1&&live2();}
    function msg(){
      if(st.fault&&st.cs===0)return st.blown?'The loose wire touched the earthed case. A big current rushed down the earth wire and blew the fuse. Nothing is live now!':'The loose wire touched the earthed case. The switch is OFF in the live wire, so nothing is live yet. Switch ON to see the fuse blow.';
      if(st.fault&&st.cs===1)return caseLive()?'DANGER: with no earth wire, the metal case is now live!':'The switch is OFF in the live wire, so the loose wire is dead. But switch ON and the metal case would be live!';
      if(st.fault&&st.cs===2)return 'The plastic case keeps you away from the live part. That is double insulation.';
      if(st.pos===1&&!st.on)return 'The switch is OFF, but the fan is still joined to the live wire. That is unsafe!';
      if(st.pos===0&&!st.on)return 'OFF. The switch is in the live wire, so the fan is cut off from the live wire. Safe.';
      return 'ON: current flows round the circuit and the fan spins.';
    }
    api.onDraw(function(){
      skyBg();
      var yl=110,yn=170,ye=230,xs=230,k,w=st.on&&!st.blown,gl=function(x1,y1,x2,y2){line2(x1,y1,x2,y2,'rgba(226,87,76,.4)',16);},cl=caseLive();
      ctx.fillStyle='#d9dee3';rr2(16,86,62,164,10);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;rr2(16,86,62,164,10);ctx.stroke();
      txt('plug',47,272,17,'#17395c','center');
      /* red glow on live parts */
      if(st.pos===0){if(live1())gl(78,yl,xs-20,yl);if(live2())gl(xs+20,yl,330,yl);}
      else if(live1())gl(78,yl,330,yl);
      /* wires */
      if(st.pos===0){line2(78,yl,xs-20,yl,'#8a5a2b',6);line2(xs+20,yl,330,yl,'#8a5a2b',6);line2(78,yn,330,yn,'#3f87c9',6);}
      else{line2(78,yl,330,yl,'#8a5a2b',6);line2(78,yn,xs-20,yn,'#3f87c9',6);line2(xs+20,yn,330,yn,'#3f87c9',6);}
      if(st.cs===0){line2(78,ye,330,ye,'#5fa84f',6);line2(78,ye,330,ye,'#ffd84d',6,[10,10]);}
      /* fuse in the live wire */
      ctx.fillStyle=st.blown?'#e8c9c4':'#fffdf6';rr2(104,yl-12,44,24,8);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(104,yl-12,44,24,8);ctx.stroke();
      if(st.blown){line2(110,yl,122,yl,'#17395c',2);line2(130,yl,142,yl,'#17395c',2);txt('✗',126,yl+7,20,'#e2574c','center');}else line2(110,yl,142,yl,'#17395c',2);
      txt('fuse',126,yl-20,17,'#17395c','center');
      /* the switch */
      var yw=st.pos===0?yl:yn;
      circ(xs-20,yw,5,'#17395c');circ(xs+20,yw,5,'#17395c');
      if(st.on)line2(xs-20,yw,xs+20,yw,'#17395c',5);else line2(xs-20,yw,xs+14,yw-20,'#17395c',5);
      txt('switch',xs,yw+(st.pos===0?-26:30),17,'#17395c','center');
      /* labels */
      txt('live',290,yl-12,18,'#8a5a2b');txt('neutral',290,yn-12,18,'#245f9a');if(st.cs===0)txt('earth',290,ye-12,18,'#3f7a2f');
      /* appliance */
      ctx.fillStyle=cl?'#f8c9c3':(st.cs===2?'#f0d9a6':'#b6bfc9');rr2(330,78,170,176,16);ctx.fill();
      ctx.strokeStyle=cl?'#e2574c':'#17395c';ctx.lineWidth=cl?7:3;rr2(330,78,170,176,16);ctx.stroke();
      ctx.fillStyle=live2()?'rgba(226,87,76,.35)':'rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(415,166,52,0,7);ctx.fill();
      ctx.save();ctx.translate(415,166);ctx.rotate(w?st.t*8:0);ctx.fillStyle='#3f87c9';for(k=0;k<3;k++){ctx.rotate(2.094);ctx.beginPath();ctx.ellipse(24,0,24,9,0,0,7);ctx.fill();}ctx.restore();circ(415,166,6,'#17395c');
      txt(['metal case, earthed','metal case, NOT earthed','plastic case'][st.cs],415,106,17,'#17395c','center');
      if(st.cs===2){ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(470,222,20,20);ctx.strokeRect(475,227,10,10);txt('double insulated',415,242,17,'#17395c','center');}
      if(cl)txt('⚠ LIVE',415,72,22,'#e2574c','center');
      if(st.fault&&!st.blown)txt('⚡',338,yl+8,26,'#17395c','center');
      if(st.pos===1&&!st.on&&!st.fault)txt('⚠ still joined to live!',415,226,17,'#9a2a20','center');
      if(st.cs===0&&st.blown)txt('fuse blown!',126,yl+42,18,'#9a2a20','center');
      api.caption(msg());
    });
  },
  reveal:'A mains cable has three wires.\n\nThe {{live-wire|live wire}} (brown) brings the dangerous high voltage. The {{neutral-wire|neutral wire}} (blue) carries the current back. The {{earth-wire|earth wire}} (green and yellow) is a safety wire that only works if something goes wrong.\n\nA switch must be in the live wire. Then, when it is OFF, the appliance is cut off from the live wire and cannot be live.\n\n{{earthing|Earthing}} joins a metal case to the ground. If a live wire touches the case, a big current flows to earth and blows the fuse. A plastic case with {{double-insulation}} cannot become live, so it needs no earth wire.',
  story:{title:'Where Does the Switch Go?',text:'Khala Zara had invented the Wobble-o-Matic, a machine that wobbled things. It had a plug, a switch and a lot of enthusiasm.\n\n“Where shall we put the switch?” asked Sami, pointing at two wires on Khala Zara’s drawing. “It does not matter, does it? When it is off, it is off.”\n\n“It matters hugely,” said Khala Zara. “Look at the three wires. Brown is the {{live-wire|live wire}}. It brings the dangerous high voltage. Blue is the {{neutral-wire|neutral wire}}. It carries the current back.”\n\n“And green and yellow?” asked Noor, who liked the stripes.\n\n“The {{earth-wire|earth wire}}. It is a safety wire. It does nothing until something goes wrong.”\n\n“So the switch…” said Sami.\n\n“Goes in the live wire. If it were in the neutral wire, the machine would be off, but still joined to the live wire. You would not see it. You would not feel it. Until someone touched the wrong part.”\n\n“That is the sneakiest thing I have ever heard,” said Noor, with relish.\n\n“The metal case is joined to earth, so a loose wire would blow the fuse at once,” Khala Zara went on. “That is {{earthing}}. My toaster has a plastic case with {{double-insulation|double insulation}}, so it needs no earth wire at all.”\n\nThe Wobble-o-Matic was wired correctly and switched on, by Khala Zara, at last. It wobbled. Everyone clapped. Biscuit wobbled too, but that was an accident.'},
  inside:{title:'The three wires and the switch',text:'<b>Live wire (brown):</b> carries the alternating mains voltage, about 230 V compared with earth. Dangerous. It is also called the line wire.\n<b>Neutral wire (blue):</b> completes the circuit. It stays close to 0 V.\n<b>Earth wire (green and yellow):</b> joins the metal case to the ground. It carries no current in normal use.\n\n<b>Why the switch is in the live wire.</b> Switching the live wire OFF disconnects the appliance from the high voltage, so the parts inside are at about 0 V. A switch in the neutral wire would leave the appliance joined to the live wire when it is OFF.\n\n<b>Earthed metal case.</b> If a loose live wire touches the case, current flows along the earth wire. It is large enough to blow the fuse or trip the breaker. The case never stays live.\n\n<b>Double insulation.</b> A plastic (non-conducting) case plus extra insulation. The user cannot touch a live part, so no earth wire is needed.'},
  challenge:{text:'Fix the wiring: with the switch <b>OFF</b>, the fan must be <b>cut off from the live wire</b>.',
    hint:'Move the switch to the other wire. Then the red glow disappears when the fan is OFF.',
    check:function(api){var s=api.state;return s.pos===0&&!s.on;}},
  checks:[
    {q:'Which wire carries the dangerous high voltage?',opts:['The live wire','The neutral wire','The earth wire'],a:0,why:'The live wire (brown) is the one at the high voltage.'},
    {q:'Why must a switch be in the live wire?',opts:['So the appliance gets more current','So the appliance is cut off from the live wire when switched off','So the plug fits better'],a:1,why:'With the switch in the live wire, an OFF appliance is disconnected from the high voltage.'},
    {q:'A kettle has a metal case. Why does it need an earth wire?',opts:['To make it heat faster','To keep it cold','So a fault blows the fuse and the case is never live'],a:2,why:'A fault current goes to earth, blows the fuse and cuts off the live wire.'}
  ],
  home:'With a grown-up, look at a picture of a three-pin plug in a book or on a phone. Name the colours: brown, blue, and green with yellow stripes. Which one is the live wire? Never open a plug that is connected to anything, and never touch a socket.',
  dinner:'Why do you think electricians use a different colour for each wire?'});

PL.disc({id:'fuse-sizes',room:'4.4',icon:'🛡️',title:'Fuse or Trip Switch?',minutes:11,
  words:['fuse','circuit-breaker'],
  cover:['4.4.3','4.4.5'],
  spark:'A cable can carry only so much current before it gets hot. Pick a machine and a fuse, switch on, then pretend something goes wrong. Does the cable stay safe? Try small, medium and big fuses!',
  sim:function(api){
    var st=api.state;
    st.P=1000;st.fuse=13;st.type=0;st.on=false;st.fault=false;st.blown=false;st.heat=0;st.over=0;st.good=false;st.I=0;st.rec=5;
    function rec(P){var i=P/230;return i<3?3:(i<5?5:13);}
    function calc(){st.rec=rec(st.P);st.I=st.on&&!st.blown?st.P/230+(st.fault?10:0):0;}
    calc();
    api.slider('🔌 Power of the machine',50,2500,1000,50,function(v){st.P=v;st.over=0;calc();},function(v){return v+' W';});
    api.button('3 A fuse',function(){st.fuse=3;st.over=0;});
    api.button('5 A fuse',function(){st.fuse=5;st.over=0;});
    api.button('13 A fuse',function(){st.fuse=13;st.over=0;});
    api.button('🔘 Switch ON or OFF',function(){if(!st.blown)st.on=!st.on;st.over=0;calc();},'go');
    api.button('⚡ Pretend a fault',function(){st.fault=!st.fault;calc();});
    api.button('🛡️ Fuse or trip switch',function(){st.type=1-st.type;st.over=0;});
    api.button('🧰 New fuse / reset the switch',function(){st.blown=false;st.fault=false;st.on=false;st.over=0;st.heat=0;calc();});
    api.onTick(function(dt){
      calc();
      var h=st.I>0?Math.min(2.5,(st.I/st.rec)*(st.I/st.rec)):0;
      st.heat+=(h-st.heat)*Math.min(1,1.5*dt);
      if(st.I>st.fuse&&!st.blown){st.over+=dt;if(st.over>.4){st.blown=true;if(st.fault&&st.fuse===st.rec)st.good=true;st.on=false;calc();}}else if(st.I<=st.fuse)st.over=0;
    });
    api.onDraw(function(){
      skyBg();
      var x,hc=clamp(st.heat/1.5,0,1),col,bw=460/14,name=st.P<=100?'a lamp':(st.P<=1200?'an iron':'a kettle');
      txt('machine: '+st.P+' W, like '+name,12,28,20,'#17395c');
      txt('normal current: '+(st.P/230).toFixed(1)+' A',12,54,20,'#46647f');
      col=hc<.5?'#6b7a8a':(hc<.8?'#e07b39':'#e2574c');
      if(st.heat>1.05){ctx.fillStyle='rgba(226,87,76,.3)';ctx.fillRect(30,88,350,24);}
      line2(30,100,150,100,col,7);line2(215,100,380,100,col,7);
      ctx.fillStyle=st.blown?'#e8c9c4':'#fffdf6';rr2(150,86,64,28,8);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(150,86,64,28,8);ctx.stroke();
      if(st.type===0){if(st.blown){line2(156,100,172,100,'#17395c',2);line2(192,100,208,100,'#17395c',2);}else line2(156,100,208,100,'#17395c',2);}
      else{txt(st.blown?'OFF':'ON',182,107,18,st.blown?'#9a2a20':'#3f7a2f','center');}
      txt(st.type===0?'fuse '+st.fuse+' A':'trip switch '+st.fuse+' A',182,76,18,'#17395c','center');
      ctx.fillStyle=st.on&&!st.blown?'#ffe27a':'#dfe6ec';rr2(380,76,110,48,10);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;rr2(380,76,110,48,10);ctx.stroke();
      txt(st.P+' W',435,108,22,'#17395c','center');
      if(st.blown)txt(st.type===0?'💥 the fuse has blown':'🔘 the switch has tripped',200,150,20,'#9a2a20','center');
      /* current bar with markers */
      txt('current (A)',30,186,17,'#46647f');
      ctx.fillStyle='#fff';rr2(30,194,460,20,6);ctx.fill();ctx.fillStyle=st.I>st.rec?'#e2574c':'#5fa84f';rr2(30,194,Math.max(0,Math.min(460,st.I*bw)),20,6);ctx.fill();
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(30,194,460,20,6);ctx.stroke();
      line2(30+st.fuse*bw,186,30+st.fuse*bw,222,'#ffb64d',5);txt('fuse limit '+st.fuse+' A',Math.min(380,30+st.fuse*bw),182,17,'#a8710f','left');
      line2(30+st.rec*bw,194,30+st.rec*bw,232,'#e2574c',3,[5,4]);txt('cable limit '+st.rec+' A',Math.min(372,30+st.rec*bw),250,17,'#9a2a20','left');
      /* heat bar */
      txt('cable heat',30,288,17,'#46647f');
      ctx.fillStyle='#fff';rr2(30,296,300,20,6);ctx.fill();ctx.fillStyle=hc<.5?'#5fa84f':(hc<.8?'#e07b39':'#e2574c');rr2(30,296,Math.max(2,300*hc),20,6);ctx.fill();
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(30,296,300,20,6);ctx.stroke();
      txt(st.heat>1.05?'⚠ too hot!':'safe',344,312,18,st.heat>1.05?'#9a2a20':'#3f7a2f');
      api.caption(st.blown?(st.fault&&st.fuse===st.rec?'The right-sized '+(st.type===0?'fuse':'trip switch')+' cut off the current before the cable got hot. Cable saved!':'It blew at once. This one is the wrong size for this machine.'):(st.heat>1.05?'The fuse is too big, so the cable gets too hot. That is unsafe!':(st.on?'The current is below the limit, so the machine works normally.':'Switch the machine on.')));
    });
  },
  reveal:'A cable can carry only so much current before it gets too hot. A {{fuse}} is a thin wire that melts if the current gets too big. It breaks the circuit before the cable can overheat.\n\nA {{circuit-breaker|circuit breaker}}, or trip switch, does the same job with a clever switch. When the current is too large, it flips off by itself. After the fault is fixed, a grown-up can switch it back on, so there is nothing to replace.\n\nChoose a fuse rating just above the normal current. Too big, and it will not protect the cable. Too small, and it blows all the time.',
  story:{title:'The Statue of a Guard Dog',text:'Sami hated the little fuse in Khala Zara’s lamp plug. “It keeps blowing! Let’s put in a really big one. Then it will never blow!”\n\nKhala Zara put down her chai very slowly, the way she did before important speeches.\n\n“Sami,” she said, “a {{fuse}} is a thin wire that is supposed to melt when too much current flows. The lamp cable is thin, so it is safe only up to about three amperes. A 3 A fuse melts before the cable can get hot.”\n\n“And a 13 A fuse?” asked Noor.\n\n“It would let ten amperes flow through the thin cable, and the cable would overheat. It would be like replacing a guard dog with a statue of a guard dog.”\n\nSami thought about the statue. “So the fuse blows to save the cable.”\n\n“Exactly. And in the big box on our wall, a {{circuit-breaker|circuit breaker}} does the same job. When the current is too big, it clicks off. After the fault is fixed, a grown-up flips it back on.”\n\n“Without replacing anything?” said Sami, impressed.\n\n“Without replacing anything.”\n\nKhala Zara fitted a new 3 A fuse into the lamp plug herself. Biscuit, who had enjoyed the little pop when the old one blew, looked slightly disappointed.'},
  inside:{title:'Choosing the right rating',text:'A fuse sits in the <b>live wire</b>. If the current goes above its rating, the fuse wire gets hot and melts, and the circuit breaks.\n\nFuse ratings in plugs are often <b>3 A, 5 A and 13 A</b>. Choose a rating just above the normal working current.\n\nExample: an iron is 1000 W on 230 V. Current = P ÷ V = 1000 ÷ 230 ≈ 4.3 A. A 3 A fuse would blow at once. A 13 A fuse would let too much current through a thin cable. The right choice is <b>5 A</b>.\n\n<b>Trip switches</b> (circuit breakers) open when the current is too large. They are set to a current value, they act quickly, and they can be reset.\n\n<b>Double-insulated appliances</b> have a plastic case and no earth wire. They still have a fuse, and it protects the circuit and the cable. <b>Earthed appliances</b> have a metal case joined to the earth wire, so a fault blows the fuse.'},
  challenge:{text:'Choose the <b>right fuse</b> for the machine (just above its normal current). Switch on, then <b>pretend a fault</b> and see it protect the cable.',
    hint:'Normal current = power ÷ 230. Choose the fuse that is just above that number. Then switch on and pretend a fault.',
    check:function(api){return !!api.state.good;}},
  checks:[
    {q:'In which wire is a fuse connected?',opts:['The live wire','The earth wire','The neutral wire'],a:0,why:'The fuse goes in the live wire so that it can cut off the high voltage.'},
    {q:'An iron works at 4.3 A. Which fuse is best?',opts:['3 A','13 A','5 A'],a:2,why:'5 A is just above the normal current. 3 A would blow at once, and 13 A would not protect the cable.'},
    {q:'What does a circuit breaker do when the current is too large?',opts:['It melts and must be replaced','It switches off by itself and can be reset','It does nothing'],a:1,why:'A circuit breaker (trip switch) opens automatically and can be switched back on afterwards.'}
  ],
  home:'With a grown-up, look (do not touch) at a plug, and see if you can spot the fuse and the number printed on it. Or ask them to show you the trip switches in your home. A grown-up should read you the numbers. Never open a plug or a fuse box yourself.',
  dinner:'A fuse blowing is annoying, but it is also a good thing. Why?'});

})();
