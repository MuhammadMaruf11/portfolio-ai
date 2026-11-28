'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  createBlueprintGridTexture,
  createEnergyPulseTubeMaterial,
  createFramePacer,
  createFresnelAuraMaterial,
  createGlowSpriteTexture,
  createHoloDialTexture,
  createProjectScreenTexture,
  detectWebGLCapabilities,
  disposeSceneGraph,
} from '@/lib/three/webgl';

export interface ProjectBlueprint3DProps {
  projectName: string;
  projectType?: string;
  accentHex?: string;
  coverImage?: string;
  myRole?: string;
  frontendTechs?: string[];
  backendTechs?: string[];
  databaseTechs?: string[];
  infraTechs?: string[];
  className?: string;
}

type TierFocus = 'all' | 'ui' | 'api' | 'data';

function createRoundedPanelShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

/**
 * Composite Explodable 3D Project Model explaining how an individual software project's
 * Frontend Display/Device, API Service Core, and Database/Cloud Persistence tiers work together.
 */
export function ProjectBlueprint3D({
  projectName,
  projectType = 'Full Stack',
  accentHex = '#38bdf8',
  coverImage,
  myRole = 'Lead Full-Stack Engineer',
  frontendTechs = [],
  backendTechs = [],
  databaseTechs = [],
  infraTechs = [],
  className = '',
}: ProjectBlueprint3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [exploded, setExploded] = useState(false);
  const [focusTier, setFocusTier] = useState<TierFocus>('all');
  const [autoRotate, setAutoRotate] = useState(true);
  const [dockExpanded, setDockExpanded] = useState(true);

  const explodedRef = useRef(exploded);
  const focusTierRef = useRef<TierFocus>(focusTier);
  const autoRotateRef = useRef(autoRotate);
  const resetCamRef = useRef(false);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    focusTierRef.current = focusTier;
  }, [focusTier]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const isMobileProject = /mobile|ios|android|expo|native/i.test(projectType);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) return;

    let disposed = false;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(4.8, 2.7, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !caps.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(caps.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !caps.isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enableZoom = true;
    controls.minDistance = 4.0;
    controls.maxDistance = 10.5;
    controls.enablePan = false;
    controls.autoRotate = !caps.isSoftwareGl;
    controls.autoRotateSpeed = 0.85;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(0, 0.25, 0);

    const onControlStart = () => {
      resetCamRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const accentColor = new THREE.Color(accentHex);
    const accentNum = accentColor.getHex();

    // 3-Point Warm/Cool Studio Rig
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.8);
    keyLight.position.set(6, 9, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(accentNum, 1.4);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    // Procedural Textures
    const holoDialTex = createHoloDialTexture(accentHex, '#818cf8', 512);
    const glowSpriteTex = createGlowSpriteTexture(128);
    const gridTex = createBlueprintGridTexture({
      bgColor: '#0f172a',
      lineColor: 'rgba(148, 163, 184, 0.16)',
      accentColor: accentHex,
      anisotropy: caps.maxAnisotropy,
    });
    const proceduralScreenTex = createProjectScreenTexture({
      title: projectName,
      subtitle: `${projectType} · ${myRole}`,
      accentHex,
      anisotropy: caps.maxAnisotropy,
    });

    const projectRoot = new THREE.Group();
    scene.add(projectRoot);

    // Pedestal Holographic Dial
    const baseDial = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 5.8),
      new THREE.MeshBasicMaterial({
        map: holoDialTex,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    baseDial.rotation.x = -Math.PI / 2;
    baseDial.position.y = -1.78;
    projectRoot.add(baseDial);

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.25,
    });
    const brushedAluminumMat = new THREE.MeshPhysicalMaterial({
      color: 0xd1d5db,
      metalness: 0.92,
      roughness: 0.18,
      anisotropy: 0.75,
    });
    const accentGlowMat = new THREE.MeshPhysicalMaterial({
      color: accentNum,
      emissive: accentNum,
      emissiveIntensity: 0.7,
      roughness: 0.15,
      metalness: 0.45,
      clearcoat: 1.0,
    });

    // =========================================================================
    // TIER 3 (TOP): CLIENT DEVICE / INTERFACE LAYER
    // =========================================================================
    const uiTierGroup = new THREE.Group();
    const uiRestY = 0.95;
    uiTierGroup.position.y = uiRestY;
    projectRoot.add(uiTierGroup);

    const screenMaterial = new THREE.MeshStandardMaterial({
      map: proceduralScreenTex,
      emissiveMap: proceduralScreenTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.78,
      roughness: 0.2,
      metalness: 0.1,
    });

    // Attempt CORS-safe upgrade to actual project screenshot if URL is compatible
    let loadedCoverTex: THREE.Texture | null = null;
    if (coverImage && !coverImage.endsWith('.svg')) {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      loader.load(
        coverImage,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = caps.maxAnisotropy;
          loadedCoverTex = tex;
          screenMaterial.map = tex;
          screenMaterial.emissiveMap = tex;
          screenMaterial.needsUpdate = true;
        },
        undefined,
        () => {
          // Retain crisp procedural screen texture seamlessly on load error
        }
      );
    }

    if (isMobileProject) {
      // Twin Precision Smartphone + Tablet Assembly
      const phoneChassisGeo = new THREE.ExtrudeGeometry(createRoundedPanelShape(1.05, 2.05, 0.15), {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 3,
      });
      phoneChassisGeo.center();
      const phoneChassis = new THREE.Mesh(phoneChassisGeo, brushedAluminumMat);
      phoneChassis.position.set(0, 0.25, 0.2);
      uiTierGroup.add(phoneChassis);

      const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.85), screenMaterial);
      phoneScreen.position.set(0, 0.25, 0.285);
      uiTierGroup.add(phoneScreen);

      const sideWing = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.35, 0.04),
        new THREE.MeshPhysicalMaterial({
          color: accentNum,
          emissive: accentNum,
          emissiveIntensity: 0.25,
          transparent: true,
          opacity: caps.isSoftwareGl ? 0.38 : 0.5,
          roughness: 0.1,
          clearcoat: 1.0,
        })
      );
      sideWing.position.set(1.15, 0.15, -0.1);
      sideWing.rotation.y = -0.35;
      uiTierGroup.add(sideWing);
    } else {
      // Bevelled Ultrawide Studio Display + Twin Floating Component Side Panes
      const displayChassisGeo = new THREE.ExtrudeGeometry(createRoundedPanelShape(3.05, 1.82, 0.12), {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.035,
        bevelSegments: 3,
      });
      displayChassisGeo.center();
      const displayChassis = new THREE.Mesh(displayChassisGeo, brushedAluminumMat);
      displayChassis.position.set(0, 0.35, 0);
      uiTierGroup.add(displayChassis);

      const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.62), screenMaterial);
      screenPlane.position.set(0, 0.35, 0.09);
      uiTierGroup.add(screenPlane);

      // Stand neck
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.65, 0.14), darkMetalMat);
      neck.position.set(0, -0.75, -0.08);
      uiTierGroup.add(neck);

      // Flanking translucent UI modules
      const wingLeft = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.95, 0.04),
        new THREE.MeshPhysicalMaterial({
          color: accentNum,
          emissive: accentNum,
          emissiveIntensity: 0.25,
          transparent: true,
          opacity: caps.isSoftwareGl ? 0.38 : 0.48,
          roughness: 0.12,
          clearcoat: 1.0,
        })
      );
      wingLeft.position.set(-1.95, 0.35, 0.28);
      wingLeft.rotation.y = 0.38;
      uiTierGroup.add(wingLeft);

      const wingRight = wingLeft.clone();
      wingRight.position.set(1.95, 0.35, 0.28);
      wingRight.rotation.y = -0.38;
      uiTierGroup.add(wingRight);
    }

    // Frontend stack micro-nodes orbiting UI layer
    const feOrbCount = Math.max(2, Math.min(frontendTechs.length || 3, 5));
    for (let i = 0; i < feOrbCount; i++) {
      const a = (i / feOrbCount) * Math.PI * 2;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), accentGlowMat);
      orb.position.set(Math.cos(a) * 2.1, 0.4 + Math.sin(a * 2) * 0.25, Math.sin(a) * 1.1);
      uiTierGroup.add(orb);
    }

    // =========================================================================
    // TIER 2 (MIDDLE): API GATEWAY, AUTH & SERVICE CORE
    // =========================================================================
    const apiTierGroup = new THREE.Group();
    const apiRestY = -0.32;
    apiTierGroup.position.y = apiRestY;
    projectRoot.add(apiTierGroup);

    const apiPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.65, 0.18, 6), darkMetalMat);
    apiTierGroup.add(apiPlate);

    const apiEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.CylinderGeometry(1.6, 1.68, 0.2, 6)),
      new THREE.LineBasicMaterial({ color: accentNum, transparent: true, opacity: 0.9 })
    );
    apiTierGroup.add(apiEdges);

    const apiCoreCrystal = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.36, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0x818cf8,
        emissive: 0x4f46e5,
        emissiveIntensity: 0.7,
        roughness: 0.1,
        metalness: 0.35,
        clearcoat: 1.0,
        iridescence: 1.0,
      })
    );
    apiCoreCrystal.position.y = 0.24;
    apiTierGroup.add(apiCoreCrystal);

    const apiAuraMat = createFresnelAuraMaterial({ color: accentNum, rimPower: 2.0, opacity: 0.7 });
    const apiAura = new THREE.Mesh(new THREE.SphereGeometry(0.65, 24, 24), apiAuraMat);
    apiAura.position.y = 0.2;
    apiTierGroup.add(apiAura);

    const beNodeCount = Math.max(2, Math.min(backendTechs.length || 3, 6));
    for (let b = 0; b < beNodeCount; b++) {
      const ang = (b / beNodeCount) * Math.PI * 2;
      const node = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.24), brushedAluminumMat);
      node.position.set(Math.cos(ang) * 1.15, 0.16, Math.sin(ang) * 1.15);
      node.rotation.y = -ang;
      apiTierGroup.add(node);
    }

    // =========================================================================
    // TIER 1 (BOTTOM): DATABASE VAULT & INFRASTRUCTURE PLINTH
    // =========================================================================
    const dataTierGroup = new THREE.Group();
    const dataRestY = -1.25;
    dataTierGroup.position.y = dataRestY;
    projectRoot.add(dataTierGroup);

    const dbPlatter1 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.85, 0.2, 32),
      new THREE.MeshStandardMaterial({
        map: gridTex,
        color: 0x1e293b,
        metalness: 0.72,
        roughness: 0.3,
      })
    );
    dataTierGroup.add(dbPlatter1);

    const dbPlatter2 = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.5, 0.16, 32), darkMetalMat);
    dbPlatter2.position.y = 0.22;
    dataTierGroup.add(dbPlatter2);

    const dbGlowRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.68, 0.032, 12, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.8,
        roughness: 0.2,
      })
    );
    dbGlowRing.rotation.x = Math.PI / 2;
    dbGlowRing.position.y = 0.12;
    dataTierGroup.add(dbGlowRing);

    const dbNodeCount = Math.max(2, Math.min((databaseTechs.length + infraTechs.length) || 3, 5));
    for (let d = 0; d < dbNodeCount; d++) {
      const ang = (d / dbNodeCount) * Math.PI * 2 + 0.3;
      const cacheCube = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.22, 0.22),
        new THREE.MeshStandardMaterial({
          color: 0x34d399,
          emissive: 0x059669,
          emissiveIntensity: 0.65,
          roughness: 0.25,
          metalness: 0.5,
        })
      );
      cacheCube.position.set(Math.cos(ang) * 1.25, 0.35, Math.sin(ang) * 1.25);
      dataTierGroup.add(cacheCube);
    }

    // Optical GLSL Energy Conduits linking all 3 tiers
    const conduitMaterials: THREE.ShaderMaterial[] = [];
    const conduitAngles = [0.4, Math.PI - 0.4];
    conduitAngles.forEach((ang) => {
      const r = 1.48;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(ang) * r, -1.15, Math.sin(ang) * r),
        new THREE.Vector3(Math.cos(ang) * (r + 0.25), -0.32, Math.sin(ang) * (r + 0.25)),
        new THREE.Vector3(Math.cos(ang) * r, 0.72, Math.sin(ang) * r),
      ]);
      const pulseMat = createEnergyPulseTubeMaterial({
        baseColor: accentNum,
        pulseColor: 0xffffff,
        speed: 0.65,
        opacity: 0.95,
      });
      conduitMaterials.push(pulseMat);
      projectRoot.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.026, 8, false), pulseMat));
    });

    // Volumetric glow star dust
    const STAR_COUNT = 64;
    const starPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 2.4 + Math.random() * 2.2;
      starPos[i * 3] = Math.cos(ang) * rad;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
      starPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starPoints = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.22,
        map: glowSpriteTex,
        color: accentNum,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    projectRoot.add(starPoints);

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

    const defaultCamPos = new THREE.Vector3(4.8, 2.7, 6.2);
    const pacer = createFramePacer(renderer, caps.isSoftwareGl);
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!contextLost) {
        const isExploded = explodedRef.current;
        const focus = focusTierRef.current;

        controls.autoRotate = !caps.isSoftwareGl && autoRotateRef.current;

        if (resetCamRef.current) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 6, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 6, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 6, dt);
          if (camera.position.distanceTo(defaultCamPos) < 0.05) {
            resetCamRef.current = false;
          }
        }

        const uiTargetY = isExploded ? uiRestY + 0.65 : uiRestY;
        const apiTargetY = apiRestY;
        const dataTargetY = isExploded ? dataRestY - 0.32 : dataRestY;

        uiTierGroup.position.y = THREE.MathUtils.damp(uiTierGroup.position.y, uiTargetY + Math.sin(elapsed * 1.1) * 0.04, 7, dt);
        apiTierGroup.position.y = THREE.MathUtils.damp(apiTierGroup.position.y, apiTargetY, 7, dt);
        dataTierGroup.position.y = THREE.MathUtils.damp(dataTierGroup.position.y, dataTargetY, 7, dt);

        // Scale/Focus emphasis
        const uiTargetScale = focus === 'all' || focus === 'ui' ? 1.0 : 0.88;
        const apiTargetScale = focus === 'all' || focus === 'api' ? 1.0 : 0.88;
        const dataTargetScale = focus === 'all' || focus === 'data' ? 1.0 : 0.88;

        uiTierGroup.scale.setScalar(THREE.MathUtils.damp(uiTierGroup.scale.x, uiTargetScale, 7, dt));
        apiTierGroup.scale.setScalar(THREE.MathUtils.damp(apiTierGroup.scale.x, apiTargetScale, 7, dt));
        dataTierGroup.scale.setScalar(THREE.MathUtils.damp(dataTierGroup.scale.x, dataTargetScale, 7, dt));

        let camTargetY = 0.25;
        if (focus === 'ui') camTargetY = uiTargetY + 0.2;
        else if (focus === 'api') camTargetY = apiTargetY;
        else if (focus === 'data') camTargetY = dataTargetY;
        controls.target.y = THREE.MathUtils.damp(controls.target.y, camTargetY, 5, dt);

        baseDial.rotation.z = elapsed * 0.2;
        apiCoreCrystal.rotation.y = elapsed * 0.85;
        apiCoreCrystal.rotation.x = Math.sin(elapsed * 0.7) * 0.3;
        starPoints.rotation.y = elapsed * 0.07;

        apiAuraMat.uniforms.uTime.value = elapsed;
        for (let i = 0; i < conduitMaterials.length; i++) {
          conduitMaterials[i].uniforms.uTime.value = elapsed;
        }

        controls.update();
        renderer.render(scene, camera);
      }

      pacer.scheduleAfterRender(tick);
    };

    pacer.scheduleAfterRender(tick);

    return () => {
      disposed = true;
      pacer.cancel();
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      resizeObserver.disconnect();
      controls.dispose();
      holoDialTex.dispose();
      glowSpriteTex.dispose();
      gridTex.dispose();
      proceduralScreenTex.dispose();
      if (loadedCoverTex) {
        loadedCoverTex.dispose();
      }
      disposeSceneGraph(scene);
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [accentHex, coverImage, isMobileProject, myRole, projectName, projectType, frontendTechs.length, backendTechs.length, databaseTechs.length, infraTechs.length]);

  const tierSummary =
    focusTier === 'ui'
      ? `Presentation Layer: ${frontendTechs.slice(0, 4).join(', ') || 'Next.js, React, Tailwind CSS'}`
      : focusTier === 'api'
      ? `API & Service Core: ${backendTechs.slice(0, 4).join(', ') || 'Node.js, REST APIs, JWT Auth'}`
      : focusTier === 'data'
      ? `Data & Infra Plinth: ${[...databaseTechs, ...infraTechs].slice(0, 4).join(', ') || 'PostgreSQL, Redis, Docker'}`
      : `${projectName} · Drag 360° or Explode Layers to inspect UI, API & Data flow`;

  return (
    <div
      className={`relative w-full h-[380px] sm:h-[440px] rounded-2xl border border-border bg-[#0A0E17] overflow-hidden shadow-md ${className}`}
    >
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Minimal Top-Left Title Badge */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <div className="px-3 py-1.5 rounded-lg bg-neutral-950/90 border border-white/15 text-white text-[11px] font-mono flex items-center gap-2 shadow-sm max-w-[80%]">
          <span
            className="w-2.5 h-2.5 rounded-xs shrink-0"
            style={{ backgroundColor: accentHex }}
          />
          <span className="font-bold truncate">{projectName} · 3D Blueprint</span>
        </div>

        <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-neutral-950/85 border border-white/10 text-slate-300 text-[10px] font-mono shrink-0">
          {projectType}
        </span>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-[780px] flex flex-col items-center pointer-events-none z-10">
        <button
          type="button"
          onClick={() => setDockExpanded((v) => !v)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg rounded-b-md bg-neutral-950/90 hover:bg-neutral-900 text-slate-200 border border-white/15 text-[10px] font-mono cursor-pointer shadow-sm"
        >
          {dockExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          <span>{dockExpanded ? 'Hide Blueprint Controls' : 'Show Blueprint Controls'}</span>
        </button>

        {dockExpanded && (
          <div className="pointer-events-auto w-full rounded-xl bg-neutral-950/95 border border-white/15 p-2.5 sm:p-3 text-white shadow-xl space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                {[
                  { id: 'all' as const, label: 'Full Stack' },
                  { id: 'ui' as const, label: '01 · UI Layer' },
                  { id: 'api' as const, label: '02 · API Core' },
                  { id: 'data' as const, label: '03 · Data Vault' },
                ].map((item) => (
                  <button
                    key={`bp-tier-${item.id}`}
                    type="button"
                    onClick={() => setFocusTier(item.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap ${
                      focusTier === item.id
                        ? 'bg-white text-neutral-950 font-bold'
                        : 'bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                    exploded
                      ? 'bg-sky-500 text-neutral-950 border-sky-400 font-bold'
                      : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/15'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{exploded ? 'Assemble' : 'Explode'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 cursor-pointer"
                  title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
                >
                  {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFocusTier('all');
                    resetCamRef.current = true;
                  }}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 cursor-pointer"
                  title="Reset view"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="pt-1.5 border-t border-white/10 text-[11px] font-mono text-slate-300 truncate">
              {tierSummary}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
