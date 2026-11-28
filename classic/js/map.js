/* Physics Lab v2 - the map: 7 worlds, 26 rooms.
   Rooms 1.1 to 6.2 are the 23 sections of the Cambridge IGCSE Physics 0625 syllabus (2029). World S is practical and scientist skills. */
PL.world({id:'mfe',icon:'🚀',title:'Move, Push & Power',sub:'Speed, forces, energy and pressure',c1:'#bfe0f5',c2:'#e3f2ff',syl:'1 Motion, forces and energy'});
PL.world({id:'heat',icon:'🔥',title:'Hot & Tiny',sub:'Particles, heat and temperature',c1:'#f9c9c0',c2:'#ffe6e0',syl:'2 Thermal physics'});
PL.world({id:'wave',icon:'🌊',title:'Waves, Light & Sound',sub:'Ripples, rainbows and noise',c1:'#d0c9f2',c2:'#eee9ff',syl:'3 Waves'});
PL.world({id:'elec',icon:'⚡',title:'Sparks & Magnets',sub:'Circuits, charge and magnetism',c1:'#c9f0d8',c2:'#e6fff0',syl:'4 Electricity and magnetism'});
PL.world({id:'atom',icon:'⚛️',title:'Inside the Atom',sub:'The tiniest building blocks',c1:'#f2c9e0',c2:'#ffe6f2',syl:'5 Nuclear physics'});
PL.world({id:'space',icon:'🪐',title:'Space',sub:'Earth, Moon, Sun and the stars',c1:'#a8c4e8',c2:'#d0e0f5',syl:'6 Space physics'});
PL.world({id:'sci',icon:'🕵️',title:'Scientist Skills',sub:'Fair tests, measuring and graphs',c1:'#c9e8e0',c2:'#e6f7f0',syl:'Practical skills'});

/* world 1: motion, forces and energy */
PL.room({id:'1.1',world:'mfe',title:'Measure It',syl:'1.1 Physical quantities and measurement techniques'});
PL.room({id:'1.2',world:'mfe',title:'On the Move',syl:'1.2 Motion'});
PL.room({id:'1.3',world:'mfe',title:'Heavy or Light?',syl:'1.3 Mass and weight'});
PL.room({id:'1.4',world:'mfe',title:'Sink or Float?',syl:'1.4 Density'});
PL.room({id:'1.5',world:'mfe',title:'Forces Playground',syl:'1.5 Forces'});
PL.room({id:'1.6',world:'mfe',title:'Crash & Bounce',syl:'1.6 Momentum'});
PL.room({id:'1.7',world:'mfe',title:'Energy at Work',syl:'1.7 Energy, work and power'});
PL.room({id:'1.8',world:'mfe',title:'Under Pressure',syl:'1.8 Pressure'});
/* world 2: thermal physics */
PL.room({id:'2.1',world:'heat',title:'The Particle Party',syl:'2.1 Kinetic particle model of matter'});
PL.room({id:'2.2',world:'heat',title:'Hot, Cold & Melting',syl:'2.2 Thermal properties and temperature'});
PL.room({id:'2.3',world:'heat',title:'How Heat Travels',syl:'2.3 Transfer of thermal energy'});
/* world 3: waves */
PL.room({id:'3.1',world:'wave',title:'Wiggle Waves',syl:'3.1 General properties of waves'});
PL.room({id:'3.2',world:'wave',title:'Light Show',syl:'3.2 Light'});
PL.room({id:'3.3',world:'wave',title:'The Invisible Rainbow',syl:'3.3 Electromagnetic spectrum'});
PL.room({id:'3.4',world:'wave',title:'Sound Studio',syl:'3.4 Sound'});
/* world 4: electricity and magnetism */
PL.room({id:'4.1',world:'elec',title:'Magnet Magic',syl:'4.1 Simple phenomena of magnetism'});
PL.room({id:'4.2',world:'elec',title:'Charge, Current & Volts',syl:'4.2 Electrical quantities'});
PL.room({id:'4.3',world:'elec',title:'Circuit Builder',syl:'4.3 Electric circuits'});
PL.room({id:'4.4',world:'elec',title:'Stay Safe',syl:'4.4 Electrical safety'});
PL.room({id:'4.5',world:'elec',title:'Motors & Generators',syl:'4.5 Electromagnetic effects'});
/* world 5: nuclear physics */
PL.room({id:'5.1',world:'atom',title:'Atom Builder',syl:'5.1 The nuclear model of the atom'});
PL.room({id:'5.2',world:'atom',title:'Unstable Atoms',syl:'5.2 Radioactivity'});
/* world 6: space physics */
PL.room({id:'6.1',world:'space',title:'Earth, Moon & Sun',syl:'6.1 The Earth and the Solar System'});
PL.room({id:'6.2',world:'space',title:'Stars & the Universe',syl:'6.2 Stars and the Universe'});
/* world S: practical skills */
PL.room({id:'S.1',world:'sci',title:'Fair Test Detectives',syl:'Planning and fair testing'});
PL.room({id:'S.2',world:'sci',title:'Measure Master',syl:'Measuring, units and tables'});
PL.room({id:'S.3',world:'sci',title:'Graphs & Evidence',syl:'Graphs, patterns and conclusions'});
