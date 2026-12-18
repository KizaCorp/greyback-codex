{
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const sinOf=id=>SINS.find(s=>s.id===id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a);

/* Blason : sept étoiles */
document.getElementById('stars7').innerHTML=Array.from({length:7},(_,i)=>{const a=Math.PI*(.15+.7*i/6),x=100-Math.cos(a)*58,y=150+Math.sin(a)*14+ (i===0||i===6?-30:i===1||i===5?-6:6);
 return `<path d="M0-6l1.6 4.2 4.4.2-3.5 2.8 1.2 4.3L0 3 -3.7 5.5l1.2-4.3-3.5-2.8 4.4-.2z" transform="translate(${x.toFixed(1)} ${(y).toFixed(1)})"/>`}).join('');

/* Ciel enchanté */
const sky=document.getElementById('sky'),sx=sky.getContext('2d');let stars=[],shoot=null;
const sizeSky=()=>{const r=sky.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);sky.width=r.width*d;sky.height=r.height*d;sx.setTransform(d,0,0,d,0,0);
 stars=Array.from({length:Math.round(r.width*r.height/2600)},()=>({x:Math.random()*r.width,y:Math.random()*r.height*.85,r:Math.random()**3*1.8+.3,p:Math.random()*7,s:rnd(.6,2)}))};
sizeSky();addEventListener('resize',sizeSky);
let skyOn=true;new IntersectionObserver(([e])=>skyOn=e.isIntersecting).observe(sky);
function drawSky(t){const w=sky.clientWidth,h=sky.clientHeight;sx.clearRect(0,0,w,h);
 for(const[cx,cy,r,c]of[[.25,.25,.35,'90,70,160'],[.75,.15,.3,'60,90,170'],[.6,.45,.25,'130,60,120']]){const g=sx.createRadialGradient(cx*w,cy*h,0,cx*w,cy*h,r*w);g.addColorStop(0,`rgba(${c},.13)`);g.addColorStop(1,`rgba(${c},0)`);sx.fillStyle=g;sx.fillRect(0,0,w,h)}
 for(const s of stars){const a=.45+.55*Math.sin(t*.001*s.s+s.p);sx.globalAlpha=a;sx.fillStyle='#fff8e6';sx.beginPath();sx.arc(s.x,s.y,s.r,0,7);sx.fill();
  if(s.r>1.5){sx.globalAlpha=a*.35;sx.fillRect(s.x-s.r*3,s.y-.3,s.r*6,.6);sx.fillRect(s.x-.3,s.y-s.r*3,.6,s.r*6)}}
 sx.globalAlpha=1;
 if(!shoot&&Math.random()<.004)shoot={x:rnd(w*.2,w),y:rnd(0,h*.4),l:0};
 if(shoot){shoot.l+=.02;const L=shoot.l,x=shoot.x-L*420,y=shoot.y+L*170,g=sx.createLinearGradient(x,y,x+120,y-48);g.addColorStop(0,'rgba(255,245,220,.9)');g.addColorStop(1,'rgba(255,245,220,0)');sx.strokeStyle=g;sx.lineWidth=1.4;sx.beginPath();sx.moveTo(x,y);sx.lineTo(x+120,y-48);sx.stroke();if(L>1)shoot=null}}
(function loop(t){if(skyOn)drawSky(t);if(!reduce)requestAnimationFrame(loop)})(0);

/* Bougies flottantes */
const cBox=document.getElementById('candles');
cBox.innerHTML=Array.from({length:innerWidth<700?10:18},(_,i)=>{const depth=Math.random(),w=(8+depth*16).toFixed(1);
 return `<span class="candle" style="left:${rnd(2,96).toFixed(1)}%;top:${rnd(6,70).toFixed(1)}%;--w:${w}px;--z:${(depth*200-100).toFixed(0)}px;--b:${depth<.3?1.5:0}px;--d:${rnd(3,6).toFixed(1)}s;animation-delay:-${rnd(0,6).toFixed(1)}s;opacity:${(.55+depth*.45).toFixed(2)}"><i></i></span>`}).join('');
if(!reduce)addEventListener('pointermove',e=>{cBox.style.transform=`rotateY(${(e.clientX/innerWidth-.5)*8}deg) rotateX(${(e.clientY/innerHeight-.5)*-6}deg)`});

/* Navigation */
const nav=document.getElementById('nav');addEventListener('scroll',()=>nav.classList.toggle('show',scrollY>innerHeight*.7),{passive:true});

/* Encre qui s'écrit */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.ink').forEach(el=>reduce?el.classList.add('in'):io.observe(el));

/* Branches */
document.getElementById('branches').innerHTML=BRANCHES.map(([t,d,g])=>`<div class="ink"><svg viewBox="-24 -24 48 48"><circle r="22" fill="none" stroke="#6b401a" stroke-width=".8" stroke-dasharray="2 3"/><path d="${g}" fill="none" stroke="#6b1426" stroke-width="1.6"/></svg><h3>${t}</h3><p>${d}</p></div>`).join('');
document.querySelectorAll('#branches .ink').forEach(el=>reduce?el.classList.add('in'):io.observe(el));
document.getElementById('sinrow').innerHTML=SINS.map(s=>`<span>${s.nom.replace(/^(La |L')/,'')}</span>`).join('<span aria-hidden="true">·</span>');

/* Iris */
function irisBase(hex){const S=360,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),cx=S/2,R=S/2;
 const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,col=(k,a=1)=>`rgba(${Math.min(255,r*k)|0},${Math.min(255,g*k)|0},${Math.min(255,b*k)|0},${a})`;
 x.fillStyle='#000';x.fillRect(0,0,S,S);let gr=x.createRadialGradient(cx,cx,R*.15,cx,cx,R);
 gr.addColorStop(0,col(1.6));gr.addColorStop(.35,col(1.1));gr.addColorStop(.75,col(.55));gr.addColorStop(.93,col(.18));gr.addColorStop(1,'#000');x.fillStyle=gr;x.beginPath();x.arc(cx,cx,R,0,7);x.fill();
 for(let i=0;i<1200;i++){const a=Math.random()*7,r1=R*rnd(.17,.3),r2=R*rnd(.55,.95);x.strokeStyle=Math.random()<.5?`rgba(0,0,0,${rnd(.05,.25)})`:col(rnd(1.1,1.9),rnd(.08,.3));x.lineWidth=rnd(.4,1.6);
  x.beginPath();x.moveTo(cx+Math.cos(a)*r1,cx+Math.sin(a)*r1);x.lineTo(cx+Math.cos(a+rnd(-.06,.06))*r2,cx+Math.sin(a+rnd(-.06,.06))*r2);x.stroke()}
 for(let i=0;i<34;i++){const a=Math.random()*7,rr=R*rnd(.35,.7);x.fillStyle=`rgba(0,0,0,${rnd(.15,.4)})`;x.beginPath();x.ellipse(cx+Math.cos(a)*rr,cx+Math.sin(a)*rr,rnd(3,8),rnd(1.5,3.5),a,0,7);x.fill()}
 x.strokeStyle=col(1.6,.35);x.lineWidth=3;x.beginPath();x.arc(cx,cx,R*.36,0,7);x.stroke();return c}
function drawIris(cv,base,t,glow){const x=cv.getContext('2d'),S=cv.width,cx=S/2;x.clearRect(0,0,S,S);x.drawImage(base,0,0);
 const pr=S*(.15+Math.sin(t*.6)*.018);let g=x.createRadialGradient(cx,cx,pr*.6,cx,cx,pr*1.15);g.addColorStop(0,'#000');g.addColorStop(.85,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cx,pr*1.15,0,7);x.fill();
 if(glow){const k=.75+Math.sin(t*1.8)*.12;g=x.createRadialGradient(cx,cx,pr,cx,cx,cx*.95);g.addColorStop(0,`rgba(255,215,90,${.55*k})`);g.addColorStop(.6,`rgba(255,180,40,${.25*k})`);g.addColorStop(1,'rgba(255,160,0,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(0,0,S,S);x.globalCompositeOperation='source-over';g=x.createRadialGradient(cx,cx,pr*.6,cx,cx,pr*1.1);g.addColorStop(0,'#000');g.addColorStop(.85,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cx,pr*1.1,0,7);x.fill()}
 g=x.createRadialGradient(cx*.7,cx*.62,0,cx*.7,cx*.62,cx*.17);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.4,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,S,S);
 g=x.createLinearGradient(0,0,0,S);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(.3,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,S,S)}
const COLORS=[['Rouge sang','#a3241f'],['Bleu glacier','#3b78b8'],['Vert','#3d8a52'],['Améthyste','#7046a8'],['Gris acier','#8b929c']];
const i1=document.getElementById('i1'),i2=document.getElementById('i2'),goldM=irisBase('#e0a81c'),goldF=irisBase('#b8923e');let male=true,other=irisBase(COLORS[0][1]);
const pal=document.getElementById('pal');
pal.innerHTML=COLORS.map(([n,c],i)=>`<button aria-pressed="${i===0}" data-c="${c}"><span class="dot" style="background:${c}"></span>${n}</button>`).join('');
const irisFrame=t=>{drawIris(i1,other,t);drawIris(i2,male?goldM:goldF,t+1.3,male)};
const sexG=document.getElementById('sex'),fgold=document.getElementById('fgold'),cap=document.getElementById('cap');
const setSex=m=>{male=m;sexG.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.s==='H')===m));fgold.classList.toggle('lum',m);cap.textContent=m?'Héritier : œil gauche jaune luminescent.':'Héritière : yeux vairons, un œil jaune sans lueur.';if(reduce)irisFrame(0)};
sexG.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setSex(b.dataset.s==='H')});setSex(true);
const setC=c=>{other=irisBase(c);pal.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));if(reduce)irisFrame(0)};
let ci=0,auto=reduce?0:setInterval(()=>{ci=(ci+1)%COLORS.length;setC(COLORS[ci][1])},3500);
pal.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;clearInterval(auto);setC(b.dataset.c)});
irisFrame(0);let irisOn=false;new IntersectionObserver(([e])=>irisOn=e.isIntersecting).observe(i1);
if(!reduce)(function l(t){if(irisOn)irisFrame(t/1000);requestAnimationFrame(l)})(0);

/* Sceau d'obsidienne */
const seal=document.getElementById('seal'),C=200,R=170;
let svg=`<defs><radialGradient id="ob" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#3a3440"/><stop offset=".35" stop-color="#15121a"/><stop offset="1" stop-color="#050407"/></radialGradient>
<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc8c"/><stop offset=".5" stop-color="#8a5c16"/><stop offset="1" stop-color="#e2b75c"/></linearGradient>
<filter id="gl"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="ds"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".45"/></filter></defs>`;
const crack=i=>{const a=-Math.PI/2+i*2*Math.PI/7,pts=[];for(let k=1;k<=6;k++){const r=R*k/6,j=k===6?0:((i*13+k*7)%5-2)*3.2;pts.push([C+Math.cos(a)*r-Math.sin(a)*j,C+Math.sin(a)*r+Math.cos(a)*j])}return{a,pts}};
const cr=SINS.map((_,i)=>crack(i));
SINS.forEach((s,i)=>{const A=cr[i],B=cr[(i+1)%7],a1=A.a,a2=a1+2*Math.PI/7,am=(a1+a2)/2;
 let d=`M${C} ${C}`+A.pts.map(p=>`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
 d+=` A${R} ${R} 0 0 1 ${(C+Math.cos(a2)*R).toFixed(1)} ${(C+Math.sin(a2)*R).toFixed(1)}`;
 d+=[...B.pts].reverse().map(p=>`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')+'Z';
 const rx=C+Math.cos(am)*R*.62,ry=C+Math.sin(am)*R*.62,dx=Math.cos(am)*46,dy=Math.sin(am)*46;
 svg+=`<g class="sh" style="--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;--r:${(i%2?1:-1)*(8+i*3)}deg" filter="url(#ds)"><path d="${d}" fill="url(#ob)" stroke="#000" stroke-width="1"/><path d="${d}" fill="url(#sheen)"/>
 <g class="rune" transform="translate(${rx.toFixed(1)} ${ry.toFixed(1)}) scale(.62)" filter="url(#gl)"><path d="${s.g}" fill="none" stroke="${s.c}" stroke-width="3.2"/><path d="${s.g}" fill="none" stroke="#ffe9c0" stroke-width="1"/></g></g>`});
svg+=`<circle cx="${C}" cy="${C}" r="${R+6}" fill="none" stroke="url(#gr)" stroke-width="8"/><circle cx="${C}" cy="${C}" r="${R+14}" fill="none" stroke="#8a5c16" stroke-width="1" stroke-dasharray="2 5"/>
<circle cx="${C}" cy="${C}" r="24" fill="#2a1406" stroke="url(#gr)" stroke-width="4"/><circle cx="${C}" cy="${C}" r="16" fill="#e3a62a" filter="url(#gl)"/><ellipse cx="${C}" cy="${C}" rx="3" ry="12" fill="#120800"/>`;
seal.innerHTML=svg;
const spell=document.getElementById('spell');
spell.addEventListener('click',()=>{const on=seal.classList.toggle('broken');spell.setAttribute('aria-pressed',on);spell.textContent=on?'Réunir les fragments':'Accomplir le rituel'});

/* Portraits peints */
const portrait=(c,eye,id,fem=false,fig=true)=>`<svg viewBox="0 0 150 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><radialGradient id="bg${id}" cx="40%" cy="30%" r="85%"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset=".55" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="#0c0806"/></radialGradient>
 <filter id="pt${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="${id.length*5+id.charCodeAt(id.length-1)}"/><feColorMatrix values="0 0 0 0 .1 0 0 0 0 .06 0 0 0 0 .03 0 0 0 .9 -.2"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <filter id="sf${id}"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="gw${id}" x="-3" y="-3" width="7" height="7"><feGaussianBlur stdDeviation="2.2"/></filter>
 <linearGradient id="rl${id}" x1="0" x2="1"><stop offset="0" stop-color="#f6d79a" stop-opacity=".5"/><stop offset=".3" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
 <rect width="150" height="200" fill="url(#bg${id})"/><rect width="150" height="200" fill="#fff" filter="url(#pt${id})" opacity=".55"/>
 ${fig?`<g class="fig" filter="url(#sf${id})">
  <path d="M75 46C53 46 42 64 43 88C44 104 52 118 60 125L56 136C34 142 16 156 8 200H142C134 156 116 142 94 136L90 125C98 118 106 104 107 88C108 64 97 46 75 46Z" fill="#120b08"/>
  <path d="M75 46C53 46 42 64 43 88C44 104 52 118 60 125L56 136C34 142 16 156 8 200" fill="none" stroke="url(#rl${id})" stroke-width="3"/>
  <path d="M75 30C46 30 30 54 32 88C34 118 22 148 18 176L34 150C40 116 48 78 75 74C102 78 110 116 116 150L132 176C128 148 116 118 118 88C120 54 104 30 75 30Z" fill="#0b0705"/>
 </g>
 <g class="eye">${fem?`<circle cx="86" cy="92" r="3.2" fill="#b8923e"/><circle cx="86" cy="92" r="1" fill="#fff4d0" opacity=".8"/>`:`<circle cx="86" cy="92" r="6" fill="#ffc23a" filter="url(#gw${id})"/><circle cx="86" cy="92" r="2" fill="#fff4c8"/>`}
 ${eye?`<circle cx="64" cy="92" r="3.2" fill="${eye}"/><circle cx="64" cy="92" r="1" fill="#fff" opacity=".8"/>`:`<circle cx="64" cy="92" r="3" fill="#5c5258" opacity=".7"/>`}</g>`:''}
</svg>`;
const sigil=(s,col='#f1c9a0')=>`<svg viewBox="-36 -36 72 72"><path d="${s.g}" fill="none" stroke="${col}" stroke-width="3"/></svg>`;

const anc=document.getElementById('anc');
anc.innerHTML=`<button class="heir" data-i="-1" aria-label="Ouvrir la fiche de ${ANCESTOR.nom}"><div class="frame2">${`<div class="paint">${portrait('#5a4a3a',null,'anc')}</div>`}</div><div class="plate">${ANCESTOR.nom}<small>${ANCESTOR.titre}</small></div></button>`;
anc.querySelector('.heir').style.setProperty('--x','0');
const gen=document.getElementById('gen');
gen.insertAdjacentHTML('beforeend',HEIRS.map((h,i)=>{const s=sinOf(h.peche),c=s?s.c:'#5a5058';
 const art=h.img?`<img src="${esc(h.img)}" alt="Portrait de ${esc(h.nom)}">`:portrait(c,h.oeil?esc(h.oeil):null,'h'+i,h.sexe==='F');
 return `<button class="heir" data-i="${i}" aria-label="Ouvrir la fiche de ${esc(h.nom)}"><div class="frame2"><div class="paint">${art}</div></div>
  <div class="plate">${esc(h.nom)}<small>${s?esc(s.nom):'Péché non révélé'}</small></div><div class="who">${h.race?esc(h.race)+' · ':''}joué par ${esc(h.joueur)}</div></button>`}).join(''));

/* Fiche (parchemin + cachet de cire) */
const dlg=document.getElementById('dlg'),fiche=document.getElementById('fiche');
document.querySelectorAll('.heir').forEach(b=>b.addEventListener('click',()=>{
 const i=+b.dataset.i,h=i<0?null:HEIRS[i],s=h&&sinOf(h.peche),c=s?s.c:'#6b1426';
 const nom=h?h.nom:ANCESTOR.nom,bio=h?h.bio:ANCESTOR.bio;
 const body=bio.length?bio.map(p=>`<p>${esc(p)}</p>`).join(''):`<p>${s?esc(s.desc):''}</p><p style="font-style:italic;color:var(--ink2)">La suite de cette fiche reste à écrire.</p>`;
 fiche.style.setProperty('--c',c);
 fiche.innerHTML=`<button class="close" aria-label="Fermer">×</button>
  <div class="top"><div class="frame2"><div class="paint">${h&&h.img?`<img src="${esc(h.img)}" alt="">`:portrait(c,h&&h.oeil?esc(h.oeil):null,'f'+i,!!h&&h.sexe==='F')}</div></div>
  <div><h3>${esc(nom)}</h3><div class="meta">${h?(s?esc(s.nom):'Péché non révélé'):esc(ANCESTOR.titre)}</div>${h?`<div class="tags">${h.sexe==='F'?'Héritière · yeux vairons':'Héritier · œil gauche luminescent'}<br>${h.race?esc(h.race)+' · ':''}joué par ${esc(h.joueur)}</div>`:''}</div></div>
  <div class="bio">${body}</div>${s?`<div class="wax">${sigil(s)}</div>`:''}`;
 fiche.querySelector('.close').onclick=()=>dlg.close();
 dlg.showModal();
}));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

/* Lettre scellée */
const env=document.getElementById('env'),rev=document.getElementById('revealed');
env.addEventListener('click',()=>{if(env.classList.contains('open'))return;env.classList.add('open');env.setAttribute('aria-expanded','true');document.getElementById('envhint').textContent='';setTimeout(()=>rev.classList.add('on'),reduce?0:1700)});
}
