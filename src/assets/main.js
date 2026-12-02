/* Mega-Tech – skrypty strony (vanilla JS, bez zależności). Strona działa też bez nich. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scriptUrl = (document.currentScript && document.currentScript.src) || location.href;

  /* ── Nawigacja: cień po przewinięciu + menu mobilne ─────────────────────── */
  const nav = $('[data-nav]');
  if (nav) {
    const toggle = $('.nav__toggle', nav);
    const menu = $('#menu', nav);
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 4);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    let timer;
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    const setOpen = (open) => {
      clearTimeout(timer);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
      root.classList.toggle('menu-open', open);
      $$('main, footer, .skip').forEach((el) => { el.inert = open; });
      if (open) {
        menu.hidden = false;
        void menu.offsetWidth; // wymuszenie reflow, żeby przejście zadziałało
        menu.classList.add('is-open');
      } else {
        menu.classList.remove('is-open');
        timer = setTimeout(() => { menu.hidden = true; }, 360);
      }
    };
    if (toggle && menu) {
      toggle.addEventListener('click', () => setOpen(!isOpen()));
      menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
      addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); }
      });
      matchMedia('(min-width: 920px)').addEventListener('change', (e) => { if (e.matches && isOpen()) setOpen(false); });
    }
  }

  /* ── Ujawnianie elementów przy przewijaniu ───────────────────────────────
     Elementy już widoczne przy wejściu nie są ukrywane (brak „migotania”),
     a gdy JS się nie wykona, nic nie zostaje ukryte. */
  const reveals = $$('.reveal');
  if (reveals.length && !reduce && 'IntersectionObserver' in window) {
    // obserwatorzy zamiast odczytów geometrii – bez wymuszania przeliczania układu
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    const first = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        obs.unobserve(en.target);
        if (en.isIntersecting) return; // widoczne od razu – nie ukrywamy
        en.target.classList.add('pre');
        io.observe(en.target);
      });
    });
    reveals.forEach((el) => first.observe(el));
  }

  /* ── Karuzele (scroll-snap + przyciski) ─────────────────────────────────── */
  $$('[data-shelf]').forEach((shelf) => {
    const track = $('.shelf__track', shelf);
    const prev = $('[data-prev]', shelf);
    const next = $('[data-next]', shelf);
    const step = () => {
      const first = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
      return first ? first.getBoundingClientRect().width + gap : 320;
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      shelf.toggleAttribute('data-static', max <= 0);
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    const go = (dir) => track.scrollBy({ left: dir * step(), behavior: reduce ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    let raf = 0;
    track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update);
    update();
  });

  /* ── Podmenu produktu: podświetlanie bieżącej sekcji ─────────────────────── */
  const sub = $('[data-subnav]');
  if (sub && 'IntersectionObserver' in window) {
    const links = $$('.subnav__links a', sub);
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.remove('is-active'));
        const a = byId.get(e.target.id);
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ── Film z YouTube i mapa: zewnętrzne treści dopiero po kliknięciu ──────── */
  $$('[data-video]').forEach((box) => {
    const a = $('.video__poster', box);
    if (!a) return;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${box.dataset.video}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      f.title = box.dataset.title || 'Film';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      a.replaceWith(f);
      f.focus();
    });
  });
  $$('[data-map]').forEach((box) => {
    const a = $('.map__poster', box);
    if (!a) return;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = box.dataset.map;
      f.title = box.dataset.title || 'Mapa';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      a.replaceWith(f);
    });
  });

  /* ── „5 filarów”: przypięta sekcja (GSAP) tylko na komputerach z dozwolonym ruchem ──
     Biblioteka (ok. 45 KB gzip) nie jest pobierana na telefonach, przy prefers-reduced-motion
     ani przy włączonej oszczędności danych. Wszystko poniżej to ulepszenie: sekcja działa i bez niego. */
  if ($('[data-story]') && typeof __STORY_FILE__ !== 'undefined') {
    const wide = matchMedia('(min-width: 960px) and (min-height: 640px)');
    const saveData = !!(navigator.connection && navigator.connection.saveData);
    let loaded = false;
    const loadStory = () => {
      if (loaded || reduce || saveData || !wide.matches) return;
      loaded = true;
      const s = document.createElement('script');
      s.type = 'module';
      s.src = new URL(__STORY_FILE__, scriptUrl).href;
      document.head.appendChild(s);
    };
    loadStory();
    wide.addEventListener('change', loadStory);
  }

  /* ── Formularze: walidacja po polsku + wysyłka (Formspree) ──────────────── */
  const show = (el, kind, msg) => {
    el.hidden = false;
    el.className = `form__status is-${kind}`;
    el.textContent = msg;
  };
  $$('[data-form]').forEach((form) => {
    form.noValidate = true; // własne komunikaty; bez JS działa natywna walidacja przeglądarki
    const status = $('.form__status', form);
    const subjects = JSON.parse(form.dataset.subjects || '[]');
    const fields = $$('input[name], select[name], textarea[name]', form).filter((el) => !el.name.startsWith('_'));

    const setError = (el, msg) => {
      const wrap = el.closest('.field');
      let m = wrap.querySelector('.field__err');
      wrap.classList.toggle('has-error', !!msg);
      if (msg) {
        if (!m) { m = document.createElement('span'); m.className = 'field__err'; m.id = `${el.id}-err`; wrap.appendChild(m); }
        m.textContent = msg;
        el.setAttribute('aria-invalid', 'true');
        el.setAttribute('aria-describedby', m.id);
      } else {
        if (m) m.remove();
        el.removeAttribute('aria-invalid');
        el.removeAttribute('aria-describedby');
      }
    };
    const check = (el) => {
      const v = el.value.trim();
      if (el.required && !v) return 'To pole jest wymagane.';
      if (el.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Podaj poprawny adres e-mail.';
      if (el.name === 'phone' && v && !/^[+()\d\s-]{6,}$/.test(v)) return 'Podaj poprawny numer telefonu.';
      return '';
    };
    fields.forEach((el) => {
      el.addEventListener('blur', () => { if (el.value || el.dataset.touched) setError(el, check(el)); el.dataset.touched = '1'; });
      el.addEventListener('input', () => { if (el.closest('.field').classList.contains('has-error')) setError(el, check(el)); });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let first = null;
      fields.forEach((el) => { const m = check(el); setError(el, m); if (m && !first) first = el; });
      if (first) { first.focus(); return; }
      if (form.elements._gotcha && form.elements._gotcha.value) return; // pułapka na boty

      const btn = $('button[type=submit]', form);
      const label = $('span', btn);
      const old = label.textContent;
      form.setAttribute('aria-busy', 'true');
      btn.disabled = true;
      label.textContent = 'Wysyłanie…';
      status.hidden = true;
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        delete form.elements.message.dataset.auto;
        show(status, 'ok', 'Dziękujemy! Wiadomość została wysłana. Odpowiemy w ciągu 24 h w dni robocze.');
      } catch {
        show(status, 'err', `Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń: ${form.dataset.phone}, albo napisz na ${form.dataset.email}.`);
      } finally {
        form.removeAttribute('aria-busy');
        btn.disabled = false;
        label.textContent = old;
        status.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
      }
    });

    /* przyciski „Zapytaj o wycenę <model>” wstępnie wypełniają temat i treść */
    $$('[data-prefill]').forEach((a) => a.addEventListener('click', () => {
      const sel = form.elements.subject;
      const msg = form.elements.message;
      if (sel && subjects[2]) sel.value = subjects[2];
      if (msg && (!msg.value.trim() || msg.dataset.auto)) {
        msg.value = `Proszę o ofertę cenową i termin realizacji dla maszyny ${a.dataset.prefill}.`;
        msg.dataset.auto = '1';
      }
    }));
    form.elements.message && form.elements.message.addEventListener('input', (ev) => { delete ev.target.dataset.auto; });
  });
})();
