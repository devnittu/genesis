import * as THREE from 'three';

export interface AnimeAvatarRig {
  root: THREE.Group;
  dispose: () => void;
  update: (params: {
    elapsed: number;
    dt: number;
    speed: number;
    grounded: boolean;
    seated: boolean;
  }) => void;
}

/**
 * Builds an articulated stylized 3D anime explorer avatar matching Sena Mizuki's
 * original design palette (midnight-indigo haori jacket, gold seam trim, cyan cuffs,
 * dark pleated culottes, twin-buckle boots, brass hairpin, and Prism-Edge sheathed on back)
 * for 3rd-Person POV castle exploration.
 */
export function createAnimeAvatarRig(): AnimeAvatarRig {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];

  const jacketMat = new THREE.MeshStandardMaterial({ color: '#1b2447', roughness: 0.65 });
  const tunicMat = new THREE.MeshStandardMaterial({ color: '#121521', roughness: 0.72 });
  const culottesMat = new THREE.MeshStandardMaterial({ color: '#1e2538', roughness: 0.78 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#f3d8c9', roughness: 0.68 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#141a2e', roughness: 0.52 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#d4a65a',
    emissive: '#664512',
    emissiveIntensity: 0.28,
    roughness: 0.32,
    metalness: 0.78,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: '#4fc7bd',
    emissive: '#226f69',
    emissiveIntensity: 0.35,
    roughness: 0.4,
  });
  const bootMat = new THREE.MeshStandardMaterial({ color: '#181920', roughness: 0.6 });

  disposables.push(
    jacketMat,
    tunicMat,
    culottesMat,
    skinMat,
    hairMat,
    goldMat,
    cyanMat,
    bootMat
  );

  const makeBox = (w: number, h: number, d: number, mat: THREE.Material) => {
    const g = new THREE.BoxGeometry(w, h, d);
    disposables.push(g);
    return new THREE.Mesh(g, mat);
  };

  // Pelvis / Hips (anchor for sitting height vs standing height)
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = 0.98;
  root.add(bodyPivot);

  // Culottes & Sash
  const hips = makeBox(0.46, 0.34, 0.3, culottesMat);
  hips.position.y = 0.04;
  bodyPivot.add(hips);

  const belt = makeBox(0.48, 0.07, 0.32, goldMat);
  belt.position.y = 0.21;
  bodyPivot.add(belt);

  const sashRibbon = makeBox(0.08, 0.36, 0.05, cyanMat);
  sashRibbon.position.set(0.24, -0.02, 0.08);
  sashRibbon.rotation.z = -0.14;
  bodyPivot.add(sashRibbon);

  // Torso (Cropped Haori Jacket + Gold Seam Trim)
  const torso = makeBox(0.48, 0.56, 0.28, jacketMat);
  torso.position.y = 0.48;
  bodyPivot.add(torso);

  const collar = makeBox(0.32, 0.14, 0.26, cyanMat);
  collar.position.y = 0.78;
  bodyPivot.add(collar);

  const goldBackSeam = makeBox(0.38, 0.04, 0.03, goldMat);
  goldBackSeam.position.set(0, 0.62, 0.145);
  goldBackSeam.rotation.z = 0.25;
  bodyPivot.add(goldBackSeam);

  // Sheathed Prism-Edge Blade diagonally across back (+Z is backward since -Z is forward)
  const bladeGroup = new THREE.Group();
  bladeGroup.position.set(0.04, 0.52, 0.19);
  bladeGroup.rotation.z = -0.62;
  const scabbard = makeBox(0.07, 1.18, 0.04, tunicMat);
  const guardRingGeo = new THREE.TorusGeometry(0.11, 0.02, 6, 18);
  disposables.push(guardRingGeo);
  const guardRing = new THREE.Mesh(guardRingGeo, goldMat);
  guardRing.position.y = 0.46;
  const hilt = makeBox(0.045, 0.24, 0.045, goldMat);
  hilt.position.y = 0.62;
  bladeGroup.add(scabbard, guardRing, hilt);
  bodyPivot.add(bladeGroup);

  // Head & Layered Bob Hair + Astrolabe Pin
  const headPivot = new THREE.Group();
  headPivot.position.y = 0.88;
  bodyPivot.add(headPivot);

  const neck = makeBox(0.14, 0.14, 0.14, skinMat);
  neck.position.y = 0.02;
  headPivot.add(neck);

  const headGeo = new THREE.SphereGeometry(0.21, 14, 12);
  disposables.push(headGeo);
  const head = new THREE.Mesh(headGeo, skinMat);
  head.position.y = 0.22;
  head.scale.set(0.95, 1.05, 0.95);
  headPivot.add(head);

  // Hair cap & back/side bob locks
  const hairCapGeo = new THREE.SphereGeometry(0.23, 14, 12);
  disposables.push(hairCapGeo);
  const hairCap = new THREE.Mesh(hairCapGeo, hairMat);
  hairCap.position.set(0, 0.25, 0.02);
  hairCap.scale.set(1.02, 1.02, 1.04);
  headPivot.add(hairCap);

  const backHair = makeBox(0.42, 0.34, 0.16, hairMat);
  backHair.position.set(0, 0.12, 0.14);
  headPivot.add(backHair);

  const hairPin = makeBox(0.07, 0.07, 0.03, goldMat);
  hairPin.position.set(-0.21, 0.29, -0.06);
  headPivot.add(hairPin);

  // Articulated Arms
  const makeArm = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.31, 0.72, 0);
    const upper = makeBox(0.14, 0.36, 0.14, jacketMat);
    upper.position.y = -0.16;
    const cuff = makeBox(0.15, 0.05, 0.15, cyanMat);
    cuff.position.y = -0.34;
    const fore = makeBox(0.11, 0.28, 0.11, skinMat);
    fore.position.y = -0.49;
    pivot.add(upper, cuff, fore);
    bodyPivot.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Articulated Legs + Knee Boots
  const makeLeg = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.13, -0.05, 0);
    const thigh = makeBox(0.18, 0.42, 0.18, culottesMat);
    thigh.position.y = -0.2;
    const knee = makeBox(0.14, 0.18, 0.14, skinMat);
    knee.position.y = -0.46;
    const boot = makeBox(0.16, 0.42, 0.22, bootMat);
    boot.position.set(0, -0.72, -0.02);
    pivot.add(thigh, knee, boot);
    bodyPivot.add(pivot);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  let walkPhase = 0;

  return {
    root,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
    update: ({ elapsed, dt, speed, grounded, seated }) => {
      if (seated) {
        // Calm seated seiza pose on Zabuton cushion
        bodyPivot.position.y = THREE.MathUtils.lerp(bodyPivot.position.y, 0.38, 1 - Math.exp(-8 * dt));
        bodyPivot.rotation.x = THREE.MathUtils.lerp(bodyPivot.rotation.x, 0.05, 0.15);
        leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 1.35, 0.18);
        rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, 1.35, 0.18);
        leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -0.45, 0.18);
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -0.45, 0.18);
        sashRibbon.rotation.z = -0.14;
        return;
      }

      const moving = speed > 0.5;
      const targetHipY = grounded ? 0.98 + (moving ? Math.abs(Math.sin(walkPhase)) * 0.055 : Math.sin(elapsed * 2.2) * 0.014) : 1.04;
      bodyPivot.position.y = THREE.MathUtils.lerp(bodyPivot.position.y, targetHipY, 0.25);

      if (!grounded) {
        // Airborne anime leap pose
        bodyPivot.rotation.x = 0.14;
        leftLeg.rotation.x = -0.45;
        rightLeg.rotation.x = 0.55;
        leftArm.rotation.x = -0.5;
        rightArm.rotation.x = 0.4;
        sashRibbon.rotation.z = -0.42;
      } else if (moving) {
        walkPhase += dt * (4.5 + speed * 0.55);
        const swing = Math.min(0.85, 0.35 + speed * 0.025);
        bodyPivot.rotation.x = Math.min(0.16, speed * 0.006);
        leftLeg.rotation.x = Math.sin(walkPhase) * swing;
        rightLeg.rotation.x = -Math.sin(walkPhase) * swing;
        leftArm.rotation.x = -Math.sin(walkPhase) * swing * 0.78;
        rightArm.rotation.x = Math.sin(walkPhase) * swing * 0.78;
        sashRibbon.rotation.z = -0.18 - Math.min(0.28, speed * 0.012) + Math.sin(walkPhase * 2) * 0.06;
      } else {
        // Calm poised idle breathing
        bodyPivot.rotation.x = THREE.MathUtils.lerp(bodyPivot.rotation.x, 0, 0.18);
        leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 0, 0.2);
        rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, 0, 0.2);
        leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, Math.sin(elapsed * 1.8) * 0.03, 0.15);
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -Math.sin(elapsed * 1.8) * 0.03, 0.15);
        sashRibbon.rotation.z = -0.14 + Math.sin(elapsed * 2.1) * 0.03;
      }
    },
  };
}
