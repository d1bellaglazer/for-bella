/* Common script used by all pages. Vanilla JS. */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize floating hearts background
  if (document.getElementById('heart-container')) {
    setInterval(() => {
      const container = document.getElementById('heart-container');
      if (!container) return;
      const h = document.createElement('div');
      h.className = 'floating-heart';
      h.style.left = Math.random() * window.innerWidth + 'px';
      h.style.top = window.innerHeight + 'px';
      h.style.animationDuration = (2 + Math.random() * 3) + 's';
      container.appendChild(h);
      setTimeout(() => h.remove(), 6000);
    }, 300);
  }
  
  // SPA behavior only on index.html (pages present)
  const pages = document.querySelectorAll('.page');
  let currentIdx = 0;
  function showPageById(id) {
    pages.forEach(p => p.classList.remove('active'));
    const el = document.getElementById('page-' + id);
    if (el) el.classList.add('active');
  }

  // If we are on index.html, wire the page navigation buttons
  if (document.getElementById('page-start')) {
    const navBtns = document.querySelectorAll('#top-nav .nav-item');
    navBtns.forEach(b => {
      b.addEventListener('click', (e) => {
        const pageKey = b.dataset.page;
        // if pageKey corresponds to external pages, redirect
        if (pageKey === 'memories') { location.href = 'photos.html'; return; }
        if (pageKey === 'plan') { location.href = 'brunei.html'; return; }
        // else show SPA page
        showPageById(pageKey);
      });
    });

    // Start + music
    const music = document.getElementById('bgMusic');
    const startBtn = document.getElementById('startBtn');
    const muteBtn = document.getElementById('muteBtn');
    if (startBtn) startBtn.addEventListener('click', () => { music.play().catch(()=>{}); showPageById('envelope'); });
    if (muteBtn) muteBtn.addEventListener('click', () => { music.paused ? music.play().catch(()=>{}) : music.pause(); });

    // Envelope controls (open/close)
    const envelopeBox = document.getElementById('envelope');
    const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
    const closeEnvelopeBtn = document.getElementById('closeEnvelopeBtn');

    function openEnv() { envelopeBox.classList.remove('close'); envelopeBox.classList.add('open'); }
    function closeEnv() { envelopeBox.classList.remove('open'); envelopeBox.classList.add('close'); }

    if (openEnvelopeBtn) openEnvelopeBtn.addEventListener('click', openEnv);
    if (closeEnvelopeBtn) closeEnvelopeBtn.addEventListener('click', closeEnv);
    if (envelopeBox) envelopeBox.addEventListener('click', () => { envelopeBox.classList.toggle('open'); envelopeBox.classList.toggle('close'); });

    // page navigation next/back inside index
    document.querySelectorAll('.nextBtn').forEach(btn => {
      btn.addEventListener('click', () => {
        // from envelope -> yesno; from start -> envelope
        if (document.getElementById('page-envelope') && document.getElementById('page-envelope').classList.contains('active')) {
          showPageById('yesno');
        } else if (document.getElementById('page-start') && document.getElementById('page-start').classList.contains('active')) {
          showPageById('envelope');
        } else if (document.getElementById('page-yay')) {
          // noop here
        }
      });
    });
    document.querySelectorAll('.backBtn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (document.getElementById('page-envelope') && document.getElementById('page-envelope').classList.contains('active')) {
          showPageById('start');
        } else if (document.getElementById('page-yesno') && document.getElementById('page-yesno').classList.contains('active')) {
          showPageById('envelope');
        } else {
          // default to home
          showPageById('start');
        }
      });
    });

    // Yes/No logic: dodge no, grow yes; after 5 no clicks auto yes and redirect to yay.html
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    let noClicks = 0;
    if (noBtn) {
      noBtn.addEventListener('click', () => {
        noClicks++;
        noBtn.style.position = 'absolute';
        noBtn.style.top = (Math.random() * 40 + 30) + '%';
        noBtn.style.left = (Math.random() * 50 + 25) + '%';
        if (yesBtn) yesBtn.style.transform = `scale(${1 + noClicks * 0.18})`;
        if (noClicks >= 5) {
          noBtn.style.display = 'none';
          // simulate yes action
          setTimeout(() => { location.href = 'yay.html'; }, 350);
        }
      });
    }
    if (yesBtn) {
      yesBtn.addEventListener('click', () => {
        // navigate to yay page (separate file)
        location.href = 'yay.html';
      });
    }
  } // end index.html-only setup

  // Animate brunei photo slots on brunei.html
  const slots = document.querySelectorAll('.plan-right .photo-slot');
  if (slots.length) {
    slots.forEach((slot, i) => setTimeout(()=>slot.classList.add('show'), i * 300));
  }

  // Animate memory polaroids fade-in (photos.html)
  const polas = document.querySelectorAll('.photo.polaroid');
  if (polas.length) {
    polas.forEach((p, i) => setTimeout(()=>{ p.style.opacity = 1; p.style.transform = 'translateY(0)'; }, 200 + i * 140));
  }
});
