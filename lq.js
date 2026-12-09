/* Cristal líquido (LQ) — apariencia común: estilo, modo, paleta, intensidad, vidrio y tarjetas movibles. Config en window.LQ_CFG. */
(function(){
var C=window.LQ_CFG||{},root=document.documentElement,KEY=C.key||'lq',red=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var PAL={fuego:{n:'Fuego',a:['#ff5a36','#ff9a4d'],c:[255,100,45],d:[70,120,200]},azul:{n:'Océano',a:['#2f8cff','#22d3ee'],c:[45,140,255],d:[150,80,220]},verde:{n:'Bosque',a:['#22c55e','#2dd4bf'],c:[40,190,110],d:[40,120,190]},
 violeta:{n:'Violeta',a:['#8b5cf6','#d946ef'],c:[140,90,245],d:[230,70,160]},rosa:{n:'Rosa',a:['#ec4899','#fb923c'],c:[236,72,153],d:[130,90,240]},grafito:{n:'Grafito',a:['#94a3b8','#cbd5e1'],c:[140,155,180],d:[90,110,150]}};
if(C.palAqua)PAL.aqua={n:C.palAqua,a:null,c:[47,217,191],d:[40,150,190]};
var D={style:'cristal',mode:'',pal:C.defPal||'fuego',glow:70,blur:55,alpha:50,fx:1};
var S=Object.assign({},D);try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(!PAL[S.pal])S.pal=D.pal;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function curMode(){var m=C.getMode?C.getMode():null;if(m)return m;if(S.mode)return S.mode;return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}
function rgba(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'}
function apply(){
 var m=curMode(),p=PAL[S.pal],st=root.style,g=S.glow/100;
 if(S.style==='cristal'){root.setAttribute('data-lq','cristal');root.setAttribute('data-lqm',m);root.setAttribute('data-lqfx',S.fx&&!red?'1':'0')}
 else{root.removeAttribute('data-lq');root.removeAttribute('data-lqm');root.removeAttribute('data-lqfx')}
 st.setProperty('--lq-glow',String(.25+g*.95));
 st.setProperty('--lq-blur',(6+S.blur*.4)+'px');
 st.setProperty('--lq-alpha',String(m==='light'?.35+S.alpha/100*.5:.18+S.alpha/100*.55));
 st.setProperty('--lq-surf',m==='light'?'#ffffff':'#16233a');
 st.setProperty('--lq-ink',m==='light'?'#14213a':'#eef3ff');
 if(p.a){st.setProperty('--lq-a1',p.a[0]);st.setProperty('--lq-a2',p.a[1])}else{st.removeProperty('--lq-a1');st.removeProperty('--lq-a2')}
 st.setProperty('--lq-g1',rgba(p.c,.5));st.setProperty('--lq-g2',rgba(p.c,.28));st.setProperty('--lq-g3',rgba(p.d,.34));
 if(C.onApply)try{C.onApply({pal:p,palKey:S.pal,mode:m,style:S.style,glow:g})}catch(e){}
 var mt=document.querySelector('meta[name="theme-color"]');if(mt&&S.style==='cristal')mt.setAttribute('content',m==='light'?'#dfe8f5':'#0a1220');
}
/* ---------- panel ---------- */
function btn(label,on,act,extra){return '<button data-a="'+act+'" aria-pressed="'+(on?'true':'false')+'">'+label+'</button>'}
function panel(){
 var m=curMode(),h='<div class="lq-ov" id="lqov"><div class="lq-pn" role="dialog" aria-label="Apariencia"><h2>🎨 Apariencia</h2><p class="lq-sub">Se guarda en este dispositivo.</p>'+
 '<h3>Estilo</h3><div class="lq-seg">'+btn('Cristal líquido',S.style==='cristal','st:cristal')+btn('Clásico',S.style!=='cristal','st:clasico')+'</div>'+
 '<h3>Modo</h3><div class="lq-seg">'+btn('🌙 Oscuro',m==='dark','md:dark')+btn('☀️ Claro',m==='light','md:light')+'</div>'+
 '<h3>Paleta de colores</h3><div class="lq-pal">'+Object.keys(PAL).map(function(k){var p=PAL[k],bg=p.a?'linear-gradient(135deg,'+p.a[0]+','+p.a[1]+')':'linear-gradient(135deg,#2FD9BF,#2896be)';return '<button data-a="pl:'+k+'" aria-pressed="'+(S.pal===k)+'"><i style="background:'+bg+'"></i>'+p.n+'</button>'}).join('')+'</div>'+
 '<h3>Intensidad</h3><div class="lq-row"><span>Luz de fondo</span><b id="lqv-glow">'+S.glow+'%</b></div><input type="range" min="0" max="100" value="'+S.glow+'" data-r="glow">'+
 '<div class="lq-row"><span>Desenfoque del vidrio</span><b id="lqv-blur">'+S.blur+'%</b></div><input type="range" min="0" max="100" value="'+S.blur+'" data-r="blur">'+
 '<div class="lq-row"><span>Transparencia</span><b id="lqv-alpha">'+S.alpha+'%</b></div><input type="range" min="0" max="100" value="'+S.alpha+'" data-r="alpha">'+
 (C.extraHtml?C.extraHtml():'')+'<div class="lq-seg" style="margin-top:6px">'+btn('✨ Fondo animado',!!S.fx,'fx')+'</div>'+
 '<h3>Tarjetas</h3><div class="lq-seg">'+btn('↕ Mover tarjetas',false,'edit')+btn('Ordenar como estaba',false,'rord')+'</div>'+
 '<div class="lq-acts"><button data-a="rst">Restablecer todo</button><button class="ok" data-a="close">Listo</button></div></div></div>';
 var o=document.getElementById('lqov');if(o)o.remove();var w=document.createElement('div');w.innerHTML=h;document.body.appendChild(w.firstChild);
}
function closeP(){var o=document.getElementById('lqov');if(o)o.remove()}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('#lqov [data-a]');
 if(e.target.id==='lqov'){closeP();return}
 if(!b)return;var a=b.getAttribute('data-a'),v=a.split(':');
 if(a==='close'){closeP();return}
 if(v[0]==='st'){S.style=v[1]}
 else if(v[0]==='md'){S.mode=v[1];if(C.setMode)C.setMode(v[1])}
 else if(v[0]==='pl'){S.pal=v[1]}
 else if(a==='fx'){S.fx=S.fx?0:1}
 else if(a==='edit'){closeP();editOn();return}
 else if(a==='rord'){try{localStorage.removeItem(KEY+'-ord')}catch(x){};ORD={};closeP();location.reload();return}
 else if(a==='rst'){S=Object.assign({},D);S.pal=C.defPal||'fuego';if(C.setMode)C.setMode(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}
 save();apply();panel()});
document.addEventListener('input',function(e){var r=e.target.getAttribute&&e.target.getAttribute('data-r');if(!r||!e.target.closest('#lqov'))return;if(r==='x'){if(C.extraSet)C.extraSet(+e.target.value);var lx=document.getElementById('lqv-x');if(lx&&C.extraLabel)lx.textContent=C.extraLabel(+e.target.value);return}S[r]=+e.target.value;var l=document.getElementById('lqv-'+r);if(l)l.textContent=S[r]+'%';save();apply()});
/* ---------- tarjetas movibles ---------- */
var CARDS=C.cards||'.card,.site,.task,.lane,.tile,.kpi,.hero',ORD={},editing=false,busy=false;
try{ORD=JSON.parse(localStorage.getItem(KEY+'-ord')||'{}')}catch(e){}
function ckey(el){return el.getAttribute('data-lqk')||(el.textContent||'').replace(/\s+/g,' ').trim().slice(0,22)}
function sig(p){var s=[],n=p,i=0;while(n&&n!==document.body&&i<4){s.push((n.id?'#'+n.id:'')+(n.className&&typeof n.className==='string'?'.'+n.className.split(/\s+/).filter(function(c){return c&&c.indexOf('lq-')!==0}).slice(0,2).join('.'):'')+n.tagName);n=n.parentElement;i++}return (C.view?C.view():'')+'|'+s.join('>')}
function groups(){var all=[].slice.call(document.querySelectorAll(CARDS)).filter(function(c){return !c.parentElement.closest(CARDS)&&!c.closest('#lqov,.lq-editbar')&&c.offsetParent!==null});var m=new Map();all.forEach(function(c){var p=c.parentElement;if(!m.has(p))m.set(p,[]);m.get(p).push(c)});var out=[];m.forEach(function(v,p){if(v.length>1)out.push({p:p,items:v})});return out}
function restore(){if(busy)return;busy=true;try{groups().forEach(function(g){var o=ORD[sig(g.p)];if(!o)return;var by={};g.items.forEach(function(c){by[ckey(c)]=c});var cur=g.items.map(ckey);if(o.join('|')===cur.join('|'))return;var anchor=g.items[g.items.length-1].nextSibling,seq=[];o.forEach(function(k){if(by[k]){seq.push(by[k]);delete by[k]}});g.items.forEach(function(c){if(by[ckey(c)]===c)seq.push(c)});seq.forEach(function(c){g.p.insertBefore(c,anchor)})})}finally{setTimeout(function(){busy=false},0)}}
var mo=new MutationObserver(function(){if(busy||editing)return;clearTimeout(mo._t);mo._t=setTimeout(restore,60)});
function saveOrd(g){ORD[sig(g.p)]=g.items.map(ckey);try{localStorage.setItem(KEY+'-ord',JSON.stringify(ORD))}catch(e){}}
function editOn(){
 if(editing)return;var gs=groups();if(!gs.length){toast('No hay tarjetas para mover en esta pantalla');return}
 editing=true;gs.forEach(function(g){g.items.forEach(function(c){c.classList.add('lq-edit')})});
 var bar=document.createElement('div');bar.className='lq-editbar';bar.innerHTML='<span>Arrastrá las tarjetas</span><button class="ok" id="lqdone">Listo</button>';document.body.appendChild(bar);
 var drag=null;
 function down(e){var c=e.target.closest&&e.target.closest('.lq-edit');if(!c||e.button>0)return;var g=null;gs.forEach(function(x){if(x.items.indexOf(c)>=0)g=x});if(!g)return;e.preventDefault();var r=c.getBoundingClientRect();drag={c:c,g:g,ox:e.clientX-r.left,oy:e.clientY-r.top,id:e.pointerId};c.classList.add('lq-drag');try{c.setPointerCapture(e.pointerId)}catch(x){}}
 function pos(e){var c=drag.c;c.style.transform='none';var n=c.getBoundingClientRect();c.style.transform='translate('+(e.clientX-drag.ox-n.left)+'px,'+(e.clientY-drag.oy-n.top)+'px)'}
 function move(e){if(!drag)return;e.preventDefault();pos(e);var c=drag.c,its=drag.g.items,px=e.clientX,py=e.clientY;
  for(var i=0;i<its.length;i++){var o=its[i];if(o===c)continue;var r=o.getBoundingClientRect();if(px>r.left&&px<r.right&&py>r.top&&py<r.bottom){var before=its.map(function(x){return x.getBoundingClientRect()});var ci=its.indexOf(c);its.splice(ci,1);var oi=its.indexOf(o);its.splice(ci<=oi?oi+1:oi,0,c);var ref=ci<=oi?o.nextSibling:o;drag.g.p.insertBefore(c,ref);
    its.forEach(function(x,k){if(x===c)return;var a=x.getBoundingClientRect(),old=before[k];});
    flip(drag.g,before,c);break}}
  if(py<60)scrollBy(0,-14);else if(py>innerHeight-60)scrollBy(0,14);pos(e)}
 function flip(g,beforeMap,skip){/* animación suave del resto */ }
 function up(e){if(!drag)return;var c=drag.c;c.classList.remove('lq-drag');c.style.transform='';var g=drag.g;drag=null;g.items=[].slice.call(g.p.children).filter(function(x){return g.items.indexOf(x)>=0});saveOrd(g)}
 document.addEventListener('pointerdown',down,true);document.addEventListener('pointermove',move,{passive:false,capture:true});document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
 function off(){editing=false;document.removeEventListener('pointerdown',down,true);document.removeEventListener('pointermove',move,true);document.removeEventListener('pointerup',up,true);document.removeEventListener('pointercancel',up,true);document.querySelectorAll('.lq-edit').forEach(function(c){c.classList.remove('lq-edit');c.style.transform=''});bar.remove()}
 document.getElementById('lqdone').onclick=off;
}
function toast(t){var d=document.createElement('div');d.className='lq-editbar';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2200)}
/* ---------- botón ---------- */
function mount(){
 if(C.noButton||document.getElementById('lq-btn'))return;
 var b=document.createElement('button');b.id='lq-btn';b.className='lq-ab';b.title='Apariencia';b.setAttribute('aria-label','Apariencia');b.textContent='🎨';b.onclick=function(){panel()};
 var host=C.host?document.querySelector(C.host):null;
 if(host){var ref=C.before?host.querySelector(C.before):null;host.insertBefore(b,ref||null)}
 else{b.style.cssText='position:fixed;right:12px;bottom:12px;z-index:9000;backdrop-filter:blur(10px)';document.body.appendChild(b)}
}
window.LQ={open:panel,apply:apply,state:function(){return S},restore:restore};
apply();
function init(){mount();apply();mo.observe(document.body,{childList:true,subtree:true});restore()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
if(C.watchMode){new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:[C.watchMode]})}
matchMedia('(prefers-color-scheme: light)').addEventListener&&matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(){if(!S.mode&&!C.getMode)apply()});
})();
