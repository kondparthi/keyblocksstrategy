import { lifecycle } from './lifecycle.js';
import * as THREE from 'three';

/** WebGL hero (3D key blocks + AI particle waves) and CTA wave shader, via Three.js. */
export default function initWebGL() {
  return lifecycle((life) => {
    const { setInterval, setTimeout, requestAnimationFrame, IntersectionObserver, ResizeObserver } = life;

    /* Rounded cube: subdivided box with corners pushed onto a sphere of radius r */
    function roundedBox(size, r, seg) {
      const g = new THREE.BoxGeometry(size, size, size, seg, seg, seg);
      const p = g.attributes.position,
        v = new THREE.Vector3(),
        c = new THREE.Vector3(),
        inner = size / 2 - r;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        c.set(
          Math.max(-inner, Math.min(inner, v.x)),
          Math.max(-inner, Math.min(inner, v.y)),
          Math.max(-inner, Math.min(inner, v.z)),
        );
        v.sub(c);
        if (v.lengthSq() > 0) v.normalize().multiplyScalar(r);
        v.add(c);
        p.setXYZ(i, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      return g;
    }
    /* Soft studio environment for reflections (no external files) */
    function studioEnv(renderer) {
      const s = new THREE.Scene();
      s.add(
        new THREE.Mesh(
          new THREE.BoxGeometry(12, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0x9a9aa2, side: THREE.BackSide }),
        ),
      );
      const panel = (w, h, x, y, z, k) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }),
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        s.add(m);
      };
      panel(6, 3, 0, 5.5, 1, 5);
      panel(3, 4, -5.5, 1, 2, 2.6);
      panel(3, 4, 5.5, 1.5, -2, 2.2);
      panel(4, 2, 0, 1, 5.5, 1.6);
      const pm = new THREE.PMREMGenerator(renderer);
      return pm.fromScene(s, 0.04).texture;
    }

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const glOK = (() => {
      try {
        const c = document.createElement('canvas');
        return !!(c.getContext('webgl2') || c.getContext('webgl'));
      } catch (e) {
        return false;
      }
    })();

    if (glOK) {
      const mouse = { x: 0, y: 0, px: -9999, py: -9999, active: false };
      addEventListener(
        'pointermove',
        (e) => {
          mouse.x = (e.clientX / innerWidth) * 2 - 1;
          mouse.y = -((e.clientY / innerHeight) * 2 - 1);
          mouse.px = e.clientX;
          mouse.py = e.clientY;
          mouse.active = true;
        },
        { passive: true },
      );

      const runWhenVisible = (el, frame) => {
        let vis = false,
          raf = 0;
        const tick = (t) => {
          if (!life.alive) return; // page left: never draw on a disposed context
          raf = 0;
          if (!vis) return;
          frame(t * 0.001);
          if (!reduce) raf = requestAnimationFrame(tick);
        };
        new IntersectionObserver(([e]) => {
          vis = e.isIntersecting;
          if (vis && !raf) raf = requestAnimationFrame(tick);
        }).observe(el);
      };

      /* =========================================================
     1. HERO
     ========================================================= */
      const heroCanvas = document.getElementById('glHero');
      if (heroCanvas) {
        try {
          initHero(heroCanvas);
          document.body.classList.add('gl-ok');
        } catch (err) {
          console.warn('WebGL hero disabled:', err);
        }
      }

      function initHero(canvas) {
        const hero = canvas.parentElement;
        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        life.onCleanup(() => {
          renderer.dispose();
          renderer.forceContextLoss();
          document.body.classList.remove('gl-ok');
        });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;

        const scene = new THREE.Scene();
        scene.environment = studioEnv(renderer);

        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.set(0, 1.4, 12);

        scene.add(new THREE.HemisphereLight(0xffffff, 0xe6e1da, 0.9));
        const key = new THREE.DirectionalLight(0xffffff, 1.6);
        key.position.set(5, 9, 7);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xff5a5f, 0.8);
        rim.position.set(-6, 2, -4);
        scene.add(rim);

        /* --- AI particle waves --- */
        const wGeo = new THREE.PlaneGeometry(40, 20, 220, 110);
        wGeo.rotateX(-Math.PI / 2);
        const wMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: {
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(99, 99) },
            uPix: { value: renderer.getPixelRatio() },
            uA: { value: new THREE.Color('#2a2a31') },
            uB: { value: new THREE.Color('#E31E24') },
          },
          vertexShader: `
        uniform float uTime; uniform vec2 uMouse; uniform float uPix;
        varying float vH; varying float vD;
        void main(){
          vec3 p = position;
          float h = sin(p.x*.42 + uTime*.9)*.38 + cos(p.z*.55 + uTime*.7)*.3 + sin((p.x+p.z)*.22 + uTime*.45)*.3;
          float d = distance(p.xz, uMouse);
          h += exp(-d*d*.12) * sin(d*2.2 - uTime*4.5) * .8;
          p.y += h; vH = h;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vD = -mv.z;
          gl_PointSize = (2.0 + max(h, 0.0)*2.6) * uPix * (11.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
          fragmentShader: `
        uniform vec3 uA; uniform vec3 uB; varying float vH; varying float vD;
        void main(){
          vec2 c = gl_PointCoord - .5; float r = length(c); if (r > .5) discard;
          float k = smoothstep(-.1, .9, vH);
          vec3 col = mix(uA, uB, k);
          float a = (1.0 - smoothstep(.3, .5, r)) * (1.0 - smoothstep(13.0, 26.0, vD)) * (.28 + .72*k);
          gl_FragColor = vec4(col, a);
        }`,
        });
        const waves = new THREE.Points(wGeo, wMat);
        waves.position.set(0, -2.9, -3);
        scene.add(waves);

        /* --- 3D key blocks --- */
        const group = new THREE.Group();
        scene.add(group);
        const COLORS = { red: '#E31E24', black: '#17171c', white: '#f4f2ee' };
        const faceTex = (text, bg, fg) => {
          const c = document.createElement('canvas');
          c.width = c.height = 256;
          const x = c.getContext('2d');
          x.fillStyle = bg;
          x.fillRect(0, 0, 256, 256);
          if (text) {
            x.fillStyle = fg;
            x.textAlign = 'center';
            x.textBaseline = 'middle';
            x.font = `800 ${text.length > 3 ? 54 : 78}px "Bricolage Grotesque","DM Sans",Arial,sans-serif`;
            x.fillText(text, 128, 134);
          }
          const t = new THREE.CanvasTexture(c);
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 8;
          return t;
        };
        const mat = (color, map) =>
          new THREE.MeshPhysicalMaterial({
            color: map ? 0xffffff : color,
            map: map || null,
            roughness: 0.32,
            metalness: 0.05,
            clearcoat: 1,
            clearcoatRoughness: 0.2,
          });
        let LAYOUT = [
          [0, 2, 0, 'red', 'AI'],
          [0, 1, 0, 'white', 'SEO'],
          [1, 1, 0, 'black', 'CRM'],
          [0, 1, 1, 'white', ''],
          [0, 0, 0, 'white', ''],
          [1, 0, 0, 'white', 'ADS'],
          [2, 0, 0, 'red', 'PR'],
          [0, 0, 1, 'white', ''],
          [1, 0, 1, 'black', 'WEB'],
          [0, 0, 2, 'white', 'BRAND'],
        ];
        try {
          if (canvas.dataset.blocks) LAYOUT = JSON.parse(canvas.dataset.blocks);
        } catch (e) {}
        const rng = (i) => {
          const v = LAYOUT.map((b) => b[i]);
          return [Math.min(...v), Math.max(...v)];
        };
        const [x0, x1] = rng(0),
          [y0, y1] = rng(1),
          [z0, z1] = rng(2);
        const CX = (x0 + x1) / 2,
          CY = (y0 + y1) / 2,
          CZ = (z0 + z1) / 2;
        const EXT = Math.max(x1 - x0, y1 - y0, z1 - z0) + 1;
        const geo = roundedBox(1, 0.1, 8);
        const S = 1.06,
          blocks = [];
        LAYOUT.forEach(([x, y, z, c, label], i) => {
          const bg = COLORS[c],
            fg = c === 'white' ? '#121216' : '#ffffff';
          const plain = mat(bg);
          const front = label ? mat(bg, faceTex(label, bg, fg)) : plain;
          // material order: +x, -x, +y, -y, +z, -z
          const m = new THREE.Mesh(geo, [plain, plain, plain, plain, front, plain]);
          const base = new THREE.Vector3((x - CX) * S, (y - CY) * S, (z - CZ) * S);
          m.position.copy(base).add(new THREE.Vector3(0, 9, 0));
          m.userData = { base, i, lift: 0, phase: Math.random() * 6.28 };
          group.add(m);
          blocks.push(m);
        });

        // orbit ring of particles
        const ringN = 700,
          rp = new Float32Array(ringN * 3);
        for (let i = 0; i < ringN; i++) {
          const a = Math.random() * Math.PI * 2,
            r = 3.1 + (Math.random() - 0.5) * 0.5;
          rp[i * 3] = Math.cos(a) * r;
          rp[i * 3 + 1] = (Math.random() - 0.5) * 0.25;
          rp[i * 3 + 2] = Math.sin(a) * r;
        }
        const ringGeo = new THREE.BufferGeometry();
        ringGeo.setAttribute('position', new THREE.BufferAttribute(rp, 3));
        const ring = new THREE.Points(
          ringGeo,
          new THREE.PointsMaterial({
            color: 0xe31e24,
            size: 0.045,
            transparent: true,
            opacity: 0.7,
            depthWrite: false,
          }),
        );
        ring.rotation.set(0.45, 0, 0.2);
        group.add(ring);

        // AI core: wireframe icosahedron floating above
        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.42, 1),
          new THREE.MeshBasicMaterial({ color: 0xe31e24, wireframe: true, transparent: true, opacity: 0.75 }),
        );
        core.position.set(-2.3, 2.1, 0.8);
        group.add(core);

        // soft contact shadow
        const sc = document.createElement('canvas');
        sc.width = sc.height = 128;
        const sx = sc.getContext('2d');
        const gr = sx.createRadialGradient(64, 64, 4, 64, 64, 64);
        gr.addColorStop(0, 'rgba(18,18,22,.35)');
        gr.addColorStop(1, 'rgba(18,18,22,0)');
        sx.fillStyle = gr;
        sx.fillRect(0, 0, 128, 128);
        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(6.5, 6.5),
          new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }),
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = (y0 - CY - 0.5) * S - 0.05;
        group.add(shadow);

        /* --- interaction --- */
        const ray = new THREE.Raycaster(),
          ndc = new THREE.Vector2();
        const wavePlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.9),
          hit = new THREE.Vector3();
        let dragX = 0,
          dragY = 0,
          drag = null;
        const layer = document.getElementById('heroScene') || hero;
        layer.addEventListener('pointerdown', (e) => {
          drag = { x: e.clientX, y: e.clientY };
        });
        addEventListener('pointerup', () => {
          drag = null;
        });
        addEventListener(
          'pointermove',
          (e) => {
            if (!drag) return;
            dragX += (e.clientX - drag.x) * 0.008;
            dragY += (e.clientY - drag.y) * 0.004;
            dragY = Math.max(-0.5, Math.min(0.5, dragY));
            drag = { x: e.clientX, y: e.clientY };
          },
          { passive: true },
        );

        let W = 0,
          H = 0,
          mobile = false,
          target = { x: 3.7, y: 0.35, s: 1 };
        const sceneEl = document.getElementById('heroScene');
        const resize = () => {
          W = hero.clientWidth;
          H = hero.clientHeight;
          mobile = W < 980;
          renderer.setSize(W, H, false);
          camera.aspect = W / H;
          camera.position.z = mobile ? 15 : 12;
          camera.updateProjectionMatrix();
          // place the blocks over the (invisible) scene box in the layout
          const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
          const hr = hero.getBoundingClientRect(),
            sr = (sceneEl || hero).getBoundingClientRect();
          const cx = sr.left - hr.left + sr.width / 2,
            cy = sr.top - hr.top + sr.height / 2;
          target.x = ((cx / W) * 2 - 1) * halfH * camera.aspect;
          target.y = camera.position.y + (1 - (cy / H) * 2) * halfH;
          target.s = Math.min(0.92, ((sr.height / H) * 2 * halfH) / (EXT * 1.35 + 0.55));
          group.scale.setScalar(target.s);
        };
        resize();
        new ResizeObserver(resize).observe(hero);
        addEventListener('load', resize);

        const t0 = performance.now() * 0.001;
        let gx = 0,
          gy = 0;
        runWhenVisible(hero, (t) => {
          const el = t - t0;
          wMat.uniforms.uTime.value = el;

          // group placement: right side on desktop, top-centre on mobile
          const tx = target.x,
            ty = target.y;
          group.position.x += (tx - group.position.x) * 0.1;
          group.position.y += (ty - group.position.y) * 0.1;
          gx += ((mouse.active ? mouse.x : Math.sin(el * 0.3) * 0.4) - gx) * 0.05;
          gy += ((mouse.active ? mouse.y : 0) - gy) * 0.05;
          group.rotation.y = -0.75 + gx * 0.55 + dragX + el * 0.05;
          group.rotation.x = 0.32 - gy * 0.18 + dragY;

          // mouse → wave ripple point
          const r = canvas.getBoundingClientRect();
          ndc.set(((mouse.px - r.left) / r.width) * 2 - 1, -(((mouse.py - r.top) / r.height) * 2 - 1));
          ray.setFromCamera(ndc, camera);
          if (ray.ray.intersectPlane(wavePlane, hit)) {
            wMat.uniforms.uMouse.value.set(hit.x - waves.position.x, hit.z - waves.position.z);
          }

          // hover blocks
          const hits = ray.intersectObjects(blocks, false);
          const hovered = hits.length ? hits[0].object : null;
          layer.style.cursor = hovered ? 'pointer' : 'grab';

          blocks.forEach((b) => {
            const u = b.userData,
              delay = u.i * 0.11 + 0.2;
            const k = Math.min(1, Math.max(0, (el - delay) / 0.9));
            const ease = 1 - Math.pow(1 - k, 3) + (k < 1 ? Math.sin(k * Math.PI) * 0.08 : 0);
            u.lift += ((b === hovered ? 0.42 : 0) - u.lift) * 0.15;
            b.position.set(
              u.base.x,
              u.base.y + (1 - ease) * 9 + u.lift + Math.sin(el * 1.4 + u.phase) * 0.04,
              u.base.z,
            );
            b.rotation.y = (1 - ease) * 1.6;
            b.material.forEach?.((m) => {
              m.emissive?.setHex(0xe31e24);
              m.emissiveIntensity = u.lift * 0.35;
            });
          });
          ring.rotation.y = el * 0.25;
          core.rotation.set(el * 0.6, el * 0.8, 0);
          core.position.y = 2.1 + Math.sin(el * 1.2) * 0.15;

          camera.position.x += (gx * 0.6 - camera.position.x) * 0.04;
          camera.lookAt(camera.position.x, camera.position.y, 0);
          renderer.render(scene, camera);
        });
      }

      /* =========================================================
     2. CTA — glowing AI waves (full-screen shader)
     ========================================================= */
      const wavesCanvas = document.getElementById('glWaves');
      if (wavesCanvas) {
        try {
          initWaves(wavesCanvas);
          document.body.classList.add('gl-waves-ok');
        } catch (err) {
          console.warn('WebGL waves disabled:', err);
        }
      }

      function initWaves(canvas) {
        const box = canvas.parentElement;
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
        life.onCleanup(() => {
          renderer.dispose();
          renderer.forceContextLoss();
          document.body.classList.remove('gl-waves-ok');
        });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        const scene = new THREE.Scene(),
          cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const uni = {
          uTime: { value: 0 },
          uRes: { value: new THREE.Vector2(1, 1) },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        };
        scene.add(
          new THREE.Mesh(
            new THREE.PlaneGeometry(2, 2),
            new THREE.ShaderMaterial({
              uniforms: uni,
              transparent: true,
              vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
              fragmentShader: `
        uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
        void main(){
          vec2 uv = gl_FragCoord.xy / uRes;
          vec3 col = vec3(0.0);
          float alpha = 0.0;
          for (int i = 0; i < 10; i++){
            float fi = float(i);
            float y = .22 + fi*.055 + sin(uv.x*5.5 + uTime*.8 + fi*.55)*.045 + sin(uv.x*12.0 - uTime*.5 + fi)*.012;
            y += exp(-pow((uv.x - uMouse.x)*3.5, 2.0)) * (uMouse.y - .5) * .3;
            float d = abs(uv.y - y);
            float line = min(.0022 / max(d, .0005), 2.0);
            bool red = mod(fi, 2.0) < 1.0;
            vec3 lc = red ? vec3(1.0, .26, .29) : vec3(1.0);
            float s = red ? .55 : .18;
            col += lc * line * s; alpha += line * s;
          }
          // travelling sparks
          float spark = 0.0;
          for (int j = 0; j < 4; j++){
            float fj = float(j);
            float x = fract(uTime*.08 + fj*.27);
            float y = .22 + (fj*2.0)*.055 + sin(x*5.5 + uTime*.8 + fj*2.0*.55)*.045;
            spark += .0009 / max(distance(uv*vec2(uRes.x/uRes.y,1.0), vec2(x*uRes.x/uRes.y, y)), .0004);
          }
          col += vec3(1.0,.6,.6)*spark; alpha += spark;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }`,
            }),
          ),
        );
        const resize = () => {
          const w = box.clientWidth,
            h = box.clientHeight;
          renderer.setSize(w, h, false);
          uni.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
        };
        resize();
        new ResizeObserver(resize).observe(box);
        const m = new THREE.Vector2(0.5, 0.5);
        runWhenVisible(box, (t) => {
          uni.uTime.value = t;
          const r = box.getBoundingClientRect();
          const tx = (mouse.px - r.left) / r.width,
            ty = 1 - (mouse.py - r.top) / r.height;
          if (mouse.active && tx > -0.2 && tx < 1.2 && ty > -0.2 && ty < 1.2) m.lerp(new THREE.Vector2(tx, ty), 0.06);
          else m.lerp(new THREE.Vector2(0.5, 0.5), 0.02);
          uni.uMouse.value.copy(m);
          renderer.render(scene, cam);
        });
      }
    }
  });
}
