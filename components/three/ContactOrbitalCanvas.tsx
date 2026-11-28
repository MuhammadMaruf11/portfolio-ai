'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createEnergyPulseTubeMaterial,
  createFramePacer,
  createFresnelAuraMaterial,
  createGlowSpriteTexture,
  createHoloDialTexture,
  detectWebGLCapabilities,
  disposeSceneGraph,
} from '@/lib/three/webgl';

interface ContactOrbitalCanvasProps {
  isTransmitting?: boolean;
}

/**
 * Dramatic Three.js 3D sculptural holographic TorusKnot + Fresnel Aura + Holo Radar Rings
 * + Soft Plasma Nebula Starfield for the dark-surface Contact section.
 */
export function ContactOrbitalCanvas({ isTransmitting = false }: ContactOrbitalCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const transmittingRef = useRef(isTransmitting);

  useEffect(() => {
    transmittingRef.current = isTransmitting;
  }, [isTransmitting]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 10.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !caps.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(caps.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xbae6fd, 0x090d16, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.45);
    keyLight.position.set(6, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x818cf8, 1.05);
    fillLight.position.set(-6, -4, 4);
    scene.add(fillLight);

    const glowSpriteTex = createGlowSpriteTexture(128);
    const holoDialTex = createHoloDialTexture('#38bdf8', '#818cf8', 512);

    // Prominent sculptural TorusKnot + Volumetric Fresnel Plasma Aura positioned visibly across backdrop
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(-2.2, 0.3, -2.0);
    scene.add(sculptureGroup);

    const knotGeo = new THREE.TorusKnotGeometry(1.75, 0.34, 160, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.88,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.9,
      iridescenceIOR: 1.35,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    const fresnelMat = createFresnelAuraMaterial({
      color: 0x38bdf8,
      rimPower: 2.2,
      opacity: 0.85,
    });
    const knotAura = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.76, 0.42, 120, 20, 2, 3),
      fresnelMat
    );
    sculptureGroup.add(knotAura);

    const holoRing = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 7.2),
      new THREE.MeshBasicMaterial({
        map: holoDialTex,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    holoRing.rotation.x = Math.PI * 0.38;
    sculptureGroup.add(holoRing);

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.18,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.028, 12, 96), ringMat);
    ringA.rotation.x = Math.PI * 0.35;
    sculptureGroup.add(ringA);

    const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.75, 0.02, 10, 96), ringMat);
    ringB.rotation.y = Math.PI * 0.3;
    sculptureGroup.add(ringB);

    // Sweeping optical energy arc from left sculpture toward right form zone
    const arcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.5, -1.8, -2.5),
      new THREE.Vector3(-0.5, 1.5, -2.2),
      new THREE.Vector3(3.8, -0.6, -2.8),
      new THREE.Vector3(7.2, 1.8, -3.5),
    ]);
    const arcTubeMat = createEnergyPulseTubeMaterial({
      baseColor: 0x38bdf8,
      pulseColor: 0xffffff,
      speed: 0.5,
      opacity: 0.85,
    });
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(arcCurve, 72, 0.032, 8, false), arcTubeMat));

    // Soft Glowing Volumetric Nebula Sprites (`THREE.Points`)
    const NEBULA_COUNT = 180;
    const nebulaPositions = new Float32Array(NEBULA_COUNT * 3);
    for (let i = 0; i < NEBULA_COUNT; i++) {
      nebulaPositions[i * 3] = (Math.random() - 0.5) * 22;
      nebulaPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      nebulaPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const nebulaGeo = new THREE.BufferGeometry();
    nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
    const nebulaMat = new THREE.PointsMaterial({
      size: 0.38,
      map: glowSpriteTex,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nebulaPoints = new THREE.Points(nebulaGeo, nebulaMat);
    scene.add(nebulaPoints);

    // Instanced geometric shards
    const SHARD_COUNT = 48;
    const shardGeo = new THREE.OctahedronGeometry(0.08, 0);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.7,
      metalness: 0.75,
      roughness: 0.2,
      clearcoat: 1.0,
    });
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
    scene.add(shards);

    const shardSeeds = Array.from({ length: SHARD_COUNT }, () => ({
      x: (Math.random() - 0.5) * 18,
      y: (Math.random() - 0.5) * 10,
      z: (Math.random() - 0.5) * 8 - 1.5,
      speed: 0.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      scale: 0.6 + Math.random() * 1.1,
    }));

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerDamped = new THREE.Vector2(0, 0);
    const dummy = new THREE.Object3D();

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
    reducedMotionQuery.addEventListener('change', onReducedChange);

    const pacer = createFramePacer(renderer, caps.isSoftwareGl);
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let speedMultiplier = 1;

    const renderScene = (dt: number) => {
      const targetMult = transmittingRef.current ? 3.2 : 1.0;
      speedMultiplier = THREE.MathUtils.damp(speedMultiplier, targetMult, 4, dt);

      pointerDamped.x = THREE.MathUtils.damp(pointerDamped.x, pointerTarget.x, 4, dt);
      pointerDamped.y = THREE.MathUtils.damp(pointerDamped.y, pointerTarget.y, 4, dt);

      fresnelMat.uniforms.uTime.value = elapsed;
      arcTubeMat.uniforms.uTime.value = elapsed;
      fresnelMat.uniforms.uOpacity.value = THREE.MathUtils.damp(
        fresnelMat.uniforms.uOpacity.value,
        transmittingRef.current ? 1.0 : 0.8,
        5,
        dt
      );

      sculptureGroup.rotation.y = elapsed * 0.25;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.2) * 0.28;
      holoRing.rotation.z = -elapsed * 0.22;
      ringA.rotation.z = elapsed * 0.42;
      ringB.rotation.z = -elapsed * 0.34;
      nebulaPoints.rotation.y = elapsed * 0.025 + pointerDamped.x * 0.06;

      for (let i = 0; i < SHARD_COUNT; i++) {
        const s = shardSeeds[i];
        const t = elapsed * s.speed + s.phase;
        dummy.position.set(
          s.x + Math.sin(t * 0.6) * 0.4 + pointerDamped.x * 0.35,
          s.y + Math.cos(t * 0.7) * 0.4 + pointerDamped.y * 0.25,
          s.z
        );
        dummy.rotation.set(t, t * 0.7, 0);
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        shards.setMatrixAt(i, dummy.matrix);
      }
      shards.instanceMatrix.needsUpdate = true;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerDamped.x * 0.7, 3, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.3 + pointerDamped.y * 0.4, 3, dt);
      camera.lookAt(0, 0, -1.5);

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReduced) {
        elapsed += dt * speedMultiplier;
      }

      if (!contextLost) {
        renderScene(dt);
      }

      if (!prefersReduced) {
        pacer.scheduleAfterRender(tick);
      }
    };

    renderScene(0.016);
    if (!prefersReduced) {
      pacer.scheduleAfterRender(tick);
    }

    return () => {
      disposed = true;
      pacer.cancel();
      window.removeEventListener('pointermove', onPointerMove);
      reducedMotionQuery.removeEventListener('change', onReducedChange);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      glowSpriteTex.dispose();
      holoDialTex.dispose();
      disposeSceneGraph(scene);
      envTarget.dispose();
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
      className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-90"
    />
  );
}
