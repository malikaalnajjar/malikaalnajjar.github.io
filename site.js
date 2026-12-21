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
const REDUCED=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── NAV: mark the section in view ──
const sections=document.querySelectorAll('main > section[id]');
const navAs=document.querySelectorAll('.nav-links a[data-sec]');
function markActive(){
  if(!sections.length) return;
  let cur='';
  sections.forEach(s=>{ if(scrollY>=s.offsetTop-140)cur=s.id; });
  navAs.forEach(a=>{ const on=a.dataset.sec===cur; a.classList.toggle('active',on); if(on)a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
}
window.addEventListener('scroll',markActive,{ passive:true });

// ── MENU (phones): a panel under the header; the language, CV and theme buttons stay in reach ──
const hbg=document.getElementById('hbg');
const nl=document.getElementById('navLinks');
function setMenu(open){
  nl.classList.toggle('open',open);
  hbg.setAttribute('aria-expanded',open); hbg.setAttribute('aria-label',open?hbg.dataset.close:hbg.dataset.open);
}
hbg.addEventListener('click',()=>setMenu(!nl.classList.contains('open')));
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&nl.classList.contains('open')){ setMenu(false); hbg.focus(); } });
nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ setMenu(false); setTimeout(markActive,400); }));

// ── THEME ── dark unless the visitor picks light with the button; the choice is remembered.
// The line in each page's <head> applies a stored choice before the first paint.
const themeBtn=document.getElementById('themeBtn');
const root=document.documentElement;
function setTheme(light){
  root.classList.toggle('light',light);
  themeBtn.setAttribute('aria-pressed',light);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.setAttribute('content',light?'#f6f8f6':'#0b0f0c'));
}
setTheme(root.classList.contains('light'));
themeBtn.addEventListener('click',()=>{
  const light=!root.classList.contains('light');
  setTheme(light);
  try{ localStorage.setItem('theme',light?'light':'dark'); }catch(e){}
});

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

// ── CERT LOGO FALLBACKS ── the issuer's name is written only if its logo fails to load
document.querySelectorAll('.cert-logo img').forEach(img=>{
  img.onerror=function(){
    this.classList.add('err');
    const s=document.createElement('span'); s.className='fb'; s.textContent=this.dataset.fb||''; this.after(s);
  };
});

// Old shared links used ?lang=ar on the English page: send them to the Arabic page.
if(!AR&&new URLSearchParams(location.search).get('lang')==='ar'&&document.getElementById('langLink')){
  location.replace(document.getElementById('langLink').getAttribute('href')+location.hash);
}
markActive();
