/* Physics Lab v2 - World 2 "Hot & Tiny": rooms 2.1 (The Particle Party), 2.2 (Hot, Cold & Melting), 2.3 (How Heat Travels).
   Wrapped in a function so nothing leaks into the page.

   COVER IDS. These rooms have sub-sections whose outcomes restart at 1, so the cover ids here count the room's outcomes
   in syllabus order (the checker only allows ids like 2.1.13). The mapping is:
   2.1: 2.1.1.k -> 2.1.k (1-2);  2.1.2.k -> 2.1.(2+k) (3-10);  2.1.3.k -> 2.1.(10+k) (11-13)
   2.2: 2.2.1.k -> 2.2.k (1-3);  2.2.2.k -> 2.2.(3+k) (4-7);   2.2.3.k -> 2.2.(7+k) (8-15)
   2.3: 2.3.1.k -> 2.3.k (1-4);  2.3.2.k -> 2.3.(4+k) (5-6);   2.3.3.k -> 2.3.(6+k) (7-15);  2.3.4.k -> 2.3.(15+k) (16-17) */
(function(){
/* =================== WORDS: room 2.1 =================== */
PL.word({id:'particle',w:'particle',say:'PAR-tih-kul',room:'2.1',
  mean:'A tiny, tiny piece of something. Everything around you is made of particles, far too small to see.',
  ex:'Salt is made of tiny particles that spread out in the water.',
  root:'From Latin "particula", which means "a little part".',ur:'ذرہ',
  formal:'A very small piece of matter (an atom, a molecule or an ion). In the particle model all matter is made of particles that are always moving.'});
PL.word({id:'solid',w:'solid',say:'SOL-id',room:'2.1',
  mean:'Stuff that keeps its own shape, like a stone or an ice cube. Pick it up and it stays the same.',
  ex:'A stone is a solid, so it keeps its shape in your hand.',
  mix:['liquid'],mixNote:'A solid keeps its shape. A liquid takes the shape of its container.',
  ur:'ٹھوس',
  formal:'A state of matter with a fixed shape and a fixed volume. The particles are close together in a regular pattern, held by strong forces, and they only vibrate about fixed positions.',
  mixQ:[{s:'A brick keeps its own shape, so it is a ___ .',a:'solid',b:'liquid',ans:'a',why:'Only a solid keeps its shape. A liquid would flow.'}]});
PL.word({id:'liquid',w:'liquid',say:'LIK-wid',room:'2.1',
  mean:'Stuff that flows and takes the shape of its container, like water or milk.',
  ex:'Milk is a liquid, so it pours into any glass.',
  mix:['solid','gas'],mixNote:'A liquid flows but stays in a lump. A gas spreads out to fill the whole space.',
  ur:'مائع',
  formal:'A state of matter with a fixed volume but no fixed shape. The particles are close together in a random arrangement and slide past one another.',
  mixQ:[{s:'Juice takes the shape of the cup it is poured into, so it is a ___ .',a:'liquid',b:'solid',ans:'a',why:'It flows and fills the bottom of the cup. That is a liquid.'}]});
PL.word({id:'gas',w:'gas',say:'GASS',room:'2.1',
  mean:'Stuff that spreads out to fill every space it can, like the air inside a balloon.',
  ex:'The air in a balloon is a gas, so it fills the whole balloon.',
  mix:['liquid'],mixNote:'A gas has no fixed shape or size. It spreads out to fill whatever space it is in.',
  ur:'گیس',
  formal:'A state of matter with no fixed shape and no fixed volume. The particles are far apart, move fast in random directions, and hardly attract each other.',
  mixQ:[{s:'The smell of biryani spreads through the whole house because the smell is a ___ .',a:'gas',b:'liquid',ans:'a',why:'Gas particles zoom about and spread into every space.'}]});
PL.word({id:'kinetic-model',w:'kinetic particle model',say:'kih-NET-ik PAR-tih-kul MOD-ul',room:'2.1',
  mean:'The idea that everything is made of tiny {{particle|particles}} that are always moving. The hotter it is, the faster they move.',
  ex:'The kinetic particle model explains why a smell spreads across a room.',
  root:'"Kinetic" comes from the Greek word "kinesis", which means "movement". The word "cinema" comes from the same Greek family.',
  ur:'حرکی نظریہ',
  formal:'The kinetic particle model: all matter is made of tiny particles that are in constant motion. The arrangement, separation and motion of the particles, and the forces between them, decide whether matter is a solid, a liquid or a gas.'});
PL.word({id:'temperature',w:'temperature',say:'TEM-pruh-chur',room:'2.1',
  mean:'How hot or cold something is. When the temperature is higher, the {{particle|particles}} move faster.',
  ex:'The temperature of the tea was too high to drink.',
  mix:['thermal-energy'],mixNote:'Temperature says how hot something is. Thermal energy is the energy that flows from hot things to cold things.',
  ur:'درجۂ حرارت',
  formal:'A measure of how hot or cold an object is. Temperature depends on the average kinetic energy of the particles. It is measured in degrees Celsius (°C) or in kelvin (K).',
  mixQ:[{s:'Dad used a thermometer to check the ___ of the milk.',a:'temperature',b:'thermal-energy',ans:'a',why:'A thermometer shows how hot something is. That is its temperature.'}]});
PL.word({id:'celsius',w:'Celsius',say:'SEL-see-us',room:'2.1',
  mean:'A scale for measuring {{temperature}}. On this scale water freezes at 0 and boils at 100.',
  ex:'It was 35 degrees Celsius, so we ate cold kulfi.',
  mix:['kelvin'],mixNote:'Both measure temperature. Celsius puts zero at the freezing point of water. Kelvin puts zero at the coldest possible temperature.',
  root:'Named after Anders Celsius, a Swedish astronomer who made one of the first temperature scales.',
  ur:'سیلسیس',
  formal:'The Celsius scale: 0 °C is the melting point of ice and 100 °C is the boiling point of water at standard atmospheric pressure. The symbol for a temperature in °C is θ (theta).'});
PL.word({id:'kelvin',w:'kelvin',say:'KEL-vin',room:'2.1',
  mean:'Another scale for {{temperature}}. Its zero is the very coldest anything can ever be.',
  ex:'A warm day of 27 degrees Celsius is 300 kelvin.',
  mix:['celsius'],mixNote:'Kelvin never goes below zero, because zero kelvin is the coldest possible temperature.',
  root:'Named after Lord Kelvin, a British scientist who worked on heat and temperature.',
  ur:'کیلون',
  formal:'The kelvin (symbol K) is the SI unit of temperature. T (in K) = θ (in °C) + 273. A change of 1 K is the same size as a change of 1 °C.',
  mixQ:[{s:'A temperature of 300 ___ is the same as 27 degrees Celsius.',a:'kelvin',b:'celsius',ans:'a',why:'Add 273 to the Celsius number to get kelvin. 27 + 273 = 300 kelvin.'}]});
PL.word({id:'absolute-zero',w:'absolute zero',say:'AB-suh-loot ZEE-roh',room:'2.1',
  mean:'The coldest temperature that anything can ever have. The {{particle|particles}} have almost no energy of movement left.',
  ex:'Absolute zero is so cold that nothing in the universe can be colder.',
  ur:'مطلق صفر',
  formal:'Absolute zero is the lowest possible temperature: 0 K, which is −273 °C. At absolute zero the particles have the least possible kinetic energy.'});
PL.word({id:'boyles-law',w:'Boyle’s law',say:'BOYLZ LAW',room:'2.1',
  mean:'A rule for gases. Squash a gas into half the space and its {{pressure}} doubles, if its temperature stays the same.',
  ex:'Boyle’s law explains why a bicycle pump gets harder to push.',
  root:'Named after Robert Boyle, a scientist who studied gases in the 1600s.',
  ur:'بوائل کا قانون',
  formal:'For a fixed mass of gas at constant temperature, pressure × volume is constant: pV = constant. So p₁V₁ = p₂V₂. A graph of p against V is a curve; a graph of p against 1/V is a straight line through the origin.'});
PL.word({id:'microscopic',w:'microscopic',say:'my-kruh-SKOP-ik',room:'2.1',
  mean:'Too small to see with just your eyes. You need a microscope to see it.',
  ex:'Dust mites are microscopic, so we cannot see them without a microscope.',
  root:'"Micro" means small and "scope" means to look at. Both come from Greek words.',
  ur:'خوردبینی',
  formal:'Too small to be seen without a microscope, for example a smoke particle or a pollen grain. A microscopic particle is made of millions of atoms, so it is much bigger than a single atom or molecule.'});
PL.word({id:'suspension',w:'suspension',say:'suh-SPEN-shun',room:'2.1',
  mean:'Tiny bits of stuff floating about in a liquid or a gas, like smoke in a room or dust in the air.',
  ex:'The smoke in the room is a suspension of tiny bits floating in the air.',
  formal:'A mixture in which microscopic particles of a solid (or a liquid) float in a gas or liquid without dissolving, for example smoke particles in air or pollen grains in water.'});
PL.word({id:'molecule',w:'molecule',say:'MOL-ih-kyool',room:'2.1',
  mean:'A tiny group of {{atom|atoms}} joined together. The air we breathe and the water we drink are made of molecules.',
  ex:'Air is full of fast-moving molecules that we cannot see.',
  mix:['atom'],mixNote:'An atom is one tiny building block. A molecule is two or more atoms joined together.',
  ur:'سالمہ',
  formal:'A group of two or more atoms bonded together. Molecules of a gas or liquid are very small and light, so they can push around a much bigger microscopic particle. In the kinetic model the particles are atoms or molecules.'});
PL.word({id:'brownian-motion',w:'Brownian motion',say:'BROW-nee-un MOH-shun',room:'2.1',
  mean:'The jiggly, zig-zag dance of a tiny speck that is being bumped by invisible {{molecule|molecules}}.',
  ex:'Under a microscope, we saw Brownian motion in the smoke.',
  root:'Named after Robert Brown, a Scottish plant scientist who saw pollen grains jiggling in water in 1827.',
  ur:'براؤنی حرکت',
  formal:'Brownian motion is the random motion of microscopic particles in a suspension. It is caused by random collisions with the much smaller, lighter and faster molecules of the gas or liquid. It is evidence for the kinetic particle model.'});

/* =================== WORDS: room 2.2 =================== */
PL.word({id:'expansion',w:'expansion',say:'ik-SPAN-shun',room:'2.2',
  mean:'When something gets bigger because it gets hotter. Solids, liquids and gases all expand when they are heated.',
  ex:'The expansion of the metal rail made it press against the next rail.',
  mix:['contraction'],mixNote:'Expansion is getting bigger when heated. Contraction is getting smaller when cooled.',
  root:'From Latin "expandere", which means "to spread out".',ur:'پھیلاؤ',
  formal:'Thermal expansion: the increase in volume (or length) of a solid, liquid or gas when its temperature rises, at constant pressure. For the same temperature rise, gases expand much more than liquids, and liquids expand more than solids.'});
PL.word({id:'contraction',w:'contraction',say:'kun-TRAK-shun',room:'2.2',
  mean:'When something gets smaller because it gets colder. It is the opposite of {{expansion}}.',
  ex:'Contraction made the long metal bridge a little shorter on a frosty night.',
  mix:['expansion'],mixNote:'Contraction is getting smaller when cooled. Expansion is getting bigger when heated.',
  root:'From Latin "contrahere", which means "to draw together".',ur:'سکڑاؤ',
  formal:'The decrease in volume (or length) of a material when its temperature falls.',
  mixQ:[{s:'In the cool evening the hot rail got a little shorter. That is ___ .',a:'contraction',b:'expansion',ans:'a',why:'Getting smaller as it cools is contraction.'}]});
PL.word({id:'thermometer',w:'thermometer',say:'thur-MOM-ih-tur',room:'2.2',
  mean:'A tool that measures {{temperature}}. In many thermometers a coloured liquid grows up a thin tube as it gets hotter.',
  ex:'The nurse put a thermometer under my arm.',
  mix:['temperature'],mixNote:'A thermometer is the tool. Temperature is the number it shows.',
  root:'"Thermo" means heat and "meter" means a measurer. Both come from Greek words, "thermos" and "metron".',ur:'تھرمامیٹر',
  formal:'A liquid-in-glass thermometer works by thermal expansion: the liquid expands along a narrow tube, and the length of the liquid column is read against a scale.',
  mixQ:[{s:'Dad used a ___ to check how hot the milk was.',a:'thermometer',b:'temperature',ans:'a',why:'A thermometer is the tool. Temperature is the number it shows.'}]});
PL.word({id:'bimetallic-strip',w:'bimetallic strip',say:'by-meh-TAL-ik STRIP',room:'2.2',
  mean:'Two different metals stuck together in a strip. It bends when it gets hot, because one metal expands more.',
  ex:'The bimetallic strip bent when the toaster got hot.',
  root:'"Bi" means two. "Metallic" means made of metal.',
  formal:'Two strips of different metals joined together. When heated, the metal that expands more is on the outside of the curve, so the strip bends. It is used in simple thermostats, which switch a heater off when it gets too hot.'});
PL.word({id:'thermal-energy',w:'thermal energy',say:'THUR-mul EN-ur-jee',room:'2.2',
  mean:'The {{energy}} that flows from a hot thing to a colder thing. In everyday talk we call it heat.',
  ex:'Thermal energy flowed from the hot tea into my cold hands.',
  mix:['temperature'],mixNote:'Thermal energy is energy that moves. Temperature is how hot something is.',
  ur:'حرارتی توانائی',
  formal:'Thermal energy (heat) is energy transferred from a place at a higher temperature to a place at a lower temperature. It is measured in joules (J).',
  mixQ:[{s:'The energy that flows from the hot tea into the cold cup is called ___ .',a:'thermal-energy',b:'temperature',ans:'a',why:'Thermal energy is the energy that moves. Temperature is just how hot something is.'}]});
PL.word({id:'internal-energy',w:'internal energy',say:'in-TUR-nul EN-ur-jee',room:'2.2',
  mean:'All the {{energy}} stored inside something by its moving {{particle|particles}}. Heat something up and its internal energy goes up.',
  ex:'The hot soup has more internal energy than the cold soup.',
  formal:'The total kinetic energy and potential energy of all the particles in an object. A rise in the temperature of an object increases its internal energy, because the average kinetic energy of its particles increases.'});
PL.word({id:'specific-heat-capacity',w:'specific heat capacity',say:'spuh-SIF-ik HEET kuh-PASS-ih-tee',room:'2.2',
  mean:'How much {{energy}} it takes to warm up 1 {{kilogram}} of something by 1 degree. Water needs a lot!',
  ex:'Water has a high specific heat capacity, so it warms up slowly.',
  ur:'مخصوص حرارتی گنجائش',
  formal:'The energy required per unit mass per unit temperature increase: c = ΔE ÷ (m Δθ), where Δ (delta) means "change in". Unit: joule per kilogram per degree Celsius, J/(kg °C). For water, c = 4200 J/(kg °C).'});
PL.word({id:'melting',w:'melting',say:'MEL-ting',room:'2.2',
  mean:'When a {{solid}} turns into a {{liquid}} because it is hot enough, like ice turning into water.',
  ex:'The ice cream was melting in the sun.',
  mix:['freezing'],mixNote:'Melting is solid to liquid. Freezing is liquid to solid.',
  ur:'پگھلنا',
  formal:'Melting: a solid changes to a liquid at its melting point. Energy is supplied but the temperature stays constant while the solid melts. For pure water the melting point is 0 °C at standard atmospheric pressure.',
  mixQ:[{s:'The ice cream turned into a puddle by ___ .',a:'melting',b:'freezing',ans:'a',why:'Solid to liquid is melting.'}]});
PL.word({id:'freezing',w:'freezing',say:'FREE-zing',room:'2.2',
  mean:'When a {{liquid}} turns into a {{solid}} because it gets cold enough, like water turning into ice.',
  ex:'The puddle was freezing on the cold winter night.',
  mix:['melting'],mixNote:'Freezing is liquid to solid. Melting is solid to liquid.',
  ur:'جمنا',
  formal:'Freezing (also called solidification): a liquid changes to a solid at its freezing point, which is the same temperature as its melting point (0 °C for pure water). The particles slow down and settle into a regular pattern, and energy is given out. The temperature stays constant while the liquid freezes.',
  mixQ:[{s:'Water in the freezer turns into ice by ___ .',a:'freezing',b:'melting',ans:'a',why:'Liquid to solid is freezing.'}]});
PL.word({id:'boiling',w:'boiling',say:'BOY-ling',room:'2.2',
  mean:'When a {{liquid}} gets so hot that bubbles of {{gas}} form inside it and rise to the top.',
  ex:'The water in the pan was boiling and making steam.',
  mix:['evaporation'],mixNote:'Boiling is fast and happens all through the liquid. Evaporation is slow and happens only at the surface.',
  ur:'ابلنا',
  formal:'Boiling: a liquid changes to a gas throughout the liquid, with bubbles of vapour forming inside it, at its boiling point. Energy is supplied but the temperature stays constant while the liquid boils. Pure water boils at 100 °C at standard atmospheric pressure.',
  mixQ:[{s:'Big bubbles are rising all through the water in the pan. It is ___ .',a:'boiling',b:'evaporation',ans:'a',why:'Bubbles forming all through the liquid mean boiling.'}]});
PL.word({id:'condensation',w:'condensation',say:'kon-den-SAY-shun',room:'2.2',
  mean:'When a {{gas}} cools and turns back into a {{liquid}}, like the drops on the outside of a cold glass.',
  ex:'Condensation made drops of water on the cold window.',
  root:'From Latin "condensare", which means "to make thick or dense".',ur:'تکثیف',
  formal:'Condensation: a gas (vapour) changes to a liquid when it is cooled. The particles slow down, move closer together and attract each other, and energy is given out. It is the opposite of evaporation and boiling.'});
PL.word({id:'latent-heat',w:'latent heat',say:'LAY-tunt HEET',room:'2.2',
  mean:'The hidden {{energy}} that goes into changing state, like melting ice, without changing the temperature.',
  ex:'Latent heat is needed to turn boiling water into steam.',
  root:'"Latent" comes from the Latin word "latere", which means "to be hidden".',
  formal:'Latent heat is the energy absorbed or released when a substance changes state at constant temperature. The energy is used to pull the particles apart (or is given out as they come together), not to speed them up, so the temperature does not change.'});
PL.word({id:'melting-point',w:'melting point',say:'MEL-ting POINT',room:'2.2',
  mean:'The exact temperature at which a {{solid}} melts. The melting point of ice is 0 degrees Celsius.',
  ex:'Butter has a lower melting point than candle wax, so it melts in a warm hand.',
  mix:['boiling-point'],mixNote:'Melting point is where a solid turns to liquid. Boiling point is where a liquid turns to gas.',
  ur:'نقطۂ پگھلاؤ',
  formal:'The temperature at which a solid melts (the same as the freezing point of the liquid). For pure water at standard atmospheric pressure, the melting point is 0 °C.'});
PL.word({id:'boiling-point',w:'boiling point',say:'BOY-ling POINT',room:'2.2',
  mean:'The exact temperature at which a {{liquid}} boils. Water has a boiling point of 100 degrees Celsius.',
  ex:'Cooking oil has a much higher boiling point than water.',
  mix:['melting-point'],mixNote:'Boiling point is where a liquid turns to gas. Melting point is where a solid turns to liquid.',
  ur:'نقطۂ ابال',
  formal:'The temperature at which a liquid boils. For pure water at standard atmospheric pressure, the boiling point is 100 °C. The boiling point is higher if the pressure is higher (as in a pressure cooker).'});
PL.word({id:'evaporation',w:'evaporation',say:'ee-vap-or-AY-shun',room:'2.2',
  mean:'When the fastest {{particle|particles}} escape from the top of a {{liquid}}. The liquid slowly dries up and gets cooler.',
  ex:'Evaporation dried the wet clothes on the washing line.',
  mix:['boiling'],mixNote:'Evaporation is slow, only at the surface, and happens at any temperature. Boiling is fast, all through the liquid, at the boiling point.',
  root:'From Latin "e", which means "out", and "vapor", which means "steam". Evaporation is "steaming out".',ur:'تبخیر',
  formal:'Evaporation: the escape of more-energetic particles from the surface of a liquid, at any temperature below the boiling point. The particles that stay behind have less average kinetic energy, so evaporation cools the liquid. It is faster at a higher temperature, with a larger surface area and with moving air.',
  mixQ:[{s:'A wet towel dries slowly on the line by ___ .',a:'boiling',b:'evaporation',ans:'b',why:'It dries quietly from the surface without getting hot. That is evaporation.'}]});
PL.word({id:'vapour',w:'vapour',say:'VAY-per',room:'2.2',
  mean:'A {{gas}} that has just come from a liquid. The air above a puddle holds water vapour.',
  ex:'The water vapour rising from the dish is invisible.',
  ur:'بخارات',
  formal:'The gaseous state of a substance that is normally a liquid at room temperature, for example water vapour. (The white cloud above a kettle is not vapour but tiny drops of liquid water that have condensed.)'});
PL.word({id:'surface-area',w:'surface area',say:'SUR-fiss AIR-ee-uh',room:'2.2',
  mean:'How much surface something has. A wide plate has a bigger surface area than a tall glass of the same water.',
  ex:'A wide plate has a bigger surface area than a tall glass.',
  ur:'سطحی رقبہ',
  formal:'The total area of the outside surface of an object, measured in square metres (m²). A larger surface area increases the rate of evaporation, and it increases the rate at which an object emits thermal radiation.'});

/* =================== WORDS: room 2.3 =================== */
PL.word({id:'conduction',w:'conduction',say:'kon-DUK-shun',room:'2.3',
  mean:'Heat travelling through a {{solid}}, from one {{particle}} to the next, without the stuff itself moving along.',
  ex:'Conduction carried the heat along the spoon to my fingers.',
  mix:['convection','thermal-radiation'],mixNote:'Conduction is heat passing along through a solid. Convection is a liquid or gas carrying heat as it moves.',
  root:'From Latin "conducere", which means "to lead together".',ur:'ایصال',
  formal:'Conduction: the transfer of thermal energy through a material without the material moving. In all solids it happens when vibrating atoms or molecules (lattice vibrations) pass energy on to their neighbours. In metals, free (delocalised) electrons also carry energy through the metal, so metals are very good conductors. Gases and most liquids conduct badly because their particles are not held in a lattice and collide less often (in a gas they are far apart), so energy is passed on slowly.',
  mixQ:[{s:'The handle of a metal spoon in hot soup gets hot by ___ .',a:'conduction',b:'convection',ans:'a',why:'Heat passes along the solid spoon from particle to particle. That is conduction.'}]});
PL.word({id:'thermal-conductor',w:'thermal conductor',say:'THUR-mul kun-DUK-tur',room:'2.3',
  mean:'A material that lets heat flow through it easily. Metals are very good ones.',
  ex:'A metal spoon is a good thermal conductor.',
  mix:['thermal-insulator'],mixNote:'A conductor lets heat flow easily. An insulator slows heat down.',
  ur:'حرارتی موصل',
  formal:'A material that transfers thermal energy well, for example a metal. Copper is a better thermal conductor than iron. Materials such as glass lie in between good conductors and good insulators.',
  mixQ:[{s:'A copper pan is a good ___ , so it heats up fast.',a:'thermal-conductor',b:'thermal-insulator',ans:'a',why:'Copper lets heat flow through easily.'}]});
PL.word({id:'thermal-insulator',w:'thermal insulator',say:'THUR-mul IN-suh-lay-tur',room:'2.3',
  mean:'A material that does not let heat flow through easily, like wood, wool or plastic.',
  ex:'Wool is a good thermal insulator, so it keeps you warm.',
  mix:['thermal-conductor'],mixNote:'An insulator slows heat down. A conductor lets heat flow easily.',
  root:'"Insula" is Latin for "island". An insulator keeps the heat stuck on its own little island.',ur:'حرارتی عازل',
  formal:'A material that is a poor conductor of thermal energy, for example wood, plastic, wool, and gases such as air. Many solids conduct better than a good insulator but less well than a good conductor.',
  mixQ:[{s:'The wooden handle of the pan stays cool because wood is a ___ .',a:'thermal-insulator',b:'thermal-conductor',ans:'a',why:'Wood does not let heat flow through easily.'}]});
PL.word({id:'convection',w:'convection',say:'kon-VEK-shun',room:'2.3',
  mean:'Heat travelling when warm liquid or {{gas}} rises, and cooler liquid or gas sinks to take its place.',
  ex:'Convection makes the warm air rise above the heater.',
  mix:['conduction'],mixNote:'Convection needs a liquid or gas that can flow. Conduction is how heat passes through a solid.',
  root:'From Latin "convehere", which means "to carry together". The moving liquid or gas carries the heat along.',ur:'حمل',
  formal:'Convection: the transfer of thermal energy in liquids and gases by the movement of the fluid itself. When a fluid is heated it expands, becomes less dense and rises. Cooler, denser fluid sinks to take its place. Convection cannot happen in solids.',
  mixQ:[{s:'Warm air rising above a heater is carrying heat by ___ .',a:'convection',b:'conduction',ans:'a',why:'The moving air itself carries the heat. That is convection.'}]});
PL.word({id:'convection-current',w:'convection current',say:'kon-VEK-shun KUR-unt',room:'2.3',
  mean:'The loop of moving air or liquid that carries heat. The warm part goes up and the cool part comes down.',
  ex:'A convection current carried warm water up to the top of the pan.',
  formal:'The circulating flow of a liquid or gas, caused by differences in density: the heated, less dense fluid rises, then it cools, becomes denser and sinks, completing the loop.'});
PL.word({id:'radiator',w:'radiator',say:'RAY-dee-ay-tur',room:'2.3',
  mean:'A metal part that gives out heat to the air. A car has one to stop its engine getting too hot.',
  ex:'The radiator in the car stops the engine from getting too hot.',ur:'ریڈی ایٹر',
  formal:'A device with a large surface area that transfers thermal energy to its surroundings. A room radiator mainly heats the air next to it, and convection carries the heat around the room. A car radiator has thin metal fins; hot coolant flows through it and air flowing past carries the energy away.'});
PL.word({id:'thermal-radiation',w:'thermal radiation',say:'THUR-mul ray-dee-AY-shun',room:'2.3',
  mean:'Heat that travels as invisible {{infrared}} rays, even through empty space. All things give it out.',
  ex:'We feel thermal radiation from the Sun on our faces.',
  mix:['conduction','convection'],mixNote:'Radiation is the only one of the three that needs no stuff at all to travel through.',
  ur:'حرارتی اشعاع',
  formal:'Thermal radiation is infrared radiation, part of the electromagnetic spectrum. All objects emit it. It needs no medium, so it can travel through a vacuum. The hotter an object, the more radiation it emits.',
  mixQ:[{s:'Heat from the Sun reaches the Earth across empty space by ___ .',a:'thermal-radiation',b:'conduction',ans:'a',why:'Conduction needs touching particles. Radiation can cross empty space.'}]});
PL.word({id:'absorber',w:'absorber',say:'ab-ZOR-bur',room:'2.3',
  mean:'A surface that takes in the heat rays that hit it. Dull black surfaces are the best absorbers.',
  ex:'A black T-shirt is a better absorber of sunshine than a white one.',
  mix:['emitter'],mixNote:'An absorber takes heat rays in. An emitter sends heat rays out.',
  formal:'A good absorber of infrared radiation takes in most of the radiation that hits it. Dull black surfaces are the best absorbers. Shiny and white surfaces are poor absorbers because they reflect most of the radiation.'});
PL.word({id:'emitter',w:'emitter',say:'ee-MIT-ur',room:'2.3',
  mean:'A surface that gives out lots of heat rays. Dull black surfaces are the best emitters.',
  ex:'The black pot is a good emitter, so it cools down quickly.',
  mix:['absorber'],mixNote:'An emitter sends heat rays out. An absorber takes heat rays in.',
  formal:'A good emitter gives out a lot of infrared radiation at a given temperature. Dull black surfaces are the best emitters; shiny and white surfaces are poor emitters. A good absorber of radiation is also a good emitter.',
  mixQ:[{s:'A hot black pot sends out lots of heat rays, so it is a good ___ .',a:'emitter',b:'absorber',ans:'a',why:'Sending heat rays out makes it an emitter.'}]});
PL.word({id:'vacuum-flask',w:'vacuum flask',say:'VAK-yoom FLAHSK',room:'2.3',
  mean:'A bottle with two walls and no air between them. It keeps hot drinks hot and cold drinks cold.',
  ex:'Her vacuum flask kept the chai hot all morning.',
  formal:'A vacuum flask reduces energy transfer by all three methods. The vacuum between the double walls stops conduction and convection. The shiny silvered surfaces reflect radiation and are poor emitters. The stopper is a thermal insulator.'});
PL.word({id:'thermal-balance',w:'thermal balance',say:'THUR-mul BAL-unts',room:'2.3',
  mean:'When the heat coming in equals the heat going out, so the temperature stays the same.',
  ex:'The Earth stays in thermal balance when the energy it gets equals the energy it gives out.',
  formal:'An object is at a constant temperature when the rate at which it receives energy equals the rate at which it transfers energy away. If it receives energy faster than it loses energy, its temperature rises. If it receives energy more slowly than it loses it, its temperature falls.'});
PL.word({id:'greenhouse-gas',w:'greenhouse gas',say:'GREEN-howss GASS',room:'2.3',
  mean:'A {{gas}} in the air, such as carbon dioxide, that traps some heat and keeps the Earth warmer.',
  ex:'Carbon dioxide is a greenhouse gas.',
  ur:'گرین ہاؤس گیس',
  formal:'A gas in the atmosphere, for example carbon dioxide, methane or water vapour, that absorbs infrared radiation emitted from the Earth’s surface and sends some of it back towards the surface.'});
PL.word({id:'greenhouse-effect',w:'greenhouse effect',say:'GREEN-howss ih-FEKT',room:'2.3',
  mean:'Some gases in the air let sunshine in but slow down the heat leaving, so the Earth stays warmer.',
  ex:'The greenhouse effect keeps the Earth warm enough for living things.',
  ur:'گرین ہاؤس اثر',
  formal:'The greenhouse effect: greenhouse gases absorb some of the infrared radiation emitted by the Earth’s surface, so less energy escapes to space and the surface is warmer than it would otherwise be. More greenhouse gas means a higher average temperature.'});

/* =================== DISCOVERIES: room 2.1 =================== */
PL.disc({id:'particle-party',room:'2.1',icon:'🎉',title:'The Particle Party',minutes:9,
  words:['particle','solid','liquid','gas','kinetic-model','temperature'],
  cover:['2.1.1','2.1.2','2.1.3','2.1.4','2.1.8'],
  spark:'Imagine a party with 30 tiny guests, far too small to see. Turn the <b>heat dial</b> and watch how the guests behave. Do they sit in rows, mingle, or run wild? Can you make a calm party, then a wild one?',
  sim:function(api){
    var st=api.state;st.h=15;st.state='solid';st.vg=false;st.msg='';st.msgT=0;st.avg=0;st.k=1;
    var N=30,X0=20,X1=196,Y0=58,Y1=326,SP=19.5,RP=9,P=[],i;
    function home(k){var r=Math.floor(k/6),c=k%6;return {x:108-2.75*SP+(c+.5*(r%2))*SP,y:Y1-RP-3-r*SP*.866};}
    for(i=0;i<N;i++){var hm=home(i);P.push({x:hm.x,y:hm.y,vx:0,vy:0,hx:hm.x,hy:hm.y});}
    function stateOf(h){return h<30?'solid':(h<70?'liquid':'gas');}
    function gauss(){return (R()+R()+R()-1.5)*2;}
    function assign(){
      var s=P.slice().sort(function(a,b){return b.y-a.y;});
      for(var r=0;r<5;r++){s.slice(r*6,r*6+6).sort(function(a,b){return a.x-b.x;}).forEach(function(p,c){var q=home(r*6+c);p.hx=q.x;p.hy=q.y;});}
    }
    var NAMES={'solid>liquid':'melting','liquid>solid':'freezing','liquid>gas':'boiling','gas>liquid':'condensation','solid>gas':'melting, then boiling','gas>solid':'condensation, then freezing'};
    var TELL={'melting':'Melting! The neat rows break up and the particles start to slide.','freezing':'Freezing! The particles slow down and lock into neat rows.',
      'boiling':'Boiling! The particles fly apart and zoom around.','condensation':'Condensation! The particles slow down and gather together again.'};
    var SAY={solid:'Solid: the particles sit in neat rows and only wiggle on the spot.',liquid:'Liquid: the particles still touch, but they slide past each other.',gas:'Gas: the particles are far apart and zoom about in every direction.'};
    var INFO={solid:['neat rows','tiny gaps','wiggle only'],liquid:['jumbled','tiny gaps','slide past'],gas:['scattered','big gaps','zoom around']};
    api.slider('🔥 Heat dial',0,100,15,1,function(v){st.h=v;},function(v){return v<30?'cold':(v<70?'warm':'hot');});
    api.slowBtn();
    function step(h){
      var sg=st.state,a,b,p,q;
      if(sg==='solid')st.k=Math.min(1,st.k+h/.7);
      var A=.4+1.4*clamp(st.h/30,0,1),c=4+(1-st.k)*8,KK=220*st.k,sig=A*Math.sqrt(2*4*220);
      var G=sg==='liquid'?320:0,vt=sg==='liquid'?45+45*(st.h-30)/40:150+130*(st.h-70)/30,rest=sg==='gas'?1:.5;
      for(a=0;a<N;a++){
        p=P[a];
        if(sg==='solid'){
          p.vx+=(-KK*(p.x-p.hx)-c*p.vx)*h+sig*Math.sqrt(h)*gauss()*st.k;
          p.vy+=(-KK*(p.y-p.hy)-c*p.vy)*h+sig*Math.sqrt(h)*gauss()*st.k;
        }else p.vy+=G*h;
      }
      for(a=0;a<N;a++){p=P[a];for(b=a+1;b<N;b++){
        q=P[b];var dx=q.x-p.x,dy=q.y-p.y,d2=dx*dx+dy*dy;
        if(d2<4*RP*RP&&d2>1e-6){var d=Math.sqrt(d2),f=3200*(2*RP-d)*h/d;p.vx-=dx*f;p.vy-=dy*f;q.vx+=dx*f;q.vy+=dy*f;}
      }}
      for(a=0;a<N;a++){
        p=P[a];
        if(sg!=='solid'){
          var sp=Math.sqrt(p.vx*p.vx+p.vy*p.vy);
          if(sp<1e-3){var an=R()*6.283;p.vx=Math.cos(an)*vt;p.vy=Math.sin(an)*vt;}
          else{var ns=sp+(vt-sp)*Math.min(1,3.5*h);p.vx*=ns/sp;p.vy*=ns/sp;}
        }
        p.x+=p.vx*h;p.y+=p.vy*h;
        if(p.x<X0+RP){p.x=X0+RP;p.vx=Math.abs(p.vx)*rest;}
        if(p.x>X1-RP){p.x=X1-RP;p.vx=-Math.abs(p.vx)*rest;}
        if(p.y<Y0+RP){p.y=Y0+RP;p.vy=Math.abs(p.vy)*rest;}
        if(p.y>Y1-RP){p.y=Y1-RP;p.vy=-Math.abs(p.vy)*rest;}
      }
    }
    api.onTick(function(dt){
      var ns=stateOf(st.h);
      if(ns!==st.state){
        var key=st.state+'>'+ns;
        if(ns==='solid'){assign();st.k=0;}
        st.msg=NAMES[key]||'';st.msgT=3.2;st.state=ns;
        if(ns==='gas')st.vg=true;
      }
      if(st.msgT>0)st.msgT-=dt;
      var n=Math.max(1,Math.ceil(dt/.01)),h=dt/n,s;
      for(s=0;s<n;s++)step(h);
      var sum=0;P.forEach(function(p){sum+=Math.sqrt(p.vx*p.vx+p.vy*p.vy);});
      st.avg+=(sum/N-st.avg)*Math.min(1,5*dt);
      api.caption(st.msgT>0&&TELL[st.msg]?TELL[st.msg]:SAY[st.state]);
    });
    api.onDraw(function(){
      skyBg();
      var sg=st.state,col=sg==='solid'?'#8ccbf2':(sg==='liquid'?'#4a93d6':'#f0a050'),edge=sg==='solid'?'#3f87c9':(sg==='liquid'?'#245f9a':'#c0701f');
      rr2(X0-8,Y0-8,X1-X0+16,Y1-Y0+16,14);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fill();ctx.strokeStyle='#9db8cf';ctx.lineWidth=4;ctx.stroke();
      ctx.fillStyle='#c9a46a';rr2(X0-12,Y0-18,X1-X0+24,12,5);ctx.fill();
      P.forEach(function(p){circ(p.x,p.y,RP,col,edge,2);dot(p.x-3,p.y-3,2.4,'rgba(255,255,255,.7)');});
      txt(sg==='solid'?'🧊 SOLID':(sg==='liquid'?'💧 LIQUID':'🌫️ GAS'),108,38,22,'#17395c','center');
      panel(214,50,298,166);
      var rows=['Pattern','Gaps','Moving'],v=INFO[sg];
      for(var r=0;r<3;r++){txt(rows[r],230,84+r*50,18,'#b87a14');txt(v[r],230,106+r*50,20,'#17395c');}
      txt('Speed of the particles',214,246,18,'#17395c');
      rr2(214,256,298,20,10);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
      var w=clamp(st.avg/280,0,1)*290;if(w>6){rr2(218,260,w,12,6);ctx.fillStyle=st.h<30?'#6fb1e6':(st.h<70?'#4a93d6':'#e2574c');ctx.fill();}
      if(st.msgT>0&&st.msg){panel(214,288,298,40,'rgba(255,243,223,.96)','#e2b06a');txt('➜ '+st.msg+'!',226,316,22,'#9a5a10');}
    });
  },
  reveal:'Those tiny guests are called {{particle|particles}}. Everything around you is made of them!\n\nWhen the party is cold, the particles sit in neat rows and only wiggle. That is a {{solid}}. Warmer, and they still touch but slide past each other. That is a {{liquid}}. Very hot, and they zoom about, far apart. That is a {{gas}}.\n\nThis idea has a name: the {{kinetic-model|kinetic particle model}}. "Kinetic" means moving. The hotter something is, the faster its particles move. The {{temperature}} tells us how hot it is.',
  story:{title:'The Day the Ice Ran Away',text:'It was the hottest day of the summer, and the electricity went off. Load-shedding again!\n\n“My freezer!” cried Khala Zara. Inside sat a giant block of ice, saved for the Eid kulfi.\n\nBy teatime the ice had gone. In its place was a puddle, and Biscuit the cat was drinking it.\n\n“Where did my ice RUN to?” wailed Sami.\n\n“Nowhere,” said Khala Zara, putting on her Wobble-o-Matic Particle Goggles. They were mostly old swimming goggles. “Inside the ice, the {{particle|particles}} sat in neat rows, like children at school assembly. They could only wiggle. That is a {{solid}}.”\n\n“Then the heat arrived,” said Noor dramatically, “like a naughty cousin at a wedding!”\n\n“Exactly! The particles wiggled harder, the rows fell apart, and they began to slide past each other. Now it is a {{liquid}}, so it flows into puddles.”\n\nMr Gurgle the pigeon fluffed his feathers. “Coo?”\n\n“And if we boil the puddle,” said Khala Zara, “the particles rush away from each other in every direction. That is a {{gas}}. It would fill the whole roof!”\n\n“Please don’t,” said Noor. “I have just washed my hair.”\n\nKhala Zara handed round mangoes. “Mangoes,” she said, “are a solid that needs no freezer.” Nobody argued.'},
  inside:{title:'Pattern, gaps and wiggles',text:'Scientists describe each state in three ways: the <b>arrangement</b> (the pattern), the <b>separation</b> (the gaps between the particles) and the <b>motion</b> (how they move).\n\n<b>Solid:</b> a regular pattern, particles touching, held in place by strong forces. They only vibrate on the spot.\n<b>Liquid:</b> a random jumble, particles still touching. They slide past each other.\n<b>Gas:</b> a random scatter, far apart. They move fast in all directions, and hardly pull on each other at all.\n\nHeating gives the particles more kinetic energy, so they move faster. Changes of state have names. Solid to liquid is {{melting}}, and liquid to solid is {{freezing}}. Liquid to gas is {{boiling}} or {{evaporation}}, and gas to liquid is {{condensation}}.\n\nWhat if? A gas can be squashed because its particles have lots of empty space between them. A solid cannot, because its particles already touch.'},
  challenge:{text:'First turn the dial up until the particles <b>fly free as a gas</b>. Then turn it all the way back down until they <b>lock into neat rows again</b>.',
    hint:'Slide the heat dial right to the end, watch the party go wild, then slide it all the way left.',
    check:function(api){var s=api.state;return !!s.vg&&s.state==='solid';}},
  checks:[
    {q:'In which state are the particles far apart and zooming about?',opts:['Solid','Liquid','Gas'],a:2,why:'Gas particles have big gaps between them and move fast in every direction.'},
    {q:'What do the particles in a solid do?',opts:['Sit in a pattern and wiggle on the spot','Fly around freely','Slide past each other'],a:0,why:'Strong forces hold solid particles in place, so they can only vibrate.'},
    {q:'What happens to the particles when we heat something up?',opts:['They stop moving','They move faster','They get bigger'],a:1,why:'More heat means more energy of movement, so the particles move faster.'}
  ],
  home:'Ask a grown-up to give you two cups of water: one cold and one warm from the tap (not hot). Put one drop of food colouring in each and do not stir. Which one spreads out faster? Why do you think so?',
  dinner:'You can smell biryani from the next room, but you cannot touch it from there. What must be travelling across the room, and why does it spread out?'});

PL.disc({id:'dancing-dust',room:'2.1',icon:'✨',title:'Dancing Dust',minutes:9,
  words:['microscopic','suspension','molecule','brownian-motion'],
  cover:['2.1.6','2.1.7','2.1.10'],
  spark:'A tiny speck of smoke floats in the air under a very strong microscope. It will not keep still! It jiggles and zig-zags all by itself. What is pushing it? Press the <b>eye button</b> to find out.',
  sim:function(api){
    var st=api.state;st.T=2;st.rs=11;st.show=false;st.bumps=0;st.reached=false;st.dist=0;
    var VX0=10,VY0=50,VX1=510,VY1=328,NM=340,RM=3.5,GX=462,GY=98,GR=26,M=[],i,trail=[],acc=0;
    var sk={x:260,y:190,vx:0,vy:0};
    function vm(T){return 70*T+60;}
    for(i=0;i<NM;i++){var an=R()*6.283,sp=vm(st.T)*(.45+R()*1.1);M.push({x:VX0+RM+R()*(VX1-VX0-2*RM),y:VY0+RM+R()*(VY1-VY0-2*RM),vx:Math.cos(an)*sp,vy:Math.sin(an)*sp});}
    function recentre(){sk.x=260;sk.y=190;sk.vx=0;sk.vy=0;trail=[];st.dist=0;}
    api.slider('🌡️ Hot or cold',1,4,2,.1,function(v){var f=vm(v)/vm(st.T);M.forEach(function(m){m.vx*=f;m.vy*=f;});st.T=v;},function(v){return v<1.8?'cool air':(v<3?'warm air':'hot air');});
    api.slider('⚫ Size of the speck',6,22,11,1,function(v){st.rs=v;sk.x=clamp(sk.x,VX0+v,VX1-v);sk.y=clamp(sk.y,VY0+v,VY1-v);},function(v){return v<10?'tiny':(v<17?'small':'big');});
    api.button('👁 Show or hide the invisible molecules',function(){st.show=!st.show;});
    api.button('🎯 Speck back to the middle',recentre);
    api.slowBtn();
    function step(h){
      var a,m,dx,dy,d,nx,ny,mass=(st.rs/RM)*(st.rs/RM),R2=st.rs+RM;
      for(a=0;a<NM;a++){
        m=M[a];m.x+=m.vx*h;m.y+=m.vy*h;
        if(m.x<VX0+RM){m.x=VX0+RM;m.vx=Math.abs(m.vx);}
        if(m.x>VX1-RM){m.x=VX1-RM;m.vx=-Math.abs(m.vx);}
        if(m.y<VY0+RM){m.y=VY0+RM;m.vy=Math.abs(m.vy);}
        if(m.y>VY1-RM){m.y=VY1-RM;m.vy=-Math.abs(m.vy);}
        dx=m.x-sk.x;dy=m.y-sk.y;d=Math.sqrt(dx*dx+dy*dy);
        if(d<R2&&d>1e-6){
          nx=dx/d;ny=dy/d;
          var vrel=(m.vx-sk.vx)*nx+(m.vy-sk.vy)*ny;
          if(vrel<0){var j=-2*vrel/(1+1/mass);m.vx+=j*nx;m.vy+=j*ny;sk.vx-=j*nx/mass;sk.vy-=j*ny/mass;st.bumps++;}
          m.x=sk.x+nx*R2;m.y=sk.y+ny*R2;
        }
      }
      sk.x+=sk.vx*h;sk.y+=sk.vy*h;
      if(sk.x<VX0+st.rs){sk.x=VX0+st.rs;sk.vx=Math.abs(sk.vx);}
      if(sk.x>VX1-st.rs){sk.x=VX1-st.rs;sk.vx=-Math.abs(sk.vx);}
      if(sk.y<VY0+st.rs){sk.y=VY0+st.rs;sk.vy=Math.abs(sk.vy);}
      if(sk.y>VY1-st.rs){sk.y=VY1-st.rs;sk.vy=-Math.abs(sk.vy);}
    }
    api.onTick(function(dt){
      var n=Math.max(1,Math.ceil(dt/.008)),h=dt/n,s;
      for(s=0;s<n;s++)step(h);
      acc+=dt;if(acc>.07){acc=0;trail.push({x:sk.x,y:sk.y});if(trail.length>170)trail.shift();}
      if(!st.reached&&Math.hypot(sk.x-GX,sk.y-GY)<GR){st.reached=true;api.caption('You did it! Bump by bump, the speck wandered all the way to the star.');}
      else if(!st.reached)api.caption(st.show?'The tiny molecules are invisible, but they keep bumping the speck from every side.':'You cannot see what is pushing the speck. Press the eye button!');
    });
    api.onDraw(function(){
      skyBg();
      txt('⚫ bumps: '+st.bumps,14,36,20,'#17395c');
      txt('⭐ wander to the star',506,36,18,'#b87a14','right');
      rr2(VX0,VY0,VX1-VX0,VY1-VY0,14);ctx.fillStyle='#16284a';ctx.fill();ctx.strokeStyle='#9db8cf';ctx.lineWidth=4;ctx.stroke();
      circ(GX,GY,GR,'rgba(255,214,102,.25)',st.reached?'#5fa84f':'#ffb64d',3);
      txt('⭐',GX,GY+9,26,'#ffd166','center');
      var k;
      if(st.show){ctx.fillStyle='rgba(127,214,255,.85)';for(k=0;k<NM;k++){ctx.beginPath();ctx.arc(M[k].x,M[k].y,RM,0,7);ctx.fill();}}
      if(trail.length>1){ctx.strokeStyle='rgba(255,182,77,.75)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(trail[0].x,trail[0].y);for(k=1;k<trail.length;k++)ctx.lineTo(trail[k].x,trail[k].y);ctx.lineTo(sk.x,sk.y);ctx.stroke();}
      circ(sk.x,sk.y,st.rs+5,'rgba(255,233,176,.25)');
      circ(sk.x,sk.y,st.rs,'#fff1c9','#ffb64d',2);
      if(st.show)txt('molecule',VX0+12,VY1-12,18,'#7fd6ff');
      txt('smoke speck',clamp(sk.x,70,450),sk.y-st.rs-10,18,'#ffe9b0','center');
    });
  },
  reveal:'Invisible air {{molecule|molecules}} are bumping the speck from every side. They are tiny, light and very fast. Each bump is a little push, so the speck jiggles and zig-zags.\n\nThe speck is {{microscopic}}: too small to see without a microscope, but far bigger than a molecule. Smoke floating in air is a {{suspension}}: tiny bits floating in a gas.\n\nThis zig-zag dance is called {{brownian-motion|Brownian motion}}. It is real evidence that the particles of gases and liquids are always moving.',
  story:{title:'The Fairies in the Milk',text:'Khala Zara’s old microscope had a crack in it and smelled faintly of cardamom.\n\n“Look at this, children,” she said, putting a drop of very watery milk on a glass slide. “Tiny blobs of fat float in it. Tell me what they do.”\n\nNoor peered in, and gasped. “They are dancing! Zig-zag, zig-zag, like sheep who have eaten too much sugar!”\n\n“Are they alive?” asked Sami.\n\n“No. Nothing feeds them and nothing steers them. Something is pushing them.”\n\n“Fairies?” whispered Noor, who had read far too many storybooks.\n\n“Water {{molecule|molecules}},” said Khala Zara. “Each one is far too small to see, but there are more than anyone could count, all rushing about. Each blob is {{microscopic}}, but it is still much bigger than a molecule. Imagine a huge beach ball at a cricket match, with the whole crowd bumping it from every side.”\n\n“So the ball jiggles about,” said Sami, “even though nobody is steering it!”\n\n“Exactly. It is called {{brownian-motion|Brownian motion}}. A bump from the left, two from the right, and off it zig-zags.”\n\nMr Gurgle landed on the microscope. “Coo!” The slide jumped and the milk dancers vanished.\n\n“Hmm,” said Khala Zara. “That is a bump I did not plan.”'},
  inside:{title:'Why the speck zig-zags',text:'One molecule is far too light to move a speck much. But air molecules move at hundreds of metres every second, and a speck is hit millions of times each second from all sides. At any moment a few more hit from one side than the other. That gives the speck a small, random push. Push after push makes a zig-zag path.\n\nTry the sliders. Hot air has faster molecules, so the bumps are harder and the speck dances more. A big speck is heavier, and bumps from all sides cancel out more, so it dances less.\n\nThe speck is made of millions of atoms, so it is much heavier than a single {{molecule}}. The air molecules are very small, light and fast. In a gas, the particles are atoms or molecules. A speck you can see through a microscope is not.\n\nNobody can see a molecule with an ordinary microscope. But we can see what the molecules do to the speck. That is evidence for the kinetic particle model.'},
  challenge:{text:'Bump the speck over to the <b>star ⭐</b> in the top right corner. You cannot push it yourself, so use the heat and the speck size to help!',
    hint:'Hot air and a tiny speck make it dance the most. Be patient: the speck moves at random, so it may take a while.',
    check:function(api){return !!api.state.reached;}},
  checks:[
    {q:'What is pushing the smoke speck around?',opts:['The speck is alive and swimming','Fast-moving molecules of the air','A tiny motor inside it'],a:1,why:'Invisible air molecules keep bumping the speck from all sides.'},
    {q:'Why does a big speck jiggle less than a tiny one?',opts:['It is colder','Bumps from the left cannot reach it','It is heavier, and the bumps from all sides cancel out more'],a:2,why:'A bigger, heavier speck is pushed less by each tiny bump, and the bumps from all sides mostly cancel out.'},
    {q:'What does Brownian motion show us?',opts:['Solids never get hot','Particles of liquids and gases are always moving','Smoke is a solid brick'],a:1,why:'The random dance is evidence that the particles in gases and liquids are in constant random motion.'}
  ],
  home:'Act it out! Put a big cushion in the middle of the floor. It is the speck. Everyone else is a molecule and gently pushes the cushion with a soft ball from different sides. Does the cushion zig-zag? What happens if only two people push?',
  dinner:'Nobody can see a molecule, even with a normal microscope. So how can we be sure that molecules are really there? What other things do we believe in even though we cannot see them?'});

PL.disc({id:'squeeze-box',room:'2.1',icon:'🚲',title:'Squeeze the Gas',minutes:10,
  words:['celsius','kelvin','absolute-zero','boyles-law'],
  cover:['2.1.4','2.1.5','2.1.9','2.1.11','2.1.12','2.1.13'],
  spark:'A bicycle pump is full of invisible gas. Squash the gas into a smaller space and watch the dial. Then heat the gas, or cool it right down. What does the dial do? Can you make it read zero?',
  sim:function(api){
    var st=api.state;st.V=30;st.TK=300;st.p=100;st.graph=0;st.hr=0;
    var CX0=26,CY0=156,CY1=256,N=36,RP=4.5,P=[],flash=[],hits=[],clk=0,i;
    for(i=0;i<N;i++){var an=R()*6.283;P.push({x:CX0+RP+R()*100,y:CY0+RP+R()*(CY1-CY0-2*RP),dx:Math.cos(an),dy:Math.sin(an),f:.5+R()});}
    function xp(){return CX0+st.V*4.2;}
    function base(){return 130*Math.sqrt(Math.max(0,st.TK)/300);}
    function press(){return 10*st.TK/st.V;}
    api.slider('🔧 Space for the gas',10,60,30,1,function(v){st.V=v;},function(v){return v+' cm³';});
    api.slider('🌡️ Temperature',-273,327,27,1,function(v){st.TK=v+273;},function(v){return v+' °C = '+(v+273)+' K';});
    api.button('📈 Switch the graph',function(){st.graph=1-st.graph;});
    api.slowBtn();
    function step(h){
      var b=base(),X1=xp()-RP,a,p;
      for(a=0;a<N;a++){
        p=P[a];var v=b*p.f;p.x+=p.dx*v*h;p.y+=p.dy*v*h;
        if(p.x<CX0+RP){p.x=CX0+RP;p.dx=Math.abs(p.dx);}
        if(p.y<CY0+RP){p.y=CY0+RP;p.dy=Math.abs(p.dy);}
        if(p.y>CY1-RP){p.y=CY1-RP;p.dy=-Math.abs(p.dy);}
        if(p.x>X1){p.x=X1;if(p.dx>0){p.dx=-p.dx;if(v>1){hits.push(clk);flash.push({y:p.y,t:.22,s:v});}}}
      }
    }
    api.onTick(function(dt){
      var n=Math.max(1,Math.ceil(dt/.008)),h=dt/n,s;
      for(s=0;s<n;s++){clk+=h;step(h);}
      while(hits.length&&hits[0]<clk-1)hits.shift();
      st.hr=hits.length;st.p=press();
      flash.forEach(function(f){f.t-=dt;});flash=flash.filter(function(f){return f.t>0;});
      api.caption(st.TK<=0?'Absolute zero! The particles have the least energy of movement, so they hardly hit the piston and the pressure is zero.':'p × V = '+Math.round(st.p*st.V)+(Math.abs(st.TK-300)<1?'. At a steady temperature, p × V stays the same however you squash the gas.':'. Change the temperature and p × V changes too.'));
    });
    api.onDraw(function(){
      skyBg();
      /* gauge */
      var cx=80,cy=92,rr=40,frac=clamp(st.p/600,0,1),ang=Math.PI+frac*Math.PI;
      ctx.beginPath();ctx.arc(cx,cy,rr,Math.PI,2*Math.PI);ctx.closePath();ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      for(var t=0;t<=6;t++){var aa=Math.PI+t/6*Math.PI;line2(cx+Math.cos(aa)*(rr-9),cy+Math.sin(aa)*(rr-9),cx+Math.cos(aa)*(rr-2),cy+Math.sin(aa)*(rr-2),'#17395c',2);}
      line2(cx,cy,cx+Math.cos(ang)*(rr-8),cy+Math.sin(ang)*(rr-8),'#e2574c',4);circ(cx,cy,5,'#17395c');
      txt('PRESSURE',cx,cy+22,18,'#46647f','center');
      txt('V = '+st.V+' cm³',144,62,20,'#17395c');
      txt('T = '+Math.round(st.TK)+' K',144,86,20,'#17395c');
      txt('p = '+Math.round(st.p)+' kPa',144,110,20,'#e2574c');
      txt('p × V = '+Math.round(st.p*st.V),144,134,20,'#245f9a');
      /* cylinder */
      var X=xp();
      rr2(CX0-8,CY0-8,300-CX0+16,CY1-CY0+16,10);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fill();ctx.strokeStyle='#7a8794';ctx.lineWidth=5;ctx.stroke();
      ctx.fillStyle='#d8e9f6';ctx.fillRect(CX0,CY0,X-CX0,CY1-CY0);
      ctx.fillStyle='#7a8794';ctx.fillRect(X,CY0-3,14,CY1-CY0+6);ctx.fillRect(X+14,(CY0+CY1)/2-5,44,10);rr2(X+58,(CY0+CY1)/2-22,12,44,5);ctx.fill();
      var hot=clamp((st.TK-100)/400,0,1),cool=clamp(1-st.TK/200,0,1);
      P.forEach(function(p){circ(p.x,p.y,RP,hot>.05?'#e8794a':(cool>.3?'#5aa9e6':'#f0a050'),'#fff',1.5);});
      flash.forEach(function(f){var a=f.t/.22,L=6+f.s/14;line2(X-1,f.y,X-1-L*a,f.y,'rgba(226,87,76,'+a+')',3);});
      txt('hits on the piston: '+st.hr+' each second',26,296,18,'#17395c');
      txt(st.graph?'Graph: more heat, more pressure':'Graph: more space, less pressure',26,322,18,'#46647f');
      /* graph */
      var gx=392,gy=44,gw=114,gh=150;
      axes(gx,gy,gw,gh,st.graph?'T (K)':'V (cm³)','p (kPa)',1,1);
      var k,px,py,first=true;
      ctx.strokeStyle='#3f87c9';ctx.lineWidth=3;ctx.beginPath();
      if(!st.graph){for(k=10;k<=60;k+=1){px=gx+k/60*gw;py=gy+gh-clamp(10*st.TK/k,0,600)/600*gh;if(first){ctx.moveTo(px,py);first=false;}else ctx.lineTo(px,py);}}
      else{for(k=0;k<=600;k+=20){px=gx+k/600*gw;py=gy+gh-clamp(10*k/st.V,0,600)/600*gh;if(first){ctx.moveTo(px,py);first=false;}else ctx.lineTo(px,py);}}
      ctx.stroke();
      var mx=st.graph?gx+clamp(st.TK,0,600)/600*gw:gx+st.V/60*gw,my=gy+gh-clamp(st.p,0,600)/600*gh;
      circ(mx,my,6,'#e2574c','#fff',2);
      if(st.graph)txt('0 K',gx-4,gy+gh+22,18,'#9a2a20','right');
    });
  },
  reveal:'When you squash the gas, its {{particle|particles}} have less room. They hit the walls more often, so the {{pressure}} goes up. Half the space makes double the pressure, if the temperature stays the same. This rule is called {{boyles-law|Boyle’s law}}.\n\nWhen the gas gets hotter, the particles move faster and hit harder, so the pressure goes up again.\n\nWe measure temperature in {{celsius|degrees Celsius}} or in {{kelvin}}. Kelvin starts at the coldest temperature there can be, called {{absolute-zero|absolute zero}}. There, the particles have the least energy of movement they can have, and the gas has no pressure at all.',
  story:{title:'The Football That Sulked',text:'Sami’s football had gone soft. “Pump it up!” said Khala Zara, handing him her bicycle pump, which she called Old Wheezy.\n\nSami pumped. Wheeze, wheeze. At first it was easy. Then it got harder and harder to push.\n\n“It is fighting me!” he panted.\n\n“Of course it is,” said Khala Zara. “You are squashing the air into a smaller space. The {{particle|particles}} have less room, so they bang against the walls more often. That means more {{pressure}}.”\n\n“Half the space, double the pressure,” said Noor, who had found {{boyles-law|Boyle’s law}} in a book and was very proud of it.\n\nThey left the ball on the sunny roof while they ate samosas. When Sami came back, it was as hard as a coconut.\n\n“We pumped too much!” he cried.\n\n“No,” said Khala Zara. “The Sun heated the air inside, so the particles moved faster and hit harder.” She wagged a finger. “Now imagine cooling it to {{absolute-zero|absolute zero}}. That is minus 273 {{celsius|degrees Celsius}}, or zero {{kelvin}}. The particles would have almost no energy of movement left. The pressure would drop to nothing.”\n\n“Please do not put my football in a freezer that cold,” said Sami.\n\n“Nobody owns one,” said Khala Zara.\n\nMr Gurgle hopped onto the hard ball to look wise. It bounced him straight off again. “COO!”'},
  inside:{title:'Counting the bumps',text:'Gas pressure comes from collisions. Each particle that hits a wall gives it a tiny push (a force). Millions of hits each second make a steady force. <b>Pressure = force ÷ area</b>: the force on each square of the wall.\n\n<b>Less space:</b> the same particles hit the walls more often, so the pressure goes up. For a fixed mass of gas at a constant temperature, <b>pV = constant</b>. Try it: 30 cm³ at 100 kPa gives 30 × 100 = 3000. Squash to 15 cm³ and p = 3000 ÷ 15 = 200 kPa. A graph of p against V is a curve that gets steeper as V gets small.\n\n<b>More heat:</b> faster particles hit harder and more often, so the pressure goes up. We must use kelvin: <b>T (in K) = θ (in °C) + 273</b>, so 27 °C is 300 K. At constant volume, pressure is proportional to the temperature in kelvin. A graph of p against T is a straight line through 0 K, which is −273 °C. That is absolute zero.'},
  challenge:{text:'Make the pressure <b>double</b>, to 200 kPa, <b>without</b> changing the temperature. Keep it at 300 K (27 °C).',
    hint:'Squashing the gas into half the space doubles the pressure. Leave the temperature slider alone. Which volume gives 200?',
    check:function(api){var s=api.state;return Math.abs(s.p-200)<6&&Math.abs(s.TK-300)<3;}},
  checks:[
    {q:'The same gas, at the same temperature, is squashed into half the space. What happens to its pressure?',opts:['It halves','It stays the same','It gets four times bigger','It doubles'],a:3,why:'Half the space means twice as many hits on each bit of wall, so double the pressure.'},
    {q:'A gas is at 27 °C. What is its temperature in kelvin?',opts:['27 K','246 K','300 K'],a:2,why:'Add 273: 27 + 273 = 300 K.'},
    {q:'What temperature is absolute zero?',opts:['−273 °C','0 °C','−100 °C'],a:0,why:'Absolute zero is 0 K, which is −273 °C. Nothing can be colder.'}
  ],
  home:'Ask a grown-up for a bicycle pump. Put your thumb over the end of the hose and push the handle in. Feel the air push back harder as you squash it. Does it spring back when you let go?',
  dinner:'Why do bicycle tyres feel harder on a hot afternoon? And what could happen to a sealed can of fizzy drink left on a hot roof?'});

/* =================== DISCOVERIES: room 2.2 =================== */
PL.disc({id:'stretch-and-grow',room:'2.2',icon:'📏',title:'Hot Things Grow',minutes:9,
  words:['expansion','contraction','thermometer','bimetallic-strip'],
  cover:['2.2.1','2.2.2','2.2.3'],
  spark:'A metal bar, a flask of coloured liquid and a flask of air sit side by side. Slide the heat up and down. Which one grows the most? Which one hardly changes at all?',
  sim:function(api){
    var st=api.state;st.T=20;st.maxT=20;st.cooled=false;
    var cx=[86,260,434],dots=[],i,tm=0;
    for(i=0;i<9;i++){var an=R()*6.283;dots.push({x:R()*30-15,y:R()*30-15,a:an});}
    api.slider('🔥 Temperature',-20,120,20,1,function(v){st.T=v;},function(v){return v+' °C';});
    api.slowBtn();
    function pcts(){var d=st.T-20;return {s:.0036*d,l:.11*d,g:((st.T+273)/293-1)*100};}
    function fmtp(p){var a=Math.abs(p);return (p<-0.004?'−':'+')+(a<1?a.toFixed(2):a.toFixed(1))+'%';}
    function flame(x,y,s){
      var f=1+.08*Math.sin(tm*14);
      ctx.fillStyle='#ff9b3d';ctx.beginPath();ctx.moveTo(x,y-34*s*f);ctx.quadraticCurveTo(x+18*s,y-10*s,x+11*s,y);ctx.quadraticCurveTo(x,y+8*s,x-11*s,y);ctx.quadraticCurveTo(x-18*s,y-10*s,x,y-34*s*f);ctx.fill();
      ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.moveTo(x,y-18*s*f);ctx.quadraticCurveTo(x+8*s,y-5*s,x+5*s,y);ctx.quadraticCurveTo(x,y+4*s,x-5*s,y);ctx.quadraticCurveTo(x-8*s,y-5*s,x,y-18*s*f);ctx.fill();
    }
    api.onTick(function(dt){
      tm+=dt;st.maxT=Math.max(st.maxT,st.T);
      if(st.maxT>=99&&st.T<=1)st.cooled=true;
      var sp=40+70*Math.sqrt(Math.max(0,st.T+273)/293);
      dots.forEach(function(d){d.x+=Math.cos(d.a)*sp*dt;d.y+=Math.sin(d.a)*sp*dt;if(d.x*d.x+d.y*d.y>28*28){var nx=d.x,ny=d.y,l=Math.sqrt(nx*nx+ny*ny);nx/=l;ny/=l;var dp=Math.cos(d.a)*nx+Math.sin(d.a)*ny;if(dp>0){d.a=Math.atan2(Math.sin(d.a)-2*dp*ny,Math.cos(d.a)-2*dp*nx);}d.x=nx*27.5;d.y=ny*27.5;}});
      var p=pcts();
      api.caption(Math.abs(st.T-20)<1?'Slide the temperature up and down. Watch the bar, the liquid and the air.':'The solid grew by '+fmtp(p.s)+', the liquid by '+fmtp(p.l)+' and the gas by '+fmtp(p.g)+'. The gas changes the most.');
    });
    api.onDraw(function(){
      skyBg();
      var T=st.T,dT=T-20,p=pcts(),k;
      txt('temperature: '+T+' °C',260,26,22,'#17395c','center');
      txt('SOLID',cx[0],52,20,'#46647f','center');txt('LIQUID',cx[1],52,20,'#46647f','center');txt('GAS',cx[2],52,20,'#46647f','center');
      /* solid bar */
      var dL=104*1.2e-5*dT*60,xe=136+dL,heat=clamp(dT/100,0,1);
      ctx.fillStyle='#6b7785';ctx.fillRect(22,146,12,70);
      var gr=ctx.createLinearGradient(0,160,0,200);gr.addColorStop(0,'#c5ced8');gr.addColorStop(1,'#8b97a4');
      ctx.fillStyle=heat>.05?'rgb('+Math.round(150+80*heat)+','+Math.round(160-70*heat)+','+Math.round(170-100*heat)+')':gr;ctx.fillRect(34,160,xe-34,40);
      line2(136,146,136,222,'#17395c',2,[4,4]);
      line2(120,222,168,222,'#17395c',2);for(k=0;k<=12;k++)line2(120+k*4,222,120+k*4,k%4?226:230,'#17395c',1.5);
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(xe,216);ctx.lineTo(xe-6,206);ctx.lineTo(xe+6,206);ctx.closePath();ctx.fill();
      txt('(growth drawn ×60)',86,246,18,'#46647f','center');
      /* liquid flask (a thermometer) */
      var ly=172-(T+20)*.62;
      circ(260,206,34,'#e2574c','#17395c',3);
      ctx.fillStyle='#e2574c';ctx.fillRect(255,ly,10,175-ly);
      rr2(253,64,14,110,6);ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      [[0,'0°'],[50,'50°'],[100,'100°']].forEach(function(m){var y=172-(m[0]+20)*.62;line2(267,y,277,y,'#17395c',2);txt(m[1],282,y+6,18,'#17395c');});
      /* gas flask */
      circ(434,206,34,'#e8f3fb','#17395c',3);
      dots.forEach(function(d){dot(434+d.x,206+d.y,3.5,'#3f87c9');});
      rr2(428,64,12,110,6);ctx.fillStyle='#f4fafe';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      var dy=130-170*((T+273)/293-1);ctx.fillStyle='#e2574c';ctx.fillRect(429.5,dy-6,9,12);
      /* flames or ice */
      for(k=0;k<3;k++){
        if(T>=22)flame(cx[k],276,clamp((T-20)/55,.3,1));
        else if(T<=18)txt('❄️',cx[k],274,30,'#3f87c9','center');
      }
      /* growth bars */
      var cols=['#7a8794','#e2574c','#3f87c9'],vals=[p.s,p.l,p.g];
      for(k=0;k<3;k++){
        line2(cx[k],290,cx[k],308,'#17395c',2);
        var w=vals[k]*2,bw=Math.max(Math.abs(w),Math.abs(vals[k])>.001?1.5:0);
        ctx.fillStyle=cols[k];ctx.fillRect(w>=0?cx[k]:cx[k]-bw,294,bw,10);
        txt(fmtp(vals[k]),cx[k],332,20,'#17395c','center');
      }
    });
  },
  reveal:'Heating makes all three things bigger. Cooling makes all three smaller.\n\nScientists call getting bigger {{expansion}}, and getting smaller {{contraction}}. The gas grew the most, the liquid much less, and the solid hardly at all.\n\nThe coloured liquid climbing the tube is how a {{thermometer}} works. The hotter it is, the higher the liquid climbs, and we read the {{temperature}} on the scale. Even two metals stuck together can show it: they bend when heated, because one metal grows more. That is a {{bimetallic-strip|bimetallic strip}}.',
  story:{title:'The Pickle Jar and the Clickety-Clack',text:'Khala Zara’s famous mango pickle was locked inside a jar, and the metal lid would not budge.\n\nSami pulled. Noor pulled. Mr Gurgle pecked at it, which did not help at all.\n\n“Stop, stop,” said Khala Zara. “Brute force is for people who have not read the instructions.” She held the lid under the warm tap for a minute. Warm, not hot. “Metal grows more than glass when it is heated. The lid gets a tiny bit bigger, so its grip loosens.”\n\nPop! The lid twisted off easily.\n\n“How much bigger did it grow?” asked Sami.\n\n“Less than the width of one of your hairs,” said Khala Zara. “But that was enough.”\n\nNoor remembered the long train ride to Lahore. “The clickety-clack! The wheels bump over little gaps in the rails!”\n\n“Exactly. On a hot day the rails grow longer. That is {{expansion}}. Without the gaps they would bend out of shape. On a cold night, {{contraction}} makes the gaps wider.”\n\n“And how do we know how hot it is?” asked Sami.\n\nKhala Zara held up her {{thermometer}}. The coloured liquid had climbed up the tube, because liquids grow when they get hot too.\n\n“Hot enough,” she said, “for a very large pickle sandwich.”'},
  inside:{title:'Why do hot things grow?',text:'Heating makes the particles move more. In a <b>solid</b> they vibrate harder around their fixed places and push their neighbours a little further away. So the whole solid grows a tiny bit. In a <b>liquid</b> the particles slide about, so the gaps between them widen more. In a <b>gas</b> the particles are already far apart and hardly pull on each other. At constant pressure they spread out a lot.\n\nSo, for the same rise in temperature, a gas expands most, then a liquid, then a solid. Heat things by 100 °C. The volume of a solid grows by about 0.4%, the liquid in a thermometer by about 11%, and a gas by about 34%.\n\nUses: thermometers, gaps in railway tracks, rollers under bridges, and the bimetallic strip that switches off a hot iron. Problems: rails bending, wires sagging in summer, and glass cracking when one part is hotter than the rest.'},
  challenge:{text:'Heat everything until the coloured liquid reaches the <b>100° mark</b> on the tube. Then cool it down until the liquid sinks to the <b>0° mark</b>.',
    hint:'Slide the temperature up to 100 first. Then slide it back down to 0 and watch the liquid fall.',
    check:function(api){return !!api.state.cooled;}},
  checks:[
    {q:'The same rise in temperature heats a metal bar, a liquid and a gas. Which one expands the most?',opts:['The metal bar','The liquid','The gas'],a:2,why:'A gas expands the most, then a liquid, and a solid the least.'},
    {q:'Why do railway tracks have little gaps in them?',opts:['So the rails have room to expand on hot days','To make the clickety-clack sound','To save metal'],a:0,why:'On a hot day the rails expand. The gaps stop them from bending.'},
    {q:'How does a liquid thermometer work?',opts:['The tube gets longer when it is hot','The liquid gets lighter and floats away','The liquid boils inside the tube','The liquid expands and climbs up the tube as it gets hotter'],a:3,why:'The liquid expands when heated, so it climbs higher up the thin tube.'}
  ],
  home:'Ask a grown-up to help. Fill a small plastic bottle to the very top with cold water that has a few drops of food colouring in it. Push a clear drinking straw into the neck, with a lump of clay sealing around it. Stand the bottle in a bowl of warm (not hot) tap water. Watch the coloured water climb the straw!',
  dinner:'Overhead electric wires hang lower on a hot afternoon than on a cold winter morning. Why do you think that is?'});

PL.disc({id:'warm-up-race',room:'2.2',icon:'🥘',title:'The Warm-Up Race',minutes:10,
  words:['thermal-energy','internal-energy','specific-heat-capacity'],
  cover:['2.2.4','2.2.5','2.2.6','2.2.7'],
  spark:'Three pots sit on three identical heaters: water, cooking oil and a lump of copper. Each holds the same amount of stuff. Switch the heaters on and watch the thermometers. Which pot warms up fastest? Which is the slowest?',
  sim:function(api){
    var st=api.state;st.m=1;st.E=0;st.heat=false;st.stopped=false;
    var CS=[4200,2000,390],cx=[86,260,434],RATE=4,tm=0,ph=[],i;
    for(i=0;i<27;i++)ph.push(R()*6.283);
    function temps(){return CS.map(function(c){return 20+st.E*1000/(st.m*c);});}
    function emax(){return st.m*390*100/1000;}
    function reset(){st.E=0;st.heat=false;st.stopped=false;}
    api.slider('⚖️ Mass of each pot’s stuff',.5,2,1,.1,function(v){st.m=v;reset();},function(v){return v.toFixed(1)+' kg';});
    api.button('🔥 Heaters ON',function(){if(st.E<emax()-.01)st.heat=true;});
    api.button('⏹ Heaters OFF',function(){st.heat=false;});
    api.button('↺ Start again',reset);
    api.slowBtn();
    function flame(x,y,s){
      var f=1+.1*Math.sin(tm*15+x);
      ctx.fillStyle='#ff9b3d';ctx.beginPath();ctx.moveTo(x,y-30*s*f);ctx.quadraticCurveTo(x+15*s,y-9*s,x+9*s,y);ctx.quadraticCurveTo(x,y+7*s,x-9*s,y);ctx.quadraticCurveTo(x-15*s,y-9*s,x,y-30*s*f);ctx.fill();
      ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.moveTo(x,y-15*s*f);ctx.quadraticCurveTo(x+7*s,y-4*s,x+4*s,y);ctx.quadraticCurveTo(x,y+3*s,x-4*s,y);ctx.quadraticCurveTo(x-7*s,y-4*s,x,y-15*s*f);ctx.fill();
    }
    function mix(a,b,t){return 'rgb('+Math.round(a[0]+(b[0]-a[0])*t)+','+Math.round(a[1]+(b[1]-a[1])*t)+','+Math.round(a[2]+(b[2]-a[2])*t)+')';}
    api.onTick(function(dt){
      tm+=dt;
      if(st.heat){st.E+=RATE*dt;if(st.E>=emax()){st.E=emax();st.heat=false;st.stopped=true;}}
      var T=temps();
      api.caption(st.E<.05?'Same heaters, same mass. Press Heaters ON and watch the three thermometers.':
        'Same energy given to all: water +'+(T[0]-20).toFixed(1)+' °C, oil +'+(T[1]-20).toFixed(1)+' °C, copper +'+(T[2]-20).toFixed(1)+' °C.'+(st.stopped?' The heaters stopped before the copper got too hot.':''));
    });
    api.onDraw(function(){
      skyBg();
      var T=temps(),k,j,hot,x,y;
      txt('⚡ energy given: '+st.E.toFixed(1)+' kJ',260,26,22,'#17395c','center');
      var names=['💧 water','🛢️ oil','🔶 copper'];
      for(k=0;k<3;k++){
        x=cx[k];hot=clamp((T[k]-20)/100,0,1);
        txt(names[k],x,56,20,'#17395c','center');
        /* hob */
        rr2(x-62,258,124,10,5);ctx.fillStyle='#46505c';ctx.fill();
        if(st.heat)flame(x,257,.62);
        /* vessel */
        if(k===0){rr2(x-44,100,88,138,8);ctx.fillStyle=mix([120,175,225],[226,87,76],hot);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();}
        else if(k===1){rr2(x-56,150,112,88,10);ctx.fillStyle=mix([245,205,80],[205,110,30],hot);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#46505c';ctx.fillRect(x+56,168,18,10);}
        else{rr2(x-44,130,88,108,10);ctx.fillStyle=mix([200,121,65],[255,140,80],hot);ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x-36,138,14,60);}
        /* particles jiggle more as it gets hotter */
        var a=1+4*hot,top=k===0?116:(k===1?166:146),bot=226;
        for(j=0;j<9;j++){var hx=x-30+(j%3)*30,hy=top+Math.floor(j/3)*((bot-top)/3.2)+10,p=ph[k*9+j];dot(hx+a*Math.sin(tm*9+p),hy+a*Math.cos(tm*11+p*1.3),5,'rgba(255,255,255,.85)');}
        /* thermometer */
        var tx=x+(k===1?82:52);
        rr2(tx,92,12,130,6);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
        var fh=clamp((T[k]-20)/100,0,1)*122;ctx.fillStyle='#e2574c';ctx.fillRect(tx+2,218-fh,8,fh+2);
        /* numbers */
        txt(T[k].toFixed(1)+' °C',x,290,22,'#17395c','center');
        txt('rise: +'+(T[k]-20).toFixed(1),x,312,20,hot>.5?'#9a2a20':'#245f9a','center');
        txt('c = '+CS[k]+' J/kg°C',x,334,18,'#46647f','center');
      }
    });
  },
  reveal:'The copper got hot in a flash. The oil was in the middle. The water warmed up slowly. Yet all three got exactly the same amount of energy!\n\nEnergy that flows from a hot thing into a cooler thing is called {{thermal-energy}}. It makes the {{particle|particles}} move faster, so the {{internal-energy|internal energy}} of the pot goes up and its temperature rises.\n\nSome stuff needs much more energy to warm up than other stuff. The number that tells us how much is called the {{specific-heat-capacity|specific heat capacity}}. Water has a very big one. That is why water is slow to heat up, and slow to cool down.',
  story:{title:'The Sand That Bit',text:'The family drove all the way to the sea at Karachi on the hottest day of June.\n\n“Last one in is a soggy samosa!” shouted Sami, and he raced across the beach. Then he screamed and did a very fast dance. “OW! OW! OW! The sand is boiling!”\n\n“Not quite boiling,” said Khala Zara, who was wearing three pairs of slippers. “But hot enough to make a very cross bare foot.”\n\nNoor tiptoed after him and paddled in the waves. “The sea is lovely and cool! Why? They both have had the same sunshine all day.”\n\n“The same energy,” said Khala Zara. “But sand has a small {{specific-heat-capacity|specific heat capacity}}. A little {{thermal-energy|heat}} makes its {{particle|particles}} shake much faster, and its {{internal-energy|internal energy}} shoots up. Water has a big one. It needs about five times as much energy to warm up by the same amount. So the sand races up in temperature, and the sea creeps up slowly.”\n\n“And at night?” asked Noor.\n\n“The sand cools quickly, and the sea stays warm for hours.”\n\nSami arrived back with his sandals and a bucket of seawater. “I am a soggy samosa,” he said, “and I am proud of it.”\n\nMr Gurgle stood on one leg on the hot sand and said nothing at all.'},
  inside:{title:'The equation and the experiment',text:'Specific heat capacity, <b>c</b>, is the energy needed to warm <b>1 kg</b> of a material by <b>1 °C</b>.\n\n<b>c = ΔE ÷ (m × Δθ)</b>\n\nΔE is the energy supplied, m is the mass, and Δθ ("delta theta") is the rise in temperature. Water has c = 4200 J/(kg °C). To warm 0.5 kg of water by 10 °C you need ΔE = 0.5 × 4200 × 10 = 21 000 J.\n\nWhy does the temperature rise? The energy makes the particles move faster. The <b>average kinetic energy</b> of all the particles goes up, and so does the internal energy.\n\n<b>Experiment:</b> put an electric heater and a thermometer in a metal block, and wrap the block in wool so less heat escapes. Measure the energy supplied (power × time, or a joulemeter), the mass, and the rise in temperature. Then work out c. For a liquid, do the same in an insulated cup and stir it.'},
  challenge:{text:'Make the <b>water</b> rise by exactly <b>5 °C</b>, then switch the heaters <b>off</b>. (That means the water thermometer reads 25 °C.)',
    hint:'A bigger mass warms more slowly, so it is easier to stop at the right moment. You can also use the slow-mo button.',
    check:function(api){var s=api.state;var d=s.E*1000/(s.m*4200);return !s.heat&&s.E>.3&&Math.abs(d-5)<.7;}},
  checks:[
    {q:'The same heater warms equal masses of water, oil and copper for the same time. Which gets hottest?',opts:['Water','Oil','Copper'],a:2,why:'Copper has the smallest specific heat capacity, so the same energy warms it the most.'},
    {q:'What does specific heat capacity tell us?',opts:['How hot the stuff can get','How much energy warms 1 kg of the stuff by 1 °C','How heavy the stuff is'],a:1,why:'It is the energy needed per kilogram for each degree of warming.'},
    {q:'What happens to the particles in a pot of water as it warms up?',opts:['They slow down','On average they move faster','They get bigger'],a:1,why:'The energy makes them move faster, so their average kinetic energy goes up.'}
  ],
  home:'Weigh a cup of dry sand (or rice) and a cup of water so they have the same mass. Put both in the sun for an hour. Which feels warmer? A thermometer would give you real numbers.',
  dinner:'Hot-water bottles are filled with water, not sand. Why is water better at keeping you warm in bed?'});

PL.disc({id:'flat-line',room:'2.2',icon:'🧊',title:'The Flat Line',minutes:10,
  words:['melting','freezing','boiling','condensation','latent-heat','melting-point'],
  cover:['2.2.8','2.2.9','2.2.10'],
  spark:'A cup of ice sits on a heater with a thermometer in it. Turn up the heat and watch the thermometer and the graph. Does the temperature go up all the time? Then turn the heat into cold and watch it all run backwards!',
  sim:function(api){
    var st=api.state;st.E=0;st.P=12;st.T=-20;st.dir=1;st.fs=1;st.fg=0;st.half=false;
    var N=24,ZX0=14,ZX1=170,ZY0=118,ZY1=300,SP=22,RP=8,P=[],i,tm=0;
    var EM=309.6;
    function home(k){var r=Math.floor(k/6),c=k%6;return {x:92-2.75*SP+(c+.5*(r%2))*SP,y:ZY1-RP-3-r*19};}
    for(i=0;i<N;i++){var hm=home(i);P.push({x:hm.x,y:hm.y,vx:0,vy:0,hx:hm.x,hy:hm.y,ph:R()*6.283});}
    function tempOf(E){
      if(E<4.2)return -20+E/.21;
      if(E<37.6)return 0;
      if(E<79.6)return (E-37.6)/.42;
      if(E<305.6)return 100;
      return 100+(E-305.6)/.2;
    }
    api.slider('🔥 Heat ⟷ ❄️ Cool',-40,40,12,1,function(v){st.P=v;if(v!==0)st.dir=v>0?1:-1;},function(v){return v>0?'heating: '+v+' kJ each second':(v<0?'cooling: '+(-v)+' kJ each second':'off');});
    api.button('↺ Back to ice',function(){st.E=0;});
    api.slowBtn();
    function gx(E){return 212+E/310*282;}
    function gy(T){return 250-(T+20)/140*216;}
    var KEY=[[0,-20],[4.2,0],[37.6,0],[79.6,100],[305.6,100],[309.6,120]];
    api.onTick(function(dt){
      tm+=dt;
      st.E=clamp(st.E+st.P*dt,0,EM);
      st.T=tempOf(st.E);
      var E=st.E;
      st.fs=E<4.2?1:(E<37.6?1-(E-4.2)/33.4:0);
      st.fg=E<79.6?0:(E<305.6?(E-79.6)/226:1);
      st.half=Math.abs(st.P)<.5&&E>4.2&&E<37.6&&st.fs>.38&&st.fs<.62;
      if(st.half)st.halfDone=true;
      var nIce=Math.ceil(st.fs*N-1e-6),nGas=Math.floor(st.fg*N+1e-6),iceRows=Math.ceil(nIce/6),nLiq=N-nIce-nGas;
      var TK=st.T+273,vL=55*Math.sqrt(TK/373),vG=150*Math.sqrt(TK/373),jit=.6+1.2*clamp((st.T+20)/20,0,1);
      var liqBot=ZY1-8-iceRows*19,liqTop=Math.max(ZY0+8,liqBot-(14+2.7*Math.max(1,nLiq)));
      P.forEach(function(p,k){
        if(k<nIce){
          var tx=p.hx+jit*Math.sin(tm*10+p.ph),ty=p.hy+jit*Math.cos(tm*12+p.ph*1.3),f=Math.min(1,9*dt);
          p.x+=(tx-p.x)*f;p.y+=(ty-p.y)*f;p.vx=p.vy=0;
        }else{
          var gas=k>=N-nGas,sp=Math.sqrt(p.vx*p.vx+p.vy*p.vy),v=gas?vG:vL;
          if(sp<1e-3){var an=R()*6.283;p.vx=Math.cos(an)*v;p.vy=Math.sin(an)*v;sp=v;}
          var ns=sp+(v-sp)*Math.min(1,4*dt);p.vx*=ns/sp;p.vy*=ns/sp;
          p.x+=p.vx*dt;p.y+=p.vy*dt;
          var y0=gas?ZY0+RP:liqTop+RP,y1=gas?ZY1-RP:liqBot;
          if(!gas){if(p.y<y0)p.vy+=500*dt;if(p.y>y1)p.vy-=500*dt;}
          if(p.x<ZX0+RP){p.x=ZX0+RP;p.vx=Math.abs(p.vx);}
          if(p.x>ZX1-RP){p.x=ZX1-RP;p.vx=-Math.abs(p.vx);}
          if(p.y<ZY0+RP){p.y=ZY0+RP;p.vy=Math.abs(p.vy);}
          if(p.y>ZY1-RP){p.y=ZY1-RP;p.vy=-Math.abs(p.vy);}
        }
      });
      var up=st.dir>=0,label=E<4.2?(up?'ice, warming':'ice, cooling'):(E<37.6?(up?'MELTING':'FREEZING'):(E<79.6?(up?'water, warming':'water, cooling'):(E<305.6?(up?'BOILING':'CONDENSING'):(up?'steam, warming':'steam, cooling'))));
      st.label=label;
      var sentence=E<4.2?'The ice is warming up to its melting point. The thermometer is rising.':
        E<37.6?(st.dir>=0?'Melting! The heater keeps working but the temperature stays at 0 °C. '+Math.round(st.fs*100)+'% of the ice is left.':'Freezing! Energy is leaving, but the temperature stays at 0 °C. '+Math.round(st.fs*100)+'% is ice.'):
        E<79.6?'The water is warming up. The thermometer is rising again.':
        E<305.6?(st.dir>=0?'Boiling! The temperature stays at 100 °C while the water turns to steam. '+Math.round(st.fg*100)+'% is steam.':'Condensation! The steam turns back into water at 100 °C. '+Math.round(st.fg*100)+'% is steam.'):
        'All steam now. The steam is getting hotter than 100 °C.';
      api.caption(sentence);
    });
    api.onDraw(function(){
      skyBg();
      /* beaker with the particle picture */
      rr2(ZX0-4,ZY0-4,ZX1-ZX0+8,ZY1-ZY0+8,10);ctx.fillStyle='rgba(255,255,255,.75)';ctx.fill();ctx.strokeStyle='#7a8794';ctx.lineWidth=4;ctx.stroke();
      var nIce=Math.ceil(st.fs*N-1e-6),nGas=Math.floor(st.fg*N+1e-6);
      P.forEach(function(p,k){
        var col=k<nIce?'#9fd0f0':(k>=N-nGas?'#f0a050':'#3f87c9'),edge=k<nIce?'#3f87c9':(k>=N-nGas?'#c0701f':'#245f9a');
        circ(p.x,p.y,RP,col,edge,1.5);
      });
      txt(Math.round(st.T)+' °C',92,50,36,st.T>=100?'#9a2a20':(st.T<=0?'#245f9a':'#17395c'),'center');
      txt(st.label||'',92,84,18,'#46647f','center');
      txt(st.P>0?'🔥':(st.P<0?'❄️':'⏸'),92,330,26,'#17395c','center');
      /* graph */
      axes(212,34,282,216,'energy given (kJ)','°C',1,1);
      line2(212,gy(0),494,gy(0),'#cfe0ee',2,[5,5]);line2(212,gy(100),494,gy(100),'#cfe0ee',2,[5,5]);
      txt('0',207,gy(0)+6,18,'#17395c','right');txt('100',207,gy(100)+6,18,'#17395c','right');
      var k;
      ctx.strokeStyle='#cfe0ee';ctx.lineWidth=4;ctx.beginPath();KEY.forEach(function(q,n){if(n)ctx.lineTo(gx(q[0]),gy(q[1]));else ctx.moveTo(gx(q[0]),gy(q[1]));});ctx.stroke();
      ctx.strokeStyle='#e2574c';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(gx(0),gy(-20));
      for(k=1;k<KEY.length;k++){
        if(KEY[k][0]<=st.E)ctx.lineTo(gx(KEY[k][0]),gy(KEY[k][1]));
        else{var a=KEY[k-1],b=KEY[k],f=(st.E-a[0])/(b[0]-a[0]);ctx.lineTo(gx(st.E),gy(a[1]+(b[1]-a[1])*f));break;}
      }
      ctx.stroke();
      txt('melting',220,243,18,'#245f9a');txt('boiling',388,57,18,'#245f9a','center');
      circ(gx(st.E),gy(clamp(st.T,-20,120)),8,'#ffb64d','#17395c',2.5);
      if(st.half)txt('✔ half melted',350,300,20,'#3f6a32','center');
    });
  },
  reveal:'The thermometer did something strange. It stopped at 0 °C while the ice was {{melting}}, and it stopped again at 100 °C while the water was {{boiling}}. The heater kept giving energy, but the temperature stayed flat.\n\nThat hidden energy is called {{latent-heat}}. It does not make the particles faster. It pulls them apart. Ice melts at its {{melting-point}}, which is 0 °C for water.\n\nRun it backwards and the energy comes back out. A gas turns back into a liquid by {{condensation}}, and a liquid turns into a solid by {{freezing}}.',
  story:{title:'The Stubborn Thermometer',text:'Khala Zara was making her famous ginger chai, and she was timing everything with a thermometer.\n\n“Ninety-eight… ninety-nine… ONE HUNDRED!” sang Sami. “Now I will turn up the flame and see it reach two hundred!”\n\nHe turned the knob. The flame roared. The water bubbled wildly. But the thermometer sat at exactly 100.\n\n“It is broken!” cried Sami.\n\n“It is sulking,” said Noor, who liked a dramatic explanation.\n\n“It is working perfectly,” said Khala Zara, keeping everyone well back from the steam. “The water is {{boiling}}. All the extra energy is busy pulling the {{particle|particles}} apart to make steam. That is {{latent-heat}}, which means hidden heat. The temperature cannot rise until the water is gone.”\n\n“So a bigger flame only boils it faster?” asked Sami.\n\n“Exactly. And steam gives out all that hidden energy again when it {{condensation|condenses}} on skin, so it can burn badly. Always stay back.”\n\nLater, Mr Gurgle sat in a glass of lassi with three ice cubes in it. The lassi stayed icy cold until the last cube had finished {{melting}}.\n\n“Coo,” said Mr Gurgle, which probably meant, “Please can I have more ice?”'},
  inside:{title:'Why are there flat bits?',text:'Energy has two jobs. When a solid or liquid is not changing state, the energy makes the particles move faster, so the temperature rises.\n\nDuring melting or boiling the energy has a different job: it pulls the particles apart, against the forces that hold them together. The particles do not speed up, so the <b>temperature stays constant</b> until the change of state is finished. This energy input without a change of temperature is the latent heat.\n\nPure water melts and freezes at <b>0 °C</b>, and boils at <b>100 °C</b> (at standard atmospheric pressure). The boiling flat is much longer than the melting flat, because pulling the particles far apart into a gas needs much more energy.\n\nBackwards: when a gas condenses, the particles slow down and are pulled together into a liquid. When a liquid freezes (solidification), the particles settle into fixed places in a regular pattern. Energy is given out each time, and the temperature stays constant while it happens.'},
  challenge:{text:'Heat the ice, then <b>stop the heater</b> (slide it to the middle) when about <b>half</b> of the ice has melted. What does the thermometer read?',
    hint:'The flat bit at 0 °C is melting. Heat until you are in it, then slide the heat control to 0 when about half the ice is gone. Slow-mo helps!',
    check:function(api){return !!api.state.halfDone;}},
  checks:[
    {q:'While the ice is melting, what happens to the temperature?',opts:['It rises quickly','It falls','It zooms up to 100 °C','It stays at 0 °C'],a:3,why:'The energy is pulling the particles apart, not speeding them up, so the temperature stays flat.'},
    {q:'Where does the energy go while the water is boiling?',opts:['Nowhere, it disappears','Into the thermometer','Into pulling the particles apart'],a:2,why:'The latent heat pulls the particles apart to make a gas.'},
    {q:'At normal air pressure, at what temperature does pure water boil?',opts:['100 °C','0 °C','50 °C'],a:0,why:'Water boils at 100 °C.'}
  ],
  home:'Put some ice cubes and a little water in a cup and stir. If you have a kitchen thermometer, check the temperature every minute. It stays close to 0 °C until all the ice has melted.',
  dinner:'An ice cube in your lassi keeps the drink cold, even while the ice is melting. Where is the energy going?'});

PL.disc({id:'escape-artists',room:'2.2',icon:'🏺',title:'The Sweating Matka',minutes:10,
  words:['evaporation','vapour','surface-area','boiling-point'],
  cover:['2.2.11','2.2.12','2.2.13','2.2.14','2.2.15'],
  spark:'A wet puddle on the roof disappears on a sunny day, even though it never boils! Change the room temperature, the dish and the wind. What makes the water vanish fastest? And what happens to its temperature?',
  sim:function(api){
    var st=api.state;st.room=30;st.Wd=240;st.wind=false;st.boil=false;st.Tl=30;st.Tt=30;st.NL=60;st.esc=0;st.maxCool=0;
    var NMAX=60,SP=15,RH=13.05,YB=250,CXD=200,AX1=384,S_ESC=100,gas=[],s=[],ph=[],tm=0,bacc=0,i;
    function cols(){return Math.max(5,Math.floor((st.Wd-10)/SP));}
    function meanSp(T){return 24+1.4*T;}
    function draw1(){return -meanSp(st.Tl)*Math.log(1-R()*.999);}
    function reset(){st.NL=NMAX;gas=[];st.Tl=st.room;st.Tt=st.room;st.esc=0;st.maxCool=0;for(i=0;i<NMAX;i++){s[i]=draw1();ph[i]=R()*6.283;}}
    reset();
    function xl(){return CXD-st.Wd/2;}
    function pos(k){var c=cols(),r=Math.floor(k/c),cc=k%c;return {x:xl()+5+(cc+.5+(r%2?.5:0))*SP,y:YB-(r+.5)*RH-3};}
    function surfY(){return YB-Math.ceil(st.NL/cols())*RH-3;}
    api.slider('🌡️ Room temperature',10,45,30,1,function(v){st.room=v;},function(v){return v+' °C';});
    api.slider('🍽️ Shape of the dish',100,300,240,10,function(v){st.Wd=v;reset();},function(v){return v<150?'narrow glass':(v<230?'bowl':'wide plate');});
    api.button('💨 Wind on or off',function(){st.wind=!st.wind;});
    api.button('🔥 Boil it on or off!',function(){st.boil=!st.boil;});
    api.button('↺ Fill the dish again',reset);
    api.slowBtn();
    function leave(k,bub){
      var p=pos(k);gas.push({x:p.x,y:p.y,rx:(R()-.5)*50,ry:-(70+R()*70),b:!!bub});
      s[k]=s[st.NL-1];ph[k]=ph[st.NL-1];st.NL--;st.esc++;
    }
    function flame(x,y,sc){
      var f=1+.1*Math.sin(tm*15);
      ctx.fillStyle='#ff9b3d';ctx.beginPath();ctx.moveTo(x,y-30*sc*f);ctx.quadraticCurveTo(x+15*sc,y-9*sc,x+9*sc,y);ctx.quadraticCurveTo(x,y+7*sc,x-9*sc,y);ctx.quadraticCurveTo(x-15*sc,y-9*sc,x,y-30*sc*f);ctx.fill();
      ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.moveTo(x,y-15*sc*f);ctx.quadraticCurveTo(x+7*sc,y-4*sc,x+4*sc,y);ctx.quadraticCurveTo(x,y+3*sc,x-4*sc,y);ctx.quadraticCurveTo(x-7*sc,y-4*sc,x,y-15*sc*f);ctx.fill();
    }
    api.onTick(function(dt){
      tm+=dt;var c=cols(),k,g;
      /* particles in the liquid keep swapping energy with each other */
      for(k=0;k<st.NL;k++)if(R()<dt/.5)s[k]=draw1();
      var boiling=st.boil&&st.Tl>=99.9;
      if(boiling){
        bacc+=12*dt;
        while(bacc>=1){bacc-=1;if(st.NL>0)leave(Math.floor(R()*st.NL),true);}
      }else{
        for(k=Math.max(0,st.NL-c);k<st.NL;k++){if(s[k]>S_ESC&&R()<.45*dt){leave(k,false);st.Tl-=.67;break;}}
      }
      /* the surroundings (or the heater) warm the liquid */
      if(st.boil)st.Tl=Math.min(100,st.Tl+9*dt);
      else st.Tl+=.15*(st.room-st.Tl)*dt;
      st.Tt+=(.15*(st.Tl-st.Tt)+.03*(st.room-st.Tt))*dt;
      if(!st.boil)st.maxCool=Math.max(st.maxCool,st.room-st.Tl);
      if(st.maxCool>=5)st.coolDone=true;
      /* vapour above the dish */
      var sy=surfY(),L=xl(),Rr=L+st.Wd;
      for(k=gas.length-1;k>=0;k--){
        g=gas[k];
        if(R()<2*dt){var an=R()*6.283;g.rx=Math.cos(an)*80;g.ry=Math.sin(an)*80;}
        g.x+=(g.rx+(st.wind?170:0))*dt;g.y+=g.ry*dt;
        if(g.x<12){g.x=12;g.rx=Math.abs(g.rx);}
        if(g.y<48){g.y=48;g.ry=Math.abs(g.ry);}
        if(g.x>AX1){if(st.wind){gas.splice(k,1);continue;}g.x=AX1;g.rx=-Math.abs(g.rx);}
        if(g.ry>0&&g.y>sy&&g.x>L+4&&g.x<Rr-4&&!g.b&&!st.boil&&st.NL<NMAX){
          st.NL++;s[st.NL-1]=draw1();ph[st.NL-1]=R()*6.283;st.Tl+=.67;gas.splice(k,1);continue;
        }
        if(g.y>YB-3){g.y=YB-3;g.ry=-Math.abs(g.ry);}
        if(g.b&&g.y<sy)g.b=false;
        if(!st.wind&&R()<.02*dt){gas.splice(k,1);}
      }
      if(gas.length>160)gas.splice(0,gas.length-160);
      var cool=st.room-st.Tl;
      api.caption(st.NL<=0?'All dried up! Press the button to fill the dish again.':
        (st.boil?'Boiling! Bubbles form all through the liquid and it stays at 100 °C.':
        (st.wind?'The wind carries the vapour away, so fewer particles come back. The liquid is '+Math.max(0,cool).toFixed(1)+' °C cooler than the room.':
        'Only the fastest particles at the surface (orange) can escape. The liquid is '+Math.max(0,cool).toFixed(1)+' °C cooler than the room.')));
    });
    api.onDraw(function(){
      skyBg();
      var c=cols(),L=xl(),Rr=L+st.Wd,rim=YB-Math.ceil(NMAX/c)*RH-10,k,sy=surfY();
      /* wind */
      if(st.wind){for(k=0;k<3;k++){var wx=(tm*90+k*40)%90;arrow(16+wx,70+k*22,60+wx,70+k*22,'rgba(255,255,255,.95)',3);}txt('💨',14,60,24,'#17395c');}
      /* tin of water and dish */
      rr2(L,YB,st.Wd,40,8);ctx.fillStyle='#c5ced8';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      txt(st.Wd<140?'tin':'tin of water',CXD,YB+27,18,'#17395c','center');
      if(st.boil)flame(CXD,318,.75);
      /* liquid */
      var top0=Math.max(0,st.NL-c),n=st.NL;
      for(k=0;k<n;k++){
        var p=pos(k),fast=k>=top0&&s[k]>S_ESC,j=1.2+(s[k]/100)*1.4;
        circ(p.x+j*Math.sin(tm*9+ph[k]),p.y+j*Math.cos(tm*11+ph[k]*1.3),6.4,fast?'#ffb64d':'#4a93d6',fast?'#b87a14':'#245f9a',1.5);
      }
      ctx.strokeStyle='#7a8794';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(L,rim);ctx.lineTo(L,YB);ctx.lineTo(Rr,YB);ctx.lineTo(Rr,rim);ctx.stroke();
      /* vapour */
      gas.forEach(function(g){if(g.b)circ(g.x,g.y,6,'rgba(255,255,255,.55)','#ffffff',2);else circ(g.x,g.y,4.5,'#f0a050','#c0701f',1.5);});
      /* readouts */
      panel(388,44,128,286);
      txt('liquid',400,72,18,'#b87a14');txt(st.Tl.toFixed(1)+' °C',400,96,22,'#17395c');
      txt('room',400,126,18,'#b87a14');txt(st.room+' °C',400,150,22,'#17395c');
      txt('tin',400,180,18,'#b87a14');txt(st.Tt.toFixed(1)+' °C',400,204,22,'#17395c');
      txt('water left',400,234,18,'#b87a14');
      rr2(400,244,104,16,8);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
      var w=clamp(st.NL/NMAX,0,1)*100;if(w>5){rr2(402,246,w,12,6);ctx.fillStyle='#4a93d6';ctx.fill();}
      txt('cooled by',400,288,18,'#b87a14');txt(Math.max(0,st.room-st.Tl).toFixed(1)+' °C',400,314,22,'#245f9a');
    });
  },
  reveal:'Look at the orange particles. Only the fastest ones near the top can escape from the liquid. This is {{evaporation}}. It happens at the surface, at any temperature, and what escapes is called a {{vapour}}.\n\nThe fast ones leave, and the slower ones are left behind. So the liquid gets cooler!\n\nA wide dish has more {{surface-area|surface area}}, so more particles can escape. Heat and moving air help too. Boiling is different: it is a fast change that happens right through the liquid, but only at its {{boiling-point|boiling point}}.',
  story:{title:'The Sweating Matka',text:'In the hot weeks before the monsoon, Khala Zara kept a clay matka of drinking water in the shade on the roof.\n\n“Why is the water so cool?” asked Noor, pouring herself a glass. “It is as hot as an oven up here.”\n\n“Touch the outside,” said Khala Zara.\n\nSami touched it. “It is wet! The matka is sweating!”\n\n“Clay is full of tiny holes,” said Khala Zara. “A little water seeps through and spreads over the outside. Then {{evaporation}} begins. The fastest {{particle|particles}} escape from the wet surface into the air as {{vapour}}, and they take their energy with them. The slower particles are left behind, so the matka and the water inside get cooler.”\n\n“So a hot day makes the water cooler?” said Sami, confused.\n\n“A hot, dry, breezy day makes evaporation faster, so the matka works best then. A matka in a shut cupboard with no air moving would do hardly anything.”\n\nNoor draped a wet scarf over her water bottle and stood it in the breeze. Mr Gurgle splashed in a puddle and then sat in the wind to dry.\n\n“Coo!” he shivered. But he looked rather pleased about it.'},
  inside:{title:'Evaporation or boiling?',text:'Evaporation is the escape of the more-energetic particles from the surface of a liquid. The fastest particles can break free of the pull of their neighbours. The particles left behind have less kinetic energy on average, so the liquid cools. A warm object touching an evaporating liquid loses energy to it too, so it also cools. That is how a matka, or a person who sweats, is cooled.\n\nThree things speed it up. A <b>higher temperature</b>: more particles are fast enough. A <b>bigger surface area</b>: more particles at the top. And <b>moving air</b>: it carries the vapour away, so fewer particles come back.\n\n<b>Boiling is different.</b> It happens only at the boiling point, 100 °C for water. Bubbles form all through the liquid. It is fast. Evaporation happens at any temperature below the boiling point, only at the surface, and it is slow.'},
  challenge:{text:'Make the water <b>at least 5 °C cooler than the room</b>. Use the wind, a wide dish and a hot room to help. (The “cooled by” box tells you.)',
    hint:'Switch the wind on, choose the wide plate, and turn the room temperature up. Wait a few seconds for the liquid to cool down.',
    check:function(api){return !!api.state.coolDone;}},
  checks:[
    {q:'Which particles escape from the surface of a liquid when it evaporates?',opts:['The fastest ones','The slowest ones','All of them together'],a:0,why:'Only the fastest particles near the surface have enough energy to break free.'},
    {q:'Why does evaporation cool a liquid?',opts:['The Sun gets weaker','The liquid starts to freeze','The particles left behind have less energy on average'],a:2,why:'The fastest particles leave, so the average energy of the particles that remain goes down.'},
    {q:'Which wet washing dries fastest?',opts:['Spread out on a hot, windy day','Folded up on a cool, still day','Rolled in a ball in a cupboard'],a:0,why:'Heat, a big surface area and moving air all speed up evaporation.'}
  ],
  home:'Wet two paper towels equally. Spread one out flat on a plate and scrunch the other into a ball on another plate. Put them side by side. Which dries first? Then try waving a paper fan over one of them.',
  dinner:'Why do we feel cold when we step out of a bath, even in a warm room? And why do we blow on hot chai to cool it?'});

/* =================== DISCOVERIES: room 2.3 =================== */
PL.disc({id:'hot-spoon',room:'2.3',icon:'🥄',title:'The Hot Spoon',minutes:10,
  words:['conduction','thermal-conductor','thermal-insulator'],
  cover:['2.3.1','2.3.2','2.3.3','2.3.4'],
  spark:'Four rods stick out of a hot tank: copper, iron, glass and wood. Pins are stuck to each rod with wax. When a pin gets hot, the wax melts and it drops off. Press <b>Start heating</b>. Which rod makes its pins drop first?',
  sim:function(api){
    var st=api.state;st.Th=95;st.heat=false;st.simT=0;st.zoom=0;st.fell=[0,0,0,0];
    var NC=28,DX=424/NC,RX=60,RY=[76,122,168,214],AL=[18,3.6,.45,.12],TL=5,PC=[2,6,10,14,18,22],TW=55;
    var NAME=['copper','iron','glass','wood'],COL=['#c87941','#8a96a3','#bfe6f5','#b98b57'],METAL=[true,true,false,false];
    var T=[],pins=[],at=[],el=[],i,j,tm=0;
    function fresh(){T=[];pins=[];for(i=0;i<4;i++){var a=[];for(j=0;j<NC;j++)a.push(20);T.push(a);var pr=[];for(j=0;j<6;j++)pr.push({fell:false,fy:0,vy:0});pins.push(pr);}st.simT=0;st.fell=[0,0,0,0];}
    fresh();
    for(i=0;i<14;i++)at.push({ph:R()*6.283});
    for(i=0;i<9;i++)el.push({x:30+R()*440,y:R()*30-15,v:(R()<.5?-1:1)*(120+R()*100)});
    api.slider('🌡️ Hot end of the rods',60,100,95,1,function(v){st.Th=v;},function(v){return v+' °C';});
    api.button('🔥 Start heating',function(){st.heat=true;});
    api.button('⏹ Stop heating',function(){st.heat=false;});
    api.button('🔍 Zoom into the next rod',function(){st.zoom=(st.zoom+1)%4;});
    api.button('↺ New pins, cold rods',function(){st.heat=false;fresh();});
    api.slowBtn();
    api.onPointer({down:function(x,y){var b=0,bd=1e9;for(var r=0;r<4;r++){var d=Math.abs(y-RY[r]);if(d<bd){bd=d;b=r;}}if(bd<24&&x>50)st.zoom=b;},move:function(){},up:function(){}});
    function stepHeat(h){
      var Tb=st.heat?st.Th:20,r,c,nt,a;
      for(r=0;r<4;r++){
        a=AL[r];nt=T[r].slice();
        for(c=0;c<NC;c++){
          var L=c===0?Tb:T[r][c-1],Rr=c===NC-1?T[r][c]:T[r][c+1];
          nt[c]=T[r][c]+a*h*(L-2*T[r][c]+Rr)-.012*h*(T[r][c]-20);
        }
        T[r]=nt;
      }
    }
    api.onTick(function(dt){
      tm+=dt;
      var ds=dt*TL,n=Math.max(1,Math.ceil(ds/.02)),h=ds/n,s,r,k;
      for(s=0;s<n;s++)stepHeat(h);
      if(st.heat||st.simT>0)st.simT+=st.heat?ds:0;
      for(r=0;r<4;r++){
        var cnt=0;
        for(k=0;k<6;k++){
          var p=pins[r][k];
          if(!p.fell&&T[r][PC[k]]>=TW)p.fell=true;
          if(p.fell){cnt++;if(p.fy<40){p.vy+=500*dt;p.fy+=p.vy*dt;}}
        }
        st.fell[r]=cnt;
      }
      at.forEach(function(a){a.ph+=dt*9;});
      el.forEach(function(e){e.x+=e.v*dt;if(e.x<30||e.x>490)e.v=-e.v;if(R()<2*dt)e.v=(R()<.5?-1:1)*(120+R()*100);e.y=clamp(e.y+(R()-.5)*60*dt,-16,16);});
      api.caption(!st.heat&&st.simT<1?'Press Start heating and watch the pins.':
        'Pins fallen: copper '+st.fell[0]+', iron '+st.fell[1]+', glass '+st.fell[2]+', wood '+st.fell[3]+' (out of 6 each).');
    });
    function mixc(hex,t){var n=parseInt(hex.slice(1),16),r=(n>>16),g=(n>>8)&255,b=n&255;return 'rgb('+Math.round(r+(255-r)*t*.9)+','+Math.round(g+(107-g)*t)+','+Math.round(b+(61-b)*t)+')';}
    api.onDraw(function(){
      skyBg();
      /* hot tank */
      rr2(14,50,46,196,10);ctx.fillStyle=st.heat?'#e2574c':'#9aa7b5';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      txt(st.heat?'🔥':'💧',37,152,26,'#17395c','center');txt(st.heat?st.Th+'°':'20°',37,184,18,'#fff','center');
      txt('⏱ '+Math.round(st.simT)+' s',506,28,20,'#17395c','right');
      var r,c,k;
      for(r=0;r<4;r++){
        for(c=0;c<NC;c++){ctx.fillStyle=mixc(COL[r],clamp((T[r][c]-20)/75,0,1));ctx.fillRect(RX+c*DX,RY[r]-8,DX+.6,16);}
        ctx.strokeStyle=r===st.zoom?'#17395c':'rgba(23,57,92,.45)';ctx.lineWidth=r===st.zoom?3:1.5;ctx.strokeRect(RX,RY[r]-8,424,16);
        for(k=0;k<6;k++){
          var p=pins[r][k],px=RX+(PC[k]+.5)*DX;
          if(!p.fell){dot(px,RY[r]+8,2.8,'#fff8d6');line2(px,RY[r]+9,px,RY[r]+17,'#b87a14',3);dot(px,RY[r]+18,3.2,'#ffb64d');}
          else if(p.fy<40){var a=1-p.fy/40;ctx.globalAlpha=Math.max(0,a);line2(px,RY[r]+9+p.fy,px,RY[r]+17+p.fy,'#b87a14',3);dot(px,RY[r]+18+p.fy,3.2,'#ffb64d');ctx.globalAlpha=1;}
        }
        txt(NAME[r]+'  '+st.fell[r]+'/6',484,RY[r]-11,18,'#17395c','right');
      }
      /* zoom lens */
      panel(14,236,492,100,'rgba(255,253,246,.95)');
      var z=st.zoom,m=METAL[z];
      txt('zoom: '+NAME[z]+' atoms',26,260,18,'#17395c');
      txt(m?'with free electrons':'no free electrons',496,260,18,m?'#b87a14':'#46647f','right');
      var ax=function(i){return 44+i*33.2;};
      for(k=0;k<14;k++){
        var Tc=T[z][Math.min(NC-1,k*2)],amp=1+7*clamp((Tc-20)/75,0,1),ph=at[k].ph;
        at[k].x=ax(k)+amp*Math.cos(ph+k);at[k].y=304+amp*Math.sin(ph*1.2+k*1.7);
      }
      for(k=0;k<13;k++)line2(at[k].x,at[k].y,at[k+1].x,at[k+1].y,'#9db8cf',3);
      for(k=0;k<14;k++){circ(at[k].x,at[k].y,10,COL[z],'#17395c',2);}
      if(m)el.forEach(function(e){circ(e.x,304+e.y-20,4,'#ffd13a','#b87a14',1.5);});
      txt('hot end',26,330,18,'#9a2a20');txt('far end',496,330,18,'#245f9a','right');
    });
  },
  reveal:'The pins on the copper rod dropped first, one after another, like falling dominoes. The pins on the wood hardly dropped at all.\n\nThe heat travelled along the rods, but the rods did not move. This is {{conduction}}. Copper is a very good {{thermal-conductor|thermal conductor}}: heat flows through it easily. Glass is not very good, and wood is very poor. A poor conductor is called a {{thermal-insulator|thermal insulator}}.\n\nThat is why pans have metal bases but wooden or plastic handles!',
  story:{title:'The Spoon That Bit',text:'Khala Zara was cooking daal in her big steel pot. Sami was supposed to be stirring, but he wandered off to look at a beetle and left a steel spoon standing in the pot.\n\nNoor, who was supposed to be reading, reached out and grabbed it. “OW!”\n\n“It is hot!” she wailed, waving her hand about.\n\n“Of course it is,” said Khala Zara. “Steel is a good {{thermal-conductor|thermal conductor}}. The heat flowed up the spoon by {{conduction}}, from the hot daal to your fingers. The {{particle|particles}} at the hot end shook harder and passed their wiggles along, one to the next.”\n\nShe handed Noor a wooden spoon. “Wood is a {{thermal-insulator|thermal insulator}}. Heat creeps along it very slowly.”\n\n“But wait,” said Sami, coming back with the beetle. “In winter the iron gate feels colder than the wooden door. Are they different temperatures?”\n\n“They are exactly the same,” said Khala Zara. “But the gate is a good conductor, so it pulls the heat out of your hand fast, and your hand feels cold. Wood hardly takes any.”\n\nMr Gurgle was sitting on the iron gate with his feathers fluffed out to twice his size. “Coo.”\n\n“Even he knows,” said Noor. “Fluffy feathers trap air, and air is a wonderful insulator.”'},
  inside:{title:'Wiggles and wandering electrons',text:'<b>In every solid</b> the atoms are held close together, often in a regular grid called a lattice. When one end gets hot, its atoms vibrate harder. They bump their neighbours, who bump their neighbours, and the energy is passed along. These are lattice vibrations.\n\n<b>Metals</b> have a second way. They have free electrons (also called delocalised electrons) that are not stuck to any one atom. These zoom around inside the metal and carry energy quickly from the hot end to the cold end. That is why metals are the best conductors.\n\n<b>Gases and most liquids</b> are bad conductors. Their particles are not locked in a tight grid, so the vibrations are passed on only slowly. In a gas the particles are far apart and collide only rarely. Air trapped in wool or foam is a great insulator.\n\nMany solids lie in between. Glass, for example, conducts better than wood or plastic, but far worse than copper.'},
  challenge:{text:'Heat the rods until <b>all six pins</b> have dropped off the <b>copper</b> rod.',
    hint:'Press Start heating and wait. A hotter hot end (slide it to 100 °C) makes it faster.',
    check:function(api){return api.state.fell[0]>=6;}},
  checks:[
    {q:'Which of these rods is the best thermal conductor?',opts:['Wood','Glass','Copper'],a:2,why:'Copper passes heat along very quickly, so its pins drop first.'},
    {q:'Why do pans often have wooden or plastic handles?',opts:['They are heavier than metal','They are thermal insulators, so heat does not reach your hand quickly','They conduct heat faster'],a:1,why:'Wood and plastic are poor conductors, so the handle stays cooler.'},
    {q:'Why does a metal gate feel colder than a wooden door on the same winter day?',opts:['Metal makes its own cold','Wood is warmer inside','The gate is always colder','Metal conducts heat away from your hand quickly'],a:3,why:'Both are at the same temperature. Metal pulls heat out of your hand much faster.'}
  ],
  home:'Ask a grown-up to fill a cup with hot tap water. Stand a metal spoon, a wooden spoon and a plastic spoon in it, handles up. After a minute, carefully touch the top of each handle. Which feels warmest?',
  dinner:'Why do we wear woolly jumpers in winter, and why does a fluffy quilt keep us warm? Where is all the air hiding?'});

PL.disc({id:'rising-warmth',room:'2.3',icon:'🌀',title:'Hot Air Goes Up',minutes:10,
  words:['convection','convection-current','radiator'],
  cover:['2.3.5','2.3.6','2.3.16'],
  spark:'A glass tube is bent into a loop and filled with water. Each dot is a bit of water: red if hot, blue if cold. Turn up the heater and watch where the water goes. Then put the heater at the top. What happens?',
  sim:function(api){
    var st=api.state;st.cfg=0;st.pw=5;st.v=0;
    var L=740,NP=74,P=[],i,tm=0;
    function fresh(){P=[];for(i=0;i<NP;i++)P.push({s:i*L/NP,T:20});st.v=0;}
    fresh();
    function pt(s){s=((s%L)+L)%L;if(s<170)return {x:170,y:250-s,u:1};if(s<370)return {x:s,y:80,u:0};if(s<540)return {x:370,y:80+(s-370),u:-1};return {x:370-(s-540),y:250,u:0};}
    api.slider('🔥 Heater power',0,10,5,1,function(v){st.pw=v;},function(v){return v===0?'off':String(v);});
    api.button('⬇ Heater at the bottom',function(){st.cfg=0;fresh();});
    api.button('⬆ Heater at the top',function(){st.cfg=1;fresh();});
    api.slowBtn();
    function flame(x,y,sc){
      var f=1+.1*Math.sin(tm*15);
      ctx.fillStyle='#ff9b3d';ctx.beginPath();ctx.moveTo(x,y-30*sc*f);ctx.quadraticCurveTo(x+15*sc,y-9*sc,x+9*sc,y);ctx.quadraticCurveTo(x,y+7*sc,x-9*sc,y);ctx.quadraticCurveTo(x-15*sc,y-9*sc,x,y-30*sc*f);ctx.fill();
      ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.moveTo(x,y-15*sc*f);ctx.quadraticCurveTo(x+7*sc,y-4*sc,x+4*sc,y);ctx.quadraticCurveTo(x,y+3*sc,x-4*sc,y);ctx.quadraticCurveTo(x-7*sc,y-4*sc,x,y-15*sc*f);ctx.fill();
    }
    function col(T){var t=clamp((T-8)/62,0,1);return 'rgb('+Math.round(63+163*t)+','+Math.round(135-48*t)+','+Math.round(201-125*t)+')';}
    api.onTick(function(dt){
      tm+=dt;
      var n=Math.max(1,Math.ceil(dt/.02)),h=dt/n,q,mean,sum;
      for(q=0;q<n;q++){
        mean=0;P.forEach(function(p){mean+=p.T;});mean/=NP;sum=0;
        P.forEach(function(p){
          var s=((p.s%L)+L)%L,u=s<170?1:(s>=370&&s<540?-1:0);
          var hot=st.cfg===0?(s>=5&&s<=95):(s>=215&&s<=325),cold=st.cfg===0?(s>=375&&s<=495):(s>=585&&s<=695);
          if(hot)p.T=Math.min(90,p.T+2.6*st.pw*h);
          if(cold)p.T-=3.5*(p.T-2)*h;
          p.T-=.04*(p.T-20)*h;
          sum+=(p.T-mean)*u;
          p.s+=st.v*h;
        });
        st.v+=(13*sum/NP-1.5*st.v)*h;
        if(Math.abs(st.v)<.05&&st.cfg===0&&st.pw>0)st.v+=.02*h;
      }
      var sp=Math.abs(st.v);
      if(st.cfg===0&&st.v>=45)st.fastDone=true;
      api.caption(st.pw===0?'The heater is off, so nothing moves. Turn it up!':
        (st.cfg===0?(sp<6?'The water near the heater is warming up...':'Hot water is less dense, so it rises. Cold water is denser, so it sinks. The water goes round in a loop!'):
        'The heater is at the top. Hot water is light and stays up there, so nothing goes round.'));
    });
    api.onDraw(function(){
      skyBg();
      var sp=Math.abs(st.v),k;
      ctx.lineJoin='round';
      ctx.strokeStyle='#8fb4cf';ctx.lineWidth=38;ctx.beginPath();ctx.moveTo(170,250);ctx.lineTo(170,80);ctx.lineTo(370,80);ctx.lineTo(370,250);ctx.closePath();ctx.stroke();
      ctx.strokeStyle='#eaf5fd';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(170,250);ctx.lineTo(170,80);ctx.lineTo(370,80);ctx.lineTo(370,250);ctx.closePath();ctx.stroke();
      P.forEach(function(p){var o=pt(p.s);circ(o.x,o.y,7.4,col(p.T),'rgba(23,57,92,.55)',1.5);});
      if(st.cfg===0){rr2(148,292,44,10,4);ctx.fillStyle='#46505c';ctx.fill();if(st.pw>0)flame(170,290,.5+.05*st.pw);txt('🧊',404,122,30,'#17395c','center');}
      else{if(st.pw>0)flame(270,132,.55+.05*st.pw);txt('🧊',270,304,30,'#17395c','center');}
      txt('water speed: '+Math.round(sp),260,32,22,'#17395c','center');
      if(sp>6){var len=clamp(sp/100,0,1)*44+8;
        arrow(138,200,138,200-len,'#17395c',4);arrow(230,48,230+len,48,'#17395c',4);arrow(402,160,402,160+len,'#17395c',4);arrow(310,284,310-len,284,'#17395c',4);}
      if(st.cfg===0){if(sp>6){txt('hot water',10,130,18,'#9a2a20');txt('rises ⬆',10,152,18,'#9a2a20');txt('cold water',506,200,18,'#245f9a','right');txt('sinks ⬇',506,222,18,'#245f9a','right');}}
      else{txt('hot water',10,130,18,'#9a2a20');txt('stays up top',10,152,18,'#9a2a20');txt('cold water',506,200,18,'#245f9a','right');txt('stays down',506,222,18,'#245f9a','right');}
      txt('red = hot, lighter',10,334,18,'#9a2a20');txt('blue = cold, heavier',510,334,18,'#245f9a','right');
    });
  },
  reveal:'The hot water rose up one side and the cold water sank down the other, so the water went round and round in a loop!\n\nWhen water is heated it expands. The same amount takes up more room, so it is less {{density|dense}}: lighter than the cold water around it. The hot water floats up, and cooler, denser water sinks to take its place.\n\nA moving loop like this is a {{convection-current|convection current}}. It carries heat around. This way of moving heat is called {{convection}}. A {{radiator}} heats a whole room this way.',
  story:{title:'The Cold-Toes Mystery',text:'One cold January evening the family sat in Khala Zara’s rooftop room, well away from the heater, which glowed like an orange sunset.\n\n“Strange,” said Noor, wriggling her toes. “My head is warm, but my toes are freezing.”\n\nSami poked the ceiling with a broom. “It is hot up there! The heat is hiding on the roof!”\n\n“It is not hiding,” said Khala Zara. “The heater warms the air next to it. Warm air expands, so it is less {{density|dense}} than cold air, and it floats upwards, like a bubble in a bottle. Cooler air slides in along the floor to take its place, and then that gets warm and rises too. The air goes round in a big loop. That is a {{convection-current|convection current}}, and it carries heat by {{convection}}.”\n\n“But my toes!” said Noor.\n\n“That is cold air creeping across the floor on its way to the heater. Put on your socks, my dear. And let us run the ceiling fan very slowly. It will push the warm air back down.”\n\nMr Gurgle had been warming himself near the ceiling. The gentle fan swept him down with the warm air, and he landed in the biscuit tin.\n\n“Coo,” he said, with his mouth full. Noor decided that, on the whole, convection was a very good idea.'},
  inside:{title:'Why does hot stuff float up?',text:'Heating a liquid or a gas makes it expand. The particles move faster and spread out, so there is less mass in each cubic centimetre. The <b>density</b> goes down. The denser fluid around it pushes it upwards, and cooler, denser fluid sinks to take its place. That sets up a convection current.\n\nConvection can only happen in liquids and gases, because they can flow. It cannot happen in a solid.\n\n<b>Heating a room:</b> a heater low down warms the air, which rises and spreads along the ceiling. Then it cools, sinks down the cold window and comes back to the heater.\n\n<b>A kitchen pan:</b> the metal base conducts heat from the flame into the water. Then convection currents carry it up through the water. The handle is a thermal insulator, so it stays cooler.\n\n<b>Experiment:</b> a grown-up can warm a pan of water with a few grains of rice in it. The grains rise over the heat and sink at the sides, showing the current.'},
  challenge:{text:'With the heater at the <b>bottom</b>, make the water go round at a speed of <b>45 or more</b>. Then swap the heater to the top and see what happens!',
    hint:'Slide the heater power up high and wait a few seconds for the loop to speed up.',
    check:function(api){var s=api.state;return !!s.fastDone;}},
  checks:[
    {q:'Why does hot water rise above cold water?',opts:['It is less dense than the cold water around it','It is heavier than cold water','It has no particles in it'],a:0,why:'Heating makes it expand, so it becomes less dense and floats upwards.'},
    {q:'In which of these can convection happen?',opts:['A solid steel bar','A thick wooden plank','Air in a room'],a:2,why:'Convection needs a liquid or gas that can flow. A solid cannot flow.'},
    {q:'Where is the best place for a heater to warm a room by convection?',opts:['Near the ceiling','Low down, near the floor','Hung on the wall near the roof'],a:1,why:'Warm air rises. A low heater makes a loop of air that warms the whole room.'}
  ],
  home:'Freeze some water with a few drops of food colouring to make coloured ice cubes. Drop one into a clear glass of warm (not hot) tap water. Watch the cold coloured water sink in streams. Where does it go?',
  dinner:'In many fridges the freezer box is at the top, not at the bottom. Why do you think the makers did that?'});

PL.disc({id:'sun-feel',room:'2.3',icon:'☀️',title:'Heat Rays',minutes:10,
  words:['thermal-radiation','absorber','emitter','vacuum-flask'],
  cover:['2.3.7','2.3.8','2.3.9','2.3.13','2.3.14'],
  spark:'Four cans of water sit under a heat lamp: dull black, shiny black, dull white and shiny silver. Press the warm-up test and watch the thermometers. Then try the cool-down test. Which can wins each time?',
  sim:function(api){
    var st=api.state;st.mode='warm';st.run=false;st.vac=false;st.t=0;st.didWarm=false;st.didCool=false;
    var CX=[80,200,320,440],A=[.95,.6,.5,.1],NAME=['dull black','shiny black','dull white','shiny silver'],TL=4,DUR=60,P0=2,RR=.025,CC=.01,TR=20,tm=0,i;
    var Tc=[20,20,20,20],stars=[];
    for(i=0;i<26;i++)stars.push({x:R()*520,y:62+R()*112,r:1+R()*1.5});
    function start(mode){st.mode=mode;st.run=true;st.t=0;for(var k=0;k<4;k++)Tc[k]=mode==='warm'?20:80;}
    api.button('☀️ Warm-up test',function(){start('warm');});
    api.button('🥵 Cool-down test',function(){start('cool');});
    api.button('🌌 Air or empty space',function(){st.vac=!st.vac;});
    api.button('↺ Cold cans again',function(){st.run=false;st.t=0;st.mode='warm';for(var k=0;k<4;k++)Tc[k]=20;});
    api.slowBtn();
    function stepT(h){
      var lamp=st.mode==='warm'?1:0,k;
      for(k=0;k<4;k++){
        var loss=(A[k]*RR+(st.vac?0:CC))*(Tc[k]-TR);
        Tc[k]=clamp(Tc[k]+(A[k]*P0*lamp-loss)*h,0,100);
      }
    }
    api.onTick(function(dt){
      tm+=dt;
      if(st.run){
        var ds=dt*TL,n=Math.max(1,Math.ceil(ds/.1)),h=ds/n,s;
        for(s=0;s<n&&st.t<DUR;s++){stepT(h);st.t+=h;}
        if(st.t>=DUR){st.t=DUR;st.run=false;if(st.mode==='warm')st.didWarm=true;else st.didCool=true;}
      }
      var best=0,k;for(k=1;k<4;k++)if(st.mode==='warm'?Tc[k]>Tc[best]:Tc[k]<Tc[best])best=k;
      api.caption(st.t===0&&!st.run?'Press a test button to start. The cans are all at the same temperature.':
        (st.run?(st.mode==='warm'?'Warming up under the lamp...':'Cooling down in the room...'):
        (st.mode==='warm'?'Finished! The '+NAME[0]+' can warmed most. The '+NAME[3]+' can warmed least.':'Finished! The '+NAME[0]+' can cooled fastest. The '+NAME[3]+' can stayed hot longest.')));
    });
    function can(k){
      var x=CX[k],y0=190,y1=270;
      rr2(x-30,y0,60,y1-y0,8);
      ctx.fillStyle=k<2?'#2b2b33':(k===2?'#f4f1ea':'#d3dae2');ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      if(k===1||k===3){ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(x-22,y0+6,7,y1-y0-12);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+4,y0+6,4,y1-y0-12);}
      if(k===2){ctx.fillStyle='rgba(120,110,95,.25)';for(var q=0;q<14;q++)ctx.fillRect(x-25+(q*37)%50,y0+8+(q*23)%62,3,3);}
      ctx.fillStyle=k<2?'#46505c':'#b6bfc9';rr2(x-30,y0-8,60,12,5);ctx.fill();
      /* thermometer */
      rr2(x+36,y0,10,y1-y0,5);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      var fh=clamp(Tc[k]/100,0,1)*(y1-y0-6);ctx.fillStyle='#e2574c';ctx.fillRect(x+38,y1-3-fh,6,fh);
      txt(NAME[k],x,296,18,'#17395c','center');
      txt(Tc[k].toFixed(1)+' °C',x,324,20,'#9a2a20','center');
    }
    api.onDraw(function(){
      skyBg();
      var k,lampOn=st.mode==='warm'&&st.run;
      if(st.vac){ctx.fillStyle='#10182f';ctx.fillRect(0,60,520,128);stars.forEach(function(s){dot(s.x,s.y,s.r,'rgba(255,255,255,.85)');});txt('no air!',260,128,20,'#ffe9b0','center');}
      /* heat lamp */
      rr2(30,20,460,26,10);ctx.fillStyle=lampOn?'#b87a14':'#7a8794';ctx.fill();
      for(k=0;k<4;k++){circ(CX[k],46,12,lampOn?'#ffd13a':'#c9ced6','#17395c',2);}
      txt('heat lamp',260,38,18,'#fff','center');
      for(k=0;k<4;k++){
        if(lampOn){
          arrow(CX[k]-8,62,CX[k]-8,182,'#e2574c',4);
          var rl=62*(1-A[k]);if(rl>8)arrow(CX[k]+10,184,CX[k]+10+rl*.5,184-rl,'#ffb3c1',4);
        }
        if(st.mode==='cool'&&Tc[k]>24){
          var el=(10+34*A[k])*clamp((Tc[k]-20)/60,0,1);
          arrow(CX[k],182,CX[k],182-el,'#ff9b3d',4);arrow(CX[k]-24,186,CX[k]-24-el*.5,186-el*.8,'#ff9b3d',3);arrow(CX[k]+24,186,CX[k]+24+el*.5,186-el*.8,'#ff9b3d',3);
        }
        can(k);
      }
      txt('⏱ '+Math.round(st.t)+' s',484,38,18,'#fff','right');
    });
  },
  reveal:'The dull black can warmed up fastest. The shiny silver can warmed up least. In the cool-down test it was the other way round: the black can lost its heat fastest, and the silver can stayed hot longest!\n\nThe lamp’s heat travelled as invisible {{infrared}} rays. This is {{thermal-radiation|thermal radiation}}. It can cross a gap with no air at all. Press the Air or empty space button to see. Every object gives it out.\n\nA dull black surface is the best {{absorber}} and the best {{emitter}}. A shiny, light surface bounces most of the rays away, so it is a poor absorber and a poor emitter. That is why a {{vacuum-flask|vacuum flask}} has shiny silver walls.',
  story:{title:'The Black Water Tank',text:'In June, the water from the bathroom tap was nearly hot enough for chai. So was the kitchen tap. So was the garden tap.\n\n“It is the tank,” said Khala Zara, pointing at the big water tank on the roof. It was black. “The Sun’s heat rays hit it all day, and black plastic soaks up almost every one. It is an excellent {{absorber}}.”\n\n“Let us paint it white!” said Noor.\n\n“Shiny silver would be even better,” said Khala Zara. “A shiny surface bounces the {{thermal-radiation|heat rays}} away.”\n\nThey painted the tank silver. It took all afternoon, and a good deal of paint ended up on Mr Gurgle, who looked magnificent.\n\n“But hold on,” said Noor, who had been reading again. “Black things are good {{emitter|emitters}} too. So the black tank would have cooled down fast at night, wouldn’t it?”\n\n“Quite right,” said Khala Zara. “Good absorbers are good emitters. But on a summer day, the Sun wins.”\n\nShe poured them chai from her old {{vacuum-flask|vacuum flask}}. “Silver walls, and no air between them. It stops heat escaping every way there is.”\n\n“Even Mr Gurgle’s paint job?” asked Sami.\n\n“Especially Mr Gurgle’s paint job,” said Khala Zara.'},
  inside:{title:'Infrared rays, colour and shine',text:'Thermal radiation is <b>infrared radiation</b>. Every object emits it, and the hotter the object, the more it emits. It is part of the electromagnetic spectrum, so it needs no medium. It can travel through a vacuum. That is how the Sun’s heat crosses empty space to the Earth.\n\nThe surface decides how much is absorbed, emitted or reflected. <b>Dull black</b> surfaces are the best absorbers and the best emitters. <b>Shiny and white</b> surfaces are the worst: they reflect most of the radiation.\n\n<b>Experiment (absorbers):</b> put equal cans of water, painted in different colours, the same distance from a heat lamp. Compare the temperatures after a few minutes.\n<b>Experiment (emitters):</b> fill the cans with hot water and compare how fast they cool.\n\nA vacuum flask stops conduction and convection with a vacuum between double walls. Its silvered walls reflect radiation.'},
  challenge:{text:'Run <b>both</b> tests all the way to the end: the <b>warm-up test</b> and the <b>cool-down test</b>. Each one takes 60 seconds of experiment time.',
    hint:'Press the warm-up test and wait for it to finish. Then press the cool-down test and wait for that to finish too.',
    check:function(api){var s=api.state;return !!s.didWarm&&!!s.didCool;}},
  checks:[
    {q:'Which can gets hottest under the heat lamp?',opts:['Dull black','Shiny silver','Dull white'],a:0,why:'Dull black is the best absorber of heat rays.'},
    {q:'How does the Sun’s heat reach the Earth across empty space?',opts:['By conduction through the air','By convection currents in space','By thermal radiation'],a:2,why:'Thermal radiation (infrared rays) needs no stuff to travel through.'},
    {q:'You want hot chai to stay hot for as long as possible. Which cup is best?',opts:['A dull black mug','A shiny silver mug','A dull white mug'],a:1,why:'A shiny silver surface is a poor emitter, so it loses heat rays slowly.'}
  ],
  home:'Put one ice cube on a black plate and another on a white plate. Set them side by side in the sunshine. Which ice cube melts first? Why do you think so?',
  dinner:'Many people in hot countries wear light-coloured clothes and paint their houses white. Why? And why are emergency blankets shiny and silver?'});

PL.disc({id:'balancing-act',room:'2.3',icon:'⚖️',title:'In and Out',minutes:10,
  words:['thermal-balance','greenhouse-gas','greenhouse-effect'],
  cover:['2.3.10','2.3.11','2.3.12','2.3.15','2.3.17'],
  spark:'A glowing ball floats in space like a tiny planet. Sunshine arrives on the left. Heat rays leave on the right. Move the sliders and watch the temperature. When does it stop changing? What makes it warmer or colder?',
  sim:function(api){
    var st=api.state;st.S=10;st.G=0;st.A=1;st.T=255;st.inn=10;st.out=10;st.steadyT=0;
    var CAP=.6,stars=[],i;
    for(i=0;i<36;i++)stars.push({x:R()*520,y:R()*340,r:.8+R()*1.4});
    function outOf(T){return 19.15*st.A*(1-.05*st.G)*Math.pow(T/300,4);}
    api.slider('☀️ Sunshine arriving',0,20,10,.5,function(v){st.S=v;},function(v){return v.toFixed(1)+' units each second';});
    api.slider('🌫️ Greenhouse gases',0,10,0,.1,function(v){st.G=v;},function(v){return v===0?'none':v.toFixed(1);});
    api.slider('📏 Surface area (fins)',1,3,1,.1,function(v){st.A=v;},function(v){return '×'+v.toFixed(1);});
    api.button('↺ Start again',function(){st.T=255;});
    api.slowBtn();
    function fat(x1,y,x2,w,color){
      var hl=Math.min(28,Math.abs(x2-x1)*.5),dir=x2>=x1?1:-1,hw=w/2;
      ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x1,y-hw);ctx.lineTo(x2-dir*hl,y-hw);ctx.lineTo(x2-dir*hl,y-hw-w*.45);ctx.lineTo(x2,y);ctx.lineTo(x2-dir*hl,y+hw+w*.45);ctx.lineTo(x2-dir*hl,y+hw);ctx.lineTo(x1,y+hw);ctx.closePath();ctx.fill();
    }
    api.onTick(function(dt){
      var n=Math.max(1,Math.ceil(dt/.02)),h=dt/n,s;
      for(s=0;s<n;s++){st.T=clamp(st.T+(st.S-outOf(st.T))/CAP*h,3,900);}
      st.inn=st.S;st.out=outOf(st.T);
      var d=st.inn-st.out;
      st.steady=Math.abs(d)<.4;
      api.caption(st.steady?'Balanced! The energy coming in equals the energy going out, so the temperature stays steady.':
        (d>0?'More energy is coming in than going out, so the ball is getting warmer.':'Less energy is coming in than going out, so the ball is getting cooler.'));
    });
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#0c1735');g.addColorStop(1,'#1b2d5a');ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      stars.forEach(function(s){dot(s.x,s.y,s.r,'rgba(255,255,255,.8)');});
      var C=st.T-273,gg=.05*st.G,k;
      /* sun and incoming energy */
      txt('☀️',44,196,58,'#ffd13a','center');
      fat(96,170,200,2+st.inn*.9,'#ffd13a');
      /* greenhouse blanket */
      if(gg>0.001){circ(270,170,84,'rgba(127,214,138,'+(.1+gg*.9)+')','rgba(127,214,138,.9)',2);txt('greenhouse gases',270,64,18,'#a8f0b0','center');}
      /* ball with fins */
      var nf=Math.round((st.A-1)*6);
      for(k=0;k<nf;k++){var an=k/Math.max(1,nf)*6.283;ctx.save();ctx.translate(270,170);ctx.rotate(an);ctx.fillStyle='#9aa7b5';ctx.beginPath();ctx.moveTo(-8,-50);ctx.lineTo(0,-72);ctx.lineTo(8,-50);ctx.closePath();ctx.fill();ctx.restore();}
      var col=C<-5?'#cfe9ff':(C<35?'#5fa84f':(C<70?'#e8a04a':'#e2574c'));
      circ(270,170,50,col,'#fff',3);
      dot(254,152,10,'rgba(255,255,255,.35)');
      /* outgoing energy */
      fat(330,170,432,2+st.out*.9,'#ff7b5c');
      if(gg>0.001){var bl=10+gg*70;arrow(420,128,420-bl,150,'#a8f0b0',4);arrow(420,212,420-bl,190,'#a8f0b0',4);txt('sent back',506,116,18,'#a8f0b0','right');}
      /* readings */
      txt(Math.round(C)+' °C  ('+Math.round(st.T)+' K)',270,34,26,'#fff','center');
      txt('IN',14,268,18,'#ffd13a');txt('OUT',14,304,18,'#ff9b80');
      rr2(56,252,Math.max(6,st.inn*12),20,8);ctx.fillStyle='#ffd13a';ctx.fill();
      rr2(56,288,Math.max(6,Math.min(300,st.out*12)),20,8);ctx.fillStyle='#ff7b5c';ctx.fill();
      txt(st.inn.toFixed(1),64+st.inn*12,268,18,'#fff');txt(st.out.toFixed(1),64+Math.min(300,st.out*12),304,18,'#fff');
      var d=st.inn-st.out;
      txt(st.steady?'⚖️ balanced':(d>0?'🔺 warming':'🔻 cooling'),506,330,22,st.steady?'#a8f0b0':(d>0?'#ffb38a':'#9fd0f0'),'right');
    });
  },
  reveal:'The temperature stopped changing when the energy coming in matched the energy going out. We call that {{thermal-balance|thermal balance}}.\n\nIf more energy comes in than goes out, the ball warms up. If less comes in than goes out, it cools down. A hotter ball sends out more heat rays, so it warms until the two match.\n\nOn Earth, some gases in the air let sunshine in but slow the heat leaving. These are {{greenhouse-gas|greenhouse gases}}. Their blanket causes the {{greenhouse-effect|greenhouse effect}}, which keeps the Earth warm enough for us to live.',
  story:{title:'The Cloudy Night',text:'On a clear winter night, Khala Zara, Noor and Sami sat on the roof with a flask of chai, counting stars. It was freezing.\n\n“Last week it was cloudy,” said Sami, “and the roof was much warmer. Why? Clouds are not blankets.”\n\n“They are a bit like blankets,” said Khala Zara. “All day the roof soaks up the Sun’s warmth. At night it sends heat rays up into the sky. On a clear night they fly away into space, and the roof cools fast. On a cloudy night the clouds catch the rays and send some back down.”\n\n“Like the {{greenhouse-gas|greenhouse gases}}!” said Noor, who had read about them. “They keep heat in too.”\n\n“Exactly. Without the {{greenhouse-effect|greenhouse effect}}, the Earth would be about minus 18 degrees Celsius on average, not a comfortable 15.”\n\n“But why does the Earth not just keep getting hotter?” asked Sami.\n\n“Because a hotter Earth sends out more heat rays,” said Khala Zara. “It settles when the energy coming in matches the energy going out. That is {{thermal-balance|thermal balance}}. But if we add more gases that trap heat, the balance moves to a warmer temperature. That is why we must look after our air.”\n\nMr Gurgle, who liked clear nights, tucked his head under his wing and said nothing at all.'},
  inside:{title:'In, out, and what really matters',text:'An object is at a constant temperature when the rate at which it receives energy equals the rate at which it transfers energy away. If it receives energy faster than it loses it, it warms up. If more slowly, it cools down.\n\nThe rate of emission of radiation depends on the <b>surface temperature</b> (hotter means more) and the <b>surface area</b> (a bigger area means more).\n\nFor the Earth, the Sun’s radiation comes in and infrared radiation goes out from the surface. More greenhouse gas traps more of the outgoing infrared, so the Earth warms. Clouds and ice that reflect sunlight away mean less energy comes in.\n\n<b>A fire:</b> a burning log loses energy by conduction, by convection (hot gases and smoke rise) and by radiation (you feel it on your face).\n<b>A car radiator:</b> hot coolant flows through thin metal fins (conduction). Moving air carries the energy away (convection), and the big area radiates some too. The engine stays at a steady temperature when the energy lost matches the energy made.'},
  challenge:{text:'Make the ball settle at about <b>15 °C</b> (288 K) and stay <b>steady</b>. Use the sliders. The IN and OUT bars should match.',
    hint:'The ball starts cold, at −18 °C. A blanket of greenhouse gases slows the heat leaving. Slide it up slowly until the temperature settles near 15 °C.',
    check:function(api){var s=api.state;return Math.abs(s.T-288)<3&&Math.abs(s.inn-s.out)<.5;}},
  checks:[
    {q:'The ball receives energy faster than it gives energy out. What happens to its temperature?',opts:['It rises','It stays the same','It falls'],a:0,why:'More energy in than out means the ball warms up.'},
    {q:'When is an object at a steady, constant temperature?',opts:['When it receives no energy at all','When energy comes in faster than it goes out','When energy comes in at the same rate as it goes out'],a:2,why:'Steady temperature means energy in and energy out are balanced.'},
    {q:'What do greenhouse gases do?',opts:['They make the Sun brighter','They block sunshine and cool the Earth','They make the air heavier','They slow the heat leaving, so the Earth stays warmer'],a:3,why:'They absorb some of the infrared radiation leaving the Earth and send some back.'}
  ],
  home:'Ask a grown-up to pour the same amount of warm (not hot) water into a tall narrow cup and onto a wide flat plate. Check the temperature after ten minutes with a thermometer or a careful finger. Which cooled more? Why?',
  dinner:'A flask of chai stays hot for hours, but not for ever. Where does the energy go, and why does the chai end up at the same temperature as the room?'});
})();
