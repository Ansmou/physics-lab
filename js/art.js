/* Physics Lab next: hand-built vector art (characters, the rooftop vista, props, sprites).
   Everything is plain SVG built in code: no image files, crisp at any size, light on the phone. */
(function(){
'use strict';
var ART=window.ART={};
var INK='#2b1d16';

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
ART.zara=function(f,hold){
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
};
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
ART.sami=function(f,hold){
  return kid({cls:'sami',f:f,skin:'#c98a5a',
    legs:'<rect x="40" y="150" width="15" height="40" rx="6" fill="#c98a5a"/><rect x="65" y="150" width="15" height="40" rx="6" fill="#c98a5a"/><path d="M36 188 Q38 182 56 184 L56 196 L38 196 Q32 196 36 188Z" fill="#fff"/><path d="M84 188 Q82 182 64 184 L64 196 L82 196 Q88 196 84 188Z" fill="#fff"/><rect x="36" y="190" width="20" height="5" fill="#e2574c"/><rect x="64" y="190" width="20" height="5" fill="#e2574c"/>',
    body:'<rect x="34" y="150" width="52" height="8" fill="#34507b"/><path d="M34 100 Q60 90 86 100 L90 156 L30 156Z" fill="#e2574c"/><path d="M34 118 Q60 128 86 118" fill="none" stroke="#c4433a" stroke-width="2"/><rect x="38" y="138" width="13" height="14" rx="3" fill="#34507b"/><circle cx="42" cy="136" r="3" fill="#ffd166"/><path d="M46 134 L50 130" stroke="#aab4bd" stroke-width="3" stroke-linecap="round"/><path d="M34 156 L40 190 L58 190 L60 156Z" fill="#34507b"/><path d="M60 156 L62 190 L80 190 L86 156Z" fill="#34507b"/>',
    arms:function(s){return hold==='rickshaw'
      ?'<g transform="translate(30 112)"><rect x="0" y="8" width="60" height="24" rx="8" fill="#e2574c" stroke="#b8372e" stroke-width="2"/><rect x="10" y="-4" width="36" height="16" rx="5" fill="#ee7a6e"/><rect x="16" y="0" width="12" height="9" rx="2" fill="#bfe6ff"/><rect x="31" y="0" width="12" height="9" rx="2" fill="#bfe6ff"/><circle cx="14" cy="34" r="7" fill="#2b1d16"/><circle cx="46" cy="34" r="7" fill="#2b1d16"/><circle cx="14" cy="34" r="3" fill="#c9c3c7"/><circle cx="46" cy="34" r="3" fill="#c9c3c7"/></g><path d="M34 104 Q22 120 36 138 L42 132 Q34 122 42 110Z" fill="#e2574c"/><ellipse cx="38" cy="136" rx="7" ry="7" fill="'+s+'"/><path d="M86 104 Q98 120 84 138 L78 132 Q86 122 78 110Z" fill="#e2574c"/><ellipse cx="82" cy="136" rx="7" ry="7" fill="'+s+'"/>'
      :'<path d="M34 104 Q16 122 24 144 L33 141 Q28 124 40 112Z" fill="#e2574c"/><ellipse cx="26" cy="147" rx="7" ry="7" fill="'+s+'"/><path d="M86 104 Q104 122 96 144 L87 141 Q92 124 80 112Z" fill="#e2574c"/><ellipse cx="94" cy="147" rx="7" ry="7" fill="'+s+'"/>';},
    hair:'<path d="M32 56 Q26 24 44 24 L48 12 L56 24 L64 8 L70 24 L82 14 L82 26 Q96 26 88 56 Q84 40 60 40 Q36 40 32 56Z" fill="#231f20"/><g><rect x="34" y="30" width="52" height="7" rx="3" fill="#6b7480"/><circle cx="46" cy="31" r="9" fill="#ffd166" stroke="#6b7480" stroke-width="3"/><circle cx="74" cy="31" r="9" fill="#ffd166" stroke="#6b7480" stroke-width="3"/><circle cx="43" cy="28" r="2.5" fill="#fff" opacity=".8"/><circle cx="71" cy="28" r="2.5" fill="#fff" opacity=".8"/></g>'});
};
ART.noor=function(f,hold){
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
ART.gadget=function(id,cls){return ART.props[id]?ART.prop(id,cls):ART.prop('book',cls);};

/* ---------- the rooftop vista (800 x 340): sky, skyline, parapet, floor ---------- */
ART.vistaInner=function(o){
  o=o||{};
  var floor='#d98b5f',tile='#c97a4e';
  var h=''
  +'<defs><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset=".65" stop-color="#ffe7c2"/><stop offset="1" stop-color="#ffd2a0"/></linearGradient>'
  +'<radialGradient id="vsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>'
  +'<rect width="800" height="340" fill="url(#vsky)"/>'
  +'<circle cx="640" cy="70" r="90" fill="url(#vsun)"/><circle cx="640" cy="70" r="30" fill="#fff3b0"/>'
  +'<g fill="#fff" opacity=".9"><ellipse cx="130" cy="62" rx="42" ry="13"/><ellipse cx="160" cy="52" rx="28" ry="12"/><ellipse cx="420" cy="40" rx="38" ry="11"/><ellipse cx="450" cy="32" rx="24" ry="10"/><ellipse cx="720" cy="120" rx="34" ry="10"/></g>'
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
  +(o.inner||'');
  return h;
};
ART.vista=function(o){
  o=o||{};
  return '<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" class="vista" role="img" aria-label="'+(o.label||'Khala Zara’s rooftop workshop')+'">'+ART.vistaInner(o)+'</svg>';
};
/* place a character inside a vista: x,y = feet position in the 800 x 340 space; s = scale (1 = 200 units tall) */
ART.place=function(who,x,y,s,f,extra,cls){
  var w=120*s,mk={zara:ART.zara,sami:ART.sami,noor:ART.noor,biscuit:ART.biscuit,gurgle:ART.gurgle}[who];
  var bodyW=(who==='biscuit'||who==='gurgle')?100:120,bodyH=(who==='biscuit'||who==='gurgle')?100:200;
  var inner=who==='zara'?mk(f,extra):(who==='sami'?mk(f,extra):mk(f,extra));
  var top=(who==='biscuit'||who==='gurgle')?(y-98*s):(y-196*s);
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
  return ART.sprite(who+'|'+f+'|'+(extra||''),fn(f,extra),tall[0],tall[1]);
};
})();
