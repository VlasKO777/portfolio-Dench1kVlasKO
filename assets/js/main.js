// Основний скрипт сайту. Дані лежать у data.js

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  function escapeHtml(str) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(str).replace(/[&<>"']/g, (ch) => map[ch]);
  }

  // 1 -> "01"
  const pad = (n) => String(n).padStart(2, '0');

  const ICONS = {
    machine: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4M7 9h3M7 12h6"/></svg>',
    challenge: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M6 3v18M6 4h11l-2 4 2 4H6"/></svg>',
    academy: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
  };


  // ---------- Вивід карток ----------

  // Сертифікат з бейджем веде на Credly (там Cisco підтверджує, кому він виданий).
  // Без бейджа — посилання на скан, який скрипт відкриває у вікні перегляду.
  const certImage = (file) => `assets/img/certs/${file}.webp`;
  const certsWithoutBadge = CERTS.filter((cert) => !cert[3]);

  function renderCerts() {
    $('#certs-list').innerHTML = CERTS.map(([file, title, , badge], i) => {
      const link = badge
        ? `href="${CREDLY_BADGE_URL}${badge}" target="_blank" rel="noopener" aria-label="${escapeHtml(title)} — перевірити на Credly"`
        : `href="${certImage(file)}" data-view="${certsWithoutBadge.indexOf(CERTS[i])}" aria-label="${escapeHtml(title)} — відкрити сертифікат"`;

      return `
      <a class="cert reveal" style="--i: ${i % 6}" ${link}>
        <div class="cert__photo">
          <img src="${certImage(file)}" alt="" width="1421" height="963" loading="lazy">
        </div>
        <div class="cert__body">
          <div class="cert__no">Nº ${pad(i + 1)} / ${CERTS.length}</div>
          <h3>${escapeHtml(title)}</h3>
          <div class="cert__meta">
            <span>${badge ? 'Перевірено Cisco · Credly ↗' : 'Cisco Networking Academy'}</span>
            <span class="cert__date">${CERT_DATE}</span>
          </div>
        </div>
      </a>`;
    }).join('');
  }

  function renderCards(listId, items, baseUrl, icon, type, status) {
    $(listId).innerHTML = items.map(([name, id], i) => `
      <a class="card reveal" style="--i: ${i % 6}" href="${baseUrl}${id}" target="_blank" rel="noopener">
        <span class="card__index" aria-hidden="true">${pad(i + 1)}</span>
        <div>
          <div class="card__top">
            <span class="card__icon">${ICONS[icon]}</span>
            <span class="card__status">${status}</span>
          </div>
          <div class="card__type">${type}</div>
          <h3>${escapeHtml(name)}</h3>
        </div>
        <div class="card__more"><span>Переглянути досягнення</span><i aria-hidden="true">→</i></div>
      </a>`).join('');
  }

  function renderMarquee() {
    const words = [
      ...CERTS.map((c) => c[1]),
      ...MACHINES.map((m) => m[0]),
      ...CHALLENGES.map((c) => c[0]),
      ...ACADEMY.map((a) => a[0]),
    ];
    // Дублюємо список, щоб рядок прокручувався без розриву
    $('#marquee').innerHTML = words.concat(words).map((w) => `<span>${escapeHtml(w)}</span>`).join('');
  }

  // Розбиваємо заголовок на слова для анімації появи
  function splitTitle() {
    $$('[data-split]').forEach((el, lineIndex) => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words
        .map((word, i) => `<span class="word"><span style="--d: ${lineIndex * 2 + i}">${escapeHtml(word)}</span></span>`)
        .join(' ');
    });
  }

  renderCerts();
  renderCards('#machines-list', MACHINES, HTB_MACHINE_URL, 'machine', 'Machine · Hack The Box', 'Owned');
  renderCards('#challenges-list', CHALLENGES, HTB_CHALLENGE_URL, 'challenge', 'Challenge · Hack The Box', 'Owned');
  renderCards('#academy-list', ACADEMY, HTB_ACADEMY_URL, 'academy', 'Module · HTB Academy', 'Completed');
  renderMarquee();
  splitTitle();
  $('#year').textContent = new Date().getFullYear();


  // ---------- Поява при прокрутці ----------

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  function observeReveal() {
    $$('.reveal:not(.is-visible)').forEach((el) => revealObserver.observe(el));
  }


  // ---------- Заставка ----------

  function startPage() {
    $('#intro').classList.add('is-done');
    $('.hero__title').classList.add('is-visible');
    observeReveal();
  }

  if (reduceMotion) {
    startPage();
  } else {
    setTimeout(startPage, 2100);
  }


  // ---------- Лічильники ----------

  function animateCounter(el) {
    const target = Number(el.dataset.count);
    const duration = 1800;
    const startTime = performance.now() + 300;

    function step(now) {
      const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = pad(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    }

    el.textContent = '00';
    requestAnimationFrame(step);
  }

  if (!reduceMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        animateCounter(entry.target);
      });
    });
    $$('[data-count]').forEach((el) => counterObserver.observe(el));
  }


  // ---------- Вкладки ----------

  const tabs = $$('.tab');
  const tabNames = tabs.map((tab) => tab.dataset.tab);
  const ink = $('#tabs-ink');

  function moveInk() {
    const active = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
    if (!active) return;
    ink.style.left = active.offsetLeft + 'px';
    ink.style.width = active.offsetWidth + 'px';
  }

  function showTab(name, scroll) {
    if (!tabNames.includes(name)) name = 'certs';

    tabs.forEach((tab) => {
      const isActive = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', isActive);
      tab.tabIndex = isActive ? 0 : -1;
      // На телефоні вкладки прокручуються вбік — показуємо активну
      if (isActive) {
        const list = $('#tablist');
        list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
      }
    });

    $$('.tile').forEach((tile) => tile.classList.toggle('is-active', tile.dataset.target === name));

    $$('.panel').forEach((panel) => {
      const isActive = panel.id === name;
      panel.classList.toggle('is-active', isActive);
      // Щоб картки знову плавно з'явились при перемиканні
      if (isActive) panel.querySelectorAll('.reveal').forEach((el) => el.classList.remove('is-visible'));
    });

    moveInk();
    requestAnimationFrame(() => requestAnimationFrame(observeReveal));

    if (scroll) {
      $('.tabs').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function openTab(name) {
    history.replaceState(null, '', '#' + name);
    showTab(name, true);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => openTab(tab.dataset.tab));

    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        next.click();
      }
    });
  });

  $$('.tile').forEach((tile) => {
    tile.addEventListener('click', () => openTab(tile.dataset.target));
  });

  $$('.nav a[href^="#"]').forEach((link) => {
    const name = link.getAttribute('href').slice(1);
    if (!tabNames.includes(name)) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openTab(name);
    });
  });

  function showTabFromHash(scroll) {
    const hash = location.hash.slice(1);
    if (tabNames.includes(hash)) {
      showTab(hash, scroll);
    } else if (!$('.panel.is-active')) {
      showTab('certs', false);
    }
  }

  window.addEventListener('hashchange', () => showTabFromHash(true));
  showTabFromHash(location.hash.length > 1);

  new ResizeObserver(moveInk).observe($('#tablist'));
  if (document.fonts) document.fonts.ready.then(moveInk);


  // ---------- Мобільне меню ----------

  const menuBtn = $('.menu-btn');
  const nav = $('#nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? '✕' : '☰';
  }

  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !e.target.closest('.header')) setMenu(false);
  });


  // ---------- Прогрес прокрутки і кнопка "нагору" ----------

  const progressBar = $('#progress');
  const toTopBtn = $('#to-top');

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const percent = maxScroll > 0 ? (doc.scrollTop / maxScroll) * 100 : 0;
    progressBar.style.width = percent + '%';
    toTopBtn.classList.toggle('is-visible', doc.scrollTop > 700);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });


  // ---------- Ефекти мишки (тільки для пристроїв з мишкою) ----------

  if (canHover && !reduceMotion) {
    const ring = $('.cursor-ring');
    const spot = $('.cursor-spot');
    const stack = $('.cert-stack');
    let mouseX = innerWidth / 2;
    let mouseY = innerHeight / 3;
    let ringX = mouseX, ringY = mouseY;
    let spotX = mouseX, spotY = mouseY;
    let following = false;

    // Кільце і пляма плавно доганяють курсор; коли догнали — анімація зупиняється
    function followCursor() {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      spotX += (mouseX - spotX) * 0.07;
      spotY += (mouseY - spotY) * 0.07;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      spot.style.transform = `translate(${spotX}px, ${spotY}px)`;

      following = Math.abs(mouseX - spotX) + Math.abs(mouseY - spotY) > 0.5;
      if (following) requestAnimationFrame(followCursor);
    }

    window.addEventListener('pointermove', (e) => {
      if (!(e.target instanceof Element)) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      ring.classList.toggle('is-hover', !!e.target.closest('a, button'));
      if (!following) {
        following = true;
        requestAnimationFrame(followCursor);
      }

      // Паралакс стопки сертифікатів, поки вона на екрані
      if (stack.getBoundingClientRect().bottom > 0) {
        const x = e.clientX / innerWidth - 0.5;
        const y = e.clientY / innerHeight - 0.5;
        stack.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translate3d(${x * 14}px, ${y * 10}px, 0)`;
      }

      // Нахил карток і підсвітка під курсором
      const card = e.target.closest('.cert, .card, .tile');
      if (card) {
        const rect = card.getBoundingClientRect();
        const cx = (e.clientX - rect.left) / rect.width;
        const cy = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', cx * 100 + '%');
        card.style.setProperty('--my', cy * 100 + '%');
        if (!card.classList.contains('tile')) {
          card.style.transform = `perspective(1000px) rotateY(${(cx - 0.5) * 8}deg) rotateX(${(0.5 - cy) * 8}deg) translateY(-6px)`;
        }
      }
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest('.cert, .card');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    });

    // Кнопки трохи тягнуться за курсором
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.15;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.3;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }


  // ---------- Перегляд сертифіката ----------

  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  let currentCert = 0;
  let lastFocused = null;
  let closeTimer = null;

  // Листаємо тільки сертифікати без бейджа — решта відкривається на Credly
  function showCert(index) {
    const total = certsWithoutBadge.length;
    currentCert = (index + total) % total;
    const [file, title, id] = certsWithoutBadge[currentCert];

    lightboxImg.classList.remove('is-loaded');
    lightboxImg.onload = () => requestAnimationFrame(() => lightboxImg.classList.add('is-loaded'));
    lightboxImg.src = certImage(file);
    lightboxImg.alt = 'Сертифікат ' + title;
    if (lightboxImg.complete) requestAnimationFrame(() => lightboxImg.classList.add('is-loaded'));

    $('#lightbox-title').textContent = title;
    $('#lightbox-id').textContent = `Cert ID: ${id} · ${CERT_DATE}`;
    $('#lightbox-counter').textContent = `${pad(currentCert + 1)} / ${pad(total)}`;
  }

  function openLightbox(index) {
    clearTimeout(closeTimer);
    showCert(index);
    if (!lightbox.hidden) return;

    lastFocused = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    $('#lightbox-close').focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    closeTimer = setTimeout(() => { lightbox.hidden = true; }, reduceMotion ? 0 : 500);
    if (lastFocused) lastFocused.focus();
  }

  $('#certs-list').addEventListener('click', (e) => {
    const cert = e.target.closest('.cert[data-view]');
    if (!cert) return;
    e.preventDefault();
    openLightbox(Number(cert.dataset.view));
  });

  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-prev').addEventListener('click', () => showCert(currentCert - 1));
  $('#lightbox-next').addEventListener('click', () => showCert(currentCert + 1));

  // Клік по темному фону закриває перегляд
  lightbox.addEventListener('click', (e) => {
    if (e.target.classList.contains('lightbox__stage')) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden || !lightbox.classList.contains('is-open')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showCert(currentCert - 1);
    if (e.key === 'ArrowRight') showCert(currentCert + 1);

    // Не випускаємо фокус за межі вікна перегляду
    if (e.key === 'Tab') {
      const focusable = Array.from(lightbox.querySelectorAll('button'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });


  // ---------- Дощ на фоні ----------

  const canvas = $('#rain');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let drops = [];
  let splashes = [];

  function createDrop(randomY) {
    const depth = Math.random();
    return {
      x: Math.random() * width * 1.2,
      y: randomY ? Math.random() * height : -40,
      length: 10 + depth * 26,
      speed: 6 + depth * 10,
      depth,
    };
  }

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.round(Math.min(160, width / 9));
    drops = Array.from({ length: count }, () => createDrop(true));
  }

  function drawStreetLights(time) {
    for (let k = 0; k < 3; k++) {
      const x = width * (0.2 + k * 0.3) + Math.sin(time * 0.3 + k) * 30;
      const gradient = ctx.createRadialGradient(x, height * 0.98, 0, x, height * 0.98, height * 0.5);
      gradient.addColorStop(0, `rgba(230, 236, 244, ${0.05 + 0.02 * Math.sin(time + k)})`);
      gradient.addColorStop(1, 'rgba(230, 236, 244, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    drawStreetLights(performance.now() / 1000);

    ctx.lineCap = 'round';
    for (const drop of drops) {
      drop.y += drop.speed;
      drop.x -= drop.speed * 0.12;

      ctx.strokeStyle = `rgba(220, 228, 238, ${0.08 + drop.depth * 0.22})`;
      ctx.lineWidth = 0.6 + drop.depth * 0.7;
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x + drop.length * 0.12, drop.y - drop.length);
      ctx.stroke();

      // Крапля впала на "асфальт" — малюємо бризки і запускаємо нову
      if (drop.y > height * (0.72 + drop.depth * 0.28)) {
        if (Math.random() < 0.5) {
          splashes.push({ x: drop.x, y: drop.y, r: 0, alpha: 0.35 * drop.depth + 0.1 });
        }
        Object.assign(drop, createDrop(false));
      }
    }

    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i];
      s.r += 0.9;
      s.alpha -= 0.012;
      if (s.alpha <= 0) {
        splashes.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(235, 240, 246, ${s.alpha})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, s.r * 1.8, s.r * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (!reduceMotion) requestAnimationFrame(drawFrame);
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeCanvas();
      if (reduceMotion) drawFrame();
    }, 150);
  });

  resizeCanvas();
  drawFrame();
})();
