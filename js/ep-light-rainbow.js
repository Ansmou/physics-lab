/* Physics Lab: chapter 4 of "The Case of the Rainbow Spanner", "The Rainbow in the Glass" (dispersion, spectrum, prism).
   World 3 "Waves, Light & Sound", room 3.2. This chapter SOLVES the rainbow mystery. Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'dispersion',w:'dispersion',say:'dis-PER-zhun',room:'3.2',mean:'When white light splits into its colours, because glass or water bends each colour by a different amount.',ex:'Dispersion turned the white beam into a rainbow.',root:'From the Latin "dispergere", which means "to scatter". The colours are scattered apart.',ur:'انتشارِ نور',formal:'Dispersion is the splitting of white light into its different colours. It happens because each colour (each wavelength) is refracted by a slightly different amount. Violet is bent the most and red the least.'});
PL.word({id:'spectrum',w:'spectrum',say:'SPEK-trum',room:'3.2',mean:'The band of colours that white light splits into: red, orange, yellow, green, blue, indigo and violet, always in that order.',ex:'Sami counted seven colours in the spectrum on the wall.',root:'From the Latin "spectrum", which means "something you can see". Think of spectacles and a spectator.',ur:'طیف',formal:'A spectrum is the band of colours made when white light is dispersed: red, orange, yellow, green, blue, indigo, violet. The colours we can see are only a small part of the whole electromagnetic spectrum.'});
PL.word({id:'prism',w:'prism',say:'PRIZ-um',room:'3.2',mean:'A block of clear glass with flat sides that lean towards each other, often shaped like a triangle. It can split white light into a rainbow.',ex:'A glass prism turns a beam of white light into a rainbow.',root:'From the Greek "prisma", which means "something sawn off". A prism looks like a piece sawn off a long block.',ur:'منشور',formal:'A prism is a block of transparent material, usually glass, with flat faces that are not parallel. Light is refracted at each face. Because the faces lean towards each other, the bends add up and white light is dispersed into a spectrum.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'lr-disperse',name:'Dispersion: white light splits into a spectrum',world:'wave',room:'3.2',
  sum:'White light is a mixture of colours. When it is refracted in glass or water, each colour bends by a different amount: red the least and violet the most. So the colours spread out into a band called the spectrum. A prism does this, and so do raindrops in a rainbow.',
  dinner:'A prism turns white sunlight into a rainbow, and the colours always come in the same order. Why? (Each colour bends by a different amount: red the least and violet the most.)',
  home:'Stand a clear glass of water on a sunny windowsill, with a sheet of white paper on the floor nearby. Move the glass a little until a small rainbow lands on the paper. Never look straight at the Sun, and never shine shiny things into anyone’s eyes.'});
NEXT.concept({id:'lr-mystery',name:'The colours were already in the light',world:'wave',room:'3.2',
  sum:'The glass of water on the windowsill worked like a prism. Sunlight, aimed by the shiny spanner, went in, bent and spread out, and landed as a spectrum on the wall. The spanner and the wall did not make the colours: they were already inside white sunlight. Red light alone just bends.',
  dinner:'Sami says the glass MAKES the colours. How could we test that? (Send only red light through the prism. If the glass made colours, we would see a rainbow. We only see one bent red spot.)',
  home:'In a dark room, a grown-up helps you shine a torch through a clear glass of water onto a white wall. Never shine it into anyone’s eyes. You may see a faint band of colours. Cover the torch with red cellophane: only a red patch is left.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'lr-prism-makes',c:'lr-mystery',
  kid:'Lots of people think the glass makes the colours, like paint. But the colours were already hiding inside white light. The glass only bends each colour by a different amount, so they spread out where we can see them.',
  parent:'Your child thinks a prism, a glass of water or a shiny spanner creates the colours. In fact it splits colours that were already in white light.',
  talk:'Ask: “If the glass made the colours, what would red light alone do in it?” Make a guess. Then try a torch with red cellophane and see.'});
NEXT.misc({id:'lr-red-most',c:'lr-disperse',
  kid:'Lots of people think red bends the most, because it comes first in the rainbow. But violet bends the MOST and red bends the LEAST. That is why red sits at one end of the spectrum and violet at the other.',
  parent:'Your child thinks red light bends the most in a prism. In fact violet bends the most and red the least.',
  talk:'Look at a picture of a prism and ask: “Which colour is bent furthest from the straight path? Which is closest to it?”'});
NEXT.misc({id:'lr-colour-on-hit',c:'lr-disperse',
  kid:'Lots of people think light has no colour until it hits something. But white sunlight already has every colour mixed inside it. A prism does not add them. It only pulls them apart so we can see them.',
  parent:'Your child thinks light is colourless until it lands on an object, instead of seeing white light as a mixture of colours.',
  talk:'Ask: “Is sunlight really just plain white? What do we see when it goes through a glass of water onto a wall?”'});
NEXT.misc({id:'lr-single-splits',c:'lr-mystery',
  kid:'Lots of people think red light would split into a rainbow too. But a prism can only spread out colours that are in the light. Red light has just one colour, so the prism only bends it. It stays red.',
  parent:'Your child thinks any light, even a single colour, splits into a rainbow in a prism.',
  talk:'Ask: “White light has seven colours hiding in it. How many colours does red light have? So how many spots can the prism make?”'});
NEXT.misc({id:'lr-rain-only',c:'lr-disperse',
  kid:'Lots of people think rainbows need rain. But drops of water, a glass of water or a prism can all make one when the Sun shines through them. A garden hose spray or a waterfall mist works too. Rain is only one way.',
  parent:'Your child thinks rainbows can only come from rain, rather than from sunlight passing through any water drops or glass.',
  talk:'On a sunny day, spray a fine mist from a hose with your back to the Sun. Ask: “Where did the rainbow come from? Was there any rain?”'});
NEXT.misc({id:'lr-shiny-splits',c:'lr-mystery',
  kid:'Lots of people think a shiny thing splits light because it sparkles. But a shiny surface only bounces light, and white light stays white. The splitting happens inside glass or water, where the light bends.',
  parent:'Your child thinks a shiny object, like a mirror or a polished spanner, splits light into colours. A flat shiny surface only reflects it.',
  talk:'Flash a small mirror onto a wall (never at anyone’s eyes). Ask: “What colour is the spot? Did the mirror add any colours?”'});

/* ---------- the optics: one set of numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var BY=112,PXX=68,GX0=0,GY0=44,FX=132,SX=406,CY0=46,CY1=296;   /* beam height, where the spanner bounces the sunbeam, where the sunbeam comes in, filter, screen */
var DEG=Math.PI/180;
var CN=[
  {k:'red',n:'Red',c:[255,45,35]},{k:'orange',n:'Orange',c:[255,140,20]},{k:'yellow',n:'Yellow',c:[255,232,40]},
  {k:'green',n:'Green',c:[45,225,80]},{k:'blue',n:'Blue',c:[50,140,255]},{k:'indigo',n:'Indigo',c:[90,70,230]},{k:'violet',n:'Violet',c:[175,80,245]}
];
var N_GLASS=[1.50,1.52,1.54,1.56,1.58,1.60,1.62];                 /* how strongly glass bends each colour (the toy spreads them more than real glass) */
var N_WATER=[1.330,1.357,1.383,1.410,1.437,1.463,1.490];          /* water bends light less than glass does */
var FIDX={2:0,3:3,4:6};                                            /* colour filters: red, green, violet */
function rotp(p,c,th){var x=p[0]-c[0],y=p[1]-c[1],cs=Math.cos(th),sn=Math.sin(th);return [c[0]+x*cs-y*sn,c[1]+x*sn+y*cs];}
function triangle(cx,cy,s,deg){
  var R=s/Math.sqrt(3),th=deg*DEG,c=[cx,cy];
  return [rotp([cx,cy-R],c,th),rotp([cx-s/2,cy+R/2],c,th),rotp([cx+s/2,cy+R/2],c,th)];   /* apex, base left, base right */
}
function rectangle(cx,cy,w,h,deg){
  var th=deg*DEG,c=[cx,cy];
  return [[cx-w/2,cy-h/2],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx-w/2,cy+h/2]].map(function(p){return rotp(p,c,th);});
}
/* a second prism, turned upside down and set just behind the first (the point-mirror of the first one) */
function twoPrisms(cx,cy,s,deg,gap){
  var T=triangle(cx,cy,s,deg),A=T[0],C=T[1],B=T[2],ex=B[0]-A[0],ey=B[1]-A[1],L=Math.hypot(ex,ey),nx=ey/L,ny=-ex/L;
  if(nx<0){nx=-nx;ny=-ny;}
  var kx=A[0]+B[0]+gap*nx,ky=A[1]+B[1]+gap*ny;
  return [T,[[kx-A[0],ky-A[1]],[kx-B[0],ky-B[1]],[kx-C[0],ky-C[1]]]];
}
var SHAPES={
  1:{k:'window',nm:'Window glass',N:N_GLASS,polys:[rectangle(265,112,34,120,35)]},
  2:{k:'water',nm:'Glass of water',N:N_WATER,polys:[[[203,52],[327,52],[279,172],[251,172]]]},
  3:{k:'prism',nm:'Glass triangle',N:N_GLASS,polys:[triangle(265,122,92,18)]},
  4:{k:'two',nm:'Two triangles',N:N_GLASS,polys:twoPrisms(228,120,92,18,10)}
};
function edgesOf(poly){
  var cx=0,cy=0;poly.forEach(function(p){cx+=p[0];cy+=p[1];});cx/=poly.length;cy/=poly.length;
  return poly.map(function(p,i){
    var q=poly[(i+1)%poly.length],ex=q[0]-p[0],ey=q[1]-p[1],L=Math.hypot(ex,ey),nx=ey/L,ny=-ex/L;
    if(nx*((p[0]+q[0])/2-cx)+ny*((p[1]+q[1])/2-cy)<0){nx=-nx;ny=-ny;}
    return {a:p,b:q,n:[nx,ny]};
  });
}
function nearest(o,d,edges){
  var best=null;
  edges.forEach(function(E){
    var ex=E.b[0]-E.a[0],ey=E.b[1]-E.a[1],den=d[0]*ey-d[1]*ex;if(Math.abs(den)<1e-9)return;
    var wx=E.a[0]-o[0],wy=E.a[1]-o[1],t=(wx*ey-wy*ex)/den,u=(wx*d[1]-wy*d[0])/den;
    if(t>1e-4&&u>=0&&u<=1&&(!best||t<best.t))best={t:t,E:E};
  });
  return best;
}
/* Snell's law in vector form. N points against the ray. Returns null for total internal reflection. */
function bendRay(d,N,eta){
  var c=-(d[0]*N[0]+d[1]*N[1]),k=1-eta*eta*(1-c*c);
  if(k<0)return null;
  var f=eta*c-Math.sqrt(k);
  return [eta*d[0]+f*N[0],eta*d[1]+f*N[1]];
}
/* follow one colour from the spanner, through every piece of glass, to the screen */
function trace(polys,n){
  var o=[PXX,BY],d=[1,0],pts=[[PXX,BY]],inside=-1,all=polys.map(edgesOf),it,h,hp,ts,on,nd;
  for(it=0;it<14;it++){
    h=null;hp=-1;
    if(inside>=0){h=nearest(o,d,all[inside]);hp=inside;}
    else all.forEach(function(es,pi){var q=nearest(o,d,es);if(q&&(!h||q.t<h.t)){h=q;hp=pi;}});
    ts=d[0]>1e-6?(SX-o[0])/d[0]:1e9;
    if(!h||ts<h.t)break;
    o=[o[0]+d[0]*h.t,o[1]+d[1]*h.t];pts.push([o[0],o[1]]);on=h.E.n;
    if(inside<0){nd=bendRay(d,on,1/n);if(!nd)break;d=nd;inside=hp;}
    else{
      nd=bendRay(d,[-on[0],-on[1]],n);
      if(nd){d=nd;inside=-1;}
      else{var dn=d[0]*on[0]+d[1]*on[1];d=[d[0]-2*dn*on[0],d[1]-2*dn*on[1]];}
    }
  }
  ts=d[0]>1e-6?(SX-o[0])/d[0]:0;
  pts.push([o[0]+d[0]*ts,o[1]+d[1]*ts]);
  return {pts:pts,ang:Math.atan2(d[1],d[0])/DEG,y:pts[pts.length-1][1]};
}
var TR={};
[1,2,3,4].forEach(function(o){TR[o]=SHAPES[o].N.map(function(n){return trace(SHAPES[o].polys,n);});});
function bendDeg(o,i){return Math.round(Math.abs(TR[o][i].ang));}
var P_R=bendDeg(3,0),P_V=bendDeg(3,6),W_R=bendDeg(2,0),W_V=bendDeg(2,6);   /* red and violet bends in the prism and in the glass of water */
function plen(pts){var s=0,i;for(i=1;i<pts.length;i++)s+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return s;}

/* tiny pictures for the prediction buttons */
function icoSpanner(){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-30 50 52)"><rect x="34" y="42" width="52" height="14" rx="7" fill="#c9d2da" stroke="#6b7480" stroke-width="3"/><circle cx="30" cy="49" r="15" fill="#c9d2da" stroke="#6b7480" stroke-width="3"/><rect x="10" y="44" width="16" height="10" fill="#fff6dc"/><rect x="40" y="45" width="40" height="3" rx="1.5" fill="#fff" opacity=".8"/></g><path d="M78 16 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ffd166"/></svg>';
}
function icoWindow(){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="14" width="68" height="72" rx="5" fill="#cfe9f6" stroke="#8a5530" stroke-width="6"/><path d="M50 16 V84 M18 50 H82" stroke="#8a5530" stroke-width="5"/><path d="M24 24 L34 24 L24 38Z M56 60 L68 60 L56 76Z" fill="#fff" opacity=".7"/></svg>';
}
function icoGlass(){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 22 H80 L68 86 H32Z" fill="#9fd4f2" stroke="#5a8fb0" stroke-width="5" stroke-linejoin="round"/><path d="M20 22 H80" stroke="#e6f6ff" stroke-width="5"/><path d="M28 40 Q40 34 50 40 T72 40" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/><circle cx="44" cy="62" r="3.5" fill="#fff" opacity=".7"/><circle cx="56" cy="52" r="2.5" fill="#fff" opacity=".7"/></svg>';
}

NEXT.episode({
  id:'light-rainbow',title:'The Rainbow in the Glass',world:'wave',room:'3.2',scene:'library',
  concepts:['lr-disperse','lr-mystery'],
  words:['dispersion','spectrum','prism'],

  /* 1. the story hook: picks up at the glass of water on the windowsill. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'Everyone crowded round the library windowsill. Golden evening light slid sideways through Mr Gurgle’s glass of water, and the tiny rainbow glowed on the wall beside it. (Look at the wall, never straight at the Sun!)'},
    {who:'sami',face:'think',say:'Khala’s spanner is in her hand, nowhere near this light. So the spanner is NOT making this rainbow. Is it?'},
    {who:'noor',face:'smug',say:'The spanner aimed the sunlight at the wall before, remember? Shiny things do strange tricks. My suspects: the spanner, the window and the wall. I read nine books about rainbows. None mention a pigeon’s glass.'},
    {who:'narrator',say:'Biscuit pounced on the red stripe on the wall. Her paw landed on plain wall. Mr Gurgle stood in front of his glass and spread both wings. “Hroo.” It was HIS glass, and he was not a suspect.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'Four suspects, then: the spanner, the window, the wall and the glass of water. We test them in the quiet corner by the shelves. Rule one: look at the wall, never at the Sun. Rule two: never flash a shiny thing at eyes.'},
    {who:'zara',face:'happy',holds:{zara:'mug'},say:'A thin sunbeam comes through a gap in the curtain and bounces off my spanner. Then it can go through a window pane, a glass of water, or a glass triangle. The wall at the end is plain.'},
    {who:'sami',face:'worry',say:'But sunlight is WHITE! Where would seven colours come from? Which suspect is playing tricks? And what is it doing to the light?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara tests the suspects one by one. Which one will split the white sunbeam into a rainbow on the screen?',
    c:'lr-mystery',truth:'water',
    opts:[
      {k:'spanner',label:'Shiny spanner',icon:icoSpanner(),m:'lr-shiny-splits'},
      {k:'window',label:'Window glass',icon:icoWindow()},
      {k:'water',label:'Glass of water',icon:icoGlass()}
    ]
  },
  toyTip:'Press GO, then swap the glass, add a colour filter (coloured plastic), and switch on Show the rays.',

  /* 3. the toy: a dark corner. A sunbeam bounces off the spanner, passes through a colour filter and a piece of glass, and lands on a screen.
     The beam is followed with real Snell's law (the toy spreads the colours more than real glass, so we can see them). */
  toy:function(api){
    var st=api.state;
    var SPEED=560,TGLOW=.35,THOLD=.9,CARDW=516-SX;
    var FNAME=['','white','red','green','violet'];
    var FFILL={2:'rgba(235,60,55,.8)',3:'rgba(55,205,95,.8)',4:'rgba(165,85,245,.8)'};
    ['happy','wow','think','cheer'].forEach(function(f){ART.charSprite('biscuit',f,'');});
    st.f=1;st.o=3;st.show=false;st.clock=0;st.cel=0;st.runs=0;
    st.sawSpec=false;st.sawSingle=false;st.sawFlat=false;st.sawTwo=false;st.sawWater=false;st.sawPrism=false;
    function reset(){st.mode='idle';st.t=0;st.set=null;}
    reset();
    api.cleanup=function(){reset();};

    /* everything the run needs: the white part of the path, each colour's path, and where they land on the screen */
    function makeSet(){
      var idx=st.f===1?[0,1,2,3,4,5,6]:[FIDX[st.f]];
      var pre=st.f===1?[[GX0,GY0],[PXX,BY]]:[[GX0,GY0],[PXX,BY],[FX,BY]];
      var rays=idx.map(function(i){
        var tr=TR[st.o][i],pts=st.f===1?tr.pts:[[FX,BY]].concat(tr.pts.slice(1));
        return {i:i,pts:pts,len:plen(pts),ang:tr.ang,y:tr.y,c:CN[i].c};
      });
      var Lpre=plen(pre),Lmax=0,lo=rays[0],hi=rays[0];
      rays.forEach(function(r){if(r.len>Lmax)Lmax=r.len;if(r.y<lo.y)lo=r;if(r.y>hi.y)hi=r;});
      var sp=rays.length>1?(hi.y-lo.y)/(rays.length-1):0;
      return {rays:rays,pre:pre,Lpre:Lpre,tA:(Lpre+Lmax)/SPEED,hw:sp>2.5?Math.min(sp*1.1,10):7,lo:lo,hi:hi};
    }
    function isSpec(){return st.f===1&&(st.o===2||st.o===3);}
    function cap1(s){return s.charAt(0).toUpperCase()+s.slice(1);}
    function result(){
      var S=st.set,o=st.o,f=st.f,nm=FNAME[f],b=Math.round(Math.abs(S.lo.ang));
      if(isSpec()){
        var r=Math.round(Math.abs(TR[o][0].ang)),v=Math.round(Math.abs(TR[o][6].ang));
        return {cap:'White in, rainbow out! Red bent '+r+'°, violet '+v+'°',stat:'A rainbow!',
          say:'<b>White in, rainbow out!</b> The beam spread out into 7 colours. Red bent just '+r+'°, but violet bent '+v+'°. Which colour bends more?'};
      }
      if(f===1&&o===1)return {cap:'Window glass: the beam stays white',stat:'Still white',
        say:'Window glass: the beam bends in, then bends back out, and leaves white. No rainbow from a window! Try the glass of water or the glass triangle.'};
      if(f===1)return {cap:'Second triangle: the colours join up again',stat:'White again!',
        say:'The second glass triangle, upside down, bends the colours back together. A white spot, with a hint of colour at the edges. They were in the light all along!'};
      if(o===2||o===3)return {cap:cap1(nm)+' light alone: one spot, bent '+b+'°',stat:'One colour only',
        say:'<b>'+cap1(nm)+'</b> light alone makes just ONE '+nm+' spot, bent '+b+'°. No rainbow! The glass can only spread out colours that are in the beam.'};
      if(o===1)return {cap:cap1(nm)+' light alone: one '+nm+' spot',stat:'One colour only',
        say:cap1(nm)+' light through window glass: one '+nm+' spot, still '+nm+'. The window does not make colours either.'};
      return {cap:cap1(nm)+' light alone: one '+nm+' spot',stat:'One colour only',
        say:cap1(nm)+' light through two triangles: one '+nm+' spot. There was only one colour to join up.'};
    }
    function go(){
      if(st.mode==='run')return;
      st.set=makeSet();st.mode='run';st.t=0;SFX.whoosh();
    }
    function finish(){
      var spec=isSpec(),single=st.f!==1,R;
      st.mode='done';st.runs++;st.cel=2;R=result();st.res=R;
      if(spec){st.sawSpec=true;if(st.o===2)st.sawWater=true;else st.sawPrism=true;}
      if(single&&(st.o===2||st.o===3))st.sawSingle=true;
      if(st.f===1&&st.o===1)st.sawFlat=true;
      if(st.f===1&&st.o===4)st.sawTwo=true;
      if(spec)SFX.sparkle();else if(single)SFX.ok();else SFX.ding();
      api.say(R.say,'zara');
      if(st.sawSpec)api.ran({obj:SHAPES[st.o].k,filter:FNAME[st.f],spec:spec,runs:st.runs,sawSpec:st.sawSpec,sawSingle:st.sawSingle,sawFlat:st.sawFlat,sawTwo:st.sawTwo,sawWater:st.sawWater,sawPrism:st.sawPrism});
    }
    api.stepper('Colour filter',1,4,1,function(v){st.f=v;reset();SFX.pop();});
    api.stepper('Glass in the beam',1,4,3,function(v){st.o=v;reset();SFX.pop();});
    api.button('🔦 GO!',go,'go big');
    api.toggle('📐 Show the rays',function(on){st.show=on;SFX.pop();});

    api.onTick(function(dt){
      st.clock+=dt;
      if(st.cel>0)st.cel-=dt;
      if(st.mode==='run'){
        st.t+=dt;
        if(st.t>=st.set.tA+TGLOW+THOLD)finish();
      }
    });

    /* ---------- drawing ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+18,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      rr2(x0,y-size,w,size+10,9);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+3,size,fg,'center');
    }
    function polyPath(p){var i;ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();}
    function pathTo(pts,s){
      var left=s,i,a,b,L;
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
      for(i=1;i<pts.length&&left>0;i++){
        a=pts[i-1];b=pts[i];L=Math.hypot(b[0]-a[0],b[1]-a[1]);
        if(left>=L){ctx.lineTo(b[0],b[1]);left-=L;}
        else{ctx.lineTo(a[0]+(b[0]-a[0])*left/L,a[1]+(b[1]-a[1])*left/L);left=0;}
      }
      ctx.stroke();
    }
    function rgba(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')';}
    function drawGlass(){
      var o=st.o,sh=SHAPES[o],i,p;
      if(o===2){
        p=sh.polys[0];polyPath(p);ctx.fillStyle='rgba(90,170,232,.42)';ctx.fill();
        ctx.lineJoin='round';ctx.strokeStyle='rgba(225,244,255,.95)';ctx.lineWidth=4;ctx.stroke();
        ctx.beginPath();ctx.ellipse(265,52,62,7,0,0,7);ctx.fillStyle='rgba(225,244,255,.35)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2.5;ctx.stroke();
        ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(222,76);ctx.lineTo(240,150);ctx.stroke();
        circ(262,148,3.5,'rgba(255,255,255,.55)');circ(272,128,2.5,'rgba(255,255,255,.55)');circ(286,152,3,'rgba(255,255,255,.5)');
        return;
      }
      for(i=0;i<sh.polys.length;i++){
        p=sh.polys[i];polyPath(p);ctx.fillStyle=o===1?'rgba(185,225,248,.26)':'rgba(190,228,248,.32)';ctx.fill();
        ctx.lineJoin='round';ctx.strokeStyle='rgba(215,242,255,.95)';ctx.lineWidth=3.5;ctx.stroke();
        line2(p[0][0]+(p[1][0]-p[0][0])*.12+4,p[0][1]+(p[1][1]-p[0][1])*.12+4,p[0][0]+(p[1][0]-p[0][0])*.5+4,p[0][1]+(p[1][1]-p[0][1])*.5+4,'rgba(255,255,255,.55)',3);
      }
    }
    function drawSpanner(){
      ctx.save();ctx.translate(65.7,117.5);ctx.rotate(22.5*DEG);
      ctx.fillStyle='rgba(0,0,0,.28)';rr2(-33,-3,72,14,7);ctx.fill();
      var g=ctx.createLinearGradient(0,-6,0,6);g.addColorStop(0,'#f4f7fa');g.addColorStop(.5,'#b9c3cd');g.addColorStop(1,'#8996a3');
      ctx.fillStyle=g;rr2(-34,-6,72,12,6);ctx.fill();
      ctx.beginPath();ctx.arc(-38,0,13,0,7);ctx.fillStyle=g;ctx.fill();
      ctx.fillStyle='#23294a';ctx.fillRect(-54,-4,17,8);
      ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,-3.5);ctx.lineTo(30,-3.5);ctx.stroke();
      ctx.restore();
    }
    function drawFilter(){
      if(st.f===1){
        ctx.setLineDash([5,4]);rr2(FX-7,BY-27,14,54,6);ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([]);
        return;
      }
      line2(FX,BY-27,FX,BY-46,'#d9c9a0',4);
      rr2(FX-7,BY-27,14,54,6);ctx.fillStyle=FFILL[st.f];ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2.5;ctx.stroke();
    }
    function drawRays(S,front){
      var i,r,s,c,lit;
      ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
      /* the white part: the sunbeam, the spanner, and the beam up to the filter */
      ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=11;pathTo(S.pre,front);
      ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=3.4;pathTo(S.pre,front);
      s=front-S.Lpre;
      if(s>0){
        for(i=0;i<S.rays.length;i++){
          r=S.rays[i];c=r.c;lit=S.rays.length>1?.8:1;
          ctx.strokeStyle=rgba(c,.07);ctx.lineWidth=10;pathTo(r.pts,s);
          ctx.strokeStyle=rgba(c,lit);ctx.lineWidth=3.6;pathTo(r.pts,s);
        }
      }
      ctx.globalCompositeOperation='source-over';
    }
    /* the light on the screen: every ray adds its colour, so overlapping colours really do add up to white */
    function drawSpots(S,g){
      var y,i,k,rr=0,gg=0,bb=0,mx,hw=S.hw,d,ry;
      for(y=CY0+4;y<CY1-4;y+=2){
        rr=0;gg=0;bb=0;
        for(i=0;i<S.rays.length;i++){
          ry=S.rays[i];d=Math.abs(y+1-ry.y);
          k=Math.max(0,Math.min(1,(hw-d)/(hw*.6)));
          rr+=ry.c[0]*k;gg+=ry.c[1]*k;bb+=ry.c[2]*k;
        }
        rr=Math.min(255,rr);gg=Math.min(255,gg);bb=Math.min(255,bb);
        mx=Math.max(rr,gg,bb);
        if(mx<10)continue;
        ctx.globalAlpha=mx/255*g;ctx.fillStyle='rgb('+Math.round(rr*255/mx)+','+Math.round(gg*255/mx)+','+Math.round(bb*255/mx)+')';
        ctx.fillRect(SX+3,y,CARDW-6,2);
      }
      ctx.globalAlpha=1;
    }
    function pill(y,col,txt0,fg){
      var w=54,x0=516-6-w;
      rr2(x0,y-11,w,22,10);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;ctx.stroke();
      txt(txt0,x0+w/2,y+6,17,fg||'#ffffff','center');
    }
    function drawPills(S){
      var a,b,ya,yb,two=S.rays.length>1&&S.hi.y-S.lo.y>14;
      function col(r){return 'rgb('+r.c[0]+','+r.c[1]+','+r.c[2]+')';}
      if(two){
        a=S.lo;b=S.hi;ya=clamp(a.y,CY0+16,CY1-16);yb=clamp(b.y,CY0+16,CY1-16);
        if(yb-ya<26){var m=(ya+yb)/2;ya=m-13;yb=m+13;}
        pill(ya,col(a),Math.round(Math.abs(a.ang))+'°','#ffffff');pill(yb,col(b),Math.round(Math.abs(b.ang))+'°','#ffffff');
      }else{
        a=S.rays[0];
        if(S.rays.length>1)pill(clamp((S.lo.y+S.hi.y)/2,CY0+16,CY1-16),'#f4f1e6',Math.round(Math.abs(a.ang))+'°','#3a2a1c');
        else pill(clamp(a.y,CY0+16,CY1-16),col(a),Math.round(Math.abs(a.ang))+'°','#ffffff');
      }
    }
    api.onDraw(function(){
      var S=st.set,j,front=0,glow=0,face,sp,bounce,cap,stat,beam;
      /* the dark corner: a dim board with little peg holes */
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#1a2140');g.addColorStop(1,'#272f58');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='rgba(255,255,255,.07)';
      for(j=0;j<260;j++)ctx.fillRect(18+(j%20)*26,52+Math.floor(j/20)*21,3,3);
      if(S){
        if(st.mode==='done'){front=1e6;glow=1;}
        else{front=st.t*SPEED;glow=clamp((st.t-S.tA)/TGLOW,0,1);}
      }
      /* the screen (the wall) */
      rr2(SX,CY0,CARDW,CY1-CY0,10);ctx.fillStyle='#434971';ctx.fill();ctx.strokeStyle='#9aa2d6';ctx.lineWidth=3;ctx.stroke();
      txt('Wall',SX+CARDW/2,CY1-8,17,'rgba(255,255,255,.55)','center');
      /* the glass, the filter and the spanner */
      drawGlass();drawFilter();drawSpanner();
      txt('Spanner',60,162,17,'#e9ecff','center');
      txt('Sunbeam',26,60,17,'#ffe9a8','left');
      /* the idea: the dashed line shows where the beam goes with no glass, and a scale shows where each colour lands */
      if(st.show){
        line2(PXX,BY,SX,BY,'rgba(255,255,255,.55)',2.5,[8,7]);
        for(j=0;j<7;j++)circ(SX-1,clamp(TR[st.o][j].y,CY0+8,CY1-8),5,'rgb('+CN[j].c.join(',')+')','rgba(255,255,255,.85)',1.5);
      }
      if(S){
        drawRays(S,front);
        if(glow>0)drawSpots(S,glow);
        if(st.show&&glow>.6)drawPills(S);
      }else{
        line2(GX0,GY0,PXX,BY,'rgba(255,255,255,.3)',2.5,[7,7]);
        line2(PXX,BY,SX,BY,'rgba(255,255,255,.3)',2.5,[7,7]);
      }
      /* the spark where the spanner bounces the sunbeam */
      circ(PXX,BY,5+(S?2+Math.sin(st.clock*9)*1.5:0),S?'rgba(255,255,255,.95)':'rgba(255,255,255,.4)');
      /* labels */
      chip(SHAPES[st.o].nm,265,206,'center','rgba(255,246,220,.95)','#3a2418',17);
      beam=st.f===1?'Beam: white':'Beam: '+FNAME[st.f]+' only';
      chip(beam,8,27,'left','rgba(255,246,220,.95)','#3a2418',19);
      if(st.mode==='idle')stat='Press GO!';
      else if(st.mode==='run')stat='Light on its way…';
      else stat=st.res.stat;
      chip(stat,512,27,'right','rgba(255,246,220,.95)',st.mode==='done'?'#2e8a4f':'#17395c',19);
      /* Biscuit watches */
      face=st.mode==='done'?(isSpec()?'wow':'cheer'):(st.mode==='run'?'think':'happy');
      bounce=st.cel>0?Math.abs(Math.sin(st.cel*9))*6:0;
      sp=ART.charSprite('biscuit',face,'');
      if(sp.complete&&sp.naturalWidth)ctx.drawImage(sp,8,250-bounce,44,44);
      /* one line at the bottom */
      if(st.mode==='done')cap=st.res.cap;
      else if(st.mode==='run')cap='Watch where the light goes';
      else cap=st.show?'Dashed line: the way with no glass':'Press GO to light the sunbeam';
      txt(cap,260,334,17,'#d6dcff','center');
    });
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,nm={spanner:'shiny spanner',window:'window glass',water:'glass of water'}[p]||'glass of water';
      var head=p==='water'?'You guessed the <b>glass of water</b>, and you were right! ':'You guessed the <b>'+nm+'</b>. Not this time! ';
      return head+'The beam was still white after the spanner and after the window glass. The glass of water turned it into 7 colours.'+(p==='water'?'':' A guess is how every scientist starts.');}},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'The spanner only <b>aimed</b> the light. It bounced the beam ({{reflection}}), and the beam stayed white. A shiny surface changes where light goes. It does not split light into colours.'},
    {who:'zara',face:'cheer',say:'Light bends ({{refraction}}) in glass and water, but each colour bends by a different amount! Glass triangle: red bent '+P_R+'°, violet '+P_V+'°. Glass of water: red '+W_R+'°, violet '+W_V+'°. Red bends the LEAST, violet the MOST.'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'So the colours fan out. That is called {{dispersion}}. The band of colours is the {{spectrum}}. A glass triangle like ours is called a {{prism}}. My toy spreads colours more than real glass or water does, so you can see them.'},
    {who:'noor',face:'wow',say:'Seven colours: red, orange, yellow, green, blue, indigo, violet! And they were all hiding inside plain white sunlight! The glass did not paint anything. It only pulled them apart.'},
    {who:'zara',face:'cheer',say:'Here is the proof. Slide a red filter, a sheet of red plastic, into the beam. Only red light reaches the prism. You get ONE red spot, where red sat in the rainbow. No rainbow! A prism cannot make a colour that is not in the beam.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'The window failed because its two flat sides face each other. The beam bends in, then bends back out, so the colours join up again. A second prism, upside down, does that too: a white spot, with a hint of colour at its edges.'},
    {who:'sami',face:'wow',say:'So Mr Gurgle’s glass of water was a prism! Khala’s spanner only aimed the flash at it. Today the Sun shone straight in, so no spanner was needed. Rainbow solved! Raindrops do this trick in the sky too.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'But why does violet bend more than red?',a:'Each colour is a wave with its own {{wavelength}}. Red waves are long and violet waves are short. Glass slows short waves a little more, so violet turns more. In real glass the difference is small. My toy makes it big.'},
    {q:'How does a real rainbow in the sky work?',a:'Each raindrop is a tiny ball of water that works a bit like a prism. Sunlight goes in, bounces off the back of the drop and comes out, with the colours spread apart. You need the Sun BEHIND you and the rain in FRONT. Never look at the Sun itself.'},
    {q:'The window is glass too. Why did it NOT make a rainbow?',a:'A window pane has two flat sides that face each other. Light bends one way going in and the other way coming out, so the colours join up again. In a prism, or a glass of water wider at the top, the sides lean towards each other. Then the bends add up instead.'},
    {q:'Why do people say there are seven colours?',a:'The colours really blend smoothly into each other, with no jumps. Long ago the scientist Isaac Newton chose seven names, a bit like the seven notes in music. My toy draws seven so you can count them.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {c:'lr-mystery',q:'Zara slides a red filter (a sheet of red plastic) into the white beam, in front of the prism. What does the screen show?',
      opts:[{t:'A whole rainbow, as the prism adds colour',m:'lr-single-splits'},'One red spot, bent but with no other colours',{t:'A red spot that goes straight on, not bent at all'}],a:1,
      why:'Red light has only one colour, so the prism cannot spread it out. It only bends it. In the toy, the red spot lands '+P_R+'° off the straight line, at the red end of the rainbow.'},
    {type:'teach',c:'lr-mystery',q:'(Biscuit stares at the prism. “Mrrow? Did the glass ADD the colours to the sunlight?”) What do you teach her?',
      opts:[{t:'Yes. Glass paints each colour onto the light',m:'lr-prism-makes'},{t:'No. The shiny spanner put the colours in first',m:'lr-shiny-splits'},'No. The colours were already inside the white light'],a:2,
      why:'White sunlight is a mixture of colours. The glass only bends each colour by a different amount, so they spread out. The spanner only bounced the beam, and the beam stayed white.'},
    {type:'fill',c:'lr-disperse',uses:['dispersion'],q:'White light splitting into its colours in glass or water is called ___.',
      bank:['reflection','dispersion','refraction'],a:'dispersion',
      why:'Dispersion is the splitting of white light into a spectrum. Refraction is the bending itself, and reflection is bouncing off a surface.'},
    {type:'order',c:'lr-mystery',q:'Put the sunbeam’s journey in order, from the start to the screen.',
      items:['The Sun sends a beam of white light','The spanner bounces the beam on','The glass bends each colour a different amount','A rainbow lands on the screen'],
      why:'The spanner only aims the white beam. The glass of water bends each colour by a different amount. The colours spread out and land on the wall as a rainbow.'},
    {c:'lr-disperse',q:'White light goes through a prism. Which colour bends the MOST?',
      opts:['Violet, the last colour in the rainbow',{t:'Red, the first colour in the rainbow',m:'lr-red-most'},{t:'All the colours bend by the same amount'}],a:0,
      why:'Violet bends the most and red bends the least. In the toy’s prism, violet bent '+P_V+'° and red bent '+P_R+'°. That is why the spectrum has red at one end and violet at the other.'},
    {type:'num',c:'lr-disperse',uses:['spectrum'],q:'How many colours are in the spectrum that a prism makes from white light?',
      a:7,unit:'colours',min:1,max:12,step:1,
      why:'Seven: red, orange, yellow, green, blue, indigo and violet. Real light blends smoothly from one colour to the next, but we count seven names.'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {c:'lr-disperse',uses:['prism','dispersion'],q:'White light goes into a prism and comes out as a band of colours. Why do the colours spread out?',
      opts:[{t:'Light gets its colours when it hits glass',m:'lr-colour-on-hit'},'Each colour bends by a different amount','Some colours go in and others bounce off'],a:1,
      why:'The colours are all in white light. Each one bends by a different amount, so they come apart.'},
    {c:'lr-disperse',uses:['prism','spectrum'],q:'In a spectrum the order is red, orange, yellow, green, blue, indigo, violet. Which bends more in a prism, orange or green?',
      opts:[{t:'Orange, because it is nearer the red end',m:'lr-red-most'},'Both of them bend by the very same amount','Green, as it is nearer the violet end'],a:2,
      why:'Red bends the least and violet the most. Green is nearer the violet end than orange, so it bends more.'},
    {c:'lr-mystery',uses:['prism'],q:'A special lamp gives a mix of only red light and violet light. It shines into a prism. What lands on the screen?',
      opts:['A red patch and a violet patch, apart',{t:'All seven colours, from red to violet',m:'lr-prism-makes'},'One patch, with the two still mixed'],a:0,
      why:'The prism bends violet more than red, so the two come apart. It cannot add colours that were not in the light.'},
    {c:'lr-mystery',q:'A prism splits white light into a spectrum. Zara lets only the green light go on into a second prism. What comes out?',
      opts:[{t:'A new rainbow, with all the colours',m:'lr-single-splits'},'Only green light, bent but not split','White light, as the green is undone'],a:1,
      why:'A prism can only spread out colours that are already in the light. Here only green goes in, so only green comes out.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'lr-disperse',q:'On a sunny day, a garden hose sprays a fine mist, and a small rainbow appears in it. Why?',
      opts:[{t:'The mist paints colours onto the sunlight',m:'lr-prism-makes'},'Each drop splits the sunlight into colours',{t:'Rainbows only come from real rain clouds',m:'lr-rain-only'}],a:1,
      why:'Every drop of mist bends each colour by a different amount, a bit like a tiny prism. You do not need rain clouds, only sunlight and water drops.'},
    {type:'teach',c:'lr-disperse',q:'(Biscuit asks: “Mrrow? Sunlight looks plain white. Does it have NO colours in it?”) What do you teach her?',
      opts:['No. White light has every rainbow colour mixed in',{t:'Right. Light only gets colour when it hits something',m:'lr-colour-on-hit'},{t:'Right. A prism puts the colours in as light goes through',m:'lr-prism-makes'}],a:0,
      why:'White light is a mixture of every colour in the spectrum. A prism does not add colours. It spreads out the ones that are already there.'},
    {type:'fill',c:'lr-mystery',uses:['prism'],q:'A triangle of clear glass that can split white light into a rainbow is called a ___.',
      bank:['mirror','prism','window'],a:'prism',
      why:'A prism has flat sides that lean towards each other, so its bends add up and the colours spread out. A flat mirror or a window pane does not do that.'},
    {c:'lr-mystery',q:'A flat mirror bounces a thin beam of white light onto a white wall. What colour is the spot?',
      opts:[{t:'A small rainbow, because shiny things split light',m:'lr-shiny-splits'},{t:'Silver, because the mirror adds its own colour'},'White. A mirror only changes where light goes'],a:2,
      why:'A flat shiny surface only bounces light. It does not bend each colour by a different amount, so white light stays white.'}
  ],

  gadget:{id:'prism',name:'Glass Prism',line:'Back home, Back home, Khala Zara hangs a small glass prism in the window. When the evening sun hits it, tiny rainbows dance on the wall. Mr Gurgle watches them for an hour. “Hroo,” he says. It means “more, please.”'},

  /* the cliffhanger: leads into chapter 5 (the invisible colours, infrared) */
  next:{
    beats:[
      {who:'narrator',scene:'school',say:'Next day at school, Ms Amna taped a prism rainbow to the wall. Sami was not finished with rainbows. He borrowed the lab thermometer and crept up very quietly. (We look at the wall, never straight at the Sun.)'},
      {who:'sami',face:'think',say:'The colours are spread out on the wall. But what is just past the red edge? Plain wall? Let me check with the thermometer.'},
      {who:'narrator',say:'He held the thermometer just beyond the red edge, where the wall showed no colour at all. The red line began to creep up. One degree. Then two. Sami’s eyes went as round as rotis.'},
      {who:'sami',face:'wow',say:'Khala! There is NO colour here, but it is getting WARM! Something invisible is warm!'}
    ],
    teaser:'Coming next: something invisible, just past the red…'
  }
});
})();
