/* Physics Lab v2 - World 4, rooms 4.3 (Circuit Builder) and 4.5 (Motors & Generators)
   This file is wrapped in a function so nothing leaks into the page. */
(function(){
/* ---------- small drawing helpers shared by the sims in this file ---------- */
var INK='#17395c',RED='#e2574c',BLUE='#3f87c9',GOLD='#ffb64d',GREEN='#5fa84f';
function plen(p){var L=0;for(var i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L;}
function ppos(p,d){
  for(var i=1;i<p.length;i++){var a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(d<=l||i===p.length-1){var f=l?Math.min(1,d/l):0;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}
    d-=l;}
  return p[0];}
function trace(p,col,w){ctx.strokeStyle=col;ctx.lineWidth=w||5;ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash([]);
  ctx.beginPath();p.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();}
/* little glowing dots that travel along a path p (phase 0..1) */
function flow(p,phase,n,col){var L=plen(p);if(L<1)return;
  for(var i=0;i<n;i++){var f=((i/n+phase)%1+1)%1,q=ppos(p,f*L);dot(q[0],q[1],4,col||GOLD);}}
/* a lamp: b = brightness 0..1 */
function bulb(x,y,b,r){r=r||18;b=clamp(b,0,1);
  if(b>.03){var g=ctx.createRadialGradient(x,y,2,x,y,r*2.6);g.addColorStop(0,'rgba(255,224,102,'+(.2+.6*b)+')');g.addColorStop(1,'rgba(255,224,102,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*2.6,0,7);ctx.fill();}
  circ(x,y,r,b>.03?'rgba(255,238,150,'+(.3+.7*b)+')':'#e9eef3',INK,3);
  line2(x-r*.7,y-r*.7,x+r*.7,y+r*.7,INK,2.5);line2(x-r*.7,y+r*.7,x+r*.7,y-r*.7,INK,2.5);}
/* a round meter with a letter in it */
function meterC(x,y,L,col,r){r=r||17;circ(x,y,r,'#fff',col||INK,3);txt(L,x,y+7,20,col||INK,'center');}
/* a battery of n cells (symbol), + end on the right; rot turns it */
function cellSym(x,y,n,rot,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);col=col||INK;
  var w=n*14;for(var i=0;i<n;i++){var cx=-w/2+i*14+3;line2(cx,-6,cx,6,col,6);line2(cx+7,-11,cx+7,11,col,3);}
  ctx.restore();}
/* a resistor box (symbol) centred at x,y, length 44, along rot */
function resSym(x,y,rot,col,fill){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);
  ctx.fillStyle=fill||'#fff';ctx.fillRect(-22,-10,44,20);ctx.strokeStyle=col||INK;ctx.lineWidth=3;ctx.strokeRect(-22,-10,44,20);ctx.restore();}
/* a small arrow-head triangle pointing along angle a */
function head(x,y,a,s,col){ctx.fillStyle=col||INK;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);
  ctx.lineTo(x+Math.cos(a+2.5)*s,y+Math.sin(a+2.5)*s);ctx.lineTo(x+Math.cos(a-2.5)*s,y+Math.sin(a-2.5)*s);ctx.closePath();ctx.fill();}
function fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function fmt2(v){return (Math.round(v*100)/100).toFixed(2);}

/* ================= WORDS: room 4.3 ================= */
PL.word({id:'circuit',w:'circuit',say:'SUR-kit',room:'4.3',
  mean:'A complete loop of wire and parts that electricity can travel all the way round.',
  ex:'The torch only works when the circuit is a complete loop.',
  root:'From Latin "circuitus", which means "a going round". Think of a circle.',ur:'برقی دور',
  formal:'A circuit is a complete conducting path that lets {{current}} flow from a source, through the components, and back to the source. A gap anywhere in the path stops the current.'});
PL.word({id:'cell',w:'cell',say:'SEL',room:'4.3',
  mean:'One small store of electrical push, like the round cell inside a torch.',
  ex:'The toy car needs just one cell to make its lamp glow.',
  mix:['battery'],mixNote:'A cell is a single one. A battery is two or more cells joined together.',
  ur:'سیل',
  formal:'A cell is a source of {{electromotive-force}} (e.m.f.). A typical torch cell has an e.m.f. of 1.5 V. Symbol: a long thin line (positive end) beside a short thick line (negative end).'});
PL.word({id:'battery',w:'battery',say:'BAT-uh-ree',room:'4.3',
  mean:'Two or more cells joined together, so that together they push harder.',
  ex:'We put a battery of two cells into the torch.',
  mix:['cell'],mixNote:'Many people say "battery" for one cell. In science, a battery is two or more cells.',
  mixQ:[{s:'Two torch cells joined together to push harder make a ___ .',a:'cell',b:'battery',ans:'b',why:'A battery is two or more cells joined together. One alone is a cell.'}],
  ur:'بیٹری',
  formal:'A battery is two or more cells connected together. Cells in series add their e.m.f.s: 1.5 V + 1.5 V = 3.0 V.'});
PL.word({id:'switch',w:'switch',say:'SWICH',room:'4.3',
  mean:'A part that opens or closes the loop, so it can turn the electricity on or off.',
  ex:'I pressed the switch and the lamp lit up.',
  ur:'سوئچ',
  formal:'A switch opens (breaks) or closes (completes) a circuit. Open switch: no current flows. Closed switch: current can flow.'});
PL.word({id:'lamp',w:'lamp',say:'LAMP',room:'4.3',
  mean:'A part that glows when electricity goes through it. A bulb is one kind of lamp.',
  ex:'The lamp glows brighter when we add another cell.',
  ur:'بلب',
  formal:'A lamp transfers electrical energy as light (and some heat). Symbol: a circle with a cross inside it.'});
PL.word({id:'circuit-symbol',w:'circuit symbol',say:'SUR-kit SIM-bul',room:'4.3',
  mean:'A tiny, simple drawing that stands for a part, so everyone can read the same diagram.',
  ex:'Each circuit symbol is a quick drawing of a real part.',
  formal:'Circuit diagrams use standard symbols for the components, joined by straight lines that stand for wires. Examples: cell, battery, switch, lamp, resistor, ammeter (A in a circle), voltmeter (V in a circle).'});
PL.word({id:'power-supply',w:'power supply',say:'POW-er suh-PLY',room:'4.3',
  mean:'A unit that gives a circuit its electrical push. School ones have safe, low voltages.',
  ex:'In the lab, the teacher set the power supply to three volts.',
  formal:'A power supply provides the e.m.f. for a circuit. Lab power supplies give a low, safe voltage and can be d.c. or a.c. Symbol: a pair of terminals marked + and −.'});
PL.word({id:'heater',w:'heater',say:'HEE-ter',room:'4.3',
  mean:'A part that turns electrical energy into heat. A toaster has heaters inside.',
  ex:'The heater in the toaster glowed orange.',
  ur:'ہیٹر',
  formal:'An electric heater is a resistor designed to transfer electrical energy as thermal energy. It has its own symbol in circuit diagrams.'});
PL.word({id:'electric-bell',w:'electric bell',say:'ee-LEK-trik BEL',room:'4.3',
  mean:'A bell that rings by itself when electricity goes round a coil inside it.',
  ex:'The electric bell rang as soon as I pressed the button.',
  ur:'برقی گھنٹی',
  formal:'In an electric bell, current in a coil makes an electromagnet that pulls an iron arm to hit the gong. The movement breaks the circuit, the arm springs back, the circuit closes again, and this repeats very fast.'});
PL.word({id:'series',w:'series',say:'SEER-eez',room:'4.3',
  mean:'Parts joined one after another in a single loop, like beads on one string.',
  ex:'The two lamps are in series, one after the other.',
  mix:['parallel'],mixNote:'Series means one path only. Parallel means more than one path.',
  mixQ:[{s:'Two lamps joined one after the other in one single loop are in ___ .',a:'series',b:'parallel',ans:'a',why:'One loop with one path means the lamps are in series.'}],
  root:'From Latin "series", which means "a row" or "a chain".',ur:'سلسلہ وار',
  formal:'In a series circuit the current is the same at every point. The p.d.s across the components add up to the p.d. of the supply. Combined resistance: R = R1 + R2 + ...'});
PL.word({id:'resistor',w:'resistor',say:'ri-ZIS-ter',room:'4.3',
  mean:'A part that makes it harder for electricity to flow, so less current gets through.',
  ex:'A resistor in the loop made the lamp glow more dimly.',
  ur:'مزاحم',
  formal:'A resistor opposes current. Resistance R = V ÷ I, measured in ohms ({{ohm|Ω}}). Symbols: fixed resistor = a rectangle; variable resistor = a rectangle with a sloping arrow through it.'});
PL.word({id:'ammeter',w:'ammeter',say:'AM-ee-ter',room:'4.3',
  mean:'A meter that counts how much current flows. It sits in the loop, in line with the parts.',
  ex:'The ammeter showed that 0.3 amps were flowing.',
  mix:['voltmeter'],mixNote:'An ammeter joins in line and counts the flow. A voltmeter goes across a part and checks the push.',
  mixQ:[{s:'To count how much current flows in a wire, we put an ___ in the loop.',a:'ammeter',b:'voltmeter',ans:'a',why:'An ammeter measures current, and it sits in series with the parts.'}],
  root:'It is "amp" (from the unit ampere) plus "meter", which means a measurer.',ur:'ایمیٹر',
  formal:'An ammeter measures current in amperes (A). It is connected in series with the component. Symbol: the letter A in a circle. An ideal ammeter has zero resistance.'});
PL.word({id:'voltmeter',w:'voltmeter',say:'VOLT-mee-ter',room:'4.3',
  mean:'A meter that measures the push across one part. It is joined across the part, not in line.',
  ex:'The voltmeter read 1.5 volts across the lamp.',
  mix:['ammeter'],mixNote:'A voltmeter goes across a part, side by side with it. An ammeter goes in line.',
  mixQ:[{s:'To check the push across a lamp, we join a ___ across the lamp.',a:'voltmeter',b:'ammeter',ans:'a',why:'A voltmeter measures voltage, and it is joined across the part, in parallel.'}],
  ur:'وولٹ میٹر',
  formal:'A voltmeter measures potential difference (p.d.) in volts (V). It is connected in parallel across the component. Symbol: the letter V in a circle. An ideal voltmeter has infinite resistance.'});
PL.word({ur:'مجموعی مزاحمت',id:'combined-resistance',w:'combined resistance',say:'kum-BINED ri-ZIS-tuns',room:'4.3',
  mean:'The one number that tells how hard it is for current to get through all the resistors together.',
  ex:'The combined resistance of two resistors in series is bigger than either one alone.',
  formal:'Series: R = R1 + R2 + R3 ... (in ohms). Two resistors in parallel: R = (R1 × R2) ÷ (R1 + R2), which is always less than the smaller of the two.'});
PL.word({id:'parallel',w:'parallel',say:'PAIR-uh-lel',room:'4.3',
  mean:'Parts joined side by side, so electricity has more than one path to travel.',
  ex:'In a parallel circuit the two lamps sit side by side.',
  mix:['series'],mixNote:'Parallel means more than one path. Series means a single path.',
  mixQ:[{s:'If one lamp is unscrewed and the other stays lit, the lamps were joined in ___ .',a:'series',b:'parallel',ans:'b',why:'Parallel lamps are on separate paths, so one can go out and the other keeps shining.'}],
  ur:'متوازی',
  formal:'In a parallel circuit the components are on separate branches. The p.d. across each branch equals the supply p.d. The current from the source is larger than the current in any one branch. The combined resistance is less than the smallest branch resistance.'});
PL.word({ur:'شاخ',id:'branch',w:'branch',say:'BRANCH',room:'4.3',
  mean:'One of the paths that a circuit splits into, like a branch of a tree.',
  ex:'Each lamp has its own branch of wire.',
  formal:'A branch is one of the separate paths between two junctions of a parallel circuit.'});
PL.word({id:'junction',w:'junction',say:'JUNK-shun',room:'4.3',
  mean:'A place where wires meet, so the electricity can split up or join together again.',
  ex:'At the junction the current splits between the two lamps.',
  root:'From Latin "iungere", which means "to join".',
  formal:'A junction is a point where three or more conductors meet. The sum of the currents entering a junction equals the sum of the currents leaving it (charge is not lost).'});
PL.word({id:'lighting-circuit',w:'lighting circuit',say:'LYE-ting SUR-kit',room:'4.3',
  mean:'The wiring in a building that powers its lamps. The lamps are joined in parallel.',
  ex:'In a lighting circuit every room has its own lamp and its own switch.',
  formal:'Lamps in a lighting circuit are connected in parallel so that each lamp has the full supply p.d., each can be switched on and off on its own, and if one lamp fails the others stay lit.'});
PL.word({id:'variable-resistor',w:'variable resistor',say:'VAIR-ee-uh-bul ri-ZIS-ter',room:'4.3',
  mean:'A resistor whose resistance you can change by turning a knob or sliding a part.',
  ex:'Turning the variable resistor made the lamp dimmer.',
  ur:'متغیر مزاحم',
  formal:'A variable resistor has a resistance that can be changed. It is used to change the current in a circuit, for example in a volume or dimmer control. Symbol: a resistor box with a sloping arrow through it.'});
PL.word({id:'ldr',w:'LDR',say:'el-dee-AR',room:'4.3',
  mean:'A light sensor. In bright light its resistance falls, so more current flows.',
  ex:'The night light has an LDR that notices when the room goes dark.',
  root:'LDR stands for Light-Dependent Resistor: a resistor that depends on light.',
  formal:'Light-dependent resistor: its resistance decreases as the light intensity increases. Used in automatic lights and light meters.'});
PL.word({id:'thermistor',w:'thermistor',say:'THUR-mis-ter',room:'4.3',
  mean:'A heat sensor. When it gets hotter its resistance falls, so more current flows.',
  ex:'A fire alarm can use a thermistor to feel the heat.',
  root:'From Greek "thermos", which means "hot", plus "resistor".',ur:'تھرمسٹر',
  formal:'An NTC thermistor is a resistor whose resistance decreases as its temperature rises (NTC = negative temperature coefficient). Only NTC thermistors are used in this course.'});
PL.word({id:'diode',w:'diode',say:'DYE-ode',room:'4.3',
  mean:'A part that lets electricity flow one way only, like a gate that opens in one direction.',
  ex:'The diode blocked the current when I turned the battery round.',
  root:'"Di" means "two". A diode has two connections.',ur:'ڈائیوڈ',
  formal:'A diode allows current in one direction only (the forward direction). Its resistance is very high in the reverse direction, so almost no current flows. Symbol: a triangle pointing the way the conventional current goes, touching a bar.'});
PL.word({id:'led',w:'LED',say:'el-ee-DEE',room:'4.3',
  mean:'A tiny, cool lamp that is also a diode. It glows when electricity flows the right way.',
  ex:'The LED glowed red, but only when it was the right way round.',
  root:'LED stands for Light-Emitting Diode.',ur:'ایل ای ڈی',
  formal:'A light-emitting diode gives out light when current flows through it in the forward direction. It is usually used with a resistor in series to limit the current, and it wastes less energy as heat than a filament lamp.'});
PL.word({id:'potential-divider',w:'potential divider',say:'puh-TEN-shul dih-VYE-der',room:'4.3',
  mean:'Two resistors in a row that share out the voltage of a battery between them.',
  ex:'The potential divider shared the six volts between two resistors.',
  formal:'Two resistors in series across a supply. The supply p.d. is divided in the same ratio as the resistances: R1 ÷ R2 = V1 ÷ V2. Output voltage Vout = V × R2 ÷ (R1 + R2) when nothing else is connected to the output.'});
PL.word({id:'sliding-contact',w:'sliding contact',say:'SLY-ding KON-takt',room:'4.3',
  mean:'A metal part that slides along a resistor and touches it at any point you choose.',
  ex:'Moving the sliding contact changed the voltage we took out.',
  formal:'In a variable potential divider, the sliding contact can be moved along a resistor track to take any output p.d. from 0 V up to the full supply p.d.'});
PL.word({id:'output-voltage',w:'output voltage',say:'OUT-put VOHL-tij',room:'4.3',
  mean:'The voltage you take out of a potential divider to use, measured across one of its resistors.',
  ex:'We turned the knob to change the output voltage.',
  formal:'Vout is the p.d. across the lower resistor R2 of a potential divider: Vout = V × R2 ÷ (R1 + R2).'});

/* ================= WORDS: room 4.5 ================= */
PL.word({id:'electromagnet',w:'electromagnet',say:'ee-lek-troh-MAG-net',room:'4.5',
  mean:'A magnet made by electricity going round a coil of wire. You can switch it on and off.',
  ex:'The crane used a giant electromagnet to lift the scrap iron.',
  mix:['magnet'],mixNote:'A magnet is always magnetic. An electromagnet is only magnetic while current flows.',
  mixQ:[{s:'A magnet that you can switch off by cutting the current is an ___ .',a:'magnet',b:'electromagnet',ans:'b',why:'Only an electromagnet stops being magnetic when the current stops.'}],
  ur:'برقی مقناطیس',
  formal:'An electromagnet is a coil (solenoid) with a soft-iron core. It is magnetic only while a current flows. Its strength increases with more turns of wire, a bigger current, and an iron core.'});
PL.word({id:'coil',w:'coil',say:'KOYL',room:'4.5',
  mean:'Wire wound round and round in loops, like a spring or a spiral.',
  ex:'We wound a coil of wire round the nail.',
  ur:'کنڈلی',
  formal:'A coil is a conductor wound into a number of turns. A coil carrying a current has a stronger magnetic field the more turns it has.'});
PL.word({id:'solenoid',w:'solenoid',say:'SOH-luh-noyd',room:'4.5',
  mean:'A long coil of wire. It makes a magnet-like field when current flows through it.',
  ex:'The solenoid pulled the iron rod into its middle.',
  root:'From Greek "solen", a pipe or tube. A solenoid is a coil shaped like a tube.',ur:'سولینائیڈ',
  formal:'A solenoid is a long cylindrical coil. The magnetic field of a current-carrying solenoid is strong and almost uniform inside. Outside, the pattern is the same as a bar magnet, with one end a north pole and the other a south pole.'});
PL.word({ur:'مقناطیسی اثر',id:'magnetic-effect',w:'magnetic effect',say:'mag-NET-ik ih-FEKT',room:'4.5',
  mean:'The way an electric current makes a magnetic field around itself.',
  ex:'The magnetic effect of a current can move a compass needle.',
  formal:'A current-carrying conductor is surrounded by a magnetic field. The field is stronger when the current is larger, and its direction reverses when the current is reversed.'});
PL.word({ur:'دائیں ہاتھ کی گرفت کا قاعدہ',id:'right-hand-grip',w:'right-hand grip rule',say:'RITE-hand GRIP ROOL',room:'4.5',
  mean:'A hand trick: thumb along the current, and your curled fingers show which way the field goes round.',
  ex:'The right-hand grip rule shows the direction of the field round a wire.',
  formal:'Right-hand grip rule: point the right thumb along the conventional current in a straight wire; the curled fingers show the direction of the field lines (circles round the wire). For a solenoid, curl the fingers the way the current goes round; the thumb points to the north end.'});
PL.word({ur:'ہم مرکز',id:'concentric',w:'concentric',say:'kon-SEN-trik',room:'4.5',
  mean:'Circles that share the same centre, like the rings of a target.',
  ex:'The field round a wire makes concentric circles.',
  root:'From Latin "con" (together) and "centrum" (centre): sharing a centre.',
  formal:'Concentric circles have the same centre. The field lines round a straight current-carrying wire are concentric circles centred on the wire. They get further apart with distance, so the field is weaker far from the wire.'});
PL.word({ur:'ریلے',id:'relay',w:'relay',say:'REE-lay',room:'4.5',
  mean:'A switch worked by an electromagnet, so a small current can switch on a big one.',
  ex:'A relay lets a tiny switch turn on a big motor.',
  formal:'A relay is a switch operated by an electromagnet. A small current in its coil attracts a soft-iron armature, which closes contacts in a second circuit that can carry a larger current. It is used for example in car starter circuits and in alarm and heating controls.'});
PL.word({ur:'لاؤڈ اسپیکر',id:'loudspeaker',w:'loudspeaker',say:'LOWD-spee-ker',room:'4.5',
  mean:'A device that turns changing electric signals into sound, using a coil that wobbles a paper cone.',
  ex:'The loudspeaker shook the air, and we heard the music.',
  formal:'In a loudspeaker, a changing current in a coil in the field of a permanent magnet makes the coil, and the cone fixed to it, move in and out. The cone pushes the air to make sound waves with the same frequency as the current.'});
PL.word({id:'armature',w:'armature',say:'AR-muh-chur',room:'4.5',
  mean:'The iron lever in a relay or a bell that gets pulled by the electromagnet.',
  ex:'The armature clicked down when the coil switched on.',
  formal:'The armature is the soft-iron lever of a relay or an electric bell. It is attracted by the electromagnet and moves to open or close contacts.'});
PL.word({id:'motor-effect',w:'motor effect',say:'MOH-ter ih-FEKT',room:'4.5',
  mean:'The push you get on a wire carrying current when it sits in a magnetic field.',
  ex:'The motor effect made the wire jump upwards.',
  formal:'A conductor carrying a current in a magnetic field experiences a force, if the current is not parallel to the field. Reversing the current, or reversing the field, reverses the force. The force is larger for a larger current or a stronger field.'});
PL.word({ur:'بائیں ہاتھ کا قاعدہ',id:'left-hand-rule',w:'left-hand rule',say:'LEFT-hand ROOL',room:'4.5',
  mean:'A hand trick with three fingers that tells you which way the push on a wire goes.',
  ex:'The left-hand rule tells us which way the wire will jump.',
  formal:'Fleming’s left-hand rule: hold the thumb, first finger and second finger of the left hand at right angles. First finger = Field (north to south), seCond finger = Current (conventional), thuMb = Motion (the force).'});
PL.word({id:'particle-beam',w:'particle beam',say:'PAR-tih-kul BEEM',room:'4.5',
  mean:'A stream of tiny charged things, such as electrons, all travelling the same way together.',
  ex:'A particle beam bends when it passes through a magnetic field.',
  formal:'A beam of charged particles is a moving current. In a magnetic field it feels a force at right angles to both its motion and the field, so the beam bends. Use the left-hand rule, but remember that conventional current points the way a positive charge moves, so for electrons it points the opposite way to their motion.'});
PL.word({id:'motor',w:'motor',say:'MOH-ter',room:'4.5',
  mean:'A machine that uses electricity to make something spin.',
  ex:'The electric motor spun the fan blades round.',
  mix:['generator'],mixNote:'A motor uses electricity to make movement. A generator uses movement to make electricity.',
  mixQ:[{s:'A machine that uses electricity to make a fan spin is a ___ .',a:'motor',b:'generator',ans:'a',why:'A motor changes electrical energy into movement.'}],
  ur:'موٹر',
  formal:'A d.c. motor has a coil that can turn in a magnetic field. The forces on the two sides of the coil act in opposite directions and give a turning effect. A split-ring commutator reverses the current every half turn so the coil keeps turning the same way. The turning effect increases with more turns, a bigger current, or a stronger field.'});
PL.word({id:'commutator',w:'commutator',say:'KOM-yoo-tay-ter',room:'4.5',
  mean:'A split ring that flips the current every half turn, so a motor coil keeps spinning the same way.',
  ex:'The commutator swaps the current just as the coil turns upright.',
  formal:'A split-ring commutator is a ring cut into two halves, each joined to one end of the coil. It reverses the current in the coil every half turn, so the turning effect always acts in the same direction.'});
PL.word({id:'brushes',w:'brushes',say:'BRUSH-iz',room:'4.5',
  mean:'Little blocks of carbon that press on a spinning ring so electricity can reach a turning coil.',
  ex:'The brushes press against the commutator and carry the current in.',
  formal:'Brushes (usually carbon) press against the commutator or the slip rings. They make a sliding electrical contact between the fixed circuit and the rotating coil.'});
PL.word({id:'induction',w:'electromagnetic induction',say:'ee-lek-troh-mag-NET-ik in-DUK-shun',room:'4.5',
  mean:'Making a voltage appear in a wire by moving a magnet near it, or by changing the magnetic field.',
  ex:'Moving a magnet in and out of a coil is electromagnetic induction.',
  root:'"Induce" comes from Latin "inducere", which means "to lead in" or "to cause".',ur:'برق مقناطیسی امالہ',
  formal:'Electromagnetic induction: an e.m.f. is induced in a conductor when the conductor moves across a magnetic field, or when the magnetic field linking with the conductor changes. The induced e.m.f. is larger when the movement is faster, the magnet is stronger, or the coil has more turns. The direction of the induced e.m.f. (and current) opposes the change that causes it.'});
PL.word({ur:'دائیں ہاتھ کا قاعدہ',id:'right-hand-rule',w:'right-hand rule',say:'RITE-hand ROOL',room:'4.5',
  mean:'A hand trick that tells you which way the current goes when a wire moves through a magnetic field.',
  ex:'The right-hand rule gives the direction of the current in a generator.',
  formal:'Fleming’s right-hand (generator) rule: hold the thumb, first finger and second finger of the right hand at right angles. First finger = Field (north to south), thuMb = Motion of the wire, seCond finger = induced Current.'});
PL.word({id:'generator',w:'generator',say:'JEN-uh-ray-ter',room:'4.5',
  mean:'A machine that uses movement to make electricity, by turning a coil near a magnet.',
  ex:'The bicycle generator lit the lamp while the wheel turned.',
  mix:['motor'],mixNote:'A generator makes electricity from movement. A motor makes movement from electricity.',
  mixQ:[{s:'A machine that turns a coil to make electricity for a lamp is a ___ .',a:'motor',b:'generator',ans:'b',why:'A generator turns movement into electricity.'}],
  ur:'جنریٹر',
  formal:'A generator transfers kinetic energy to electrical energy by electromagnetic induction. A simple a.c. generator has a coil rotating in a magnetic field (or a magnet rotating inside a coil). Slip rings and brushes connect the rotating coil to the outside circuit.'});
PL.word({id:'slip-rings',w:'slip rings',say:'SLIP RINGZ',room:'4.5',
  mean:'Two smooth metal rings on a spinning coil. Fixed brushes touch them, so the wires never twist.',
  ex:'The slip rings let the coil spin without twisting the wires.',
  formal:'Slip rings are two complete rings, each joined to one end of the rotating coil. Brushes press on them to carry current to or from the coil without twisting the wires. Each end of the coil always stays connected to the same output terminal.'});
PL.word({id:'dynamo',w:'dynamo',say:'DYE-nuh-moh',room:'4.5',
  mean:'A small generator, like the one on a bicycle wheel that lights the lamp when you pedal.',
  ex:'The bicycle dynamo lit the lamp when we pedalled fast.',
  root:'From Greek "dynamis", which means "power".',ur:'ڈائنمو',
  formal:'A dynamo is a small generator, often driven by a bicycle wheel. Its output e.m.f. increases when it is turned faster.'});
PL.word({id:'transformer',w:'transformer',say:'trans-FOR-mer',room:'4.5',
  mean:'A device that changes a voltage to a bigger or smaller one. It has two coils on an iron core.',
  ex:'The big transformer on the pole near our house makes the voltage safe for homes.',
  ur:'ٹرانسفارمر',
  formal:'A transformer changes the size of an alternating voltage. It has a primary coil and a secondary coil wound on a soft-iron core. It works only with a changing current, so it needs a.c.'});
PL.word({ur:'ابتدائی کنڈلی',id:'primary-coil',w:'primary coil',say:'PRY-muh-ree KOYL',room:'4.5',
  mean:'The coil of a transformer that the electricity goes into.',
  ex:'The primary coil is joined to the supply.',
  mix:['secondary-coil'],mixNote:'Primary is the input coil. Secondary is the output coil.',
  formal:'The input coil of a transformer, with Np turns, p.d. Vp and current Ip.'});
PL.word({ur:'ثانوی کنڈلی',id:'secondary-coil',w:'secondary coil',say:'SEK-un-dree KOYL',room:'4.5',
  mean:'The coil of a transformer that the changed voltage comes out of.',
  ex:'The lamp was joined to the secondary coil.',
  mix:['primary-coil'],mixNote:'Secondary is the output coil. Primary is the input coil.',
  formal:'The output coil of a transformer, with Ns turns, p.d. Vs and current Is.'});
PL.word({ur:'اسٹیپ اپ',id:'step-up',w:'step-up',say:'STEP-up',room:'4.5',
  mean:'A transformer that makes the voltage bigger. Its secondary coil has more turns than its primary.',
  ex:'A step-up transformer turned 12 volts into 24 volts.',
  mix:['step-down'],mixNote:'Step-up makes the voltage bigger. Step-down makes it smaller.',
  mixQ:[{s:'A transformer that turns 12 volts into 24 volts is a ___ transformer.',a:'step-up',b:'step-down',ans:'a',why:'The voltage goes up, so it steps up.'}],
  formal:'A step-up transformer has Ns > Np, so Vs > Vp.'});
PL.word({ur:'اسٹیپ ڈاؤن',id:'step-down',w:'step-down',say:'STEP-down',room:'4.5',
  mean:'A transformer that makes the voltage smaller. Its secondary coil has fewer turns than its primary.',
  ex:'A step-down transformer turned 12 volts into 6 volts.',
  mix:['step-up'],mixNote:'Step-down makes the voltage smaller. Step-up makes it bigger.',
  formal:'A step-down transformer has Ns < Np, so Vs < Vp.'});
PL.word({id:'electricity-grid',w:'electricity grid',say:'ee-lek-TRIS-ih-tee GRID',room:'4.5',
  mean:'The big network of power lines that carries electricity from power stations to towns and homes.',
  ex:'The electricity grid joins power stations to our homes.',
  formal:'The grid is a network of cables, pylons and transformers that distributes electrical energy from power stations to consumers. Step-up transformers raise the voltage for transmission; step-down transformers lower it near towns and homes.'});
PL.word({ur:'ہائی وولٹیج',id:'high-voltage',w:'high voltage',say:'HY VOHL-tij',room:'4.5',
  mean:'A very big electrical push, far bigger than a torch battery has. It is very dangerous.',
  ex:'Power lines carry high voltage, so we must always keep far away from them.',
  formal:'Transmission lines run at tens or hundreds of kilovolts. At high voltage the current needed for the same power is smaller, so less energy is wasted as heat in the cables (power loss P = I²R).'});
PL.word({ur:'کلو وولٹ',id:'kilovolt',w:'kilovolt',say:'KIL-uh-volt',room:'4.5',
  mean:'One thousand volts. We write it kV.',
  ex:'The power line carries thirty kilovolts.',
  root:'"Kilo" means a thousand, like in kilometre and kilogram.',
  formal:'1 kilovolt (kV) = 1000 V.'});

PL.word({id:'galvanometer',w:'galvanometer',say:'gal-vuh-NOM-ih-ter',room:'4.5',
  mean:'A very sensitive meter that shows tiny currents. A centre-zero one swings left or right.',
  ex:'The galvanometer needle swung when we pushed the magnet into the coil.',
  root:'Named after Luigi Galvani, an Italian scientist who studied electricity.',
  formal:'A galvanometer is a sensitive meter that detects very small currents or p.d.s. A centre-zero galvanometer has its zero in the middle, so the needle shows the direction as well as the size of the current.'});

/* ================= DISCOVERIES: room 4.3 ================= */
PL.disc({id:'light-the-bulb',room:'4.3',icon:'💡',title:'Light the Bulb',minutes:10,
  words:['circuit','cell','battery','switch','lamp'],
  cover:['4.3.1','4.3.2'],
  spark:'Drag parts from the tray into the four gaps to make a bulb glow. Tap the on/off part to flip it. What happens with one power pack? With two? And what if you add a second bulb?',
  sim:function(api){
    var st=api.state;
    st.slots=[null,null,null,null];st.held=null;st.hx=0;st.hy=0;st.from=-1;st.moved=0;st.sym=false;st.phase=0;
    st.complete=false;st.cells=0;st.lamps=0;st.hasSwitch=false;st.I=0;st.V=0;st.b=0;st.short=false;st.open=0;st.empty=4;
    var SL=[{x:260,y:60,a:0},{x:430,y:125,a:Math.PI/2},{x:260,y:190,a:Math.PI},{x:90,y:125,a:-Math.PI/2}];
    var TRAY=[{k:'cell',x:70,l:'power'},{k:'lamp',x:170,l:'bulb'},{k:'switch',x:270,l:'on/off'},{k:'wire',x:370,l:'wire'}];
    var LOOP=[[90,60],[430,60],[430,190],[90,190],[90,60]];
    function calc(){
      var c=0,l=0,e=0,o=0,sw=0;
      st.slots.forEach(function(s){if(!s){e++;return;}if(s.k==='cell')c++;else if(s.k==='lamp')l++;else if(s.k==='switch'){sw++;if(!s.on)o++;}});
      st.cells=c;st.lamps=l;st.hasSwitch=sw>0;st.open=o;st.empty=e;st.V=1.5*c;
      var loop=e===0&&o===0;
      st.short=loop&&c>0&&l===0;
      st.complete=loop&&c>0&&l>0;
      st.I=st.complete?st.V/(5*l):0;
      var per=st.complete?st.V/l:0;
      st.per=per;
      st.b=clamp(per*per/9,0,1);
    }
    function nearest(x,y){var best=-1,bd=60;SL.forEach(function(s,i){var d=Math.hypot(x-s.x,y-s.y);if(d<bd){bd=d;best=i;}});return best;}
    function lampPic(x,y,b){
      if(b>.03){var g=ctx.createRadialGradient(x,y,2,x,y,50);g.addColorStop(0,'rgba(255,224,102,'+(.2+.6*b)+')');g.addColorStop(1,'rgba(255,224,102,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,50,0,7);ctx.fill();}
      circ(x,y-3,15,b>.03?'rgba(255,238,150,'+(.3+.7*b)+')':'#e9eef3',INK,3);
      ctx.fillStyle='#9aa6b2';ctx.fillRect(x-8,y+11,16,9);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(x-8,y+11,16,9);
      ctx.beginPath();ctx.moveTo(x-6,y+11);ctx.lineTo(x-4,y-1);ctx.lineTo(x,y+4);ctx.lineTo(x+4,y-1);ctx.lineTo(x+6,y+11);ctx.stroke();}
    function drawItem(k,x,y,a,it,tray){
      ctx.save();ctx.translate(x,y);
      if(k==='lamp'){var b=tray?0:st.b;if(st.sym)bulb(0,0,b,16);else lampPic(0,0,b);}
      else{
        ctx.rotate(a);
        if(k==='cell'){
          if(st.sym){line2(-38,0,-4,0,INK,3);line2(3,0,38,0,INK,3);cellSym(0,0,1,0);}
          else{line2(-38,0,-22,0,INK,3);line2(24,0,38,0,INK,3);rr2(-22,-11,42,22,5);ctx.fillStyle=GREEN;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();
            rr2(20,-5,6,10,2);ctx.fillStyle=GOLD;ctx.fill();ctx.stroke();line2(-14,-7,-14,7,'#fff',3);line2(-7,0,-21,0,'#fff',0.1);}
        }else if(k==='switch'){
          var on=it&&it.on;
          line2(-38,0,-22,0,INK,3);line2(22,0,38,0,INK,3);
          if(!st.sym){rr2(-26,-8,52,16,5);ctx.fillStyle='#d9e2ea';ctx.fill();}
          line2(-22,0,on?22:15,on?0:-17,on?GREEN:RED,4);dot(-22,0,4,INK);dot(22,0,4,INK);
        }else{line2(-38,0,38,0,st.sym?INK:'#e2a33c',st.sym?3:6);}
      }
      ctx.restore();}
    api.button('🔍 Pictures / symbols',function(){st.sym=!st.sym;});
    api.button('🧹 Clear the board',function(){st.slots=[null,null,null,null];st.held=null;});
    api.onReset(function(){st.slots=[null,null,null,null];st.held=null;});
    api.onPointer({
      down:function(x,y){
        var i=nearest(x,y);
        if(i>=0&&st.slots[i]&&Math.hypot(x-SL[i].x,y-SL[i].y)<42){st.held=st.slots[i];st.from=i;st.slots[i]=null;st.moved=0;st.sx=x;st.sy=y;st.hx=x;st.hy=y;return;}
        TRAY.forEach(function(t){if(Math.abs(x-t.x)<40&&Math.abs(y-262)<26){st.held={k:t.k,on:false};st.from=-1;st.moved=99;st.sx=x;st.sy=y;st.hx=x;st.hy=y;}});
      },
      move:function(x,y){if(!st.held)return;st.hx=x;st.hy=y;st.moved=Math.max(st.moved,Math.hypot(x-st.sx,y-st.sy));},
      up:function(x,y){
        var h=st.held;if(!h)return;st.held=null;
        if(h.k==='switch'&&st.from>=0&&st.moved<8){h.on=!h.on;st.slots[st.from]=h;return;}
        var i=nearest(x,y);
        if(i>=0){var old=st.slots[i];st.slots[i]=h;if(old&&st.from>=0)st.slots[st.from]=old;}
      }});
    api.onTick(function(dt){
      calc();st.phase=(st.phase+dt*(.25+st.I))%1;
      var m;
      if(st.empty>0)m='There is a gap in the loop. Fill every gap to make a full circle.';
      else if(st.open>0)m='A switch is open. Tap it to close the loop.';
      else if(st.cells===0)m='The loop is full, but nothing is pushing. Add a power part.';
      else if(st.short)m='A power part and wire only! Add a bulb, or the cell would get hot.';
      else m=st.cells+' cell'+(st.cells>1?'s push ':' pushes ')+fmt1(st.V)+' volts through '+st.lamps+' lamp'+(st.lamps>1?'s':'')+'.'+(st.per>3.01?' That is a big push for one lamp!':'');
      api.caption(m);
    });
    api.onDraw(function(){
      skyBg();
      var ok=st.complete;
      txt(ok?'✅ a complete loop!':'🔧 not a loop yet',260,32,22,ok?'#2f7d32':'#9a6b1f','center');
      trace(LOOP,ok?'#e2a33c':'#9aa6b2',st.sym?3:6);
      if(ok)flow(LOOP,st.phase,26,RED);
      SL.forEach(function(s,i){
        var it=st.slots[i];
        ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);
        rr2(-38,-22,76,44,9);ctx.fillStyle=it?'#fffdf6':'rgba(255,255,255,.6)';ctx.fill();
        ctx.strokeStyle=it?'#cfe0ee':'#7a8ca0';ctx.lineWidth=2;ctx.setLineDash(it?[]:[6,5]);ctx.stroke();ctx.setLineDash([]);
        ctx.restore();
        if(it)drawItem(it.k,s.x,s.y,s.a,it,false);
      });
      txt('push '+fmt1(st.V)+' V',260,108,20,INK,'center');
      txt('flow '+fmt2(st.I)+' A',260,136,20,INK,'center');
      txt(st.cells>1?'cells add up!':'',260,164,18,'#9a6b1f','center');
      txt('Drag parts up. Tap an on/off part to flip it.',260,226,18,'#46647f','center');
      TRAY.forEach(function(t){panel(t.x-40,239,80,46,'#fffdf6');drawItem(t.k,t.x,262,0,{on:false},true);txt(t.l,t.x,312,17,INK,'center');});
      ctx.font='30px serif';ctx.fillStyle=INK;ctx.fillText('🗑️',456,274);txt('bin',470,312,17,INK,'center');
      if(st.held){var h=st.held;rr2(st.hx-38,st.hy-22,76,44,9);ctx.fillStyle='rgba(255,253,246,.92)';ctx.fill();ctx.strokeStyle=BLUE;ctx.lineWidth=3;ctx.stroke();drawItem(h.k,st.hx,st.hy,0,h,true);}
    });
  },
  reveal:'You made a loop! The bulb only lit when the loop was complete: no gaps anywhere, and the on/off part closed.\n\nScientists call that a {{circuit}}. The power part is a {{cell}}. Two or more cells joined together make a {{battery}}. The on/off part is a {{switch}}, and the bulb is a {{lamp}}.\n\nDid you see two cells make the lamp brighter? Each cell pushes with 1.5 {{volt|volts}}, and cells in a row add up: 1.5 + 1.5 = 3.0 volts.',
  story:{title:'The Great Load-Shedding Lamp',text:'Whoosh. The ceiling fan slowed, sighed and stopped. Load-shedding again! The rooftop workshop went as dim as a sleepy cat’s eye.\n\n“No panic!” cried Khala Zara, rummaging in a biscuit tin. “I have {{cell|cells}}, a {{lamp}}, a {{switch}} and some wire. We shall build a {{circuit}}!”\n\nSami joined everything in a line and flicked the switch. Nothing. “Broken!” he groaned.\n\nNoor, who had read every adventure story in the house, peered at it dramatically. “Aha. A mystery. Where is the culprit?” She tapped the wire. “There is a gap, Sami. The electricity needs a full loop, all the way round.”\n\nSami pushed the loose wire into place. Click. The lamp glowed a shy, buttery yellow.\n\nMr Gurgle the pigeon cooed grumpily, which Noor translated as “Dim.”\n\n“Another cell!” said Khala Zara. She joined a second one on, making a {{battery}}. The lamp blazed like a tiny sun, and Biscuit the cat blinked.\n\n“Two cells push twice as hard,” said Noor. “One and a half volts plus one and a half volts.”\n\nMr Gurgle fell asleep right under the glow, which was exactly where Khala Zara wanted him: nowhere near the chai.'},
  inside:{title:'Why a gap stops everything',text:'Inside the wire there are tiny charges all along the loop, like people in a long queue. The cell gives them a push, so they all shuffle round together. If there is a gap, the whole queue stops at once, even far away from the gap. That is how a {{switch}} works: it makes a gap on purpose.\n\nEach cell has an {{electromotive-force}} (e.m.f.) of 1.5 volts. Cells joined in a row add up. Two cells: 1.5 V + 1.5 V = 3.0 V. Four cells: 4 × 1.5 V = 6.0 V.\n\nWhat if you put a second lamp in the same loop? The push is shared between the lamps, so each one glows dimmer. Try it!'},
  challenge:{text:'Use <b>two cells</b>, <b>one bulb</b> and an <b>on/off part</b> to make a closed loop. The lamp should glow at full brightness.',
    hint:'You have four gaps. Fill them with: power, power, bulb, on/off. Then tap the on/off part so the loop closes.',
    check:function(api){var s=api.state;return !!(s.complete&&s.cells===2&&s.lamps===1&&s.hasSwitch);}},
  checks:[
    {q:'A lamp is joined to a cell, but one wire is not touching. What happens?',opts:['The lamp glows dimly','The lamp stays off, because the loop has a gap','The lamp glows brightly'],a:1,why:'A gap breaks the loop, so nothing can flow all the way round.'},
    {q:'Two cells of 1.5 volts each are joined in a row. How big is their push together?',opts:['3.0 volts','1.5 volts','0.75 volts'],a:0,why:'Cells in a row add up: 1.5 + 1.5 = 3.0 volts.'},
    {q:'Which part makes a gap on purpose, so you can turn the lamp off?',opts:['The cell','The lamp','The switch'],a:2,why:'Opening a switch breaks the loop.'}
  ],
  home:'Ask a grown-up to help. Use a small torch bulb, a torch cell and one short wire. Can you make the bulb glow? Draw how you did it. Use only torch cells, and never a wall socket!',
  dinner:'Some strings of festive lights go dark when one bulb is loose, but others do not. Why might that be?'});

PL.disc({id:'symbol-safari',room:'4.3',icon:'🔣',title:'Symbol Safari',minutes:9,
  words:['circuit-symbol','power-supply','heater','electric-bell'],
  cover:['4.3.1'],
  spark:'Engineers do not draw real batteries and bulbs. They draw tiny, quick symbols instead! Tap the symbols to find out what each one is. Can you meet twelve of them?',
  sim:function(api){
    var st=api.state;st.sel=-1;st.seen={};st.count=0;st.page=0;
    var SY=[
      {k:'cell',n:'Cell',j:'Gives the push. The long line is the + end.'},
      {k:'battery',n:'Battery',j:'Two or more cells joined, so the push is bigger.'},
      {k:'psu',n:'Power supply',j:'A unit that gives a safe, steady push.'},
      {k:'switch',n:'Switch',j:'Opens or closes the loop. Open means no flow.'},
      {k:'lamp',n:'Lamp',j:'Glows when current goes through it.'},
      {k:'res',n:'Resistor',j:'Makes it harder for the current to flow.'},
      {k:'vres',n:'Variable resistor',j:'You can change how hard it is for the current.'},
      {k:'heater',n:'Heater',j:'Turns electrical energy into heat.'},
      {k:'amm',n:'Ammeter',j:'Measures current. It goes in line, in the loop.'},
      {k:'volt',n:'Voltmeter',j:'Measures the push. It goes across a part.'},
      {k:'fuse',n:'Fuse',j:'A thin wire that melts if too much current flows. The loop breaks, so it keeps us safe.'},
      {k:'bell',n:'Electric bell',j:'Rings when current goes round its coil.'},
      {k:'therm',n:'Thermistor',j:'A heat sensor. Hotter means less resistance.'},
      {k:'ldr',n:'LDR',j:'A light sensor. More light means less resistance.'},
      {k:'diode',n:'Diode',j:'Lets current go one way only: the way the triangle points.'},
      {k:'led',n:'LED',j:'A diode that glows when current goes the right way.'},
      {k:'motor',n:'Motor',j:'Uses electricity to make something turn.'},
      {k:'gen',n:'Generator',j:'Uses movement to make electricity.'},
      {k:'relay',n:'Relay',j:'A small current in its coil switches a bigger current on.'},
      {k:'mcoil',n:'Magnetising coil',j:'A coil that becomes a magnet while current flows.'},
      {k:'trans',n:'Transformer',j:'Two coils that change the size of an a.c. voltage.'},
      {k:'pd',n:'Potential divider',j:'A resistor with a sliding contact, to pick a voltage.'}];
    function sym(k,cx,cy,col){
      var c=col||INK;ctx.save();ctx.translate(cx,cy);ctx.lineCap='round';ctx.lineJoin='round';
      function L(a,b,x,y,w){line2(a,b,x,y,c,w||3);}
      function O(){ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,17,0,7);ctx.stroke();L(-36,0,-17,0);L(17,0,36,0);}
      function B(x1,x2){ctx.strokeStyle=c;ctx.lineWidth=3;ctx.strokeRect(x1,-9,x2-x1,18);}
      switch(k){
        case 'cell':L(-36,0,-4,0);L(-4,-8,-4,8,6);L(4,-16,4,16);L(4,0,36,0);txt('+',18,-10,18,RED,'center');break;
        case 'battery':L(-36,0,-16,0);L(-16,-8,-16,8,6);L(-8,-16,-8,16);L(0,-8,0,8,6);L(8,-16,8,16);L(8,0,36,0);break;
        case 'psu':ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(-14,0,5,0,7);ctx.stroke();ctx.beginPath();ctx.arc(14,0,5,0,7);ctx.stroke();L(-36,0,-19,0);L(19,0,36,0);txt('−',-14,-12,20,c,'center');txt('+',14,-12,20,RED,'center');break;
        case 'switch':L(-36,0,-18,0);L(18,0,36,0);L(-18,0,14,-18);dot(-18,0,4,c);dot(18,0,4,c);break;
        case 'lamp':O();L(-11,-11,11,11);L(-11,11,11,-11);break;
        case 'res':L(-36,0,-20,0);L(20,0,36,0);B(-20,20);break;
        case 'vres':L(-36,0,-20,0);L(20,0,36,0);B(-20,20);arrow(-16,19,18,-21,c,3);break;
        case 'heater':L(-36,0,-18,0);L(18,0,36,0);B(-18,18);[-10,0,10].forEach(function(x){arrow(x,-13,x,-27,RED,2);});break;
        case 'amm':O();txt('A',0,7,20,c,'center');break;
        case 'volt':O();txt('V',0,7,20,c,'center');break;
        case 'fuse':L(-36,0,36,0);B(-20,20);break;
        case 'bell':ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,6,16,Math.PI,0);ctx.stroke();L(-36,6,36,6);dot(0,-14,3,c);break;
        case 'therm':L(-36,0,-20,0);L(20,0,36,0);B(-20,20);L(-20,17,-8,17);L(-8,17,8,-17);break;
        case 'ldr':L(-36,0,-20,0);L(20,0,36,0);B(-20,20);arrow(-34,-26,-18,-12,GOLD,2.5);arrow(-22,-31,-6,-14,GOLD,2.5);break;
        case 'diode':case 'led':
          L(-36,0,-10,0);L(10,0,36,0);ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-10,-14);ctx.lineTo(-10,14);ctx.lineTo(10,0);ctx.closePath();ctx.stroke();L(10,-14,10,14);
          if(k==='led'){arrow(4,-19,18,-33,GOLD,2.5);arrow(14,-13,28,-27,GOLD,2.5);}break;
        case 'motor':O();txt('M',0,7,20,c,'center');break;
        case 'gen':O();txt('G',0,7,20,c,'center');break;
        case 'relay':ctx.strokeStyle=c;ctx.lineWidth=3;ctx.strokeRect(-36,-9,24,18);dot(6,10,3,c);dot(32,10,3,c);L(6,10,28,-6);line2(-12,0,17,2,c,2,[4,4]);break;
        case 'mcoil':L(-36,0,-24,0);L(24,0,36,0);ctx.strokeStyle=c;ctx.lineWidth=3;for(var i=0;i<4;i++){ctx.beginPath();ctx.arc(-18+i*12,0,6,Math.PI,0);ctx.stroke();}break;
        case 'trans':ctx.strokeStyle=c;ctx.lineWidth=3;
          for(var j=0;j<3;j++){var yy=-12+j*12;ctx.beginPath();ctx.arc(-6,yy,6,Math.PI/2,Math.PI*1.5);ctx.stroke();ctx.beginPath();ctx.arc(6,yy,6,-Math.PI/2,Math.PI/2);ctx.stroke();}
          L(-2,-22,-2,22,2);L(2,-22,2,22,2);L(-6,-18,-30,-18);L(-6,18,-30,18);L(6,-18,30,-18);L(6,18,30,18);break;
        case 'pd':L(-36,0,-20,0);L(20,0,36,0);B(-20,20);arrow(0,-24,0,-10,c,3);L(0,-24,30,-24);break;
      }
      ctx.restore();}
    function slot(i){var c=i%4,r=Math.floor(i/4);return {x:12+c*124,y:8+r*76};}
    api.button('➡️ More symbols',function(){st.page=st.page?0:1;st.sel=-1;});
    api.onPointer({down:function(x,y){
      for(var i=0;i<12;i++){var idx=st.page*12+i;if(idx>=SY.length)break;var s=slot(i);
        if(x>=s.x&&x<=s.x+124&&y>=s.y&&y<=s.y+76){st.sel=idx;if(!st.seen[idx]){st.seen[idx]=1;st.count++;}}}
    }});
    api.onTick(function(dt){api.caption('You have met '+st.count+' of '+SY.length+' symbols.'+(st.count>=12?' Great safari!':''));});
    api.onDraw(function(){
      skyBg();
      for(var i=0;i<12;i++){var idx=st.page*12+i;if(idx>=SY.length)break;var s=slot(i),sel=idx===st.sel;
        rr2(s.x+4,s.y+4,116,68,10);ctx.fillStyle=sel?'#fff6d6':'rgba(255,253,246,.92)';ctx.fill();
        ctx.strokeStyle=sel?BLUE:'#cfe0ee';ctx.lineWidth=sel?4:2;ctx.stroke();
        sym(SY[idx].k,s.x+62,s.y+42,sel?'#245f9a':INK);
        if(st.seen[idx])txt('✓',s.x+108,s.y+26,18,GREEN,'center');}
      panel(8,244,504,90,'rgba(255,253,246,.96)');
      if(st.sel<0){txt('👆 Tap a symbol to meet it.',20,296,20,'#46647f','left');}
      else{var d=SY[st.sel];txt(d.n,20,270,20,'#245f9a','left');
        ctx.fillStyle=INK;ctx.font='700 18px Quicksand, sans-serif';ctx.textAlign='left';wrap(d.j,20,296,478,22);}
    });
  },
  reveal:'Real circuit drawings use tiny symbols instead of pictures. They are quick to draw, and people in every country can read them.\n\nScientists call each one a {{circuit-symbol|circuit symbol}}. A lamp is a circle with a cross. A cell is a long line beside a short line. A {{power-supply|power supply}} is drawn as two terminals. A {{heater}} has its own box symbol, and an {{electric-bell|electric bell}} is drawn like a little dome.\n\nThe lines between the symbols stand for wires. A drawing made of symbols and wires is called a circuit diagram.',
  story:{title:'Noor’s Treasure Map',text:'Khala Zara was stuck in a rickshaw jam, shouting into her phone. “Sami! Join the round thing with the cross to the long-and-short thing, then to the squiggly thing!”\n\n“The WHAT thing?” said Sami.\n\nNoor grabbed a pencil. “Khala, this is hopeless. We need pictures that everybody understands.” She drew a circle with a cross for the {{lamp}}. Two lines, one long and one short, for the {{cell}}. A little rectangle for the {{resistor}}. A gap with a slanted line for the {{switch}}. A box with little arrows for the {{heater}}, and two dots for the {{power-supply|power supply}}. She joined them all with straight lines for wires.\n\nShe held it up to the phone camera. “Khala! A treasure map!”\n\n“A circuit diagram, my pearl,” laughed Khala Zara. “Those drawings are called {{circuit-symbol|circuit symbols}}. Engineers everywhere use the same ones, so nobody has to describe a wire in words.”\n\nSami built the Wobble-o-Matic exactly from the map. Its {{electric-bell|electric bell}}, drawn as a dome, rang loudly. Mr Gurgle, startled, landed in the middle of the diagram and left a muddy footprint.\n\n“That,” Noor told him sternly, “is not a symbol.”'},
  inside:{title:'The rules of the symbol game',text:'A picture of a battery looks different in every shop. But a circle with a cross always means a lamp, all over the world. Symbols are quick to draw and easy to read.\n\nHere are some rules. Wires are straight lines with square corners. The <b>longer</b> line of a cell is its positive (+) end. A <b>circle with A</b> is an ammeter, and a <b>circle with V</b> is a voltmeter. A <b>diode</b> is a triangle touching a bar, and current flows the way the triangle points. An <b>LED</b> is a diode with two small arrows pointing away, because it gives out light.\n\nSome parts have a special job. A {{fuse}} melts and breaks the circuit if the current gets too big. A {{relay}} uses a small current to switch a big current on. Look at the symbols again. Can you guess what each one does?'},
  challenge:{text:'Meet <b>12 different symbols</b>. Tap each one to see its name and its job.',
    hint:'Use the ➡️ More symbols button to see the second page.',
    check:function(api){return api.state.count>=12;}},
  checks:[
    {q:'In a circuit diagram, what does a circle with a cross inside it stand for?',opts:['A cell','A lamp','A switch'],a:1,why:'A circle with a cross is the symbol for a lamp.'},
    {q:'Which symbol is a circle with the letter V inside?',opts:['An ammeter','A motor','A voltmeter'],a:2,why:'V stands for voltmeter. An ammeter has an A.'},
    {q:'The symbol for a diode is a triangle touching a bar. What does a diode do?',opts:['Lets current flow one way only','Makes the lamp brighter','Stores electricity'],a:0,why:'A diode works like a one-way gate for current.'}
  ],
  home:'Ask a grown-up to show you a torch or a toy that runs on cells. Draw the cell, the bulb and the switch inside it as circuit symbols, joined with straight lines. Never open anything that plugs into a wall.',
  dinner:'Why do you think engineers in every country agreed to use the same symbols?'});

PL.disc({id:'series-circuits',room:'4.3',icon:'🔗',title:'One After Another',minutes:11,
  words:['series','resistor','ammeter','voltmeter','combined-resistance'],
  cover:['4.3.2','4.3.3'],
  spark:'Two coloured boxes sit in one loop, one after the other. A meter can sit anywhere in the loop. Slide the sliders and move the meters around. Does the reading change from place to place? Which box takes the bigger share of the push?',
  sim:function(api){
    var st=api.state;st.cells=2;st.r1=2;st.r2=4;st.am=0;st.vm=0;st.phase=0;
    st.V=3;st.R=6;st.I=.5;st.V1=1;st.V2=2;st.Ir=.5;st.Vr=1;
    var LOOP=[[70,120],[450,120],[450,250],[70,250],[70,120]];
    var AS=[[125,120],[270,120],[260,250]];
    var VM=[{cx:190,x1:168,x2:212,n:'R1'},{cx:350,x1:328,x2:372,n:'R2'},{cx:270,x1:168,x2:372,n:'both'}];
    function calc(){st.V=1.5*st.cells;st.R=st.r1+st.r2;st.I=st.V/st.R;st.V1=st.I*st.r1;st.V2=st.I*st.r2;
      st.Ir=st.I;st.Vr=st.vm===0?st.V1:(st.vm===1?st.V2:st.V1+st.V2);}
    api.slider('🔋 Cells in a row',1,4,2,1,function(v){st.cells=v;},function(v){return v+' = '+fmt1(1.5*v)+' V';});
    api.slider('🔴 Resistor 1',1,10,2,.5,function(v){st.r1=v;},function(v){return v.toFixed(1)+' Ω';});
    api.slider('🔵 Resistor 2',1,10,4,.5,function(v){st.r2=v;},function(v){return v.toFixed(1)+' Ω';});
    api.button('🔁 Move the ammeter',function(){st.am=(st.am+1)%3;});
    api.button('🔁 Move the voltmeter',function(){st.vm=(st.vm+1)%3;});
    api.slowBtn();
    api.onTick(function(dt){calc();st.phase=(st.phase+dt*(.2+st.I*.8))%1;
      api.caption('Ammeter: '+fmt2(st.Ir)+' A, the same everywhere. R1 gets '+fmt2(st.V1)+' V and R2 gets '+fmt2(st.V2)+' V.');});
    function box(x,y,R,col,tag){
      ctx.fillStyle='#fff';ctx.fillRect(x-22,y-12,44,24);
      ctx.fillStyle=col;ctx.globalAlpha=.25+R*.05;ctx.fillRect(x-22,y-12,44,24);ctx.globalAlpha=1;
      ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(x-22,y-12,44,24);
      txt(String(R%1?R.toFixed(1):R)+'Ω',x,y+6,17,INK,'center');
      txt(tag,x,y+34,18,INK,'center');}
    api.onDraw(function(){
      skyBg();
      txt('V1 + V2 = V:  '+fmt1(st.V1)+' + '+fmt1(st.V2)+' = '+fmt1(st.V1+st.V2)+' V',260,28,20,'#245f9a','center');
      trace(LOOP,'#e2a33c',5);flow(LOOP,st.phase,22,RED);
      /* battery on the left wire, + at the top */
      var bh=st.cells*7+8;ctx.fillStyle='#fffdf6';ctx.fillRect(56,185-bh,28,bh*2);cellSym(70,185,st.cells,-Math.PI/2);
      txt('+',92,185-bh-2,20,RED,'center');
      box(190,120,st.r1,'#e2574c','R1');box(350,120,st.r2,'#3f87c9','R2');
      /* voltmeter across the chosen part */
      var v=VM[st.vm];
      trace([[v.x1,120],[v.x1,62],[v.cx-17,62]],'#7a5ca8',3);trace([[v.cx+17,62],[v.x2,62],[v.x2,120]],'#7a5ca8',3);
      dot(v.x1,120,4,'#7a5ca8');dot(v.x2,120,4,'#7a5ca8');
      meterC(v.cx,62,'V','#7a5ca8',17);
      /* ammeter sits in the wire */
      var a=AS[st.am];ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.arc(a[0],a[1],20,0,7);ctx.fill();meterC(a[0],a[1],'A','#2f7d32',17);
      panel(8,274,504,62,'rgba(255,253,246,.95)');
      txt('ammeter '+fmt2(st.Ir)+' A     voltmeter '+fmt2(st.Vr)+' V',20,300,20,INK,'left');
      txt('R = R1 + R2 = '+fmt1(st.r1)+' + '+fmt1(st.r2)+' = '+fmt1(st.R)+' Ω',20,324,20,'#9a2a20','left');
    });
  },
  reveal:'You moved the ammeter all round the loop, and it kept showing the same number! In a {{series}} circuit the current is the same at every point.\n\nThe two boxes are {{resistor|resistors}}. They make it harder for the current to flow. Add them up and you get the {{combined-resistance|combined resistance}}: R = R1 + R2.\n\nThe {{ammeter}} counts the current. A {{voltmeter}} across each resistor showed its share of the push. The bigger resistor took the bigger share, and the two shares added up to the whole push of the battery.',
  story:{title:'The Hungry Lamp',text:'Sami frowned at two lamps in a row on the workshop bench. “The first lamp is hungry,” he announced. “It eats the electricity. So the second lamp only gets leftovers.”\n\n“They look equally bright to me,” said Noor.\n\n“It is a theory,” said Sami, with great dignity.\n\nKhala Zara beamed. “A theory! Lovely. Now let us test it, like proper scientists.” She joined the lamps in {{series}}, one after the other in a single loop. She put an {{ammeter}} before the first lamp. It read 0.3 amps. She moved it between the lamps. 0.3 amps. She moved it after the second lamp. Still 0.3 amps.\n\n“The same everywhere!” gasped Sami. “The lamp ate nothing!”\n\n“Nothing,” said Khala Zara. “Whatever flows into a lamp flows out of it. The lamp uses energy, not current.”\n\nNoor held a {{voltmeter}} across each lamp: 1.5 volts, then 1.5 volts. “Together that is the 3 volts of the battery. The push is shared out between the {{resistor|resistors}}, like a plate of jalebi.”\n\nMr Gurgle pecked the bench in case of crumbs. Theory tested and busted: the lamps were not hungry, but the pigeon always was.'},
  inside:{title:'Sharing the push',text:'Imagine two narrow doors, one after the other, in a school corridor. The same number of children must pass through both doors every second. That is the current: the same at every point.\n\nNow the resistors. Their resistances add up: R = R1 + R2. If R1 is 2 ohms and R2 is 4 ohms, then R = 6 ohms. With a 3 volt battery, the current is I = V ÷ R = 3 ÷ 6 = 0.5 amps.\n\nThe {{voltage|p.d.}} across each resistor is V = I × R. So V1 = 0.5 × 2 = 1.0 volt and V2 = 0.5 × 4 = 2.0 volts. Notice two things. The same current flows through both, so the bigger resistor gets the bigger p.d. And 1.0 + 2.0 = 3.0 volts, the whole supply. In a series circuit, the p.d.s add up to the supply p.d.'},
  challenge:{text:'Make the ammeter read exactly <b>0.45 A</b>. Choose the number of cells, then set the two resistors.',
    hint:'Current = push ÷ resistance. Try 3 cells (4.5 V). What total resistance gives 0.45 A? Then split it between R1 and R2.',
    check:function(api){var s=api.state;return s.cells===3&&Math.abs(s.r1+s.r2-10)<.01;}},
  checks:[
    {q:'Two lamps are in series. An ammeter before the first lamp reads 0.4 A. What will it read after the second lamp?',opts:['0.4 A','0.2 A','0.8 A'],a:0,why:'In a series circuit the current is the same at every point.'},
    {q:'Resistors of 1 ohm and 2 ohms are joined in series. What is their combined resistance?',opts:['2 ohms','1 ohm','3 ohms'],a:2,why:'In series the resistances add: 1 + 2 = 3 ohms.'},
    {q:'Two resistors in series share a battery. Which one gets the bigger share of the volts?',opts:['The smaller resistor','The bigger resistor','They always share equally'],a:1,why:'The same current flows through both, so the bigger resistance gets the bigger p.d.'}
  ],
  home:'Ask a grown-up to help with two torch bulbs, one cell and some wire. Join the bulbs one after the other in a single loop. Are they dimmer than one bulb alone? Now take one bulb out of its holder. What happens to the other?',
  dinner:'At home, when one lamp bulb stops working, do the other lamps go out too? What does that tell us about how they are joined?'});

PL.disc({id:'parallel-paths',room:'4.3',icon:'🔀',title:'Two Paths',minutes:11,
  words:['parallel','branch','junction','lighting-circuit'],
  cover:['4.3.2'],
  spark:'Here are two lamps, each on its own path. Switch one lamp off. What happens to the other one? Look at the three meters. How do their numbers fit together?',
  sim:function(api){
    var st=api.state;st.cells=2;st.r1=6;st.r2=12;st.on1=true;st.on2=true;
    st.V=3;st.I1=.5;st.I2=.25;st.I=.75;st.Rc=4;st.p0=0;st.p1=0;st.p2=0;
    var MAIN=[[100,128],[100,60],[250,60]],TOP2=[[250,60],[400,60],[400,230],[250,230]],B1=[[250,60],[250,230]],OUT=[[250,230],[100,230],[100,172]];
    function calc(){
      st.V=1.5*st.cells;st.I1=st.on1?st.V/st.r1:0;st.I2=st.on2?st.V/st.r2:0;st.I=st.I1+st.I2;
      if(st.on1&&st.on2)st.Rc=st.r1*st.r2/(st.r1+st.r2);else if(st.on1)st.Rc=st.r1;else if(st.on2)st.Rc=st.r2;else st.Rc=0;
      st.b1=st.on1?clamp(st.V*st.V/st.r1/2,0,1):0;st.b2=st.on2?clamp(st.V*st.V/st.r2/2,0,1):0;}
    api.slider('🔋 Cells in a row',1,3,2,1,function(v){st.cells=v;},function(v){return v+' = '+fmt1(1.5*v)+' V';});
    api.slider('💡 Lamp 1 resistance',2,20,6,1,function(v){st.r1=v;},function(v){return v+' Ω';});
    api.slider('💡 Lamp 2 resistance',2,20,12,1,function(v){st.r2=v;},function(v){return v+' Ω';});
    var b1=api.button('💡 Lamp 1: ON',function(){st.on1=!st.on1;b1.innerHTML='💡 Lamp 1: '+(st.on1?'ON':'OFF');});
    var b2=api.button('💡 Lamp 2: ON',function(){st.on2=!st.on2;b2.innerHTML='💡 Lamp 2: '+(st.on2?'ON':'OFF');});
    api.slowBtn();
    api.onReset(function(){st.on1=true;st.on2=true;});
    function sp(c){return .1+.3*c;}
    api.onTick(function(dt){calc();
      if(st.I>0)st.p0=(st.p0+dt*sp(st.I))%1;if(st.I1>0)st.p1=(st.p1+dt*sp(st.I1))%1;if(st.I2>0)st.p2=(st.p2+dt*sp(st.I2))%1;
      api.caption('Main ammeter '+fmt2(st.I)+' A = '+fmt2(st.I1)+' A + '+fmt2(st.I2)+' A. Each lamp gets the full '+fmt1(st.V)+' V.');});
    function sw(x,on){dot(x,196,4,INK);dot(x,222,4,INK);line2(x,222,on?x:x+13,on?196:202,on?GREEN:RED,4);}
    api.onDraw(function(){
      skyBg();
      /* wires */
      [MAIN,TOP2,B1,OUT].forEach(function(p){trace(p,'#e2a33c',5);});
      if(st.I>0)flow(MAIN,st.p0,6,RED);if(st.I2>0)flow(TOP2,st.p2,12,RED);if(st.I1>0)flow(B1,st.p1,7,RED);if(st.I>0)flow(OUT,st.p0,9,RED);
      /* battery */
      ctx.fillStyle='#fffdf6';ctx.fillRect(86,128,28,44);cellSym(100,150,st.cells,-Math.PI/2);txt('+',120,134,20,RED,'center');
      /* junction dots */
      dot(250,60,7,INK);dot(250,230,7,INK);
      /* branch 1 and 2 */
      [{x:250,on:st.on1,I:st.I1,b:st.b1},{x:400,on:st.on2,I:st.I2,b:st.b2}].forEach(function(br){
        ctx.fillStyle='#fffdf6';ctx.fillRect(br.x-22,86,44,38);ctx.fillRect(br.x-22,148,44,84);
        meterC(br.x,105,'A','#2f7d32',17);bulb(br.x,170,br.b,17);sw(br.x,br.on);
        txt(fmt2(br.I)+' A',br.x+26,111,18,'#2f7d32','left');
        txt(br.on?fmt1(st.V)+' V':'off',br.x+26,176,18,'#7a5ca8','left');});
      ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.arc(170,60,20,0,7);ctx.fill();meterC(170,60,'A','#2f7d32',17);
      txt(fmt2(st.I)+' A',170,36,18,'#2f7d32','center');
      txt('junction',250,258,17,INK,'center');
      panel(8,264,504,72,'rgba(255,253,246,.95)');
      txt('Main '+fmt2(st.I)+' A = '+fmt2(st.I1)+' A + '+fmt2(st.I2)+' A',20,292,20,INK,'left');
      txt('Together the lamps resist only '+(st.Rc>0?fmt1(st.Rc)+' Ω':'nothing: no path'),20,320,18,'#9a2a20','left');
    });
  },
  reveal:'Each lamp has its own path. When you switched one lamp off, the other kept shining just as brightly.\n\nThis is a {{parallel}} circuit. Each path is a {{branch}}. The branches meet at a {{junction}}, where the current splits up and then joins together again. The current from the battery is bigger than the current in either branch, because it is the two currents added together.\n\nHouses use this idea for their {{lighting-circuit|lighting circuits}}: every lamp is on its own branch, so each one can be switched on its own.',
  story:{title:'Biscuit’s Birthday Lights',text:'Biscuit the cat was turning five (or possibly seven; nobody had checked), and Khala Zara was decorating the rooftop with twenty tiny lamps.\n\nShe had joined them one after another. Sami flicked the switch, and the whole roof glowed gold like a mango at sunset.\n\nThen Mr Gurgle landed on the string, pecked one bulb out of its holder, and looked innocent. Every single lamp went dark.\n\n“Series!” groaned Khala Zara. “One gap and the whole loop is broken. Now I must test twenty bulbs to find the missing one!”\n\nNoor frowned. “Why not give each lamp its own path? A {{parallel}} circuit. Every lamp gets a separate {{branch}}, joined at {{junction|junctions}} to the same two long wires.”\n\n“Brilliant, my pearl!” said Khala Zara. “That is how the lamps in a house are wired, too. A {{lighting-circuit|lighting circuit}} is parallel.” They rewired until the lassi arrived.\n\nWhen Mr Gurgle pecked a bulb out again, nineteen lamps kept glowing. One small gap appeared, like a missing tooth.\n\n“Each branch gets the full push,” said Noor. “So the rest do not even notice.”\n\nMr Gurgle looked at the gap and, for the first time ever, seemed a little guilty.'},
  inside:{title:'The river that splits',text:'Think of a river that splits into two channels and then joins up again. The flow before the split equals channel 1 plus channel 2. Currents work the same way: <b>I = I1 + I2</b>. At a junction, the current going in equals the current coming out. No charge is lost.\n\nEvery branch is joined to the same two points, so each branch has the same p.d. as the battery: here 3.0 V. Use I = V ÷ R. Branch 1: 3 ÷ 6 = 0.5 A. Branch 2: 3 ÷ 12 = 0.25 A. The battery supplies 0.75 A in total.\n\nThe battery gives more current than either branch, so the combined resistance is smaller: R = V ÷ I = 3 ÷ 0.75 = 4 Ω. For two resistors in parallel, R = (R1 × R2) ÷ (R1 + R2) = (6 × 12) ÷ 18 = 4 Ω. It is less than both 6 and 12, because another branch gives the current one more path.'},
  challenge:{text:'Switch <b>both lamps on</b> and make the main ammeter read <b>1.0 A</b>.',
    hint:'Add the branch currents (each is volts ÷ resistance). Try 2 cells (3 V). What resistance gives 0.5 A in each branch?',
    check:function(api){var s=api.state;return !!(s.on1&&s.on2&&Math.abs(s.I-1)<.03);}},
  checks:[
    {q:'In a parallel circuit, one lamp is unscrewed. What happens to the other lamp?',opts:['It goes out too','It stays lit','It gets much dimmer'],a:1,why:'Each lamp has its own branch, so the other branch still has a complete loop.'},
    {q:'Two branches carry 0.3 A and 0.2 A. How big is the current from the battery?',opts:['0.1 A','0.3 A','0.5 A'],a:2,why:'The currents in the branches add up: 0.3 + 0.2 = 0.5 A.'},
    {q:'Two 4 ohm resistors are joined in parallel. What is their combined resistance?',opts:['2 ohms','8 ohms','4 ohms'],a:0,why:'(4 × 4) ÷ (4 + 4) = 2 ohms, which is less than either resistor.'}
  ],
  home:'Ask a grown-up to help with two torch bulbs, a cell and wire. Give each bulb its own pair of wires to the cell. Take one bulb out. Does the other stay lit? Compare with joining the bulbs in a single loop.',
  dinner:'Why do you think the lamps in our house are joined in parallel and not in series?'});

PL.disc({id:'clever-parts',room:'4.3',icon:'🎛️',title:'Mystery Parts',minutes:11,
  words:['variable-resistor','ldr','thermistor','diode','led'],
  cover:['4.3.1'],
  spark:'This loop has a mystery part in it. Turn, shine or warm the part with the slider, and watch the lamp. Press <b>Next part</b> to try the others. Then flip the battery round. Which parts care which way round the battery is?',
  sim:function(api){
    var st=api.state;st.part=0;st.val=50;st.flip=false;st.I=0;st.Rp=0;st.b=0;st.phase=0;st.did={ldr:false,therm:false,diode:false};
    var NAMES=['Variable resistor','LDR (light sensor)','Thermistor (heat sensor)','Diode','LED'];
    var TIPS=['Turn the knob up: more resistance, less current.','More light on the LDR: less resistance, more current.','Hotter thermistor: less resistance, more current.','A diode lets current through one way only. Flip the battery!','An LED glows only when current goes the right way.'];
    var LOOP=[[80,70],[440,70],[440,230],[80,230],[80,70]];
    function calc(){
      var V=3,v=st.val,I=0,Rp=0;
      if(st.part===0){Rp=2*v;I=V/(20+Rp);}
      else if(st.part===1){Rp=200/(1+v/6);I=V/(20+Rp);}
      else if(st.part===2){Rp=200*Math.exp(-.035*v);I=V/(20+Rp);}
      else if(st.part===3){I=st.flip?0:(V-.7)/20;}
      else{I=st.flip?0:(V-2)/100;}
      st.I=I;st.Rp=Rp;st.b=st.part===4?clamp(I/.01,0,1):clamp(I/.12,0,1);
      if(st.part===1&&st.b>=.7)st.did.ldr=true;
      if(st.part===2&&st.b>=.7)st.did.therm=true;
      if(st.part===3&&st.flip&&I===0)st.did.diode=true;
    }
    function psym(k,cx,cy){
      ctx.save();ctx.translate(cx,cy);ctx.lineCap='round';ctx.lineJoin='round';
      ctx.fillStyle='#fffdf6';rr2(-44,-36,88,72,10);ctx.fill();
      if(k<3){line2(-44,0,-22,0,INK,3);line2(22,0,44,0,INK,3);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(-22,-10,44,20);
        if(k===0)arrow(-18,22,20,-24,INK,3);
        if(k===1){arrow(-38,-28,-22,-14,GOLD,2.5);arrow(-26,-33,-10,-17,GOLD,2.5);}
        if(k===2){line2(-22,19,-8,19,INK,3);line2(-8,19,8,-19,INK,3);}
      }else{
        line2(-44,0,-10,0,INK,3);line2(10,0,44,0,INK,3);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-10,-15);ctx.lineTo(-10,15);ctx.lineTo(10,0);ctx.closePath();ctx.stroke();line2(10,-15,10,15,INK,3);
        if(k===4){arrow(4,-20,18,-33,GOLD,2.5);arrow(14,-14,28,-27,GOLD,2.5);}
      }
      ctx.restore();}
    var pb=api.button('➡️ Next part',function(){st.part=(st.part+1)%5;});
    api.button('🔄 Flip the battery',function(){st.flip=!st.flip;});
    api.slider('🎛️ Turn it / shine / warm',0,100,50,1,function(v){st.val=v;},function(v){return st.part===2?v+' °C':v+' %';});
    api.slowBtn();
    api.onReset(function(){st.flip=false;});
    api.onTick(function(dt){calc();st.phase=(st.phase+(st.flip?-1:1)*dt*(.15+st.I*4))%1;
      api.caption(TIPS[st.part]);});
    api.onDraw(function(){
      skyBg();
      txt(NAMES[st.part],260,30,22,'#245f9a','center');
      var ok=st.I>0;
      trace(LOOP,ok?'#e2a33c':'#9aa6b2',5);if(ok)flow(LOOP,st.phase,24,RED);
      /* battery */
      ctx.fillStyle='#fffdf6';ctx.fillRect(66,128,28,44);cellSym(80,150,2,st.flip?Math.PI/2:-Math.PI/2);
      txt('+',58,st.flip?188:130,20,RED,'center');
      /* the mystery part */
      if(st.part===4&&st.b>.03){var g=ctx.createRadialGradient(260,70,2,260,70,60);g.addColorStop(0,'rgba(255,90,90,'+(.2+.6*st.b)+')');g.addColorStop(1,'rgba(255,90,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(260,70,60,0,7);ctx.fill();}
      psym(st.part,260,70);
      /* the load: a lamp, or a protecting resistor for the LED */
      ctx.fillStyle='#fffdf6';ctx.fillRect(418,128,44,44);
      if(st.part===4){resSym(440,150,Math.PI/2);txt('100 Ω',440,196,18,INK,'center');}
      else{bulb(440,150,st.b,18);txt('lamp',440,196,18,INK,'center');}
      /* helpers */
      ctx.font='28px serif';ctx.fillStyle=INK;
      if(st.part===1){ctx.globalAlpha=.25+.75*st.val/100;ctx.fillText('☀️',320,48);ctx.globalAlpha=1;}
      if(st.part===2){ctx.globalAlpha=.3+.7*st.val/100;ctx.fillText('🔥',320,48);ctx.globalAlpha=1;}
      panel(8,262,504,74,'rgba(255,253,246,.95)');
      txt('current: '+fmt2(st.I)+' A',20,292,22,INK,'left');
      var r=st.part<3?'resistance of part: '+Math.round(st.Rp)+' Ω':(st.flip?'gate: closed ✖':'gate: open ✔');
      txt(r,20,322,20,'#9a2a20','left');
    });
  },
  reveal:'Each mystery part changed the flow in its own way.\n\nThe knob part is a {{variable-resistor|variable resistor}}: you change its resistance with your hand. The {{ldr|LDR}} is a light sensor: more light, less resistance. The {{thermistor}} is a heat sensor: hotter, less resistance.\n\nTwo parts care which way round the battery is. A {{diode}} lets current through one way only. An {{led|LED}} is a diode that glows when the current goes the right way. Flip the battery, and the one-way gate shuts!',
  story:{title:'The Monsoon Cloud and the Pigeon',text:'Khala Zara wanted a lamp that watched the sky and glowed by itself, so nobody had to climb the roof stairs in the dark.\n\n“I need a part that can tell light from dark,” she said, rummaging. “Aha! An {{ldr|LDR}}.” She joined it into the loop. In bright sun its resistance was small. In the dark it was big.\n\n“And a {{thermistor}} does the same trick with heat,” read Noor from the box. “Hotter means less resistance.”\n\nAt three o’clock a fat monsoon cloud rolled over the sun. The lamp faded slowly.\n\n“Backwards!” cried Sami. “It should come ON in the dark!”\n\n“A lamp in series with an LDR does the opposite,” admitted Khala Zara. “I shall think about it over chai.”\n\n“Meanwhile,” said Noor, “look at this.” She held up a tiny red {{led|LED}}. Sami joined it into the loop with a small protecting resistor. Nothing. He turned it round. It glowed.\n\n“It is a {{diode}},” said Khala Zara. “A one-way gate for current. It only works the right way round.”\n\nMr Gurgle saw the lamp fade, decided it was bedtime, and tucked his head under his wing. It was three o’clock in the afternoon.'},
  inside:{title:'Resistance on demand',text:'Remember I = V ÷ R. With the voltage fixed, a smaller resistance means a bigger current. Here are the clever parts.\n\n<b>Variable resistor:</b> a track with a sliding contact. A longer track in the loop means more resistance. It is used for volume knobs and dimmers.\n\n<b>LDR:</b> its resistance falls as the light gets brighter. <b>NTC thermistor:</b> its resistance falls as the temperature rises. The numbers in this sim are small to keep it friendly. Real parts have other numbers, but the pattern is the same.\n\n<b>Diode:</b> a small resistance one way (forward) and a very large one the other way (reverse). A silicon diode needs about 0.7 V before it conducts. An LED is a diode that gives out light. It needs a resistor in series, or too much current would burn it out.'},
  challenge:{text:'Light the lamp <b>brightly</b> with the LDR, then with the thermistor. Then put the diode in and block the current by flipping the battery.',
    hint:'LDR: slide to lots of light. Thermistor: slide to hot. Diode: press Flip the battery.',
    check:function(api){var d=api.state.did;return !!(d.ldr&&d.therm&&d.diode);}},
  checks:[
    {q:'You shine a bright torch on an LDR in a loop. What happens to the current?',opts:['It gets smaller','It gets bigger','It stops'],a:1,why:'More light means less resistance, so more current flows.'},
    {q:'A thermistor gets hotter. What happens to its resistance?',opts:['It goes up','It stays the same','It goes down'],a:2,why:'An NTC thermistor has less resistance when it is hot.'},
    {q:'A diode is joined the wrong way round. What does the current do?',opts:['It almost stops','It doubles','It reverses'],a:0,why:'A diode has a very high resistance in the reverse direction.'}
  ],
  home:'Walk round the house with a grown-up and look for things that sense light or heat, such as a night light, a street light or a fire alarm. Which sensor part do you think each one uses? Do not open anything that plugs into a wall.',
  dinner:'Why must an LED go in the right way round, when an ordinary lamp does not mind?'});

PL.disc({id:'divide-the-voltage',room:'4.3',icon:'🍰',title:'Slicing the Push',minutes:11,
  words:['potential-divider','sliding-contact','output-voltage'],
  cover:['4.3.3'],
  spark:'A 6 volt battery pushes through two resistors in a row. A meter sits across each one. Slide the sliders and watch the 6 volts get sliced into two pieces. Can you slice off exactly one quarter?',
  sim:function(api){
    var st=api.state;st.mode=0;st.r1=40;st.r2=40;st.s=50;st.V=6;st.V1=3;st.V2=3;st.Y=170;
    function calc(){
      var a=st.mode?100-st.s:st.r1,b=st.mode?st.s:st.r2;
      st.a=a;st.b=b;st.V1=st.V*a/(a+b);st.V2=st.V*b/(a+b);
      st.Y=st.mode?70+215*(a/100):170;}
    api.slider('🔴 Resistor 1',10,100,40,5,function(v){st.r1=v;},function(v){return v+' Ω';});
    api.slider('🔵 Resistor 2',10,100,40,5,function(v){st.r2=v;},function(v){return v+' Ω';});
    api.slider('👆 Sliding contact',0,100,50,1,function(v){st.s=v;},function(v){return v+' % of the way up';});
    var mb=api.button('🔁 Use the sliding contact',function(){st.mode=st.mode?0:1;mb.innerHTML=st.mode?'🔁 Use two resistors':'🔁 Use the sliding contact';});
    api.onReset(function(){st.mode=0;});
    api.onTick(function(dt){calc();
      api.caption('Output voltage V2 = '+fmt2(st.V2)+' V. The 6 volts are shared in the same ratio as the resistances.');});
    function pl(p,c){trace(p,c,3);}
    api.onDraw(function(){
      skyBg();
      var Y=st.Y,M='#7a5ca8';
      /* wires */
      trace([[70,285],[70,60],[220,60],[220,285],[70,285]],'#e2a33c',5);
      /* battery on the left, + at the top */
      ctx.fillStyle='#fffdf6';ctx.fillRect(56,130,28,60);cellSym(70,160,4,-Math.PI/2);txt('+',92,128,20,RED,'center');
      /* the resistors */
      if(!st.mode){
        ctx.fillStyle='#fffdf6';ctx.fillRect(206,98,28,46);ctx.fillRect(206,208,28,46);
        ctx.strokeStyle=INK;ctx.lineWidth=3;
        ctx.fillStyle='rgba(226,87,76,.3)';ctx.fillRect(208,100,24,42);ctx.strokeRect(208,100,24,42);
        ctx.fillStyle='rgba(63,135,201,.3)';ctx.fillRect(208,210,24,42);ctx.strokeRect(208,210,24,42);
        txt(st.r1+'Ω',196,126,18,'#9a2a20','right');txt(st.r2+'Ω',196,236,18,'#245f9a','right');
      }else{
        ctx.fillStyle='#fffdf6';ctx.fillRect(206,66,28,224);
        var g=ctx.createLinearGradient(0,70,0,285);g.addColorStop(0,'rgba(226,87,76,.35)');g.addColorStop(1,'rgba(63,135,201,.35)');
        ctx.fillStyle=g;ctx.fillRect(208,70,24,215);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(208,70,24,215);
        arrow(284,Y,236,Y,GREEN,4);txt('contact',150,Y+6,17,'#2f7d32','center');
      }
      dot(220,Y,5,INK);
      /* voltmeters */
      pl([[220,70],[290,70],[290,101]],M);pl([[290,135],[290,Y],[220,Y]],M);
      pl([[220,Y],[290,Y],[290,221]],M);pl([[290,255],[290,285],[220,285]],M);
      meterC(290,118,'V',M,17);meterC(290,238,'V',M,17);
      txt('V1 = '+fmt2(st.V1)+' V',318,124,22,'#9a2a20','left');
      txt('V2 = '+fmt2(st.V2)+' V',318,244,22,'#245f9a','left');
      txt('supply 6.0 V',318,70,20,INK,'left');
      /* the sliced bar */
      var h1=225*st.V1/6,h2=225*st.V2/6;
      ctx.fillStyle='rgba(226,87,76,.55)';ctx.fillRect(470,60,34,h1);
      ctx.fillStyle='rgba(63,135,201,.55)';ctx.fillRect(470,60+h1,34,h2);
      ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(470,60,34,225);
      txt('R1 ÷ R2 = '+(st.b>0?fmt2(st.a/st.b):'huge')+'     V1 ÷ V2 = '+(st.V2>0?fmt2(st.V1/st.V2):'huge'),260,322,20,INK,'center');
    });
  },
  reveal:'The two resistors shared out the 6 volts of the battery. Resistors in a row like this are called a {{potential-divider|potential divider}}. The bigger resistor gets the bigger share, and the shares are in the same ratio as the resistances.\n\nThe voltage you take from the middle, across the lower resistor, is the {{output-voltage|output voltage}}. Swap the two resistors for one long track with a {{sliding-contact|sliding contact}}. Now you can pick any output voltage, from 0 volts up to the full 6 volts, just by sliding.',
  story:{title:'The Dimmer Dial',text:'Mr Gurgle could not sleep. The workshop lamp was far too bright, and he glared at it with one grumpy eye.\n\n“I shall make a dimmer,” declared Khala Zara. She stretched a long, thin resistor wire across a board and joined it to a six-volt {{battery}}. Then she bent a paperclip into a {{sliding-contact|sliding contact}} that could touch the wire at any point.\n\n“The lamp takes its push from between the bottom end and the paperclip,” she explained. “Slide the clip up, and it takes a bigger share. Slide it down, and a smaller share. It is a {{potential-divider|potential divider}}!”\n\nSami slid the clip up. The lamp blazed. He slid it down. The lamp dimmed to a soft glow.\n\nFor a test, Noor unhooked the lamp and held her {{voltmeter}} from the clip to the bottom end. “One quarter of the way up, and the {{output-voltage|output voltage}} is one and a half volts. That is a quarter of six.”\n\nMr Gurgle closed both eyes with a happy sigh.\n\nThen Biscuit batted the paperclip with one paw. It slid right to the bottom. Zero volts. Total darkness. Somebody yelped, a samosa fell off the table, and Mr Gurgle woke up again.'},
  inside:{title:'The sharing rule',text:'Two resistors in series carry the same current I. So V1 = I × R1 and V2 = I × R2. Divide one by the other and the current cancels: <b>R1 ÷ R2 = V1 ÷ V2</b>.\n\nExample: R1 = 60 Ω, R2 = 30 Ω, supply 6 V. The ratio is 2 to 1, so V1 gets 4 V and V2 gets 2 V. Check: 4 + 2 = 6 V.\n\nThe output voltage across R2 is <b>Vout = V × R2 ÷ (R1 + R2)</b> = 6 × 30 ÷ 90 = 2 V. This is right when nothing else is joined to the output. (A lamp or motor joined there would change the sums.)\n\nOn a track with a sliding contact, R2 is the part below the contact. Slide the contact up: R2 grows, so Vout grows. Radios use this idea for volume knobs.'},
  challenge:{text:'Make the output voltage, <b>V2</b>, exactly <b>1.5 V</b>. That is one quarter of the 6 V supply.',
    hint:'The shares match the resistances. For one quarter, R1 must be 3 times R2. Pick R2 first, then work out R1. Or use the sliding contact.',
    check:function(api){return Math.abs(api.state.V2-1.5)<.05;}},
  checks:[
    {q:'Two equal resistors share a 6 volt battery in series. What is the voltage across each one?',opts:['6 volts','3 volts','12 volts'],a:1,why:'Equal resistors take equal shares: 6 ÷ 2 = 3 volts each.'},
    {q:'R1 is 20 ohms and R2 is 40 ohms, in series. What is the ratio V1 ÷ V2?',opts:['2 ÷ 1','1 ÷ 1','1 ÷ 2'],a:2,why:'The p.d.s are in the same ratio as the resistances: 20 ÷ 40 = 1 ÷ 2.'},
    {q:'You slide the contact up so that R2 gets bigger. What happens to the output voltage?',opts:['It gets bigger','It gets smaller','It stays the same'],a:0,why:'A bigger R2 takes a bigger share of the supply voltage.'}
  ],
  home:'Ask a grown-up to show you a volume knob or a lamp dimmer. Turn it slowly and watch or listen. Inside there is a sliding contact on a resistor. Do not open it.',
  dinner:'A volume knob lets us choose any loudness we like. How might a sliding contact on a resistor do that?'});

/* ================= DISCOVERIES: room 4.5 ================= */
PL.disc({id:'coil-magnet',room:'4.5',icon:'🏗️',title:'The Switch-On Magnet',minutes:10,
  words:['electromagnet','coil','solenoid'],
  cover:['4.5.3'],
  spark:'Wire wrapped round a nail, plus a battery, makes a crane for paperclips! Press the power button. How many clips can you lift? Try more turns of wire. Try more cells. Try pulling the nail out. Try the reverse button.',
  sim:function(api){
    var st=api.state;st.turns=6;st.cells=2;st.on=false;st.core=true;st.flip=false;st.I=1;st.S=0;st.clips=0;st.shown=0;
    function calc(){st.I=.5*st.cells;st.S=st.turns*st.I*(st.core?1:.2);st.clips=st.on?Math.min(8,Math.floor(st.S/3)):0;}
    api.slider('🌀 Turns of wire',1,20,6,1,function(v){st.turns=v;},function(v){return v+' turns';});
    api.slider('🔋 Cells',1,4,2,1,function(v){st.cells=v;},function(v){return v+' cells';});
    var pb=api.button('⚡ Power: OFF',function(){st.on=!st.on;pb.innerHTML='⚡ Power: '+(st.on?'ON':'OFF');},'go');
    var cb=api.button('🔩 Iron nail: IN',function(){st.core=!st.core;cb.innerHTML='🔩 Iron nail: '+(st.core?'IN':'OUT');});
    api.button('🔄 Reverse the battery',function(){st.flip=!st.flip;});
    api.onReset(function(){st.on=false;st.shown=0;});
    api.onTick(function(dt){calc();
      if(st.shown>st.clips)st.shown=st.clips;else st.shown=Math.min(st.clips,st.shown+dt*6);
      api.caption(st.on?(st.clips+' clip'+(st.clips===1?'':'s')+' lifted. The top of the coil is a '+(st.flip?'south':'north')+' pole.'):'The power is off, so there is no magnet.');});
    var CX=210;
    api.onDraw(function(){
      skyBg();grassGround(300);
      /* wires and battery on the left */
      var bh=st.cells*7+6;
      trace([[70,95-bh],[70,56],[CX-26,56]],'#e2a33c',4);trace([[70,95+bh],[70,134],[CX-26,134]],'#e2a33c',4);
      ctx.fillStyle='#fffdf6';ctx.fillRect(56,95-bh,28,bh*2);cellSym(70,95,st.cells,st.flip?Math.PI/2:-Math.PI/2);
      txt('+',92,st.flip?95+bh+8:95-bh-2,20,RED,'center');
      /* nail */
      var N=Math.min(st.turns,14);
      if(st.core){ctx.fillStyle='#8a93a1';rr2(CX-7,44,14,100,3);ctx.fill();ctx.beginPath();ctx.moveTo(CX-7,142);ctx.lineTo(CX+7,142);ctx.lineTo(CX,156);ctx.closePath();ctx.fill();}
      else{ctx.strokeStyle='#9aa6b2';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.strokeRect(CX-7,44,14,100);ctx.setLineDash([]);}
      /* loops: back arcs, then front arcs with arrows */
      var gap=78/Math.max(N,1);
      for(var i=0;i<N;i++){var y=60+i*gap+gap/2;ctx.strokeStyle='rgba(180,130,40,.45)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(CX,y,26,7,0,Math.PI,Math.PI*2);ctx.stroke();}
      for(var j=0;j<N;j++){var y2=60+j*gap+gap/2;ctx.strokeStyle='#e2a33c';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(CX,y2,26,7,0,0,Math.PI);ctx.stroke();
        if(st.on&&j%2===0)head(CX,y2+7,st.flip?Math.PI:0,6,RED);}
      /* poles */
      var topN=!st.flip;
      if(st.on){
        circ(CX+48,56,15,topN?RED:BLUE);txt(topN?'N':'S',CX+48,63,20,'#fff','center');
        circ(CX+48,140,15,topN?BLUE:RED);txt(topN?'S':'N',CX+48,147,20,'#fff','center');
        var a=clamp(st.S/30,.12,1);
        for(var k=0;k<3;k++){var w=60+k*28;[1,-1].forEach(function(sd){
          ctx.strokeStyle='rgba(63,135,201,'+(a*(1-k*.2))+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(CX+sd*10,40);
          ctx.bezierCurveTo(CX+sd*w*1.5,34,CX+sd*w*1.5,166,CX+sd*10,160);ctx.stroke();
          head(CX+sd*(w*1.13+4),100,topN?Math.PI/2:-Math.PI/2,6,'rgba(63,135,201,'+(a*(1-k*.2))+')');});}
      }
      /* the clips */
      var L=Math.round(st.shown);ctx.font='24px serif';ctx.fillStyle=INK;
      for(var c=0;c<L;c++)ctx.fillText('📎',CX-10+(c%2?3:-3),176+c*15);
      for(var p=0;p<8-L;p++)ctx.fillText('📎',CX-84+p*24,296-(p%2)*4);
      /* readouts */
      txt('current '+fmt1(st.I)+' A',340,44,20,INK,'left');
      txt('turns '+st.turns,340,72,20,INK,'left');
      txt('iron nail: '+(st.core?'yes':'no'),340,100,20,INK,'left');
      txt('strength',340,134,20,'#9a2a20','left');
      ctx.fillStyle='rgba(23,57,92,.15)';ctx.fillRect(340,142,150,16);ctx.fillStyle=st.on?RED:'#9aa6b2';ctx.fillRect(340,142,150*clamp(st.S/40,0,1),16);
      ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(340,142,150,16);
    });
  },
  reveal:'Electricity can make a magnet! When current flows round a {{coil}} of wire, the coil gets a magnetic field, just like a bar magnet.\n\nA long coil like this is a {{solenoid}}. With a {{soft-iron|soft iron}} nail inside, it becomes a strong {{electromagnet}}. It is only magnetic while the current flows. Switch off, and the clips fall!\n\nMore turns of wire, more current, and an iron core all make it stronger. Reverse the battery, and the north and south ends swap places.',
  story:{title:'The Scrap-o-Lift',text:'A box of rusty bolts had tipped into the gap between two rooftop planks, and Khala Zara could not reach them with her fingers.\n\n“A magnet on a string?” suggested Sami.\n\n“And then how do I get the bolts off again?” said Khala Zara. “They would stick like jalebi to a plate. No, I need a magnet I can switch off.”\n\nShe wound thirty turns of wire round a big iron nail, making a {{coil}}. A long coil like that, she said, was called a {{solenoid}}. She joined it to a battery. “Iron nail, because {{soft-iron|soft iron}} forgets its magnetism the moment the current stops.”\n\nClick went the switch. The bolts leapt up and clung to the nail like metal grapes. This was her {{electromagnet}}.\n\n“Now watch.” She swung the nail over a bucket and flicked the switch off. Clatter! Every bolt fell in.\n\n“An ordinary magnet could never do that,” said Noor.\n\nThey added more turns, then another cell. The nail now held a whole rattling bunch of bolts. Mr Gurgle watched them dangle in the air and decided that science was rude.'},
  inside:{title:'Making the field stronger',text:'A current in a wire makes a magnetic field. A coil adds together the fields of all its turns, so the field is strong inside it. Outside, the field looks just like the field of a bar magnet, with a north end and a south end.\n\nTo find the north end, use the {{right-hand-grip|right-hand grip rule}}. Curl the fingers of your right hand the way the current goes round the coil. Your thumb points to the north end. Swap the battery, and north and south swap places.\n\nThree things make an electromagnet stronger: <b>more turns</b>, <b>a bigger current</b> and <b>a soft-iron core</b>. The iron becomes a magnet itself and boosts the field. Steel would stay magnetised afterwards, so we use soft iron, which lets go when the current stops.'},
  challenge:{text:'Lift <b>6 or more clips</b> at once, with the power on.',
    hint:'Keep the iron nail IN. Then add turns of wire and cells until the strength bar is nearly half full.',
    check:function(api){var s=api.state;return !!(s.on&&s.clips>=6);}},
  checks:[
    {q:'You switch off the electromagnet. What happens to the clips it was holding?',opts:['They stay stuck','They fall','They fly up'],a:1,why:'An electromagnet is only magnetic while current flows.'},
    {q:'Which change makes an electromagnet stronger?',opts:['Fewer turns of wire','Taking out the iron core','More turns of wire'],a:2,why:'More turns add up more magnetic field.'},
    {q:'You swap the battery round. What happens to the electromagnet?',opts:['Its north and south ends swap','It stops working','It gets weaker'],a:0,why:'Reversing the current reverses the field, so the poles swap.'}
  ],
  home:'Ask a grown-up to help. Wind about 30 turns of thin insulated wire round a big iron nail. Touch the two wire ends to a torch cell for a few seconds only, because the wire can warm up. Can it pick up paperclips? Never use a wall socket.',
  dinner:'Where might a giant electromagnet be useful, for example in a scrapyard? Why is it better there than an ordinary magnet?'});

PL.disc({id:'wire-whirl',room:'4.5',icon:'🧭',title:'Round and Round the Wire',minutes:10,
  words:['magnetic-effect','right-hand-grip','concentric'],
  cover:['4.5.3'],
  spark:'A straight wire goes through the middle of a card. Drag the little compass around it. Which way does the needle point? Does it change near the wire, or far away? Try a bigger current. Try reversing it.',
  sim:function(api){
    var st=api.state;st.I=4;st.s=1;st.cx=330;st.cy=120;st.drag=false;st.ang=-Math.PI/2;st.b=0;st.r=100;st.marks=[];
    var WX=230,WY=170;
    function field(x,y){
      var dx=x-WX,dy=y-WY,d=Math.hypot(dx,dy),ux=1,uy=0;
      if(d>0.001){ux=dx/d;uy=dy/d;}
      var r=Math.max(26,d),b=40*st.I/r,tx=st.s*uy,ty=-st.s*ux;
      var vx=b*tx,vy=-1+b*ty;
      return {b:b,r:r,ang:Math.atan2(vy,vx)};}
    function dang(a,b){var d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d;}
    api.slider('⚡ Current in the wire',0,10,4,1,function(v){st.I=v;},function(v){return v+' A';});
    api.button('🔄 Reverse the current',function(){st.s=-st.s;});
    api.button('📍 Leave a compass here',function(){st.marks.push({x:st.cx,y:st.cy});if(st.marks.length>30)st.marks.shift();});
    api.button('🧹 Clear',function(){st.marks=[];});
    api.onReset(function(){st.marks=[];});
    function place(x,y){st.cx=clamp(x,24,496);st.cy=clamp(y,24,316);var d=Math.hypot(st.cx-WX,st.cy-WY);if(d<30){var k=30/(d||1);st.cx=WX+(st.cx-WX)*k;st.cy=WY+(st.cy-WY)*k;if(d===0){st.cx=WX+30;st.cy=WY;}}}
    api.onPointer({down:function(x,y){st.drag=true;place(x,y);},move:function(x,y){if(st.drag)place(x,y);},up:function(){st.drag=false;}});
    api.onTick(function(dt){
      var f=field(st.cx,st.cy);st.b=f.b;st.r=f.r;
      st.ang+=dang(f.ang,st.ang)*clamp(dt*12,0,1);
      api.caption(st.I>0?(st.s>0?'The current comes out of the card (the dot). The needle follows a circle round the wire: anticlockwise.':'The current goes into the card (the cross). The needle follows a circle round the wire: clockwise.'):'No current, so the needle just points to the north.');});
    function needle(x,y,ang,len,wid){
      ctx.save();ctx.translate(x,y);ctx.rotate(ang+Math.PI/2);
      ctx.fillStyle=RED;ctx.beginPath();ctx.moveTo(0,-len);ctx.lineTo(wid,0);ctx.lineTo(-wid,0);ctx.closePath();ctx.fill();
      ctx.fillStyle='#8a93a1';ctx.beginPath();ctx.moveTo(0,len);ctx.lineTo(wid,0);ctx.lineTo(-wid,0);ctx.closePath();ctx.fill();ctx.restore();}
    api.onDraw(function(){
      ctx.fillStyle='#e9d9b0';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#f6ecc9';ctx.fillRect(8,8,504,324);
      /* field circles with arrows */
      [30,55,85,120,160,210].forEach(function(r){
        var a=clamp(st.I*40/r/5,0,.9);if(a<.04)return;
        ctx.strokeStyle='rgba(63,135,201,'+a+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(WX,WY,r,0,7);ctx.stroke();
        for(var k=0;k<4;k++){var th=k*Math.PI/2+.4;head(WX+Math.cos(th)*r,WY+Math.sin(th)*r,th-st.s*Math.PI/2,7,'rgba(63,135,201,'+Math.min(1,a+.15)+')');}
      });
      /* the wire (end-on) */
      circ(WX,WY,13,'#d9893a',INK,3);
      if(st.s>0)dot(WX,WY,4,INK);else{line2(WX-6,WY-6,WX+6,WY+6,INK,3);line2(WX-6,WY+6,WX+6,WY-6,INK,3);}
      /* compasses left on the card */
      st.marks.forEach(function(m){var f=field(m.x,m.y);circ(m.x,m.y,14,'#fff',INK,2);needle(m.x,m.y,f.ang,11,4);});
      /* the live compass */
      circ(st.cx,st.cy,24,'#fff',INK,3);needle(st.cx,st.cy,st.ang,19,6);dot(st.cx,st.cy,3,INK);
      panel(10,10,236,86,'rgba(255,253,246,.95)');
      txt('current: '+st.I+' A '+(st.s>0?'(out ⊙)':'(in ⊗)'),20,36,20,INK,'left');
      txt('distance: '+Math.round(st.r/10)+' cm',20,62,20,INK,'left');
      txt('strength here: '+fmt1(st.b),20,88,20,'#9a2a20','left');
      txt('👍 thumb = current, curled fingers = field',260,326,18,'#46647f','center');
    });
  },
  reveal:'The needle was pushed round in a circle! A wire with current in it is surrounded by a magnetic field, and its field lines are {{concentric}} circles with the wire at the centre.\n\nThis is the {{magnetic-effect|magnetic effect}} of a current. To find the direction, use the {{right-hand-grip|right-hand grip rule}}: point your right thumb along the current. Your curled fingers show which way the field goes round.\n\nThe field is stronger near the wire and weaker far away. A bigger current makes it stronger. Reverse the current, and the field goes round the other way.',
  story:{title:'The Compass That Danced',text:'Noor’s compass was acting very strangely. It had always pointed north, steady as a rock. But whenever Khala Zara switched on her battery-powered Wobble-o-Matic, the needle twitched and swung away.\n\n“It is a MYSTERY,” said Noor, who had read too many mystery stories.\n\n“It is not a mystery,” said Sami. “It is a clue.” He laid the compass on a sheet of card, and pushed one of the Wobble-o-Matic’s wires through a hole in the middle. He moved the compass here and there, and wrote down which way the needle pointed.\n\n“It points round the wire, like a ring!” he gasped. “Always going round in a circle.”\n\nKhala Zara beamed. “The field of a current makes {{concentric}} circles, my brave detective. Long ago, a scientist saw his own compass twitch in just the same way, and discovered the {{magnetic-effect|magnetic effect}} of a current.”\n\nSami held up his right hand. “Thumb along the current, and my fingers curl the way the needle points!”\n\n“The {{right-hand-grip|right-hand grip rule}},” said Khala Zara.\n\nMr Gurgle pecked the compass, in case it was a very small clock. It swung wildly, and he left the roof, offended.'},
  inside:{title:'Round and round',text:'The field round a straight wire is a set of circles. The field lines are close together near the wire and spread out farther away. So the field is strongest close to the wire, and it gets weaker as you move away.\n\nThe size of the field depends on the current. Double the current, and the field at every point gets about twice as strong. Reverse the current, and the direction of the field reverses too.\n\nTo plot the field with a compass, put it at one spot and mark which way the needle points. Then move it and repeat. Joining the marks shows the shape. Iron filings sprinkled on the card also line up in circles.\n\nIn this sim the needle also feels the Earth’s own magnetic field, which is weak. Close to the wire, the wire’s field is so much bigger that the needle follows the circle almost exactly.'},
  challenge:{text:'Make the needle point <b>to the right</b>, with a current of <b>3 A or more</b>.',
    hint:'Use the right-hand grip rule. On one side of the wire the field points right. Try the other side, or reverse the current.',
    check:function(api){var s=api.state;return !!(s.I>=3&&Math.abs(Math.atan2(Math.sin(s.ang),Math.cos(s.ang)))<.52&&s.r<160);}},
  checks:[
    {q:'What shape is the magnetic field round a straight wire that carries a current?',opts:['Straight lines going outwards','Circles round the wire','Squares'],a:1,why:'The field lines are concentric circles with the wire at the centre.'},
    {q:'You move the compass further from the wire. What happens to the field?',opts:['It gets weaker','It gets stronger','It stays the same'],a:0,why:'The field is strongest close to the wire and weaker further away.'},
    {q:'You reverse the current. What happens to the direction of the field?',opts:['It stays the same','It switches off','It reverses'],a:2,why:'Reversing the current reverses the field direction.'}
  ],
  home:'Ask a grown-up to help. Make a loop with a torch cell, a small bulb and a long wire. Lay a straight bit of the wire just above a compass, in line with the needle, then close the loop. Does the needle twitch? Turn the cell round. What changes?',
  dinner:'Why might a sailor worry about electric cables near the ship’s compass?'});

PL.disc({id:'click-and-buzz',room:'4.5',icon:'🔊',title:'Click and Buzz',minutes:10,
  words:['relay','armature','loudspeaker'],
  cover:['4.5.3'],
  spark:'A tiny switch on the left controls a big lamp on the right, and the two circuits are not even joined! Close the small switch and listen for the click. Then try the speaker side. What does the sound do to the cone?',
  sim:function(api){
    var st=api.state;st.mode=0;st.cells=2;st.closed=false;st.a=0;st.cycles=0;st.loud=.6;st.pitch=2;st.t=0;st.loudSeen=0;st.hist=[];
    st.Ic=0;st.pull=false;st.on2=false;st.prev=false;st.ph=0;st.ph2=0;
    function calc(){st.Ic=st.closed?1.5*st.cells/3:0;st.pull=st.Ic>=.9;}
    api.slider('🔋 Relay: cells in the small circuit',1,3,2,1,function(v){st.cells=v;},function(v){return v+' cells';});
    api.slider('🔊 Speaker: loudness',0,1,.6,.1,function(v){st.loud=v;},function(v){return Math.round(v*10)+' out of 10';});
    api.slider('🎵 Speaker: pitch',1,4,2,.5,function(v){st.pitch=v;},function(v){return v+' wiggles a second';});
    var mb=api.button('🔁 Show the loudspeaker',function(){st.mode=st.mode?0:1;mb.innerHTML=st.mode?'🔁 Show the relay':'🔁 Show the loudspeaker';});
    var sb=api.button('🔘 Small switch: OPEN',function(){st.closed=!st.closed;sb.innerHTML='🔘 Small switch: '+(st.closed?'CLOSED':'OPEN');},'go');
    api.slowBtn();
    api.onReset(function(){st.closed=false;st.a=0;});
    api.onTick(function(dt){
      calc();st.t+=dt;
      var target=(st.closed&&st.pull)?1:0;
      st.a+=clamp(target-st.a,-dt*9,dt*9);
      st.on2=st.a>.95;
      if(st.prev&&!st.on2)st.cycles++;
      if(st.on2!==st.prev&&typeof tone==='function'){try{tone(st.on2?240:160,.05,'square',.12);}catch(e){}}
      st.prev=st.on2;
      st.ph=(st.ph+dt*(.2+st.Ic*.4))%1;st.ph2=(st.ph2+dt*.9)%1;
      var i=st.loud*Math.sin(2*Math.PI*st.pitch*st.t);st.hist.push(i);if(st.hist.length>150)st.hist.shift();
      if(st.mode===1&&st.loud>st.loudSeen)st.loudSeen=st.loud;
      if(st.mode===0){
        if(!st.closed)api.caption('The small switch is open. No current, so no magnet and no click.');
        else if(!st.pull)api.caption('Too weak! The coil needs 2 cells to pull the armature.');
        else api.caption('Click! The electromagnet pulled the armature, and the big lamp is lit.');
      }else api.caption('The current keeps changing direction, so the coil and cone wiggle in and out. Here it is slowed down: a real cone wiggles hundreds of times a second.');
    });
    function relay(){
      txt('small circuit',75,28,18,'#245f9a','center');txt('big circuit',430,28,18,'#9a2a20','center');
      var bh=st.cells*7+6,ok=st.Ic>0,cu=ok?'#e2a33c':'#9aa6b2';
      var SM=[[40,205-bh],[40,140],[136,140],[136,200],[136,236],[40,236],[40,205+bh]];
      trace(SM,cu,4);if(ok)flow([[40,205-bh],[40,140],[136,140]],st.ph,6,RED);
      ctx.fillStyle='#fffdf6';ctx.fillRect(26,205-bh,28,bh*2);cellSym(40,205,st.cells,-Math.PI/2);txt('+',60,205-bh,20,RED,'center');
      /* small switch */
      ctx.fillStyle='#fffdf6';ctx.fillRect(74,128,48,24);dot(78,140,4,INK);dot(118,140,4,INK);line2(78,140,st.closed?118:110,st.closed?140:122,st.closed?GREEN:RED,4);
      /* core, coil */
      ctx.fillStyle='#8a93a1';rr2(160,118,20,100,3);ctx.fill();
      if(ok){var g=ctx.createRadialGradient(170,118,2,170,118,60);g.addColorStop(0,'rgba(63,135,201,'+clamp(st.Ic/1.5,.15,.8)+')');g.addColorStop(1,'rgba(63,135,201,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(170,118,60,0,7);ctx.fill();}
      for(var i=0;i<6;i++){ctx.strokeStyle='#e2a33c';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(170,144+i*10,34,5,0,0,7);ctx.stroke();}
      /* armature */
      var th=.1*st.a,L=180,Px=300,Py=100,Ex=Px-L*Math.cos(th),Ey=Py+L*Math.sin(th),Mx=Px-70*Math.cos(th),My=Py+70*Math.sin(th);
      ctx.fillStyle='#8a93a1';ctx.fillRect(Px-6,Py-4,12,78);
      ctx.strokeStyle='#5c6a78';ctx.lineWidth=9;ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(Px,Py);ctx.lineTo(Ex,Ey);ctx.stroke();ctx.lineCap='round';
      ctx.strokeStyle='#7a8ca0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(250,Py+4);for(var z=0;z<6;z++)ctx.lineTo(250+(z%2?-5:5),Py-6-z*5);ctx.stroke();
      txt('armature',200,84,17,INK,'center');
      /* link to the big switch */
      line2(Mx,My,392,106,'#7a8ca0',2,[5,5]);
      /* big circuit */
      var BL=[[350,110],[500,110],[500,250],[350,250],[350,110]],on=st.on2;
      trace(BL,on?'#e2a33c':'#9aa6b2',5);if(on)flow(BL,st.ph2,22,RED);
      ctx.fillStyle='#fffdf6';ctx.fillRect(336,148,28,68);cellSym(350,182,4,-Math.PI/2);txt('+',372,152,20,RED,'center');
      ctx.fillStyle='#fffdf6';ctx.fillRect(374,98,72,24);dot(380,110,4,INK);dot(440,110,4,INK);line2(380,110,on?440:432,on?110:92,on?GREEN:RED,4);
      ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.arc(500,180,28,0,7);ctx.fill();bulb(500,180,on?1:0,24);
      txt('small current: '+fmt1(st.Ic)+' A',20,298,20,INK,'left');
      txt('big current: '+(on?'2.0':'0.0')+' A',330,298,20,'#9a2a20','left');
      txt(on?'🔔 click!':'',260,326,20,'#9a6b1f','center');
    }
    function speaker(){
      var f=st.pitch,A=st.loud,s=Math.sin(2*Math.PI*f*st.t),d=18*A*s;
      /* sound waves */
      var lam=120/f;
      for(var n=0;n<8;n++){var r=((st.t*120+n*lam)%(8*lam));if(r>230||r<8)continue;
        ctx.strokeStyle='rgba(63,135,201,'+(.75*A*(1-r/230))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(250+d,170,r,-.9,.9);ctx.stroke();}
      /* magnet */
      rr2(36,112,96,116,10);ctx.fillStyle='#fffdf6';ctx.fill();
      ctx.fillStyle=RED;ctx.fillRect(40,116,44,108);ctx.fillStyle=BLUE;ctx.fillRect(84,116,44,108);
      txt('N',62,178,24,'#fff','center');txt('S',106,178,24,'#fff','center');txt('magnet',84,252,18,INK,'center');
      /* coil on a tube joined to the cone */
      var cx=132+d;
      ctx.fillStyle='#e8d3a8';ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+52,170);ctx.lineTo(cx+138,98);ctx.lineTo(cx+138,242);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='#fffdf6';ctx.fillRect(cx,146,44,48);
      for(var k=0;k<5;k++)line2(cx+6+k*8,148,cx+6+k*8,192,'#e2a33c',4);
      line2(cx+44,170,cx+52,170,INK,4);
      txt('coil',cx+22,138,18,INK,'center');txt('cone',cx+104,262,18,INK,'center');
      /* current arrow */
      if(Math.abs(s)*A>.05)arrow(cx+22-Math.sign(s)*16,118,cx+22+Math.sign(s)*16,118,'#e2574c',3);
      /* tiny scope of the current */
      panel(10,262,236,70,'rgba(255,253,246,.95)');line2(20,297,236,297,'#cfe0ee',1);
      ctx.strokeStyle='#e2574c';ctx.lineWidth=2.5;ctx.beginPath();
      st.hist.forEach(function(v,i){var x=20+i*216/150,y=297-v*28;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});ctx.stroke();
      txt('current',130,326,17,'#9a2a20','center');
      txt('loudness '+Math.round(A*10),270,296,20,INK,'left');txt('pitch '+f,270,324,20,INK,'left');
    }
    api.onDraw(function(){skyBg();if(st.mode===0)relay();else speaker();});
  },
  reveal:'A tiny switch turned on a big lamp! The small current went round the coil and made an {{electromagnet}}. The magnet pulled an iron lever, called the {{armature}}, and the lever closed a switch in a second circuit.\n\nThis is a {{relay}}: a switch worked by an electromagnet. A small, safe current can control a big current.\n\nA {{loudspeaker}} also uses the magnetic effect. A changing current goes round a coil that sits near a magnet. The coil is pushed in and out, and it shakes a paper cone. The cone pushes the air, and we hear sound.',
  story:{title:'The Truck That Only Clicked',text:'A painted truck stood outside the workshop, and its driver, Rafiq Uncle, turned the key again and again. Click. Click. Click. Nothing else happened. Even the {{loudspeaker}} of the truck’s radio stayed silent.\n\n“The key only carries a tiny current,” said Khala Zara, peering under the bonnet. “It could never turn the huge starter motor itself. It would melt!”\n\n“So how does the truck start?” asked Sami.\n\n“With a {{relay}}!” She pointed at a small box. “The key sends a small current round a coil in there. The coil becomes an {{electromagnet}} and pulls a little iron lever, the {{armature}}. The lever shuts a heavy switch, and the big current from the battery rushes to the starter.”\n\n“So the click was the armature moving!” said Noor.\n\n“Exactly. The relay is fine. But the battery is too weak to push a big current.”\n\nThey gave the battery a rest, then a push-start from six neighbours, a goat and a large, cheerful cousin. The engine roared, and everyone cheered.\n\nMr Gurgle, who had been dozing on the bonnet, left in a cloud of smoke and very ruffled feathers.'},
  inside:{title:'Click goes the relay',text:'A relay is a switch worked by an electromagnet. In the small circuit, current flows round the coil, and the soft-iron core becomes a magnet. It pulls the soft-iron armature, which pushes the contacts together and closes the big circuit. When the small current stops, a spring pulls the armature back and the contacts open.\n\nWhy use a relay? The small circuit can have thin wires and a tiny, safe switch. The big circuit can carry a large current in thick wires. Relays are used in cars, in alarms and in heating controls. An {{electric-bell|electric bell}} uses the same trick: the electromagnet pulls the armature, which hits the gong and breaks the circuit. It springs back, and the whole thing repeats.\n\nIn a loudspeaker, the current changes direction many times each second. The force on the coil changes direction too, as you will soon find out. So the coil and cone vibrate at the same frequency as the current, and the air carries a sound with that same frequency.'},
  challenge:{text:'Use the relay: close the small switch so the <b>big lamp lights</b>, then open it again. Then show the loudspeaker and set its loudness to <b>7 or more</b>.',
    hint:'The relay needs at least 2 cells in the small circuit. Use the Show the loudspeaker button, then slide Loudness up.',
    check:function(api){var s=api.state;return !!(s.cycles>=1&&s.loudSeen>=.69);}},
  checks:[
    {q:'In a relay, what does the small current do?',opts:['It heats the big lamp','It makes an electromagnet that pulls the armature','It charges the battery'],a:1,why:'The electromagnet pulls the iron armature, which closes the big circuit.'},
    {q:'Why is a relay useful in a car?',opts:['A small key switch can control a big starter current','It makes the engine quieter','It stores petrol'],a:0,why:'A relay lets a small, safe current switch a big current on.'},
    {q:'Why does a loudspeaker cone move in and out?',opts:['The air pushes it','It is magnetic, like a fridge door','The current in the coil keeps changing direction'],a:2,why:'The changing current makes a changing force on the coil, which shakes the cone.'}
  ],
  home:'Listen for a click when a grown-up starts a car, or when a heater or fridge switches on. That click may be a relay! Ask a grown-up to let you rest a fingertip very gently on the cone of a small speaker playing music. Can you feel it buzz? Never open a speaker or anything that plugs into a wall.',
  dinner:'What other machines might use a tiny, safe switch to control a huge current?'});

PL.disc({id:'push-on-a-wire',room:'4.5',icon:'🦘',title:'The Jumping Wire',minutes:11,
  words:['motor-effect','left-hand-rule','particle-beam'],
  cover:['4.5.4'],
  spark:'A wire sits between two magnets, with current flowing through it. Turn the current up. Which way does the wire jump? Flip the magnets. Reverse the current. Then try the beam mode and watch a stream of tiny charges.',
  sim:function(api){
    var st=api.state;st.mode=0;st.I=3;st.B=2;st.fs=1;st.cs=1;st.neg=true;st.y=0;st.t=0;st.up=0;st.sawUp=false;st.sawDown=false;st.path=[];st.len=0;st.bend='';
    api.slider('⚡ Current (or beam strength)',0,5,3,.5,function(v){st.I=v;},function(v){return v.toFixed(1)+' A';});
    api.slider('💪 Magnet strength',1,3,2,.5,function(v){st.B=v;},function(v){return v.toFixed(1)+' units';});
    var mb=api.button('🔁 Show the electron beam',function(){st.mode=st.mode?0:1;mb.innerHTML=st.mode?'🔁 Show the wire':'🔁 Show the electron beam';});
    api.button('🧲 Flip the magnets',function(){st.fs=-st.fs;});
    api.button('🔄 Reverse current / charge',function(){if(st.mode)st.neg=!st.neg;else st.cs=-st.cs;});
    api.slowBtn();
    api.onReset(function(){st.y=0;});
    function makePath(){
      /* beam enters from the left and flies through the field box at x 190..350 */
      var r=420/st.B,dir=(st.neg?-1:1)*(st.fs>0?1:-1),x=0,y=170,th=0,p=[[x,y]],L=0;
      for(var i=0;i<400;i++){x+=Math.cos(th)*3;y+=Math.sin(th)*3;if(x>190&&x<350)th+=dir*3/r;p.push([x,y]);L+=3;if(x>530||y<-20||y>360)break;}
      st.path=p;st.len=L;st.bend=dir>0?'DOWN':'UP';}
    api.onTick(function(dt){
      st.t+=dt;
      /* wire: force is up when current sign x field sign > 0 */
      st.up=st.cs*st.fs;
      var target=-st.up*clamp(14*st.I*st.B,0,70);st.y+=(target-st.y)*clamp(dt*6,0,1);
      if(st.y<-38)st.sawUp=true;if(st.y>38)st.sawDown=true;
      makePath();
      if(st.mode===0)api.caption(st.I>0?'The force on the wire points '+(st.up>0?'UP':'DOWN')+'. It gets bigger with more current or a stronger magnet.':'No current, so no force.');
      else api.caption('The electron beam bends '+st.bend+'. The force is always at right angles to the way the beam is moving.');});
    function wire(){
      /* magnet poles */
      var NL=st.fs>0;
      ctx.fillStyle=NL?RED:BLUE;ctx.fillRect(14,96,70,150);ctx.fillStyle=NL?BLUE:RED;ctx.fillRect(436,96,70,150);
      txt(NL?'N':'S',49,184,30,'#fff','center');txt(NL?'S':'N',471,184,30,'#fff','center');
      /* field arrows */
      [118,150,182,214,236].forEach(function(y){var a=.2+.25*st.B;arrow(NL?100:420,y,NL?420:100,y,'rgba(23,57,92,'+a+')',2);});
      txt('field',260,98,18,'#46647f','center');
      /* the wire */
      var wy=180+st.y;
      circ(260,wy,17,'#d9893a',INK,3);
      if(st.cs>0)dot(260,wy,5,INK);else{line2(254,wy-6,266,wy+6,INK,3);line2(254,wy+6,266,wy-6,INK,3);}
      txt(st.cs>0?'current comes out of the page':'current goes into the page',260,326,18,INK,'center');
      var len=st.I>0?12+st.I*st.B*9:0;
      if(len>0)arrow(260,wy,260,wy-st.up*len,RED,5);
      if(len>0)txt('force',st.up>0?310:310,wy-st.up*len*.6+6,20,'#9a2a20','left');
      txt(st.I>0?'force: '+(st.up>0?'UP':'DOWN'):'no force',260,40,24,'#9a2a20','center');
      txt('Left hand: first finger = field,',20,60,17,'#46647f','left');txt('second finger = current, thumb = force.',20,80,17,'#46647f','left');
    }
    function beam(){
      var bx=190,bw=160;
      ctx.fillStyle='rgba(120,140,180,.18)';ctx.fillRect(bx,40,bw,260);ctx.strokeStyle='#7a8ca0';ctx.lineWidth=2;ctx.strokeRect(bx,40,bw,260);
      for(var gx=0;gx<4;gx++)for(var gy=0;gy<6;gy++){var x=bx+22+gx*38,y=70+gy*42;
        if(st.fs>0)dot(x,y,3,INK);else{line2(x-5,y-5,x+5,y+5,INK,2);line2(x-5,y+5,x+5,y-5,INK,2);}}
      txt('field '+(st.fs>0?'⊙ out of page':'⊗ into page'),270,28,18,INK,'center');
      var p=st.path;ctx.strokeStyle='rgba(23,57,92,.25)';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();p.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();ctx.setLineDash([]);
      var n=Math.round(2+st.I*2),col=st.neg?BLUE:RED;
      if(st.len>0)for(var k=0;k<n;k++){var s=((st.t*170+k*st.len/n)%st.len),q=ppos(p,s);dot(q[0],q[1],6,col);}
      rr2(0,158,34,24,5);ctx.fillStyle='#8a93a1';ctx.fill();txt('source',2,204,17,INK,'left');
      txt(st.neg?'electrons (negative)':'positive ions',260,326,20,col,'center');
      txt('beam bends '+st.bend,430,60,20,'#9a2a20','center');
      txt(st.neg?'electrons go →, so current ←':'ions go →, so current →',260,306,17,'#46647f','center');
    }
    api.onDraw(function(){skyBg();if(st.mode===0)wire();else beam();});
  },
  reveal:'The wire got a push, with nobody touching it! A wire carrying current inside a magnetic field feels a force. Scientists call this the {{motor-effect|motor effect}}.\n\nFlip the magnets, and the push goes the other way. Reverse the current, and the push goes the other way. Do both, and the push goes back to where it started.\n\nA hand trick tells you the direction: the {{left-hand-rule|left-hand rule}}. The same idea bends a {{particle-beam|beam of tiny charged particles}} as it flies through a magnetic field.',
  story:{title:'The Skipping-Rope Wire',text:'Khala Zara hung a loose copper wire on two hooks, so that it dangled like a skipping rope between the arms of a big horseshoe magnet.\n\n“Watch the wire,” she said. “I am not touching it.” Sami joined the ends to a battery, with a little lamp in the loop to keep the current gentle. Whoomp! The wire swung out sideways, all by itself.\n\n“It jumped!” cried Noor. “Why?”\n\n“A wire with a current in it, inside a magnetic field, feels a push,” said Khala Zara. “It is called the {{motor-effect|motor effect}}. Now watch.” She swapped the wires on the battery. The wire swung the other way. She turned the magnet round. The wire swung back again.\n\n“How do we know which way it will go?” asked Sami.\n\n“Left hand! Hold your thumb, first finger and second finger at right angles, like the corner of a box. First finger is the field, second finger is the current, and your thumb shows the push. That is the {{left-hand-rule|left-hand rule}}.”\n\nNoor tried it twice, and got it right both times. Biscuit, who had been watching the swinging wire very closely, pounced at it, missed, and slid off the bench with great dignity.\n\n“A {{particle-beam|beam of electrons}} inside an old television bends the same way,” added Khala Zara. “A beam is just a current of moving charges.”'},
  inside:{title:'Three directions at right angles',text:'The force, the field and the current are at right angles to each other. Fleming’s left-hand rule gives the direction. <b>F</b>irst finger = <b>F</b>ield (north to south). Se<b>C</b>ond finger = <b>C</b>urrent (conventional current, from + to −). Thu<b>M</b>b = <b>M</b>otion (the force).\n\nThe force is bigger when the current is bigger or the magnetic field is stronger. If the wire runs along the field, there is no force at all.\n\nBeams of charged particles are currents too. Electrons are negative, so a beam of electrons moving right counts as a current pointing left. Use the left-hand rule with that direction. For a beam of positive ions moving right, the current points right, so the force is the opposite way. In both cases the beam bends in a curve, because the force is always at right angles to the motion.'},
  challenge:{text:'In the wire view, make the wire jump <b>UP</b> a good way, and then make it jump <b>DOWN</b> a good way.',
    hint:'Turn the current up first. Then press Flip the magnets (or Reverse current) and wait for the wire to swing the other way.',
    check:function(api){var s=api.state;return !!(s.sawUp&&s.sawDown);}},
  checks:[
    {q:'A wire jumps up in a magnetic field. You reverse the current. What does the wire do?',opts:['It jumps up again','It jumps down','It does nothing'],a:1,why:'Reversing the current reverses the force.'},
    {q:'You reverse BOTH the current and the magnetic field. Which way does the wire jump?',opts:['The opposite way','It does not jump','The same way as at first'],a:2,why:'Two reversals cancel out, so the force points the same way as before.'},
    {q:'How can you make the push on the wire bigger?',opts:['Use a bigger current or a stronger magnet','Use less current','Take the magnet away'],a:0,why:'The force grows with the current and with the strength of the field.'}
  ],
  home:'Ask a grown-up to show you a small toy motor. It spins because of the force on its wires in a magnetic field. Practise the left-hand rule with your hand: first finger from north to south, second finger along the current. Which way does your thumb point?',
  dinner:'If you could see the forces on all the wires inside a toy car’s motor, what would you expect them all to be doing?'});

PL.disc({id:'motor-maker',room:'4.5',icon:'🌀',title:'Build a Motor',minutes:11,
  words:['motor','commutator','brushes'],
  cover:['4.5.5'],
  spark:'A loop of wire sits between two magnets, with a battery pushing current round it. Slide the sliders. What makes the loop spin faster? Then swap the split ring for plain rings. What happens?',
  sim:function(api){
    var st=api.state;st.N=4;st.I=2;st.B=2;st.on=true;st.split=true;st.phi=.3;st.w=0;st.rps=0;st.nib=16;
    api.slider('🌀 Turns on the coil',1,10,4,1,function(v){st.N=v;},function(v){return v+' turns';});
    api.slider('🔋 Cells (current)',1,4,2,1,function(v){st.I=v;},function(v){return v+' A';});
    api.slider('🧲 Magnet strength',1,3,2,.5,function(v){st.B=v;},function(v){return v.toFixed(1)+' units';});
    var pb=api.button('⚡ Power: ON',function(){st.on=!st.on;pb.innerHTML='⚡ Power: '+(st.on?'ON':'OFF');},'go');
    var sb=api.button('🔁 Now: split ring',function(){st.split=!st.split;sb.innerHTML=st.split?'🔁 Now: split ring':'🔁 Now: plain rings';});
    api.slowBtn();
    api.onReset(function(){st.phi=.3;st.w=0;});
    api.onTick(function(dt){
      st.nib=st.N*st.I*st.B;
      var T=st.split?Math.abs(Math.cos(st.phi)):Math.cos(st.phi);
      var al=(st.on?.4*st.nib*T:0)-1.2*st.w;
      st.w+=al*dt;st.phi=(st.phi+st.w*dt)%(2*Math.PI);
      st.rps=Math.abs(st.w)/(2*Math.PI);
      if(!st.on)api.caption(st.rps>.05?'The power is off, so the coil is slowing down.':'Power off. Press the power button.');
      else if(!st.split&&st.rps<.2)api.caption('With plain rings the coil swings to upright, rocks, and stops. It needs a split ring!');
      else api.caption('The coil spins '+fmt1(st.rps)+' times each second.');
    });
    function ring(cx,cy,a0,a1,r,col,w){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.arc(cx,cy,r,a0,a1);ctx.stroke();}
    api.onDraw(function(){
      skyBg();
      var cx=150,cy=150,R=70,phi=st.phi,c=Math.cos(phi),s=Math.sin(phi);
      /* magnets and field */
      ctx.fillStyle=RED;ctx.fillRect(12,60,40,180);ctx.fillStyle=BLUE;ctx.fillRect(248,60,40,180);
      txt('N',32,160,28,'#fff','center');txt('S',268,160,28,'#fff','center');
      [90,120,150,180,210].forEach(function(y){arrow(60,y,240,y,'rgba(23,57,92,'+(.1+.1*st.B)+')',2);});
      /* coil, end-on */
      var ax=cx+R*c,ay=cy-R*s,bx=cx-R*c,by=cy+R*s;
      line2(bx,by,ax,ay,'#d9893a',3+st.N*.7);
      circ(cx,cy,5,INK);
      var aOut=st.split?(c>=0):true;  /* end A: current out of the page? */
      [[ax,ay,aOut],[bx,by,!aOut]].forEach(function(e){
        circ(e[0],e[1],11,'#fff',INK,3);
        if(e[2])dot(e[0],e[1],4,INK);else{line2(e[0]-5,e[1]-5,e[0]+5,e[1]+5,INK,3);line2(e[0]-5,e[1]+5,e[0]+5,e[1]-5,INK,3);}
        if(st.on){var len=clamp(8+st.nib*1.1,10,64),dirUp=e[2]?-1:1;arrow(e[0],e[1]+dirUp*14,e[0],e[1]+dirUp*(14+len),RED,4);}
      });
      txt(st.on?'forces turn the coil':'power off',cx,36,20,'#9a2a20','center');
      /* commutator view */
      panel(304,60,208,190,'rgba(255,253,246,.95)');
      var kx=408,ky=140;
      if(st.split){
        var aA=-phi;
        ring(kx,ky,aA-Math.PI/2+.14,aA+Math.PI/2-.14,34,'#e2a33c',13);
        ring(kx,ky,aA+Math.PI/2+.14,aA+Math.PI*1.5-.14,34,'#5fa84f',13);
        ctx.fillStyle='#5c6a78';ctx.fillRect(kx+43,ky-7,26,14);ctx.fillRect(kx-69,ky-7,26,14);
        txt('+',kx+56,ky-14,22,RED,'center');txt('−',kx-56,ky-14,22,INK,'center');
        txt('brush',kx+56,ky+34,17,INK,'center');txt('brush',kx-56,ky+34,17,INK,'center');
        txt('split-ring commutator',kx,230,17,INK,'center');
      }else{
        circ(kx-34,ky,24,'#e2a33c',INK,3);circ(kx+34,ky,24,'#5fa84f',INK,3);
        ctx.fillStyle='#5c6a78';ctx.fillRect(kx-40,ky-52,12,24);ctx.fillRect(kx+28,ky-52,12,24);
        txt('+',kx-34,ky-58,22,RED,'center');txt('−',kx+34,ky-58,22,INK,'center');
        txt('brush',kx-34,ky+48,17,INK,'center');txt('slip rings',kx+34,ky+48,17,INK,'center');
        txt('two plain rings',kx,230,17,INK,'center');
      }
      panel(10,262,500,72,'rgba(255,253,246,.95)');
      txt('turning effect: turns × current × field',20,288,19,INK,'left');
      txt(st.N+' × '+st.I+' × '+fmt1(st.B)+' = '+fmt1(st.nib)+'      spins: '+fmt1(st.rps)+' per second',20,320,20,'#9a2a20','left');
    });
  },
  reveal:'The loop spun! One side of the coil is pushed up, and the other side is pushed down, so the coil turns. This is a simple electric {{motor}}: it uses the push on a current in a magnetic field to make something spin.\n\nBut after half a turn the sides swap places, and the push would turn it back. A {{commutator}} swaps the current over every half turn, so the coil always keeps turning the same way. The {{brushes}} press against the commutator and carry the current in.\n\nThis motor runs on {{direct-current|direct current}} from a battery.',
  story:{title:'Why the Wobble-o-Matic Wobbled',text:'Khala Zara had invented a hand fan for load-shedding afternoons. She called it the Wobble-o-Matic, and she was about to find out why.\n\nShe built a {{motor}} from a loop of wire between two magnets, joined to a battery by two smooth metal rings. Sami pressed the switch. The loop swung up, swung back, rocked like a tiny boat, and stopped.\n\n“It wobbles,” said Noor. “That is a very honest name.”\n\n“Hmm,” said Khala Zara. “Each side of the loop is pushed one way, so it turns until it stands upright. Then the sides swap places, and the push turns it back again. It cannot keep going past upright.”\n\nShe cut a metal ring in half and put the two halves on the shaft with a tiny gap. “A split ring, my pearl. This is a {{commutator}}. As the coil passes upright, the halves swap which {{brushes|brush}} they touch, so the current swaps over. Now the push always turns the coil the same way.”\n\nThe loop whirred into a blur. Sami wound on more turns, then added a cell. The fan blew a breeze across the chai, which flew off the table.\n\n“We should rename it the Whirl-o-Matic,” said Noor.'},
  inside:{title:'Why does a coil turn?',text:'Look at the coil end-on. Current goes in on one side and comes out on the other. By the left-hand rule, the two sides are pushed in opposite directions, one up and one down. Two opposite forces on opposite sides make a turning effect. When the coil lies flat, in line with the field, the turning effect is biggest. When it stands upright, across the field, it is zero, because the two forces now point along the line of the coil and do not turn it.\n\nTo keep turning, the current must flip every half turn. The split-ring commutator does this. Each half of the ring is joined to one end of the coil. The brushes stay still and touch each half in turn.\n\nThe turning effect is bigger with <b>more turns</b> of wire, <b>a bigger current</b> and <b>a stronger magnetic field</b>.'},
  challenge:{text:'Make the motor spin <b>faster than 2 turns each second</b>, with the split ring fitted and the power on.',
    hint:'Turn everything up: lots of turns of wire, lots of cells and strong magnets. Then wait a moment for it to speed up.',
    check:function(api){var s=api.state;return !!(s.on&&s.split&&s.rps>=2);}},
  checks:[
    {q:'Which change makes a motor coil turn faster?',opts:['Fewer turns of wire','A weaker magnet','A bigger current'],a:2,why:'A bigger current, more turns or a stronger magnet all give a bigger turning effect.'},
    {q:'What does the split-ring commutator do?',opts:['It makes the magnets stronger','It swaps the current every half turn, so the coil keeps turning one way','It stores electricity'],a:1,why:'Reversing the current every half turn keeps the turning effect in the same direction.'},
    {q:'The gap in the split ring passes the brushes. What happens to the current in the coil?',opts:['It reverses','It doubles','It stops for ever'],a:0,why:'Each half of the ring swaps to the other brush, so the current in the coil reverses.'}
  ],
  home:'Ask a grown-up to help you look inside an old battery toy with a small motor. Can you find the coil, the magnets and the little brushes? Draw what you see. Never open anything that plugs into a wall.',
  dinner:'Which machines at home have a motor? Which of them keep spinning the same way round, and which can run backwards?'});

PL.disc({id:'magnet-and-coil',room:'4.5',icon:'🧲',title:'Electricity from Nothing',minutes:11,
  words:['induction','galvanometer','right-hand-rule'],
  cover:['4.5.1'],
  spark:'A magnet sits near a coil of wire joined to a very sensitive meter. There is no battery! Drag the magnet in and out of the coil. Does the meter move? What if the magnet stops? What if you move it faster?',
  sim:function(api){
    var st=api.state;st.N=8;st.B=1;st.pol=1;st.mx=200;st.tx=200;st.vs=0;st.R=0;st.needle=0;st.auto=false;st.sp=2.5;st.t=0;st.drag=false;st.maxR=0;st.minR=0;st.touched=false;st.D=0;
    var XC=360,YC=190,W=55;
    api.slider('🌀 Turns on the coil',2,20,8,1,function(v){st.N=v;},function(v){return v+' turns';});
    api.slider('🧲 Magnet strength',1,3,1,.5,function(v){st.B=v;},function(v){return v.toFixed(1)+' units';});
    api.slider('🔁 Auto-wiggle speed',1,4,2.5,.5,function(v){st.sp=v;},function(v){return v.toFixed(1)+' (when auto is on)';});
    var ab=api.button('🔁 Auto-wiggle: OFF',function(){st.auto=!st.auto;ab.innerHTML='🔁 Auto-wiggle: '+(st.auto?'ON':'OFF');},'go');
    api.button('🔄 Flip the magnet round',function(){st.pol=-st.pol;});
    api.onReset(function(){st.mx=200;st.tx=200;st.vs=0;});
    api.onPointer({
      down:function(x,y){st.drag=true;st.touched=true;st.auto=false;st.tx=clamp(x,150,490);},
      move:function(x,y){if(st.drag)st.tx=clamp(x,150,490);},
      up:function(){st.drag=false;}});
    api.onTick(function(dt){
      if(st.auto){st.t+=dt;st.tx=XC+120*Math.sin(st.t*st.sp);}
      var old=st.mx;st.mx=clamp(st.mx+clamp(st.tx-st.mx,-800*dt,800*dt),150,490);
      var v=(st.mx-old)/dt;st.vs+=(v-st.vs)*clamp(dt*20,0,1);
      var d=st.mx-XC,f=Math.exp(-(d/W)*(d/W));
      st.R=-.35*st.N*st.pol*st.B*(2*d/(W*W))*f*st.vs;
      st.D=st.pol*d*st.vs;
      st.needle+=(st.R-st.needle)*clamp(dt*14,0,1);
      if(st.R>st.maxR)st.maxR=st.R;if(st.R<st.minR)st.minR=st.R;
      if(Math.abs(st.R)<2)api.caption(Math.abs(st.vs)<5?'The magnet is not moving, so the meter reads zero.':'The magnet is moving, but too slowly or too far away for much e.m.f.');
      else api.caption('The moving magnet induces an e.m.f. of '+Math.round(Math.abs(st.R))+' mV. The coil pushes back against the movement.');
    });
    api.onDraw(function(){
      skyBg();
      /* wires to the meter */
      trace([[60,152],[60,236],[XC-40,236],[XC-40,222]],'#e2a33c',3);trace([[100,152],[100,246],[XC+40,246],[XC+40,222]],'#e2a33c',3);
      /* the meter */
      circ(80,110,56,'#fff',INK,4);
      for(var i=-5;i<=5;i++){var a=i*.22;line2(80+Math.sin(a)*44,110-Math.cos(a)*44,80+Math.sin(a)*52,110-Math.cos(a)*52,INK,i===0?4:2);}
      txt('0',80,74,18,INK,'center');txt('mV',80,150,17,INK,'center');
      var na=clamp(st.needle/120,-1,1)*1.15;line2(80,110,80+Math.sin(na)*46,110-Math.cos(na)*46,RED,4);dot(80,110,5,INK);
      /* the coil */
      var n=Math.min(st.N,14);
      for(var k=0;k<n;k++){var x=XC-36+k*(72/Math.max(n-1,1));ctx.strokeStyle='#e2a33c';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,YC,7,32,0,0,7);ctx.stroke();}
      txt('coil',XC,150,18,INK,'center');
      /* poles made in the coil (push back) */
      if(Math.abs(st.R)>3){var rightN=st.D>0;
        circ(XC-58,YC,14,rightN?BLUE:RED);txt(rightN?'S':'N',XC-58,YC+7,20,'#fff','center');
        circ(XC+58,YC,14,rightN?RED:BLUE);txt(rightN?'N':'S',XC+58,YC+7,20,'#fff','center');}
      /* the magnet */
      var mx=st.mx;
      ctx.fillStyle=st.pol>0?BLUE:RED;ctx.fillRect(mx-45,YC-18,45,36);ctx.fillStyle=st.pol>0?RED:BLUE;ctx.fillRect(mx,YC-18,45,36);
      ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(mx-45,YC-18,90,36);
      txt(st.pol>0?'S':'N',mx-22,YC+7,20,'#fff','center');txt(st.pol>0?'N':'S',mx+22,YC+7,20,'#fff','center');
      if(Math.abs(st.R)>3&&Math.abs(st.vs)>5){var len=Math.min(60,Math.abs(st.R)*.8)*(st.vs>0?-1:1);arrow(mx,YC-40,mx+len,YC-40,RED,4);txt('push back',mx,YC-52,17,'#9a2a20','center');}
      if(!st.touched)txt('👆 drag the magnet ↔',330,290,20,'#46647f','center');
      txt('meter: '+Math.round(st.R)+' mV   turns: '+st.N+'   magnet: '+fmt1(st.B),260,328,20,INK,'center');
    });
  },
  reveal:'The meter swung, but there was no battery! Moving a magnet near a coil made a voltage appear in the wire. Scientists call this {{induction|electromagnetic induction}}.\n\nThe voltage is called an induced {{electromotive-force|e.m.f.}} If the circuit is complete, it makes a current. You only get it while the magnet is moving, so the field through the coil is changing. A faster movement, a stronger magnet, or more turns of wire all give a bigger e.m.f.\n\nThe meter is a {{galvanometer}}. Pull the magnet out, and its needle swings the other way. For a straight wire moving through a field, the {{right-hand-rule|right-hand rule}} tells you which way the current goes.',
  story:{title:'The Shake-a-Torch',text:'The batteries in every torch in the workshop were flat, and the load-shedding had lasted two whole hours.\n\n“No problem,” said Khala Zara. She found a plastic tube, wound a coil of wire round its middle, and joined the ends to a tiny lamp. Then she dropped a magnet inside and sealed both ends.\n\n“Shake it,” she told Sami.\n\nSami shook. The magnet slid to and fro through the coil, and the little lamp flickered into life. He shook harder. It glowed brighter.\n\n“There is no battery!” said Noor. “Where does the electricity come from?”\n\n“From you, my pearl,” said Khala Zara. “When a magnet moves through a coil, the changing field makes a voltage in the wire. That is {{induction|electromagnetic induction}}. Move faster, use a stronger magnet or more turns, and the voltage grows.”\n\nNoor held a {{galvanometer}} to the coil. Its needle swung right as the magnet went in, and left as it came out.\n\n“Which way does the current go?” asked Sami.\n\n“{{right-hand-rule|Right-hand rule}},” said Khala Zara, holding up three fingers. “Field, motion, current.”\n\nSami shook the torch until his arm felt like a noodle. Mr Gurgle sat in its glow, looking very clever.'},
  inside:{title:'The rules of induction',text:'An e.m.f. is induced in a conductor when it <b>moves across a magnetic field</b>, or when the magnetic field <b>linking with it changes</b>. A magnet moving into a coil changes the field through the coil. No change, no e.m.f. That is why the meter reads zero when the magnet stops, even if it is inside the coil.\n\nThe induced e.m.f. is bigger when the magnet moves faster, when the magnet is stronger, or when the coil has more turns.\n\nThe direction of the induced e.m.f. (and of any current) <b>opposes the change that causes it</b>. Push a north pole towards the coil, and the nearest end of the coil becomes a north pole and pushes back. Pull the magnet away, and that end becomes a south pole and pulls it back. This is why you have to work to move the magnet. That work becomes electrical energy.\n\nFor a straight wire moving through a field, use the right-hand rule: first finger = field, thumb = motion of the wire, second finger = induced current.'},
  challenge:{text:'Make the meter swing past <b>+50 mV</b>, and then past <b>−50 mV</b> the other way.',
    hint:'Switch on Auto-wiggle, then turn up the wiggle speed, the turns of wire and the magnet strength.',
    check:function(api){var s=api.state;return !!(s.maxR>=50&&s.minR<=-50);}},
  checks:[
    {q:'A magnet is held still inside a coil. What does the meter show?',opts:['A large reading','A reading of zero','A reading that keeps growing'],a:1,why:'There is no change in the field, so no e.m.f. is induced.'},
    {q:'How can you make the induced e.m.f. bigger?',opts:['Move the magnet more slowly','Use fewer turns of wire','Use a stronger magnet and move it faster'],a:2,why:'Faster movement, a stronger magnet and more turns all increase the induced e.m.f.'},
    {q:'You pull the magnet out of the coil instead of pushing it in. What does the needle do?',opts:['It swings the other way','It swings the same way','It does not move'],a:0,why:'The induced e.m.f. opposes the change, so pulling out gives the opposite direction.'}
  ],
  home:'With a grown-up: if you have a school kit or a very sensitive meter, wind about 50 turns of thin insulated wire round a cardboard tube and join the ends to the meter. Push a magnet quickly in and out. What happens? A torch bulb is not sensitive enough to show it.',
  dinner:'Some torches work by shaking them. Why does shaking make a light when there is no battery?'});

PL.disc({id:'spin-a-dynamo',room:'4.5',icon:'🚲',title:'The Spinning Coil',minutes:11,
  words:['generator','slip-rings','dynamo'],
  cover:['4.5.2'],
  spark:'A coil spins between two magnets, and a lamp is joined to it. Watch the lamp and the wavy line. Is the push always the same way? When is it biggest? Spin it faster. What changes?',
  sim:function(api){
    var st=api.state;st.N=4;st.B=2;st.rps=.5;st.on=true;st.th=.2;st.e=0;st.E0=0;st.hist=[];st.peakSeen=0;
    api.slider('🌀 Turns on the coil',1,10,4,1,function(v){st.N=v;},function(v){return v+' turns';});
    api.slider('🧲 Magnet strength',1,3,2,.5,function(v){st.B=v;},function(v){return v.toFixed(1)+' units';});
    api.slider('🚲 Turning speed',.25,2,.5,.25,function(v){st.rps=v;},function(v){return v+' turns each second';});
    var tb=api.button('✋ Handle: TURNING',function(){st.on=!st.on;tb.innerHTML=st.on?'✋ Handle: TURNING':'✋ Handle: STOPPED';},'go');
    api.slowBtn();
    api.onReset(function(){st.th=.2;st.hist=[];});
    api.onTick(function(dt){
      var w=2*Math.PI*st.rps;
      if(st.on)st.th=(st.th+w*dt)%(2*Math.PI);
      st.E0=.05*st.N*st.B*w;
      st.e=st.on?st.E0*Math.cos(st.th):0;
      if(st.on&&st.E0>st.peakSeen)st.peakSeen=st.E0;
      st.hist.push(st.e/Math.max(st.E0,.01));if(st.hist.length>180)st.hist.shift();
      var c=Math.abs(Math.cos(st.th));
      api.caption(!st.on?'The handle is stopped, so there is no e.m.f.':(c>.93?'The coil is flat: the e.m.f. is at a peak.':(c<.12?'The coil is upright: the e.m.f. is zero.':'The coil is turning: the e.m.f. is '+fmt1(st.e)+' V.')));
    });
    api.onDraw(function(){
      skyBg();
      var cx=130,cy=115,R=54,c=Math.cos(st.th),s=Math.sin(st.th);
      ctx.fillStyle=RED;ctx.fillRect(12,60,28,110);ctx.fillStyle=BLUE;ctx.fillRect(220,60,28,110);
      txt('N',26,122,22,'#fff','center');txt('S',234,122,22,'#fff','center');
      [80,100,120,140,155].forEach(function(y){arrow(46,y,214,y,'rgba(23,57,92,'+(.1+.1*st.B)+')',2);});
      var ax=cx+R*c,ay=cy-R*s,bx=cx-R*c,by=cy+R*s;
      line2(bx,by,ax,ay,'#d9893a',3+st.N*.6);circ(cx,cy,4,INK);
      circ(ax,ay,10,'#e2a33c',INK,3);circ(bx,by,10,'#5fa84f',INK,3);
      /* slip rings and brushes */
      txt('slip rings',130,200,17,INK,'center');
      circ(98,218,14,'#e2a33c',INK,3);circ(162,218,14,'#5fa84f',INK,3);
      ctx.fillStyle='#5c6a78';ctx.fillRect(92,236,12,14);ctx.fillRect(156,236,12,14);
      txt('brushes',130,266,17,INK,'center');
      line2(98,250,98,258,INK,3);line2(162,250,162,258,INK,3);
      /* the lamp */
      bulb(478,32,Math.abs(st.e)/Math.max(st.E0,1)*(st.on?1:0),14);txt('lamp',438,38,17,INK,'center');
      /* the graph */
      var sc=[2,5,10,20,40].filter(function(v){return v>=st.E0*1.1;})[0]||40;
      ctx.fillStyle='rgba(255,253,246,.95)';rr2(284,56,226,190,10);ctx.fill();ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
      line2(290,151,504,151,'#9aa6b2',2);line2(290,62,290,240,INK,2);
      txt('+'+sc+' V',294,80,17,'#46647f','left');txt('−'+sc+' V',294,238,17,'#46647f','left');txt('0',298,146,17,'#46647f','left');
      ctx.strokeStyle=RED;ctx.lineWidth=3;ctx.beginPath();
      var n=st.hist.length;
      st.hist.forEach(function(v,i){var x=290+(i+180-n)*(214/180),y=151-v*(st.E0/sc)*86;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});ctx.stroke();
      if(n>0){var lx=290+(n-1+180-n)*(214/180),ly=151-st.hist[n-1]*(st.E0/sc)*86;dot(lx,ly,6,RED);}
      txt('time →',400,266,17,INK,'center');
      var flat=Math.abs(c)>.93,up=Math.abs(c)<.12;
      txt(!st.on?'handle stopped':(flat?'flat: e.m.f. at a peak':(up?'upright: e.m.f. is zero':'turning...')),130,296,20,'#9a2a20','center');
      txt('now: '+(st.e>=0?'+':'−')+fmt1(Math.abs(st.e))+' V',130,324,20,INK,'center');
      txt('peak '+fmt1(st.E0)+' V',400,296,20,INK,'center');txt(st.rps+' turns each second',400,324,20,INK,'center');
    });
  },
  reveal:'The wavy line went up, down, and up again! The push from the coil keeps swapping direction, so the current flows one way and then the other way.\n\nThis machine is a {{generator}}: it turns movement into electricity by {{induction|electromagnetic induction}}. Current that keeps changing direction is {{alternating-current|alternating current}}. The {{slip-rings|slip rings}} keep the spinning coil joined to the lamp, without twisting the wires.\n\nA small generator on a bicycle wheel is called a {{dynamo}}. The faster you pedal, the brighter the lamp.',
  story:{title:'The Blinking Bicycle',text:'Load-shedding struck again, right in the middle of Biscuit’s favourite evening nap.\n\n“A job for the bicycle,” said Khala Zara. She turned Sami’s bicycle upside down so its back wheel could spin in the air. A small {{dynamo}} was pressed against the tyre, with a wire running to a lamp.\n\n“Pedal,” she ordered.\n\nSami pedalled slowly. The lamp pulsed: bright, dark, bright, dark.\n\n“Why does it blink?” asked Noor.\n\n“Inside the dynamo, a coil spins between magnets. That is a {{generator}},” said Khala Zara. “Two {{slip-rings|slip rings}} and brushes keep it joined to the wire. When the coil is flat, it cuts the magnetic field fastest, and the push is biggest. When it stands upright, there is no push at all. And every half turn the push swaps direction. We call that {{alternating-current|alternating current}}.”\n\n“So faster pedalling means faster blinks?” said Sami, pedalling harder. The blinks blurred into one steady glow, and the lamp grew brighter too.\n\n“A bigger push as well,” said Khala Zara. “The faster the coil spins, the bigger the e.m.f.”\n\nBiscuit woke up, looked at the pedalling Sami, and went straight back to sleep. Some cats cannot be impressed.'},
  inside:{title:'Reading the wave',text:'A coil spins in a magnetic field. When the plane of the coil is <b>parallel to the field</b> (flat), its sides cut across the field lines at full speed, so the e.m.f. is at a <b>peak</b>. When the plane is <b>at right angles to the field</b> (upright), the sides move along the field lines and cut none, so the e.m.f. is <b>zero</b>.\n\nIn one full turn the e.m.f. goes: peak, zero, opposite peak (a trough), zero, and back to the peak. A graph of e.m.f. against time is a smooth wave.\n\nSpin faster and the peaks get bigger, and the waves squeeze closer together (a higher frequency). More turns or a stronger magnet also make bigger peaks.\n\nSlip rings are two complete rings, each joined to one end of the coil. Fixed brushes touch them and carry the current out. A generator can also spin a magnet inside a fixed coil, and gives the same kind of wave.'},
  challenge:{text:'While the handle is turning, make the <b>peak e.m.f.</b> reach <b>10 volts</b> or more.',
    hint:'Peak e.m.f. goes up with more turns on the coil, stronger magnets and faster turning. Turn all three up.',
    check:function(api){return api.state.peakSeen>=10;}},
  checks:[
    {q:'When is the e.m.f. from a spinning coil at its biggest?',opts:['When the coil is upright','When the coil is flat, parallel to the field','It is always the same'],a:1,why:'A flat coil cuts across the field lines fastest.'},
    {q:'You spin the coil faster. What happens to the peaks of the wave?',opts:['They get smaller','They stay the same','They get bigger'],a:2,why:'A faster coil cuts the field lines faster, so the e.m.f. is bigger.'},
    {q:'What do slip rings and brushes do in a generator?',opts:['They keep the coil joined to the circuit without twisting the wires','They make the magnet stronger','They stop the coil spinning'],a:0,why:'The brushes touch the turning rings and carry the current in or out.'}
  ],
  home:'Ask a grown-up to show you a bicycle with a dynamo lamp, or a hand-crank torch. Turn the wheel or the crank slowly, then fast. What happens to the light? Does it flicker when it is slow?',
  dinner:'A power station spins huge coils very fast to make electricity. What do you think turns them round?'});

PL.disc({id:'voltage-changer',room:'4.5',icon:'🔌',title:'The Voltage Changer',minutes:11,
  words:['transformer','primary-coil','secondary-coil','step-up','step-down'],
  cover:['4.5.6'],
  spark:'Two coils of wire share one iron ring, with no wire between them. A lamp is on one coil, and a supply is on the other. Slide the turns on each coil. When is the lamp bright? When is it dim? Try a battery too.',
  sim:function(api){
    var st=api.state;st.Np=100;st.Ns=50;st.Vp=12;st.ac=true;st.t=0;st.ph=0;st.Vs=6;st.Is=1;st.Ip=.5;
    api.slider('🔶 Turns on the primary coil',10,200,100,10,function(v){st.Np=v;},function(v){return v+' turns';});
    api.slider('🔷 Turns on the secondary coil',10,200,50,10,function(v){st.Ns=v;},function(v){return v+' turns';});
    api.slider('🔌 Supply voltage',2,24,12,2,function(v){st.Vp=v;},function(v){return v+' V';});
    var ab=api.button('🔌 Supply: a.c.',function(){st.ac=!st.ac;ab.innerHTML=st.ac?'🔌 Supply: a.c.':'🔋 Supply: battery (d.c.)';});
    api.slowBtn();
    api.onReset(function(){st.ac=true;});
    api.onTick(function(dt){
      st.t+=dt;
      st.Vs=st.ac?st.Vp*st.Ns/st.Np:0;st.Is=st.Vs/6;st.Ip=st.Is*st.Vs/st.Vp;
      st.ph=(st.ph+(st.ac?dt*.7*Math.sin(2*Math.PI*st.t*.8):0))%1;
      api.caption(st.ac?'Vs = Vp × Ns ÷ Np = '+st.Vp+' × '+st.Ns+' ÷ '+st.Np+' = '+fmt1(st.Vs)+' V.':'A battery gives a steady current. The field does not change, so no voltage is made in the secondary.');
    });
    function leg(x,n,col){var k=Math.round(clamp(n/10,2,14)),gap=130/k;
      for(var i=0;i<k;i++){var y=92+i*gap+gap/2;ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,y,22,6,0,0,7);ctx.stroke();}}
    api.onDraw(function(){
      skyBg();
      var typ=st.Ns>st.Np?'STEP-UP transformer':(st.Ns<st.Np?'STEP-DOWN transformer':'same voltage in and out');
      txt(typ,260,28,22,'#245f9a','center');
      /* the iron core */
      ctx.fillStyle='#9aa6b2';rr2(150,64,220,196,10);ctx.fill();ctx.fillStyle='#d9e8f5';ctx.fillRect(180,94,160,136);
      txt('soft-iron core',260,168,18,'#46647f','center');
      var CP=[[164,78],[356,78],[356,246],[164,246],[164,78]];
      if(st.ac)flow(CP,((st.ph%1)+1)%1,10,BLUE);
      /* wires */
      var pc='#e2a33c';
      trace([[60,138],[60,100],[150,100]],pc,4);trace([[150,222],[60,222],[60,182]],pc,4);
      trace([[370,100],[450,100],[450,130]],'#5fa84f',4);trace([[370,222],[450,222],[450,190]],'#5fa84f',4);
      /* the two coils */
      leg(164,st.Np,'#e2a33c');leg(356,st.Ns,'#5fa84f');
      /* supply and lamp */
      if(st.ac){circ(60,160,24,'#fff',INK,3);txt('a.c.',60,166,18,INK,'center');}
      else{ctx.fillStyle='#fffdf6';ctx.fillRect(46,134,28,52);cellSym(60,160,2,-Math.PI/2);}
      txt(st.Vp+' V',60,64,20,'#9a2a20','center');
      bulb(450,160,clamp(Math.pow(st.Vs/12,2),0,1),22);
      txt(fmt1(st.Vs)+' V',450,64,20,'#2f7d32','center');
      txt('Np = '+st.Np,164,282,20,'#9a6b1f','center');txt('Ns = '+st.Ns,356,282,20,'#2f7d32','center');
      txt('primary',164,300,17,'#9a6b1f','center');txt('secondary',356,300,17,'#2f7d32','center');
      panel(8,308,504,28,'rgba(255,253,246,.95)');
      txt('Vp ÷ Vs = Np ÷ Ns:  '+(st.Vs>0?fmt1(st.Vp/st.Vs)+' = '+fmt1(st.Np/st.Ns):'no output'),260,329,19,INK,'center');
      txt('Ip × Vp = '+fmt2(st.Ip)+' × '+st.Vp+'  =  Is × Vs = '+fmt2(st.Is)+' × '+fmt1(st.Vs),270,256,17,'#46647f','center');
    });
  },
  reveal:'The coils changed the voltage, and no wire joined them! The input coil is the {{primary-coil|primary coil}}. The output coil is the {{secondary-coil|secondary coil}}. With the iron core, they make a {{transformer}}.\n\nMore turns on the secondary makes the voltage bigger: a {{step-up}} transformer. Fewer turns makes it smaller: a {{step-down}} transformer. The battery gave nothing, because only a changing current makes the magnetism change. That is why transformers need {{alternating-current|a.c.}}\n\nThe voltages are in the same ratio as the turns.',
  story:{title:'The Grey Box and the Screwdriver',text:'Sami was staring at the grey plug adapter that charged his toy robot. His fingers were twitching towards his screwdriver.\n\n“Absolutely not,” said Khala Zara, gently taking the screwdriver away. “Nobody opens anything that plugs into the wall. Ever. But I can show you what is inside, with a model.”\n\nShe fetched a clear plastic demonstration model from a shelf: an iron ring with two coils wound on opposite sides. “The wall gives a big voltage, but your robot needs only a small one. A {{transformer}} fixes that. The input coil is the {{primary-coil|primary}}. The output coil is the {{secondary-coil|secondary}}, joined to the robot.”\n\n“There is no wire between them!” said Noor.\n\n“Only the iron ring. The alternating current in the primary makes a changing magnetic field in the iron. The iron carries it to the secondary, where it makes a voltage by induction. If the secondary has fewer turns, the voltage is smaller. That is a {{step-down}} transformer. With more turns, it is bigger: {{step-up}}.”\n\n“So my robot gets a small voltage because its coil has fewer turns?” asked Sami.\n\n“Exactly.”\n\nMr Gurgle, who thought the iron ring looked like a fancy bird bath, tried to land on it, and was gently moved along.'},
  inside:{title:'The turns ratio',text:'A transformer has two coils on a soft-iron core. A.c. in the primary makes a changing magnetic field in the core. The core carries this changing field through the secondary coil, which induces an e.m.f. there. This only works with a changing current, so a battery (d.c.) gives no output.\n\nThe voltages are in the same ratio as the turns: <b>Vp ÷ Vs = Np ÷ Ns</b>. Example: Vp = 12 V, Np = 100, Ns = 50. Then Vs = 12 × 50 ÷ 100 = 6 V. This is a step-down transformer.\n\nA good transformer wastes very little energy. For a 100% efficient one, the power in equals the power out: <b>Ip × Vp = Is × Vs</b>. With a 6 Ω lamp, Is = 6 ÷ 6 = 1 A, so Ip = (1 × 6) ÷ 12 = 0.5 A. Stepping the voltage down makes the current go up. Stepping the voltage up makes the current go down. You never get more power out than you put in.'},
  challenge:{text:'With the a.c. supply on, make the secondary give exactly <b>24 V</b>. Use the 12 V supply.',
    hint:'The secondary needs twice as many turns as the primary. Choose any pair of turns that fits.',
    check:function(api){var s=api.state;return !!(s.ac&&Math.abs(s.Vs-24)<.1);}},
  checks:[
    {q:'A transformer has 100 turns on the primary and 200 turns on the secondary. What kind is it?',opts:['Step-down','Step-up','It does not change the voltage'],a:1,why:'More turns on the secondary makes a bigger voltage: step-up.'},
    {q:'Why does a transformer give no output when it is joined to a battery?',opts:['The current must keep changing, so the field keeps changing','Batteries are too weak','The coils would melt'],a:0,why:'Only a changing magnetic field induces an e.m.f. in the secondary.'},
    {q:'A transformer has Np = 50, Ns = 25 and Vp = 10 V. What is Vs?',opts:['20 V','2.5 V','5 V'],a:2,why:'Vs = Vp × Ns ÷ Np = 10 × 25 ÷ 50 = 5 V.'}
  ],
  home:'Never open anything that plugs into a wall. Instead, ask a grown-up to help you read the small print on a charger or adapter. Look for “input” and “output” voltages. Is the output bigger or smaller than the input?',
  dinner:'Why do you think chargers and toys need a smaller voltage than the one in the wall?'});

PL.disc({id:'power-lines',room:'4.5',icon:'🏭',title:'The Long Cable',minutes:11,
  words:['electricity-grid','high-voltage','kilovolt'],
  cover:['4.5.6'],
  spark:'A power station sends electricity along a long cable to a town. The cable gets warm, and warm cable wastes energy. Slide the cable voltage. How can we send the same power but waste much less?',
  sim:function(api){
    var st=api.state;st.kv=2;st.P=100;st.R=2;st.I=50;st.loss=5000;st.arr=95000;st.ph=0;
    api.slider('⚡ Cable voltage',1,25,2,1,function(v){st.kv=v;},function(v){return v+' kV';});
    api.slider('🏭 Power sent',50,200,100,50,function(v){st.P=v;},function(v){return v+' kW';});
    api.slowBtn();
    api.onTick(function(dt){
      st.I=st.P*1000/(st.kv*1000);st.loss=st.I*st.I*st.R;st.arr=st.P*1000-st.loss;
      st.ph=(st.ph+dt*(.1+st.I*.006))%1;
      api.caption('At '+st.kv+' kV the current is '+fmt1(st.I)+' A, and the cable wastes '+(st.loss>=1000?fmt1(st.loss/1000)+' kW':Math.round(st.loss)+' W')+' as heat.');
    });
    var CAB=[[122,125],[190,116],[225,126],[260,116],[295,126],[330,116],[398,125]];
    function pylon(x){ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-16,176);ctx.lineTo(x,104);ctx.lineTo(x+16,176);ctx.moveTo(x-9,142);ctx.lineTo(x+9,142);ctx.moveTo(x-20,116);ctx.lineTo(x+20,116);ctx.stroke();}
    api.onDraw(function(){
      skyBg();grassGround(176);
      txt('cable voltage: '+st.kv+' kV  ('+st.kv*1000+' V)',260,28,20,INK,'center');
      /* station, transformers, town */
      ctx.font='38px serif';ctx.fillStyle=INK;ctx.fillText('🏭',14,150);ctx.fillText('🏘️',456,150);
      ctx.fillStyle='#9aa6b2';rr2(76,100,40,56,6);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
      rr2(404,100,40,56,6);ctx.fillStyle='#9aa6b2';ctx.fill();ctx.stroke();
      txt('up',96,134,18,INK,'center');txt('down',424,134,18,INK,'center');
      txt('step-up',96,188,17,INK,'center');txt('step-down',424,188,17,INK,'center');
      [190,260,330].forEach(pylon);
      var frac=st.loss/(st.P*1000);
      trace([[116,128],[122,125]],'#7a5ca8',3);trace([[398,125],[404,128]],'#7a5ca8',3);
      trace(CAB,'#3a4a63',4);flow(CAB,st.ph,16,GOLD);
      /* heat shimmer ~ energy wasted */
      var a=clamp(frac*6,0,1);
      if(a>.04)[170,225,295,350].forEach(function(x){arrow(x,104,x,86,'rgba(226,87,76,'+a+')',3);});
      /* numbers and bars */
      panel(8,196,504,140,'rgba(255,253,246,.95)');
      txt('current in the cable: '+fmt1(st.I)+' A',20,222,20,INK,'left');
      txt('heat lost: I² × R = '+fmt1(st.I)+' × '+fmt1(st.I)+' × '+st.R+' = '+Math.round(st.loss)+' W',20,248,18,'#9a2a20','left');
      var W=300,x0=190;
      txt('sent',20,278,18,INK,'left');ctx.fillStyle='#3f87c9';ctx.fillRect(x0,264,W,16);txt(st.P+' kW',x0+W+8,278,17,INK,'left');
      txt('lost',20,302,18,INK,'left');ctx.fillStyle=RED;ctx.fillRect(x0,288,Math.max(2,W*frac),16);txt(fmt1(st.loss/1000)+' kW',x0+Math.max(2,W*frac)+8,302,17,'#9a2a20','left');
      txt('arrives',20,326,18,INK,'left');ctx.fillStyle=GREEN;ctx.fillRect(x0,312,W*(1-frac),16);txt(fmt1(st.arr/1000)+' kW',x0+W*(1-frac)+8,326,17,'#2f7d32','left');
    });
  },
  reveal:'Sending electricity at a higher voltage wasted much less energy as heat! For the same power, a higher voltage means a smaller current. A smaller current heats the cable far less.\n\nThe long cables and pylons that join power stations to towns are called the {{electricity-grid|electricity grid}}. They run at {{high-voltage|high voltage}}: tens or even hundreds of {{kilovolt|kilovolts}}. A {{step-up}} transformer raises the voltage at the power station. A {{step-down}} transformer lowers it again near homes, so it is safer to use.',
  story:{title:'Mangoes on a Bumpy Road',text:'Khala Zara’s cousin lived in a village at the end of a very long cable, and every evening his lamps glowed as dimly as sleepy fireflies.\n\n“The linesman says the cable gets hot,” he sighed. “Hot cable means wasted energy.”\n\n“Wasted by the current,” said Khala Zara. “The heat in a cable is the current squared, times its resistance. Double the current, and you waste four times as much!”\n\nNoor drew a picture on a napkin. “Imagine carrying a hundred mangoes along a bumpy road. We could send a hundred people with one mango each, and they would bump into each other and get hot and cross. Or we could send ten people with ten mangoes each.”\n\n“Same mangoes, less jostling,” said Sami.\n\n“Exactly!” said Khala Zara. “Power is voltage times current. Send the same power at a much bigger voltage, and the current is much smaller. We use a {{step-up}} transformer at the power station to raise the voltage. The cable runs at {{high-voltage|high voltage}}, thirty {{kilovolt|kilovolts}} or more. Then a {{step-down}} transformer at the village brings it back to a safe level. That is how the {{electricity-grid|grid}} works.”\n\nThe cousin’s lamps glowed as bright as a full moon. Mr Gurgle, who admired the pylons, was told firmly that they are not perches for pigeons, and flew back to the workshop roof.'},
  inside:{title:'Why high voltage?',text:'Power = voltage × current, so I = P ÷ V. To send 100 000 W at 2000 V, the current is 50 A. At 20 000 V, it is only 5 A.\n\nThe cable has resistance R. The power wasted as heat in it is <b>P = I² × R</b>. With R = 2 Ω and 50 A: P = 50 × 50 × 2 = 5000 W. With 5 A: P = 5 × 5 × 2 = 50 W. Ten times less current wastes a hundred times less power!\n\nSo the grid uses high voltage: a smaller current in the cable means less energy lost as heat. But high voltage is very dangerous, so step-down transformers lower it before it reaches homes.\n\nTransformers only work with a.c., which is one big reason why the grid uses alternating current.'},
  challenge:{text:'Keep the heat lost in the cable below <b>1 kW</b> (1000 watts).',
    hint:'Turn up the cable voltage until the red heat bar nearly disappears. A smaller current wastes much less.',
    check:function(api){return api.state.loss<1000;}},
  checks:[
    {q:'Why is electricity sent through the grid at high voltage?',opts:['So the current is smaller and less energy is lost as heat','So the lamps shine brighter on the pylons','Because high voltage is safer'],a:0,why:'A higher voltage means a smaller current for the same power, so the cable wastes less.'},
    {q:'The current in a cable doubles. What happens to the power lost as heat (P = I²R)?',opts:['It doubles','It stays the same','It becomes four times bigger'],a:2,why:'Doubling I makes I² four times bigger, so the power lost is four times bigger.'},
    {q:'Where are step-down transformers used in the grid?',opts:['Only inside the power station','Near towns and homes, to lower the voltage','Nowhere'],a:1,why:'High voltage is lowered near towns so it is safe to use.'}
  ],
  home:'Next time you travel, spot pylons or poles with grey boxes (transformers) on them. Count the cables. Always stay far away from them. Never fly kites near power lines, and never climb poles or pylons.',
  dinner:'Why do you think big power cables are held high up on tall pylons?'});

})();
