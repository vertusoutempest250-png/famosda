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
  { title: 'Ramai Sepi Bersama', artist: 'Hindia', src: 'music/Ramai sepi bersama - Hindia.m4a', cover: 'cover/ramai.jpg' },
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
      <button class="music-play" aria-label="Putar ${s.title}">▶</button>
    </li>`).join('');
}

function sync() {
  list.querySelectorAll('.music-item').forEach((li, i) => {
    const on = i === current && !audio.paused;
    li.classList.toggle('playing', on);
    li.querySelector('.music-play').textContent = on ? '⏸' : '▶';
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
