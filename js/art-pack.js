/* Physics Lab: its own art, on top of the shared js/art.js (which draws Khala Zara, Sami, Noor, Biscuit, Mr Gurgle and every prop).
   Loaded after art.js. Three parts, all moved here unchanged from Physics Lab's old js/art.js and js/art-cast.js:
     1. an outfit for Zara, Sami and Noor in each world (a colour swap and one accessory)
     2. the places: the rooftop (dressed differently in each world) and ten more, as ART.scenes.<key>
     3. the seven guests, one per world, as ART.cast.<key>  (their names and sizes are in js/pack.js)
   Do not edit js/art.js for Physics: it is a shared engine file. */

/* ===== 1 and 2: outfits and places ===== */
(function(){
'use strict';
var ART=window.ART;
var zaraBase=ART.zara,samiBase=ART.sami,noorBase=ART.noor;   /* the built-in drawings, in their everyday clothes */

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
ART.cast.zara.fn=ART.zara;ART.cast.sami.fn=ART.sami;ART.cast.noor.fn=ART.noor;
/* the picture frames Physics Lab has always used: Mr Gurgle's buddy picture, and Biscuit beside a "teach" question */
ART.cast.gurgle.headBox='0 18 100 82';ART.cast.biscuit.miniBox='0 0 100 100';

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
/* each place is a scene the engine can pick (PACK.scene is 'roof'; a chapter or a story line names another).
   ART.vistaInner above stays the one the canvas toys call: with no scene given it draws the place the chapter is in. */
var vistaInner=ART.vistaInner;
Object.keys(PLACE_LABEL).forEach(function(k){
  ART.scenes[k]=function(o){var q={},x;for(x in (o||{}))q[x]=o[x];q.scene=k;return vistaInner(q);};
  ART.scenes[k].label=PLACE_LABEL[k];   /* what a screen reader says for this place */
});
})();

/* ===== 3: the guest cast. Each draw(f,hold) returns SVG inner markup in the same 120 x 200 box as Sami (feet at y = 196) ===== */
(function(){
'use strict';
var ART=window.ART;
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
  +'<path d="M33 50 Q34 92 60 96 Q86 92 87 50 Q85 70 81 76 Q60 92 39 76 Q35 70 33 50Z" fill="'+beard+'"/><path d="M49 90 Q60 95 71 90" fill="none" stroke="#d9d4d8" stroke-width="3" stroke-linecap="round"/>'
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

ART.cast.bilal={fn:bilal};ART.cast.shirin={fn:shirin};ART.cast.leila={fn:leila};ART.cast.tariq={fn:tariq};
ART.cast.meher={fn:meher};ART.cast.yusuf={fn:yusuf};ART.cast.amna={fn:amna};
})();
