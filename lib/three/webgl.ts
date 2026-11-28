import * as THREE from 'three';

export interface WebGLCapabilities {
  supported: boolean;
  isSoftwareGl: boolean;
  maxAnisotropy: number;
}

const SOFTWARE_GL_REGEX = /swiftshader|llvmpipe|softpipe|software|mesa|warp|basic render/i;

export function detectWebGLCapabilities(): WebGLCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false, maxAnisotropy: 1 };
  }

  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null) ||
      (probeCanvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) {
      return { supported: false, isSoftwareGl: false, maxAnisotropy: 1 };
    }

    let rendererStr = '';
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
    }
    if (!rendererStr) {
      rendererStr = String(gl.getParameter(gl.RENDERER) || '');
    }

    const isSoftwareGl = SOFTWARE_GL_REGEX.test(rendererStr);

    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) {
      loseExt.loseContext();
    }

    return {
      supported: true,
      isSoftwareGl,
      maxAnisotropy: isSoftwareGl ? 1 : 4,
    };
  } catch {
    return { supported: false, isSoftwareGl: false, maxAnisotropy: 1 };
  }
}

/**
 * Software-WebGL-safe frame pacer using WebGL2 fenceSync + 80ms yield
 * so SwiftShader/llvmpipe never starves the browser main thread,
 * while GPU devices run at full native requestAnimationFrame cadence.
 */
export function createFramePacer(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
) {
  let frameId = 0;
  let isTimeout = false;
  let disposed = false;

  const scheduleAfterRender = (cb: () => void) => {
    if (disposed) return;

    if (!isSoftwareGl) {
      isTimeout = false;
      frameId = window.requestAnimationFrame(cb);
      return;
    }

    const gl = renderer.getContext() as WebGL2RenderingContext | null;
    if (!gl || typeof gl.fenceSync !== 'function') {
      isTimeout = true;
      frameId = window.setTimeout(cb, 80);
      return;
    }

    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();

    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        isTimeout = true;
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        isTimeout = true;
        frameId = window.setTimeout(cb, 80);
      }
    };

    isTimeout = true;
    frameId = window.setTimeout(poll, 5);
  };

  const cancel = () => {
    disposed = true;
    if (isTimeout) {
      window.clearTimeout(frameId);
    } else {
      window.cancelAnimationFrame(frameId);
    }
  };

  return { scheduleAfterRender, cancel };
}

/**
 * Generates a crisp procedural blueprint/circuit texture on an offscreen HTML5 canvas
 * for PBR albedo/detail on Three.js architectural plates.
 */
export function createBlueprintGridTexture(options: {
  bgColor: string;
  lineColor: string;
  accentColor: string;
  size?: number;
  anisotropy?: number;
}): THREE.CanvasTexture {
  const size = options.size ?? 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = options.bgColor;
    ctx.fillRect(0, 0, size, size);

    const step = size / 16;
    ctx.strokeStyle = options.lineColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }

    ctx.strokeStyle = options.accentColor;
    ctx.lineWidth = 2;
    for (let row = 2; row < 14; row += 3) {
      const y = row * step;
      ctx.beginPath();
      ctx.moveTo(step * 1.5, y);
      ctx.lineTo(step * 5, y);
      ctx.lineTo(step * 6, y + step);
      ctx.lineTo(step * 12, y + step);
      ctx.stroke();

      ctx.fillStyle = options.accentColor;
      ctx.beginPath();
      ctx.arc(step * 1.5, y, 4, 0, Math.PI * 2);
      ctx.arc(step * 12, y + step, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = options.accentColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, size - 16, size - 16);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (options.anisotropy) {
    texture.anisotropy = options.anisotropy;
  }
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft radial glow sprite texture for volumetric Points nebula & energy particles.
 */
export function createGlowSpriteTexture(size = 128): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const grad = ctx.createRadialGradient(center, center, 0, center, center, center);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.22, 'rgba(200, 240, 255, 0.85)');
    grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.25)');
    grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a holographic telemetry dial/radar ring texture with calibrated degree ticks and arcs.
 */
export function createHoloDialTexture(
  primaryHex = '#38bdf8',
  secondaryHex = '#818cf8',
  size = 512
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    ctx.clearRect(0, 0, size, size);

    // Outer dashed ring
    ctx.strokeStyle = primaryHex;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.45, 0, Math.PI * 2);
    ctx.stroke();

    // Inner precision solid ring
    ctx.setLineDash([]);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = secondaryHex;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.34, 0, Math.PI * 2);
    ctx.stroke();

    // Active segmented arc
    ctx.lineWidth = 5;
    ctx.strokeStyle = primaryHex;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.4, 0.2, Math.PI * 0.72);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.4, Math.PI + 0.2, Math.PI * 1.72);
    ctx.stroke();

    // Degree tick marks
    for (let deg = 0; deg < 360; deg += 10) {
      const rad = (deg * Math.PI) / 180;
      const innerR = deg % 30 === 0 ? size * 0.365 : size * 0.382;
      const outerR = size * 0.398;
      ctx.strokeStyle = deg % 30 === 0 ? primaryHex : secondaryHex;
      ctx.lineWidth = deg % 30 === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * innerR, cy + Math.sin(rad) * innerR);
      ctx.lineTo(cx + Math.cos(rad) * outerR, cy + Math.sin(rad) * outerR);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an instant high-contrast procedural UI screen texture for 3D monitors & phones.
 */
export function createProjectScreenTexture(options: {
  title: string;
  subtitle?: string;
  accentHex?: string;
  anisotropy?: number;
}): THREE.CanvasTexture {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const accent = options.accentHex || '#38bdf8';

  if (ctx) {
    // Deep slate studio display background
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#090d16');
    bg.addColorStop(1, '#111827');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Top window chrome bar
    ctx.fillStyle = '#151c2c';
    ctx.fillRect(0, 0, width, 46);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(0, 46);
    ctx.lineTo(width, 46);
    ctx.stroke();

    ['#ef4444', '#f59e0b', '#10b981'].forEach((dotCol, i) => {
      ctx.fillStyle = dotCol;
      ctx.beginPath();
      ctx.arc(28 + i * 20, 23, 5.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Accent pill / title header
    ctx.fillStyle = accent;
    ctx.fillRect(42, 82, 96, 6);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
    ctx.fillText((options.title || 'System Architecture').slice(0, 28), 42, 132);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px monospace';
    ctx.fillText((options.subtitle || 'Full-Stack Production Blueprint').slice(0, 48), 42, 168);

    // Mock metric panels inside display
    const cardW = 290;
    const cardH = 110;
    for (let c = 0; c < 3; c++) {
      const cx = 42 + c * 320;
      const cy = 205;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
      ctx.fillRect(cx, cy, cardW, cardH);
      ctx.strokeStyle = c === 0 ? accent : 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, cardW, cardH);

      ctx.fillStyle = c === 0 ? accent : '#e2e8f0';
      ctx.font = 'bold 26px monospace';
      ctx.fillText(['99.98%', '< 42ms', '350+ APIs'][c], cx + 20, cy + 52);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px monospace';
      ctx.fillText(['UPTIME SLA', 'P95 LATENCY', 'THROUGHPUT'][c], cx + 20, cy + 82);
    }

    // Live telemetry waveform chart panel
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(42, 345, width - 84, 240);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 345, width - 84, 240);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let px = 64; px <= width - 64; px += 18) {
      const t = (px - 64) / (width - 128);
      const py = 490 - Math.sin(t * Math.PI * 3.5) * 52 - Math.cos(t * Math.PI * 7) * 18 - t * 35;
      if (px === 64) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (options.anisotropy) {
    texture.anisotropy = options.anisotropy;
  }
  texture.needsUpdate = true;
  return texture;
}

/**
 * Custom GLSL Fresnel rim-glow ShaderMaterial for crystalline cores & energy shells.
 */
export function createFresnelAuraMaterial(options: {
  color?: number;
  rimPower?: number;
  opacity?: number;
}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(options.color ?? 0x38bdf8) },
      uRimPower: { value: options.rimPower ?? 2.6 },
      uOpacity: { value: options.opacity ?? 0.78 },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vNormalView = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uRimPower;
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      void main() {
        vec3 viewDir = normalize(vViewPos);
        float ndotv = clamp(dot(normalize(vNormalView), viewDir), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, uRimPower);
        float pulse = 0.85 + 0.15 * sin(uTime * 2.4);
        gl_FragColor = vec4(uColor * (1.1 + fresnel * 0.4), fresnel * uOpacity * pulse);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}

/**
 * Custom GLSL ShaderMaterial for TubeGeometry energy conduits with traveling light pulses.
 */
export function createEnergyPulseTubeMaterial(options: {
  baseColor?: number;
  pulseColor?: number;
  speed?: number;
  opacity?: number;
}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uBaseColor: { value: new THREE.Color(options.baseColor ?? 0x0ea5e9) },
      uPulseColor: { value: new THREE.Color(options.pulseColor ?? 0xe0f2fe) },
      uTime: { value: 0 },
      uSpeed: { value: options.speed ?? 0.6 },
      uOpacity: { value: options.opacity ?? 0.88 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uBaseColor;
      uniform vec3 uPulseColor;
      uniform float uTime;
      uniform float uSpeed;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        float flow1 = fract(vUv.x * 2.0 - uTime * uSpeed);
        float pulse1 = smoothstep(0.0, 0.12, flow1) * (1.0 - smoothstep(0.12, 0.35, flow1));
        float flow2 = fract(vUv.x * 2.0 - uTime * uSpeed + 0.5);
        float pulse2 = smoothstep(0.0, 0.12, flow2) * (1.0 - smoothstep(0.12, 0.35, flow2));
        float energy = clamp(pulse1 + pulse2, 0.0, 1.0);

        vec3 col = mix(uBaseColor * 0.55, uPulseColor, energy);
        float alpha = mix(0.28, uOpacity, energy);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/**
 * Disposes all geometries, materials, and textures attached to a Three.js scene or group.
 */
export function disposeSceneGraph(root: THREE.Object3D) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints || (obj as THREE.Line).isLine) {
      const renderable = obj as THREE.Mesh;
      if (renderable.geometry) {
        renderable.geometry.dispose();
      }
      const materials = Array.isArray(renderable.material)
        ? renderable.material
        : [renderable.material];

      materials.forEach((mat) => {
        if (!mat) return;
        const stdMat = mat as THREE.MeshStandardMaterial;
        stdMat.map?.dispose();
        stdMat.normalMap?.dispose();
        stdMat.roughnessMap?.dispose();
        stdMat.metalnessMap?.dispose();
        stdMat.emissiveMap?.dispose();
        stdMat.aoMap?.dispose();
        mat.dispose();
      });
    }
  });
}
