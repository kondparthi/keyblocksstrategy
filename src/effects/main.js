import { lifecycle } from './lifecycle.js';

/** Header, menus, reveal animations, counters, accordions, tabs, forms, modal. */
export default function initMain() {
  return lifecycle((life) => {
    const { setInterval, setTimeout, requestAnimationFrame, IntersectionObserver, ResizeObserver } = life;

    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Preloader */
    const done = () => document.body.classList.add('loaded');
    if (document.readyState === 'complete') setTimeout(done, 150);
    else window.addEventListener('load', () => setTimeout(done, 250));
    setTimeout(done, 2500);

    /* Header: scrolled state + hide on scroll down */
    const header = $('.site-header');
    const progress = $('.scroll-progress');
    const toTop = $('.to-top');
    const ring = toTop && $('circle', toTop);
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - innerHeight;
      const p = h > 0 ? y / h : 0;
      header.classList.toggle('scrolled', y > 20);
      header.classList.toggle('hide', y > 500 && y > lastY && !document.body.classList.contains('menu-open'));
      lastY = y;
      if (progress) progress.style.width = p * 100 + '%';
      if (toTop) {
        toTop.classList.toggle('show', y > 600);
        if (ring) ring.style.strokeDashoffset = 151 - 151 * p;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* Nav hover indicator */
    const navUl = $('.nav'),
      ind = $('.nav-ind');
    if (navUl && ind) {
      $$('.nav > li > a.nl').forEach((a) =>
        a.addEventListener('mouseenter', () => {
          const mb = a.closest('.mainbar').getBoundingClientRect(),
            r = a.getBoundingClientRect();
          ind.style.left = r.left - mb.left + 'px';
          ind.style.width = a.offsetWidth + 'px';
          ind.style.opacity = 1;
        }),
      );
      navUl.addEventListener('mouseleave', () => {
        ind.style.opacity = 0;
      });
    }

    /* Mega menu live preview */
    $$('.mm').forEach((mm) => {
      const pv = $('.mm-pv', mm);
      if (!pv) return;
      const items = $$('.mm-item', mm);
      items.forEach((it) =>
        it.addEventListener('mouseenter', () => {
          items.forEach((x) => x.classList.toggle('on', x === it));
          pv.href = it.getAttribute('href');
          $('.pv-title', pv).textContent = it.dataset.title;
          $('.pv-desc', pv).textContent = it.dataset.desc;
          $('.pv-ico', pv).innerHTML = $('.mi', it).innerHTML;
          pv.classList.remove('swap');
          void pv.offsetWidth;
          pv.classList.add('swap');
        }),
      );
      if (items[0]) items[0].classList.add('on');
    });

    /* Mobile menu */
    const burger = $('.burger');
    burger &&
      burger.addEventListener('click', () => {
        const open = document.body.classList.toggle('menu-open');
        burger.setAttribute('aria-expanded', open);
      });
    $$('.m-group > button').forEach((b) => b.addEventListener('click', () => b.parentElement.classList.toggle('open')));
    $$('.mobile-nav a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

    /* Reveal on scroll */
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    $$('[data-reveal], .timeline, .result-card, .alt-visual').forEach((el) => io.observe(el));

    /* Stagger children */
    $$('[data-stagger]').forEach((group) => {
      $$(':scope > *', group).forEach((c, i) => {
        if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', '');
        c.style.setProperty('--d', i * 90);
        io.observe(c);
      });
    });

    /* Counters */
    const fmt = (n, dec) => (dec ? n.toFixed(dec) : Math.round(n).toLocaleString('en-IN'));
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          cio.unobserve(el);
          const end = parseFloat(el.dataset.count);
          const dec = (el.dataset.count.split('.')[1] || '').length;
          if (reduce) {
            el.textContent = fmt(end, dec);
            return;
          }
          const t0 = performance.now(),
            dur = 1800;
          const step = (t) => {
            const k = Math.min((t - t0) / dur, 1);
            const ease = 1 - Math.pow(1 - k, 4);
            el.textContent = fmt(end * ease, dec);
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.5 },
    );
    $$('[data-count]').forEach((el) => cio.observe(el));

    /* Rotating word */
    $$('.word-rotate').forEach((w) => {
      const words = $$('span', w);
      if (words.length < 2) return;
      let i = 0;
      words[0].classList.add('on');
      setInterval(() => {
        const cur = words[i];
        cur.classList.remove('on');
        cur.classList.add('out');
        setTimeout(() => cur.classList.remove('out'), 700);
        i = (i + 1) % words.length;
        words[i].classList.add('on');
      }, 2600);
    });

    /* Accordion */
    $$('.acc-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        const group = item.parentElement;
        const open = item.classList.contains('open');
        $$('.acc-item', group).forEach((i) => {
          i.classList.remove('open');
          $('.acc-btn', i).setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      }),
    );

    /* Tilt (hero dashboard) */
    if (!reduce && matchMedia('(hover:hover)').matches) {
      $$('[data-tilt]').forEach((el) => {
        const box = el.parentElement;
        box.addEventListener('mousemove', (e) => {
          const r = box.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        });
        box.addEventListener('mouseleave', () => (el.style.transform = ''));
      });
      /* Cursor glow */
      const glow = $('.cursor-glow');
      if (glow)
        window.addEventListener(
          'mousemove',
          (e) => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
          },
          { passive: true },
        );
      /* Magnetic buttons */
      $$('.btn-dark, .btn-red').forEach((b) => {
        b.addEventListener('mousemove', (e) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px, ${(e.clientY - r.top - r.height / 2) * 0.25 - 2}px)`;
        });
        b.addEventListener('mouseleave', () => (b.style.transform = ''));
      });
    }

    /* Testimonials slider */
    $$('.testi-wrap').forEach((w) => {
      const track = $('.testi-track', w);
      const by = () => track.firstElementChild.getBoundingClientRect().width + 24;
      $$('.prev', w.parentElement).forEach((b) =>
        b.addEventListener('click', () => track.scrollBy({ left: -by(), behavior: 'smooth' })),
      );
      $$('.next', w.parentElement).forEach((b) =>
        b.addEventListener('click', () => track.scrollBy({ left: by(), behavior: 'smooth' })),
      );
    });

    /* Sticky nav highlight */
    const sn = $$('.sticky-nav a');
    if (sn.length) {
      const sio = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting)
              sn.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
          }),
        { rootMargin: '-40% 0px -55% 0px' },
      );
      sn.forEach((a) => {
        const t = $(a.getAttribute('href'));
        t && sio.observe(t);
      });
    }

    /* Tabs */
    $$('[data-tabs]').forEach((t) => {
      const btns = $$('[data-tab]', t),
        panels = $$('.tab-panel', t);
      btns.forEach((b) =>
        b.addEventListener('click', () => {
          btns.forEach((x) => x.classList.toggle('on', x === b));
          panels.forEach((p) => p.classList.toggle('on', p.id === b.dataset.tab));
        }),
      );
    });

    /* Job filters + accordion */
    $$('.job-head').forEach((h) =>
      h.addEventListener('click', (e) => {
        if (e.target.closest('[data-apply]')) return;
        h.parentElement.classList.toggle('open');
      }),
    );
    $$('[data-filter]').forEach((b) =>
      b.addEventListener('click', () => {
        $$('[data-filter]').forEach((x) => x.classList.toggle('on', x === b));
        const f = b.dataset.filter;
        $$('.job').forEach((j) => j.classList.toggle('hidden', f !== 'all' && j.dataset.dept !== f));
      }),
    );

    /* Modal */
    const modal = $('#applyModal');
    const openModal = (role) => {
      if (!modal) return;
      const sel = $('select[name="position"]', modal);
      if (sel && role) sel.value = role;
      const card = $('.form-card', modal);
      card.classList.remove('done');
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const closeModal = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    };
    $$('[data-apply]').forEach((b) =>
      b.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(b.dataset.apply);
      }),
    );
    if (modal) {
      $('.modal-close', modal).addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
      });
    }

    /* Booking: preselect type from URL + min date */
    const params = new URLSearchParams(location.search);
    const type = params.get('type');
    if (type) {
      const r = $(`input[name="meeting_type"][value="${type}"]`);
      if (r) r.checked = true;
    }
    $$('input[type="date"]').forEach((d) => {
      d.min = new Date().toISOString().split('T')[0];
    });

    /* Forms */
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRe = /^[+()\d\s-]{8,18}$/;
    $$('form[data-form]').forEach((form) => {
      form.setAttribute('novalidate', '');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        let ok = true;
        $$('.field', form).forEach((f) => {
          const inp = $('input, textarea, select', f);
          if (!inp) return;
          const v = (inp.value || '').trim();
          let bad = false;
          if (inp.required && !v) bad = true;
          else if (v && inp.type === 'email' && !emailRe.test(v)) bad = true;
          else if (v && inp.type === 'tel' && !phoneRe.test(v)) bad = true;
          else if (v && inp.type === 'date' && inp.min && v < inp.min) bad = true; // no past dates
          f.classList.toggle('err', bad);
          if (bad) ok = false;
        });
        const consent = $('input[name="consent"]', form);
        if (consent && !consent.checked) {
          ok = false;
          consent.closest('.consent').style.color = 'var(--red)';
        } else if (consent) consent.closest('.consent').style.color = '';
        if (!ok) {
          const first = $('.field.err', form);
          first && first.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }

        const btn = $('button[type="submit"]', form);
        const label = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = 'Sending…';
        const err = $('.form-error', form);
        if (err) err.style.display = 'none';
        try {
          const res = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' },
          });
          if (!res.ok) throw new Error();
          form.closest('.form-card').classList.add('done');
          form.reset();
        } catch (_) {
          if (err) err.style.display = 'block';
        } finally {
          btn.disabled = false;
          btn.innerHTML = label;
        }
      });
      $$('input, textarea, select', form).forEach((i) =>
        i.addEventListener('input', () => i.closest('.field') && i.closest('.field').classList.remove('err')),
      );
    });

    /* Chat animation (products) */
    const chat = $('.ph-body');
    if (chat) {
      const bubbles = $$('.bubble', chat);
      const run = () => {
        bubbles.forEach((b) => b.classList.remove('show'));
        bubbles.forEach((b, i) => setTimeout(() => b.classList.add('show'), 500 + i * 1100));
      };
      run();
      setInterval(run, 500 + bubbles.length * 1100 + 3000);
    }

    /* Footer newsletter */
    $$('form.newsletter').forEach((f) =>
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const b = $('button', f);
        b.textContent = 'Subscribed ✓';
        fetch(f.action, { method: 'POST', body: new FormData(f) }).catch(() => {});
      }),
    );

    /* Year */
    $$('[data-year]').forEach((y) => (y.textContent = new Date().getFullYear()));
  });
}
