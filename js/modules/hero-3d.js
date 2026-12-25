/**
 * Original sculptural dark-metallic 3D hero emblem (Three.js, lazy-loaded).
 * Inspired by calm, architectural hero emblems — zero neon rainbow clutter.
 * Set SPLINE_SCENE_URL to swap in a custom exported Spline scene anytime.
 */

const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const SPLINE_VIEWER_CDN =
  'https://unpkg.com/@splinetool/viewer@1.9.48/build/spline-viewer.js';
const SPLINE_SCENE_URL = null; // Optional: paste your .splinecode URL here

function prefersReducedMotion() {
  return Boolean(
    window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
}

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export async function initHero3D() {
  const wrap = document.getElementById('hero-canvas-wrap');
  if (!wrap || !supportsWebGL()) return;
  const reducedMotion = prefersReducedMotion();

  // Optional Spline swap path
  if (SPLINE_SCENE_URL) {
    try {
      const s = document.createElement('script');
      s.type = 'module';
      s.src = SPLINE_VIEWER_CDN;
      document.head.appendChild(s);
      await new Promise((res, rej) => {
        s.addEventListener('load', res, { once: true });
        s.addEventListener('error', rej, { once: true });
      });
      const viewer = document.createElement('spline-viewer');
      viewer.setAttribute('url', SPLINE_SCENE_URL);
      viewer.style.width = '100%';
      viewer.style.height = '100%';
      wrap.appendChild(viewer);
      return;
    } catch {
      // Fall through cleanly to built-in Three.js sculpture
    }
  }

  let THREE;
  try {
    THREE = await import(THREE_CDN);
  } catch {
    return; // Offline: CSS radial ambient glow stays seamlessly
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'hero__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  wrap.appendChild(canvas);

  try {
    const width = Math.max(320, wrap.clientWidth);
    const height = Math.max(320, wrap.clientHeight);
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0, isMobile ? 8.2 : 6.4);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: isMobile ? 'low-power' : 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height, false);

    // Subtle cool-silver studio lighting against obsidian background
    scene.add(new THREE.AmbientLight(0x6b7280, 0.55));

    const keyLight = new THREE.DirectionalLight(0xe5e7eb, 1.9);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8896c8, 14, 18);
    rimLight.position.set(-4.5, -2.5, 3);
    scene.add(rimLight);

    const topRim = new THREE.PointLight(0xf5f5f7, 9, 14);
    topRim.position.set(0, 4.5, -2);
    scene.add(topRim);

    // Original brushed-metal modular prism emblem (theme-aware for crisp contrast in both modes)
    const emblem = new THREE.Group();

    const brushedMetal = new THREE.MeshStandardMaterial({
      color: 0x3b445e,
      metalness: 0.78,
      roughness: 0.28,
      transparent: true,
      opacity: 0.85,
    });

    const ringMetal = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.82,
      roughness: 0.24,
      transparent: true,
      opacity: 0.85,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.42,
    });

    const applyThemeMaterials = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        brushedMetal.color.setHex(0x94a3b8);
        brushedMetal.opacity = 0.34;
        ringMetal.color.setHex(0x475569);
        ringMetal.opacity = 0.56;
        edgeMat.color.setHex(0x334155);
        edgeMat.opacity = 0.48;
        keyLight.intensity = 2.0;
        rimLight.intensity = 16;
        topRim.intensity = 12;
        canvas.style.opacity = '0.88';
      } else {
        brushedMetal.color.setHex(0x3b445e);
        brushedMetal.opacity = 0.82;
        ringMetal.color.setHex(0x64748b);
        ringMetal.opacity = 0.86;
        edgeMat.color.setHex(0xe2e8f0);
        edgeMat.opacity = 0.48;
        keyLight.intensity = 2.5;
        rimLight.intensity = 24;
        topRim.intensity = 16;
        canvas.style.opacity = '0.92';
      }
      brushedMetal.needsUpdate = true;
      ringMetal.needsUpdate = true;
      edgeMat.needsUpdate = true;
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };

    // Core faceted octahedron prism
    const coreGeo = new THREE.OctahedronGeometry(1.35, 0);
    const core = new THREE.Mesh(coreGeo, brushedMetal);
    emblem.add(core);

    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), edgeMat);
    wire.scale.setScalar(1.01);
    emblem.add(wire);

    // Precision outer machined torus ring
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.045, 24, 96), ringMetal);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.14;
    emblem.add(outerRing);

    // Inner counter-tilted thin ring
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.02, 16, 80), ringMetal);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.y = Math.PI * 0.32;
    emblem.add(innerRing);

    const positionEmblem = () => {
      const desktop = window.innerWidth >= 900;
      emblem.position.x = desktop ? 2.05 : 0;
      emblem.position.y = desktop ? 0 : 0.15;
    };

    scene.add(emblem);
    positionEmblem();
    applyThemeMaterials();

    if ('MutationObserver' in window) {
      const themeObs = new MutationObserver(applyThemeMaterials);
      themeObs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    if (!isMobile && !reducedMotion) {
      window.addEventListener(
        'pointermove',
        (event) => {
          pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
          pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
        },
        { passive: true },
      );
    }

    let visible = true;
    let rafId = null;

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      visible = false;
      canvas.classList.add('hidden');
    });

    const tick = (t) => {
      if (!visible || document.hidden) {
        rafId = null;
        return;
      }
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      emblem.rotation.y = t * 0.00018 + pointer.x * 0.32;
      emblem.rotation.x = pointer.y * 0.18 + Math.sin(t * 0.0003) * 0.08;
      outerRing.rotation.z = t * 0.00012;
      innerRing.rotation.z = -t * 0.00016;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId === null && visible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) start();
        },
        { threshold: 0.02 },
      );
      obs.observe(wrap);
    }

    window.addEventListener('resize', () => {
      const w = Math.max(320, wrap.clientWidth);
      const h = Math.max(320, wrap.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      positionEmblem();
      if (reducedMotion) renderer.render(scene, camera);
    });
    if (reducedMotion) {
      emblem.rotation.y = 0.45;
      emblem.rotation.x = 0.14;
      renderer.render(scene, camera);
    } else {
      document.addEventListener('visibilitychange', start);
      start();
    }
  } catch {
    canvas.classList.add('hidden');
  }
}
