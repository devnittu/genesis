import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { getWaypoint, type CastleRoomId } from '../../controllers/castleRooms';
import {
  createByobuScreenTexture,
  createNorenTexture,
  createSignboardTexture,
  createWallPosterTexture,
} from '../../controllers/castleArtFactory';
import { createAnimeAvatarRig } from '../../controllers/animeAvatar';

export type CameraPovMode = 'first' | 'third';

export type CastleInteractiveKind =
  | 'door-gate'
  | 'door-left'
  | 'door-right'
  | 'lounge'
  | 'calling'
  | 'domains'
  | 'prizes'
  | 'codex'
  | 'countdown'
  | 'alliance'
  | 'archive'
  | 'finale';

export interface CastleHoverInfo {
  id: CastleInteractiveKind;
  title: string;
  actionHint: string;
  screenX: number;
  screenY: number;
}

export interface WalkPadVector {
  forward: number;
  strafe: number;
  sprint?: boolean;
  jumpRequested?: boolean;
}

export interface BoxCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
}

interface BigJapaneseCastle3DProps {
  entered: boolean;
  cameraMode?: CameraPovMode;
  targetRoom: CastleRoomId;
  navNonce: number;
  touchWalkRef: MutableRefObject<WalkPadVector>;
  onHoverInteractive: (info: CastleHoverInfo | null) => void;
  onSelectInteractive: (kind: CastleInteractiveKind, domainIndex?: number) => void;
  onExitGate?: () => void;
  onSeatedChange?: (seated: boolean) => void;
  onRoomZoneChange?: (room: CastleRoomId) => void;
  onDoorOpened?: () => void;
  onBellRung?: () => void;
  onWebGLUnavailable?: () => void;
}

function createWoodPlankTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#291b14';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? 'rgba(255, 224, 185, 0.05)' : 'rgba(0, 0, 0, 0.16)';
    ctx.fillRect(0, y, 256, 30);
    ctx.fillStyle = '#120b08';
    ctx.fillRect(0, y + 30, 256, 2);
  }
  for (let x = 0; x < 256; x += 128) {
    ctx.fillStyle = '#120b08';
    ctx.fillRect(x, 0, 2, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTatamiTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#53573b';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(240, 228, 180, 0.08)';
  for (let y = 0; y < 256; y += 4) ctx.fillRect(0, y, 256, 1);
  ctx.fillStyle = '#18161d';
  ctx.fillRect(0, 0, 256, 12);
  ctx.fillRect(0, 244, 256, 12);
  ctx.fillRect(124, 0, 8, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShojiTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 180);
  grad.addColorStop(0, '#ffecd0');
  grad.addColorStop(0.65, '#e2ac6a');
  grad.addColorStop(1, '#995e2f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#19120e';
  for (let i = 0; i <= 256; i += 32) {
    ctx.fillRect(i - 2, 0, 4, 256);
    ctx.fillRect(0, i - 2, 256, 4);
  }
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#150f0c';
  ctx.strokeRect(0, 0, 256, 256);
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
  grad.addColorStop(0, '#141010');
  grad.addColorStop(0.14, '#fff0cf');
  grad.addColorStop(0.5, '#f2a452');
  grad.addColorStop(0.86, '#c84b3c');
  grad.addColorStop(1, '#141010');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(20, 14, 12, 0.35)';
  for (let y = 20; y < 110; y += 14) ctx.fillRect(0, y, 128, 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDawnPortalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
  grad.addColorStop(0, '#fff7dc');
  grad.addColorStop(0.35, '#ffca78');
  grad.addColorStop(0.7, '#d96c45');
  grad.addColorStop(1, 'rgba(201, 64, 56, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNightSkyDomeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#090912');
  grad.addColorStop(0.45, '#131122');
  grad.addColorStop(0.78, '#2b1b28');
  grad.addColorStop(1, '#542c24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = 'rgba(255, 240, 215, 0.65)';
  let s = 98765;
  for (let i = 0; i < 160; i++) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const x = s % 512;
    s = (s * 1664525 + 1013904223) >>> 0;
    const y = s % 130;
    ctx.fillRect(x, y, 1.5, 1.5);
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

/**
 * Resolves solid AABB collisions against pillars, stone lanterns, tables, & shrines
 * so the player physically slides cleanly around furniture instead of passing through.
 */
export function resolveSolidCollisions(
  x: number,
  z: number,
  floorY: number,
  radius: number,
  colliders: BoxCollider[]
): { x: number; z: number } {
  let rx = x;
  let rz = z;
  for (const b of colliders) {
    if (floorY + 1.8 < b.minY || floorY > b.maxY) continue;
    const closestX = Math.max(b.minX, Math.min(rx, b.maxX));
    const closestZ = Math.max(b.minZ, Math.min(rz, b.maxZ));
    const dx = rx - closestX;
    const dz = rz - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      if (distSq > 0.00001) {
        const dist = Math.sqrt(distSq);
        const push = radius - dist;
        rx += (dx / dist) * push;
        rz += (dz / dist) * push;
      } else {
        // Inside AABB: push out along nearest edge
        const leftPen = Math.abs(rx - b.minX);
        const rightPen = Math.abs(b.maxX - rx);
        const topPen = Math.abs(rz - b.minZ);
        const botPen = Math.abs(b.maxZ - rz);
        const m = Math.min(leftPen, rightPen, topPen, botPen);
        if (m === leftPen) rx = b.minX - radius;
        else if (m === rightPen) rx = b.maxX + radius;
        else if (m === topPen) rz = b.minZ - radius;
        else rz = b.maxZ + radius;
      }
    }
  }
  return { x: rx, z: rz };
}

/**
 * Resolves walkable castle floor elevation + outer corridor walls + raised tea lounge daises.
 */
export function resolveCastleWalkStep(
  prevX: number,
  prevZ: number,
  nextX: number,
  nextZ: number,
  gateOpen: boolean,
  colliders: BoxCollider[]
): { x: number; z: number; floorY: number; room: CastleRoomId } {
  let x = nextX;
  let z = nextZ;

  if (!gateOpen && prevZ >= 22.6 && z < 22.6) {
    z = 22.6;
  }

  z = Math.max(-93.5, Math.min(39.5, z));

  let minX = -12.5;
  let maxX = 12.5;
  let floorY = 0;

  if (z > 22) {
    minX = -8.5;
    maxX = 8.5;
    floorY = 0;
  } else if (z >= -16) {
    if (z >= -9 && z <= 11) {
      minX = -30.5;
      maxX = 30.5;
    } else {
      minX = -12.5;
      maxX = 12.5;
    }
    floorY = 0;
    // Raised Ground Tea Lounge Tatami Dais (centered at -9.0, 14.5)
    if (x >= -11.8 && x <= -6.2 && z >= 11.7 && z <= 17.3) {
      floorY = 0.3;
    }
  } else if (z >= -30) {
    minX = -5.1;
    maxX = 5.1;
    const stairProgress = (-16 - z) / 14;
    floorY = Math.max(0, Math.min(1, stairProgress)) * 7.5;
  } else if (z >= -65) {
    minX = -16.5;
    maxX = 16.5;
    floorY = 7.5;
    // Raised Upper Balcony Tea Lounge Dais (x: 6.5..14.5, z: -53..-60)
    if (x >= 6.8 && x <= 14.5 && z >= -60 && z <= -53) {
      floorY = 7.8;
    }
  } else {
    minX = -3.0;
    maxX = 3.0;
    floorY = 7.5;
  }

  x = Math.max(minX, Math.min(maxX, x));
  const resolved = resolveSolidCollisions(x, z, floorY, 0.72, colliders);
  x = Math.max(minX, Math.min(maxX, resolved.x));
  z = Math.max(-93.5, Math.min(39.5, resolved.z));

  if (Number.isNaN(x)) x = prevX;

  let room: CastleRoomId = 'calling';
  if (z > 22) room = 'prologue';
  else if (x < -13) room = 'domains';
  else if (x > 13) room = 'prizes';
  else if (z >= -18) room = 'calling';
  else if (z >= -41 && x < -4.5) room = 'codex';
  else if (z >= -49 && x > 4.5) room = 'alliance';
  else if (z >= -51) room = 'countdown';
  else if (z >= -65) room = 'archive';
  else room = 'finale';

  return { x, z, floorY, room };
}

/**
 * Full-Scale Walkable & Physics-Driven 3D Japanese Castle:
 * - Real velocity inertia, footstep headbob, Space jump & gravity, solid AABB furniture/pillar collisions
 * - Hanging wooden Kanban signboards, Noren doorway curtains & readable Washi wall posters in every room
 * - Interactive Team Discussion & Tea Lounge areas (sit on Zabuton cushions at the Chabudai table!)
 * - Courtyard sakura trees, stone water basin, katana stand, Byobu gold screens, and infinite castle atrium
 */
export default function BigJapaneseCastle3D({
  entered,
  cameraMode = 'third',
  targetRoom,
  navNonce,
  touchWalkRef,
  onHoverInteractive,
  onSelectInteractive,
  onExitGate,
  onSeatedChange,
  onRoomZoneChange,
  onDoorOpened,
  onBellRung,
  onWebGLUnavailable,
}: BigJapaneseCastle3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const enteredRef = useRef(entered);
  const cameraModeRef = useRef<CameraPovMode>(cameraMode);
  const hoverCbRef = useRef(onHoverInteractive);
  const selectCbRef = useRef(onSelectInteractive);
  const exitGateCbRef = useRef(onExitGate);
  const seatedCbRef = useRef(onSeatedChange);
  const roomZoneCbRef = useRef(onRoomZoneChange);
  const doorCbRef = useRef(onDoorOpened);
  const bellCbRef = useRef(onBellRung);

  cameraModeRef.current = cameraMode;
  hoverCbRef.current = onHoverInteractive;
  selectCbRef.current = onSelectInteractive;
  exitGateCbRef.current = onExitGate;
  seatedCbRef.current = onSeatedChange;
  roomZoneCbRef.current = onRoomZoneChange;
  doorCbRef.current = onDoorOpened;
  bellCbRef.current = onBellRung;

  const autoPilotRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    targetYaw: number;
    targetPitch: number;
    waitForGate?: boolean;
  }>({
    active: false,
    targetPos: new THREE.Vector3(0, 2.3, 34),
    targetYaw: 0,
    targetPitch: 0,
    waitForGate: false,
  });

  const bellSwingRef = useRef(0);
  const mainDoorForcedOpenRef = useRef(entered);
  const manualGateOverrideRef = useRef<'auto' | 'open' | 'closed'>('auto');
  const hasEnteredInteriorRef = useRef(false);
  const exitingThroughGateRef = useRef(false);
  const leftDoorForcedOpenRef = useRef(false);
  const rightDoorForcedOpenRef = useRef(false);
  const seatedSeatRef = useRef<{ pos: THREE.Vector3; yaw: number; pitch: number } | null>(null);

  useEffect(() => {
    enteredRef.current = entered;
    if (entered) {
      exitingThroughGateRef.current = false;
      mainDoorForcedOpenRef.current = true;
      manualGateOverrideRef.current = 'auto';
    } else {
      hasEnteredInteriorRef.current = false;
      if (!exitingThroughGateRef.current) {
        mainDoorForcedOpenRef.current = false;
      }
      manualGateOverrideRef.current = 'auto';
    }
  }, [entered]);

  useEffect(() => {
    if (navNonce === 0) return;
    seatedSeatRef.current = null;
    seatedCbRef.current?.(false);

    const wp = getWaypoint(targetRoom);
    const pos = new THREE.Vector3(...wp.position);
    const look = new THREE.Vector3(...wp.lookAt);
    const dir = look.clone().sub(pos).normalize();
    const yaw = Math.atan2(-dir.x, -dir.z);
    const pitch = Math.asin(Math.max(-0.85, Math.min(0.85, dir.y)));

    const crossingGateIn = targetRoom !== 'prologue';
    autoPilotRef.current = {
      active: true,
      targetPos: pos,
      targetYaw: yaw,
      targetPitch: pitch,
      waitForGate: crossingGateIn,
    };
    if (crossingGateIn) {
      exitingThroughGateRef.current = false;
      mainDoorForcedOpenRef.current = true;
      manualGateOverrideRef.current = 'auto';
    } else {
      hasEnteredInteriorRef.current = false;
      exitingThroughGateRef.current = true;
      mainDoorForcedOpenRef.current = true;
      manualGateOverrideRef.current = 'auto';
    }
    if (targetRoom === 'domains') leftDoorForcedOpenRef.current = true;
    if (targetRoom === 'prizes') rightDoorForcedOpenRef.current = true;
  }, [targetRoom, navNonce]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile =
      window.innerWidth < 960 || Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
    const rand = seededRand(20261221);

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.15 : 1.55));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onWebGLUnavailable?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0c0a10');
    scene.fog = new THREE.FogExp2('#0c0a10', 0.0105);

    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.2,
      260
    );

    const initWp = getWaypoint('prologue');
    const playerPos = new THREE.Vector3(...initWp.position);
    const initDir = new THREE.Vector3(...initWp.lookAt).sub(playerPos).normalize();
    let yaw = Math.atan2(-initDir.x, -initDir.z);
    let pitch = Math.asin(Math.max(-0.85, Math.min(0.85, initDir.y)));
    let targetYaw = yaw;
    let targetPitch = pitch;
    let avatarYaw = yaw;
    camera.position.copy(playerPos);

    // =====================================================
    // LIGHTING
    // =====================================================
    scene.add(new THREE.HemisphereLight('#948eb4', '#1d1410', isMobile ? 1.18 : 0.96));

    const moonDir = new THREE.DirectionalLight('#b5c5e8', 0.85);
    moonDir.position.set(-22, 34, 30);
    scene.add(moonDir);

    const warmRimDir = new THREE.DirectionalLight('#ffca88', 1.35);
    warmRimDir.position.set(24, 28, -45);
    scene.add(warmRimDir);

    let mobileFollowLight: THREE.PointLight | null = null;
    if (isMobile) {
      // Pooled 3-light rig keeps mobile GPU fragment shaders locked near 60fps
      mobileFollowLight = new THREE.PointLight('#ffc278', 68, 42, 1.35);
      mobileFollowLight.position.set(
        initWp.position[0],
        initWp.position[1] + 4.5,
        initWp.position[2] - 5
      );
      const grandHallAnchor = new THREE.PointLight('#ffc478', 78, 52, 1.4);
      grandHallAnchor.position.set(0, 9.5, 2);
      const upperBellAnchor = new THREE.PointLight('#ffc676', 85, 58, 1.4);
      upperBellAnchor.position.set(0, 14, -44);
      scene.add(mobileFollowLight, grandHallAnchor, upperBellAnchor);
    } else {
      const roomLights: [number, number, number, string, number][] = [
        [0, 5.5, 27, '#ffb868', 58],
        [0, 8.0, 4, '#ffc478', 85],
        [-8.5, 4.5, 15, '#ffbe6e', 55],  // Ground Team Discussion Lounge
        [-23, 6.0, 2, '#9ec4e8', 65],
        [23, 6.0, 2, '#ffbe5c', 80],
        [0, 12.5, -24, '#ffb56c', 65],
        [0, 13.0, -42, '#ffc676', 90],
        [-12, 11.5, -40, '#ffe0a8', 55],
        [12, 11.5, -46, '#ff8e66', 65],
        [10.5, 11.0, -56, '#ffbe6e', 50], // Upper Tea Lounge
        [0, 14.5, -97, '#ffbe78', 75],
      ];
      roomLights.forEach(([lx, ly, lz, col, intensity]) => {
        const pt = new THREE.PointLight(col, intensity, 45, 1.45);
        pt.position.set(lx, ly, lz);
        scene.add(pt);
      });
    }

    // =====================================================
    // BASE TEXTURES & MATERIALS
    // =====================================================
    const woodTex = createWoodPlankTexture();
    const tatamiTex = createTatamiTexture();
    const shojiTex = createShojiTexture();
    const lanternTex = createLanternTexture();
    const dawnPortalTex = createDawnPortalTexture();
    const skyDomeTex = createNightSkyDomeTexture();
    const byobuTex = createByobuScreenTexture();

    const cedarMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      color: '#6b4935',
      roughness: 0.78,
      metalness: 0.04,
    });
    const darkTimberMat = new THREE.MeshStandardMaterial({
      color: '#1b1411',
      roughness: 0.72,
      metalness: 0.12,
    });
    const lacquerMat = new THREE.MeshStandardMaterial({
      color: '#2d1210',
      roughness: 0.3,
      metalness: 0.18,
    });
    const tatamiMat = new THREE.MeshStandardMaterial({
      map: tatamiTex,
      roughness: 0.88,
    });
    const plasterMat = new THREE.MeshStandardMaterial({
      color: '#c9bfae',
      roughness: 0.92,
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#302e35',
      roughness: 0.86,
      metalness: 0.06,
    });
    const vermilionMat = new THREE.MeshStandardMaterial({
      color: '#9c2f28',
      roughness: 0.42,
      metalness: 0.12,
    });
    const indigoFabricMat = new THREE.MeshStandardMaterial({
      color: '#24314f',
      roughness: 0.88,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#d4a65a',
      emissive: '#6e4914',
      emissiveIntensity: 0.25,
      roughness: 0.3,
      metalness: 0.82,
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: '#3c3732',
      roughness: 0.45,
      metalness: 0.78,
    });
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: '#dcd4c4',
      roughness: 0.25,
      metalness: 0.08,
    });
    const shojiMat = new THREE.MeshStandardMaterial({
      map: shojiTex,
      emissiveMap: shojiTex,
      emissive: new THREE.Color('#ffbe74'),
      emissiveIntensity: 0.65,
      roughness: 0.72,
    });
    const lanternMat = new THREE.MeshStandardMaterial({
      map: lanternTex,
      emissiveMap: lanternTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.2,
      roughness: 0.5,
    });
    const sakuraMat = new THREE.MeshStandardMaterial({
      color: '#e59fb0',
      emissive: '#592334',
      emissiveIntensity: 0.25,
      roughness: 0.8,
    });
    const byobuMat = new THREE.MeshStandardMaterial({
      map: byobuTex,
      roughness: 0.45,
      metalness: 0.25,
    });
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#274854',
      roughness: 0.15,
      metalness: 0.45,
    });

    const disposables: { dispose: () => void }[] = [
      woodTex,
      tatamiTex,
      shojiTex,
      lanternTex,
      dawnPortalTex,
      skyDomeTex,
      byobuTex,
      cedarMat,
      darkTimberMat,
      lacquerMat,
      tatamiMat,
      plasterMat,
      stoneMat,
      vermilionMat,
      indigoFabricMat,
      goldMat,
      bronzeMat,
      ceramicMat,
      shojiMat,
      lanternMat,
      sakuraMat,
      byobuMat,
      waterMat,
    ];

    const colliders: BoxCollider[] = [];
    const registerCollider = (
      cx: number,
      cz: number,
      w: number,
      d: number,
      minY = 0,
      maxY = 12
    ) => {
      colliders.push({
        minX: cx - w / 2,
        maxX: cx + w / 2,
        minZ: cz - d / 2,
        maxZ: cz + d / 2,
        minY,
        maxY,
      });
    };

    const addBox = (
      parent: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };

    // Helper: Hanging Wooden Signboard (Kanban)
    const addSignboard = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      rotY: number,
      w: number,
      h: number,
      spec: Parameters<typeof createSignboardTexture>[0]
    ) => {
      const tex = createSignboardTexture(spec);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color('#ffd9a0'),
        emissiveIntensity: 0.18,
        roughness: 0.65,
      });
      const boardGeo = new THREE.BoxGeometry(w, h, 0.14);
      disposables.push(tex, mat, boardGeo);
      const mesh = new THREE.Mesh(boardGeo, [
        darkTimberMat,
        darkTimberMat,
        darkTimberMat,
        darkTimberMat,
        mat,
        mat,
      ]);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rotY;
      parent.add(mesh);
      return mesh;
    };

    // Helper: Hanging Washi Wall Poster / Kakejiku Scroll
    const addWallPoster = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      rotY: number,
      w: number,
      h: number,
      spec: Parameters<typeof createWallPosterTexture>[0]
    ) => {
      const tex = createWallPosterTexture(spec);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color('#fff1d6'),
        emissiveIntensity: 0.14,
        roughness: 0.78,
      });
      const geo = new THREE.BoxGeometry(w, h, 0.08);
      const dowelGeo = new THREE.CylinderGeometry(0.06, 0.06, w + 0.25, 10);
      disposables.push(tex, mat, geo, dowelGeo);

      const group = new THREE.Group();
      group.position.set(x, y, z);
      group.rotation.y = rotY;
      const body = new THREE.Mesh(geo, [
        darkTimberMat,
        darkTimberMat,
        darkTimberMat,
        darkTimberMat,
        mat,
        mat,
      ]);
      const topDowel = new THREE.Mesh(dowelGeo, darkTimberMat);
      topDowel.rotation.z = Math.PI / 2;
      topDowel.position.y = h / 2 + 0.04;
      const botDowel = new THREE.Mesh(dowelGeo, darkTimberMat);
      botDowel.rotation.z = Math.PI / 2;
      botDowel.position.y = -h / 2 - 0.04;
      group.add(body, topDowel, botDowel);
      parent.add(group);
      return group;
    };

    // Helper: Hanging Split Noren Cloth Curtain
    const addNoren = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      rotY: number,
      w: number,
      h: number,
      kanji: string,
      bgHex: string
    ) => {
      const tex = createNorenTexture(kanji, bgHex);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.9,
        side: THREE.DoubleSide,
      });
      const geo = new THREE.PlaneGeometry(w, h);
      const rodGeo = new THREE.CylinderGeometry(0.05, 0.05, w + 0.4, 8);
      disposables.push(tex, mat, geo, rodGeo);

      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      const curtain = new THREE.Mesh(geo, mat);
      const rod = new THREE.Mesh(rodGeo, darkTimberMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.y = h / 2;
      g.add(curtain, rod);
      parent.add(g);
    };

    // Helper: Wooden Andon Paper Floor Lamp
    const addAndonLamp = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      withCollider = false
    ) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      addBox(g, 0.52, 0.14, 0.52, 0, 0.07, 0, darkTimberMat);
      addBox(g, 0.42, 0.95, 0.42, 0, 0.62, 0, shojiMat);
      addBox(g, 0.5, 0.08, 0.5, 0, 1.12, 0, darkTimberMat);
      parent.add(g);
      if (withCollider) registerCollider(x, z, 0.6, 0.6, y, y + 2);
    };

    // Helper: Interactive Team Discussion & Tea Sitting Lounge (Chashitsu)
    const buildTeamDiscussionLounge = (
      parent: THREE.Object3D,
      lx: number,
      baseY: number,
      lz: number,
      rotY: number,
      seatFaceYaw: number,
      label: string
    ) => {
      const lounge = new THREE.Group();
      lounge.position.set(lx, baseY, lz);
      lounge.rotation.y = rotY;

      // Raised Tatami Dais
      addBox(lounge, 5.8, 0.3, 5.6, 0, 0.15, 0, cedarMat);
      addBox(lounge, 5.3, 0.08, 5.1, 0, 0.34, 0, tatamiMat);

      // Folding Gold Byobu Screen behind table
      const byobuGeo = new THREE.BoxGeometry(4.6, 2.3, 0.1);
      disposables.push(byobuGeo);
      const byobu = new THREE.Mesh(byobuGeo, byobuMat);
      byobu.position.set(0, 1.48, -2.2);
      lounge.add(byobu);

      // Low Lacquered Chabudai Discussion Table
      addBox(lounge, 2.5, 0.14, 1.75, 0, 0.72, 0.25, lacquerMat);
      [
        [-1.0, -0.45],
        [1.0, -0.45],
        [-1.0, 0.95],
        [1.0, 0.95],
      ].forEach(([px, pz]) => {
        addBox(lounge, 0.14, 0.38, 0.14, px, 0.5, pz, lacquerMat);
      });

      // Unrolled Blueprint Scroll & Tea Set (Kyusu Teapot + 4 Yunomi Cups) on Table
      const scrollMap = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.03, 0.75),
        ceramicMat
      );
      scrollMap.position.set(-0.2, 0.81, 0.25);
      scrollMap.rotation.y = 0.08;
      disposables.push(scrollMap.geometry);
      lounge.add(scrollMap);

      const potGeo = new THREE.SphereGeometry(0.16, 12, 10);
      const cupGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.1, 10);
      disposables.push(potGeo, cupGeo);
      const teapot = new THREE.Mesh(potGeo, bronzeMat);
      teapot.position.set(0.65, 0.9, 0.25);
      teapot.scale.set(1, 0.75, 1);
      lounge.add(teapot);

      [
        [-0.75, -0.25],
        [0.75, -0.25],
        [-0.75, 0.75],
        [0.75, 0.75],
      ].forEach(([cx, cz]) => {
        const cup = new THREE.Mesh(cupGeo, ceramicMat);
        cup.position.set(cx, 0.84, cz);
        lounge.add(cup);
      });

      // 4 Woven Zabuton Floor Cushions around table
      [
        [0, 1.55, vermilionMat],
        [0, -1.05, indigoFabricMat],
        [-1.7, 0.25, indigoFabricMat],
        [1.7, 0.25, vermilionMat],
      ].forEach(([zx, zz, mat]) => {
        addBox(lounge, 0.92, 0.14, 0.92, zx as number, 0.44, zz as number, mat as THREE.Material);
      });

      // Warm Andon Lamp beside Lounge
      addAndonLamp(lounge, -2.15, 0.36, -1.65, false);

      // Hanging Signboard above Team Lounge
      addSignboard(lounge, 0, 3.6, -2.15, 0, 4.4, 1.25, {
        kanji: '茶室',
        title: label,
        subtitle: 'CLICK TABLE OR CUSHION TO SIT & PLAN',
        accent: 'gold',
      });

      registerCollider(lx, lz + 0.25, 2.7, 1.9, baseY, baseY + 3);
      lounge.userData.sitSpot = {
        pos: new THREE.Vector3(lx, baseY + 1.55, lz + 1.6),
        yaw: seatFaceYaw,
        pitch: -0.18,
      };
      registerInteractive(
        lounge,
        'lounge',
        label,
        'Click to Sit at Team Discussion Table'
      );
      parent.add(lounge);
      return lounge;
    };

    // Interactive Raycast Registry
    const interactiveTargets: THREE.Object3D[] = [];
    const registerInteractive = (
      obj: THREE.Object3D,
      kind: CastleInteractiveKind,
      title: string,
      actionHint: string,
      domainIndex?: number
    ) => {
      const sitSpot = obj.userData?.sitSpot;
      obj.userData = { kind, title, actionHint, domainIndex, sitSpot };
      obj.traverse((child) => {
        child.userData = { kind, title, actionHint, domainIndex, sitSpot };
      });
      interactiveTargets.push(obj);
    };

    // =====================================================
    // 1. COURTYARD, CHERRY TREES, TSUKUBAI WATER BASIN & OTEMON GATE
    // =====================================================
    const courtyardGroup = new THREE.Group();
    addBox(courtyardGroup, 20, 0.8, 22, 0, -0.4, 32, stoneMat);
    [-9.2, 9.2].forEach((bx) => {
      addBox(courtyardGroup, 0.7, 1.3, 20, bx, 0.65, 32, stoneMat);
    });

    // Stone Water Basin (Tsukubai) & Bamboo Spout
    const basinGeo = new THREE.CylinderGeometry(0.95, 0.85, 0.7, 12);
    const waterDiscGeo = new THREE.CylinderGeometry(0.75, 0.75, 0.08, 12);
    disposables.push(basinGeo, waterDiscGeo);
    const basin = new THREE.Mesh(basinGeo, stoneMat);
    basin.position.set(-6.4, 0.35, 33.5);
    const waterDisc = new THREE.Mesh(waterDiscGeo, waterMat);
    waterDisc.position.set(-6.4, 0.71, 33.5);
    courtyardGroup.add(basin, waterDisc);
    registerCollider(-6.4, 33.5, 2.0, 2.0, 0, 3);

    // Sakura Cherry Blossom Trees
    [-7.2, 7.2].forEach((tx, idx) => {
      const tree = new THREE.Group();
      tree.position.set(tx, 0, 29 + idx * 1.5);
      const trunkGeo = new THREE.CylinderGeometry(0.32, 0.55, 6.2, 8);
      disposables.push(trunkGeo);
      const trunk = new THREE.Mesh(trunkGeo, darkTimberMat);
      trunk.position.y = 3.1;
      trunk.rotation.z = idx === 0 ? -0.1 : 0.1;
      tree.add(trunk);

      [
        [0, 6.8, 0, 2.5],
        [-1.6, 6.0, 0.8, 1.9],
        [1.5, 6.2, -0.7, 2.0],
        [0.3, 7.6, -0.5, 1.7],
      ].forEach(([cx, cy, cz, cr]) => {
        const blobGeo = new THREE.DodecahedronGeometry(cr, 1);
        disposables.push(blobGeo);
        const blob = new THREE.Mesh(blobGeo, sakuraMat);
        blob.position.set(cx, cy, cz);
        blob.scale.set(1.25, 0.78, 1.15);
        tree.add(blob);
      });
      courtyardGroup.add(tree);
      registerCollider(tx, 29 + idx * 1.5, 1.2, 1.2, 0, 6);
    });

    // Twin Stone Lanterns (Toro)
    [-5.2, 5.2].forEach((lx) => {
      addBox(courtyardGroup, 0.9, 2.2, 0.9, lx, 1.1, 25.5, stoneMat);
      addBox(courtyardGroup, 0.7, 0.85, 0.7, lx, 2.6, 25.5, lanternMat);
      const capGeo = new THREE.ConeGeometry(1.0, 0.65, 4);
      disposables.push(capGeo);
      const cap = new THREE.Mesh(capGeo, stoneMat);
      cap.position.set(lx, 3.35, 25.5);
      cap.rotation.y = Math.PI / 4;
      courtyardGroup.add(cap);
      registerCollider(lx, 25.5, 1.1, 1.1, 0, 4);
    });

    // Otemon Gate Masonry, Upturned Curved Pagoda Eaves & Main Signboard
    addBox(courtyardGroup, 12, 9.8, 1.8, -11.2, 4.9, 22, plasterMat);
    addBox(courtyardGroup, 12, 9.8, 1.8, 11.2, 4.9, 22, plasterMat);
    addBox(courtyardGroup, 1.1, 10.6, 1.6, -5.4, 5.3, 22, darkTimberMat);
    addBox(courtyardGroup, 1.1, 10.6, 1.6, 5.4, 5.3, 22, darkTimberMat);
    addBox(courtyardGroup, 26, 1.2, 2.2, 0, 9.2, 22, darkTimberMat);
    // Layered Pagoda Roof with upturned corner eaves (Sori) & golden giboshi tips
    addBox(courtyardGroup, 28, 0.65, 5.4, 0, 10.3, 22, darkTimberMat);
    [-14.6, 14.6].forEach((ex) => {
      const tip = addBox(courtyardGroup, 3.2, 0.55, 5.2, ex, 10.75, 22, darkTimberMat);
      tip.rotation.z = ex < 0 ? -0.26 : 0.26;
      addBox(courtyardGroup, 0.45, 0.65, 0.45, ex * 1.08, 11.35, 22, goldMat);
    });
    addBox(courtyardGroup, 18, 1.3, 2.6, 0, 11.3, 22, plasterMat);
    addBox(courtyardGroup, 21, 0.6, 4.2, 0, 12.2, 22, darkTimberMat);
    addBox(courtyardGroup, 0.65, 0.9, 0.65, -8.5, 13.0, 22, goldMat);
    addBox(courtyardGroup, 0.65, 0.9, 0.65, 8.5, 13.0, 22, goldMat);

    addSignboard(courtyardGroup, 0, 8.2, 23.25, 0, 7.6, 2.1, {
      kanji: '創生',
      title: 'GENESIS 1.0 CASTLE',
      subtitle: 'BEGINNING OF SOMETHING NEW · ₹60,000 PRIZE POOL',
      accent: 'vermilion',
    });

    // Twin sliding Shoji Doors sized cleanly so when opened ±6.0m they retract completely behind plaster walls!
    const mainDoorGroup = new THREE.Group();
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-2.6, 4.2, 22.02);
    addBox(leftDoorPivot, 5.2, 8.4, 0.3, 0, 0, 0, shojiMat);
    addBox(leftDoorPivot, 0.24, 8.4, 0.38, 2.48, 0, 0, darkTimberMat);
    addBox(leftDoorPivot, 0.18, 0.9, 0.44, 2.25, -0.35, 0, goldMat);

    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(2.6, 4.2, 21.98);
    addBox(rightDoorPivot, 5.2, 8.4, 0.3, 0, 0, 0, shojiMat);
    addBox(rightDoorPivot, 0.24, 8.4, 0.38, -2.48, 0, 0, darkTimberMat);
    addBox(rightDoorPivot, 0.18, 0.9, 0.44, -2.25, -0.35, 0, goldMat);

    mainDoorGroup.add(leftDoorPivot, rightDoorPivot);
    registerInteractive(mainDoorGroup, 'door-gate', 'Otemon Shoji Gate', 'Click to Open & Enter Castle');
    courtyardGroup.add(mainDoorGroup);
    scene.add(courtyardGroup);

    // =====================================================
    // 2. GRAND TATAMI HALL (Ohiroma) + TEAM LOUNGE + SIGNBOARDS + PROPS
    // =====================================================
    const grandHallGroup = new THREE.Group();
    addBox(grandHallGroup, 27, 0.6, 39, 0, -0.3, 2.5, cedarMat);
    addBox(grandHallGroup, 22, 0.12, 34, 0, 0.06, 2.5, tatamiMat);
    addBox(grandHallGroup, 4.4, 0.16, 35, 0, 0.09, 2.5, vermilionMat);

    for (let z = 16; z >= -14; z -= 10) {
      [-12.2, -5.6, 5.6, 12.2].forEach((px) => {
        if (Math.abs(px) < 7 && z === 16) return;
        addBox(grandHallGroup, 0.85, 13.5, 0.85, px, 6.75, z, darkTimberMat);
        registerCollider(px, z, 1.0, 1.0, 0, 12);
      });
      addBox(grandHallGroup, 26.5, 0.7, 0.85, 0, 13.2, z, darkTimberMat);
    }

    // Walls & Wing Archways
    addBox(grandHallGroup, 0.8, 13.5, 14, -13.1, 6.75, 15, plasterMat);
    addBox(grandHallGroup, 0.8, 13.5, 12, -13.1, 6.75, -10, plasterMat);
    addBox(grandHallGroup, 0.8, 13.5, 14, 13.1, 6.75, 15, plasterMat);
    addBox(grandHallGroup, 0.8, 13.5, 12, 13.1, 6.75, -10, plasterMat);
    addBox(grandHallGroup, 0.9, 5.0, 12, -13.1, 11.0, 2, darkTimberMat);
    addBox(grandHallGroup, 0.9, 5.0, 12, 13.1, 11.0, 2, darkTimberMat);

    // Door Signboards & Split Noren Curtains
    addSignboard(grandHallGroup, -12.4, 9.2, 2, Math.PI / 2, 5.8, 1.55, {
      kanji: '西翼',
      title: 'HALL OF DOMAINS',
      subtitle: '4 TRACK SHRINES · CLICK DOOR OR WALK THROUGH',
      accent: 'indigo',
    });
    addNoren(grandHallGroup, -12.5, 7.2, 2, Math.PI / 2, 6.4, 2.0, '西域', '#1d2740');

    addSignboard(grandHallGroup, 12.4, 9.2, 2, -Math.PI / 2, 5.8, 1.55, {
      kanji: '東翼',
      title: 'TREASURY SANCTUM',
      subtitle: '₹60,000 CONFIRMED PRIZE POOL',
      accent: 'gold',
    });
    addNoren(grandHallGroup, 12.5, 7.2, 2, -Math.PI / 2, 6.4, 2.0, '宝蔵', '#6c2420');

    addSignboard(grandHallGroup, 0, 9.8, -15.4, 0, 7.0, 1.75, {
      kanji: '二階',
      title: 'UPPER GALLERY STAIRS',
      subtitle: 'CODEX · TEMPLE BELL · COUNCIL · DAWN KEEP',
      accent: 'vermilion',
    });

    // Readable Wall Posters in Grand Hall
    addWallPoster(grandHallGroup, 12.55, 4.8, 13.5, -Math.PI / 2, 3.2, 4.0, {
      kanji: '創生案内 · THE CALLING',
      heading: 'GENESIS OVERVIEW',
      lines: [
        '• Total Prize Pool: ₹60,000',
        '• Timeline: COMING SOON',
        '• Registration: COMING SOON',
        '• West Wing: 4 Track Shrines',
        '• East Wing: Treasury Vault',
        '• Upstairs: Codex, Bell, Council',
      ],
      seal: '創',
    });

    // Ornamental Katana Stand (Katana-kake) tucked cleanly on East Hall Alcove
    const katanaStand = new THREE.Group();
    katanaStand.position.set(10.5, 0, 15.5);
    addBox(katanaStand, 0.4, 1.1, 1.6, 0, 0.55, 0, darkTimberMat);
    addBox(katanaStand, 0.12, 0.1, 2.2, 0, 1.05, 0, goldMat);
    addBox(katanaStand, 0.1, 0.08, 1.8, 0, 0.72, 0, lacquerMat);
    grandHallGroup.add(katanaStand);
    registerCollider(10.5, 15.5, 0.8, 2.0, 0, 2);

    // Symmetrical Andon Floor Lamps flanking entrance & stair base
    addAndonLamp(grandHallGroup, -5.2, 0, 19.5, true);
    addAndonLamp(grandHallGroup, 5.2, 0, 19.5, true);
    addAndonLamp(grandHallGroup, -5.4, 0, -14.8, true);
    addAndonLamp(grandHallGroup, 5.4, 0, -14.8, true);

    // Team Discussion & Tea Lounge (Ground Floor South-West Alcove, neat & balanced)
    buildTeamDiscussionLounge(
      grandHallGroup,
      -9.0,
      0,
      14.5,
      0,
      0,
      'TEAM DISCUSSION LOUNGE'
    );

    // Interactive Wing Doors
    const leftWingDoors = new THREE.Group();
    const lwFront = addBox(leftWingDoors, 0.3, 8.2, 4.6, -13.1, 4.1, 4.3, shojiMat);
    const lwBack = addBox(leftWingDoors, 0.3, 8.2, 4.6, -13.0, 4.1, -0.3, shojiMat);
    registerInteractive(leftWingDoors, 'door-left', 'West Wing Door', 'Click to Open Hall of Domains');
    grandHallGroup.add(leftWingDoors);

    const rightWingDoors = new THREE.Group();
    const rwFront = addBox(rightWingDoors, 0.3, 8.2, 4.6, 13.1, 4.1, 4.3, shojiMat);
    const rwBack = addBox(rightWingDoors, 0.3, 8.2, 4.6, 13.0, 4.1, -0.3, shojiMat);
    registerInteractive(rightWingDoors, 'door-right', 'East Wing Door', 'Click to Open ₹60,000 Treasury');
    grandHallGroup.add(rightWingDoors);

    // Interactive Spirit Pillar ("The Calling") positioned symmetrically opposite Team Lounge so center vista stays spotless!
    const callingShrine = new THREE.Group();
    callingShrine.position.set(9.2, 0, 10.5);
    addBox(callingShrine, 1.5, 1.2, 1.5, 0, 0.6, 0, darkTimberMat);
    addBox(callingShrine, 1.7, 0.16, 1.7, 0, 1.26, 0, goldMat);
    addBox(callingShrine, 0.8, 1.4, 0.8, 0, 2.05, 0, lanternMat);
    registerInteractive(callingShrine, 'calling', 'Spirit Pillar', 'Click to Read The Calling');
    grandHallGroup.add(callingShrine);
    registerCollider(9.2, 10.5, 1.7, 1.7, 0, 4);

    scene.add(grandHallGroup);

    // =====================================================
    // 3. WEST WING — HALL OF DOMAINS (4 Shrine Monoliths + 4 Readable Wall Posters!)
    // =====================================================
    const westWingGroup = new THREE.Group();
    addBox(westWingGroup, 20, 0.6, 23, -23, -0.3, 1, cedarMat);
    addBox(westWingGroup, 16, 0.12, 19, -23, 0.06, 1, tatamiMat);
    addBox(westWingGroup, 20, 0.7, 23, -23, 11.2, 1, darkTimberMat);
    addBox(westWingGroup, 0.8, 11.5, 23, -32.6, 5.75, 1, shojiMat);
    addBox(westWingGroup, 20, 11.5, 0.8, -23, 5.75, 12.2, plasterMat);
    addBox(westWingGroup, 20, 11.5, 0.8, -23, 5.75, -10.2, plasterMat);

    // 4 Wall Posters for the 4 Domains
    addWallPoster(westWingGroup, -21, 5.0, -9.6, 0, 3.0, 3.8, {
      kanji: '壱 · AETHER FORGE',
      heading: 'TRACK 01',
      lines: ['[ORGANISER TO CONFIRM]', 'Official problem statement', 'pending council release.'],
      seal: '壱',
    });
    addWallPoster(westWingGroup, -27, 5.0, -9.6, 0, 3.0, 3.8, {
      kanji: '弐 · KINTSUGI',
      heading: 'TRACK 02',
      lines: ['[ORGANISER TO CONFIRM]', 'Civic & social impact', 'track slot awaiting brief.'],
      seal: '弐',
    });
    addWallPoster(westWingGroup, -27, 5.0, 11.6, Math.PI, 3.0, 3.8, {
      kanji: '参 · CHRONICLE',
      heading: 'TRACK 03',
      lines: ['[ORGANISER TO CONFIRM]', 'Interactive & AI craft', 'track awaiting release.'],
      seal: '参',
    });
    addWallPoster(westWingGroup, -21, 5.0, 11.6, Math.PI, 3.0, 3.8, {
      kanji: '肆 · HORIZON',
      heading: 'OPEN INNOVATION',
      lines: ['[ORGANISER TO CONFIRM]', 'Open-ended builder track', 'placeholder for Genesis.'],
      seal: '肆',
    });

    const domainMonoliths: THREE.Group[] = [];
    const monoGeo = new THREE.OctahedronGeometry(0.95, 0);
    const monoRingGeo = new THREE.TorusGeometry(1.4, 0.06, 8, 32);
    disposables.push(monoGeo, monoRingGeo);

    const domainPositions: [number, number][] = [
      [-21, -4.5],
      [-27, -4.5],
      [-27, 6.5],
      [-21, 6.5],
    ];
    domainPositions.forEach(([dx, dz], i) => {
      const shrine = new THREE.Group();
      shrine.position.set(dx, 0, dz);
      addBox(shrine, 1.8, 0.9, 1.8, 0, 0.45, 0, stoneMat);
      addBox(shrine, 2.0, 0.12, 2.0, 0, 0.96, 0, goldMat);

      const crystal = new THREE.Mesh(monoGeo, darkTimberMat);
      crystal.position.y = 2.6;
      crystal.scale.set(0.75, 1.65, 0.75);
      const ring = new THREE.Mesh(monoRingGeo, goldMat);
      ring.position.y = 2.6;
      ring.rotation.x = Math.PI / 2.3;
      shrine.add(crystal, ring);

      registerInteractive(
        shrine,
        'domains',
        `Domain Shrine 0${i + 1}`,
        `Click to Inspect Track 0${i + 1}`,
        i
      );
      registerCollider(dx, dz, 2.0, 2.0, 0, 5);
      domainMonoliths.push(shrine);
      westWingGroup.add(shrine);
    });
    scene.add(westWingGroup);

    // =====================================================
    // 4. EAST WING — TREASURY SANCTUM (₹60,000 Altar + Giant Prize Poster + Byobu Screen)
    // =====================================================
    const eastWingGroup = new THREE.Group();
    addBox(eastWingGroup, 20, 0.6, 23, 23, -0.3, 1, cedarMat);
    addBox(eastWingGroup, 16, 0.12, 19, 23, 0.06, 1, tatamiMat);
    addBox(eastWingGroup, 20, 0.7, 23, 23, 11.2, 1, darkTimberMat);
    addBox(eastWingGroup, 0.8, 11.5, 23, 32.6, 5.75, 1, shojiMat);
    addBox(eastWingGroup, 20, 11.5, 0.8, 23, 5.75, 12.2, plasterMat);
    addBox(eastWingGroup, 20, 11.5, 0.8, 23, 5.75, -10.2, plasterMat);

    [17, 29].forEach((px) => {
      [-6, 8].forEach((pz) => {
        const colGeo = new THREE.CylinderGeometry(0.45, 0.48, 11.2, 14);
        disposables.push(colGeo);
        const col = new THREE.Mesh(colGeo, vermilionMat);
        col.position.set(px, 5.6, pz);
        eastWingGroup.add(col);
        registerCollider(px, pz, 1.0, 1.0, 0, 11);
      });
    });

    // Folding Gold Byobu Screen & Readable Prize Breakdown Poster
    const vaultByobuGeo = new THREE.BoxGeometry(0.14, 3.4, 8.2);
    disposables.push(vaultByobuGeo);
    const vaultByobu = new THREE.Mesh(vaultByobuGeo, byobuMat);
    vaultByobu.position.set(30.4, 1.7, 1);
    eastWingGroup.add(vaultByobu);

    addWallPoster(eastWingGroup, 23, 5.2, -9.6, 0, 4.2, 5.0, {
      kanji: '宝蔵 · TREASURY VAULT',
      heading: 'PRIZE POOL: ₹60,000',
      lines: [
        '• 1st Place: ₹25,000',
        '• 2nd Place: ₹15,000',
        '• 3rd Place: ₹10,000',
        '• Best Social Impact: ₹5,000',
        '• Special Award (TBD): ₹5,000',
        '  (Best UI/UX or Open Innov.)',
      ],
      seal: '宝',
    });

    const treasuryAltar = new THREE.Group();
    treasuryAltar.position.set(25.5, 0, 1);
    addBox(treasuryAltar, 4.4, 1.1, 7.6, 0, 0.55, 0, vermilionMat);
    addBox(treasuryAltar, 4.6, 0.16, 7.8, 0, 1.18, 0, goldMat);
    [
      [0, 2.2, 0, 1.4],
      [0, 1.85, -2.2, 1.0],
      [0, 1.7, 2.2, 0.9],
      [-1.1, 1.55, -1.1, 0.65],
      [-1.1, 1.55, 1.1, 0.65],
    ].forEach(([tx, ty, tz, sc]) => {
      addBox(treasuryAltar, 0.9 * sc, 0.65 * sc, 0.9 * sc, tx, ty, tz, goldMat);
    });
    registerInteractive(
      treasuryAltar,
      'prizes',
      '₹60,000 Treasury Altar',
      'Click to Inspect Full Prize Pool'
    );
    registerCollider(25.5, 1, 4.6, 7.8, 0, 4);
    eastWingGroup.add(treasuryAltar);
    scene.add(eastWingGroup);

    // =====================================================
    // 5. GRAND DOUBLE STAIRCASE (z: -16..-30, climbs y = 0 -> 7.5)
    // =====================================================
    const stairGroup = new THREE.Group();
    const steps = 18;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const sy = t * 7.5;
      const sz = -16.4 - t * 13.6;
      addBox(stairGroup, 11.4, 0.48, 1.0, 0, sy + 0.24, sz, cedarMat);
      addBox(stairGroup, 4.4, 0.52, 1.02, 0, sy + 0.26, sz, vermilionMat);
    }
    [-5.6, 5.6].forEach((hx) => {
      const rail = addBox(stairGroup, 0.35, 1.0, 16.5, hx, 4.6, -23.0, vermilionMat);
      rail.rotation.x = Math.atan2(7.5, 14);
    });
    scene.add(stairGroup);

    // =====================================================
    // 6. UPPER GALLERY / FLOOR 2 (y = 7.5) + SCROLLS, BELL, COUNCIL, ARCHIVE & TEA LOUNGE
    // =====================================================
    const upperGroup = new THREE.Group();
    addBox(upperGroup, 35, 0.6, 37, 0, 7.2, -47.5, cedarMat);
    addBox(upperGroup, 26, 0.12, 30, 0, 7.56, -47.5, tatamiMat);
    [-17.2, 17.2].forEach((bx) => {
      addBox(upperGroup, 0.3, 1.0, 36, bx, 8.0, -47.5, vermilionMat);
    });
    addBox(upperGroup, 13.8, 1.0, 0.3, -10.3, 8.0, -65.2, vermilionMat);
    addBox(upperGroup, 13.8, 1.0, 0.3, 10.3, 8.0, -65.2, vermilionMat);

    for (let z = -32; z >= -62; z -= 10) {
      [-15.8, 15.8].forEach((px) => {
        addBox(upperGroup, 0.8, 11.0, 0.8, px, 13.0, z, darkTimberMat);
        registerCollider(px, z, 1.0, 1.0, 7.5, 18);
      });
    }

    // Chamber of Scrolls (West Upper Loft, readable Codex posters!)
    const codexCluster = new THREE.Group();
    codexCluster.position.set(-12.5, 7.5, -39);
    addBox(codexCluster, 0.4, 7.5, 11.2, -1.5, 3.75, 0, darkTimberMat);
    addSignboard(codexCluster, -1.1, 7.4, 0, Math.PI / 2, 5.2, 1.35, {
      kanji: '律典',
      title: 'CHAMBER OF SCROLLS',
      subtitle: 'GENESIS RULES & GUIDELINES',
      accent: 'indigo',
    });
    addWallPoster(codexCluster, -1.2, 3.8, -3.5, Math.PI / 2, 2.8, 3.8, {
      kanji: '資格 · ELIGIBILITY',
      heading: 'TEAM & ENTRY',
      lines: ['[ORGANISER TO CONFIRM]', '• Squad size guidelines', '• Institution rules'],
      seal: '律',
    });
    addWallPoster(codexCluster, -1.2, 3.8, 0, Math.PI / 2, 2.8, 3.8, {
      kanji: '創作 · INTEGRITY',
      heading: 'ORIGINAL WORK',
      lines: ['• Build fresh during sprint', '• Open licensed assets', '• No fake metrics'],
      seal: '創',
    });
    addWallPoster(codexCluster, -1.2, 3.8, 3.5, Math.PI / 2, 2.8, 3.8, {
      kanji: '審査 · JUDGING',
      heading: 'EVALUATION',
      lines: ['[ORGANISER TO CONFIRM]', '• Execution & Craft', '• Live Prototype Demo'],
      seal: '評',
    });
    registerInteractive(codexCluster, 'codex', 'Hanging Codex Scrolls', 'Click to Read Genesis Rules');
    registerCollider(-13.8, -39, 1.4, 11.2, 7.5, 15);
    upperGroup.add(codexCluster);

    // Great Bronze Temple Bell (Bonsho) + Striker Log + Notice Signboard
    const bellStand = new THREE.Group();
    bellStand.position.set(0, 7.5, -43);
    addBox(bellStand, 0.55, 7.2, 0.55, -2.6, 3.6, 0, darkTimberMat);
    addBox(bellStand, 0.55, 7.2, 0.55, 2.6, 3.6, 0, darkTimberMat);
    addBox(bellStand, 6.2, 0.65, 0.8, 0, 7.2, 0, darkTimberMat);
    addSignboard(bellStand, 0, 8.2, 0.4, 0, 5.4, 1.4, {
      kanji: '鐘楼',
      title: 'SILENT BELL TOWER',
      subtitle: 'TIMELINE: COMING SOON · CLICK BELL TO RING',
      accent: 'gold',
    });

    const bellPivot = new THREE.Group();
    bellPivot.position.set(0, 6.8, 0);
    const bellBodyGeo = new THREE.CylinderGeometry(1.15, 1.65, 2.9, 24);
    const bellCrownGeo = new THREE.TorusGeometry(0.45, 0.12, 8, 20);
    disposables.push(bellBodyGeo, bellCrownGeo);
    const bellBody = new THREE.Mesh(bellBodyGeo, bronzeMat);
    bellBody.position.y = -2.2;
    const bellTop = new THREE.Mesh(bellCrownGeo, goldMat);
    bellTop.position.y = -0.6;
    bellPivot.add(bellBody, bellTop);
    bellStand.add(bellPivot);

    // Wooden Striker Beam (Shumoku)
    const strikerGeo = new THREE.CylinderGeometry(0.22, 0.22, 3.4, 10);
    disposables.push(strikerGeo);
    const striker = new THREE.Mesh(strikerGeo, cedarMat);
    striker.rotation.x = Math.PI / 2;
    striker.position.set(0, 3.6, 2.6);
    bellStand.add(striker);

    const cRing1Geo = new THREE.TorusGeometry(4.4, 0.12, 10, 60);
    const cRing2Geo = new THREE.TorusGeometry(5.6, 0.09, 10, 68);
    disposables.push(cRing1Geo, cRing2Geo);
    const cRing1 = new THREE.Mesh(cRing1Geo, goldMat);
    cRing1.position.y = 4.6;
    cRing1.rotation.set(0.25, 0.35, 0);
    const cRing2 = new THREE.Mesh(cRing2Geo, goldMat);
    cRing2.position.y = 4.6;
    cRing2.rotation.set(-0.35, 0.15, 0.25);
    bellStand.add(cRing1, cRing2);

    registerInteractive(
      bellStand,
      'countdown',
      'Great Bronze Temple Bell',
      'Click to Ring Bell & View Timeline'
    );
    registerCollider(0, -43, 5.6, 2.2, 7.5, 16);
    upperGroup.add(bellStand);

    // Vermilion Council Room Desk + Alliance Poster + Folding Screen
    const councilDesk = new THREE.Group();
    councilDesk.position.set(12.2, 7.5, -45);
    [-2.5, 2.5].forEach((cz) => {
      const vpGeo = new THREE.CylinderGeometry(0.38, 0.42, 9.5, 12);
      disposables.push(vpGeo);
      const vp = new THREE.Mesh(vpGeo, vermilionMat);
      vp.position.set(1.8, 4.75, cz);
      councilDesk.add(vp);
    });
    const councilByobu = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.0, 6.4), byobuMat);
    councilByobu.position.set(2.4, 1.5, 0);
    disposables.push(councilByobu.geometry);
    councilDesk.add(councilByobu);

    addWallPoster(councilDesk, 2.1, 5.2, 0, -Math.PI / 2, 3.4, 3.6, {
      kanji: '盟約 · THE ALLIANCE',
      heading: 'SPONSORS & PARTNERS',
      lines: [
        '• Zenith & Meridian Tiers',
        '  [ORGANISER TO CONFIRM]',
        '• Click Desk Below to',
        '  Send Sponsor Enquiry',
      ],
      seal: '盟',
    });

    addBox(councilDesk, 2.2, 0.9, 4.4, 0, 0.45, 0, darkTimberMat);
    addBox(councilDesk, 1.5, 0.12, 2.4, 0, 0.96, 0, ceramicMat);
    addAndonLamp(councilDesk, 0, 0.92, -1.5, false);
    registerInteractive(
      councilDesk,
      'alliance',
      'Vermilion Council Desk',
      'Click for Sponsors & Partnership Enquiry'
    );
    registerCollider(12.2, -45, 2.6, 4.8, 7.5, 12);
    upperGroup.add(councilDesk);

    // Lantern Archive Corner + Scroll Bookshelves + FAQ Poster
    const archiveShrine = new THREE.Group();
    archiveShrine.position.set(-11.5, 7.5, -56);
    addBox(archiveShrine, 2.2, 0.8, 2.2, 0, 0.4, 0, stoneMat);
    [1.6, 3.0, 4.4].forEach((ly, i) => {
      addBox(archiveShrine, 0.8, 1.0, 0.8, (i - 1) * 0.45, ly, 0, lanternMat);
    });
    // Bamboo & Cedar Archive Bookshelves
    addBox(archiveShrine, 0.9, 4.8, 5.2, -3.2, 2.4, 0, cedarMat);
    addWallPoster(archiveShrine, -2.6, 4.5, 0, Math.PI / 2, 3.2, 3.8, {
      kanji: '書蔵 · ARCHIVE FAQ',
      heading: 'FREQUENT QUESTIONS',
      lines: [
        '• Registration: COMING SOON',
        '• Total Pool: ₹60,000',
        '• Dates/Venue: [TBD]',
        '• Click Lanterns for Full FAQ',
      ],
      seal: '蔵',
    });
    registerInteractive(archiveShrine, 'archive', 'Lantern Archive', 'Click to Open Genesis FAQ');
    registerCollider(-11.5, -56, 2.6, 2.6, 7.5, 14);
    upperGroup.add(archiveShrine);

    // Second Cozy Balcony Team Tea Lounge (Floor 2 East Balcony overlooking chasm!)
    buildTeamDiscussionLounge(
      upperGroup,
      10.5,
      7.5,
      -56.5,
      -Math.PI / 2,
      -Math.PI / 2,
      'BALCONY TEA LOUNGE'
    );

    scene.add(upperGroup);

    // =====================================================
    // 7. DAWN KEEP SKY-BRIDGE, LANTERN POSTS & SUNRISE PORTAL
    // =====================================================
    const skyDomeGeo = new THREE.SphereGeometry(175, 24, 16);
    const skyDomeMat = new THREE.MeshBasicMaterial({
      map: skyDomeTex,
      side: THREE.BackSide,
      fog: false,
    });
    disposables.push(skyDomeGeo, skyDomeMat);
    scene.add(new THREE.Mesh(skyDomeGeo, skyDomeMat));

    const dawnGroup = new THREE.Group();
    addBox(dawnGroup, 6.8, 0.55, 38, 0, 7.2, -84, cedarMat);
    [-3.25, 3.25].forEach((bx) => {
      addBox(dawnGroup, 0.28, 1.0, 36, bx, 8.0, -84, vermilionMat);
    });
    for (let z = -66; z >= -94; z -= 7) {
      [-3.25, 3.25].forEach((bx) => {
        addBox(dawnGroup, 0.24, 2.8, 0.24, bx, 9.2, z, darkTimberMat);
        addBox(
          dawnGroup,
          bx < 0 ? 0.65 : -0.65,
          0.16,
          0.2,
          bx < 0 ? bx + 0.25 : bx - 0.25,
          10.5,
          z,
          darkTimberMat
        );
      });
    }

    addSignboard(dawnGroup, 0, 14.5, -66.5, 0, 6.2, 1.5, {
      kanji: '暁橋',
      title: 'THE DAWN KEEP',
      subtitle: 'REGISTRATION: COMING SOON · WALK BRIDGE TO GATE',
      accent: 'vermilion',
    });

    const dawnGate = new THREE.Group();
    dawnGate.position.set(0, 7.5, -98);
    addBox(dawnGate, 1.1, 12.6, 1.1, -5.2, 6.3, 0, vermilionMat);
    addBox(dawnGate, 1.1, 12.6, 1.1, 5.2, 6.3, 0, vermilionMat);
    addBox(dawnGate, 15.2, 1.0, 1.6, 0, 11.8, 0, darkTimberMat);
    addBox(dawnGate, 17.2, 0.85, 2.6, 0, 13.0, 0, vermilionMat);
    addBox(dawnGate, 1.4, 2.2, 1.4, 0, 10.1, 0, lanternMat);

    const portalDiscGeo = new THREE.CircleGeometry(6.8, 48);
    const portalDiscMat = new THREE.MeshBasicMaterial({
      map: dawnPortalTex,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    disposables.push(portalDiscGeo, portalDiscMat);
    const portalDisc = new THREE.Mesh(portalDiscGeo, portalDiscMat);
    portalDisc.position.set(0, 6.4, -3.5);
    dawnGate.add(portalDisc);
    registerInteractive(
      dawnGate,
      'finale',
      'The Dawn Gate',
      'Click for Registration Status & Finale'
    );
    dawnGroup.add(dawnGate);
    scene.add(dawnGroup);

    // =====================================================
    // 8. SOARING INFINITE CASTLE ATRIUM AROUND & ABOVE
    // =====================================================
    const wingCount = isMobile ? 24 : 62;
    const wingShojiGeo = new THREE.BoxGeometry(7.8, 4.8, 5.6);
    const wingRoofGeo = new THREE.BoxGeometry(10.0, 0.65, 7.4);
    const wingDeckGeo = new THREE.BoxGeometry(9.4, 0.45, 7.0);
    disposables.push(wingShojiGeo, wingRoofGeo, wingDeckGeo);

    const wingShojiInst = new THREE.InstancedMesh(wingShojiGeo, shojiMat, wingCount);
    const wingRoofInst = new THREE.InstancedMesh(wingRoofGeo, darkTimberMat, wingCount);
    const wingDeckInst = new THREE.InstancedMesh(wingDeckGeo, cedarMat, wingCount);

    const dummy = new THREE.Object3D();
    const lanternAnchors: THREE.Vector3[] = [];

    for (let i = 0; i < wingCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const py = -28 + rand() * 82;
      const pz = 26 - rand() * 124;
      const nearMainCastle = py > -10 && py < 24 && pz > -106 && pz < 44;
      const px = side * ((nearMainCastle ? 42 : 24) + rand() * 34);

      const scale = 0.8 + rand() * 0.9;
      const gravPick = rand();
      let rz = 0;
      if (py > 18 && gravPick > 0.55) rz = Math.PI;
      else if (Math.abs(px) > 28 && gravPick > 0.5) rz = side * (Math.PI / 2);

      dummy.position.set(px, py, pz);
      dummy.rotation.set(0, (rand() - 0.5) * 0.8, rz);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      wingShojiInst.setMatrixAt(i, dummy.matrix);

      const upOffset = new THREE.Vector3(0, 2.75 * scale, 0).applyEuler(dummy.rotation);
      dummy.position.set(px + upOffset.x, py + upOffset.y, pz + upOffset.z);
      dummy.updateMatrix();
      wingRoofInst.setMatrixAt(i, dummy.matrix);

      const downOffset = new THREE.Vector3(0, -2.5 * scale, 0).applyEuler(dummy.rotation);
      dummy.position.set(px + downOffset.x, py + downOffset.y, pz + downOffset.z);
      dummy.updateMatrix();
      wingDeckInst.setMatrixAt(i, dummy.matrix);

      lanternAnchors.push(
        new THREE.Vector3(px + downOffset.x, py + downOffset.y - 1.1, pz + downOffset.z)
      );
    }
    wingShojiInst.instanceMatrix.needsUpdate = true;
    wingRoofInst.instanceMatrix.needsUpdate = true;
    wingDeckInst.instanceMatrix.needsUpdate = true;
    scene.add(wingShojiInst, wingRoofInst, wingDeckInst);

    const bridgeCount = isMobile ? 10 : 30;
    const bridgeGeo = new THREE.BoxGeometry(2.4, 0.35, 18);
    disposables.push(bridgeGeo);
    const bridgeInst = new THREE.InstancedMesh(bridgeGeo, cedarMat, bridgeCount);
    for (let i = 0; i < bridgeCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const bx = side * (26 + rand() * 24);
      const by = 20 + rand() * 32;
      const bz = 14 - rand() * 100;
      dummy.position.set(bx, by, bz);
      dummy.rotation.set((rand() - 0.5) * 0.65, (rand() - 0.5) * 1.4, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      bridgeInst.setMatrixAt(i, dummy.matrix);
    }
    bridgeInst.instanceMatrix.needsUpdate = true;
    scene.add(bridgeInst);

    for (let z = 18; z >= -14; z -= 8) {
      lanternAnchors.unshift(new THREE.Vector3(-5.2, 8.2, z), new THREE.Vector3(5.2, 8.2, z));
    }
    for (let z = -66; z >= -94; z -= 7) {
      lanternAnchors.unshift(new THREE.Vector3(-2.95, 10.0, z), new THREE.Vector3(2.95, 10.0, z));
    }

    const lanternCount = isMobile ? 36 : 136;
    const lanternGeo = new THREE.CylinderGeometry(0.38, 0.32, 0.9, 10);
    disposables.push(lanternGeo);
    const lanternInst = new THREE.InstancedMesh(lanternGeo, lanternMat, lanternCount);

    const lanternBasePositions: THREE.Vector3[] = [];
    const lanternPhases: number[] = [];
    const lanternScales: number[] = [];
    const lanternPalette = [
      new THREE.Color('#ffbe6a'),
      new THREE.Color('#ff8e5a'),
      new THREE.Color('#ffdca4'),
      new THREE.Color('#df5446'),
    ];

    for (let i = 0; i < lanternCount; i++) {
      const anchor =
        i < lanternAnchors.length
          ? lanternAnchors[i].clone()
          : new THREE.Vector3(
              (rand() - 0.5) * 60,
              -20 + rand() * 68,
              20 - rand() * 110
            );
      const sc = 0.72 + rand() * 0.5;
      lanternBasePositions.push(anchor);
      lanternPhases.push(rand() * Math.PI * 2);
      lanternScales.push(sc);

      dummy.position.copy(anchor);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      lanternInst.setMatrixAt(i, dummy.matrix);
      lanternInst.setColorAt(i, lanternPalette[i % lanternPalette.length]);
    }
    lanternInst.instanceMatrix.needsUpdate = true;
    if (lanternInst.instanceColor) lanternInst.instanceColor.needsUpdate = true;
    scene.add(lanternInst);

    const moteCount = isMobile ? 96 : 580;
    const motePos = new Float32Array(moteCount * 3);
    const moteCol = new Float32Array(moteCount * 3);
    const goldC = new THREE.Color('#f2c078');
    const pinkC = new THREE.Color('#f2b6c2');
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (rand() - 0.5) * 76;
      motePos[i * 3 + 1] = -15 + rand() * 58;
      motePos[i * 3 + 2] = 40 - rand() * 140;
      const c = i % 3 === 0 ? pinkC : goldC;
      moteCol[i * 3] = c.r;
      moteCol[i * 3 + 1] = c.g;
      moteCol[i * 3 + 2] = c.b;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    moteGeo.setAttribute('color', new THREE.BufferAttribute(moteCol, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.24,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(moteGeo, moteMat);
    scene.add(new THREE.Points(moteGeo, moteMat));

    // Articulated 3D Anime Character Avatar (visible in 3rd-Person POV mode)
    const avatarRig = createAnimeAvatarRig();
    avatarRig.root.visible = false;
    disposables.push(avatarRig);
    scene.add(avatarRig.root);

    // =====================================================
    // 9. PHYSICS & RAYCAST INTERACTION LISTENERS
    // =====================================================
    const keysDown = new Set<string>();
    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2();
    let activeDragPointerId: number | null = null;
    let pointerDragged = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastHoveredKind: string | null = null;
    let lastZone: CastleRoomId = 'prologue';

    // Real Physics State (Fast Brisk Velocity, Gravity, Jump, Headbob, 3rd-Person Avatar)
    let velX = 0;
    let velZ = 0;
    let velY = 0;
    let jumpOffsetY = 0;
    let grounded = true;
    let walkBobPhase = 0;
    let currentFloorY = 0;
    let smoothedFloorY = 0;
    let currentHorizSpeed = 0;

    const standUp = () => {
      if (seatedSeatRef.current) {
        seatedSeatRef.current = null;
        seatedCbRef.current?.(false);
      }
    };

    const updateHoverAt = (clientX: number, clientY: number) => {
      ndcPointer.x = (clientX / window.innerWidth) * 2 - 1;
      ndcPointer.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(ndcPointer, camera);
      const hits = raycaster.intersectObjects(interactiveTargets, true);
      const hit = hits[0];
      if (hit && hit.distance < 48 && hit.object.userData?.kind) {
        const { kind, title, actionHint } = hit.object.userData as {
          kind: CastleInteractiveKind;
          title: string;
          actionHint: string;
        };
        renderer.domElement.style.cursor = 'pointer';
        lastHoveredKind = kind;
        hoverCbRef.current({ id: kind, title, actionHint, screenX: clientX, screenY: clientY });
      } else {
        if (lastHoveredKind !== null) {
          lastHoveredKind = null;
          hoverCbRef.current(null);
        }
        renderer.domElement.style.cursor = activeDragPointerId !== null ? 'grabbing' : 'grab';
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (activeDragPointerId !== null) return;
      activeDragPointerId = e.pointerId;
      pointerDragged = false;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activeDragPointerId !== null) {
        if (e.pointerId !== activeDragPointerId) return;
        const dx = Math.max(-90, Math.min(90, e.clientX - lastX));
        const dy = Math.max(-90, Math.min(90, e.clientY - lastY));
        lastX = e.clientX;
        lastY = e.clientY;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
          pointerDragged = true;
          autoPilotRef.current.active = false;
        }
        const sens = e.pointerType === 'touch' ? 0.0058 : 0.0044;
        targetYaw -= dx * sens;
        targetPitch = Math.max(-0.78, Math.min(0.78, targetPitch - dy * (sens * 0.88)));
        return;
      }
      if (e.pointerType === 'mouse') {
        updateHoverAt(e.clientX, e.clientY);
      }
    };

    const onPointerCancel = (e: PointerEvent) => {
      if (e.pointerId === activeDragPointerId) {
        activeDragPointerId = null;
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (activeDragPointerId === null || e.pointerId !== activeDragPointerId) return;
      activeDragPointerId = null;
      renderer.domElement.style.cursor = 'grab';

      if (!pointerDragged) {
        ndcPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        ndcPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(ndcPointer, camera);
        const hits = raycaster.intersectObjects(interactiveTargets, true);
        const hit = hits[0];
        if (hit && hit.distance < 55 && hit.object.userData?.kind) {
          const { kind, domainIndex, sitSpot } = hit.object.userData as {
            kind: CastleInteractiveKind;
            domainIndex?: number;
            sitSpot?: { pos: THREE.Vector3; yaw: number; pitch: number };
          };
          if (kind === 'door-gate') {
            if (!enteredRef.current) {
              manualGateOverrideRef.current = 'open';
              mainDoorForcedOpenRef.current = true;
              selectCbRef.current('door-gate');
            } else {
              const isOpenNow = mainDoorSlide > 0.45;
              manualGateOverrideRef.current = isOpenNow ? 'closed' : 'open';
              mainDoorForcedOpenRef.current = !isOpenNow;
              doorCbRef.current?.();
            }
          } else if (kind === 'door-left') {
            leftDoorForcedOpenRef.current = !leftDoorForcedOpenRef.current;
            doorCbRef.current?.();
          } else if (kind === 'door-right') {
            rightDoorForcedOpenRef.current = !rightDoorForcedOpenRef.current;
            doorCbRef.current?.();
          } else if (kind === 'lounge' && sitSpot) {
            autoPilotRef.current.active = false;
            seatedSeatRef.current = {
              pos: sitSpot.pos.clone(),
              yaw: sitSpot.yaw,
              pitch: sitSpot.pitch,
            };
            seatedCbRef.current?.(true);
            selectCbRef.current('lounge');
          } else if (kind === 'countdown') {
            bellSwingRef.current = 1.0;
            bellCbRef.current?.();
            selectCbRef.current(kind);
          } else {
            selectCbRef.current(kind, domainIndex);
          }
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const c = e.code;
      if (c === 'Space') {
        e.preventDefault();
        if (seatedSeatRef.current) {
          standUp();
        } else if (grounded) {
          velY = 9.4;
          grounded = false;
        }
        return;
      }

      if (
        c === 'KeyW' ||
        c === 'KeyA' ||
        c === 'KeyS' ||
        c === 'KeyD' ||
        c === 'ArrowUp' ||
        c === 'ArrowDown' ||
        c === 'ArrowLeft' ||
        c === 'ArrowRight' ||
        c === 'ShiftLeft' ||
        c === 'ShiftRight'
      ) {
        keysDown.add(c);
        autoPilotRef.current.active = false;
        standUp();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysDown.delete(e.code);
    };

    const onWindowBlur = () => {
      keysDown.clear();
      activeDragPointerId = null;
      touchWalkRef.current = { ...touchWalkRef.current, forward: 0, strafe: 0, sprint: false };
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.15 : 1.55));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // =====================================================
    // 10. ANIMATION LOOP (Real Velocity, Jump Gravity, Collisions, Doors & Bell)
    // =====================================================
    const clock = new THREE.Clock();
    let animId = 0;
    let frameCounter = 0;
    let mainDoorSlide = 0;
    let leftDoorSlide = 0;
    let rightDoorSlide = 0;
    const forwardVec = new THREE.Vector3();
    const rightVec = new THREE.Vector3();
    const thirdCamPos = new THREE.Vector3();
    const thirdCamLook = new THREE.Vector3();
    const thirdCamSmoothPos = new THREE.Vector3();
    const thirdCamSmoothLook = new THREE.Vector3();
    let thirdCamInitialized = false;
    let avatarCourtyardOffset = enteredRef.current ? 0 : 1;
    let currentFov = 58;

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      if (document.hidden) return;
      frameCounter += 1;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const damp = 1 - Math.exp(-6.2 * dt);
      const lookDamp = 1 - Math.exp(-26 * dt);

      const doorDamp = 1 - Math.exp(-9.5 * dt);
      const nearMainGate = playerPos.z < 27.5 && playerPos.z > 15 && Math.abs(playerPos.x) < 7.5;
      if (Math.abs(playerPos.z - 22) > 9.5 && manualGateOverrideRef.current !== 'auto') {
        manualGateOverrideRef.current = 'auto';
      }

      if (exitingThroughGateRef.current && playerPos.z >= 26.5) {
        exitingThroughGateRef.current = false;
        mainDoorForcedOpenRef.current = false;
      }

      const mainOpen =
        manualGateOverrideRef.current === 'open'
          ? true
          : manualGateOverrideRef.current === 'closed'
            ? false
            : exitingThroughGateRef.current ||
              mainDoorForcedOpenRef.current ||
              (enteredRef.current && nearMainGate);

      mainDoorSlide = THREE.MathUtils.lerp(mainDoorSlide, mainOpen ? 1 : 0, doorDamp);
      // Slide both framed doors +/- 6.0m so they retract completely flush behind plaster side walls
      leftDoorPivot.position.x = -2.6 - mainDoorSlide * 6.0;
      rightDoorPivot.position.x = 2.6 + mainDoorSlide * 6.0;

      const nearLeftWing = Math.abs(playerPos.x + 13.1) < 5.5 && Math.abs(playerPos.z - 2) < 6;
      const leftOpen = leftDoorForcedOpenRef.current || nearLeftWing;
      leftDoorSlide = THREE.MathUtils.lerp(leftDoorSlide, leftOpen ? 1 : 0, doorDamp);
      lwFront.position.z = 4.3 + leftDoorSlide * 4.2;
      lwBack.position.z = -0.3 - leftDoorSlide * 4.2;

      const nearRightWing = Math.abs(playerPos.x - 13.1) < 5.5 && Math.abs(playerPos.z - 2) < 6;
      const rightOpen = rightDoorForcedOpenRef.current || nearRightWing;
      rightDoorSlide = THREE.MathUtils.lerp(rightDoorSlide, rightOpen ? 1 : 0, doorDamp);
      rwFront.position.z = 4.3 + rightDoorSlide * 4.2;
      rwBack.position.z = -0.3 - rightDoorSlide * 4.2;

      let headBobY = 0;

      if (seatedSeatRef.current) {
        playerPos.lerp(seatedSeatRef.current.pos, damp * 1.3);
        let yawDiff = seatedSeatRef.current.yaw - yaw;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        if (activeDragPointerId === null) {
          yaw += yawDiff * damp;
          pitch = THREE.MathUtils.lerp(pitch, seatedSeatRef.current.pitch, damp);
          targetYaw = yaw;
          targetPitch = pitch;
        } else {
          yaw = THREE.MathUtils.lerp(yaw, targetYaw, lookDamp);
          pitch = THREE.MathUtils.lerp(pitch, targetPitch, lookDamp);
        }
        velX = 0;
        velZ = 0;
        currentHorizSpeed = 0;
        currentFloorY = Math.max(0, playerPos.y - 1.55);
        smoothedFloorY = THREE.MathUtils.lerp(smoothedFloorY, currentFloorY, 1 - Math.exp(-16 * dt));
        avatarYaw = yaw;
      } else if (autoPilotRef.current.active) {
        const waitingOnGate =
          autoPilotRef.current.waitForGate && playerPos.z > 22 && mainDoorSlide < 0.68;
        const prevX = playerPos.x;
        const prevZ = playerPos.z;
        if (!waitingOnGate) {
          playerPos.lerp(autoPilotRef.current.targetPos, damp * 1.25);
        }
        let yawDiff = autoPilotRef.current.targetYaw - yaw;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        yaw += yawDiff * damp;
        pitch = THREE.MathUtils.lerp(pitch, autoPilotRef.current.targetPitch, damp);
        targetYaw = yaw;
        targetPitch = pitch;
        velX = 0;
        velZ = 0;
        const moveDx = playerPos.x - prevX;
        const moveDz = playerPos.z - prevZ;
        const moveStepLen = Math.hypot(moveDx, moveDz);
        currentHorizSpeed = moveStepLen / Math.max(dt, 0.008);
        currentFloorY = Math.max(0, playerPos.y - 2.3);
        smoothedFloorY = THREE.MathUtils.lerp(smoothedFloorY, currentFloorY, 1 - Math.exp(-16 * dt));

        if (moveStepLen > 0.02) {
          const autoMoveYaw = Math.atan2(-moveDx, -moveDz);
          let diff = autoMoveYaw - avatarYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          avatarYaw += diff * (1 - Math.exp(-12 * dt));
        } else {
          let diff = yaw - avatarYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          avatarYaw += diff * (1 - Math.exp(-10 * dt));
        }

        if (enteredRef.current && playerPos.z < 19.5) {
          hasEnteredInteriorRef.current = true;
        }

        if (
          !waitingOnGate &&
          playerPos.distanceTo(autoPilotRef.current.targetPos) < 0.14 &&
          Math.abs(yawDiff) < 0.02
        ) {
          autoPilotRef.current.active = false;
          autoPilotRef.current.waitForGate = false;
        }
      } else {
        yaw = THREE.MathUtils.lerp(yaw, targetYaw, lookDamp);
        pitch = THREE.MathUtils.lerp(pitch, targetPitch, lookDamp);

        // Snappy, agile anime movement physics + Jump + Headbob + Mobile Sprint
        const isSprinting =
          keysDown.has('ShiftLeft') ||
          keysDown.has('ShiftRight') ||
          Boolean(touchWalkRef.current.sprint);
        const sprintMult = isSprinting ? 1.55 : 1.0;
        const maxSpeed = 17.5 * sprintMult;
        const accel = 110;
        const friction = 12.0;

        if (touchWalkRef.current.jumpRequested && grounded) {
          velY = 9.4;
          grounded = false;
          touchWalkRef.current.jumpRequested = false;
        }

        forwardVec.set(-Math.sin(yaw), 0, -Math.cos(yaw));
        rightVec.set(Math.cos(yaw), 0, -Math.sin(yaw));

        let moveF = touchWalkRef.current.forward;
        let moveS = touchWalkRef.current.strafe;
        if (keysDown.has('KeyW') || keysDown.has('ArrowUp')) moveF += 1;
        if (keysDown.has('KeyS') || keysDown.has('ArrowDown')) moveF -= 1;
        if (keysDown.has('KeyD') || keysDown.has('ArrowRight')) moveS += 1;
        if (keysDown.has('KeyA') || keysDown.has('ArrowLeft')) moveS -= 1;

        const inputLen = Math.hypot(moveF, moveS);
        if (inputLen > 0.01) {
          const nf = moveF / Math.max(1, inputLen);
          const ns = moveS / Math.max(1, inputLen);
          const wishX = forwardVec.x * nf + rightVec.x * ns;
          const wishZ = forwardVec.z * nf + rightVec.z * ns;
          velX += wishX * accel * dt;
          velZ += wishZ * accel * dt;
        }

        const drag = Math.exp(-friction * dt);
        velX *= drag;
        velZ *= drag;

        currentHorizSpeed = Math.hypot(velX, velZ);
        if (currentHorizSpeed > maxSpeed) {
          velX = (velX / currentHorizSpeed) * maxSpeed;
          velZ = (velZ / currentHorizSpeed) * maxSpeed;
          currentHorizSpeed = maxSpeed;
        }

        if (!grounded || jumpOffsetY > 0) {
          velY -= 24 * dt;
          jumpOffsetY += velY * dt;
          if (jumpOffsetY <= 0) {
            jumpOffsetY = 0;
            velY = 0;
            grounded = true;
          }
        }

        const nextX = playerPos.x + velX * dt;
        const nextZ = playerPos.z + velZ * dt;

        // If player physically walks right up to the closed Otemon Gate outside, auto-open & enter cleanly
        if (!enteredRef.current && nextZ < 26.2 && Math.abs(playerPos.x) < 6.0) {
          manualGateOverrideRef.current = 'open';
          mainDoorForcedOpenRef.current = true;
          selectCbRef.current('door-gate');
        }

        const step = resolveCastleWalkStep(
          playerPos.x,
          playerPos.z,
          nextX,
          nextZ,
          mainDoorSlide > 0.45,
          colliders
        );
        playerPos.x = step.x;
        playerPos.z = step.z;
        currentFloorY = step.floorY;
        smoothedFloorY = THREE.MathUtils.lerp(smoothedFloorY, currentFloorY, 1 - Math.exp(-16 * dt));

        if (currentHorizSpeed > 0.5 && grounded) {
          walkBobPhase += dt * (7.2 + currentHorizSpeed * 0.42);
          headBobY = Math.sin(walkBobPhase) * Math.min(0.055, currentHorizSpeed * 0.0038);
        }

        const targetEyeY = smoothedFloorY + 2.3 + jumpOffsetY + headBobY;
        playerPos.y = THREE.MathUtils.lerp(playerPos.y, targetEyeY, Math.min(1, damp * 2.8));

        if (currentHorizSpeed > 0.6) {
          const moveYaw = Math.atan2(-velX, -velZ);
          let diff = moveYaw - avatarYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          avatarYaw += diff * (1 - Math.exp(-15 * dt));
        } else {
          let diff = yaw - avatarYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          avatarYaw += diff * (1 - Math.exp(-9 * dt));
        }

        if (step.room !== lastZone) {
          lastZone = step.room;
          roomZoneCbRef.current?.(step.room);
        }

        // Track entering past threshold so walking back out of Otemon Gate smoothly restores the front page
        if (enteredRef.current && step.z < 19.5) {
          hasEnteredInteriorRef.current = true;
        } else if (
          enteredRef.current &&
          hasEnteredInteriorRef.current &&
          step.z > 26.5
        ) {
          hasEnteredInteriorRef.current = false;
          mainDoorForcedOpenRef.current = false;
          manualGateOverrideRef.current = 'auto';
          velX = 0;
          velZ = 0;
          exitGateCbRef.current?.();
        }
      }

      if (mobileFollowLight) {
        mobileFollowLight.position.set(playerPos.x, smoothedFloorY + 4.5, playerPos.z - 5);
      }

      // Dynamic sprint FOV feel
      const targetFov = currentHorizSpeed > 18 ? 64 : 58;
      currentFov = THREE.MathUtils.lerp(currentFov, targetFov, damp);
      if (Math.abs(camera.fov - currentFov) > 0.08) {
        camera.fov = currentFov;
        camera.updateProjectionMatrix();
      }

      if (cameraModeRef.current === 'third') {
        avatarCourtyardOffset = THREE.MathUtils.lerp(
          avatarCourtyardOffset,
          enteredRef.current ? 0 : 1,
          damp * 1.4
        );
        avatarRig.root.visible = true;
        avatarRig.root.position.set(
          playerPos.x + avatarCourtyardOffset * 3.1,
          smoothedFloorY + jumpOffsetY,
          playerPos.z - avatarCourtyardOffset * 2.4
        );
        avatarRig.root.rotation.y = avatarYaw + avatarCourtyardOffset * 0.24;
        avatarRig.update({
          elapsed,
          dt,
          speed: currentHorizSpeed,
          grounded,
          seated: Boolean(seatedSeatRef.current),
        });

        // Smooth Over-the-Shoulder 3rd-Person Camera clamped neatly inside castle bounds
        // (dead-center symmetrical at Courtyard arrival while avatar waits calmly to the right)
        const shoulderOffset = 0.55 * (1 - avatarCourtyardOffset);
        const camForwardX = -Math.sin(yaw) * Math.cos(pitch * 0.55);
        const camForwardZ = -Math.cos(yaw) * Math.cos(pitch * 0.55);
        const camRightX = Math.cos(yaw);
        const camRightZ = -Math.sin(yaw);

        const rawCamX = playerPos.x - camForwardX * 4.2 + camRightX * shoulderOffset;
        const rawCamZ = playerPos.z - camForwardZ * 4.2 + camRightZ * shoulderOffset;
        const clampedCam = resolveCastleWalkStep(
          playerPos.x,
          playerPos.z,
          rawCamX,
          rawCamZ,
          mainDoorSlide > 0.45,
          []
        );
        const rawCamY = smoothedFloorY + jumpOffsetY + 2.85 - Math.sin(pitch) * 2.1;
        thirdCamPos.set(clampedCam.x, Math.max(smoothedFloorY + 1.25, rawCamY), clampedCam.z);
        thirdCamLook.set(
          playerPos.x + camForwardX * 3.5 + camRightX * (shoulderOffset * 0.64),
          smoothedFloorY + jumpOffsetY + 1.65 + Math.sin(pitch) * 2.6,
          playerPos.z + camForwardZ * 3.5 + camRightZ * (shoulderOffset * 0.64)
        );

        if (!thirdCamInitialized) {
          thirdCamSmoothPos.copy(thirdCamPos);
          thirdCamSmoothLook.copy(thirdCamLook);
          thirdCamInitialized = true;
        } else {
          const camDamp = 1 - Math.exp(-16 * dt);
          thirdCamSmoothPos.lerp(thirdCamPos, camDamp);
          thirdCamSmoothLook.lerp(thirdCamLook, 1 - Math.exp(-20 * dt));
        }

        camera.position.copy(thirdCamSmoothPos);
        camera.lookAt(thirdCamSmoothLook);
      } else {
        thirdCamInitialized = false;
        avatarRig.root.visible = false;
        camera.position.copy(playerPos);
        camera.rotation.order = 'YXZ';
        camera.rotation.y = yaw;
        camera.rotation.x = pitch;
        camera.rotation.z = 0;
      }

      domainMonoliths.forEach((shrine, idx) => {
        const crystal = shrine.children[2];
        const ring = shrine.children[3];
        if (crystal) crystal.rotation.y = elapsed * (0.45 + idx * 0.08);
        if (ring) ring.rotation.z = -elapsed * 0.35;
      });

      if (bellSwingRef.current > 0.005) {
        bellPivot.rotation.z = Math.sin(elapsed * 4.5) * 0.14 * bellSwingRef.current;
        bellSwingRef.current = Math.max(0, bellSwingRef.current - dt * 0.35);
      } else {
        bellPivot.rotation.z = Math.sin(elapsed * 0.8) * 0.015;
      }
      cRing1.rotation.z = elapsed * 0.08;
      cRing2.rotation.x = -0.35 + Math.sin(elapsed * 0.25) * 0.06;

      // Halve background instanced/buffer uploads on mobile GPUs without visible stutter
      if (!isMobile || frameCounter % 2 === 0) {
        for (let i = 0; i < lanternCount; i++) {
          const base = lanternBasePositions[i];
          const bob = Math.sin(elapsed * 1.15 + lanternPhases[i]) * 0.14;
          dummy.position.set(base.x, base.y + bob, base.z);
          dummy.rotation.set(0, lanternPhases[i] + elapsed * 0.2, 0);
          dummy.scale.setScalar(lanternScales[i]);
          dummy.updateMatrix();
          lanternInst.setMatrixAt(i, dummy.matrix);
        }
        lanternInst.instanceMatrix.needsUpdate = true;

        const moteDt = isMobile ? dt * 2 : dt;
        const posAttr = moteGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < moteCount; i++) {
          let y = posAttr.getY(i) - moteDt * (i % 3 === 0 ? 0.95 : -0.45);
          if (y < -15) y = 42;
          if (y > 42) y = -15;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (domEl.parentElement === container) {
        container.removeChild(domEl);
      }
    };
  }, [onWebGLUnavailable, touchWalkRef]);

  return (
    <div
      ref={containerRef}
      data-testid="infinite-citadel-3d"
      aria-label="Interactive 3D Japanese Castle — WASD to walk, Space to jump, drag to look, click doors, cushions, and wall posters"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'auto',
        overflow: 'hidden',
      }}
    />
  );
}
