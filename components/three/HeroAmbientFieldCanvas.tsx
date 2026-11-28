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
import { useTheme } from '@/components/theme/ThemeProvider';

interface HeroAmbientFieldCanvasProps {
  className?: string;
}

/**
 * Full-Hero Three.js WebGL spatial showcase:
 * 1. Dual-layer glowing GLSL gradient wave terrain + luminous wireframe crests
 * 2. Sculptural Kinetic 3D Core + Fresnel Aura Shell + Holographic Dial Ring positioned cleanly in open space
 * 3. Golden-spiral glowing Energy Pulse Conduit (`TubeGeometry`) + Radial Plasma Nebula (`Points`)
 * 4. Instanced floating crystalline shards responding smoothly to pointer & scroll
 */
export function HeroAmbientFieldCanvas({ className = '' }: HeroAmbientFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(resolvedTheme === 'dark');

  useEffect(() => {
    isDarkRef.current = resolvedTheme === 'dark';
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 11.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !caps.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(caps.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Environment reflection via RoomEnvironment + PMREM
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point studio lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.25);
    rimLight.position.set(-8, 4, -6);
    scene.add(rimLight);

    const glowSpriteTex = createGlowSpriteTexture(128);
    const holoDialTex = createHoloDialTexture('#38bdf8', '#818cf8', 512);

    // 1. Dual-Layer GLSL Holographic Terrain (Solid translucent gradient wave + crisp luminous grid)
    const waveGeo = new THREE.PlaneGeometry(36, 20, 96, 52);
    waveGeo.rotateX(-Math.PI * 0.43);

    const waveUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPrimaryColor: { value: new THREE.Color(isDarkRef.current ? 0x38bdf8 : 0x0284c7) },
      uSecondaryColor: { value: new THREE.Color(isDarkRef.current ? 0x818cf8 : 0x6366f1) },
      uSolidOpacity: { value: isDarkRef.current ? 0.22 : 0.14 },
      uWireOpacity: { value: isDarkRef.current ? 0.42 : 0.28 },
    };

    const vertexDisplacementGLSL = `
      uniform float uTime;
      uniform vec2 uPointer;
      varying float vElevation;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;

        float wave1 = sin(pos.x * 0.36 + uTime * 0.68) * cos(pos.z * 0.44 + uTime * 0.52) * 0.62;
        float wave2 = sin(pos.x * 0.92 - uTime * 0.95 + pos.z * 0.65) * 0.26;
        float distToPointer = length(pos.xz * 0.08 - uPointer * vec2(1.15, 0.75));
        float ripple = sin(distToPointer * 7.5 - uTime * 2.4) * exp(-distToPointer * 1.25) * 0.58;

        pos.y += wave1 + wave2 + ripple;
        vElevation = pos.y;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const waveSolidMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: waveUniforms.uTime,
        uPointer: waveUniforms.uPointer,
        uPrimaryColor: waveUniforms.uPrimaryColor,
        uSecondaryColor: waveUniforms.uSecondaryColor,
        uOpacity: waveUniforms.uSolidOpacity,
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: vertexDisplacementGLSL,
      fragmentShader: `
        uniform vec3 uPrimaryColor;
        uniform vec3 uSecondaryColor;
        uniform float uOpacity;
        varying float vElevation;
        varying vec2 vUv;

        void main() {
          float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x)
                         * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
          float crest = smoothstep(-0.3, 0.85, vElevation);
          vec3 col = mix(uSecondaryColor, uPrimaryColor, crest);
          gl_FragColor = vec4(col, uOpacity * edgeFade * (0.45 + 0.55 * crest));
        }
      `,
    });

    const waveWireMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: waveUniforms.uTime,
        uPointer: waveUniforms.uPointer,
        uPrimaryColor: waveUniforms.uPrimaryColor,
        uSecondaryColor: waveUniforms.uSecondaryColor,
        uOpacity: waveUniforms.uWireOpacity,
      },
      transparent: true,
      depthWrite: false,
      wireframe: true,
      vertexShader: vertexDisplacementGLSL,
      fragmentShader: `
        uniform vec3 uPrimaryColor;
        uniform vec3 uSecondaryColor;
        uniform float uOpacity;
        varying float vElevation;
        varying vec2 vUv;

        void main() {
          float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                         * smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.76, vUv.y);
          float crest = clamp(vElevation * 0.6 + 0.55, 0.0, 1.0);
          vec3 col = mix(uSecondaryColor, uPrimaryColor, crest);
          gl_FragColor = vec4(col, uOpacity * edgeFade);
        }
      `,
    });

    const waveSolidMesh = new THREE.Mesh(waveGeo, waveSolidMat);
    waveSolidMesh.position.set(0, -2.55, -2.5);
    scene.add(waveSolidMesh);

    const waveWireMesh = new THREE.Mesh(waveGeo, waveWireMat);
    waveWireMesh.position.set(0, -2.52, -2.5);
    scene.add(waveWireMesh);

    // 2. Sculptural Kinetic 3D Core + Fresnel Aura + Holo Dial Ring in open top-center/left-upper & far-right visibility
    const clusterGroup = new THREE.Group();
    clusterGroup.position.set(-0.35, 1.55, -2.6);
    scene.add(clusterGroup);

    const metallicShellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(isDarkRef.current ? 0x1e293b : 0xe2e8f0),
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      iridescence: 0.75,
      iridescenceIOR: 1.35,
    });

    const accentCrystalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(isDarkRef.current ? 0x38bdf8 : 0x0284c7),
      metalness: 0.25,
      roughness: 0.1,
      clearcoat: 1.0,
      iridescence: 0.9,
      emissive: new THREE.Color(isDarkRef.current ? 0x0c4a6e : 0x0369a1),
      emissiveIntensity: 0.55,
    });

    const fresnelAuraMat = createFresnelAuraMaterial({
      color: isDarkRef.current ? 0x38bdf8 : 0x0ea5e9,
      rimPower: 2.2,
      opacity: 0.85,
    });

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDarkRef.current ? 0x7dd3fc : 0x0284c7),
      wireframe: true,
      transparent: true,
      opacity: isDarkRef.current ? 0.35 : 0.25,
    });

    // Core jewel + Volumetric Fresnel Aura Sphere + Holographic Dial Disc
    const innerCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.92, 0), accentCrystalMat);
    clusterGroup.add(innerCrystal);

    const auraSphere = new THREE.Mesh(new THREE.SphereGeometry(1.22, 32, 32), fresnelAuraMat);
    clusterGroup.add(auraSphere);

    const outerCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.52, 1), wireframeMat);
    clusterGroup.add(outerCage);

    const holoDiscMat = new THREE.MeshBasicMaterial({
      map: holoDialTex,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const holoDisc = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), holoDiscMat);
    holoDisc.rotation.x = Math.PI * 0.38;
    clusterGroup.add(holoDisc);

    const ringPrimary = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.055, 16, 96), metallicShellMat);
    ringPrimary.rotation.x = Math.PI * 0.34;
    clusterGroup.add(ringPrimary);

    const ringSecondary = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.036, 14, 96), accentCrystalMat);
    ringSecondary.rotation.y = Math.PI * 0.28;
    ringSecondary.rotation.x = -Math.PI * 0.2;
    clusterGroup.add(ringSecondary);

    const ringTertiary = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.025, 12, 96), metallicShellMat);
    ringTertiary.rotation.z = Math.PI * 0.18;
    ringTertiary.rotation.x = Math.PI * 0.45;
    clusterGroup.add(ringTertiary);

    // Orbital architectural prisms mounted to ringPrimary
    const nodeGeo = new THREE.OctahedronGeometry(0.18, 0);
    const orbitalNodes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? accentCrystalMat : metallicShellMat);
      node.position.set(Math.cos(angle) * 2.15, Math.sin(angle) * 2.15, 0);
      ringPrimary.add(node);
      orbitalNodes.push(node);
    }

    // 3. Sweeping 3D Energy Pulse Ribbon sweeping diagonally behind Hero
    const ribbonPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      const x = (t - 0.5) * 22;
      const y = Math.sin(t * Math.PI * 2.2) * 1.9 + 0.3;
      const z = Math.cos(t * Math.PI * 2.2) * 2.1 - 3.2;
      ribbonPoints.push(new THREE.Vector3(x, y, z));
    }
    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints);
    const ribbonTubeMat = createEnergyPulseTubeMaterial({
      baseColor: 0x0ea5e9,
      pulseColor: 0xf0f9ff,
      speed: 0.45,
      opacity: 0.75,
    });
    const ribbonTube = new THREE.Mesh(
      new THREE.TubeGeometry(ribbonCurve, 96, 0.032, 8, false),
      ribbonTubeMat
    );
    scene.add(ribbonTube);

    // 4. Radial Glow Sprite Nebula Particles (`THREE.Points`)
    const NEBULA_COUNT = 160;
    const nebulaPositions = new Float32Array(NEBULA_COUNT * 3);
    for (let i = 0; i < NEBULA_COUNT; i++) {
      nebulaPositions[i * 3] = (Math.random() - 0.5) * 22;
      nebulaPositions[i * 3 + 1] = (Math.random() - 0.4) * 10;
      nebulaPositions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;
    }
    const nebulaGeo = new THREE.BufferGeometry();
    nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
    const nebulaMat = new THREE.PointsMaterial({
      size: 0.38,
      map: glowSpriteTex,
      color: isDarkRef.current ? 0x7dd3fc : 0x0284c7,
      transparent: true,
      opacity: isDarkRef.current ? 0.78 : 0.45,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nebulaPoints = new THREE.Points(nebulaGeo, nebulaMat);
    scene.add(nebulaPoints);

    // 5. InstancedMesh metallic diamond micro-shards
    const SHARD_COUNT = 54;
    const shardGeo = new THREE.OctahedronGeometry(0.065, 0);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(isDarkRef.current ? 0x38bdf8 : 0x0284c7),
      emissive: new THREE.Color(isDarkRef.current ? 0x0ea5e9 : 0x0284c7),
      emissiveIntensity: 0.75,
      roughness: 0.2,
      metalness: 0.7,
      clearcoat: 1.0,
    });
    const instancedShards = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
    scene.add(instancedShards);

    const shardSeeds = Array.from({ length: SHARD_COUNT }, () => ({
      x: (Math.random() - 0.5) * 18,
      y: (Math.random() - 0.4) * 8.5,
      z: (Math.random() - 0.5) * 7 - 1.5,
      speed: 0.35 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      scale: 0.6 + Math.random() * 1.1,
    }));

    // Pre-allocated math objects (zero per-frame GC)
    const dummyObj = new THREE.Object3D();
    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerDamped = new THREE.Vector2(0, 0);
    const targetAccent = new THREE.Color();
    const targetShell = new THREE.Color();
    const targetEmissive = new THREE.Color();

    let scrollProgress = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerTarget.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerTarget.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 600);
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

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
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    const pacer = createFramePacer(renderer, caps.isSoftwareGl);
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (dt: number) => {
      const dark = isDarkRef.current;

      pointerDamped.x = THREE.MathUtils.damp(pointerDamped.x, pointerTarget.x, 4.5, dt);
      pointerDamped.y = THREE.MathUtils.damp(pointerDamped.y, pointerTarget.y, 4.5, dt);

      waveUniforms.uPointer.value.copy(pointerDamped);
      waveUniforms.uTime.value = elapsed;
      fresnelAuraMat.uniforms.uTime.value = elapsed;
      ribbonTubeMat.uniforms.uTime.value = elapsed;

      targetAccent.setHex(dark ? 0x38bdf8 : 0x0284c7);
      targetShell.setHex(dark ? 0x1e293b : 0xdbeafe);
      targetEmissive.setHex(dark ? 0x0c4a6e : 0x0284c7);

      waveUniforms.uPrimaryColor.value.lerp(targetAccent, 0.08);
      waveUniforms.uSolidOpacity.value = THREE.MathUtils.damp(
        waveUniforms.uSolidOpacity.value,
        dark ? 0.24 : 0.14,
        6,
        dt
      );
      waveUniforms.uWireOpacity.value = THREE.MathUtils.damp(
        waveUniforms.uWireOpacity.value,
        dark ? 0.44 : 0.28,
        6,
        dt
      );

      metallicShellMat.color.lerp(targetShell, 0.08);
      accentCrystalMat.color.lerp(targetAccent, 0.08);
      accentCrystalMat.emissive.lerp(targetEmissive, 0.08);
      wireframeMat.color.lerp(targetAccent, 0.08);
      fresnelAuraMat.uniforms.uColor.value.lerp(targetAccent, 0.08);
      ribbonTubeMat.uniforms.uBaseColor.value.lerp(targetAccent, 0.08);
      nebulaMat.color.lerp(targetAccent, 0.08);
      nebulaMat.opacity = dark ? 0.78 : 0.45;
      holoDiscMat.opacity = dark ? 0.72 : 0.48;
      shardMat.color.lerp(targetAccent, 0.08);
      shardMat.emissive.lerp(targetEmissive, 0.08);

      // Kinetic rig rotations
      innerCrystal.rotation.y = elapsed * 0.52;
      innerCrystal.rotation.x = Math.sin(elapsed * 0.4) * 0.35;
      outerCage.rotation.y = -elapsed * 0.28;
      outerCage.rotation.z = elapsed * 0.22;
      holoDisc.rotation.z = -elapsed * 0.25;

      ringPrimary.rotation.z = elapsed * 0.36;
      ringSecondary.rotation.z = -elapsed * 0.28;
      ringTertiary.rotation.y = elapsed * 0.24;

      for (let i = 0; i < orbitalNodes.length; i++) {
        orbitalNodes[i].rotation.x = elapsed * 0.9 + i;
        orbitalNodes[i].rotation.y = elapsed * 0.7 + i;
      }

      // Positioned in the open Hero space (top-center/left-center above card fold on wide, centered on mobile)
      const targetRigX = (window.innerWidth < 1024 ? 0.0 : -0.35) + pointerDamped.x * 0.7;
      const targetRigY = 1.45 + Math.sin(elapsed * 0.75) * 0.22 + pointerDamped.y * 0.45 - scrollProgress * 1.6;
      clusterGroup.position.x = THREE.MathUtils.damp(clusterGroup.position.x, targetRigX, 3.8, dt);
      clusterGroup.position.y = THREE.MathUtils.damp(clusterGroup.position.y, targetRigY, 3.8, dt);

      nebulaPoints.rotation.y = elapsed * 0.03 + pointerDamped.x * 0.06;
      ribbonTube.rotation.x = Math.sin(elapsed * 0.3) * 0.08 + pointerDamped.y * 0.06;

      for (let i = 0; i < SHARD_COUNT; i++) {
        const seed = shardSeeds[i];
        const t = elapsed * seed.speed + seed.phase;
        dummyObj.position.set(
          seed.x + Math.sin(t * 0.65) * 0.42 + pointerDamped.x * 0.3,
          seed.y + Math.cos(t * 0.8) * 0.48 - scrollProgress * 1.1,
          seed.z + Math.sin(t * 0.5) * 0.35
        );
        dummyObj.rotation.set(t * 0.6, t * 0.8, 0);
        const pulse = seed.scale * (0.85 + Math.sin(t * 2.0) * 0.25);
        dummyObj.scale.setScalar(pulse);
        dummyObj.updateMatrix();
        instancedShards.setMatrixAt(i, dummyObj.matrix);
      }
      instancedShards.instanceMatrix.needsUpdate = true;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerDamped.x * 0.8, 3.2, dt);
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        1.4 + pointerDamped.y * 0.42 - scrollProgress * 1.25,
        3.2,
        dt
      );
      camera.lookAt(0, -0.1 - scrollProgress * 0.55, -2.0);

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      if (!contextLost) {
        renderFrame(dt);
      }

      if (!prefersReducedMotion) {
        pacer.scheduleAfterRender(tick);
      }
    };

    renderFrame(0.016);
    if (!prefersReducedMotion) {
      pacer.scheduleAfterRender(tick);
    }

    return () => {
      disposed = true;
      pacer.cancel();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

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
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
}
