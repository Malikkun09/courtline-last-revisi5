import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw, Eye, Move } from 'lucide-react';

const CAMERA_PRESETS = [
  { id: 'hero', label: 'Sudut Panoramik', azimuth: 0.62, elevation: 0.44, distance: 17.8 },
  { id: 'net', label: 'Tepi Net', azimuth: 1.48, elevation: 0.24, distance: 13.8 },
  { id: 'aerial', label: 'Tampak Atas', azimuth: 0.12, elevation: 1.12, distance: 19.5 },
];

function createNetTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(240, 244, 240, 0.72)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 64; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 64);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(64, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 3);
  return tex;
}

function createFenceTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(38, 46, 42, 0.92)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 64; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 64);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(64, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 5);
  return tex;
}

/**
 * Lazy-loaded procedural Three.js 3D Panoramic IPF Padel Court (20m × 10m scaled 1:1.6).
 * Features panoramic tempered glass walls, black steel curved light poles, center net,
 * animated optic-yellow padel ball rally arc, subtle floating court motes, pointer drag +
 * single-pointer angle presets (WCAG 2.5.7), DPR capping, viewport auto-pause, and full disposal.
 */
export default function PadelCourt3DViewer({ courtId = 'vibora', courtName = 'Vibora Court', fallbackImage }) {
  const mountRef = useRef(null);
  const presetTargetRef = useRef({ ...CAMERA_PRESETS[0] });
  const accentLightRef = useRef(null);
  const rimLightRef = useRef(null);
  const [activePreset, setActivePreset] = useState('hero');
  const [webglFailed, setWebglFailed] = useState(false);

  // Sync subtle architectural lighting mood when user switches Vibora <-> Bandeja
  useEffect(() => {
    if (accentLightRef.current && rimLightRef.current) {
      if (courtId === 'vibora') {
        accentLightRef.current.color.setHex(0x16c167);
        rimLightRef.current.color.setHex(0xd9f7ff);
      } else {
        accentLightRef.current.color.setHex(0xc2f051);
        rimLightRef.current.color.setHex(0xffe7c4);
      }
    }
  }, [courtId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090d0b, 0.024);

    const camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.1, 100);

    // Court dimensions (scaled from 20m × 10m -> 12.0 × 6.0 scene units)
    const L = 12.0;
    const W = 6.0;
    const H = 2.4;

    const courtGroup = new THREE.Group();
    scene.add(courtGroup);

    // Architectural concrete hall deck
    const deckGeo = new THREE.BoxGeometry(L + 3.2, 0.32, W + 3.2);
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x161b18,
      roughness: 0.88,
      metalness: 0.08,
    });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.y = -0.18;
    courtGroup.add(deck);

    // White pebble channel trim around court (signature Courtline venue detail)
    const trimGeo = new THREE.BoxGeometry(L + 0.55, 0.05, W + 0.55);
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xd8d5cc,
      roughness: 0.95,
      metalness: 0.0,
    });
    const trim = new THREE.Mesh(trimGeo, trimMat);
    trim.position.y = -0.015;
    courtGroup.add(trim);

    // Synthetic padel turf surface
    const turfGeo = new THREE.BoxGeometry(L, 0.06, W);
    const turfMat = new THREE.MeshStandardMaterial({
      color: 0x175c39,
      roughness: 0.82,
      metalness: 0.05,
    });
    const turf = new THREE.Mesh(turfGeo, turfMat);
    turf.position.y = 0.02;
    courtGroup.add(turf);

    // Crisp white court lines
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf4f2ec });
    const addLine = (w, d, x, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.056, z);
      courtGroup.add(m);
    };
    const lw = 0.06;
    addLine(L, lw, 0, W / 2 - lw / 2);
    addLine(L, lw, 0, -W / 2 + lw / 2);
    addLine(lw, W, L / 2 - lw / 2, 0);
    addLine(lw, W, -L / 2 + lw / 2, 0);
    // Service lines (6.95m from center -> 4.17 units)
    addLine(lw, W, 4.17, 0);
    addLine(lw, W, -4.17, 0);
    // Center service line
    addLine(8.34, lw, 0, 0);

    // Panoramic tempered glass walls (rear walls + corner returns)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbfead4,
      transparent: true,
      opacity: 0.22,
      roughness: 0.08,
      metalness: 0.1,
      reflectivity: 0.9,
      side: THREE.DoubleSide,
    });

    const addGlass = (w, h, x, y, z, rotY = 0) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glassMat);
      m.position.set(x, y, z);
      m.rotation.y = rotY;
      courtGroup.add(m);
    };
    // Back panoramic walls (full 6m width × 2.4m height)
    addGlass(W, H, -L / 2, H / 2 + 0.04, 0, Math.PI / 2);
    addGlass(W, H, L / 2, H / 2 + 0.04, 0, Math.PI / 2);
    // Side corner glass wings (2.4m each side)
    addGlass(2.4, H, -L / 2 + 1.2, H / 2 + 0.04, -W / 2, 0);
    addGlass(2.4, H, -L / 2 + 1.2, H / 2 + 0.04, W / 2, 0);
    addGlass(2.4, H, L / 2 - 1.2, H / 2 + 0.04, -W / 2, 0);
    addGlass(2.4, H, L / 2 - 1.2, H / 2 + 0.04, W / 2, 0);

    // Side metallic mesh fence panels
    const fenceTex = createFenceTexture();
    const fenceMat = new THREE.MeshBasicMaterial({
      map: fenceTex,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
    });
    const addFence = (w, h, x, y, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fenceMat);
      m.position.set(x, y, z);
      courtGroup.add(m);
    };
    addFence(L - 4.8, 1.85, 0, 1.85 / 2 + 0.04, -W / 2);
    addFence(L - 4.8, 1.85, 0, 1.85 / 2 + 0.04, W / 2);

    // Black powder-coated structural frame posts & top rail
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x101312,
      roughness: 0.42,
      metalness: 0.78,
    });
    const postGeo = new THREE.BoxGeometry(0.08, H + 0.1, 0.08);
    const postCoords = [
      [-L / 2, -W / 2],
      [-L / 2, W / 2],
      [L / 2, -W / 2],
      [L / 2, W / 2],
      [-L / 2 + 2.4, -W / 2],
      [-L / 2 + 2.4, W / 2],
      [L / 2 - 2.4, -W / 2],
      [L / 2 - 2.4, W / 2],
      [0, -W / 2],
      [0, W / 2],
    ];
    postCoords.forEach(([px, pz]) => {
      const p = new THREE.Mesh(postGeo, steelMat);
      p.position.set(px, (H + 0.1) / 2, pz);
      courtGroup.add(p);
    });

    // Top beams & 4 stadium LED light bars (echoing Courtline's curved overhead lights)
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xf6fff9 });
    const lightXPositions = [-3.0, 3.0];
    const lightZPositions = [-W / 2, W / 2];
    lightXPositions.forEach((lx) => {
      lightZPositions.forEach((lz) => {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.4, 8), steelMat);
        mast.position.set(lx, H + 0.6, lz);
        courtGroup.add(mast);

        const fixture = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.18), ledMat);
        fixture.position.set(lx, H + 1.25, lz + (lz > 0 ? -0.25 : 0.25));
        courtGroup.add(fixture);
      });
    });

    // Center net mesh + white tension tape
    const netTex = createNetTexture();
    const netMat = new THREE.MeshBasicMaterial({
      map: netTex,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const netMesh = new THREE.Mesh(new THREE.PlaneGeometry(W, 0.62), netMat);
    netMesh.rotation.y = Math.PI / 2;
    netMesh.position.set(0, 0.36, 0);
    courtGroup.add(netMesh);

    const netTape = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, W), lineMat);
    netTape.position.set(0, 0.68, 0);
    courtGroup.add(netTape);

    // Animated optic-yellow padel ball + soft shadow ring
    const ballGeo = new THREE.SphereGeometry(0.14, 18, 18);
    const ballMat = new THREE.MeshStandardMaterial({
      color: 0xc2f051,
      emissive: 0x628218,
      emissiveIntensity: 0.45,
      roughness: 0.55,
    });
    const ball = new THREE.Mesh(ballGeo, ballMat);
    courtGroup.add(ball);

    const shadowRingGeo = new THREE.CircleGeometry(0.18, 20);
    const shadowRingMat = new THREE.MeshBasicMaterial({
      color: 0x05140c,
      transparent: true,
      opacity: 0.45,
    });
    const ballShadow = new THREE.Mesh(shadowRingGeo, shadowRingMat);
    ballShadow.rotation.x = -Math.PI / 2;
    ballShadow.position.y = 0.062;
    courtGroup.add(ballShadow);

    // Restrained floating architectural light particles (70 points, zero per-frame allocations)
    const particleCount = 70;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 16;
      pPositions[i * 3 + 1] = 0.5 + Math.random() * 4.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8be9b5,
      size: 0.075,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Architectural lighting setup
    const hemi = new THREE.HemisphereLight(0xf2fff8, 0x0b120f, 0.95);
    scene.add(hemi);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.35);
    mainLight.position.set(6, 12, 8);
    scene.add(mainLight);

    const accentLight = new THREE.PointLight(
      courtId === 'vibora' ? 0x16c167 : 0xc2f051,
      4.5,
      24,
    );
    accentLight.position.set(-5, 5.2, -3.5);
    scene.add(accentLight);
    accentLightRef.current = accentLight;

    const rimLight = new THREE.DirectionalLight(
      courtId === 'vibora' ? 0xd9f7ff : 0xffe7c4,
      0.85,
    );
    rimLight.position.set(-8, 6, -6);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    // Interactive orbit state (smoothly damped)
    const camState = {
      azimuth: presetTargetRef.current.azimuth,
      elevation: presetTargetRef.current.elevation,
      distance: presetTargetRef.current.distance,
    };

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      presetTargetRef.current.azimuth -= dx * 0.007;
      presetTargetRef.current.elevation = Math.max(
        0.16,
        Math.min(1.22, presetTargetRef.current.elevation + dy * 0.005),
      );
    };

    const onPointerUp = (e) => {
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const onContextLost = (e) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    const updateSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.fov = aspect < 0.9 ? 54 : 42;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let rafId = 0;
    let isVisible = true;
    let lastTs = performance.now();
    let elapsed = 0;

    const renderScene = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      // Gentle ambient drift when not dragging & motion allowed
      if (!dragging && !prefersReduced) {
        presetTargetRef.current.azimuth += dt * 0.08;
      }

      // Smooth camera orbit damping
      const damp = prefersReduced ? 0.25 : 0.08;
      camState.azimuth += (presetTargetRef.current.azimuth - camState.azimuth) * damp;
      camState.elevation += (presetTargetRef.current.elevation - camState.elevation) * damp;
      camState.distance += (presetTargetRef.current.distance - camState.distance) * damp;

      const cosElev = Math.cos(camState.elevation);
      camera.position.set(
        Math.sin(camState.azimuth) * cosElev * camState.distance,
        Math.sin(camState.elevation) * camState.distance + 0.6,
        Math.cos(camState.azimuth) * cosElev * camState.distance,
      );
      camera.lookAt(0, 0.7, 0);

      // Animate padel ball rally arc over the net
      const phase = prefersReduced ? 0.35 : elapsed * 1.15;
      const bx = Math.sin(phase) * 4.2;
      const bz = Math.cos(phase * 0.75) * 1.85;
      const by = 0.22 + Math.abs(Math.cos(phase)) * 1.65;
      ball.position.set(bx, by, bz);
      ballShadow.position.set(bx, 0.062, bz);
      const shadowScale = Math.max(0.45, 1.15 - by * 0.32);
      ballShadow.scale.set(shadowScale, shadowScale, 1);

      if (!prefersReduced) {
        particles.rotation.y = elapsed * 0.03;
      }

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderScene);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId || !isVisible || document.hidden) return;
      lastTs = performance.now();
      rafId = requestAnimationFrame(renderScene);
    };

    const stopLoop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });

      renderer.dispose();
      accentLightRef.current = null;
      rimLightRef.current = null;

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    presetTargetRef.current = { ...preset };
  };

  if (webglFailed) {
    return (
      <div className="relative flex h-full min-h-[340px] w-full flex-col items-center justify-center overflow-hidden bg-obsidian-950 p-6 text-center sm:min-h-[440px]">
        {fallbackImage && (
          <img
            src={fallbackImage}
            alt={courtName}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
        )}
        <div className="relative z-10 max-w-sm rounded-2xl border border-white/15 bg-obsidian-950/85 p-5 backdrop-blur-md">
          <p className="font-display text-base font-bold text-ivory-50">
            Pratinjau 3D tidak didukung perangkat ini
          </p>
          <p className="mt-1.5 text-xs text-ivory-100/70">
            Silakan beralih ke tab Foto Asli untuk melihat dokumentasi lengkap {courtName}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[340px] w-full select-none overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#10251b_0%,#080c0a_75%)] sm:min-h-[440px] lg:min-h-[490px]">
      <div
        ref={mountRef}
        role="img"
        aria-label={`Model 3D interaktif lapangan padel panoramik ${courtName} berukuran 20 kali 10 meter`}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Top HUD */}
      <div className="pointer-events-none absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-court-400 backdrop-blur-md">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          3D WebGL · {courtName} (20m × 10m)
        </span>
        <span className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1.5 font-mono text-[10px] text-ivory-100/75 backdrop-blur-md sm:inline-flex">
          <Move className="h-3 w-3" aria-hidden="true" />
          Geser untuk putar sudut pandang
        </span>
      </div>

      {/* Accessible Single-Pointer Camera Angle Controls (WCAG 2.5.7) */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
        <div className="flex flex-wrap gap-1 rounded-2xl border border-white/15 bg-obsidian-950/85 p-1 backdrop-blur-md sm:rounded-full sm:gap-1.5">
          {CAMERA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold transition-colors sm:px-3 sm:text-[11px] ${
                activePreset === preset.id
                  ? 'bg-court-500 text-white'
                  : 'text-ivory-100/75 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => applyPreset(CAMERA_PRESETS[0])}
          aria-label="Reset sudut kamera 3D"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian-950/85 text-ivory-100 backdrop-blur-md transition-colors hover:border-court-400 hover:text-court-400"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
