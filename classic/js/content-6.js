/* Physics Lab v2 - World 6, rooms 6.1 and 6.2 (Earth, Moon & Sun / Stars & the Universe)
   Cover ids used in `cover` (the syllabus restarts its numbers inside each sub-section, so they run on in file order):
   6.1.1-6.1.4 = The Earth outcomes 1-4;  6.1.5-6.1.14 = The Solar System outcomes 1-10 (6.1.4+n).
   6.2.1-6.2.2 = The Sun as a star;  6.2.3-6.2.5 = Stars outcomes 1-3 (6.2.2+n);  6.2.6-6.2.16 = The Universe outcomes 1-11 (6.2.5+n). */
(function(){
/* ---------------- small drawing helpers shared by the space sims ---------------- */
function spaceBg(){var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#08122a');g.addColorStop(1,'#1b2c4a');ctx.fillStyle=g;ctx.fillRect(0,0,520,340);}
function starField(n,seed){for(var i=0;i<n;i++){var x=(i*97+seed*41)%520,y=(i*53+seed*29)%340;dot(x,y,i%7===0?1.8:1.1,i%3===0?'#ffe9b0':'#cfe3ff');}}
function glow(x,y,r,rgb){var g=ctx.createRadialGradient(x,y,r*.2,x,y,r*2.4);g.addColorStop(0,'rgba('+rgb+',.85)');g.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*2.4,0,7);ctx.fill();}
function sunDraw(x,y,r){glow(x,y,r,'255,190,70');circ(x,y,r,'#ffb64d');circ(x,y,r*.72,'#ffd27a');}
function earthDraw(x,y,r){circ(x,y,r,'#3f87c9');ctx.fillStyle='#5fa84f';
  ctx.beginPath();ctx.ellipse(x-r*.25,y-r*.2,r*.4,r*.26,.4,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(x+r*.35,y+r*.3,r*.26,r*.2,-.3,0,7);ctx.fill();}
function rnd(seed){var s=seed;return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296;};}
function fmtN(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
function setSlider(inp,v,cb){if(inp&&inp.dispatchEvent){inp.value=v;try{inp.dispatchEvent(new Event('input'));}catch(e){cb(v);}}else cb(v);}

/* ---------------- words: room 6.1 ---------------- */
PL.word({id:'sun',w:'Sun',say:'SUN',room:'6.1',
  mean:'The huge ball of hot, glowing gas at the centre of our Solar System. It gives us light and warmth.',
  ex:'The sun rises in the east and sets in the west.',ur:'سورج',
  formal:'The Sun is the star at the centre of the Solar System. It contains most of the mass of the Solar System.'});
PL.word({id:'planet',w:'planet',say:'PLAN-it',room:'6.1',
  mean:'A big round world that goes around the {{sun}}. Earth is one.',
  ex:'Earth is the planet we live on.',
  mix:['star'],mixNote:'A planet only shines by reflecting light. A star makes its own light.',
  mixQ:[{s:'The Sun makes its own light, so it is a ___ .',a:'planet',b:'star',ans:'b',why:'Stars make their own light. Planets only reflect it.'}],
  root:'From Greek "planetes", which means "wanderer". Ancient sky-watchers saw planets wander across the stars.',ur:'سیارہ',
  formal:'A large, nearly round body that orbits the Sun and has cleared its path of other objects. Earth is one of eight planets.'});
PL.word({id:'rotation',w:'rotation',say:'roh-TAY-shun',room:'6.1',
  mean:'Spinning around on the spot, like a top. One full spin is one rotation.',
  ex:'One rotation of the fan took less than a second.',
  mix:['orbit'],mixNote:'Rotation is spinning on the spot. An orbit is travelling round something else.',
  mixQ:[{s:'The Earth spinning on its own axis is a ___ .',a:'rotation',b:'orbit',ans:'a',why:'Spinning on the spot is rotation. Going round the Sun is an orbit.'}],
  root:'From Latin "rota", which means "wheel". Think of "rotate" and "rotor".',ur:'محوری گردش',
  formal:'The Earth rotates once on its axis in approximately 24 hours. This is why we see day and night.'});
PL.word({id:'axis',w:'axis',say:'AK-sis',room:'6.1',
  mean:'The invisible straight line that a spinning thing turns around. Earth’s axis goes through the North and South Poles.',
  ex:'A spinning top turns around its axis.',
  root:'From Latin "axis", which means "axle", the rod a wheel turns on.',ur:'محور',
  formal:'The imaginary line through the North and South Poles about which the Earth rotates. It is tilted by about 23.4° compared with a line at right angles to the plane of the Earth’s orbit.'});
PL.word({id:'day',w:'day',say:'DAY',room:'6.1',
  mean:'About 24 hours: the time for Earth to spin round once. Also the bright part of it, when the Sun is up.',
  ex:'A day has twenty-four hours.',
  mix:['night','year'],mixNote:'A day is one spin of Earth. A year is one trip round the Sun.',
  mixQ:[{s:'Earth spins round once in one ___ .',a:'day',b:'year',ans:'a',why:'One spin of the Earth takes about 24 hours: one day.'}],
  ur:'دن',formal:'One day is the time for the Earth to rotate once on its axis: approximately 24 hours.'});
PL.word({id:'night',w:'night',say:'NITE',room:'6.1',
  mean:'The dark part of the day, when our side of Earth is turned away from the {{sun}}.',
  ex:'At night the sky is dark and the stars come out.',
  ur:'رات',formal:'Night occurs on the half of the Earth that is facing away from the Sun.'});
PL.word({id:'orbit',w:'orbit',say:'OR-bit',room:'6.1',
  mean:'The curved path an object takes as it travels round another, pulled by {{gravity}}.',
  ex:'The Moon follows an orbit around the Earth.',
  mix:['rotation'],mixNote:'An orbit goes round something else. A rotation is spinning on the spot.',
  mixQ:[{s:'The Earth going once round the Sun is its ___ .',a:'rotation',b:'orbit',ans:'b',why:'Travelling round the Sun is an orbit.'}],
  root:'From Latin "orbita", which means the track left by a wheel.',ur:'مدار',
  formal:'The path of an object around another object, caused by the gravitational attraction between them. The Earth orbits the Sun once in approximately 365 days.'});
PL.word({id:'year',w:'year',say:'YEER',room:'6.1',
  mean:'The time Earth takes to go once all the way round the {{sun}}: about 365 days.',
  ex:'We have a family birthday party once every year.',
  mix:['day'],mixNote:'A year is one trip round the Sun. A day is one spin of Earth.',
  mixQ:[{s:'Earth goes once round the Sun in one ___ .',a:'day',b:'year',ans:'b',why:'One orbit of the Sun takes about 365 days: one year.'}],
  ur:'سال',formal:'One year is the time for the Earth to complete one orbit of the Sun: approximately 365 days (really 365.25 days, so we add a leap day about every four years).'});
PL.word({id:'season',w:'season',say:'SEE-zun',room:'6.1',
  mean:'One part of the year with its own usual weather, such as summer or winter.',
  ex:'The monsoon is my favourite season.',
  ur:'موسم',formal:'The regular changes in weather and daylight through the year. They are caused by the tilt of the Earth’s axis as the Earth orbits the Sun.'});
PL.word({id:'tilt',w:'tilt',say:'TILT',room:'6.1',
  mean:'A lean to one side. Earth’s {{axis}} leans over, and that lean gives us {{season|seasons}}.',
  ex:'Noor gave the tray a small tilt and the chai nearly spilled.',
  ur:'جھکاؤ',formal:'The Earth’s axis is tilted by about 23.4°. As the Earth orbits the Sun the axis keeps pointing the same way in space, so each hemisphere is tilted towards the Sun for part of the year and away for the rest.'});
PL.word({id:'hemisphere',w:'hemisphere',say:'HEM-iss-feer',room:'6.1',
  mean:'One half of the Earth. The top half is the northern hemisphere. The bottom half is the southern one.',
  ex:'Pakistan is in the northern hemisphere.',
  root:'From Greek: "hemi" means half and "sphaira" means ball. Half a ball!',ur:'نصف کرہ',
  formal:'Half of the Earth, divided by the equator. When the northern hemisphere is tilted towards the Sun it has summer and the southern hemisphere has winter.'});
PL.word({id:'moon',w:'Moon',say:'MOON',room:'6.1',
  mean:'A big ball of rock that goes round a {{planet}}. Our Moon goes round Earth.',
  ex:'The moon looked like a silver coin.',ur:'چاند',
  formal:'A natural satellite that orbits a planet. The Moon orbits the Earth once in approximately one month. It does not make light; it reflects sunlight.'});
PL.word({id:'phase',w:'phase',say:'FAYZ',room:'6.1',
  mean:'How much of the Moon’s bright side we can see from Earth. It changes through the month.',
  ex:'Each night the Moon is in a different phase.',
  formal:'A phase of the Moon is the shape of its lit part as seen from the Earth. The cycle of phases repeats about every month because of the Moon’s orbit round the Earth.'});
PL.word({id:'new-moon',w:'new Moon',say:'NYOO MOON',room:'6.1',
  mean:'The phase when the Moon’s bright side faces away from us, so we cannot see it.',
  ex:'There is no light at a new Moon, so the stars shine brightly.',ur:'نیا چاند',
  formal:'New Moon: the Moon is between the Earth and the Sun, so the side facing the Earth is not lit.'});
PL.word({id:'full-moon',w:'full Moon',say:'FULL MOON',room:'6.1',
  mean:'The phase when we see the whole bright face of the Moon, like a big round lamp.',
  ex:'We walked home by the light of the full Moon.',ur:'پورا چاند',
  formal:'Full Moon: the Earth is roughly between the Sun and the Moon, so the whole face of the Moon that we see is lit.'});
PL.word({id:'crescent',w:'crescent',say:'KRESS-unt',room:'6.1',
  mean:'The thin, curved shape of a Moon with only a sliver lit.',
  ex:'The crescent Moon looked like a golden smile.',
  root:'Latin "crescere" means "to grow". It first named the growing Moon.',ur:'ہلال',
  formal:'Crescent: a phase in which less than half of the visible face of the Moon is lit.'});
PL.word({id:'solar-system',w:'Solar System',say:'SOH-ler SIS-tum',room:'6.1',
  mean:'The {{sun}} and everything that goes round it: planets, moons, comets and asteroids.',
  ex:'Our Solar System has eight planets.',
  root:'From Latin "sol", which means sun. "Solar" means "of the sun".',ur:'نظامِ شمسی',
  formal:'The Sun and the objects that orbit it: eight planets, dwarf planets and other minor planets, moons, asteroids and comets. The Sun contains most of the mass.'});
PL.word({id:'dwarf-planet',w:'dwarf planet',say:'DWORF PLAN-it',room:'6.1',
  mean:'A small, round world that goes round the {{sun}} but has not cleared other space rocks from its path. Pluto is one.',
  ex:'Pluto is a dwarf planet far beyond Neptune.',ur:'بونا سیارہ',
  formal:'A minor planet that orbits the Sun and is nearly round, but has not cleared other objects from its orbit. Pluto is a dwarf planet.'});
PL.word({id:'asteroid',w:'asteroid',say:'AS-ter-oyd',room:'6.1',
  mean:'A lump of rock or metal that goes round the {{sun}}. Most are in a belt between Mars and Jupiter.',
  ex:'An asteroid is like a giant rock floating in space.',
  mix:['comet'],mixNote:'An asteroid is rock or metal. A comet is ice and dust with a tail.',
  mixQ:[{s:'A lump of rock in the belt between Mars and Jupiter is an ___ .',a:'asteroid',b:'comet',ans:'a',why:'Asteroids are rocky. Comets are icy and grow tails near the Sun.'}],
  root:'From Greek: "aster" means star and "-oid" means "like". Through a telescope, they look like tiny stars.',ur:'سیارچہ',
  formal:'A minor planet: a rocky body, smaller than a planet, that orbits the Sun. Most lie in the asteroid belt between the orbits of Mars and Jupiter.'});
PL.word({id:'comet',w:'comet',say:'KOM-it',room:'6.1',
  mean:'A ball of ice and dust that circles the {{sun}} on a long path. Near the Sun it grows a glowing tail.',
  ex:'The comet had a long shining tail.',
  mix:['asteroid'],mixNote:'A comet is ice and dust and grows a tail near the Sun. An asteroid is rock.',
  mixQ:[{s:'A ball of ice and dust with a glowing tail is a ___ .',a:'asteroid',b:'comet',ans:'b',why:'Comets are made of ice and dust. The Sun’s heat makes the tail.'}],
  root:'From Greek "kometes", which means "long-haired". The tail looks like long hair.',ur:'دم دار ستارہ',
  formal:'A small body of ice and dust that orbits the Sun in a very long elliptical orbit. Near the Sun it develops a tail that points away from the Sun.'});
PL.word({id:'natural-satellite',w:'natural satellite',say:'NATCH-rul SAT-uh-lite',room:'6.1',
  mean:'A moon: an object made by nature, not by people, that goes round a {{planet}}.',
  ex:'Earth has one natural satellite, the Moon.',
  mix:['satellite'],mixNote:'A natural satellite is a moon. People build the other kind.',
  formal:'A natural satellite is a moon: a natural body that orbits a planet. Moons orbit planets; planets orbit the Sun.'});
PL.word({id:'light-speed',w:'speed of light',say:'SPEED of LITE',room:'6.1',
  mean:'How fast light travels: about 300 000 kilometres every second. Nothing goes faster.',
  ex:'The speed of light is so big that light crosses a room in no time.',ur:'روشنی کی رفتار',
  formal:'The speed of light in a vacuum is 3.0 × 10⁸ m/s (300 000 km/s). Use time = distance ÷ speed: sunlight takes about 500 s (8.3 minutes) to reach the Earth.'});
PL.word({id:'interstellar-cloud',w:'interstellar cloud',say:'in-ter-STEL-ar KLOWD',room:'6.1',
  mean:'A huge cloud of gas and dust floating in the space between the {{star|stars}}.',
  ex:'A new star can be born inside an interstellar cloud.',
  root:'"Inter" means between and "stellar" means "of stars" (Latin "stella").',
  formal:'A cloud of gas (mostly hydrogen) and dust in the space between stars. It contains many chemical elements. Gravity can pull it together to form stars and planets.'});
PL.word({id:'accretion',w:'accretion',say:'uh-KREE-shun',room:'6.1',
  mean:'Small bits sticking together and slowly growing into bigger and bigger lumps.',
  ex:'Accretion built the snowball: more and more snow stuck to it.',
  root:'From Latin "crescere", to grow. "Crescent" comes from the same word.',
  formal:'Accretion: the process in which dust and gas are pulled together by {{gravity}} and stick to form larger and larger bodies, such as planets.'});
PL.word({id:'accretion-disc',w:'accretion disc',say:'uh-KREE-shun DISK',room:'6.1',
  mean:'A flat, spinning, ring-shaped cloud of gas and dust around a new {{star}}.',
  ex:'The accretion disc looked like a spinning record.',
  formal:'A rotating disc of gas and dust around a young star. A cloud that rotates flattens into a disc as gravity pulls it in, and planets form in the disc by accretion.'});
PL.word({id:'rocky-planet',w:'rocky planet',say:'ROK-ee PLAN-it',room:'6.1',
  mean:'A small {{planet}} made mostly of rock and metal, with a solid surface. Mercury, Venus, Earth and Mars are rocky.',
  ex:'Mars is a rocky planet covered in red dust.',
  formal:'The four planets nearest the Sun are small and rocky. They formed where it was hot, so only rock and metals could stay solid and stick together.'});
PL.word({id:'gas-giant',w:'gas giant',say:'GAS JY-unt',room:'6.1',
  mean:'A huge {{planet}} made mostly of gas, with no solid ground to stand on. Jupiter is the biggest.',
  ex:'Jupiter is a gas giant with no ground to stand on.',
  formal:'The four planets furthest from the Sun (Jupiter, Saturn, Uranus, Neptune) are large and gaseous. They formed in the cold outer disc, where there was a lot of material, and their strong gravity held on to gas.'});
PL.word({id:'orbital-radius',w:'orbital radius',say:'OR-bit-ul RAY-dee-us',room:'6.1',
  mean:'The distance from the middle of an {{orbit}} to the object going round. For a planet: its distance from the {{sun}}.',
  ex:'The orbital radius of the Earth is about 150 million kilometres.',
  formal:'r: the average radius of the orbit, measured in metres (m) or kilometres (km).'});
PL.word({id:'orbital-period',w:'orbital period',say:'OR-bit-ul PEER-ee-ud',room:'6.1',
  mean:'The time an object takes to go once all the way round its {{orbit}}.',
  ex:'The orbital period of Mars is nearly two years.',
  mix:['orbital-speed'],mixNote:'The period is a time. The speed says how fast the object moves.',
  mixQ:[{s:'Mars takes 687 days to go round the Sun. That is its ___ .',a:'orbital-period',b:'orbital-speed',ans:'a',why:'A length of time for one lap is the orbital period.'}],
  formal:'T: the time taken for one complete orbit, measured in seconds (s), days or years.'});
PL.word({id:'orbital-speed',w:'orbital speed',say:'OR-bit-ul SPEED',room:'6.1',
  mean:'How fast an object moves along its {{orbit}}.',
  ex:'The orbital speed of the Earth is about thirty kilometres every second.',
  mix:['orbital-period'],mixNote:'The speed says how fast. The period is the time for one lap.',
  mixQ:[{s:'The Earth moves round the Sun at about 30 km each second. That is its ___ .',a:'orbital-period',b:'orbital-speed',ans:'b',why:'Distance covered each second is speed.'}],
  formal:'Average orbital speed v = 2πr ÷ T, where r is the average radius of the orbit and T is the orbital period. In one orbit the object travels the circumference, 2πr.'});
PL.word({id:'satellite',w:'satellite',say:'SAT-uh-lite',room:'6.1',
  mean:'Any object that goes round a bigger one. A moon is a natural one. A spacecraft we launch is a made one.',
  ex:'A satellite circles the Earth and sends us weather pictures.',
  root:'From Latin "satelles", an attendant who follows along beside someone important.',
  formal:'A satellite is an object that orbits a larger body. Natural satellites are moons; artificial satellites are launched by people.'});
PL.word({id:'circular-orbit',w:'circular orbit',say:'SUR-kyoo-lar OR-bit',room:'6.1',
  mean:'An orbit shaped like a circle, where the object stays the same distance from what it goes round.',
  ex:'A satellite in a circular orbit stays the same height above the ground.',
  formal:'In a circular orbit the object moves at constant speed at a constant distance from the centre. The gravitational attraction provides the force that keeps it moving in a circle.'});
PL.word({id:'gravitational-attraction',w:'gravitational attraction',say:'grav-ih-TAY-shun-ul uh-TRAK-shun',room:'6.1',
  mean:'The pull that every heavy object has on other objects. Big objects, like the {{sun}}, pull very strongly.',
  ex:'The gravitational attraction of the Sun keeps Earth in its orbit.',
  formal:'The force of attraction between masses. The gravitational attraction of the Sun on a planet is the force that keeps the planet in orbit. It gets weaker as the distance from the Sun increases.'});
PL.word({id:'escape-speed',w:'escape speed',say:'ess-KAPE SPEED',room:'6.1',
  mean:'The speed you need to break free from a planet’s or star’s pull and never fall back.',
  ex:'A rocket needs escape speed to leave the Earth for good.',
  formal:'The minimum speed at which an object must move to escape from the gravitational attraction of a body. From the Earth’s surface it is about 11 km/s.'});
PL.word({id:'elliptical-orbit',w:'elliptical orbit',say:'ih-LIP-tih-kul OR-bit',room:'6.1',
  mean:'An orbit shaped like a squashed circle, called an ellipse. Think of a stretched circle, an oval.',
  ex:'A comet follows a long elliptical orbit around the Sun.',ur:'بیضوی مدار',
  formal:'Planets, minor planets and comets move on elliptical orbits. The Sun is at one focus of the ellipse, not at its centre, unless the orbit is approximately circular.'});
PL.word({id:'perihelion',w:'perihelion',say:'pair-ih-HEE-lee-un',room:'6.1',
  mean:'The point in an orbit where an object is closest to the {{sun}}.',
  ex:'The comet moves fastest at perihelion.',
  mix:['aphelion'],mixNote:'Perihelion is nearest the Sun. Aphelion is furthest from it.',
  mixQ:[{s:'The comet is closest to the Sun at ___ .',a:'perihelion',b:'aphelion',ans:'a',why:'"Peri" means near.'}],
  root:'Greek "peri" means near and "helios" means sun. Near-sun!',
  formal:'The point on an orbit nearest the Sun, where the object has its greatest speed.'});
PL.word({id:'aphelion',w:'aphelion',say:'ap-HEE-lee-un',room:'6.1',
  mean:'The point in an orbit where an object is furthest from the {{sun}}.',
  ex:'At aphelion the comet is far away and moves slowly.',
  mix:['perihelion'],mixNote:'Aphelion is furthest from the Sun. Perihelion is nearest.',
  mixQ:[{s:'The comet is slowest and furthest from the Sun at ___ .',a:'perihelion',b:'aphelion',ans:'b',why:'"Apo" means away from.'}],
  root:'Greek "apo" means away from and "helios" means sun.',
  formal:'The point on an orbit furthest from the Sun, where the object has its least speed.'});
/* ---------------- words: room 6.2 ---------------- */
PL.word({id:'star',w:'star',say:'STAR',room:'6.2',
  mean:'A huge ball of hot, glowing gas that makes its own light. The {{sun}} is our nearest one.',
  ex:'Every star we see at night is a faraway sun.',
  mix:['planet'],mixNote:'A star makes its own light. A planet only reflects light.',
  mixQ:[{s:'A huge ball of gas that makes its own light is a ___ .',a:'planet',b:'star',ans:'b',why:'Stars shine by their own nuclear fusion.'}],
  ur:'ستارہ',formal:'A star is a very hot ball of gas that gives out energy produced by nuclear reactions in its core. The Sun is a star of medium size.'});
PL.word({id:'hydrogen',w:'hydrogen',say:'HY-dro-jen',room:'6.2',
  mean:'The lightest gas of all, and the most common thing in the Universe. Stars use it as fuel.',
  ex:'The Sun is mostly hydrogen.',
  root:'From Greek "hydor" (water) and "genes" (making). Hydrogen makes water when it burns.',ur:'ہائیڈروجن',
  formal:'The simplest and most common element. About three quarters of the Sun’s mass is hydrogen. In stable stars, hydrogen {{nucleus|nuclei}} fuse to form helium.'});
PL.word({id:'helium',w:'helium',say:'HEE-lee-um',room:'6.2',
  mean:'The second-lightest gas. Stars make it from hydrogen, and it fills party balloons.',
  ex:'A helium balloon floats up to the ceiling.',
  root:'From Greek "helios", the sun. Helium was spotted in the Sun’s light before anyone found it on Earth!',ur:'ہیلیئم',
  formal:'An element formed by the fusion of hydrogen. The Sun is about one quarter helium by mass.'});
PL.word({id:'galaxy',w:'galaxy',say:'GAL-ak-see',room:'6.2',
  mean:'A giant family of billions of stars, with gas and dust, held together by {{gravity}}.',
  ex:'Each galaxy has billions of stars.',
  root:'From Greek "gala", which means milk, because the Milky Way looks like spilt milk across the sky.',ur:'کہکشاں',
  formal:'A galaxy is a very large group of stars (many billions), together with gas and dust, held together by gravitational attraction.'});
PL.word({id:'milky-way',w:'Milky Way',say:'MIL-kee WAY',room:'6.2',
  mean:'The galaxy our {{sun}} lives in. On a dark night it looks like a pale, milky band across the sky.',
  ex:'The Sun is one of billions of stars in the Milky Way.',
  formal:'The Milky Way is the galaxy that contains the Sun. Its diameter is approximately 100 000 light-years. The other stars in it are much further from the Earth than the Sun is.'});
PL.word({id:'universe',w:'Universe',say:'YOO-ni-verss',room:'6.2',
  mean:'Everything that exists: all of space, all the galaxies, all the stars and planets.',
  ex:'There are billions of galaxies in the universe.',
  root:'From Latin "unus" (one) and "versus" (turned): "all turned into one".',ur:'کائنات',
  formal:'The Universe is all of space and everything in it. It contains many billions of galaxies, and it is expanding.'});
PL.word({id:'light-year',w:'light-year',say:'LITE-yeer',room:'6.2',
  mean:'A distance, not a time! How far light travels in one whole year: nearly ten million million kilometres.',
  ex:'The nearest star outside our Solar System is over four light-years away.',
  mix:['year'],mixNote:'A light-year measures distance. A year measures time.',
  mixQ:[{s:'A light-year is a unit of ___ .',a:'distance',b:'time',ans:'a',why:'It is how far light travels in a year, so it is a distance.'}],
  ur:'نوری سال',formal:'One light-year is the distance travelled by light in a vacuum in one year. 1 light-year = 9.5 × 10¹⁵ m.'});
PL.word({id:'nebula',w:'nebula',say:'NEB-yoo-la',room:'6.2',
  mean:'A glowing cloud of gas and dust in space. New stars are born in some, and dying stars leave others.',
  ex:'The nebula glowed pink and blue in the telescope picture.',
  root:'Latin for "cloud" or "mist". More than one are called nebulae.',ur:'سحابیہ',
  formal:'A cloud of gas and dust in space. Stars form from nebulae. A supernova forms a nebula containing hydrogen and new heavier elements.'});
PL.word({id:'protostar',w:'protostar',say:'PRO-toh-star',room:'6.2',
  mean:'A baby {{star}}: a cloud that is falling inwards and getting hotter, but is not shining by fusion yet.',
  ex:'A protostar gets hotter as it shrinks.',
  root:'Greek "protos" means first. A protostar is a "first star".',
  formal:'A protostar is an interstellar cloud collapsing and increasing in temperature as a result of its internal gravitational attraction.'});
PL.word({id:'main-sequence',w:'main sequence',say:'MAYN SEE-kwunss',room:'6.2',
  mean:'The long, steady, grown-up part of a star’s life, when it shines by fusing hydrogen.',
  ex:'The Sun is in the middle of its main sequence life.',
  formal:'A protostar becomes a stable star when the inward force of gravitational attraction is balanced by an outward force due to the high temperature in the centre. A stable star on the main sequence fuses hydrogen into helium.'});
PL.word({id:'red-giant',w:'red giant',say:'RED JY-unt',room:'6.2',
  mean:'A huge, red {{star}} that swells up when a medium star like our {{sun}} starts to run out of hydrogen.',
  ex:'In about five billion years the Sun will swell into a red giant.',
  formal:'Most stars expand to form red giants when most of the hydrogen in the centre of the star has been converted to helium.'});
PL.word({id:'red-supergiant',w:'red supergiant',say:'RED SOO-per-JY-unt',room:'6.2',
  mean:'An enormous red star, even bigger than a red giant. Only very heavy stars become one.',
  ex:'A red supergiant is so big it could swallow the orbits of the inner planets.',
  formal:'More massive stars expand to form red supergiants when most of the hydrogen in the centre has been converted to helium. A red supergiant explodes as a supernova.'});
PL.word({id:'planetary-nebula',w:'planetary nebula',say:'PLAN-it-air-ee NEB-yoo-la',room:'6.2',
  mean:'The glowing shell of gas that a red giant puffs off at the end of its life, leaving a tiny hot core.',
  ex:'The planetary nebula looked like a glowing ring around a tiny star.',
  root:'It has nothing to do with planets! Early telescopes showed round shapes that looked a bit like planets.',
  formal:'A red giant from a less massive star forms a planetary nebula with a white dwarf star at its centre.'});
PL.word({id:'white-dwarf',w:'white dwarf',say:'WITE DWORF',room:'6.2',
  mean:'A small, very hot, white star left over from a medium star. It is about as big as Earth.',
  ex:'The white dwarf is tiny but very, very heavy.',ur:'سفید بونا',
  formal:'The small, dense, hot core left at the centre of a planetary nebula. It slowly cools as time passes.'});
PL.word({id:'supernova',w:'supernova',say:'SOO-per-NOH-vuh',room:'6.2',
  mean:'The huge explosion of a very heavy star at the end of its life. It briefly shines like a whole galaxy.',
  ex:'A supernova scatters new elements into space.',
  root:'"Nova" is Latin for "new". Long ago people thought a brand-new star had appeared.',
  formal:'A red supergiant explodes as a supernova, forming a nebula containing hydrogen and new heavier elements, and leaving behind a neutron star or a black hole at its centre.'});
PL.word({id:'neutron-star',w:'neutron star',say:'NYOO-tron STAR',room:'6.2',
  mean:'The tiny, super-heavy core left after a supernova. It is the size of a city but heavier than the {{sun}}.',
  ex:'A neutron star is as small as a city but heavier than the Sun.',
  formal:'The dense core of a massive star left behind after a supernova. It is made almost entirely of {{neutron|neutrons}}.'});
PL.word({id:'black-hole',w:'black hole',say:'BLAK HOLE',room:'6.2',
  mean:'A place in space where gravity is so strong that nothing, not even light, can escape.',
  ex:'Light cannot escape from a black hole.',ur:'بلیک ہول',
  formal:'A black hole may be left at the centre of a red supergiant after it explodes as a supernova. Its gravitational field is so strong that not even light can escape.'});
PL.word({id:'redshift',w:'redshift',say:'RED-shift',room:'6.2',
  mean:'The stretching of light from far-away galaxies into longer waves, which moves its colours towards red.',
  ex:'Astronomers measure the redshift of distant galaxies.',
  mix:['receding'],mixNote:'Receding is the galaxy moving away. Redshift is what that does to its light.',
  formal:'Redshift is an increase in the observed {{wavelength}} of electromagnetic radiation emitted from receding stars and galaxies. Light from distant galaxies appears redshifted compared with light emitted on the Earth.'});
PL.word({id:'receding',w:'receding',say:'rih-SEED-ing',room:'6.2',
  mean:'Moving away from us. A receding galaxy gets further and further away.',
  ex:'The receding train got smaller and smaller as it left.',
  root:'From Latin "recedere", to go back.',
  formal:'Receding: moving away from the observer, here away from the Earth.'});
PL.word({id:'expanding-universe',w:'expanding Universe',say:'ik-SPAND-ing YOO-ni-verss',room:'6.2',
  mean:'The idea that space itself is stretching, so the galaxies are getting further apart from each other.',
  ex:'In an expanding universe, the galaxies get further and further apart.',
  formal:'Redshift in the light from distant galaxies is evidence that the Universe is expanding, and it supports the {{big-bang|Big Bang}} theory.'});
PL.word({id:'spectral-line',w:'spectral line',say:'SPEK-trul LINE',room:'6.2',
  mean:'A thin line of one exact colour in a star’s light. Each kind of atom makes its own lines.',
  ex:'The spectral line moved towards the red end of the rainbow.',
  formal:'A feature of a {{spectrum}} at one particular wavelength, made by one particular element. Comparing its observed wavelength with its wavelength measured on Earth gives the redshift.'});
PL.word({id:'big-bang',w:'Big Bang',say:'BIG BANG',room:'6.2',
  mean:'Scientists’ best-supported explanation for how the Universe began: very hot, very dense, then growing bigger ever since.',
  ex:'The Big Bang theory says the universe began very small, hot and dense.',ur:'عظیم دھماکا',
  formal:'The Big Bang theory: all the matter in the Universe was once at a single point, and the Universe has been expanding ever since. Evidence includes the redshift of distant galaxies and the cosmic microwave background radiation.'});
PL.word({id:'hubble-constant',w:'Hubble constant',say:'HUB-ul KON-stunt',room:'6.2',
  mean:'A number that tells us how fast a galaxy moves away for each bit of distance it is from us.',
  ex:'The Hubble constant tells us how quickly the universe is expanding.',
  root:'Named after astronomer Edwin Hubble, who found in the 1920s that faraway galaxies move away faster.',
  formal:'H0 = v ÷ d, where v is the speed at which a galaxy is moving away from the Earth and d is its distance from the Earth. The current estimate is H0 = 2.2 × 10⁻¹⁸ per second. 1 ÷ H0 estimates the age of the Universe.'});
PL.word({id:'standard-candle',w:'standard candle',say:'STAN-durd KAN-dul',room:'6.2',
  mean:'A space object whose real brightness we know, so how dim it looks tells us how far away it is.',
  ex:'A distant supernova can be used as a standard candle.',
  formal:'A source of known real brightness. The distance d of a far galaxy can be found from the brightness of a supernova in that galaxy: the dimmer it looks, the further away it is.'});
PL.word({id:'cosmic-microwave-background',w:'cosmic microwave background',say:'KOZ-mik MY-kroh-wayv BAK-ground',room:'6.2',
  mean:'A faint glow of {{microwave|microwaves}} that comes from every direction in space. It is left over from the early Universe.',
  ex:'The cosmic microwave background reaches us from every part of the sky.',
  formal:'Cosmic microwave background radiation (CMBR): microwave radiation of a specific frequency, observed at all points in space. It was produced shortly after the Universe formed and has been stretched by the expansion of the Universe into the microwave region of the {{electromagnetic-spectrum}}.'});
PL.word({id:'afterglow',w:'afterglow',say:'AF-ter-gloh',room:'6.2',
  mean:'The glow that is left behind after something very hot has gone, like soft light after the sun sets.',
  ex:'The afterglow of the sunset stayed in the sky.',
  formal:'The cosmic microwave background is the afterglow of the early, hot Universe: its light, stretched into microwaves.'});

/* ---------------- discoveries: room 6.1 ---------------- */
function hm(v){var h=Math.floor(v+1e-6),m=Math.round((v-h)*60);if(m===60){h++;m=0;}var hh=h%24,ap=hh<12?'am':'pm',h12=hh%12===0?12:hh%12;return h12+':'+(m<10?'0':'')+m+' '+ap;}
function syncSlider(inp,v,fmt){try{if(inp&&inp.parentNode&&inp.parentNode.querySelector){inp.value=v;var s=inp.parentNode.querySelector('.val');if(s)s.textContent=fmt?fmt(+v):v;}}catch(e){}}
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'],MST=[1,32,60,91,121,152,182,213,244,274,305,335];
function monthOf(d){var k=0;for(var i=0;i<12;i++)if(d>=MST[i])k=i;return MON[k];}

/* 1. day and night */
PL.disc({id:'day-night',room:'6.1',icon:'🌍',title:'Spin the Earth',minutes:9,
  words:['sun','planet','rotation','axis','day','night'],
  cover:['6.1.1'],
  spark:'Press <b>Spin Earth</b> and watch the little house ride round the world. Slide the clock too. When is the house in the light? When is it in the dark? Where in the sky does the Sun seem to appear?',
  sim:function(api){
    var st=api.state;st.hour=9;st.play=false;st.total=0;st.turns=0;
    var inp=api.slider('⏰ Time at the house',0,24,9,.25,function(v){st.hour=v;st.play=false;},hm);
    api.button('🌀 Spin Earth',function(){st.play=!st.play;},'go');
    api.slowBtn();
    function note(h){
      if(h<5.5||h>=19)return 'Night: our house is on the dark side, turned away from the Sun.';
      if(h<6.5)return 'Sunrise! The house is just turning into the light. The Sun peeks up in the east.';
      if(h<11)return 'Morning: the Sun climbs higher in the east.';
      if(h<13)return 'Noon: the house faces the Sun, so the Sun is at its highest.';
      if(h<17.5)return 'Afternoon: the Sun sinks towards the west.';
      if(h<18.5)return 'Sunset: the house is turning away from the light. The Sun goes down in the west.';
      return 'Dusk: the last light fades as the house turns into the dark.';
    }
    api.onTick(function(dt){
      if(st.play){var d=dt*3;st.hour+=d;st.total+=d;if(st.hour>=24)st.hour-=24;st.turns=Math.floor(st.total/24);syncSlider(inp,st.hour,hm);}
      api.caption(note(st.hour)+(st.turns?' Full spins so far: '+st.turns+'.':''));
    });
    api.onDraw(function(){
      var h=st.hour,cx=160,cy=176,r=78,a=Math.PI-(h-12)/24*2*Math.PI;
      spaceBg();starField(26,3);
      sunDraw(8,cy,26);
      for(var i=-2;i<=2;i++)arrow(52,cy+i*32,78,cy+i*32,'#ffd27a',3);
      circ(cx,cy,r,'#3f87c9');
      [[.2,.5,18,11],[1.9,.55,15,9],[3.3,.45,20,12],[4.6,.6,13,8]].forEach(function(b){
        var an=a+b[0],x=cx+Math.cos(an)*r*b[1],y=cy+Math.sin(an)*r*b[1];
        ctx.fillStyle='#5fa84f';ctx.beginPath();ctx.ellipse(x,y,b[2],b[3],an,0,7);ctx.fill();});
      ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.clip();ctx.fillStyle='rgba(8,18,40,.62)';ctx.fillRect(cx,cy-r,r,2*r);ctx.restore();
      circ(cx,cy,r,null,'#cfe8ff',2);
      dot(cx,cy,4,'#fff');txt('axis',cx+8,cy+6,18,'#fff');
      ctx.font='24px serif';ctx.textAlign='center';ctx.fillStyle='#fff';
      ctx.fillText('🏠',cx+(r+10)*Math.cos(a),cy+(r+10)*Math.sin(a)+8);ctx.textAlign='left';
      txt('↺ Earth spins this way',cx,cy-r-14,18,'#ffd27a','center');
      txt('Top view (North Pole)',cx,cy+r+34,18,'#cfe8ff','center');
      /* the view from the house */
      var bx=300,by=44,bw=212,bh=150,y0=by+120,alt=70*Math.sin(Math.PI*(h-6)/12),day=clamp((alt+8)/20,0,1);
      txt('View from the house',bx+bw/2,34,18,'#cfe8ff','center');
      ctx.save();ctx.beginPath();ctx.rect(bx,by,bw,bh);ctx.clip();
      ctx.fillStyle='#0b1730';ctx.fillRect(bx,by,bw,bh);
      ctx.globalAlpha=day;ctx.fillStyle='#8fd0f5';ctx.fillRect(bx,by,bw,bh);ctx.globalAlpha=1;
      if(Math.abs(alt)<10){ctx.fillStyle='rgba(255,150,70,'+(0.4*(1-Math.abs(alt)/10)).toFixed(2)+')';ctx.fillRect(bx,by+60,bw,100);}
      if(day<.6)for(var k=0;k<14;k++)dot(bx+(k*47)%bw,by+(k*29)%100,1.4,'rgba(255,255,255,'+(0.8*(1-day/.6)).toFixed(2)+')');
      if(alt>-12)sunDraw(bx+(h-6)/12*bw,y0-(alt/70)*112,14);
      ctx.fillStyle=day>.3?'#6bae5b':'#24402b';ctx.fillRect(bx,y0,bw,bh-(y0-by));
      ctx.restore();
      rr2(bx,by,bw,bh,6);ctx.strokeStyle='#cfe8ff';ctx.lineWidth=2;ctx.stroke();
      txt('E',bx+8,y0+23,18,'#fff');txt('W',bx+bw-24,y0+23,18,'#fff');
      panel(bx,208,bw,50,'rgba(255,253,246,.95)');
      txt('🕐 '+hm(h),bx+bw/2,242,24,'#17395c','center');
      txt(alt>0?'☀ day-time':'🌙 night-time',bx+bw/2,292,22,alt>0?'#ffd27a':'#cfe8ff','center');
    });
  },
  reveal:'You just watched the {{sun}} "move" across the sky. But the Sun stayed still. It was the Earth that turned!\n\nEarth is a {{planet}}. It spins around an invisible line called its {{axis}}. One full spin is one {{rotation}}, and it takes about 24 hours. We call that a {{day}}.\n\nThe side of Earth facing the Sun is in daylight. The side turned away is in the dark: {{night}}.\n\nSo the Sun seems to rise in the east, climb, and set in the west. It only looks that way because we are turning.',
  story:{title:'The Great Mango Spin',text:'At dawn the rooftop was cold and quiet. Sami sat wrapped in a blanket, glaring at the eastern sky.\n\n“The Sun is late,” he grumbled. “It must be stuck in traffic.”\n\n“Nobody has to wake the Sun,” said Khala Zara, pouring chai. “Come here. I have a demonstration!”\n\nShe stood a torch on a stool. That was the {{sun}}. Then she held up a big mango with a toothpick pushed through it. “This is our {{planet}}. The toothpick is its {{axis}}. And this tiny sticker is our house.”\n\n“Behold,” sighed Noor, not looking up from her book, “the Mango of Destiny.”\n\nKhala Zara turned the mango slowly. The sticker house slid into the torchlight. “{{day|Day}},” she said. She kept turning. The sticker slid round into shadow. “{{night|Night}}.”\n\n“But the torch never moved!” said Sami.\n\n“Exactly! One {{rotation}} of the mango is one day. Earth does it every twenty-four hours. The Sun only looks as if it is walking across the sky because we are being carried round,” she finished.\n\nMr Gurgle, watching from the water tank, thought this was the silliest thing he had ever heard. He fell off the tank, which proved nothing.\n\nJust then a gold edge of the real Sun peeked over the rooftops. “Sunrise,” whispered Noor. “Our house just turned into the light.”\n\nBiscuit the cat, who had been sitting on the mango, was gently rotated onto the floor. “Sorry, Biscuit,” said Khala Zara. “That is also physics.”'},
  inside:{title:'Why does the Sun seem to move?',text:'Earth is a {{planet}} that spins around its {{axis}}: an invisible line through the North and South Poles. One spin takes about 24 hours.\n\nEarth turns towards the east. So the Sun appears in the east in the morning, climbs high at noon, and sinks in the west in the evening. This is the <b>apparent motion</b> of the Sun. It looks like the Sun is moving, but we are the ones turning.\n\nSome quick maths: one spin is 360° in 24 hours. That is 360 ÷ 24 = <b>15° every hour</b>. Your house turns 15° each hour.\n\nEarth’s axis is not upright. It is tilted by about 23.4°, and it always points the same way in space. That tilt gives us seasons. You will meet it in the next discovery.\n\nWhat if Earth spun twice as fast? A day would last only 12 hours!'},
  challenge:{text:'Make it <b>sunrise</b> at the house. Set the clock so the Sun is just peeking over the horizon on the east side (the left).',
    hint:'Sunrise happens in the early morning. Try a time around 6 o’clock.',
    check:function(api){var h=api.state.hour;return h>=5.5&&h<=6.5;}},
  checks:[
    {q:'Why does the Sun seem to move across the sky each day?',opts:['The Sun travels round the Earth','The Earth spins round once a day','Clouds push the Sun along'],a:1,why:'The Earth rotates, so the Sun only appears to move.'},
    {q:'About how long does the Earth take to spin round once?',opts:['24 hours','365 days','One month'],a:0,why:'One spin takes about 24 hours. That is one day.'},
    {q:'It is night at your house. What is true?',opts:['The Sun has gone out','The Moon is blocking the Sun','Your side of Earth is turned away from the Sun'],a:2,why:'Night happens on the half of Earth facing away from the Sun.'}
  ],
  home:'In a dark room, let a torch be the Sun and an orange be the Earth. Stick a tiny paper house on it and turn the orange slowly. When does the house see the light? Ask a grown-up to help hold the torch still.',
  dinner:'We say "the Sun is rising", but the Sun is not moving. Why do we still say it? And what time is it on the other side of the world right now?'});

/* 2. seasons */
PL.disc({id:'seasons',room:'6.1',icon:'🍂',title:'Round the Sun',minutes:10,
  words:['orbit','year','season','tilt','hemisphere'],
  cover:['6.1.2'],
  spark:'Slide the day of the year and watch Earth travel round the Sun. Look at the little rooftop on the right. How high is the Sun at noon? How long is the daylight? When are the days longest?',
  sim:function(api){
    var st=api.state;st.day=80;st.play=false;st.hours=12;st.noon=60;st.decl=0;
    function calc(){var d=23.44*Math.sin(2*Math.PI*(st.day-80)/365)*Math.PI/180,lat=30*Math.PI/180;
      st.decl=d*180/Math.PI;st.noon=60+st.decl;st.hours=2*Math.acos(clamp(-Math.tan(lat)*Math.tan(d),-1,1))*180/Math.PI/15;}
    calc();
    function lab(v){return 'day '+Math.round(v)+' ('+monthOf(v)+')';}
    var inp=api.slider('📅 Day of the year',1,365,80,1,function(v){st.day=v;st.play=false;calc();},lab);
    api.button('▶ Go round the Sun',function(){st.play=!st.play;},'go');
    api.slowBtn();
    api.onTick(function(dt){
      if(st.play){st.day+=dt*30;if(st.day>365)st.day=1+(st.day-365);calc();syncSlider(inp,st.day,lab);}
      var t=st.decl>15?'The north is tilted towards the Sun: summer, with long days.':st.decl<-15?'The north is tilted away from the Sun: winter, with short days.':'Neither half is tilted much towards the Sun: spring or autumn.';
      api.caption('Noon Sun '+Math.round(st.noon)+'° high, daylight '+st.hours.toFixed(1)+' hours. '+t);
    });
    api.onDraw(function(){
      var cx=130,cy=165,A=92,B=40,th=Math.PI/2+2*Math.PI*(st.day-80)/365,ex=cx+A*Math.cos(th),ey=cy-B*Math.sin(th),tl=23.44*Math.PI/180;
      spaceBg();starField(26,5);
      ctx.strokeStyle='rgba(207,232,255,.55)';ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.ellipse(cx,cy,A,B,0,0,7);ctx.stroke();ctx.setLineDash([]);
      txt('Mar',cx,cy-B-10,18,'#cfe8ff','center');txt('Sep',cx,cy+B+26,18,'#cfe8ff','center');
      txt('Jun',cx-A,cy-26,18,'#cfe8ff','center');txt('Dec',cx+A,cy-26,18,'#cfe8ff','center');
      if(ey<cy)drawE();
      sunDraw(cx,cy,20);
      if(ey>=cy)drawE();
      function drawE(){
        circ(ex,ey,15,'#3f87c9');
        ctx.fillStyle='#5fa84f';ctx.beginPath();ctx.ellipse(ex-3,ey-4,6,4,.4,0,7);ctx.fill();
        var sa=Math.atan2(cy-ey,cx-ex);
        ctx.save();ctx.beginPath();ctx.arc(ex,ey,15,0,7);ctx.clip();ctx.fillStyle='rgba(8,18,40,.62)';
        ctx.beginPath();ctx.arc(ex,ey,17,sa+Math.PI/2,sa+Math.PI*1.5);ctx.closePath();ctx.fill();ctx.restore();
        line2(ex-Math.sin(tl)*26,ey+Math.cos(tl)*26,ex+Math.sin(tl)*26,ey-Math.cos(tl)*26,'#fff',2);
        dot(ex+Math.sin(tl)*26,ey-Math.cos(tl)*26,3.5,'#ffd27a');
      }
      txt('N = gold dot',cx,cy+B+56,18,'#ffd27a','center');
      /* rooftop at 30 degrees north */
      var bx=268,by=30,bw=244,gy=178,al=st.noon*Math.PI/180,px=300;
      panel(bx,by,bw,gy-by+8,'#bfe0f5');
      ctx.fillStyle='#7fc26a';ctx.fillRect(bx,gy,bw,8);
      ctx.fillStyle='#c9884a';ctx.fillRect(px-18,gy-26,36,26);ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(px-24,gy-26);ctx.lineTo(px,gy-46);ctx.lineTo(px+24,gy-26);ctx.fill();
      var sx=px+Math.cos(al)*135,sy=gy-26-Math.sin(al)*135+10;
      line2(sx,sy,px,gy-46,'#ffb64d',2,[5,5]);sunDraw(sx,sy,13);
      txt(Math.round(st.noon)+'° high at noon',bx+bw-8,by+26,19,'#17395c','right');
      panel(bx,194,bw,62,'rgba(255,253,246,.95)');
      txt('☀ daylight: '+st.hours.toFixed(1)+' hours',bx+bw/2,218,20,'#17395c','center');
      ctx.fillStyle='#cfe0ee';ctx.fillRect(bx+12,228,bw-24,14);ctx.fillStyle='#ffb64d';ctx.fillRect(bx+12,228,(bw-24)*st.hours/24,14);
      line2(bx+12+(bw-24)/2,224,bx+12+(bw-24)/2,246,'#17395c',2);
      txt(st.decl>15?'Summer in Pakistan':st.decl<-15?'Winter in Pakistan':'Spring or autumn',bx+bw/2,284,22,'#ffd27a','center');
      txt('rooftop at 30° north',bx+bw/2,320,18,'#cfe8ff','center');
    });
  },
  reveal:'You rode the Earth round the {{sun}} and watched the {{season|seasons}} change.\n\nThe path the Earth takes round the Sun is its {{orbit}}. One trip round takes about 365 days. That is one {{year}}.\n\nThe Earth’s spinning {{axis}} is {{tilt|tilted}}, and it always leans the same way. For half the year the northern {{hemisphere}} leans towards the Sun: long, hot days and summer. For the other half it leans away: short days and winter.\n\nThe tilt makes the seasons. It is not about how close we are to the Sun!',
  story:{title:'Hamza’s Woolly Hat',text:'A video call buzzed on Khala Zara’s old tablet. It was cousin Hamza in Sydney, wearing a woolly hat.\n\n“It’s freezing!” he shivered. “It’s June!”\n\n“June is hot,” said Sami firmly. “You are making it up.”\n\n“Maybe Australia is further from the Sun,” suggested Noor, in her most scholarly voice.\n\nKhala Zara waved her spoon. “A good guess, but wrong. Fetch an orange!”\n\nShe stood a torch on a stool. That was the {{sun}}. She pushed a pencil through the orange so it leaned over like a sleepy tower. “This is the {{axis}}. It is {{tilt|tilted}}. Watch the lean carefully.”\n\nShe walked slowly round the torch, holding the orange out. The pencil always leaned towards the cupboard, never towards her.\n\n“At one place,” she said, “the top half leans towards the torch: summer in our northern {{hemisphere}}. Half an {{orbit}} later, it leans away: winter. And the bottom half does the opposite!”\n\n“So Hamza’s half leans away in June,” breathed Sami.\n\nBiscuit decided the orange was a ball and chased it round the stool, completing one small cat-sized orbit.\n\n“One full trip round,” said Khala Zara, “is a {{year}}. And that, children, is why Hamza needs a hat and you need a fan.”\n\n“Can I borrow his hat?” asked Sami.'},
  inside:{title:'It is the tilt, not the distance',text:'Seasons are <b>not</b> caused by Earth being closer to or further from the Sun. Earth is actually closest to the Sun in early January, when it is winter in Pakistan!\n\nThe real reason is the tilt of 23.4°. When the northern half leans towards the Sun, the Sun climbs higher at noon and the days are longer. Sunlight hits the ground more steeply, so the same sunshine is squeezed onto a smaller patch and heats it more.\n\nTake a rooftop at 30° north (about where Multan is). Noon Sun height = 90° − 30° = 60°, then add or subtract the tilt effect. In June: 60° + 23.4° = 83.4°, with about 14 hours of daylight. In December: 60° − 23.4° = 36.6°, with about 10 hours.\n\nA year is really 365.25 days. So every four years we add one extra day, 29 February.'},
  challenge:{text:'Find a day when the daylight lasts <b>more than 13.8 hours</b>. Slide the date and watch the daylight bar.',
    hint:'The longest days come when the north leans most towards the Sun. Try around June.',
    check:function(api){return api.state.hours>13.8;}},
  checks:[
    {q:'What causes the seasons?',opts:['Earth getting closer to the Sun','The tilt of the Earth’s axis','The Moon moving in front of the Sun'],a:1,why:'The axis tilt changes how high the Sun climbs and how long the days are.'},
    {q:'It is June and Pakistan has summer. What season is it in Australia (the southern hemisphere)?',opts:['Summer too','Winter','No season at all'],a:1,why:'When the north leans towards the Sun, the south leans away.'},
    {q:'About how long does the Earth take to go once round the Sun?',opts:['About 24 hours','About 365 days','About 30 days'],a:1,why:'One orbit of the Sun takes about 365 days: one year.'}
  ],
  home:'Use a torch as the Sun and an orange with a pencil leaning through it as the Earth. Walk once round the torch, keeping the pencil leaning towards the same wall. Which half of the orange gets more light when the pencil leans towards the torch?',
  dinner:'What do we like best about each season in our city: the hot summer, the monsoon, the cool winter? What would be different if the Earth had no tilt at all?'});
/* 3. moon phases */
function drawPhase(x,y,r,phi){
  var k=Math.cos(phi),wax=phi<Math.PI;
  circ(x,y,r,'#2b3550','#cfe8ff',2);
  ctx.save();ctx.translate(x,y);if(!wax)ctx.scale(-1,1);
  ctx.fillStyle='#f4efd8';ctx.beginPath();
  ctx.arc(0,0,r,-Math.PI/2,Math.PI/2,false);
  ctx.ellipse(0,0,Math.max(.01,Math.abs(k)*r),r,0,Math.PI/2,-Math.PI/2,k>0);
  ctx.closePath();ctx.fill();ctx.restore();
}
function moonName(d){
  if(d<1||d>=28.5)return 'New Moon';
  if(d<6.4)return 'Growing crescent';
  if(d<8.4)return 'Half Moon (growing)';
  if(d<13.4)return 'Fat growing Moon';
  if(d<16.1)return 'Full Moon';
  if(d<21.1)return 'Fat shrinking Moon';
  if(d<23.1)return 'Half Moon (shrinking)';
  return 'Shrinking crescent';
}
PL.disc({id:'moon-phases',room:'6.1',icon:'🌙',title:'Moon Watcher',minutes:9,
  words:['moon','phase','new-moon','full-moon','crescent'],
  cover:['6.1.3'],
  spark:'The Moon goes round the Earth. Slide the days and watch the little Moon circle our planet. Now look at the big Moon on the right: that is what we see in the sky. Why does its shape change?',
  sim:function(api){
    var st=api.state;st.d=3;st.play=false;st.cycles=0;
    function lab(v){return 'day '+v.toFixed(1);}
    var inp=api.slider('📅 Days since new Moon',0,29.5,3,.5,function(v){st.d=v;st.play=false;},lab);
    api.button('▶ Go round the Earth',function(){st.play=!st.play;},'go');
    api.slowBtn();
    function il(){return (1-Math.cos(2*Math.PI*st.d/29.5))/2;}
    api.onTick(function(dt){
      if(st.play){st.d+=dt*2.5;if(st.d>=29.5){st.d-=29.5;st.cycles++;}syncSlider(inp,st.d,lab);}
      api.caption('Day '+st.d.toFixed(1)+': '+moonName(st.d)+'. About '+Math.round(il()*100)+'% of its face is lit.'+(st.cycles?' Months so far: '+st.cycles+'.':''));
    });
    api.onDraw(function(){
      var cx=165,cy=185,R=96,phi=2*Math.PI*st.d/29.5,a=Math.PI-phi,mx=cx+R*Math.cos(a),my=cy+R*Math.sin(a);
      spaceBg();starField(24,9);
      sunDraw(-16,cy,28);
      for(var i=-2;i<=2;i++)arrow(14,cy+i*46,40,cy+i*46,'#ffd27a',3);
      txt('light from the Sun',8,26,18,'#ffd27a');
      ctx.strokeStyle='rgba(207,232,255,.45)';ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();ctx.setLineDash([]);
      line2(cx,cy,mx,my,'rgba(255,255,255,.35)',2,[3,5]);
      earthDraw(cx,cy,24);
      ctx.save();ctx.beginPath();ctx.arc(cx,cy,24,0,7);ctx.clip();ctx.fillStyle='rgba(8,18,40,.62)';ctx.fillRect(cx,cy-24,24,48);ctx.restore();
      circ(mx,my,13,'#59606b');
      ctx.save();ctx.beginPath();ctx.arc(mx,my,13,0,7);ctx.clip();ctx.fillStyle='#f4efd8';ctx.fillRect(mx-13,my-13,13,26);ctx.restore();
      circ(mx,my,13,null,'#cfe8ff',1.5);
      txt('top view',cx,cy+R+36>334?334:cy+R+36,18,'#cfe8ff','center');
      panel(316,10,196,318,'rgba(8,18,40,.55)','#3b5a85');
      txt('What we see',414,38,20,'#cfe8ff','center');
      drawPhase(414,128,56,phi);
      txt(moonName(st.d),414,222,20,'#fff','center');
      txt(Math.round(il()*100)+'% lit',414,252,22,'#ffd27a','center');
      txt('day '+st.d.toFixed(1)+' of 29.5',414,286,19,'#cfe8ff','center');
    });
  },
  reveal:'You moved the {{moon}} round the Earth and watched its shape change. The Moon itself never changes!\n\nThe Sun always lights half of the Moon. But as the Moon travels round the Earth, we see more or less of that lit half. Each shape is called a {{phase}}.\n\nWhen the Moon is between us and the Sun, we see its dark side: a {{new-moon}}. Next comes a thin {{crescent}}. About two weeks later we see the whole bright face: a {{full-moon}}.\n\nThe whole cycle takes about a month. Then it starts again.',
  story:{title:'Who Is Nibbling the Moon?',text:'Every evening Sami climbed onto the rooftop to check the {{moon|Moon}}. On Monday it was a thin silver smile. By Friday it was fat. A week later it was round like a plate. Then it began to shrink.\n\n“Somebody is nibbling it,” he decided, glaring at Mr Gurgle. “And it is you.”\n\nMr Gurgle looked insulted. Pigeons do not eat the Moon. They prefer biscuits.\n\nKhala Zara laughed so hard she nearly spilled her chai. “Nobody nibbles the Moon! Come and be the Earth.”\n\nShe stood a torch on a box at one end of the roof: the Sun. She gave Sami a white ball on a stick. “Hold it out. Now turn slowly and tell me what you see.”\n\nWith the ball in front of the torch, only its dark side faced Sami. “A {{new-moon|new Moon}}!” said Noor. As he turned, a thin {{crescent}} of light appeared on the ball. Then half. Then, when the ball was opposite the torch, the whole face glowed: a {{full-moon|full Moon}}.\n\n“The Moon is always half lit,” said Khala Zara. “You just see different parts of that half. Each shape is a {{phase}}, and it takes about a month to go all the way round.”\n\nSami was so dizzy he sat down on a cushion. A white ball rolled past, and Mr Gurgle promptly sat on it, trying to hatch it.\n\n“That,” said Noor, “is one very confused pigeon.”'},
  inside:{title:'Why do we see phases?',text:'The Moon makes no light of its own. It only reflects sunlight, and the Sun always lights half of it, like a ball under a torch.\n\nAs the Moon orbits the Earth, we see that lit half from different angles. With the Moon between us and the Sun, we see only its dark side: new Moon. With the Earth roughly between the Sun and the Moon, we see the whole lit face: full Moon.\n\nThe Moon goes round the Earth once in about 27 days. But the Earth is also moving round the Sun, so the Moon needs about 29.5 days to get from one new Moon to the next. That is about one month. The word "month" even comes from "moon".\n\nThe phases are <b>not</b> made by the Earth’s shadow. The Earth’s shadow only touches the Moon in a rare eclipse.'},
  challenge:{text:'Make a <b>full Moon</b>: set the day so that the whole face of the Moon is lit.',
    hint:'The full Moon is about halfway through the month. Try around day 15.',
    check:function(api){return (1-Math.cos(2*Math.PI*api.state.d/29.5))/2>=.97;}},
  checks:[
    {q:'Why does the Moon change shape in the sky?',opts:['The Earth’s shadow covers part of it','We see more or less of its lit half as it orbits the Earth','The Moon really grows and shrinks'],a:1,why:'Half the Moon is always lit. We see different amounts of that half.'},
    {q:'About how long does the Moon take to go through all its phases?',opts:['About one month','One day','One year'],a:0,why:'The cycle of phases takes about a month.'},
    {q:'Which phase do we see when the Moon is between the Earth and the Sun?',opts:['Full Moon','Crescent','New Moon'],a:2,why:'Its lit side faces away from us, so we cannot see it.'}
  ],
  home:'For one week, look at the Moon at the same time each evening and draw its shape. Or ask a helper to hold a torch while you hold a white ball at arm’s length and turn slowly. When do you see a crescent?',
  dinner:'Why do so many calendars count in months? What does a month have to do with the Moon?'});

/* 4. solar system tour */
function lightTime(dM){var m=dM/18;return m<90?(m<10?m.toFixed(1):String(Math.round(m)))+' minutes':(m/60).toFixed(1)+' hours';}
PL.disc({id:'solar-tour',room:'6.1',icon:'🪐',title:'Planet Tour',minutes:11,
  words:['solar-system','dwarf-planet','asteroid','comet','natural-satellite','light-speed'],
  cover:['6.1.5','6.1.7','6.1.8','6.1.12'],
  spark:'Tap each planet to visit it, or press <b>Next</b>. Read the numbers in the box. Which planets are hot? Which are heavy? How long is a year on each one? What does the gold light dot show?',
  sim:function(api){
    var st=api.state;st.sel=2;st.vis={2:true};st.t=0;
    var P=[
      {n:'Mercury',t:'rocky and small',d:58,y:'88 days',tp:'167',g:3.7,rho:5430,c:'#b8a89a',r:4,m:'no moons'},
      {n:'Venus',t:'rocky and small',d:108,y:'225 days',tp:'464',g:8.9,rho:5240,c:'#e8c27a',r:8,m:'no moons'},
      {n:'Earth',t:'rocky and small',d:150,y:'365 days',tp:'15',g:9.8,rho:5510,c:'#3f87c9',r:9,m:'1 moon'},
      {n:'Mars',t:'rocky and small',d:228,y:'687 days',tp:'−65',g:3.7,rho:3930,c:'#d9694a',r:5,m:'2 tiny moons'},
      {n:'Jupiter',t:'giant, mostly gas',d:778,y:'11.9 years',tp:'−110',g:24.8,rho:1330,c:'#d9a56a',r:20,m:'many moons'},
      {n:'Saturn',t:'giant, mostly gas',d:1430,y:'29.5 years',tp:'−140',g:10.4,rho:690,c:'#e8d29a',r:16,m:'many moons'},
      {n:'Uranus',t:'giant, gas and ice',d:2870,y:'84 years',tp:'−195',g:8.9,rho:1270,c:'#8fd6e0',r:11,m:'many moons'},
      {n:'Neptune',t:'giant, gas and ice',d:4500,y:'165 years',tp:'−200',g:11.2,rho:1640,c:'#4a6fd6',r:11,m:'many moons'},
      {n:'Asteroid belt',t:'rocky leftovers',rows:[['Where','between Mars and Jupiter'],['Distance from the Sun','330 to 480 million km'],['Made of','lumps of rock and metal'],['Biggest lump','Ceres, a dwarf planet'],['Sunlight takes','18 to 27 minutes']]},
      {n:'Pluto',t:'dwarf planet',d:5900,y:'248 years',tp:'−230',g:0.6,rho:1850,c:'#cdbfae',r:3,m:'5 moons'},
      {n:'Comet (Halley)',t:'ice and dust',rows:[['Made of','ice and dust'],['One lap','about 76 years'],['Distance from the Sun','88 to 5 300 million km'],['Its tail','always points away from the Sun'],['Sunlight takes','5 minutes to 5 hours']]}
    ];
    var X=[66,104,142,180,262,336,400,456];
    function pos(i){if(i<8)return [X[i],62];if(i===8)return [222,62];if(i===9)return [496,62];return [286,26];}
    function pick(i){st.sel=i;if(i<8)st.vis[i]=true;}
    api.button('◀ Back',function(){pick((st.sel+10)%11);});
    api.button('Next ▶',function(){pick((st.sel+1)%11);},'go');
    api.onPointer({down:function(x,y){var b=-1,bd=26;for(var i=0;i<11;i++){var p=pos(i),d=Math.hypot(x-p[0],y-p[1]);if(d<bd){bd=d;b=i;}}if(b>=0)pick(b);}});
    function rows(p){return p.rows||[['Distance from the Sun',fmtN(p.d)+' million km'],['One year (one lap)',p.y],['Sunlight takes',lightTime(p.d)],['Temperature','about '+p.tp+' °C'],['Pull of gravity',p.g+' N/kg'],['Density',fmtN(p.rho)+' kg/m³']];}
    api.onTick(function(dt){
      st.t+=dt;var p=P[st.sel];
      api.caption(p.n+' ('+p.t+'). '+(p.d?'Sunlight takes '+lightTime(p.d)+' to get there.':'Tap another world to visit it.'));
    });
    api.onDraw(function(){
      spaceBg();starField(30,11);
      var i,n=0;for(i=0;i<8;i++)if(st.vis[i])n++;
      sunDraw(-6,62,34);
      txt('visited '+n+' / 8',510,24,18,'#cfe8ff','right');
      for(i=0;i<8;i++){
        var p=P[i];circ(X[i],62,p.r,p.c);
        if(i===4){line2(X[i]-p.r,56,X[i]+p.r,56,'rgba(120,70,30,.45)',3);line2(X[i]-p.r+2,68,X[i]+p.r-2,68,'rgba(120,70,30,.45)',3);}
        if(i===5){ctx.strokeStyle='#e8d29a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(X[i],62,26,7,-.25,0,7);ctx.stroke();}
        txt(String(i+1),X[i],104,18,'#cfe8ff','center');
      }
      for(i=0;i<22;i++)dot(212+(i*7)%24-4+((i*13)%6),52+(i*11)%22,1.6+(i%3)*.5,'#b9b2a6');
      circ(496,62,3.5,'#cdbfae');
      dot(286,26,5,'#dfe9f5');line2(292,24,336,12,'rgba(223,233,245,.6)',3);
      var s=pos(st.sel);ctx.strokeStyle='#ffd27a';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(s[0],s[1],Math.max(12,(P[st.sel].r||8)+7),0,7);ctx.stroke();
      line2(20,62,s[0],s[1],'rgba(255,210,122,.35)',2,[4,6]);
      var f=(st.t%2.5)/2.5;dot(20+(s[0]-20)*f,62+(s[1]-62)*f,4,'#ffd27a');
      var q=P[st.sel],rs=rows(q);
      panel(8,120,504,212,'rgba(8,18,40,.6)','#3b5a85');
      txt((st.sel<8?(st.sel+1)+'. ':'')+q.n,22,152,26,'#fff');
      txt(q.t+(q.m?' · '+q.m:''),498,152,18,'#ffd27a','right');
      for(i=0;i<rs.length;i++){txt(rs[i][0],22,186+i*27,18,'#a9c6e6');txt(rs[i][1],498,186+i*27,19,'#fff','right');}
    });
  },
  reveal:'You visited our family of space neighbours. They all go round one star: the {{sun}}. The Sun and everything that circles it make the {{solar-system}}.\n\nThere are eight {{planet|planets}}. In order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. The four near the Sun are small and rocky. The four far away are huge and mostly gas.\n\nThere are smaller things too: {{dwarf-planet|dwarf planets}} like Pluto, rocky {{asteroid|asteroids}} in a belt, and icy {{comet|comets}} with tails. A moon is a {{natural-satellite}}.\n\nLight moves at the {{light-speed}}, yet sunlight still takes about 8 minutes to reach us!',
  story:{title:'A Letter to Neptune',text:'Noor was writing a very important letter. “Dear Neptune,” it began, “How is the weather?”\n\n“Neptune is a long way off,” said Khala Zara, peering over her glasses. “Let me show you.”\n\nShe put a big orange on the rooftop wall. “This is the {{sun}}.” She counted ten big steps along and dropped a poppy seed. “That is Earth. Your whole world.”\n\n“Where is our house?” asked Sami.\n\n“Somewhere on that seed,” said Khala Zara. “Eight {{planet|planets}} go round the Sun, with moons, {{asteroid|asteroids}} and {{comet|comets}} too. That is our {{solar-system|Solar System}}. Come on!”\n\nThey marched down the stairs and along the street, counting steps, past the samosa stall and a very surprised goat. After 260 metres, she put down a tiny bead. “Neptune.”\n\n“All the way out here?” gasped Noor.\n\n“Light is the fastest thing there is,” said Khala Zara, “the {{light-speed|speed of light}}. It still takes eight minutes to get from the orange to the seed, and over four hours to reach the bead. Your letter would arrive after supper.”\n\nBiscuit sniffed the bead, sneezed, and sent it rolling into a drain.\n\n“Oh dear,” said Sami. “We have lost Neptune.”\n\n“Don’t worry,” sighed Noor. “The real one is a bit bigger.”'},
  inside:{title:'Reading the planet table',text:'Look at the numbers in the box. Planets nearer the Sun finish a lap faster. Mercury takes 88 days. Neptune takes 165 years! Far-away planets are very cold. Venus is the hot surprise: its thick air traps heat, so it is hotter than Mercury.\n\nThe four inner planets are small and rocky, with a high density (about 4000 to 5500 kg/m³). The four outer planets are huge and mostly gas, so their density is low. Saturn is less dense than water. It would float in a giant bath!\n\nGravity at the surface (the {{gravitational-field-strength}}, in N/kg): heavier planets pull harder. Jupiter has about 318 times the mass of Earth and a pull of 24.8 N/kg, against Earth’s 9.8 N/kg. Size matters too: Saturn is much heavier than Earth but so big and fluffy that its surface pull is only a little more than ours.\n\nLight maths: time = distance ÷ speed. Sun to Earth: 150 000 000 km ÷ 300 000 km/s = 500 s, which is about 8.3 minutes.'},
  challenge:{text:'Visit all <b>eight planets</b>. Tap each one, or press Next, until you have met every one.',
    hint:'Keep tapping the planets in the top row. The counter in the corner shows how many you have visited.',
    check:function(api){var c=0,v=api.state.vis;for(var i=0;i<8;i++)if(v[i])c++;return c>=8;}},
  checks:[
    {q:'Which planet is closest to the Sun?',opts:['Venus','Mercury','Mars'],a:1,why:'Mercury is first in the order from the Sun.'},
    {q:'Which of these is made mostly of gas?',opts:['Mars','Earth','Jupiter'],a:2,why:'The four planets furthest from the Sun are huge and gassy.'},
    {q:'The Sun is 150 million km away. Light travels 300 000 km each second. About how long does sunlight take to reach us?',opts:['8 seconds','8 minutes','8 hours'],a:1,why:'150 000 000 ÷ 300 000 = 500 seconds, about 8 minutes.'}
  ],
  home:'Make a mini Solar System walk. Use an orange as the Sun and a poppy or sesame seed as Earth about ten big steps away. Where would Neptune be on this scale? (About 260 metres!) Ask a grown-up to walk it with you.',
  dinner:'If we sent a message to a robot on Mars, why might the answer take many minutes even at the speed of light?'});
/* 5. how the solar system formed (accretion) */
PL.disc({id:'planet-maker',room:'6.1',icon:'🌀',title:'Planet Maker',minutes:10,
  words:['interstellar-cloud','accretion','accretion-disc','rocky-planet','gas-giant'],
  cover:['6.1.6'],
  spark:'Press <b>Play</b> to watch a Solar System being born. Start with a big, slow cloud of dust. What happens to its shape? What appears in the middle? Which planets grow near the middle, and which far away?',
  sim:function(api){
    var st=api.state;st.t=0;st.play=false;st.spin=0;
    var R=rnd(7),pts=[],i;
    for(i=0;i<150;i++){pts.push({r:Math.pow(R(),.6)*225,ph:Math.acos(2*R()-1),th:R()*Math.PI*2});}
    var inp=api.slider('⏩ Time passing',0,100,0,1,function(v){st.t=v;st.play=false;},function(v){return Math.round(v)+'%';});
    api.button('▶ Play',function(){if(st.t>=100)st.t=0;st.play=true;},'go');
    api.button('↺ Start again',function(){st.t=0;st.play=false;syncSlider(inp,0,function(v){return '0%';});});
    api.slowBtn();
    var IN=[[40,3.5,'#b8a89a'],[62,5,'#e8c27a'],[84,5.5,'#3f87c9'],[108,4,'#d9694a']],OUT=[[150,12,'#d9a56a'],[182,10,'#e8d29a'],[208,7,'#8fd6e0'],[232,7,'#4a6fd6']];
    function stage(t){return t<20?'A slowly turning cloud of gas and dust':t<45?'Gravity pulls it in. Spinning flattens it.':t<62?'A new Sun lights up in the middle':t<85?'Dust sticks into lumps, then planets':'Small rocky planets near; giants far';}
    api.onTick(function(dt){
      st.spin+=dt;
      if(st.play){st.t=Math.min(100,st.t+dt*7);syncSlider(inp,st.t,function(v){return Math.round(v)+'%';});if(st.t>=100)st.play=false;}
      api.caption(stage(st.t));
    });
    api.onDraw(function(){
      var cx=260,cy=172,s=clamp(st.t/50,0,1),f=1-.93*s,p=clamp((st.t-60)/40,0,1),k;
      spaceBg();starField(18,13);
      txt(stage(st.t),cx,28,19,'#cfe8ff','center');
      for(var j=0;j<pts.length;j++){
        var q=pts[j];k=1-s*(.7-.5*q.r/225);
        var th=q.th+st.spin*2.2/(.35+q.r*k/100),
            x3=q.r*Math.sin(q.ph)*Math.cos(th)*k,z3=q.r*Math.sin(q.ph)*Math.sin(th)*k,y3=q.r*Math.cos(q.ph)*k*f;
        ctx.globalAlpha=(1-.75*p)*(q.r<60&&s>.8?.7:1);
        dot(cx+x3,cy+y3*.9+z3*.28,1.7+(j%4)*.3,j%5===0?'#ffd9a0':'#cfe3ff');
      }
      ctx.globalAlpha=1;
      if(st.t>45){var g=clamp((st.t-45)/15,0,1);sunDraw(cx,cy,4+14*g);}
      if(p>0){
        ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=1.5;
        IN.concat(OUT).forEach(function(o){ctx.beginPath();ctx.ellipse(cx,cy,o[0],o[0]*.28,0,0,7);ctx.stroke();});
        ctx.strokeStyle='rgba(255,210,122,.7)';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(cx,cy,128,128*.28,0,0,7);ctx.stroke();ctx.setLineDash([]);
        IN.concat(OUT).forEach(function(o,n){
          var a=n*1.7+st.spin*30/Math.pow(o[0],1.1);
          circ(cx+o[0]*Math.cos(a),cy+o[0]*.28*Math.sin(a),o[1]*p,o[2]);});
        txt('hot: rock only',cx-128,326,18,'#ffb64d','center');
        txt('cold: ice and gas too',cx+135,326,18,'#9fd4ff','center');
      }
    });
  },
  reveal:'You just watched a Solar System being born!\n\nIt began as an {{interstellar-cloud}} of gas and dust. {{gravity}} pulled it together. The cloud was slowly turning, and as it shrank it spun faster and flattened into a spinning {{accretion-disc}}.\n\nIn the middle, a new {{sun}} lit up. In the disc, dust stuck together, in bigger and bigger lumps. This growing is called {{accretion}}.\n\nNear the hot Sun only rock and metal could stick: small {{rocky-planet|rocky planets}}. Far away it was cold, and there was lots of material and gas: huge {{gas-giant|gas giants}}.',
  story:{title:'The Chapati Planets',text:'There was a power cut, so Khala Zara decided to make roti by hand and teach space at the same time.\n\n“Every Solar System starts the same way,” she said, rubbing flour off her nose. “With a big, slow, turning cloud of gas and dust.” She sprinkled flour into the air. It floated like a tiny galaxy. “Scientists call it an {{interstellar-cloud}}.”\n\n“Gravity pulls it together, so the cloud shrinks.” She squashed the dough ball in her fists. “And when a turning thing shrinks, it spins faster and flattens out.”\n\nShe spun the dough on her fingertips. It spread into a wide, flat circle. “An {{accretion-disc|accretion disc}}!”\n\n“A chapati!” cried Sami happily.\n\n“Close. In the middle, a baby {{sun|Sun}} lights up. In the disc, the crumbs stick together into lumps. Near the Sun it is hot, so only hard bits like rock and metal can stay: small {{rocky-planet|rocky planets}}. Far away it is cold, and there is loads of stuff to gather, even gas: giants.”\n\nSami rolled four crumbs into tiny dough planets near the torch, which was the Sun. Then he built four enormous, squishy ones at the cold end of the table.\n\nMr Gurgle swooped in and stole the biggest.\n\n“That,” said Noor, “is a {{gas-giant|gas giant}} gone missing.”'},
  inside:{title:'Small and rocky, or big and gassy?',text:'Scientists use an <b>accretion model</b> to explain the planets. It has four steps.\n\n1. A cloud of gas and dust floats in space. It holds many elements: hydrogen and helium gas, and also carbon, oxygen, silicon, iron and more. The heavier ones were made long ago inside older stars.\n2. {{gravity}} pulls the cloud together. As it shrinks, its slow rotation speeds up, like a skater pulling in her arms. It flattens into a disc.\n3. In the middle, the Sun forms. In the disc, dust and rock stick together into bigger lumps, and gravity pulls in even more.\n4. Near the Sun it is hot, so gas and ice cannot stay and only rock and metal build small planets. Far away it is cold. The lumps grow huge, and their gravity grabs lots of gas.\n\nA model like this is useful because it explains what we see.'},
  challenge:{text:'Pause at the moment when the cloud has become a <b>flat spinning disc</b> with a new Sun in the middle, but before the planets appear.',
    hint:'Slide the time to somewhere between 50% and 60%.',
    check:function(api){var t=api.state.t;return t>=50&&t<=60;}},
  checks:[
    {q:'What pulls the cloud of gas and dust together?',opts:['Wind','Gravity','Magnets'],a:1,why:'Gravity pulls every bit of the cloud towards the others.'},
    {q:'Why are the planets nearest the Sun small and rocky?',opts:['The Moon pushed them there','Jupiter ate their gas','It was hot, so only rock and metal could stick together'],a:2,why:'Near the Sun it was too hot for gas and ice to stay.'},
    {q:'What do we call the flat, spinning cloud around a young star?',opts:['A crescent','An accretion disc','A comet tail'],a:1,why:'Planets grow in the accretion disc.'}
  ],
  home:'Ask a grown-up to help you spin a ball of soft dough on your fingertips, or watch roti being made. Does it spread into a flat circle? That is how a spinning cloud flattens into a disc.',
  dinner:'The four planets nearest the Sun are rocky and the four far away are gas giants. What was different about those places long ago?'});

/* 6. orbital speed */
PL.disc({id:'orbit-speed',room:'6.1',icon:'🏁',title:'Lap Speed',minutes:10,
  words:['orbital-radius','orbital-period','orbital-speed'],
  cover:['6.1.4','6.1.13'],
  spark:'Pretend you can place a planet anywhere and choose how long its lap takes. Slide the two sliders and watch the planet race round the Sun. Can you beat the speed of Earth, the blue dot? Try the planet buttons too.',
  sim:function(api){
    var st=api.state;st.r=150;st.T=365;st.days=0;st.ang=0;st.eang=0;st.v=0;
    function calc(){st.v=2*Math.PI*st.r*1e6/(st.T*86400);}calc();
    function fr(v){return fmtN(v)+' million km';}function fT(v){return fmtN(v)+' days';}
    var ir=api.slider('📏 Distance from the Sun',40,800,150,1,function(v){st.r=v;calc();},fr);
    var iT=api.slider('📆 Time for one lap',40,4400,365,1,function(v){st.T=v;calc();},fT);
    [['Mercury',58,88],['Earth',150,365],['Mars',228,687],['Jupiter',778,4333]].forEach(function(p){
      api.button(p[0],function(){st.r=p[1];st.T=p[2];calc();syncSlider(ir,p[1],fr);syncSlider(iT,p[2],fT);});});
    api.slowBtn();
    api.onTick(function(dt){
      st.days+=dt*60;st.ang+=2*Math.PI*dt*60/st.T;st.eang+=2*Math.PI*dt*60/365;
      api.caption('Speed = '+st.v.toFixed(1)+' km each second. Earth does about 30 km each second.');
    });
    function rpx(r){return 30+r/800*120;}
    api.onDraw(function(){
      var cx=165,cy=172,me=rpx(st.r),ea=rpx(150);
      spaceBg();starField(22,17);
      ctx.strokeStyle='rgba(143,214,224,.5)';ctx.lineWidth=2;ctx.setLineDash([4,6]);ctx.beginPath();ctx.arc(cx,cy,ea,0,7);ctx.stroke();ctx.setLineDash([]);
      ctx.strokeStyle='rgba(255,140,120,.7)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,me,0,7);ctx.stroke();
      sunDraw(cx,cy,14);
      circ(cx+ea*Math.cos(st.eang),cy-ea*Math.sin(st.eang),6,'#3f87c9','#fff',1.5);
      circ(cx+me*Math.cos(st.ang),cy-me*Math.sin(st.ang),8,'#e2574c','#fff',2);
      txt('day '+fmtN(st.days),10,28,18,'#cfe8ff');
      panel(338,8,174,324,'rgba(8,18,40,.6)','#3b5a85');
      txt('v = 2π × r ÷ T',425,38,22,'#fff','center');
      txt('r = '+fmtN(st.r)+' million km',425,72,18,'#ffd27a','center');
      txt('T = '+fmtN(st.T)+' days',425,98,18,'#ffd27a','center');
      txt('one lap is',425,138,18,'#a9c6e6','center');
      txt(fmtN(2*Math.PI*st.r)+' million km',425,162,19,'#fff','center');
      txt('so the speed is',425,206,18,'#a9c6e6','center');
      txt(st.v.toFixed(1)+' km/s',425,246,30,'#ffb64d','center');
      txt('= '+fmtN(st.v*3600)+' km/h',425,276,18,'#fff','center');
      txt('● blue: Earth',425,314,18,'#8fd6e0','center');
    });
  },
  reveal:'You can find the speed of anything going round in a circle with one tiny sum.\n\nA planet’s path round the Sun is an {{orbit}}. The distance from the Sun to the planet is the {{orbital-radius}}, called r. The time for one lap is the {{orbital-period}}, called T. How fast it moves along its path is the {{orbital-speed}}, called v.\n\nOne lap is as long as the circle: 2 × π × r. So speed = distance ÷ time becomes <b>v = 2πr ÷ T</b>. (π is about 3.14.)\n\nFor Earth, r is 150 million km and T is 365 days. That makes about 30 km every second!',
  story:{title:'The Roundabout Sum',text:'The park roundabout was Sami’s favourite. Today Noor stood beside it with a skipping rope and a stopwatch, looking very important.\n\n“I am measuring your speed,” she announced.\n\n“I am going very fast!” shouted Sami, pushing the roundabout. Biscuit sat in the middle, looking unimpressed.\n\nKhala Zara joined in. “How far do you go in one lap?”\n\nNoor stretched the rope from the centre to the edge: two metres. “That is the {{orbital-radius|radius}},” she said. “So one lap is 2 × 3.14 × 2, which is about 12.6 metres.”\n\n“And how long does a lap take?”\n\n“Four seconds,” said Noor. “That is the {{orbital-period|period}}.”\n\n“Then Sami’s {{orbital-speed|speed}} is 12.6 ÷ 4,” said Khala Zara, “about 3 metres each second. The Earth does exactly the same sum. Its radius round the Sun is 150 million kilometres, its lap takes 365 days, and its speed is about 30 kilometres every second.”\n\n“Thirty kilometres each SECOND?” gasped Sami. “That is faster than any rickshaw!”\n\n“A bit,” said Khala Zara. “And we do not even feel it.”\n\nThe roundabout stopped. Biscuit stepped off, tried to walk in a straight line, and fell over.\n\n“Well,” said Noor, “we feel some things.”'},
  inside:{title:'The circle sum',text:'Why 2πr? The distance round a circle is 2 × π × r, where π is about 3.14. A planet’s orbit is nearly a circle, so one lap is about 2πr. And speed = distance ÷ time, so <b>v = 2πr ÷ T</b>.\n\nWorked example for Earth: 2 × 3.14 × 150 000 000 km = about 942 000 000 km. One year is 365 × 24 × 3600 = 31 536 000 seconds. So v = 942 000 000 ÷ 31 536 000 = about 30 km/s. That is over 100 000 km every hour!\n\nTry the buttons: Mercury 48 km/s, Earth 30, Mars 24, Jupiter 13. The further a planet is from the Sun, the slower it moves. Neptune crawls at about 5 km/s.\n\nIn real life, gravity decides each planet’s speed and lap time. Here you can choose them, just to practise the sum.'},
  challenge:{text:'Make a pretend planet <b>200 million km</b> from the Sun that moves at <b>20 km/s</b> (give or take 1). Set the lap time to match.',
    hint:'Set the distance to 200. Then slide the lap time until the speed box says about 20 km/s. A lap of about 730 days will do it.',
    check:function(api){var s=api.state;return Math.abs(s.r-200)<=5&&Math.abs(s.v-20)<=1;}},
  checks:[
    {q:'What do we call the time for one lap round the Sun?',opts:['Orbital speed','Orbital period','Orbital radius'],a:1,why:'The orbital period, T, is the time for one complete orbit.'},
    {q:'Which planet moves fastest along its orbit?',opts:['Neptune','Earth','Mercury'],a:2,why:'The closer a planet is to the Sun, the faster it moves.'},
    {q:'A roundabout lap is 12 metres long and takes 4 seconds. What is its speed?',opts:['3 m/s','8 m/s','48 m/s'],a:0,why:'Speed = distance ÷ time = 12 ÷ 4 = 3 metres each second.'}
  ],
  home:'Ask a grown-up to help you mark a circle on the floor with string. Walk round it while someone times one lap. Measure the string for the distance round. Speed = distance ÷ time. Is your speed bigger than the Earth’s? (Very much smaller!)',
  dinner:'The Earth zooms round the Sun at 30 kilometres every second, yet we do not feel it. Why do you think we do not?'});
/* 7. orbit builder (gravity keeps things in orbit) */
PL.disc({id:'orbit-builder',room:'6.1',icon:'🛰️',title:'Orbit Builder',minutes:11,
  words:['satellite','circular-orbit','gravitational-attraction','escape-speed'],
  cover:['6.1.7','6.1.9','6.1.10','6.1.13'],
  spark:'Launch a satellite sideways past the Sun. Too slow, and what happens? Too fast, and what happens? Find the speed that makes a perfect circle! Then make the Sun heavier and try again.',
  sim:function(api){
    var st=api.state,SX=230,SY=170,R0=95,GM0=45*45*R0;
    st.m=1;st.v=45;st.go=false;st.crash=false;st.esc=false;st.x=SX+R0;st.y=SY;st.vx=0;st.vy=0;st.trail=[];st.sweep=0;st.last=0;st.laps=0;st.msg='';
    function GM(){return GM0*st.m;}
    function acc(x,y){var dx=SX-x,dy=SY-y,d2=dx*dx+dy*dy,d=Math.sqrt(d2)||1,a=GM()/d2;return [a*dx/d,a*dy/d];}
    function stop(){st.go=false;st.crash=false;st.esc=false;st.trail=[];st.laps=0;st.sweep=0;st.x=SX+R0;st.y=SY;st.vx=0;st.vy=0;st.msg='';}
    api.slider('☀ Mass of the Sun (how heavy)',.5,2,1,.1,function(v){st.m=v;stop();},function(v){return '× '+v.toFixed(1);});
    api.slider('🚀 Launch speed',12,90,45,1,function(v){st.v=v;if(!st.go)st.msg='';},function(v){return v+' units';});
    api.button('🛰 Launch!',function(){
      stop();st.vy=-st.v;st.go=true;st.last=0;
      var E=st.v*st.v/2-GM()/R0,h=R0*st.v,e=E<0?Math.sqrt(Math.max(0,1+2*E*h*h/(GM()*GM()))):9,a=E<0?-GM()/(2*E):0;
      st.msg=E>=0?'It is fast enough to escape.':a*(1-e)<18?'It will fall into the Sun.':a*(1+e)>420?'It swings so far out that it leaves the screen.':e<.07?'A circle!':'An oval orbit.';
    },'go');
    api.button('↺ Reset',stop);
    api.slowBtn();
    api.onTick(function(dt){
      if(st.go&&!st.crash&&!st.esc){
        var h=dt*2.5/20,i;
        for(i=0;i<20;i++){
          var a1=acc(st.x,st.y);st.x+=st.vx*h+.5*a1[0]*h*h;st.y+=st.vy*h+.5*a1[1]*h*h;
          var a2=acc(st.x,st.y);st.vx+=.5*(a1[0]+a2[0])*h;st.vy+=.5*(a1[1]+a2[1])*h;
          var d=Math.hypot(st.x-SX,st.y-SY);
          if(d<16){st.crash=true;break;}
          if(d>440){st.esc=true;break;}
        }
        var an=Math.atan2(st.y-SY,st.x-SX),da=an-st.last;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;
        st.sweep+=da;st.last=an;st.laps=Math.floor(Math.abs(st.sweep)/(2*Math.PI));
        st.trail.push([st.x,st.y]);if(st.trail.length>520)st.trail.shift();
      }
      api.caption(st.crash?'Too slow: it fell into the Sun! Try a faster launch.':st.esc?'Too fast: it flew away into space!':st.go?'Laps so far: '+st.laps+'. '+st.msg:(st.msg||'Choose a speed, then press Launch.'));
    });
    api.onDraw(function(){
      spaceBg();starField(28,21);
      var d=Math.hypot(st.x-SX,st.y-SY)||R0,pull=GM()/(d*d);
      if(st.trail.length>1){ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(st.trail[0][0],st.trail[0][1]);for(var i=1;i<st.trail.length;i++)ctx.lineTo(st.trail[i][0],st.trail[i][1]);ctx.stroke();}
      sunDraw(SX,SY,11+6*st.m);
      if(!st.go)arrow(st.x,st.y,st.x,st.y-st.v*1.1,'#7fe08a',3);
      if(!st.crash&&!st.esc){
        var L=clamp(pull*1.6,5,52),ux=(SX-st.x)/d,uy=(SY-st.y)/d;
        arrow(st.x,st.y,st.x+ux*L,st.y+uy*L,'#ff8a7a',3);
        ctx.font='22px serif';ctx.fillStyle='#fff';ctx.fillText('🛰',st.x-11,st.y+8);
      }
      if(st.crash)txt('💥',st.x-12,st.y+8,26,'#fff');
      panel(372,8,140,128,'rgba(8,18,40,.6)','#3b5a85');
      var sp=st.go?Math.hypot(st.vx,st.vy):st.v;
      txt('speed '+Math.round(sp),382,34,19,'#fff');
      txt('distance '+Math.round(d),382,60,19,'#fff');
      txt('pull '+pull.toFixed(1),382,86,19,'#ff9a8a');
      txt('circle: '+Math.round(Math.sqrt(GM()/d)),382,112,19,'#7fe08a');
      txt(st.crash?'💥 too slow':st.esc?'💨 too fast':st.go?'laps: '+st.laps:'ready',SX,326,20,'#cfe8ff','center');
      txt('red arrow:',372,162,18,'#ff9a8a');txt('gravity pull',372,184,18,'#ff9a8a');
      txt('green arrow:',372,214,18,'#7fe08a');txt('launch speed',372,236,18,'#7fe08a');
    });
  },
  reveal:'You built an {{orbit}} by launching a {{satellite}} sideways past the Sun!\n\nThe Sun’s {{gravitational-attraction}} pulls the satellite inwards all the time. Too slow, and it falls into the Sun. Too fast, and it reaches {{escape-speed}} and flies away for ever. At just the right speed, it keeps missing the Sun and goes round in a {{circular-orbit}}.\n\nThe Sun holds almost all the mass of the Solar System, so its pull is huge, and every planet goes round it. Gravity gets weaker as you go further away.',
  story:{title:'The Whirligig-o-Matic',text:'Noor held a knotted sock tied to a long string. Khala Zara called it the Whirligig-o-Matic.\n\n“The {{sun|Sun}}’s pull is like this string,” she said. “It tugs a planet towards the middle all the time.”\n\nNoor swung the sock round and round in the yard. The string stayed tight. The sock went in a neat circle.\n\n“Now slow down,” said Khala Zara. Noor slowed down. The sock sagged, drooped, and flopped onto Biscuit.\n\n“That is a planet going too slowly,” said Khala Zara. “It falls into the Sun!”\n\nBiscuit looked up from under the sock with a face of pure injury.\n\n“Now faster!” Noor swung harder. The string pulled on her hand. She let go by mistake, and the sock sailed off in a straight line over the wall.\n\n“That is what would happen if the Sun’s pull suddenly vanished,” said Khala Zara. “But the real Sun has no string. Its {{gravitational-attraction|gravitational pull}} never lets go. Only something moving faster than {{escape-speed|escape speed}} can break free from it.”\n\n“So how does a {{satellite}} stay in a {{circular-orbit|circular orbit}}?” asked Sami.\n\n“With the perfect speed: not too slow, not too fast. It keeps falling towards the Sun, and it keeps missing.”\n\nNoor looked at her empty hand. “I need a new sock.”'},
  inside:{title:'Falling and missing',text:'An orbit is falling and missing. Gravity pulls the satellite towards the Sun, so it is always falling. But it also moves sideways, so fast that it always goes past the Sun. It keeps falling and keeps missing!\n\nThe Sun holds about 99.9% of all the mass of the Solar System. So its gravitational pull is huge. That is why the planets orbit the Sun, and not the other way round.\n\nGravity gets weaker as you go further away. Watch the red <b>pull</b> number: at double the distance it is a quarter as big. That is why planets far from the Sun move more slowly in their orbits.\n\nTry making the Sun heavier. A faster launch is needed for a circle, because the pull is stronger. Launch at about 1.4 times the circle speed (that is √2), and the satellite escapes.'},
  challenge:{text:'Launch a satellite that goes <b>two laps</b> round the Sun without crashing or flying away.',
    hint:'Watch the green "circle" number. Set the launch speed close to it, then press Launch.',
    check:function(api){var s=api.state;return s.laps>=2&&!s.crash&&!s.esc;}},
  checks:[
    {q:'What force keeps the planets in orbit around the Sun?',opts:['The Sun’s gravity','Magnetism','Friction'],a:0,why:'The gravitational attraction of the Sun pulls the planets inwards.'},
    {q:'A satellite is launched much too slowly. What happens?',opts:['It escapes into space','It falls towards the Sun','It stops in mid-air'],a:1,why:'Gravity pulls it in before it can go round.'},
    {q:'The Sun has most of the mass of the Solar System. What does this explain?',opts:['Why we have night','Why the Moon changes shape','Why the planets orbit the Sun'],a:2,why:'The biggest mass has the strongest pull, so everything goes round it.'}
  ],
  home:'Ask a grown-up to help you with a knotted sock tied to a string. Outdoors, away from people and windows, swing it slowly in a circle and feel the string pull your hand. The string is like gravity!',
  dinner:'An astronaut in orbit is falling all the time. So why do astronauts float inside their spacecraft?'});

/* 8. comet swing (elliptical orbits, speed and energy) */
PL.disc({id:'comet-swing',room:'6.1',icon:'☄️',title:'Comet Swing',minutes:10,
  words:['elliptical-orbit','perihelion','aphelion'],
  cover:['6.1.5','6.1.11','6.1.14'],
  spark:'A comet swings round the Sun. Stretch its path with the slider. Where is the comet going fastest? Where is the Sun: in the middle of the path, or somewhere else? Watch the two energy bars!',
  sim:function(api){
    var st=api.state,A=125,CX=270,CY=170,N=2*Math.PI/9,GM=N*N*A*A*A;
    st.e=.4;st.x=0;st.y=0;st.vx=0;st.vy=0;st.vmax=0;st.vmin=1e9;st.trail=[];
    function SXf(){return CX-A*st.e;}
    function rp(){return A*(1-st.e);}
    function restart(){st.x=CX-A;st.y=CY;st.vx=0;st.vy=Math.sqrt(GM*(1+st.e)/rp());st.vmax=0;st.vmin=1e9;st.trail=[];}
    restart();
    api.slider('✏️ Stretch the orbit',0,.85,.4,.05,function(v){st.e=v;restart();},function(v){return v<.03?'a circle':'stretch '+v.toFixed(2);});
    api.button('↺ Restart',restart);
    api.slowBtn();
    function ac(x,y){var dx=SXf()-x,dy=CY-y,d2=dx*dx+dy*dy,d=Math.sqrt(d2)||1,a=GM/d2;return [a*dx/d,a*dy/d];}
    api.onTick(function(dt){
      var n=60,h=Math.min(dt,1/30)/n,i;
      for(i=0;i<n;i++){
        var a1=ac(st.x,st.y);st.x+=st.vx*h+.5*a1[0]*h*h;st.y+=st.vy*h+.5*a1[1]*h*h;
        var a2=ac(st.x,st.y);st.vx+=.5*(a1[0]+a2[0])*h;st.vy+=.5*(a1[1]+a2[1])*h;
      }
      var v=Math.hypot(st.vx,st.vy);if(v>st.vmax)st.vmax=v;if(v<st.vmin)st.vmin=v;
      st.trail.push([st.x,st.y]);if(st.trail.length>240)st.trail.shift();
      api.caption('Speed '+Math.round(v/5)+' (pretend units). Fastest so far '+Math.round(st.vmax/5)+', slowest '+(st.vmin>1e8?'?':Math.round(st.vmin/5))+'.');
    });
    api.onDraw(function(){
      var sx=SXf(),d=Math.hypot(st.x-sx,st.y-CY)||1,v=Math.hypot(st.vx,st.vy),b=A*Math.sqrt(1-st.e*st.e);
      var ke=.5*v*v,tot=.5*(st.e>=0?GM*(1+st.e)/rp():1),u=clamp(tot-ke,0,tot);
      spaceBg();starField(26,25);
      ctx.strokeStyle='rgba(207,232,255,.4)';ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.ellipse(CX,CY,A,b,0,0,7);ctx.stroke();ctx.setLineDash([]);
      line2(CX-6,CY,CX+6,CY,'#ffd27a',2);line2(CX,CY-6,CX,CY+6,'#ffd27a',2);
      if(st.trail.length>1){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(st.trail[0][0],st.trail[0][1]);for(var i=1;i<st.trail.length;i++)ctx.lineTo(st.trail[i][0],st.trail[i][1]);ctx.stroke();}
      sunDraw(sx,CY,11);
      var ux=(st.x-sx)/d,uy=(st.y-CY)/d,L=clamp(4000/d,8,70);
      ctx.fillStyle='rgba(223,233,245,.55)';ctx.beginPath();ctx.moveTo(st.x-uy*4,st.y+ux*4);ctx.lineTo(st.x+ux*L,st.y+uy*L);ctx.lineTo(st.x+uy*4,st.y-ux*4);ctx.closePath();ctx.fill();
      dot(st.x,st.y,5.5,'#fff');
      txt('closest',CX-A,CY+(st.e<.15?-16:30),18,'#ffd27a','center');
      txt('furthest',CX+A,CY+30,18,'#ffd27a','center');
      txt('+ is the middle',CX,CY-b-10<22?22:CY-b-10,18,'#ffd27a','center');
      panel(412,8,100,92,'rgba(8,18,40,.6)','#3b5a85');
      txt('speed '+Math.round(v/5),420,34,19,'#fff');txt('far '+Math.round(d),420,62,19,'#fff');
      txt('from Sun',420,86,18,'#a9c6e6');
      var bh=130,base=290;
      ctx.fillStyle='#ffb64d';ctx.fillRect(424,base-bh*ke/tot,30,bh*ke/tot);
      ctx.fillStyle='#3f87c9';ctx.fillRect(466,base-bh*u/tot,30,bh*u/tot);
      txt('🏃',439,318,22,'#fff','center');txt('🔋',481,318,22,'#fff','center');
      txt('energy',460,146,18,'#cfe8ff','center');
    });
  },
  reveal:'You sent a {{comet}} on a long swing round the {{sun}}. It did not follow a circle. It followed an {{elliptical-orbit}}: a squashed circle.\n\nThe Sun is not in the middle of the oval. It sits off to one side. (Only when the orbit is nearly a circle is the Sun near the middle.)\n\nWhen the comet is closest to the Sun, at {{perihelion}}, it rushes along. When it is furthest, at {{aphelion}}, it crawls. Planets also move on ovals, but nearly round ones.',
  story:{title:'The Comet That Comes Back',text:'Khala Zara was polishing an old brass telescope when Sami asked, “Have you ever seen a {{comet}}?”\n\nShe went quiet, the way she did when a memory arrived. “Once. When I was twenty. Halley’s comet. I lay on a rooftop all night, wrapped in a blanket, until I found it: a fuzzy smudge with a tail.”\n\n“Can we see it tonight?” asked Sami.\n\n“No, no.” She chuckled. “Its {{elliptical-orbit|orbit}} is long, like a squashed circle. It swings close to the Sun, whizzes round, and then drifts far, far away, out past Neptune. One lap takes about seventy-six years.”\n\n“So it comes back?” breathed Noor.\n\n“In 2061,” said Khala Zara. “At {{perihelion}}, its closest point to the Sun, it rushes. At {{aphelion}}, the furthest point, it crawls so slowly you could hardly tell it moved.”\n\nMr Gurgle, perched on the telescope, said “Hroo?” which meant: is the tail a feather?\n\n“Not a feather,” said Khala Zara. “Sunlight heats the ice and blows the dust away. The tail always points away from the Sun.”\n\n“In 2061 I will be forty-three,” said Sami slowly.\n\n“And I will be ninety-five, if I eat enough parathas,” laughed Khala Zara. “Promise me you will look up for me.”\n\nNoor wrote 2061 on her palm. “We promise.”'},
  inside:{title:'Faster when closer',text:'Planets, minor planets and comets all move on ellipses. The Sun sits at one special point of the ellipse, called a focus, not at the middle. The Sun is near the middle only when the orbit is almost a circle, like the Earth’s.\n\nWhy is the comet faster near the Sun? Think of energy. Far from the Sun the comet is like something high up a hill: it has lots of stored gravitational ({{potential-energy|potential}}) energy and little movement ({{kinetic-energy|kinetic}}) energy, so it is slow. As it falls towards the Sun, stored energy turns into movement energy and it speeds up. Near the Sun it has the least stored energy and the most movement energy: it is fastest.\n\nThe total stays the same all the time. That is {{conservation-of-energy}}. Watch the two bars: when one goes up, the other goes down by the same amount.'},
  challenge:{text:'Stretch the orbit so the comet’s <b>fastest speed is at least 3 times its slowest speed</b>. Watch the speed numbers in the caption.',
    hint:'A more stretched orbit gives a bigger difference. Try 0.6, then wait for the comet to reach its furthest point.',
    check:function(api){var s=api.state;return s.vmin<1e8&&s.vmin>0&&s.vmax/s.vmin>=3;}},
  checks:[
    {q:'Where is a comet moving fastest?',opts:['Furthest from the Sun','Closest to the Sun','In the middle of its path'],a:1,why:'It is fastest at perihelion, nearest the Sun.'},
    {q:'Is the Sun at the middle of a comet’s elliptical orbit?',opts:['Yes, always','No, it is to one side','The comet has no orbit'],a:1,why:'The Sun sits off-centre, unless the orbit is nearly a circle.'},
    {q:'As a comet falls towards the Sun, its stored gravity energy...',opts:['disappears','grows bigger','turns into movement energy'],a:2,why:'Energy is conserved: stored energy becomes movement energy.'}
  ],
  home:'Roll a marble round the inside of a wide, deep bowl so it circles the middle. Does it go faster when it swoops lower? That is a bit like a comet falling towards the Sun.',
  dinner:'Halley’s comet will return in 2061. How old will each of us be? What will we tell people about it?'});

/* ---------------- discoveries: room 6.2 ---------------- */
/* 9. what powers a star */
PL.disc({id:'star-power',room:'6.2',icon:'☀️',title:'Star Power',minutes:10,
  words:['star','hydrogen','helium'],
  cover:['6.2.1','6.2.2'],
  spark:'Inside a star, tiny blue bits whizz about in a very hot core. Turn up the heat! What happens when two of them crash? Watch what is made, and what shoots out. How much light leaves the star?',
  sim:function(api){
    var st=api.state,CX=150,CY=172,CR=48,R=rnd(5),H=[],HE=[],PH=[],i,spawnT=0;
    st.T=10;st.fus=0;st.he=0;st.rate=0;
    function sp(){var a=R()*6.283,r=Math.sqrt(R())*(CR-9),b=R()*6.283;return {x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r,dx:Math.cos(b),dy:Math.sin(b)};}
    for(i=0;i<12;i++)H.push(sp());
    api.slider('🌡 Core heat',1,20,10,1,function(v){st.T=v;},function(v){return v+' million °C';});
    api.slowBtn();
    function pf(T){return T<5?0:Math.pow(clamp((T-5)/15,0,1),2)*.25;}
    function fuse(a,b){
      var mx=(a.x+b.x)/2,my=(a.y+b.y)/2,k;
      H.sort(function(p,q){return Math.hypot(p.x-mx,p.y-my)-Math.hypot(q.x-mx,q.y-my);});
      H.splice(0,4);
      HE.push({x:mx,y:my,dx:R()-.5,dy:R()-.5});if(HE.length>5)HE.shift();
      st.fus++;st.he++;st.rate+=1.2;
      var an=Math.atan2(my-CY,mx-CX);
      for(k=0;k<3;k++)PH.push({x:mx,y:my,vx:Math.cos(an+(k-1)*.5)*140,vy:Math.sin(an+(k-1)*.5)*140,life:1.5});
    }
    api.onTick(function(dt){
      var s=20+st.T*6,j,k,fz=null;
      st.rate*=Math.exp(-dt*1.2);
      H.forEach(function(p){p.x+=p.dx*s*dt;p.y+=p.dy*s*dt;
        var ddx=p.x-CX,ddy=p.y-CY,d=Math.hypot(ddx,ddy)||1;
        if(d>CR-7){var nx=ddx/d,ny=ddy/d,dp=p.dx*nx+p.dy*ny;if(dp>0){p.dx-=2*dp*nx;p.dy-=2*dp*ny;}p.x=CX+nx*(CR-7);p.y=CY+ny*(CR-7);}});
      for(j=0;j<H.length;j++)for(k=j+1;k<H.length;k++){
        var a=H[j],b=H[k],ex=b.x-a.x,ey=b.y-a.y,d2=ex*ex+ey*ey;
        if(d2<144&&d2>0){var d=Math.sqrt(d2),nx=ex/d,ny=ey/d,rel=(b.dx-a.dx)*nx+(b.dy-a.dy)*ny;
          if(rel<0){
            if(!fz&&H.length>=4&&R()<pf(st.T))fz=[a,b];
            else{a.dx+=rel*nx;a.dy+=rel*ny;b.dx-=rel*nx;b.dy-=rel*ny;}
          }
          var ov=(12-d)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;}
      }
      if(fz)fuse(fz[0],fz[1]);
      spawnT+=dt;
      if(H.length<12&&spawnT>.06){spawnT=0;var q=R()*6.283;H.push({x:CX+Math.cos(q)*(CR-9),y:CY+Math.sin(q)*(CR-9),dx:-Math.cos(q),dy:-Math.sin(q)});}
      HE.forEach(function(p){p.x+=p.dx*14*dt;p.y+=p.dy*14*dt;var dd=Math.hypot(p.x-CX,p.y-CY);if(dd>CR-12){p.dx=-p.dx;p.dy=-p.dy;}});
      PH.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;});
      PH=PH.filter(function(p){return p.life>0;});
      api.caption(st.T<5?'Too cool: the hydrogen bits bounce off each other.':'Fusions so far: '+st.fus+'. Helium made: '+st.he+'. Each fusion lets out energy.');
    });
    api.onDraw(function(){
      spaceBg();starField(20,31);
      glow(CX,CY,100,'255,190,70');
      circ(CX,CY,118,'#ffb64d');circ(CX,CY,92,'#ffc970');circ(CX,CY,CR+7,'#ff9d47');circ(CX,CY,CR,'#5b2418');
      H.forEach(function(p){circ(p.x,p.y,6,'#8fd6ff','#fff',1);});
      HE.forEach(function(p){circ(p.x,p.y,9,'#ffe08a','#fff',2);});
      PH.forEach(function(p){ctx.globalAlpha=clamp(p.life,0,1);dot(p.x,p.y,3.5,'#fff7c2');ctx.globalAlpha=1;});
      txt('core',CX,CY-CR-12,18,'#17395c','center');
      txt('blue: hydrogen  gold: helium',CX,326,18,'#cfe8ff','center');
      panel(290,8,222,324,'rgba(8,18,40,.6)','#3b5a85');
      txt('heat '+st.T+' million °C',302,34,18,'#fff');
      txt('fusions: '+st.fus,302,60,18,'#ffd27a');
      txt('helium made: '+st.he,302,86,18,'#ffe08a');
      txt('energy going out:',302,116,18,'#a9c6e6');
      var out=clamp(.08+st.rate/3,0,1),Hh=150*out;
      ctx.fillStyle='#e2574c';ctx.fillRect(304,290-Hh,44,Hh);
      ctx.fillStyle='#ffd27a';ctx.fillRect(372,290-Hh*.88,44,Hh*.88);
      ctx.fillStyle='#9a7bff';ctx.fillRect(440,290-Hh*.16,44,Hh*.16);
      txt('infrared',326,314,18,'#fff','center');txt('visible',394,314,18,'#fff','center');txt('UV',462,314,18,'#fff','center');
    });
  },
  reveal:'You turned up the heat inside a star! When the core got hot enough, tiny hydrogen bits smashed together and stuck, and a flash of energy shot out.\n\nA {{star}} is a huge ball of hot gas that makes its own light. Our {{sun}} is a star. It is mostly {{hydrogen}} and {{helium}}.\n\nIt shines because of {{nuclear-fusion}}: hydrogen joins to make helium and lets out lots of {{energy}}. Most of the Sun’s energy leaves as {{infrared}} rays, {{visible-light|light you can see}} and {{ultraviolet}} rays.',
  story:{title:'Out of Petrol',text:'The power cut came right in the middle of supper. Khala Zara’s old generator coughed twice and went silent.\n\n“Out of petrol,” she sighed. “It always does that when I am enjoying myself.”\n\nThey all climbed up to the rooftop. Without the city lights, the sky was glittering. Sami lay on his back.\n\n“Khala, why is the Sun so big and bright, but the {{star|stars}} are only tiny dots?”\n\n“Because the stars are suns,” said Noor, who had read it somewhere. “Just very, very far away.”\n\n“Noor is right,” said Khala Zara. “Our {{sun|Sun}} is a star of medium size. It is mostly {{hydrogen}}, with some {{helium}}.”\n\n“And what is its petrol?” asked Sami.\n\n“Hydrogen! In the core it is so hot, about fifteen million degrees, that the hydrogen crashes together and joins. That is {{nuclear-fusion|nuclear fusion}}. It makes helium and lets out a huge amount of energy. The Sun uses about six hundred million tonnes of hydrogen every second.”\n\n“Six hundred million tonnes?” whispered Sami. “Does it ever need to stop at a petrol station?”\n\n“Not for about five billion years,” said Khala Zara. “My generator should take lessons.”\n\nBiscuit, cold and offended, glared at the dead generator. The generator, being a machine, was not embarrassed.'},
  inside:{title:'Squeeze and push',text:'A star is a giant ball of gas held together by gravity. Gravity squeezes the star inwards. But the middle is so hot that it pushes outwards. In a stable star like the Sun, the squeeze and the push are balanced.\n\nThe Sun is mostly hydrogen (about three quarters of its mass) and helium (about one quarter). Its core is about 15 million °C. There, hydrogen {{nucleus|nuclei}} move so fast that they crash together and join: <b>nuclear fusion</b>. Four hydrogen nuclei end up as one helium nucleus, and a tiny bit of mass is turned into a huge amount of energy.\n\nThe Sun gives out most of its energy as infrared (the warmth you feel), visible light (what you see) and ultraviolet.\n\nThe Sun is a star of medium size. Some stars are much bigger, and some are much smaller.'},
  challenge:{text:'Make the star shine! Turn up the heat until the core has made <b>5 fusions</b>. Watch the fusion counter.',
    hint:'Hotter bits crash harder and fuse more often. Slide the heat up and wait a little.',
    check:function(api){return api.state.fus>=5;}},
  checks:[
    {q:'What happens inside a star to make it shine?',opts:['Hydrogen is fused into helium, releasing energy','Coal is burned','Electricity runs through it'],a:0,why:'Nuclear fusion of hydrogen into helium releases the energy.'},
    {q:'Which two gases is the Sun mostly made of?',opts:['Oxygen and nitrogen','Hydrogen and helium','Carbon dioxide and steam'],a:1,why:'The Sun is mostly hydrogen and helium.'},
    {q:'The Sun gives out most of its energy as...',opts:['Sound and smells','X-rays only','Infrared, visible light and ultraviolet'],a:2,why:'Infrared, visible light and ultraviolet carry most of the Sun’s energy.'}
  ],
  home:'On a sunny day, feel the sunshine warm your hands. Part of that warmth is infrared rays that left the Sun about eight minutes ago. Never look straight at the Sun!',
  dinner:'The stars we see at night are suns, too. Why do they look so small compared with our Sun?'});

/* 10. zoom out: galaxies and light-years */
PL.disc({id:'zoom-out',room:'6.2',icon:'🔭',title:'Zoom Out!',minutes:10,
  words:['galaxy','milky-way','universe','light-year'],
  cover:['6.2.3','6.2.4','6.2.6'],
  spark:'Slide <b>Zoom out</b> and keep going. First you see Earth and its Moon. What do you see next? How far apart are things? Can you find our Sun among all those stars?',
  sim:function(api){
    var st=api.state,R=rnd(21),arm=[],gx=[],i,NAMES=['Earth and Moon','The Solar System','Our nearest stars','The Milky Way','Many galaxies'];
    st.z=0;st.max=0;
    for(i=0;i<280;i++){var t=R()*3.1+.3,an=t*1.9+(i%2)*Math.PI+(R()-.5)*.4,rd=t*44+(R()-.5)*8;arm.push([Math.cos(an)*rd,Math.sin(an)*rd*.75,R()]);}
    for(i=0;i<60;i++){var a2=R()*6.283,r2=Math.sqrt(R())*26;arm.push([Math.cos(a2)*r2,Math.sin(a2)*r2*.75,2]);}
    for(i=0;i<46;i++)gx.push([30+R()*460,60+R()*215,3+R()*7,R()*3]);
    function sc(v){return clamp(Math.floor(v/20),0,4);}
    function lab(v){return NAMES[sc(v)];}
    var FACT=[['Moon to Earth: 384 000 km','Light takes about 1.3 seconds'],['Sun to Earth: light takes 8 minutes','Sun to Neptune: light takes 4 hours'],['Nearest star: Proxima Centauri','Its light takes 4.2 years to reach us'],['About 100 000 light-years across','Billions of stars. The Sun is one!'],['The Milky Way is one of many billions','Each fuzzy dot is a galaxy of stars']];
    var inp=api.slider('🔭 Zoom out',0,100,0,1,function(v){st.z=v;st.max=Math.max(st.max,sc(v));},lab);
    api.button('➕ Zoom out',function(){st.z=clamp(sc(st.z)*20+30,10,90);st.max=Math.max(st.max,sc(st.z));syncSlider(inp,st.z,lab);},'go');
    api.button('➖ Zoom in',function(){st.z=clamp(sc(st.z)*20-10,10,90);syncSlider(inp,st.z,lab);});
    api.onTick(function(){var s=sc(st.z);api.caption(NAMES[s]+'. '+FACT[s][0]+'. '+FACT[s][1]+'.');});
    api.onDraw(function(){
      var s=sc(st.z),k,cx=260,cy=150;
      spaceBg();starField(s>=3?10:24,s+40);
      txt(NAMES[s],260,28,22,'#fff','center');
      if(s===0){
        earthDraw(110,150,34);circ(410,150,9,'#d9d4c4');
        line2(150,150,398,150,'rgba(255,210,122,.7)',2,[5,6]);
        txt('not to scale',260,250,18,'#a9c6e6','center');txt('384 000 km',270,138,19,'#ffd27a','center');txt('Earth',110,206,18,'#cfe8ff','center');txt('Moon',410,182,18,'#cfe8ff','center');
      }else if(s===1){
        sunDraw(30,150,24);circ(140,150,7,'#3f87c9');circ(270,150,16,'#d9a56a');circ(440,150,10,'#4a6fd6');
        line2(60,150,432,150,'rgba(255,210,122,.45)',2,[5,6]);
        txt('Earth',140,118,18,'#cfe8ff','center');txt('Jupiter',270,106,18,'#cfe8ff','center');txt('Neptune',440,118,18,'#cfe8ff','center');
        txt('8 min',140,190,19,'#ffd27a','center');txt('43 min',270,200,19,'#ffd27a','center');txt('4 hours',440,190,19,'#ffd27a','center');
        txt('not to scale',260,250,18,'#a9c6e6','center');
      }else if(s===2){
        sunDraw(110,150,9);circ(420,150,5,'#ff9a6a');
        line2(122,150,412,150,'rgba(255,210,122,.6)',2,[5,6]);
        txt('4.2 light-years',265,136,20,'#ffd27a','center');txt('Sun',110,182,18,'#cfe8ff','center');txt('Proxima Centauri',415,182,18,'#cfe8ff','center');
        txt('one light-year is about',265,222,18,'#a9c6e6','center');txt('9 500 000 000 000 km',265,248,20,'#fff','center');
      }else if(s===3){
        cy=150;glow(cx,cy,34,'255,235,170');
        arm.forEach(function(p){dot(cx+p[0],cy+p[1],p[2]>1?2:1.4+p[2],p[2]>1?'#ffe9b0':'#cfe3ff');});
        var sxp=cx+Math.cos(-2.5)*70,syp=cy+Math.sin(-2.5)*70*.75;
        dot(sxp,syp,5,'#ffb64d');line2(sxp,syp-8,sxp,syp-30,'#ffb64d',2);txt('Sun',sxp,syp-36,18,'#ffd27a','center');
        line2(cx-152,278,cx+152,278,'#fff',2);line2(cx-152,270,cx-152,286,'#fff',2);line2(cx+152,270,cx+152,286,'#fff',2);
      }else{
        for(k=0;k<gx.length;k++){var g=gx[k];ctx.save();ctx.translate(g[0],g[1]);ctx.rotate(g[3]);ctx.fillStyle='rgba(200,220,255,.8)';ctx.beginPath();ctx.ellipse(0,0,g[2],g[2]*.45,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,1.6,0,7);ctx.fill();ctx.restore();}
        circ(gx[0][0],gx[0][1],gx[0][2]+8,null,'#ffd27a',2);txt('Milky Way',gx[0][0],gx[0][1]+gx[0][2]+28,18,'#ffd27a','center');
      }
      txt(FACT[s][0],260,308,18,'#cfe8ff','center');txt(FACT[s][1],260,330,18,'#cfe8ff','center');
    });
  },
  reveal:'You zoomed out and out, until our whole Solar System was a speck!\n\nStars are so far away that kilometres are too small a unit. So scientists measure space in {{light-year|light-years}}. A light-year is how far light travels in one year: about 9 500 000 000 000 km.\n\nA {{galaxy}} is a giant family of billions of {{star|stars}}. Our {{sun}} is one star in the {{milky-way}} galaxy, which is about 100 000 light-years across.\n\nAnd the whole {{universe}} holds many billions of galaxies.',
  story:{title:'Old Light',text:'On the rooftop, after the monsoon rain, the sky was washed clean. Sami pointed at a bright star. “That one! How far away is it?”\n\n“That is Sirius,” said Khala Zara, “the brightest star in our night sky. It is eight and a half {{light-year|light-years}} away.”\n\n“Eight and a half… what?”\n\n“A light-year is a distance, not a time,” she said. “It is how far light travels in one year. And light is the fastest thing there is.”\n\nNoor, who liked dramatic numbers, counted on her fingers. “So the light from Sirius that reaches my eye tonight left it more than eight years ago?”\n\n“Exactly. When you look at a star, you are seeing the past.”\n\n“Many stars you can see are much further than that,” she added. “Their light left before your grandparents were born.”\n\nMr Gurgle yawned loudly to show that he found time travel very ordinary.\n\n“And all these {{star|stars}},” said Khala Zara, spreading her arms at the glittering sky, “belong to our own {{galaxy}}, the {{milky-way|Milky Way}}. It is a hundred thousand light-years across. Beyond it are more galaxies than anyone has ever counted: the whole {{universe}}.”\n\nSami lay back and went quiet for a very long time. For once, he had no question at all.'},
  inside:{title:'Big numbers',text:'Light travels at 300 000 km every second. That is 3.0 × 10⁸ m/s. There are about 31 500 000 seconds in a year. So distance = speed × time = 3.0 × 10⁸ m/s × 31 500 000 s, which is about <b>9.5 × 10¹⁵ metres</b>. That is one light-year.\n\nThe nearest star after the Sun, Proxima Centauri, is 4.2 light-years away: about 40 million million km. All the other stars in the Milky Way are much further from us than the Sun is (the Sun is only 8 light-minutes away).\n\nThe Milky Way has many billions of stars and is about 100 000 light-years across. The Sun is about 26 000 light-years from its centre. The nearest big galaxy, Andromeda, is about 2.5 million light-years away.'},
  challenge:{text:'Zoom out until you can see the <b>whole Milky Way</b>, then keep going until you see <b>many galaxies</b>.',
    hint:'Slide all the way to the right, or press Zoom out again and again.',
    check:function(api){return api.state.max>=4;}},
  checks:[
    {q:'What is a light-year?',opts:['The distance light travels in one year','A year with very bright days','The time the Sun takes to shine'],a:0,why:'It is a distance: how far light travels in a year.'},
    {q:'What is our galaxy called?',opts:['The Universe','The Solar System','The Milky Way'],a:2,why:'The Sun is one of billions of stars in the Milky Way.'},
    {q:'Which of these is the biggest group?',opts:['The Solar System','The Milky Way galaxy','The Earth and Moon'],a:1,why:'A galaxy holds billions of stars, each with its own space.'}
  ],
  home:'On a clear night, go somewhere dark with a grown-up and look up. Every star you see is a faraway sun. On a very dark night you may even see the pale band of the Milky Way.',
  dinner:'When you look at a star, you see light that left it long ago. Is looking at stars like looking at old photographs? Why?'});
/* 11. star birth */
PL.disc({id:'star-birth',room:'6.2',icon:'🌟',title:'Star Birth',minutes:10,
  words:['nebula','protostar','main-sequence'],
  cover:['6.2.5'],
  spark:'Press <b>Play</b> and watch a star being born from a huge, cold cloud. What happens to the cloud as it falls in? Watch the heat bar. What happens when it gets full? What do the arrows show?',
  sim:function(api){
    var st=api.state,CX=230,CY=172,R=rnd(11),pts=[],i;
    st.t=0;st.play=false;st.lit=false;st.heat=0;st.spin=0;
    for(i=0;i<110;i++)pts.push({a:R()*6.283,r:Math.sqrt(R())});
    function rc(t){var x=clamp(t/70,0,1);return 125-103*(1-(1-x)*(1-x));}
    function upd(){st.heat=100*(125-rc(st.t))/103;st.lit=st.t>=70;}
    upd();
    function fT(v){return Math.round(v)+'%';}
    var inp=api.slider('⏩ Time passing',0,100,0,1,function(v){st.t=v;st.play=false;upd();},fT);
    api.button('▶ Play',function(){if(st.t>=100)st.t=0;st.play=true;},'go');
    api.button('↺ Start again',function(){st.t=0;st.play=false;upd();syncSlider(inp,0,fT);});
    api.slowBtn();
    api.onTick(function(dt){
      st.spin+=dt;
      if(st.play){st.t=Math.min(100,st.t+dt*8);upd();syncSlider(inp,st.t,fT);if(st.t>=100)st.play=false;}
      api.caption(st.t<15?'A cold cloud of gas and dust: a nebula.':!st.lit?'It falls in and heats up: a protostar. Heat: '+Math.round(st.heat)+'%.':'Fusion has started! Heat pushes out as hard as gravity pulls in: a stable star.');
    });
    api.onDraw(function(){
      var r=rc(st.t),hot=clamp(st.heat/100,0,1),k;
      spaceBg();starField(22,51);
      txt(st.t<15?'Nebula':!st.lit?'Protostar':'Stable star',CX,28,22,'#fff','center');
      pts.forEach(function(p,j){
        var a=p.a+st.spin*(.4+1.6*(1-p.r)),rr=p.r*r;
        ctx.globalAlpha=st.lit?.5:.85;
        dot(CX+Math.cos(a)*rr,CY+Math.sin(a)*rr*.95,1.8+(j%3)*.5,st.lit?'#fff3b0':hot>.5?'#ffb070':hot>.2?'#ffd9a0':'#bcd0ff');});
      ctx.globalAlpha=1;
      if(st.t>=15){var gr=Math.max(8,r*.55*(.4+hot*.6));glow(CX,CY,gr,st.lit?'255,200,90':'255,'+Math.round(120+hot*80)+',80');circ(CX,CY,gr*.5,st.lit?'#ffd27a':'#e8884a');}
      var ro=Math.min(r+54,160),ri=Math.min(r+30,136);
      for(k=0;k<8;k++){var an=k*Math.PI/4+.4;
        arrow(CX+Math.cos(an)*ro,CY+Math.sin(an)*ro,CX+Math.cos(an)*ri,CY+Math.sin(an)*ri,'#7fb6ff',3);
        if(st.lit)arrow(CX+Math.cos(an)*(r+4),CY+Math.sin(an)*(r+4),CX+Math.cos(an)*(r+28),CY+Math.sin(an)*(r+28),'#ff8a7a',3);}
      txt(st.lit?'heat pushes out = gravity pulls in':'gravity pulls it in',CX,326,18,'#fff','center');
      txt('heat',474,30,18,'#cfe8ff','center');
      rr2(456,44,36,240,8);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fill();
      var fh=236*hot;ctx.fillStyle=st.lit?'#ffb64d':'#e2574c';ctx.fillRect(458,282-fh,32,fh);
      rr2(456,44,36,240,8);ctx.strokeStyle='#cfe8ff';ctx.lineWidth=2;ctx.stroke();
      txt('top =',474,308,18,'#cfe8ff','center');txt('fusion!',474,330,18,'#ffd27a','center');
    });
  },
  reveal:'You watched a star being born.\n\nIt started as a {{nebula}}: a huge, cold cloud of gas and dust, mostly hydrogen. Its own gravity slowly pulled it together. As it fell in, it got hotter and hotter. A falling, heating cloud is a {{protostar}}.\n\nWhen the middle got hot enough, hydrogen began to fuse. Now the heat pushed outwards just as hard as gravity pulled inwards. The two balanced. The star was stable: a {{main-sequence|main sequence}} star that can shine steadily for billions of years.',
  story:{title:'The Hot Bicycle Pump',text:'Sami was pumping up his bicycle tyre on the rooftop. Pump, pump, pump. Suddenly he yelped. “The pump is HOT!”\n\n“Of course,” said Khala Zara, not looking up from her chai. “You are squeezing the air, and squeezed air gets hotter.”\n\n“Like a very small star?” asked Noor, who had just read a book about space.\n\n“Better than you know!” Khala Zara put down her cup. “Stars begin as a {{nebula}}: a gigantic cloud of gas and dust, mostly hydrogen. Nothing squeezes it except its own gravity. Slowly, over about a million years, it falls inwards.”\n\n“A million years of pumping?” said Sami. “I would be so tired.”\n\n“Gravity never gets tired. As the cloud shrinks, it heats up, just like your pump. We call it a {{protostar}}. When the middle gets hot enough, hydrogen starts to fuse, and the star lights up.”\n\n“And then it keeps shrinking?”\n\n“No. Then the heat pushes outwards as hard as gravity pulls in. They balance, like air pushing against a balloon. The star becomes a stable {{main-sequence|main sequence}} star and shines for billions of years,” she finished.\n\nMr Gurgle, who had been perched on the pump handle, flew off with a squawk, holding his hot tail feathers.\n\n“Even pigeons,” said Noor, “know that squeezing makes things hot.”'},
  inside:{title:'The great balance',text:'A star is a tug-of-war where nobody wins, and that is the point! Gravity squeezes the star inwards. The very hot gas pushes outwards. In a stable star the two are <b>balanced</b>, so the star stays the same size.\n\nHow does it start? An {{interstellar-cloud}} of gas and dust, with hydrogen in it, falls in under its own gravitational attraction. As it shrinks, its temperature rises. This collapsing, heating cloud is a protostar. When the centre reaches about 10 million °C, hydrogen nuclei crash together hard enough to fuse into helium. Fusion releases energy and keeps the centre hot, and now the outward push balances gravity.\n\nAll stars eventually run out of hydrogen as fuel in the centre. Then the balance breaks and the star changes. The next two discoveries show how.'},
  challenge:{text:'Stop the time at a <b>protostar</b>: the cloud is falling in, the heat bar is between <b>40% and 90%</b>, and fusion has not started yet.',
    hint:'Slide the time to about a quarter of the way along, then check the heat bar.',
    check:function(api){var s=api.state;return !s.lit&&s.heat>=40&&s.heat<=90;}},
  checks:[
    {q:'What pulls a nebula together to make a star?',opts:['Its own gravity','The wind','A giant magnet'],a:0,why:'Gravity pulls every bit of the cloud inwards.'},
    {q:'What is a protostar?',opts:['A star that has burned out','A cloud falling in and heating up','A planet next to a star'],a:1,why:'A protostar is a collapsing, heating cloud that is not yet shining by fusion.'},
    {q:'In a stable star, the inward pull of gravity is balanced by...',opts:['the speed of light','the Moon','the outward push of the hot gas'],a:2,why:'The hot centre pushes outwards, balancing gravity.'}
  ],
  home:'Ask a grown-up to help you pump up a bicycle tyre. Feel the bottom of the pump: it gets warm as you squeeze the air. Squeezed gas gets hotter, which is how stars are born!',
  dinner:'Why does a star not collapse, even though gravity is always pulling it inwards? What is pushing back?'});

/* 12 and 13. how stars end (small and big): one shared simulation */
function fateSim(api,cfg){
  var st=api.state,CX=185,CY=170;
  st.m=cfg.start;st.age=0;st.play=false;st.end='';
  function big(){return st.m>=8;}
  function ms(){return clamp(18+9*Math.log(st.m)/Math.LN2,10,66);}
  function msCol(){return st.m<1?'#ff9a56':st.m<2?'#ffd27a':st.m<8?'#fff2c8':'#bfe0ff';}
  function fate(){return !big()?'wd':st.m>=25?'bh':'ns';}
  function upd(){st.end=st.age>=88?fate():'';}
  function fa(v){return Math.round(v)+'%';}
  api.slider('⚖ Mass of the star (how heavy)',cfg.lo,cfg.hi,cfg.start,cfg.step,function(v){st.m=v;upd();},function(v){return (v%1?v.toFixed(1):v)+' × the Sun';});
  var inp=api.slider('⏳ Time passing',0,100,0,1,function(v){st.age=v;st.play=false;upd();},fa);
  api.button('▶ Let time pass',function(){if(st.age>=100)st.age=0;st.play=true;},'go');
  api.button('↺ Start again',function(){st.age=0;st.play=false;upd();syncSlider(inp,0,fa);});
  api.slowBtn();
  var NAMES={wd:'White dwarf',ns:'Neutron star',bh:'Black hole'};
  function stageOf(){return st.age<55?0:st.age<75?1:st.age<88?2:3;}
  function say(){
    var s=stageOf(),b=big();
    if(s===0)return 'Stable: gravity squeezing in is balanced by hot gas pushing out.';
    if(s===1)return 'The hydrogen in the centre is nearly gone. The star swells into a '+(b?'red supergiant.':'red giant.');
    if(s===2)return b?'Supernova! The star explodes and makes a nebula with new heavy elements.':'The red giant puffs off its outer layers: a planetary nebula.';
    return st.end==='wd'?'A white dwarf is left: small, hot and slowly cooling.':st.end==='ns'?'The core is squeezed into a neutron star.':'The heaviest cores become black holes: nothing can escape.';
  }
  api.onTick(function(dt){
    if(st.play){st.age=Math.min(100,st.age+dt*6);upd();syncSlider(inp,st.age,fa);if(st.age>=100)st.play=false;}
    api.caption(say());
  });
  api.onDraw(function(){
    var a=st.age,m=st.m,b=big(),R0=ms(),Rg=b?clamp(R0*1.9+30,60,112):clamp(R0*4+10,70,100),s=stageOf(),k,q,p;
    spaceBg();starField(24,61);
    if(s===0){glow(CX,CY,R0,'255,200,110');circ(CX,CY,R0,msCol());circ(CX,CY,R0*.6,'rgba(255,255,255,.35)');}
    else if(s===1){
      p=(a-55)/20;p=p*p*(3-2*p);var R=R0+(Rg-R0)*p;
      glow(CX,CY,R,'255,140,100');circ(CX,CY,R,msCol());ctx.globalAlpha=p;circ(CX,CY,R,'#e2574c');ctx.globalAlpha=1;
      circ(CX,CY,Math.max(3,R0*.35*(1-.5*p)),'#fff3b0');
    }else if(s===2){
      q=(a-75)/13;
      if(!b){
        ctx.globalAlpha=.25;circ(CX,CY,Rg*(1+1.8*q),'#7fe0c9');ctx.globalAlpha=.85;circ(CX,CY,Rg*(1+1.8*q),null,'#7fe0c9',10);ctx.globalAlpha=1;
        glow(CX,CY,10,'200,230,255');circ(CX,CY,8-3*q,'#fff');
      }else{
        ctx.globalAlpha=Math.max(0,.6*(1-q*.4));circ(CX,CY,Rg*(.5+1.4*q),null,'#e2574c',12);
        ctx.globalAlpha=1-q;circ(CX,CY,14+q*100,'#fff');
        ctx.globalAlpha=1-q*.5;for(k=0;k<16;k++){var an=k*Math.PI/8;line2(CX+Math.cos(an)*(10+q*30),CY+Math.sin(an)*(10+q*30),CX+Math.cos(an)*(30+q*150),CY+Math.sin(an)*(30+q*150),'#fff3b0',3);}
        ctx.globalAlpha=1;
      }
    }else{
      if(!b){ctx.globalAlpha=.3;circ(CX,CY,118,null,'#7fe0c9',10);ctx.globalAlpha=1;glow(CX,CY,8,'255,255,255');circ(CX,CY,5,'#fff');}
      else{
        ctx.globalAlpha=.28;for(k=0;k<6;k++)circ(CX+Math.cos(k*1.05)*60,CY+Math.sin(k*1.05)*50,48,'#e2574c');ctx.globalAlpha=1;
        if(st.end==='ns'){glow(CX,CY,9,'160,200,255');circ(CX,CY,5,'#dfeeff');}
        else{ctx.strokeStyle='#ffd27a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(CX,CY,26,8,-.3,0,7);ctx.stroke();circ(CX,CY,11,'#000','#555',2);}
      }
    }
    var names=['Stable star',b?'Red supergiant':'Red giant',b?'Supernova!':'Planetary nebula',NAMES[fate()]];
    panel(318,8,194,324,'rgba(8,18,40,.6)','#3b5a85');
    txt(names[s],326,38,21,'#fff');
    txt('mass: '+(m%1?m.toFixed(1):m)+' × the Sun',326,68,18,'#ffd27a');
    txt('hydrogen fuel:',326,100,18,'#a9c6e6');
    ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(326,110,176,16);ctx.fillStyle='#7fd6ff';ctx.fillRect(326,110,176*(a<55?1-a/55:0),16);
    var gy=Math.max(10*Math.pow(m,-2.5),.003);
    txt('whole life:',326,162,18,'#a9c6e6');
    txt('about '+(gy>=1?Math.round(gy):Math.round(gy*1000)),326,188,20,'#fff');
    txt(gy>=1?'billion years':'million years',326,212,20,'#fff');
    txt('it will end as a',326,258,18,'#a9c6e6');
    txt(NAMES[fate()].toLowerCase(),326,288,22,'#ffd27a');
    txt(b?'nebula':'planetary nebula',CX,326,18,'#cfe8ff','center');
  });
}
PL.disc({id:'star-fate-small',room:'6.2',icon:'🔴',title:'A Star Grows Old',minutes:10,
  words:['red-giant','planetary-nebula','white-dwarf'],
  cover:['6.2.5'],
  spark:'Press <b>Let time pass</b> and watch a star live its whole life. What happens to the fuel bar? What does the star do next? Then change how heavy the star is, and try again. Which stars live longest?',
  sim:function(api){fateSim(api,{lo:.5,hi:7.5,step:.5,start:1});},
  reveal:'You watched an ordinary star grow old. All stars eventually run out of {{hydrogen}} as fuel in the centre.\n\nWhen that happens to a medium star like our {{sun}}, it swells up and cools to a huge red star: a {{red-giant|red giant}}. Then it puffs off its outer layers as a glowing shell of gas: a {{planetary-nebula|planetary nebula}}.\n\nWhat is left in the middle is a tiny, hot, heavy core: a {{white-dwarf|white dwarf}}. It slowly cools for ever. Our Sun will end this way. The swelling starts in about five billion years.',
  story:{title:'The Night the Sun Changed',text:'Sami could not sleep. He padded onto the rooftop in his pyjamas and found Khala Zara there with her chai, watching the stars.\n\n“What if the Sun runs out of fuel?” he whispered. “What if it just goes out?”\n\nKhala Zara smiled. “It will change, Sami, but not for about five billion years. Your homework is safe.”\n\n“Change how?”\n\nShe drew a dot in the dust on the wall. “Now the Sun is a stable, middle-aged star, fusing hydrogen. One day the hydrogen in its centre will run low. The Sun will swell up, turn red and grow huge: a {{red-giant|red giant}}, so big it could swallow Mercury and Venus.”\n\nBiscuit, listening, shrank under the water tank.\n\n“Then it will puff its outer layers into space, a glowing ring like a bangle: a {{planetary-nebula|planetary nebula}}. And in the middle will be a tiny, hot, heavy core: a {{white-dwarf|white dwarf}}, about as big as the Earth. A teaspoon of it would weigh as much as an elephant.”\n\n“So it is not gone,” said Sami slowly.\n\n“No. It just becomes something else. Everything in the sky does.”\n\nMr Gurgle, who had only heard the word “elephant”, looked around nervously.\n\nSami went back to bed. For the first time in weeks, he fell asleep before the ceiling fan had finished its first hundred turns.'},
  inside:{title:'When the balance breaks',text:'For billions of years, gravity squeezes the Sun inwards and the hot centre pushes outwards. This balance keeps it stable. But the hydrogen fuel in the centre does not last for ever. When most of it has been converted to helium, fusion in the centre slows down, and the balance breaks.\n\nThe core shrinks and gets hotter. The outer layers swell and cool. A less massive star becomes a red giant. Later, the red giant puffs off its outer layers as a planetary nebula, with a white dwarf star at its centre.\n\nA white dwarf is small and dense. It has no fusion left, so it just cools slowly.\n\nHeavier stars use their fuel faster. A star ten times as heavy as the Sun lasts only about 30 million years. The Sun lasts about 10 billion years. Try the mass slider!'},
  challenge:{text:'Let time pass until your star ends as a <b>white dwarf</b>.',
    hint:'Press "Let time pass" and wait until the time reaches 100%. A star that is not too heavy ends as a white dwarf.',
    check:function(api){return api.state.end==='wd';}},
  checks:[
    {q:'What happens to a star like the Sun when its hydrogen runs low?',opts:['It swells into a red giant','It turns into a comet','It becomes a planet'],a:0,why:'The outer layers swell and cool: a red giant.'},
    {q:'What is left in the middle of a planetary nebula?',opts:['A black hole','A white dwarf','A new Sun'],a:1,why:'A small, hot white dwarf star is left at the centre.'},
    {q:'Which kind of star uses up its fuel fastest?',opts:['A small star','A medium star like the Sun','A very heavy star'],a:2,why:'Heavier stars burn through their fuel much faster.'}
  ],
  home:'Blow up a balloon halfway, then fully. The rubber squeezes in and the air pushes out. A red giant is a star that has swelled up like the full balloon. Be gentle: do not pop it near anyone’s face.',
  dinner:'The Sun will swell into a red giant in about five billion years. What do you think people might do before then?'});
PL.disc({id:'star-fate-big',room:'6.2',icon:'💥',title:'Star Goes Bang!',minutes:11,
  words:['red-supergiant','supernova','neutron-star','black-hole'],
  cover:['6.2.5'],
  spark:'Heavy stars live fast. Press <b>Let time pass</b> and watch a giant star. What does it do at the end? How long does it live, compared with a small star? What is left in the middle? Try heavier and lighter stars!',
  sim:function(api){fateSim(api,{lo:9,hi:40,step:1,start:15});},
  reveal:'You watched a giant star live fast and die young.\n\nA very heavy star uses up its hydrogen quickly. When it runs low, it swells into a gigantic {{red-supergiant|red supergiant}}. Then it blows itself apart in a {{supernova}}: a huge explosion. It makes a glowing cloud full of hydrogen and new heavier elements.\n\nThe core that is left is squashed into a {{neutron-star|neutron star}} or, if the star was very heavy indeed, a {{black-hole|black hole}}.',
  story:{title:'The Biggest Firework',text:'Fireworks were booming over the rooftops for a neighbour’s wedding. Sami clapped at every one. “That was the biggest yet!”\n\n“Biggest so far,” said Khala Zara. “But I know a firework a billion times bigger.”\n\n“Where?” demanded Sami.\n\n“Up there. Some stars are so heavy that they live fast and die young. When a very heavy star runs low on hydrogen, it swells into a {{red-supergiant|red supergiant}}, hundreds of times wider than the Sun. Then it explodes: a {{supernova}}.”\n\nNoor stopped reading. “All of it?”\n\n“All of its outside. It scatters hydrogen and brand-new heavier elements into space: carbon, oxygen, iron. The iron in your blood and the calcium in your bones were made inside stars like that.”\n\n“We are made of exploded stars?” said Sami, eyes huge.\n\n“Star-stuff,” said Khala Zara. “And in the middle, the core is squeezed into a tiny {{neutron-star|neutron star}}, the size of a city but heavier than the Sun. If the star was very heavy indeed, it becomes a {{black-hole|black hole}}, where gravity is so strong that not even light can escape.”\n\nBiscuit’s tail puffed up to twice its size.\n\n“Do not worry,” said Khala Zara. “They are all very, very far away. Biscuit is perfectly safe.”\n\nAnother firework boomed. Sami sighed happily. “Small fireworks are nice too.”'},
  inside:{title:'Heavy stars, bigger bang',text:'A very massive star has so much gravity pressing inwards that its centre gets extremely hot. It fuses hydrogen very fast and runs out in only millions of years. Then it expands to form a red supergiant.\n\nInside, it can fuse helium and then heavier elements, up to iron. After that, fusion cannot release energy any more. The core collapses in a fraction of a second and the outer layers blow off: a supernova. For a short time it can shine as brightly as a whole galaxy.\n\nThe explosion forms a nebula containing hydrogen and new heavier elements. Later, this nebula may form new stars with orbiting planets. That is how atoms made in old stars end up in new solar systems.\n\nAt the centre, a neutron star is left. For the very heaviest stars (roughly 25 times the Sun or more), a black hole is left.'},
  challenge:{text:'Make a <b>black hole</b>. Choose a very heavy star (25 Suns or more) and let time pass until it ends.',
    hint:'Slide the mass to the right, to 25 or more. Then press "Let time pass" and wait for 100%.',
    check:function(api){return api.state.end==='bh';}},
  checks:[
    {q:'What does a red supergiant do at the end of its life?',opts:['Fades quietly','Explodes as a supernova','Turns into a planet'],a:1,why:'A red supergiant explodes as a supernova.'},
    {q:'What may be left behind after a supernova?',opts:['A neutron star or a black hole','A bigger red giant','A comet'],a:0,why:'The core is left as a neutron star or a black hole.'},
    {q:'Where were the iron atoms in our blood made?',opts:['In the Moon','In the Earth only','Inside stars and supernovae'],a:2,why:'Heavy elements are made in stars and scattered by supernovae.'}
  ],
  home:'On a clear winter night, with a grown-up, find the constellation Orion. The reddish-orange star at his shoulder is Betelgeuse, a red supergiant. Its light left it hundreds of years ago!',
  dinner:'The iron in our blood was made inside a star. How does that make you feel about the stars?'});
/* 14. redshift */
function lamCol(l){var h=clamp(270-(l-400)/300*270,0,270);return 'hsl('+Math.round(h)+',85%,52%)';}
PL.disc({id:'redshift-stretch',room:'6.2',icon:'🌈',title:'Stretchy Light',minutes:10,
  words:['redshift','receding','expanding-universe','spectral-line'],
  cover:['6.2.7','6.2.8','6.2.9','6.2.12'],
  spark:'A far-away galaxy is running away from us. Slide its speed up and watch its light wave and its colour line. What happens to the waves? Which way does the line move along the rainbow?',
  sim:function(api){
    var st=api.state,L0=486,C=300000;
    st.v=0;st.obs=L0;st.z=0;st.ph=0;
    function calc(){st.z=st.v/C;st.obs=L0*(1+st.z);}
    api.slider('🚀 Galaxy speed away from us',0,30000,0,500,function(v){st.v=v;calc();},function(v){return fmtN(v)+' km/s';});
    api.slowBtn();
    api.onTick(function(dt){
      st.ph+=dt*70;
      api.caption(st.v===0?'The galaxy is not moving away. Its line is at 486 nm, just like in a lab.':'The galaxy moves away at '+fmtN(st.v)+' km/s. Its line moves from 486 nm to '+st.obs.toFixed(0)+' nm: towards red.');
    });
    function wave(y,lam,col){
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();
      for(var x=130;x<=440;x+=2){var yy=y+14*Math.sin(2*Math.PI*(x-st.ph)/lam);if(x===130)ctx.moveTo(x,yy);else ctx.lineTo(x,yy);}
      ctx.stroke();
    }
    api.onDraw(function(){
      var gy=84,x0=60+(L0-400)/.75,x1=60+(st.obs-400)/.75,px;
      spaceBg();starField(20,71);
      circ(100,gy,17,'rgba(200,220,255,.9)');circ(100,gy,7,'#fff');
      ctx.strokeStyle='rgba(200,220,255,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(100,gy,27,.4,2.4);ctx.stroke();
      if(st.v>0)arrow(78,gy+34,78-clamp(st.v/30000*40+6,6,46),gy+34,'#ff8a7a',4);
      earthDraw(468,gy,22);
      wave(gy,40*(1+st.z),lamCol(st.obs));
      txt('light from the galaxy: '+st.obs.toFixed(0)+' nm',270,132,18,'#fff','center');
      wave(168,40,lamCol(L0));
      txt('light from a lab on Earth: 486 nm',270,206,18,'#cfe8ff','center');
      for(px=0;px<400;px+=2)ctx.fillStyle=lamCol(400+px*.75),ctx.fillRect(60+px,222,2,26);
      if(x1-x0>8)arrow(x0,216,x1,216,'#fff',3);
      line2(x0,220,x0,250,'#fff',3);line2(x1,220,x1,250,'#08122a',4);line2(x1,220,x1,250,'#ffd27a',2);
      txt('lab line',x0,272,18,'#fff','center');txt('galaxy line',x1+20,294,18,'#ffd27a','center');
      txt('shift ÷ 486 = '+st.z.toFixed(3)+'   so v = '+fmtN(st.v)+' km/s',260,324,18,'#ffd27a','center');
    });
  },
  reveal:'You made a galaxy run away and watched its light change.\n\nWhen a galaxy is {{receding|moving away}} from us, its light waves get stretched. The {{wavelength}} gets longer, and the colours of its {{spectral-line|spectral lines}} slide towards the red end of the rainbow. Scientists call this {{redshift}}. (We measure wavelength in nanometres, nm: a billionth of a metre.)\n\nAlmost every distant galaxy shows redshift. Light from distant galaxies is redshifted compared with light made on Earth. It tells us the galaxies are all moving apart: the {{expanding-universe|Universe is expanding}}.',
  story:{title:'The Truck and the Jalebi',text:'A painted truck rumbled past the market, blowing its horn: “Paaaa-oooow!”\n\nSami clapped his hands over his ears, then grinned. “It changed! When it came close, the sound was high. When it drove away, it went low and lazy. Why?”\n\nKhala Zara, balancing a tray of jalebi, grinned back. “Excellent ears! Think of sound as waves. A truck coming towards you squashes the waves together. A truck driving away stretches them out. Stretched waves sound lower.”\n\n“And light is waves too,” said Noor, who had read ahead.\n\n“Right! When a galaxy moves away, its light waves are stretched as well. A longer {{wavelength}} looks redder. That is called {{redshift}}.”\n\n“So the galaxy turns red?”\n\n“Not exactly. Its colours slide towards the red end of the rainbow. Astronomers watch a {{spectral-line|spectral line}}, a thin line of one exact colour, and see that it has moved.”\n\n“Which galaxies have redshift?” asked Sami.\n\n“Nearly all the far ones. And the further away they are, the more redshift. So they are all {{receding|racing away}} from us.”\n\nSami stared at his jalebi. “Is the whole Universe {{expanding-universe|expanding}}, like dough rising?”\n\n“Exactly like that,” said Khala Zara. “Raisins in a rising loaf all move apart from each other. Now eat your jalebi before it expands.”'},
  inside:{title:'Measuring the shift',text:'Each kind of atom makes thin lines of exact colours. On Earth, one line of hydrogen is at 486 nm. In a receding galaxy, the same line is seen at a longer wavelength.\n\nThe change in wavelength tells us how fast the galaxy moves: <b>v ÷ c = change in wavelength ÷ original wavelength</b>, where c is the speed of light, 300 000 km/s. This works for galaxies moving much slower than light.\n\nExample: the line moves from 486 nm to 535 nm. The change is 49 nm, and 49 ÷ 486 = 0.10. So v = 0.10 × 300 000 = 30 000 km/s.\n\nRedshift is evidence that the Universe is expanding, and that supports the {{big-bang|Big Bang}} theory. Space itself is stretching, so galaxies move apart, and light travelling through space is stretched too.'},
  challenge:{text:'Make the galaxy’s light stretch from 486 nm to <b>520 nm or more</b>.',
    hint:'A faster galaxy gives a bigger shift. Slide the speed up to 21 000 km/s or more.',
    check:function(api){return api.state.obs>=520;}},
  checks:[
    {q:'When a galaxy moves away from us, what happens to its light waves?',opts:['They get squashed','They get stretched','They stay the same'],a:1,why:'The wavelength gets longer: redshift.'},
    {q:'What do we call this stretching of light towards the red end?',opts:['Redshift','Reflection','Refraction'],a:0,why:'A longer wavelength is shifted towards red.'},
    {q:'Almost every distant galaxy shows redshift. What does that tell us?',opts:['The galaxies are painted red','The Sun is getting hotter','The galaxies are moving apart: the Universe is expanding'],a:2,why:'Redshift is evidence that the Universe is expanding.'}
  ],
  home:'From a safe place, with a grown-up, listen to a bus or truck horn as it goes past. Does the sound get lower as it drives away? Moving things stretch sound waves, and moving galaxies stretch light waves.',
  dinner:'If space is stretching like rising dough, where is the middle of the Universe? (Hint: think about the raisins!)'});

/* 15. hubble and the big bang */
PL.disc({id:'big-bang-rewind',room:'6.2',icon:'⏪',title:'Rewind the Universe',minutes:12,
  words:['big-bang','hubble-constant','standard-candle'],
  cover:['6.2.9','6.2.13','6.2.14','6.2.15','6.2.16'],
  spark:'Six galaxies are moving away from us. Look at the arrows: which galaxies move fastest? Now slide time backwards. What happens to the galaxies? Tap a galaxy to read its numbers.',
  sim:function(api){
    var st=api.state,D=[1,2,3,4,5,6];
    st.t=0;st.H=2.2;st.sel=2;
    function T0(){return 31.69/st.H;}
    function aa(){return Math.max(0,1+st.t/T0());}
    function ft(v){return Math.abs(v)<.05?'now':v<0?(-v).toFixed(1)+' billion years ago':v.toFixed(1)+' billion years on';}
    var it=api.slider('⏪ Time travel',-22,2,0,.1,function(v){st.t=v;},ft);
    api.slider('📐 Hubble constant',1.5,3,2.2,.1,function(v){st.H=v;},function(v){return v.toFixed(1)+' × 10⁻¹⁸ per s';});
    api.button('↺ Back to now',function(){st.t=0;syncSlider(it,0,ft);});
    api.slowBtn();
    function gx(i){return 60+D[i]*aa()*72;}
    api.onPointer({down:function(x,y){var b=-1,bd=30,i;for(i=0;i<6;i++){var d=Math.abs(x-gx(i));if(d<bd&&y<200){bd=d;b=i;}}if(b>=0)st.sel=b;}});
    api.onTick(function(){
      var a=aa();
      api.caption(a<=.04?'Everything is in one place! This is the idea of the Big Bang.':st.t<-.05?'Rewinding: the galaxies are closer together.':'Today the galaxies are moving apart.');
    });
    api.onDraw(function(){
      var a=aa(),i,k=st.H*9461,d=D[st.sel],v=k*d;
      spaceBg();starField(22,81);
      txt(Math.abs(st.t)<.05?'Now':st.t<0?(-st.t).toFixed(1)+' billion years ago':st.t.toFixed(1)+' billion years from now',260,26,21,'#fff','center');
      txt('age = 1 ÷ H0 = '+T0().toFixed(1)+' billion years',260,52,18,'#ffd27a','center');
      txt('✨ supernova: dimmer = further away',260,82,18,'#cfe8ff','center');
      circ(60,138,10,'rgba(255,210,122,.9)');txt('us',60,166,18,'#ffd27a','center');
      for(i=0;i<6;i++){
        var x=gx(i),b=clamp(1/Math.pow(Math.max(.3,D[i]*a),2),.06,1);
        ctx.globalAlpha=b;dot(x,106,4,'#fff7c2');ctx.globalAlpha=1;
        ctx.save();ctx.translate(x,138);ctx.fillStyle='rgba(200,220,255,.9)';ctx.beginPath();ctx.ellipse(0,0,10,5,.3,0,7);ctx.fill();ctx.restore();
        if(i===st.sel)circ(x,138,15,null,'#ffd27a',2);
        arrow(x,182+i*14,x+14*D[i]*st.H/2.2,182+i*14,'#ff8a7a',3);
      }
      txt('Galaxy '+(st.sel+1)+' is '+d+' billion light-years away today.',20,284,18,'#fff');
      txt('It moves away at '+fmtN(v)+' km/s.',20,308,18,'#fff');
      txt('v ÷ d = '+fmtN(k)+' km/s for each billion light-years',20,332,18,'#ffd27a');
    });
  },
  reveal:'You rewound the Universe, and every galaxy came back to one place!\n\nGalaxies are moving away from us, and the further away a galaxy is, the faster it moves. The {{hubble-constant}}, H0 = v ÷ d, links the speed v and the distance d.\n\nTo find d, astronomers watch a {{supernova}} in the galaxy. It is a {{standard-candle|standard candle}}: its real brightness is known, so the dimmer it looks, the further away it is.\n\nRewind far enough and all the matter was at a single point, about 14 billion years ago. This is the {{big-bang}} theory: the best-supported scientific explanation that the Universe began hot and tiny, and has been expanding since.',
  story:{title:'A Very Small Big Bang',text:'Noor drew small dots on a balloon with a marker. “These are galaxies,” she said. “Sami, you blow.”\n\nSami blew. The balloon grew, and the dots slid further apart.\n\n“Put your finger on any dot,” said Khala Zara. “All the others move away from it. And the further the dot, the faster it moves away.”\n\nSami measured with a string. A dot 2 centimetres away moved 2 centimetres. A dot 6 centimetres away moved 6. “Three times further, three times faster!”\n\n“Astronomers found just that,” said Khala Zara. “Speed away, divided by distance, is always the same number: the {{hubble-constant|Hubble constant}}. To find the distance, they look for an exploding star, a {{supernova}}. It is a {{standard-candle|standard candle}}: the dimmer it looks, the further away it is. Now the clever bit. Let the air out slowly.”\n\nThe balloon shrank. The dots crept back together.\n\n“Rewind the real Universe like this,” said Khala Zara, “and everything meets about fourteen billion years ago. That is the {{big-bang|Big Bang}} idea. It is the best explanation scientists have, and the evidence is strong.”\n\n“Was it an explosion?” asked Noor.\n\n“Not in space. It was space itself that stretched. Like the balloon, it has no middle.”\n\nMr Gurgle, never one to miss a chance, flew over and gave the balloon a peck.\n\nBANG!\n\n“And that,” said Noor, covering her ears, “was a very small big bang.”'},
  inside:{title:'The numbers behind the idea',text:'H0 = v ÷ d. The current estimate is H0 = 2.2 × 10⁻¹⁸ per second. That is a tiny number, but space is huge. For example, a galaxy 1 billion light-years away moves away at about 21 000 km/s. A galaxy twice as far moves twice as fast.\n\nFinding v: use redshift. Finding d: we cannot use a tape measure! Astronomers look for a supernova in a far galaxy. They know how bright that kind of supernova really is, so the dimmer it looks, the further away the galaxy is.\n\nThe age: if galaxies always moved at the same speed, the time since they were together is distance ÷ speed = d ÷ v = <b>1 ÷ H0</b>. So 1 ÷ (2.2 × 10⁻¹⁸) = 4.5 × 10¹⁷ seconds, about 14 billion years. That is an estimate of the age of the Universe. It is evidence that all the matter in the Universe was once at a single point.'},
  challenge:{text:'<b>Rewind time</b> until all the galaxies meet at one point.',
    hint:'Slide the time-travel slider to the left, as far as the galaxies meet. Try a different Hubble constant to see how it changes the age.',
    check:function(api){var s=api.state;return 1+s.t*s.H/31.69<=.04;}},
  checks:[
    {q:'The further away a galaxy is, the ... it moves away from us.',opts:['slower','faster','at the same speed'],a:1,why:'Hubble found that speed is proportional to distance.'},
    {q:'What does 1 ÷ H0 give us an estimate for?',opts:['The age of the Universe','The size of the Sun','The speed of light'],a:0,why:'Rewinding at the measured speeds brings everything together after 1 ÷ H0.'},
    {q:'A supernova looks very dim in a galaxy. What does that tell us?',opts:['The galaxy is very near','The galaxy is red','The galaxy is far away'],a:2,why:'Standard candles look dimmer when they are further away.'}
  ],
  home:'Draw dots on a balloon with a marker, then blow it up slowly. Watch the dots move apart. Measure with a string: do the far dots move more than the near ones? Then let the air out and watch them meet.',
  dinner:'If the Universe is stretching, what is it stretching into? (Scientists say space itself grows, so there is no outside to stretch into. What do you think?)'});

/* 16. cosmic microwave background */
PL.disc({id:'oldest-light',room:'6.2',icon:'📡',title:'The Oldest Light',minutes:9,
  words:['cosmic-microwave-background','afterglow'],
  cover:['6.2.10','6.2.11'],
  spark:'This wave of light left the early Universe, long ago. Slide to stretch the Universe. What happens to the wave? What happens to its heat? Where does it end up on the bar of waves?',
  sim:function(api){
    var st=api.state,LG=Math.log(1100)/Math.LN10;
    st.s=0;st.f=1;st.play=false;
    function F(s){return Math.pow(10,s/100*LG);}
    function lab(v){return '× '+fmtN(F(v));}
    var inp=api.slider('↔ Stretch the Universe',0,100,0,1,function(v){st.s=v;st.f=F(v);st.play=false;},lab);
    api.button('▶ Expand',function(){if(st.s>=100)st.s=0;st.f=F(st.s);st.play=true;},'go');
    api.button('↺ Start again',function(){st.s=0;st.f=1;st.play=false;syncSlider(inp,0,lab);});
    api.slowBtn();
    function xs(lam){return 40+(Math.log(lam)/Math.LN10+3.5)/7*440;}
    function reg(lam,f){return f<2?'light and infrared':lam<1?'infrared':lam<1000?'microwaves':'radio waves';}
    api.onTick(function(dt){
      if(st.play){st.s=Math.min(100,st.s+dt*10);st.f=F(st.s);syncSlider(inp,st.s,lab);if(st.s>=100)st.play=false;}
      var lam=.001*st.f;
      api.caption('The light is now '+reg(lam,st.f)+'. (The drawing squeezes the stretch to fit: really it is × '+fmtN(st.f)+'.)');
    });
    api.onDraw(function(){
      var f=st.f,lam=.001*f,W=40+Math.log(f)/Math.LN10/LG*360,tc=Math.round(3000/f-273),i;
      spaceBg();starField(22,91);
      txt('The Universe is stretched × '+fmtN(f),260,28,22,'#fff','center');
      ctx.strokeStyle=f<2?'#ffd27a':lam<1?'#ff7a6a':'#b9a6ff';ctx.lineWidth=3;ctx.beginPath();
      for(var x=40;x<=40+W;x+=2){var y=96+14*Math.sin(2*Math.PI*(x-40)/(W/12));if(x===40)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
      ctx.stroke();
      ctx.font='32px serif';ctx.fillStyle='#fff';ctx.fillText('📡',452,110);
      if(f>=1000)for(i=0;i<6;i++){var an=Math.PI*(.45+i*.22);arrow(470+Math.cos(an)*50,96+Math.sin(an)*44,470+Math.cos(an)*28,96+Math.sin(an)*24,'#b9a6ff',3);}
      txt('wavelength: '+(lam<.01?lam.toFixed(4):lam<1?lam.toFixed(3):lam.toFixed(2))+' mm',40,160,20,'#fff');
      txt('glow temperature: '+(tc<0?'−'+(-tc):tc)+' °C',40,188,20,'#ffd27a');
      ctx.fillStyle='#2b3550';ctx.fillRect(40,230,440,22);
      for(i=0;i<18;i++){ctx.fillStyle=lamCol(700-i*17);ctx.fillRect(xs(.0004)+i,230,1.2,22);}
      ctx.fillStyle='#8d2f2a';ctx.fillRect(xs(.00075),230,xs(1)-xs(.00075),22);
      ctx.fillStyle='#6a55c9';ctx.fillRect(xs(1),230,xs(1000)-xs(1),22);
      ctx.fillStyle='#3f7a4f';ctx.fillRect(xs(1000),230,480-xs(1000),22);
      var xm=clamp(xs(lam),42,478);arrow(xm,204,xm,228,'#fff',3);
      txt('visible',55,276,18,'#fff','center');txt('infrared',162,276,18,'#fff','center');txt('microwaves',354,276,18,'#fff','center');txt('radio',466,276,18,'#fff','center');
      txt(f>=1000?'Microwaves reach us from every direction!':'Hot early light, being stretched...',260,314,19,'#ffd27a','center');
    });
  },
  reveal:'You stretched the Universe and watched hot light turn into microwaves!\n\nVery soon after the Universe began, it was filled with hot, bright light. As space expanded, that light was stretched, and its {{wavelength}} grew longer and longer.\n\nToday that light has become faint {{microwave|microwaves}}. They reach us from every direction in the sky. This is the {{cosmic-microwave-background}}. It is the {{afterglow}} of the early Universe, and it supports the {{big-bang}} theory.',
  story:{title:'Snow on the Old Television',text:'Khala Zara switched on her ancient little television and turned the dial to an empty channel. The screen filled with flickering grey snow. Hiss, fizz, crackle.\n\n“Can we fix it?” asked Sami.\n\n“Leave it,” said Khala Zara. “About one speckle in every hundred of that snow is a message from the beginning of the Universe.”\n\nNoor looked up from her book. “You are teasing us.”\n\n“Not at all. Long ago, two scientists built a huge antenna to listen to space. It gave a mysterious hiss, the same from every direction. They checked everything. They even swept out the pigeons’ droppings.”\n\nMr Gurgle, perched on the aerial, ruffled his feathers in great offence.\n\n“The hiss stayed,” said Khala Zara. “It was the {{cosmic-microwave-background|cosmic microwave background}}: faint {{microwave|microwaves}} from all over the sky.”\n\n“Where from?” asked Sami.\n\n“From the early Universe. It was so hot that it glowed with bright light. As space stretched, the light waves stretched too, until the {{wavelength}} was about a millimetre. Hot light became cold microwaves. It is the {{afterglow}} of the {{big-bang|Big Bang}}, still arriving after nearly fourteen billion years.”\n\nSami watched the snow with great respect. Mr Gurgle huffed and flew away, completely innocent.'},
  inside:{title:'The oldest light there is',text:'About 380 000 years after the Big Bang, the Universe had cooled enough for light to travel freely. That light has been travelling ever since. It started as hot light and infrared, from gas at around 2700 °C, and it reaches us from every direction.\n\nAs the Universe expanded, the wavelengths were stretched by a factor of about 1100: from about 0.001 mm to about 1 mm. That moved the radiation into the microwave region of the electromagnetic spectrum. Its frequency fell by the same factor, to about 300 billion hertz (3 × 10¹¹ Hz).\n\nSo microwave radiation of a specific frequency is observed at all points in space around us. Its temperature today is about −270 °C, only 3 degrees above the coldest possible.\n\nTwo big pieces of evidence support the Big Bang: the redshift of galaxies, and the cosmic microwave background.'},
  challenge:{text:'Stretch the Universe until the old light has become <b>microwaves</b>: a wavelength of 1 mm or more.',
    hint:'Slide all the way towards the right, or press Expand.',
    check:function(api){return api.state.f>=1000;}},
  checks:[
    {q:'Where does the cosmic microwave background come from?',opts:['Only from the Sun','Every direction in space','Only from the Moon'],a:1,why:'It reaches us from all points in space around us.'},
    {q:'What happened to the early light as the Universe expanded?',opts:['Its wavelength was stretched into microwaves','It turned into sound','It became shorter and bluer'],a:0,why:'Expansion stretched the wavelength, from light and infrared to microwaves.'},
    {q:'What do we call the leftover glow from the early hot Universe?',opts:['A comet tail','A red giant','The cosmic microwave background'],a:2,why:'It is the afterglow of the early Universe.'}
  ],
  home:'Draw a wavy line on a wide rubber band with a marker. Now stretch the band slowly. The waves get longer! Space stretching does the same to light.',
  dinner:'The glow from the beginning of the Universe is still arriving today. What other old messages from the past do we still receive?'});
})();
