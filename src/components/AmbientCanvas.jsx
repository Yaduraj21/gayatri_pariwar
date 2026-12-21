import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * हल्का Canvas सजावट-स्तर:
 *  • धीरे-धीरे तैरते स्वर्णिम कण (pre-rendered sprite)
 *  • गुलाब एवं गेंदा की पंखुड़ियाँ — मंद वर्षा + आयोजन-विशेष विस्फोट
 * `gp:petals` CustomEvent से बाहर से नियंत्रित:
 *   detail = { mode: 'rain' | 'fountain', count, x, y }
 * reduced-motion सेटिंग पर यह परत पूर्णतः बंद रहती है।
 */

const PETAL_STYLES = {
  rose: ['#ffe0e8', '#f472a0', '#c81e5b'],
  roseDeep: ['#ffd0d8', '#e23e6f', '#9d174d'],
  marigold: ['#fff3b0', '#fbbf24', '#d97706'],
  marigoldDeep: ['#ffe0a3', '#fb923c', '#c2410c'],
  blush: ['#fff5ee', '#ffc9c9', '#f4979c'],
};

function drawPetal(g, kind) {
  const [light, main, dark] = PETAL_STYLES[kind];
  const grad = g.createLinearGradient(-16, -24, 16, 24);
  grad.addColorStop(0, light);
  grad.addColorStop(0.52, main);
  grad.addColorStop(1, dark);
  g.fillStyle = grad;
  g.beginPath();
  if (kind === 'marigold' || kind === 'marigoldDeep') {
    // झालरदार गेंदा-पंखुड़ी
    g.moveTo(0, -23);
    g.bezierCurveTo(10, -25, 20, -17, 19, -7);
    g.bezierCurveTo(25, -2, 25, 10, 16, 14);
    g.bezierCurveTo(16, 21, 6, 25, 0, 21);
    g.bezierCurveTo(-6, 25, -16, 21, -16, 14);
    g.bezierCurveTo(-25, 10, -25, -2, -19, -7);
    g.bezierCurveTo(-20, -17, -10, -25, 0, -23);
    g.closePath();
  } else {
    // कोमल गुलाब-दल
    g.moveTo(0, -25);
    g.bezierCurveTo(15, -23, 26, -5, 16, 14);
    g.bezierCurveTo(10, 24, -10, 24, -16, 14);
    g.bezierCurveTo(-26, -5, -15, -23, 0, -25);
    g.closePath();
  }
  g.fill();
  // शिरा व आभा
  g.lineCap = 'round';
  g.strokeStyle = 'rgba(255,255,255,0.42)';
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(0, -17);
  g.quadraticCurveTo(3, 0, 0, 15);
  g.stroke();
  if (kind === 'marigold' || kind === 'marigoldDeep') {
    g.strokeStyle = 'rgba(180,60,0,0.28)';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-14, -6);
    g.quadraticCurveTo(0, 2, 14, -6);
    g.stroke();
  }
  g.strokeStyle = 'rgba(110,20,40,0.18)';
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(-12, 8);
  g.quadraticCurveTo(0, 14, 12, 8);
  g.stroke();
}

function makePetalSprites() {
  const sprites = {};
  const S = 64; // sprite canvas size (px)
  Object.keys(PETAL_STYLES).forEach((kind) => {
    const c = document.createElement('canvas');
    c.width = S * 2;
    c.height = S * 2;
    const g = c.getContext('2d');
    g.scale(2, 2);
    g.translate(S / 2, S / 2);
    g.scale(0.92, 0.92);
    drawPetal(g, kind);
    sprites[kind] = c;
  });
  return sprites;
}

function makeMoteSprite() {
  const S = 48;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');
  const rad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  rad.addColorStop(0, 'rgba(255,250,225,1)');
  rad.addColorStop(0.22, 'rgba(255,224,150,0.9)');
  rad.addColorStop(0.55, 'rgba(255,180,80,0.28)');
  rad.addColorStop(1, 'rgba(255,170,60,0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, S, S);
  return c;
}

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

export default function AmbientCanvas() {
  const canvasRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.6);
    let w = 0;
    let h = 0;

    const sprites = makePetalSprites();
    const moteSprite = makeMoteSprite();

    const motes = [];
    const petals = [];
    const MOTE_COUNT = isMobile ? 22 : 42;
    const MAX_AMBIENT = isMobile ? 3 : 7;
    const MAX_PETALS = 110;

    const spawnMote = (initial) => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 12,
      vy: rnd(7, 20) * (isMobile ? 1 : 1),
      amp: rnd(10, 34),
      phase: Math.random() * Math.PI * 2,
      speed: rnd(0.18, 0.5),
      size: rnd(4, 11),
      alpha: rnd(0.28, 0.8),
      tw: rnd(0.6, 1.8),
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    for (let i = 0; i < MOTE_COUNT; i++) motes.push(spawnMote(true));

    const PETAL_KINDS = ['rose', 'roseDeep', 'marigold', 'marigoldDeep', 'blush'];

    const spawnAmbientPetal = (initial) => {
      if (petals.length >= MAX_PETALS) return;
      const ambientCount = petals.reduce((n, p) => n + (p.ambient ? 1 : 0), 0);
      if (!initial && ambientCount >= MAX_AMBIENT) return;
      petals.push({
        x: Math.random() * w,
        y: initial ? rnd(-20, h * 0.9) : rnd(-60, -20),
        vx: rnd(-14, 10),
        vy: rnd(24, 46),
        gravity: 3,
        drag: 0.2,
        rot: Math.random() * Math.PI * 2,
        vr: rnd(-0.9, 0.9),
        size: rnd(10, 16),
        kind: pick(PETAL_KINDS),
        sway: rnd(14, 38),
        swaySpeed: rnd(0.6, 1.25),
        phase: Math.random() * Math.PI * 2,
        age: 0,
        ambient: true,
      });
    };
    for (let i = 0; i < Math.min(MAX_AMBIENT, isMobile ? 2 : 4); i++) spawnAmbientPetal(true);

    const spawnBurst = (detail = {}) => {
      const mode = detail.mode || 'rain';
      const count = Math.max(1, Math.min(detail.count || 28, 56));
      if (mode === 'fountain') {
        const ox = detail.x ?? w / 2;
        const oy = detail.y ?? h * 0.6;
        for (let i = 0; i < count && petals.length < MAX_PETALS; i++) {
          const ang = rnd(-Math.PI * 0.86, -Math.PI * 0.14);
          const sp = rnd(110, 265);
          petals.push({
            x: ox + rnd(-22, 22),
            y: oy + rnd(-10, 10),
            vx: Math.cos(ang) * sp,
            vy: Math.sin(ang) * sp - 26,
            gravity: 240,
            drag: 2.1,
            rot: Math.random() * Math.PI * 2,
            vr: rnd(-2.4, 2.4),
            size: rnd(9, 15),
            kind: pick(['rose', 'marigold', 'marigoldDeep', 'blush', 'roseDeep']),
            sway: rnd(4, 12),
            swaySpeed: rnd(1.5, 2.6),
            phase: Math.random() * Math.PI * 2,
            age: 0,
            ambient: false,
          });
        }
      } else {
        const soft = Boolean(detail.soft);
        const span = detail.x != null ? detail.x : null;
        for (let i = 0; i < count && petals.length < MAX_PETALS; i++) {
          const x = span != null ? span + rnd(-0.42, 0.42) * w : Math.random() * w;
          petals.push({
            x: Math.max(-30, Math.min(w + 30, x)),
            y: rnd(-130, soft ? -20 : -10),
            vx: rnd(-20, 16),
            vy: rnd(soft ? 70 : 95, soft ? 130 : 178),
            gravity: 5,
            drag: 0.12,
            rot: Math.random() * Math.PI * 2,
            vr: rnd(-1.6, 1.6),
            size: rnd(soft ? 10 : 11, soft ? 15 : 18),
            kind: pick(PETAL_KINDS),
            sway: rnd(16, 42),
            swaySpeed: rnd(0.7, 1.5),
            phase: Math.random() * Math.PI * 2,
            age: 0,
            ambient: false,
          });
        }
      }
    };

    const onPetals = (e) => spawnBurst(e.detail || {});
    window.addEventListener('gp:petals', onPetals);

    let ambientTimer = 0;
    let nextAmbient = rnd(0.6, 1.4);
    let last = performance.now();
    let elapsedAcc = 0;
    let raf = 0;
    let running = true;
    const FRAME_MS = 1000 / 30; // बजट फ़ोन हेतु 30fps पर्याप्त

    const step = (now) => {
      if (!running) return;
      raf = requestAnimationFrame(step);
      const dtMs = Math.min(now - last, 100);
      last = now;
      elapsedAcc += dtMs;
      if (elapsedAcc < FRAME_MS) return;
      const dt = Math.min(elapsedAcc / 1000, 0.06);
      elapsedAcc = 0;
      const t = now / 1000;

      ctx.clearRect(0, 0, w, h);

      // स्वर्णिम कण
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y -= m.vy * dt;
        if (m.y < -16) {
          Object.assign(m, spawnMote(false));
          m.x = Math.random() * w;
        }
        const x = m.x + Math.sin(t * m.speed + m.phase) * m.amp;
        const a = m.alpha * (0.55 + 0.45 * Math.sin(t * m.tw + m.phase));
        if (a <= 0.01) continue;
        ctx.globalAlpha = a;
        ctx.drawImage(moteSprite, x - m.size / 2, m.y - m.size / 2, m.size, m.size);
      }
      ctx.globalAlpha = 1;

      // पंखुड़ियाँ
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.age += dt;
        p.vy += p.gravity * dt;
        if (p.drag > 0) {
          const d = Math.max(0, 1 - p.drag * dt);
          p.vx *= d;
          p.vy *= d;
        }
        const sway = Math.sin(t * p.swaySpeed + p.phase) * p.sway;
        p.x += (p.vx + sway) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 44 || p.x < -80 || p.x > w + 80) {
          petals.splice(i, 1);
          continue;
        }
        const spr = sprites[p.kind] || sprites.rose;
        const alpha = Math.min(1, p.age / 0.35);
        // 3D पलटने का आभास
        const flip = 0.55 + 0.45 * Math.abs(Math.cos(t * 1.4 + p.phase));
        ctx.save();
        ctx.globalAlpha = alpha * 0.9;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(flip, 1);
        const s = p.size * 1.9;
        ctx.drawImage(spr, -s / 2, -s / 2, s, s);
        ctx.restore();
      }

      // मंद पंखुड़ी-वर्षा
      ambientTimer += dt;
      if (ambientTimer >= nextAmbient) {
        ambientTimer = 0;
        nextAmbient = rnd(isMobile ? 2.8 : 1.7, isMobile ? 5.2 : 3.4);
        spawnAmbientPetal(false);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      elapsedAcc = 0;
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(step);

    return () => {
      stop();
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('gp:petals', onPetals);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      className="ambient-canvas"
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 86, pointerEvents: 'none' }}
    />
  );
}
