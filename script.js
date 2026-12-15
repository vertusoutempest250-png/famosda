//Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

//link kosong (href="#") jangan bikin halaman loncat ke atas
document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (e) => e.preventDefault());
});

//ketika hamburger menu di klik
hamburger.onclick = () => {
    navbarNav.classList.toggle("active");
};

//klik diluar sidebar untuk menghilangkan nav
document.addEventListener("click", function(e){
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)){
        navbarNav.classList.remove("active");
    }
});

//klik salah satu menu -> sidebar ikut menutup
navbarNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navbarNav.classList.remove("active");
    });
});



const MAX_SONGS = 5; // maksimal 5 lagu

const songs = [
  { title: 'Forever Young', artist: 'Alphaville', src: 'music/Forever Young - Alphaville.m4a', cover: 'cover/forever.jpg' },
  { title: 'Ribuan memori', artist: 'Lomba Sihir', src: 'music/Ribuan memori - Lomba Sihir.mp3', cover: 'cover/ribuan.jpg' },
  { title: 'Tujuh Belas', artist: 'Tulus', src: 'music/Tujuh Belas - Tulus.m4a', cover: 'cover/tujuh.jpg' },
  { title: 'Teman Sejati', artist: 'HIVI!', src: 'music/Teman Sejati-HIVI!.m4a', cover: 'cover/teman.jpg' },
  { title: 'Sebuah Kisah Klasik', artist: 'Sheila on 7', src: 'music/Sebuah Kisah Klasik - Sheila on 7.m4a', cover: 'cover/sebuah.jpg' },
].slice(0, MAX_SONGS);

const box   = document.getElementById('music-box'); 
const list  = document.getElementById('music-list');
const btn   = document.getElementById('music'); // tombol ♫ di navbar
const audio = new Audio();
let current = -1;
const ICON_PLAY  = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
audio.volume = 0.7;

function render() {
  list.innerHTML = songs.map((s, i) => `
    <li class="music-item" data-i="${i}">
      ${s.cover
        ? `<img class="music-cover" src="${s.cover}" alt="">`
        : `<span class="music-cover"></span>`}
      <div class="music-info">
        <strong>${s.title}</strong>
        <small>${s.artist}</small>
      </div>
      <button class="music-play" aria-label="Putar ${s.title}">${ICON_PLAY}</button>
    </li>`).join('');
}

function sync() {
  list.querySelectorAll('.music-item').forEach((li, i) => {
    const on = i === current && !audio.paused;
    li.classList.toggle('playing', on);
    li.querySelector('.music-play').innerHTML = on ? ICON_PAUSE : ICON_PLAY;
  });
}

function toggle(i) {
  if (i === current && !audio.paused) {
    audio.pause();
  } else {
    if (i !== current) { audio.src = songs[i].src; current = i; }
    audio.play();
  }
}

list.addEventListener('click', e => {
  const li = e.target.closest('.music-item');
  if (li) toggle(+li.dataset.i);
});

audio.addEventListener('play', sync);
audio.addEventListener('pause', sync);
audio.addEventListener('ended', () => {
  if (current < songs.length - 1) toggle(current + 1);
});

btn.addEventListener('click', e => { e.preventDefault(); box.hidden = !box.hidden; });
document.getElementById('music-close').addEventListener('click', () => box.hidden = true);
const volWrap  = document.querySelector('.music-vol');
const volInput = document.getElementById('music-volume');

function updateVolume() {
  const v = Number(volInput.value);
  audio.volume = v;
  volWrap.classList.toggle('is-muted', v === 0);
}

volInput.addEventListener('input', updateVolume);
updateVolume(); // sinkronkan keadaan awal
render();


// ===== Animasi mini polaroid saat layout pindah Desktop <-> Mobile =====
(function () {
  const minis = Array.from(document.querySelectorAll('.mini-polaroid'));
  const watch = ['.about-body', '.polaroid-frame', '.about-right']
    .map((s) => document.querySelector(s))
    .filter(Boolean);
  if (!minis.length || !minis[0].animate) return;

  const mq = window.matchMedia('(max-width: 768px)');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DURATION = 600;
  const STAGGER = 70; 

  let mobile = mq.matches;

  // titik tengah
  function measure() {
    return minis.map((el) => {
      const r = el.getBoundingClientRect();
      const t = getComputedStyle(el).transform;
      const m = t === 'none' ? new DOMMatrix() : new DOMMatrix(t);
      return {
        x: r.left + r.width / 2 + window.scrollX,
        y: r.top + r.height / 2 + window.scrollY,
        w: el.offsetWidth,
        rot: (Math.atan2(m.b, m.a) * 180) / Math.PI,
      };
    });
  }

  const busy = () => minis.some((el) => el.getAnimations().length);
  let cache = measure();

  function sync() {
  
    if (mq.matches === mobile) {
      if (!busy()) cache = measure();
      return;
    }

    // layout berpindah
    mobile = mq.matches;
    minis.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.style.transition = 'none';
    });

    const first = cache;
    const last = measure();
    cache = last;

    const release = () => minis.forEach((el) => (el.style.transition = ''));
    if (calm.matches) return release();

    const anims = minis.map((el, i) =>
      el.animate(
        [
          {
            transform: `translate(${first[i].x - last[i].x}px, ${first[i].y - last[i].y}px) rotate(${first[i].rot}deg) scale(${first[i].w / last[i].w})`,
          },
          { transform: `translate(0, 0) rotate(${last[i].rot}deg) scale(1)` },
        ],
        {
          duration: DURATION,
          delay: i * STAGGER,
          easing: 'cubic-bezier(.22, 1, .36, 1)',
          fill: 'backwards',
        }
      )
    );

    Promise.all(anims.map((a) => a.finished)).then(() => {
      release();
      cache = measure();
    }, () => {});
  }

  window.addEventListener('resize', sync);
  window.addEventListener('load', sync);
  mq.addEventListener('change', sync);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(sync);
    watch.forEach((el) => ro.observe(el));
  }
})();


// ===== Album: geser ke samping di desktop + popup foto/video =====
(function () {
  const items = [
    { type: 'photo', title: 'Memori 2023',  src: 'image/memori/album1.jpg' },
    { type: 'video', title: 'Memori 2023', src: 'video/video1.mp4' },
    { type: 'photo', title: 'Memori 2024',  src: 'image/memori/album2.jpg' },
    { type: 'photo', title: 'Memori 2024',  src: 'image/memori/album3.jpg' },
    { type: 'video', title: 'Memori 2025', src: 'video/video2.mp4' },
    { type: 'photo', title: 'Memori 2025',  src: 'image/memori/album4.jpg' },
    { type: 'video', title: 'Momen 2026', src: 'video/video3.mp4' },
    { type: 'photo', title: 'Momen 2026',  src: 'image/memori/album5.jpg' },
  ];

  const sec   = document.getElementById('Album');
  const track = document.getElementById('al-track');
  const bar   = document.getElementById('al-bar');
  if (!sec || !track) return;

  
  items.forEach((it, i) => {
    const card = document.createElement('figure');
    card.className = 'al-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.dataset.i = i;
    const media = it.type === 'video'
      ? `<video src="${it.src}#t=0.5" preload="metadata" muted playsinline></video><i class="al-play"></i>`
      : `<img src="${it.src}" alt="${it.title}">`;
    card.innerHTML = `<span class="al-stem"></span><div class="al-thumb">${media}</div><figcaption class="al-cap">${it.title}</figcaption>`;
    track.appendChild(card);
  });

  // 2. Efek geser ke samping (hanya desktop)
  const desktop = window.matchMedia('(min-width: 769px)'); 
  let max = 0;

  function update() {
    if (!desktop.matches) return;
    const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / (max || 1)));
    track.style.transform = `translate3d(${-p * max}px, 0, 0)`;
    bar.style.transform = `scaleX(${p})`;
  }

  function size() {
    if (!desktop.matches) {
      sec.style.height = '';
      track.style.transform = '';
      return;
    }
    max = Math.max(0, track.scrollWidth - window.innerWidth);
    sec.style.height = (max + window.innerHeight) + 'px';
    update();
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', size);
  window.addEventListener('load', size);
  desktop.addEventListener('change', size);
  size();

  // geser dua jari ke samping di touchpad ikut menggerakkan album
  window.addEventListener('wheel', (e) => {
    if (!desktop.matches || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const r = sec.getBoundingClientRect();
    if (r.top <= 0 && r.bottom >= window.innerHeight) {
      e.preventDefault();
      window.scrollBy({ top: e.deltaX, behavior: 'instant' });
    }
  }, { passive: false });

  // 3. Popup foto/video
  const modal = document.getElementById('al-modal');
  const stage = document.getElementById('al-stage');
  const capt  = document.getElementById('al-capt');
  let last = null;

  function openModal(card) {
    const it = items[card.dataset.i];
    last = card;
    stage.innerHTML = it.type === 'video'
      ? `<video src="${it.src}" controls autoplay playsinline></video>`
      : `<img src="${it.src}" alt="${it.title}">`;
    capt.textContent = it.title;
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
    stage.innerHTML = ''; 
    if (last) last.focus({ preventScroll: true });
  }

  track.addEventListener('click', (e) => {
    const card = e.target.closest('.al-card');
    if (card) openModal(card);
  });
  track.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.al-card');
    if (card) { e.preventDefault(); openModal(card); }
  });
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.getElementById('al-close').addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();