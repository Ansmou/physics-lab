/* Physics Lab v2 - World 1, rooms 1.7 and 1.8 (Energy at Work, Under Pressure)
   Coverage map (cover ids are 'room.subsection', because the checker only accepts three-part ids):
   1.7.1 Energy        : energy-detective (outcomes 1,2), roller-coaster (3,4,5), waste-detectives (6)
   1.7.2 Work          : work-it-out (1,2)
   1.7.3 Resources     : waste-detectives (3,7), power-station (1a,1b,1e,2), energy-for-ever (1b,1c,1d,1g,2), sunshine-power (1f,1g,4,5,6)
   1.7.4 Power         : stair-race (1)
   1.8   Pressure      : press-hard (1,2), deep-dive (3), dam-builder (3,4)
   This file is wrapped in a function so nothing leaks into the page. */
(function(){
var INK='#17395c';
/* small shared drawing helpers (they use the global ctx at draw time) */
function hbar(x,y,w,h,f,col){
  ctx.fillStyle='rgba(23,57,92,.12)';rr2(x,y,w,h,h/2);ctx.fill();
  var ww=clamp(f,0,1)*w;
  if(ww>=h){ctx.fillStyle=col;rr2(x,y,ww,h,h/2);ctx.fill();}
  else if(ww>0.5){ctx.fillStyle=col;ctx.fillRect(x,y,ww,h);}
}
function fmtN(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}

/* ---------------- words: room 1.7 ---------------- */
PL.word({id:'energy',w:'energy',say:'EN-er-jee',room:'1.7',
  mean:'What makes things happen: moving, glowing, warming and making sound. We cannot see it, only what it does.',
  ex:'We need energy from food to run and play.',
  root:'From the Greek word "energeia", which means "activity" or "work".',ur:'توانائی',
  formal:'Energy is kept in energy stores and transferred between them. It is measured in {{joule|joules}} (J). Energy is never created or destroyed.'});
PL.word({id:'energy-store',w:'energy store',say:'EN-er-jee STOR',room:'1.7',
  mean:'A place where {{energy}} is kept ready, like fuel in a tank or a stretched rubber band.',
  ex:'A full battery is an energy store.',
  mix:['energy-transfer'],mixNote:'A store keeps energy. A transfer moves it.',
  mixQ:[{s:'A full battery waiting in the drawer is an energy ___ .',a:'energy-store',b:'energy-transfer',ans:'a',why:'It keeps energy ready to use. That is a store.'}],
  formal:'Energy may be stored as kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic and internal (thermal) energy.'});
PL.word({id:'energy-transfer',w:'energy transfer',say:'EN-er-jee TRANS-fer',room:'1.7',
  mean:'{{energy|Energy}} moving from one store to another, or from one place to another.',
  ex:'An energy transfer happens when the battery lights the bulb.',
  mix:['energy-store'],mixNote:'A transfer is energy on the move. A store is energy waiting.',
  mixQ:[{s:'Energy moving from the battery into the bulb is an energy ___ .',a:'energy-store',b:'energy-transfer',ans:'b',why:'The energy is on the move. That is a transfer.'}],
  ur:'توانائی کی منتقلی',
  formal:'Energy is transferred between stores by forces (mechanical work done), by electric currents (electrical work done), by heating, and by electromagnetic, sound and other waves.'});
PL.word({id:'chemical-energy',w:'chemical energy',say:'KEM-ih-kul EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} kept in food, fuel and batteries. It comes out when they are eaten, burned or used.',
  ex:'Parathas hold chemical energy that lets us run and play.',
  ur:'کیمیائی توانائی',
  formal:'The chemical energy store: energy held in food, fuels and batteries, released in chemical reactions.'});
PL.word({id:'elastic-energy',w:'elastic energy',say:'ih-LAS-tik EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} kept in something stretched, squashed or twisted, like a rubber band or a spring.',
  ex:'A squashed spring has elastic energy.',
  formal:'The elastic (strain) energy store: energy held in a stretched, compressed or twisted object such as a spring.'});
PL.word({id:'electrostatic-energy',w:'electrostatic energy',say:'ih-LEK-troh-STAT-ik EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} kept when tiny electric {{charge|charges}} are held apart, like on a rubbed balloon.',
  ex:'A rubbed balloon has electrostatic energy.',
  formal:'The electrostatic energy store: energy held when electric charges are separated, or pushed together, by electric forces.'});
PL.word({id:'joule',w:'joule',say:'JOOL',room:'1.7',
  mean:'The unit for measuring {{energy}}. Lifting a small apple one metre up takes about one joule.',
  ex:'Climbing the stairs uses thousands of joules.',
  root:'Named after James Joule, an English scientist who measured energy carefully in the 1840s.',ur:'جول',
  formal:'The unit of energy and work. Symbol J. 1 J = 1 N m, the work done when a force of 1 N moves an object 1 m in the direction of the force. 1 kJ = 1000 J.'});
PL.word({id:'kinetic-energy',w:'kinetic energy',say:'kih-NET-ik EN-er-jee',room:'1.7',
  mean:'The {{energy}} of movement. Anything that moves has it. Faster and heavier things have more.',
  ex:'A fast cricket ball has a lot of kinetic energy.',
  mix:['potential-energy'],mixNote:'Kinetic is for moving things. Potential is for things that are high up.',
  mixQ:[{s:'A cricket ball flying fast through the air has a lot of ___ .',a:'kinetic-energy',b:'potential-energy',ans:'a',why:'It is moving, so it has kinetic energy.'}],
  root:'From the Greek "kinein", which means "to move". The word cinema comes from the same family.',ur:'حرکی توانائی',
  formal:'Kinetic energy Ek = ½ m v², where m is the {{mass}} in kilograms (kg) and v is the speed in metres per second (m/s). Ek is in joules (J).'});
PL.word({id:'potential-energy',w:'potential energy',say:'poh-TEN-shul EN-er-jee',room:'1.7',
  mean:'The {{energy}} stored in something because it is high up. The higher it is, the more it has.',
  ex:'The mango on the top branch has a lot of potential energy.',
  mix:['kinetic-energy'],mixNote:'Potential is stored because of height. Kinetic is the energy of moving.',
  mixQ:[{s:'A mango hanging high on the tree has ___ .',a:'kinetic-energy',b:'potential-energy',ans:'b',why:'It is high up and not moving, so it has stored potential energy.'}],
  root:'From the Latin "potentia", which means "power" or "ability". It is energy that could be used.',ur:'مخفی توانائی',
  formal:'Gravitational potential energy: energy stored when an object is raised in a gravitational field. The change ΔEp = m g Δh, with m in kg, g = 10 N/kg ({{gravitational-field-strength}}) and Δh the change in height in metres.'});
PL.word({id:'conservation-of-energy',w:'conservation of energy',say:'kon-ser-VAY-shun of EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} is never made or destroyed. It only moves between stores, and the total stays the same.',
  ex:'Because of conservation of energy, a swing cannot go higher than where it started.',
  root:'To "conserve" comes from the Latin "conservare", which means "to keep safe".',ur:'بقائے توانائی',
  formal:'The principle of conservation of energy: energy cannot be created or destroyed. It is transferred from one store to another, so the total energy stays constant. Total energy in = total energy out.'});
PL.word({id:'work',w:'work',say:'WURK',room:'1.7',
  mean:'In science, work is done when a {{force}} moves something. Doing work moves {{energy}} from one place to another.',
  ex:'Pushing the heavy trolley along the corridor is work.',
  mix:['power'],mixNote:'Work is how much energy is moved. Power is how fast it is moved.',
  mixQ:[{s:'Lifting a box 2 m needs 100 J. That amount of energy moved is the ___ done.',a:'work',b:'power',ans:'a',why:'Work is the amount of energy moved.'}],
  ur:'کام',
  formal:'Work done W = F d = ΔE, where F is the {{force}} in newtons (N), d is the distance moved in the direction of the force in metres (m) and ΔE is the energy transferred in joules (J).'});
PL.word({id:'mechanical-work',w:'mechanical work',say:'meh-KAN-ih-kul WURK',room:'1.7',
  mean:'{{work|Work}} done when a {{force}} moves something. Pushing, pulling, lifting and kicking all count.',
  ex:'Lifting my school bag onto the shelf is mechanical work.',
  root:'From the Greek "mekhane", which means "machine" or "device".',
  formal:'Mechanical working: energy is transferred when a force moves an object. W = F d = ΔE, where d is the distance moved in the direction of the force.'});
PL.word({id:'electrical-work',w:'electrical work',say:'ih-LEK-trih-kul WURK',room:'1.7',
  mean:'{{work|Work}} done when an electric {{current}} carries {{energy}} into a device, such as a fan or a lamp.',
  ex:'When the fan spins, electrical work moves energy from the wires into the fan.',
  formal:'Electrical working: energy transferred by an electric {{current}} in a circuit. The electrical work done equals the energy transferred, in joules (J).'});
PL.word({id:'power',w:'power',say:'POW-er',room:'1.7',
  mean:'How fast {{energy}} is moved. A big power moves a lot of energy every second.',
  ex:'A racing car engine has much more power than a bicycle.',
  mix:['work'],mixNote:'Work is how much energy moves. Power is how fast it moves.',
  mixQ:[{s:'The motor moves 100 J of energy every second. How fast it moves energy is its ___ .',a:'work',b:'power',ans:'b',why:'Power is energy moved per second.'}],
  formal:'Power = work done ÷ time taken = energy transferred ÷ time taken. P = W/t = ΔE/t. Unit: watt (W).'});
PL.word({id:'watt',w:'watt',say:'WOT',room:'1.7',
  mean:'The unit for {{power}}. One watt means one {{joule}} of energy is moved every {{second}}.',
  ex:'A small LED bulb at home may use 5 watts.',
  root:'Named after James Watt, a Scottish engineer who made steam engines much better.',ur:'واٹ',
  formal:'The unit of power. Symbol W. 1 W = 1 J/s. 1 kilowatt (kW) = 1000 W. 1 megawatt (MW) = 1 000 000 W.'});
PL.word({id:'efficiency',w:'efficiency',say:'ih-FISH-un-see',room:'1.7',
  mean:'How much of the {{energy}} put in does the job we want, instead of being wasted.',
  ex:'A bulb with high efficiency wastes very little energy as warmth.',
  root:'From the Latin "efficere", which means "to bring about" or "to get done".',ur:'کارکردگی',
  formal:'Efficiency (%) = (useful energy output ÷ total energy input) × 100% = (useful power output ÷ total power input) × 100%. It is never more than 100%.'});
PL.word({id:'useful-energy',w:'useful energy',say:'YOOS-ful EN-er-jee',room:'1.7',
  mean:'The part of the {{energy}} that does the job we wanted, like the light from a bulb.',
  ex:'The light from a lamp is the useful energy. The warmth is not.',
  mix:['wasted-energy'],mixNote:'Useful energy does the job we want. Wasted energy goes where we do not want it.',
  mixQ:[{s:'The light from a reading lamp is the ___ .',a:'useful-energy',b:'wasted-energy',ans:'a',why:'Light is the job a lamp is for.'}],
  formal:'Useful energy output: the energy transferred to the store or form we want.'});
PL.word({id:'wasted-energy',w:'wasted energy',say:'WAY-stid EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} that goes where we do not want it. It spreads out, usually as warmth, and is hard to get back.',
  ex:'The warm back of a fridge is wasted energy.',
  mix:['useful-energy'],mixNote:'Wasted energy is not destroyed. It just spreads out where it is no use.',
  mixQ:[{s:'The warmth from a lamp bulb is the ___ .',a:'useful-energy',b:'wasted-energy',ans:'b',why:'The warmth is not what the lamp is for, so it is wasted.'}],
  formal:'Wasted (dissipated) energy: energy not transferred usefully. It is spread to the surroundings, usually as thermal energy. It is not destroyed.'});
PL.word({id:'sankey-diagram',w:'Sankey diagram',say:'SANK-ee DY-uh-gram',room:'1.7',
  mean:'A picture where a wide arrow splits to show where {{energy}} goes. A thicker arrow means more energy.',
  ex:'In a Sankey diagram, the width of each arrow shows how much energy it carries.',
  root:'Named after Captain Matthew Sankey, an Irish engineer who drew one for a steam engine in 1898.',
  formal:'An energy flow diagram in which the width of each arrow is drawn to scale to show the energy (or power) transferred. Input arrow = useful output arrow + wasted energy arrows.'});
PL.word({id:'fuel',w:'fuel',say:'FYOO-ul',room:'1.7',
  mean:'Something we burn or use up to get {{energy}}, like wood, gas or petrol.',
  ex:'Gas is the fuel in our kitchen stove.',
  ur:'ایندھن',
  formal:'A fuel is a store of energy that can be released for heating or power: chemical energy in coal, oil, gas and biofuels, or nuclear energy in uranium.'});
PL.word({id:'fossil-fuel',w:'fossil fuel',say:'FOS-ul FYOO-ul',room:'1.7',
  mean:'Coal, oil and natural gas. They formed from plants and tiny animals that died millions of years ago.',
  ex:'Many cars burn a fossil fuel called petrol.',
  ur:'رکازی ایندھن',
  formal:'Chemical energy stored in coal, oil and natural gas. Burning heats water in a {{boiler}} to make steam, which turns a {{turbine}} and a {{generator}}. Non-renewable; burning releases carbon dioxide.'});
PL.word({id:'boiler',w:'boiler',say:'BOY-ler',room:'1.7',
  mean:'A big tank where a hot flame heats water until it turns into steam.',
  ex:'The boiler in the power station makes the steam.',
  ur:'بوائلر',
  formal:'The part of a power station where thermal energy from the fuel turns water into high-pressure steam.'});
PL.word({id:'turbine',w:'turbine',say:'TUR-bine',room:'1.7',
  mean:'A wheel with blades that spins when steam, wind or water pushes on them.',
  ex:'The wind turns the blades of the turbine.',
  root:'From the Latin "turbo", which means "a spinning top" or "a whirl".',ur:'ٹربائن',
  formal:'A set of blades on a shaft that rotates when steam, water or air flows past it. It turns a {{generator}}.'});
PL.word({id:'nuclear-fuel',w:'nuclear fuel',say:'NYOO-klee-ar FYOO-ul',room:'1.7',
  mean:'A special {{fuel}} such as uranium. A tiny amount gives out huge energy from deep inside its {{atom|atoms}}.',
  ex:'A power station can run for a long time on a little nuclear fuel.',
  ur:'جوہری ایندھن',
  formal:'Uranium (or plutonium). In a nuclear reactor, energy from splitting {{nucleus|nuclei}} heats water to steam, which drives a {{turbine}} and {{generator}}. No carbon dioxide is made, but radioactive waste must be stored safely.'});
PL.word({id:'renewable',w:'renewable',say:'rih-NYOO-uh-bul',room:'1.7',
  mean:'An {{energy}} source that does not run out, because nature keeps supplying it, like sunshine and wind.',
  ex:'Sunshine is a renewable source of energy.',
  mix:['non-renewable'],mixNote:'Renewable sources are replaced. Non-renewable sources run out.',
  mixQ:[{s:'Sunshine will never run out, so it is ___ .',a:'renewable',b:'non-renewable',ans:'a',why:'Nature keeps supplying it.'}],
  root:'To "renew" means "to make new again". Nature makes these sources new again.',ur:'قابلِ تجدید',
  formal:'A renewable energy resource is replaced as fast as it is used, for example wind, solar, hydroelectric, geothermal, tides, waves and biofuels.'});
PL.word({id:'non-renewable',w:'non-renewable',say:'non-rih-NYOO-uh-bul',room:'1.7',
  mean:'An {{energy}} source that will run out, because we use it far faster than nature makes more.',
  ex:'Coal is a non-renewable fuel.',
  mix:['renewable'],mixNote:'Non-renewable sources are used up. Renewable sources are replaced.',
  mixQ:[{s:'Coal will run out one day, so it is ___ .',a:'renewable',b:'non-renewable',ans:'b',why:'We use it much faster than it forms.'}],
  ur:'غیر قابلِ تجدید',
  formal:'A non-renewable resource is used faster than it is replaced: coal, oil, natural gas and nuclear fuel.'});
PL.word({id:'biofuel',w:'biofuel',say:'BY-oh-FYOO-ul',room:'1.7',
  mean:'A fuel made from plants or animal waste, such as wood, dried dung or biogas.',
  ex:'A biogas plant makes biofuel from cow dung.',
  root:'From the Greek "bios", which means "life". Biology comes from the same word.',ur:'حیاتیاتی ایندھن',
  formal:'Chemical energy stored in plant or animal material (wood, biogas, ethanol from crops). Burning heats a {{boiler}} or drives an engine. It is renewable if the plants are regrown, and the carbon dioxide released is taken in again by the new plants.'});
PL.word({id:'hydroelectric',w:'hydroelectric',say:'HY-droh-ee-LEK-trik',room:'1.7',
  mean:'Electricity made when moving water spins a {{turbine}}. Dams, waves and tides can all do this.',
  ex:'The hydroelectric station uses water falling from the dam.',
  root:'From the Greek "hydor", which means "water".',ur:'پن بجلی',
  formal:'Hydroelectric power: water falling from a {{dam}} (gravitational potential energy), or the kinetic energy of waves and tides, turns a {{turbine}} connected to a {{generator}}. No boiler is needed.'});
PL.word({id:'wind-energy',w:'wind energy',say:'WIND EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} from moving air. Wind {{turbine|turbines}} catch it and make electricity.',
  ex:'Wind energy spins the blades of a wind turbine.',
  ur:'ہوائی توانائی',
  formal:'The kinetic energy of moving air turns the blades of a wind {{turbine}}, which turns a {{generator}}. Winds are caused by the Sun heating the Earth unevenly.'});
PL.word({id:'geothermal',w:'geothermal',say:'JEE-oh-THUR-mul',room:'1.7',
  mean:'Heat that comes from hot rocks deep under the ground. It can turn water into steam.',
  ex:'Geothermal heat comes from hot rocks deep under the ground.',
  root:'From the Greek "ge" (earth) and "therme" (heat).',
  formal:'Geothermal energy: thermal energy from hot rocks underground. Water is pumped down, turns to steam and drives a {{turbine}} and {{generator}}. It does not come from the Sun.'});
PL.word({id:'solar-energy',w:'solar energy',say:'SOH-lar EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} that reaches us from the {{sun|Sun}} as light and warmth.',
  ex:'Solar energy dries the washing on the line.',
  root:'From the Latin "sol", which means "sun".',ur:'شمسی توانائی',
  formal:'Energy transferred from the {{sun}} by electromagnetic waves (light, {{infrared}} and others). Radiation from the Sun is the main source of energy for all our energy resources except geothermal, nuclear and tidal.'});
PL.word({id:'solar-cell',w:'solar cell',say:'SOH-lar SEL',room:'1.7',
  mean:'A flat device that turns {{light}} from the {{sun|Sun}} straight into electricity.',
  ex:'The calculator has a small solar cell on the front.',
  mix:['solar-panel'],mixNote:'A solar cell makes electricity. A solar panel heats water.',
  mixQ:[{s:'A calculator makes electricity from light with a solar ___ .',a:'solar-cell',b:'solar-panel',ans:'a',why:'Cells turn light into electricity.'}],
  ur:'شمسی سیل',
  formal:'A solar cell transfers light energy from the Sun directly to electrical energy.'});
PL.word({id:'solar-panel',w:'solar panel',say:'SOH-lar PAN-ul',room:'1.7',
  mean:'A dark flat box on a roof. Sunshine heats the water running through its pipes.',
  ex:'The solar panel on the roof heats the water for our bath.',
  mix:['solar-cell'],mixNote:'In this course, a solar panel heats water. A solar cell makes electricity.',
  mixQ:[{s:'The black box on the roof heats the bath water. It is a solar ___ .',a:'solar-cell',b:'solar-panel',ans:'b',why:'Panels use sunshine to heat water.'}],
  ur:'شمسی پینل',
  formal:'A solar (thermal) panel absorbs {{infrared}} and other electromagnetic radiation from the Sun to heat water flowing through pipes. (Many people also say "solar panel" for a group of solar cells.)'});
PL.word({id:'nuclear-energy',w:'nuclear energy',say:'NYOO-klee-ar EN-er-jee',room:'1.7',
  mean:'{{energy|Energy}} kept deep inside {{atom|atoms}}, in their tiny centres. The {{sun|Sun}} and nuclear power stations let it out.',
  ex:'The Sun gets its power from nuclear energy hidden inside its atoms.',
  ur:'جوہری توانائی',
  formal:'The nuclear energy store: energy in the {{nucleus|nuclei}} of atoms. It is released by nuclear fission (splitting heavy nuclei, as in power stations) or by {{nuclear-fusion}} (joining light nuclei, as in the Sun).'});
/* 'nuclear-fusion' is defined by another writer's file (it is only tagged here with {{nuclear-fusion}}). */

/* ---------------- words: room 1.8 ---------------- */
PL.word({id:'pressure',w:'pressure',say:'PRESH-er',room:'1.8',
  mean:'How hard a push is squeezed onto each bit of a surface. A small area squeezed hard has high pressure.',
  ex:'The pressure under a sharp pin is very high.',
  mix:['force'],mixNote:'Force is the whole push. Pressure is that push spread over an area.',
  mixQ:[{s:'The elephant pushes down with 40 000 N. That whole push is a ___ .',a:'force',b:'pressure',ans:'a',why:'The whole push is a force.'},
        {s:'That same push on one tiny pin point makes a very high ___ .',a:'force',b:'pressure',ans:'b',why:'A small area makes a high pressure.'}],
  root:'From the Latin "premere", which means "to press".',ur:'دباؤ',
  formal:'Pressure is force per unit area: p = F ÷ A, where F is the {{force}} (N) acting at right angles to a surface and A is the area (m²). Unit: {{pascal}} (Pa), 1 Pa = 1 N/m².'});
PL.word({id:'pascal',w:'pascal',say:'pass-KAL',room:'1.8',
  mean:'The unit for pressure. One pascal is one {{newton}} pushing on one square metre. It is a very small pressure.',
  ex:'The pressure of the air is about one hundred thousand pascals.',
  root:'Named after Blaise Pascal, a French scientist who studied pressure about 380 years ago.',ur:'پاسکل',
  formal:'The unit of pressure. Symbol Pa. 1 Pa = 1 N/m². 1 kPa = 1000 Pa.'});
PL.word({id:'contact-area',w:'contact area',say:'KON-takt AIR-ee-uh',room:'1.8',
  mean:'The size of the flat patch where one thing touches another, counted in squares.',
  ex:'Wide shoes have a big contact area, so you do not sink into the mud.',
  ur:'رابطے کا رقبہ',
  formal:'The area A over which a force acts, in square metres (m²). For a rectangle, A = length × width. 1 m² = 10 000 cm².'});
PL.word({id:'depth',w:'depth',say:'DEPTH',room:'1.8',
  mean:'How far down something is below the top surface, such as the top of the water.',
  ex:'At greater depth in the pool, our ears feel more pressure.',
  ur:'گہرائی',
  formal:'Depth h: the vertical distance below the surface of a liquid, in metres (m). The change in depth Δh is used in Δp = ρ g Δh.'});
PL.word({id:'liquid-pressure',w:'liquid pressure',say:'LIK-wid PRESH-er',room:'1.8',
  mean:'The push of a {{liquid}} on anything inside it. It grows with {{depth}} and pushes in every direction.',
  ex:'Liquid pressure makes the water squirt fastest from the lowest hole.',
  ur:'مائع کا دباؤ',
  formal:'In a liquid, the pressure increases with depth and with the {{density}} of the liquid. At one depth it acts equally in all directions. The change in pressure beneath the surface is Δp = ρ g Δh.'});
PL.word({id:'atmospheric-pressure',w:'atmospheric pressure',say:'AT-mus-FER-ik PRESH-er',room:'1.8',
  mean:'The pressure of the air above us. Air has weight, so it presses on everything.',
  ex:'Atmospheric pressure is the air pressing on every part of our bodies.',
  ur:'فضائی دباؤ',
  formal:'The pressure caused by the weight of the Earth’s atmosphere. At sea level it is about 100 000 Pa (100 kPa). It gets smaller as you go higher.'});
PL.word({id:'dam',w:'dam',say:'DAM',room:'1.8',
  mean:'A thick wall built across a river to hold water back. It is thickest at the bottom.',
  ex:'The dam is thickest at the bottom because the water pushes hardest there.',
  ur:'ڈیم',
  formal:'A dam is wider at the base because the pressure beneath the surface (Δp = ρ g Δh) is greatest at the greatest depth.'});

/* ---------------- discoveries: room 1.7 ---------------- */
PL.disc({id:'energy-detective',room:'1.7',icon:'🔦',title:'Energy Detective',minutes:10,
  words:['energy','energy-store','energy-transfer','chemical-energy','elastic-energy','electrostatic-energy'],
  cover:['1.7.1'],
  spark:'Five gadgets are hiding a secret. Pick one and switch it on. <b>Golden chunks</b> leave the start and travel along the arrows. Where do they end up? Count them. Are any lost on the way?',
  sim:function(api){
    var st=api.state;st.g=0;st.n=12;st.t=-1;st.done1=false;st.fin=[false,false,false,false,false];st.cnt=[0,0];st.dest=[];
    var G=[
      {n:'Torch',ic:'🔦',src:'🔋',sl:'battery',how:'wires',outs:[{ic:'💡',l:'light',h:'light',f:.3},{ic:'🌡️',l:'warmth',h:'heat',f:.7}]},
      {n:'Toy car',ic:'🚗',src:'',sl:'spring',how:'push',outs:[{ic:'➡️',l:'motion',h:'moving',f:.7},{ic:'🔊',l:'sound',h:'sound',f:.05},{ic:'🌡️',l:'warmth',h:'heat',f:.25}]},
      {n:'Radio',ic:'📻',src:'🔋',sl:'battery',how:'wires',outs:[{ic:'🔊',l:'sound',h:'sound',f:.2},{ic:'🌡️',l:'warmth',h:'heat',f:.8}]},
      {n:'Balloon',ic:'📄',src:'🎈',sl:'balloon',how:'pull',outs:[{ic:'⬆️',l:'lifting',h:'lift',f:.25},{ic:'🌡️',l:'warmth',h:'heat',f:.75}]},
      {n:'Solar fan',ic:'🌀',src:'☀️',sl:'Sun',how:'rays',outs:[{ic:'🌀',l:'spinning',h:'moving',f:.15},{ic:'🌡️',l:'warmth',h:'heat',f:.85}]}
    ];
    function split(n,fr){
      var raw=fr.map(function(f){return f*n;}),fl=raw.map(function(r){return Math.floor(r);});
      var rem=n-fl.reduce(function(a,b){return a+b;},0);
      var ord=raw.map(function(r,i){return [r-fl[i],i];}).sort(function(a,b){return b[0]-a[0];});
      for(var j=0;j<rem;j++)fl[ord[j%ord.length][1]]++;
      return fl;
    }
    function plan(){
      var o=G[st.g].outs,n=st.n,cnt=split(n,o.map(function(x){return x.f;})),got=o.map(function(){return 0;});
      st.cnt=cnt;st.dest=[];
      for(var i=0;i<n;i++){
        var b=0,bv=-99;
        for(var k=0;k<o.length;k++){if(got[k]<cnt[k]){var v=cnt[k]*(i+1)/n-got[k];if(v>bv){bv=v;b=k;}}}
        got[b]++;st.dest.push(b);
      }
    }
    function start(g){st.g=g;plan();st.t=0;st.done1=false;api.caption('');}
    plan();api.caption('Pick a gadget to switch it on.');
    G.forEach(function(g,i){api.button(g.ic+' '+g.n,function(){start(i);});});
    api.button('↺ Again',function(){start(st.g);});
    api.slider('🟨 Golden chunks at the start',4,20,12,1,function(v){st.n=v;plan();if(st.t>=0){st.t=0;st.done1=false;}},function(v){return v+' chunks';});
    api.slowBtn();
    api.onTick(function(dt){
      if(st.t<0)return;
      st.t+=dt;
      var total=(st.n-1)*.25+2;
      if(st.t>=total&&!st.done1){
        st.done1=true;st.fin[st.g]=true;
        var g=G[st.g],parts=[];
        g.outs.forEach(function(o,k){parts.push(st.cnt[k]+' went into '+o.l);});
        api.caption(g.n+': '+st.n+' chunks went in. '+parts.join(', ')+'. '+st.cnt.join(' + ')+' = '+st.n+'. None were lost!');
      }
    });
    api.onDraw(function(){
      var g=G[st.g],o=g.outs,k=o.length,n=st.n,t=st.t,i;
      skyBg();cloud(250,22,.7);
      txt(g.ic+' '+g.n,12,34,24,INK);
      var bh=k===3?88:100,step=k===3?96:128,y0=k===3?44:60,dy=180;
      arrow(114,dy,164,dy,'#46647f',3);
      txt(g.how,139,166,18,'#46647f','center');
      var arrived=[],started=0;
      for(i=0;i<k;i++)arrived.push(0);
      for(i=0;i<n;i++){
        var ti=t-i*.25;
        if(t>=0&&ti>0)started++;
        if(t>=0&&ti>=2)arrived[st.dest[i]]++;
      }
      /* outputs */
      for(i=0;i<k;i++){
        var yy=y0+i*step,yc=yy+bh/2;
        arrow(248,dy,384,yc,'#46647f',3);
        var mx=316,my=(dy+yc)/2;
        rr2(mx-36,my-30,72,26,13);ctx.fillStyle='rgba(255,255,255,.88)';ctx.fill();
        txt(o[i].h,mx,my-11,18,'#46647f','center');
        panel(386,yy,126,bh,'rgba(255,253,246,.95)');
        txt(o[i].ic,412,yc+11,32,INK,'center');
        txt(o[i].l,436,yc-8,18,INK);
        txt('× '+arrived[i],436,yc+22,24,'#b9770e');
      }
      /* device and source */
      circ(205,dy,40,'#fff8e8','#ffb64d',4);
      txt(g.ic,205,dy+14,40,INK,'center');
      panel(8,120,104,124,'rgba(255,253,246,.95)');
      if(g.src)txt(g.src,60,172,44,INK,'center');
      else{
        ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(20,160);
        for(i=0;i<7;i++)ctx.lineTo(28+i*10,i%2?150:170);
        ctx.lineTo(100,160);ctx.stroke();
      }
      txt(g.sl,60,206,18,INK,'center');
      txt('× '+Math.max(0,n-started),60,234,22,'#b9770e','center');
      /* chunks on their way */
      for(i=0;i<n;i++){
        var tt=t-i*.25;
        if(t<0||tt<=0||tt>=2)continue;
        var cx,cy;
        if(tt<1){cx=112+(205-112)*tt;cy=dy;}
        else{var p=tt-1,ycd=y0+st.dest[i]*step+bh/2;cx=205+(386-205)*p;cy=dy+(ycd-dy)*p;}
        ctx.fillStyle='#ffb64d';ctx.fillRect(cx-6,cy-6,12,12);
        ctx.strokeStyle='#b9770e';ctx.lineWidth=2;ctx.strokeRect(cx-6,cy-6,12,12);
      }
      txt('start: '+n+' chunks',508,34,20,INK,'right');
    });
  },
  reveal:'Every gadget did the same trick. Energy started in one place and moved to other places.\n\nA place where energy waits is an {{energy-store}}. The battery is a store of {{chemical-energy}}. The squashed spring holds {{elastic-energy}}. A rubbed balloon holds {{electrostatic-energy}}.\n\nWhen energy moves, we call it an {{energy-transfer}}. The wires, the push, the pull and the rays were all transfers.\n\nAnd {{energy}} itself? It is what makes things happen: moving, glowing, warming and making sound. Count the chunks at the end. The same as at the start!',
  story:{title:'The Case of the Vanishing Battery',text:'Noor held up the dead torch like a lawyer holding the key piece of evidence.\n\n“The energy has VANISHED,” she announced. “Gone. Poof. Stolen!”\n\n“Stolen by whom?” asked Khala Zara, stirring her chai and humming.\n\n“A thief,” said Noor darkly. “Possibly Mr Gurgle.” On the water tank, the grumpy pigeon tried to look innocent.\n\nSami had already taken the torch apart. “Energy cannot vanish,” he said, holding up a tiny screw. “We learned it. It moves.”\n\n“Then let us be detectives!” cried Khala Zara. She switched on a fresh torch. “First clue. The {{chemical-energy}} was waiting inside the battery. That is an {{energy-store}}.”\n\nSami waved his hand over the bulb. “Warm!”\n\n“Second clue,” said Khala Zara. A bright circle danced on the wall.\n\n“So the battery’s store emptied,” said Noor slowly, “and the {{energy}} did an {{energy-transfer}}. Some became light on the wall. The rest became warmth.”\n\n“Case closed,” said Khala Zara.\n\n“But who is the thief?” asked Noor.\n\nBiscuit the cat was curled around the warm torch, purring like a tiny engine.\n\n“Biscuit,” said Sami. “She stole the warmth.”\n\n“Cats,” said Khala Zara, “are the greatest energy thieves of all.”'},
  inside:{title:'Seven stores and four ways to move energy',text:'Scientists sort energy into <b>stores</b>. There are seven.\n\n<b>Kinetic</b> is the energy of movement. <b>Gravitational potential</b> comes from height. Then there are <b>chemical</b>, <b>elastic</b> (strain), <b>nuclear</b> and <b>electrostatic</b>. The last is <b>internal (thermal)</b>: the jiggling energy of the tiny particles inside a hot thing. You will meet {{kinetic-energy}}, {{potential-energy}}, {{nuclear-energy}} and {{internal-energy}} soon.\n\nEnergy moves between stores in four main ways. A {{force}} doing {{work}} can move it. So can an electric {{current}}, heating, and waves such as light and sound.\n\nTake the torch. Chemical store in the battery → electric current → light waves + a warm bulb (thermal store). A <b>flow diagram</b> draws this with arrows, read from left to right.\n\nNow add up the chunks at the end. Always the same as the start. That is the idea of <b>conservation of energy</b>: energy is moved, not lost.'},
  challenge:{text:'Run <b>all five</b> gadgets to the end. Then tell your family: which gadget lifted something up?',hint:'Tap each gadget and wait until the last golden chunk arrives.',
    check:function(api){var f=api.state.fin;return !!f&&f.every(function(x){return x;});}},
  checks:[
    {q:'Which of these is an energy store?',opts:['A bright light','A full battery','A flying spark'],a:1,why:'A full battery keeps chemical energy ready to use.'},
    {q:'A torch lights up. Where does the battery’s energy go?',opts:['All of it disappears','All of it becomes light','Some becomes light and the rest becomes warmth'],a:2,why:'Energy never disappears. It moves to other places.'},
    {q:'Which of these is an energy transfer?',opts:['Energy moving from a squashed spring to a toy car','A spring sitting on a shelf','A battery in a drawer'],a:0,why:'A transfer is energy on the move from one store to another.'}
  ],
  home:'Rub your hands together hard for 10 seconds. Feel the warmth! The energy from your breakfast went to your muscles, then to warm hands. Can you tell the whole chain, step by step?',
  dinner:'Tonight’s dinner has energy in it. Where did that energy come from before it reached our plates?'});

PL.disc({id:'roller-coaster',room:'1.7',icon:'🎢',title:'Roller Coaster Swap',minutes:12,
  words:['joule','kinetic-energy','potential-energy','conservation-of-energy'],
  cover:['1.7.1'],
  spark:'Lift the cart up the hill and let it go. Watch the three energy bars! What changes when the cart zooms down? Can it get over the flag hill? Try a low start, then a higher start.',
  sim:function(api){
    var st=api.state,PXM=15,GY=300,H2=6,G=10;
    st.h0=9;st.m=40;st.rough=3;st.run=false;st.x=60;st.v=0;st.th=0;st.E0=0;st.passed=false;st.launchH=9;
    function dth(x){var u;
      if(x<60)return 0;
      if(x<220){u=(x-60)/160;return -2*st.h0*(1-u)/160;}
      if(x<360){u=(x-220)/140;return H2*Math.PI/2*Math.sin(Math.PI*u)/140;}
      if(x<470){u=(x-360)/110;return -H2*Math.PI/2*Math.sin(Math.PI*u)/110;}
      return 0;}
    function hh(x){var u;
      if(x<60)return st.h0;
      if(x<220){u=(x-60)/160;return st.h0*(1-u)*(1-u);}
      if(x<360){u=(x-220)/140;return H2*(1-Math.cos(Math.PI*u))/2;}
      if(x<470){u=(x-360)/110;return H2*(1+Math.cos(Math.PI*u))/2;}
      return 0;}
    function back(){st.run=false;st.x=60;st.v=0;st.th=0;st.passed=false;}
    api.slider('⛰️ Start height',3,12,9,.5,function(v){st.h0=v;back();},function(v){return v.toFixed(1)+' m high';});
    api.slider('⚖️ Cart and riders',20,80,40,10,function(v){st.m=v;back();},function(v){return v+' kg';});
    api.slider('🪨 Rough track',0,10,3,1,function(v){st.rough=v;back();},function(v){return v===0?'smooth as ice':String(v);});
    api.button('🎢 Let go!',function(){back();st.run=true;st.launchH=st.h0;st.E0=st.m*G*st.h0;},'go');
    api.button('↺ Back to start',back);
    api.slowBtn();
    api.onReset(back);
    api.onTick(function(dt){
      if(!st.run)return;
      var N=20,h=dt/N,mu=st.rough*0.005;
      for(var i=0;i<N;i++){
        var s=dth(st.x)*PXM,den=Math.sqrt(1+s*s);
        st.v+=-G*(s/den)*h;
        var f=mu*G*h;
        if(st.v>f)st.v-=f;else if(st.v<-f)st.v+=f;else st.v=0;
        st.th+=st.m*mu*G*Math.abs(st.v)*h;
        st.x+=st.v/den*PXM*h;
        if(st.x<60){st.x=60;if(st.v<0)st.v=0;}
        if(st.x>500){st.x=500;st.v=0;st.th=st.E0;}
      }
      if(st.x>=395)st.passed=true;
    });
    api.onDraw(function(){
      skyBg();cloud(26,82,.7);
      grassGround(GY);
      var x,y,sx;
      for(sx=28;sx<=460;sx+=36){line2(sx,GY-PXM*hh(sx),sx,GY,'rgba(107,91,74,.4)',3);}
      ctx.strokeStyle='#7b5a3c';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();
      for(x=16;x<=510;x+=4){y=GY-PXM*hh(x);if(x===16)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
      ctx.stroke();
      /* flag on the second hill */
      line2(360,GY-PXM*H2-2,360,GY-PXM*H2-40,INK,3);
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(360,GY-PXM*H2-40);ctx.lineTo(386,GY-PXM*H2-31);ctx.lineTo(360,GY-PXM*H2-22);ctx.closePath();ctx.fill();
      txt('6 m',360,GY-PXM*H2-48,18,INK,'center');
      /* cart */
      var cy=GY-PXM*hh(st.x),ang=Math.atan(-dth(st.x)*PXM);
      ctx.save();ctx.translate(st.x,cy);ctx.rotate(ang);
      ctx.fillStyle='#e2574c';rr2(-21,-17,42,13,5);ctx.fill();
      ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(-8,-24,6,0,7);ctx.arc(8,-24,6,0,7);ctx.fill();
      ctx.fillStyle='#28211c';ctx.beginPath();ctx.arc(-12,-3,4,0,7);ctx.arc(12,-3,4,0,7);ctx.fill();
      ctx.restore();
      /* energy bars */
      var gp=st.m*G*hh(st.x),ke=.5*st.m*st.v*st.v,Et=st.run?st.E0:st.m*G*st.h0;
      panel(244,6,268,114,'rgba(255,253,246,.94)');
      var rows=[['high',gp,'#ffb64d'],['moving',ke,'#3f87c9'],['warm',st.th,'#e2574c']];
      rows.forEach(function(r,i){
        var yy=14+i*27;
        txt(r[0],254,yy+16,18,INK);
        hbar(326,yy+2,112,18,r[1]/Math.max(1,Et),r[2]);
        txt(fmtN(Math.round(r[1]/10)*10),504,yy+17,18,INK,'right');
      });
      txt('total: '+fmtN(Math.round(Et/10)*10)+' J',254,110,18,'#46647f');
      txt('height: '+hh(st.x).toFixed(1)+' m',10,30,20,INK);
      txt('speed: '+Math.abs(st.v).toFixed(1)+' m/s',10,56,20,INK);
      if(st.run){
        var mh=(st.E0-st.th)/(st.m*G);
        api.caption(st.passed?'Over the flag hill! Energy never disappears, so the cart kept going.':'Energy left: the cart can climb at most '+mh.toFixed(1)+' m. The flag hill is 6 m.');
      }else api.caption('Choose a start height, then press Let go!');
    });
  },
  reveal:'Look at the bars. High up, the cart stores energy because of its height. Scientists call it {{potential-energy}}. Rushing down, that energy becomes the energy of movement: {{kinetic-energy}}.\n\nThe two bars swap, but the total stays the same. This is the {{conservation-of-energy}}. Energy is never made or destroyed. It only moves between stores.\n\nWe count energy in {{joule|joules}}. A cart can never climb higher than where it started. It has no spare energy to buy more height!',
  story:{title:'The Rattle-o-Coaster',text:'Khala Zara had built a roller coaster for toy carts. She called it the Rattle-o-Coaster. It began at the water tank, ran down a plank, and went up over a bump made from a bent baking tray.\n\nOn top of the bump sat a samosa. “Delivery for Biscuit,” announced Sami, and he placed his toy cart on the plank, just a little way up the slope.\n\nThe cart rolled down. It rolled up. It stopped, rolled back, and sat sadly in the dip. The samosa stayed where it was.\n\n“It ran out of oomph!” said Sami.\n\n“It ran out of {{potential-energy}},” said Khala Zara. “Up high, the cart stored it. Rolling down, it turned into {{kinetic-energy}}. Going up again, the movement turned back into height.”\n\n“But it did not reach the top,” said Noor.\n\n“Because of the {{conservation-of-energy}},” said Khala Zara. “Energy is never made or destroyed. The cart had two {{joule|joules}} of energy at the top and two at the bottom. A little turned into warmth in the wheels. It cannot climb higher than it started. There is no free lunch. Or free samosa.”\n\nSami moved the cart to the very top of the plank. This time it zoomed over the bump with energy to spare.\n\nMr Gurgle swooped down and snatched the samosa.\n\n“Conservation of samosas,” sighed Noor, “is not a law.”'},
  inside:{title:'Two little sums',text:'<b>Kinetic energy:</b> Ek = ½ × m × v². Here m is the mass in kg and v is the speed in m/s. Take 40 kg moving at 10 m/s. v² = 100, so Ek = ½ × 40 × 100 = 2000 J.\n\n<b>Change in gravitational potential energy:</b> ΔEp = m × g × Δh. Here g is the {{gravitational-field-strength}}, 10 N/kg on Earth. Falling 5 m with m = 40 kg: ΔEp = 40 × 10 × 5 = 2000 J.\n\nSame number! So a cart that falls 5 m ends at 10 m/s. With no friction, 2000 J of height energy becomes 2000 J of movement energy.\n\nOn a rough track, some energy becomes {{thermal-energy}} in the wheels and track. Total energy is still the same, but less is left to climb.\n\nWhat if the speed doubles? Kinetic energy becomes <b>four</b> times bigger, because v is squared.'},
  challenge:{text:'Get the cart over the <b>flag hill</b> (6 m high) starting from <b>7 m or lower</b>. The track is a little rough, so be careful!',hint:'The cart can climb only as high as it started, minus a bit for the rough track. Try 6.5 m or 7 m.',
    check:function(api){var s=api.state;return !!s.passed&&s.launchH<=7.0001;}},
  checks:[
    {q:'The cart is held still at the top of the hill. Which energy bar is biggest?',opts:['Warmth','Movement (kinetic)','Height (gravitational potential)'],a:2,why:'It is high up and not moving, so the energy is stored as height.'},
    {q:'A cart falls 5 m and gains 2000 J of kinetic energy. About how much potential energy did it lose?',opts:['2000 J','1000 J','4000 J'],a:0,why:'Energy is conserved: what it lost in height, it gained in movement (with no friction).'},
    {q:'A cart goes twice as fast as before. What happens to its kinetic energy?',opts:['It stays the same','It doubles','It becomes four times bigger'],a:2,why:'Kinetic energy depends on speed squared: 2 × 2 = 4.'}
  ],
  home:'Roll a small ball down a ramp made from a book into a plastic cup lying on its side. Try a low ramp, then stack more books. Which ramp pushes the cup further? Measure it with a ruler.',
  dinner:'On a swing, you never go higher than where you were let go, unless someone pushes. Why do you think that is?'});

PL.disc({id:'work-it-out',room:'1.7',icon:'🏗️',title:'Work It Out',minutes:10,
  words:['work','mechanical-work','electrical-work'],
  cover:['1.7.2'],
  spark:'A rooftop hoist can lift a bucket up. Slide to choose how hard it pulls and how far it lifts, then press <b>Go</b>. Watch the numbers grow. Can you get the same number in two different ways?',
  sim:function(api){
    var st=api.state,S=27,GY=300;
    st.F=40;st.d=4;st.p=0;st.mode=0;st.go=false;st.done=false;
    function rst(go){st.p=0;st.go=!!go;st.done=false;}
    api.slider('💪 Force',10,100,40,10,function(v){st.F=v;rst(false);},function(v){return v+' N';});
    api.slider('📏 Distance',1,7,4,.5,function(v){st.d=v;rst(false);},function(v){return v.toFixed(1)+' m';});
    api.button('⬆️ Lift it',function(){st.mode=0;rst(true);});
    api.button('➡️ Push it',function(){st.mode=1;rst(true);});
    api.button('▶ Go again',function(){rst(true);},'go');
    api.slowBtn();
    api.onReset(function(){rst(false);});
    api.onTick(function(dt){
      if(st.go&&!st.done){
        st.p+=1.1*dt;
        if(st.p>=st.d){
          st.p=st.d;st.go=false;st.done=true;
          var w=st.F*st.d;
          api.caption('Force × distance = '+st.F+' N × '+st.d+' m = '+w+' J. '+(st.mode===0?'The bucket gained '+w+' J of height energy.':'That energy became warmth in the floor and the crate.'));
        }
      }
    });
    api.onDraw(function(){
      skyBg();cloud(380,24,.7);
      grassGround(GY);
      var W=st.F*st.p,bw=26+st.F*.22,bh=bw*.9,m;
      if(st.mode===0){
        line2(60,GY,60,GY-7*S,INK,3);
        for(m=0;m<=7;m++){line2(54,GY-m*S,66,GY-m*S,INK,2);if(m%2===0)txt(String(m),46,GY-m*S+6,18,INK,'right');}
        txt('m',60,GY-7*S-12,18,'#46647f','center');
        line2(110,46,230,46,'#5b6670',8);
        txt('⚙️',170,52,30,INK,'center');
        var yb=GY-4-st.p*S;
        line2(170,58,170,yb-bh,'#7b5a3c',3);
        ctx.fillStyle='#e8a24a';rr2(170-bw/2,yb-bh,bw,bh,6);ctx.fill();
        ctx.strokeStyle='#b9770e';ctx.lineWidth=3;ctx.stroke();
        ctx.strokeStyle='rgba(23,57,92,.35)';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.strokeRect(170-bw/2,GY-4-bh,bw,bh);ctx.setLineDash([]);
        var ax=170+bw/2+20;
        arrow(ax,yb-6,ax,yb-6-24-st.F*.3,'#e2574c',4);
        txt('F = '+st.F+' N',ax+8,yb-12,18,'#9a2a20');
        txt('Lift mode',12,28,20,INK);
      }else{
        for(m=0;m<=7;m++){line2(70+m*S,GY,70+m*S,GY+8,INK,2);if(m%2===0)txt(String(m),70+m*S,GY+30,18,INK,'center');}
        txt('m',70+7*S+22,GY+30,18,'#46647f','center');
        var xc=70+st.p*S;
        ctx.fillStyle='rgba(226,87,76,'+(0.12+0.5*Math.min(1,W/700))+')';ctx.fillRect(70,GY,Math.max(0,xc-70+bw),7);
        person(xc-38,GY,'#e2574c',.9);
        ctx.fillStyle='#c58f5c';rr2(xc,GY-bh,bw,bh,5);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=3;ctx.stroke();
        arrow(xc-30,GY-bh/2,xc-2,GY-bh/2,'#e2574c',4);
        txt('F = '+st.F+' N',xc-30,GY-80,18,'#9a2a20');
        arrow(xc+bw,GY+14,xc+bw-34,GY+14,'#b9770e',3);
        txt('Push mode',12,28,20,INK);
      }
      panel(318,56,194,214,'rgba(255,253,246,.95)');
      txt('force',330,90,18,'#46647f');txt(st.F+' N',500,90,22,INK,'right');
      txt('× distance',330,122,18,'#46647f');txt(st.p.toFixed(1)+' m',500,122,22,INK,'right');
      line2(330,134,500,134,'#cfe0ee',2);
      txt('= answer',330,168,18,'#46647f');txt(Math.round(W)+' J',500,168,28,'#b9770e','right');
      hbar(330,180,170,18,W/700,'#ffb64d');
      txt(st.mode===0?'stored high up:':'warm floor:',330,226,18,'#46647f');
      txt(Math.round(W)+' J',500,254,24,INK,'right');
      if(!st.go&&!st.done)api.caption('Choose a force and a distance, then press Go.');
    });
  },
  reveal:'You found a pattern. Force × distance gave the number of joules. In physics, that is called {{work}}. Work is done whenever a force moves something.\n\nPushing, pulling and lifting is {{mechanical-work}}. When electricity carries energy through wires into a fan, that is {{electrical-work}}.\n\nHere is the big idea: <b>work done = energy transferred</b>. The same number of {{joule|joules}} of work moved the same number of joules of energy. In the lift, it became height energy. In the push, it became warmth!',
  story:{title:'The Wall That Would Not Move',text:'“I have done SO much work today,” groaned Sami, flopping onto the charpai. His face was red and his hair stuck up like a startled hedgehog.\n\n“What did you do?” asked Noor, not looking up from her book.\n\n“I pushed the water tank for ten whole minutes! It was exhausting!”\n\nKhala Zara arrived with a tray of lassi. “Did the tank move?”\n\n“No.”\n\n“Then, in science, you did no {{work}} at all,” she said kindly.\n\nSami’s mouth fell open like a goldfish. “NONE?”\n\n“Work needs a force that moves something. Force times distance. Your distance was zero. Zero times anything is zero.”\n\n“But I am so tired!”\n\n“Your muscles used chemical energy and made you warm. That is real. But it was not {{mechanical-work}} on the tank.” She pointed at the bucket hoist. “Now watch. A pull of 40 {{newton|newtons}} lifts the bucket 5 metres. That is 200 {{joule|joules}} of work, so the bucket gains 200 joules of height energy.”\n\nJust then the ceiling fan sighed and stopped. Load-shedding.\n\n“And now the {{electrical-work}} has stopped too,” said Noor gloomily, fanning herself with her book.'},
  inside:{title:'Work is energy on the move',text:'In science, <b>work</b> has a clear meaning: a force makes something move. The work done is the force times the distance moved <i>in the direction of the force</i>.\n\n<b>W = F × d = ΔE</b>\n\nF is in newtons (N), d is in metres (m), and W is in joules (J). The symbol ΔE means "the energy transferred".\n\nExample: a pull of 40 N lifts a bucket 5 m at a steady speed. The pull equals the weight. W = 40 × 5 = 200 J. Check with ΔEp = m g Δh: m g = 40 N, so 40 × 5 = 200 J. It matches!\n\nElectricity does work too. When a current carries energy from a battery into a lamp, that is electrical working. The electrical work done equals the energy transferred, in joules.\n\nWhat if you push a wall that does not move? d = 0, so W = 0. Tiring, but no work done on the wall!'},
  challenge:{text:'Do exactly <b>200 J</b> of work. Pick a force and a distance, press Go, and wait for the bucket to finish.',hint:'Work = force × distance. For example, 50 N × 4 m = 200 J. Are there other pairs?',
    check:function(api){var s=api.state;return !!s.done&&Math.abs(s.F*s.d-200)<0.5;}},
  checks:[
    {q:'A force of 50 N moves a box 2 m in the direction of the force. How much work is done?',opts:['25 J','52 J','100 J'],a:2,why:'Work = force × distance = 50 × 2 = 100 J.'},
    {q:'You push a wall very hard for a minute. The wall does not move. How much work did you do on the wall?',opts:['A lot','None (zero)','1 joule'],a:1,why:'The distance moved is zero, so force × 0 = 0.'},
    {q:'An electric current does 300 J of electrical work in a fan. How much energy is transferred to the fan?',opts:['300 J','30 J','600 J'],a:0,why:'Work done = energy transferred.'}
  ],
  home:'Carry a 1 kg bag of rice (it weighs about 10 N) up a flight of stairs. Each step is about 0.2 m high, so 20 steps is 4 m. Work = weight × height = about 40 J!',
  dinner:'Is carrying a heavy bag along a flat road doing work on the bag? Think about which way the force goes and which way the bag moves.'});

PL.disc({id:'stair-race',room:'1.7',icon:'⏱️',title:'Stair Race',minutes:10,
  words:['power','watt'],
  cover:['1.7.4'],
  spark:'Two runners climb the same stairs carrying the same load. One runs. One strolls. Slide to choose how long each one takes, then press <b>Go</b>. Which runner uses up energy faster? Watch the graph lines.',
  sim:function(api){
    var st=api.state,W=1200,GY=300,TMAX=12;
    st.T1=4;st.T2=10;st.t=-1;st.done=false;
    function back(){st.t=-1;st.done=false;}
    api.slider('🔴 Red runner takes',2,12,4,1,function(v){st.T1=v;back();},function(v){return v+' seconds';});
    api.slider('🔵 Blue walker takes',2,12,10,1,function(v){st.T2=v;back();},function(v){return v+' seconds';});
    api.button('🏁 Go!',function(){st.t=0;st.done=false;},'go');
    api.button('↺ Again',back);
    api.slowBtn();
    api.onReset(back);
    api.onTick(function(dt){
      if(st.t<0||st.done)return;
      st.t+=dt;
      var m=Math.max(st.T1,st.T2);
      if(st.t>=m){
        st.t=m;st.done=true;
        api.caption('Both did '+W+' J of work. Red: '+W+' ÷ '+st.T1+' = '+Math.round(W/st.T1)+' W. Blue: '+W+' ÷ '+st.T2+' = '+Math.round(W/st.T2)+' W.');
      }
    });
    function stairs(xo,T,col,name){
      var k,f=st.t<0?0:clamp(st.t/T,0,1);
      for(k=0;k<6;k++){ctx.fillStyle=k%2?'#b6a58a':'#c9b99b';ctx.fillRect(xo+k*16,GY-(k+1)*25,16,(k+1)*25);}
      line2(xo+96,GY-150,xo+96,GY-176,INK,3);
      ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(xo+96,GY-176);ctx.lineTo(xo+114,GY-169);ctx.lineTo(xo+96,GY-162);ctx.closePath();ctx.fill();
      var px=xo+8+f*88,py=GY-f*150;
      person(px,py,col,.6);
      ctx.fillStyle='#c58f5c';ctx.fillRect(px-9,py-56,18,13);
      txt(name,xo+48,326,20,col,'center');
    }
    api.onDraw(function(){
      skyBg();cloud(262,20,.7);
      grassGround(GY);
      txt('each lifts 40 kg up 3 m',10,26,20,INK);
      txt('work = 1200 J',10,52,20,INK);
      txt('time: '+(st.t<0?0:st.t).toFixed(1)+' s',10,78,20,INK);
      stairs(20,st.T1,'#e2574c','red');
      stairs(150,st.T2,'#3f87c9','blue');
      var M=axes(334,40,166,190,'time (s)','energy (J)',TMAX,1300);
      [[st.T1,'#e2574c','rgba(226,87,76,.4)'],[st.T2,'#3f87c9','rgba(63,135,201,.4)']].forEach(function(r){
        var T=r[0];
        line2(M.x(0),M.y(0),M.x(T),M.y(W),r[2],3,[6,6]);
        line2(M.x(T),M.y(W),M.x(TMAX),M.y(W),r[2],3,[6,6]);
        if(st.t>0){
          ctx.strokeStyle=r[1];ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();
          for(var s=0;s<=st.t+.001;s+=.25){var tt=Math.min(s,st.t),e=W*Math.min(tt,T)/T;if(s===0)ctx.moveTo(M.x(tt),M.y(e));else ctx.lineTo(M.x(tt),M.y(e));}
          ctx.stroke();
        }
      });
      txt('1200 J',M.x(TMAX)-4,M.y(W)-6,18,INK,'right');
      txt('red: '+Math.round(W/st.T1)+' W',300,292,22,'#9a2a20');
      txt('blue: '+Math.round(W/st.T2)+' W',300,320,22,'#245f9a');
      if(st.t<0)api.caption('Choose two times, then press Go. A steeper line means energy moves faster.');
    });
  },
  reveal:'Both runners lifted the same load the same height. They did the same {{work}}: 1200 joules. The runner who finished first did it in less time.\n\nHow fast energy is moved is called {{power}}. Power = work ÷ time. Say red took 4 seconds. Then 1200 ÷ 4 = 300 joules every second.\n\nOne joule each second is one {{watt}}. So red had a power of 300 watts. The steeper the graph line, the greater the power!',
  story:{title:'The Great Mango Dash',text:'Sami and Noor each had to carry a crate of mangoes up to the roof. Fifteen stairs. Three metres high. Khala Zara held her stopwatch like a starting pistol.\n\n“Go!”\n\nSami exploded upward like a startled kangaroo. His mangoes rattled. He reached the roof in four seconds, gasping.\n\nNoor climbed slowly, reading her book with one hand and balancing the crate on her head. She took twelve seconds.\n\n“I win!” wheezed Sami.\n\n“You won the race,” said Khala Zara. “But you did not do more {{work}}. I measured it. You each lifted forty kilograms, children and mangoes together, up three metres. That is 1200 {{joule|joules}} each.”\n\n“Then why am I the tired one?”\n\n“Because you moved your 1200 joules in four seconds. That is 300 joules every second: a {{power}} of 300 {{watt|watts}}. Noor used only 100 watts. Power is how fast you move energy.”\n\nNoor turned a page. “I was enjoying the view.”\n\nKhala Zara tapped her old kettle. “This has a power of 2000 watts. It moves 2000 joules every second. That is five times more than you two together.”\n\nThe kettle whistled proudly. Nobody mentioned that it still could not climb stairs.'},
  inside:{title:'Power is energy per second',text:'<b>Power = work done ÷ time taken</b>, or <b>energy transferred ÷ time taken</b>.\n\nIn symbols: P = W/t and P = ΔE/t. Power is measured in watts (W). 1 W = 1 J/s.\n\nRed: 1200 J ÷ 4 s = 300 W. Blue: 1200 J ÷ 10 s = 120 W.\n\nA 60 W bulb transfers 60 J every second. In 10 s, that is 600 J. A big number of watts is written in <b>kilowatts</b> (1 kW = 1000 W) or <b>megawatts</b> (1 MW = 1 million W).\n\nWhat if the same work is done in half the time? The power doubles. Same energy, but twice as fast.'},
  challenge:{text:'Make <b>blue’s power exactly 100 W</b>. Then press Go and let both runners finish.',hint:'Power = 1200 J ÷ time. Which time, in seconds, gives 100 W?',
    check:function(api){var s=api.state;return !!s.done&&Math.abs(1200/s.T2-100)<0.5;}},
  checks:[
    {q:'A machine does 600 J of work in 3 s. What is its power?',opts:['3 W','200 W','1800 W'],a:1,why:'Power = work ÷ time = 600 ÷ 3 = 200 W.'},
    {q:'Two cranes lift the same load to the same height. Crane A takes 10 s. Crane B takes 20 s. Which has more power?',opts:['Crane B','Same power','Crane A'],a:2,why:'Same work in less time means more power.'},
    {q:'A 60 W bulb is on for 10 s. How much energy does it transfer?',opts:['600 J','6 J','70 J'],a:0,why:'Energy = power × time = 60 × 10 = 600 J.'}
  ],
  home:'Time yourself walking up one flight of stairs, then running up it (ask a grown-up to watch). Same height, same work. Which takes less time, and which has more power?',
  dinner:'Which uses energy faster: a ceiling fan or an electric iron? How could we find out from the number of watts printed on each?'});

PL.disc({id:'waste-detectives',room:'1.7',icon:'💡',title:'Waste Detectives',minutes:12,
  words:['efficiency','useful-energy','wasted-energy','sankey-diagram'],
  cover:['1.7.1','1.7.3'],
  spark:'Choose a gadget and give it some energy. Watch the wide ribbon split in two. Which part do we want? Which part leaks away? Which gadget wastes the least?',
  sim:function(api){
    var st=api.state;
    var D=[
      {n:'Old bulb',ic:'💡',eff:.10,u:'light'},
      {n:'LED bulb',ic:'🔆',eff:.40,u:'light'},
      {n:'Fan',ic:'🌀',eff:.70,u:'spin'},
      {n:'Kettle',ic:'🫖',eff:.80,u:'hot water'}
    ];
    st.d=0;st.e=500;st.useful=50;st.t=0;
    D.forEach(function(d,i){api.button(d.ic+' '+d.n,function(){st.d=i;});});
    api.slider('⚡ Energy put in',100,1000,500,100,function(v){st.e=v;},function(v){return v+' J';});
    api.onTick(function(dt){
      st.t+=dt;
      st.useful=st.e*D[st.d].eff;
      api.caption(D[st.d].n+': '+st.e+' J in, '+Math.round(st.useful)+' J useful ('+D[st.d].u+'), '+Math.round(st.e-st.useful)+' J wasted. Useful + wasted = '+st.e+' J. Nothing is lost!');
    });
    api.onDraw(function(){
      var d=D[st.d],k=.16,T=st.e*k,Tu=T*d.eff,Tw=T-Tu,yT=90,eff=Math.round(d.eff*100);
      skyBg();cloud(300,60,.7);
      txt(d.ic+' '+d.n,12,34,24,INK);
      txt('efficiency: '+eff+'%',508,34,24,'#2e7d32','right');
      txt('in: '+st.e+' J',20,yT-10,20,INK);
      /* input band */
      ctx.fillStyle='#ffb64d';ctx.fillRect(20,yT,150,T);
      /* useful band (straight) */
      ctx.fillStyle='#5fa84f';ctx.fillRect(170,yT,210,Math.max(2,Tu));
      ctx.beginPath();ctx.moveTo(380,yT-5);ctx.lineTo(398,yT+Math.max(2,Tu)/2);ctx.lineTo(380,yT+Math.max(2,Tu)+5);ctx.closePath();ctx.fill();
      /* wasted band (curves down) */
      var yW=Math.max(yT+Tu+34,150);
      ctx.fillStyle='rgba(226,87,76,.88)';
      ctx.beginPath();ctx.moveTo(170,yT+Tu);
      ctx.bezierCurveTo(250,yT+Tu,250,yW,330,yW);
      ctx.lineTo(330,yW+Tw);
      ctx.bezierCurveTo(250,yW+Tw,250,yT+T,170,yT+T);
      ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.moveTo(330,yW-5);ctx.lineTo(348,yW+Tw/2);ctx.lineTo(330,yW+Tw+5);ctx.closePath();ctx.fill();
      /* moving dashes in the bands */
      ctx.lineDashOffset=-st.t*50;
      line2(20,yT+T/2,170,yT+T/2,'rgba(255,255,255,.75)',3,[8,12]);
      line2(170,yT+Math.max(2,Tu)/2,380,yT+Math.max(2,Tu)/2,'rgba(255,255,255,.75)',3,[8,12]);
      ctx.lineDashOffset=0;
      /* labels */
      txt(Math.round(st.useful)+' J',404,yT+Math.max(2,Tu)/2+8,22,'#2e7d32');
      txt('useful',404,yT+Math.max(2,Tu)/2+30,18,'#2e7d32');
      txt(Math.round(st.e-st.useful)+' J',354,yW+Tw/2+6,22,'#b3261e');
      txt('wasted',354,yW+Tw/2+28,18,'#b3261e');
      txt(Math.round(st.useful)+' ÷ '+st.e+' × 100% = '+eff+'%',260,330,22,INK,'center');
    });
  },
  reveal:'The ribbon that goes where we want is {{useful-energy}}: light from a bulb, or spin from a fan. The ribbon that leaks away is {{wasted-energy}}. It is usually warmth. It spreads into the air and is very hard to get back.\n\nThis kind of picture is a {{sankey-diagram}}. A fatter ribbon means more energy.\n\nHow good is a gadget? Divide the useful energy by the total energy. Written as a percentage, that is its {{efficiency}}. The old bulb was only 10% efficient!',
  story:{title:'Mr Gurgle’s Warm Lamp',text:'Every evening, Mr Gurgle the grumpy pigeon sat on top of Khala Zara’s old desk lamp. He puffed up his feathers, closed his eyes and looked extremely pleased with himself.\n\n“He likes the warm bulb,” said Sami.\n\n“That is not what the bulb is for,” said Khala Zara. She drew a picture on the wall with chalk. A fat ribbon of energy went into the lamp. Then the ribbon split in two. One thin ribbon went to “light”. One enormous ribbon went to “warmth”.\n\n“This is a {{sankey-diagram}},” she said. “The wider the ribbon, the more energy. Only a tenth of the energy becomes light. The rest is {{wasted-energy}}, escaping as heat. So the bulb’s {{efficiency}} is 10%.”\n\n“Useless,” said Noor.\n\n“Not for Mr Gurgle,” said Sami. “For him, the warmth is the {{useful-energy}}.”\n\nKhala Zara sighed. “Useful depends on the job. For reading, light is useful. For a pigeon, warmth.”\n\nNext day she fitted a new LED bulb. It was four times more efficient, and barely warm. Mr Gurgle sat on it, shivered, and gave her a look that could curdle lassi.\n\nBy evening, Biscuit the cat had been persuaded to share her basket. Mr Gurgle pretended not to enjoy it.'},
  inside:{title:'Efficiency sums and Sankey rules',text:'<b>Efficiency (%) = (useful energy output ÷ total energy input) × 100%</b>\n\nExample: a motor takes in 500 J and gives out 350 J of useful movement. Efficiency = 350 ÷ 500 × 100% = 70%.\n\nYou can use power in the same way: efficiency = (useful power output ÷ total power input) × 100%.\n\nIn a Sankey diagram, the arrow widths are drawn to scale. The input arrow is as wide as the useful arrow plus the wasted arrows. That is conservation of energy: total energy in = useful energy out + wasted energy out. A flow diagram with several stages works the same way. Add up the arrows at every stage.\n\nCan efficiency be more than 100%? Never. That would mean making energy from nothing, which is impossible. Most machines are well below 100%, because some energy always spreads out as heat.'},
  challenge:{text:'Choose a gadget and an energy input so that exactly <b>200 J</b> comes out as useful energy.',hint:'Useful energy = energy in × efficiency. Which gadget turns 500 J into 200 J?',
    check:function(api){var s=api.state;return Math.abs(s.useful-200)<0.5;}},
  checks:[
    {q:'A lamp takes in 200 J. It gives out 50 J of light. What is its efficiency?',opts:['4%','25%','50%'],a:1,why:'50 ÷ 200 × 100% = 25%.'},
    {q:'In a Sankey diagram, the input arrow is 100 J wide. The useful arrow is 30 J wide. How wide is the wasted arrow?',opts:['70 J','30 J','130 J'],a:0,why:'Energy in = useful + wasted, so wasted = 100 − 30 = 70 J.'},
    {q:'Someone says their machine is 120% efficient. Is that possible?',opts:['Yes, if it is a very good machine','Yes, but only for motors','No, it would make energy from nothing'],a:2,why:'Efficiency can never be above 100%. Energy cannot be created.'}
  ],
  home:'Ask a grown-up to help. Hold the back of your hand a little way from a lamp bulb or phone charger that has been on a while. Do not touch it. Feel the warmth? That is wasted energy, so why might a cool-running bulb be better?',
  dinner:'When is the warmth from a gadget useful, and when is it wasted? Think about a toaster, a computer and a fridge.'});

PL.disc({id:'power-station',room:'1.7',icon:'🏭',title:'Power Station Puzzle',minutes:12,
  words:['fuel','fossil-fuel','boiler','turbine','nuclear-fuel'],
  cover:['1.7.3'],
  spark:'Welcome to a power station! Pick a fuel and turn up the burn rate. Watch the energy travel along the chain until the lights come on in the homes. What happens to the tank? What comes out of the chimney?',
  sim:function(api){
    var st=api.state;
    var F=[
      {n:'Coal',ic:'🪨',e:.35,u:.5,c:1,w:0,rg:0,k:'chemical'},
      {n:'Gas',ic:'🔥',e:.45,u:.5,c:.5,w:0,rg:0,k:'chemical'},
      {n:'Biofuel',ic:'🌾',e:.30,u:.5,c:.1,w:0,rg:3,k:'chemical'},
      {n:'Nuclear',ic:'⚛️',e:.33,u:.025,c:0,w:.15,rg:0,k:'nuclear'}
    ];
    st.f=0;st.r=5;st.tank=100;st.co2=0;st.waste=0;st.ang=0;st.good=0;st.t=0;st.pout=0;
    function sel(i){st.f=i;st.tank=100;st.co2=0;st.waste=0;st.good=0;}
    F.forEach(function(f,i){api.button(f.ic+' '+f.n,function(){sel(i);});});
    api.slider('🔥 Burn rate',1,10,5,1,function(v){st.r=v;},function(v){return v===10?'10 (full blast)':String(v);});
    api.button('🛢️ Refill tank',function(){st.tank=100;st.good=0;});
    api.slowBtn();
    api.onTick(function(dt){
      var fu=F[st.f];
      st.t+=dt;
      var on=st.tank>0;
      var cons=on?st.r*fu.u*dt:0;
      st.tank=clamp(st.tank-cons+fu.rg*dt,0,100);
      on=st.tank>0;
      if(on){st.co2+=st.r*fu.c*dt*.25;st.waste+=st.r*fu.w*dt*.8;}
      st.co2=clamp(st.co2,0,100);st.waste=clamp(st.waste,0,100);
      st.ang+=(on?st.r:0)*dt*.9;
      st.pout=on?st.r*100*fu.e:0;
      if(on&&st.r>=5&&st.tank>=50)st.good+=dt;
    });
    function house(cx,cy,lit){
      ctx.fillStyle='#e8d6b3';ctx.fillRect(cx-11,cy-12,22,16);
      ctx.fillStyle='#b9770e';ctx.beginPath();ctx.moveTo(cx-14,cy-12);ctx.lineTo(cx,cy-24);ctx.lineTo(cx+14,cy-12);ctx.closePath();ctx.fill();
      ctx.fillStyle=lit?'#ffd23f':'#5b6670';ctx.fillRect(cx-4,cy-8,8,8);
      if(lit){ctx.fillStyle='rgba(255,210,63,.25)';ctx.beginPath();ctx.arc(cx,cy-4,17,0,7);ctx.fill();}
    }
    api.onDraw(function(){
      var fu=F[st.f],on=st.tank>0,r=st.r,i;
      skyBg();
      txt(fu.n+' power station',12,34,22,INK);
      txt('⚡ '+Math.round(st.pout)+' MW',508,34,22,'#b9770e','right');
      var xs=[8,112,216,320,424];
      for(i=0;i<5;i++)panel(xs[i],66,88,104,'rgba(255,253,246,.95)');
      for(i=0;i<4;i++)arrow(xs[i]+89,118,xs[i]+103,118,on?'#ffb64d':'#9aa7b4',4);
      /* fuel */
      txt(fu.ic,52,128,42,INK,'center');
      /* boiler */
      ctx.fillStyle='#e8a24a';rr2(124,92,64,66,10);ctx.fill();
      ctx.fillStyle='#4aa3df';ctx.fillRect(130,118,52,34);
      if(on){
        for(i=0;i<4;i++){
          var py=((st.t*(24+r*5)+i*13)%46),al=1-py/46;
          ctx.fillStyle='rgba(255,255,255,'+al.toFixed(2)+')';ctx.beginPath();ctx.arc(142+i*11,92-py,4+py/9,0,7);ctx.fill();
        }
      }
      /* turbine */
      circ(260,118,36,'#dfe9f2','#46647f',3);
      ctx.save();ctx.translate(260,118);ctx.rotate(st.ang);
      for(i=0;i<3;i++){ctx.rotate(Math.PI*2/3);line2(0,0,0,-30,'#46647f',7);}
      ctx.restore();circ(260,118,6,'#17395c');
      /* generator */
      circ(364,118,36,'#ffe9b0','#b9770e',3);
      ctx.save();ctx.translate(364,118);ctx.rotate(st.ang);
      ctx.strokeStyle='#b9770e';ctx.lineWidth=4;rr2(-22,-9,44,18,6);ctx.stroke();ctx.restore();
      if(on)txt('⚡',364,130,26,INK,'center');
      /* homes */
      for(i=0;i<5;i++){house(i<3?440+i*28:454+(i-3)*28,i<3?116:156,st.pout>=(i+1)*60);}
      var nm=['fuel','boiler','turbine','generator','homes'],ty=[fu.k,'thermal','moving','electric','lights'];
      for(i=0;i<5;i++){txt(nm[i],xs[i]+44,192,18,INK,'center');txt(ty[i],xs[i]+44,214,18,'#b9770e','center');}
      /* bars */
      txt('fuel left',12,252,18,INK);hbar(12,258,150,16,st.tank/100,'#5fa84f');
      txt('extra CO2',180,252,18,INK);hbar(180,258,150,16,st.co2/100,'#6b7280');
      txt('waste',352,252,18,INK);hbar(352,258,150,16,st.waste/100,'#a06ac4');
      var pin=on?r*100:0;
      txt('🔥 in '+Math.round(pin)+' MW  ➜  ⚡ out '+Math.round(st.pout)+' MW',12,304,22,INK);
      txt('wasted as heat: '+Math.round(pin-st.pout)+' MW',12,330,20,'#b3261e');
      if(!on)api.caption('The fuel ran out, so the lights went out. Press Refill tank.');
      else api.caption(fu.n+': '+Math.round(pin)+' MW of fuel energy in, '+Math.round(st.pout)+' MW of electricity out. The rest warms the air and river.');
    });
  },
  reveal:'Every power station here follows the same chain. A {{fuel}} stores energy. It heats water in a {{boiler}}. The hot steam pushes a {{turbine}} round. The turbine spins a {{generator}}, and the generator makes electricity.\n\nCoal, oil and gas are {{fossil-fuel|fossil fuels}}. They come from living things that died millions of years ago. {{nuclear-fuel}} gets its energy from deep inside atoms. It makes no smoke, but it needs very careful care.\n\nNotice the numbers. Less than half of the fuel’s energy becomes electricity. The rest warms the air and the river.',
  story:{title:'Load-Shedding and the Kettle Power Station',text:'Click. The ceiling fan sighed and stopped. The bulbs went dark. Load-shedding again.\n\n“My book!” wailed Noor. “I was at the best part!”\n\n“Do not worry,” said Khala Zara, switching on a torch. “We shall make our own electricity. Sami, fetch the kettle. Noor, fetch the pinwheel and the bicycle dynamo.”\n\nShe reminded them that boiling water is never for children without a grown-up. Luckily, she was a grown-up. A very odd one.\n\n“The gas ring is our {{fuel}},” she said. “The kettle is our {{boiler}}.” The water boiled. Steam shot from the spout and hit the pinwheel, which was our {{turbine}}. The pinwheel spun and turned the dynamo, which was a tiny {{generator}}. A small bulb flickered on.\n\nNoor read her book by its glow.\n\n“Wait,” said Sami. “Most of the gas’s energy went into the kitchen air and Mr Gurgle’s ears. Only a little made light.”\n\n“Exactly!” said Khala Zara proudly. “Real power stations do the same. Coal, gas or {{nuclear-fuel}}. A giant boiler, a huge turbine, an enormous generator. And they waste more than half of the energy as heat.”\n\n“And fossil fuels?” asked Noor.\n\n“Coal, oil and gas. Made from plants and animals that died long, long ago.”\n\nBiscuit the cat curled up beside the warm kettle. She was the only one making good use of the wasted heat.'},
  inside:{title:'Inside a power station',text:'Follow the chain: <b>fuel → boiler → steam → turbine → generator → electricity</b>.\n\nThe energy changes store at every step. First it is chemical (or nuclear) energy. Then it is thermal energy in the steam, kinetic energy in the turbine, and finally electrical energy. Nuclear power works the same way, but the heat comes from a reactor instead of a flame.\n\nA coal station turns about 35% of the fuel’s energy into electricity. With 1000 MW of fuel energy, 350 MW is electricity and 650 MW is wasted as heat. (MW means megawatts. 1 MW = 1 million watts.)\n\nFossil fuels are <b>non-renewable</b>. Burning them makes carbon dioxide, which adds to climate change. Gas makes about half as much carbon dioxide as coal for the same electricity. Nuclear fuel makes no carbon dioxide, but its radioactive waste must be stored safely for a very long time.'},
  challenge:{text:'Keep the town running for <b>30 seconds</b> with the burn rate at <b>5 or more</b>, and the fuel tank <b>above half</b>. Which fuels can do it?',hint:'Coal and gas run down fast. Which fuel is regrown, and which one needs only a tiny amount?',
    check:function(api){return api.state.good>=30;}},
  checks:[
    {q:'What spins the generator in a coal power station?',opts:['The turbine','The chimney','The boiler'],a:0,why:'Steam pushes the turbine, and the turbine turns the generator.'},
    {q:'Which of these is a fossil fuel?',opts:['Wind','Sunlight','Natural gas'],a:2,why:'Natural gas formed from living things that died millions of years ago.'},
    {q:'A power station takes in 1000 MW from fuel and makes 350 MW of electricity. What happens to the other 650 MW?',opts:['It is destroyed','It is wasted as heat to the surroundings','It is stored in the turbine'],a:1,why:'Energy is never destroyed. It spreads out as heat.'}
  ],
  home:'Blow on a paper pinwheel. Then blow harder. What changes? Your breath’s energy turns the pinwheel, just as steam turns a turbine.',
  dinner:'In our home, which things get their energy from a power station, and which from a fuel burned at home?'});

PL.disc({id:'energy-for-ever',room:'1.7',icon:'🌍',title:'Energy for Ever',minutes:12,
  words:['renewable','non-renewable','biofuel','hydroelectric','wind-energy','geothermal'],
  cover:['1.7.3'],
  spark:'You are in charge of the lights for a village for one whole day. Use the sliders to build power sources. Press <b>Play day</b>. Can you keep the lights on all day with no blackouts? Watch the Sun, the wind and the night!',
  sim:function(api){
    var st=api.state;
    var SUN=[0,0,0,0,0,.05,.2,.45,.7,.9,1,1,.5,.35,.9,.8,.55,.3,.1,0,0,0,0,0];
    var WIND=[.8,.9,.9,.8,.6,.5,.4,.3,.2,.15,.1,.1,.2,.3,.4,.5,.6,.7,.8,.9,1,.9,.9,.8];
    var DEM=[20,18,16,16,18,24,35,45,40,34,32,32,34,32,32,34,40,50,60,58,48,38,30,24];
    var COL=['#a0724a','#3aa6a6','#8fc3ea','#ffb64d','#6b7280'];
    st.ns=2;st.nw=2;st.nd=0;st.ng=0;st.nc=2;st.hr=0;st.run=false;st.black=0;st.co=0;st.last=0;st.done=false;
    function sup(h){return [st.ng*7,st.nd*8,st.nw*10*WIND[h],st.ns*12*SUN[h],st.nc*15];}
    function tot(a){return a.reduce(function(x,y){return x+y;},0);}
    function reset(){st.run=false;st.hr=0;st.black=0;st.co=0;st.last=0;st.done=false;}
    api.slider('☀️ Sun panels',0,5,2,1,function(v){st.ns=v;reset();},function(v){return String(v);});
    api.slider('💨 Wind turbines',0,5,2,1,function(v){st.nw=v;reset();},function(v){return String(v);});
    api.slider('💧 Dam on the river',0,3,0,1,function(v){st.nd=v;reset();},function(v){return String(v);});
    api.slider('🌋 Hot-rock steam',0,3,0,1,function(v){st.ng=v;reset();},function(v){return String(v);});
    api.slider('⛏️ Coal stations',0,4,2,1,function(v){st.nc=v;reset();},function(v){return String(v);});
    api.button('▶ Play day',function(){reset();st.run=true;},'go');
    api.button('↺ Start again',reset);
    api.onReset(reset);
    function proc(h){
      if(tot(sup(h))<DEM[h]-1e-9)st.black++;
      st.co+=st.nc;
    }
    api.onTick(function(dt){
      if(!st.run)return;
      st.hr+=dt*2.4;
      var cur=Math.min(24,st.hr);
      while(st.last<Math.floor(cur)&&st.last<24){proc(st.last);st.last++;}
      if(st.hr>=24){
        while(st.last<24){proc(st.last);st.last++;}
        st.hr=24;st.run=false;st.done=true;
        api.caption(st.black===0?'No blackouts all day! Coal smoke: '+st.co+'.':'The lights went out in '+st.black+' hours. Look at the red parts of the chart.');
      }
    });
    api.onDraw(function(){
      var x0=56,y0=60,w=444,h=164,ymax=80,sc=h/ymax,bw=w/24,hr,i;
      skyBg();
      panel(8,38,504,220,'rgba(255,253,246,.95)');
      txt('power for the village',12,28,20,INK);
      line2(404,28,424,28,INK,4);txt('demand',430,34,18,INK);
      /* bars */
      for(hr=0;hr<24;hr++){
        var s=sup(hr),acc=0,bx=x0+hr*bw+1;
        for(i=0;i<5;i++){
          var v=Math.min(s[i],ymax-acc);
          if(v>0){ctx.fillStyle=COL[i];ctx.fillRect(bx,y0+h-(acc+v)*sc,bw-2,v*sc);}
          acc+=s[i];
        }
        if(acc<DEM[hr]){ctx.fillStyle='rgba(226,87,76,.5)';ctx.fillRect(bx,y0+h-DEM[hr]*sc,bw-2,(DEM[hr]-Math.min(acc,ymax))*sc);}
        line2(bx-1,y0+h-DEM[hr]*sc,bx+bw-1,y0+h-DEM[hr]*sc,INK,4);
      }
      line2(x0,y0+h,x0+w,y0+h,INK,2);line2(x0,y0,x0,y0+h,INK,2);
      [[0,'12am'],[6,'6am'],[12,'noon'],[18,'6pm'],[24,'12am']].forEach(function(t){
        line2(x0+t[0]*bw,y0+h,x0+t[0]*bw,y0+h+6,INK,2);
        txt(t[1],clamp(x0+t[0]*bw,x0,x0+w-8),y0+h+26,18,'#46647f','center');
      });
      var cur=Math.min(24,st.hr),mx=x0+cur*bw;
      line2(mx,y0-6,mx,y0+h,'#17395c',2,[4,4]);
      txt(cur>=6&&cur<18?'☀️':'🌙',mx,y0-8,22,INK,'center');
      var n=st.ns+st.nw+st.nd+st.ng+st.nc;
      txt('☀️'+st.ns+'  💨'+st.nw+'  💧'+st.nd+'  🌋'+st.ng+'  ⛏️'+st.nc+'    built: '+n,12,290,22,INK);
      txt('blackout hours: '+st.black,12,324,22,st.black?'#b3261e':'#2e7d32');
      txt('coal smoke: '+st.co,340,324,22,'#46647f');
      if(!st.run&&!st.done)api.caption('Build your mix, then press Play day. Red parts of the chart mean the lights go out.');
    });
  },
  reveal:'Some energy sources never run out. Sunshine, wind, falling water and heat from deep in the Earth are {{renewable}}. Nature keeps supplying them. Coal and gas are {{non-renewable}}. We use them far faster than they form.\n\nYou met some new sources. {{wind-energy}} turns turbines. {{hydroelectric}} power uses water from a dam, waves or tides. {{geothermal}} heat comes from hot rocks below the ground. A {{biofuel}} such as wood or biogas comes from plants or animal waste.\n\nNone is perfect. The Sun sets, the wind drops, and rivers can run dry. That is why we need a mix!',
  story:{title:'Mayor Noor and the Dark Night',text:'Noor had been made Mayor of Matka Town, a village of clay pots on Khala Zara’s roof. She took the job very seriously. She wore a paper crown.\n\n“My first law,” she announced, “is that we use only sunshine for our lights. Sunshine is {{renewable}}. It never runs out!”\n\nIt was a brilliant day. The little bulbs glowed.\n\nThen the Sun went down. Matka Town went dark. A distant “mew” came from Biscuit, who had fallen into a pot.\n\n“Mayor,” said Sami politely, “the Sun is renewable. But it is not there at night.”\n\n“Then we need {{wind-energy}}!” cried Noor, setting up a paper windmill. They waited. They waited. The air was as still as a sleeping buffalo.\n\nKhala Zara appeared with a bucket. She poured water over a little wheel in the roof drain. It spun, and a bulb lit up. “{{hydroelectric}} power,” she said. “Steady, as long as there is water.”\n\n“So we need a mix,” said Sami.\n\nNoor sighed and took off her crown. “Sun by day. Wind when it blows. Water for steady power. And maybe a little {{non-renewable}} gas for emergencies?”\n\n“Perhaps,” said Khala Zara. “But first, rescue the mayor’s cat.”'},
  inside:{title:'Good points and bad points',text:'Every source has good and bad points. Judge each one by: does it run out? Is it there when you need it? Does it keep working (reliability)? How much power can it make (scale)? What does it do to the environment?\n\n<b>Wind:</b> renewable, with no fuel to buy. But it works only when the wind blows. Turbines change the view and can harm birds.\n\n<b>Hydroelectric (dams, waves, tides):</b> renewable. A dam gives steady power, but it floods land. Waves and tides work only on the coast, and waves change with the weather.\n\n<b>Geothermal:</b> renewable and steady, day and night. But it needs hot rocks near the surface.\n\n<b>Biofuels:</b> renewable if plants are regrown. Burning makes carbon dioxide, and farmland used for fuel is not used for food.\n\n<b>Fossil fuels:</b> reliable and large scale. But they are non-renewable and add carbon dioxide to the air.\n\nWhich is best? None alone. A mix is the safest.'},
  challenge:{text:'Get through a whole day with <b>no blackouts</b>, <b>no coal</b>, and <b>no more than 10</b> power sources built in total.',hint:'You need steady power for the night. Which sources do not depend on the Sun or the wind? Wind helps most in the evening.',
    check:function(api){var s=api.state;return !!s.done&&s.black===0&&s.nc===0&&(s.ns+s.nw+s.nd+s.ng+s.nc)<=10;}},
  checks:[
    {q:'Which of these is a renewable energy source?',opts:['Coal','Wind','Natural gas'],a:1,why:'Wind is replaced by nature all the time. Coal and gas will run out.'},
    {q:'Why can a wind farm not power a town all by itself?',opts:['Wind makes smoke','Wind will run out soon','The wind is not always blowing'],a:2,why:'Wind is renewable, but it is not always available.'},
    {q:'What is geothermal energy?',opts:['Heat from hot rocks deep in the Earth','Energy from the Moon','Energy from the Sun'],a:0,why:'Geo means Earth and thermal means heat.'}
  ],
  home:'Make a paper pinwheel (ask a grown-up to help with the scissors). Hold it in front of a fan, with your fingers well away from the blades, then in a still room. Where would a wind farm like to be built: a calm valley or a windy hilltop?',
  dinner:'If our city had to pick one renewable source first, which would suit us best: sunshine, wind, a river or something else? Why?'});

PL.disc({id:'sunshine-power',room:'1.7',icon:'☀️',title:'Sunshine Power',minutes:12,
  words:['solar-energy','solar-cell','solar-panel','nuclear-energy'],
  cover:['1.7.3'],
  spark:'Move the Sun across the sky and tilt the panel. How much light can you catch? Then press <b>Zoom into the Sun</b> to peek inside it. What is happening in there?',
  sim:function(api){
    var st=api.state,D=Math.PI/180;
    st.e=60;st.a=0;st.mode=0;st.cloud=false;st.zoom=false;st.T=20;st.rate=5;st.ph=0;st.fus=0;st.catchF=0;st.pw=0;st.t=0;
    api.slider('☀️ Sun height in the sky',10,90,60,5,function(v){st.e=v;},function(v){return v+'° up';});
    api.slider('📐 Tilt of the panel',0,90,0,5,function(v){st.a=v;},function(v){return v+'°';});
    api.slider('🔍 Heat inside the Sun',1,10,5,1,function(v){st.rate=v;},function(v){return v+' of 10';});
    api.button('🔋 Makes electricity',function(){st.mode=0;});
    api.button('🚿 Makes hot water',function(){st.mode=1;});
    api.button('☁️ Cloud',function(){st.cloud=!st.cloud;});
    api.button('🔍 Zoom into the Sun',function(){st.zoom=!st.zoom;});
    api.slowBtn();
    api.onTick(function(dt){
      st.t+=dt;
      st.catchF=Math.max(0,Math.sin((st.a+st.e)*D));
      var eff=st.catchF*(st.cloud?.3:1);
      st.pw=100*eff;
      st.T+=(20+50*eff-st.T)*(1-Math.exp(-dt/3));
      st.ph+=dt*st.rate*.12;
      if(st.ph>=1){st.ph-=Math.floor(st.ph);st.fus++;}
    });
    function drawZoom(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#ffe08a');g.addColorStop(1,'#ff9a3c');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      txt('🔍 Inside the Sun',12,34,24,'#7a2e00');
      txt('helium made: '+st.fus,508,34,22,'#7a2e00','right');
      var cx=260,cy=170,ph=st.ph,i;
      if(ph<.55){
        var a=ph/.55,offs=[[-1,-1],[1,-1],[-1,1],[1,1]];
        for(i=0;i<4;i++){
          var px=cx+offs[i][0]*(150*(1-a)+22*a),py=cy+offs[i][1]*(90*(1-a)+18*a);
          circ(px,py,20,'#fff3c4','#7a2e00',3);txt('H',px,py+7,20,'#7a2e00','center');
        }
      }else{
        var b=(ph-.55)/.45;
        for(i=0;i<10;i++){
          var an=i*Math.PI/5+.3,r1=44,r2=44+110*b;
          ctx.globalAlpha=Math.max(0,1-b);
          line2(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1,cx+Math.cos(an)*r2,cy+Math.sin(an)*r2,'#fff',5);
        }
        ctx.globalAlpha=1;
        circ(cx,cy,34+8*Math.sin(b*Math.PI),'#fff7d6','#7a2e00',4);
        txt('He',cx,cy+8,24,'#7a2e00','center');
        ctx.globalAlpha=Math.max(0,1-b);txt('energy!',cx,cy+90,26,'#7a2e00','center');ctx.globalAlpha=1;
      }
      txt('H = hydrogen   He = helium',260,326,20,'#7a2e00','center');
      api.caption('Four hydrogen centres join to make one helium. Energy comes out! Made so far: '+st.fus);
    }
    api.onDraw(function(){
      if(st.zoom){drawZoom();return;}
      skyBg();grassGround(292);
      var cx=170,cy=236,L=56,al=st.a*D,e=st.e*D,i;
      var sx=cx+165*Math.cos(e),sy=cy-165*Math.sin(e);
      /* the Sun */
      ctx.fillStyle='rgba(255,210,63,.3)';ctx.beginPath();ctx.arc(sx,sy,34,0,7);ctx.fill();
      circ(sx,sy,22,'#ffd23f','#f2a900',3);
      for(i=0;i<8;i++){var ra=i*Math.PI/4;line2(sx+Math.cos(ra)*28,sy+Math.sin(ra)*28,sx+Math.cos(ra)*38,sy+Math.sin(ra)*38,'#f2a900',3);}
      /* house and stand */
      ctx.fillStyle='#e8d6b3';ctx.fillRect(110,264,120,28);
      line2(cx,cy,cx,266,'#6b5b4a',5);
      /* rays */
      var dx=Math.cos(e),dy=-Math.sin(e),ex=Math.cos(al),ey=Math.sin(al),t;
      ctx.globalAlpha=st.cloud?.45:1;
      [-.6,0,.6].forEach(function(t){
        var px=cx+t*L*ex,py=cy+t*L*ey;
        arrow(px+dx*95,py+dy*95,px+dx*10,py+dy*10,'#f2a900',3);
      });
      ctx.globalAlpha=1;
      if(st.cloud){cloud(cx+dx*70-26,cy+dy*70,1.5);}
      /* panel */
      var lx=cx-L*ex,ly=cy-L*ey,rx=cx+L*ex,ry=cy+L*ey;
      if(st.mode===0){line2(lx,ly,rx,ry,'#2f5da8',12);line2(lx,ly,rx,ry,'rgba(255,255,255,.35)',2,[6,8]);}
      else{line2(lx,ly,rx,ry,'#3b3b3b',12);line2(lx,ly,rx,ry,'#6ec1ff',3);}
      /* right display */
      panel(388,40,124,226,'rgba(255,253,246,.95)');
      if(st.mode===0){
        var eff=st.catchF*(st.cloud?.3:1);
        ctx.fillStyle='rgba(255,210,63,'+(0.1+0.7*eff).toFixed(2)+')';ctx.beginPath();ctx.arc(450,112,42,0,7);ctx.fill();
        txt('💡',450,128,46,INK,'center');
        txt(Math.round(st.pw)+' W',450,206,28,INK,'center');
        txt('power',450,236,18,'#46647f','center');
      }else{
        txt('🚿',450,76,32,INK,'center');
        ctx.fillStyle='rgba(23,57,92,.12)';rr2(440,92,20,120,10);ctx.fill();
        var fr=clamp((st.T-20)/60,0,1);
        ctx.fillStyle='#e2574c';rr2(440,92+120*(1-fr),20,Math.max(8,120*fr),10);ctx.fill();
        txt(Math.round(st.T)+' °C',450,244,24,INK,'center');
      }
      txt('light caught: '+Math.round(st.catchF*100)+'%',12,326,22,INK);
      api.caption(st.cloud?'Clouds block some sunlight, so less energy arrives.':'Face the panel straight at the Sun to catch the most light.');
    });
  },
  reveal:'Light and warmth from the Sun is {{solar-energy}}. A {{solar-cell}} turns sunlight straight into electricity. A {{solar-panel}} on a roof uses sunlight to heat water instead. Both catch the most when they face the Sun.\n\nBut where does the Sun get its own energy? Deep inside, tiny atom centres squash together and join. This is {{nuclear-fusion}}. It lets out {{nuclear-energy}}, the energy kept in the centres of atoms. The Sun does this on a gigantic scale, every second.',
  story:{title:'The Sunny-Splasher',text:'Khala Zara’s rooftop shower was her proudest invention. It was a black box on the roof with pipes running through it. She called it the Sunny-Splasher.\n\n“No fire. No gas. Nothing to switch on,” she said. “Just {{solar-energy}}. The black box soaks up sunshine and heats the water in its pipes. It is a {{solar-panel}}.”\n\n“Is that the same as the panels on the school roof?” asked Noor.\n\n“No! The school has {{solar-cell|solar cells}}. They make electricity. Mine makes hot water. Different jobs.”\n\nSami stared at the sky. “Where does the Sun get its energy? Is it burning?”\n\n“Good question, little engineer. If the Sun were burning coal, it would have gone out long ago. The Sun does something far more powerful. Deep inside, the tiny centres of atoms are squashed together so hard that they join. That is {{nuclear-fusion}}, and it lets out {{nuclear-energy}}.”\n\n“So the Sun is a giant fusion machine,” said Sami happily.\n\n“Yes! And its light takes about eight minutes to reach us.”\n\nJust then, the Sunny-Splasher gave a groan and a gurgle. Mr Gurgle, perched on the pipe, was sprayed with warm water. He had never been so clean, or so annoyed.'},
  inside:{title:'Where all our energy comes from',text:'Radiation from the Sun is the main source of energy for almost all our energy resources. Its light makes plants grow, so it gives us food, biofuels and, millions of years ago, the plants that became fossil fuels. Its heat drives the winds (wind energy), and it evaporates water that falls as rain and fills dams (hydroelectric).\n\nThree sources do <b>not</b> come from the Sun. <b>Geothermal</b> is heat from inside the Earth. <b>Nuclear</b> is energy in uranium. <b>Tidal</b> energy comes from tides, which come mainly from the Moon’s pull.\n\nA solar cell transfers light energy to electrical energy. A solar panel uses infrared and other electromagnetic waves from the Sun to heat water. Solar power is renewable, with no fuel to buy. But it works only in daylight, and clouds cut it down.\n\nIn the Sun, nuclear <b>fusion</b> joins hydrogen nuclei into helium and releases energy. It needs a temperature of millions of degrees. Scientists are researching how to use fusion to make electricity on a large scale. The hard part is holding something that hot.'},
  challenge:{text:'Put the Sun at <b>30°</b> and tilt the panel to catch at least <b>98%</b> of its light.',hint:'The best tilt makes the Sun’s height plus the tilt add up to 90°. What tilt goes with 30°?',
    check:function(api){var s=api.state;return Math.abs(s.e-30)<=1&&s.catchF>=.98;}},
  checks:[
    {q:'Which one makes hot water for a bath?',opts:['A solar cell','A solar panel','A battery'],a:1,why:'A solar panel uses sunshine to heat water. A solar cell makes electricity.'},
    {q:'What gives the Sun its energy?',opts:['Burning coal','Lightning','Nuclear fusion'],a:2,why:'Tiny nuclei join together deep inside the Sun and release energy.'},
    {q:'Which energy source does NOT come from the Sun’s radiation?',opts:['Geothermal','Wind','Biofuel'],a:0,why:'Geothermal heat comes from inside the Earth. Wind and plants both depend on the Sun.'}
  ],
  home:'On a sunny day, put one dark cup and one white cup of cool water in the Sun for an hour. Which one is warmer? A solar panel is black for a reason.',
  dinner:'The Sun’s energy reaches our plants, our wind and our rivers. Can you trace the energy in your lunch back to the Sun?'});

/* ---------------- discoveries: room 1.8 ---------------- */
PL.disc({id:'press-hard',room:'1.8',icon:'🦶',title:'Press Hard, Press Soft',minutes:10,
  words:['pressure','pascal','contact-area'],
  cover:['1.8.1','1.8.2'],
  spark:'A heavy weight stands on soft clay. Slide to change how hard it pushes down, and how big the flat part touching the clay is. Make a deep dent. Then make almost no dent. What do you notice?',
  sim:function(api){
    var st=api.state,SY=236,CX=150;
    st.F=500;st.A=.05;st.dep=0;st.p=10000;
    api.slider('💪 Force pushing down',100,1000,500,50,function(v){st.F=v;},function(v){return v+' N';});
    api.slider('📐 Touching area',.01,.5,.05,.01,function(v){st.A=v;},function(v){return v.toFixed(2)+' m²';});
    api.onTick(function(dt){
      st.p=st.F/Math.max(.001,st.A);
      var target=18*Math.log(1+st.p/1000)/Math.LN10;
      st.dep+=(target-st.dep)*Math.min(1,dt*5);
    });
    api.onDraw(function(){
      skyBg();cloud(380,36,.8);
      var wp=clamp(Math.sqrt(st.A)*190,10,134),d=st.dep,i;
      ctx.fillStyle='#c58f5c';ctx.fillRect(0,SY,520,104);
      ctx.fillStyle='#b27d4c';
      for(i=0;i<6;i++)ctx.fillRect(20+i*85,SY+30+(i%3)*22,40,6);
      /* little mounds of clay pushed up beside the foot */
      ctx.fillStyle='#c58f5c';
      ctx.beginPath();ctx.arc(CX-wp/2-5,SY+1,Math.max(1,d*.22),Math.PI,0);ctx.fill();
      ctx.beginPath();ctx.arc(CX+wp/2+5,SY+1,Math.max(1,d*.22),Math.PI,0);ctx.fill();
      /* foot and weight */
      var fy=SY+d;
      ctx.fillStyle='#e2574c';rr2(CX-wp/2,fy-16,wp,16,4);ctx.fill();
      ctx.fillStyle='#6b7a8f';rr2(CX-48,fy-16-46,96,46,8);ctx.fill();
      txt(st.F+' N',CX,fy-16-16,20,'#fff','center');
      arrow(CX,56,CX,fy-16-52,'#e2574c',5);
      txt('push',CX+14,96,18,'#9a2a20');
      /* numbers */
      panel(300,30,212,236,'rgba(255,253,246,.95)');
      txt('force F',312,64,18,'#46647f');txt(st.F+' N',502,64,22,INK,'right');
      txt('area A',312,96,18,'#46647f');txt(st.A.toFixed(2)+' m²',502,96,22,INK,'right');
      line2(312,112,502,112,'#cfe0ee',2);
      txt('pressure = F ÷ A',312,142,18,'#46647f');
      txt(fmtN(st.p)+' Pa',502,184,30,'#e2574c','right');
      hbar(312,204,190,16,d/36,'#c58f5c');
      txt('how deep the dent is',312,246,18,'#46647f');
      api.caption('Force '+st.F+' N on '+st.A.toFixed(2)+' m² gives '+fmtN(st.p)+' pascals. '+(st.p<5000?'A gentle squeeze.':st.p>50000?'A very strong squeeze!':'A medium squeeze.'));
    });
  },
  reveal:'A big push on a small patch makes a deep dent. The same push on a big patch hardly leaves a mark.\n\nThe flat patch that touches is the {{contact-area}}. How hard the push is squeezed onto each bit of surface is the {{pressure}}. Pressure = force ÷ area.\n\nWe count pressure in {{pascal|pascals}} (Pa). One pascal is one {{newton}} on one square metre. So a big force, or a tiny area, means a high pressure!',
  story:{title:'The Camel Who Never Sank',text:'Khala Zara’s new rooftop sandpit was meant for experiments. Sami thought it was meant for toy elephants.\n\nHe set his heavy iron elephant on the damp clay. The four little feet sank in at once. “He is stuck!” cried Sami.\n\n“Of course,” said Khala Zara. “A big weight on four tiny feet. The {{contact-area}} is small, so the {{pressure}} is huge.”\n\nNoor put a wooden camel on the clay. She had loaded it with pebbles until it was just as heavy. But its feet were wide and flat, like dinner plates. It hardly left a mark.\n\n“Same force,” said Noor, “bigger area, so smaller pressure. That is why camels walk on soft sand. Clever camels.”\n\n“So pressure is force divided by area,” said Khala Zara, “and we measure it in {{pascal|pascals}}.”\n\nMr Gurgle landed on the clay to inspect. His thin toes dug tiny holes. Biscuit followed, sat down in the middle, and left a lovely round print of her bottom.\n\n“Wide area,” said Noor. “Low pressure.”\n\nBiscuit looked offended. “Mew,” she said, which means, in cat, “I am NOT wide.”'},
  inside:{title:'The pressure sum',text:'<b>p = F ÷ A</b>. Here p is pressure in pascals (Pa), F is the force in newtons (N) and A is the area in square metres (m²). So 1 Pa = 1 N/m². Remember: 1 m² = 10 000 cm².\n\nExample: a child weighs 400 N and stands on two feet that touch 0.04 m² in total. p = 400 ÷ 0.04 = 10 000 Pa. Now stand on tiptoe, with an area of 0.01 m². p = 400 ÷ 0.01 = 40 000 Pa. Four times the pressure!\n\nTo make a <b>high</b> pressure: use a big force or a tiny area. That is why knives and needles are sharp. To make a <b>low</b> pressure: spread the force over a big area. That is why tractors have wide tyres and skis are long and flat.\n\nWhat if the force doubles and the area doubles too? The pressure stays the same.'},
  challenge:{text:'Push down with <b>at least 500 N</b>, but keep the pressure <b>below 5000 Pa</b>. Make a very shallow dent!',hint:'Pressure = force ÷ area. With 500 N, what area gives less than 5000 Pa? Try a wide patch.',
    check:function(api){var s=api.state;return s.F>=500&&s.F/s.A<5000;}},
  checks:[
    {q:'A force of 600 N pushes on an area of 2 m². What is the pressure?',opts:['1200 Pa','300 Pa','598 Pa'],a:1,why:'p = F ÷ A = 600 ÷ 2 = 300 Pa.'},
    {q:'Why does a sharp knife cut better than a blunt one?',opts:['A tiny edge area makes a bigger pressure','The edge is heavier','Sharp knives have more force'],a:0,why:'A smaller area means a bigger pressure for the same force.'},
    {q:'Which makes the SMALLEST pressure on the ground?',opts:['A person standing on one foot','A person standing on both feet','A person lying flat on a mat'],a:2,why:'Lying down spreads the weight over the biggest area.'}
  ],
  home:'Gently press a pencil between your palms: blunt end in one hand, sharp end in the other. The force is the same in both. Which end feels sharper, and why?',
  dinner:'Camels and tractors have wide feet or tyres. Why would a heavy truck on a muddy road get stuck if it had thin tyres?'});

PL.disc({id:'deep-dive',room:'1.8',icon:'🤿',title:'Deep Dive',minutes:10,
  words:['depth','liquid-pressure'],
  cover:['1.8.3'],
  spark:'Your diver is under the water. Drag the diver down, or use the slider. Watch the arrows around the diver. Then change the liquid: oil, water or syrup. What makes the arrows grow?',
  sim:function(api){
    var st=api.state,SY=64,PXD=19,CX=170,inp;
    st.depth=3;st.rho=1000;st.p=30000;st.drag=false;
    var L=[{n:'Oil',ic:'🛢️',r:800,c:'#e8c23a'},{n:'Water',ic:'💧',r:1000,c:'#4aa3df'},{n:'Syrup',ic:'🍯',r:1400,c:'#c8741a'}];
    inp=api.slider('🤿 Diver depth',0,10,3,.5,function(v){st.depth=v;},function(v){return v.toFixed(1)+' m';});
    L.forEach(function(l){api.button(l.ic+' '+l.n,function(){st.rho=l.r;});});
    function set(y){
      var d=clamp(Math.round((y-SY)/PXD*2)/2,0,10);st.depth=d;
      if(inp&&inp.dispatchEvent){try{inp.value=d;inp.dispatchEvent(new Event('input'));}catch(e){}}
    }
    api.onPointer({
      down:function(x,y){if(x<335){st.drag=true;set(y);}},
      move:function(x,y){if(st.drag)set(y);},
      up:function(){st.drag=false;}
    });
    api.onTick(function(){st.p=st.rho*10*st.depth;});
    api.onDraw(function(){
      var cur=L[0],i,k;
      for(i=0;i<3;i++)if(L[i].r===st.rho)cur=L[i];
      skyBg();
      txt('depth: '+st.depth.toFixed(1)+' m   pressure: '+Math.round(st.p/1000)+' kPa',12,34,20,INK);
      /* liquid */
      var g=ctx.createLinearGradient(0,SY,0,262);g.addColorStop(0,cur.c);g.addColorStop(1,shade2(cur.c,-50));
      ctx.globalAlpha=.85;ctx.fillStyle=g;ctx.fillRect(10,SY,320,198);ctx.globalAlpha=1;
      ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.beginPath();
      for(k=10;k<=330;k+=6){var wy=SY+Math.sin(k*.08+st.drag*0)*2;if(k===10)ctx.moveTo(k,wy);else ctx.lineTo(k,wy);}
      ctx.stroke();
      ctx.fillStyle='#e8d19a';ctx.fillRect(10,262,320,78);
      for(i=0;i<=10;i+=2){line2(12,SY+i*PXD,26,SY+i*PXD,'#fff',2);txt(String(i),32,SY+i*PXD+6,18,'#fff');}
      /* diver and arrows */
      var dy=SY+st.depth*PXD,len=st.p/1000*.38;
      if(len>2){
        arrow(CX-28-len,dy,CX-28,dy,'#fff',5);arrow(CX+28+len,dy,CX+28,dy,'#fff',5);
        arrow(CX,dy-28-len,CX,dy-28,'#fff',5);arrow(CX,dy+28+len,CX,dy+28,'#fff',5);
      }
      circ(CX,dy,24,'rgba(255,255,255,.28)','#fff',2);
      txt('🤿',CX,dy+12,34,INK,'center');
      /* graph */
      panel(340,40,172,262,'rgba(255,253,246,.95)');
      txt(cur.ic+' '+cur.n,426,66,20,INK,'center');
      var M=axes(374,82,122,176,'depth (m)','kPa',10,150);
      L.forEach(function(l){
        var on=l.r===st.rho;
        line2(M.x(0),M.y(0),M.x(10),M.y(l.r/10),on?l.c:'rgba(70,100,127,.35)',on?5:2,on?[]:[5,5]);
      });
      circ(M.x(st.depth),M.y(st.p/1000),7,cur.c,'#fff',3);
      api.caption('At '+st.depth.toFixed(1)+' m deep in '+cur.n.toLowerCase()+', the extra pressure is '+Math.round(st.p/1000)+' kPa. Longer arrows mean more pressure.');
    });
  },
  reveal:'The deeper the diver went, the longer the arrows grew. The liquid pressed harder from every side. That push is {{liquid-pressure}}.\n\nHow far below the surface the diver is, is the {{depth}}. More depth means more liquid above, so more weight pressing down. So there is more pressure.\n\nThe liquid mattered too. Syrup is {{density|denser}} than oil, so it gave bigger arrows at the same depth. A denser liquid weighs more, so the pressure is greater.',
  story:{title:'The Leaky Bottle Mystery',text:'Khala Zara held up a tall plastic bottle. She had made three little holes in it, one near the top, one in the middle and one near the bottom, all the same size. Tape covered each hole.\n\n“Fill it with water,” she told Sami. “Then peel off the tape. Stand back!”\n\nSami filled the bottle. Noor peeled off the tape. Three jets of water appeared. The top one dribbled. The middle one squirted. The bottom one shot right across the roof and hit Mr Gurgle, who had been sunbathing.\n\n“GURRR!” said Mr Gurgle, shaking himself like a wet mop.\n\n“Why did the bottom jet push the hardest?” asked Sami.\n\n“The {{depth}},” said Khala Zara. “At the bottom, there is a lot of water above the hole, pressing down. More weight above means more {{liquid-pressure}}. At the top, there is hardly any water above, so hardly any pressure.”\n\n“So a diver at the bottom of a pool feels more pressure on her ears?” asked Noor.\n\n“Yes. And if the bottle held thick syrup, the pressure at the same depth would be even bigger, because syrup is {{density|denser}} than water.”\n\n“Can we try syrup?” asked Sami.\n\n“No,” said Khala Zara, looking at Mr Gurgle. “We have done enough damage for one day.”'},
  inside:{title:'Why deeper means more pressure',text:'Imagine a tall column of liquid above the diver. Every metre of liquid adds weight. The deeper you go, the taller the column, the heavier it is, so the greater the pressure.\n\nLiquid pressure pushes in <b>every</b> direction: up, down and sideways. At one depth, the push is the same size in every direction. That is why your four arrows were the same length.\n\nThe pressure also depends on the liquid. A denser liquid has more mass in every cubic metre, so the column weighs more. At the same depth, the pressure in syrup is more than in water, and the pressure in water is more than in oil.\n\nOn your graph, the line is straight: twice as deep means twice the extra pressure. What if you go down 10 m in water? You gain about 100 000 Pa, as much as all the air above us pressing down!'},
  challenge:{text:'Find the depth in <b>water</b> where the extra pressure is exactly <b>50 kPa</b>.',hint:'Each metre of water adds 10 kPa. How many metres give 50 kPa?',
    check:function(api){var s=api.state;return s.rho===1000&&Math.abs(s.p-50000)<1;}},
  checks:[
    {q:'A diver goes from 2 m deep to 6 m deep in a pool. What happens to the water pressure on the diver?',opts:['It gets smaller','It stays the same','It gets bigger'],a:2,why:'More depth means more water above, so more pressure.'},
    {q:'The same diver goes to the same depth in oil, water and syrup. Where is the pressure biggest?',opts:['Oil','Syrup','Water'],a:1,why:'Syrup is the densest, so it weighs the most.'},
    {q:'At one depth in a liquid, which way does the pressure push?',opts:['In every direction','Only downwards','Only upwards'],a:0,why:'Liquid pressure pushes in all directions at a given depth.'}
  ],
  home:'Ask a grown-up to poke three holes in a plastic bottle (top, middle, bottom) and cover them with tape. Fill it with water outside, peel off the tape and watch. Which jet is strongest?',
  dinner:'Why do dams and big water tanks have thicker walls near the bottom? Can you think of a place in our city where you could see this?'});

PL.disc({id:'dam-builder',room:'1.8',icon:'🏞️',title:'Dam Builder',minutes:12,
  words:['atmospheric-pressure','dam'],
  cover:['1.8.3','1.8.4'],
  spark:'A lake is waiting behind a wall. Slide each layer of the wall thinner or thicker. Then press <b>Fill the lake</b>. Will your wall hold? Which layer needs to be the thickest? Look at the numbers on the arrows.',
  sim:function(api){
    var st=api.state,GY=300,X0=262,LH=62.5;
    st.t=[3,3,3,3];st.rho=1000;st.lvl=0;st.go=false;st.crack=-1;st.full=false;st.tt=0;
    var NAMES=['bottom','lower-middle','upper-middle','top'];
    function rst(){st.lvl=0;st.go=false;st.crack=-1;st.full=false;}
    ['🧱 Bottom layer','🧱 Lower middle layer','🧱 Upper middle layer','🧱 Top layer'].forEach(function(lb,j){
      api.slider(lb,1,10,3,1,function(v){st.t[j]=v;rst();},function(v){return v+' blocks';});
    });
    [['🛢️ Oil lake',800],['💧 Water lake',1000],['🍯 Syrup lake',1400]].forEach(function(l){api.button(l[0],function(){st.rho=l[1];rst();});});
    api.button('🌊 Fill the lake',function(){rst();st.go=true;},'go');
    api.button('↺ Empty it',rst);
    api.slowBtn();
    api.onReset(rst);
    function pAt(j,lv){return st.rho*10*Math.max(0,lv-2.5*j)/1000;}
    api.onTick(function(dt){
      st.tt+=dt;
      if(!st.go)return;
      st.lvl=Math.min(10,st.lvl+dt*1.25);
      for(var j=0;j<4;j++){
        if(pAt(j,st.lvl)>15*st.t[j]+1e-9){st.crack=j;st.go=false;break;}
      }
      if(st.go&&st.lvl>=10){st.go=false;st.full=true;}
    });
    api.onDraw(function(){
      skyBg();grassGround(GY);
      var j,wc={'800':'#e8c23a','1000':'#4aa3df','1400':'#c8741a'}[st.rho]||'#4aa3df';
      /* lake */
      ctx.globalAlpha=.85;ctx.fillStyle=wc;ctx.fillRect(10,GY-st.lvl*25,X0-10,st.lvl*25);ctx.globalAlpha=1;
      ctx.strokeStyle='rgba(23,57,92,.3)';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.strokeRect(10,GY-250,X0-10,250);ctx.setLineDash([]);
      /* wall */
      for(j=0;j<4;j++){
        var yt=GY-LH*(j+1),wpx=st.t[j]*11;
        ctx.fillStyle=['#8a6a4a','#9a785a','#aa8868','#bb9878'][j];ctx.fillRect(X0,yt+1,wpx,LH-2);
        ctx.strokeStyle=st.crack===j?'#e2574c':'#6b5b4a';ctx.lineWidth=st.crack===j?4:2;ctx.strokeRect(X0,yt+1,wpx,LH-2);
        txt('holds '+15*st.t[j]+' kPa',X0+wpx+8,yt+LH/2+6,18,INK);
      }
      /* pressure arrows */
      for(j=0;j<4;j++){
        var p=pAt(j,st.lvl),ya=GY-LH*j-9;
        if(p>0.5){
          var len=p*1.0;
          arrow(X0-2-len,ya,X0-2,ya,'#e2574c',4);
          txt(Math.round(p)+' kPa',X0-len-8,ya+6,18,INK,'right');
        }
      }
      /* leak */
      if(st.crack>=0){
        var yl=GY-LH*st.crack-LH/2;
        for(var q=0;q<5;q++){var fx=((st.tt*80+q*22)%110);dot(X0+st.t[st.crack]*11+fx,yl+fx*fx/160,5,wc);}
      }
      txt('lake depth: '+st.lvl.toFixed(1)+' m',12,28,20,INK);
      txt('blocks used: '+(st.t[0]+st.t[1]+st.t[2]+st.t[3]),290,28,20,INK);
      if(st.crack>=0)api.caption('Crack at the '+NAMES[st.crack]+' layer! It was too thin for that pressure. Each block holds 15 kPa.');
      else if(st.full)api.caption('The dam holds! The water was 10 m deep, so the bottom feels '+fmtN(st.rho*10*10)+' Pa.');
      else if(st.lvl>0)api.caption('Depth '+st.lvl.toFixed(1)+' m. Extra pressure at the bottom: '+st.rho+' × 10 × '+st.lvl.toFixed(1)+' = '+fmtN(st.rho*10*st.lvl)+' Pa.');
      else api.caption('Set the thickness of each layer, then fill the lake. Each block holds 15 kPa.');
    });
  },
  reveal:'The bottom of the lake pushed hardest, so the bottom of the wall had to be thickest. A thick wall holding back water is a {{dam}}.\n\nThe numbers on the arrows came from one sum: <b>Δp = ρ × g × Δh</b>. Here ρ is the {{density}} of the liquid, g is 10 N/kg, and Δh is the change in {{depth}}.\n\nFor water 10 m deep: 1000 × 10 × 10 = 100 000 {{pascal|pascals}}. That is about the same as the air pressing on us all the time: {{atmospheric-pressure}}. Air has weight too!',
  story:{title:'The Monsoon Mud Dam',text:'The monsoon had arrived with a bang. Rain drummed on Khala Zara’s roof and ran in rivers across the tiles.\n\n“Let us build a {{dam}}!” cried Sami, scooping up mud. “We will make a lake for our paper boats.”\n\nThey built a wall of mud across the roof drain. Sami made it the same thickness from top to bottom, because that seemed fair.\n\nThe water rose. The paper boats sailed. Then, with a gloop and a gurgle, the bottom of the wall burst. The little lake rushed out and washed over Mr Gurgle’s feet. “GURR!” he said, which means, in pigeon, “I am a very important bird.”\n\n“Why did the bottom go first?” asked Sami.\n\n“{{depth}},” said Khala Zara, dripping under an umbrella. “The deeper the water, the more {{liquid-pressure}}. Pressure is the density of the water times g times the depth. At the bottom the depth is greatest, so the push is greatest.”\n\n“So a dam must be thick at the bottom,” said Noor, “and thinner at the top.”\n\n“Real dams are. Picture a lake 100 metres deep behind a dam. At the bottom, the extra pressure from the water is ten times the {{atmospheric-pressure}} of the air around us.”\n\nSami looked at his mud wall. “Maybe we need more mud.”\n\n“You need more mud,” agreed Khala Zara, “and a much bigger umbrella.”'},
  inside:{title:'Δp = ρ g Δh',text:'The extra pressure beneath the surface of a liquid is <b>Δp = ρ × g × Δh</b>.\n\nρ (say "rho") is the density in kg/m³. g is the gravitational field strength, 10 N/kg. Δh is the change in depth in metres. The answer is in pascals.\n\nWhy does it work? Picture a column of liquid with a base of 1 m² and a height of h. Its volume is h m³, its mass is ρ × h kg, and its weight is ρ × h × g newtons. That weight presses on 1 m², so the pressure is ρ g h. The old sum p = F ÷ A was hiding inside!\n\nExample: sea water has a density of about 1030 kg/m³. At 20 m deep: Δp = 1030 × 10 × 20 = 206 000 Pa.\n\nThis sum counts only the pressure from the liquid. The air above also presses on the surface with atmospheric pressure, about 100 000 Pa.'},
  challenge:{text:'Make the <b>water</b> lake hold, using <b>20 blocks or fewer</b> in total. Fill the lake to check!',hint:'Each block holds 15 kPa. Layer thickness must be at least the pressure on arrows ÷ 15. Round up!',
    check:function(api){var s=api.state;return !!s.full&&s.crack<0&&s.rho===1000&&(s.t[0]+s.t[1]+s.t[2]+s.t[3])<=20;}},
  checks:[
    {q:'Water has a density of 1000 kg/m³. It is 5 m deep. What is the extra pressure at the bottom? (g = 10 N/kg)',opts:['5000 Pa','50 000 Pa','500 000 Pa'],a:1,why:'Δp = ρ g Δh = 1000 × 10 × 5 = 50 000 Pa.'},
    {q:'Why is a dam thicker at the bottom?',opts:['It looks nicer','The water is hotter at the bottom','The water pressure is greatest at the bottom'],a:2,why:'Pressure grows with depth, so the bottom needs the strongest wall.'},
    {q:'Which liquid gives the biggest extra pressure at 3 m deep?',opts:['Syrup (1400 kg/m³)','Water (1000 kg/m³)','Oil (800 kg/m³)'],a:0,why:'Pressure depends on density, and syrup is the densest.'}
  ],
  home:'Measure the depth of water in a bucket in metres (30 cm is 0.3 m). Do the sum with ρ = 1000 and g = 10: Δp = 1000 × 10 × depth. A bucket 0.3 m deep gives 3000 Pa at the bottom!',
  dinner:'Dams hold back millions of tonnes of water. Why must the people who build them think very carefully about the pressure at the bottom?'});
})();
