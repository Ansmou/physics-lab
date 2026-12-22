/* Physics Lab: World 6 chapter 4 of 7, "The Wandering Light" (planets, the Solar System, years and speeds, and why Venus is the evening star).
   Serial: "The Case of the Wandering Light" (already named in the engine, so no `serial` field). World 6 "Space", room 6.1.
   This chapter SOLVES the mystery of the serial: the wandering light is Venus. Story first, then the toy, then the words.
   Safety: the telescope in the last beats is only ever pointed at the evening light, never at the Sun. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'planet',w:'planet',say:'PLAN-it',room:'6.1',
  mean:'A big round world that goes round the Sun. A planet makes no light of its own: it shines by bouncing back sunlight. Earth is a planet.',
  ex:'Venus is the brightest planet in our evening sky.',
  root:'It comes from the Greek word “planetes”, which means “wanderer”. Long ago, sky-watchers saw these lights wander across the pattern of the stars.',
  ur:'سیارہ',
  formal:'A planet is a large, round object that orbits a star. There are eight planets in the Solar System: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The four inner planets are small and rocky; the four outer planets are much larger giants of gas and ice. A planet does not make light of its own: it is seen because it reflects light from the star it orbits. Seen from Earth, the planets move slowly against the background of the stars, which is why they were called wanderers. Smaller round worlds such as Pluto are called dwarf planets.'});
PL.word({id:'solar-system',w:'Solar System',say:'SO-ler SIS-tem',room:'6.1',
  mean:'The Sun and everything that goes round it: the eight planets, their moons, and also asteroids, comets and dwarf planets.',
  ex:'Earth is the third planet from the Sun in our Solar System.',
  root:'“Solar” comes from an old word for the Sun. A “system” is a group of parts that belong together. So it means “the Sun’s family”.',
  ur:'نظامِ شمسی',
  formal:'The Solar System is the Sun together with everything that orbits it, held in place by the Sun’s gravity: eight planets and their moons, dwarf planets such as Pluto, a belt of rocky asteroids between Mars and Jupiter, and comets. The planets all orbit in the same direction. The farther a planet is from the Sun, the longer its orbit takes and the more slowly it moves along it.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'pt-solar',name:'The Solar System: planets go round the Sun, and the farther out, the longer the year',world:'space',room:'6.1',
  sum:'Eight planets go round the Sun, held by the Sun’s gravity: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune, in that order outwards. A planet’s year is the time for one lap: 88 days for Mercury, 225 for Venus, 365 for Earth, 687 for Mars, 12 Earth years for Jupiter and 29 for Saturn. In the toy, one Earth year gives Mercury 4.1 laps, Venus 1.6, Mars 0.53, Jupiter 0.08 and Saturn 0.03. The farther out, the longer the year and the slower the planet moves (about 48, 35, 30, 24, 13 and 10 km every second). The toy is a model: perfect circles, Jupiter and Saturn squashed in, planets drawn far too big.',
  dinner:'Which has the longer year, Mars or Venus? How can you tell without looking it up? (Mars. It is farther from the Sun than Venus, and the farther out a planet is, the longer its year.)',
  home:'With a grown-up, make a mini Solar System on the floor. One person stands still as the Sun. Another walks a small circle round them and a third walks a big circle, both at an easy pace. Who takes longer to get round once? Real planets farther out also move more slowly, so the difference is even bigger.'});
NEXT.concept({id:'pt-wander',name:'Planets wander and shine by sunlight, and Venus is the evening star',world:'space',room:'6.1',
  sum:'A planet makes no light of its own. It shines because sunlight bounces off it, so only the half facing the Sun is lit and Venus shows phases like the Moon. Planets wander across the pattern of the stars. Venus and Mercury have rings inside Earth’s ring, so from Earth they never get far from the Sun in the sky (Venus at most 46° and Mercury 23° in the toy). That is why Venus is seen only low after sunset (the evening star) or before sunrise (the morning star). Mars, Jupiter and Saturn have rings outside Earth’s, so they can swing to the far side of the sky and be up at midnight.',
  dinner:'A bright steady light shines low in the west after sunset, evening after evening, and is never up at midnight. What kind of orbit must its planet have? (An orbit inside Earth’s, so the planet always stays near the Sun in our sky: Venus or Mercury.)',
  home:'In a dark room, a grown-up holds a torch as the Sun, and you hold a ball at arm’s length as a planet. Only the half facing the torch is lit. Walk a slow circle round the torch with the ball and watch the lit part change shape. A planet shines in the same way.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'pt-evening-star',c:'pt-wander',
  kid:'Lots of people think the “evening star” is a star. But it is a planet, Venus. Stars make their own light and keep their pattern. Venus only shines because sunlight bounces off it, and it wanders across the stars from night to night.',
  parent:'Your child may think the evening star or morning star is a real star, because of its name.',
  talk:'Ask: “Why do we call Venus the evening star if it is a planet?” (It is bright and shows up in the evening sky, so people long ago took it for a star.)'});
NEXT.misc({id:'pt-own-light',c:'pt-wander',
  kid:'Lots of people think planets make their own light, like stars. But a planet only shines because sunlight bounces off it, the way the Moon does. That is why Venus has a lit half and a dark half, and looks like a crescent through a telescope.',
  parent:'Your child may think planets glow by themselves, like stars.',
  talk:'Ask: “In a dark room, does a ball shine by itself? What happens when a torch lights it?” (It only shines while the torch lights it. Planets are like the ball.)'});
NEXT.misc({id:'pt-far-near',c:'pt-wander',
  kid:'Lots of people think a planet on an outside ring could stay close to the Sun in our sky too, like Venus. But only planets with rings INSIDE Earth’s ring do that. Mars, Jupiter and Saturn can swing right across to the far side of the sky, up at midnight. In the toy, Mars can reach 180° from the Sun.',
  parent:'Your child may think a planet that orbits outside Earth’s orbit can also stay close to the Sun in our sky. Only the planets that orbit inside Earth’s orbit do that.',
  talk:'Ask: “Which planets can we see at midnight, and which only near sunset or sunrise? Why can Venus never be up at midnight?” (Its orbit is inside ours.)'});
NEXT.misc({id:'pt-round-earth',c:'pt-solar',
  kid:'Lots of people think the planets go round the Earth, like the Moon does. But Earth is a planet too. All the planets, Earth included, go round the SUN. Only the Moon goes round the Earth.',
  parent:'Your child may think the planets orbit the Earth.',
  talk:'Ask: “What does the Moon go round? What does the Earth go round? So what is in the middle of the Solar System?” Hold a lamp (the Sun) and walk round it with a ball (the Earth).'});
NEXT.misc({id:'pt-far-fast',c:'pt-solar',
  kid:'Lots of people think the farther a planet is from the Sun, the faster it moves. It is the other way round. The Sun’s pull is weaker far away, so the planets move more slowly: about 48 km every second for Mercury, but only about 10 for Saturn.',
  parent:'Your child may think planets far from the Sun move faster, or take less time to go round, than planets close to it.',
  talk:'Ask: “Two runners go round a track, one on the inside lane and one on the outside lane, at the same speed. Who finishes the lap first? What if the outside one also runs slower?”'});
NEXT.misc({id:'pt-same-year',c:'pt-solar',
  kid:'Lots of people think every planet takes about a year to go round the Sun, like Earth. But a “year” just means one lap, and the laps are very different: 88 days for Mercury, 365 for Earth and 29 Earth years for Saturn.',
  parent:'Your child may think a planet’s year is always about 365 days.',
  talk:'Ask: “If a year on Mercury is 88 days, how many Mercury years go by in one Earth year?” (A bit more than four.)'});
NEXT.misc({id:'pt-moon-planet',c:'pt-solar',
  kid:'Lots of people mix up planets and moons. A planet goes round the Sun. A moon goes round a planet: our Moon goes round the Earth. Earth is a planet, but the Moon is not.',
  parent:'Your child may think the Moon is a planet, or that a planet is a kind of moon.',
  talk:'Ask: “What does the Moon go round? What does the Earth go round? So which one is a planet, and which one is a moon?”'});
NEXT.misc({id:'pt-phase-shadow',c:'pt-wander',
  kid:'Lots of people think the dark part of a crescent is Earth’s shadow. But Earth’s shadow does not reach Venus. The Sun always lights the half of Venus that faces it. From Earth we sometimes see only a thin slice of that lit half, like the phases of the Moon.',
  parent:'Your child may think the crescent shape of Venus (or of the Moon) is made by Earth’s shadow.',
  talk:'Ask: “Hold a ball in front of a lamp. Which half is lit? Can you see all of the lit half from the side?”'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ----------
   The toy is an ORRERY seen from above, with a "view from Earth" strip. It is a MODEL, and the story says so:
   perfect circles in one flat plane; Mercury, Venus, Earth and Mars are drawn at their true shape of distances (0.39, 0.72, 1, 1.52 times Earth's ring),
   Jupiter and Saturn are squashed in to fit; the planets are drawn far too big; the sky strip shows only left and right, not up and down.
   Years are the real ones: 88 d, 225 d, 365 d, 687 d, 12 y (4380 d in the toy), 29 y (10585 d). Table speeds (km every second) are the real averages: 48, 35, 30, 24, 13, 10, 7, 5.
   One Earth year (365 days) takes 8 seconds. After ONE year the laps are: Mercury 4.1, Venus 1.6, Earth 1.0, Mars 0.53, Jupiter 0.08, Saturn 0.03.
   Day 0 ("tonight"): Venus is an evening star 39 degrees east of the Sun and a thin crescent (26 percent lit).
   Sky strip: the Sun is in the middle; evening side (east, right), morning side (west, left); the ends are 180 degrees away (up at midnight).
   Limits: Venus never more than 46 degrees from the Sun (arcsin of 0.72), Mercury 23 degrees (arcsin of 0.39). Mars, Jupiter and Saturn each reach 180 degrees in the first year.
   Starting angles (degrees, counter-clockwise from the right): Mercury 150, Venus -112, Earth -90, Mars 20, Jupiter 130, Saturn 60. */

/* tiny pictures for the prediction buttons: Sun in the middle, Earth's ring, and where the wanderer's ring goes */
function orbIcon(kind){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true">',ring='fill="none" stroke="#9aa6c8" stroke-width="2"';
  if(kind==='in'){
    s+='<circle cx="50" cy="50" r="38" '+ring+'/><circle cx="50" cy="50" r="21" '+ring+'/>'
      +'<circle cx="50" cy="50" r="8" fill="#ffd166" stroke="#e0a82a" stroke-width="2"/>'
      +'<circle cx="50" cy="12" r="6" fill="#4aa3e8"/><circle cx="35" cy="35" r="5" fill="#f2c46d" stroke="#b8923a" stroke-width="1.5"/>';
  }else if(kind==='out'){
    s+='<circle cx="50" cy="50" r="22" '+ring+'/><circle cx="50" cy="50" r="41" '+ring+'/>'
      +'<circle cx="50" cy="50" r="8" fill="#ffd166" stroke="#e0a82a" stroke-width="2"/>'
      +'<circle cx="50" cy="28" r="6" fill="#4aa3e8"/><circle cx="81" cy="24" r="5" fill="#f2c46d" stroke="#b8923a" stroke-width="1.5"/>';
  }else{
    s+='<circle cx="50" cy="58" r="28" '+ring+'/><circle cx="50" cy="58" r="9" fill="#4aa3e8"/>'
      +'<circle cx="74" cy="44" r="5" fill="#f2c46d" stroke="#b8923a" stroke-width="1.5"/>'
      +'<circle cx="86" cy="14" r="8" fill="#ffd166" stroke="#e0a82a" stroke-width="2"/>';
  }
  return s+'</svg>';
}

NEXT.episode({
  id:'space-planets',title:'The Wandering Light',world:'space',scene:'playground',room:'6.1',sky:'dusk',
  concepts:['pt-solar','pt-wander'],
  words:['planet','solar-system'],

  /* 1. the story hook: starts right after Sami's "A wanderer-star?" (end of chapter 3). A problem, not a lecture */
  hook:[
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Close, Sami! The old Greek word is “planetes”, which means wanderer. We say <b>{{planet}}</b>: a big round world that goes round the Sun and wanders across the pattern of the stars.'},
    {who:'noor',face:'smug',say:'The Sun has eight, in order outwards: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. With the Sun, they make the {{solar-system|Solar System}}. So Earth is a wanderer too, Sami. You are riding one without a ticket.'},
    {who:'narrator',say:'Biscuit pressed all four paws on the ground, just in case. Mr Gurgle looked at his feet, then at the sky, then at his feet again. “Hroo.” (Translation: “Nobody asked me if I wanted to live on a wanderer.”)'},
    {who:'sami',face:'wow',say:'EIGHT?! Then which one is OUR light, Khala? And why does it come out at dusk, and never at midnight?'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Good detective questions. My cards say the same every evening. The light sits low in the west, near where the Sun went down. It sets a few hours after the Sun. It is never up at midnight.'},
    {who:'noor',face:'think',say:'My star book says some planets stay close to the Sun in our sky, and some wander right across it. Why would planets be so different?'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'Let us build the answer. This is my orrery, a model of the Solar System. It is made from a bicycle wheel, tin lids and a few of Sami’s old marbles.'},
    {who:'sami',face:'wow',say:'My MARBLES! Those were my lucky ones! ...Oh. So which ring is OUR planet on? Inside Earth’s ring, outside it, or round the Earth like the Moon? Biscuit, you decide!'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'The wandering light always stays close to the Sun in our sky and is never up at midnight. Where does its planet’s ring go in the orrery?',
    c:'pt-wander',truth:'inside',
    opts:[
      {k:'inside',label:'Inside Earth’s ring, nearer the Sun',icon:orbIcon('in')},
      {k:'outside',label:'Outside Earth’s ring, farther away',icon:orbIcon('out'),m:'pt-far-near'},
      {k:'round',label:'Round the Earth, like the Moon',icon:orbIcon('round'),m:'pt-round-earth'}
    ]
  },
  toyTip:'Press RUN to watch one Earth year, and see where Venus is compared with the Sun in the strip. Use the first stepper to pick Mars or Saturn. Try Show the idea. The last table column is km every second.',

  /* 3. the toy: the orrery. See the numbers above.
     The orrery (left) looks down on the Solar System. The table (right) lists every planet's year and speed. The strip (bottom) is the view from Earth:
     the Sun in the middle, evening on the right, morning on the left, and the watched planet as a dot with its lit part facing the Sun.
     RUN moves time on by the chosen number of Earth years (8 seconds each). The farthest-from-the-Sun number and the dotted trail are kept for every planet since "Start again".
     api.ran() fires after a finished run that watched Venus (or after two finished runs). */
  toy:function(api){
    var st=api.state,goBtn;
    var CX=137,CY=145,ER=56,DPS=365/8,DEG=Math.PI/180,GO='▶ RUN';
    var INK='#17395c',CREAM='rgba(255,253,246,.95)',NAVY='#16204a',EDGE='#3b4c8c',MUTE='#46647f',CRM='#fff6dc',GOLD='#ffd166',GREY='#8a8f9c';
    var SX0=18,SX1=502,SXC=260,SY=301,SK=(SX1-SX0)/360;
    var PLN=[
      {nm:'Mercury',yt:'88 days',yr:88,r:.39,col:'#b7aea4',dot:4,v:'48',t0:150},
      {nm:'Venus',yt:'225 days',yr:225,r:.72,col:'#f2c46d',dot:6,v:'35',t0:-112},
      {nm:'Earth',yt:'365 days',yr:365,r:1,col:'#4aa3e8',dot:6,v:'30',t0:-90},
      {nm:'Mars',yt:'687 days',yr:687,r:1.52,col:'#e0583c',dot:5,v:'24',t0:20},
      {nm:'Jupiter',yt:'12 years',yr:4380,r:96/56,col:'#e0a46a',dot:7,v:'13',t0:130},
      {nm:'Saturn',yt:'29 years',yr:10585,r:107/56,col:'#d6c27e',dot:6,v:'10',t0:60},
      {nm:'Uranus',yt:'84 years',v:'7',off:true},
      {nm:'Neptune',yt:'165 years',v:'5',off:true}
    ];
    var WATCH=[0,1,3,4,5];
    ['happy'].forEach(function(f){ART.charSprite('gurgle',f,'');});
    function spr(who,f){var s=ART.charSprite(who,f,'');return s.complete&&s.naturalWidth?s:null;}

    st.w=2;st.yrs=1;st.show=false;st.clock=0;st.cel=0;st.runs=0;st.vRuns=0;
    function wi(){return WATCH[st.w-1];}
    function ang(i,d){return (PLN[i].t0+360*d/PLN[i].yr)*DEG;}
    function pos(i,d){var a=ang(i,d),r=PLN[i].r;return {x:r*Math.cos(a),y:r*Math.sin(a)};}
    function scr(p){return {x:CX+p.x*ER,y:CY-p.y*ER};}
    /* how far from the Sun a planet is in OUR sky, in degrees: positive = east of the Sun = evening side */
    function elong(i,d){
      var E=pos(2,d),Q=pos(i,d),aS=Math.atan2(-E.y,-E.x),aP=Math.atan2(Q.y-E.y,Q.x-E.x),x=(aP-aS)/DEG;
      while(x>180)x-=360;while(x<-180)x+=360;return x;
    }
    /* the fraction of the planet's disc that is lit, as we see it from Earth */
    function litF(i,d){
      var E=pos(2,d),Q=pos(i,d),ax=-Q.x,ay=-Q.y,bx=E.x-Q.x,by=E.y-Q.y,c=(ax*bx+ay*by)/(Math.hypot(ax,ay)*Math.hypot(bx,by));
      return (1+clamp(c,-1,1))/2;
    }
    function lap(i,days){return days/PLN[i].yr;}
    function lp(v){return v>=1?(Math.round(v*10)/10).toFixed(1):(Math.round(v*100)/100).toFixed(2);}
    function bx(e){return SXC+e*SK;}

    function track(force){
      var k,i,e,a,pe,push=force||st.day-st.last>=3;
      for(k=0;k<WATCH.length;k++){
        i=WATCH[k];e=elong(i,st.day);a=Math.abs(e);pe=st.pe[i];
        if(a>st.ex[i])st.ex[i]=a;
        if(pe!==null&&pe*e<0&&a>170&&Math.abs(pe)>170)st.ex[i]=180;      /* it went right past the far side of the sky */
        st.pe[i]=e;
        if(push){st.tr[i].push(e);if(st.tr[i].length>420)st.tr[i].shift();}
      }
      if(push)st.last=st.day;
    }
    function clearAll(){
      st.day=0;st.run=false;st.start=0;st.target=0;st.last=-99;
      st.ex=[0,0,0,0,0,0];st.pe=[null,null,null,null,null,null];st.tr=[[],[],[],[],[],[]];
      if(goBtn)goBtn.innerHTML=GO;
      track(true);
    }
    clearAll();
    api.cleanup=function(){st.run=false;};

    /* what Zara says when a run is over, always with the numbers the toy showed */
    function runMsg(i,far,L){
      var nm=PLN[i].nm,fm=Math.round(far),lim;
      if(PLN[i].r<1){
        lim=Math.round(Math.asin(PLN[i].r)/DEG);
        return nm+' stayed within <b>'+fm+'°</b> of the Sun, on both sides. In the toy it can never go past <b>'+lim+'°</b>, because its ring is inside Earth’s. Laps: <b>'+lp(L)+'</b>. Now watch a planet outside Earth’s ring!';
      }
      if(far>=170)return nm+' swung all the way to <b>180°</b>: the far side of the sky, up at midnight! A planet outside Earth’s ring can go anywhere. Laps: <b>'+lp(L)+'</b>. Now compare it with Venus.';
      return nm+' got to <b>'+fm+'°</b> from the Sun so far. It moves slowly. Laps: <b>'+lp(L)+'</b>. Run more years to see it swing right across the sky.';
    }
    function finish(){
      var i=wi(),L=lap(i,st.target-st.start);
      st.run=false;st.day=st.target;st.cel=2.2;st.runs++;if(i===1)st.vRuns++;
      if(goBtn)goBtn.innerHTML=GO;
      SFX.ding();
      api.say(runMsg(i,st.ex[i],L),'zara');
      if(st.vRuns>=1||st.runs>=2)api.ran({w:i,name:PLN[i].nm,far:st.ex[i],ven:st.ex[1],laps:L,yrs:st.yrs});
    }
    function go(){
      if(st.run){st.run=false;if(goBtn)goBtn.innerHTML=GO;SFX.pop();return;}
      st.run=true;st.start=st.day;st.target=st.day+365*st.yrs;
      if(goBtn)goBtn.innerHTML='⏸ STOP';
      SFX.whoosh();
    }
    function again(){clearAll();SFX.swish();}

    api.stepper('Planet to watch',1,5,2,function(v){st.w=v;SFX.pop();});
    api.stepper('Earth years to run',1,3,1,function(v){st.yrs=v;SFX.pop();});
    goBtn=api.button(GO,go,'go big');
    api.button('↺ Start again',again);
    api.toggle('📐 Show the idea',function(on){st.show=on;SFX.pop();});

    api.onTick(function(dt){
      dt=Math.min(dt,.05);
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.run){
        st.day=Math.min(st.target,st.day+DPS*dt);
        track(false);
        if(st.day>=st.target-1e-6)finish();
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
      return x0+w;
    }
    function drawBack(){
      var g=ctx.createLinearGradient(0,0,0,340);
      g.addColorStop(0,'#1d2650');g.addColorStop(1,'#2b3770');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
    }
    /* a name next to a planet: try eight spots round it and keep the one that is farthest from the other planets, the Sun and the other labels */
    function label(j,s,used){
      var p=scr(pos(j,st.day)),r=PLN[j].dot,av=[{x:CX,y:CY},{x:40,y:244},{x:244,y:238}],k,i,a,x,y,sc,best=null,bs=-1e9,dx,dy,q,hw;
      ctx.font='800 17px Quicksand, sans-serif';hw=ctx.measureText(s).width/2;
      for(i=0;i<6;i++)if(i!==j){q=scr(pos(i,st.day));av.push(q);}
      for(i=0;i<used.length;i++)av.push(used[i]);
      for(k=0;k<8;k++){
        a=k*Math.PI/4;x=p.x+Math.cos(a)*(r+hw+9);y=p.y+Math.sin(a)*(r+16);sc=1e9;
        if(x-hw<10||x+hw>264||y-11<36||y+11>254)sc=-1000;
        for(i=0;i<av.length;i++){dx=(x-av[i].x)*.5;dy=y-av[i].y;sc=Math.min(sc,Math.hypot(dx,dy));}
        if(sc>bs){bs=sc;best={x:x,y:y};}
      }
      txt(s,best.x,best.y+6,17,CRM,'center');
      used.push(best);
    }
    function drawOrrery(){
      var w=wi(),k,i,p,r,toSun,g,E,P,aS,aP,d,lim,L,face,lu;
      panel(6,32,262,226,NAVY,EDGE);
      ctx.save();rr2(6,32,262,226,10);ctx.clip();
      for(k=0;k<26;k++)circ(10+(k*83+17)%250,36+(k*47+29)%214,1+(k%3)*.45,'rgba(255,246,220,.5)');
      for(i=0;i<6;i++){
        ctx.beginPath();ctx.arc(CX,CY,PLN[i].r*ER,0,Math.PI*2);
        ctx.strokeStyle=i===w?'rgba(255,255,255,.8)':'rgba(190,205,255,.3)';ctx.lineWidth=i===w?2.5:1.5;ctx.stroke();
      }
      /* the idea: the two lines of sight from Earth, the angle between them, and the wedge an inside planet can never leave */
      if(st.show){
        E=scr(pos(2,st.day));P=scr(pos(w,st.day));
        aS=Math.atan2(CY-E.y,CX-E.x);aP=Math.atan2(P.y-E.y,P.x-E.x);
        if(PLN[w].r<1){
          lim=Math.asin(PLN[w].r);L=ER*1.35;
          ctx.beginPath();ctx.moveTo(E.x,E.y);ctx.arc(E.x,E.y,L,aS-lim,aS+lim);ctx.closePath();
          ctx.fillStyle='rgba(255,209,102,.2)';ctx.fill();
          line2(E.x,E.y,E.x+Math.cos(aS-lim)*L,E.y+Math.sin(aS-lim)*L,GOLD,2,[5,4]);
          line2(E.x,E.y,E.x+Math.cos(aS+lim)*L,E.y+Math.sin(aS+lim)*L,GOLD,2,[5,4]);
        }
        line2(E.x,E.y,CX,CY,GOLD,3);
        line2(E.x,E.y,P.x,P.y,PLN[w].col,3);
        d=aP-aS;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
        ctx.beginPath();ctx.arc(E.x,E.y,20,aS,aS+d,d<0);ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;ctx.stroke();
      }
      /* the Sun */
      g=ctx.createRadialGradient(CX,CY,2,CX,CY,30);
      g.addColorStop(0,'rgba(255,214,102,.9)');g.addColorStop(1,'rgba(255,214,102,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(CX,CY,30,0,Math.PI*2);ctx.fill();
      circ(CX,CY,9+Math.sin(st.clock*2)*.5,'#ffd166','#f0a82a',2.5);
      /* the planets: the half that faces the Sun is lit */
      for(i=0;i<6;i++){
        p=scr(pos(i,st.day));toSun=Math.atan2(CY-p.y,CX-p.x);r=PLN[i].dot;
        circ(p.x,p.y,r,'#2a3560','rgba(255,255,255,.4)',1);
        ctx.beginPath();ctx.arc(p.x,p.y,r,toSun-Math.PI/2,toSun+Math.PI/2);ctx.closePath();
        ctx.fillStyle=PLN[i].col;ctx.fill();
        if(i===w)circ(p.x,p.y,r+5,null,'#ffffff',2.5);
      }
      lu=[];label(2,'Earth',lu);label(w,PLN[w].nm,lu);
      txt('not to',12,234,17,'rgba(255,246,220,.75)','left');
      txt('scale',12,253,17,'rgba(255,246,220,.75)','left');
      face=st.cel>0?'cheer':'happy';
      k=spr('gurgle',face);
      if(k)ctx.drawImage(k,226,220-(st.cel>0?Math.abs(Math.sin(st.cel*8))*5:0),36,36);
      ctx.restore();
    }
    function drawTable(){
      var i,y0,y,w=wi(),P;
      panel(274,32,240,226,CREAM,'#cfae86');
      txt('Planet',288,52,17,MUTE,'left');
      txt('Year',384,52,17,MUTE,'left');
      txt('km/sec',506,52,17,MUTE,'right');
      for(i=0;i<8;i++){
        P=PLN[i];y0=58+i*22;y=y0+16;
        if(i===w){rr2(280,y0-1,228,21,6);ctx.fillStyle='rgba(255,209,102,.5)';ctx.fill();}
        if(P.off){
          circ(293,y0+10,5.5,null,GREY,2);
          txt(P.nm,304,y,17,GREY,'left');txt(P.yt,384,y,17,GREY,'left');txt(P.v,506,y,17,GREY,'right');
        }else{
          circ(293,y0+10,5.5,P.col,shade2(P.col,-60),1.5);
          txt(P.nm,304,y,17,INK,'left');txt(P.yt,384,y,17,INK,'left');txt(P.v,506,y,17,INK,'right');
        }
      }
      txt('grey: off the picture',288,251,17,MUTE,'left');
    }
    /* a planet disc, with its lit part facing the Sun: frac = how much of the disc is lit */
    function drawPhase(x,y,r,col,frac,lightLeft){
      var c=2*frac-1,rx=Math.abs(c)*r;
      ctx.save();ctx.translate(x,y);if(!lightLeft)ctx.scale(-1,1);
      circ(0,0,r,'#1c2350','rgba(200,212,255,.75)',1.5);
      if(frac>.985){circ(0,0,r,col);}
      else if(frac>.015){
        ctx.beginPath();ctx.arc(0,0,r,-Math.PI/2,Math.PI/2,true);
        if(c<0)ctx.ellipse(0,0,rx,r,0,Math.PI/2,Math.PI*1.5,false);
        else ctx.ellipse(0,0,rx,r,0,Math.PI/2,-Math.PI/2,true);
        ctx.closePath();ctx.fillStyle=col;ctx.fill();
      }
      ctx.restore();
    }
    function tagOf(e){
      var a=Math.abs(e);
      if(a<10)return {t:'in glare',c:GOLD};
      if(a>=120)return {t:'midnight',c:'#9fd0ff'};
      return e>0?{t:'evening',c:'#ffcf7a'}:{t:'morning',c:'#9bd1ff'};
    }
    function drawStrip(){
      var w=wi(),e=elong(w,st.day),a=Math.abs(e),P=PLN[w],x=bx(e),k,g,tr,lt,rt,wl,wr,wt,tg,lim,rad;
      panel(6,260,508,78,NAVY,EDGE);
      lt=P.nm+': '+Math.round(a)+'° from the Sun';
      rt='farthest: '+Math.round(st.ex[w])+'°';
      txt(lt,14,281,17,CRM,'left');
      txt(rt,506,281,17,GOLD,'right');
      ctx.font='800 17px Quicksand, sans-serif';
      wl=ctx.measureText(lt).width;wr=ctx.measureText(rt).width;
      tg=tagOf(e);wt=ctx.measureText(tg.t).width;
      if(14+wl+14+wt<506-wr-8)txt(tg.t,14+wl+14,281,17,tg.c,'left');
      /* the sky band: dark far from the Sun, glowing near it */
      g=ctx.createLinearGradient(SX0,0,SX1,0);
      g.addColorStop(0,'#131838');g.addColorStop(.36,'#262c62');g.addColorStop(.47,'#b76a6a');g.addColorStop(.5,'#f0a868');
      g.addColorStop(.53,'#b76a6a');g.addColorStop(.64,'#262c62');g.addColorStop(1,'#131838');
      rr2(SX0,287,SX1-SX0,28,8);ctx.fillStyle=g;ctx.fill();
      line2(bx(-90),289,bx(-90),313,'rgba(255,255,255,.12)',1.5);line2(bx(90),289,bx(90),313,'rgba(255,255,255,.12)',1.5);
      circ(SXC,SY,8,'#fff3b0','#ffd166',2);
      /* the dotted trail of where this planet has been since Start again */
      tr=st.tr[w];
      for(k=0;k<tr.length;k++)circ(bx(tr[k]),SY,2.4,'rgba(255,255,255,.38)');
      /* the idea: the limit an inside planet can never pass */
      if(st.show){
        if(P.r<1){
          lim=Math.asin(P.r)/DEG;
          line2(bx(lim),289,bx(lim),313,GOLD,2.5,[4,4]);line2(bx(-lim),289,bx(-lim),313,GOLD,2.5,[4,4]);
          txt(Math.round(lim)+'°',bx(lim)+6,308,17,GOLD,'left');txt(Math.round(lim)+'°',bx(-lim)-6,308,17,GOLD,'right');
        }else{
          txt('180°',SX0+6,308,17,GOLD,'left');txt('180°',SX1-6,308,17,GOLD,'right');
        }
      }
      /* the planet, with its phase */
      rad=P.dot+4;
      g=ctx.createRadialGradient(x,SY,2,x,SY,26);
      g.addColorStop(0,w===1||w===4?'rgba(255,243,176,.7)':'rgba(255,243,176,.3)');g.addColorStop(1,'rgba(255,243,176,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,SY,26,0,Math.PI*2);ctx.fill();
      drawPhase(x,SY,rad,P.col,litF(w,st.day),e>0);
      txt('morning sky',18,333,17,'#9bd1ff','left');
      txt('Sun',SXC,333,17,GOLD,'center');
      txt('evening sky',502,333,17,'#ffcf7a','right');
    }
    api.onDraw(function(){
      var w=wi(),x1;
      drawBack();
      x1=chip('Day '+Math.round(st.day),6,24,'left',CREAM,INK,18);
      chip('Watching: '+PLN[w].nm,x1+8,24,'left',CREAM,shade2(PLN[w].col,-90),18);
      chip('Laps: '+lp(lap(w,st.day)),514,24,'right',CREAM,INK,18);
      drawOrrery();
      drawTable();
      drawStrip();
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,head;
      head=p==='inside'?'You guessed <b>inside Earth’s ring</b>, and you were right!':(p==='outside'?'You guessed <b>outside Earth’s ring</b>. Not this time!':'You guessed <b>round the Earth</b>. Not this time!');
      return head+' Venus’s ring is INSIDE Earth’s ring. Seen from Earth, a planet on an inside ring can only get so far from the Sun in our sky. In the toy, Venus never gets past <b>46°</b>.';}},
    {who:'noor',face:'smug',say:'It is like Biscuit running round and round Sami on a short rope. From across the playground she looks to be on his left, then on his right, but never far from him. In the toy, Mercury stays within <b>23°</b>.'},
    {who:'zara',face:'cheer',say:'So our wandering light is <b>Venus</b>, the “evening star”! Months later it shows before sunrise, as the “morning star”. But it is NOT a star. It is a {{planet}} almost as big as Earth, wrapped in thick white cloud.'},
    {who:'sami',face:'wow',say:'But Mars, Jupiter and Saturn are planets too! Why are they not stuck near the Sun?'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Their rings are OUTSIDE Earth’s ring. Earth can pass between them and the Sun. Then they sit on the far side of the sky, up at midnight. In the toy, each reaches 180° within one year. Only inside rings stay close to the Sun.'},
    {who:'noor',face:'think',say:'The table shows each planet’s year: one lap round the Sun, along its {{orbit}}. In one toy year Mercury makes 4.1 laps, Venus 1.6, Mars 0.53 and Saturn only 0.03. The farther out, the longer the year.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'The farther out, the slower a planet moves. Earth goes about 30 km every second ({{speed}} = {{distance}} ÷ {{time}}), Mercury about 48, Saturn about 10. The Sun’s {{gravity}} pulls on every planet and keeps it going round.'},
    {who:'noor',face:'smug',say:'In the toy, Venus on Day 0 was a crescent. A planet shines by bouncing back sunlight, so it has {{phase|phases}} like the Moon. The toy is a model: perfect circles, Jupiter and Saturn drawn too close in, planets drawn far too big.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does Venus not twinkle like the stars?',a:'Twinkling is made by Earth’s air, not by the star. Starlight is a tiny point, so wobbling air makes it blink. A planet is much closer and looks like a tiny disc, so the wobbles smooth out and it shines more steadily. A planet very low in the sky can still shimmer a little.'},
    {q:'But is the Moon a planet?',a:'No. A planet goes round the Sun. The Moon goes round the Earth, so it is a moon. A moon is lit by the Sun too. Earth has one Moon, Mars has two small ones, and Jupiter and Saturn have lots.'},
    {q:'But why do the planets not fly away from the Sun?',a:'The Sun’s {{gravity}} pulls on every planet. Think of a ball on a string that you swing round your head. The string pulls it inwards all the time, so it keeps going round. If the string snapped, the ball would fly off in a straight line. For a planet, gravity is the string.'},
    {q:'But what else is in the Solar System? And what about Pluto?',a:'There are moons, asteroids and comets. Asteroids are lumps of rock, most of them in a belt between Mars and Jupiter. Comets are balls of ice and dust that grow glowing tails near the Sun. Pluto is a dwarf planet: it is much smaller than the eight planets, and other icy worlds are near it. It still belongs to the Solar System.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'pt-solar',uses:['planet'],q:'A big round world that goes round the Sun, like Earth and Venus, is called a ___.',
      bank:['planet',{t:'moon',m:'pt-moon-planet'},{t:'star',m:'pt-evening-star'},'asteroid'],a:'planet',
      why:'A planet is a big round world that goes round the Sun, like Earth and Venus. A moon goes round a planet, not round the Sun. A star makes its own light, and a planet does not. The word planet means wanderer.'},
    {type:'teach',c:'pt-wander',q:'(Biscuit stares at the bright light in the west. “Mrrow? Is it a star, like the others?”) What do you teach her?',
      opts:['No. It is a planet, and it shines by reflecting sunlight',{t:'Yes. It is a star, because people call it the evening star',m:'pt-evening-star'},{t:'No. It is a planet, but it glows by its own light',m:'pt-own-light'}],a:0,
      why:'People call Venus the evening star, but it is a planet. It makes no light of its own: it shines because sunlight bounces off it, as the Moon’s light does. Stars make their own light.'},
    {type:'order',c:'pt-solar',q:'Put these planets in order, starting with the one nearest the Sun.',
      items:['Mercury','Venus','Earth','Mars','Jupiter'],
      why:'From the Sun outwards: Mercury, Venus, Earth, Mars, Jupiter. Then come Saturn, Uranus and Neptune. Earth is the third planet from the Sun, and the table in the toy lists them in this order.'},
    {c:'pt-solar',q:'Which sentence about the planets is true?',
      opts:[{t:'Every planet takes 365 days to go round the Sun',m:'pt-same-year'},{t:'The planets all go round the Earth, as the Moon does',m:'pt-round-earth'},'A planet farther from the Sun has a longer year',{t:'The farther from the Sun, the faster a planet moves',m:'pt-far-fast'}],a:2,
      why:'The farther out a planet is, the longer its lap and the slower it moves, so its year is longer. Mercury takes 88 days, Earth 365 days and Saturn 29 Earth years. All the planets go round the Sun. Only the Moon goes round the Earth.'},
    {type:'num',c:'pt-wander',q:'The Sun sits at 0° in the sky, and a whole circle round the sky is 360°. Mars is OUTSIDE Earth’s ring. When Mars is as far from the Sun in our sky as it can get, how many degrees apart are they?',
      a:180,unit:'degrees',min:0,max:360,step:15,wrong:{'45':'pt-far-near'},
      why:'Mars has its ring outside Earth’s, so Earth can pass between Mars and the Sun. Then Mars is on the opposite side of the sky from the Sun, at 180°. It is up at midnight. Venus cannot do that: its ring is inside ours, so it stays within about 46°.'},
    {c:'pt-wander',q:'Through a telescope, Venus can look like a thin crescent, like a baby Moon. What does that tell us?',
      opts:[{t:'Earth’s shadow covers most of Venus',m:'pt-phase-shadow'},'We see only a thin slice of its sunlit half',{t:'Venus makes its own light, but only a thin slice glows',m:'pt-own-light'}],a:1,
      why:'The Sun always lights the half of Venus that faces it. From Earth we sometimes see only a thin slice of that lit half, like a crescent Moon. Earth’s shadow does not reach Venus, and Venus makes no light of its own.'}
  ],

  /* practice questions for later review: this chapter’s own ideas */
  more:[
    {c:'pt-solar',q:'Scientists imagine a new planet going round the Sun, farther out than Saturn. What would you expect about its year?',opts:[{t:'It is shorter than Saturn’s year of 29 Earth years',m:'pt-far-fast'},'It is longer than Saturn’s year of 29 Earth years',{t:'It is 365 days long, the same as a year on Earth',m:'pt-same-year'}],a:1,why:'The farther out a planet is, the longer its lap and the slower it moves. So its year is longer than Saturn’s.'},
    {type:'num',c:'pt-solar',q:'Earth goes once round the Sun in 365 days. Mars is farther out and takes 687 days. How many days longer is a year on Mars?',a:322,unit:'days',min:0,max:800,step:1,why:'687 − 365 = 322. Mars is farther from the Sun, so one lap takes it longer.'},
    {c:'pt-wander',q:'It is midnight. Aisha sees a bright point high in the sky, on the far side from the Sun. Could it be Venus?',opts:['Yes. Any planet can be on the far side of the sky',{t:'Yes. Venus makes its own light to shine at night',m:'pt-own-light'},'No. Venus never gets far from the Sun in our sky'],a:2,why:'Venus has its ring inside Earth’s ring, so from Earth it always stays fairly near the Sun. A planet on an outside ring could be there.'},
    {c:'pt-wander',q:'A space probe flies round to the side of Mars that faces away from the Sun. What will that side look like?',opts:['Dark, because no sunlight is falling on it',{t:'Bright, because a planet makes its own light',m:'pt-own-light'},{t:'Bright, because planets are a kind of star',m:'pt-evening-star'}],a:0,why:'A planet makes no light of its own. It shines only where sunlight bounces off it.'}
  ],

  /* extra questions used later as spaced warm-ups: they test EARLIER chapters only, and must make sense without the toy */
  recall:[
    {type:'num',c:'sp-speed',uses:['speed','distance'],q:'Sami’s toy rocket flies 6 metres every second. How far does it fly in 4 seconds? Dial the metres.',
      a:24,unit:'metres',min:0,max:40,step:2,wrong:{'10':'sp-add-not-multiply'},
      why:'Distance = speed × time. 6 metres every second for 4 seconds is 6 × 4 = 24 metres. Adding 6 + 4 gives 10, which does not count the four 6-metre steps.'},
    {c:'ss-tilt',q:'It is a cold December night, and Mr Gurgle puffs up his feathers. Sami says: “We are far from the Sun now.” What is the real reason for winter?',
      opts:[{t:'The Earth is much farther from the Sun in December',m:'ss-closer'},'Our half of the Earth is tilted away from the Sun',{t:'The Sun burns less hot in winter than in summer',m:'ss-hotter-sun'}],a:1,
      why:'In December our half of the Earth leans away from the Sun. So the noon Sun is low and the days are short. The Sun does not burn less hot, and the distance hardly changes: Earth is a little closer in early January.'},
    {c:'sd-shadow',uses:['rotation'],q:'At sunset the Sun seems to sink behind the school building. What is really happening?',
      opts:['The Earth turns, so our side of the Earth turns away from the Sun',{t:'The Sun moves round the Earth and drops out of sight',m:'sd-sun-goes-round'},{t:'The Earth goes once round the Sun, which takes one day',m:'sd-orbit-day'}],a:0,
      why:'The Earth makes one rotation every 24 hours. Our side of the Earth turns away from the Sun, so the Sun seems to sink. The Sun does not move round us. One trip round the Sun takes a whole year, not a day.'},
    {c:'hc-materials',uses:['conductor'],q:'On a cold morning Sami touches a metal railing and a wooden bench in the playground. Both stood outside all night. The metal feels colder. Why?',
      opts:[{t:'Metal is really at a lower temperature than wood',m:'hc-metal-colder'},{t:'Wood warms up because it makes its own heat',m:'hc-insulator-makes-heat'},'Metal takes thermal energy from his hand faster'],a:2,
      why:'After a night outside, the metal and the wood are at the same temperature. Metal is a good conductor, so it carries thermal energy away from a warm hand faster, and feels colder. Wood does not make heat of its own.'}
  ],

  gadget:{id:'orrery',name:'Marble Orrery',line:'Back home, Khala Zara hangs the marble orrery on the wall, with a bicycle bell for the Sun. “Eight wanderers, one Sun, and one rule: the farther out, the longer the year. And Sami, the marbles are on loan.”'},

  /* the cliffhanger: leads into chapter 5 ("The Star Next Door"). The telescope is pointed at the evening light only, with a grown-up, never at the Sun. */
  next:{
    beats:[
      {who:'narrator',scene:'station',say:'Case closed: the wandering light is Venus! Next evening, on the station platform with its wide west view, Zara aimed her telescope at the evening light and nowhere else.'},
      {who:'narrator',say:'She stood right beside Sami. A telescope must NEVER point at the Sun: it can hurt eyes in a blink.'},
      {who:'sami',face:'wow',say:'A tiny CRESCENT, like a baby Moon! So Venus makes no light of its own. The SUN is lighting it! ...Mr Gurgle, move your head, it is still MY turn!'},
      {who:'noor',face:'think',say:'A crescent means Venus only bounces sunlight, like the Moon. And that takes us back to my very first question, Sami: the one I asked on the charpai.'},
      {who:'sami',face:'think',say:'The Sun lights a planet millions of kilometres away?! Khala... so what IS the Sun?'}
    ],
    teaser:'Next: so what IS the Sun?'
  }
});
})();
