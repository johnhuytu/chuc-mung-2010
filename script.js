// Không có nhạc theo yêu cầu
// Các phần tử
const openBtn = document.getElementById('openBtn');
const overlay = document.getElementById('overlay');
const popup = document.getElementById('popup');
const envelope = document.getElementById('envelope');
const closeBtn = document.getElementById('closeBtn');
const particles = document.getElementById('particles');
const brownGif = document.getElementById('brownGif');
const intro = document.getElementById('intro');

// helper
function rand(a,b){ return a + Math.random()*(b-a); }

// tạo hoa (petal)
function createPetal() {
  const el = document.createElement('div');
  el.className = 'petal';
  const size = rand(10,26);
  el.style.width = size + 'px';
  el.style.height = size + 'px';
  // vị trí bắt đầu ngang (tỷ lệ)
  el.style.left = rand(8,92) + '%';
  el.style.top = '-10px';
  particles.appendChild(el);

  const dur = rand(4200,9000);
  const dx = rand(-120,120);
  const dy = window.innerHeight * 0.9 + rand(40,200);

  el.animate([
    { transform: 'translate(0,0) rotate(' + rand(-20,20) + 'deg)', opacity:1 },
    { transform: `translate(${dx}px, ${dy}px) rotate(${rand(90,480)}deg)`, opacity:0.02 }
  ], { duration: dur, easing: 'cubic-bezier(.25,.9,.2,1)' });

  setTimeout(()=> el.remove(), dur + 100);
}

// tạo tim
function createHeart() {
  const el = document.createElement('div');
  el.className = 'heart';
  const size = rand(14,30);
  el.style.width = size + 'px';
  el.style.height = (size*0.9) + 'px';
  el.style.left = rand(12,88) + '%';
  el.style.top = '-8px';
  particles.appendChild(el);

  const dur = rand(3200,7000);
  const dx = rand(-80,80);
  const dy = window.innerHeight * 0.85 + rand(20,160);

  el.animate([
    { transform: 'translate(0,0) scale(1)', opacity:1 },
    { transform: `translate(${dx}px, ${dy}px) scale(0.85)`, opacity:0 }
  ], { duration: dur, easing: 'cubic-bezier(.2,.9,.2,1)' });

  setTimeout(()=> el.remove(), dur + 80);
}

// spawn luồng rơi trong khoảng thời gian
function spawnBurst() {
  for(let i=0;i<18;i++){
    setTimeout(()=> (Math.random()>0.5?createPetal():createHeart()), i*80);
  }
}

// show popup (mở thư)
openBtn.addEventListener('click', ()=> {
  // ẩn intro
  intro.style.opacity = '0';
  intro.style.transform = 'translateY(18px)';
  setTimeout(()=> intro.classList.add('hidden'), 220);

  // show overlay & popup
  overlay.classList.remove('hidden');
  overlay.querySelector('.backdrop').style.opacity = '0';
  overlay.querySelector('.backdrop').animate([{opacity:0},{opacity:1}],{duration:250,fill:'forwards'});
  popup.setAttribute('aria-hidden','false');

  // small entrance scale for popup
  popup.style.transform = 'scale(.96)';
  popup.animate([{transform:'scale(.96)', opacity:0},{transform:'scale(1)', opacity:1}], {duration:280, easing:'cubic-bezier(.2,.9,.2,1)', fill:'forwards'});

  // after short delay -> open lid + slide up letter
  setTimeout(()=>{
    envelope.classList.add('open');
    // show brown gif
    brownGif.classList.remove('hidden');
    // spawn burst + continued rain for few seconds
    spawnBurst();
    let iv = setInterval(()=> { Math.random()>0.45?createPetal():createHeart(); }, 600);
    setTimeout(()=> clearInterval(iv), 8000);
  }, 320);
});

// đóng popup: đóng lid ngược lại
closeBtn.addEventListener('click', ()=> {
  envelope.classList.remove('open');

  // hide brown gif after a little
  setTimeout(()=> brownGif.classList.add('hidden'), 600);

  // hide overlay and restore intro
  setTimeout(()=>{
    overlay.classList.add('hidden');
    popup.setAttribute('aria-hidden','true');
    intro.classList.remove('hidden');
    // restore intro animation
    setTimeout(()=> {
      intro.style.opacity = '';
      intro.style.transform = '';
    }, 60);
  }, 580);

  // clear any particles immediately
  Array.from(particles.children).forEach(n=> n.remove());
});

// lightweight ambient petal drizzle (subtle, low frequency)
let ambient = setInterval(()=> {
  if(Math.random() < 0.6) createPetal();
  if(Math.random() < 0.25) createHeart();
}, 1200);

// If user wants to replace Brown GIF: change brownGif.src to any public GIF URL.
