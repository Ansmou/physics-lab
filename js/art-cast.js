/* Physics Lab next: the guest cast (one per world). Loads after art.js; only ART.cast is global.
   Each draw(f,hold) returns SVG inner markup in the same 120 x 200 box as ART.sami (feet at y = 196). */
(function(){
'use strict';
var INK='#2b1d16';
function shadow(rx){return '<ellipse cx="60" cy="197" rx="'+rx+'" ry="6" fill="rgba(60,40,20,.2)"/>';}
function hand(x,y,s){return '<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="7" fill="'+s+'"/>';}
/* adult arms (same shape as Zara's) */
function armL(c,s){return '<path d="M30 86 Q12 108 24 130 L34 126 Q26 110 40 96Z" fill="'+c+'"/>'+hand(26,132,s);}
function armR(c,s){return '<path d="M90 86 Q108 108 96 130 L88 126 Q98 108 84 96Z" fill="'+c+'"/>'+hand(94,132,s);}
function armRup(c,s){return '<path d="M90 86 Q108 98 100 70 L92 72 Q98 90 86 90Z" fill="'+c+'"/>'+hand(98,66,s);}
function ears(s,y){return '<ellipse cx="33" cy="'+y+'" rx="5" ry="7" fill="'+s+'"/><ellipse cx="87" cy="'+y+'" rx="5" ry="7" fill="'+s+'"/>';}

function bilal(f,hold){
  var skin='#a8683f',shirt='#e0a030',den='#2f4f7f';
  return '<g class="ch bilal">'+shadow(42)
  /* overalls legs and boots */
  +'<path d="M34 140 L32 190 Q32 196 40 196 L58 196 Q61 196 61 190 L61 140Z" fill="'+den+'"/><path d="M59 140 L59 190 Q59 196 62 196 L80 196 Q88 196 88 190 L86 140Z" fill="'+den+'"/>'
  +'<path d="M29 188 Q31 182 42 184 L60 186 L60 196 L34 196 Q27 196 29 188Z" fill="#4a3426"/><path d="M91 188 Q89 182 78 184 L60 186 L60 196 L86 196 Q93 196 91 188Z" fill="#4a3426"/>'
  /* shirt + overalls */
  +'<path d="M24 82 Q60 68 96 82 L106 152 Q60 166 14 152Z" fill="'+shirt+'"/>'
  +'<path d="M20 124 Q60 114 100 124 L106 152 Q60 166 14 152Z" fill="'+den+'"/><rect x="40" y="98" width="40" height="34" rx="4" fill="'+den+'"/>'
  +'<path d="M42 98 L36 80 M78 98 L84 80" stroke="'+den+'" stroke-width="8" stroke-linecap="round"/><circle cx="43" cy="104" r="3" fill="#ffd166"/><circle cx="77" cy="104" r="3" fill="#ffd166"/>'
  +'<rect x="50" y="112" width="20" height="14" rx="3" fill="#24406a"/><path d="M60 112 L60 126" stroke="#1b3254" stroke-width="2"/>'
  /* oil smudge */
  +'<path d="M24 138 q6 -4 10 0 q-4 5 -10 0Z" fill="#1d1d1d" opacity=".25"/>'
  +armR(shirt,skin)
  /* left arm holding a big spanner */
  +'<path d="M30 86 Q10 104 18 124 L28 120 Q24 106 40 96Z" fill="'+shirt+'"/>'+hand(20,126,skin)
  +'<g transform="rotate(-18 20 126)"><rect x="16" y="94" width="8" height="36" rx="3" fill="#aab4bd"/><path d="M12 96 L12 84 Q20 76 28 84 L28 96 L24 96 L24 88 L16 88 L16 96Z" fill="#aab4bd"/></g>'
  /* head, ears, cap, moustache */
  +ears(skin,54)+'<ellipse cx="60" cy="52" rx="27" ry="28" fill="'+skin+'"/>'
  +'<path d="M32 42 Q30 12 60 12 Q90 12 88 42 Q60 34 32 42Z" fill="#2a6f97"/><path d="M60 12 L60 32" stroke="#235b7d" stroke-width="2"/><circle cx="60" cy="12" r="3" fill="#235b7d"/>'
  +'<path d="M30 42 Q60 32 90 42 Q104 42 106 48 Q98 50 88 46 Q60 40 32 48Z" fill="#235b7d"/>'
  +ART.face(f||'happy',60,55,1.0,skin)
  +'<path d="M46 63 Q53 58 60 62 Q67 58 74 63 Q67 66 60 64 Q53 66 46 63Z" fill="#2b1d16"/>'
  +'</g>';
}

function shirin(f,hold){
  var skin='#d49a6a',kam='#3f8f5b',apron='#f08a4b',dup='#8e4585';
  return '<g class="ch shirin">'+shadow(42)
  +'<path d="M36 142 L34 190 Q34 196 42 196 L57 196 Q60 196 60 190 L60 142Z" fill="#efe3c6"/><path d="M60 142 L60 190 Q60 196 63 196 L78 196 Q86 196 86 190 L84 142Z" fill="#efe3c6"/>'
  +'<path d="M31 190 Q33 184 44 186 L58 188 L58 196 L36 196 Q29 196 31 190Z" fill="#b8742f"/><path d="M89 190 Q87 184 76 186 L62 188 L62 196 L84 196 Q91 196 89 190Z" fill="#b8742f"/>'
  /* kameez + apron */
  +'<path d="M26 82 Q60 68 94 82 L106 156 Q60 170 14 156Z" fill="'+kam+'"/>'
  +'<path d="M36 96 Q60 90 84 96 L90 160 Q60 168 30 160Z" fill="'+apron+'"/><path d="M36 96 Q60 90 84 96 L84 106 Q60 100 36 106Z" fill="#f7a874"/>'
  +'<path d="M44 110 L42 162 M54 108 L52 164 M66 108 L68 164 M76 110 L78 162" stroke="#fff3df" stroke-width="3" opacity=".8"/>'
  +'<rect x="46" y="130" width="28" height="14" rx="4" fill="#d9672e"/>'
  /* arms: left down, right holding a chai cup */
  +armL(kam,skin)
  +'<path d="M92 86 Q108 100 98 122 L90 118 Q98 104 86 94Z" fill="'+kam+'"/>'+hand(96,124,skin)
  +'<rect x="90" y="106" width="17" height="16" rx="3" fill="#f6efe4" stroke="#d6ccb8" stroke-width="2"/><path d="M107 110 q8 2 0 10" fill="none" stroke="#d6ccb8" stroke-width="3"/><path d="M94 102 q-3 -6 1 -10 M101 102 q-3 -6 1 -10" fill="none" stroke="#fff" stroke-width="2" opacity=".8" class="steam"/>'
  /* hair bun, head, dupatta draped round the shoulders */
  +'<circle cx="60" cy="15" r="12" fill="#3b3436"/><path d="M52 12 Q60 6 68 12" fill="none" stroke="#c9c3c7" stroke-width="3" stroke-linecap="round"/>'
  +'<ellipse cx="60" cy="52" rx="27" ry="28" fill="'+skin+'"/>'
  +'<path d="M31 50 Q28 20 60 22 Q92 20 89 50 Q84 34 60 34 Q36 34 31 50Z" fill="#3b3436"/><path d="M36 34 Q46 26 58 28" fill="none" stroke="#d9d4d8" stroke-width="4" stroke-linecap="round"/>'
  +'<path d="M30 74 Q34 96 24 118 Q40 106 54 94 Q60 100 66 94 Q80 106 96 118 Q86 96 90 74 Q78 84 60 84 Q42 84 30 74Z" fill="'+dup+'"/><path d="M32 100 Q40 96 54 94 M88 100 Q80 96 66 94" fill="none" stroke="#c077b8" stroke-width="2"/>'
  +'<circle cx="35" cy="58" r="2.6" fill="#f4c542"/><circle cx="85" cy="58" r="2.6" fill="#f4c542"/>'
  +ART.face(f||'happy',60,55,1.0,skin)
  +'</g>';
}

function leila(f,hold){
  var skin='#8a5a3a',kurta='#7b4fb3',hair='#241a1c';
  return '<g class="ch leila">'+shadow(36)
  /* jeans + trainers (teen: between kid and adult) */
  +'<path d="M40 142 L38 190 Q38 196 45 196 L57 196 Q60 196 60 190 L60 142Z" fill="#4a6fa5"/><path d="M60 142 L60 190 Q60 196 63 196 L75 196 Q82 196 82 190 L80 142Z" fill="#4a6fa5"/>'
  +'<path d="M34 190 Q36 184 46 185 L58 187 L58 196 L38 196 Q32 196 34 190Z" fill="#fff" stroke="#d6dde6" stroke-width="1.5"/><path d="M86 190 Q84 184 74 185 L62 187 L62 196 L82 196 Q88 196 86 190Z" fill="#fff" stroke="#d6dde6" stroke-width="1.5"/>'
  +'<rect x="34" y="192" width="24" height="4" fill="#2ec4b6"/><rect x="62" y="192" width="24" height="4" fill="#2ec4b6"/>'
  /* long kurta */
  +'<path d="M32 90 Q60 80 88 90 L98 156 Q60 166 22 156Z" fill="'+kurta+'"/><path d="M32 90 Q60 80 88 90 L90 100 Q60 90 30 100Z" fill="#9b73d0"/>'
  +'<path d="M24 150 Q60 160 96 150" fill="none" stroke="#f4c542" stroke-width="3"/><path d="M60 104 L60 128" stroke="#5d3a91" stroke-width="2"/>'
  /* arms; right hand holds a flute */
  +'<path d="M34 94 Q18 112 24 136 L33 133 Q30 116 42 102Z" fill="'+kurta+'"/>'+hand(28,138,skin)
  +'<path d="M86 94 Q104 106 98 126 L90 122 Q94 110 80 102Z" fill="'+kurta+'"/>'
  +'<g transform="rotate(-24 94 124)"><rect x="52" y="120" width="52" height="7" rx="3.5" fill="#c98b3e"/><circle cx="66" cy="123.5" r="1.6" fill="#6b4210"/><circle cx="76" cy="123.5" r="1.6" fill="#6b4210"/><circle cx="86" cy="123.5" r="1.6" fill="#6b4210"/></g>'+hand(94,126,skin)
  /* hair behind, head, plait */
  +'<path d="M34 54 Q28 96 36 116 L46 112 Q40 90 42 60Z" fill="'+hair+'"/>'
  +'<path d="M86 50 Q104 70 98 100 Q96 118 102 136" fill="none" stroke="'+hair+'" stroke-width="12" stroke-linecap="round"/><circle cx="102" cy="138" r="6" fill="#2ec4b6"/>'
  +'<ellipse cx="60" cy="56" rx="26" ry="27" fill="'+skin+'"/>'
  +'<path d="M33 56 Q28 22 60 22 Q92 22 87 56 Q82 38 60 38 Q40 38 33 56Z" fill="'+hair+'"/><path d="M40 30 Q50 24 62 26" fill="none" stroke="#5b4a4e" stroke-width="3.5" stroke-linecap="round"/>'
  /* headphones round the neck */
  +'<path d="M36 90 Q60 112 84 90" fill="none" stroke="#ffb703" stroke-width="5" stroke-linecap="round"/><rect x="29" y="88" width="12" height="18" rx="6" fill="#ffb703"/><rect x="79" y="88" width="12" height="18" rx="6" fill="#ffb703"/><rect x="32" y="92" width="6" height="10" rx="3" fill="#e08e00"/><rect x="82" y="92" width="6" height="10" rx="3" fill="#e08e00"/>'
  +ART.face(f||'happy',60,59,1.0,skin)
  +'</g>';
}

function tariq(f,hold){
  var skin='#c08a5c',shirt='#c46a2f',beard='#4a4447';
  return '<g class="ch tariq">'+shadow(44)
  +'<path d="M34 140 L32 190 Q32 196 40 196 L58 196 Q61 196 61 190 L61 140Z" fill="#3d3a4a"/><path d="M59 140 L59 190 Q59 196 62 196 L80 196 Q88 196 88 190 L86 140Z" fill="#3d3a4a"/>'
  +'<path d="M29 188 Q31 182 42 184 L60 186 L60 196 L34 196 Q27 196 29 188Z" fill="#1f3a2d"/><path d="M91 188 Q89 182 78 184 L60 186 L60 196 L86 196 Q93 196 91 188Z" fill="#1f3a2d"/>'
  /* checked shirt */
  +'<path d="M22 82 Q60 66 98 82 L108 154 Q60 168 12 154Z" fill="'+shirt+'"/>'
  +'<path d="M36 80 L34 156 M52 76 L50 162 M70 76 L70 162 M86 80 L88 156 M16 104 Q60 92 104 104 M14 130 Q60 118 106 130" stroke="#a95623" stroke-width="3" fill="none" opacity=".7"/>'
  /* tool belt, pliers, screwdriver, tape */
  +'<rect x="18" y="124" width="84" height="11" rx="5" fill="#7a4a2a"/><rect x="22" y="130" width="22" height="18" rx="3" fill="#946036"/><rect x="74" y="130" width="22" height="18" rx="3" fill="#946036"/>'
  +'<path d="M30 132 L28 114 M36 132 L40 114" stroke="#e2574c" stroke-width="5" stroke-linecap="round"/><path d="M82 132 L84 112" stroke="#f4c542" stroke-width="5" stroke-linecap="round"/><path d="M84 112 L85 104" stroke="#aab4bd" stroke-width="3" stroke-linecap="round"/>'
  +'<circle cx="60" cy="130" r="6" fill="#f4c542"/><circle cx="60" cy="130" r="3" fill="#946036"/>'
  +armL(shirt,skin)+armR(shirt,skin)
  /* head, grey hair, ears, beard */
  +ears(skin,54)+'<ellipse cx="60" cy="52" rx="27" ry="28" fill="'+skin+'"/>'
  +'<path d="M33 46 Q30 20 60 20 Q90 20 87 46 Q82 32 60 32 Q38 32 33 46Z" fill="#6b6468"/><path d="M42 28 Q52 22 64 24" fill="none" stroke="#d9d4d8" stroke-width="3.5" stroke-linecap="round"/>'
  +'<path d="M33 50 Q34 88 60 90 Q86 88 87 50 Q84 66 80 70 Q60 82 40 70 Q36 66 33 50Z" fill="'+beard+'"/><path d="M48 84 Q60 90 72 84" fill="none" stroke="#d9d4d8" stroke-width="3" stroke-linecap="round"/>'
  +ART.face(f||'happy',60,53,1.0,skin)
  +'<path d="M50 29 Q60 25 70 29" fill="none" stroke="#6b6468" stroke-width="0"/>'
  +'</g>';
}

function meher(f,hold){
  var skin='#e0b08a',coat='#f7f9fc',edge='#c6d0dc';
  return '<g class="ch meher">'+shadow(40)
  +'<path d="M40 140 L38 190 Q38 196 46 196 L58 196 Q60 196 60 190 L60 140Z" fill="#46506a"/><path d="M60 140 L60 190 Q60 196 62 196 L74 196 Q82 196 82 190 L80 140Z" fill="#46506a"/>'
  +'<path d="M35 190 Q37 184 46 186 L58 188 L58 196 L40 196 Q33 196 35 190Z" fill="#2b2b36"/><path d="M85 190 Q83 184 74 186 L62 188 L62 196 L80 196 Q87 196 85 190Z" fill="#2b2b36"/>'
  /* teal blouse then long lab coat */
  +'<path d="M30 82 Q60 70 90 82 L94 120 L26 120Z" fill="#2a9d8f"/>'
  +'<path d="M26 82 Q60 68 94 82 L104 166 Q60 174 16 166Z" fill="'+coat+'" stroke="'+edge+'" stroke-width="2"/>'
  +'<path d="M46 76 L60 118 L74 76 L66 74 L60 92 L54 74Z" fill="#2a9d8f"/><path d="M60 118 L60 166" stroke="'+edge+'" stroke-width="2"/><circle cx="60" cy="134" r="2.5" fill="'+edge+'"/><circle cx="60" cy="150" r="2.5" fill="'+edge+'"/>'
  +'<rect x="68" y="124" width="22" height="20" rx="3" fill="#fff" stroke="'+edge+'" stroke-width="2"/><path d="M74 124 L74 114 M80 124 L80 112 M86 124 L86 116" stroke="#e2574c" stroke-width="3" stroke-linecap="round"/><path d="M80 124 L80 112" stroke="#3f87c9" stroke-width="3" stroke-linecap="round"/>'
  /* left arm down; right arm holds a green flask */
  +'<path d="M30 86 Q12 108 22 132 L33 128 Q26 110 40 98Z" fill="'+coat+'" stroke="'+edge+'" stroke-width="2"/>'+hand(26,134,skin)
  +'<path d="M90 86 Q108 98 100 72 L92 74 Q98 92 86 92Z" fill="'+coat+'" stroke="'+edge+'" stroke-width="2"/>'+hand(98,68,skin)
  +'<path d="M94 50 L94 38 L104 38 L104 50 L112 64 Q114 70 108 70 L90 70 Q84 70 86 64Z" fill="#dff3ee" stroke="#8fb8ae" stroke-width="2"/><path d="M89 62 L109 62 L112 66 Q112 69 108 69 L90 69 Q86 69 87 66Z" fill="#59c98a"/><rect x="93" y="35" width="12" height="4" rx="1" fill="#8fb8ae"/>'
  /* hair, head, bun, glasses */
  +'<circle cx="60" cy="14" r="12" fill="#2f2a33"/><path d="M52 12 Q60 6 68 12" fill="none" stroke="#bdb6c2" stroke-width="3" stroke-linecap="round"/>'
  +'<ellipse cx="60" cy="52" rx="27" ry="28" fill="'+skin+'"/>'
  +'<path d="M31 52 Q26 18 60 20 Q94 18 89 52 Q84 32 60 32 Q36 32 31 52Z" fill="#2f2a33"/><path d="M38 32 Q48 24 60 26" fill="none" stroke="#bdb6c2" stroke-width="4" stroke-linecap="round"/>'
  +ART.face(f||'happy',60,55,1.0,skin)
  +'<g fill="none" stroke="#3f87c9" stroke-width="2.8"><rect x="38" y="46" width="20" height="16" rx="6"/><rect x="62" y="46" width="20" height="16" rx="6"/><path d="M58 53 L62 53"/><path d="M38 52 L33 50 M82 52 L87 50"/></g><g fill="#bfe6ff" opacity=".35"><rect x="39" y="47" width="18" height="14" rx="5"/><rect x="63" y="47" width="18" height="14" rx="5"/></g>'
  +'</g>';
}

/* Yusuf: an 11-year-old boy, drawn at the kids' scale */
function yusuf(f,hold){
  var skin='#d9a06c',jum='#27386b',hair='#3a2418';
  function star(x,y,r){var p='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+' '+(y+rr*Math.sin(a)).toFixed(1);}return '<path d="'+p+'Z" fill="#ffd166"/>';}
  return '<g class="ch yusuf">'+shadow(34)
  +'<path d="M36 150 L34 190 Q34 196 42 196 L56 196 L58 150Z" fill="#b59a6a"/><path d="M62 150 L64 196 L78 196 Q86 196 86 190 L84 150Z" fill="#b59a6a"/>'
  +'<path d="M32 190 Q34 184 56 186 L56 196 L36 196 Q30 196 32 190Z" fill="#fff"/><path d="M88 190 Q86 184 64 186 L64 196 L84 196 Q90 196 88 190Z" fill="#fff"/><rect x="32" y="191" width="24" height="4" fill="#3f87c9"/><rect x="64" y="191" width="24" height="4" fill="#3f87c9"/>'
  /* star jumper */
  +'<path d="M32 100 Q60 90 88 100 L94 158 Q60 166 26 158Z" fill="'+jum+'"/><path d="M26 152 Q60 162 94 152" fill="none" stroke="#1d2a52" stroke-width="5"/>'
  +star(46,118,7)+star(72,128,6)+star(56,146,5)+star(78,108,4)
  /* arms: left down, right holds a rolled star chart */
  +'<path d="M34 104 Q16 122 24 144 L33 141 Q28 124 40 112Z" fill="'+jum+'"/>'+hand(26,147,skin)
  +'<path d="M86 104 Q102 116 96 134 L88 131 Q92 120 80 112Z" fill="'+jum+'"/>'
  +'<g transform="rotate(14 94 120)"><rect x="86" y="84" width="16" height="62" rx="5" fill="#f6efe4" stroke="#d6ccb8" stroke-width="2"/><ellipse cx="94" cy="85" rx="8" ry="3" fill="#e8dcc4"/><circle cx="92" cy="100" r="1.8" fill="#27386b"/><circle cx="98" cy="108" r="1.4" fill="#27386b"/><circle cx="91" cy="118" r="1.6" fill="#27386b"/><circle cx="97" cy="128" r="1.8" fill="#27386b"/><path d="M92 100 L98 108 L91 118" fill="none" stroke="#27386b" stroke-width=".8"/><rect x="86" y="108" width="16" height="4" fill="#e2574c" opacity=".7"/></g>'+hand(95,130,skin)
  /* curly hair, head, glasses-free face */
  +'<ellipse cx="60" cy="58" rx="28" ry="29" fill="'+skin+'"/>'
  +'<g fill="'+hair+'"><circle cx="36" cy="40" r="11"/><circle cx="46" cy="30" r="12"/><circle cx="60" cy="27" r="12"/><circle cx="74" cy="30" r="12"/><circle cx="84" cy="40" r="11"/><circle cx="32" cy="52" r="7"/><circle cx="88" cy="52" r="7"/></g>'
  +'<path d="M36 46 Q60 36 84 46 Q80 40 60 38 Q40 40 36 46Z" fill="'+skin+'"/>'
  +ART.face(f||'happy',60,62,1.04,skin)
  +'</g>';
}

function amna(f,hold){
  var skin='#c58b60',card='#e6a23c',hij='#3a6ea5';
  return '<g class="ch amna">'+shadow(40)
  /* long skirt and shoes */
  +'<path d="M34 138 L28 192 Q28 196 36 196 L84 196 Q92 196 92 192 L86 138Z" fill="#5b5f7a"/><path d="M34 160 Q60 170 86 160" fill="none" stroke="#474b66" stroke-width="2"/>'
  +'<path d="M36 192 Q38 187 50 188 L56 196 L38 196Z M84 192 Q82 187 70 188 L64 196 L82 196Z" fill="#2b2b36"/>'
  /* cardigan over a cream top */
  +'<path d="M28 82 Q60 70 92 82 L100 150 Q60 162 20 150Z" fill="#fbf1de"/>'
  +'<path d="M28 82 Q44 76 50 84 L48 156 Q34 156 20 150Z" fill="'+card+'"/><path d="M92 82 Q76 76 70 84 L72 156 Q86 156 100 150Z" fill="'+card+'"/>'
  +'<circle cx="52" cy="112" r="2.5" fill="#b9771a"/><circle cx="52" cy="128" r="2.5" fill="#b9771a"/><circle cx="68" cy="112" r="2.5" fill="#b9771a"/><circle cx="68" cy="128" r="2.5" fill="#b9771a"/>'
  /* arms: right down, left across holding a clipboard */
  +armR(card,skin)
  +'<path d="M30 86 Q14 106 30 124 L38 118 Q30 106 40 96Z" fill="'+card+'"/>'
  +'<g transform="rotate(-8 40 120)"><rect x="24" y="98" width="38" height="48" rx="4" fill="#9a6a3a"/><rect x="28" y="104" width="30" height="38" rx="2" fill="#fff"/><rect x="36" y="95" width="14" height="8" rx="2" fill="#aab4bd"/><path d="M32 112 h22 M32 120 h22 M32 128 h14" stroke="#9fb3c9" stroke-width="2"/><path d="M33 135 l4 3 l8 -6" fill="none" stroke="#59c98a" stroke-width="2.4" stroke-linecap="round"/></g>'+hand(60,128,skin)
  /* hijab, face */
  +'<path d="M26 56 Q22 14 60 16 Q98 14 94 56 Q98 82 92 100 Q78 106 60 106 Q42 106 28 100 Q22 82 26 56Z" fill="'+hij+'"/>'
  +'<path d="M30 60 Q34 100 60 104 Q86 100 90 60" fill="none" stroke="#2c5686" stroke-width="2.4" opacity=".7"/>'
  +'<ellipse cx="60" cy="54" rx="24" ry="27" fill="'+skin+'"/>'
  +'<path d="M36 46 Q38 26 60 26 Q82 26 84 46 Q78 34 60 34 Q42 34 36 46Z" fill="'+hij+'"/>'
  +'<path d="M36 46 Q38 26 60 26" fill="none" stroke="#5a8cc4" stroke-width="2.4" stroke-linecap="round"/>'
  +ART.face(f||'happy',60,57,.95,skin)
  +'</g>';
}

ART.cast={
  bilal:{name:'Bilal Bhai',draw:bilal},
  shirin:{name:'Auntie Shirin',draw:shirin},
  leila:{name:'Leila',draw:leila,scale:.67},
  tariq:{name:'Uncle Tariq',draw:tariq},
  meher:{name:'Dr Meher',draw:meher},
  yusuf:{name:'Yusuf',draw:yusuf,scale:.62},
  amna:{name:'Ms Amna',draw:amna}
};
})();
