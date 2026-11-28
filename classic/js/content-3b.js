/* Physics Lab v2 - World 3, rooms 3.2 (Light Show) and 3.3 (The Invisible Rainbow)
   Wrapped in a function so nothing leaks into the page. */
(function(){
/* =============== WORDS: room 3.2 Light Show =============== */
PL.word({id:'light',w:'light',say:'LITE',room:'3.2',
  mean:'The thing that lets us see. It comes from the Sun, flames and lamps, and it travels very fast.',
  ex:'Light from the lamp filled the dark room.',
  ur:'روشنی',
  formal:'Light is an electromagnetic wave that our eyes can detect. In a vacuum it travels at 3.0 × 10⁸ m/s.'});
PL.word({id:'ray',w:'ray',say:'RAY',room:'3.2',
  mean:'A thin straight line that shows which way light is travelling. We draw it with an arrow.',
  ex:'A ray of light came through the keyhole.',
  ur:'شعاع',
  formal:'A ray is a straight line with an arrow showing the direction in which light travels. Ray diagrams are drawn with a ruler.'});
PL.word({id:'reflection',w:'reflection',say:'ree-FLEK-shun',room:'3.2',
  mean:'When light bounces off a surface and goes a new way, like a ball bouncing off a wall.',
  ex:'I saw my reflection in the shiny spoon.',
  mix:['refraction'],mixNote:'Reflection is light bouncing back. Refraction is light bending as it goes into a new material.',
  mixQ:[{s:'The torch beam hit the mirror and bounced away. That is ___ .',a:'reflection',b:'refraction',ans:'a',why:'Light that bounces off a surface is reflection.'}],
  ur:'انعکاس',
  formal:'Reflection: a wave bounces off a surface. Law of reflection: angle of incidence = angle of reflection (i = r), both measured from the normal.'});
PL.word({id:'normal',w:'normal',say:'NOR-mul',room:'3.2',
  mean:'An imaginary line standing straight up from a surface, at a right angle. We measure light angles from it.',
  ex:'We draw a dotted normal line where the light hits the mirror.',
  mixNote:'In science, "normal" here means "at a right angle", not "ordinary".',
  ur:'عمود',
  formal:'The normal is a line at 90° to a surface, drawn at the point where the ray meets the surface. Angles of incidence, reflection and refraction are all measured from the normal, not from the surface.'});
PL.word({id:'angle-of-incidence',w:'angle of incidence',say:'ANG-gul uv IN-sih-dunts',room:'3.2',
  mean:'The angle between the ray coming IN and the normal line.',
  ex:'The angle of incidence was 30 degrees.',
  mix:['angle-of-reflection'],mixNote:'Incidence is the ray going in. Reflection is the ray bouncing out.',
  root:'"Incident" comes from Latin "incidere", which means "to fall upon". The ray falls upon the mirror.',
  ur:'زاویۂ وقوع',
  formal:'Angle of incidence, i: the angle between the incident (incoming) ray and the normal.'});
PL.word({id:'angle-of-reflection',w:'angle of reflection',say:'ANG-gul uv ree-FLEK-shun',room:'3.2',
  mean:'The angle between the bounced ray, going OUT, and the normal line.',
  ex:'The angle of reflection was exactly the same as the angle of incidence.',
  mix:['angle-of-incidence'],
  mixQ:[{s:'A ray hits the mirror at 40° to the normal. The bounced ray leaves at the same angle. That angle is called the ___ .',a:'angle-of-reflection',b:'angle-of-incidence',ans:'a',why:'The ray leaving the mirror makes the angle of reflection.'}],
  ur:'زاویۂ انعکاس',
  formal:'Angle of reflection, r: the angle between the reflected ray and the normal. The law of reflection says r = i.'});
PL.word({id:'mirror',w:'mirror',say:'MIR-ur',room:'3.2',
  mean:'A very smooth, shiny surface that bounces light so well that you can see a picture of yourself in it.',
  ex:'Mama checks her dupatta in the mirror.',
  ur:'آئینہ',
  formal:'A mirror is a smooth, polished surface that reflects light in a regular way, so parallel rays stay parallel after reflection.'});
PL.word({id:'plane-mirror',w:'plane mirror',say:'PLAYN MIR-ur',room:'3.2',
  mean:'An ordinary flat mirror, like the one in the bathroom. "Plane" means flat.',
  ex:'A plane mirror is flat, so it shows you at the right size.',
  root:'"Plane" means flat. It comes from the Latin "planus", the same word that gave us "plain".',
  formal:'A plane mirror is a flat mirror. Its image is the same size as the object, the same distance behind the mirror as the object is in front, and virtual.'});
PL.word({id:'image',w:'image',say:'IM-ij',room:'3.2',
  mean:'A picture of an object made by light, such as the picture you see in a mirror or a lens.',
  ex:'I could see an image of my face in the spoon.',
  mix:['virtual-image','real-image'],
  ur:'عکس',
  formal:'An optical image is formed where rays from a point on an object meet (a {{real-image}}) or where they seem to come from (a {{virtual-image}}). Image descriptions use: enlarged/same size/diminished, upright/inverted, real/virtual.'});
PL.word({id:'virtual-image',w:'virtual image',say:'VUR-choo-ul IM-ij',room:'3.2',
  mean:'A picture you can see but cannot catch on paper. It is not really there, like the face behind a mirror.',
  ex:'The virtual image of my face seems to stand behind the mirror.',
  mix:['real-image'],mixNote:'You can catch a real image on a screen. You cannot catch a virtual image.',
  mixQ:[{s:'The picture of you in a bathroom mirror cannot be caught on a paper screen. It is a ___ .',a:'virtual-image',b:'real-image',ans:'a',why:'Light does not really meet behind the mirror, so the image is virtual.'}],
  ur:'خیالی عکس',
  formal:'Virtual image: formed when diverging rays are extrapolated (traced) backwards to a point. The light does not actually pass through the image, so it cannot be projected on a screen.'});
PL.word({id:'real-image',w:'real image',say:'REE-ul IM-ij',room:'3.2',
  mean:'A picture made where light rays truly meet. You can catch it on a screen or paper.',
  ex:'The lens made a real image of the window on the paper.',
  mix:['virtual-image'],
  mixQ:[{s:'A lens made a bright, upside-down picture of the window on a sheet of paper. That picture is a ___ .',a:'real-image',b:'virtual-image',ans:'a',why:'We caught it on paper, so the light really meets there. It is a real image.'}],
  ur:'حقیقی عکس',
  formal:'Real image: formed where rays actually meet, so it can be projected on a screen. A converging lens forms a real, inverted image of an object that is further away than one focal length.'});
PL.word({id:'refraction',w:'refraction',say:'ree-FRAK-shun',room:'3.2',
  mean:'When light bends as it goes from one clear material into another, like from air into water.',
  ex:'Refraction makes a straw look bent in a glass of water.',
  mix:['reflection'],mixNote:'Refraction is bending as light goes into a new material. Reflection is bouncing back.',
  mixQ:[{s:'A pencil in a glass of water looks bent at the surface. This is caused by ___ .',a:'refraction',b:'reflection',ans:'a',why:'The light bends as it leaves the water into the air. That is refraction.'}],
  root:'From Latin "refringere", which means "to break open". The ray seems to break its straight path.',
  ur:'انعطاف',
  formal:'Refraction: the change in direction of a wave when it crosses a boundary between two media (for example air and glass) at an angle, because its speed changes.'});
PL.word({id:'angle-of-refraction',w:'angle of refraction',say:'ANG-gul uv ree-FRAK-shun',room:'3.2',
  mean:'The angle between the bent ray inside the new material and the normal line.',
  ex:'In the glass, the angle of refraction was smaller than the angle of incidence.',
  ur:'زاویۂ انعطاف',
  formal:'Angle of refraction, r: the angle between the refracted ray and the normal. Going from air into glass or water, r is smaller than i.'});
PL.word({id:'sine',w:'sine',say:'SINE',room:'3.2',
  mean:'A special number from 0 to 1 that goes with each angle. Your calculator finds it when you press "sin".',
  ex:'The sine of 30 degrees is exactly one half.',
  formal:'sin is the sine function, found with a calculator. sin 0° = 0, sin 30° = 0.5, sin 90° = 1. It is used in n = sin i ÷ sin r.'});
PL.word({id:'refractive-index',w:'refractive index',say:'ruh-FRAK-tiv IN-deks',room:'3.2',
  mean:'A number that tells how strongly a material bends light. A bigger number means a bigger bend.',
  ex:'Glass has a refractive index of about 1.5.',
  ur:'انعطافی اشاریہ',
  formal:'Refractive index n = sin i ÷ sin r (i in air, r in the material). Also n = speed of light in air ÷ speed of light in the material, so n is the ratio of the speeds in the two regions. It has no unit.'});
PL.word({id:'total-internal-reflection',w:'total internal reflection',say:'TOH-tul in-TUR-nul ree-FLEK-shun',room:'3.2',
  mean:'When light inside glass or water meets the edge at a big enough angle, all of it bounces back in.',
  ex:'Total internal reflection traps light inside a glass rod.',
  ur:'مکمل اندرونی انعکاس',
  formal:'Total internal reflection: all the light is reflected back inside a denser material (such as glass) when the angle of incidence is greater than the critical angle. Below that angle, some light escapes and some is reflected (internal reflection).'});
PL.word({id:'critical-angle',w:'critical angle',say:'KRIT-ih-kul ANG-gul',room:'3.2',
  mean:'The special angle inside glass where light just skims along the edge. A bigger angle traps the light.',
  ex:'The critical angle of glass is about 42 degrees.',
  formal:'Critical angle, c: the angle of incidence in the denser material for which the angle of refraction is 90°. For angles of incidence greater than c there is total internal reflection. n = 1 ÷ sin c.'});
PL.word({id:'optical-fibre',w:'optical fibre',say:'OP-tih-kul FY-bur',room:'3.2',
  mean:'A hair-thin thread of glass that carries light a long way by bouncing it inside again and again.',
  ex:'An optical fibre carries phone calls under the sea as flashes of light.',
  root:'"Optical" comes from Greek "optikos", which means "to do with seeing".',
  formal:'Optical fibre: a very thin strand of glass in which light (or infrared) signals travel by total internal reflection. Used in telecommunications, cable television and high-speed broadband.'});
PL.word({id:'telecommunications',w:'telecommunications',say:'tel-ih-kuh-mew-nih-KAY-shunz',room:'3.2',
  mean:'Sending messages over long distances, such as phone calls, TV and the internet.',
  ex:'Telecommunications let me video-call my cousins in another country.',
  root:'"Tele" is Greek for "far away". Think of telephone and television.',
  formal:'Telecommunications: sending information (voice, pictures, data) over long distances using electrical, radio, microwave or light signals.'});
PL.word({id:'lens',w:'lens',say:'LENZ',room:'3.2',
  mean:'A curved piece of clear glass or plastic that bends light to make things look bigger, smaller or sharper.',
  ex:'The lens in a camera makes a sharp picture.',
  ur:'عدسہ',
  formal:'A lens is a transparent shaped piece of glass or plastic that refracts light. Thin lenses are either converging or diverging.'});
PL.word({id:'converging-lens',w:'converging lens',say:'kun-VUR-jing LENZ',room:'3.2',
  mean:'A lens that is fat in the middle. It bends parallel rays inwards so they meet at one point.',
  ex:'A converging lens can squeeze sunlight into a tiny bright spot.',
  mix:['diverging-lens'],mixNote:'Converging means coming together. Diverging means spreading apart.',
  ur:'محدب عدسہ',
  formal:'Converging (convex) lens: thicker in the middle. It refracts a parallel beam so the rays converge at the principal focus.'});
PL.word({id:'diverging-lens',w:'diverging lens',say:'dy-VUR-jing LENZ',room:'3.2',
  mean:'A lens that is thin in the middle. It spreads parallel rays outwards, as if they come from one point.',
  ex:'The diverging lens spread the torch beam into a wide, dim patch.',
  mix:['converging-lens'],
  mixQ:[{s:'A lens that is thin in the middle and spreads a parallel beam out is a ___ .',a:'diverging-lens',b:'converging-lens',ans:'a',why:'Diverging means spreading apart.'}],
  ur:'مقعر عدسہ',
  formal:'Diverging (concave) lens: thinner in the middle. It refracts a parallel beam so the rays spread out. They seem to come from a point in front of the lens, the principal focus.'});
PL.word({id:'principal-axis',w:'principal axis',say:'PRIN-sih-pul AK-sis',room:'3.2',
  mean:'The straight line through the middle of a lens, at a right angle to the lens.',
  ex:'We put the candle on the principal axis.',
  formal:'Principal axis: the line through the centre of a lens, at right angles to the lens surface.'});
PL.word({id:'focal-length',w:'focal length',say:'FOH-kul LENGTH',room:'3.2',
  mean:'How far the lens is from the spot where it brings parallel light together.',
  ex:'This lens has a focal length of 10 centimetres.',
  root:'"Focus" is the Latin word for "hearth", the fireplace. Light is gathered at the focus like a fire.',
  ur:'فاصلۂ ماسکہ',
  formal:'Focal length, f: the distance from the centre of a lens to its principal focus, measured along the principal axis.'});
PL.word({id:'principal-focus',w:'principal focus',say:'PRIN-sih-pul FOH-kus',room:'3.2',
  mean:'The point where a converging lens brings a parallel beam together. It is also called the focal point.',
  ex:'Sunlight meets at the principal focus as a tiny bright dot.',
  ur:'ماسکہ',
  formal:'Principal focus (focal point): the point on the principal axis where rays that were parallel to the axis meet after passing through a converging lens.'});
PL.word({id:'magnifying-glass',w:'magnifying glass',say:'MAG-nih-fy-ing GLAHSS',room:'3.2',
  mean:'A converging lens held close to something, which makes it look bigger.',
  ex:'I used a magnifying glass to read the tiny writing on the stamp.',
  root:'"Magnify" comes from Latin "magnus", which means "big".',
  formal:'A single converging lens used as a magnifying glass: the object is placed closer to the lens than one focal length. The image is virtual, upright and enlarged.'});
PL.word({id:'long-sight',w:'long sight',say:'LONG SITE',room:'3.2',
  mean:'When you can see faraway things clearly but nearby things look blurry, like small print.',
  ex:'Grandpa has long sight, so he holds the newspaper far away.',
  mix:['short-sight'],
  formal:'Long-sightedness: near objects look blurred because their light would focus behind the retina. It is corrected with a converging lens.'});
PL.word({id:'short-sight',w:'short sight',say:'SHORT SITE',room:'3.2',
  mean:'When nearby things are clear but faraway things look blurry, like the writing on a board.',
  ex:'My cousin has short sight, so she wears glasses to see the board.',
  mix:['long-sight'],
  mixQ:[{s:'A girl sees her book clearly but the far-away board looks blurry. She has ___ .',a:'short-sight',b:'long-sight',ans:'a',why:'Near things clear, far things blurry: that is short sight.'}],
  formal:'Short-sightedness: distant objects look blurred because their light focuses in front of the retina. It is corrected with a diverging lens.'});
PL.word({id:'dispersion',w:'dispersion',say:'dis-PUR-zhun',room:'3.2',
  mean:'When a glass prism or a raindrop splits white light into a rainbow of colours.',
  ex:'Dispersion in the raindrops made the rainbow.',
  root:'"Disperse" means "to scatter in different directions". Dispersion scatters the colours apart.',
  formal:'Dispersion: the splitting of white light into its colours by refraction in a glass prism. Each colour is refracted by a different amount: violet most, red least.'});
PL.word({id:'prism',w:'prism',say:'PRIZ-um',room:'3.2',ur:'منشور',
  mean:'A chunk of clear glass with flat sides, shaped like a triangle, that splits light into colours.',
  ex:'The prism threw a rainbow onto the wall.',
  root:'From Greek "prisma", which means "something sawn off".',
  formal:'Triangular glass prism: refracts white light at two faces (going in and coming out), spreading it into a spectrum.'});
PL.word({id:'spectrum',w:'spectrum',say:'SPEK-trum',room:'3.2',
  mean:'A band of colours in order, like a rainbow, made when white light is split.',
  ex:'The spectrum on the wall went from red to violet.',
  root:'From Latin "spectrum", which means "appearance" or "something seen".',
  ur:'طیف',
  formal:'The visible spectrum in order of increasing frequency (decreasing wavelength): red, orange, yellow, green, blue, indigo, violet. Red has the longest wavelength and lowest frequency; violet has the shortest wavelength and highest frequency.'});
PL.word({id:'monochromatic',w:'monochromatic',say:'mon-oh-kroh-MAT-ik',room:'3.2',
  mean:'Light of just one colour, with only one frequency.',
  ex:'A laser makes monochromatic light, just one pure colour.',
  root:'Greek "mono" means "one" and "chroma" means "colour".',
  formal:'Monochromatic light: visible light of a single frequency (one colour).'});

/* =============== WORDS: room 3.3 The Invisible Rainbow =============== */
PL.word({id:'electromagnetic-spectrum',w:'electromagnetic spectrum',say:'ih-lek-troh-mag-NET-ik SPEK-trum',room:'3.3',
  mean:'The big family of waves that includes radio, microwaves, light and X-rays. All of them are the same kind of wave.',
  ex:'Light is one small part of the electromagnetic spectrum.',
  ur:'برقی مقناطیسی طیف',
  formal:'Electromagnetic spectrum, in order of increasing frequency (decreasing wavelength): radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. All travel at the same speed, 3.0 × 10⁸ m/s, in a vacuum.'});
PL.word({id:'radio-wave',w:'radio wave',say:'RAY-dee-oh WAYV',room:'3.3',
  mean:'The longest waves in the family. They carry radio and TV programmes, and signals for Bluetooth.',
  ex:'Radio waves carry the cricket commentary to my radio.',
  ur:'ریڈیائی لہر',
  formal:'Radio waves: longest wavelength (more than about 10 cm) and lowest frequency. Uses: radio and television transmission, astronomy, RFID (radio frequency identification), Bluetooth. Radio waves pass through walls, but the signal gets weaker.'});
PL.word({id:'microwave',w:'microwave',say:'MY-kroh-wayv',room:'3.3',
  mean:'A short radio-like wave. It carries mobile phone calls and satellite TV, and it can heat food in an oven.',
  ex:'My mobile phone sends my voice to the tower as a microwave.',
  ur:'خرد موج',
  formal:'Microwaves: wavelength about 1 mm to 10 cm. Uses: satellite television, mobile phones, wireless internet, microwave ovens. Danger: too much exposure causes internal heating of body cells.'});
PL.word({id:'infrared',w:'infrared',say:'in-fruh-RED',room:'3.3',
  mean:'Waves you cannot see but can feel as warmth, like the heat from a fire or the Sun.',
  ex:'Infrared from the heater warmed my toes.',
  root:'Latin "infra" means "below". Infrared is "below red", just past red light.',
  ur:'زیریں سرخ',
  formal:'Infrared: wavelengths longer than red light, shorter than microwaves. Uses: electric grills, short-range communication such as TV remote controllers, intruder alarms, thermal imaging, optical fibres. Danger: skin burns.'});
PL.word({id:'visible-light',w:'visible light',say:'VIZ-ih-bul LITE',room:'3.3',
  mean:'The tiny part of the family that our eyes can see. It has all the colours of the rainbow.',
  ex:'Visible light lets us see colours.',
  ur:'مرئی روشنی',
  formal:'Visible light: wavelengths from about 400 nm (violet) to 700 nm (red), where 1 nm = 10⁻⁹ m. Uses: vision, photography, illumination.'});
PL.word({id:'ultraviolet',w:'ultraviolet',say:'ul-truh-VY-uh-let',room:'3.3',
  mean:'Waves just beyond violet that we cannot see. They cause sunburn and make some things glow.',
  ex:'Ultraviolet from the Sun can burn your skin, so wear a hat.',
  root:'Latin "ultra" means "beyond". Ultraviolet is "beyond violet".',
  ur:'بالائے بنفشی',
  formal:'Ultraviolet (UV): wavelengths shorter than violet light. Uses: security marking, detecting fake bank notes, sterilising water. Danger: damage to surface cells and eyes, leading to skin cancer and eye conditions.'});
PL.word({id:'x-ray',w:'X-ray',say:'EKS-ray',room:'3.3',
  mean:'Waves that pass through soft parts of the body but not bones. Doctors use them to see inside you.',
  ex:'The doctor took an X-ray of my arm to look at the bone.',
  ur:'ایکس رے',
  formal:'X-rays: very short wavelength, high frequency. Uses: medical scanning, security scanners. Danger: mutation or damage to cells in the body, so exposure is kept small.'});
PL.word({id:'gamma-ray',w:'gamma ray',say:'GAM-uh RAY',room:'3.3',
  mean:'The shortest, strongest waves in the family. They kill germs, but are dangerous in big amounts.',
  ex:'A gamma ray can kill the germs on hospital tools.',
  ur:'گاما شعاعیں',
  formal:'Gamma rays: shortest wavelength, highest frequency in the electromagnetic spectrum. Uses: sterilising food and medical equipment, detection of cancer and its treatment. Danger: mutation or damage to cells.'});
PL.word({id:'sterilise',w:'sterilise',say:'STEH-rih-lize',room:'3.3',
  mean:'To kill all the germs on something so that it is safe and clean.',
  ex:'Hospitals sterilise their tools before using them.',
  formal:'Sterilise: kill microorganisms. Ultraviolet is used to sterilise water; gamma rays to sterilise food and medical equipment.'});
PL.word({id:'rfid',w:'RFID',say:'ar-eff-eye-DEE',room:'3.3',
  mean:'A tiny tag that answers a radio signal, so a machine can read it. The letters mean radio frequency identification.',
  ex:'The RFID tag in the library book beeped at the door.',
  formal:'RFID (radio frequency identification): a reader sends out radio waves and a small tag replies with its stored code. Used in key cards, shop tags and library books.'});
PL.word({id:'thermal-imaging',w:'thermal imaging',say:'THUR-mul IM-uh-jing',room:'3.3',
  mean:'Using a camera that sees infrared, so warm things show up as glowing shapes, even in the dark.',
  ex:'Thermal imaging helped the rescuers find the lost kitten in the dark.',
  formal:'Thermal imaging: a camera detects infrared radiation given out by warm objects and turns it into a picture. Used by rescue teams and in security.'});
PL.word({id:'low-orbit-satellite',w:'low-orbit satellite',say:'LOH-OR-bit SAT-uh-lite',room:'3.3',
  mean:'A satellite only a few hundred kilometres up. It zooms right round the Earth in about an hour and a half.',
  ex:'A low-orbit satellite crosses the whole sky in a few minutes.',
  mix:['geostationary-satellite'],mixNote:'A low-orbit satellite moves quickly across the sky. A geostationary one seems to stand still.',
  formal:'Low-orbit satellite: orbits a few hundred kilometres above the Earth with a period of about 90 minutes. Some satellite phones use low-orbit satellites. Communication with artificial satellites is mainly by microwaves.'});
PL.word({id:'geostationary-satellite',w:'geostationary satellite',say:'jee-oh-STAY-shun-air-ee SAT-uh-lite',room:'3.3',
  mean:'A satellite that stays above the same spot on Earth, because it goes round once every 24 hours.',
  ex:'A geostationary satellite always hangs above the same place.',
  root:'Greek "geo" means "Earth". "Stationary" means "not moving". It seems not to move over the Earth.',
  formal:'Geostationary satellite: orbits above the equator at about 36 000 km with a period of 24 hours, so it stays above the same point on Earth. Used for direct broadcast satellite TV and some satellite phones. Low-orbit satellites (a few hundred kilometres up) move quickly across the sky; some satellite phones use them.'});
PL.word({id:'aerial',w:'aerial',say:'AIR-ee-ul',room:'3.3',
  mean:'A metal rod or wire that sends out or catches radio waves and microwaves.',
  ex:'The aerial on the roof catches the TV signal.',
  formal:'Aerial: a conductor that transmits or receives electromagnetic waves. Microwave systems (mobile phones, wireless internet) need only a short aerial.'});
PL.word({id:'analogue-signal',w:'analogue signal',say:'AN-uh-log SIG-nul',room:'3.3',
  mean:'A signal that goes up and down smoothly, like a wavy line that copies the sound exactly.',
  ex:'An old radio sends an analogue signal that rises and falls smoothly.',
  mix:['digital-signal'],mixNote:'Analogue changes smoothly. Digital is only ON or OFF.',
  formal:'Analogue signal: a continuously varying signal that can take any value in a range. Crackle added on the journey cannot be told apart from the signal, so it is amplified along with it.'});
PL.word({id:'digital-signal',w:'digital signal',say:'DIJ-ih-tul SIG-nul',room:'3.3',
  mean:'A signal made only of ON and OFF pulses, like ones and zeros. It can be cleaned up and sent again.',
  ex:'A digital signal is just a long line of ones and zeros.',
  mix:['analogue-signal'],
  mixQ:[{s:'A signal made only of ON and OFF pulses, like ones and zeros, is a ___ .',a:'digital-signal',b:'analogue-signal',ans:'a',why:'Only two states, on and off: that is digital.'}],
  formal:'Digital signal: has only two states (on/off, 1/0). It can be regenerated accurately, giving increased range, and it can carry data at a higher rate. Sound can be sent as an analogue or a digital signal.'});
PL.word({id:'signal-regeneration',w:'signal regeneration',say:'SIG-nul ree-jen-er-AY-shun',room:'3.3',
  mean:'Cleaning up a weak, crackly signal and making a fresh, perfect copy to send onwards.',
  ex:'Signal regeneration at each relay station makes a fresh, clean copy.',
  formal:'Signal regeneration: a digital signal is reshaped to its exact original pulses (not just made bigger), so noise is removed and the signal can travel much further.'});

/* =============== DISCOVERIES: room 3.2 =============== */
PL.disc({id:'mirror-maze',room:'3.2',icon:'🪞',title:'Mirror Maze',minutes:9,
  words:['light','ray','reflection','normal','angle-of-incidence','angle-of-reflection'],
  cover:['3.2.1','3.2.3'],
  spark:'Aim the torch at the mirror. Tilt the mirror and slide the torch up and down. Can you bounce the beam so it hits the sparkling gem? Watch the two angles on the screen. What do you notice about them?',
  sim:function(api){
    var st=api.state;st.tilt=0;st.ly=90;st.i=0;st.r=0;st.hit=false;st.front=true;
    st.rx=1;st.ry=0;st.nx=0;st.ny=-1;st.dx=1;st.dy=0;
    var PX=250,PY=250,GX=470,GY=52,LX=40;
    function calc(){
      var dx=PX-LX,dy=PY-st.ly,L=Math.hypot(dx,dy);dx/=L;dy/=L;
      var t=st.tilt*Math.PI/180,nx=Math.sin(t),ny=-Math.cos(t),dn=dx*nx+dy*ny;
      st.dx=dx;st.dy=dy;st.nx=nx;st.ny=ny;st.front=dn<0;
      if(st.front){
        st.rx=dx-2*dn*nx;st.ry=dy-2*dn*ny;
        st.i=Math.round(Math.acos(clamp(-dn,-1,1))*180/Math.PI);st.r=st.i;
        var gx=GX-PX,gy=GY-PY,along=gx*st.rx+gy*st.ry,perp=Math.abs(gx*st.ry-gy*st.rx);
        st.hit=along>0&&perp<24;
      }else{st.i=0;st.r=0;st.hit=false;}
    }
    calc();
    api.slider('🪞 Tilt the mirror',-40,40,0,1,function(v){st.tilt=v;calc();},function(v){return v+'°';});
    api.slider('🔦 Torch height',30,200,90,5,function(v){st.ly=v;calc();},function(v){return '';});
    api.onTick(function(dt){
      calc();
      if(!st.front)api.caption('The torch is shining on the back of the mirror. Tilt it back!');
      else if(st.hit)api.caption('The gem sparkles! The ray came in at '+st.i+'° and bounced out at '+st.r+'°.');
      else api.caption('The ray comes in at '+st.i+'° and bounces out at '+st.r+'°.');
    });
    function arcBetween(a,b,rad,col,lab){
      var d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(PX,PY,rad,a,a+d,d<0);ctx.stroke();
      var m=a+d/2;txt(lab,PX+(rad+18)*Math.cos(m),PY+(rad+18)*Math.sin(m)+7,20,col,'center');
    }
    api.onDraw(function(){
      skyBg();cloud(380,40,.8);
      ctx.fillStyle='#d9b88a';ctx.fillRect(0,306,520,34);ctx.fillStyle='#c4a070';ctx.fillRect(0,306,520,4);
      /* gem */
      if(st.hit){circ(GX,GY,34,'rgba(255,214,102,.5)');txt('✨',GX+14,GY-18,24,'#17395c','center');}
      txt('💎',GX,GY+11,34,'#17395c','center');
      /* torch */
      var ta=Math.atan2(st.dy,st.dx);
      ctx.save();ctx.translate(LX,st.ly);ctx.rotate(ta);
      ctx.fillStyle='#5b6670';rr2(-34,-10,38,20,6);ctx.fill();ctx.fillStyle='#ffd24d';rr2(0,-8,10,16,3);ctx.fill();ctx.restore();
      /* post and mirror */
      line2(PX,PY+6,PX,306,'#7a828c',8);
      ctx.save();ctx.translate(PX,PY);ctx.rotate(st.tilt*Math.PI/180);
      ctx.fillStyle='#8f98a3';rr2(-76,-2,152,12,4);ctx.fill();
      ctx.fillStyle='#e8f4ff';rr2(-76,-6,152,6,3);ctx.fill();
      ctx.restore();
      /* normal */
      line2(PX,PY,PX+st.nx*100,PY+st.ny*100,'#17395c',2,[6,6]);
      txt('normal',PX+st.nx*112,PY+st.ny*112+4,18,'#17395c','center');
      /* rays */
      ctx.save();ctx.globalAlpha=.25;line2(LX,st.ly,PX,PY,'#e2574c',10);ctx.restore();
      line2(LX,st.ly,PX,PY,'#e2574c',4);
      if(st.front){
        ctx.save();ctx.globalAlpha=.25;line2(PX,PY,PX+st.rx*700,PY+st.ry*700,'#e2574c',10);ctx.restore();
        line2(PX,PY,PX+st.rx*700,PY+st.ry*700,'#e2574c',4);
        var an=Math.atan2(st.ny,st.nx);
        arcBetween(an,Math.atan2(-st.dy,-st.dx),44,'#2f6fb0','i');
        arcBetween(an,Math.atan2(st.ry,st.rx),44,'#2f8a3c','r');
      }
      dot(PX,PY,4,'#17395c');
      panel(8,262,190,38,'rgba(255,253,246,.95)');
      txt(st.front?('i = '+st.i+'°   r = '+st.r+'°'):'back of mirror!',103,288,21,'#17395c','center');
    });
  },
  reveal:'You found a bouncing rule!\n\nA beam of {{light}} goes in a straight line. We draw it as a {{ray}}. When the ray hits a {{mirror}}, it bounces off. Scientists call this {{reflection}}.\n\nThe dotted line standing straight up from the mirror is the {{normal}}. The angle between the ray coming in and the normal is the {{angle-of-incidence|angle of incidence}}. The angle between the bounced ray and the normal is the {{angle-of-reflection|angle of reflection}}.\n\nThey are always equal. That is the law of reflection: <b>angle of incidence = angle of reflection</b>.',
  story:{title:'Torch Tennis on the Roof',text:'The lights went out all over the city. Load-shedding again!\n\nKhala Zara did not mind. “Perfect,” she said, lighting her torch. “Tonight we play Torch Tennis. The ball is a {{ray}} of {{light}}.”\n\nNoor stood by the water tank with the torch. Sami held a shiny steel tray at the far end of the roof, well away from the edge. The target was the washing line, where Khala Zara’s spotty socks were hanging.\n\n“Aim at the tray,” said Khala Zara. “The ray will bounce off it like a cricket ball off the pitch.”\n\nNoor’s ray hit the tray. The {{reflection}} swung off to the left and missed the socks completely.\n\n“Stand a pencil upright on the tray,” said Khala Zara. “That is the {{normal}}. The ray leaves at the same angle it arrived. Same angle in, same angle out. Always.”\n\nSami tilted the tray a little. The ray swung round, climbed the washing line and lit up the socks. “GOAL!” he shouted.\n\nThen Mr Gurgle the pigeon flew down. A bright, shiny pigeon was looking back at him from the tray. He puffed up his chest. The pigeon in the tray puffed up too.\n\n“That is not another pigeon,” Noor whispered. “That is his own picture.”\n\nMr Gurgle pecked the tray, said something very rude in pigeon, and flew off in a huff. Biscuit the cat laughed so hard that she rolled over twice.'},
  inside:{title:'Tilt the mirror, turn the ray twice as much',text:'The rule is <b>i = r</b>. Both angles are measured from the normal, not from the mirror surface.\n\nExample: a ray hits at 30° to the normal. It bounces off at 30° to the normal on the other side. The angle between the ray going in and the ray coming out is 30° + 30° = 60°.\n\nWhat if the ray travels along the normal itself? Then i = 0° and r = 0°. It bounces straight back.\n\nHere is a clever trick. Turn the mirror by 10° and keep the torch still. The bounced ray turns by <b>20°</b>, twice as much. Try it above.\n\nTo draw this on paper, first draw the mirror line and the normal at 90°. Measure i with a protractor. Then draw r with the same size on the other side of the normal. A smooth mirror keeps rays tidy. A rough wall bounces rays in all directions, so you cannot see a picture in it.'},
  challenge:{text:'Bounce the beam so that it hits the <b>gem</b>. Then press Check!',
    hint:'Tilt the mirror a little, or move the torch up or down. Watch the two angles. They always match.',
    check:function(api){var s=api.state;return !!(s.front&&s.hit);}},
  checks:[
    {q:'A ray hits a mirror with an angle of incidence of 25°. What is the angle of reflection?',opts:['50°','25°','65°'],a:1,why:'The law of reflection says the two angles are equal.'},
    {q:'Where do we measure the angles of incidence and reflection from?',opts:['The normal','The mirror surface','The torch'],a:0,why:'Both angles are measured from the normal, the dotted line at a right angle to the mirror.'},
    {q:'You turn a mirror by 10° and keep the incoming ray still. The bounced ray turns by...',opts:['5°','10°','20°'],a:2,why:'The reflected ray turns twice as much as the mirror.'}
  ],
  home:'Stand a small mirror upright and shine a torch at it in a dim room. Stand a pencil upright where the beam hits the table and use it as your normal. Tilt the mirror. Can you bounce the beam onto a target on the wall? Never shine a torch into anyone’s eyes.',
  dinner:'Why can we see our face in a mirror, but not in a rough wall, when both bounce light back?'});

PL.disc({id:'mirror-twin',room:'3.2',icon:'🕯️',title:'The Twin Behind the Glass',minutes:9,
  words:['mirror','plane-mirror','image','virtual-image'],
  cover:['3.2.2','3.2.4'],
  spark:'A candle stands in front of a flat mirror. Slide the candle nearer and further away. Where does the candle in the mirror seem to be? Could you ever touch it? Now slide your eye up and down. Does the mirror candle move?',
  sim:function(api){
    var st=api.state;st.u=4;st.ey=190;st.i=0;
    var MX=290,PY=172,EX=46,K=20,FL=282;
    api.slider('🕯️ Candle distance',2,9,4,.5,function(v){st.u=v;},function(v){return v.toFixed(1)+' cm from mirror';});
    api.slider('👁️ Eye height',120,260,190,5,function(v){st.ey=v;},function(v){return '';});
    function rayY(){var ix=MX+st.u*K;return st.ey+(PY-st.ey)*(MX-EX)/(ix-EX);}
    api.onTick(function(dt){
      var d=st.u*K,my=rayY();st.i=Math.round(Math.atan2(Math.abs(my-PY),d)*180/Math.PI);
      api.caption('The candle is '+st.u.toFixed(1)+' cm in front of the mirror. Its image seems to be '+st.u.toFixed(1)+' cm behind the mirror. The ray hits at '+st.i+'° and bounces out at '+st.i+'°.');
    });
    function candle(x,a){
      ctx.save();ctx.globalAlpha=a;
      ctx.fillStyle='#f6e7c1';rr2(x-9,PY+18,18,FL-PY-18,3);ctx.fill();
      ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.ellipse(x,PY+8,7,12,0,0,7);ctx.fill();
      ctx.restore();
    }
    function raySet(p,color){
      var ix=MX+st.u*K,sx=MX-st.u*K;
      var ys=[rayY(),104,214];
      ys.forEach(function(my,k){
        var dx=MX-ix,dy=my-PY,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
        line2(sx,PY,MX,my,color,3);
        if(k===0){line2(MX,my,EX+12,st.ey,color,3);}
        else{line2(MX,my,MX+ux*(k===1?110:110),my+uy*(k===1?110:110),color,3);}
        line2(MX,my,ix,PY,'#7a5fb0',2,[6,6]);
      });
    }
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#d9b88a';ctx.fillRect(0,FL,520,58);ctx.fillStyle='#c4a070';ctx.fillRect(0,FL,520,4);
      /* mirror */
      ctx.fillStyle='#9aa5b1';ctx.fillRect(MX,56,14,FL-56);
      ctx.fillStyle='#e8f4ff';ctx.fillRect(MX-4,56,6,FL-56);
      /* image (ghost candle) and real candle */
      var sx=MX-st.u*K,ix=MX+st.u*K;
      candle(ix,.4);candle(sx,1);
      line2(ix,PY-8,ix,PY+8,'#7a5fb0',2);
      raySet(0,'#e2574c');
      /* eye */
      circ(EX,st.ey,14,'#fff','#17395c',2);dot(EX+5,st.ey,6,'#17395c');
      /* distances */
      line2(sx,FL+22,MX,FL+22,'#17395c',2);line2(MX+14,FL+22,ix+14,FL+22,'#7a5fb0',2,[6,6]);
      txt(st.u.toFixed(1)+' cm',(sx+MX)/2,FL+50,19,'#17395c','center');
      txt(st.u.toFixed(1)+' cm',(MX+ix+14)/2+6,FL+50,19,'#5a3f94','center');
      txt('image',ix,PY-22,18,'#5a3f94','center');
      txt('mirror',MX+7,48,18,'#17395c','center');
    });
  },
  reveal:'The candle in the mirror is not really there! It is a picture made by {{light}}. Scientists call a picture like this an {{image}}.\n\nThe flat {{mirror}} in the experiment is a {{plane-mirror|plane mirror}}. Its image has three special features:\n\n1. It is the <b>same size</b> as the real candle.\n2. It is the <b>same distance behind</b> the mirror as the candle is in front.\n3. It is a {{virtual-image|virtual image}}.\n\nVirtual means you can see it, but you cannot catch it on paper. The light does not really go behind the mirror. Your eye follows the bounced rays backwards in a straight line. The dotted lines show this.',
  story:{title:'The Other Sami',text:'Sami had a big question about the wardrobe mirror in Khala Zara’s workshop.\n\n“There is another Sami in the {{mirror}},” he said. “He copies everything I do. Where does he live?”\n\n“Behind the glass, of course,” said Noor, who had read too many stories about looking-glass worlds. “Go and say hello.”\n\nSami slid round the side of the wardrobe and looked behind the mirror. He found a wall, a dead moth and a very old sweet wrapper.\n\n“Where did he go?” cried Sami.\n\nKhala Zara sipped her chai. “He was never there, my dear. You saw an {{image}}. A {{plane-mirror|plane mirror}} makes an image the same size as you, as far behind the glass as you are in front. But it is a {{virtual-image|virtual image}}. No light really goes there. You can see it, but you can never touch it.”\n\nNoor stood two metres from the mirror. Sami held out a string. “Your image,” he said slowly, “is two metres behind the wall. That is inside Aunty Rubina’s kitchen!”\n\nBiscuit leapt onto a stool and hissed at the cat in the glass. The cat in the glass hissed back. Biscuit looked behind the mirror twice, then stalked away, deeply offended.'},
  inside:{title:'Finding the image with a ruler',text:'To find a plane mirror image, measure from the object to the mirror. Then measure the same distance behind the mirror. That is where the image is.\n\nExample: a candle is 3 cm in front of the mirror. Its image is 3 cm behind. The gap between candle and image is 3 + 3 = 6 cm.\n\nEvery ray from the flame bounces with i = r. If you trace the bounced rays backwards as dotted lines, they all cross at one point. That point is the image. The light never goes there, so the image is virtual.\n\nTo draw it: mark the image, then draw a line from the image to your eye. Where it crosses the mirror is the point of reflection. Join the flame to that point, and check i = r with a protractor.\n\nWhat if you walk towards a mirror at 1 m/s? Your image walks towards the mirror at 1 m/s too. You and your image close the gap at 2 m/s.'},
  challenge:{text:'Slide the candle so that its image is exactly <b>6 cm</b> behind the mirror. Then press Check!',
    hint:'The image is as far behind the mirror as the candle is in front. So where should the candle be?',
    check:function(api){return Math.abs(api.state.u-6)<0.3;}},
  checks:[
    {q:'A candle is 5 cm in front of a plane mirror. How far behind the mirror is its image?',opts:['2.5 cm','5 cm','10 cm'],a:1,why:'The image is the same distance behind the mirror as the object is in front.'},
    {q:'Which is true of the image in a plane mirror?',opts:['It is smaller than you','You can catch it on paper','It is the same size and virtual'],a:2,why:'A plane mirror makes a virtual image, the same size as the object.'},
    {q:'You stand 2 m in front of a plane mirror. How far are you from your own image?',opts:['2 m','4 m','1 m'],a:1,why:'The image is 2 m behind the mirror, so you and it are 2 + 2 = 4 m apart.'}
  ],
  home:'Stand a clear plastic sheet (from a plastic folder) upright with a lump of clay. Put a small toy 10 cm in front of it. Look in the sheet and you will see a faint image of the toy. Hold a pencil behind the sheet. Move it until the pencil seems to touch the image. Measure the pencil’s distance from the sheet. Is it 10 cm?',
  dinner:'When you wave your right hand at a mirror, your image seems to wave its left hand. Why do you think that happens?'});

PL.disc({id:'light-bender',room:'3.2',icon:'💧',title:'The Light Bender',minutes:10,
  words:['refraction','angle-of-refraction','sine','refractive-index'],
  cover:['3.2.5','3.2.6','3.2.7','3.2.10','3.2.11'],
  spark:'Shine the torch beam from the air into water, glass and diamond. Slide the beam angle. Does the beam go straight on, or does it bend at the surface? Which material bends it the most? What happens when the beam goes straight down?',
  sim:function(api){
    var st=api.state;st.mat=1;st.n=1.5;st.i=40;st.r=0;st.si=0;st.sr=0;
    var N=[1.33,1.5,2.42],NM=['water','glass','diamond'],COL=['rgba(80,160,220,.55)','rgba(120,200,190,.62)','rgba(236,240,255,.9)'];
    var PX=260,PY=170;
    function calc(){var a=st.i*Math.PI/180;st.si=Math.sin(a);st.sr=st.si/st.n;st.r=Math.asin(clamp(st.sr,-1,1))*180/Math.PI;}
    calc();
    api.slider('🔦 Beam angle',0,80,40,1,function(v){st.i=v;calc();},function(v){return v+'°';});
    [['💧 Water',0],['🔷 Glass',1],['💎 Diamond',2]].forEach(function(b){
      api.button(b[0],function(){st.mat=b[1];st.n=N[b[1]];calc();});
    });
    api.onTick(function(dt){
      calc();
      if(st.i===0)api.caption('The beam goes straight down, so it does not bend at all.');
      else api.caption('Into '+NM[st.mat]+': the beam comes in at '+st.i+'° and bends to '+Math.round(st.r)+'°, towards the normal.');
    });
    function arc(a1,a2,col,lab){
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(PX,PY,52,a1,a2,false);ctx.stroke();
      var m=(a1+a2)/2;txt(lab,PX+72*Math.cos(m),PY+72*Math.sin(m)+7,20,col,'center');
    }
    api.onDraw(function(){
      skyBg();cloud(40,40,.8);
      ctx.fillStyle=COL[st.mat];ctx.fillRect(0,PY,520,340-PY);
      line2(0,PY,520,PY,'#17395c',2);
      txt('air',500,PY-10,20,'#17395c','right');txt(NM[st.mat],500,PY+30,20,'#17395c','right');
      var a=st.i*Math.PI/180,r=st.r*Math.PI/180;
      line2(PX,PY-120,PX,PY+140,'#17395c',2,[6,6]);txt('normal',PX+34,PY-110,18,'#17395c','center');
      var sx=PX-150*Math.sin(a),sy=PY-150*Math.cos(a);
      /* faint reflected ray */
      ctx.save();ctx.globalAlpha=.25;line2(PX,PY,PX+110*Math.sin(a),PY-110*Math.cos(a),'#e2574c',3);ctx.restore();
      ctx.save();ctx.globalAlpha=.25;line2(sx,sy,PX,PY,'#e2574c',10);line2(PX,PY,PX+140*Math.sin(r),PY+140*Math.cos(r),'#e2574c',10);ctx.restore();
      line2(sx,sy,PX,PY,'#e2574c',4);
      line2(PX,PY,PX+140*Math.sin(r),PY+140*Math.cos(r),'#e2574c',4);
      if(st.i>0){arc(-Math.PI/2-a,-Math.PI/2,'#2f6fb0','i');arc(Math.PI/2-r,Math.PI/2,'#2f8a3c','r');}
      dot(PX,PY,4,'#17395c');
      /* torch */
      ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.atan2(PY-sy,PX-sx));
      ctx.fillStyle='#5b6670';rr2(-36,-10,38,20,6);ctx.fill();ctx.fillStyle='#ffd24d';rr2(0,-8,10,16,3);ctx.fill();ctx.restore();
      /* readouts */
      panel(8,226,240,108,'rgba(255,253,246,.95)');
      txt('i = '+st.i+'°',20,254,20,'#2f6fb0');
      txt('r = '+st.r.toFixed(0)+'°',130,254,20,'#2f8a3c');
      txt('sin i ÷ sin r',20,284,19,'#17395c');
      txt(st.i>0?('= '+(st.si/st.sr).toFixed(2)):'= (no bend)',20,314,21,'#17395c');
      var vk=Math.round(300000/st.n/1000)*1000;
      panel(268,268,244,66,'rgba(255,253,246,.95)');
      txt('speed in air: 300 000 km/s',278,292,18,'#17395c');
      txt('in '+NM[st.mat]+': '+String(vk).replace(/(\d)(\d{3})$/,'$1 $2')+' km/s',278,320,18,'#17395c');
    });
  },
  reveal:'Light bends when it goes from air into water or glass. Scientists call this {{refraction}}. It happens because light moves more slowly in glass or water than in air.\n\nWe measure both angles from the normal. The angle of the ray in the air is the angle of incidence. The angle of the bent ray inside is the {{angle-of-refraction|angle of refraction}}. Going into glass, the ray bends towards the normal.\n\nEvery material has its own number for how strongly it bends light. It is called the {{refractive-index|refractive index}}, n. To find it, we use the {{sine}} of each angle: n = sin i ÷ sin r. Glass has an n of about 1.5. Diamond bends light much more!',
  story:{title:'The Case of the Broken Spoon',text:'“Disaster!” cried Noor. “Someone has snapped the spoon!”\n\nKhala Zara’s chai glass stood on the table. The silver spoon stuck out of the tea, but at the surface it looked broken in two, like a bendy straw.\n\nSami lifted the spoon out. It was perfectly straight. He dipped it back in. Snap! Broken again.\n\n“The Spoon-Snapping Chai Monster!” he gasped.\n\nNoor put on her detective frown. She drew the glass in her notebook with a dotted {{normal}}, and wrote “{{angle-of-refraction|angle of refraction}}” in big letters to look important.\n\nKhala Zara smiled. “Light travels more slowly in tea than in air. When it comes out of the glass at a slant, it bends. That is {{refraction}}. Your eyes think the light came straight, so the spoon looks broken.”\n\n“So the monster is innocent?” asked Sami, disappointed.\n\n“Completely. Water has a {{refractive-index|refractive index}} of about 1.33. Glass has about 1.5. A bigger number means a bigger bend.”\n\nJust then Biscuit swiped at the goldfish in the bowl on the windowsill. She caught only water. The fish was not where it looked! Bent light had fooled her.\n\n“Not a monster,” said Noor grandly, “but a very good mystery. Case closed.” Biscuit shook her wet paw and glared at the water.'},
  inside:{title:'Why does light bend? The sine rule',text:'Light travels fastest in empty space. In air it is almost as fast: about 300 000 km each second, which is 3 × 10⁸ m/s. In glass it slows to about 200 000 km/s.\n\nImagine a toy truck rolling from a smooth floor onto thick carpet at a slant. One wheel reaches the carpet first and slows down, so the truck turns. Light bends in the same way.\n\nRefractive index compares two speeds: <b>n = speed in air ÷ speed in the material</b>. For glass: 300 000 ÷ 200 000 = 1.5.\n\nThe same n comes from the angles: <b>n = sin i ÷ sin r</b>. Example: i = 49° gives sin i of about 0.75. For glass, sin r = 0.75 ÷ 1.5 = 0.50, so r = 30°.\n\nExperiment: shine a ray at a glass block (try rectangular, semicircular and triangular blocks). Mark the rays with a pencil, draw the normal, and measure i and r. A ray along the normal goes straight on.'},
  challenge:{text:'Press <b>Glass</b>. Then set the beam angle so that the bent ray makes <b>r = 30°</b> (within 1°). Then press Check!',
    hint:'Press Glass first. The angle in the air must be bigger than the angle in the glass. Slide slowly and watch the r number.',
    check:function(api){var s=api.state;return s.mat===1&&Math.abs(s.r-30)<=1.2;}},
  checks:[
    {q:'A ray goes from air into glass at a slant. What does it do inside the glass?',opts:['It bends away from the normal','It bends towards the normal','It does not bend'],a:1,why:'Light slows down in glass, so it bends towards the normal.'},
    {q:'Light goes 300 000 km/s in air. Glass has n = 1.5. How fast does light go in glass?',opts:['450 000 km/s','300 000 km/s','200 000 km/s'],a:2,why:'300 000 ÷ 1.5 = 200 000 km/s.'},
    {q:'A ray hits water with sin i = 0.80 and sin r = 0.60. What is n?',opts:['1.33','0.75','0.48'],a:0,why:'n = sin i ÷ sin r = 0.80 ÷ 0.60 = 1.33.'}
  ],
  home:'Put a coin in an empty bowl. Step back until the edge of the bowl just hides it. Keep still while a friend slowly pours in water. The coin appears! Also try a pencil in a clear glass of water, seen from the side.',
  dinner:'A swimming pool looks shallower than it really is. What do you think bending light has to do with it?'});

PL.disc({id:'trapped-light',room:'3.2',icon:'🧵',title:'Trapped Light',minutes:10,
  words:['total-internal-reflection','critical-angle','optical-fibre','telecommunications'],
  cover:['3.2.8','3.2.9','3.2.12','3.2.13'],
  spark:'Light is inside a glass block, trying to escape into the air. Slide the beam angle. Can you find the angle where all the light bounces back? Then press the Block / Fibre button. What happens inside the thin glass thread?',
  sim:function(api){
    var st=api.state;st.mat=1;st.n=1.5;st.c=41.8;st.i=30;st.mode=0;st.tir=false;st.r=0;st.t=0;st.tirF=false;
    var N=[1.33,1.5,2.42],NM=['water','glass','diamond'],COL=['rgba(80,160,220,.55)','rgba(120,200,190,.62)','rgba(236,240,255,.9)'];
    var PX=260,PY=170,TOP=128,BOT=212;
    function calc(){
      st.n=N[st.mat];st.c=Math.asin(1/st.n)*180/Math.PI;
      var s=st.n*Math.sin(st.i*Math.PI/180);
      st.tir=s>=1;st.r=st.tir?90:Math.asin(s)*180/Math.PI;
      var ie=Math.max(st.i,10),sf=st.n*Math.sin(ie*Math.PI/180);st.tirF=sf>=1;
    }
    calc();
    api.slider('🔦 Beam angle inside',0,85,30,1,function(v){st.i=v;calc();},function(v){return v+'°';});
    [['💧 Water',0],['🔷 Glass',1],['💎 Diamond',2]].forEach(function(b){api.button(b[0],function(){st.mat=b[1];calc();});});
    api.button('🔄 Block / Fibre',function(){st.mode=st.mode?0:1;});
    api.onTick(function(dt){
      st.t+=dt;calc();
      if(st.mode===0){
        if(st.tir)api.caption('All the light bounces back inside the '+NM[st.mat]+'. This is total internal reflection.');
        else if(st.r>=75)api.caption('The light almost skims along the edge. You are very close to the critical angle.');
        else api.caption('Some light escapes into the air at '+Math.round(st.r)+'°. A little bounces back inside.');
      }else{
        api.caption(st.tirF?'The light is trapped. It bounces from wall to wall all along the fibre.':'The light hits the wall at too small an angle. It leaks out and fades away.');
      }
    });
    function fibre(){
      var ie=Math.max(st.i,10),th=(90-ie)*Math.PI/180,tn=Math.max(Math.tan(th),.03);
      var x=24,y=(TOP+BOT)/2,dir=1,segs=[],k=0;
      for(var n=0;n<80;n++){
        var wall=dir>0?BOT:TOP,dy=Math.abs(wall-y),dx=dy/tn;
        if(x+dx>496){var dy2=(496-x)*tn;segs.push({x1:x,y1:y,x2:496,y2:y+dir*dy2,k:k,hit:false});break;}
        segs.push({x1:x,y1:y,x2:x+dx,y2:wall,k:k,hit:true,dir:dir});
        x+=dx;y=wall;dir=-dir;k++;
      }
      return segs;
    }
    function drawFibre(){
      ctx.fillStyle='rgba(120,200,190,.62)';rr2(20,TOP,480,BOT-TOP,10);ctx.fill();
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;rr2(20,TOP,480,BOT-TOP,10);ctx.stroke();
      txt('optical fibre (glass)',260,TOP-12,19,'#17395c','center');
      var segs=fibre(),total=0;
      segs.forEach(function(s){s.len=Math.hypot(s.x2-s.x1,s.y2-s.y1);total+=s.len;});
      var rr=Math.asin(clamp(st.n*Math.sin(Math.max(st.i,10)*Math.PI/180),0,1));
      segs.forEach(function(s){
        var al=st.tirF?1:Math.max(.05,Math.pow(.45,s.k));
        ctx.save();ctx.globalAlpha=al;line2(s.x1,s.y1,s.x2,s.y2,'#e2574c',4);ctx.restore();
        if(!st.tirF&&s.hit&&al>.1){
          ctx.save();ctx.globalAlpha=al*.8;
          line2(s.x2,s.y2,s.x2+38*Math.sin(rr),s.y2+s.dir*38*Math.cos(rr),'#ff9a3c',3);ctx.restore();
        }
      });
      var d=(st.t*170)%Math.max(total,1);
      for(var i=0;i<segs.length;i++){
        if(d<=segs[i].len){var f=d/Math.max(segs[i].len,.001);
          var px=segs[i].x1+(segs[i].x2-segs[i].x1)*f,py=segs[i].y1+(segs[i].y2-segs[i].y1)*f;
          var al2=st.tirF?1:Math.max(.15,Math.pow(.45,segs[i].k));
          ctx.save();ctx.globalAlpha=al2;circ(px,py,8,'#ffd24d','#e2574c',2);ctx.restore();break;}
        d-=segs[i].len;
      }
      panel(8,238,330,96,'rgba(255,253,246,.95)');
      txt('angle at the wall: i = '+Math.max(st.i,10)+'°',20,266,20,'#2f6fb0');
      txt('critical angle of '+NM[st.mat]+': '+st.c.toFixed(0)+'°',20,294,20,'#17395c');
      txt(st.tirF?'Trapped! (total internal reflection)':'Leaking out...',20,322,20,st.tirF?'#2f8a3c':'#c0392b');
    }
    function arc(a1,a2,col,lab){
      ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(PX,PY,50,a1,a2,false);ctx.stroke();
      var m=(a1+a2)/2;txt(lab,PX+70*Math.cos(m),PY+70*Math.sin(m)+7,20,col,'center');
    }
    function drawBlock(){
      ctx.fillStyle=COL[st.mat];ctx.fillRect(0,PY,520,340-PY);
      line2(0,PY,520,PY,'#17395c',2);
      txt('air',500,PY-10,20,'#17395c','right');txt(NM[st.mat],500,PY+30,20,'#17395c','right');
      line2(PX,PY-120,PX,PY+130,'#17395c',2,[6,6]);txt('normal',PX+36,PY+128,18,'#17395c','center');
      var a=st.i*Math.PI/180,r=st.r*Math.PI/180;
      var sx=PX-140*Math.sin(a),sy=PY+140*Math.cos(a);
      /* incoming ray inside the glass */
      ctx.save();ctx.globalAlpha=.25;line2(sx,sy,PX,PY,'#e2574c',10);ctx.restore();
      line2(sx,sy,PX,PY,'#e2574c',4);
      /* reflected ray inside: strong when total, weak otherwise */
      ctx.save();ctx.globalAlpha=st.tir?1:.3;line2(PX,PY,PX+140*Math.sin(a),PY+140*Math.cos(a),'#e2574c',st.tir?4:3);ctx.restore();
      if(!st.tir)line2(PX,PY,PX+150*Math.sin(r),PY-150*Math.cos(r),'#e2574c',4);
      if(st.i>0){arc(Math.PI/2,Math.PI/2+a,'#2f6fb0','i');if(!st.tir)arc(-Math.PI/2,-Math.PI/2+r,'#2f8a3c','r');}
      dot(PX,PY,4,'#17395c');
      ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.atan2(PY-sy,PX-sx));
      ctx.fillStyle='#5b6670';rr2(-36,-10,38,20,6);ctx.fill();ctx.fillStyle='#ffd24d';rr2(0,-8,10,16,3);ctx.fill();ctx.restore();
      panel(8,8,262,110,'rgba(255,253,246,.95)');
      txt('i = '+st.i+'°',20,36,20,'#2f6fb0');
      txt(st.tir?'no light escapes':'r = '+st.r.toFixed(0)+'°',100,36,20,st.tir?'#c0392b':'#2f8a3c');
      txt('critical angle c = '+st.c.toFixed(0)+'°',20,66,20,'#17395c');
      txt(st.tir?'ALL light bounces back!':'some light escapes',20,96,20,st.tir?'#2f8a3c':'#17395c');
    }
    api.onDraw(function(){
      skyBg();cloud(430,36,.8);
      if(st.mode===0)drawBlock();
      else{ctx.fillStyle='#eaf4ff';ctx.fillRect(0,0,520,340);drawFibre();}
    });
  },
  reveal:'Inside glass, when light hits the edge at a small angle, most of it escapes into the air and a little bounces back. That small bounce is called internal reflection.\n\nAt one special angle, the light just skims along the edge. This is the {{critical-angle|critical angle}}. For glass it is about 42°.\n\nWith a bigger angle, nothing escapes. All the light bounces back inside. That is {{total-internal-reflection|total internal reflection}}.\n\nA hair-thin glass thread, an {{optical-fibre|optical fibre}}, uses this trick to trap light and send it round bends. Fibres carry {{telecommunications}} (phone calls, TV and the internet) as flashes of light.',
  story:{title:'The Wobble-o-Light',text:'Load-shedding again. The whole street was dark, except for Khala Zara’s rooftop, where a plastic bottle glowed like a giant firefly.\n\n“Behold,” she said, “the Wobble-o-Light!”\n\nA grown-up had made a small hole in the side of the bottle, and Khala Zara had filled it with water. A torch shone in through the back. When she let the water pour out, it did not fall straight. It curved down into the basin, and the whole curved stream glowed.\n\n“Why does the light follow the water?” asked Sami. “Light is meant to go straight!”\n\n“It does go straight,” said Khala Zara. “But when it hits the edge of the water at an angle bigger than the {{critical-angle|critical angle}}, it cannot escape. It bounces back inside. That is {{total-internal-reflection|total internal reflection}}. The light is trapped, so it must follow the stream round the bend.”\n\nMr Gurgle stared at the glowing stream. “Glowing worm,” he seemed to say, and flew off, very fast.\n\n“It is the same trick,” said Khala Zara, “as an {{optical-fibre|optical fibre}}. A thin thread of glass lies on the bottom of the sea. It carries phone calls from here to the other side of the world, as flashes of light. That is how you talk to your cousins. {{telecommunications|Telecommunications}}!”\n\nBiscuit pounced on the glowing stream and got a wet nose.\n\n“So a phone call,” said Noor, “is a very fast, very tiny torch.”'},
  inside:{title:'sin c = 1 ÷ n, and why diamonds sparkle',text:'Going from glass out into air, light bends <i>away</i> from the normal. As i gets bigger, r grows faster. At the critical angle c, r reaches 90°: the ray skims along the surface. For any bigger i there is nowhere for the ray to go, so all of it reflects.\n\nThe rule is <b>sin c = 1 ÷ n</b>.\n\nGlass, n = 1.5: sin c = 1 ÷ 1.5 = 0.67, so c is about 42°.\nWater, n = 1.33: sin c = 0.75, so c is about 49°.\nDiamond, n = 2.42: sin c = 0.41, so c is only about 24°. Light is trapped so easily that it bounces around inside and sparkles.\n\nFor total internal reflection, two things must be true. The light must travel from the denser material (glass, where light is slower) towards the less dense one (air). And the angle of incidence must be bigger than c.\n\nIn an optical fibre, light enters one end and hits the wall at an angle bigger than c every time. Pulses of visible light or infrared carry the message along.'},
  challenge:{text:'Press <b>Glass</b> and stay in the <b>Block</b> view. Find the smallest angle (to the nearest degree) where <b>all</b> the light bounces back. Then press Check!',
    hint:'Press Glass. Slide the beam angle up slowly until the message says "ALL light bounces back". The critical angle of glass is about 42°.',
    check:function(api){var s=api.state;return s.mat===1&&s.mode===0&&s.tir&&s.i<=43;}},
  checks:[
    {q:'Light travels inside glass (critical angle 42°) towards air and hits the edge at 60°. What happens?',opts:['All of it escapes into the air','It is totally internally reflected','It stops'],a:1,why:'60° is bigger than the critical angle, so all the light bounces back inside.'},
    {q:'What is the critical angle?',opts:['The angle where the bent ray runs along the surface','The biggest angle a torch can have','The angle of a mirror'],a:0,why:'At the critical angle, the angle of refraction is 90°, so the ray skims along the edge.'},
    {q:'Diamond has a bigger refractive index than glass. Its critical angle is...',opts:['bigger than glass','the same as glass','smaller than glass'],a:2,why:'sin c = 1 ÷ n. A bigger n gives a smaller c, so diamond traps light easily.'}
  ],
  home:'With a grown-up in a dim room: fill a clear plastic bottle with water. Ask them to make a small hole near the bottom, then let the water pour into a sink. Shine a torch through the back of the bottle at the hole. Does the curved stream glow?',
  dinner:'Why do you think people send messages across the sea in thin glass threads and not in metal wires?'});

PL.disc({id:'lens-lab',room:'3.2',icon:'🔍',title:'The Lens Lab',minutes:10,
  words:['lens','converging-lens','principal-axis','focal-length','principal-focus','real-image'],
  cover:['3.2.14','3.2.15','3.2.16','3.2.17'],
  spark:'First send a beam of parallel rays through the fat lens, then through the thin lens. Where do the rays go? Now press the candle button. Slide the candle and look for its picture on the other side. Is the picture the right way up?',
  sim:function(api){
    var st=api.state;st.mode=2;st.f=4;st.u=10;st.v=0;st.m=0;st.kind='';
    var LX=250,AY=170,K=12,HT=54;
    function calc(){
      var u=st.u,f=st.f;st.v=(u-f)<.05?999:u*f/(u-f);st.m=st.v/u;
      st.kind=Math.abs(u-2*f)<.26?'same size':(u>2*f?'diminished (smaller)':'enlarged (bigger)');
    }
    calc();
    api.slider('🔍 Lens: focus spot',3,4.5,4,.5,function(v){st.f=v;calc();},function(v){return 'f = '+v.toFixed(1)+' cm';});
    api.slider('🕯️ Candle distance',7,16,10,.5,function(v){st.u=v;calc();},function(v){return v.toFixed(1)+' cm from lens';});
    api.button('🔦 Fat lens + beam',function(){st.mode=0;});
    api.button('🔦 Thin lens + beam',function(){st.mode=1;});
    api.button('🕯️ Candle picture',function(){st.mode=2;});
    api.onTick(function(dt){
      calc();
      if(st.mode===0)api.caption('The fat lens bends parallel rays inwards. They all meet at one point, '+st.f.toFixed(1)+' cm from the lens.');
      else if(st.mode===1)api.caption('The thin lens spreads the rays outwards. They seem to come from one point in front of the lens.');
      else api.caption('The candle is '+st.u.toFixed(1)+' cm away. Its picture is '+st.v.toFixed(1)+' cm away on the other side: '+st.kind+' and upside-down.');
    });
    function candle(x,sy,sx,a){
      ctx.save();ctx.globalAlpha=a;ctx.translate(x,AY);ctx.scale(sx,sy);
      ctx.fillStyle='#f6e7c1';ctx.fillRect(-6,-40,12,40);
      ctx.fillStyle='#ffb64d';ctx.beginPath();ctx.ellipse(0,-47,5,8,0,0,7);ctx.fill();
      ctx.restore();
    }
    function lensShape(conv){
      ctx.fillStyle='rgba(150,215,235,.7)';ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();
      if(conv){ctx.moveTo(LX,60);ctx.quadraticCurveTo(LX+26,AY,LX,280);ctx.quadraticCurveTo(LX-26,AY,LX,60);}
      else{ctx.moveTo(LX-14,60);ctx.lineTo(LX+14,60);ctx.quadraticCurveTo(LX,AY,LX+14,280);ctx.lineTo(LX-14,280);ctx.quadraticCurveTo(LX,AY,LX-14,60);}
      ctx.closePath();ctx.fill();ctx.stroke();
    }
    function fmark(x,lab){line2(x,AY-9,x,AY+9,'#17395c',3);txt(lab,x,AY+32,19,'#17395c','center');}
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#f4efe3';ctx.fillRect(0,296,520,44);
      line2(0,AY,520,AY,'#17395c',2,[8,6]);
      txt('principal axis',10,AY-8,18,'#17395c');
      var FK=st.f*K;
      if(st.mode<2){
        lensShape(st.mode===0);
        var ys=[-60,-30,0,30,60];
        ys.forEach(function(dy){
          line2(10,AY+dy,LX,AY+dy,'#e2574c',3);
          if(st.mode===0){
            var tx=LX+FK,k=(260)/FK;
            line2(LX,AY+dy,LX+260,AY+dy-dy*k,'#e2574c',3);
          }else{
            var vx=LX-FK,k2=(260)/FK;
            line2(LX,AY+dy,LX+260,AY+dy+dy*k2,'#e2574c',3);
            line2(LX,AY+dy,vx,AY,'#7a5fb0',2,[5,5]);
          }
        });
        var fx=st.mode===0?LX+FK:LX-FK;
        dot(fx,AY,7,'#ffd24d');circ(fx,AY,7,null,'#17395c',2);
        txt('F',fx,AY+34,20,'#17395c','center');
        line2(LX,AY+52,fx,AY+52,'#17395c',2);txt('f = '+st.f.toFixed(1)+' cm',(LX+fx)/2,AY+80,19,'#17395c','center');
        panel(292,8,222,64,'rgba(255,253,246,.95)');
        txt(st.mode===0?'rays meet at F':'rays seem to come from F',402,36,19,'#17395c','center');
        txt(st.mode===0?'(principal focus)':'(spread out)',402,62,19,'#17395c','center');
      }else{
        lensShape(true);
        fmark(LX-FK,'F');fmark(LX+FK,'F');
        var tx=LX-st.u*K,ty=AY-HT;
        candle(tx,1,1,1);
        /* three special rays */
        var r1=ty,r3=ty+(AY-ty)/((LX-FK)-tx)*(LX-tx);
        line2(tx,ty,LX,r1,'#e2574c',3);
        line2(LX,r1,520,r1+(AY-r1)/FK*(520-LX),'#e2574c',3);
        line2(tx,ty,LX,AY,'#2f8a3c',3);
        line2(LX,AY,520,AY+(AY-ty)/(LX-tx)*(520-LX),'#2f8a3c',3);
        line2(tx,ty,LX,r3,'#2f6fb0',3);
        line2(LX,r3,520,r3,'#2f6fb0',3);
        /* image */
        var ix=LX+st.v*K,mm=Math.min(st.m,3.2);
        if(ix<500){
          line2(ix,50,ix,296,'#9aa5b1',4);
          candle(ix,-mm,Math.min(mm,1.6),.85);
        }else txt('image is very far away →',510,330,19,'#17395c','right');
        txt('f = '+st.f.toFixed(1)+' cm',LX-FK+4,AY-14,18,'#17395c','center');
        panel(292,8,222,64,'rgba(255,253,246,.95)');
        txt('real image, inverted',402,36,19,'#17395c','center');
        txt(st.kind,402,62,19,'#17395c','center');
      }
    });
  },
  reveal:'A {{lens}} is a curved piece of glass that bends light by refraction. The lens that is fat in the middle is a {{converging-lens|converging lens}}. It makes parallel rays meet.\n\nThe line through the middle of the lens, at a right angle to it, is the {{principal-axis|principal axis}}. The point where the rays meet is the {{principal-focus|principal focus}}. The distance from the lens to that point is the {{focal-length|focal length}}.\n\nA candle far from the lens makes a picture on the other side that you can catch on a screen. That picture is a {{real-image|real image}}. It is upside-down! A lens that is thin in the middle is a {{diverging-lens|diverging lens}}. It spreads the rays out.',
  story:{title:'The Upside-Down Street',text:'On a bright morning, Khala Zara dimmed the workshop and held a {{lens}} from an old pair of reading glasses up to the open window.\n\n“Noor, hold this white card behind it,” she said. “Move it slowly back and forth.”\n\nNoor moved the card. Suddenly it lit up with a tiny picture of the street outside. It had colours, rickshaws and a man selling mangoes. But everything was upside down!\n\n“The rickshaw is driving on the ceiling!” shrieked Sami. “The mango man is standing on his head!”\n\n“That is a {{real-image|real image}},” said Khala Zara. “A fat {{converging-lens|converging lens}} bends the rays from every object and makes them meet again on the other side. You can catch the picture on a card. And it is always upside-down.”\n\n“It is only sharp at one distance,” said Noor, moving the card. “Closer, blurry. Further, blurry.”\n\n“For faraway things, that distance is about the {{focal-length|focal length}},” said Khala Zara. “The rays meet at the {{principal-focus|principal focus}}.”\n\nBiscuit jumped onto the windowsill. A tiny upside-down Biscuit appeared on the card, walking on air.\n\n“She looks much more graceful like that,” said Noor. Biscuit pretended not to hear.'},
  inside:{title:'Three rays make a picture',text:'To draw a real image from a converging lens, use three easy rays from the tip of the object:\n\n1. A ray <b>parallel to the axis</b> bends through the principal focus.\n2. A ray through the <b>centre of the lens</b> goes straight on.\n3. A ray through the <b>focus on the candle side</b> comes out parallel to the axis.\n\nWhere the rays cross is the tip of the image.\n\nThe picture changes with the candle distance. Further than 2f: real, inverted, smaller. At exactly 2f: real, inverted, the same size. Between f and 2f: real, inverted, bigger. (Closer than f is next time!)\n\nWhat if? For the curious: 1 ÷ f = 1 ÷ u + 1 ÷ v. With f = 4 cm and the candle at u = 12 cm, 1 ÷ v = 1/4 − 1/12 = 1/6. So v = 6 cm. The image is half as tall, so it is smaller.'},
  challenge:{text:'Press <b>Candle picture</b>. Make a real image that is exactly the <b>same size</b> as the candle. Then press Check!',
    hint:'The picture is the same size when the candle is exactly twice as far from the lens as the focus spot. If f = 4 cm, how far should the candle be?',
    check:function(api){var s=api.state;return s.mode===2&&Math.abs(s.u-2*s.f)<.26;}},
  checks:[
    {q:'Where do parallel rays meet after passing through a converging lens?',opts:['At the principal focus','At the lens itself','They never meet'],a:0,why:'The point where they meet is called the principal focus.'},
    {q:'A candle is far away, beyond twice the focal length of a converging lens. The real image is...',opts:['upright and bigger','upside-down and smaller','upright and virtual'],a:1,why:'Beyond 2f, a converging lens makes a real, inverted, smaller image.'},
    {q:'A lens has a focal length of 5 cm. How far is its principal focus from the lens?',opts:['10 cm','2.5 cm','5 cm'],a:2,why:'The focal length is the distance from the lens to the principal focus.'}
  ],
  home:'Use a magnifying glass or a lens from old reading glasses. Stand a white card in the shade by a window and hold the lens between the window and the card. Slowly move the card until you see a sharp upside-down picture of the window. Never look at the Sun through a lens, and never focus sunlight on anything. It can burn.',
  dinner:'The picture on the back of our eye is upside-down. So why do we not see the world upside-down?'});

PL.disc({id:'magnifier-glasses',room:'3.2',icon:'👓',title:'Magnifiers and Glasses',minutes:10,
  words:['diverging-lens','magnifying-glass','long-sight','short-sight'],
  cover:['3.2.18','3.2.19','3.2.20','3.2.21'],
  spark:'Slide the object towards the fat lens. Go closer than the F mark. What happens to the picture? Then try the eye buttons. Some eyes make a blurry picture. Can you slide the glasses lens to make the picture sharp again?',
  sim:function(api){
    var st=api.state;st.view=0;st.u=3;st.g=0;st.f=4;st.v=0;st.m=1;st.virt=true;st.sharp=false;st.spread=0;
    var LX=260,AY=170,K=14,H=30,X1=290,X2=322,X3=472;
    function trace(y1){
      var D=st.view===1?200:0,pe=st.view===1?1/150:1/120,pg=st.g/1200;
      var x0=D?X1-D:12,th0=D?y1/D:0,y0=D?0:y1;
      var yA=y0+th0*(X1-x0),th1=th0-yA*pg,yB=yA+th1*(X2-X1),th2=th1-yB*pe,yC=yB+th2*(X3-X2);
      return {pts:[[x0,y0],[X1,yA],[X2,yB],[X3,yC]],end:yC};
    }
    function calc(){
      var u=st.u,f=st.f;st.virt=u<f;
      st.v=Math.abs(u-f)<.01?9999:u*f/(f-u);   /* positive = virtual (same side), negative = real (other side) */
      st.m=Math.abs(st.v)/u;
      var a=Math.abs(trace(24).end),b=Math.abs(trace(-24).end);st.spread=Math.max(a,b);
      st.sharp=st.view>0&&st.spread<1.9;
    }
    calc();
    api.slider('🔎 Object distance',1,9,3,.5,function(v){st.u=v;calc();},function(v){return v.toFixed(1)+' cm from lens';});
    api.slider('👓 Glasses lens',-4,8,0,.5,function(v){st.g=v;calc();},function(v){return v>0?'fat lens +'+v:(v<0?'thin lens '+(-v):'no glasses');});
    api.button('🔎 Magnifying glass',function(){st.view=0;calc();});
    api.button('👓 Long-sighted eye',function(){st.view=1;calc();});
    api.button('👓 Short-sighted eye',function(){st.view=2;calc();});
    api.onTick(function(dt){
      calc();
      if(st.view===0){
        if(Math.abs(st.u-st.f)<.01)api.caption('The object is exactly at the focus. The rays come out parallel, so there is no picture at all.');
        else if(st.virt)api.caption('Closer than the focus: a virtual image, upright and '+st.m.toFixed(1)+' times bigger. You cannot catch it on a screen.');
        else api.caption('Further than the focus: a real, upside-down image. Move the object closer to see the magnifying glass work.');
      }else{
        var who=st.view===1?'Long sight: the book is close.':'Short sight: the board is far away.';
        api.caption(who+(st.sharp?' The picture on the retina is sharp!':' The picture on the retina is blurry. Try the glasses slider.'));
      }
    });
    function lensShape(conv,x,half){
      ctx.fillStyle='rgba(150,215,235,.7)';ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();
      if(conv){ctx.moveTo(x,AY-half);ctx.quadraticCurveTo(x+half*.28,AY,x,AY+half);ctx.quadraticCurveTo(x-half*.28,AY,x,AY-half);}
      else{ctx.moveTo(x-half*.14,AY-half);ctx.lineTo(x+half*.14,AY-half);ctx.quadraticCurveTo(x,AY,x+half*.14,AY+half);ctx.lineTo(x-half*.14,AY+half);ctx.quadraticCurveTo(x,AY,x-half*.14,AY-half);}
      ctx.closePath();ctx.fill();ctx.stroke();
    }
    function drawMag(){
      lensShape(true,LX,100);
      var FK=st.f*K,ox=LX-st.u*K,ty=AY-H;
      [LX-FK,LX+FK].forEach(function(x){line2(x,AY-8,x,AY+8,'#17395c',3);txt('F',x,AY+30,20,'#17395c','center');});
      arrow(ox,AY,ox,ty,'#8a5a14',5);
      var r1e=ty+(H/FK)*(520-LX),r2e=AY+(H/(st.u*K))*(520-LX);
      line2(ox,ty,LX,ty,'#e2574c',3);line2(LX,ty,520,r1e,'#e2574c',3);
      line2(ox,ty,LX,AY,'#2f8a3c',3);line2(LX,AY,520,r2e,'#2f8a3c',3);
      if(Math.abs(st.u-st.f)<.01){txt('rays come out parallel',390,AY-60,19,'#17395c','center');return;}
      if(st.virt){
        var xi=LX-st.v*K,yi=AY-st.m*H;
        line2(LX,ty,xi,yi,'#7a5fb0',2,[6,6]);line2(LX,AY,xi,yi,'#7a5fb0',2,[6,6]);
        if(xi>8&&yi>10){ctx.save();ctx.globalAlpha=.55;arrow(xi,AY,xi,yi,'#7a5fb0',5);ctx.restore();txt('virtual image',xi,Math.max(yi-10,22),18,'#5a3f94','center');}
        else txt('image is huge, far to the left ←',250,60,18,'#5a3f94','center');
        panel(292,8,222,64,'rgba(255,253,246,.95)');
        txt('virtual image',402,36,19,'#17395c','center');txt('upright, '+st.m.toFixed(1)+' × bigger',402,62,19,'#17395c','center');
      }else{
        var xr=LX+(-st.v)*K,yr=AY+st.m*H;
        if(xr<500){ctx.save();ctx.globalAlpha=.6;arrow(xr,AY,xr,yr,'#e2574c',5);ctx.restore();}
        panel(292,8,222,64,'rgba(255,253,246,.95)');
        txt('real image (upside-down)',402,36,19,'#17395c','center');txt(st.m>1.05?'bigger':(st.m<.95?'smaller':'same size'),402,62,19,'#17395c','center');
      }
    }
    function drawEye(){
      /* eyeball */
      ctx.fillStyle='#fffdf6';ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(392,AY,80,70,0,0,7);ctx.fill();ctx.stroke();
      ctx.strokeStyle='#d9534f';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(392,AY,80,70,0,-.85,.85);ctx.stroke();
      txt('retina',470,AY-84,18,'#b03a35','center');
      /* eye lens and glasses */
      ctx.fillStyle='rgba(150,215,235,.75)';ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X2,AY-36);ctx.quadraticCurveTo(X2+10,AY,X2,AY+36);ctx.quadraticCurveTo(X2-10,AY,X2,AY-36);ctx.closePath();ctx.fill();ctx.stroke();
      if(Math.abs(st.g)>.01){var half=64,w=Math.min(26,6+Math.abs(st.g)*2.2);
        ctx.fillStyle='rgba(150,215,235,.6)';ctx.beginPath();
        if(st.g>0){ctx.moveTo(X1,AY-half);ctx.quadraticCurveTo(X1+w,AY,X1,AY+half);ctx.quadraticCurveTo(X1-w,AY,X1,AY-half);}
        else{ctx.moveTo(X1-w/2,AY-half);ctx.lineTo(X1+w/2,AY-half);ctx.quadraticCurveTo(X1,AY,X1+w/2,AY+half);ctx.lineTo(X1-w/2,AY+half);ctx.quadraticCurveTo(X1,AY,X1-w/2,AY-half);}
        ctx.closePath();ctx.fill();ctx.stroke();}
      if(st.view===1)txt('📖',64,AY+10,34,'#17395c','center');else txt('far away →',10,AY-6,19,'#17395c');
      [-24,-12,0,12,24].forEach(function(y1){
        var t=trace(y1),p=t.pts;
        ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p[0][0],AY+p[0][1]);
        for(var i=1;i<p.length;i++)ctx.lineTo(p[i][0],AY+p[i][1]);ctx.stroke();
        dot(X3,AY+t.end,4,'#17395c');
      });
      panel(8,8,330,64,'rgba(255,253,246,.95)');
      txt(st.view===1?'Long-sighted eye, reading':'Short-sighted eye, looking far',20,34,19,'#17395c');
      txt(st.sharp?'Retina picture: SHARP ✓':'Retina picture: blurry',20,62,20,st.sharp?'#2f8a3c':'#c0392b');
    }
    api.onDraw(function(){
      skyBg();
      ctx.fillStyle='#f4efe3';ctx.fillRect(0,300,520,40);
      line2(0,AY,520,AY,'#17395c',1.5,[8,6]);
      if(st.view===0)drawMag();else drawEye();
    });
  },
  reveal:'When an object is <b>closer</b> to a converging lens than its focus, the rays do not meet. They spread out. Your eye follows them backwards to a point behind the object. There you see a {{virtual-image|virtual image}}. It is upright and bigger. A lens used like this is a {{magnifying-glass|magnifying glass}}.\n\nA lens that is thin in the middle is a {{diverging-lens|diverging lens}}. It always spreads rays out.\n\nSome eyes cannot focus properly. With {{long-sight}}, near things are blurry, and a fat (converging) lens fixes it. With {{short-sight}}, far things are blurry, and a thin (diverging) lens fixes it.',
  story:{title:'Where Are Khala Zara’s Glasses?',text:'“My glasses! Where are my glasses?” Khala Zara flapped her hands over the workshop table. She had {{long-sight}}. Far away, she could see a pigeon on the next roof. Close up, the label on her spice tin was just a grey smudge.\n\n“Wear mine,” said Noor, who had {{short-sight}} and needed her glasses to read the board at school.\n\nKhala Zara put on Noor’s glasses and gasped. “Everything is tiny! And blurrier than before!”\n\n“Noor’s lenses are thin in the middle,” said Sami, who had checked them with his torch. “They are {{diverging-lens|diverging lenses}}. They spread the rays out. They fix short sight. You need fat ones.”\n\n“Brilliant detective work,” said Khala Zara, “but I still cannot read my tin!”\n\nSami ran off and came back with a {{magnifying-glass|magnifying glass}}. He held it close to the label. The letters jumped up, big and sharp.\n\n“CARDAMOM,” read Khala Zara happily. “Not CARDBOARD, as I thought.”\n\nThen Biscuit stood up from the cushion where she had been sitting. Underneath were Khala Zara’s glasses, a little squashed and very warm.'},
  inside:{title:'Virtual images and mending eyes',text:'Rays from one point on a close object leave the lens spreading out. Trace them back with dotted lines and they meet behind the object. That meeting point is the tip of the virtual image. The light never goes there, so no screen can catch it.\n\nA magnifying glass works when the object is closer than one focal length. Example: f = 4 cm and the object is 3 cm away. The image is 12 cm behind the lens and 12 ÷ 3 = 4 times bigger.\n\nA diverging lens always makes an upright, smaller, virtual image.\n\nThe eye has its own lens that focuses a picture on the retina. In long sight, the picture would form <i>behind</i> the retina, so we add a converging lens to bend the rays inwards sooner. In short sight, the picture forms <i>in front of</i> the retina, so we add a diverging lens to spread the rays first.'},
  challenge:{text:'Press <b>Short-sighted eye</b>. Slide the glasses lens until the picture on the retina is <b>sharp</b>. Then press Check!',
    hint:'Short sight needs a thin lens (the slider numbers below zero). Slide a little at a time until the message says SHARP.',
    check:function(api){var s=api.state;return s.view===2&&s.sharp;}},
  checks:[
    {q:'You look at a tiny stamp through a magnifying glass. Where must the stamp be?',opts:['Further than the focal length','Exactly two focal lengths away','Closer than the focal length'],a:2,why:'Closer than the focal length gives an upright, enlarged, virtual image.'},
    {q:'Which lens helps a short-sighted person?',opts:['A diverging lens','A converging lens','A flat mirror'],a:0,why:'A diverging lens spreads the rays first, so the picture moves back onto the retina.'},
    {q:'The image in a magnifying glass is...',opts:['upside-down and smaller','virtual, upright and bigger','real and upside-down'],a:1,why:'A magnifying glass makes a virtual, upright, enlarged image.'}
  ],
  home:'Use a magnifying glass to look at the print in a newspaper. Slowly move the glass away from the page. The letters get bigger, then suddenly flip upside-down! Can you find the flip point? That is about where the page is one focal length away.',
  dinner:'Does anyone in our family wear glasses? Are the lenses fat or thin in the middle? How could we find out which kind of eye problem they have?'});

PL.disc({id:'rainbow-mixer',room:'3.2',icon:'🌈',title:'The Rainbow Splitter',minutes:9,
  words:['prism','dispersion','spectrum','monochromatic'],
  cover:['3.2.22','3.2.23','3.2.24'],
  spark:'A beam of white light is about to go into a glass triangle. Press White, then slide the beam up and tilt it. What comes out the other side? Now try the colour buttons. Does one colour spread out like white does?',
  sim:function(api){
    var st=api.state;st.sel=-1;st.s=.5;st.tilt=-20;st.yv=0;st.yr=0;st.dr=0;st.dv=0;st.tir=false;st.res=[];
    var COLS=[['red','#ff3b30'],['orange','#ff9500'],['yellow','#ffd60a'],['green','#34c759'],['blue','#0a84ff'],['indigo','#7a78f0'],['violet','#c26af5']];
    var A=[260,70],B=[185,200],C=[335,200],OUT=[-.8667,-.5];
    var FACES=[{p:A,q:C,n:[.8667,-.5]},{p:B,q:C,n:[0,1]}];
    function nOf(k){return 1.50+k*.016;}
    function refr(d,nIn,eta){
      var ci=-(d[0]*nIn[0]+d[1]*nIn[1]),s2=eta*eta*(1-ci*ci);if(s2>1)return null;
      var f=eta*ci-Math.sqrt(1-s2);return [eta*d[0]+f*nIn[0],eta*d[1]+f*nIn[1]];
    }
    function trace(k){
      var t=st.tilt*Math.PI/180,d0=[Math.cos(t),Math.sin(t)];
      var P=[A[0]+st.s*(B[0]-A[0]),A[1]+st.s*(B[1]-A[1])];
      var R={P:P,d0:d0,Q:P,d2:null,end:null,tir:false,dev:0,k:k};
      var d1=refr(d0,OUT,1/nOf(k));if(!d1){R.tir=true;return R;}
      var best=null;
      FACES.forEach(function(f){
        var ex=f.q[0]-f.p[0],ey=f.q[1]-f.p[1],den=d1[0]*ey-d1[1]*ex;if(Math.abs(den)<1e-9)return;
        var tt=((f.p[0]-P[0])*ey-(f.p[1]-P[1])*ex)/den,u=((f.p[0]-P[0])*d1[1]-(f.p[1]-P[1])*d1[0])/den;
        if(tt>1e-6&&u>=0&&u<=1&&(!best||tt<best.t))best={t:tt,f:f};
      });
      if(!best){R.tir=true;return R;}
      R.Q=[P[0]+d1[0]*best.t,P[1]+d1[1]*best.t];
      var d2=refr(d1,[-best.f.n[0],-best.f.n[1]],nOf(k));
      if(!d2){R.tir=true;return R;}
      R.d2=d2;R.dev=Math.acos(clamp(d0[0]*d2[0]+d0[1]*d2[1],-1,1))*180/Math.PI;
      if(d2[0]>.05)R.end=[490,R.Q[1]+d2[1]*(490-R.Q[0])/d2[0]];
      return R;
    }
    function calc(){
      st.res=[];for(var k=0;k<7;k++)st.res.push(trace(k));
      var r=st.res[0],v=st.res[6];
      st.yr=r.end?r.end[1]:0;st.yv=v.end?v.end[1]:0;st.dr=r.dev;st.dv=v.dev;
      st.tir=(st.sel<0)?st.res.some(function(q){return q.tir;}):st.res[st.sel].tir;
    }
    calc();
    api.slider('🔦 Beam height',.2,.8,.5,.05,function(v){st.s=v;calc();},function(v){return '';});
    api.slider('↗ Tilt the beam',-35,-10,-20,1,function(v){st.tilt=v;calc();},function(v){return (-v)+'° up';});
    [['⚪ White',-1],['🔴 Red',0],['🟢 Green',3],['🟣 Violet',6]].forEach(function(b){api.button(b[0],function(){st.sel=b[1];calc();});});
    api.onTick(function(dt){
      calc();
      if(st.sel<0){
        if(st.tir)api.caption('Some colours cannot get out of the prism. They bounce back inside (total internal reflection). Tilt the beam up a bit.');
        else api.caption('White light goes in. Red comes out bent by '+st.dr.toFixed(0)+'°, violet by '+st.dv.toFixed(0)+'°. Violet bends the most.');
      }else api.caption('Only '+COLS[st.sel][0]+' light: one colour, one frequency. It bends, but it does not spread out.');
    });
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#1b2a49');g.addColorStop(1,'#26385f');ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      /* screen and target */
      ctx.fillStyle='rgba(255,255,255,.88)';ctx.fillRect(494,16,22,312);
      circ(505,260,15,null,'#ffd24d',3);txt('★',505,269,24,'#ffd24d','center');
      /* prism */
      ctx.fillStyle='rgba(190,225,255,.28)';ctx.strokeStyle='#e8f4ff';ctx.lineWidth=3;ctx.beginPath();
      ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.lineTo(C[0],C[1]);ctx.closePath();ctx.fill();ctx.stroke();
      var base=st.res[st.sel<0?0:st.sel],P=base.P,d0=base.d0;
      var ox=P[0]-240*d0[0],oy=P[1]-240*d0[1];
      /* incoming beam */
      var bc=st.sel<0?'#ffffff':COLS[st.sel][1];
      ctx.lineCap='round';
      ctx.save();ctx.globalAlpha=.25;line2(ox,oy,P[0],P[1],bc,12);ctx.restore();line2(ox,oy,P[0],P[1],bc,4);
      /* torch */
      ctx.save();ctx.translate(P[0]-175*d0[0],P[1]-175*d0[1]);ctx.rotate(Math.atan2(d0[1],d0[0]));
      ctx.fillStyle='#8f98a3';rr2(-36,-11,40,22,6);ctx.fill();ctx.fillStyle='#ffd24d';rr2(2,-9,10,18,3);ctx.fill();ctx.restore();
      /* inside and outgoing rays */
      var list=st.sel<0?[0,1,2,3,4,5,6]:[st.sel];
      list.forEach(function(k){
        var R=st.res[k];if(R.Q===R.P&&!R.d2)return;
        ctx.save();ctx.globalAlpha=.6;line2(R.P[0],R.P[1],R.Q[0],R.Q[1],COLS[k][1],3);ctx.restore();
        if(R.d2){
          var ex=R.end?R.end[0]:R.Q[0]+R.d2[0]*160,ey=R.end?R.end[1]:R.Q[1]+R.d2[1]*160;
          line2(R.Q[0],R.Q[1],ex,ey,COLS[k][1],3);
          if(R.end)circ(505,R.end[1],6,COLS[k][1]);
        }
      });
      txt('prism',260,222,19,'#e8f4ff','center');
      panel(8,8,214,70,'rgba(255,255,255,.14)','rgba(255,255,255,.4)');
      if(st.sel<0){txt('red bent '+st.dr.toFixed(0)+'°',20,36,19,'#ff8a80');txt('violet bent '+st.dv.toFixed(0)+'°',20,64,19,'#d9a3ff');}
      else{txt(COLS[st.sel][0]+' light only',20,36,19,COLS[st.sel][1]);txt('one colour',20,64,19,'#e8f4ff');}
    });
  },
  reveal:'You split the light! Sunlight and lamp light look white, but white light is a mixture of many colours.\n\nWhen white light goes into a glass {{prism}}, each colour bends by a different amount. Violet bends the most. Red bends the least. So the colours spread out into a band. This is called {{dispersion}}.\n\nThe band of colours is a {{spectrum}}. Its order never changes: red, orange, yellow, green, blue, indigo, violet.\n\nWhen you chose just one colour, the light did not spread out. Light of one single colour (one frequency) is {{monochromatic}}.',
  story:{title:'The Rainbow Thief',text:'Every morning at eight o’clock, a rainbow appeared on the wall of Khala Zara’s workshop. It sat above the biscuit tin for ten minutes, and then vanished.\n\n“A sneaky painter with a tiny paintbox!” whispered Sami.\n\nNoor, who read mysteries for breakfast, put on her detective frown. “We shall catch the culprit,” she said. “Sami, close the curtains. Khala Zara, hold my notebook.”\n\nShe followed the beam of sunlight to the windowsill. There sat a glass paperweight shaped like a triangle, left behind by Khala Zara’s old teacher.\n\n“Case solved!” Noor shouted. “It is a {{prism}}! Sunshine is white light, but it is secretly a mix of colours. The prism bends each colour by a different amount. Violet bends most and red bends least. So the colours spread out. That is {{dispersion}}!”\n\n“And the band of colours is a {{spectrum}},” said Khala Zara. “It always comes in the same order. Can anyone remember it?”\n\n“Really Odd Yaks Grow Big Itchy Vests,” said Sami proudly. “Red, orange, yellow, green, blue, indigo, violet.”\n\n“Where did you get that?”\n\n“I made it up. It has yaks in it.”\n\nMr Gurgle strutted across the wall, right through the rainbow. His head turned blue and his tail turned red. He looked extremely pleased with himself.'},
  inside:{title:'Why does each colour bend differently?',text:'Each colour is light of a different frequency. Red has the lowest frequency and the longest wavelength, about 700 nm. Violet has the highest frequency and the shortest wavelength, about 400 nm.\n\nIn glass, light of different frequencies travels at slightly different speeds. So the refractive index n is a little different for each colour. Violet slows down the most, so it bends the most.\n\nA prism refracts the light twice: going in, and coming out. Each time, the colours spread a little more. In real glass the colours spread less than in our experiment. We made the effect bigger so that you can see it clearly.\n\nIn a vacuum, every colour travels at the same speed. White light is all the colours together. Light of just one frequency, one colour, is <b>monochromatic</b>.\n\nA rainbow is a similar trick. Sunlight bends as it goes into a raindrop, bounces off the back, and bends again as it comes out. Violet bends more than red, so the drop splits the sunlight into a spectrum.'},
  challenge:{text:'Press <b>Violet</b>. Slide the beam height and the tilt so the violet ray lands on the <b>gold star</b> on the screen. Then press Check!',
    hint:'Press Violet first. Then change the beam height or the tilt a little at a time and watch where the violet dot lands on the screen.',
    check:function(api){var s=api.state;return s.sel===6&&Math.abs(s.yv-260)<=14&&s.yv>0;}},
  checks:[
    {q:'Which colour bends the most in a glass prism?',opts:['Red','Green','Violet'],a:2,why:'Violet light is slowed the most in glass, so it bends the most.'},
    {q:'Which colour has the longest wavelength?',opts:['Red','Violet','Green'],a:0,why:'Red has the longest wavelength and the lowest frequency.'},
    {q:'Light of just one frequency is called...',opts:['white light','monochromatic','a prism'],a:1,why:'Mono means one and chroma means colour.'}
  ],
  home:'On a sunny day, stand with the Sun behind you. Ask a grown-up to spray a fine mist of water in front of you. Look for a small rainbow in the mist. Each tiny drop bends the light and splits it into colours. Never look at the Sun itself.',
  dinner:'Rainbows appear when the Sun comes out after rain. Where must the Sun be, compared with where you are looking? What are the raindrops doing?'});

/* =============== DISCOVERIES: room 3.3 =============== */
PL.disc({id:'invisible-rainbow',room:'3.3',icon:'📻',title:'The Invisible Rainbow',minutes:10,
  words:['electromagnetic-spectrum','radio-wave','microwave','infrared','visible-light','ultraviolet'],
  cover:['3.3.1','3.3.2','3.3.6'],
  spark:'Slide the wave dial from left to right. Watch the wave on the screen. What happens to the wiggles as you slide right? Look at the speed number. Does it ever change? Then hunt for the tiny part that our eyes can see.',
  sim:function(api){
    var st=api.state;st.lf=8;st.t=0;st.reg=0;st.lam=3;
    var REG=[['radio waves','#8a6bd8',4,9.5],['microwaves','#e2574c',9.5,11.5],['infrared','#c0392b',11.5,14.63],['visible light','#2f8a3c',14.63,14.88],['ultraviolet','#7a4cc2',14.88,16.5],['X-rays','#2f6fb0',16.5,19.5],['gamma rays','#17395c',19.5,21.01]];
    var SZ=[[4.5,'a town'],[2,'a football pitch'],[1,'a bus'],[.5,'a rickshaw'],[-.5,'a school ruler'],[-1.7,'a coin'],[-2.5,'a sesame seed'],[-3.5,'a grain of sand'],[-4.5,'a hair’s width'],[-5.5,'a germ'],[-6.5,'smaller than a germ'],[-7.5,'a virus'],[-9.5,'an atom'],[-11,'much smaller than an atom']];
    var SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
    function regIdx(lf){for(var i=0;i<REG.length;i++)if(lf<REG[i][3])return i;return REG.length-1;}
    function sci(x){var e=Math.floor(Math.log10(x)+1e-9),m=x/Math.pow(10,e),ms=m.toFixed(1);if(ms==='10.0'){ms='1.0';e++;}
      var s=e<0?'⁻':'';String(Math.abs(e)).split('').forEach(function(c){s+=SUP[+c];});return ms+' × 10'+s;}
    function fmtLen(l){return (l>=.01&&l<1e4)?(+l.toPrecision(2))+' m':sci(l)+' m';}
    function sizeOf(l){var ll=Math.log10(l),best=SZ[0],bd=99;SZ.forEach(function(z){var d=Math.abs(z[0]-ll);if(d<bd){bd=d;best=z;}});return best[1];}
    function calc(){st.reg=regIdx(st.lf);st.lam=3e8/Math.pow(10,st.lf);}
    calc();
    var X0=10,PXU=500/17;
    function bx(lf){return X0+(lf-4)*PXU;}
    api.slider('📻 Wave dial',4,21,8,.05,function(v){st.lf=v;calc();},function(v){return REG[regIdx(v)][0];});
    api.onTick(function(dt){
      st.t+=dt;calc();
      api.caption('Tuned to '+REG[st.reg][0]+'. The wavelength is about the size of '+sizeOf(st.lam)+'. The speed is 3 × 10⁸ m/s, the same as every other wave on the dial.');
    });
    api.onDraw(function(){
      skyBg();
      var R=REG[st.reg],f=Math.pow(10,st.lf);
      /* info panel */
      panel(8,8,504,96,'rgba(255,253,246,.95)');
      txt(R[0],20,36,22,R[1]);
      txt('speed: 3 × 10⁸ m/s',500,36,19,'#17395c','right');
      txt('frequency: '+sci(f)+' Hz',20,64,19,'#17395c');
      txt('wavelength: '+fmtLen(st.lam)+' · about '+sizeOf(st.lam),20,92,19,'#17395c');
      /* the wave */
      var N=1.5+(st.lf-4)*1.5,lamPx=500/N,col=R[1];
      if(st.reg===3){var h=(1-(st.lf-14.63)/.25)*270;col='hsl('+Math.round(clamp(h,0,270))+',85%,48%)';}
      ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle=col;
      ctx.beginPath();
      for(var x=10;x<=510;x+=3){
        var y=168+34*Math.sin(((x-90*st.t)/lamPx)*Math.PI*2);
        if(x===10)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.stroke();
      txt('same speed →',505,128,18,'#17395c','right');
      /* spectrum bar */
      REG.forEach(function(r,i){
        var x1=bx(r[2]),x2=bx(Math.min(r[3],21));
        ctx.fillStyle=r[1];ctx.fillRect(x1,258,x2-x1,22);
      });
      var vx1=bx(14.63),vx2=bx(14.88);
      var gr=ctx.createLinearGradient(vx1,0,vx2,0);
      ['#ff3b30','#ff9500','#ffd60a','#34c759','#0a84ff','#7a78f0','#c26af5'].forEach(function(c,i){gr.addColorStop(i/6,c);});
      ctx.fillStyle=gr;ctx.fillRect(vx1,258,vx2-vx1,22);
      /* zoom strip */
      line2(vx1,258,300,232,'#17395c',1.5,[4,4]);line2(vx2,258,500,232,'#17395c',1.5,[4,4]);
      var gz=ctx.createLinearGradient(300,0,500,0);
      ['#ff3b30','#ff9500','#ffd60a','#34c759','#0a84ff','#7a78f0','#c26af5'].forEach(function(c,i){gz.addColorStop(i/6,c);});
      ctx.fillStyle=gz;ctx.fillRect(300,214,200,18);
      txt('what we can see',400,208,18,'#17395c','center');
      /* labels (two rows) */
      var labs=[['radio',6.75,0],['micro',10.5,1],['infrared',13.05,0],['light',14.75,1],['UV',15.7,0],['X-ray',18,1],['gamma',20.25,0]];
      labs.forEach(function(l){txt(l[0],bx(l[1]),l[2]?326:302,18,'#17395c','center');});
      /* marker */
      var mx=bx(st.lf);
      ctx.fillStyle='#17395c';ctx.beginPath();ctx.moveTo(mx,254);ctx.lineTo(mx-9,238);ctx.lineTo(mx+9,238);ctx.closePath();ctx.fill();
    });
  },
  reveal:'Light is only a tiny part of a huge family of waves. All the waves on your dial are the same kind of wave. Together they are the {{electromagnetic-spectrum|electromagnetic spectrum}}.\n\nFrom the longest waves to the shortest: {{radio-wave|radio waves}}, {{microwave|microwaves}}, {{infrared}}, {{visible-light|visible light}}, {{ultraviolet}}, {{x-ray|X-rays}} and {{gamma-ray|gamma rays}}.\n\nFrom left to right the frequency goes up and the wavelength goes down. But one thing never changes. In empty space every one of these waves travels at the same speed: 3 × 10⁸ metres every second. That is 300 million metres each second!',
  story:{title:'The Great Wave Race',text:'“Today,” announced Khala Zara, “we hold the Great Wave Race!”\n\nShe had chalked a line across the rooftop. Seven magic runners stood behind it. The first had very long legs and took slow, huge steps. The last had tiny legs and took countless tiny steps each second. In between were five more, each with shorter steps than the one before.\n\n“The long-legged one is a {{radio-wave|radio wave}},” she said. “Then {{microwave|microwave}}, {{infrared}}, {{visible-light|visible light}}, {{ultraviolet}}, X-ray and gamma ray. Together they are the {{electromagnetic-spectrum|electromagnetic spectrum}}.”\n\n“Who will win?” cried Sami. “The tiny one! It takes the most steps!”\n\n“The long legs,” said Noor. “Big steps beat small steps.”\n\nKhala Zara blew her whistle. The runners zoomed along the roof. They all crossed the finish line at exactly the same moment.\n\n“A draw?” gasped Sami.\n\n“Always,” said Khala Zara. “Long steps, but few each second. Short steps, but many each second. In empty space they all cover the same distance every second: 300 million metres. Nobody has ever won this race.”\n\nMr Gurgle, who had cheered loudly for the radio wave, looked very confused. Biscuit quietly ate her breakfast.'},
  inside:{title:'Same speed, different steps',text:'Every wave obeys <b>speed = frequency × wavelength</b>. For electromagnetic waves in a vacuum, the speed is always <b>3.0 × 10⁸ m/s</b>. In air it is almost exactly the same.\n\nSo if the {{frequency}} goes up, the {{wavelength}} must go down. Example: an FM radio station sends waves at 10⁸ Hz. The wavelength is 3 × 10⁸ ÷ 10⁸ = <b>3 m</b>, about as long as a rickshaw. Red light has a frequency of about 4.3 × 10¹⁴ Hz. Its wavelength is 3 × 10⁸ ÷ 4.3 × 10¹⁴ = 7 × 10⁻⁷ m, or 700 nm.\n\nIn order of frequency, from lowest to highest: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. In the same order, the wavelength goes from longest to shortest.\n\nThe picture on the screen is not to scale. Visible light is a very thin slice of the whole spectrum, so we zoomed in on it.'},
  challenge:{text:'Find <b>visible light</b> on the dial: the tiny rainbow-coloured slice. Then press Check!',
    hint:'Slide the dial slowly. Look for the wave that changes colour, between infrared and ultraviolet. It is near the middle of the dial, a little to the right.',
    check:function(api){var s=api.state;return s.lf>=14.63&&s.lf<14.88;}},
  checks:[
    {q:'Which electromagnetic wave has the longest wavelength?',opts:['Gamma rays','Visible light','Radio waves'],a:2,why:'Radio waves have the longest wavelength and the lowest frequency.'},
    {q:'How fast do all electromagnetic waves travel in a vacuum?',opts:['3 × 10⁸ m/s','300 m/s','Each kind has its own speed'],a:0,why:'They all travel at the same speed, 3 × 10⁸ m/s.'},
    {q:'The frequency of an electromagnetic wave goes up. What happens to its wavelength?',opts:['It goes up too','It goes down','It stays the same'],a:1,why:'The speed stays the same, so a higher frequency means a shorter wavelength.'}
  ],
  home:'Ask a grown-up to tie one end of a long rope or a Slinky to a door handle. Pull it tight and wiggle the other end slowly, then quickly. What happens to the length of the waves? Does the wiggle seem to travel at the same speed each time?',
  dinner:'Our eyes can see only a tiny slice of the spectrum. What do you think we would see if our eyes could also see infrared?'});

PL.disc({id:'waves-at-work',room:'3.3',icon:'🛠️',title:'Waves at Work',minutes:10,
  words:['x-ray','gamma-ray','sterilise','rfid','thermal-imaging'],
  cover:['3.3.3','3.3.4'],
  spark:'A job card appears at the top. Which kind of wave does the job? Tap the tile you think is right. If you are not sure, the game gives a hint. Can you find a job for all seven kinds of wave?',
  sim:function(api){
    var st=api.state;st.i=0;st.res=0;st.sel=-1;st.tries=0;st.solved=0;st.seen=[false,false,false,false,false,false,false];
    var REG=[
      {n:'radio waves',c:'#8a6bd8',use:'radio, TV, space dishes, RFID tags',care:'Normal radio signals are safe for us.'},
      {n:'microwaves',c:'#e2574c',use:'satellite TV, phones, ovens',care:'Too much heats the cells inside you.'},
      {n:'infrared',c:'#c0392b',use:'grills, remotes, alarms, thermal cameras',care:'Too much can burn your skin.'},
      {n:'visible light',c:'#2f8a3c',use:'seeing, photos, lamps',care:'Never stare at the Sun or a strong laser.'},
      {n:'ultraviolet',c:'#7a4cc2',use:'security marks, fake notes, clean water',care:'Too much harms skin and eyes (sunburn, skin cancer).'},
      {n:'X-rays',c:'#2f6fb0',use:'bone pictures, bag scanners',care:'Can damage or mutate cells, so doses are tiny.'},
      {n:'gamma rays',c:'#17395c',use:'sterilising, finding and treating cancer',care:'Can damage or mutate cells. Very strong!'}];
    var CARDS=[
      ['📻','Playing cricket commentary on the radio',0,'These are the longest waves of all.'],
      ['🍲','Warming up leftovers in a microwave oven',1,'Short radio-like waves make the water in food hot.'],
      ['🦴','Taking a picture of a broken bone',5,'These pass through skin but not through bone.'],
      ['💵','Checking that a bank note is not fake',4,'A special lamp makes hidden marks glow. They are just beyond violet.'],
      ['📺','Changing TV channels with a remote',2,'These waves feel warm. Your eyes cannot see them.'],
      ['🍎','Killing germs on food and hospital tools',6,'The shortest, strongest waves of all.'],
      ['📷','Taking a photo of a mango',3,'The waves that our eyes can see.'],
      ['📱','Sending a mobile phone call',1,'Short waves that need only a short aerial.'],
      ['💧','Killing germs in drinking water',4,'Just beyond violet.'],
      ['🔥','A camera that sees warm bodies in the dark',2,'Warm things give out these waves.'],
      ['🧳','Scanning bags at the airport',5,'They can see inside a bag.'],
      ['🏷️','A library book tag that answers a reader',0,'The same family as the radio.'],
      ['🔭','Listening to the stars with a huge dish',0,'The longest waves again.'],
      ['🛰️','Sending TV pictures from a satellite',1,'These pass through the air up to space.'],
      ['🍞','Toasting bread under an electric grill',2,'Hot things give out these waves.'],
      ['🏥','Finding and treating cancer in hospital',6,'The strongest waves of all.'],
      ['🖍️','An invisible marking pen on a bicycle',4,'It glows under a special lamp.'],
      ['💡','Lighting up a room',3,'The waves we can see.'],
      ['🚨','An intruder alarm that senses a warm person',2,'Warm bodies give out these waves.']];
    function tile(i){return i<4?{x:10+i*124,y:120,w:118,h:38}:{x:10+(i-4)*166,y:164,w:160,h:38};}
    function hit(x,y){for(var i=0;i<7;i++){var t=tile(i);if(x>=t.x&&x<=t.x+t.w&&y>=t.y&&y<=t.y+t.h)return i;}return -1;}
    function lines(text,n){var w=String(text).split(' '),out=[],cur='';w.forEach(function(s){if((cur+' '+s).trim().length>n){out.push(cur.trim());cur=s;}else cur=(cur+' '+s).trim();});if(cur)out.push(cur);return out;}
    api.onPointer({down:function(x,y){
      var k=hit(x,y);if(k<0||st.res===1)return;
      st.sel=k;
      if(k===CARDS[st.i][2]){st.res=1;if(!st.seen[k]){st.seen[k]=true;}st.solved++;}
      else{st.res=-1;st.tries++;}
    },move:function(){},up:function(){}});
    api.button('Next job ➜',function(){st.i=(st.i+1)%CARDS.length;st.res=0;st.sel=-1;st.tries=0;});
    api.button('↺ Start again',function(){st.i=0;st.res=0;st.sel=-1;st.tries=0;st.solved=0;st.seen=[false,false,false,false,false,false,false];});
    api.onTick(function(dt){
      var done=st.seen.filter(function(b){return b;}).length;
      api.caption(st.res===1?'Yes! '+REG[CARDS[st.i][2]].n+' do this job.':(st.res===-1?'Not quite. Read the hint and try another tile.':'Tap the tile for the wave that does this job. Kinds found so far: '+done+' of 7.'));
    });
    api.onDraw(function(){
      skyBg();
      var c=CARDS[st.i];
      panel(8,6,504,106,'rgba(255,253,246,.96)');
      txt(c[0],56,70,46,'#17395c','center');
      txt('Which wave does this job?',100,30,18,'#6b7f94');
      lines(c[1],36).forEach(function(l,k){txt(l,100,60+k*26,22,'#17395c');});
      txt('✓ '+st.solved,500,30,19,'#2f8a3c','right');
      for(var i=0;i<7;i++){
        var t=tile(i),r=REG[i];
        ctx.fillStyle=r.c;rr2(t.x,t.y,t.w,t.h,8);ctx.fill();
        if(i===3){var g=ctx.createLinearGradient(t.x,0,t.x+t.w,0);['#ff3b30','#ffd60a','#34c759','#0a84ff','#c26af5'].forEach(function(cc,k){g.addColorStop(k/4,cc);});ctx.fillStyle=g;rr2(t.x,t.y,t.w,t.h,8);ctx.fill();}
        if(st.sel===i){ctx.strokeStyle=st.res===1?'#2f8a3c':'#ffb64d';ctx.lineWidth=5;rr2(t.x-2,t.y-2,t.w+4,t.h+4,10);ctx.stroke();}
        txt(i===3?'visible':r.n,t.x+t.w/2,t.y+26,19,i===3?'#17395c':'#ffffff','center');
        if(st.seen[i])txt('✓',t.x+t.w-14,t.y+14,18,i===3?'#17395c':'#ffffff','center');
      }
      panel(8,210,504,124,'rgba(255,253,246,.96)');
      if(st.res===1){
        var r2=REG[c[2]];
        txt('Yes! '+r2.n+'.',20,236,21,'#2f8a3c');
        var ys=258;
        lines('Used for: '+r2.use,46).forEach(function(l){txt(l,20,ys,19,'#17395c');ys+=22;});
        lines('Careful: '+r2.care,46).forEach(function(l){txt(l,20,ys,19,'#9a2a20');ys+=22;});
      }else if(st.res===-1){
        txt('Not quite. Try again!',20,236,21,'#c77a12');
        var yh=260;lines('Hint: '+c[3],46).forEach(function(l){txt(l,20,yh,19,'#17395c');yh+=24;});
      }else{
        txt('Tap a tile. Each wave has its own jobs.',20,240,19,'#17395c');
        txt('Press Next job for a new card.',20,270,19,'#6b7f94');
      }
    });
  },
  reveal:'Every kind of wave on the {{electromagnetic-spectrum|spectrum}} has its own jobs.\n\n{{radio-wave|Radio waves}} carry radio and TV, and talk to {{rfid}} tags. {{microwave|Microwaves}} carry phone calls and satellite TV, and cook food. {{infrared}} warms us and works remote controls and {{thermal-imaging|thermal cameras}}. {{visible-light|Visible light}} lets us see. {{ultraviolet}} makes secret marks glow and can {{sterilise}} water.\n\nThe two strongest are {{x-ray|X-rays}} and {{gamma-ray|gamma rays}}. X-rays show bones. Gamma rays sterilise food and tools.\n\nBut take care! Too much microwave, infrared, ultraviolet, X-ray or gamma ray can harm the body.',
  story:{title:'Seven Helpers Wanted',text:'Khala Zara pinned a notice to the workshop door: “WANTED: SEVEN HELPERS. Must be invisible, fast and good at jobs.”\n\nThe first to arrive was the {{radio-wave|radio wave}}. It read out the cricket score from three cities away and opened the {{rfid|RFID}} lock on the toolbox. “Hired,” said Khala Zara.\n\nThe microwave warmed the parathas in two minutes. The infrared made toast and worked the TV remote. A {{thermal-imaging|thermal imaging}} camera used it to find Biscuit hiding in the dark. “Warm cats glow brightly,” said Noor. Visible light switched on the lamp and looked pleased.\n\nThe ultraviolet made Khala Zara’s secret ink glow, and it could {{sterilise}} drinking water. “But you must wear a hat outside,” she warned. “Too much of it burns your skin. Mr Gurgle, you need sunscreen.” Mr Gurgle did not understand, but he nodded wisely.\n\n“And I want the {{x-ray|X-ray}} to look inside my sandwich!” said Sami.\n\n“No,” said Khala Zara. “X-rays are for doctors and bag scanners. Too much can damage the cells in your body. And the {{gamma-ray|gamma ray}} is only for hospitals and factories that sterilise food and tools.”\n\nSami sighed. “So the sandwich stays a mystery.”\n\n“Mysteries,” said Noor, “are what sandwiches are for.”'},
  inside:{title:'Useful waves, and why some are dangerous',text:'All these waves carry energy. When your body soaks it up, something happens.\n\nMicrowaves heat the water in your cells from the inside. Infrared heats surfaces, so too much can burn your skin. Ultraviolet, X-rays and gamma rays carry the most energy. They can damage or change (mutate) cells. UV harms the surface cells of the skin and the eyes, which can lead to skin cancer and eye problems. X-rays and gamma rays go deeper and can damage cells inside the body.\n\nSo we stay safe with hats and sunscreen for UV, thick shields and tiny doses for X-rays, and oven doors that keep microwaves in. A doctor uses a very small dose, because seeing the broken bone is worth it.\n\nMore uses: radio waves and microwaves go through some walls, so phones and Bluetooth work indoors. Gamma rays can sterilise equipment and food, and help to find and treat cancer.'},
  challenge:{text:'Match a job to <b>every one of the seven kinds of wave</b>. Each tile needs a tick ✓. Then press Check!',
    hint:'Press Next job to get new cards. The first seven cards use all seven kinds of wave. Use the hints!',
    check:function(api){return api.state.seen.every(function(b){return b;});}},
  checks:[
    {q:'Which wave is used to take a picture of a broken bone?',opts:['Radio waves','X-rays','Infrared'],a:1,why:'X-rays pass through skin and flesh but are stopped by bone.'},
    {q:'Which wave can cause sunburn and skin cancer if you get too much?',opts:['Radio waves','Microwaves','Ultraviolet'],a:2,why:'Too much ultraviolet damages the cells of the skin and eyes.'},
    {q:'Which wave carries the signal from a TV remote control?',opts:['Infrared','Gamma rays','X-rays'],a:0,why:'Remote controllers use infrared for short-range communication.'}
  ],
  home:'Ask a grown-up for a TV remote and a phone. Point the remote at the phone camera lens, press a button, and look at the phone screen. You may see a purple flash! Your eyes cannot see infrared, but many cameras can.',
  dinner:'Why is it fine for a doctor to take an X-ray of a broken arm, but not for us to be X-rayed for fun every day?'});

PL.disc({id:'message-from-space',room:'3.3',icon:'🛰️',title:'Message from Space',minutes:10,
  words:['geostationary-satellite','low-orbit-satellite','aerial'],
  cover:['3.3.5','3.3.7'],
  spark:'A dish on the ground is trying to talk to a satellite. Slide the satellite higher and lower, and watch for a while. At what height does the satellite seem to stand still above the dish? What happens when it is low?',
  sim:function(api){
    var st=api.state;st.h=634;st.t=0;st.play=true;st.vis=true;st.T=1.6;
    var CX=180,CY=172,RE=50,R=6371,GM=398600,EARTH=23.93;
    function hOf(v){return 400*Math.pow(100,v/100);}
    function calc(){var r=R+st.h;st.T=2*Math.PI*Math.sqrt(r*r*r/GM)/3600;}
    calc();
    var sl=api.slider('🛰️ Satellite height',0,100,10,.2,function(v){st.h=hOf(v);calc();},function(v){return String(Math.round(hOf(v)/100)*100).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' km';});
    function setSlider(v){
      st.h=hOf(v);calc();
      try{sl.value=v;if(sl.dispatchEvent&&typeof Event!=='undefined')sl.dispatchEvent(new Event('input'));}catch(e){}
    }
    api.button('⏯ Play / Pause',function(){st.play=!st.play;});
    api.button('🛰️ Low orbit',function(){setSlider(10);});
    api.button('🛰️ Geostationary',function(){setSlider(97.6);});
    api.button('↺ Restart',function(){st.t=0;});
    api.slowBtn();
    api.onTick(function(dt){
      if(st.play)st.t+=dt*2.5;
      var r=R+st.h,ad=-Math.PI/2+2*Math.PI/EARTH*st.t,as=-Math.PI/2+2*Math.PI/st.T*st.t;
      st.vis=Math.cos(as-ad)>R/r;
      if(Math.abs(st.T-EARTH)<.6)api.caption('This satellite goes round once in about 24 hours, as the Earth turns once. It stays above the same spot: geostationary!');
      else if(st.h<3000)api.caption('This low satellite goes round in about '+st.T.toFixed(1)+' hours. It is above the dish only for a short time on each trip.');
      else api.caption('This satellite takes '+st.T.toFixed(1)+' hours to go round. It drifts across the sky.');
    });
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#0d1b3a');g.addColorStop(1,'#1a2f5c');ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      [[40,30],[120,300],[300,20],[460,60],[80,160],[330,310],[270,150],[500,200]].forEach(function(s){dot(s[0],s[1],1.6,'rgba(255,255,255,.7)');});
      var rp=RE+100*Math.sqrt(st.h/36000),r=R+st.h;
      var ad=-Math.PI/2+2*Math.PI/EARTH*st.t,as=-Math.PI/2+2*Math.PI/st.T*st.t;
      ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.arc(CX,CY,rp,0,7);ctx.stroke();ctx.setLineDash([]);
      /* Earth */
      circ(CX,CY,RE,'#3f87c9','#9fd0f5',3);
      ctx.save();ctx.beginPath();ctx.arc(CX,CY,RE-2,0,7);ctx.clip();
      ctx.translate(CX,CY);ctx.rotate(ad+Math.PI/2);
      ctx.fillStyle='#5fa84f';ctx.beginPath();ctx.ellipse(-12,-18,22,14,.4,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(18,14,14,20,-.5,0,7);ctx.fill();
      ctx.restore();
      /* dish */
      var dx=CX+(RE+4)*Math.cos(ad),dy=CY+(RE+4)*Math.sin(ad);
      var sx=CX+rp*Math.cos(as),sy=CY+rp*Math.sin(as);
      if(st.vis)line2(dx,dy,sx,sy,'#ff6b5b',3,[8,6]);
      txt('📡',dx,dy+8,26,'#fff','center');
      txt('🛰️',sx,sy+10,30,'#fff','center');
      /* info */
      panel(338,8,174,150,'rgba(255,255,255,.14)','rgba(255,255,255,.4)');
      txt('height',350,34,18,'#cfe3ff');
      txt((Math.round(st.h/100)*100).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' km',350,58,21,'#ffffff');
      txt('one trip',350,88,18,'#cfe3ff');txt(st.T.toFixed(1)+' hours',350,112,21,'#ffffff');
      txt('Earth turns: 24 h',350,142,18,'#cfe3ff');
      var geo=Math.abs(st.T-EARTH)<.6;
      panel(338,168,174,62,geo?'rgba(95,168,79,.5)':'rgba(255,255,255,.14)','rgba(255,255,255,.4)');
      txt(geo?'stands still!':'moving',350,194,20,'#ffffff');
      txt(st.vis?'signal ON ✓':'no signal',350,220,20,st.vis?'#9df0a5':'#ffb3a8');
      txt('microwaves',425,262,18,'#ff9b8f','center');
    });
  },
  reveal:'A {{satellite}} is a machine that goes round the Earth. To talk to a satellite we use {{microwave|microwaves}}, because they pass easily through the air and up into space.\n\nThe higher the satellite, the longer it takes to go round. At about 36 000 km up, it takes 24 hours: exactly the time the Earth takes to turn once. So it seems to stand still above one spot. This is a {{geostationary-satellite|geostationary satellite}}. A TV dish points at one, so it never needs to move.\n\nA {{low-orbit-satellite|low-orbit satellite}}, only a few hundred kilometres up, zooms round in about an hour and a half. Some satellite phones use them. On the ground, an {{aerial}} sends and catches the waves.',
  story:{title:'Mr Gurgle and the Dish',text:'It was the day of the big cricket match, and the TV in Khala Zara’s workshop showed only snow.\n\n“The dish!” cried Sami. “Something is wrong with the dish!”\n\nThey rushed to the roof. The round metal dish pointed at one particular spot in the sky. And sitting on it, like a king on a throne, was Mr Gurgle.\n\n“Shoo!” said Khala Zara. Mr Gurgle did not shoo. It was warm there.\n\n“What is the dish pointing at?” asked Noor.\n\n“A {{geostationary-satellite|geostationary satellite},” said Khala Zara. “It is 36 000 kilometres above the equator. It goes round once every 24 hours, exactly as fast as the Earth turns. So from here, it seems to stand still. That is why our dish never needs to move.”\n\n“And the pictures come down as {{microwave|microwaves}}?” asked Sami.\n\n“Yes. Microwaves pass through the air easily. The dish gathers them onto the little {{aerial}} on its arm.”\n\nMr Gurgle’s feet were covering the aerial. Biscuit solved the problem by leaping onto the dish with a loud “MEEOW!” Mr Gurgle flew off, outraged, and the cricket came back just in time for the first ball.\n\n“Our {{satellite}} never moves,” said Noor, “and our pigeon never stops complaining.”'},
  inside:{title:'Which wave for which message?',text:'A geostationary satellite orbits above the equator at about 36 000 km. Its orbit takes 24 hours, the same as one turn of the Earth. These satellites are used for direct broadcast satellite TV and for some satellite phones.\n\nLow-orbit satellites circle a few hundred kilometres up, so they go round in about 90 minutes and cross the sky quickly. Some satellite phones use them.\n\nMicrowaves are used because they pass through the atmosphere on the way to space.\n\nOther systems use waves too. Mobile phones and wireless internet use microwaves. They can go through some walls and need only a short aerial. Bluetooth uses radio waves. They pass through walls, but the signal gets weaker. Optical fibres carry visible light or infrared. Glass is clear to them, and short-wavelength infrared and visible light can carry data very fast. That is how cable TV and fast broadband arrive.'},
  challenge:{text:'Find the height where the satellite <b>stands still</b> above the dish. Then press Check!',
    hint:'Press the Geostationary button, or slide the satellite up until it takes 24 hours to go round. That is about 36 000 km.',
    check:function(api){return Math.abs(api.state.h-35786)<1500;}},
  checks:[
    {q:'Which waves are mainly used to talk to artificial satellites?',opts:['X-rays','Sound waves','Microwaves'],a:2,why:'Microwaves pass through the atmosphere, so they are used to talk to satellites.'},
    {q:'How long does a geostationary satellite take to go once round the Earth?',opts:['1.5 hours','24 hours','One year'],a:1,why:'It takes 24 hours, the same time as the Earth takes to turn once.'},
    {q:'Why does a geostationary satellite stay above the same place?',opts:['It goes round once in 24 hours, as the Earth turns once','It is tied to the ground with a rope','It uses rockets all the time'],a:0,why:'Its trip takes the same time as the Earth’s turn, so they move together.'}
  ],
  home:'Look at the satellite dishes on roofs near your home. Do they all point the same way? Why do you think that is? Ask a grown-up to help you spot them. Never climb on a roof to check.',
  dinner:'Bluetooth earphones work only close to the phone, but a TV dish can talk to a satellite 36 000 km away. Why do you think they are so different?'});

PL.disc({id:'digital-detective',room:'3.3',icon:'🔢',title:'Smooth Wave or ON/OFF?',minutes:10,
  words:['analogue-signal','digital-signal','signal-regeneration'],
  cover:['3.3.8','3.3.9','3.3.10'],
  spark:'A message travels along a long cable with four helper stations. Slide the crackle up and down. Send the message as a smooth wave, then as ON/OFF pulses. Which kind of message arrives cleaner at the end?',
  sim:function(api){
    var st=api.state;st.mode=0;st.noise=.4;st.bad=0;st.q=100;
    var N=96,BITS=[1,0,1,1,0,0,1,0,1,1,0,1],X0=76,W=432,STRIP=48,GAP=12,Y0=8,HS=22,data=[];
    function nz(j,i){
      var x=Math.sin(j*91.7+i*12.9898)*43758.5453,a=x-Math.floor(x);
      var y=Math.sin(j*37.1+i*78.233+3)*12543.123,b=y-Math.floor(y);
      var z=Math.sin(j*11.3+i*45.97+7)*9631.77,c=z-Math.floor(z);
      return ((a+b+c)/3-.5)*2;
    }
    function build(){
      var src=[],i;
      for(i=0;i<N;i++)src.push(st.mode===1?(BITS[Math.floor(i/8)]?.8:-.8):.7*Math.sin(2*Math.PI*i/32)+.3*Math.sin(2*Math.PI*i/11+1));
      var cur=src.slice(),strips=[{raw:src.slice(),out:src.slice()}];
      for(var j=1;j<=4;j++){
        var raw=[],out=[];
        for(i=0;i<N;i++)raw.push(cur[i]+nz(j,i)*(st.mode===1?st.noise*2.2:st.noise*1));
        if(st.mode===1){for(var b=0;b<12;b++){var v=raw[b*8+4]>0?.8:-.8;for(var k=0;k<8;k++)out.push(v);}}
        else out=raw;
        strips.push({raw:raw,out:out});cur=out;
      }
      data=strips;
      var last=strips[4].out;
      if(st.mode===1){var bad=0;for(var b2=0;b2<12;b2++){if((last[b2*8+4]>0)!==(BITS[b2]===1))bad++;}st.bad=bad;}
      else{var s2=0;for(i=0;i<N;i++){var d=last[i]-src[i];s2+=d*d;}st.q=Math.max(0,Math.round(100-100*Math.sqrt(s2/N)/.5));st.bad=0;}
    }
    build();
    api.slider('📻 Crackle',0,1,.4,.05,function(v){st.noise=v;build();},function(v){return Math.round(v*100)+' %';});
    api.button('〰️ Smooth wave',function(){st.mode=0;build();});
    api.button('🔢 ON/OFF pulses',function(){st.mode=1;build();});
    api.onTick(function(dt){
      if(st.mode===0)api.caption('Smooth wave: each station makes everything bigger, crackle too. Copy quality at the end: '+st.q+' %.');
      else api.caption(st.bad===0?'ON/OFF pulses: each station makes a fresh clean copy. The message arrives perfectly!':'ON/OFF pulses: the crackle was so big that '+st.bad+' of 12 pulses were read wrongly.');
    });
    api.onDraw(function(){
      skyBg();
      var labs=['sent','hop 1','hop 2','hop 3','end'],col=st.mode===1?'#2f8a3c':'#2f6fb0';
      for(var j=0;j<5;j++){
        var y=Y0+j*(STRIP+GAP),cy=y+STRIP/2,s=data[j];
        ctx.fillStyle='rgba(255,255,255,.85)';rr2(X0-4,y,W+8,STRIP,6);ctx.fill();
        txt(labs[j],8,cy+6,18,'#17395c');
        line2(X0,cy,X0+W,cy,'#cfd9e4',1.5);
        if(st.mode===1&&j>0){ctx.beginPath();ctx.strokeStyle='#9aa5b1';ctx.lineWidth=2;
          for(var i=0;i<N;i++){var px=X0+i*W/(N-1),py=cy-clamp(s.raw[i],-1.4,1.4)*HS;if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);}ctx.stroke();}
        ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineJoin='round';
        for(var i2=0;i2<N;i2++){var qx=X0+i2*W/(N-1),qy=cy-clamp(s.out[i2],-1.4,1.4)*HS;if(i2)ctx.lineTo(qx,qy);else ctx.moveTo(qx,qy);}
        ctx.stroke();
      }
      if(st.mode===1){
        var last=data[4].out;
        for(var b=0;b<12;b++){if((last[b*8+4]>0)!==(BITS[b]===1))txt('✕',X0+(b*8+4)*W/(N-1),Y0+4*(STRIP+GAP)+16,20,'#d32f2f','center');}
      }
      panel(8,300,504,36,'rgba(255,253,246,.95)');
      txt(st.mode===1?'Station = regenerator: a fresh clean copy each time.':'Station = amplifier: it makes the crackle bigger too!',260,326,19,'#17395c','center');
    });
  },
  reveal:'The smooth wave is an {{analogue-signal|analogue signal}}. It can have any value, so a little crackle added on the way cannot be told apart from the message. When a helper station makes the signal bigger, it makes the crackle bigger too!\n\nThe ON/OFF pulses are a {{digital-signal|digital signal}}. There are only two choices: on or off. At each station, a machine looks at each pulse and sends on a fresh, clean copy. This is {{signal-regeneration|signal regeneration}}. The crackle is thrown away.\n\nSo digital signals can travel further with fewer mistakes. Sound can be sent either way.',
  story:{title:'Why Is There a Llama?',text:'Khala Zara lined up eight cousins across the big flat rooftop, from the water tank to the far chimney.\n\n“Pass the message down the line,” she said. “Whisper it. Whatever Noor says at the start, Nadia must hear at the end.”\n\nNoor whispered, “Please send a mango lassi.”\n\nBy the third cousin it was “Please sing a mango lassie.” By the sixth it was “Peas bring an angry llama.” At the end, Nadia shouted, “WHY IS THERE A LLAMA?”\n\n“That is an {{analogue-signal|analogue signal}},” said Khala Zara. “Every whisper changes a little, and every small mistake is passed on and made bigger. The crackle stays in the message for ever.”\n\n“Now try my way. A clap means ON. No clap means OFF. Each of you only has to decide: clap, or no clap? Then give a fresh, clear clap yourself.”\n\nThat is a {{digital-signal|digital signal}}. Each cousin made a fresh, clean copy. That is {{signal-regeneration|signal regeneration}}.\n\nClap, clap, silence, clap went the message down the line. Nadia decoded it: “Please send a mango lassi.”\n\nMr Gurgle flapped his wings with joy. Biscuit yowled, and one clap was lost. “Even digital can go wrong,” said Khala Zara, “if the crackle is bigger than the clap.”'},
  inside:{title:'Sound as numbers',text:'An <b>analogue</b> signal changes smoothly and can have any value in a range. A <b>digital</b> signal has only two states: on or off, written as 1 and 0.\n\nSound can be sent either way. Analogue: a smooth wave that copies the sound. Digital: the loudness is measured thousands of times each second, and every measurement is sent as a number made of 1s and 0s. For example, loudness 5 is sent as 101.\n\nBenefits of digital signalling:\n1. <b>Greater range.</b> Noise added on the way can be removed. A station only has to decide between on and off, then send out a fresh, accurate copy.\n2. <b>A higher rate of data.</b> Many pulses can be squeezed into each second.\n3. Fewer mistakes, so clearer sound and pictures.\n\nAn analogue amplifier makes the noise bigger together with the signal. A digital regenerator does not.'},
  challenge:{text:'Press <b>ON/OFF pulses</b>. Turn the crackle up to <b>40% or more</b> and still get <b>every pulse right</b> at the end. Then press Check!',
    hint:'Press the ON/OFF pulses button first. Then slide the crackle up. Look for the red ✕ marks: you want none. Slide up slowly, and stop just before any ✕ appears.',
    check:function(api){var s=api.state;return s.mode===1&&s.noise>=.4&&s.bad===0;}},
  checks:[
    {q:'What is an analogue signal?',opts:['A signal made only of ON and OFF pulses','A signal that changes smoothly and can have any value','A signal that cannot carry sound'],a:1,why:'Analogue signals vary smoothly. Digital signals are only on or off.'},
    {q:'Why can a digital signal travel further with fewer mistakes?',opts:['It is always louder','It travels faster than light','A station can rebuild a fresh clean copy of the pulses'],a:2,why:'Regeneration removes the noise at every station.'},
    {q:'Sound can be sent as...',opts:['an analogue signal or a digital signal','only an analogue signal','only a digital signal'],a:0,why:'Sound can be sent either way. Digital has the benefits of range and speed.'}
  ],
  home:'Play the whisper game with five or six family members. Whisper a long, silly sentence down the line. How did it change? Then play again with claps: clap means ON, no clap means OFF, and each person passes on a fresh clap. Does it arrive perfectly this time?',
  dinner:'Why do you think telephone and TV companies changed from analogue signals to digital signals?'});

/* DISCOVERIES-BELOW */
})();
