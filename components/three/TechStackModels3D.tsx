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
import { useTheme } from '@/components/theme/ThemeProvider';

export type TechModelKey = 'frontend' | 'backend' | 'database' | 'devops_mobile';

interface TechModelSpec {
  id: TechModelKey;
  label: string;
  shortLabel: string;
  accentHex: string;
  accentNum: number;
  summary: string;
  featuredTechs: string[];
}

export const TECH_MODEL_SPECS: TechModelSpec[] = [
  {
    id: 'frontend',
    label: 'Frontend Holographic Prism',
    shortLabel: 'Frontend UI',
    accentHex: '#38bdf8',
    accentNum: 0x38bdf8,
    summary: 'Layered SSR Glass Viewport, React Component Plates & Motion State Rings',
    featuredTechs: ['Next.js 15', 'React 19', 'TypeScript', 'Three.js', 'Tailwind v4'],
  },
  {
    id: 'backend',
    label: 'Backend Microservice Reactor',
    shortLabel: 'Backend API',
    accentHex: '#818cf8',
    accentNum: 0x818cf8,
    summary: 'Hexagonal NestJS Compute Chassis, JWT Security Crystal & Fiber API Nodes',
    featuredTechs: ['Node.js', 'NestJS', 'Express', 'REST / GraphQL', 'WebSockets'],
  },
  {
    id: 'database',
    label: 'ACID Storage & Cache Vault',
    shortLabel: 'Data Vault',
    accentHex: '#34d399',
    accentNum: 0x34d399,
    summary: 'Multi-Platter PostgreSQL Disks, Read/Write Ring & High-Speed Redis Cubes',
    featuredTechs: ['PostgreSQL', 'Prisma ORM', 'Redis Cache', 'MongoDB'],
  },
  {
    id: 'devops_mobile',
    label: 'Cloud Cluster & Mobile Rig',
    shortLabel: 'Cloud & Mobile',
    accentHex: '#f59e0b',
    accentNum: 0xf59e0b,
    summary: 'Bevelled React Native OLED Device with Orbiting Docker Runtime Containers',
    featuredTechs: ['Docker', 'React Native', 'CI/CD', 'Cloudinary', 'Nginx'],
  },
];

interface TechStackModels3DProps {
  activeDomain?: string;
  onSelectDomain?: (domainId: string) => void;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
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

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0.0, 'rgba(2, 6, 23, 0.65)');
    grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.22)');
    grad.addColorStop(1.0, 'rgba(2, 6, 23, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Interactive 3D Technology Workbench featuring 4 bespoke multi-part procedural
 * engineering models that visually explain Frontend, Backend, Database, and Cloud/Mobile systems.
 */
export function TechStackModels3D({ activeDomain = 'all', onSelectDomain }: TechStackModels3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  const isSpecificDomain =
    activeDomain === 'frontend' ||
    activeDomain === 'backend' ||
    activeDomain === 'database' ||
    activeDomain === 'devops_mobile';

  const [localSelectedModel, setLocalSelectedModel] = useState<TechModelKey>(
    isSpecificDomain ? activeDomain : 'frontend'
  );
  const selectedModel: TechModelKey = isSpecificDomain ? activeDomain : localSelectedModel;

  const [exploded, setExploded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [focusedTechState, setFocusedTechState] = useState<{ domain: TechModelKey; tech: string } | null>(null);
  const focusedTech = focusedTechState?.domain === selectedModel ? focusedTechState.tech : null;

  const selectedModelRef = useRef<TechModelKey>(selectedModel);
  const explodedRef = useRef<boolean>(exploded);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const isDarkRef = useRef<boolean>(resolvedTheme === 'dark');
  const resetCamFlagRef = useRef<boolean>(false);

  useEffect(() => {
    selectedModelRef.current = selectedModel;
  }, [selectedModel]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    isDarkRef.current = resolvedTheme === 'dark';
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(4.5, 2.5, 5.8);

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
    controls.minDistance = 3.8;
    controls.maxDistance = 9.5;
    controls.enablePan = false;
    controls.autoRotate = !caps.isSoftwareGl;
    controls.autoRotateSpeed = 0.9;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(0, 0.25, 0);

    const onControlStart = () => {
      resetCamFlagRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.75);
    keyLight.position.set(6, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
    rimLight.position.set(-6, 4, -6);
    scene.add(rimLight);

    const accentPointLight = new THREE.PointLight(0x38bdf8, 1.4, 14);
    accentPointLight.position.set(0, 2.4, 2.2);
    scene.add(accentPointLight);

    // Procedural Textures
    const holoDialTex = createHoloDialTexture('#38bdf8', '#818cf8', 512);
    const glowSpriteTex = createGlowSpriteTexture(128);
    const shadowTex = createContactShadowTexture();
    const gridTex = createBlueprintGridTexture({
      bgColor: '#0f172a',
      lineColor: 'rgba(148, 163, 184, 0.16)',
      accentColor: '#38bdf8',
      anisotropy: caps.maxAnisotropy,
    });
    const uiScreenTex = createProjectScreenTexture({
      title: 'Next.js 15 / React 19',
      subtitle: 'Streaming SSR · Component Prism',
      accentHex: '#38bdf8',
      anisotropy: caps.maxAnisotropy,
    });
    const mobileScreenTex = createProjectScreenTexture({
      title: 'React Native · Docker',
      subtitle: 'Multi-Platform CI/CD Cluster',
      accentHex: '#f59e0b',
      anisotropy: caps.maxAnisotropy,
    });

    const stageRoot = new THREE.Group();
    scene.add(stageRoot);

    // Contact shadow + Holographic Pedestal Base (shared grounded anchor)
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 5.8),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.5,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.62;
    stageRoot.add(shadowPlane);

    const pedestalDial = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 5.2),
      new THREE.MeshBasicMaterial({
        map: holoDialTex,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    pedestalDial.rotation.x = -Math.PI / 2;
    pedestalDial.position.y = -1.58;
    stageRoot.add(pedestalDial);

    const pedestalRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.035, 16, 64),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    pedestalRim.rotation.x = Math.PI / 2;
    pedestalRim.position.y = -1.55;
    stageRoot.add(pedestalRim);

    // Ambient volumetric particles
    const PARTICLE_COUNT = 84;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.1 + Math.random() * 2.4;
      pPositions[i * 3] = Math.cos(a) * r;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      pPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.24,
      map: glowSpriteTex,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    stageRoot.add(particles);

    // Shared PBR materials
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.88,
      roughness: 0.24,
    });
    const brushedAluminumMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.92,
      roughness: 0.18,
      anisotropy: 0.75,
    });

    interface ExplodablePart {
      obj: THREE.Object3D;
      restPos: THREE.Vector3;
      explodeOffset: THREE.Vector3;
    }

    const explodables: Record<TechModelKey, ExplodablePart[]> = {
      frontend: [],
      backend: [],
      database: [],
      devops_mobile: [],
    };
    const pulseMaterials: THREE.ShaderMaterial[] = [];
    const auraMaterials: THREE.ShaderMaterial[] = [];

    // =========================================================================
    // MODEL 1: FRONTEND HOLOGRAPHIC PRISM (8 composite parts)
    // =========================================================================
    const frontendGroup = new THREE.Group();
    stageRoot.add(frontendGroup);

    // 1. Lathe pedestal column
    const lathePts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.85, 0),
      new THREE.Vector2(0.75, 0.16),
      new THREE.Vector2(0.24, 0.3),
      new THREE.Vector2(0.18, 0.72),
      new THREE.Vector2(0, 0.75),
    ];
    const feStand = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 32), darkMetalMat);
    feStand.position.y = -1.55;
    frontendGroup.add(feStand);

    // 2. Bevelled Display Chassis
    const monitorFrameGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(2.95, 1.85, 0.14), {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    monitorFrameGeo.center();
    const feChassis = new THREE.Mesh(monitorFrameGeo, brushedAluminumMat);
    feChassis.position.set(0, 0.2, -0.15);
    frontendGroup.add(feChassis);
    explodables.frontend.push({
      obj: feChassis,
      restPos: new THREE.Vector3(0, 0.2, -0.15),
      explodeOffset: new THREE.Vector3(0, 0, -0.55),
    });

    // 3. Illuminated UI Viewport Screen
    const feScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.65, 1.6),
      new THREE.MeshStandardMaterial({
        map: uiScreenTex,
        emissiveMap: uiScreenTex,
        emissive: 0xffffff,
        emissiveIntensity: 0.82,
        roughness: 0.22,
        metalness: 0.1,
      })
    );
    feScreen.position.set(0, 0.2, -0.04);
    frontendGroup.add(feScreen);
    explodables.frontend.push({
      obj: feScreen,
      restPos: new THREE.Vector3(0, 0.2, -0.04),
      explodeOffset: new THREE.Vector3(0, 0, -0.1),
    });

    // 4-6. Floating Layered React/Component Glass Plates
    const plateOffsets = [
      { pos: new THREE.Vector3(-0.68, 0.42, 0.34), size: [1.1, 0.7, 0.04] as [number, number, number], col: 0x38bdf8, exp: new THREE.Vector3(-0.45, 0.22, 0.65) },
      { pos: new THREE.Vector3(0.66, 0.36, 0.42), size: [1.05, 0.72, 0.04] as [number, number, number], col: 0x818cf8, exp: new THREE.Vector3(0.45, 0.15, 0.85) },
      { pos: new THREE.Vector3(0, -0.3, 0.48), size: [2.15, 0.56, 0.04] as [number, number, number], col: 0x0ea5e9, exp: new THREE.Vector3(0, -0.25, 1.05) },
    ];
    plateOffsets.forEach((cfg) => {
      const pMat = new THREE.MeshPhysicalMaterial({
        color: cfg.col,
        emissive: cfg.col,
        emissiveIntensity: 0.25,
        roughness: 0.12,
        metalness: 0.15,
        clearcoat: 1.0,
        transparent: true,
        opacity: caps.isSoftwareGl ? 0.42 : 0.58,
      });
      const plate = new THREE.Mesh(new THREE.BoxGeometry(...cfg.size), pMat);
      plate.position.copy(cfg.pos);
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(...cfg.size)),
        new THREE.LineBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.8 })
      );
      plate.add(edge);
      frontendGroup.add(plate);
      explodables.frontend.push({
        obj: plate,
        restPos: cfg.pos.clone(),
        explodeOffset: cfg.exp,
      });
    });

    // 7-8. Orbiting Motion State Gyro Rings
    const feRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.025, 12, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.6,
      })
    );
    feRing1.position.y = 0.2;
    feRing1.rotation.set(Math.PI * 0.35, 0.2, 0);
    frontendGroup.add(feRing1);

    // =========================================================================
    // MODEL 2: BACKEND MICROSERVICE & API REACTOR (10 composite parts)
    // =========================================================================
    const backendGroup = new THREE.Group();
    stageRoot.add(backendGroup);

    // Hexagonal server core base
    const hexBase = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.35, 6), darkMetalMat);
    hexBase.position.y = -1.35;
    backendGroup.add(hexBase);

    // Central NestJS/JWT Security Core
    const beCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x818cf8,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.75,
      roughness: 0.08,
      metalness: 0.35,
      clearcoat: 1.0,
      iridescence: 1.0,
    });
    const beCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), beCoreMat);
    beCore.position.y = 0.25;
    backendGroup.add(beCore);

    const beAuraMat = createFresnelAuraMaterial({ color: 0x818cf8, rimPower: 2.1, opacity: 0.8 });
    auraMaterials.push(beAuraMat);
    const beAura = new THREE.Mesh(new THREE.SphereGeometry(1.05, 28, 28), beAuraMat);
    beAura.position.y = 0.25;
    backendGroup.add(beAura);

    // 6 Radiating Server Blade Fins
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.55, 0.62), brushedAluminumMat);
      const rest = new THREE.Vector3(Math.cos(angle) * 1.15, 0.15, Math.sin(angle) * 1.15);
      fin.position.copy(rest);
      fin.rotation.y = -angle;
      const finStripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 1.1, 0.08),
        new THREE.MeshBasicMaterial({ color: 0x818cf8 })
      );
      finStripe.position.x = 0.02;
      fin.add(finStripe);
      backendGroup.add(fin);
      explodables.backend.push({
        obj: fin,
        restPos: rest.clone(),
        explodeOffset: new THREE.Vector3(Math.cos(angle) * 0.65, 0.2, Math.sin(angle) * 0.65),
      });
    }

    // 4 Microservice Satellites + Optical Energy Conduits
    for (let s = 0; s < 4; s++) {
      const ang = (s / 4) * Math.PI * 2 + Math.PI / 4;
      const satPos = new THREE.Vector3(Math.cos(ang) * 1.85, s % 2 === 0 ? 0.85 : -0.35, Math.sin(ang) * 1.85);
      const sat = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.26, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0xa5b4fc,
          emissive: 0x6366f1,
          emissiveIntensity: 0.5,
          metalness: 0.6,
          roughness: 0.2,
          clearcoat: 1.0,
        })
      );
      sat.position.copy(satPos);
      backendGroup.add(sat);
      explodables.backend.push({
        obj: sat,
        restPos: satPos.clone(),
        explodeOffset: satPos.clone().normalize().multiplyScalar(0.55),
      });

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.25, 0),
        new THREE.Vector3(satPos.x * 0.5, satPos.y * 0.8 + 0.3, satPos.z * 0.5),
        satPos,
      ]);
      const tubeMat = createEnergyPulseTubeMaterial({
        baseColor: 0x6366f1,
        pulseColor: 0xe0e7ff,
        speed: 0.72,
        opacity: 0.95,
      });
      pulseMaterials.push(tubeMat);
      backendGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.028, 8, false), tubeMat));
    }

    // =========================================================================
    // MODEL 3: DATABASE VAULT & REDIS CACHE RING (10 composite parts)
    // =========================================================================
    const databaseGroup = new THREE.Group();
    stageRoot.add(databaseGroup);

    // 4 Stacked ACID Storage Platters
    const platterYs = [-0.95, -0.25, 0.45, 1.15];
    platterYs.forEach((py, idx) => {
      const platter = new THREE.Group();
      platter.position.y = py;

      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.38 - idx * 0.06, 1.42 - idx * 0.06, 0.24, 36),
        new THREE.MeshStandardMaterial({
          map: gridTex,
          color: idx % 2 === 0 ? 0x0f172a : 0x1e293b,
          metalness: 0.78,
          roughness: 0.28,
        })
      );
      platter.add(disc);

      const glowRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.4 - idx * 0.06, 0.03, 12, 48),
        new THREE.MeshPhysicalMaterial({
          color: 0x34d399,
          emissive: 0x10b981,
          emissiveIntensity: 0.85,
          roughness: 0.15,
          metalness: 0.5,
        })
      );
      glowRing.rotation.x = Math.PI / 2;
      platter.add(glowRing);

      databaseGroup.add(platter);
      explodables.database.push({
        obj: platter,
        restPos: new THREE.Vector3(0, py, 0),
        explodeOffset: new THREE.Vector3(0, (idx - 1.5) * 0.42, 0),
      });
    });

    // Central Sapphire Data Spindle
    const spindle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 2.7, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0x6ee7b7,
        emissive: 0x10b981,
        emissiveIntensity: 0.65,
        roughness: 0.1,
        metalness: 0.25,
        clearcoat: 1.0,
      })
    );
    spindle.position.y = 0.1;
    databaseGroup.add(spindle);

    // Orbiting Redis Cache Cubes Group
    const redisOrbitGroup = new THREE.Group();
    redisOrbitGroup.position.y = 0.1;
    databaseGroup.add(redisOrbitGroup);
    for (let r = 0; r < 5; r++) {
      const ang = (r / 5) * Math.PI * 2;
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.28, 0.28),
        new THREE.MeshPhysicalMaterial({
          color: 0xf43f5e,
          emissive: 0xe11d48,
          emissiveIntensity: 0.6,
          roughness: 0.18,
          metalness: 0.45,
          clearcoat: 1.0,
        })
      );
      cube.position.set(Math.cos(ang) * 1.95, Math.sin(r * 1.7) * 0.55, Math.sin(ang) * 1.95);
      redisOrbitGroup.add(cube);
    }

    // =========================================================================
    // MODEL 4: CLOUD CLUSTER & MOBILE DEVICE RIG (9 composite parts)
    // =========================================================================
    const devopsGroup = new THREE.Group();
    stageRoot.add(devopsGroup);

    // Sleek Bevelled Smartphone Assembly
    const phoneBodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(1.12, 2.22, 0.16), {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    phoneBodyGeo.center();
    const phoneChassis = new THREE.Mesh(phoneBodyGeo, brushedAluminumMat);
    phoneChassis.position.set(0, 0.2, 0);
    devopsGroup.add(phoneChassis);
    explodables.devops_mobile.push({
      obj: phoneChassis,
      restPos: new THREE.Vector3(0, 0.2, 0),
      explodeOffset: new THREE.Vector3(0, 0, -0.35),
    });

    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 2.02),
      new THREE.MeshStandardMaterial({
        map: mobileScreenTex,
        emissiveMap: mobileScreenTex,
        emissive: 0xffffff,
        emissiveIntensity: 0.85,
        roughness: 0.18,
      })
    );
    phoneScreen.position.set(0, 0.2, 0.095);
    devopsGroup.add(phoneScreen);
    explodables.devops_mobile.push({
      obj: phoneScreen,
      restPos: new THREE.Vector3(0, 0.2, 0.095),
      explodeOffset: new THREE.Vector3(0, 0, 0.45),
    });

    // Camera bump on back
    const camBump = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.06), darkMetalMat);
    camBump.position.set(-0.24, 0.92, -0.1);
    devopsGroup.add(camBump);

    // Orbiting Docker Container Cluster Cubes + CI/CD Rings
    const dockerOrbitGroup = new THREE.Group();
    dockerOrbitGroup.position.y = 0.2;
    devopsGroup.add(dockerOrbitGroup);

    for (let d = 0; d < 6; d++) {
      const ang = (d / 6) * Math.PI * 2;
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.32, 0.38),
        new THREE.MeshPhysicalMaterial({
          color: d % 2 === 0 ? 0xf59e0b : 0x38bdf8,
          emissive: d % 2 === 0 ? 0xd97706 : 0x0284c7,
          emissiveIntensity: 0.4,
          roughness: 0.22,
          metalness: 0.65,
          clearcoat: 0.8,
        })
      );
      const rest = new THREE.Vector3(Math.cos(ang) * 1.75, Math.sin(ang * 2) * 0.48, Math.sin(ang) * 1.75);
      box.position.copy(rest);
      const wireframe = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.4, 0.34, 0.4)),
        new THREE.LineBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.75 })
      );
      box.add(wireframe);
      dockerOrbitGroup.add(box);
      explodables.devops_mobile.push({
        obj: box,
        restPos: rest.clone(),
        explodeOffset: rest.clone().normalize().multiplyScalar(0.6),
      });
    }

    const cicdRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.025, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.75 })
    );
    cicdRing.rotation.x = Math.PI * 0.42;
    dockerOrbitGroup.add(cicdRing);

    const modelGroups: Record<TechModelKey, THREE.Group> = {
      frontend: frontendGroup,
      backend: backendGroup,
      database: databaseGroup,
      devops_mobile: devopsGroup,
    };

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

    const tmpVec = new THREE.Vector3();
    const tmpColor = new THREE.Color();
    const defaultCamPos = new THREE.Vector3(4.5, 2.5, 5.8);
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
        const activeKey = selectedModelRef.current;
        const isExploded = explodedRef.current;
        const spec = TECH_MODEL_SPECS.find((m) => m.id === activeKey) || TECH_MODEL_SPECS[0];

        controls.autoRotate = !caps.isSoftwareGl && autoRotateRef.current;

        if (resetCamFlagRef.current) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 6, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 6, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 6, dt);
          controls.target.set(0, 0.25, 0);
          if (camera.position.distanceTo(defaultCamPos) < 0.05) {
            resetCamFlagRef.current = false;
          }
        }

        // Smooth accent color transition on pedestal & particles
        tmpColor.setHex(spec.accentNum);
        accentPointLight.color.lerp(tmpColor, 0.08);
        pMat.color.lerp(tmpColor, 0.08);
        shadowPlane.material.opacity = isDarkRef.current ? 0.55 : 0.32;

        pedestalDial.rotation.z = elapsed * 0.22;
        particles.rotation.y = elapsed * 0.09;

        // Kinetic sub-animations per model
        feRing1.rotation.z = elapsed * 0.55;
        feRing1.rotation.y = Math.sin(elapsed * 0.6) * 0.4;

        beCore.rotation.y = elapsed * 0.7;
        beCore.rotation.x = Math.sin(elapsed * 0.8) * 0.35;

        redisOrbitGroup.rotation.y = elapsed * 0.85;
        dockerOrbitGroup.rotation.y = -elapsed * 0.48;

        for (let i = 0; i < pulseMaterials.length; i++) {
          pulseMaterials[i].uniforms.uTime.value = elapsed;
        }
        for (let i = 0; i < auraMaterials.length; i++) {
          auraMaterials[i].uniforms.uTime.value = elapsed;
        }

        // Smooth scale switch across the 4 composite models + exploded separation
        (Object.keys(modelGroups) as TechModelKey[]).forEach((key) => {
          const grp = modelGroups[key];
          const isCurrent = key === activeKey;
          const targetScale = isCurrent ? 1.0 : 0.001;
          const nextScale = THREE.MathUtils.damp(grp.scale.x, targetScale, 8, dt);
          grp.scale.setScalar(nextScale);
          grp.visible = nextScale > 0.015;

          if (grp.visible) {
            grp.position.y = Math.sin(elapsed * 1.15) * 0.06;
            const parts = explodables[key];
            for (let p = 0; p < parts.length; p++) {
              const part = parts[p];
              tmpVec.copy(part.restPos);
              if (isExploded) {
                tmpVec.add(part.explodeOffset);
              }
              part.obj.position.x = THREE.MathUtils.damp(part.obj.position.x, tmpVec.x, 7, dt);
              part.obj.position.y = THREE.MathUtils.damp(part.obj.position.y, tmpVec.y, 7, dt);
              part.obj.position.z = THREE.MathUtils.damp(part.obj.position.z, tmpVec.z, 7, dt);
            }
          }
        });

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
      shadowTex.dispose();
      gridTex.dispose();
      uiScreenTex.dispose();
      mobileScreenTex.dispose();
      disposeSceneGraph(scene);
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentSpec =
    TECH_MODEL_SPECS.find((m) => m.id === selectedModel) || TECH_MODEL_SPECS[0];

  const handleSelectTechModel = (id: TechModelKey) => {
    setLocalSelectedModel(id);
    setFocusedTechState(null);
    if (onSelectDomain) {
      onSelectDomain(id);
    }
  };

  return (
    <div className="relative w-full h-[380px] sm:h-[430px] rounded-2xl border border-border bg-surface overflow-hidden shadow-sm">
      {/* Unobstructed Central 3D Canvas Viewport */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Minimal Top-Left Title Badge (Zero backdrop-blur, Zero pulsing dots) */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <div className="px-3 py-1.5 rounded-lg bg-neutral-950/90 border border-white/15 text-white text-[11px] font-mono flex items-center gap-2 shadow-sm">
          <span
            className="w-2.5 h-2.5 rounded-xs shrink-0"
            style={{ backgroundColor: currentSpec.accentHex }}
          />
          <span className="font-bold tracking-tight">{currentSpec.label}</span>
          {focusedTech && (
            <>
              <span className="text-slate-400">·</span>
              <span className="text-sky-300">{focusedTech}</span>
            </>
          )}
        </div>

        <div className="hidden md:block px-2.5 py-1 rounded-md bg-neutral-950/85 border border-white/10 text-slate-300 text-[10px] font-mono">
          DRAG TO ORBIT 360° • SCROLL TO ZOOM
        </div>
      </div>

      {/* Collapsible Unified Bottom Control Dock (Zero Side Panel Clutter) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-[820px] flex flex-col items-center pointer-events-none z-10">
        <button
          type="button"
          onClick={() => setDockExpanded((v) => !v)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg rounded-b-md bg-neutral-950/90 hover:bg-neutral-900 text-slate-200 border border-white/15 text-[10px] font-mono cursor-pointer shadow-sm"
        >
          {dockExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          <span>{dockExpanded ? 'Hide 3D Tech Dock' : 'Show 3D Tech Controls'}</span>
        </button>

        {dockExpanded && (
          <div className="pointer-events-auto w-full rounded-xl bg-neutral-950/95 border border-white/15 p-2.5 sm:p-3 text-white shadow-xl space-y-2">
            {/* Row 1: 4 Bespoke Tech 3D Models + Explode & Orbit Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none max-w-full">
                {TECH_MODEL_SPECS.map((spec) => {
                  const isActive = selectedModel === spec.id;
                  return (
                    <button
                      key={`dock-model-${spec.id}`}
                      type="button"
                      onClick={() => handleSelectTechModel(spec.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-white text-neutral-950 font-bold shadow-xs'
                          : 'bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {spec.shortLabel}
                    </button>
                  );
                })}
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
                    resetCamFlagRef.current = true;
                  }}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 cursor-pointer"
                  title="Reset camera angle"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Row 2: Tech focus selector & concise explanation */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1.5 border-t border-white/10 text-[11px] font-mono">
              <span className="text-slate-300 truncate">{currentSpec.summary}</span>
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none shrink-0">
                {currentSpec.featuredTechs.map((techName) => (
                  <button
                    key={`tech-focus-${techName}`}
                    type="button"
                    onClick={() =>
                      setFocusedTechState((prev) =>
                        prev?.domain === selectedModel && prev.tech === techName
                          ? null
                          : { domain: selectedModel, tech: techName }
                      )
                    }
                    className={`px-2 py-0.5 rounded text-[10px] border transition-colors cursor-pointer whitespace-nowrap ${
                      focusedTech === techName
                        ? 'bg-sky-500/20 text-sky-300 border-sky-400/50 font-bold'
                        : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {techName}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
