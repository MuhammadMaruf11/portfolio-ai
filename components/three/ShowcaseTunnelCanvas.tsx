'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createEnergyPulseTubeMaterial,
  createFramePacer,
  createGlowSpriteTexture,
  detectWebGLCapabilities,
  disposeSceneGraph,
} from '@/lib/three/webgl';

interface ShowcaseTunnelCanvasProps {
  accentHex?: string;
  className?: string;
}

/**
 * Full-bleed Three.js 3D Helix & Starfield Corridor backdrop for HorizontalProjectStory.
 * Smoothly morphs its luminous color signature to match the currently active showcase project.
 */
export function ShowcaseTunnelCanvas({ accentHex = '#38bdf8', className = '' }: ShowcaseTunnelCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const accentColorRef = useRef(new THREE.Color(accentHex));

  useEffect(() => {
    accentColorRef.current.set(accentHex);
  }, [accentHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) return;

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedQuery.matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      antialias: !caps.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(caps.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const glowTexture = createGlowSpriteTexture(128);

    // 1. Twin Swirling 3D Energy Helix Tubes spanning the showcase width
    const helixGroup = new THREE.Group();
    scene.add(helixGroup);

    const strandAPoints: THREE.Vector3[] = [];
    const strandBPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = (t - 0.5) * 24;
      const angle = t * Math.PI * 3.2;
      strandAPoints.push(new THREE.Vector3(x, Math.sin(angle) * 2.4, Math.cos(angle) * 2.4 - 3));
      strandBPoints.push(
        new THREE.Vector3(x, Math.sin(angle + Math.PI) * 2.4, Math.cos(angle + Math.PI) * 2.4 - 3)
      );
    }

    const curveA = new THREE.CatmullRomCurve3(strandAPoints);
    const curveB = new THREE.CatmullRomCurve3(strandBPoints);

    const tubeMatA = createEnergyPulseTubeMaterial({
      baseColor: 0x38bdf8,
      pulseColor: 0xffffff,
      speed: 0.42,
      opacity: 0.72,
    });
    const tubeMatB = createEnergyPulseTubeMaterial({
      baseColor: 0x818cf8,
      pulseColor: 0xe0f2fe,
      speed: 0.34,
      opacity: 0.58,
    });

    helixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveA, 96, 0.035, 8, false), tubeMatA));
    helixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveB, 96, 0.028, 8, false), tubeMatB));

    // 2. Soft Radial-Sprite Volumetric Starfield Cloud
    const STAR_COUNT = 220;
    const starPositions = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 28;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.42,
      map: glowTexture,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 3. Instanced Floating Geometric Crystal Shards
    const SHARD_COUNT = 36;
    const shardGeo = new THREE.OctahedronGeometry(0.14, 0);
    const shardMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
    scene.add(shards);

    const shardSeeds = Array.from({ length: SHARD_COUNT }, () => ({
      x: (Math.random() - 0.5) * 22,
      y: (Math.random() - 0.5) * 9,
      z: (Math.random() - 0.5) * 6 - 3,
      speed: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      scale: 0.65 + Math.random() * 1.15,
    }));

    const dummy = new THREE.Object3D();
    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerDamped = new THREE.Vector2(0, 0);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerTarget.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerTarget.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let contextLost = false;
    const onLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onLost);
    renderer.domElement.addEventListener('webglcontextrestored', onRestored);

    const onReducedChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
    };
    reducedQuery.addEventListener('change', onReducedChange);

    const pacer = createFramePacer(renderer, caps.isSoftwareGl);
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (dt: number) => {
      pointerDamped.x = THREE.MathUtils.damp(pointerDamped.x, pointerTarget.x, 4, dt);
      pointerDamped.y = THREE.MathUtils.damp(pointerDamped.y, pointerTarget.y, 4, dt);

      // Smoothly morph colors to active project's atmosphere accent
      const targetColor = accentColorRef.current;
      tubeMatA.uniforms.uBaseColor.value.lerp(targetColor, 0.06);
      tubeMatA.uniforms.uTime.value = elapsed;
      tubeMatB.uniforms.uTime.value = elapsed;
      starMat.color.lerp(targetColor, 0.06);
      shardMat.color.lerp(targetColor, 0.06);

      helixGroup.rotation.x = elapsed * 0.14 + pointerDamped.y * 0.2;
      helixGroup.rotation.y = pointerDamped.x * 0.18;

      stars.rotation.y = elapsed * 0.025 + pointerDamped.x * 0.08;
      stars.rotation.x = pointerDamped.y * 0.05;

      for (let i = 0; i < SHARD_COUNT; i++) {
        const s = shardSeeds[i];
        const t = elapsed * s.speed + s.phase;
        dummy.position.set(
          s.x + Math.sin(t * 0.7) * 0.45,
          s.y + Math.cos(t * 0.8) * 0.45,
          s.z
        );
        dummy.rotation.set(t * 0.8, t * 0.6, 0);
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        shards.setMatrixAt(i, dummy.matrix);
      }
      shards.instanceMatrix.needsUpdate = true;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerDamped.x * 0.85, 3.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerDamped.y * 0.55, 3.5, dt);
      camera.lookAt(0, 0, -2);

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReduced) {
        elapsed += dt;
      }

      if (!contextLost) {
        renderFrame(dt);
      }

      if (!prefersReduced) {
        pacer.scheduleAfterRender(tick);
      }
    };

    renderFrame(0.016);
    if (!prefersReduced) {
      pacer.scheduleAfterRender(tick);
    }

    return () => {
      disposed = true;
      pacer.cancel();
      window.removeEventListener('pointermove', onPointerMove);
      reducedQuery.removeEventListener('change', onReducedChange);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      glowTexture.dispose();
      disposeSceneGraph(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden opacity-85 ${className}`}
    />
  );
}
