/* Physics Lab: World 3 chapter 2, "The Flashing Spanner" (reflection, the normal, and images in a flat mirror).
   Serial: "The Case of the Rainbow Spanner". World 3 "Waves, Light & Sound", room 3.2.
   Story first, then the toy, then the words. */
(function(){
/* ---------- the words this episode introduces ---------- */
PL.word({id:'ray',w:'ray',say:'RAY',room:'3.2',mean:'A thin straight line with an arrow, drawn to show the way light travels.',ex:'Zara drew a ray from the torch to the mirror.',root:'From the Latin "radius", which means a spoke of a wheel. Rays spread out from a lamp like spokes.',ur:'شعاع',formal:'A ray is a straight line with an arrow that shows the direction in which light travels. Light travels in straight lines, so rays are drawn with a ruler.'});
PL.word({id:'reflection',w:'reflection',say:'ree-FLEK-shun',room:'3.2',mean:'When light bounces off a surface. A smooth, shiny surface, like a mirror, sends the light off in a neat, tidy way.',ex:'The reflection of the torch flashed off the mirror and landed on the nest.',root:'From the Latin "reflectere": "re" means back and "flectere" means to bend. The light is bent back.',ur:'انعکاس',formal:'Reflection is the bouncing of light off a surface. The law of reflection says that the angle of incidence (between the incoming ray and the normal) equals the angle of reflection (between the reflected ray and the normal).'});
PL.word({id:'normal',w:'normal',say:'NOR-mul',room:'3.2',mean:'An imaginary line at 90° (a square corner) to a surface. We measure the angles of light rays from it.',ex:'Noor drew the normal as a dashed line standing up from the mirror.',root:'From the Latin "norma", a carpenter’s square for making right angles. Here, "normal" means at right angles.',ur:'عمود',formal:'The normal is a line drawn at 90° (right angles) to a surface, at the point where a ray hits it. It is drawn as a dashed line. The angles of incidence and reflection are measured between each ray and the normal, never between the ray and the surface.'});
PL.word({id:'image',w:'image',say:'IM-ij',room:'3.2',mean:'The picture of something that you see in a mirror. It seems to be behind the mirror, but nothing is really there.',ex:'Biscuit stared at her image and wondered who the other cat was.',root:'From the Latin "imago", which means a likeness. Think of "imagine" and "imitate".',ur:'عکس',formal:'An image is the picture of an object that a mirror or a lens makes. In a plane (flat) mirror the image is virtual: it seems to be behind the mirror, as far behind as the object is in front. It is the same size, the right way up and laterally inverted (swapped left to right). A virtual image cannot be shown on a screen.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'lm-reflect',name:'Reflection: the angle in equals the angle out',world:'wave',room:'3.2',
  sum:'Light travels in straight lines, drawn as rays. A smooth, shiny surface sends a ray off again, and this bounce is called reflection. The normal is a dashed line at 90° to the surface. The angle of the ray coming in equals the angle of the ray going out, both measured from the normal.',
  dinner:'Sami shines a torch at a mirror from the left, at a slant. Does the light come straight back to him? Where does it go? (It bounces off to the right, at the same angle from the normal as it came in.)',
  home:'In a dim room, ask a grown-up to stand a small mirror upright against a book. Shine a torch at it from a slant, never at anyone’s eyes, and watch the light spot on the wall. Tilt the mirror a little and see how far the spot jumps.'});
NEXT.concept({id:'lm-image',name:'Images in a flat mirror',world:'wave',room:'3.2',
  sum:'In a flat (plane) mirror the image is the same size as you and seems as far behind the mirror as you stand in front of it. It is the right way up but swapped left to right. It is not really behind the mirror, so no light is there. A rough surface scatters light in all directions, so it shows no image.',
  dinner:'You stand 2 m in front of a big mirror. How far behind the mirror does your image seem to be? And what happens to a word on a card that you hold up to the mirror? (2 m, and the word looks backwards.)',
  home:'Write your first name in big capital letters on paper and hold it up to a mirror. Which letters look the same and which look backwards? Letters like A, H, M, O and T look the same, because they are the same on both sides.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'lm-from-surface',c:'lm-reflect',
  kid:'Lots of people measure the angle from the mirror’s surface. But scientists always measure from the normal, the dashed line at 90° to the mirror. Measured from the normal, the angle in and the angle out are equal.',
  parent:'Your child measures the angle of a bounced ray from the mirror’s surface instead of from the normal, so the numbers do not match the law of reflection.',
  talk:'Ask: “If a ray makes 25° with the mirror, how big is the angle with the dashed line that stands up at 90°?” (65°.) Then draw it together on paper.'});
NEXT.misc({id:'lm-straight-back',c:'lm-reflect',
  kid:'Lots of people think light always bounces straight back, like a ball thrown at a wall. But a ray that comes in at a slant bounces off at a slant, to the other side of the normal. It only comes straight back if it hits the mirror head-on.',
  parent:'Your child thinks a reflected ray always returns along the path it came from, instead of leaving at the same angle on the other side of the normal.',
  talk:'Roll a ball at a wall head-on, then at a slant. Ask: “Where does it go each time?” Light bounces in a very similar way.'});
NEXT.misc({id:'lm-image-behind-real',c:'lm-image',
  kid:'Lots of people think the cat in the mirror is really behind the glass. But there is no room back there. The mirror sends light to your eyes, and your brain traces it straight back. So the image only SEEMS to be behind the mirror.',
  parent:'Your child thinks the image is really behind the mirror, instead of only seeming to be there because of where the reflected rays seem to come from.',
  talk:'Ask: “Could we put a hand behind the mirror and touch the image?” Then look behind the mirror together. There is only the wall!'});
NEXT.misc({id:'lm-image-distance',c:'lm-image',
  kid:'Lots of people think the image is nearer or farther than it really is. But it seems exactly as far BEHIND the mirror as you are in FRONT of it. Stand 3 m away and the image seems 3 m behind the mirror. That is 6 m from you.',
  parent:'Your child thinks the image is closer to the mirror, or farther from it, than the object really is, or mixes up the two distances.',
  talk:'Stand one step from a big mirror and ask where the image seems to be. Step back two more. Ask: “How far behind the mirror is it now?”'});
NEXT.misc({id:'lm-no-swap',c:'lm-image',
  kid:'Lots of people think the image is just a copy, turned the same way as you. But it is swapped left to right. Raise your right hand and the image seems to raise its left. Words look backwards in a mirror, too.',
  parent:'Your child thinks the image is not swapped, so hands and words would look just like the real thing.',
  talk:'Ask your child to touch their left ear and watch the image. Which ear does the image seem to touch? Then read a word in the mirror.'});
NEXT.misc({id:'lm-rough-none',c:'lm-image',
  kid:'Lots of people think a rough surface does not reflect any light. But it reflects lots! That is how you see it at all. The bumps just send the light off in all directions, so no clear image forms.',
  parent:'Your child thinks only shiny things reflect light, instead of seeing that rough things scatter it in all directions.',
  talk:'Ask: “If a white wall reflected no light, could you see it?” Then shine a torch at foil and at paper, and talk about the difference.'});

/* ---------- numbers shared by the toy and the story, so the story always says what the toy shows ---------- */
var RHO=130,I0=20,IST=10,NSET=5;                 /* the torch sits 130° round from the mirror's right; the angle in is 20° on setting 1 and grows by 10° a click */
function iOf(k){return I0+IST*(k-1);}             /* angle in (and so angle out), measured from the normal: 20, 30, 40, 50, 60 */
function nuOf(k){return RHO-iOf(k);}              /* which way the normal points: 110, 100, 90, 80, 70 */
function outDir(k){return RHO-2*iOf(k);}          /* which way the reflected ray goes: 90, 70, 50, 30, 10 */
var TGN=['flower pot','bell','kite','nest','water tank'];
var TGD=[178,200,235,290,292.4];                  /* how far each thing is from the mirror, in pixels */

/* tiny pictures for the prediction buttons: a torch at the top left and a mirror on the floor */
function arrowSvg(x1,y1,x2,y2,col){
  var a=Math.atan2(y2-y1,x2-x1),h=10;
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+col+'" stroke-width="5" stroke-linecap="round" fill="none"/>'
    +'<path d="M'+x2+' '+y2+' L'+(x2-h*Math.cos(a-.5)).toFixed(1)+' '+(y2-h*Math.sin(a-.5)).toFixed(1)+' L'+(x2-h*Math.cos(a+.5)).toFixed(1)+' '+(y2-h*Math.sin(a+.5)).toFixed(1)+'Z" fill="'+col+'"/>';
}
function mirrorIcon(inner){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="22" height="13" rx="4" fill="#4a4f57" transform="rotate(35 17 12)"/><circle cx="25" cy="21" r="5" fill="#ffe27a"/><rect x="12" y="76" width="76" height="12" rx="4" fill="#cfd8e0" stroke="#6b7480" stroke-width="3"/><rect x="12" y="84" width="76" height="6" rx="3" fill="#8a5530"/>'+inner+'</svg>';
}
var ICON_BACK=mirrorIcon(arrowSvg(22,26,42,70,'#f29a4a')+arrowSvg(58,66,38,22,'#e2574c'));
var ICON_EQ=mirrorIcon(arrowSvg(22,26,50,72,'#f29a4a')+arrowSvg(50,72,80,26,'#f29a4a'));
var ICON_STOP=mirrorIcon(arrowSvg(22,26,48,66,'#f29a4a')+'<circle cx="50" cy="72" r="10" fill="#ffd34d" opacity=".9"/>');

NEXT.episode({
  id:'light-mirror',title:'The Flashing Spanner',world:'wave',room:'3.2',scene:'playground',
  concepts:['lm-reflect','lm-image'],
  words:['ray','reflection','normal','image'],

  /* 1. the story hook: picks up from the dancing spot of light. A problem, not a lesson */
  hook:[
    {who:'narrator',say:'The little spot of light still hopped across the playground. Biscuit stalked it with her belly low and her tail twitching. Sami grabbed Khala Zara’s shiny spanner and grinned.'},
    {who:'sami',face:'wow',say:'Watch me! I will aim the spot at Mr Gurgle’s nest box. The Sun is going down and the box is in the dark shade. I will be a lighthouse!'},
    {who:'narrator',say:'He tilted the spanner. The spot jumped onto the slide. He tilted it back. It jumped onto Noor’s book. One more tilt, and it landed on Zara’s chai. “My chai has a spotlight now,” said Zara.'},
    {who:'zara',face:'think',holds:{zara:'mug'},say:'Stop! Rule one: never flash a mirror at anyone’s eyes. Not Noor’s, not Biscuit’s, not Mr Gurgle’s. And nobody looks straight at the Sun. Aim only at things, like a nest.'},
    {who:'noor',face:'smug',say:'I read about this. Light bounces off shiny things. But the page about WHERE it bounces is stuck together with jam. I am very cross with that book.'},
    {who:'biscuit',face:'smug',say:'Mrrow. (Biscuit has decided the spot is a very fast mouse. She does not care about angles. She cares about dinner.)'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'A spanner is curvy, so the spot goes everywhere. A flat mirror is easier. Here is my flat mirror on a turning stand, and my big torch. No Sun, no eyes, and the same torch every time.'},
    {who:'sami',face:'worry',say:'But when I turn the mirror a little, where will the light go? Will it fly back at me? How do I hit the nest?'}
  ],

  /* 2. a guess before the experiment */
  predict:{
    q:'Zara’s torch shines at a flat mirror on its stand. We look down from above. The light comes in from the upper left, at a slant. Where does the light go after it hits the mirror?',
    c:'lm-reflect',truth:'equal',
    opts:[
      {k:'back',label:'Straight back to the torch',icon:ICON_BACK,m:'lm-straight-back'},
      {k:'equal',label:'Off to the right, same slant',icon:ICON_EQ},
      {k:'stop',label:'It stops on the mirror',icon:ICON_STOP}
    ]
  },
  toyTip:'Press FLASH! to send the light, turn the mirror until the nest lights up, and then try the angles switch, the rough surface and Look in the mirror.',

  /* 3. the toy: a torch, a turning mirror and five things on the roof (seen from above), then a second game with Zara in front of a mirror.
     Setting k turns the mirror (k-1) x 10° from its start. The light comes in at 10k+10 degrees from the normal and leaves at exactly the same angle,
     so the reflected ray lands on: 1 flower pot, 2 bell, 3 kite, 4 nest, 5 water tank. Each click turns the mirror 10° and swings the light 20°. */
  toy:function(api){
    var st=api.state;
    var M={x:150,y:262},XM=300,S=38,FY=282,PH=96,PTH=.82,V=300,HOLD=1.4,LI=122,LR=96,DEL=[-28,22,-10,28,-22,14],FL=19,sw;
    function rad(a){return a*Math.PI/180;}
    function uv(a){return {x:Math.cos(rad(a)),y:-Math.sin(rad(a))};}               /* a direction in degrees, counter-clockwise from "right", as a screen vector */
    function at(c,a,l){var u=uv(a);return {x:c.x+u.x*l,y:c.y+u.y*l};}
    function lerp(p,q,f){return {x:p.x+(q.x-p.x)*f,y:p.y+(q.y-p.y)*f};}
    function reflect(dx,dy,nx,ny){var p=dx*nx+dy*ny;return {x:dx-2*p*nx,y:dy-2*p*ny};}
    var T0=at(M,RHO,150),S0=at(M,RHO,LI);
    var bg=ART.sprite('vista-toy',ART.vistaInner({}),800,340);
    var kiteImg=ART.sprite('lm-kite',ART.props.kite,100,100);
    function spr(who,f,h){var s=ART.charSprite(who,f,h||'');return s.complete&&s.naturalWidth?s:null;}
    ['happy','wow','think','cheer'].forEach(function(f){ART.charSprite('zara',f,'mug');});
    ['happy','wow'].forEach(function(f){ART.charSprite('gurgle',f,'');ART.charSprite('biscuit',f,'');});
    st.mode='A';st.k=3;st.d=2;st.rough=false;st.norm=false;st.scr=false;
    st.nu=nuOf(3);st.phase='idle';st.t=0;st.fl=1;st.L1=LI;st.L2=TGD[2];st.arr=false;st.hop=0;st.cel=0;st.clock=0;
    st.runs=0;st.tried=[0,0,0,0,0];st.sawNorm=false;st.sawRough=false;st.sawB=false;st.sawScr=false;st.nestHit=false;

    function turned(){return (st.k-1)*IST;}
    function gB(){
      var xz=XM-S*st.d,toe={x:xz,y:FY-4},eye={x:xz,y:FY-PH*PTH};
      return {xz:xz,xi:2*XM-xz,toe:toe,eye:eye,H:{x:XM,y:(toe.y+eye.y)/2}};
    }
    function angB(){var g=gB();return Math.round(Math.atan2(g.toe.y-g.H.y,S*st.d)*180/Math.PI);}
    function reset(){st.phase='idle';st.t=0;st.arr=false;}
    api.cleanup=function(){reset();st.hop=0;st.cel=0;};
    function setMode(m){
      st.mode=m;reset();
      try{sw.innerHTML=m==='A'?'🪞 Look in the mirror':'🔦 Aim the light';}catch(e){}
    }

    /* the bumps of a rough surface: little tilted pieces, each with its own normal */
    function facets(nu){
      var mu=nu-90,tot=0,p,out=[],j,u,a,b;
      for(j=0;j<DEL.length;j++)tot+=FL*Math.cos(rad(DEL[j]));
      p=at(M,mu+180,tot/2);
      for(j=0;j<DEL.length;j++){
        u=uv(mu+DEL[j]);a=p;b={x:a.x+u.x*FL,y:a.y+u.y*FL};
        out.push({a:a,b:b,c:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},n:uv(nu+DEL[j]),ok:false,r:null});
        p=b;
      }
      var d=uv(RHO),av=uv(nu);
      out.forEach(function(f){
        var dn=d.x*f.n.x+d.y*f.n.y;
        if(dn>.2){f.r=reflect(-d.x,-d.y,f.n.x,f.n.y);f.ok=(f.r.x*av.x+f.r.y*av.y)>.15;}
      });
      return out;
    }

    /* ---------- the controls ---------- */
    api.stepper('Turn the mirror',1,NSET,3,function(v){st.k=v;if(st.mode!=='A')setMode('A');reset();SFX.pop();});
    api.stepper('Zara’s distance',1,4,2,function(v){st.d=v;if(st.mode!=='B')setMode('B');reset();SFX.pop();});
    function go(){
      if(st.phase==='fly')return;
      var g=gB();
      st.nu=nuOf(st.k);
      if(st.mode==='A'){st.L1=LI;st.L2=st.rough?LR:TGD[st.k-1];}
      else{st.L1=Math.hypot(XM-g.toe.x,g.H.y-g.toe.y);st.L2=st.L1;}
      st.fl=(st.L1+st.L2)/V;st.t=0;st.arr=false;st.phase='fly';
      SFX.whoosh();
    }
    api.button('🔦 FLASH!',go,'go big');
    sw=api.button('🪞 Look in the mirror',function(){setMode(st.mode==='A'?'B':'A');SFX.pop();});
    api.toggle('📐 Show the normal and angles',function(on){st.norm=on;if(on)st.sawNorm=true;SFX.pop();});
    api.toggle('🪨 Rough surface',function(on){st.rough=on;if(on)st.sawRough=true;reset();SFX.pop();});
    api.toggle('📄 Paper screen',function(on){st.scr=on;if(on){st.sawScr=true;if(st.mode!=='B')setMode('B');}SFX.pop();});

    function arrive(){
      st.arr=true;st.hop=.8;
      if(st.mode==='A'){
        if(st.rough){SFX.almost();return;}
        var k=st.k;
        if(k===4){SFX.coo();SFX.sparkle();st.cel=2.2;}
        else if(k===1)SFX.pop();else if(k===2)SFX.ding();else if(k===3)SFX.boing();else SFX.thud();
      }else SFX.ok();
    }
    function finish(){
      var A=st.mode==='A',i=iOf(st.k),t=turned(),msg,cnt=0,j;
      st.phase='done';st.runs++;
      if(A&&!st.rough){st.tried[st.k-1]++;if(st.k===4)st.nestHit=true;}
      if(!A)st.sawB=true;
      for(j=0;j<5;j++)if(st.tried[j])cnt++;
      if(A&&st.rough){
        msg='Rough surface! Every tiny bump bounces the light its own way, so the light scatters and makes no neat spot. A smooth mirror keeps the rays tidy.';
      }else if(A){
        if(st.k===4)msg='The nest is lit! The mirror is turned '+t+'°. The light came in at '+i+'° and went out at '+i+'°. Well done, Sami!';
        else msg='The light hit the '+TGN[st.k-1]+'. The mirror is turned '+t+'°: the light came in at '+i+'° and went out at '+i+'°. The nest needs another turn!'+(st.sawNorm?'':' Try “Show the normal and angles”.');
      }else if(st.rough){
        msg='A rough wall scatters the light in all directions, so no neat picture comes back to Zara. There is no image at all.';
      }else if(st.scr){
        msg='The paper screen stays blank. The image seems '+st.d+' m behind the mirror, but no light is really there.';
      }else{
        msg='Zara stands '+st.d+' m from the mirror. Light from her toes bounces into her eye, so her image seems '+st.d+' m behind it. Same size, right way up, but her mug jumped hands!';
      }
      api.say(msg,'zara');
      api.ran({mode:st.mode,rough:st.rough,k:st.k,i:i,turned:t,target:TGN[st.k-1],nest:st.k===4,d:st.d,scr:st.scr,
        sawNorm:st.sawNorm,sawRough:st.sawRough,sawB:st.sawB,sawScr:st.sawScr,nestHit:st.nestHit,tries:cnt});
    }

    api.onTick(function(dt){
      st.clock+=dt;
      if(st.hop>0)st.hop-=dt;
      if(st.cel>0)st.cel-=dt;
      var tg=nuOf(st.k);
      st.nu+=(tg-st.nu)*Math.min(1,dt*10);if(Math.abs(tg-st.nu)<.05)st.nu=tg;
      if(st.phase==='fly'){
        st.t+=dt;
        if(!st.arr&&st.t>=st.fl)arrive();
        if(st.t>=st.fl+HOLD)finish();
      }
    });

    /* ---------- drawing helpers ---------- */
    function chip(s,x,y,al,fill,fg,size){
      size=size||17;ctx.font='800 '+size+'px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+16,x0=al==='center'?x-w/2:(al==='right'?x-w:x);
      x0=clamp(x0,3,517-w);
      rr2(x0,y-size+1,w,size+8,8);ctx.fillStyle=fill;ctx.fill();
      txt(s,x0+w/2,y+2,size,fg,'center');
    }
    var CW='rgba(255,253,246,.95)';
    function beam(p,q,f,a,w){
      if(f<=0)return;
      var e=lerp(p,q,Math.min(f,1));ctx.lineCap='round';
      ctx.strokeStyle='rgba(255,170,0,'+(.55*a)+')';ctx.lineWidth=w+5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(e.x,e.y);ctx.stroke();
      ctx.strokeStyle='rgba(255,246,190,'+a+')';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(e.x,e.y);ctx.stroke();
    }
    function head(p,q){
      var L=Math.hypot(q.x-p.x,q.y-p.y),m=lerp(p,q,.5),ux,uy;
      if(L<40)return;ux=(q.x-p.x)/L;uy=(q.y-p.y)/L;
      arrow(m.x-ux*6,m.y-uy*6,m.x+ux*9,m.y+uy*9,'#ff8c00',3);
    }
    function pulse(p){circ(p.x,p.y,11,'rgba(255,220,90,.4)');circ(p.x,p.y,6,'#fffbe0','#ffb400',2);}
    function arc(c,a1,a2,r,col,w){
      ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();
      for(var j=0;j<=12;j++){var p=at(c,a1+(a2-a1)*j/12,r);if(j)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);}
      ctx.stroke();
    }
    function spot(p){
      var r=11+2*Math.sin(st.clock*10);
      circ(p.x,p.y,r+11,'rgba(255,226,100,.28)');circ(p.x,p.y,r,'rgba(255,240,150,.55)');circ(p.x,p.y,5,'#fffbe0');
    }
    function drawPot(x,y){
      ctx.fillStyle='#5fa84f';
      ctx.beginPath();ctx.ellipse(x-9,y-15,6,12,-.5,0,7);ctx.fill();
      ctx.beginPath();ctx.ellipse(x+9,y-15,6,12,.5,0,7);ctx.fill();
      ctx.beginPath();ctx.ellipse(x,y-19,6,13,0,0,7);ctx.fill();
      ctx.fillStyle='#c4572f';ctx.beginPath();ctx.moveTo(x-17,y-4);ctx.lineTo(x+17,y-4);ctx.lineTo(x+12,y+17);ctx.lineTo(x-12,y+17);ctx.closePath();ctx.fill();
      rr2(x-20,y-9,40,9,3);ctx.fillStyle='#d9693c';ctx.fill();
    }
    function drawBell(x,y,sw0){
      ctx.save();ctx.translate(x,y-22);ctx.rotate(sw0);
      line2(0,-8,0,3,'#6e4326',3);
      ctx.fillStyle='#f2b134';ctx.beginPath();ctx.moveTo(-17,28);ctx.quadraticCurveTo(-17,8,-8,3);ctx.lineTo(8,3);ctx.quadraticCurveTo(17,8,17,28);ctx.closePath();ctx.fill();
      ctx.fillStyle='#d99a1f';ctx.fillRect(-19,26,38,5);
      circ(0,34,4.5,'#8a5a2a');
      ctx.restore();
    }
    function drawNest(x,y){
      ctx.fillStyle='rgba(60,30,10,.22)';ctx.beginPath();ctx.ellipse(x+3,y+8,30,20,0,0,7);ctx.fill();
      ctx.fillStyle='#8a5a2a';ctx.beginPath();ctx.ellipse(x,y+3,29,21,0,0,7);ctx.fill();
      ctx.fillStyle='#c9984f';ctx.beginPath();ctx.ellipse(x,y,24,16,0,0,7);ctx.fill();
      ctx.fillStyle='#e8c98a';ctx.beginPath();ctx.ellipse(x,y-1,15,9,0,0,7);ctx.fill();
      line2(x-26,y+6,x-14,y-6,'#6e4326',3);line2(x+27,y+4,x+13,y-7,'#6e4326',3);line2(x-10,y+19,x+12,y+18,'#6e4326',3);
    }
    function drawTorch(on){
      var ang=Math.atan2(M.y-T0.y,M.x-T0.x);
      ctx.save();ctx.translate(T0.x,T0.y);ctx.rotate(ang);
      ctx.fillStyle='rgba(60,30,10,.2)';rr2(-24,-6,50,26,10);ctx.fill();
      rr2(-26,-12,38,24,8);ctx.fillStyle='#4a4f57';ctx.fill();
      ctx.fillStyle='#e2574c';ctx.fillRect(-18,-12,7,24);
      rr2(10,-15,16,30,6);ctx.fillStyle='#6b7480';ctx.fill();
      ctx.fillStyle=on?'#fff3b0':'#e8dfae';ctx.beginPath();ctx.ellipse(27,0,5,12,0,0,7);ctx.fill();
      ctx.restore();
    }

    /* ---------- game A: aim the light, seen from above ---------- */
    function drawA(){
      var k=st.k,nu=st.nu,i,p,f,F,j,bob,A,sc;
      var s=st.phase==='idle'?-1:(st.phase==='done'?1e9:st.t*V),on=st.phase!=='idle';
      var hitK=(!st.rough&&(st.phase==='done'||(st.phase==='fly'&&st.arr)))?k:0;
      var end=at(M,outDir(k),TGD[k-1]),L1=LI,L2=st.rough?LR:TGD[k-1],iDeg=Math.round(RHO-nu);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;
      for(i=1;i<10;i++){ctx.beginPath();ctx.moveTo(i*52,0);ctx.lineTo(i*52,340);ctx.stroke();}
      for(i=1;i<7;i++){ctx.beginPath();ctx.moveTo(0,i*52);ctx.lineTo(520,i*52);ctx.stroke();}
      ctx.strokeStyle='#b0643d';ctx.lineWidth=8;rr2(3,3,514,334,10);ctx.stroke();
      /* the things on the roof */
      bob=st.hop>0?Math.sin(st.hop*22)*3:0;
      for(j=1;j<=5;j++){if(hitK===j){p=at(M,outDir(j),TGD[j-1]);circ(p.x,p.y,34,'rgba(255,236,140,.55)');}}
      p=at(M,outDir(1),TGD[0]);drawPot(p.x,p.y+(hitK===1?bob:0));
      p=at(M,outDir(2),TGD[1]);drawBell(p.x,p.y,hitK===2?Math.sin(st.clock*20)*.4*clamp(st.hop,0,1):0);
      p=at(M,outDir(3),TGD[2]);
      if(kiteImg.complete&&kiteImg.naturalWidth){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(.5+(hitK===3?bob*.06:0));ctx.drawImage(kiteImg,-26,-26,52,52);ctx.restore();}
      else{ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(p.x,p.y-24);ctx.lineTo(p.x+20,p.y);ctx.lineTo(p.x,p.y+24);ctx.lineTo(p.x-20,p.y);ctx.closePath();ctx.fill();}
      p=at(M,outDir(4),TGD[3]);drawNest(p.x,p.y);txt('nest',p.x,p.y-30,17,'#4a2410','center');
      sc=spr('gurgle',hitK===4?'wow':'happy','');if(sc)ctx.drawImage(sc,444,72-(hitK===4?Math.abs(bob):0),52,52);
      rr2(438,176,70,76,12);ctx.fillStyle='#37474f';ctx.fill();rr2(444,182,58,10,5);ctx.fillStyle='#455a64';ctx.fill();
      txt('tank',473,228,17,'#cfd8dc','center');
      /* the torch and the light */
      drawTorch(on);
      F=st.rough?facets(nu):null;
      if(st.rough){
        ctx.fillStyle='rgba(255,196,40,.14)';ctx.beginPath();ctx.moveTo(S0.x,S0.y);
        ctx.lineTo(F[0].c.x+uv(RHO).x*LI,F[0].c.y+uv(RHO).y*LI);ctx.lineTo(F[F.length-1].c.x+uv(RHO).x*LI,F[F.length-1].c.y+uv(RHO).y*LI);ctx.closePath();ctx.fill();
        F.forEach(function(g){
          if(!g.ok)return;
          var a0=at(g.c,RHO,LI),e0={x:g.c.x+g.r.x*LR,y:g.c.y+g.r.y*LR};
          if(on){
            beam(a0,g.c,s/LI,.9,3);
            if(s>LI)beam(g.c,e0,(s-LI)/LR,.8,3);
            if(st.phase==='fly'&&s<LI+LR)pulse(s<LI?lerp(a0,g.c,s/LI):lerp(g.c,e0,(s-LI)/LR));
          }else line2(a0.x,a0.y,g.c.x,g.c.y,'rgba(255,170,0,.7)',3,[8,7]);
        });
      }else{
        if(on){beam(S0,M,s/L1,1,4);if(s>=L1*.6)head(S0,M);}
        else line2(S0.x,S0.y,M.x,M.y,'rgba(255,170,0,.85)',3,[8,7]);
        if(s>L1){beam(M,end,(s-L1)/L2,1,4);if(s-L1>=L2*.6)head(M,end);}
        if(st.phase==='fly'&&s<L1+L2)pulse(s<L1?lerp(S0,M,s/L1):lerp(M,end,(s-L1)/L2));
        if(hitK)spot(end);
      }
      /* the mirror (or a rough rock) */
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(M.x+4,M.y+10,56,10,0,0,7);ctx.fill();
      if(st.rough){
        F.forEach(function(g){line2(g.a.x,g.a.y,g.b.x,g.b.y,'#5e544d',12);line2(g.a.x,g.a.y,g.b.x,g.b.y,'#a39990',7);});
        F.forEach(function(g){circ(g.c.x,g.c.y,3,'#ffffff');});
      }else{
        ctx.save();ctx.translate(M.x,M.y);ctx.rotate(-rad(nu-90));
        rr2(-52,2,104,11,3);ctx.fillStyle='#8a5530';ctx.fill();
        rr2(-52,-1,104,6,3);ctx.fillStyle='#e6eef5';ctx.fill();
        ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(-44,0,38,2);
        ctx.restore();
      }
      circ(M.x,M.y,4.5,'#6e4326');
      txt(st.rough?'rough rock':'mirror',M.x,M.y+46,17,'#4a2410','center');
      /* the idea: the normal and the two equal angles (or many small normals on a rough rock) */
      if(st.norm){
        if(st.rough){
          F.forEach(function(g){
            var e1={x:g.c.x+g.n.x*26,y:g.c.y+g.n.y*26};
            line2(g.c.x,g.c.y,e1.x,e1.y,'#17395c',2.5,[5,4]);
          });
        }else{
          var ne=at(M,nu,112),a1=at(M,nu,12),a2=at(a1,nu-90,12),a3=at(M,nu-90,12),mid;
          line2(M.x,M.y,ne.x,ne.y,'#17395c',3,[8,6]);
          ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a1.x,a1.y);ctx.lineTo(a2.x,a2.y);ctx.lineTo(a3.x,a3.y);ctx.stroke();
          arc(M,nu,RHO,58,'#2a7fc9',4);
          mid=at(M,RHO+20,100);chip('in '+iDeg+'°',mid.x,mid.y+6,'center','#2a7fc9','#ffffff');
          if(s>L1){arc(M,nu,nu-iDeg,58,'#e2574c',4);mid=at(M,nu-iDeg-20,100);chip('out '+iDeg+'°',mid.x,mid.y+6,'center','#e2574c','#ffffff');}
          mid=at(M,nu,128);chip('normal',mid.x,mid.y+6,'center',CW,'#17395c');
        }
      }
      /* the helpers */
      A=spr('zara',st.phase==='fly'?'think':(st.cel>0?'cheer':'happy'),'mug');
      if(A)ctx.drawImage(A,6,258-(st.cel>0?Math.abs(Math.sin(st.cel*9))*8:0),44,73);
      A=spr('biscuit',hitK?'wow':'happy','');
      if(A)ctx.drawImage(A,446,276-(hitK&&st.hop>0?Math.abs(Math.sin(st.hop*14))*10:0),48,48);
      /* the words on the canvas */
      chip('Mirror turned: '+turned()+'°',6,30,'left',CW,'#17395c',20);
      var stat=st.phase==='idle'?'Press FLASH!':(st.phase==='fly'&&!st.arr?'Light is on its way':(st.rough?'Scattered everywhere!':(hitK===4?'The nest is lit!':'Hit the '+TGN[k-1]+'!')));
      chip(stat,514,30,'right',CW,st.rough&&st.phase==='done'?'#b04a2f':'#17395c',20);
      var cap=st.rough?(st.norm?'Each bump has its own normal':'Rough: the light goes everywhere'):(st.phase==='idle'?'Turn the mirror, then press FLASH!':(st.phase==='fly'?'Light goes in straight lines':'It bounced off the mirror!'));
      txt(cap,262,331,18,'#fff6e8','center');
    }

    /* ---------- game B: Zara and her image ---------- */
    function drawB(){
      var G=gB(),d=st.d,i,w=PH*.6,sp,y1=322,mx1=(G.xz+XM)/2,mx2=(XM+G.xi)/2,ang=angB();
      var s=st.phase==='idle'?-1:(st.phase==='done'?1e9:st.t*V),L=st.L1,on=st.phase!=='idle',showR=on||st.norm,hw;
      if(st.phase==='idle')L=Math.hypot(XM-G.toe.x,G.H.y-G.toe.y);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,0,520,340);
      if(bg.complete&&bg.naturalWidth)ctx.drawImage(bg,0,0,520,221);
      ctx.fillStyle='#d98b5f';ctx.fillRect(0,186,520,154);
      ctx.strokeStyle='#c97a4e';ctx.lineWidth=2;for(i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,186);ctx.lineTo(i*80-20,340);ctx.stroke();}
      /* the mirror, or a rough wall */
      ctx.fillStyle='rgba(60,30,10,.2)';ctx.beginPath();ctx.ellipse(XM+4,FY+16,26,7,0,0,7);ctx.fill();
      if(st.rough){
        rr2(XM-9,92,18,208,6);ctx.fillStyle='#9a8f86';ctx.fill();
        for(i=100;i<296;i+=16)circ(XM-9,i,6,'#8d8279');
      }else{
        rr2(XM-9,92,18,208,6);ctx.fillStyle='#8a5530';ctx.fill();
        rr2(XM-5,98,10,196,3);ctx.fillStyle='#d6eefa';ctx.fill();
        ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(XM-3,106,3,64);
        ctx.fillStyle='#6e4326';ctx.fillRect(XM-16,298,32,7);
      }
      /* Zara, and her image (the same picture, flipped, as far behind the mirror as she is in front) */
      ctx.fillStyle='rgba(60,30,10,.18)';ctx.beginPath();ctx.ellipse(G.xz,FY+2,30,7,0,0,7);ctx.fill();
      sp=spr('zara',st.phase==='done'?'cheer':'happy','mug');
      if(sp&&!st.rough){ctx.save();ctx.globalAlpha=.55;ctx.translate(G.xi,0);ctx.scale(-1,1);ctx.drawImage(sp,-w/2,FY-PH,w,PH);ctx.restore();}
      if(sp)ctx.drawImage(sp,G.xz-w/2,FY-PH,w,PH);
      if(st.scr&&!st.rough){
        line2(G.xi,262,G.xi,FY+8,'#6e4326',4);
        rr2(G.xi-31,190,62,72,6);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#6e4326';ctx.lineWidth=3;ctx.stroke();
        txt('blank',G.xi,232,17,'#9a8f86','center');
      }
      /* the light from her toes to her eyes, and the idea */
      if(showR){
        var pf=on?clamp(s/L,0,1):1,qf=on?clamp((s-L)/L,0,1):1,al=on?1:.55;
        beam(G.toe,G.H,pf,al,3);beam(G.H,G.eye,qf,al,3);
        if(pf>=1)head(G.toe,G.H);if(qf>=1)head(G.H,G.eye);
        if(on&&st.phase==='fly'&&s<2*L)pulse(s<L?lerp(G.toe,G.H,s/L):lerp(G.H,G.eye,(s-L)/L));
      }
      if(st.rough&&on){
        [[-1,-1.2],[-1,-.45],[-1,.1],[-1,.7]].forEach(function(v,n){
          var l=Math.hypot(v[0],v[1]),e={x:G.H.x+v[0]/l*(70+n*6),y:G.H.y+v[1]/l*(70+n*6)};
          beam(G.H,e,clamp((s-L)/70,0,1),.8,2.5);
        });
      }
      if(st.norm){
        line2(Math.max(G.xz+22,XM-120),G.H.y,XM-2,G.H.y,'#17395c',3,[8,6]);
        if(!st.rough){
          line2(XM+2,G.H.y,XM+62,G.H.y,'#17395c',3,[8,6]);
          line2(XM,G.H.y,G.xi,G.toe.y,'#ff8c00',3,[7,6]);
          circ(G.xi,G.toe.y,5,'#ff8c00');
          chip('normal',XM+8,G.H.y-10,'left',CW,'#17395c');
        }
        chip('in '+ang+'° = out '+ang+'°',6,66,'left','#2a7fc9','#ffffff');
      }
      /* the picture labels */
      chip(st.rough?'rough wall':'mirror',XM,78,'center',CW,'#17395c');
      if(!st.rough){
        hw=G.xi;
        if(st.norm){
          chip('image',hw,128,'center',CW,'#17395c');chip('(no light really',hw,152,'center',CW,'#b04a2f');chip('goes here)',hw,176,'center',CW,'#b04a2f');
        }else chip('image',hw,172,'center',CW,'#17395c');
      }
      /* the distances */
      chip(d+' m',mx1,303,'center','#2a7fc9','#ffffff');
      arrow(mx1,y1,G.xz+2,y1,'#2a7fc9',3);arrow(mx1,y1,XM-2,y1,'#2a7fc9',3);
      if(!st.rough){
        chip(d+' m',mx2,303,'center','#e2574c','#ffffff');
        arrow(mx2,y1,XM+2,y1,'#e2574c',3);arrow(mx2,y1,G.xi-2,y1,'#e2574c',3);
      }
      chip('Zara: '+d+' m in front',6,30,'left',CW,'#17395c',20);
      chip(st.rough?'No image!':(st.scr?'Screen: blank!':'Image: '+d+' m behind'),514,30,'right',CW,st.rough?'#b04a2f':'#17395c',20);
    }

    api.onDraw(function(){if(st.mode==='A')drawA();else drawB();});
  },

  /* 4. the reveal: the words arrive because the story needed them */
  reveal:[
    {who:'zara',face:'happy',holds:{zara:'mug'},say:function(E){
      var p=E.pred,L=E.last||{};
      var head=p==='equal'?'You guessed it <b>bounces off to the right, at the same slant</b>. Right!':(p==='back'?'You guessed it comes <b>straight back to the torch</b>. Not this time!':'You guessed it <b>stops on the mirror</b>. Not this time!');
      var tail=(L.mode==='A'&&!L.rough&&L.i)?' On your last flash the mirror was turned '+L.turned+'°. The light came in at '+L.i+'° and went out at '+L.i+'°, and it landed on the '+L.target+'.':' In the toy the light always leaves on the other side, at the very same slant as it came in.';
      return head+tail;}},
    {who:'zara',face:'cheer',say:'Light travels in straight lines. We draw each line with an arrow and call it a {{ray}}. The torch sends a ray to the mirror, and the mirror sends it off again. That bounce is called {{reflection}}.'},
    {who:'noor',face:'smug',say:'Easy. The angle is between the ray and the mirror. Obviously. (Noor says “obviously” when she is guessing.)'},
    {who:'zara',face:'smug',say:'Not quite! Draw a dashed line standing up at 90° (a square corner) from the mirror. That line is the {{normal}}. We always measure angles from the normal, never from the mirror.'},
    {who:'zara',face:'cheer',say:'Switch on “Show the normal and angles”. The angle IN (the angle of incidence) always equals the angle OUT (the angle of reflection). Look: 20° and 20°, 30° and 30°, up to 60° and 60°. Setting 4 lights the nest: 50° in, 50° out.'},
    {who:'narrator',say:'Just then Mr Gurgle waddled up to Zara’s mirror and met another pigeon. Both puffed up. “Hroo!” “Hroo!” Neither would move. The “other pigeon” was only Mr Gurgle’s own picture in the mirror, called an {{image}}.'},
    {who:'zara',face:'cheer',holds:{zara:'mug'},say:'An image in a flat mirror is the same size as you. It seems as far BEHIND the mirror as you are in FRONT: at 3 m, it seems 3 m behind. It is the right way up, but left and right are swapped. Watch my mug jump hands!'},
    {who:'zara',face:'smug',holds:{zara:'mug'},say:'But the image is not really behind the mirror. No light goes there, so a paper screen there stays blank. And a rough rock? It scatters the light in all directions, so it makes no image at all.'}
  ],

  /* 5. "But WHY?" (Sami, endlessly curious) */
  why:[
    {q:'When I only tilt the spanner a little, why does the spot jump so far?',a:'Turn a mirror by 10° and the normal turns 10° too. The angle in grows by 10°, and the angle out grows by 10° too, on the other side of the normal. The two changes add up, so the reflected {{ray}} swings 20°. In Zara’s toy, one click turns the mirror 10° and the light 20°.'},
    {q:'A white wall does not show my face. Does the wall not reflect any light?',a:'It does! That is how you see the wall at all. But the wall is rough, with tiny bumps. Each bump is tilted a different way. So each {{ray}} bounces off in its own direction, by the same rule, measured from its own {{normal}}. The light scatters everywhere, so no {{image}} forms. A smooth mirror keeps the rays tidy.'},
    {q:'Is there a secret room behind the mirror, with another Zara in it?',a:'No! No light goes behind the mirror. Your eye gets the reflected rays and your brain traces them straight back. They seem to come from a spot behind the mirror, as far back as you are in front. That spot is the {{image}}, and nothing is really there.'},
    {q:'Why do words look backwards in a mirror?',a:'The {{image}} is swapped left to right. Hold a card that says ZARA to a mirror. The Z is on the left of the card, but it seems to be on the right in the image. So the whole word looks backwards. Letters like A, H, M, O and T look the same, because they are the same on both sides.'}
  ],

  /* 6. Your Turn to Play */
  turn:[
    {type:'fill',c:'lm-reflect',uses:['normal'],q:'We measure the angles of a bounced ray from a dashed line at 90° to the mirror. That line is called the ___.',
      bank:['reflection','normal','image'],a:'normal',
      why:'The normal is the dashed line at 90° (a square corner) to the surface. We measure the angle of the ray coming in, and the angle of the ray going out, from the normal.'},
    {type:'num',c:'lm-reflect',uses:['normal','reflection'],q:'A ray hits a flat mirror and makes an angle of 35° with the normal. What angle does the reflected ray make with the normal?',
      a:35,unit:'degrees',min:0,max:90,step:5,wrong:{'55':'lm-from-surface'},
      why:'The angle going out equals the angle coming in, both measured from the normal. So it is 35° too. (The 55° answer is the angle between the ray and the mirror itself, which is 90° minus 35°.)'},
    {type:'teach',c:'lm-image',uses:['image'],q:'(Biscuit pats the mirror. “Mrrow?” She wants to know why she cannot reach the cat behind the glass.) What do you teach her?',
      opts:[{t:'The cat is in a secret room, and the glass is too hard',m:'lm-image-behind-real'},'It is only an image. No real cat is there',{t:'The cat is a sticker on the front of the mirror'}],a:1,
      why:'An image only SEEMS to be behind the mirror. The mirror sends light to your eyes, and your brain traces it back. No light and no cat are really back there, so Biscuit pats the glass and nothing happens.'},
    {type:'order',c:'lm-reflect',uses:['ray','reflection'],q:'Put the journey of the light in order, from the torch to the nest.',
      items:['The torch sends out a ray of light','The ray hits the flat mirror','The mirror reflects the ray, with equal angles','The reflected ray lands on the nest'],
      why:'The torch sends a ray. It hits the mirror and is reflected, and the angle out equals the angle in. Then the reflected ray travels on in a straight line until it lands on the nest.'},
    {c:'lm-image',uses:['image'],q:'Sami holds up a card with a big letter R and looks at its image in the flat mirror. What does the image of the R look like?',
      opts:[{t:'Just the same as the real R, the right way round',m:'lm-no-swap'},{t:'Upside down, with the top at the bottom'},'Flipped left to right, like a backwards R'],a:2,
      why:'The image is the right way up, but swapped left to right. So the R looks backwards, just like words in a mirror.'},
    {type:'num',c:'lm-image',uses:['image'],q:'Zara stands 3 m in front of a flat mirror. How many metres BEHIND the mirror does her image seem to be?',
      a:3,unit:'metres',min:0,max:8,step:1,wrong:{'6':'lm-image-distance'},
      why:'The image seems as far behind the mirror as Zara is in front of it, so 3 m. (From Zara to her image it is 3 m + 3 m = 6 m.)'}
  ],

  /* practice questions: asked later in review, never in the chapter */
  more:[
    {type:'num',c:'lm-reflect',uses:['ray','normal'],q:'A ray hits a flat mirror at 40° to the normal. What is the angle between the ray coming in and the ray going out?',
      a:80,unit:'degrees',min:0,max:180,step:5,
      why:'The ray goes out at 40° on the other side of the normal. So the angle between the two rays is 40° + 40° = 80°.'},
    {c:'lm-reflect',uses:['ray','normal','reflection'],q:'A ray hits a flat mirror at 70° to the normal. What angle does the reflected ray make with the mirror’s surface?',
      opts:[{t:'70 degrees',m:'lm-from-surface'},'90 degrees','20 degrees'],a:2,
      why:'The reflected ray is also at 70° to the normal. The normal is at 90° to the mirror, so 90° − 70° = 20° from the surface.'},
    {type:'num',c:'lm-image',uses:['image'],q:'Noor stands 4 m in front of a flat mirror. How many metres is it from Noor to her image?',
      a:8,unit:'metres',min:0,max:20,step:1,wrong:{'4':'lm-image-distance'},
      why:'The image seems 4 m behind the mirror. Noor is 4 m in front of it. So the distance is 4 + 4 = 8 m.'},
    {c:'lm-image',uses:['image'],q:'Bilal faces a flat mirror and raises his left hand. What does his image seem to do?',
      opts:['Raise its right hand',{t:'Raise its left hand',m:'lm-no-swap'},'Raise both of its hands'],a:0,
      why:'The image in a flat mirror is swapped left to right. So your left hand looks like the image’s right hand.'}
  ],

  /* warm-ups used later: a different story, no toy needed */
  recall:[
    {c:'lm-reflect',q:'Noor shines her torch at a flat mirror on a wall. Her ray arrives from the left, at a slant. Where does it go?',
      opts:[{t:'It sinks into the mirror and stops there'},'It bounces off to the right, at the same slant',{t:'It comes straight back to Noor along the way it came',m:'lm-straight-back'}],a:1,
      why:'A ray that comes in at a slant leaves at the same slant, on the other side of the normal. It only comes straight back if it hits the mirror head-on.'},
    {type:'num',c:'lm-reflect',uses:['normal'],q:'A ray hits a mirror and makes 25° with the mirror’s surface. What angle does it make with the normal?',
      a:65,unit:'degrees',min:0,max:90,step:5,wrong:{'25':'lm-from-surface'},
      why:'The normal is at 90° to the mirror, so the ray’s angle with the normal is 90° minus 25°, which is 65°. Scientists measure from the normal, not from the mirror.'},
    {c:'lm-image',q:'A white wall is covered in tiny bumps. A lamp shines on it. What happens to the light?',
      opts:[{t:'It is not reflected at all, so the wall looks black',m:'lm-rough-none'},{t:'It all bounces straight back to the lamp',m:'lm-straight-back'},'It scatters in all directions, so no image forms'],a:2,
      why:'A rough wall does reflect light, which is how you see it. But each bump is tilted a different way, so the light scatters in all directions and no image forms.'},
    {c:'lm-image',uses:['image'],q:'The word AMBULANCE is painted backwards on the front of an ambulance. Why?',
      opts:['The driver ahead reads it correctly in a mirror',{t:'A mirror shows words just as they are, so it is for style',m:'lm-no-swap'},{t:'Backwards letters are easier to see from far away'}],a:0,
      why:'An image in a mirror is swapped left to right. A word painted backwards looks the right way round in a mirror, so the driver ahead can read it.'}
  ],

  gadget:{id:'mirror',name:'Flat Mirror',line:'Back home, Khala Zara hangs a small flat mirror on the wall. “Not another spanner, Sami,” she says. “It shows me when my hair looks like a nest. Today it does.”'},

  /* the cliffhanger: leads into chapter 3 (the bent spanner in the glass of water) */
  next:{
    beats:[
      {who:'narrator',say:'The day was nearly over. Zara collected her tools. The spanner was covered in fingerprints from all that aiming, so she wiped it clean.'},
      {who:'narrator',scene:'park',say:'Next day everyone went for a picnic in the park. On the blanket stood Mr Gurgle’s drinking glass, full of water. “A quick rinse,” said Zara. She dipped the spanner into the glass.'},
      {who:'narrator',say:'The spanner looked bent. It looked as if it had snapped in two, right at the water.'},
      {who:'sami',face:'wow',say:'KHALA! You broke your spanner!'}
    ],
    teaser:'Coming next: a spanner that snaps in water…'
  }
});
})();
