// Animasi teks Famosda. (supaya daftar lagu sudah dirender).
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Urutan muncul (stagger) untuk menu navbar dan daftar lagu
  document.querySelectorAll('.navbar-nav a').forEach((a, i) => a.style.setProperty('--i', i));
  document.querySelectorAll('.music-item').forEach((li, i) => li.style.setProperty('--i', i));

  // Pecah teks jadi kata -> huruf (struktur <span> di dalam judul tetap utuh)
  function splitChars(el) {
    let n = 0;
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const walk = (node) => [...node.childNodes].forEach((c) => {
      if (c.nodeType === 1) return walk(c);
      if (c.nodeType !== 3 || !c.textContent.trim()) return;
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.append(' ');
        const w = document.createElement('span');
        w.className = 'w';
        w.setAttribute('aria-hidden', 'true');
        [...part].forEach((ch) => {
          const s = document.createElement('span');
          s.className = 'ch';
          s.textContent = ch;
          s.style.setProperty('--i', n++);
          w.append(s);
        });
        frag.append(w);
      });
      c.replaceWith(frag);
    });
    walk(el);
  }

  const title = document.querySelector('.section-title');
  if (title) {
    if (!reduce) splitChars(title);
    title.classList.add('split'); // judul baru ditampilkan setelah dipecah
  }

  if (reduce) return;

  // Elemen yang muncul saat di-scroll: [selector, animasi]
  const targets = [
    ['.about-description', 'rise'],
    ['.ig-link', 'pop'],
    ['.wali-chip', 'pop'],
    ['.wali-name', 'rise'],
    ['.wali-detail dt, .wali-detail dd', 'rise'],
  ];

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io.unobserve(e.target);
        });
      }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' })
    : null;

  targets.forEach(([sel, anim]) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--a', anim);
      el.style.setProperty('--d', `${(i % 6) * 0.1}s`);
      io ? io.observe(el) : el.classList.add('in');
    });
  });
})();
