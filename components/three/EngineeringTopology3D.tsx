'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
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

interface EngineeringTopology3DProps {
  activeDomain: string;
  onSelectDomain: (domainId: string) => void;
}

const LAYER_CONFIGS = [
  { id: 'frontend', label: '01 · Client & Next.js', y: 1.55, color: 0x38bdf8 },
  { id: 'backend', label: '02 · Node / NestJS Services', y: 0.52, color: 0x818cf8 },
  { id: 'database', label: '03 · PostgreSQL & Redis', y: -0.52, color: 0x34d399 },
  { id: 'devops_mobile', label: '04 · Docker, CI/CD & Mobile', y: -1.55, color: 0xf59e0b },
];

/**
 * Interactive 3D Full-Stack Topology & Pipeline Stage.
 * Features rotating Holo Radar base disc, Fresnel aura energy halos,
 * GLSL energy pulse fiber conduits, and soft sprite star dust.
 */
export function EngineeringTopology3D({
  activeDomain,
  onSelectDomain,
}: EngineeringTopology3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(resolvedTheme === 'dark');
  const activeDomainRef = useRef(activeDomain);
  const onSelectRef = useRef(onSelectDomain);

  useEffect(() => {
    isDarkRef.current = resolvedTheme === 'dark';
  }, [resolvedTheme]);

  useEffect(() => {
    activeDomainRef.current = activeDomain;
  }, [activeDomain]);

  useEffect(() => {
    onSelectRef.current = onSelectDomain;
  }, [onSelectDomain]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    camera.position.set(5.4, 2.5, 6.4);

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

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !caps.isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = !caps.isSoftwareGl;
    controls.autoRotateSpeed = 0.72;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.65;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xf0f9ff, 0x0f172a, 0.95);
    scene.add(hemi);

    const dirKey = new THREE.DirectionalLight(0xffffff, 1.45);
    dirKey.position.set(6, 8, 6);
    scene.add(dirKey);

    const dirRim = new THREE.DirectionalLight(0x38bdf8, 1.1);
    dirRim.position.set(-6, 3, -5);
    scene.add(dirRim);

    const gridTex = createBlueprintGridTexture({
      bgColor: isDarkRef.current ? '#111827' : '#f1f5f9',
      lineColor: isDarkRef.current ? 'rgba(148, 163, 184, 0.16)' : 'rgba(15, 23, 42, 0.09)',
      accentColor: '#38bdf8',
      anisotropy: caps.maxAnisotropy,
    });
    const holoDialTex = createHoloDialTexture('#38bdf8', '#34d399', 512);
    const glowSpriteTex = createGlowSpriteTexture(128);

    const stackRoot = new THREE.Group();
    scene.add(stackRoot);

    // Holographic rotating base compass disc under the stack
    const baseDial = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 6.8),
      new THREE.MeshBasicMaterial({
        map: holoDialTex,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    baseDial.rotation.x = -Math.PI / 2;
    baseDial.position.y = -2.05;
    stackRoot.add(baseDial);

    const clickableMeshes: THREE.Object3D[] = [];
    const tierObjects: {
      id: string;
      group: THREE.Group;
      baseY: number;
      railMat: THREE.MeshPhysicalMaterial;
      plateMat: THREE.MeshStandardMaterial;
      auraMat: THREE.ShaderMaterial;
      color: number;
    }[] = [];

    LAYER_CONFIGS.forEach((layer, idx) => {
      const tierGroup = new THREE.Group();
      tierGroup.position.y = layer.y;

      const plateMat = new THREE.MeshStandardMaterial({
        map: gridTex,
        color: isDarkRef.current ? 0x1e293b : 0xe2e8f0,
        roughness: 0.4,
        metalness: 0.38,
      });

      const railMat = new THREE.MeshPhysicalMaterial({
        color: layer.color,
        emissive: layer.color,
        emissiveIntensity: 0.4,
        roughness: 0.15,
        metalness: 0.5,
        clearcoat: 1.0,
        iridescence: 0.75,
      });

      const auraMat = createFresnelAuraMaterial({
        color: layer.color,
        rimPower: 2.0,
        opacity: 0.6,
      });

      const plate = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.14, 2.25), plateMat);
      plate.userData.domainId = layer.id;
      tierGroup.add(plate);
      clickableMeshes.push(plate);

      const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.29, 0.16, 2.29));
      const frameLines = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: layer.color, transparent: true, opacity: 0.85 })
      );
      tierGroup.add(frameLines);

      // Composite Micro-Compute Modules + Fresnel Aura Halo Sphere on active tier
      for (let m = 0; m < 3; m++) {
        const mod = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 0.48), railMat);
        mod.position.set(-0.95 + m * 0.95, 0.15, idx % 2 === 0 ? 0.3 : -0.3);
        mod.userData.domainId = layer.id;
        tierGroup.add(mod);
        clickableMeshes.push(mod);
      }

      const tierHalo = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 24), auraMat);
      tierHalo.scale.set(1.9, 0.35, 1.3);
      tierHalo.position.y = 0.08;
      tierGroup.add(tierHalo);

      if (idx < LAYER_CONFIGS.length - 1) {
        const pillarGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.04, 10);
        const corners = [
          [-1.4, -0.52, -0.9],
          [1.4, -0.52, -0.9],
          [-1.4, -0.52, 0.9],
          [1.4, -0.52, 0.9],
        ];
        corners.forEach(([cx, cy, cz]) => {
          const pillar = new THREE.Mesh(pillarGeo, plateMat);
          pillar.position.set(cx, cy, cz);
          tierGroup.add(pillar);
        });
      }

      stackRoot.add(tierGroup);
      tierObjects.push({
        id: layer.id,
        group: tierGroup,
        baseY: layer.y,
        railMat,
        plateMat,
        auraMat,
        color: layer.color,
      });
    });

    // Vertical Energy Pulse Conduits (`TubeGeometry` + `createEnergyPulseTubeMaterial`)
    const conduitCurves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.25, 1.55, 0.72),
        new THREE.Vector3(-1.62, 0.52, 0.72),
        new THREE.Vector3(-1.25, -0.52, 0.72),
        new THREE.Vector3(-1.62, -1.55, 0.72),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.25, -1.55, -0.72),
        new THREE.Vector3(1.62, -0.52, -0.72),
        new THREE.Vector3(1.25, 0.52, -0.72),
        new THREE.Vector3(1.62, 1.55, -0.72),
      ]),
    ];

    const conduitMaterials: THREE.ShaderMaterial[] = [];
    conduitCurves.forEach((curve, idx) => {
      const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.03, 8, false);
      const pulseMat = createEnergyPulseTubeMaterial({
        baseColor: idx === 0 ? 0x38bdf8 : 0x34d399,
        pulseColor: 0xffffff,
        speed: idx === 0 ? 0.55 : 0.45,
        opacity: 0.95,
      });
      conduitMaterials.push(pulseMat);
      stackRoot.add(new THREE.Mesh(tubeGeo, pulseMat));
    });

    // Ambient Volumetric Sprite Dust surrounding topology
    const DUST_COUNT = 72;
    const dustPositions = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 8;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.24,
      map: glowSpriteTex,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    stackRoot.add(dustPoints);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && hits[0].object.userData.domainId) {
        const clickedId = String(hits[0].object.userData.domainId);
        onSelectRef.current(activeDomainRef.current === clickedId ? 'all' : clickedId);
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

    const tmpColor = new THREE.Color();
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
        const activeId = activeDomainRef.current;
        const dark = isDarkRef.current;
        let targetCameraY = 0;

        baseDial.rotation.z = elapsed * 0.2;
        dustPoints.rotation.y = elapsed * 0.08;

        for (let i = 0; i < conduitMaterials.length; i++) {
          conduitMaterials[i].uniforms.uTime.value = elapsed;
        }

        for (let i = 0; i < tierObjects.length; i++) {
          const t = tierObjects[i];
          const isHighlighted = activeId === 'all' || activeId === t.id;
          const isFocused = activeId === t.id;

          if (isFocused) {
            targetCameraY = t.baseY;
          }

          const targetScale = isFocused ? 1.1 : isHighlighted ? 1.0 : 0.92;
          const dampedScale = THREE.MathUtils.damp(t.group.scale.x, targetScale, 7, dt);
          t.group.scale.set(dampedScale, 1, dampedScale);

          const floatOffset = Math.sin(elapsed * 1.15 + i * 1.1) * 0.045;
          t.group.position.y = THREE.MathUtils.damp(t.group.position.y, t.baseY + floatOffset, 6, dt);

          t.railMat.emissiveIntensity = THREE.MathUtils.damp(
            t.railMat.emissiveIntensity,
            isFocused ? 1.0 : isHighlighted ? 0.4 : 0.12,
            6,
            dt
          );
          t.auraMat.uniforms.uTime.value = elapsed;
          t.auraMat.uniforms.uOpacity.value = THREE.MathUtils.damp(
            t.auraMat.uniforms.uOpacity.value,
            isFocused ? 0.95 : isHighlighted ? 0.35 : 0.05,
            6,
            dt
          );

          tmpColor.setHex(dark ? 0x1e293b : 0xe2e8f0);
          t.plateMat.color.lerp(tmpColor, 0.08);
        }

        controls.target.y = THREE.MathUtils.damp(controls.target.y, targetCameraY, 5, dt);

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
      gridTex.dispose();
      holoDialTex.dispose();
      glowSpriteTex.dispose();
      disposeSceneGraph(scene);
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-64 sm:h-72 lg:h-80 rounded-2xl border border-border bg-surface overflow-hidden shadow-xs">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-neutral-950/90 text-white border border-white/15 text-[10px] font-mono pointer-events-none">
        INTERACTIVE 3D TOPOLOGY • CLICK LAYER OR DRAG TO INSPECT
      </div>
      <div className="hidden sm:flex absolute bottom-3 right-3 items-center gap-2 pointer-events-auto">
        {LAYER_CONFIGS.map((layer) => {
          const isSelected = activeDomain === layer.id;
          return (
            <button
              key={`hud-${layer.id}`}
              type="button"
              onClick={() => onSelectDomain(isSelected ? 'all' : layer.id)}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-sky-500 text-neutral-950 border-sky-400 font-bold'
                  : 'bg-neutral-950/85 text-slate-200 border-white/15 hover:bg-neutral-900'
              }`}
            >
              {layer.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
