import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  void main() {
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);

    float t = u_time * 0.14;
    vec2 mouseOffset = (u_mouse - 0.5) * 0.35;

    // Organic domain-warped architectural light wash
    vec2 q = vec2(fbm(p * 1.1 + vec2(t, -t * 0.5)), fbm(p * 1.1 + vec2(4.2, 1.8) - t * 0.6));
    float field = fbm(p * 1.35 + 1.4 * q + mouseOffset);

    // Subtle SDF court grid reflection lines
    vec2 gridUv = fract(uv * vec2(10.0, 6.0));
    float gx = smoothstep(0.015, 0.0, min(gridUv.x, 1.0 - gridUv.x));
    float gy = smoothstep(0.015, 0.0, min(gridUv.y, 1.0 - gridUv.y));
    float grid = max(gx, gy) * 0.065;

    // Pointer-focused emerald court luminance
    float cursorDist = length(uv - u_mouse);
    float cursorGlow = smoothstep(0.55, 0.0, cursorDist) * 0.22;

    // Courtline obsidian + deep turf green + emerald highlight palette
    vec3 obsidian = vec3(0.043, 0.059, 0.051);
    vec3 turfDeep = vec3(0.045, 0.18, 0.11);
    vec3 emerald  = vec3(0.086, 0.757, 0.404);
    vec3 optic    = vec3(0.76, 0.94, 0.32);

    vec3 col = mix(obsidian, turfDeep, smoothstep(0.28, 0.78, field) * 0.72);
    col += emerald * (cursorGlow * (0.55 + 0.45 * field));
    col += emerald * grid * (0.4 + cursorGlow * 3.5);
    col += optic * smoothstep(0.84, 0.98, field) * 0.04;

    // Edge vignette keeps typography contrast high
    float vig = smoothstep(1.45, 0.25, length(p));
    col = mix(obsidian, col, 0.45 + 0.55 * vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Lazy-loaded ambient GLSL fragment shader backdrop for dark Courtline chapters.
 * Caps DPR, pauses outside viewport / hidden tab, respects reduced motion, and cleans up GPU memory.
 */
export default function CourtAtmosphereShader({ className = '' }) {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowEndMobile =
      window.innerWidth < 640 &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2;

    if (prefersReduced || lowEndMobile) {
      setFallback(true);
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'low-power',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();

    const uniforms = {
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(1, 1) },
      u_mouse: { value: new THREE.Vector2(0.55, 0.45) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);

    const targetMouse = { x: 0.55, y: 0.45 };
    let rafId = 0;
    let isVisible = true;
    let lastTs = performance.now();
    let elapsed = 0;

    const updateSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      uniforms.u_resolution.value.set(w * dpr, h * dpr);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouse.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouse.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };

    const onContextLost = (e) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      setFallback(true);
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const renderFrame = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      uniforms.u_time.value = elapsed;
      uniforms.u_mouse.value.x += (targetMouse.x - uniforms.u_mouse.value.x) * 0.05;
      uniforms.u_mouse.value.y += (targetMouse.y - uniforms.u_mouse.value.y) * 0.05;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId || !isVisible || document.hidden) return;
      lastTs = performance.now();
      rafId = requestAnimationFrame(renderFrame);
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
      { threshold: 0.02 },
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(13,125,65,0.22),transparent_58%)] ${className}`}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
