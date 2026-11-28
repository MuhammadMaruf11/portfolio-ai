'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Layers, RotateCcw, Expand, Shrink } from 'lucide-react';
import {
  createBlueprintGridTexture,
  createEnergyPulseTubeMaterial,
  createFramePacer,
  createFresnelAuraMaterial,
  createGlowSpriteTexture,
  createHoloDialTexture,
  detectWebGLCapabilities,
  disposeSceneGraph,
} from '@/lib/three/webgl';
import { useTheme } from '@/components/theme/ThemeProvider';

interface NodeMeta {
  id: string;
  label: string;
  spec: string;
  color: number;
}

const CORE_NODES: NodeMeta[] = [
  { id: 'client', label: 'Client Runtime', spec: 'Next.js 15 • React 19 • RSC', color: 0x38bdf8 },
  { id: 'gateway', label: 'Edge Gateway', spec: 'JWT Rotation • Multi-Tenant RBAC', color: 0x34d399 },
  { id: 'services', label: 'Domain Services', spec: 'Node.js • NestJS • WebSockets', color: 0x818cf8 },
  { id: 'storage', label: 'Persistence Engine', spec: 'PostgreSQL • Prisma • Redis', color: 0xf59e0b },
];

export function InteractiveSystemCoreCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(resolvedTheme === 'dark');

  const [exploded, setExploded] = useState(false);
  const [selectedNode, setSelectedNode] = useState<NodeMeta>(CORE_NODES[0]);
  const [resetSignal, setResetSignal] = useState(0);

  const explodedRef = useRef(exploded);
  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isDarkRef.current = resolvedTheme === 'dark';
  }, [resolvedTheme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(4.4, 3.2, 5.4);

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

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !caps.isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.8;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI * 0.78;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.autoRotate = !caps.isSoftwareGl;
    controls.autoRotateSpeed = 1.1;

    resetCameraRef.current = () => {
      camera.position.set(4.4, 3.2, 5.4);
      controls.target.set(0, 0.1, 0);
      controls.update();
    };

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.5);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.25);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const gridTexture = createBlueprintGridTexture({
      bgColor: isDarkRef.current ? '#0f172a' : '#e2e8f0',
      lineColor: isDarkRef.current ? 'rgba(56, 189, 248, 0.16)' : 'rgba(2, 132, 199, 0.15)',
      accentColor: '#0ea5e9',
      anisotropy: caps.maxAnisotropy,
    });
    const holoDialTex = createHoloDialTexture('#38bdf8', '#818cf8', 512);
    const glowSpriteTex = createGlowSpriteTexture(128);

    const rigGroup = new THREE.Group();
    scene.add(rigGroup);

    const plinthBaseMat = new THREE.MeshStandardMaterial({
      map: gridTexture,
      roughness: 0.42,
      metalness: 0.4,
    });
    const metalFrameMat = new THREE.MeshPhysicalMaterial({
      color: isDarkRef.current ? 0x1e293b : 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.2,
      clearcoat: 0.8,
      iridescence: 0.65,
    });
    const coreCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      roughness: 0.1,
      metalness: 0.25,
      clearcoat: 1.0,
      iridescence: 1.0,
    });

    const fresnelAuraMat = createFresnelAuraMaterial({
      color: 0x38bdf8,
      rimPower: 2.1,
      opacity: 0.9,
    });

    // Multi-part Architectural Base + Floating Rotating Holo Dial Plane
    const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.25, 0.16, 48), plinthBaseMat);
    baseDisc.position.y = -1.38;
    rigGroup.add(baseDisc);

    const baseRim = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.045, 16, 64), metalFrameMat);
    baseRim.rotation.x = Math.PI / 2;
    baseRim.position.y = -1.29;
    rigGroup.add(baseRim);

    const holoDialDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 4.8),
      new THREE.MeshBasicMaterial({
        map: holoDialTex,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    holoDialDisc.rotation.x = -Math.PI / 2;
    holoDialDisc.position.y = -1.22;
    rigGroup.add(holoDialDisc);

    const pylonGeo = new THREE.CylinderGeometry(0.045, 0.06, 0.6, 12);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const pylon = new THREE.Mesh(pylonGeo, metalFrameMat);
      pylon.position.set(Math.cos(angle) * 1.82, -1.04, Math.sin(angle) * 1.82);
      rigGroup.add(pylon);
    }

    // Central Composite Core Assembly + Fresnel Plasma Aura
    const coreAssembly = new THREE.Group();
    coreAssembly.position.y = 0.22;
    rigGroup.add(coreAssembly);

    const centerJewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.64, 0), coreCrystalMat);
    coreAssembly.add(centerJewel);

    const centerAura = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 32), fresnelAuraMat);
    coreAssembly.add(centerAura);

    const centerCollar = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.055, 16, 48), metalFrameMat);
    centerCollar.rotation.x = Math.PI / 2;
    coreAssembly.add(centerCollar);

    const outerGimbalA = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.038, 14, 64), metalFrameMat);
    outerGimbalA.rotation.x = Math.PI * 0.32;
    coreAssembly.add(outerGimbalA);

    const outerGimbalB = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.028, 12, 64), coreCrystalMat);
    outerGimbalB.rotation.y = Math.PI * 0.25;
    outerGimbalB.rotation.x = -Math.PI * 0.25;
    coreAssembly.add(outerGimbalB);

    // 4 Interactive Clickable System Satellites with Energy-Pulse Conduits
    const clickableMeshes: THREE.Object3D[] = [];
    const pulseTubeMaterials: THREE.ShaderMaterial[] = [];
    const satelliteGroups: {
      group: THREE.Group;
      basePos: THREE.Vector3;
      explodedPos: THREE.Vector3;
      ring: THREE.Mesh;
      meta: NodeMeta;
    }[] = [];

    CORE_NODES.forEach((meta, idx) => {
      const angle = (idx / CORE_NODES.length) * Math.PI * 2;
      const baseRadius = 1.66;
      const baseY = idx % 2 === 0 ? 0.38 : -0.22;

      const satGroup = new THREE.Group();
      const basePos = new THREE.Vector3(
        Math.cos(angle) * baseRadius,
        baseY,
        Math.sin(angle) * baseRadius
      );
      const explodedPos = new THREE.Vector3(
        Math.cos(angle) * 2.4,
        baseY + (idx % 2 === 0 ? 0.58 : -0.35),
        Math.sin(angle) * 2.4
      );
      satGroup.position.copy(basePos);

      const podMat = new THREE.MeshPhysicalMaterial({
        color: meta.color,
        emissive: meta.color,
        emissiveIntensity: 0.45,
        roughness: 0.14,
        metalness: 0.35,
        clearcoat: 1.0,
        iridescence: 0.8,
      });

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), metalFrameMat);
      body.userData.nodeMeta = meta;
      satGroup.add(body);
      clickableMeshes.push(body);

      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), podMat);
      beacon.position.y = 0.34;
      beacon.userData.nodeMeta = meta;
      satGroup.add(beacon);
      clickableMeshes.push(beacon);

      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.022, 12, 32), podMat);
      halo.rotation.x = Math.PI / 2;
      satGroup.add(halo);

      // Animated Shader Energy Conduit
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.22, 0),
        new THREE.Vector3(basePos.x * 0.52, baseY * 0.45 + 0.18, basePos.z * 0.52),
        basePos.clone(),
      ]);
      const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.024, 8, false);
      const pulseMat = createEnergyPulseTubeMaterial({
        baseColor: meta.color,
        pulseColor: 0xffffff,
        speed: 0.65 + idx * 0.1,
        opacity: 0.95,
      });
      pulseTubeMaterials.push(pulseMat);
      rigGroup.add(new THREE.Mesh(tubeGeo, pulseMat));

      rigGroup.add(satGroup);
      satelliteGroups.push({ group: satGroup, basePos, explodedPos, ring: halo, meta });
    });

    // Soft Glowing Volumetric Plasma Orbital Points
    const PACKET_COUNT = 56;
    const packetPositions = new Float32Array(PACKET_COUNT * 3);
    const packetGeo = new THREE.BufferGeometry();
    packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
    const packetMat = new THREE.PointsMaterial({
      size: 0.24,
      map: glowSpriteTex,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const packetPoints = new THREE.Points(packetGeo, packetMat);
    rigGroup.add(packetPoints);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && hits[0].object.userData.nodeMeta) {
        setSelectedNode(hits[0].object.userData.nodeMeta as NodeMeta);
      }
    };
    renderer.domElement.addEventListener('click', handleClick);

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

    const targetColor = new THREE.Color();
    const pacer = createFramePacer(renderer, caps.isSoftwareGl);
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!contextLost) {
        targetColor.setHex(isDarkRef.current ? 0x1e293b : 0xcbd5e1);
        metalFrameMat.color.lerp(targetColor, 0.08);

        fresnelAuraMat.uniforms.uTime.value = elapsed;
        for (let i = 0; i < pulseTubeMaterials.length; i++) {
          pulseTubeMaterials[i].uniforms.uTime.value = elapsed;
        }

        holoDialDisc.rotation.z = elapsed * 0.28;
        centerJewel.rotation.y = elapsed * 0.95;
        centerJewel.rotation.x = Math.sin(elapsed * 0.6) * 0.28;
        outerGimbalA.rotation.z = elapsed * 0.6;
        outerGimbalB.rotation.z = -elapsed * 0.45;

        const isExploded = explodedRef.current;
        for (let i = 0; i < satelliteGroups.length; i++) {
          const sat = satelliteGroups[i];
          const target = isExploded ? sat.explodedPos : sat.basePos;
          const floatY = Math.sin(elapsed * 1.5 + i * 1.5) * 0.09;
          sat.group.position.x = THREE.MathUtils.damp(sat.group.position.x, target.x, 6, dt);
          sat.group.position.y = THREE.MathUtils.damp(sat.group.position.y, target.y + floatY, 6, dt);
          sat.group.position.z = THREE.MathUtils.damp(sat.group.position.z, target.z, 6, dt);
          sat.group.rotation.y = elapsed * 0.5 + i;
          sat.ring.rotation.z = elapsed * 1.25;
        }

        const posAttr = packetGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < PACKET_COUNT; i++) {
          const angle = (i / PACKET_COUNT) * Math.PI * 2 + elapsed * (0.45 + (i % 4) * 0.14);
          const r = (isExploded ? 2.25 : 1.58) + Math.sin(elapsed * 1.6 + i) * 0.15;
          const y = Math.cos(angle * 2 + elapsed) * 0.65 + 0.15;
          posAttr.setXYZ(i, Math.cos(angle) * r, y, Math.sin(angle) * r);
        }
        posAttr.needsUpdate = true;

        controls.update();
        renderer.render(scene, camera);
      }

      pacer.scheduleAfterRender(tick);
    };

    pacer.scheduleAfterRender(tick);

    return () => {
      disposed = true;
      pacer.cancel();
      renderer.domElement.removeEventListener('click', handleClick);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      resizeObserver.disconnect();
      controls.dispose();
      gridTexture.dispose();
      holoDialTex.dispose();
      glowSpriteTex.dispose();
      disposeSceneGraph(scene);
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [resetSignal]);

  return (
    <div className="relative w-full space-y-3">
      {/* Interactive 3D Viewport */}
      <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-xl overflow-hidden border border-border bg-surface-subtle">
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Crisp solid corner HUD controls */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="px-2.5 py-1 rounded-md bg-neutral-950/90 text-white border border-white/15 text-[10px] font-mono flex items-center gap-1.5 pointer-events-auto">
            <Layers className="w-3 h-3 text-sky-400" />
            <span>DRAG TO ORBIT • CLICK NODES</span>
          </div>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-neutral-950/90 hover:bg-neutral-900 text-white border border-white/15 text-[10px] font-mono cursor-pointer transition-colors"
              title="Toggle Exploded Geometry"
            >
              {exploded ? <Shrink className="w-3 h-3 text-sky-400" /> : <Expand className="w-3 h-3 text-sky-400" />}
              <span>{exploded ? 'Assemble' : 'Explode'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (resetCameraRef.current) resetCameraRef.current();
                else setResetSignal((s) => s + 1);
              }}
              className="p-1.5 rounded-md bg-neutral-950/90 hover:bg-neutral-900 text-white border border-white/15 cursor-pointer transition-colors"
              title="Reset Camera"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Selected 3D Node Telemetry Readout */}
      <div className="p-3 rounded-xl bg-surface-subtle border border-border flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
            Active Node • {selectedNode.label}
          </div>
          <div className="text-xs font-mono text-foreground font-semibold truncate mt-0.5">
            {selectedNode.spec}
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {CORE_NODES.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelectedNode(n)}
              className={`px-2 py-1 rounded-md text-[10px] font-mono cursor-pointer transition-colors border ${
                selectedNode.id === n.id
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 border-transparent font-bold'
                  : 'bg-surface text-foreground-muted border-border hover:text-foreground'
              }`}
            >
              {n.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
