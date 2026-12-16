import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  getThemeParticlePalette,
  type ThemeMode,
} from '../utils/portfolioLogic';

const _targetMouse = { x: 0, y: 0 };
const _currentMouse = { x: 0, y: 0 };

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface ParticleField3DProps {
  theme: ThemeMode;
}

interface SceneThemeHandles {
  applyTheme: (nextTheme: ThemeMode) => void;
}

export function ParticleField3D({ theme }: ParticleField3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const sceneHandlesRef = useRef<SceneThemeHandles | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();
    const initialPalette = getThemeParticlePalette(initialThemeRef.current);

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(initialPalette.fogHex, 0.035);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 18);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(initialPalette.clearHex, 0);
    container.appendChild(renderer.domElement);

    // Deterministic pseudo-random generator for clean repeatable starfield
    let seed = 4219;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colorBuckets = new Uint8Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (nextRand() - 0.5) * 44;
      positions[i3 + 1] = (nextRand() - 0.5) * 28;
      positions[i3 + 2] = (nextRand() - 0.5) * 22;

      const pick = nextRand();
      colorBuckets[i] = pick < 0.45 ? 0 : pick < 0.72 ? 1 : 2;
    }

    const colorPrimary = new THREE.Color();
    const colorSecondary = new THREE.Color();
    const colorNeutral = new THREE.Color();

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    particleGeo.setAttribute('color', colorAttr);

    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: initialPalette.particleOpacity,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const points = new THREE.Points(particleGeo, particleMat);
    scene.add(points);

    // Subtle geometric constellation wireframe ring in deep background
    const ringGeo = new THREE.IcosahedronGeometry(7.2, 1);
    const ringMat = new THREE.MeshBasicMaterial({
      color: initialPalette.wireframeHex,
      wireframe: true,
      transparent: true,
      opacity: initialPalette.wireframeOpacity,
    });
    const constellationMesh = new THREE.Mesh(ringGeo, ringMat);
    constellationMesh.position.set(5.5, 0.5, -5);
    scene.add(constellationMesh);

    const applyThemePalette = (nextTheme: ThemeMode) => {
      const palette = getThemeParticlePalette(nextTheme);
      fog.color.setHex(palette.fogHex);
      renderer.setClearColor(palette.clearHex, 0);

      colorPrimary.setHex(palette.primaryHex);
      colorSecondary.setHex(palette.secondaryHex);
      colorNeutral.setHex(palette.neutralHex);

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const bucket = colorBuckets[i];
        const chosen =
          bucket === 0
            ? colorPrimary
            : bucket === 1
              ? colorSecondary
              : colorNeutral;
        colors[i3] = chosen.r;
        colors[i3 + 1] = chosen.g;
        colors[i3 + 2] = chosen.b;
      }
      colorAttr.needsUpdate = true;
      particleMat.opacity = palette.particleOpacity;
      ringMat.color.setHex(palette.wireframeHex);
      ringMat.opacity = palette.wireframeOpacity;

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    applyThemePalette(initialThemeRef.current);
    sceneHandlesRef.current = { applyTheme: applyThemePalette };

    const handlePointerMove = (event: PointerEvent) => {
      _targetMouse.x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      _targetMouse.y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
      );
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        sceneHandlesRef.current = null;
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        particleGeo.dispose();
        particleMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let frameId = 0;
    let isDisposed = false;
    const startTime = performance.now();
    let lastTime = startTime;

    function afterDraw(cb: () => void) {
      if (isDisposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (isDisposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      const damp = 1 - Math.exp(-3.2 * dt);
      _currentMouse.x += (_targetMouse.x - _currentMouse.x) * damp;
      _currentMouse.y += (_targetMouse.y - _currentMouse.y) * damp;

      points.rotation.y = elapsed * 0.025 + _currentMouse.x * 0.12;
      points.rotation.x = Math.sin(elapsed * 0.05) * 0.04 - _currentMouse.y * 0.08;

      constellationMesh.rotation.y = -elapsed * 0.045;
      constellationMesh.rotation.x = elapsed * 0.03;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      isDisposed = true;
      sceneHandlesRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    initialThemeRef.current = theme;
    sceneHandlesRef.current?.applyTheme(theme);
  }, [theme]);

  return (
    <div
      ref={mountRef}
      data-testid="three-particle-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
