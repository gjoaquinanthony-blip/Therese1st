
// Countdown
const targetDate = new Date('2025-11-08T13:00:00');
function updateCountdown(){
  const now = new Date();
  let diff = Math.max(0, targetDate - now);
  const days = Math.floor(diff / (1000*60*60*24));
  diff -= days*(1000*60*60*24);
  const hours = Math.floor(diff / (1000*60*60));
  diff -= hours*(1000*60*60);
  const minutes = Math.floor(diff / (1000*60));
  diff -= minutes*(1000*60);
  const seconds = Math.floor(diff/1000);
  document.querySelectorAll('.cd-days').forEach(el=>el.textContent = String(days).padStart(2,'0'));
  document.querySelectorAll('.cd-hours').forEach(el=>el.textContent = String(hours).padStart(2,'0'));
  document.querySelectorAll('.cd-mins').forEach(el=>el.textContent = String(minutes).padStart(2,'0'));
  document.querySelectorAll('.cd-secs').forEach(el=>el.textContent = String(seconds).padStart(2,'0'));
}
setInterval(updateCountdown,1000); updateCountdown();

// Curtain open on DOM ready
document.addEventListener('DOMContentLoaded', ()=>{
  setTimeout(()=>{
    document.querySelector('.curtain.left').classList.add('open');
    document.querySelector('.curtain.right').classList.add('open');
  },400);
  createPetals(22);
  placeSparkles();
});

// petals
function createPetals(n=18){
  const wrap = document.querySelector('.petals');
  if(!wrap) return;
  for(let i=0;i<n;i++){
    const p = document.createElement('div'); p.className='petal';
    p.style.left = Math.random()*100 + '%';
    p.style.animationDuration = (6 + Math.random()*6) + 's';
    p.style.animationDelay = (Math.random()*4) + 's';
    p.style.transform = 'translateY(-20vh) rotate('+(Math.random()*360)+'deg)';
    wrap.appendChild(p);
  }
}

// sparkles
function placeSparkles(){
  const spots = [[12,10],[35,28],[70,18],[88,60],[48,72]];
  spots.forEach(s=>{
    const sp = document.createElement('div'); sp.className='sparkle';
    sp.style.left = s[0] + '%'; sp.style.top = s[1] + '%'; document.body.appendChild(sp);
  });
}

// gallery rotation with polaroid tilt
let current = 0;
const polaroids = () => Array.from(document.querySelectorAll('.polaroid'));
function rotatePols(){
  const ps = polaroids();
  if(ps.length===0) return;
  ps.forEach((p,i)=>{
    const offset = (i - current + ps.length) % ps.length;
    const angle = (offset - 1)*6;
    p.style.transform = `translateY(${Math.max(0,1-offset)*10}px) rotate(${angle}deg) scale(${offset===1?1.03:1})`;
    p.style.zIndex = 100 - offset;
    p.style.opacity = offset>2?0.35:1;
  });
}
setInterval(()=>{ current = (current+1)%Math.max(1,polaroids().length); rotatePols(); },4200);
document.addEventListener('DOMContentLoaded', ()=>{ rotatePols(); });

// modal & music autoplay attempt
const audio = document.getElementById('bg-music');
const enter = document.getElementById('enter-modal');
const playBtn = document.getElementById('play-enter');
const closeEnter = document.getElementById('enter-quiet');
if(playBtn) playBtn.addEventListener('click', ()=>{ audio.play().catch(()=>{}); enter.classList.remove('show'); });
if(closeEnter) closeEnter.addEventListener('click', ()=>{ enter.classList.remove('show'); });

// reveal on scroll (simple)
const slides = document.querySelectorAll('.slide');
const io = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); } }); },{threshold:0.25});
slides.forEach(s=>io.observe(s));
