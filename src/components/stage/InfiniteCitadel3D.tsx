import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CITADEL_SHOTS } from '../../controllers/citadelShots';

interface InfiniteCitadel3DProps {
  castleEntered?: boolean;
  walkMode?: boolean;
  slashTrigger?: number;
  onWebGLUnavailable?: () => void;
}

function createWoodPlankTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#241813';
  ctx.fillRect(0, 0, 256, 256);

  // Hinoki / cedar planks
  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? 'rgba(255, 224, 185, 0.04)' : 'rgba(0, 0, 0, 0.16)';
    ctx.fillRect(0, y, 256, 30);
    ctx.fillStyle = '#120c09';
    ctx.fillRect(0, y + 30, 256, 2);
  }
  for (let x = 0; x < 256; x += 128) {
    ctx.fillStyle = '#120c09';
    ctx.fillRect(x, 0, 2, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTatamiTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#4c4f37';
  ctx.fillRect(0, 0, 256, 256);

  // Fine woven rush-grass lines
  ctx.fillStyle = 'rgba(232, 220, 175, 0.08)';
  for (let y = 0; y < 256; y += 4) {
    ctx.fillRect(0, y, 256, 1);
  }

  // Dark indigo-black cloth heri border
  ctx.fillStyle = '#16151c';
  ctx.fillRect(0, 0, 256, 14);
  ctx.fillRect(0, 242, 256, 14);
  ctx.fillRect(124, 0, 8, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShojiTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Soft warm rice-paper luminescence (calm, natural, non-neon)
  const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 180);
  grad.addColorStop(0, '#ffe8c2');
  grad.addColorStop(0.65, '#dfa868');
  grad.addColorStop(1, '#9c6334');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Fine dark cedar kumiko lattice bars
  ctx.fillStyle = '#191310';
  for (let i = 0; i <= 256; i += 32) {
    ctx.fillRect(i - 2, 0, 4, 256);
    ctx.fillRect(0, i - 2, 256, 4);
  }

  ctx.lineWidth = 14;
  ctx.strokeStyle = '#16110e';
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
  grad.addColorStop(0.14, '#ffebc8');
  grad.addColorStop(0.5, '#f2a452');
  grad.addColorStop(0.86, '#c84b3c');
  grad.addColorStop(1, '#141010');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  ctx.fillStyle = 'rgba(20, 14, 12, 0.36)';
  for (let y = 20; y < 110; y += 14) {
    ctx.fillRect(0, y, 128, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScrollTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ddd3bf';
  ctx.fillRect(0, 0, 128, 256);

  // Dark ink silk mount border
  ctx.strokeStyle = '#2a241d';
  ctx.lineWidth = 14;
  ctx.strokeRect(0, 0, 128, 256);

  // Sumi-e brush calligraphy strokes (abstract decorative)
  ctx.strokeStyle = '#1b1815';
  ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(64, 42);
  ctx.lineTo(64, 195);
  ctx.moveTo(40, 76);
  ctx.lineTo(88, 72);
  ctx.moveTo(36, 122);
  ctx.quadraticCurveTo(64, 110, 92, 128);
  ctx.stroke();

  // Vermilion hanko seal square
  ctx.fillStyle = '#c94038';
  ctx.fillRect(74, 198, 18, 18);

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
 * Realistic Walkable 3D Japanese Infinite Castle:
 * - Physical animated Castle Shoji Entrance Gate that parts open upon entering
 * - Continuous cedar-wood corridors, tatami mat floors, plaster walls, timber rafters
 * - Multi-tiered infinite atrium with angled staircases, hanging scrolls, bronze bell,
 *   domain monoliths, glowing paper lanterns, and sakura/ember drift
 * - Supports both Scroll-driven Movie Cinematography AND Free-Walk First-Person Mode (WASD + Drag)
 */
export default function InfiniteCitadel3D({
  castleEntered = false,
  walkMode = false,
  slashTrigger = 0,
  onWebGLUnavailable,
}: InfiniteCitadel3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const castleEnteredRef = useRef<boolean>(castleEntered);
  const walkModeRef = useRef<boolean>(walkMode);
  const slashPulseRef = useRef<number>(0);
  const lastSlashPropRef = useRef<number>(slashTrigger);

  useEffect(() => {
    castleEnteredRef.current = castleEntered;
  }, [castleEntered]);

  useEffect(() => {
    walkModeRef.current = walkMode;
  }, [walkMode]);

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
    const rand = seededRand(20261220);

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
    renderer.toneMappingExposure = 1.08;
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
      240
    );
    camera.position.set(...initialShot.position);

    // Warm Japanese Candlelight & Moonlight Atmospheric Rig
    const hemiLight = new THREE.HemisphereLight('#9088a8', '#1d1410', 0.88);
    scene.add(hemiLight);

    const warmLanternKey = new THREE.DirectionalLight('#ffcf91', 1.45);
    warmLanternKey.position.set(16, 28, 26);
    scene.add(warmLanternKey);

    const coolMoonFill = new THREE.DirectionalLight('#8ea3cc', 0.65);
    coolMoonFill.position.set(-24, 18, -32);
    scene.add(coolMoonFill);

    // Warm interior pools along the castle spine
    const gateLight = new THREE.PointLight('#ffb768', 55, 42, 1.5);
    gateLight.position.set(0, 5.5, 22);
    scene.add(gateLight);

    const corridorLight = new THREE.PointLight('#ffbe70', 65, 48, 1.5);
    corridorLight.position.set(0, 5.5, 4);
    scene.add(corridorLight);

    const vaultLight = new THREE.PointLight('#ffc878', 85, 55, 1.4);
    vaultLight.position.set(0, 7.5, -22);
    scene.add(vaultLight);

    const councilLight = new THREE.PointLight('#ff9a68', 75, 52, 1.4);
    councilLight.position.set(0, 6.5, -45);
    scene.add(councilLight);

    const dawnLight = new THREE.PointLight('#ffdca3', 110, 80, 1.3);
    dawnLight.position.set(0, 10, -76);
    scene.add(dawnLight);

    // Textures & Materials
    const woodTex = createWoodPlankTexture();
    const tatamiTex = createTatamiTexture();
    const shojiTex = createShojiTexture();
    const lanternTex = createLanternTexture();
    const scrollTex = createScrollTexture();

    const cedarMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      color: '#5a3d2c',
      roughness: 0.56,
      metalness: 0.08,
    });

    const darkTimberMat = new THREE.MeshStandardMaterial({
      color: '#1b1411',
      roughness: 0.72,
      metalness: 0.12,
    });

    const tatamiMat = new THREE.MeshStandardMaterial({
      map: tatamiTex,
      roughness: 0.88,
      metalness: 0.02,
    });

    const plasterMat = new THREE.MeshStandardMaterial({
      color: '#c9bfae',
      roughness: 0.92,
      metalness: 0.0,
    });

    const vermilionMat = new THREE.MeshStandardMaterial({
      color: '#8f2c26',
      roughness: 0.45,
      metalness: 0.12,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: '#d4a65a',
      emissive: '#6e4914',
      emissiveIntensity: 0.25,
      roughness: 0.34,
      metalness: 0.78,
    });

    const shojiMat = new THREE.MeshStandardMaterial({
      map: shojiTex,
      emissiveMap: shojiTex,
      emissive: new THREE.Color('#ffbd72'),
      emissiveIntensity: 0.65,
      roughness: 0.75,
    });

    const lanternMat = new THREE.MeshStandardMaterial({
      map: lanternTex,
      emissiveMap: lanternTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.15,
      roughness: 0.55,
    });

    const scrollMat = new THREE.MeshStandardMaterial({
      map: scrollTex,
      roughness: 0.82,
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#2d2b30',
      roughness: 0.86,
      metalness: 0.06,
    });

    const disposables: { dispose: () => void }[] = [
      woodTex,
      tatamiTex,
      shojiTex,
      lanternTex,
      scrollTex,
      cedarMat,
      darkTimberMat,
      tatamiMat,
      plasterMat,
      vermilionMat,
      goldMat,
      shojiMat,
      lanternMat,
      scrollMat,
      stoneMat,
    ];

    // =====================================================
    // A. REALISTIC ENTRANCE GATE (Otemon & Sliding Shoji Doors at z = 20)
    // =====================================================
    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 0, 20);

    // Approach courtyard bridge & stone base
    const courtyardDeckGeo = new THREE.BoxGeometry(16, 0.8, 20);
    const gatePillarGeo = new THREE.BoxGeometry(1.1, 10, 1.1);
    const lintelGeo = new THREE.BoxGeometry(15.5, 1.1, 1.6);
    const eaveGeo = new THREE.BoxGeometry(18.5, 0.55, 4.4);
    const doorGeo = new THREE.BoxGeometry(4.4, 7.6, 0.28);
    const stoneWallGeo = new THREE.BoxGeometry(5.5, 8.2, 1.5);
    const stoneLanternGeo = new THREE.BoxGeometry(0.9, 2.4, 0.9);
    disposables.push(
      courtyardDeckGeo,
      gatePillarGeo,
      lintelGeo,
      eaveGeo,
      doorGeo,
      stoneWallGeo,
      stoneLanternGeo
    );

    const courtyardDeck = new THREE.Mesh(courtyardDeckGeo, stoneMat);
    courtyardDeck.position.set(0, -0.4, 10);
    gateGroup.add(courtyardDeck);

    const leftWall = new THREE.Mesh(stoneWallGeo, plasterMat);
    leftWall.position.set(-7.1, 4.1, 0);
    const rightWall = new THREE.Mesh(stoneWallGeo, plasterMat);
    rightWall.position.set(7.1, 4.1, 0);
    gateGroup.add(leftWall, rightWall);

    [-4.5, 4.5].forEach((px) => {
      const p = new THREE.Mesh(gatePillarGeo, darkTimberMat);
      p.position.set(px, 5, 0);
      gateGroup.add(p);
    });

    const gateLintel = new THREE.Mesh(lintelGeo, darkTimberMat);
    gateLintel.position.set(0, 8.2, 0);
    const gateEave = new THREE.Mesh(eaveGeo, darkTimberMat);
    gateEave.position.set(0, 9.4, 0.4);
    gateEave.rotation.x = 0.08;
    gateGroup.add(gateLintel, gateEave);

    // Physical Sliding Shoji Doors (slide open when user enters or scrolls inside!)
    const leftDoor = new THREE.Mesh(doorGeo, shojiMat);
    leftDoor.position.set(-2.22, 3.8, 0.05);
    const rightDoor = new THREE.Mesh(doorGeo, shojiMat);
    rightDoor.position.set(2.22, 3.8, -0.05);
    gateGroup.add(leftDoor, rightDoor);

    // Twin Courtyard Stone Lanterns (Toro)
    [-5.2, 5.2].forEach((lx) => {
      const post = new THREE.Mesh(stoneLanternGeo, stoneMat);
      post.position.set(lx, 1.2, 4.5);
      const glowBox = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.85, 0.65), lanternMat);
      glowBox.position.set(lx, 2.75, 4.5);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.65, 4), stoneMat);
      cap.position.set(lx, 3.45, 4.5);
      cap.rotation.y = Math.PI / 4;
      disposables.push(glowBox.geometry, cap.geometry);
      gateGroup.add(post, glowBox, cap);
    });

    scene.add(gateGroup);

    // =====================================================
    // B. MAIN WALKABLE CASTLE SPINE (Corridors, Tatami Decks, Verandas, Rafters)
    // =====================================================
    const mainFloorGeo = new THREE.BoxGeometry(15, 0.5, 80);
    const tatamiRunGeo = new THREE.BoxGeometry(10.5, 0.14, 72);
    const railBarGeo = new THREE.BoxGeometry(0.22, 0.95, 76);
    const roofCeilingGeo = new THREE.BoxGeometry(17, 0.45, 76);
    disposables.push(mainFloorGeo, tatamiRunGeo, railBarGeo, roofCeilingGeo);

    const mainFloor = new THREE.Mesh(mainFloorGeo, cedarMat);
    mainFloor.position.set(0, -0.25, -20);
    scene.add(mainFloor);

    const tatamiRunner = new THREE.Mesh(tatamiRunGeo, tatamiMat);
    tatamiRunner.position.set(0, 0.07, -18);
    scene.add(tatamiRunner);

    [-7.3, 7.3].forEach((rx) => {
      const rail = new THREE.Mesh(railBarGeo, darkTimberMat);
      rail.position.set(rx, 0.55, -18);
      scene.add(rail);
    });

    // Corridor Timber Pillars & Overhead Rafters every 9 meters
    const corridorPillarGeo = new THREE.BoxGeometry(0.65, 11.5, 0.65);
    const beamCrossGeo = new THREE.BoxGeometry(15.6, 0.65, 0.75);
    const sideShojiBayGeo = new THREE.BoxGeometry(0.24, 6.2, 5.2);
    disposables.push(corridorPillarGeo, beamCrossGeo, sideShojiBayGeo);

    for (let z = 14; z >= -52; z -= 9) {
      [-7.1, 7.1].forEach((px) => {
        const col = new THREE.Mesh(corridorPillarGeo, darkTimberMat);
        col.position.set(px, 5.75, z);
        scene.add(col);
      });
      const beam = new THREE.Mesh(beamCrossGeo, darkTimberMat);
      beam.position.set(0, 10.6, z);
      scene.add(beam);

      // Alternating glowing Shoji bays on corridor outer walls (leaving atrium vistas open!)
      if (Math.abs(z) % 18 === 4 || z > 0) {
        const bayLeft = new THREE.Mesh(sideShojiBayGeo, shojiMat);
        bayLeft.position.set(-7.2, 3.4, z - 4.5);
        scene.add(bayLeft);
      }
      if (z < 10 && z > -24) {
        const bayRight = new THREE.Mesh(sideShojiBayGeo, shojiMat);
        bayRight.position.set(7.2, 3.4, z - 4.5);
        scene.add(bayRight);
      }
    }

    // =====================================================
    // C. ROOM-SPECIFIC PHYSICAL LANDMARKS INSIDE THE CASTLE
    // =====================================================
    // Act III: 4 Domain Shrine Monoliths (around z = -13)
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(0, 5.5, -13);
    const monoGeo = new THREE.OctahedronGeometry(1.45, 0);
    const monoRingGeo = new THREE.TorusGeometry(2.1, 0.06, 8, 36);
    disposables.push(monoGeo, monoRingGeo);

    const monolithMeshes: THREE.Group[] = [];
    for (let i = 0; i < 4; i++) {
      const sub = new THREE.Group();
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      sub.position.set(Math.cos(angle) * 5.2, (i % 2 === 0 ? 1 : -0.6) * 1.1, Math.sin(angle) * 5.2);
      const stone = new THREE.Mesh(monoGeo, darkTimberMat);
      stone.scale.set(0.75, 1.85, 0.75);
      const ring = new THREE.Mesh(monoRingGeo, goldMat);
      ring.rotation.x = Math.PI / 2.2;
      sub.add(stone, ring);
      monolithMeshes.push(sub);
      monolithGroup.add(sub);
    }
    scene.add(monolithGroup);

    // Act IV: Gilded Treasury Altar (z = -23)
    const altarBaseGeo = new THREE.BoxGeometry(6.4, 1.2, 3.6);
    const altarTrimGeo = new THREE.BoxGeometry(6.6, 0.2, 3.8);
    disposables.push(altarBaseGeo, altarTrimGeo);
    const altarBase = new THREE.Mesh(altarBaseGeo, vermilionMat);
    altarBase.position.set(2.5, 0.6, -23);
    const altarGold = new THREE.Mesh(altarTrimGeo, goldMat);
    altarGold.position.set(2.5, 1.25, -23);
    scene.add(altarBase, altarGold);

    // Act V: Hanging Calligraphy Scrolls (Kakejiku) at z = -31
    const scrollPlaneGeo = new THREE.PlaneGeometry(2.1, 4.8);
    disposables.push(scrollPlaneGeo);
    [
      [-4.2, 5.2, -30],
      [4.5, 6.0, -32],
      [0.4, 7.6, -34],
    ].forEach(([sx, sy, sz]) => {
      const scr = new THREE.Mesh(scrollPlaneGeo, scrollMat);
      scr.position.set(sx, sy, sz);
      scene.add(scr);
    });

    // Act VI: Colossal Suspended Bronze Temple Bell & Chronometer Rings (z = -42)
    const chronoGroup = new THREE.Group();
    chronoGroup.position.set(0, 7.2, -42);
    const bellGeo = new THREE.CylinderGeometry(1.4, 2.0, 3.2, 24);
    const ring1Geo = new THREE.TorusGeometry(4.6, 0.16, 10, 64);
    const ring2Geo = new THREE.TorusGeometry(6.2, 0.12, 10, 72);
    disposables.push(bellGeo, ring1Geo, ring2Geo);

    const bellMesh = new THREE.Mesh(bellGeo, stoneMat);
    const chronoR1 = new THREE.Mesh(ring1Geo, goldMat);
    const chronoR2 = new THREE.Mesh(ring2Geo, goldMat);
    chronoR1.rotation.set(0.25, 0.35, 0);
    chronoR2.rotation.set(-0.4, 0.1, 0.3);
    chronoGroup.add(bellMesh, chronoR1, chronoR2);
    scene.add(chronoGroup);

    // Act VII: Vermilion Council Pillars (z = -48)
    const councilPillarGeo = new THREE.CylinderGeometry(0.45, 0.48, 11.5, 16);
    disposables.push(councilPillarGeo);
    [-5.8, 5.8].forEach((cx) => {
      [-45, -51].forEach((cz) => {
        const vp = new THREE.Mesh(councilPillarGeo, vermilionMat);
        vp.position.set(cx, 5.75, cz);
        scene.add(vp);
      });
    });

    // Act IX: Dawn Keep Sky-Bridge & Celestial Castle Gate (z = -58 to -84)
    const dawnBridgeGeo = new THREE.BoxGeometry(6.2, 0.55, 34);
    const portalTorusGeo = new THREE.TorusGeometry(9.2, 0.95, 16, 72);
    const portalGlowGeo = new THREE.CircleGeometry(8.2, 48);
    const portalGlowMat = new THREE.MeshBasicMaterial({
      color: '#ffcf88',
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
    });
    disposables.push(dawnBridgeGeo, portalTorusGeo, portalGlowGeo, portalGlowMat);

    const dawnBridge = new THREE.Mesh(dawnBridgeGeo, cedarMat);
    dawnBridge.position.set(0, 0.25, -68);
    scene.add(dawnBridge);

    const dawnGate = new THREE.Group();
    dawnGate.position.set(0, 8.2, -84);
    dawnGate.add(
      new THREE.Mesh(portalTorusGeo, goldMat),
      new THREE.Mesh(portalGlowGeo, portalGlowMat)
    );
    scene.add(dawnGate);

    // =====================================================
    // D. INFINITE SURROUNDING CASTLE LABYRINTH (Multi-Tiered Tatami Galleries, Stairs, Inverted Wings)
    // =====================================================
    const wingCount = isMobile ? 28 : 48;
    const wingShojiGeo = new THREE.BoxGeometry(7.6, 4.8, 5.4);
    const wingRoofGeo = new THREE.BoxGeometry(9.8, 0.65, 7.2);
    const wingDeckGeo = new THREE.BoxGeometry(9.2, 0.45, 6.8);
    disposables.push(wingShojiGeo, wingRoofGeo, wingDeckGeo);

    const wingShojiInst = new THREE.InstancedMesh(wingShojiGeo, shojiMat, wingCount);
    const wingRoofInst = new THREE.InstancedMesh(wingRoofGeo, darkTimberMat, wingCount);
    const wingDeckInst = new THREE.InstancedMesh(wingDeckGeo, cedarMat, wingCount);

    const dummy = new THREE.Object3D();
    const lanternAnchors: THREE.Vector3[] = [];

    for (let i = 0; i < wingCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const px = side * (16 + rand() * 30);
      const py = (rand() - 0.35) * 68;
      const pz = 18 - rand() * 96;
      const scale = 0.78 + rand() * 0.85;

      // Grounded outer balconies + upper/lower gravity-defying sideways & inverted castle wings
      const gravPick = rand();
      let rz = 0;
      if (py > 14 && gravPick > 0.6) {
        rz = Math.PI; // Inverted rafters overhead
      } else if (Math.abs(px) > 22 && gravPick > 0.55) {
        rz = side * (Math.PI / 2); // Sideways tower gallery
      }
      const ry = (rand() - 0.5) * 0.7;

      dummy.position.set(px, py, pz);
      dummy.rotation.set(0, ry, rz);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      wingShojiInst.setMatrixAt(i, dummy.matrix);

      const upOffset = new THREE.Vector3(0, 2.7 * scale, 0).applyEuler(dummy.rotation);
      dummy.position.set(px + upOffset.x, py + upOffset.y, pz + upOffset.z);
      dummy.updateMatrix();
      wingRoofInst.setMatrixAt(i, dummy.matrix);

      const downOffset = new THREE.Vector3(0, -2.5 * scale, 0).applyEuler(dummy.rotation);
      dummy.position.set(px + downOffset.x, py + downOffset.y, pz + downOffset.z);
      dummy.updateMatrix();
      wingDeckInst.setMatrixAt(i, dummy.matrix);

      lanternAnchors.push(new THREE.Vector3(px + downOffset.x, py + downOffset.y - 1.1, pz + downOffset.z));
    }

    wingShojiInst.instanceMatrix.needsUpdate = true;
    wingRoofInst.instanceMatrix.needsUpdate = true;
    wingDeckInst.instanceMatrix.needsUpdate = true;
    scene.add(wingShojiInst, wingRoofInst, wingDeckInst);

    // Angled Ascending & Descending Wooden Stairways across the Abyss
    const stairCount = isMobile ? 16 : 28;
    const stairGeo = new THREE.BoxGeometry(2.4, 0.35, 16);
    disposables.push(stairGeo);
    const stairInst = new THREE.InstancedMesh(stairGeo, cedarMat, stairCount);

    for (let i = 0; i < stairCount; i++) {
      const sx = (i % 2 === 0 ? 1 : -1) * (10 + rand() * 18);
      const sy = (rand() - 0.4) * 44;
      const sz = 10 - rand() * 82;
      dummy.position.set(sx, sy, sz);
      dummy.rotation.set((rand() - 0.5) * 0.72, (rand() - 0.5) * 1.4, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      stairInst.setMatrixAt(i, dummy.matrix);
      lanternAnchors.push(new THREE.Vector3(sx, sy + 1.2, sz));
    }
    stairInst.instanceMatrix.needsUpdate = true;
    scene.add(stairInst);

    // Hanging Paper Chochin Lanterns along corridor eaves & abyssal balconies
    const lanternCount = isMobile ? 54 : 112;
    const lanternGeo = new THREE.CylinderGeometry(0.4, 0.34, 0.95, 10);
    disposables.push(lanternGeo);
    const lanternInst = new THREE.InstancedMesh(lanternGeo, lanternMat, lanternCount);

    const lanternBasePositions: THREE.Vector3[] = [];
    const lanternPhases: number[] = [];
    const lanternScales: number[] = [];
    const lanternColors = [
      new THREE.Color('#ffbe6a'),
      new THREE.Color('#ff8e5a'),
      new THREE.Color('#ffdca4'),
      new THREE.Color('#df5446'),
    ];

    // Seed corridor lanterns neatly first
    for (let z = 14; z >= -52; z -= 9) {
      lanternAnchors.unshift(new THREE.Vector3(-6.2, 6.8, z), new THREE.Vector3(6.2, 6.8, z));
    }

    for (let i = 0; i < lanternCount; i++) {
      const anchor =
        i < lanternAnchors.length
          ? lanternAnchors[i].clone()
          : new THREE.Vector3(
              (rand() - 0.5) * 44,
              (rand() - 0.3) * 58,
              18 - rand() * 88
            );
      const scale = 0.75 + rand() * 0.55;
      lanternBasePositions.push(anchor);
      lanternPhases.push(rand() * Math.PI * 2);
      lanternScales.push(scale);

      dummy.position.copy(anchor);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      lanternInst.setMatrixAt(i, dummy.matrix);
      lanternInst.setColorAt(i, lanternColors[i % lanternColors.length]);
    }
    lanternInst.instanceMatrix.needsUpdate = true;
    if (lanternInst.instanceColor) lanternInst.instanceColor.needsUpdate = true;
    scene.add(lanternInst);

    // =====================================================
    // E. WARM LANTERN DUST & DRIFTING SAKURA MOTES
    // =====================================================
    const moteCount = isMobile ? 220 : 620;
    const motePositions = new Float32Array(moteCount * 3);
    const moteColors = new Float32Array(moteCount * 3);
    const goldDust = new THREE.Color('#f2c078');
    const sakuraPink = new THREE.Color('#f3c1c8');

    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (rand() - 0.5) * 68;
      motePositions[i * 3 + 1] = -25 + rand() * 68;
      motePositions[i * 3 + 2] = 28 - rand() * 112;
      const c = i % 3 === 0 ? sakuraPink : goldDust;
      moteColors[i * 3] = c.r;
      moteColors[i * 3 + 1] = c.g;
      moteColors[i * 3 + 2] = c.b;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    moteGeo.setAttribute('color', new THREE.BufferAttribute(moteColors, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.24,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(moteGeo, moteMat);
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // =====================================================
    // F. INTERACTIVE 3D PRISM-EDGE SLASH EFFECT
    // =====================================================
    const slashGroup = new THREE.Group();
    const slashArcGeo = new THREE.TorusGeometry(4.8, 0.12, 8, 42, Math.PI * 0.85);
    const slashArcMat = new THREE.MeshBasicMaterial({
      color: '#ffd992',
      transparent: true,
      opacity: 0,
    });
    const shockRingGeo = new THREE.RingGeometry(2.2, 2.6, 42);
    const shockRingMat = new THREE.MeshBasicMaterial({
      color: '#f2a452',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    disposables.push(slashArcGeo, slashArcMat, shockRingGeo, shockRingMat);

    const slashArcMesh = new THREE.Mesh(slashArcGeo, slashArcMat);
    const shockRingMesh = new THREE.Mesh(shockRingGeo, shockRingMat);
    slashGroup.add(slashArcMesh, shockRingMesh);
    slashGroup.visible = false;
    scene.add(slashGroup);

    // =====================================================
    // G. INPUT LISTENERS (Walk Mode WASD + Drag Look + Subtle Mouse Look)
    // =====================================================
    let pointerX = 0;
    let pointerY = 0;
    const keysDown = new Set<string>();
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let walkYaw = 0;
    let walkPitch = 0;
    const walkPos = new THREE.Vector3(0, 3.2, 16);
    let wasWalkMode = false;

    const onPointerDown = (e: PointerEvent) => {
      if (!walkModeRef.current) return;
      isDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (walkModeRef.current && isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
        walkYaw -= dx * 0.0045;
        walkPitch = Math.max(-0.85, Math.min(0.85, walkPitch - dy * 0.004));
        return;
      }
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!walkModeRef.current) return;
      const code = e.code;
      if (
        code === 'KeyW' ||
        code === 'KeyA' ||
        code === 'KeyS' ||
        code === 'KeyD' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight'
      ) {
        keysDown.add(code);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysDown.delete(e.code);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // =====================================================
    // H. CINEMA LOOP + PHYSICAL DOOR SLIDE
    // =====================================================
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
    const desiredPosVec = new THREE.Vector3();
    const walkForward = new THREE.Vector3();
    const walkRight = new THREE.Vector3();

    let doorSlide = 0; // 0 = closed gate, 1 = parted wide open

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

      return { pos: scratchPos, look: scratchLook, roll, fov, fogCol: targetFogCol, density, idxA };
    };

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const damp = 1 - Math.exp(-3.6 * dt);

      const desired = computeScrollTarget();

      // Open physical shoji castle gate doors smoothly when entered OR scrolled past Act I
      const shouldOpenDoors = castleEnteredRef.current || walkModeRef.current || desired.idxA >= 1 || window.scrollY > 140;
      const targetDoor = shouldOpenDoors ? 1 : 0.12; // subtle peek slit before entering
      doorSlide = THREE.MathUtils.lerp(doorSlide, targetDoor, damp);
      leftDoor.position.x = -2.22 - doorSlide * 3.8;
      rightDoor.position.x = 2.22 + doorSlide * 3.8;

      if (walkModeRef.current) {
        if (!wasWalkMode) {
          wasWalkMode = true;
          walkPos.copy(currentPos);
          // Clamp inside playable corridor / sky-bridge corridor bounds on start
          walkPos.y = Math.max(2.6, Math.min(18, walkPos.y));
          walkYaw = 0;
          walkPitch = 0;
        }

        const speed = 11 * dt;
        walkForward.set(-Math.sin(walkYaw), 0, -Math.cos(walkYaw));
        walkRight.set(Math.cos(walkYaw), 0, -Math.sin(walkYaw));

        if (keysDown.has('KeyW') || keysDown.has('ArrowUp')) {
          walkPos.addScaledVector(walkForward, speed);
        }
        if (keysDown.has('KeyS') || keysDown.has('ArrowDown')) {
          walkPos.addScaledVector(walkForward, -speed);
        }
        if (keysDown.has('KeyD') || keysDown.has('ArrowRight')) {
          walkPos.addScaledVector(walkRight, speed);
        }
        if (keysDown.has('KeyA') || keysDown.has('ArrowLeft')) {
          walkPos.addScaledVector(walkRight, -speed);
        }

        // Keep visitor comfortably inside walkable castle spine & courtyard
        walkPos.x = Math.max(-6.4, Math.min(6.4, walkPos.x));
        walkPos.z = Math.max(-72, Math.min(34, walkPos.z));

        currentPos.lerp(walkPos, damp * 1.8);
        camera.position.copy(currentPos);
        camera.rotation.order = 'YXZ';
        camera.rotation.y = THREE.MathUtils.lerp(camera.rotation.y, walkYaw, damp * 2);
        camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, walkPitch, damp * 2);
        camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, 0, damp * 2);
        camera.fov = THREE.MathUtils.lerp(camera.fov, 54, damp);
        camera.updateProjectionMatrix();
      } else {
        wasWalkMode = false;

        // If user entered the castle while still on Act I, gently glide inside the threshold!
        let posX = desired.pos.x;
        let posY = desired.pos.y;
        let posZ = desired.pos.z;
        if (castleEnteredRef.current && desired.idxA === 0 && window.scrollY < 140) {
          posZ = 15.5;
          posY = 3.6;
        }

        const driftX = Math.sin(elapsed * 0.36) * 0.4 + pointerX * 1.1;
        const driftY = Math.cos(elapsed * 0.3) * 0.28 - pointerY * 0.65;

        desiredPosVec.set(posX + driftX, posY + driftY, posZ);
        currentPos.lerp(desiredPosVec, damp);
        currentLook.lerp(desired.look, damp);
        currentRoll = THREE.MathUtils.lerp(currentRoll, desired.roll, damp);

        let fovPunch = 0;
        if (slashPulseRef.current > 0.01) {
          const p = slashPulseRef.current;
          slashGroup.visible = true;
          const forward = new THREE.Vector3(0, 0, -12).applyQuaternion(camera.quaternion);
          slashGroup.position.copy(camera.position).add(forward);
          slashGroup.quaternion.copy(camera.quaternion);
          slashArcMesh.rotation.z = -0.7 + (1 - p) * 1.4;
          slashArcMesh.scale.setScalar(0.85 + (1 - p) * 0.85);
          slashArcMat.opacity = Math.min(1, p * 1.15);

          const shockScale = 0.6 + (1 - p) * 3.4;
          shockRingMesh.scale.setScalar(shockScale);
          shockRingMat.opacity = p * 0.7;
          fovPunch = Math.sin(p * Math.PI) * 4.5;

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
      }

      currentFogCol.lerp(desired.fogCol, damp);
      currentFogDensity = THREE.MathUtils.lerp(currentFogDensity, desired.density, damp);
      scene.background = currentFogCol;
      fog.color.copy(currentFogCol);
      fog.density = currentFogDensity;

      // Animate Domain Monoliths, Chronometer & Lantern Bobbing
      monolithGroup.rotation.y = elapsed * 0.14;
      for (let i = 0; i < monolithMeshes.length; i++) {
        monolithMeshes[i].position.y += Math.sin(elapsed * 1.2 + i * 1.5) * 0.0035;
        monolithMeshes[i].rotation.y = -elapsed * 0.4;
      }

      chronoR1.rotation.z = elapsed * 0.06;
      chronoR2.rotation.x = -0.4 + Math.sin(elapsed * 0.2) * 0.05;
      dawnGate.rotation.z = elapsed * 0.04;

      for (let i = 0; i < lanternCount; i++) {
        const base = lanternBasePositions[i];
        const bob = Math.sin(elapsed * 1.1 + lanternPhases[i]) * 0.18;
        dummy.position.set(base.x, base.y + bob, base.z);
        dummy.rotation.set(0, lanternPhases[i] + elapsed * 0.2, 0);
        dummy.scale.setScalar(lanternScales[i]);
        dummy.updateMatrix();
        lanternInst.setMatrixAt(i, dummy.matrix);
      }
      lanternInst.instanceMatrix.needsUpdate = true;

      // Gentle falling sakura & drifting golden motes
      const posAttr = moteGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        let y = posAttr.getY(i) - dt * (i % 3 === 0 ? 0.95 : -0.55);
        if (y < -25) y = 42;
        if (y > 42) y = -25;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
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
        pointerEvents: walkMode ? 'auto' : 'none',
        cursor: walkMode ? 'grab' : 'default',
        overflow: 'hidden',
      }}
    />
  );
}
