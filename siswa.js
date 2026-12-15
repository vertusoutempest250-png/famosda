(function () {
  /* ===== 1. DATA SISWA =====  */
  const FOLDER = "image/siswa/"; // ganti kalau fotomu ada di folder lain
  const kosong = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="3" height="4"><rect width="3" height="4" fill="#ddd"/></svg>');

  const daftar = [
    ["aliyatur", "ALIYYATUR ROFI'AH", "setiap orang ada masanya, nikmati masa kini lalu hadapi masa depan."],
    ["ananda", "ANANDA DINI SUKMAWATI", "jadilah pribadi yang lebih baik untuk depannya, ya?😉"],
    ["ani", "ANI NURAENI", "Semangat meraih citacita."],
    ["aryaa", "ARYA AHMAD EFENDY", "Mantappp."],
    ["aryad", "ARYA DIKA NUGRAHA", "Kenangan ini tak terlupakan."],
    ["dani", "DANI RIANTO", "Terus melangkah maju."],
    ["delita", "DELITA MELANI", "Jangan takut mencoba hal baru."],
    ["elsa", "ELSA LUSIANA DEWI", "investasi terbaik adalah memperbaiki diri."],
    ["farman", "FARMAN SETIAWAN", "Persahabatan tak akan hilang."],
    ["galih", "GALIH CANDRA RAMADHAN", "sudah tidak jalanan.Jadi,hati-hati di jalan."],
    ["habib", "HABIB FURKON RHAMADANY", "tha who is sea."],
    ["hkalia", "HKALIA JULIANA", "Selalu jadi diri sendiri."],
    ["irna", "IRNA APRIYANTI", "Masa sekolah penuh cerita."],
    ["isma", "ISMA RAHMAWATI", "Terus semangat."],
    ["maya", "MAYA AGUSTIN", "Hari ini adalah kenangan."],
    ["arci", "MUHAMMAD ARCI AL KAHFI", "Gapai impianmu."],
    ["nurlia", "NURLIA SARI", "the best revenge is massive success."],
    ["nurul", "NURUL MULTIA", "Terus berjuang."],
    ["rahmat", "RAHMAT SUPANJI", "Momen tak terlupakan."],
    ["rini", "RINI AMELIA", "Terima kasih semua."],
    ["rino", "RINO AGUS JULIANTO", "Tetap rendah hati."],
    ["riska", "RISKA RAHMADANI", "Kita hanyalah sekumpulan cerita yang dipertemukan sementara."],
    ["riva", "RIVA NAZIATUL ALIYAH", "Bersama kita kuat."],
    ["robbiatul", "ROBBIATUL MAWADDAH", "Kenangan abadi."],
    ["rohmat", "ROHMAT NUROMDONI", "Sukses selalu."],
    ["rosa", "ROSA LESTARI", "Langkah baru dimulai."],
    ["saiful", "SAIFUL AKBAR", "Tetap bersinar."],
    ["satria", "SATRIA MAULANA", "Terus maju."],
    ["selvi", "SELVI AMELIASARI", "Walau kebersamaannya nggak seindah yang dibayangkan, aku tetap bersyukur pernah ada di fase ini dan bertahan sejauh ini.."],
    ["teguh", "TEGUH PRAYITNO", "Sahabat selamanya."],
    ["viki", "VIKI ALWI", "Belajar tanpa henti."],
    ["wulan", "WULAN ARSYTA", "Akhir yang indah."]
  ];

  const dataSiswa = daftar.map(([id, nama, quote]) => ({
    nama,
    quote,
    foto: FOLDER + id + ".png",
    extra: [FOLDER + id + "_2.jpg", FOLDER + id + "_3.jpg"]
  }));

    /* ===== 2. ELEMEN ===== */
  const view = document.getElementById('sw-view');
  const search = document.getElementById('sw-search');
  const nameBox = document.getElementById('sw-name');
  const nameA = document.getElementById('sw-a');
  const nameB = document.getElementById('sw-b');
  const img = document.getElementById('sw-img');
  const noTag = document.getElementById('sw-no');
  const e1 = document.getElementById('sw-e1');
  const e2 = document.getElementById('sw-e2');
  const quote = document.getElementById('sw-q');
  const num = document.getElementById('sw-n');
  const tot = document.getElementById('sw-tot');
  const bar = document.getElementById('sw-bar');
  const prev = document.getElementById('sw-prev');
  const next = document.getElementById('sw-next');
  const empty = document.getElementById('sw-empty');
  const modal = document.getElementById('sw-modal');
  const mClose = document.getElementById('sw-m-close');
  const mImg = document.getElementById('sw-m-img');
  if (!view) return;

  const desktop = window.matchMedia('(min-width: 769px)');
  const pad = (i) => String(i + 1).padStart(2, '0');
  let list = [], cur = 0, lastFocus = null, x0 = 0, y0 = 0;

  // kalau file foto tidak ada, pakai gambar abu-abu
  [img, e1, e2, mImg].forEach((el) => {
    el.addEventListener('error', () => { if (el.src !== kosong) el.src = kosong; });
  });

  /* ===== 3. UKURAN NAMA: otomatis pas dengan lebar ===== */
  function fit() {
    const max = desktop.matches ? 120 : 56;
    nameBox.style.fontSize = '100px';
    const w = Math.max(nameA.offsetWidth, nameB.offsetWidth) || 1;
    nameBox.style.fontSize = Math.min(max, Math.floor(100 * nameBox.clientWidth * 0.98 / w)) + 'px';
  }

  /* ===== 4. TAMPILKAN SISWA ===== */
  function render(animate) {
    const q = search.value.trim().toLowerCase();
    list = dataSiswa.map((s, i) => i).filter((i) =>
      dataSiswa[i].nama.toLowerCase().includes(q) || pad(i).includes(q));
    view.hidden = !list.length;
    empty.hidden = list.length > 0;
    if (!list.length) return;

    cur = Math.min(Math.max(cur, 0), list.length - 1);
    const i = list[cur], s = dataSiswa[i];
    const parts = s.nama.split(' ');
    nameA.textContent = parts[0];
    nameB.textContent = parts.slice(1).join(' ');
    img.src = s.foto || kosong;
    img.alt = 'Foto ' + s.nama;
    noTag.textContent = 'Absen ' + pad(i);
    e1.src = (s.extra && s.extra[0]) || kosong;
    e1.alt = 'Foto tambahan 1 ' + s.nama;
    e2.src = (s.extra && s.extra[1]) || kosong;
    e2.alt = 'Foto tambahan 2 ' + s.nama;
    quote.textContent = s.quote ? '\u201c' + s.quote + '\u201d' : '';
    num.textContent = String(cur + 1).padStart(2, '0');
    tot.textContent = '/ ' + list.length;
    bar.style.transform = 'scaleX(' + (cur + 1) / list.length + ')';
    prev.disabled = cur <= 0;
    next.disabled = cur >= list.length - 1;
    fit();
    if (animate) {
      view.classList.remove('sw-swap');
      void view.offsetWidth;
      view.classList.add('sw-swap');
    }
  }

  function go(d) { cur += d; render(true); }

  /* ===== 5. POPUP FOTO TAMBAHAN (desktop) ===== */
  function openModal(k) {
    const el = k === 0 ? e1 : e2;
    mImg.src = el.src;
    mImg.alt = el.alt;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    mClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  /* ===== 6. EVENT ===== */
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  search.addEventListener('input', () => { cur = 0; render(true); });

  document.querySelector('.sw-extra').addEventListener('click', (e) => {
    const b = e.target.closest('.sw-ex');
    if (b) openModal(+b.dataset.k);
  });
  mClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  // geser dengan jari
  view.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  view.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!modal.hidden) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') { e.preventDefault(); mClose.focus(); }
      return;
    }
    if (!desktop.matches || e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });

  window.addEventListener('resize', fit);
  desktop.addEventListener('change', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  render(false);
})();