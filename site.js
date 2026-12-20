// GENERATED COPY at /site.js: edit src/site.js and run npm run build.
// The pages' scripts. Kept in a file so the site's
// Content-Security-Policy (_headers) can refuse inline scripts and inline event handlers:
// buttons are wired up with addEventListener below, never with onclick= in the HTML.

// ── CANVAS ──
const cvs = document.getElementById('canvas-bg');
const cx = cvs.getContext('2d');
let pts = [];
const mouse = { x: -9999, y: -9999 };
const REPEL_R = 120, REPEL_F = 3.5;
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
window.addEventListener('touchmove', e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }, {passive:true});
window.addEventListener('touchend', () => { mouse.x = -9999; mouse.y = -9999; });
function resize(){ cvs.width=innerWidth; cvs.height=innerHeight; }
resize();
window.addEventListener('resize',()=>{ resize(); init(); });
class P {
  constructor(){ this.r(); }
  r(){ this.x=Math.random()*cvs.width; this.y=Math.random()*cvs.height; this.vx=(Math.random()-.5)*.38; this.vy=(Math.random()-.5)*.38; this.s=Math.random()*1.4+.4; this.o=Math.random()*.38+.08; this.col=Math.random()>.5?'0,230,118':'0,191,165'; }
  u(){
    const dx=this.x-mouse.x, dy=this.y-mouse.y;
    const d=Math.sqrt(dx*dx+dy*dy);
    if(d<REPEL_R && d>0){
      const f=(1-d/REPEL_R)*REPEL_F;
      this.vx+=dx/d*f; this.vy+=dy/d*f;
    }
    const spd=Math.sqrt(this.vx*this.vx+this.vy*this.vy);
    if(spd>3){ this.vx=this.vx/spd*3; this.vy=this.vy/spd*3; }
    this.vx*=.97; this.vy*=.97;
    this.x+=this.vx; this.y+=this.vy;
    if(this.x<0||this.x>cvs.width)this.vx*=-1;
    if(this.y<0||this.y>cvs.height)this.vy*=-1;
  }
  d(){
    const dx=this.x-mouse.x, dy=this.y-mouse.y;
    const dist=Math.sqrt(dx*dx+dy*dy);
    const glow=dist<REPEL_R ? 1-(dist/REPEL_R) : 0;
    const opacity=this.o+glow*.55;
    const size=this.s+(glow*1.8);
    cx.beginPath(); cx.arc(this.x,this.y,size,0,Math.PI*2);
    cx.fillStyle=`rgba(${this.col},${Math.min(opacity,.95)})`; cx.fill();
  }
}
function init(){ pts=[]; const n=Math.min(Math.floor(cvs.width*cvs.height/11000),110); for(let i=0;i<n;i++)pts.push(new P()); }
let _hidden=false;
document.addEventListener('visibilitychange',()=>{ _hidden=document.hidden; if(!_hidden) requestAnimationFrame(draw); });
function draw(){
  if(_hidden) return;
  cx.clearRect(0,0,cvs.width,cvs.height);
  pts.forEach(p=>{p.u();p.d();});
  for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
    const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<115){
      const mx2=(pts[i].x+pts[j].x)/2, my2=(pts[i].y+pts[j].y)/2;
      const dm=Math.sqrt((mx2-mouse.x)**2+(my2-mouse.y)**2);
      const glow=dm<160?1-dm/160:0;
      const alpha=(1-d/115)*(.09+glow*.28);
      cx.beginPath(); cx.moveTo(pts[i].x,pts[i].y); cx.lineTo(pts[j].x,pts[j].y);
      cx.strokeStyle=`rgba(0,230,118,${Math.min(alpha,.55)})`; cx.lineWidth=.5+glow*.8; cx.stroke();
    }
  }
  requestAnimationFrame(draw);
}
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){ init(); draw(); }


const AR=document.documentElement.lang==='ar';

// ── SCROLL PROGRESS ──
const prog=document.getElementById('progress');
function updateProgress(){
  const s=document.documentElement.scrollTop||document.body.scrollTop;
  const h=document.documentElement.scrollHeight-document.documentElement.clientHeight;
  prog.style.width=(h>0?s/h*100:0)+'%';
}

// ── NAV ACTIVE + SCROLL ──
const nav=document.getElementById('nav');
const stbtn=document.getElementById('stbtn');
const sections=document.querySelectorAll('main > section[id]');
const navAs=document.querySelectorAll('.nav-links a[data-sec]');
function markActive(){
  if(!sections.length) return;
  let cur='';
  sections.forEach(s=>{ if(scrollY>=s.offsetTop-120)cur=s.id; });
  navAs.forEach(a=>{ const on=a.dataset.sec===cur; a.classList.toggle('active',on); if(on)a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
}
window.addEventListener('scroll',()=>{
  updateProgress();
  nav.classList.toggle('scrolled',scrollY>50);
  stbtn.classList.toggle('show',scrollY>500);
  markActive();
},{ passive:true });

// ── HAMBURGER ──
const hbg=document.getElementById('hbg');
const nl=document.getElementById('navLinks');
function setMenu(open){
  hbg.classList.toggle('open',open); nl.classList.toggle('open',open); document.body.classList.toggle('nav-open',open);
  hbg.setAttribute('aria-expanded',open); hbg.setAttribute('aria-label',open?hbg.dataset.close:hbg.dataset.open);
}
hbg.addEventListener('click',()=>setMenu(!nl.classList.contains('open')));
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&nl.classList.contains('open')){ setMenu(false); hbg.focus(); } });
nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ setMenu(false); setTimeout(markActive,400); }));

// ── STAT COUNTERS ──
const REDUCED=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function animCount(el,raw,dur){
  if(REDUCED||!/^[\d.]/.test(raw)) return; // labels like "Top 15" stay as written
  const isFloat=raw.includes('.');
  const num=parseFloat(raw);
  const suf=raw.replace(/[\d.]/g,'');
  const start=Date.now();
  const tick=()=>{
    const p=Math.min((Date.now()-start)/dur,1);
    const e=1-Math.pow(1-p,3);
    el.textContent=(isFloat?( num*e).toFixed(2):Math.floor(num*e))+suf;
    if(p<1)requestAnimationFrame(tick);
    else el.textContent=raw;
  };
  tick();
}
const statObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const numEl=e.target.querySelector('.stat-num');
      if(numEl&&!e.target.dataset.counted){
        e.target.dataset.counted='1';
        animCount(numEl,numEl.textContent,1400);
      }
    }
  });
},{threshold:.5});
document.querySelectorAll('.stat-box').forEach(b=>statObs.observe(b));

// ── SCROLL ANIMATIONS ──
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); });
},{threshold:.1});
document.querySelectorAll('.fi').forEach(el=>obs.observe(el));

// ── THEME TOGGLE ──
// Follows the visitor's system setting until they pick one with the button; then their choice wins.
const themeBtn=document.getElementById('themeBtn');
const sysLight=window.matchMedia('(prefers-color-scheme: light)');
function setTheme(light){
  document.body.classList.toggle('light',light);
  themeBtn.setAttribute('aria-pressed',light);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.setAttribute('content',light?'#fafcfa':'#030803'));
}
function storedTheme(){ try{ return localStorage.getItem('theme'); }catch(e){ return null; } }
setTheme(storedTheme()?storedTheme()==='light':sysLight.matches);
sysLight.addEventListener('change',e=>{ if(!storedTheme()) setTheme(e.matches); });
themeBtn.addEventListener('click',()=>{
  const light=!document.body.classList.contains('light');
  setTheme(light);
  try{ localStorage.setItem('theme',light?'light':'dark'); }catch(e){}
});

// ── CASE STUDY TOGGLE (cards without their own page) ──
document.querySelectorAll('.cs-toggle').forEach(btn=>btn.addEventListener('click',()=>{
  const body=btn.nextElementSibling;
  const open=body.classList.toggle('open');
  btn.classList.toggle('open',open);
  btn.setAttribute('aria-expanded',open);
}));

// ── CONTACT FORM ──
// Without JavaScript the form posts to Formspree as a plain form and the browser checks the
// required fields. With it, the checks and the result are shown on the page.
const cform=document.getElementById('cform');
if(cform){
  cform.noValidate=true;
  const btn=document.getElementById('fbtn'), status=document.getElementById('fstatus');
  const fields=[...cform.querySelectorAll('[data-err]')];
  const check=f=>{
    const bad=!f.value.trim()||(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
    const err=document.getElementById(f.getAttribute('aria-describedby'));
    f.setAttribute('aria-invalid',bad); err.hidden=!bad; err.textContent=bad?f.dataset.err:'';
    return !bad;
  };
  fields.forEach(f=>f.addEventListener('input',()=>{ if(f.getAttribute('aria-invalid')==='true') check(f); }));
  const say=(text,kind)=>{ status.textContent=text; status.className='form-status'+(kind?' '+kind:''); };
  cform.addEventListener('submit',e=>{
    e.preventDefault();
    const bad=fields.filter(f=>!check(f));
    if(bad.length){ say('',''); bad[0].focus(); return; }
    const label=btn.innerHTML;
    btn.disabled=true; btn.textContent=cform.dataset.sending; say('','');
    const done=()=>{ btn.disabled=false; btn.innerHTML=label; };
    fetch(cform.action,{method:'POST',body:new FormData(cform),headers:{Accept:'application/json'}})
      .then(r=>{ if(!r.ok) throw new Error(r.status); cform.reset(); say(cform.dataset.ok,'ok'); })
      .catch(()=>say(cform.dataset.fail,'err'))
      .then(done);
  });
}

// ── PHOTO FALLBACK ──
const profileImg=document.getElementById('profile-img');
const fallback=document.getElementById('photo-fallback');
if(profileImg){ profileImg.onerror=()=>{ profileImg.style.display='none'; if(fallback)fallback.style.display='flex'; }; }

// ── CERT LOGO FALLBACKS ── the issuer's name is written only if its logo fails to load
document.querySelectorAll('.cert-logo img').forEach(img=>{
  img.onerror=function(){
    this.classList.add('err');
    const s=document.createElement('span'); s.className='fb'; s.textContent=this.dataset.fb||''; this.after(s);
  };
});

// ── MOUSE PARALLAX + PHOTO 3D TILT ── (pointer devices only, and not with reduced motion)
if(!REDUCED&&window.matchMedia('(hover: hover)').matches){
  const o1=document.querySelector('.orb1'), o2=document.querySelector('.orb2');
  document.addEventListener('mousemove',e=>{
    const x=(e.clientX/innerWidth-.5)*22,y=(e.clientY/innerHeight-.5)*22;
    o1.style.transform=`translate(${x*.4}px,${y*.4}px)`;
    o2.style.transform=`translate(${-x*.3}px,${-y*.3}px)`;
  },{passive:true});
  const wrap=document.querySelector('.photo-wrap'), hero=document.querySelector('.hero-photo');
  if(wrap&&hero){
    hero.addEventListener('mousemove',e=>{
      const r=wrap.getBoundingClientRect();
      const x=(e.clientX-r.left-r.width/2)/(r.width/2);
      const y=(e.clientY-r.top-r.height/2)/(r.height/2);
      wrap.style.transform=`perspective(700px) rotateY(${x*9}deg) rotateX(${-y*9}deg) scale(1.03)`;
    });
    hero.addEventListener('mouseleave',()=>{ wrap.style.transform=''; });
  }
}

stbtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:REDUCED?'auto':'smooth'}));

// Old shared links used ?lang=ar on the English page: send them to the Arabic page.
if(!AR&&new URLSearchParams(location.search).get('lang')==='ar'&&document.getElementById('langLink')){
  location.replace(document.getElementById('langLink').getAttribute('href')+location.hash);
}
updateProgress(); markActive();
