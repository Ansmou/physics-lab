/* Physics Lab next: hand-built vector art (characters, the rooftop vista, props, sprites).
   Everything is plain SVG built in code: no image files, crisp at any size, light on the phone. */
(function(){
'use strict';
var ART=window.ART={};
var INK='#2b1d16';
if(!ART.ctx)ART.ctx={world:null,scene:'roof'};

/* ---------- faces ---------- */
function eye(x,y,k,look,lid){
  var lx=(look&&look[0]||0)*k,ly=(look&&look[1]||0)*k;
  return '<g class="eye" style="transform-box:fill-box;transform-origin:center"><ellipse cx="'+x+'" cy="'+y+'" rx="'+5.4*k+'" ry="'+6.2*k+'" fill="#fff"/>'
    +'<circle cx="'+(x+lx+.6*k)+'" cy="'+(y+ly+.5*k)+'" r="'+3.5*k+'" fill="'+INK+'"/>'
    +'<circle cx="'+(x+lx+1.8*k)+'" cy="'+(y+ly-1*k)+'" r="'+1.2*k+'" fill="#fff"/>'
    +(lid?'<path d="M'+(x-5.8*k)+' '+(y-1.5*k)+' Q'+x+' '+(y-9*k)+' '+(x+5.8*k)+' '+(y-1.5*k)+' L'+(x+5.8*k)+' '+(y-6.5*k)+' L'+(x-5.8*k)+' '+(y-6.5*k)+'Z" fill="SKIN"/>':'')
    +'</g>';
}
/* expr: happy cheer wow think smug worry */
ART.face=function(expr,cx,cy,k,skin){
  k=k||1;var dx=11*k,out='',browL,browR,mouth,look=[0,0],lid=false,es=1;
  var by=cy-12*k;
  switch(expr){
    case 'cheer':browL=[-6,-2,6,-3];browR=[-6,-3,6,-2];mouth='<path d="M'+(cx-9*k)+' '+(cy+9*k)+' Q'+cx+' '+(cy+24*k)+' '+(cx+9*k)+' '+(cy+9*k)+'Z" fill="#8a2f2f"/><path d="M'+(cx-5*k)+' '+(cy+16*k)+' Q'+cx+' '+(cy+21*k)+' '+(cx+5*k)+' '+(cy+16*k)+'" fill="#ee7a7a" stroke="none"/>';break;
    case 'wow':browL=[-6,-5,6,-6];browR=[-6,-6,6,-5];es=1.15;mouth='<ellipse cx="'+cx+'" cy="'+(cy+13*k)+'" rx="'+4.5*k+'" ry="'+6*k+'" fill="#8a2f2f"/>';break;
    case 'think':browL=[-6,-2,6,-6];browR=[-6,-1,6,-1];look=[2.4,-3];mouth='<path d="M'+(cx-5*k)+' '+(cy+13*k)+' Q'+(cx+2*k)+' '+(cy+11*k)+' '+(cx+8*k)+' '+(cy+8*k)+'" fill="none" stroke="'+INK+'" stroke-width="'+2*k+'" stroke-linecap="round"/>';break;
    case 'smug':browL=[-6,-1,6,-3];browR=[-6,-3,6,-1];lid=true;mouth='<path d="M'+(cx-8*k)+' '+(cy+11*k)+' Q'+(cx+1*k)+' '+(cy+17*k)+' '+(cx+9*k)+' '+(cy+8*k)+'" fill="none" stroke="'+INK+'" stroke-width="'+2.2*k+'" stroke-linecap="round"/>';break;
    case 'worry':browL=[-6,-3,6,0];browR=[-6,0,6,-3];mouth='<path d="M'+(cx-7*k)+' '+(cy+15*k)+' Q'+cx+' '+(cy+8*k)+' '+(cx+7*k)+' '+(cy+15*k)+'" fill="none" stroke="'+INK+'" stroke-width="'+2.2*k+'" stroke-linecap="round"/>';break;
    default:browL=[-6,-1,6,-2];browR=[-6,-2,6,-1];mouth='<path d="M'+(cx-8*k)+' '+(cy+10*k)+' Q'+cx+' '+(cy+19*k)+' '+(cx+8*k)+' '+(cy+10*k)+'" fill="none" stroke="'+INK+'" stroke-width="'+2.4*k+'" stroke-linecap="round"/>';
  }
  var brow=function(x,b){return '<path d="M'+(x+b[0]*k)+' '+(by+b[1]*k)+' L'+(x+b[2]*k)+' '+(by+b[3]*k)+'" stroke="'+INK+'" stroke-width="'+2.6*k+'" stroke-linecap="round" fill="none"/>';};
  out+=eye(cx-dx,cy-3*k,k*es,look,lid).replace(/SKIN/g,skin||'#c98a5a')+eye(cx+dx,cy-3*k,k*es,look,lid).replace(/SKIN/g,skin||'#c98a5a');
  out+=brow(cx-dx,browL)+brow(cx+dx,browR);
  out+='<ellipse cx="'+(cx-dx-5*k)+'" cy="'+(cy+8*k)+'" rx="'+4*k+'" ry="'+2.6*k+'" fill="#e8806a" opacity=".35"/><ellipse cx="'+(cx+dx+5*k)+'" cy="'+(cy+8*k)+'" rx="'+4*k+'" ry="'+2.6*k+'" fill="#e8806a" opacity=".35"/>';
  return out+mouth;
};

/* ---------- characters: each is drawn in a 120 x 200 box, feet at y = 196 ---------- */
function zaraBase(f,hold){
  var skin='#b9774a';
  return '<g class="ch zara">'
  +'<ellipse cx="60" cy="197" rx="40" ry="6" fill="rgba(60,40,20,.2)"/>'
  /* shalwar legs and slippers */
  +'<path d="M38 140 L35 190 Q35 196 43 196 L56 196 Q60 196 60 190 L60 140Z" fill="#1d7f74"/><path d="M60 140 L60 190 Q60 196 64 196 L77 196 Q85 196 85 190 L82 140Z" fill="#1d7f74"/>'
  +'<path d="M33 190 Q35 184 44 186 L58 188 L58 196 L38 196 Q31 196 33 190Z" fill="#7a4a2a"/><path d="M87 190 Q85 184 76 186 L62 188 L62 196 L82 196 Q89 196 87 190Z" fill="#7a4a2a"/>'
  /* kameez */
  +'<path d="M28 82 Q60 68 92 82 L102 152 Q60 166 18 152Z" fill="#2a9d8f"/><path d="M28 82 Q60 68 92 82 L94 96 Q60 84 26 96Z" fill="#33b3a3"/>'
  /* tool belt with spanner */
  +'<rect x="22" y="118" width="76" height="10" rx="5" fill="#e76f51"/><rect x="70" y="121" width="16" height="14" rx="3" fill="#c8553a"/>'
  +'<path d="M84 126 L100 100 L104 103 L92 128Z" fill="#aab4bd"/><circle cx="102" cy="100" r="6" fill="none" stroke="#aab4bd" stroke-width="3.5"/>'
  /* dupatta (mustard scarf) */
  +'<path d="M30 82 Q44 70 60 80 Q80 92 92 82 L98 112 Q92 150 80 168 Q86 130 66 112 Q50 98 34 100Z" fill="#f2b134"/><path d="M34 100 Q50 98 66 112" fill="none" stroke="#d99a1f" stroke-width="2"/>'
  /* arms */
  +'<path d="M30 86 Q12 108 24 130 L34 126 Q26 110 40 96Z" fill="#2a9d8f"/><ellipse cx="26" cy="132" rx="7" ry="7" fill="'+skin+'"/>'
  +(hold==='stopwatch'
    ?'<path d="M90 86 Q108 98 100 70 L92 72 Q98 90 86 90Z" fill="#2a9d8f"/><ellipse cx="98" cy="66" rx="7" ry="7" fill="'+skin+'"/><g><circle cx="100" cy="50" r="13" fill="#e8e8ee" stroke="#6b7480" stroke-width="3"/><circle cx="100" cy="50" r="9" fill="#fff"/><path d="M100 50 L100 43 M100 50 L105 53" stroke="#e2574c" stroke-width="2" stroke-linecap="round"/><rect x="97" y="34" width="6" height="5" rx="1" fill="#6b7480"/></g>'
    :(hold==='mug'
      ?'<path d="M90 86 Q106 100 96 124 L88 120 Q96 104 84 94Z" fill="#2a9d8f"/><ellipse cx="94" cy="124" rx="7" ry="7" fill="'+skin+'"/><rect x="88" y="108" width="17" height="16" rx="3" fill="#f6efe4" stroke="#d6ccb8" stroke-width="2"/><path d="M105 112 q8 2 0 10" fill="none" stroke="#d6ccb8" stroke-width="3"/><path d="M92 104 q-3 -6 1 -10 M99 104 q-3 -6 1 -10" fill="none" stroke="#fff" stroke-width="2" opacity=".8" class="steam"/>'
      :'<path d="M90 86 Q108 108 96 130 L88 126 Q98 108 84 96Z" fill="#2a9d8f"/><ellipse cx="94" cy="132" rx="7" ry="7" fill="'+skin+'"/>'))
  /* head */
  +'<ellipse cx="60" cy="52" rx="27" ry="28" fill="'+skin+'"/>'
  +'<path d="M31 50 Q28 18 60 20 Q92 18 89 50 Q84 34 60 34 Q36 34 31 50Z" fill="#3b3436"/><path d="M40 28 Q50 22 62 24" fill="none" stroke="#c9c3c7" stroke-width="4" stroke-linecap="round"/>'
  +'<circle cx="60" cy="14" r="13" fill="#3b3436"/><circle cx="60" cy="14" r="5" fill="none" stroke="#c9c3c7" stroke-width="3"/><rect x="50" y="10" width="34" height="4" rx="2" fill="#f4c542" transform="rotate(-18 60 14)"/>'
  +'<g fill="none" stroke="#6b4a2a" stroke-width="2.6"><circle cx="49" cy="33" r="8"/><circle cx="71" cy="33" r="8"/><path d="M57 33 L63 33"/></g><g fill="#bfe6ff" opacity=".45"><circle cx="49" cy="33" r="7"/><circle cx="71" cy="33" r="7"/></g>'
  +ART.face(f||'happy',60,55,1.0,skin)
  +'</g>';
}
function kid(o){
  var skin=o.skin||'#c98a5a',f=o.f||'happy';
  return '<g class="ch '+o.cls+'">'
  +'<ellipse cx="60" cy="197" rx="34" ry="6" fill="rgba(60,40,20,.2)"/>'
  +o.legs
  +o.body
  +o.arms(skin)
  +'<ellipse cx="60" cy="58" rx="28" ry="29" fill="'+skin+'"/>'
  +o.hair
  +ART.face(f,60,62,1.04,skin)
  +(o.extra||'')+'</g>';
}
function samiBase(f,hold){
  return kid({cls:'sami',f:f,skin:'#c98a5a',
    legs:'<rect x="40" y="150" width="15" height="40" rx="6" fill="#c98a5a"/><rect x="65" y="150" width="15" height="40" rx="6" fill="#c98a5a"/><path d="M36 188 Q38 182 56 184 L56 196 L38 196 Q32 196 36 188Z" fill="#fff"/><path d="M84 188 Q82 182 64 184 L64 196 L82 196 Q88 196 84 188Z" fill="#fff"/><rect x="36" y="190" width="20" height="5" fill="#e2574c"/><rect x="64" y="190" width="20" height="5" fill="#e2574c"/>',
    body:'<rect x="34" y="150" width="52" height="8" fill="#34507b"/><path d="M34 100 Q60 90 86 100 L90 156 L30 156Z" fill="#e2574c"/><path d="M34 118 Q60 128 86 118" fill="none" stroke="#c4433a" stroke-width="2"/><rect x="38" y="138" width="13" height="14" rx="3" fill="#34507b"/><circle cx="42" cy="136" r="3" fill="#ffd166"/><path d="M46 134 L50 130" stroke="#aab4bd" stroke-width="3" stroke-linecap="round"/><path d="M34 156 L40 190 L58 190 L60 156Z" fill="#34507b"/><path d="M60 156 L62 190 L80 190 L86 156Z" fill="#34507b"/>',
    arms:function(s){return hold==='rickshaw'
      ?'<g transform="translate(30 112)"><rect x="0" y="8" width="60" height="24" rx="8" fill="#e2574c" stroke="#b8372e" stroke-width="2"/><rect x="10" y="-4" width="36" height="16" rx="5" fill="#ee7a6e"/><rect x="16" y="0" width="12" height="9" rx="2" fill="#bfe6ff"/><rect x="31" y="0" width="12" height="9" rx="2" fill="#bfe6ff"/><circle cx="14" cy="34" r="7" fill="#2b1d16"/><circle cx="46" cy="34" r="7" fill="#2b1d16"/><circle cx="14" cy="34" r="3" fill="#c9c3c7"/><circle cx="46" cy="34" r="3" fill="#c9c3c7"/></g><path d="M34 104 Q22 120 36 138 L42 132 Q34 122 42 110Z" fill="#e2574c"/><ellipse cx="38" cy="136" rx="7" ry="7" fill="'+s+'"/><path d="M86 104 Q98 120 84 138 L78 132 Q86 122 78 110Z" fill="#e2574c"/><ellipse cx="82" cy="136" rx="7" ry="7" fill="'+s+'"/>'
      :'<path d="M34 104 Q16 122 24 144 L33 141 Q28 124 40 112Z" fill="#e2574c"/><ellipse cx="26" cy="147" rx="7" ry="7" fill="'+s+'"/><path d="M86 104 Q104 122 96 144 L87 141 Q92 124 80 112Z" fill="#e2574c"/><ellipse cx="94" cy="147" rx="7" ry="7" fill="'+s+'"/>';},
    hair:'<path d="M32 56 Q26 24 44 24 L48 12 L56 24 L64 8 L70 24 L82 14 L82 26 Q96 26 88 56 Q84 40 60 40 Q36 40 32 56Z" fill="#231f20"/><g><rect x="34" y="30" width="52" height="7" rx="3" fill="#6b7480"/><circle cx="46" cy="31" r="9" fill="#ffd166" stroke="#6b7480" stroke-width="3"/><circle cx="74" cy="31" r="9" fill="#ffd166" stroke="#6b7480" stroke-width="3"/><circle cx="43" cy="28" r="2.5" fill="#fff" opacity=".8"/><circle cx="71" cy="28" r="2.5" fill="#fff" opacity=".8"/></g>'});
};
function noorBase(f,hold){
  return kid({cls:'noor',f:f,skin:'#c98a5a',
    legs:'<path d="M42 146 L40 190 Q40 196 46 196 L56 196 L58 146Z" fill="#c2467d"/><path d="M62 146 L64 196 L74 196 Q80 196 80 190 L78 146Z" fill="#c2467d"/><path d="M36 190 Q38 184 56 186 L56 196 L40 196 Q34 196 36 190Z" fill="#7a3b2a"/><path d="M84 190 Q82 184 64 186 L64 196 L80 196 Q86 196 84 190Z" fill="#7a3b2a"/>',
    body:'<path d="M32 100 Q60 90 88 100 L98 156 Q60 166 22 156Z" fill="#f6c445"/><path d="M32 100 Q60 90 88 100 L90 110 Q60 100 30 110Z" fill="#ffd966"/><path d="M26 112 Q60 134 94 112" fill="none" stroke="#e0a82a" stroke-width="2"/><circle cx="60" cy="138" r="3" fill="#e0a82a"/><circle cx="60" cy="150" r="3" fill="#e0a82a"/>',
    arms:function(s){return '<path d="M34 104 Q14 120 26 140 L35 136 Q28 122 42 112Z" fill="#f6c445"/><ellipse cx="30" cy="142" rx="7" ry="7" fill="'+s+'"/><path d="M86 104 Q100 114 92 134 L84 130 Q88 118 80 112Z" fill="#f6c445"/><g transform="translate(56 118)"><rect x="0" y="0" width="38" height="46" rx="3" fill="#3f87c9" transform="rotate(-8 19 23)"/><rect x="4" y="5" width="30" height="36" rx="2" fill="#fff6dc" transform="rotate(-8 19 23)"/><path d="M10 14 h18 M10 21 h18 M10 28 h12" stroke="#c9b98a" stroke-width="2" transform="rotate(-8 19 23)"/></g><ellipse cx="90" cy="136" rx="7" ry="7" fill="'+s+'"/>';},
    hair:'<path d="M32 58 Q28 22 60 22 Q92 22 88 58 Q84 38 60 38 Q36 38 32 58Z" fill="#231f20"/><path d="M82 40 Q100 56 96 96 Q94 112 100 130" fill="none" stroke="#231f20" stroke-width="12" stroke-linecap="round"/><g fill="#c2467d"><rect x="32" y="28" width="56" height="6" rx="3" transform="rotate(-4 60 31)"/></g><circle cx="99" cy="124" r="7" fill="#c2467d"/>',
    extra:'<g fill="none" stroke="#6b4a2a" stroke-width="2.4"><circle cx="49" cy="59" r="9"/><circle cx="71" cy="59" r="9"/><path d="M58 59 L62 59"/></g>'});
};
ART.biscuit=function(f){
  var happy=f!=='worry';
  return '<g class="ch biscuit"><ellipse cx="50" cy="94" rx="34" ry="5" fill="rgba(60,40,20,.2)"/>'
  +'<g class="tail" style="transform-box:fill-box;transform-origin:10% 90%"><path d="M76 84 Q104 80 98 56 Q96 48 90 52 Q94 70 76 72Z" fill="#f29a4a"/><path d="M96 58 Q99 62 98 66 M92 76 L98 78" stroke="#d9772a" stroke-width="3" fill="none"/></g>'
  +'<path d="M20 90 Q14 60 38 56 Q64 52 74 70 Q82 90 70 92Z" fill="#f29a4a"/><path d="M32 60 L36 76 M44 58 L46 76 M56 58 L56 74" stroke="#d9772a" stroke-width="3.2" stroke-linecap="round"/><path d="M28 92 Q36 72 54 76 Q62 90 54 92Z" fill="#fbe3c4"/>'
  +'<circle cx="38" cy="46" r="22" fill="#f29a4a"/><path d="M20 34 L18 12 L34 26Z" fill="#f29a4a"/><path d="M56 34 L58 12 L42 26Z" fill="#f29a4a"/><path d="M22 28 L22 18 L30 25Z M54 28 L54 18 L46 25Z" fill="#f4b9a8"/><path d="M30 28 L32 36 M38 26 L38 36 M46 28 L44 36" stroke="#d9772a" stroke-width="3" stroke-linecap="round"/>'
  +'<g class="eye" style="transform-box:fill-box;transform-origin:center"><ellipse cx="30" cy="48" rx="4" ry="5" fill="#fff"/><ellipse cx="46" cy="48" rx="4" ry="5" fill="#fff"/><ellipse cx="30.6" cy="48.4" rx="2.2" ry="4" fill="#2b1d16"/><ellipse cx="46.6" cy="48.4" rx="2.2" ry="4" fill="#2b1d16"/></g>'
  +'<path d="M36 56 L40 56 L38 59Z" fill="#e88a8a"/><path d="M38 59 Q34 64 30 61 M38 59 Q42 64 46 61" fill="none" stroke="'+INK+'" stroke-width="1.8" stroke-linecap="round"/>'
  +'<g stroke="#fff" stroke-width="1.6" stroke-linecap="round"><path d="M22 56 L8 54 M22 60 L9 62 M54 56 L68 54 M54 60 L67 62"/></g></g>';
};
ART.gurgle=function(f){
  return '<g class="ch gurgle"><ellipse cx="50" cy="96" rx="30" ry="4" fill="rgba(60,40,20,.2)"/>'
  +'<path d="M40 90 L38 98 M60 90 L62 98" stroke="#d98a8a" stroke-width="4" stroke-linecap="round"/><path d="M34 98 L42 98 M58 98 L66 98" stroke="#d98a8a" stroke-width="3" stroke-linecap="round"/>'
  +'<path d="M18 62 Q16 90 44 92 Q76 92 84 66 Q88 50 70 46 Q40 40 18 62Z" fill="#8e9aa6"/><path d="M36 60 Q60 52 78 66 Q70 84 46 82Z" fill="#6d7885"/><path d="M80 62 Q96 70 90 84 Q80 80 76 70Z" fill="#5d6772"/>'
  +'<path d="M28 44 Q22 62 34 66 Q46 62 44 44Z" fill="#4fae9b"/><path d="M30 50 Q34 58 42 52" fill="none" stroke="#8b6fb0" stroke-width="4" opacity=".7"/>'
  +'<circle cx="36" cy="34" r="16" fill="#8e9aa6"/><path d="M20 36 L8 40 L20 44Z" fill="#f2c3a0"/><circle cx="22" cy="36" r="2" fill="#e8b08c"/>'
  +'<g class="eye" style="transform-box:fill-box;transform-origin:center"><circle cx="34" cy="31" r="4.6" fill="#f29a4a"/><circle cx="34.6" cy="31" r="2.3" fill="'+INK+'"/></g>'
  +'<path d="M26 24 L42 28" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/></g>';
};

/* ---------- props: small flat objects, drawn in a 100 x 100 box ---------- */
ART.props={
  kite:'<path d="M50 6 L84 40 L50 78 L16 40Z" fill="#e2574c"/><path d="M50 6 L84 40 L50 40Z" fill="#f29a4a"/><path d="M50 40 L16 40 L50 78Z" fill="#ffd166"/><path d="M50 6 L50 78 M16 40 L84 40" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M50 78 Q40 88 52 92 Q64 96 52 100" fill="none" stroke="#6b4a2a" stroke-width="3"/><path d="M46 84 l-8 -2 l4 6z M54 92 l8 -2 l-4 6z" fill="#3f87c9"/>',
  kettle:'<rect x="14" y="76" width="72" height="14" rx="5" fill="#6b7480"/><path d="M24 76 Q22 44 50 40 Q78 44 76 76Z" fill="#e8b948"/><path d="M30 76 Q30 52 50 48 Q40 56 40 76Z" fill="#f6d36e" opacity=".8"/><rect x="42" y="30" width="16" height="10" rx="5" fill="#c9962a"/><path d="M76 60 Q96 54 92 40" fill="none" stroke="#c9962a" stroke-width="7" stroke-linecap="round"/><path d="M26 58 Q8 56 12 38" fill="none" stroke="#c9962a" stroke-width="6" stroke-linecap="round"/><path d="M40 22 q-6 -8 0 -14 M52 24 q-6 -8 0 -14 M62 22 q-5 -7 0 -12" fill="none" stroke="#bcd6e8" stroke-width="3.5" stroke-linecap="round" class="steam"/>',
  radio:'<rect x="10" y="34" width="80" height="52" rx="8" fill="#3f87c9"/><rect x="16" y="40" width="68" height="40" rx="5" fill="#2e6ea8"/><circle cx="34" cy="62" r="13" fill="#e8d9b0"/><circle cx="34" cy="62" r="7" fill="#c9b98a"/><g stroke="#e8d9b0" stroke-width="3" stroke-linecap="round"><path d="M56 50 h22 M56 58 h22 M56 66 h22"/></g><path d="M20 34 L40 8" stroke="#aab4bd" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="8" r="3.5" fill="#aab4bd"/><path d="M72 18 q10 8 0 16 M80 12 q16 14 0 28" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" class="wave"/>',
  lamp:'<path d="M26 86 L74 86 L70 74 L30 74Z" fill="#6b7480"/><rect x="46" y="38" width="8" height="38" fill="#6b7480"/><path d="M28 40 Q50 4 72 40Z" fill="#f29a4a"/><circle cx="50" cy="42" r="9" fill="#ffe27a"/><path d="M50 52 L50 60 M34 52 L28 60 M66 52 L72 60" stroke="#ffe27a" stroke-width="3" stroke-linecap="round" opacity=".8" class="glow"/><path d="M76 20 L68 34 L76 34 L70 48" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-linejoin="round"/>',
  atom:'<path d="M26 22 Q22 12 50 12 Q78 12 74 22 L72 80 Q70 90 50 90 Q30 90 28 80Z" fill="#cfe9f6" opacity=".85"/><rect x="30" y="8" width="40" height="10" rx="4" fill="#aa6b3a"/><circle cx="50" cy="52" r="8" fill="#e2574c"/><circle cx="44" cy="58" r="5" fill="#3f87c9"/><ellipse cx="50" cy="52" rx="24" ry="10" fill="none" stroke="#9b7ed8" stroke-width="2.5" transform="rotate(-30 50 52)"/><ellipse cx="50" cy="52" rx="24" ry="10" fill="none" stroke="#9b7ed8" stroke-width="2.5" transform="rotate(30 50 52)"/><circle cx="68" cy="42" r="3.5" fill="#ffd166" class="orb"/><circle cx="32" cy="62" r="3.5" fill="#ffd166"/>',
  scope:'<path d="M50 56 L26 94 M50 56 L74 94 M50 56 L50 94" stroke="#6b4a2a" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-28 50 40)"><rect x="12" y="30" width="62" height="18" rx="5" fill="#3f87c9"/><rect x="62" y="26" width="22" height="26" rx="5" fill="#2e6ea8"/><rect x="6" y="32" width="10" height="14" rx="3" fill="#ffd166"/></g><circle cx="82" cy="14" r="3" fill="#ffd166"/><circle cx="20" cy="12" r="2.4" fill="#fff"/><circle cx="90" cy="34" r="2" fill="#fff"/>',
  board:'<rect x="16" y="10" width="68" height="84" rx="8" fill="#b97c43"/><rect x="22" y="20" width="56" height="68" rx="4" fill="#fff6dc"/><rect x="38" y="6" width="24" height="12" rx="4" fill="#6b7480"/><path d="M30 38 l6 6 l12 -14" fill="none" stroke="#5fa84f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 36 h18 M30 56 h42 M30 68 h42" stroke="#c9b98a" stroke-width="3" stroke-linecap="round"/><g transform="rotate(18 70 76)"><rect x="44" y="72" width="54" height="10" rx="2" fill="#f2b134"/><path d="M52 72 v5 M60 72 v7 M68 72 v5 M76 72 v7 M84 72 v5" stroke="#8a6a1a" stroke-width="2"/></g>',
  book:'<path d="M8 28 Q30 20 50 30 Q70 20 92 28 L92 84 Q70 76 50 86 Q30 76 8 84Z" fill="#fff6dc" stroke="#d9c9a0" stroke-width="3"/><path d="M50 30 L50 86" stroke="#d9c9a0" stroke-width="3"/><g stroke="#c9b98a" stroke-width="3" stroke-linecap="round"><path d="M16 42 q14 -4 28 2 M16 52 q14 -4 28 2 M16 62 q14 -4 28 2 M56 44 q14 -6 28 -2 M56 54 q14 -6 28 -2 M56 64 q14 -6 28 -2"/></g><path d="M70 8 l4 10 l11 1 l-8 7 l3 11 l-10 -6 l-10 6 l3 -11 l-8 -7 l11 -1z" fill="#ffd166" stroke="#e29b2c" stroke-width="2"/>',
  rickshaw:'<path d="M14 66 L14 40 Q14 28 28 28 L74 28 Q86 28 86 40 L86 66Z" fill="#e2574c"/><path d="M20 40 Q20 34 28 34 L48 34 L48 52 L20 52Z" fill="#bfe6ff"/><path d="M54 34 L74 34 Q80 34 80 40 L80 52 L54 52Z" fill="#bfe6ff"/><path d="M10 28 Q50 6 90 28Z" fill="#ffd166"/><circle cx="28" cy="72" r="12" fill="#2b1d16"/><circle cx="72" cy="72" r="12" fill="#2b1d16"/><circle cx="28" cy="72" r="5" fill="#c9c3c7"/><circle cx="72" cy="72" r="5" fill="#c9c3c7"/><path d="M92 50 l8 -4 M92 58 l8 0" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>'
};
ART.rickshaw=function(col,cls){return '<svg viewBox="0 0 100 100" class="prop '+(cls||'')+'" aria-hidden="true">'+ART.props.rickshaw.replace(/#e2574c/g,col)+'</svg>';};
ART.prop=function(name,cls){return '<svg viewBox="0 0 100 100" class="prop '+(cls||'')+'" aria-hidden="true">'+ART.props[name]+'</svg>';};
/* gadgets that hang on Zara's shelf (one per finished episode) and the riddle box */
ART.props.chalkboard='<rect x="8" y="12" width="84" height="66" rx="6" fill="#8a5a2a"/><rect x="14" y="18" width="72" height="54" rx="3" fill="#2f5d4a"/><path d="M24 28 V62 H78" fill="none" stroke="#bfe0cf" stroke-width="2.4" stroke-linecap="round"/><path d="M24 62 L40 62 L58 42 L78 30" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="26" y="78" width="48" height="8" rx="2" fill="#6b4a2a"/><rect x="32" y="75" width="12" height="4" rx="1" fill="#fff"/><rect x="50" y="76" width="9" height="3" rx="1" fill="#ffd166"/>';
ART.props.ramp='<path d="M6 84 L94 84 L94 38Z" fill="#c98a4f"/><path d="M6 84 L94 38" stroke="#8a5530" stroke-width="4" stroke-linecap="round"/><path d="M16 84 L16 80 M30 84 L30 77 M44 84 L44 70 M58 84 L58 62 M72 84 L72 55" stroke="#a8683a" stroke-width="3"/><circle cx="46" cy="53" r="10" fill="#aab4bd" stroke="#6b7480" stroke-width="3"/><path d="M40 48 L52 58 M52 48 L40 58" stroke="#6b7480" stroke-width="2.4" stroke-linecap="round"/><path d="M14 42 l12 4 M10 52 l12 4 M18 32 l10 4" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>';
ART.props.spring='<rect x="34" y="10" width="32" height="56" rx="10" fill="#fff6dc" stroke="#b89868" stroke-width="3"/><g stroke="#8a6a4a" stroke-width="2.2" stroke-linecap="round"><path d="M40 22h9 M40 30h15 M40 38h9 M40 46h15 M40 54h9"/></g><rect x="44" y="34" width="12" height="5" rx="2.5" fill="#e2574c"/><path d="M50 66 V74 q-10 2 -10 9 q0 9 10 9 q10 0 10 -9" fill="none" stroke="#6b7480" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="7" r="4.5" fill="none" stroke="#6b7480" stroke-width="3"/>';
ART.props.riddle='<path d="M14 26 Q50 14 86 26 L86 82 Q50 92 14 82Z" fill="#fff6dc" stroke="#d9c9a0" stroke-width="3"/><text x="50" y="72" font-size="52" font-weight="700" text-anchor="middle" fill="#e2574c" font-family="Quicksand,Segoe UI,sans-serif">?</text><path d="M68 14 Q86 6 92 22 Q80 30 68 14Z" fill="#8e9aa6"/><path d="M70 17 Q80 17 88 22" stroke="#6d7885" stroke-width="2" fill="none"/>';
/* gadgets for the "Hot & Tiny" world */
ART.props.thermometer='<rect x="38" y="6" width="24" height="64" rx="12" fill="#fff6dc" stroke="#b89868" stroke-width="3"/><circle cx="50" cy="78" r="14" fill="#e2574c" stroke="#b89868" stroke-width="3"/><rect x="46" y="28" width="8" height="48" rx="4" fill="#e2574c"/><g stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round"><path d="M67 16h11 M67 26h6 M67 36h11 M67 46h6 M67 56h11"/></g><circle cx="46" cy="75" r="4" fill="#ff9a8a"/>';
ART.props.jar='<rect x="25" y="16" width="50" height="12" rx="3" fill="#aab4bd" stroke="#6b7480" stroke-width="2.5"/><path d="M28 28 Q22 38 24 50 L24 80 Q24 91 35 91 L65 91 Q76 91 76 80 L76 50 Q78 38 72 28Z" fill="#cfe9f6" stroke="#8fb8d0" stroke-width="3"/><path d="M26 52 L74 52 L74 82 Q74 89 66 89 L34 89 Q26 89 26 82Z" fill="#f29a4a"/><circle cx="40" cy="70" r="5" fill="#e07a1f"/><circle cx="58" cy="77" r="4" fill="#c96312"/><circle cx="50" cy="62" r="3.5" fill="#c96312"/><path d="M31 38 Q29 54 31 68" stroke="#fff" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/><path d="M30 20h40" stroke="#d9dee3" stroke-width="2.5" stroke-linecap="round"/>';
ART.props.spoons='<g transform="rotate(-24 50 52)"><ellipse cx="50" cy="20" rx="13" ry="16" fill="#c9d2da" stroke="#8a95a0" stroke-width="3"/><rect x="46" y="33" width="8" height="58" rx="4" fill="#c9d2da" stroke="#8a95a0" stroke-width="3"/></g><g transform="rotate(24 50 52)"><ellipse cx="50" cy="20" rx="13" ry="16" fill="#c98a4f" stroke="#8a5530" stroke-width="3"/><rect x="46" y="33" width="8" height="58" rx="4" fill="#c98a4f" stroke="#8a5530" stroke-width="3"/></g>';
ART.props.pinwheel='<rect x="47" y="42" width="6" height="52" rx="3" fill="#a8683a"/><path d="M50 38 L50 6 Q80 8 78 38Z" fill="#e2574c"/><path d="M50 38 L82 38 Q80 68 50 66Z" fill="#3f87c9"/><path d="M50 38 L50 70 Q20 68 22 38Z" fill="#ffd166"/><path d="M50 38 L18 38 Q20 8 50 10Z" fill="#5fa84f"/><circle cx="50" cy="38" r="6" fill="#fff" stroke="#6b7480" stroke-width="2.5"/>';
ART.props.sunhat='<ellipse cx="50" cy="68" rx="44" ry="14" fill="#f2d28a" stroke="#c9a14f" stroke-width="3"/><path d="M26 64 Q28 28 50 28 Q72 28 74 64Z" fill="#f6dc9a" stroke="#c9a14f" stroke-width="3"/><path d="M26 60 Q50 68 74 60 L74 52 Q50 60 26 52Z" fill="#e2574c"/><path d="M34 42 Q50 38 66 42" fill="none" stroke="#e8c36a" stroke-width="3" opacity=".9"/><g stroke="#ffb64d" stroke-width="3.5" stroke-linecap="round"><path d="M12 12 l8 7 M50 3 v11 M88 12 l-8 7"/></g>';
/* gadgets for the "Waves, Light & Sound" world */
ART.props.rope='<path d="M4 56 Q16 28 28 56 T52 56 T76 56 T96 56" fill="none" stroke="#a8683a" stroke-width="8" stroke-linecap="round"/><path d="M4 56 Q16 28 28 56 T52 56 T76 56 T96 56" fill="none" stroke="#e8c98a" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 7"/><path d="M40 56 l-6 -18 l12 4z" fill="#e2574c"/><circle cx="40" cy="56" r="4" fill="#e2574c"/><path d="M4 70 q6 6 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#3f87c9" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
ART.props.mirror='<circle cx="50" cy="38" r="28" fill="#cfe9f6" stroke="#c98a22" stroke-width="6"/><path d="M34 30 Q40 20 52 19" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".95"/><path d="M40 52 Q52 58 62 48" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/><rect x="44" y="66" width="12" height="28" rx="6" fill="#c98a22"/><g stroke="#ffb64d" stroke-width="3.5" stroke-linecap="round"><path d="M82 12 l8 -7 M88 26 l10 -3 M74 6 l3 -6"/></g>';
ART.props.straw='<path d="M22 20 L27 88 Q50 95 73 88 L78 20Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3.5" stroke-linejoin="round"/><path d="M25 44 L75 44 L72 87 Q50 92 28 87Z" fill="#8fd0f5" opacity=".75"/><path d="M64 4 L54 44" stroke="#e2574c" stroke-width="7" stroke-linecap="round"/><path d="M48 46 L39 84" stroke="#e2574c" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M25 44 L75 44" stroke="#fff" stroke-width="2.5" opacity=".9"/>';
ART.props.prism='<path d="M50 12 L84 78 L16 78Z" fill="#dff1fb" stroke="#8fb8d0" stroke-width="4" stroke-linejoin="round"/><path d="M3 58 L38 58" stroke="#8a6a4a" stroke-width="7" stroke-linecap="round"/><path d="M3 58 L38 58" stroke="#fffbe6" stroke-width="4" stroke-linecap="round"/><g stroke-width="4" stroke-linecap="round"><path d="M64 58 L97 60" stroke="#e2574c"/><path d="M64 58 L97 66" stroke="#f29a4a"/><path d="M64 58 L97 72" stroke="#ffd166"/><path d="M64 58 L97 78" stroke="#5fa84f"/><path d="M64 58 L97 84" stroke="#3f87c9"/><path d="M64 58 L96 90" stroke="#7a52c7"/></g>';
ART.props.spectrum='<path d="M6 22 q6 -10 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/><g><rect x="4" y="34" width="14" height="30" fill="#e2574c"/><rect x="18" y="34" width="14" height="30" fill="#f29a4a"/><rect x="32" y="34" width="14" height="30" fill="#ffd166"/><rect x="46" y="34" width="14" height="30" fill="#5fa84f"/><rect x="60" y="34" width="14" height="30" fill="#3f87c9"/><rect x="74" y="34" width="14" height="30" fill="#7a52c7"/></g><rect x="4" y="34" width="84" height="30" rx="6" fill="none" stroke="#6b4a2a" stroke-width="3"/><path d="M6 78 q3 8 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0" fill="none" stroke="#6b4a2a" stroke-width="2.5" stroke-linecap="round"/>';
ART.props.bell='<circle cx="50" cy="10" r="5" fill="#c98a22"/><path d="M26 72 Q28 30 50 22 Q72 30 74 72 Q80 76 82 83 L18 83 Q20 76 26 72Z" fill="#ffd166" stroke="#c98a22" stroke-width="3.5" stroke-linejoin="round"/><circle cx="50" cy="88" r="7" fill="#8a5530"/><path d="M38 40 Q36 56 38 68" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/><path d="M14 38 q-8 12 0 24 M86 38 q8 12 0 24 M5 32 q-12 18 0 36 M95 32 q12 18 0 36" fill="none" stroke="#3f87c9" stroke-width="3" stroke-linecap="round"/>';
/* gadgets for the "Sparks & Magnets" world */
ART.props.balloon='<path d="M50 8 Q82 10 80 42 Q78 68 50 74 Q22 68 20 42 Q18 10 50 8Z" fill="#e2574c"/><path d="M50 74 L44 82 L56 82Z" fill="#c9443a"/><path d="M50 82 Q40 90 52 94 Q62 97 50 100" fill="none" stroke="#8a6a4a" stroke-width="2.5" stroke-linecap="round"/><path d="M30 26 Q34 16 44 14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><g fill="#fff6dc" stroke="#d9c9a0" stroke-width="1.5"><rect x="72" y="4" width="9" height="6" rx="1" transform="rotate(20 76 7)"/><rect x="87" y="18" width="8" height="6" rx="1" transform="rotate(-25 91 21)"/><rect x="5" y="12" width="8" height="6" rx="1" transform="rotate(-15 9 15)"/></g><path d="M10 58 l6 -6 l1 8 l7 -4 M84 54 l5 -7 l2 8" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
ART.props.bulb='<path d="M50 8 Q80 8 80 38 Q80 54 66 64 L66 72 L34 72 L34 64 Q20 54 20 38 Q20 8 50 8Z" fill="#fff0a8" stroke="#e0b82a" stroke-width="3.5" stroke-linejoin="round"/><path d="M42 70 L42 44 Q50 32 58 44 L58 70" fill="none" stroke="#c9962a" stroke-width="2.5" stroke-linecap="round"/><rect x="34" y="72" width="32" height="8" rx="3" fill="#aab4bd"/><rect x="36" y="80" width="28" height="7" rx="3" fill="#8e9aa6"/><path d="M42 87 L58 87 L54 94 L46 94Z" fill="#6b7480"/><g stroke="#ffd166" stroke-width="3.5" stroke-linecap="round" class="glow"><path d="M8 22 l8 5 M92 22 l-8 5 M4 44 h9 M96 44 h-9"/></g><path d="M32 22 Q36 14 46 12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>';
ART.props.compass='<circle cx="50" cy="50" r="42" fill="#c98a22"/><circle cx="50" cy="50" r="34" fill="#fff6dc" stroke="#8a5530" stroke-width="2.5"/><g stroke="#8a6a4a" stroke-width="2.5" stroke-linecap="round"><path d="M50 20 v6 M50 74 v6 M20 50 h6 M74 50 h6"/></g><g transform="rotate(25 50 50)"><path d="M50 20 L58 50 L42 50Z" fill="#e2574c"/><path d="M50 80 L58 50 L42 50Z" fill="#3f87c9"/></g><circle cx="50" cy="50" r="4" fill="#6b7480"/><circle cx="50" cy="6" r="4" fill="#c98a22"/>';
ART.props.nail='<rect x="44" y="8" width="12" height="62" rx="3" fill="#aab4bd" stroke="#6b7480" stroke-width="2.5"/><rect x="36" y="3" width="28" height="7" rx="3" fill="#8e9aa6" stroke="#6b7480" stroke-width="2"/><path d="M44 70 L50 80 L56 70Z" fill="#8e9aa6" stroke="#6b7480" stroke-width="2" stroke-linejoin="round"/><g fill="none" stroke="#e07a1f" stroke-width="5" stroke-linecap="round"><path d="M36 20 Q50 27 64 20 M36 29 Q50 36 64 29 M36 38 Q50 45 64 38 M36 47 Q50 54 64 47 M36 56 Q50 63 64 56"/></g><path d="M36 20 Q22 18 20 8 M64 56 Q80 58 82 70" fill="none" stroke="#e07a1f" stroke-width="3.5" stroke-linecap="round"/><g fill="none" stroke="#6b7480" stroke-width="2.6"><rect x="46" y="80" width="8" height="12" rx="4"/><rect x="41" y="88" width="8" height="11" rx="4" transform="rotate(14 45 93)"/></g>';
ART.props.meter='<rect x="10" y="14" width="80" height="72" rx="10" fill="#3f87c9"/><rect x="16" y="20" width="68" height="60" rx="6" fill="#fff6dc"/><path d="M26 66 A26 26 0 0 1 74 66" fill="none" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><g stroke="#8a6a4a" stroke-width="2.5" stroke-linecap="round"><path d="M28 56 l4 3 M38 44 l3 4 M50 40 v5 M62 44 l-3 4 M72 56 l-4 3"/></g><path d="M50 66 L62 46" stroke="#e2574c" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="66" r="4.5" fill="#6b7480"/><text x="50" y="35" font-size="14" font-weight="700" text-anchor="middle" fill="#2e6ea8" font-family="Quicksand,Segoe UI,sans-serif">V</text><circle cx="26" cy="93" r="4" fill="#e2574c"/><circle cx="74" cy="93" r="4" fill="#2b1d16"/>';
ART.props.fairylights='<path d="M2 18 Q26 40 50 20 T98 20" fill="none" stroke="#2b1d16" stroke-width="2.5" stroke-linecap="round"/><g stroke="#2b1d16" stroke-width="2"><path d="M14 26 v7 M38 27 v7 M62 12.5 v7 M86 12.5 v7"/></g><g opacity=".35"><circle cx="14" cy="44" r="13" fill="#ff8a7a"/><circle cx="38" cy="45" r="13" fill="#ffe27a"/><circle cx="62" cy="30" r="13" fill="#8fd0f5"/><circle cx="86" cy="30" r="13" fill="#a8e08a"/></g><ellipse cx="14" cy="44" rx="6.5" ry="9" fill="#e2574c"/><ellipse cx="38" cy="45" rx="6.5" ry="9" fill="#ffd166"/><ellipse cx="62" cy="30" rx="6.5" ry="9" fill="#3f87c9"/><ellipse cx="86" cy="30" rx="6.5" ry="9" fill="#5fa84f"/><path d="M12 40 q1 -3 3 -3 M36 41 q1 -3 3 -3 M60 26 q1 -3 3 -3 M84 26 q1 -3 3 -3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M8 78 q10 -8 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#e8c98a" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
/* gadgets for "The Case of the Windy Lights" (Motors & Dynamos) */
ART.props.fan='<rect x="30" y="86" width="40" height="8" rx="4" fill="#6b7480"/><rect x="46" y="62" width="8" height="26" fill="#8e9aa6"/><circle cx="50" cy="38" r="30" fill="#cfe9f6" opacity=".6" stroke="#8fb8d0" stroke-width="3"/><g fill="#3f87c9"><path d="M50 38 Q36 20 46 10 Q58 22 50 38Z"/><path d="M50 38 Q70 36 76 46 Q64 56 50 38Z"/><path d="M50 38 Q36 56 24 48 Q28 34 50 38Z"/></g><circle cx="50" cy="38" r="6" fill="#e2574c"/><path d="M10 30 q-6 8 0 16 M90 30 q6 8 0 16" fill="none" stroke="#8fb8d0" stroke-width="3" stroke-linecap="round"/>';
ART.props.dynamo='<rect x="10" y="48" width="44" height="28" rx="8" fill="#aab4bd" stroke="#6b7480" stroke-width="3"/><rect x="18" y="54" width="8" height="16" fill="#e07a1f"/><rect x="30" y="54" width="8" height="16" fill="#e07a1f"/><circle cx="62" cy="62" r="14" fill="#2b1d16"/><circle cx="62" cy="62" r="7" fill="#c9c3c7"/><path d="M34 48 L34 32 Q34 22 46 22" fill="none" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/><circle cx="56" cy="18" r="11" fill="#fff0a8" stroke="#e0b82a" stroke-width="3"/><path d="M51 18 l3 5 l3 -7 l3 5" fill="none" stroke="#c9962a" stroke-width="2" stroke-linecap="round"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round" class="glow"><path d="M42 6 l4 5 M70 6 l-4 5 M76 18 h-6"/></g><path d="M80 80 q10 -6 14 -18 M84 90 q12 -6 14 -22" fill="none" stroke="#3f87c9" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
ART.props.trace='<rect x="8" y="14" width="84" height="66" rx="8" fill="#2b3a4a" stroke="#6b7480" stroke-width="4"/><path d="M16 47 H84" stroke="#8fb8d0" stroke-width="1.5" opacity=".6"/><path d="M16 47 Q26 18 36 47 T56 47 T76 47 T88 47" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/><path d="M16 68 H86" stroke="#5fa84f" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="6 5"/><circle cx="26" cy="90" r="4" fill="#e2574c"/><circle cx="74" cy="90" r="4" fill="#6b7480"/>';
ART.props.transformer='<rect x="22" y="22" width="56" height="56" rx="6" fill="none" stroke="#8e9aa6" stroke-width="12"/><rect x="22" y="22" width="56" height="56" rx="6" fill="none" stroke="#aab4bd" stroke-width="5"/><g fill="none" stroke="#e07a1f" stroke-width="5" stroke-linecap="round"><path d="M12 32 L32 38 M12 41 L32 47 M12 50 L32 56 M12 59 L32 65"/><path d="M68 40 L88 34 M68 52 L88 46 M68 64 L88 58"/></g><path d="M12 32 Q4 26 8 14 M12 59 Q2 70 8 84" fill="none" stroke="#e07a1f" stroke-width="3.5" stroke-linecap="round"/><path d="M88 34 Q96 24 92 12 M88 58 Q98 70 92 84" fill="none" stroke="#e07a1f" stroke-width="3.5" stroke-linecap="round"/>';
ART.props.nightlight='<path d="M30 88 L70 88 L66 78 L34 78Z" fill="#6b7480"/><rect x="46" y="52" width="8" height="28" fill="#6b7480"/><path d="M30 54 Q50 18 70 54Z" fill="#7a52c7"/><circle cx="50" cy="52" r="9" fill="#ffe27a"/><path d="M50 62 L50 70 M36 60 L30 67 M64 60 L70 67" stroke="#ffe27a" stroke-width="3" stroke-linecap="round" class="glow"/><path d="M80 10 a12 12 0 1 0 8 20 a9 9 0 1 1 -8 -20z" fill="#ffd166"/><circle cx="18" cy="16" r="2.5" fill="#fff"/><circle cx="30" cy="8" r="2" fill="#fff"/>';
ART.props.fuse='<rect x="14" y="40" width="72" height="28" rx="8" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3.5"/><rect x="8" y="38" width="16" height="32" rx="5" fill="#c98a22"/><rect x="76" y="38" width="16" height="32" rx="5" fill="#c98a22"/><path d="M24 54 H44 M56 54 H76" stroke="#6b7480" stroke-width="3" stroke-linecap="round"/><path d="M44 54 l4 -6 l4 12 l4 -6" fill="none" stroke="#e2574c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="50" y="30" font-size="16" font-weight="700" text-anchor="middle" fill="#6b4a2a" font-family="Quicksand,Segoe UI,sans-serif">5 A</text><path d="M64 80 l-5 8 h8 l-5 9" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
/* gadgets for "The Case of the Ticking Crate" (the rest of Move, Push & Power) */
ART.props.scales='<rect x="30" y="88" width="40" height="7" rx="3" fill="#6b7480"/><rect x="47" y="30" width="6" height="60" fill="#8e9aa6"/><rect x="12" y="27" width="76" height="6" rx="3" fill="#c98a22" transform="rotate(-8 50 30)"/><g stroke="#8a6a4a" stroke-width="2" fill="none"><path d="M12 35 L4 62 M12 35 L22 62 M88 25 L80 50 M88 25 L96 50"/></g><path d="M2 62 Q13 74 24 62Z" fill="#aab4bd" stroke="#6b7480" stroke-width="2.5"/><path d="M76 50 Q87 62 98 50Z" fill="#aab4bd" stroke="#6b7480" stroke-width="2.5"/><rect x="8" y="53" width="10" height="9" rx="2" fill="#e2574c"/><circle cx="50" cy="30" r="5" fill="#e2574c"/>';
ART.props.jug='<path d="M28 18 L72 18 L67 88 Q67 93 62 93 L38 93 Q33 93 33 88Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3.5"/><path d="M31 48 L69 48 L67 88 Q67 93 62 93 L38 93 Q33 93 33 88Z" fill="#6fb6e8" opacity=".75"/><g stroke="#2e6ea8" stroke-width="2.5" stroke-linecap="round"><path d="M58 36 h9 M58 48 h9 M58 60 h9 M58 72 h9"/></g><circle cx="46" cy="80" r="8" fill="#8e9aa6" stroke="#6b7480" stroke-width="2.5"/><path d="M28 18 Q22 16 22 10" fill="none" stroke="#8fb8d0" stroke-width="3.5" stroke-linecap="round"/>';
ART.props.snowshoe='<ellipse cx="50" cy="50" rx="24" ry="40" fill="#f4e2b8" stroke="#8a5530" stroke-width="5"/><g stroke="#c9a46a" stroke-width="2"><path d="M30 28 L70 28 M27 40 L73 40 M26 52 L74 52 M27 64 L73 64 M30 76 L70 76 M50 12 V88 M38 14 V86 M62 14 V86"/></g><rect x="34" y="46" width="32" height="10" rx="4" fill="#e2574c"/><path d="M50 90 V98" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/>';
ART.props.trolley='<g transform="translate(6 0)"><rect x="14" y="52" width="60" height="12" rx="4" fill="#3f87c9"/><circle cx="28" cy="72" r="9" fill="#2b1d16"/><circle cx="28" cy="72" r="3.5" fill="#c9c3c7"/><circle cx="60" cy="72" r="9" fill="#2b1d16"/><circle cx="60" cy="72" r="3.5" fill="#c9c3c7"/><rect x="26" y="28" width="36" height="24" rx="3" fill="#e2b46a" stroke="#8a5530" stroke-width="3"/><path d="M26 40 H62" stroke="#8a5530" stroke-width="2"/></g><g stroke="#8fb8d0" stroke-width="3.5" stroke-linecap="round"><path d="M2 46 h10 M0 58 h12 M2 70 h10"/></g>';
ART.props.pulley='<path d="M20 8 H80" stroke="#6b7480" stroke-width="6" stroke-linecap="round"/><path d="M50 8 V20" stroke="#6b7480" stroke-width="4"/><circle cx="50" cy="32" r="14" fill="#aab4bd" stroke="#6b7480" stroke-width="4"/><circle cx="50" cy="32" r="4" fill="#6b7480"/><path d="M36 32 V74 M64 32 V56" stroke="#8a6a4a" stroke-width="3.5"/><rect x="26" y="74" width="20" height="18" rx="3" fill="#e2574c" stroke="#8a3a30" stroke-width="2.5"/><circle cx="64" cy="62" r="7" fill="#f2c59a" stroke="#c98a22" stroke-width="2"/>';
ART.props.clock='<rect x="28" y="6" width="44" height="88" rx="8" fill="#a8683a" stroke="#6b4a2a" stroke-width="3.5"/><circle cx="50" cy="28" r="15" fill="#fff6dc" stroke="#6b4a2a" stroke-width="3"/><g stroke="#8a6a4a" stroke-width="2" stroke-linecap="round"><path d="M50 15 v3 M63 28 h-3 M50 41 v-3 M37 28 h3"/></g><path d="M50 28 V19 M50 28 L57 32" stroke="#2b1d16" stroke-width="3" stroke-linecap="round"/><rect x="37" y="48" width="26" height="38" rx="5" fill="#7a4a28"/><path d="M50 50 V70" stroke="#c98a22" stroke-width="3"/><circle cx="50" cy="75" r="8" fill="#e0b82a" stroke="#b78a1a" stroke-width="2.5"/><path d="M20 70 q-5 6 0 12 M80 70 q5 6 0 12" fill="none" stroke="#8fb8d0" stroke-width="3" stroke-linecap="round"/>';
/* gadgets for "The Case of the Clicking Counter" (Inside the Atom) */
ART.props.magnifier='<circle cx="42" cy="42" r="28" fill="#e4f3fb" opacity=".85" stroke="#aa6b3a" stroke-width="7"/><path d="M63 63 L90 90" stroke="#6b4a2a" stroke-width="10" stroke-linecap="round"/><circle cx="40" cy="44" r="5" fill="#c98a22"/><circle cx="35" cy="38" r="2.2" fill="#e07a1f"/><circle cx="49" cy="47" r="2.4" fill="#e07a1f"/><path d="M26 32 q4 -9 14 -10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>';
ART.props.atomkit='<ellipse cx="50" cy="50" rx="42" ry="16" fill="none" stroke="#9b7ed8" stroke-width="3" transform="rotate(30 50 50)"/><ellipse cx="50" cy="50" rx="42" ry="16" fill="none" stroke="#9b7ed8" stroke-width="3" transform="rotate(-30 50 50)"/><circle cx="45" cy="48" r="8" fill="#e2574c"/><circle cx="56" cy="52" r="8" fill="#aab4bd" stroke="#6b7480" stroke-width="1.5"/><circle cx="50" cy="42" r="7" fill="#e2574c"/><circle cx="50" cy="57" r="7" fill="#aab4bd" stroke="#6b7480" stroke-width="1.5"/><circle cx="86" cy="34" r="5.5" fill="#3f87c9"/><circle cx="14" cy="66" r="5.5" fill="#3f87c9"/><circle cx="20" cy="30" r="5.5" fill="#3f87c9"/>';
ART.props.twins='<circle cx="27" cy="44" r="21" fill="#fff6dc" stroke="#9b7ed8" stroke-width="2.5"/><circle cx="22" cy="40" r="5" fill="#e2574c"/><circle cx="31" cy="42" r="5" fill="#aab4bd" stroke="#6b7480" stroke-width="1.2"/><circle cx="26" cy="49" r="5" fill="#aab4bd" stroke="#6b7480" stroke-width="1.2"/><circle cx="73" cy="44" r="21" fill="#fff6dc" stroke="#9b7ed8" stroke-width="2.5"/><circle cx="68" cy="40" r="5" fill="#e2574c"/><circle cx="77" cy="40" r="5" fill="#aab4bd" stroke="#6b7480" stroke-width="1.2"/><circle cx="64" cy="48" r="5" fill="#aab4bd" stroke="#6b7480" stroke-width="1.2"/><circle cx="73" cy="49" r="5" fill="#aab4bd" stroke="#6b7480" stroke-width="1.2"/><circle cx="82" cy="48" r="5" fill="#aab4bd" stroke="#6b7480" stroke-width="1.2"/><path d="M69 18 l3 -6 l3 6" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="27" y="86" text-anchor="middle" font-size="14" font-weight="700" fill="#6b4a2a" font-family="Quicksand,Segoe UI,sans-serif">C-12</text><text x="73" y="86" text-anchor="middle" font-size="14" font-weight="700" fill="#6b4a2a" font-family="Quicksand,Segoe UI,sans-serif">C-14</text>';
ART.props.counter='<rect x="10" y="32" width="60" height="52" rx="8" fill="#8e9aa6" stroke="#6b7480" stroke-width="3.5"/><circle cx="32" cy="54" r="15" fill="#fff6dc" stroke="#6b7480" stroke-width="2.5"/><path d="M32 54 L40 44" stroke="#e2574c" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="54" r="3" fill="#6b7480"/><g stroke="#6b7480" stroke-width="2.5" stroke-linecap="round"><path d="M54 44 h10 M54 52 h10 M54 60 h10 M54 68 h10"/></g><path d="M70 72 Q92 72 90 52 Q88 34 82 28" fill="none" stroke="#2b1d16" stroke-width="3.5" stroke-linecap="round"/><rect x="75" y="10" width="14" height="20" rx="5" fill="#e4f3fb" stroke="#6b7480" stroke-width="2.5"/><path d="M18 24 l-4 -6 M26 20 l-1 -7 M34 22 l3 -6" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>';
ART.props.shields='<rect x="26" y="26" width="9" height="58" rx="2" fill="#ffffff" stroke="#c9c3c7" stroke-width="2.5"/><rect x="50" y="26" width="12" height="58" rx="2" fill="#c9d0d6" stroke="#8e9aa6" stroke-width="2.5"/><rect x="74" y="26" width="22" height="58" rx="2" fill="#6b7480" stroke="#3a4350" stroke-width="2.5"/><g fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round"><path d="M2 38 h18 M2 55 h18 M2 72 h18"/></g><path d="M17 33 l5 5 l-5 5 M17 50 l5 5 l-5 5 M17 67 l5 5 l-5 5" fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
ART.props.dice='<g transform="rotate(-12 34 56)"><rect x="12" y="34" width="44" height="44" rx="8" fill="#fff6dc" stroke="#6b4a2a" stroke-width="3.5"/><circle cx="24" cy="46" r="4" fill="#2b1d16"/><circle cx="44" cy="46" r="4" fill="#2b1d16"/><circle cx="34" cy="56" r="4" fill="#2b1d16"/><circle cx="24" cy="66" r="4" fill="#2b1d16"/><circle cx="44" cy="66" r="4" fill="#2b1d16"/></g><g transform="rotate(14 72 38)"><rect x="54" y="18" width="36" height="36" rx="7" fill="#fff6dc" stroke="#6b4a2a" stroke-width="3.5"/><circle cx="64" cy="28" r="3.5" fill="#e2574c"/><circle cx="80" cy="44" r="3.5" fill="#2b1d16"/></g>';
ART.props.badge='<rect x="40" y="2" width="20" height="14" rx="4" fill="#8e9aa6" stroke="#6b7480" stroke-width="2.5"/><circle cx="50" cy="56" r="38" fill="#ffd166" stroke="#2b1d16" stroke-width="3.5"/><g fill="#2b1d16"><path d="M50 56 L37 33.5 A26 26 0 0 1 63 33.5 Z"/><path d="M50 56 L37 33.5 A26 26 0 0 1 63 33.5 Z" transform="rotate(120 50 56)"/><path d="M50 56 L37 33.5 A26 26 0 0 1 63 33.5 Z" transform="rotate(240 50 56)"/></g><circle cx="50" cy="56" r="5.5" fill="#ffd166" stroke="#2b1d16" stroke-width="2.5"/>';
/* gadgets for "The Case of the Wandering Light" (Space) */
ART.props.globe='<path d="M22 92 H78" stroke="#6b7480" stroke-width="6" stroke-linecap="round"/><path d="M50 76 V92" stroke="#6b7480" stroke-width="5"/><circle cx="50" cy="44" r="32" fill="#6fb6e8" stroke="#2e6ea8" stroke-width="3"/><path d="M34 30 q8 -8 18 -4 q6 6 -2 12 q-8 4 -6 12 q-8 2 -10 -6 q-4 -8 0 -14z" fill="#5fa84f"/><path d="M58 50 q10 -4 14 6 q-2 10 -10 10 q-6 -6 -4 -16z" fill="#5fa84f"/><path d="M19 62 q31 14 62 0" fill="none" stroke="#2e6ea8" stroke-width="2.5"/><path d="M14 22 q-8 14 2 28" fill="none" stroke="#e2574c" stroke-width="3.5" stroke-linecap="round"/><path d="M16 50 l-6 -5 M16 50 l8 -2" fill="none" stroke="#e2574c" stroke-width="3.5" stroke-linecap="round"/>';
ART.props.tiltglobe='<g transform="rotate(23.5 50 52)"><path d="M50 10 V94" stroke="#6b7480" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="52" r="30" fill="#6fb6e8" stroke="#2e6ea8" stroke-width="3"/><path d="M36 40 q8 -8 18 -4 q6 6 -2 12 q-8 4 -6 12 q-8 2 -10 -6 q-4 -8 0 -14z" fill="#5fa84f"/><path d="M20 52 H80" stroke="#2e6ea8" stroke-width="2.5" stroke-dasharray="4 3"/></g><circle cx="86" cy="14" r="9" fill="#ffd166" stroke="#e0a82a" stroke-width="2.5"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round"><path d="M72 22 l-6 4 M76 32 l-5 5 M86 30 v8"/></g>';
ART.props.moonphases='<circle cx="50" cy="50" r="38" fill="#3a4350"/><path d="M50 12 A38 38 0 0 1 50 88 A18 38 0 0 0 50 12Z" fill="#fff3b0"/><circle cx="62" cy="36" r="4" fill="#e6d98a"/><circle cx="68" cy="58" r="5" fill="#e6d98a"/><circle cx="12" cy="14" r="2.5" fill="#fff"/><circle cx="90" cy="86" r="2.5" fill="#fff"/><circle cx="88" cy="16" r="2" fill="#fff"/>';
ART.props.orrery='<circle cx="50" cy="50" r="11" fill="#ffd166" stroke="#e0b82a" stroke-width="2.5"/><circle cx="50" cy="50" r="22" fill="none" stroke="#c9c3c7" stroke-width="2"/><circle cx="50" cy="50" r="33" fill="none" stroke="#c9c3c7" stroke-width="2"/><circle cx="50" cy="50" r="45" fill="none" stroke="#c9c3c7" stroke-width="2"/><circle cx="72" cy="50" r="4" fill="#c98a22"/><circle cx="50" cy="17" r="5" fill="#3f87c9"/><circle cx="21" cy="66" r="4.5" fill="#e2574c"/><circle cx="86" cy="76" r="6" fill="#d9a066"/>';
ART.props.sunball='<circle cx="50" cy="50" r="24" fill="#ffd166" stroke="#e0a82a" stroke-width="3"/><g stroke="#ffb02e" stroke-width="4" stroke-linecap="round"><path d="M50 10 V20 M50 80 V90 M10 50 H20 M80 50 H90 M22 22 l7 7 M78 22 l-7 7 M22 78 l7 -7 M78 78 l-7 -7"/></g><circle cx="42" cy="46" r="4" fill="#ff9d2e"/><circle cx="58" cy="56" r="3" fill="#ff9d2e"/>';
ART.props.starmap='<rect x="8" y="8" width="84" height="84" rx="10" fill="#1f2a4a" stroke="#6b7480" stroke-width="3"/><path d="M22 34 L40 48 L58 40 L74 62 L66 78" fill="none" stroke="#8fb8d0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g fill="#fff3b0"><circle cx="22" cy="34" r="3.5"/><circle cx="40" cy="48" r="3"/><circle cx="58" cy="40" r="4"/><circle cx="74" cy="62" r="3.5"/><circle cx="66" cy="78" r="3"/><circle cx="30" cy="72" r="1.8"/><circle cx="82" cy="26" r="2"/><circle cx="48" cy="22" r="1.8"/><circle cx="16" cy="58" r="1.6"/></g>';
ART.props.galaxy='<ellipse cx="50" cy="50" rx="44" ry="17" fill="#2b2a5a" transform="rotate(-20 50 50)"/><path d="M50 50 Q70 28 90 42 M50 50 Q30 72 10 58" fill="none" stroke="#c9b8ff" stroke-width="4" stroke-linecap="round"/><path d="M50 50 Q64 40 76 48 M50 50 Q36 60 24 52" fill="none" stroke="#fff3b0" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="7" fill="#ffd166"/><circle cx="20" cy="20" r="2" fill="#fff"/><circle cx="84" cy="80" r="2" fill="#fff"/><circle cx="82" cy="16" r="1.6" fill="#fff"/>';
/* gadgets for "The Case of the Too-Good Results" (Scientist Skills) */
ART.props.ruler='<rect x="6" y="38" width="88" height="24" rx="4" fill="#f2d27a" stroke="#b78a1a" stroke-width="3"/><g stroke="#6b4a2a" stroke-width="2.5" stroke-linecap="round"><path d="M16 38 v10 M26 38 v7 M36 38 v10 M46 38 v7 M56 38 v10 M66 38 v7 M76 38 v10 M86 38 v7"/></g><path d="M20 78 q30 12 60 0" fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round"/><path d="M20 78 l5 -5 M80 78 l-5 -5" fill="none" stroke="#e2574c" stroke-width="3" stroke-linecap="round"/>';
ART.props.stopwatch='<rect x="44" y="4" width="12" height="9" rx="3" fill="#8e9aa6" stroke="#6b7480" stroke-width="2"/><rect x="72" y="14" width="9" height="9" rx="3" fill="#8e9aa6" stroke="#6b7480" stroke-width="2" transform="rotate(40 76 18)"/><circle cx="50" cy="56" r="36" fill="#fff6dc" stroke="#6b7480" stroke-width="5"/><g stroke="#8a6a4a" stroke-width="2.5" stroke-linecap="round"><path d="M50 26 v6 M50 80 v6 M20 56 h6 M74 56 h6"/></g><path d="M50 56 L64 40" stroke="#e2574c" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="56" r="4" fill="#6b7480"/>';
ART.props.pendulum='<path d="M24 8 H76" stroke="#6b7480" stroke-width="6" stroke-linecap="round"/><path d="M50 8 L72 66" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><circle cx="73" cy="70" r="10" fill="#e0b82a" stroke="#b78a1a" stroke-width="3"/><path d="M50 8 V82" stroke="#c9c3c7" stroke-width="2" stroke-dasharray="4 4"/><path d="M30 86 q20 8 40 0" fill="none" stroke="#8fb8d0" stroke-width="3" stroke-linecap="round"/><path d="M30 86 l5 -5 M70 86 l-5 -5" fill="none" stroke="#8fb8d0" stroke-width="3" stroke-linecap="round"/>';
ART.props.checklist='<rect x="22" y="8" width="56" height="84" rx="7" fill="#fff6dc" stroke="#8a6a4a" stroke-width="3.5"/><rect x="38" y="3" width="24" height="12" rx="4" fill="#8e9aa6" stroke="#6b7480" stroke-width="2.5"/><g fill="none" stroke="#5fa84f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 34 l5 5 l9 -10"/><path d="M32 54 l5 5 l9 -10"/><path d="M32 74 l5 5 l9 -10"/></g><g stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"><path d="M54 34 h14 M54 54 h14 M54 74 h14"/></g>';
ART.props.plot='<rect x="8" y="8" width="84" height="84" rx="8" fill="#fff6dc" stroke="#8a6a4a" stroke-width="3"/><path d="M22 18 V78 H84" fill="none" stroke="#2b1d16" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 74 L80 28" stroke="#e2574c" stroke-width="3" stroke-linecap="round"/><g fill="#3f87c9"><circle cx="30" cy="66" r="3.5"/><circle cx="42" cy="60" r="3.5"/><circle cx="54" cy="52" r="3.5"/><circle cx="66" cy="42" r="3.5"/><circle cx="78" cy="30" r="3.5"/></g><circle cx="60" cy="68" r="3.5" fill="#e07a1f"/>';
ART.props.trophy='<path d="M30 90 H70" stroke="#6b4a2a" stroke-width="8" stroke-linecap="round"/><path d="M44 76 H56 V90 H44Z" fill="#c98a22"/><path d="M26 14 H74 V36 Q74 62 50 66 Q26 62 26 36Z" fill="#ffd166" stroke="#c98a22" stroke-width="3.5"/><path d="M26 22 Q10 22 12 36 Q14 50 30 50 M74 22 Q90 22 88 36 Q86 50 70 50" fill="none" stroke="#c98a22" stroke-width="4" stroke-linecap="round"/><path d="M50 20 l4 9 l10 1 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 l10 -1z" fill="#fff3b0"/>';
ART.gadget=function(id,cls){return ART.props[id]?ART.prop(id,cls):ART.prop('book',cls);};


/* ---------- per-world outfits: colour swaps plus one accessory, same shapes and sizes ---------- */
function mix(hex,t){var n=parseInt(hex.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;r=Math.round(r+(255-r)*t);g=Math.round(g+(255-g)*t);b=Math.round(b+(255-b)*t);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
var OUT={
  mfe:{sami:'#f08a3c',noor:'#5aa469',zara:'#3f7fb3',a:'hard'},
  heat:{sami:'#35b0c9',noor:'#ff7a8a',zara:'#e56b8f',a:'sun'},
  wave:{sami:'#8b5cd6',noor:'#ff9a3c',zara:'#c2467d',a:'band'},
  elec:{sami:'#f2c12e',noor:'#e96d3a',zara:'#3f87c9',a:'bucket',boots:1},
  atom:{sami:'#eef4f8',noor:'#eef4f8',zara:'#eef4f8',a:'goggles'},
  space:{sami:'#3a4fa8',noor:'#6a4ab8',zara:'#2b3f8a',a:'beanie'},
  sci:{sami:'#2fae6b',noor:'#3f87c9',zara:'#8a5ac9',a:'lanyard'}
};
function accessory(kind,who,boots){
  var dy=who==='zara'?-4:0,s='';
  if(kind==='sun')s='<ellipse cx="60" cy="34" rx="43" ry="9" fill="#f2d28a" stroke="#c9a14f" stroke-width="3"/><path d="M38 34 Q38 11 60 11 Q82 11 82 34Z" fill="#f2d28a" stroke="#c9a14f" stroke-width="3"/><rect x="38" y="26" width="44" height="6" fill="#e2574c"/>';
  else if(kind==='hard')s='<path d="M34 36 Q34 10 60 10 Q86 10 86 36Z" fill="#f2c12e" stroke="#c99a0a" stroke-width="3"/><rect x="28" y="33" width="64" height="7" rx="3.5" fill="#f2c12e" stroke="#c99a0a" stroke-width="3"/><rect x="55" y="9" width="10" height="26" fill="#f7d95a"/>';
  else if(kind==='bucket')s='<path d="M34 34 Q36 12 60 12 Q84 12 86 34Z" fill="#ffd23f" stroke="#c9a00a" stroke-width="3"/><ellipse cx="60" cy="36" rx="38" ry="6" fill="#ffd23f" stroke="#c9a00a" stroke-width="3"/>';
  else if(kind==='beanie')s='<path d="M33 38 Q34 8 60 8 Q86 8 87 38Z" fill="#ff7a59"/><rect x="32" y="32" width="56" height="9" rx="4" fill="#fff3d6"/><circle cx="60" cy="7" r="6" fill="#fff3d6"/>';
  else if(kind==='band')s=who==='sami'?'<rect x="32" y="34" width="56" height="7" rx="3" fill="#ffcf40"/><path d="M60 33 l2 4 l4 .5 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -.5Z" fill="#e2574c"/>':'<path d="M84 32 L102 22 L102 42Z M84 32 L66 22 L66 42Z" fill="#ff6fa0"/><circle cx="84" cy="32" r="5" fill="#c2467d"/>';
  else if(kind==='goggles')s=who==='sami'?'':'<rect x="30" y="32" width="60" height="6" rx="3" fill="#4a5a6a"/><circle cx="47" cy="35" r="9" fill="#bfe6ff" fill-opacity=".6" stroke="#6b7480" stroke-width="3"/><circle cx="73" cy="35" r="9" fill="#bfe6ff" fill-opacity=".6" stroke="#6b7480" stroke-width="3"/>';
  if(s&&dy)s='<g transform="translate(0 '+dy+')">'+s+'</g>';
  if(kind==='goggles'&&who==='zara')s='<g transform="translate(0 -2)"><rect x="30" y="30" width="60" height="6" rx="3" fill="#4a5a6a"/><circle cx="47" cy="33" r="9" fill="#bfe6ff" fill-opacity=".6" stroke="#6b7480" stroke-width="3"/><circle cx="73" cy="33" r="9" fill="#bfe6ff" fill-opacity=".6" stroke="#6b7480" stroke-width="3"/></g>';
  if(kind==='lanyard')s='<path d="M42 94 L60 134 L78 94" fill="none" stroke="#e2574c" stroke-width="3"/><rect x="50" y="132" width="20" height="16" rx="3" fill="#fff" stroke="#6b7480" stroke-width="2"/><rect x="54" y="137" width="12" height="3" fill="#3f87c9"/>';
  if(boots&&who!=='zara')s+='<rect x="37" y="176" width="19" height="20" rx="5" fill="#3aa05a"/><rect x="64" y="176" width="19" height="20" rx="5" fill="#3aa05a"/>';
  return s;
}
/* swap the main clothes colour and add the accessory just before the closing </g> of the character */
function dress(str,who){
  var w=ART.ctx&&ART.ctx.world,o=w&&OUT[w];
  if(!o)return str;
  var c=o[who],map=who==='sami'?{'#e2574c':c,'#c4433a':mix(c,-0)}:(who==='noor'?{'#f6c445':c,'#ffd966':mix(c,.25)}:{'#2a9d8f':c,'#33b3a3':mix(c,.25)});
  if(who==='sami'){map['#c4433a']=c;}
  for(var k in map)str=str.split(k).join(map[k]);
  return str.slice(0,-4)+accessory(o.a,who,o.boots)+'</g>';
}
ART.zara=function(f,hold){return dress(zaraBase(f,hold),'zara');};
ART.sami=function(f,hold){return dress(samiBase(f,hold),'sami');};
ART.noor=function(f,hold){return dress(noorBase(f,hold),'noor');};

/* ---------- the vista (800 x 340): rooftop by default, plus kitchen, bazaar, school, museum, park, garage, station, river, library, playground ---------- */
var UID=0;
var SCENES2={garage:1,station:1,river:1,library:1,playground:1};
function R(x,y,w,h,f,rx,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(rx?' rx="'+rx+'"':'')+(ex?' '+ex:'')+'/>';}
function C(x,y,r,f,ex){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(ex?' '+ex:'')+'/>';}
function E(x,y,rx,ry,f,ex){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(ex?' '+ex:'')+'/>';}
function P(d,f,ex){return '<path d="'+d+'" fill="'+f+'"'+(ex?' '+ex:'')+'/>';}
function L(d,s,w,ex){return '<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+(ex?' '+ex:'')+'/>';}
var WOOD='#a8683a',WOODD='#8a5530';
/* o.sky: 'dusk' or 'night' repaint the sky (default is the bright daytime sky); worlds on the rooftop pick a default */
function skyParts(o,world,scene,uid){
  var sky=o.sky,sid='vsun'+uid,i,sg,st;
  if(!sky&&scene==='roof')sky=({space:'night',wave:'gold',elec:'storm',heat:'hot'})[world]||'';
  var gs='<stop offset="0" stop-color="#8fd0f5"/><stop offset=".65" stop-color="#ffe7c2"/><stop offset="1" stop-color="#ffd2a0"/>',
    sun='<circle cx="640" cy="70" r="90" fill="url(#'+sid+')"/><circle cx="640" cy="70" r="30" fill="#fff3b0"/>',co=.9,cc='#fff',over='',more='';
  if(sky==='dusk'){
    gs='<stop offset="0" stop-color="#3b3f7a"/><stop offset=".55" stop-color="#e08a6a"/><stop offset="1" stop-color="#ffc27a"/>';
    sun='<circle cx="640" cy="204" r="90" fill="url(#'+sid+')"/><circle cx="640" cy="204" r="30" fill="#ffd27a"/>';co=.45;
    over='<rect width="800" height="340" fill="#4a2a5a" opacity=".2"/>';
  }else if(sky==='night'){
    gs='<stop offset="0" stop-color="#070b24"/><stop offset=".7" stop-color="#1d2a5e"/><stop offset="1" stop-color="#3b3f7a"/>';
    sun='';co=0;
    st=[[40,24],[96,70],[150,30],[210,92],[262,40],[318,78],[372,20],[430,64],[488,102],[540,34],[596,86],[700,26],[752,70],[780,104],[60,108],[330,44],[470,24],[690,96]];sg='';
    for(i=0;i<st.length;i++)sg+='<circle cx="'+st[i][0]+'" cy="'+st[i][1]+'" r="'+(i%4===0?2.2:1.5)+'" fill="#fff8d6"/>';
    over='<rect width="800" height="340" fill="#0b1030" opacity=".5"/><g>'+sg+'</g><circle cx="650" cy="72" r="22" fill="#fff3b0"/><circle cx="660" cy="66" r="19" fill="#1d2a5e"/>';
  }else if(sky==='gold'){
    gs='<stop offset="0" stop-color="#e8794a"/><stop offset=".5" stop-color="#ffb46a"/><stop offset="1" stop-color="#ffe3a6"/>';
    sun='<circle cx="620" cy="196" r="110" fill="url(#'+sid+')"/><circle cx="620" cy="196" r="34" fill="#ffd27a"/>';co=.55;cc='#ffd9b0';
    over='<rect width="800" height="340" fill="#ff9a3c" opacity=".14"/>';
  }else if(sky==='storm'){
    gs='<stop offset="0" stop-color="#46525f"/><stop offset=".6" stop-color="#78879a"/><stop offset="1" stop-color="#a9b6c2"/>';
    sun='';co=.95;cc='#5d6875';
    more='<g fill="#4f5a67" opacity=".95"><ellipse cx="60" cy="40" rx="90" ry="26"/><ellipse cx="270" cy="22" rx="110" ry="24"/><ellipse cx="560" cy="30" rx="120" ry="26"/><ellipse cx="760" cy="52" rx="90" ry="26"/></g>';
    sg='';for(i=0;i<46;i++)sg+='M'+((i*37)%800)+' '+(60+(i*53)%190)+' l-6 16 ';
    over='<path d="'+sg+'" stroke="#e4eef8" stroke-width="1.6" opacity=".4" fill="none"/>';
  }else if(sky==='hot'){
    gs='<stop offset="0" stop-color="#59bdf0"/><stop offset=".6" stop-color="#fff0b8"/><stop offset="1" stop-color="#ffd27a"/>';
    sun='<circle cx="640" cy="70" r="130" fill="url(#'+sid+')"/><circle cx="640" cy="70" r="38" fill="#fff3a0"/>';co=.7;
    over='<rect width="800" height="340" fill="#ffb020" opacity=".09"/>';
  }
  return {gs:gs,sun:sun,co:co,cc:cc,over:over,more:more,sky:sky,id:'vsky'+uid,sid:sid};
}
function skyRect(S){
  return '<defs><linearGradient id="'+S.id+'" x1="0" y1="0" x2="0" y2="1">'+S.gs+'</linearGradient>'
  +'<radialGradient id="'+S.sid+'" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>'
  +'<rect width="800" height="340" fill="url(#'+S.id+')"/>'+S.sun;
}
function clouds(S){
  return '<g fill="'+S.cc+'" opacity="'+S.co+'"><ellipse cx="130" cy="62" rx="42" ry="13"/><ellipse cx="160" cy="52" rx="28" ry="12"/><ellipse cx="420" cy="40" rx="38" ry="11"/><ellipse cx="450" cy="32" rx="24" ry="10"/><ellipse cx="720" cy="120" rx="34" ry="10"/></g>'+S.more;
}
/* per-world dressing for the rooftop: props sit at the far left and far right so the middle stays free */
function swag(y0,y1,fn){var k,t,s='';for(k=0;k<8;k++)for(t=.2;t<.9;t+=.3){s+=fn(k*100+100*t,y0*(1-t)*(1-t)+2*y1*t*(1-t)+y0*t*t,k);}return s;}
function roofDress(w){
  var s='',i;
  if(w==='mfe'){
    s+=P('M6 334 L118 334 L118 286Z','#c98a4f','stroke="#8a5530" stroke-width="3" stroke-linejoin="round"')+L('M30 334 L30 322 M56 334 L56 310 M82 334 L82 298','#8a5530',3);
    s+=R(708,296,40,38,'#c98a4f',3,'stroke="#8a5530" stroke-width="3"')+L('M712 300 L744 330 M744 300 L712 330','#8a5530',2.5)
      +R(750,296,40,38,'#d99a5a',3,'stroke="#8a5530" stroke-width="3"')+L('M754 300 L786 330 M786 300 L754 330','#8a5530',2.5)
      +R(730,258,40,38,'#c98a4f',3,'stroke="#8a5530" stroke-width="3"')+L('M734 262 L766 292 M766 262 L734 292','#8a5530',2.5);
    s+=R(788,150,6,120,'#6b7480',2)+R(742,148,52,7,'#6b7480',3)+C(750,168,10,'#aab4bd','stroke="#6b7480" stroke-width="3"')+L('M740 168 L740 224','#8a6a4a',2.5)+R(728,224,24,20,'#6b7480',4)+L('M760 168 L760 190','#8a6a4a',2.5);
  }else if(w==='heat'){
    s+=R(6,166,6,126,WOODD,2)+R(106,166,6,126,WOODD,2)+L('M9 170 L109 173','#6b4a2a',2)
      +P('M22 173 L22 198 L46 198 L46 173 Q34 182 22 173Z','#e2574c')+R(54,174,20,32,'#3f87c9',2)+R(82,174,16,22,'#f6c445',2)
      +R(54,174,20,5,'#7fb3e0',1);
    s+=R(732,298,56,36,'#8e9aa6',6)+R(742,270,36,28,'#c0c8d0',6,'stroke="#8e9aa6" stroke-width="2"')+R(738,266,44,6,'#8e9aa6',3)
      +L('M742 280 h-6 M778 280 h6','#6b7480',3)+C(744,314,4,'#2b1d16')+C(776,314,4,'#2b1d16')+P('M760 326 Q751 314 760 302 Q769 314 760 326Z','#ff9a2a')
      +'<g class="steam" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"><path d="M752 258 q-5 -8 0 -16 q5 -8 0 -16"/><path d="M768 258 q-5 -8 0 -16 q5 -8 0 -16"/></g>';
  }else if(w==='wave'){
    var cs=['#e2574c','#ffd166','#3f87c9','#2fae6b','#c2467d'];
    s+=swag(14,52,function(x,y,k){return C(x,y,10,'#ffd166','opacity=".3"')+C(x,y,4.5,cs[(Math.round(x/30))%5]);});
    for(i=0;i<8;i++)s+=L('M'+(i*100)+' 14 Q'+(i*100+50)+' 52 '+(i*100+100)+' 14','#2b1d16',2);
    s+=L('M762 302 L744 334 M762 302 L780 334','#8a5530',5)+E(762,266,24,34,'#cfe9f6','stroke="#c98a22" stroke-width="5"')+L('M750 252 Q752 244 760 242','#fff',3);
  }else if(w==='elec'){
    s+=R(4,292,112,10,'#a8683a',3)+R(12,302,8,32,WOODD)+R(100,302,8,32,WOODD)
      +R(12,268,30,24,'#3f87c9',3)+R(40,276,5,8,'#aab4bd',1)+L('M20 276 h8 M24 272 v8 M32 280 h6','#fff',2)
      +C(72,276,22,'#fff3a0','opacity=".35"')+C(72,274,12,'#fff3a0','stroke="#e0b82a" stroke-width="2"')+R(66,285,12,7,'#8e9aa6',2)
      +L('M45 284 Q58 262 64 280','#e2574c',3)+L('M80 290 Q96 272 108 290','#2b1d16',3);
    s+=E(752,326,34,6,'#8fb8d0','opacity=".6"')+P('M716 262 Q758 206 800 262Z','#e2574c')+L('M716 262 Q737 250 758 262 Q779 250 800 262','#c4433a',2)+R(756,258,4,66,'#6b7480',2)
      +P('M760 322 q0 8 -8 8','none','stroke="#6b7480" stroke-width="4" stroke-linecap="round"');
  }else if(w==='atom'){
    s+=R(58,276,8,58,'#6b7480',2)+E(62,334,30,6,'#6b7480')+C(62,232,42,'#e4f3fb','opacity=".85" stroke="#aa6b3a" stroke-width="7"')
      +E(62,232,30,11,'none','stroke="#9b7ed8" stroke-width="3" transform="rotate(-25 62 232)"')+E(62,232,30,11,'none','stroke="#9b7ed8" stroke-width="3" transform="rotate(35 62 232)"')
      +C(62,232,7,'#e2574c')+C(88,224,4,'#3f87c9')+C(40,244,4,'#3f87c9')+L('M40 212 Q48 202 60 200','#fff',4);
    s+=R(716,300,80,10,'#8e9aa6',3)+R(722,310,6,24,'#6b7480')+R(784,310,6,24,'#6b7480')+R(726,264,50,36,'#8e9aa6',6,'stroke="#6b7480" stroke-width="2"')
      +R(732,270,38,16,'#2b3a4a',3)+L('M736 280 l5 -5 l5 6 l6 -9 l6 8 l6 -4','#7fe0a0',2)+C(740,293,3,'#e2574c')+C(752,293,3,'#ffd166')
      +R(716,196,80,6,'#a8683a',2)+R(724,172,18,24,'#cfe9f6',3)+R(726,168,14,5,'#6b7480',2)+R(726,182,14,12,'#9b7ed8',2)
      +R(760,176,18,20,'#cfe9f6',3)+R(762,172,14,5,'#6b7480',2)+R(762,184,14,10,'#7fe0a0',2);
  }else if(w==='space'){
    s+=P('M4 306 L116 300 L124 334 L0 334Z','#6a4ab8')+L('M8 316 L118 311 M8 326 L120 322','#f6c445',3)+E(30,304,20,10,'#e2574c')+E(90,302,18,9,'#ffd166');
    s+=L('M748 262 L720 334 M748 262 L776 334 M748 262 L748 334','#6b7480',5)
      +'<g transform="translate(748 262) rotate(38)">'+R(-9,-72,18,72,'#e8e8ee',5,'stroke="#6b7480" stroke-width="3"')+R(-11,-80,22,12,'#3f87c9',3)+R(10,-52,5,26,'#6b7480',2)+'</g>'+C(748,262,6,'#6b7480');
  }else if(w==='sci'){
    var bc=['#e2574c','#ffd166','#3f87c9','#2fae6b','#c2467d'];
    for(i=0;i<8;i++)s+=L('M'+(i*100)+' 8 Q'+(i*100+50)+' 46 '+(i*100+100)+' 8','#2b1d16',1.5);
    s+=swag(8,46,function(x,y,k){return P('M'+(x-9)+' '+y+' L'+(x+9)+' '+y+' L'+x+' '+(y+18)+'Z',bc[(Math.round(x/30))%5]);});
    s+=R(4,292,114,10,'#d9a05a',3)+R(12,302,8,32,'#a8683a')+R(102,302,8,32,'#a8683a')
      +R(14,226,60,66,'#fff6dc',6,'stroke="#8a6a4a" stroke-width="3"')+R(22,234,44,5,'#c9b98a',2)+R(22,262,9,24,'#e2574c')+R(34,252,9,34,'#3f87c9')+R(46,258,9,28,'#2fae6b')+R(58,244,9,42,'#f6c445')
      +C(96,278,12,'#fff','stroke="#6b7480" stroke-width="3"')+L('M96 278 v-6 M96 278 l5 3','#e2574c',2)+R(93,262,6,5,'#6b7480',1);
    s+=R(722,300,76,10,'#d9a05a',3)+R(728,310,6,24,'#a8683a')+R(786,310,6,24,'#a8683a')
      +P('M746 262 H774 Q774 286 760 288 Q746 286 746 262Z','#f6c445','stroke="#c9a00a" stroke-width="2"')+L('M746 266 Q734 268 740 278 M774 266 Q786 268 780 278','#c9a00a',3)+R(757,288,6,10,'#c9a00a')+R(750,297,20,4,'#c9a00a',2);
  }
  return s;
}
function roofScene(o,world,S){
  var floor='#d98b5f',tile='#c97a4e';
  return skyRect(S)+clouds(S)
  /* far skyline with a dome and minaret */
  +'<g fill="#e4b7a6" opacity=".7"><rect x="0" y="170" width="70" height="90"/><rect x="82" y="150" width="54" height="110"/><rect x="150" y="182" width="80" height="80"/><path d="M262 260 L262 196 Q300 150 338 196 L338 260Z"/><rect x="296" y="124" width="8" height="74"/><path d="M292 124 Q300 100 308 124Z"/><rect x="360" y="168" width="64" height="94"/><rect x="438" y="190" width="90" height="72"/><rect x="544" y="156" width="60" height="106"/><rect x="620" y="184" width="84" height="76"/><rect x="716" y="160" width="90" height="100"/></g>'
  +'<g fill="#d6a190" opacity=".85"><rect x="40" y="200" width="60" height="60"/><rect x="190" y="206" width="70" height="56"/><rect x="480" y="214" width="70" height="46"/><rect x="660" y="206" width="60" height="54"/><rect x="108" y="190" width="26" height="14" rx="3"/><rect x="568" y="196" width="26" height="14" rx="3"/></g>'
  /* kites in the sky */
  +'<g class="skykite"><path d="M120 110 L136 128 L120 148 L104 128Z" fill="#e2574c"/><path d="M120 148 Q110 160 122 168" fill="none" stroke="#fff" stroke-width="1.5"/></g><g class="skykite2"><path d="M540 96 L552 110 L540 126 L528 110Z" fill="#3f87c9"/><path d="M540 126 Q532 136 542 144" fill="none" stroke="#fff" stroke-width="1.5"/></g>'
  /* parapet wall and floor */
  +'<rect x="0" y="240" width="800" height="26" fill="#bd6a47"/><g stroke="#a9593a" stroke-width="2"><path d="M0 253 H800"/><path d="M40 240 v13 M120 240 v13 M200 240 v13 M280 240 v13 M360 240 v13 M440 240 v13 M520 240 v13 M600 240 v13 M680 240 v13 M760 240 v13 M80 253 v13 M160 253 v13 M240 253 v13 M320 253 v13 M400 253 v13 M480 253 v13 M560 253 v13 M640 253 v13 M720 253 v13"/></g>'
  +'<rect x="0" y="236" width="800" height="8" fill="#d98b5f"/>'
  +'<rect x="0" y="266" width="800" height="74" fill="'+floor+'"/><g stroke="'+tile+'" stroke-width="2"><path d="M0 290 H800 M0 316 H800"/><path d="M60 266 v24 M160 290 v26 M260 266 v24 M360 290 v26 M460 266 v24 M560 290 v26 M660 266 v24 M760 290 v26 M110 316 v24 M310 316 v24 M510 316 v24 M710 316 v24"/></g>'
  /* water tank (right) and clothesline */
  +'<g><rect x="640" y="190" width="80" height="50" rx="10" fill="#37474f"/><rect x="646" y="196" width="68" height="10" rx="5" fill="#455a64"/><rect x="654" y="236" width="6" height="8" fill="#6b7480"/><rect x="700" y="236" width="6" height="8" fill="#6b7480"/></g>'
  +'<path d="M0 150 Q200 170 400 152" fill="none" stroke="#8a6a4a" stroke-width="1.5" opacity=".6"/>'
  /* charpai (rope bed) */
  +'<g><rect x="520" y="262" width="120" height="14" rx="4" fill="#a8683a"/><path d="M526 276 L526 296 M634 276 L634 296" stroke="#8a5530" stroke-width="6" stroke-linecap="round"/><g stroke="#e8c98a" stroke-width="2" opacity=".9"><path d="M530 266 H636 M530 270 H636 M530 274 H636"/></g></g>'
  +roofDress(world);
}
function winSvg(x,y,w,h,S,curt){
  return R(x-8,y-8,w+16,h+16,'#fff','8','stroke="#b9824a" stroke-width="5"')+R(x,y,w,h,'url(#'+S.id+')',3)
    +(S.sky==='night'?C(x+w*.3,y+h*.3,2,'#fff8d6')+C(x+w*.7,y+h*.2,1.6,'#fff8d6')+C(x+w*.55,y+h*.55,1.4,'#fff8d6'):'<g fill="#fff" opacity=".8"><ellipse cx="'+(x+w*.3)+'" cy="'+(y+h*.3)+'" rx="'+w*.14+'" ry="'+h*.07+'"/></g>')
    +R(x+w/2-3,y,6,h,'#b9824a')+R(x,y+h/2-3,w,6,'#b9824a')
    +(curt?P('M'+(x-8)+' '+(y-8)+' h'+w*.28+' q-6 '+h*.5+' 6 '+(h+16)+' h-'+(w*.28+6)+'Z',curt)+P('M'+(x+w+8)+' '+(y-8)+' h-'+w*.28+' q6 '+h*.5+' -6 '+(h+16)+' h'+(w*.28+6)+'Z',curt):'');
}
function jar(x,y,h,col){return R(x,y-h,22,h,'#e4f3fb',4,'stroke="#aab4bd" stroke-width="2"')+R(x+2,y-h+h*.4,18,h*.6-2,col,3)+R(x+1,y-h-5,20,6,'#8e9aa6',2);}
function kitchenScene(S){
  var h='',x,y,d='';
  h+=R(0,0,800,262,'#ffd98a')+R(0,120,800,142,'#fdf7ea');
  for(x=0;x<=800;x+=40)d+='M'+x+' 120 V262 ';
  for(y=120;y<=262;y+=36)d+='M0 '+y+' H800 ';
  h+=L(d,'#e3d6b8',2)+R(0,116,800,8,'#e2574c');
  h+=winSvg(470,34,140,70,S,'#e2574c')+R(458,102,164,8,'#b9824a',3);
  h+=R(130,74,230,8,WOOD,3)+jar(142,74,30,'#e2574c')+jar(172,74,36,'#f6c445')+jar(202,74,28,'#2fae6b')+R(240,50,26,24,'#3f87c9',4)+R(274,56,34,18,'#c9b98a',4)+jar(318,74,32,'#9b7ed8');
  h+=R(130,46,230,0,'none')+L('M386 18 V44 M404 18 V44','#6b7480',2)+E(395,58,24,12,'#8e9aa6','stroke="#6b7480" stroke-width="3"')+R(369,52,52,8,'#8e9aa6',3);
  /* floor */
  for(y=0;y<2;y++)for(x=-1;x<11;x++)h+=R(x*80+(y%2)*40,262+y*40,80,40,(x+y)%2?'#e9d3a5':'#d9b97c');
  h+=R(0,254,800,10,WOODD);
  /* stove (left) */
  h+=R(10,176,108,86,'#e8edf0',8,'stroke="#aab4bd" stroke-width="3"')+R(20,212,88,42,'#aab4bd',6)+R(30,220,68,26,'#2b3a4a',4)+L('M36 230 h56','#fff',2,'opacity=".3"')
    +C(30,190,5,'#2b1d16')+C(52,190,5,'#2b1d16')+C(76,190,5,'#2b1d16')+C(98,190,5,'#2b1d16')
    +R(34,148,56,28,'#c0c8d0',6,'stroke="#8e9aa6" stroke-width="3"')+R(30,142,64,8,'#8e9aa6',4)+L('M34 160 h-10 M90 160 h10','#6b7480',4)
    +'<g class="steam" fill="none" stroke="#fff" stroke-width="3" opacity=".8" stroke-linecap="round"><path d="M52 138 q-5 -8 0 -16"/><path d="M72 138 q-5 -8 0 -16"/></g>';
  /* counter (right) */
  h+=R(676,222,124,40,WOOD,2)+R(670,212,134,12,'#d9a05a',4)+L('M738 224 V262 M676 262 H800','#8a5530',3)+C(722,244,3,'#ffd166')+C(754,244,3,'#ffd166')
    +E(716,206,20,8,'#e2574c')+R(698,176,36,30,'#e2574c',8)+R(704,170,24,8,'#c4433a',3)+L('M734 186 q14 0 10 16','#c4433a',4)
    +E(770,206,18,6,'#fff6dc','stroke="#d6ccb8" stroke-width="2"')+C(764,200,6,'#f6c445')+C(776,201,6,'#e2574c');
  return h;
}
function bazaarScene(S){
  var h=skyRect(S)+clouds(S),x,k,d='',b=[[0,120,150,'#e8b98a'],[120,110,120,'#d98b6b'],[230,120,160,'#f0cf8a'],[350,110,130,'#c9a0c9'],[460,110,150,'#9ccfb0'],[570,120,120,'#e8b98a'],[690,110,160,'#d98b6b']],cs=['#e2574c','#ffd166','#3f87c9','#2fae6b','#c2467d'];
  for(k=0;k<b.length;k++){x=b[k][0];h+=R(x,250-b[k][2],b[k][1],b[k][2],b[k][3])+R(x+12,250-b[k][2]+18,24,28,'#7a5a4a',3)+R(x+b[k][1]-38,250-b[k][2]+18,24,28,'#7a5a4a',3)+R(x,250-b[k][2]-6,b[k][1],8,'rgba(0,0,0,.15)');}
  h+=R(170,196,50,54,'#6b4a2a',4)+R(430,204,56,46,'#f6c445',4)+L('M436 214 h44 M436 226 h30','#8a5530',3)+R(300,176,70,18,'#e2574c',4)+L('M308 186 h54','#fff',3);
  d='M0 96 Q100 126 200 96 T400 96 T600 96 T800 96';h+=L(d,'#2b1d16',1.5);
  h+=swag(96,126,function(x,y,k){return P('M'+(x-8)+' '+y+' L'+(x+8)+' '+y+' L'+x+' '+(y+16)+'Z',cs[Math.round(x/25)%5]);}).replace(/(M\d+)/,'$1');
  /* ground */
  h+=R(0,250,800,90,'#b8a58f')+R(0,250,800,8,'#d9c7ab');
  for(k=0;k<12;k++)h+=L('M'+(k*70+10)+' 280 h40 M'+(k*70+40)+' 318 h40','#a38f78',3);
  /* left stall */
  for(k=0;k<7;k++)h+=P('M'+(k*20)+' 124 h20 v28 q-10 10 -20 0Z',k%2?'#fff':'#e2574c');
  h+=R(6,150,6,100,WOODD)+R(128,150,6,100,WOODD)+R(0,226,140,40,WOOD,2)+R(0,220,140,8,'#d9a05a',2);
  for(k=0;k<6;k++)h+=C(14+k*22,212,9,['#e2574c','#f08a3c','#2fae6b','#ffd166','#e2574c','#f08a3c'][k]);
  /* back stall (right) and the rickshaw */
  for(k=0;k<8;k++)h+=P('M'+(645+k*19)+' 134 h19 v26 q-9 9 -19 0Z',k%2?'#fff':'#2fae6b');
  h+=R(648,158,6,92,WOODD)+R(792,158,6,92,WOODD)+R(655,160,136,60,'#f6e4b4')+R(648,226,150,36,WOOD,2);
  for(k=0;k<4;k++)h+=E(676+k*34,214,13,12,['#c2467d','#3f87c9','#f08a3c','#9b7ed8'][k])+R(668+k*34,200,16,4,'#6b4a2a',1);
  var rx=0;
  h+=P('M692 262 Q698 230 738 230 L778 234 Q790 236 788 262Z','#f6c445','stroke="#c9a00a" stroke-width="2"')+R(694,260,94,46,'#2fae6b',10)
    +P('M748 238 L776 238 L782 260 L746 260Z','#bfe6ff')+R(700,268,42,22,'#e2574c',5)+C(790,290,6,'#fff3a0')+R(696,298,90,6,'#1f7a48')
    +C(714,318,16,'#2b1d16')+C(714,318,6,'#c9c3c7')+C(770,318,16,'#2b1d16')+C(770,318,6,'#c9c3c7');
  return h;
}
function schoolScene(S){
  var h='',x,y,k;
  h+=R(0,0,800,250,'#fdf0c8')+R(0,170,800,80,'#8fc9a6')+R(0,166,800,6,'#6fae88');
  h+=R(214,16,372,118,WOOD,8)+R(224,24,352,98,'#2f5d4a',4)+L('M244 50 h90 M244 68 h60 M244 86 h100','#fff',3,'opacity=".7"')+C(500,70,18,'none','stroke="#fff" stroke-width="3" opacity=".7"')+C(500,70,4,'#fff','opacity=".8"')+E(500,70,26,9,'none','stroke="#fff" stroke-width="2.5" opacity=".7"')
    +R(214,128,372,8,WOODD,3)+R(250,124,18,5,'#fff',2)+R(280,124,18,5,'#ffd166',2);
  h+=R(24,26,134,92,'#d9a05a',6)+R(32,34,118,76,'#c98a4f',3)+R(40,42,32,26,'#fff6dc')+R(78,40,28,30,'#9ad0e8')+R(112,44,30,24,'#ffd166')+R(44,76,40,26,'#f2b8c8')+R(92,76,48,26,'#fff6dc')+C(56,42,3,'#e2574c')+C(92,40,3,'#e2574c')
    +C(400,6,0,'none');
  h+=winSvg(650,30,120,74,S,'#f6c445');
  for(y=0;y<3;y++)for(x=0;x<12;x++)h+=R(x*70-(y%2)*35,250+y*30,70,30,(x+y)%2?'#d9a05a':'#cf944f');
  h+=R(0,244,800,8,WOODD);
  h+=R(8,270,106,12,'#c98a4f',3)+R(14,282,94,22,'#b8763a',3)+R(18,304,6,30,'#6b4a2a')+R(98,304,6,30,'#6b4a2a')+R(24,256,30,14,'#3f87c9',2)+R(28,258,22,3,'#fff',1)+L('M70 266 L96 256','#ffd166',4);
  h+=R(686,270,106,12,'#c98a4f',3)+R(692,282,94,22,'#b8763a',3)+R(696,304,6,30,'#6b4a2a')+R(776,304,6,30,'#6b4a2a')+R(738,264,4,8,'#6b7480')+C(740,252,14,'#3f87c9')+P('M730 248 q8 -6 12 2 q-6 8 -12 -2Z','#2fae6b')+R(702,258,26,12,'#e2574c',2);
  return h;
}
function museumScene(S){
  var h='',x,y,k;
  h+=R(0,0,800,246,'#efe6d8')+R(0,0,800,16,'#d6c7ad')+R(0,16,800,5,'#c9b99a')+R(0,196,800,50,'#e4d8c4')+R(0,194,800,5,'#c9b99a');
  h+=R(399,0,2,26,'#8e9aa6');
  for(k=0;k<3;k++)h+=E(400,78,60,22,'none','stroke="#9b7ed8" stroke-width="4" transform="rotate('+(k*60)+' 400 78)"');
  h+=C(400,78,12,'#e2574c')+C(394,72,6,'#ff8f84')+C(406,84,6,'#c4433a')+C(458,78,8,'#3f87c9')+C(369,50,8,'#3f87c9')+C(369,106,8,'#3f87c9');
  h+=R(146,52,98,76,'#c98a22',3)+R(154,60,82,60,'#9ad0e8',2)+P('M154 120 L180 90 L200 108 L214 94 L236 120Z','#2fae6b')+C(214,78,8,'#ffd166');
  h+=R(556,52,98,76,'#c98a22',3)+R(564,60,82,60,'#f6c445',2)+C(605,90,20,'#e2574c')+L('M575 112 Q605 104 636 112','#fff',3);
  for(y=0;y<2;y++)for(x=0;x<11;x++)h+=R(x*80-(y%2)*40,246+y*47,80,47,(x+y)%2?'#e8dfcf':'#cfc2aa');
  h+=R(0,240,800,8,'#a8946e');
  /* display cases at the sides */
  h+=R(12,262,92,72,'#8a6a4a',3)+R(8,258,100,8,'#a8946e',3)+R(14,190,88,70,'#bfe6ff',6,'opacity=".45" stroke="#6b7480" stroke-width="3"')
    +C(58,228,20,'#e8c98a','stroke="#a8683a" stroke-width="3"')+L('M58 228 m-3 0 a3 3 0 1 1 6 0 a8 8 0 1 1 -14 0 a13 13 0 1 1 26 0','#a8683a',2.5)+L('M24 254 h68','#fff',2,'opacity=".6"');
  h+=R(696,262,92,72,'#8a6a4a',3)+R(692,258,100,8,'#a8946e',3)+R(698,190,88,70,'#bfe6ff',6,'opacity=".45" stroke="#6b7480" stroke-width="3"')
    +P('M742 210 L764 224 L758 250 L726 250 L720 224Z','#c2467d','stroke="#8a2a5a" stroke-width="2"')+L('M742 210 L742 250 M720 224 L764 224','#ff9fc8',2)+L('M708 254 h68','#fff',2,'opacity=".6"');
  return h;
}
function parkScene(S){
  var h=skyRect(S)+clouds(S),k;
  h+=P('M0 220 Q120 170 260 214 T560 206 T800 196 V260 H0Z','#a8dd8a')+P('M0 240 Q200 206 400 236 T800 226 V262 H0Z','#8fcf7a');
  h+=E(250,236,26,12,'#4fa05a')+E(300,240,20,10,'#5fb066')+E(560,232,26,12,'#4fa05a')+E(520,238,18,9,'#5fb066');
  h+=R(0,246,800,94,'#7fc46a');
  for(k=0;k<14;k++)h+=L('M'+(k*60+14)+' '+(280+(k%3)*22)+' l4 -8 l4 8','#5fa856',2.5);
  h+=P('M340 250 L460 250 L650 340 L150 340Z','#e8d3a0')+L('M370 262 L300 330 M430 262 L500 330','#d4bd88',3,'stroke-dasharray="2 14"');
  h+=E(660,278,84,19,'#7ec8e3','stroke="#5aa5c4" stroke-width="4"')+E(640,276,14,5,'#2fae6b')+E(700,282,10,4,'#2fae6b')+L('M610 270 Q630 264 650 270','#fff',2,'opacity=".6"')
    +E(676,272,10,7,'#fff6dc')+C(684,266,5,'#fff6dc')+P('M689 266 l7 2 l-7 2Z','#f08a3c');
  h+=R(36,110,20,150,WOODD)+C(46,86,54,'#3fa05a')+C(14,112,32,'#4fb36a')+C(80,112,32,'#4fb36a')+C(40,70,20,'#5fc27a','opacity=".5"');
  h+=R(744,120,20,140,WOODD)+C(754,98,50,'#3fa05a')+C(722,124,32,'#4fb36a')+C(788,124,30,'#4fb36a')+C(758,84,18,'#5fc27a','opacity=".5"');
  h+=R(18,262,100,10,WOOD,3)+R(18,236,100,10,WOOD,3)+R(24,236,6,50,WOODD)+R(104,236,6,50,WOODD)+R(24,272,6,18,WOODD)+R(104,272,6,18,WOODD);
  for(k=0;k<6;k++)h+=C(540+k*24,300+(k%2)*8,4,['#e2574c','#ffd166','#c2467d','#fff','#f08a3c','#9b7ed8'][k])+C(540+k*24,300+(k%2)*8,1.6,'#ffd166');
  return h;
}
function spanner(x,y,len,col){return '<g transform="translate('+x+' '+y+')">'+R(-3,0,6,len,col,3)+C(0,0,7,col)+R(-3,-8,6,9,'#cfd6d9')+C(0,len,6,col)+'</g>';}
function wheel(x,y,r,tc){return C(x,y,r,'none','stroke="'+(tc||'#2b2f36')+'" stroke-width="5"')+C(x,y,r-5,'none','stroke="#aab4bd" stroke-width="1.5" stroke-dasharray="3 5"')+C(x,y,4,'#8e9aa6');}
function garageScene(S){
  var h='',x,y,d='',cols=['#c0c8d0','#e2574c','#3f87c9','#f6c445','#aab4bd'];
  h+=R(0,0,800,262,'#cfd6d9')+R(0,170,800,92,'#b7c0c4');
  for(x=0;x<=800;x+=50)d+='M'+x+' 0 V170 ';
  h+=L(d,'#bcc5c9',2)+R(0,166,800,8,'#e2574c');
  h+=R(150,16,460,92,'#e6c88f',8,'stroke="#a8683a" stroke-width="4"');
  for(x=0;x<8;x++)h+=spanner(176+x*28,30,40+(x%3)*10,cols[x%5]);
  for(x=0;x<5;x++)h+=R(404+x*38,34,12,44,'#e2574c',3)+R(408+x*38,26,4,10,'#6b7480');
  h+=P('M0 262 H800 V340 H0Z','#9aa0a6')+R(0,254,800,10,'#6b7480');
  for(x=0;x<8;x++)h+=L('M'+(x*110+20)+' 340 L'+(x*110+60)+' 266','#8c9298',3,'opacity=".5"');
  /* workbench (left) */
  h+=R(8,206,126,12,'#d9a05a',3)+R(14,218,10,44,WOODD)+R(118,218,10,44,WOODD)+R(14,238,114,8,WOOD)
    +R(22,186,24,20,'#6b7480',3)+R(18,180,32,8,'#8e9aa6',3)+R(90,196,30,10,'#e2574c',3)+R(98,190,14,8,'#c4433a',2)+R(58,198,22,8,'#c9b98a',2);
  /* bicycle with the front wheel off (right) */
  h+=wheel(752,244,24)+L('M752 244 L726 214 L706 244 M726 214 H756 L752 244 M756 214 L764 202 M756 202 H772 M718 208 H734','#e2574c',4)
    +C(706,244,5,'#8e9aa6')+wheel(668,258,16,'#6b7480')+R(660,232,8,10,'#e2574c',2);
  return h;
}
function stationScene(S){
  var h=skyRect(S)+clouds(S),x;
  for(x=0;x<9;x++)h+=R(x*100+10,170-(x%3)*14,64,100,'#b7a8c7',0,'opacity=".6"');
  h+=R(0,222,800,40,'#8d99a6');
  /* the train carriage on the track at the back */
  h+=R(80,128,640,110,'#3f87c9',14)+R(80,196,640,12,'#e2574c')+R(80,222,640,8,'#2b3a4a');
  for(x=0;x<6;x++)h+=R(108+x*100,146,64,40,'#d7eefa',6,'stroke="#fff" stroke-width="4"')+R(108+x*100,146,64,8,'#9ed0ea');
  for(x=0;x<8;x++)h+=C(110+x*80,244,9,'#2b2f36')+C(110+x*80,244,3,'#aab4bd');
  h+=R(0,258,800,8,'#6b7480');
  /* platform */
  h+=R(0,262,800,78,'#c8ccd2')+R(0,262,800,6,'#e8ebee')+R(0,276,800,8,'#ffd166');
  for(x=0;x<16;x++)h+=L('M'+(x*56)+' 290 V340','#b3b8c0',2);
  /* big clock on a post (right) */
  h+=R(742,74,12,194,'#4a5563')+C(748,40,34,'#fff','stroke="#4a5563" stroke-width="6"')
    +L('M748 40 V18 M748 40 L764 48','#2b2f36',4)+C(748,40,3,'#e2574c')+L('M748 10 v4 M748 66 v4 M718 40 h4 M774 40 h4','#2b2f36',2);
  /* bench (left) */
  h+=R(10,242,104,8,WOOD,2)+R(10,222,104,8,WOOD,2)+R(14,222,6,50,WOODD)+R(104,222,6,50,WOODD);
  /* signboard on a post */
  h+=R(138,206,8,60,'#4a5563')+R(120,196,44,22,'#2b6cb0',4)+R(126,203,32,3,'#fff')+R(126,209,22,3,'#fff');
  return h;
}
function riverScene(S){
  var h=skyRect(S)+clouds(S),k,rx;
  h+=P('M0 190 Q140 140 300 186 T620 178 T800 170 V232 H0Z','#9ad47e')+P('M0 206 Q220 182 440 206 T800 196 V240 H0Z','#7fc46a');
  h+=R(0,214,800,86,'#5fb0d8')+R(0,214,800,6,'#8ccbe8');
  for(k=0;k<9;k++)h+=L('M'+(k*92+20)+' '+(236+(k%3)*18)+' q12 -6 24 0 t24 0','#e7f6fc',2.5,'opacity=".7"');
  /* footbridge at the back right */
  h+=P('M660 222 Q720 170 800 192 V204 Q720 184 660 234Z','#8a5530')+R(660,214,140,7,WOOD,2);
  for(k=0;k<5;k++)h+=R(676+k*28,186+(k<2?(2-k)*4:0),5,28,WOODD);
  h+=L('M664 192 Q730 150 800 176','#8a5530',4)+R(690,226,8,18,WOODD)+R(770,226,8,18,WOODD);
  /* a little wooden boat on the water (left) */
  h+=E(120,288,64,5,'#3f93bd','opacity=".5"')+P('M46 250 H196 Q180 280 150 282 H92 Q60 280 46 250Z','#a8683a')+P('M46 250 H196 L192 257 H50Z','#8a5530')+R(118,204,5,46,'#6b4a2a')+P('M123 208 L170 246 H123Z','#fff6dc')+L('M62 266 H180','#8a5530',2,'opacity=".6"');
  /* near bank */
  h+=P('M0 296 Q200 280 400 298 T800 290 V340 H0Z','#7fc46a')+R(0,306,800,34,'#6fb85c');
  for(k=0;k<14;k++)h+=L('M'+(k*60+20)+' '+(318+(k%3)*8)+' l4 -8 l4 8','#4f9a48',2.5);
  /* reeds at both sides */
  for(k=0;k<7;k++){rx=16+k*9+(k%2?10:-8);h+=L('M'+(14+k*9)+' 316 Q'+(10+k*9+(k%2?6:-6))+' '+(262-k%3*12)+' '+rx+' '+(236-k%3*12),'#4f8a3a',3)+E(rx,232-k%3*12,3,9,'#8a5530');}
  for(k=0;k<6;k++){rx=702+k*10+(k%2?8:-6);h+=L('M'+(700+k*10)+' 316 Q'+(698+k*10+(k%2?6:-6))+' '+(272-k%3*10)+' '+rx+' '+(248-k%3*10),'#4f8a3a',3)+E(rx,244-k%3*10,3,9,'#8a5530');}
  return h;
}
function libraryScene(S){
  var h='',x,y,cols=['#e2574c','#3f87c9','#f6c445','#2fae6b','#9b7ed8','#f08a3c','#c2467d'];
  h+=R(0,0,800,262,'#f0dfb8')+R(0,150,800,112,'#e2c993')+R(0,146,800,8,'#a8683a');
  h+=winSvg(300,26,200,84,S,'#9b7ed8')+R(286,108,228,8,'#b9824a',3);
  for(y=0;y<2;y++)for(x=0;x<10;x++)h+=R(x*80,262+y*40,80,40,(x+y)%2?'#c98f55':'#b9824a')+L('M'+(x*80)+' '+(262+y*40)+' H'+(x*80+80),'#9a6b3c',2);
  h+=R(0,254,800,10,WOODD)+E(380,312,150,20,'#c2467d','opacity=".3"');
  function shelf(x0){
    var s=R(x0,18,108,246,'#8a5530',6)+R(x0+8,26,92,230,'#6b4125'),r,i,by,bx,bw,bh;
    for(r=0;r<5;r++){
      by=26+r*46;bx=x0+10;
      for(i=0;i<8;i++){bw=7+((i*5+r*3)%5);bh=28+((i*7+r*5)%12);s+=R(bx,by+42-bh,bw,bh,cols[(i+r*2)%7],1);bx+=bw+1;}
      s+=R(x0+8,by+42,92,4,'#a8683a');
    }
    return s;
  }
  h+=shelf(0)+shelf(692);
  /* globe on a stand */
  h+=R(655,244,34,8,WOODD,3)+R(669,214,6,32,WOODD)+C(672,190,26,'#3f87c9')+P('M656 180 q10 -8 16 2 q-2 10 -10 8 q-6 6 -6 -10Z','#7fc46a')+P('M676 186 q12 -4 14 8 q-6 12 -12 4Z','#7fc46a')+L('M650 206 Q672 220 696 172','#a8683a',3);
  return h;
}
function playgroundScene(S){
  var h=skyRect(S)+clouds(S),k;
  h+=P('M0 214 Q160 176 320 210 T640 204 T800 190 V260 H0Z','#a8dd8a')+R(0,240,800,100,'#8fcf7a');
  for(k=0;k<14;k++)h+=L('M'+(k*60+14)+' '+(290+(k%3)*18)+' l4 -8 l4 8','#5fa856',2.5);
  /* swings (far left) */
  h+=L('M6 266 L40 100 L74 266 M146 266 L112 100 L78 266','#e2574c',7)+L('M40 100 H112','#c4433a',9)+L('M28 108 V222 M52 108 V222 M100 108 V222 M124 108 V222','#6b7480',2)+R(22,222,36,7,'#3f87c9',3)+R(94,222,36,7,'#f6c445',3);
  /* sandpit (left) */
  h+=E(176,318,46,12,'#a8683a')+E(176,316,42,9,'#f1d58a')+R(168,304,16,10,'#e2574c',3);
  /* see-saw (right of centre, low) */
  h+=P('M600 300 L614 268 L628 300Z','#6b7480')+P('M556 252 L690 284 L688 292 L554 260Z','#f6c445','stroke="#c9a02a" stroke-width="2"')+L('M566 258 v-12 h10','#6b7480',3)+L('M682 284 v-12 h-10','#6b7480',3)+C(556,264,6,'#2b2f36');
  /* slide (far right) */
  h+=L('M762 100 V268 M796 100 V268','#6b7480',6)+L('M762 130 H796 M762 160 H796 M762 190 H796 M762 220 H796 M762 250 H796','#6b7480',4)
    +R(752,92,50,8,'#3f87c9',3)+P('M754 104 L736 140 Q716 210 692 268 H736 Q756 220 766 150Z','#f6c445','stroke="#c9a02a" stroke-width="3"');
  return h;
}
ART.vistaInner=function(o){
  o=o||{};
  var ctx=ART.ctx||{},scene=o.scene||ctx.scene||'roof',world=o.world||ctx.world||null,uid=++UID;
  if(scene!=='roof'&&scene!=='kitchen'&&scene!=='bazaar'&&scene!=='school'&&scene!=='museum'&&scene!=='park'&&!SCENES2[scene])scene='roof';
  var S=skyParts(o,scene==='roof'?world:null,scene,uid),h;
  if(scene==='kitchen'||scene==='school'||scene==='museum'||scene==='garage'||scene==='library'){
    /* indoors: the sky is only seen through a window (kitchen, school) */
    h='<defs><linearGradient id="'+S.id+'" x1="0" y1="0" x2="0" y2="1">'+S.gs+'</linearGradient></defs>'+(scene==='kitchen'?kitchenScene(S):scene==='school'?schoolScene(S):scene==='garage'?garageScene(S):scene==='library'?libraryScene(S):museumScene(S));
    if(scene!=='museum'&&S.sky==='night')h+='<rect width="800" height="340" fill="#0b1030" opacity=".18"/>';
    return h+(o.inner||'');
  }
  h=scene==='bazaar'?bazaarScene(S):scene==='park'?parkScene(S):scene==='station'?stationScene(S):scene==='river'?riverScene(S):scene==='playground'?playgroundScene(S):roofScene(o,world,S);
  return h+S.over+(o.inner||'');
};
var PLACE_LABEL={roof:'Khala Zara’s rooftop workshop',kitchen:'A cosy kitchen',bazaar:'A busy bazaar',school:'A classroom',museum:'A museum hall',park:'A sunny park',garage:'A busy workshop',station:'A railway platform',river:'A riverbank',library:'A quiet library',playground:'A playground'};
ART.vista=function(o){
  o=o||{};
  var sc=o.scene||(ART.ctx&&ART.ctx.scene)||'roof';
  return '<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" class="vista" role="img" aria-label="'+(o.label||PLACE_LABEL[sc]||PLACE_LABEL.roof)+'">'+ART.vistaInner(o)+'</svg>';
};
/* place a character inside a vista: x,y = feet position in the 800 x 340 space; s = scale (1 = 200 units tall) */
ART.place=function(who,x,y,s,f,extra,cls){
  var mk={zara:ART.zara,sami:ART.sami,noor:ART.noor,biscuit:ART.biscuit,gurgle:ART.gurgle}[who],small=(who==='biscuit'||who==='gurgle');
  if(!mk){var c=ART.cast&&ART.cast[who];if(!c||typeof c.draw!=='function')return '';mk=c.draw;}
  var bodyW=small?100:120,inner=mk(f,extra),top=small?(y-98*s):(y-196*s);
  return '<g class="pl '+(cls||'')+'" data-who="'+who+'" transform="translate('+(x-bodyW*s/2)+' '+top+') scale('+s+')"><g class="hop">'+inner+'</g></g>';
};

/* ---------- sprites: any SVG snippet as a cached image that canvas can draw ---------- */
var cache={};
ART.sprite=function(key,inner,w,h){
  if(cache[key])return cache[key];
  var img=new Image();
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w*2+'" height="'+h*2+'">'+inner+'</svg>');
  cache[key]=img;return img;
};
ART.charSprite=function(who,f,extra){
  var tall=(who==='biscuit'||who==='gurgle')?[100,100]:[120,200];
  var fn={zara:ART.zara,sami:ART.sami,noor:ART.noor,biscuit:ART.biscuit,gurgle:ART.gurgle}[who];
  if(!fn){var c=ART.cast&&ART.cast[who];if(!c||typeof c.draw!=='function')return new Image();fn=c.draw;}
  return ART.sprite(who+'|'+(ART.ctx&&ART.ctx.world||'')+'|'+f+'|'+(extra||''),fn(f,extra),tall[0],tall[1]);
};
})();
