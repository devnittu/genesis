import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CITADEL_SHOTS } from '../../controllers/citadelShots';

interface InfiniteCitadel3DProps {
  slashTrigger?: number;
  onWebGLUnavailable?: () => void;
}

function createShojiTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#ffe3a8');
  grad.addColorStop(0.55, '#f5b353');
  grad.addColorStop(1, '#c96b2c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Dark cedar kumiko lattice bars
  ctx.fillStyle = '#121628';
  const step = 32;
  for (let i = 0; i <= 256; i += step) {
    ctx.fillRect(i - 2, 0, 4, 256);
    ctx.fillRect(0, i - 2, 256, 4);
  }

  // Outer heavy border frame
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#0c1020';
  ctx.strokeRect(0, 0, 256, 256);

  // Hairline kintsugi gold inner accent
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ffd992';
  ctx.strokeRect(10, 10, 236, 236);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTimberTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#111629';
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 16) {
    ctx.fillStyle = x % 32 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, 0, 2, 256);
  }

  // Subtle diagonal golden kintsugi inlay vein
  ctx.strokeStyle = 'rgba(245, 184, 90, 0.38)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 74);
  ctx.lineTo(90, 92);
  ctx.lineTo(148, 66);
  ctx.lineTo(256, 104);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLanternTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#101424');
  grad.addColorStop(0.14, '#fff1ca');
  grad.addColorStop(0.5, '#ffba5c');
  grad.addColorStop(0.86, '#ff6d5a');
  grad.addColorStop(1, '#101424');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // Horizontal lantern ribs
  ctx.fillStyle = 'rgba(18, 20, 36, 0.35)';
  for (let y = 20; y < 110; y += 14) {
    ctx.fillRect(0, y, 128, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Real-time Three.js WebGL 3D Infinite Loom-Citadel with per-section movie cinematography.
 * Dynamically interpolates camera position, lookAt target, Dutch roll, FOV, and atmospheric fog
 * across all 9 Genesis chapters using native vertical scroll progress.
 */
export default function InfiniteCitadel3D({
  slashTrigger = 0,
  onWebGLUnavailable,
}: InfiniteCitadel3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slashPulseRef = useRef<number>(0);
  const lastSlashPropRef = useRef<number>(slashTrigger);

  useEffect(() => {
    if (slashTrigger !== lastSlashPropRef.current) {
      lastSlashPropRef.current = slashTrigger;
      slashPulseRef.current = 1.0;
    }
  }, [slashTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const rand = seededRand(20261219);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      onWebGLUnavailable?.();
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      onWebGLUnavailable?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.6));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onWebGLUnavailable?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const initialShot = CITADEL_SHOTS[0];
    scene.background = new THREE.Color(initialShot.fogColor);
    const fog = new THREE.FogExp2(initialShot.fogColor, initialShot.fogDensity);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      initialShot.fov,
      window.innerWidth / window.innerHeight,
      0.2,
      260
    );
    camera.position.set(...initialShot.position);

    // Lighting — atmospheric twilight indigo + warm sanctuary amber + cyan rim
    const hemiLight = new THREE.HemisphereLight('#5c78c8', '#150e1c', 0.9);
    scene.add(hemiLight);

    const keyAmberLight = new THREE.DirectionalLight('#ffbe6b', 1.65);
    keyAmberLight.position.set(28, 42, 22);
    scene.add(keyAmberLight);

    const cyanRimLight = new THREE.DirectionalLight('#38e2d4', 1.15);
    cyanRimLight.position.set(-34, -18, -32);
    scene.add(cyanRimLight);

    const vaultGlow = new THREE.PointLight('#ffaa44', 95, 75, 1.5);
    vaultGlow.position.set(0, 8, -18);
    scene.add(vaultGlow);

    const gateGlow = new THREE.PointLight('#38e2d4', 120, 85, 1.4);
    gateGlow.position.set(0, 10, -58);
    scene.add(gateGlow);

    // Procedural Textures & Materials
    const shojiTex = createShojiTexture();
    const timberTex = createTimberTexture();
    const lanternTex = createLanternTexture();

    const timberMat = new THREE.MeshStandardMaterial({
      map: timberTex,
      roughness: 0.72,
      metalness: 0.25,
    });

    const shojiMat = new THREE.MeshStandardMaterial({
      map: shojiTex,
      emissiveMap: shojiTex,
      emissive: new THREE.Color('#ffaa44'),
      emissiveIntensity: 0.85,
      roughness: 0.65,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: '#f5b85a',
      emissive: '#8f5916',
      emissiveIntensity: 0.45,
      roughness: 0.32,
      metalness: 0.82,
    });

    const cyanEnergyMat = new THREE.MeshBasicMaterial({
      color: '#38e2d4',
      transparent: true,
      opacity: 0.85,
    });

    const lanternMat = new THREE.MeshStandardMaterial({
      map: lanternTex,
      emissiveMap: lanternTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.35,
      roughness: 0.5,
    });

    const disposables: { dispose: () => void }[] = [
      shojiTex,
      timberTex,
      lanternTex,
      timberMat,
      shojiMat,
      goldMat,
      cyanEnergyMat,
      lanternMat,
    ];

    // 1. Multi-Orientation Staggered Pavilions (upright, 90deg wall-mounted, 180deg inverted)
    const pavilionCount = isMobile ? 28 : 48;
    const shojiGeo = new THREE.BoxGeometry(7.2, 4.6, 5.2);
    const roofGeo = new THREE.BoxGeometry(9.4, 0.7, 7.2);
    const verandaGeo = new THREE.BoxGeometry(8.8, 0.45, 6.8);
    disposables.push(shojiGeo, roofGeo, verandaGeo);

    const shojiInst = new THREE.InstancedMesh(shojiGeo, shojiMat, pavilionCount);
    const roofInst = new THREE.InstancedMesh(roofGeo, timberMat, pavilionCount);
    const verandaInst = new THREE.InstancedMesh(verandaGeo, timberMat, pavilionCount);

    const dummy = new THREE.Object3D();
    const lanternAnchors: THREE.Vector3[] = [];

    for (let i = 0; i < pavilionCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const radial = 17 + rand() * 34;
      const angle = rand() * Math.PI * 2;
      const px = Math.cos(angle) * radial * (0.85 + (side > 0 ? 0.25 : 0));
      const py = (rand() - 0.5) * 92;
      const pz = 28 - rand() * 105;

      const scale = 0.75 + rand() * 0.95;

      // Gravity twist! 40% upright, 35% sideways (90deg), 25% inverted upside-down (180deg)
      const gravPick = rand();
      let rx = 0;
      let rz = 0;
      if (gravPick > 0.75) {
        rz = Math.PI; // Inverted upside-down pavilion
      } else if (gravPick > 0.4) {
        rz = (rand() > 0.5 ? 1 : -1) * (Math.PI / 2); // Sideways wall-mounted pavilion
      }
      const ry = rand() * Math.PI * 2;

      dummy.position.set(px, py, pz);
      dummy.rotation.set(rx, ry, rz);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      shojiInst.setMatrixAt(i, dummy.matrix);

      // Offset roof & floor cleanly along local Y
      const upDir = new THREE.Vector3(0, 2.65 * scale, 0).applyEuler(dummy.rotation);
      dummy.position.set(px + upDir.x, py + upDir.y, pz + upDir.z);
      dummy.updateMatrix();
      roofInst.setMatrixAt(i, dummy.matrix);

      const downDir = new THREE.Vector3(0, -2.5 * scale, 0).applyEuler(dummy.rotation);
      dummy.position.set(px + downDir.x, py + downDir.y, pz + downDir.z);
      dummy.updateMatrix();
      verandaInst.setMatrixAt(i, dummy.matrix);

      lanternAnchors.push(new THREE.Vector3(px + downDir.x, py + downDir.y - 1.2, pz + downDir.z));
    }

    shojiInst.instanceMatrix.needsUpdate = true;
    roofInst.instanceMatrix.needsUpdate = true;
    verandaInst.instanceMatrix.needsUpdate = true;
    scene.add(shojiInst, roofInst, verandaInst);

    // 2. Colossal Structural Columns & Golden Kintsugi Collars
    const pillarCount = isMobile ? 22 : 40;
    const pillarGeo = new THREE.BoxGeometry(1.7, 74, 1.7);
    const collarGeo = new THREE.BoxGeometry(2.15, 0.55, 2.15);
    disposables.push(pillarGeo, collarGeo);

    const pillarInst = new THREE.InstancedMesh(pillarGeo, timberMat, pillarCount);
    const collarInst = new THREE.InstancedMesh(collarGeo, goldMat, pillarCount * 2);

    for (let i = 0; i < pillarCount; i++) {
      const px = (rand() - 0.5) * 95;
      const pz = 26 - rand() * 102;
      // Keep central flythrough lane slightly open
      const safeX = Math.abs(px) < 9 ? (px >= 0 ? 11 : -11) : px;
      const horizontal = i % 5 === 0;

      dummy.position.set(safeX, (rand() - 0.5) * 24, pz);
      dummy.rotation.set(
        horizontal ? Math.PI / 2 : 0,
        rand() * Math.PI,
        horizontal ? (rand() - 0.5) * 0.4 : 0
      );
      dummy.scale.setScalar(0.85 + rand() * 0.6);
      dummy.updateMatrix();
      pillarInst.setMatrixAt(i, dummy.matrix);

      for (let c = 0; c < 2; c++) {
        const yOff = (c === 0 ? 1 : -1) * (8 + rand() * 14);
        const offsetVec = new THREE.Vector3(0, yOff, 0).applyEuler(dummy.rotation);
        dummy.position.set(safeX + offsetVec.x, offsetVec.y, pz + offsetVec.z);
        dummy.updateMatrix();
        collarInst.setMatrixAt(i * 2 + c, dummy.matrix);
      }
    }
    pillarInst.instanceMatrix.needsUpdate = true;
    collarInst.instanceMatrix.needsUpdate = true;
    scene.add(pillarInst, collarInst);

    // 3. Suspended Diagonal Catwalks, Bridges & Staircases
    const bridgeCount = isMobile ? 20 : 34;
    const bridgeGeo = new THREE.BoxGeometry(2.6, 0.32, 18);
    const railGeo = new THREE.BoxGeometry(0.14, 0.85, 18);
    disposables.push(bridgeGeo, railGeo);

    const bridgeInst = new THREE.InstancedMesh(bridgeGeo, timberMat, bridgeCount);
    const railInst = new THREE.InstancedMesh(railGeo, goldMat, bridgeCount * 2);

    for (let i = 0; i < bridgeCount; i++) {
      const bx = (rand() - 0.5) * 44;
      const by = (rand() - 0.5) * 58;
      const bz = 20 - rand() * 92;
      const pitch = (rand() - 0.5) * 0.65;
      const yaw = (rand() - 0.5) * Math.PI;
      const roll = rand() > 0.82 ? Math.PI * 0.5 : 0;

      dummy.position.set(bx, by, bz);
      dummy.rotation.set(pitch, yaw, roll);
      dummy.scale.set(1, 1, 0.8 + rand() * 0.9);
      dummy.updateMatrix();
      bridgeInst.setMatrixAt(i, dummy.matrix);

      for (let r = 0; r < 2; r++) {
        const sideOffset = new THREE.Vector3(r === 0 ? -1.2 : 1.2, 0.55, 0).applyEuler(
          dummy.rotation
        );
        dummy.position.set(bx + sideOffset.x, by + sideOffset.y, bz + sideOffset.z);
        dummy.updateMatrix();
        railInst.setMatrixAt(i * 2 + r, dummy.matrix);
      }
      lanternAnchors.push(new THREE.Vector3(bx, by + 1.2, bz));
    }
    bridgeInst.instanceMatrix.needsUpdate = true;
    railInst.instanceMatrix.needsUpdate = true;
    scene.add(bridgeInst, railInst);

    // 4. Hanging & Floating Glowing Paper Lanterns
    const lanternCount = isMobile ? 64 : 135;
    const lanternGeo = new THREE.CylinderGeometry(0.46, 0.38, 1.05, 8);
    disposables.push(lanternGeo);
    const lanternInst = new THREE.InstancedMesh(lanternGeo, lanternMat, lanternCount);

    const lanternBasePositions: THREE.Vector3[] = [];
    const lanternPhases: number[] = [];
    const lanternScales: number[] = [];
    const lanternPalette = [
      new THREE.Color('#ffbe5c'),
      new THREE.Color('#ff7a5c'),
      new THREE.Color('#ffdb89'),
      new THREE.Color('#4be8da'),
    ];

    for (let i = 0; i < lanternCount; i++) {
      const anchor =
        i < lanternAnchors.length
          ? lanternAnchors[i].clone()
          : new THREE.Vector3(
              (rand() - 0.5) * 48,
              (rand() - 0.5) * 76,
              26 - rand() * 96
            );

      const scale = 0.8 + rand() * 0.65;
      lanternBasePositions.push(anchor);
      lanternPhases.push(rand() * Math.PI * 2);
      lanternScales.push(scale);

      dummy.position.copy(anchor);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      lanternInst.setMatrixAt(i, dummy.matrix);

      const pickColor = lanternPalette[i % lanternPalette.length];
      lanternInst.setColorAt(i, pickColor);
    }
    lanternInst.instanceMatrix.needsUpdate = true;
    if (lanternInst.instanceColor) lanternInst.instanceColor.needsUpdate = true;
    scene.add(lanternInst);

    // 5. Central Setpieces (Domain Monoliths, Halted Chronometer, Finale Sky-Bridge & Horizon Gate)
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(0, 12, -14);
    const monoGeo = new THREE.OctahedronGeometry(2.1, 0);
    const monoRingGeo = new THREE.TorusGeometry(2.9, 0.08, 8, 42);
    disposables.push(monoGeo, monoRingGeo);

    const monolithMeshes: THREE.Group[] = [];
    for (let i = 0; i < 4; i++) {
      const sub = new THREE.Group();
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      sub.position.set(Math.cos(angle) * 9.5, (i % 2 === 0 ? 1 : -1) * 1.8, Math.sin(angle) * 9.5);
      const crystal = new THREE.Mesh(monoGeo, timberMat);
      crystal.scale.set(0.8, 1.85, 0.8);
      const ring = new THREE.Mesh(monoRingGeo, goldMat);
      ring.rotation.x = Math.PI / 2.2;
      sub.add(crystal, ring);
      monolithMeshes.push(sub);
      monolithGroup.add(sub);
    }
    scene.add(monolithGroup);

    // Halted Chronometer (Ch.06)
    const chronoGroup = new THREE.Group();
    chronoGroup.position.set(0, 6, -34);
    const ring1Geo = new THREE.TorusGeometry(7.2, 0.22, 12, 72);
    const ring2Geo = new THREE.TorusGeometry(9.6, 0.16, 12, 84);
    const ring3Geo = new THREE.TorusGeometry(12.2, 0.12, 12, 96);
    disposables.push(ring1Geo, ring2Geo, ring3Geo);

    const chronoR1 = new THREE.Mesh(ring1Geo, goldMat);
    const chronoR2 = new THREE.Mesh(ring2Geo, cyanEnergyMat);
    const chronoR3 = new THREE.Mesh(ring3Geo, goldMat);
    chronoR1.rotation.set(0.3, 0.4, 0);
    chronoR2.rotation.set(-0.5, 0.2, 0.4);
    chronoGroup.add(chronoR1, chronoR2, chronoR3);
    scene.add(chronoGroup);

    // Horizon Sky-Bridge & Gate of Genesis (Ch.09)
    const skyBridgeGeo = new THREE.BoxGeometry(5.2, 0.5, 48);
    const gateTorusGeo = new THREE.TorusGeometry(11.5, 1.15, 16, 72);
    const portalDiscGeo = new THREE.CircleGeometry(10.3, 48);
    const portalDiscMat = new THREE.MeshBasicMaterial({
      color: '#f5b85a',
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
    });
    disposables.push(skyBridgeGeo, gateTorusGeo, portalDiscGeo, portalDiscMat);

    const skyBridge = new THREE.Mesh(skyBridgeGeo, timberMat);
    skyBridge.position.set(0, 4.5, -40);
    scene.add(skyBridge);

    const horizonGate = new THREE.Group();
    horizonGate.position.set(0, 10, -64);
    const gateFrame = new THREE.Mesh(gateTorusGeo, goldMat);
    const gateCore = new THREE.Mesh(portalDiscGeo, portalDiscMat);
    horizonGate.add(gateFrame, gateCore);
    scene.add(horizonGate);

    // 6. Floating 3D Dust & Ember Motes
    const moteCount = isMobile ? 280 : 820;
    const motePositions = new Float32Array(moteCount * 3);
    const moteColors = new Float32Array(moteCount * 3);
    const goldC = new THREE.Color('#f5b85a');
    const cyanC = new THREE.Color('#38e2d4');

    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (rand() - 0.5) * 90;
      motePositions[i * 3 + 1] = (rand() - 0.5) * 90;
      motePositions[i * 3 + 2] = 36 - rand() * 112;

      const c = i % 3 === 0 ? cyanC : goldC;
      moteColors[i * 3] = c.r;
      moteColors[i * 3 + 1] = c.g;
      moteColors[i * 3 + 2] = c.b;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    moteGeo.setAttribute('color', new THREE.BufferAttribute(moteColors, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.28,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(moteGeo, moteMat);
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // 7. 3D Prism-Edge Sword Slash & Shockwave Ring
    const slashGroup = new THREE.Group();
    const slashArcGeo = new THREE.TorusGeometry(6.5, 0.16, 8, 48, Math.PI * 0.88);
    const slashArcMat = new THREE.MeshBasicMaterial({
      color: '#38e2d4',
      transparent: true,
      opacity: 0,
    });
    const shockRingGeo = new THREE.RingGeometry(2.8, 3.3, 48);
    const shockRingMat = new THREE.MeshBasicMaterial({
      color: '#ffd992',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    disposables.push(slashArcGeo, slashArcMat, shockRingGeo, shockRingMat);

    const slashArcMesh = new THREE.Mesh(slashArcGeo, slashArcMat);
    slashArcMesh.rotation.z = -0.45;
    const shockRingMesh = new THREE.Mesh(shockRingGeo, shockRingMat);
    slashGroup.add(slashArcMesh, shockRingMesh);
    slashGroup.visible = false;
    scene.add(slashGroup);

    // Pointer Offset & Resize Listeners
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Continuous Scroll-Driven Shot State
    const currentPos = new THREE.Vector3(...initialShot.position);
    const currentLook = new THREE.Vector3(...initialShot.lookAt);
    let currentRoll = initialShot.roll;
    let currentFov = initialShot.fov;
    const currentFogCol = new THREE.Color(initialShot.fogColor);
    let currentFogDensity = initialShot.fogDensity;

    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();
    const targetFogCol = new THREE.Color();
    const scratchPos = new THREE.Vector3();
    const scratchLook = new THREE.Vector3();
    const scratchFogA = new THREE.Color();
    const scratchFogB = new THREE.Color();

    const computeScrollTarget = () => {
      const viewMid = window.innerHeight * 0.45;
      const sections = CITADEL_SHOTS.map((s) => document.getElementById(s.chapterId));
      const mids = sections.map((el, idx) => {
        if (!el) return idx * window.innerHeight;
        const rect = el.getBoundingClientRect();
        return rect.top + rect.height * 0.35;
      });

      let idxA = 0;
      for (let i = 0; i < mids.length - 1; i++) {
        if (mids[i] <= viewMid) idxA = i;
      }
      const idxB = Math.min(CITADEL_SHOTS.length - 1, idxA + 1);
      const span = mids[idxB] - mids[idxA];
      const rawT = idxA === idxB || Math.abs(span) < 1 ? 0 : (viewMid - mids[idxA]) / span;
      const t = smoothstep(rawT);

      const shotA = CITADEL_SHOTS[idxA];
      const shotB = CITADEL_SHOTS[idxB];

      scratchPos.set(...shotA.position).lerp(targetPos.set(...shotB.position), t);
      scratchLook.set(...shotA.lookAt).lerp(targetLook.set(...shotB.lookAt), t);
      const roll = THREE.MathUtils.lerp(shotA.roll, shotB.roll, t);
      const fov = THREE.MathUtils.lerp(shotA.fov, shotB.fov, t);

      scratchFogA.set(shotA.fogColor);
      scratchFogB.set(shotB.fogColor);
      targetFogCol.copy(scratchFogA).lerp(scratchFogB, t);
      const density = THREE.MathUtils.lerp(shotA.fogDensity, shotB.fogDensity, t);

      return { pos: scratchPos, look: scratchLook, roll, fov, fogCol: targetFogCol, density };
    };

    const clock = new THREE.Clock();
    let animId = 0;

    const desiredPosVec = new THREE.Vector3();

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const damp = 1 - Math.exp(-3.4 * dt);

      const desired = computeScrollTarget();

      // Subtle cinema steadicam drift + mouse parallax
      const driftX = Math.sin(elapsed * 0.38) * 0.55 + pointerX * 1.4;
      const driftY = Math.cos(elapsed * 0.32) * 0.38 - pointerY * 0.85;

      desiredPosVec.set(desired.pos.x + driftX, desired.pos.y + driftY, desired.pos.z);
      currentPos.lerp(desiredPosVec, damp);
      currentLook.lerp(desired.look, damp);
      currentRoll = THREE.MathUtils.lerp(currentRoll, desired.roll, damp);

      // Interactive 3D Prism-Edge Slash Pulse
      let fovPunch = 0;
      if (slashPulseRef.current > 0.01) {
        const p = slashPulseRef.current;
        slashGroup.visible = true;
        const forward = new THREE.Vector3(0, 0, -14).applyQuaternion(camera.quaternion);
        slashGroup.position.copy(camera.position).add(forward);
        slashGroup.quaternion.copy(camera.quaternion);
        slashArcMesh.rotation.z = -0.7 + (1 - p) * 1.4;
        slashArcMesh.scale.setScalar(0.85 + (1 - p) * 0.9);
        slashArcMat.opacity = Math.min(1, p * 1.25);

        const shockScale = 0.6 + (1 - p) * 3.8;
        shockRingMesh.scale.setScalar(shockScale);
        shockRingMat.opacity = p * 0.75;
        fovPunch = Math.sin(p * Math.PI) * 5.2;

        slashPulseRef.current = Math.max(0, p - dt * 1.35);
      } else {
        slashGroup.visible = false;
      }

      currentFov = THREE.MathUtils.lerp(currentFov, desired.fov + fovPunch, damp * 1.4);
      camera.fov = currentFov;
      camera.updateProjectionMatrix();

      camera.position.copy(currentPos);
      camera.lookAt(currentLook);
      camera.rotateZ(currentRoll);

      currentFogCol.lerp(desired.fogCol, damp);
      currentFogDensity = THREE.MathUtils.lerp(currentFogDensity, desired.density, damp);
      scene.background = currentFogCol;
      fog.color.copy(currentFogCol);
      fog.density = currentFogDensity;

      // Animate Floating Domain Monoliths & Portal Gate
      monolithGroup.rotation.y = elapsed * 0.14;
      for (let i = 0; i < monolithMeshes.length; i++) {
        monolithMeshes[i].position.y += Math.sin(elapsed * 1.3 + i * 1.5) * 0.004;
        monolithMeshes[i].rotation.y = -elapsed * 0.45;
      }

      chronoR1.rotation.z = elapsed * 0.08;
      chronoR2.rotation.x = -0.5 + Math.sin(elapsed * 0.25) * 0.08;
      horizonGate.rotation.z = elapsed * 0.05;

      // Subtle Lantern Bobbing
      for (let i = 0; i < lanternCount; i++) {
        const base = lanternBasePositions[i];
        const bob = Math.sin(elapsed * 1.15 + lanternPhases[i]) * 0.22;
        dummy.position.set(base.x, base.y + bob, base.z);
        dummy.rotation.set(0, lanternPhases[i] + elapsed * 0.25, 0);
        dummy.scale.setScalar(lanternScales[i]);
        dummy.updateMatrix();
        lanternInst.setMatrixAt(i, dummy.matrix);
      }
      lanternInst.instanceMatrix.needsUpdate = true;

      // Slow upward drift of 3D embers
      const posAttr = moteGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        let y = posAttr.getY(i) + dt * 0.85;
        if (y > 45) y = -45;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLUnavailable]);

  return (
    <div
      ref={containerRef}
      data-testid="infinite-citadel-3d"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
}
