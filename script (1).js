const FL = [
  {id:'cola',name:'Cola',mark:'Pop. Sip. Repeat',mark2:'Pop it',a:'#6b2a8f',b:'#3B0A45',sw:'#E60000',acc:'#E60000',ink:'#fff',bg:['#7a1d8c','#3B0A45','#14031a'],slice:'#E60000',slice2:'#ff9a9a',
   desc:'Deep purple, loud red and a fizz you can hear across the street. FIZZO Cola is the cold drink for people who like their summer loud.',
   blurb:'The original. Dark, sharp, ice-cold. Pairs with biryani, rain and arguments about cricket.',sizes:['200 ml can','250 ml PET','500 ml PET','2 L']},
  {id:'orange',name:'Orange',mark:'Santra Fizz',mark2:'Zest hai',a:'#ff8a1f',b:'#d94f00',sw:'#7a1d8c',acc:'#FF6B00',ink:'#fff',bg:['#ff8a2b','#b8430a','#2a0f02'],slice:'#FF6B00',slice2:'#ffd08a',
   desc:'Loud citrus with a fizzy kick. Real orange flavour, no shy aftertaste.',
   blurb:'Bright, sweet, a little tangy. Built for hot afternoons and school-bag lunches.',sizes:['200 ml can','250 ml PET','500 ml PET','2 L']},
  {id:'lemon',name:'Lemon',mark:'Nimbu Fizz',mark2:'Taaza hai',a:'#ffd100',b:'#e0a800',sw:'#00B140',acc:'#FFD100',ink:'#121212',bg:['#1fa84a','#0b5a2a','#04150a'],slice:'#00B140',slice2:'#e8ff9a',
   desc:'Crisp lime green, bright yellow and a clean lemon bite that wakes you up.',
   blurb:'Sharp and clean. The one you reach for after a long walk in the sun.',sizes:['200 ml can','250 ml PET','500 ml PET','2 L']},
  {id:'power',name:'Power Up',mark:'Full Charge',mark2:'Full volume',a:'#2a2a2e',b:'#121212',sw:'#f5c518',acc:'#f5c518',ink:'#121212',bg:['#7a6212','#2a2410','#121212'],slice:'#f5c518',slice2:'#fff2a8',
   desc:'Electric gold on charcoal. Electrolytes and caffeine for match days and late shifts.',
   blurb:'Energy drink with electrolytes and caffeine. Check the can for exact amounts.',sizes:['250 ml can','350 ml can']}
];
const $=s=>document.querySelector(s);
const root=document.documentElement, hero=$('#hero');
let cur=0, busy=false;

function miniCan(f){return `<svg viewBox="0 0 100 210" aria-hidden="true"><defs><linearGradient id="g${f.id}" x1="0" x2="1"><stop offset="0" stop-color="${f.a}"/><stop offset=".55" stop-color="${f.b}"/><stop offset="1" stop-color="${f.a}"/></linearGradient></defs><rect x="10" y="12" width="80" height="190" rx="10" fill="url(#g${f.id})"/><path d="M10 150 Q40 110 90 80 L90 120 Q50 140 10 185Z" fill="${f.sw}"/><rect x="10" y="12" width="80" height="14" rx="6" fill="#d9d9de"/><text x="50" y="104" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="26" fill="${f.ink==='#fff'?'#fff':'#121212'}" transform="rotate(-18 50 104)">FIZZO</text></svg>`}

/* cards */
const cardsEl=$('#cards');
FL.forEach((f,i)=>{const b=document.createElement('button');b.className='card';b.type='button';b.setAttribute('aria-pressed',i===0);b.innerHTML=miniCan(f)+`<span>${f.name}</span><span>from ₹20</span>`;b.onclick=()=>pick(i);cardsEl.appendChild(b)});
$('#prev').onclick=()=>pick((cur+FL.length-1)%FL.length);
$('#next').onclick=()=>pick((cur+1)%FL.length);

/* lineup */
$('#lineupGrid').innerHTML=FL.map(f=>`<article class="pc" style="--c1:${f.bg[0]}"><div class="cn">${miniCan(f).replace(`id="g${f.id}"`,`id="L${f.id}"`).replace(`url(#g${f.id})`,`url(#L${f.id})`)}</div><h3>${f.name}</h3><p>${f.blurb}</p><div class="chips">${f.sizes.map(s=>`<b>${s}</b>`).join('')}</div></article>`).join('');

/* fruit and ice */
const fruitEl=$('#fruit'); const items=[];
const spec=[['slice',150,.22,.30],['slice',90,.56,.74],['slice',170,.62,.22],['slice',70,.12,.62],['ice',64,.30,.55],['ice',48,.74,.62],['ice',56,.44,.16],['drop',22,.40,.40],['drop',16,.60,.50],['drop',26,.20,.18],['drop',18,.80,.28],['slice',110,.84,.74],['ice',40,.08,.34]];
spec.forEach(([k,s,x,y],i)=>{const e=document.createElement('div');e.className='f '+k;e.style.cssText=`width:${s}px;height:${s}px;left:${x*100}%;top:${y*100}%;`;fruitEl.appendChild(e);items.push({e,s,bx:0,by:0,rx:0,ry:0,ang:Math.random()*360,i,k})});

/* bubbles */
const bubs=$('#bubbles');
setInterval(()=>{if(document.hidden)return;const b=document.createElement('div');b.className='bub';const s=10+Math.random()*22;b.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;opacity:${.2+Math.random()*.4};animation-duration:${4+Math.random()*6}s`;bubs.appendChild(b);setTimeout(()=>b.remove(),10500)},400);

/* theme application */
function apply(f){
  const s=hero.style;
  s.setProperty('--bg-inner',f.bg[0]);s.setProperty('--bg-mid',f.bg[1]);s.setProperty('--bg-outer',f.bg[2]);
  [['--accent',f.acc],['--accent-ink',f.ink],['--can-a',f.a],['--can-b',f.b],['--can-swoosh',f.sw],['--slice',f.slice],['--slice2',f.slice2]].forEach(([k,v])=>s.setProperty(k,v));
}
function swapText(f){
  $('#canname').textContent=f.name;$('#mark').textContent=f.mark;$('#mark2').textContent=f.mark2;$('#desc').textContent=f.desc;
  document.querySelectorAll('.card').forEach((c,i)=>c.setAttribute('aria-pressed',FL[i]===f));
}

/* flavour switch: bg morph, 720deg spin with blur, fruit implode then explode */
let spinDeg=0, blur=0;
function pick(i){
  if(busy||i===cur)return; busy=true; cur=i; const f=FL[i];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  apply({...f,a:getComputedStyle(hero).getPropertyValue('--can-a'),b:getComputedStyle(hero).getPropertyValue('--can-b'),sw:getComputedStyle(hero).getPropertyValue('--can-swoosh'),slice:getComputedStyle(hero).getPropertyValue('--slice'),slice2:getComputedStyle(hero).getPropertyValue('--slice2')});
  const t0=performance.now(), D=reduce?10:1900, swapAt=.32;
  let swapped=false;
  const rect=hero.getBoundingClientRect(), cx=rect.width/2, cy=rect.height/2;
  items.forEach(it=>{const r=it.e.offsetLeft+it.s/2, q=it.e.offsetTop+it.s/2;it.imp={x:cx-r,y:cy-q};it.nx=(Math.random()-.5)*160;it.ny=(Math.random()-.5)*160;it.phase='in'});
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  function step(now){
    const p=Math.min(1,(now-t0)/D);
    spinDeg=720*ease(p); blur=Math.sin(Math.PI*Math.min(1,p*1.2))*12;
    if(!swapped&&p>=swapAt){swapped=true;apply(f);swapText(f);items.forEach(it=>it.phase='out')}
    if(p<1)requestAnimationFrame(step);else{spinDeg=0;blur=0;busy=false;items.forEach(it=>{it.bx=it.nx;it.by=it.ny;it.phase=null})}
  }
  requestAnimationFrame(step);
}

/* pointer tracking + animation loop */
const m={x:0,y:0,px:-999,py:-999}, cm={x:0,y:0};
addEventListener('mousemove',e=>{m.x=e.clientX/innerWidth-.5;m.y=e.clientY/innerHeight-.5;m.px=e.clientX;m.py=e.clientY},{passive:true});
addEventListener('touchmove',e=>{const t=e.touches[0];m.x=t.clientX/innerWidth-.5;m.y=t.clientY/innerHeight-.5;m.px=t.clientX;m.py=t.clientY},{passive:true});
const spinEl=$('#spin'), tiltEl=$('#tilt');
function loop(){
  const time=performance.now()/1000;
  cm.x+=(m.x-cm.x)*.05; cm.y+=(m.y-cm.y)*.05;
  tiltEl.style.transform=`rotateY(${cm.x*40}deg) rotateX(${-cm.y*18}deg)`;
  spinEl.style.transform=`rotateY(${spinDeg}deg)`; spinEl.style.filter=blur>.3?`blur(${blur.toFixed(1)}px)`:'none';
  fruitEl.style.transform=`translate(${cm.x*-40}px,${cm.y*-40}px)`;
  const hr=hero.getBoundingClientRect();
  items.forEach(it=>{
    if(busy&&it.phase==='in'){it.e.style.transform=`translate(${it.imp.x}px,${it.imp.y}px) scale(.1) rotate(${it.ang+45}deg)`;it.e.style.opacity=0;return}
    if(busy&&it.phase==='out'){it.e.style.opacity=1}
    const bx=it.e.offsetLeft+it.s/2+hr.left, by=it.e.offsetTop+it.s/2+hr.top;
    const dx=m.px-bx, dy=m.py-by, d=Math.hypot(dx,dy)||1;
    let tx=0,ty=0,sp=1;
    if(d<320){const f=(320-d)/320;tx=-dx/d*f*70;ty=-dy/d*f*70;sp=1+f*5}
    it.rx+=(tx-it.rx)*.1; it.ry+=(ty-it.ry)*.1; it.ang+=.2*sp;
    const dur=[5,7,6,8,5.5,6.5,9][it.i%7], ph=(time+it.i*.7)*(Math.PI*2/dur);
    const fy=Math.sin(ph)*14, fa=Math.cos(ph)*6;
    const X=busy?it.nx:it.bx+it.rx, Y=busy?it.ny:it.by+it.ry;
    it.e.style.transform=`translate(${(busy?it.nx:it.bx+it.rx)}px,${(busy?it.ny:it.by+it.ry)+fy}px) rotate(${it.ang+fa}deg)`;
    if(!busy)it.e.style.opacity=1;
  });
  requestAnimationFrame(loop);
}
apply(FL[0]); loop();

/* nav highlight */
const links=[...document.querySelectorAll('nav.pill a')];
const secs=['hero','lineup','story','order','trade'].map(id=>document.getElementById(id));
addEventListener('scroll',()=>{let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});links.forEach((l,i)=>l.classList.toggle('on',i===k))},{passive:true});

/* trade form */
$('#tradeForm').addEventListener('submit',e=>{e.preventDefault();$('#ok').hidden=false;e.target.querySelector('button').textContent='Enquiry noted'});
