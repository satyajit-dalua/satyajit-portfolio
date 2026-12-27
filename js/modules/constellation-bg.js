/**
 * Upgraded 3D Neural Constellation Background (Vanilla Canvas, zero dependencies)
 * - Depth-layered glowing nodes with soft ambient halos (Dark & Light mode aware)
 * - Smooth mouse parallax + gentle cursor web connections
 * - Subtle travelling signal sparks along links (nod to AI & ESP32 IoT)
 * - Soft sonar ripple ring on click
 */

export function initConstellationBg() {
  if (document.getElementById('constellation-canvas')) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'constellation-canvas';
  canvas.className = 'global-constellation-bg no-print';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let mx = 0;
  let my = 0;
  let tx = 0;
  let ty = 0;
  let curX = -999;
  let curY = -999;
  let pointerActive = false;

  const isMobile = window.innerWidth < 768;
  const NODE_COUNT = isMobile ? 26 : 48;
  const LINK_DIST = isMobile ? 115 : 145;
  const CURSOR_DIST = 180;

  const nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00034,
    vy: (Math.random() - 0.5) * 0.00034,
    z: 0.35 + Math.random() * 0.85,
  }));

  const pulses = []; // { a, b, t, speed }
  const ripples = []; // { x, y, r, maxR, alpha }
  let lastPulseAt = 0;

  const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    (e) => {
      curX = e.clientX;
      curY = e.clientY;
      tx = e.clientX / Math.max(1, w) - 0.5;
      ty = e.clientY / Math.max(1, h) - 0.5;
      pointerActive = true;
    },
    { passive: true },
  );
  document.addEventListener('mouseleave', () => {
    pointerActive = false;
    tx = 0;
    ty = 0;
  });
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target.closest('a, button, input, textarea, [role="dialog"]')) return;
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 220, alpha: 0.45 });
    },
    { passive: true },
  );

  resize();

  const loop = (now) => {
    mx += (tx - mx) * 0.055;
    my += (ty - my) * 0.055;

    const light = isLight();
    const lineRgb = light ? '15, 23, 42' : '203, 213, 225';
    const nodeRgb = light ? '15, 23, 42' : '241, 245, 249';
    const accentRgb = light ? '30, 58, 138' : '148, 197, 255';

    ctx.clearRect(0, 0, w, h);

    // Subtle soft ambient spotlight gliding with cursor
    if (pointerActive && !isMobile) {
      const spot = ctx.createRadialGradient(curX, curY, 0, curX, curY, 260);
      spot.addColorStop(0, light ? 'rgba(15, 23, 42, 0.045)' : 'rgba(148, 163, 184, 0.11)');
      spot.addColorStop(1, 'transparent');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, w, h);
    }

    // Update & project nodes
    const pts = nodes.map((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -0.02) n.x = 1.02;
      if (n.x > 1.02) n.x = -0.02;
      if (n.y < -0.02) n.y = 1.02;
      if (n.y > 1.02) n.y = -0.02;

      return {
        x: n.x * w + mx * -28 * n.z,
        y: n.y * h + my * -28 * n.z,
        z: n.z,
      };
    });

    // Connected lines + collect active edge candidates for signal pulses
    const activeEdges = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < LINK_DIST) {
          const depth = (pts[i].z + pts[j].z) * 0.5;
          const alpha = (1 - d / LINK_DIST) * (light ? 0.14 : 0.22) * Math.max(0.45, depth);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = depth > 0.85 ? 0.95 : 0.65;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
          if (d < LINK_DIST * 0.85) activeEdges.push([i, j]);
        }
      }

      // Luminous link toward cursor
      if (pointerActive && !isMobile) {
        const dc = Math.hypot(pts[i].x - curX, pts[i].y - curY);
        if (dc < CURSOR_DIST) {
          const alpha = (1 - dc / CURSOR_DIST) * (light ? 0.22 : 0.36);
          ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(curX, curY);
          ctx.stroke();
        }
      }
    }

    // Spawn occasional subtle signal spark along a real edge
    if (activeEdges.length > 0 && pulses.length < 4 && now - lastPulseAt > 1100) {
      const [a, b] = activeEdges[Math.floor(Math.random() * activeEdges.length)];
      pulses.push({ a, b, t: 0, speed: 0.014 + Math.random() * 0.012 });
      lastPulseAt = now;
    }

    // Draw travelling signal sparks
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const pa = pts[p.a];
      const pb = pts[p.b];
      const sx = pa.x + (pb.x - pa.x) * p.t;
      const sy = pa.y + (pb.y - pa.y) * p.t;
      const fade = Math.sin(p.t * Math.PI);
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 9);
      glow.addColorStop(0, `rgba(${accentRgb}, ${(fade * (light ? 0.72 : 0.95)).toFixed(3)})`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy, 9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw click sonar ripple rings
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 3.8;
      rp.alpha *= 0.955;
      if (rp.r >= rp.maxR || rp.alpha < 0.02) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(${accentRgb}, ${(rp.alpha * (light ? 0.55 : 0.8)).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw depth-layered glowing nodes
    for (const pt of pts) {
      const r = 1.2 + pt.z * 1.6;
      if (pt.z > 0.78) {
        const halo = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, r * 4.2);
        halo.addColorStop(0, `rgba(${accentRgb}, ${(light ? 0.16 : 0.24).toFixed(3)})`);
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `rgba(${nodeRgb}, ${(light ? 0.18 + pt.z * 0.22 : 0.2 + pt.z * 0.36).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    window.requestAnimationFrame(loop);
  };

  window.requestAnimationFrame(loop);
}
