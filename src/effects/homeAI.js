import { lifecycle } from './lifecycle.js';

/** 3D CSS blocks, hero motion, hub lines, panels, charts, sliders, globe, cursor. */
export default function initHomeAI() {
  return lifecycle((life) => {
    const { setInterval, setTimeout, requestAnimationFrame, IntersectionObserver, ResizeObserver } = life;

    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: innerWidth / 2, y: innerHeight / 2, active: false };
    addEventListener(
      'pointermove',
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      },
      { passive: true },
    );

    /* ---------- Icon SVGs for cube faces ---------- */
    const ICON = {
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
      code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
      palette:
        '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.8 1.6-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1a1.6 1.6 0 0 1 1.7-1.7h2c3 0 5.5-2.5 5.5-5.5C22 6 17.5 2 12 2z"/>',
      users:
        '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
      news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>',
      layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    };
    const svg = (n) =>
      `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[n] || ''}</svg>`;

    /* ---------- Build cube faces ---------- */
    $$('.cube').forEach((c) => {
      const label = c.dataset.label || '',
        icon = c.dataset.icon;
      const front = icon ? svg(icon) : label;
      const side = front; // same text / icon on every face
      c.innerHTML = `<div class="ci"><div class="f fr">${front}</div><div class="f bk">${side}</div><div class="f rt">${side}</div><div class="f lt">${side}</div><div class="f tp">${side}</div><div class="f bt">${side}</div></div>`;
    });

    /* ---------- Draw loop helper (pauses off-screen) ---------- */
    function loop(el, draw) {
      let vis = false,
        raf = 0;
      new IntersectionObserver(([e]) => {
        vis = e.isIntersecting;
        if (vis && !raf) raf = requestAnimationFrame(tick);
      }).observe(el);
      function tick(t) {
        if (!life.alive) return;
        raf = 0;
        if (!vis) return;
        draw(t);
        if (!reduce) raf = requestAnimationFrame(tick);
      }
      if (reduce) requestAnimationFrame((t) => draw(t));
    }
    function fit(cv) {
      const r = cv.getBoundingClientRect();
      cv.width = Math.max(1, r.width * DPR);
      cv.height = Math.max(1, r.height * DPR);
      return r;
    }

    /* =========================================================
     1. HERO: split text, rotating word, 3D blocks follow mouse
     ========================================================= */
    let ci = 0;
    $$('[data-split]').forEach((el) => {
      el.innerHTML = el.textContent
        .split(' ')
        .map(
          (w) =>
            `<span class="wd">${w
              .split('')
              .map((ch) => `<span class="ch" style="--c:${ci++}">${ch}</span>`)
              .join('')}</span>`,
        )
        .join(' ');
    });
    const rotWords = $$('.rot b');
    if (rotWords.length) {
      let i = 0;
      rotWords[0].classList.add('on');
      setInterval(() => {
        const cur = rotWords[i];
        cur.classList.remove('on');
        cur.classList.add('out');
        setTimeout(() => cur.classList.remove('out'), 700);
        i = (i + 1) % rotWords.length;
        rotWords[i].classList.add('on');
      }, 2400);
    }

    const scene = $('#heroScene'),
      stage = $('#heroStage');
    if (scene && stage) {
      let rx = -24,
        ry = -40,
        trx = -24,
        tryy = -40,
        auto = 0,
        drag = null;
      scene.addEventListener('pointerdown', (e) => {
        drag = { x: e.clientX, y: e.clientY };
      });
      addEventListener('pointerup', () => {
        drag = null;
      });
      addEventListener(
        'pointermove',
        (e) => {
          if (drag) {
            tryy += (e.clientX - drag.x) * 0.5;
            trx -= (e.clientY - drag.y) * 0.3;
            drag = { x: e.clientX, y: e.clientY };
            trx = Math.max(-60, Math.min(10, trx));
          }
        },
        { passive: true },
      );
      const cubes = $$('.cube', stage);
      loop(scene, () => {
        if (!drag && mouse.active) {
          const nx = mouse.x / innerWidth - 0.5,
            ny = mouse.y / innerHeight - 0.5;
          tryy = -40 + nx * 50 + auto;
          trx = -24 - ny * 22;
        } else if (!drag) {
          auto += 0.15;
          tryy = -40 + Math.sin(auto / 40) * 25;
        }
        rx += (trx - rx) * 0.07;
        ry += (tryy - ry) * 0.07;
        stage.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        stage.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        // blocks near the cursor pop up
        if (fine)
          cubes.forEach((c) => {
            const r = c.getBoundingClientRect();
            const d = Math.hypot(r.left + r.width / 2 - mouse.x, r.top + r.height / 2 - mouse.y);
            c.classList.toggle('pop', d < 90);
          });
      });
      if (fine) {
        const chips = $$('.chip3', scene);
        addEventListener(
          'pointermove',
          () => {
            const nx = mouse.x / innerWidth - 0.5,
              ny = mouse.y / innerHeight - 0.5;
            chips.forEach((c, i) => {
              const d = (i + 1) * 14;
              c.style.translate = `${-nx * d}px ${-ny * d}px`;
            });
          },
          { passive: true },
        );
      }
    }

    /* Hero network canvas (light) */
    const net = $('#heroNet');
    if (net) {
      const ctx = net.getContext('2d');
      let W,
        H,
        P = [];
      const build = () => {
        const r = fit(net);
        W = r.width;
        H = r.height;
        const n = Math.min(110, Math.round((W * H) / 13000));
        P = Array.from({ length: n }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.6 + 0.6,
          red: Math.random() < 0.18,
        }));
      };
      build();
      new ResizeObserver(build).observe(net);
      loop(net, () => {
        if (document.body.classList.contains('gl-ok')) return;
        const rc = net.getBoundingClientRect(),
          mx = mouse.x - rc.left,
          my = mouse.y - rc.top;
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        ctx.clearRect(0, 0, W, H);
        for (const p of P) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          const dx = p.x - mx,
            dy = p.y - my,
            d = Math.hypot(dx, dy);
          if (mouse.active && d < 140 && d > 0) {
            p.x += (dx / d) * 1.4;
            p.y += (dy / d) * 1.4;
          }
        }
        for (let i = 0; i < P.length; i++) {
          const a = P[i];
          for (let j = i + 1; j < P.length; j++) {
            const b = P[j],
              d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 120) {
              ctx.strokeStyle = `rgba(18,18,22,${(1 - d / 120) * 0.12})`;
              ctx.lineWidth = 0.7;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
          const dm = Math.hypot(a.x - mx, a.y - my);
          if (mouse.active && dm < 190) {
            ctx.strokeStyle = `rgba(227,30,36,${(1 - dm / 190) * 0.55})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
          ctx.fillStyle = a.red || dm < 190 ? 'rgba(227,30,36,.85)' : 'rgba(18,18,22,.35)';
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, 7);
          ctx.fill();
        }
      });
    }

    /* =========================================================
     Kinetic ticker — speed reacts to scroll velocity
     ========================================================= */
    const tracks = $$('.tk-track');
    if (tracks.length && !reduce) {
      let lastY = scrollY,
        vel = 0;
      const pos = tracks.map(() => 0);
      (function tk() {
        const dy = scrollY - lastY;
        lastY = scrollY;
        vel += (dy - vel) * 0.1;
        tracks.forEach((t, i) => {
          const dir = +t.dataset.speed,
            half = t.scrollWidth / 2;
          pos[i] -= dir * (1 + Math.abs(vel) * 0.35);
          if (pos[i] <= -half) pos[i] += half;
          if (pos[i] > 0) pos[i] -= half;
          t.style.transform = `translateX(${pos[i]}px) skewX(${Math.max(-12, Math.min(12, -vel * 0.6))}deg)`;
        });
        requestAnimationFrame(tk);
      })();
    }

    /* =========================================================
     2. Strategy hub — connector lines with travelling pulses
     ========================================================= */
    const hub = $('#hub');
    if (hub) {
      const svgEl = $('.hub-lines', hub),
        core = $('.hub-core', hub),
        boxes = $$('.sbox', hub);
      const NS = 'http://www.w3.org/2000/svg';
      const draw = () => {
        if (innerWidth <= 1100) return;
        const h = hub.getBoundingClientRect(),
          c = core.getBoundingClientRect();
        const cx = c.left + c.width / 2 - h.left,
          cy = c.top + c.height / 2 - h.top;
        svgEl.setAttribute('viewBox', `0 0 ${h.width} ${h.height}`);
        svgEl.innerHTML = '';
        boxes.forEach((b, i) => {
          const r = b.getBoundingClientRect(),
            left = r.left < c.left;
          const x = (left ? r.right : r.left) - h.left,
            y = r.top + r.height / 2 - h.top;
          const ex = cx + (left ? -70 : 70);
          const d = `M${x},${y} C${(x + ex) / 2},${y} ${(x + ex) / 2},${cy} ${ex},${cy}`;
          const p = document.createElementNS(NS, 'path');
          p.setAttribute('d', d);
          p.id = 'hl' + i;
          svgEl.appendChild(p);
          const dot = document.createElementNS(NS, 'circle');
          dot.setAttribute('r', '4');
          const am = document.createElementNS(NS, 'animateMotion');
          am.setAttribute('dur', 2.2 + i * 0.25 + 's');
          am.setAttribute('repeatCount', 'indefinite');
          am.setAttribute('keyPoints', left ? '0;1' : '1;0');
          am.setAttribute('keyTimes', '0;1');
          am.setAttribute('calcMode', 'linear');
          const mp = document.createElementNS(NS, 'mpath');
          mp.setAttribute('href', '#hl' + i);
          am.appendChild(mp);
          dot.appendChild(am);
          svgEl.appendChild(dot);
          b.onmouseenter = () => p.classList.add('on');
          b.onmouseleave = () => p.classList.remove('on');
        });
      };
      addEventListener('load', draw);
      new ResizeObserver(draw).observe(hub);
      setTimeout(draw, 1200);
    }

    /* =========================================================
     3. Services — horizontal scroll with 3D card rotation
     ========================================================= */
    const hs = $('#services'),
      track = $('#hsTrack'),
      hsBar = $('.hs-progress i');
    if (hs && track) {
      const cards = $$('.scard', track);
      const size = () => {
        if (innerWidth <= 980) {
          hs.style.height = '';
          return;
        }
        hs.style.height = track.scrollWidth - innerWidth + $('.hs-sticky', hs).offsetHeight + 'px';
      };
      size();
      addEventListener('resize', size);
      addEventListener('load', size);
      const onS = () => {
        if (innerWidth <= 980) return;
        const stick = $('.hs-sticky', hs),
          top = parseFloat(getComputedStyle(stick).top) || 0;
        const max = hs.offsetHeight - stick.offsetHeight,
          p = Math.min(1, Math.max(0, (scrollY + top - hs.offsetTop) / max));
        const shift = (track.scrollWidth - innerWidth) * p;
        track.style.transform = `translateX(${-shift}px)`;
        if (hsBar) hsBar.style.width = p * 100 + '%';
        const mid = innerWidth / 2;
        cards.forEach((c) => {
          if (c.matches(':hover')) return;
          const r = c.getBoundingClientRect(),
            off = (r.left + r.width / 2 - mid) / innerWidth;
          c.style.transform = `rotateY(${off * -28}deg) translateZ(${-Math.abs(off) * 120}px)`;
        });
      };
      addEventListener('scroll', onS, { passive: true });
      onS();
    }

    /* =========================================================
     Spotlight + tilt
     ========================================================= */
    $$('.sbox, .scard, .tb, .cta3').forEach((el) =>
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', e.clientX - r.left + 'px');
        el.style.setProperty('--my', e.clientY - r.top + 'px');
      }),
    );
    if (fine && !reduce) {
      $$('.tilt, .scard').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(1000px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.02)`;
        });
        el.addEventListener('pointerleave', () => {
          el.style.transform = '';
        });
      });
    }

    /* =========================================================
     5. Light data globe
     ========================================================= */
    const gc = $('#lightGlobe');
    if (gc) {
      const ctx = gc.getContext('2d');
      let W, H;
      const N = innerWidth < 640 ? 280 : 420,
        pts = [],
        g = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2,
          r = Math.sqrt(1 - y * y),
          th = g * i;
        pts.push({
          x: Math.cos(th) * r,
          y,
          z: Math.sin(th) * r,
          hot: Math.random() < 0.14,
          ph: Math.random() * 6,
          glow: 0,
        });
      }
      const edges = [],
        adj = pts.map(() => []),
        seen = new Set();
      pts.forEach((a, i) => {
        const d = pts
          .map((b, j) => [(a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2, j])
          .sort((p, q) => p[0] - q[0]);
        for (let k = 1; k <= 3; k++) {
          const j = d[k][1],
            key = Math.min(i, j) + '-' + Math.max(i, j);
          if (!seen.has(key)) {
            seen.add(key);
            edges.push([i, j]);
            adj[i].push(j);
            adj[j].push(i);
          }
        }
      });
      const sig = Array.from({ length: 36 }, () => {
        const a = (Math.random() * N) | 0;
        return { a, b: adj[a][0], t: Math.random(), v: 0.015 + Math.random() * 0.02 };
      });
      let rot = 0,
        tilt = -0.3,
        vel = 0.004,
        drag = null;
      gc.addEventListener('pointerdown', (e) => {
        drag = e.clientX;
        gc.setPointerCapture(e.pointerId);
      });
      gc.addEventListener('pointermove', (e) => {
        if (drag !== null) {
          vel = (e.clientX - drag) * 0.001;
          drag = e.clientX;
        }
      });
      gc.addEventListener('pointerup', () => {
        drag = null;
      });
      const rs = () => {
        const r = fit(gc);
        W = r.width;
        H = r.height;
      };
      rs();
      new ResizeObserver(rs).observe(gc);
      loop(gc, (t) => {
        const rc = gc.getBoundingClientRect(),
          mx = mouse.x - rc.left,
          my = mouse.y - rc.top;
        const cx = W / 2,
          cy = H / 2,
          R = Math.min(W, H) * 0.4,
          cam = 2.8;
        if (drag === null) vel += (0.004 - vel) * 0.03;
        rot += vel;
        tilt += ((mouse.y / innerHeight - 0.5) * 0.6 - 0.25 - tilt) * 0.03;
        const cY = Math.cos(rot),
          sY = Math.sin(rot),
          cX = Math.cos(tilt),
          sX = Math.sin(tilt);
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const bg = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.3);
        bg.addColorStop(0, 'rgba(227,30,36,.10)');
        bg.addColorStop(1, 'rgba(227,30,36,0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.3, 0, 7);
        ctx.fill();
        for (const p of pts) {
          let x = p.x * cY - p.z * sY,
            z = p.x * sY + p.z * cY,
            y = p.y;
          const y2 = y * cX - z * sX;
          z = y * sX + z * cX;
          y = y2;
          const k = cam / (cam - z);
          let sx = cx + x * R * k,
            sy = cy + y * R * k;
          p.glow *= 0.9;
          const dx = sx - mx,
            dy = sy - my,
            d = Math.hypot(dx, dy);
          if (mouse.active && d < 110) {
            const f = 1 - d / 110;
            sx += (dx / (d || 1)) * f * 18;
            sy += (dy / (d || 1)) * f * 18;
            p.glow = Math.max(p.glow, f);
          }
          p.sx = sx;
          p.sy = sy;
          p.sz = z;
        }
        for (const [i, j] of edges) {
          const a = pts[i],
            b = pts[j],
            dep = ((a.sz + b.sz) / 2 + 1) / 2,
            gl = Math.max(a.glow, b.glow);
          ctx.strokeStyle = gl > 0.05 ? `rgba(227,30,36,${0.3 + gl * 0.6})` : `rgba(18,18,22,${dep * dep * 0.2})`;
          ctx.lineWidth = gl > 0.05 ? 1 + gl : 0.7;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
        for (const p of pts) {
          const dep = (p.sz + 1) / 2,
            pulse = p.hot ? (Math.sin(t * 0.003 + p.ph) + 1) / 2 : 0,
            r = 0.7 + dep * 1.8 + p.glow * 2 + pulse;
          ctx.fillStyle =
            p.hot || p.glow > 0.1 ? `rgba(227,30,36,${0.4 + dep * 0.6})` : `rgba(18,18,22,${0.12 + dep * 0.6})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r, 0, 7);
          ctx.fill();
        }
        for (const s of sig) {
          s.t += s.v;
          if (s.t >= 1) {
            s.a = s.b;
            const nb = adj[s.a];
            s.b = nb[(Math.random() * nb.length) | 0];
            s.t = 0;
          }
          const a = pts[s.a],
            b = pts[s.b],
            dep = ((a.sz + b.sz) / 2 + 1) / 2;
          if (dep < 0.4) continue;
          const x = a.sx + (b.sx - a.sx) * s.t,
            y = a.sy + (b.sy - a.sy) * s.t;
          ctx.fillStyle = `rgba(227,30,36,${dep * 0.25})`;
          ctx.beginPath();
          ctx.arc(x, y, 6, 0, 7);
          ctx.fill();
          ctx.fillStyle = 'rgba(227,30,36,1)';
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, 7);
          ctx.fill();
        }
      });
    }

    /* =========================================================
     6. Process — blocks stack as steps scroll into view
     ========================================================= */
    const steps = $$('.step'),
      stepsWrap = $('.steps'),
      procNum = $('#procNum'),
      procRing = $('#procRing'),
      pms = $$('.pm');
    if (steps.length) {
      const set = (n) => {
        steps.forEach((s) => s.classList.toggle('on', +s.dataset.step === n));
        pms.forEach((p) => p.classList.toggle('on', +p.dataset.step === n));
        if (procNum) procNum.textContent = String(n).padStart(2, '0');
        if (procRing) procRing.style.strokeDashoffset = 100 - (n / steps.length) * 100;
        stepsWrap.style.setProperty('--fill', ((n - 1) / (steps.length - 1)) * 100 + '%');
      };
      const sio = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) set(+e.target.dataset.step);
          }),
        { rootMargin: '-45% 0px -45% 0px' },
      );
      steps.forEach((s) => sio.observe(s));
      set(1);
    }

    /* Highlights: tabs + image stage */
    const sp2 = $('#sp2');
    if (sp2) {
      const tabs = $$('.sp2-tab', sp2),
        cards = $$('.sp2-card', sp2);
      let cur = 0,
        timer;
      const show = (i) => {
        cur = i;
        tabs.forEach((t, k) => {
          t.classList.toggle('on', k === i);
        });
        cards.forEach((c, k) => c.classList.toggle('on', k === i));
        const bar = $('.t-bar i', tabs[i]);
        if (bar) {
          bar.style.animation = 'none';
          void bar.offsetWidth;
          bar.style.animation = '';
        }
        if (innerWidth <= 1100) tabs[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      };
      tabs.forEach((t, i) =>
        t.addEventListener('click', () => {
          show(i);
          restart();
        }),
      );
      const restart = () => {
        clearInterval(timer);
        if (!reduce)
          timer = setInterval(() => {
            if (!sp2.classList.contains('paused')) show((cur + 1) % tabs.length);
          }, 6000);
      };
      $('.sp2-stage', sp2).addEventListener('mouseenter', () => sp2.classList.add('paused'));
      $('.sp2-stage', sp2).addEventListener('mouseleave', () => sp2.classList.remove('paused'));
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          show(cur);
          restart();
        } else clearInterval(timer);
      }).observe(sp2);
    }

    /* Before vs After */
    const ba = $('#ba');
    if (ba) {
      const btns = $$('.ba-toggle button', ba),
        knob = $('.ba-knob', ba);
      let userSet = false;
      const mode = (m) => {
        ba.dataset.mode = m;
        btns.forEach((b) => b.classList.toggle('on', b.dataset.mode === m));
        const on = btns.find((b) => b.dataset.mode === m);
        knob.style.left = on.offsetLeft + 'px';
        knob.style.width = on.offsetWidth + 'px';
      };
      btns.forEach((b) =>
        b.addEventListener('click', () => {
          userSet = true;
          mode(b.dataset.mode);
        }),
      );
      mode('before');
      addEventListener('resize', () => mode(ba.dataset.mode));
      new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting && !ba.classList.contains('in-view')) {
            ba.classList.add('in-view');
            setTimeout(() => {
              if (!userSet) mode('after');
            }, 2200);
          }
        },
        { threshold: 0.35 },
      ).observe(ba);
    }

    /* Testimonials slider */
    const tst = $('.tst-main');
    if (tst) {
      const sl = $$('.tsl', tst),
        dots = $$('.tst-nav button', tst);
      let ti = 0,
        tt;
      const go = (i) => {
        ti = i;
        sl.forEach((s, k) => s.classList.toggle('on', k === i));
        dots.forEach((d, k) => {
          d.classList.toggle('on', k === i);
          const b = $('i', d);
          b.style.animation = 'none';
          void b.offsetWidth;
          b.style.animation = '';
        });
      };
      const auto = () => {
        clearInterval(tt);
        if (!reduce) tt = setInterval(() => go((ti + 1) % sl.length), 6000);
      };
      dots.forEach((d, i) =>
        d.addEventListener('click', () => {
          go(i);
          auto();
        }),
      );
      go(0);
      auto();
    }

    /* =========================================================
     7. 3D ring carousel
     ========================================================= */
    const ringScene = $('#ringScene'),
      ring = $('#ring');
    if (ring) {
      const items = $$('.rcard', ring),
        n = items.length;
      let ang = 0,
        spd = 0.12,
        drag = null,
        R = 0;
      const layout = () => {
        const w = items[0].offsetWidth;
        R = Math.round((w / 2 + 20) / Math.tan(Math.PI / n));
        items.forEach((c, i) => {
          c.style.transform = `rotateY(${(i * 360) / n}deg) translateZ(${R}px)`;
        });
      };
      layout();
      addEventListener('resize', layout);
      ringScene.addEventListener('pointerdown', (e) => {
        drag = e.clientX;
        ringScene.setPointerCapture(e.pointerId);
      });
      ringScene.addEventListener('pointermove', (e) => {
        if (drag !== null) {
          spd = (e.clientX - drag) * 0.25;
          drag = e.clientX;
        }
      });
      ringScene.addEventListener('pointerup', () => {
        drag = null;
      });
      loop(ringScene, () => {
        if (drag === null) {
          let target = 0.12;
          if (fine && mouse.active) {
            const r = ringScene.getBoundingClientRect();
            if (mouse.y > r.top && mouse.y < r.bottom) target = (mouse.x / innerWidth - 0.5) * 1.2;
          }
          spd += (target - spd) * 0.04;
        }
        ang += spd;
        ring.style.transform = `translateZ(${-R}px) rotateX(-6deg) rotateY(${ang}deg)`;
      });
    }

    /* =========================================================
     8. CTA waves
     ========================================================= */
    const cw = $('#ctaWaves');
    if (cw) {
      const ctx = cw.getContext('2d');
      let W,
        H,
        ex = 0.5,
        ey = 0.5;
      const rs = () => {
        const r = fit(cw);
        W = r.width;
        H = r.height;
      };
      rs();
      new ResizeObserver(rs).observe(cw);
      loop(cw, (t) => {
        if (document.body.classList.contains('gl-waves-ok')) return;
        const rc = cw.getBoundingClientRect();
        ex += ((mouse.x - rc.left) / W - ex) * 0.06;
        ey += ((mouse.y - rc.top) / H - ey) * 0.06;
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        ctx.clearRect(0, 0, W, H);
        for (let l = 0; l < 8; l++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 8) {
            const nx = x / W,
              pull = Math.exp(-((nx - ex) ** 2) / 0.025) * (Math.min(1, Math.max(0, ey)) - 0.5) * H * 0.7;
            const y = H * (0.3 + l * 0.065) + Math.sin(nx * 6 + t * 0.0012 + l * 0.6) * 20 + pull;
            x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.strokeStyle = l % 2 ? 'rgba(255,255,255,.08)' : `rgba(255,70,76,${0.18 + l * 0.03})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });
    }

    /* =========================================================
     Spotlight expanding panels
     ========================================================= */
    const sp = $('#spotPanels');
    if (sp) {
      const panels = $$('.sp', sp);
      let idx = 0,
        user = false,
        timer;
      const show = (i) => {
        idx = i;
        panels.forEach((p, k) => p.classList.toggle('on', k === i));
      };
      panels.forEach((p, i) => {
        p.addEventListener(fine ? 'mouseenter' : 'click', () => {
          user = true;
          show(i);
        });
        p.addEventListener('focus', () => {
          user = true;
          show(i);
        });
      });
      const auto = () => {
        timer = setInterval(() => {
          if (!user) show((idx + 1) % panels.length);
        }, 4200);
      };
      new IntersectionObserver(([e]) => {
        clearInterval(timer);
        if (e.isIntersecting && !reduce) auto();
      }).observe(sp);
      sp.addEventListener('mouseleave', () => {
        user = false;
      });
      const openHash = () => {
        const k = panels.findIndex((p) => '#' + p.id === location.hash);
        if (k > -1) {
          user = true;
          show(k);
        }
      };
      openHash();
      addEventListener('hashchange', openHash);
    }

    /* Client logos: show the client's name until its logo file is added */
    $$('.lg-tile img').forEach((img) => {
      const miss = () => img.closest('.lg-tile').classList.add('noimg');
      if (img.complete && !img.naturalWidth) miss();
      img.addEventListener('error', miss);
    });

    /* =========================================================
     Section rail
     ========================================================= */
    const rail = $('.rail');
    if (rail) {
      const dots = $$('a', rail),
        fill = $('.rail-line i', rail);
      const secs = dots.map((a) => $(a.getAttribute('href')));
      const upd = () => {
        rail.classList.toggle('show', scrollY > innerHeight * 0.4);
        let cur = 0;
        secs.forEach((s, i) => {
          if (s && s.getBoundingClientRect().top < innerHeight * 0.5) cur = i;
        });
        dots.forEach((d, i) => {
          d.classList.toggle('on', i === cur);
          d.classList.toggle('done', i < cur);
        });
        fill.style.height = (cur / (dots.length - 1)) * 100 + '%';
      };
      addEventListener('scroll', upd, { passive: true });
      upd();
    }

    /* =========================================================
     Custom cursor
     ========================================================= */
    const dot = $('.cursor-dot'),
      ringC = $('.cursor-ring');
    if (dot && fine && !reduce) {
      document.body.classList.add('has-cursor');
      let rx = mouse.x,
        ry = mouse.y;
      (function f() {
        dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
        rx += (mouse.x - rx) * 0.18;
        ry += (mouse.y - ry) * 0.18;
        ringC.style.transform = `translate(${rx}px,${ry}px)`;
        requestAnimationFrame(f);
      })();
      document.addEventListener('pointerover', (e) =>
        ringC.classList.toggle(
          'big',
          !!e.target.closest('a, button, .sbox, .tb, .scard, .h3-scene, .ring-scene, .globe-box'),
        ),
      );
    }
  });
}
