// Lenis (smooth scroll) + GSAP ScrollTrigger (judul muncul per kata)
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // ===== Lenis =====
  if (window.Lenis) {
    const lenis = new Lenis({
      // geser ke samping dibiarkan untuk album (script.js)
      virtualScroll: ({ deltaX, deltaY }) =>
        Math.abs(deltaX) <= Math.abs(deltaY),
    });
    window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // klik menu -> meluncur ke section
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target || !target.matches('section')) return;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        lenis.scrollTo(target);
        history.pushState(null, '', '#' + id);
      });
    });

    // popup terbuka -> scroll dihentikan
    const modals = [...document.querySelectorAll('#sw-modal, #al-modal')];
    const watcher = new MutationObserver(() => {
      modals.some((m) => !m.hidden) ? lenis.stop() : lenis.start();
    });
    modals.forEach((m) => watcher.observe(m, { attributes: true, attributeFilter: ['hidden'] }));
  }

  // ===== Judul per kata =====
  document.querySelectorAll('.about-title, .wali-title, .sw-title, .al-title').forEach((title) => {
    const words = [];
    title.querySelectorAll(':scope > span').forEach((span) => {
      const parts = span.textContent.trim().split(/\s+/);
      if (parts.length === 1) {
        span.classList.add('kata');
        words.push(span);
        return;
      }
      span.textContent = '';
      parts.forEach((part, i) => {
        const word = document.createElement('span');
        word.className = 'kata';
        word.textContent = part;
        // reset gaya blok warna yang ikut kena span di dalam judul
        word.style.cssText = 'padding:0;background:none;transform:none;margin:0';
        span.append(i ? ' ' : '', word);
        words.push(word);
      });
    });

    gsap.fromTo(words,
      { '--y': '60px', opacity: 0 },
      {
        '--y': '0px', opacity: 1, stagger: 0.35, ease: 'power2.out',
        scrollTrigger: {
          trigger: title.closest('section'),
          start: 'top 80%',
          end: 'top 15%',
          scrub: 0.6,
        },
      });
  });

  // tinggi halaman bisa berubah setelah gambar dimuat
  let timer;
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(), 200);
  }).observe(document.body);
})();
