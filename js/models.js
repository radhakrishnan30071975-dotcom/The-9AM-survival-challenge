// Original Roblox-inspired blocky 3D characters, vehicles, obstacles, and pickups.
import * as THREE from '../vendor/three/three.module.min.js';
import { createFaceTexture, createHoodieTexture } from './textures.js';

const shadowOn = (mesh) => {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

function box(w, h, d, colorOrMat, x = 0, y = 0, z = 0) {
  const mat = typeof colorOrMat === 'number'
    ? new THREE.MeshStandardMaterial({ color: colorOrMat, roughness: 0.65, metalness: 0.05 })
    : colorOrMat;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return shadowOn(m);
}

export function buildStudentCharacter(options = {}) {
  const {
    shirtColor = 0x2563eb,
    pantsColor = 0x1e293b,
    hairColor = 0x2b1b12,
    shoeColor = 0xf8fafc,
    backpackColor = 0xf97316,
    useHoodieTexture = true,
    withBackpack = true,
  } = options;

  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffcf96, roughness: 0.6 });
  const faceHappy = createFaceTexture('happy');
  const faceSleepy = createFaceTexture('sleepy');
  const facePanic = createFaceTexture('panic');

  const faceFrontMat = new THREE.MeshStandardMaterial({ map: faceHappy, roughness: 0.55 });
  const headMats = [skinMat, skinMat, skinMat, skinMat, skinMat, faceFrontMat];
  // Character faces -Z (away from trailing camera during commute), so front face is index 5 (-Z)
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), headMats);
  head.position.set(0, 2.35, 0);
  shadowOn(head);
  root.add(head);

  // Blocky hair cap + side tufts
  root.add(box(0.96, 0.28, 0.96, hairColor, 0, 2.74, 0));
  root.add(box(0.96, 0.42, 0.26, hairColor, 0, 2.52, 0.37));
  root.add(box(0.32, 0.14, 0.36, hairColor, -0.22, 2.7, -0.34));
  root.add(box(0.28, 0.16, 0.32, hairColor, 0.24, 2.72, -0.32));

  // Torso
  const torsoFront = useHoodieTexture
    ? new THREE.MeshStandardMaterial({ map: createHoodieTexture(), roughness: 0.65 })
    : new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.65 });
  const torsoSide = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.65 });
  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 1.05, 0.56),
    [torsoSide, torsoSide, torsoSide, torsoSide, torsoFront, torsoFront]
  );
  torso.position.set(0, 1.38, 0);
  shadowOn(torso);
  root.add(torso);

  // Backpack on +Z side (facing trailing camera)
  if (withBackpack) {
    const pack = box(0.76, 0.86, 0.36, backpackColor, 0, 1.44, 0.44);
    root.add(pack);
    root.add(box(0.62, 0.32, 0.14, 0xea580c, 0, 1.24, 0.64));
    root.add(box(0.14, 0.86, 0.62, 0xc2410c, -0.36, 1.44, 0.04));
    root.add(box(0.14, 0.86, 0.62, 0xc2410c, 0.36, 1.44, 0.04));
    // Water bottle tucked on side
    const bottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.38, 10),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.1 })
    );
    bottle.position.set(0.45, 1.28, 0.44);
    shadowOn(bottle);
    root.add(bottle);
  }

  // Articulated arms (pivot at shoulder)
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.72, 1.82, 0);
    pivot.add(box(0.38, 0.66, 0.38, shirtColor, 0, -0.32, 0));
    pivot.add(box(0.36, 0.3, 0.36, skinMat, 0, -0.78, 0));
    root.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Articulated legs (pivot at hip)
  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.27, 0.86, 0);
    pivot.add(box(0.42, 0.68, 0.44, pantsColor, 0, -0.34, 0));
    pivot.add(box(0.44, 0.22, 0.54, shoeColor, 0, -0.76, -0.05));
    pivot.add(box(0.44, 0.08, 0.54, 0x334155, 0, -0.84, -0.05));
    root.add(pivot);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  let currentMood = 'happy';
  const setMood = (mood) => {
    if (mood === currentMood) return;
    currentMood = mood;
    faceFrontMat.map = mood === 'panic' ? facePanic : mood === 'sleepy' ? faceSleepy : faceHappy;
    faceFrontMat.needsUpdate = true;
  };

  return {
    root,
    parts: { head, leftArm, rightArm, leftLeg, rightLeg },
    setMood,
  };
}

export function buildVehicleModel(transportId) {
  const group = new THREE.Group();
  const wheels = [];

  const makeWheel = (r, w, x, y, z) => {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, w, 14),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 })
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, y, z);
    shadowOn(wheel);
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.45, r * 0.45, w + 0.02, 10),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.4, roughness: 0.4 })
    );
    hub.rotation.z = Math.PI / 2;
    wheel.add(hub);
    group.add(wheel);
    wheels.push(wheel);
  };

  if (transportId === 'bike') {
    const frameColor = 0x10b981;
    // Narrow blocky bike frame oriented along Z (facing -Z)
    group.add(box(0.14, 0.14, 1.8, frameColor, 0, 0.72, 0));
    group.add(box(0.14, 0.76, 0.14, frameColor, 0, 0.92, -0.78));
    group.add(box(0.92, 0.1, 0.1, 0x334155, 0, 1.32, -0.78)); // handlebars
    group.add(box(0.32, 0.12, 0.4, 0x1e293b, 0, 1.08, 0.2)); // seat
    group.add(box(0.46, 0.34, 0.34, 0xf59e0b, 0, 1.18, -0.98)); // front basket
    makeWheel(0.42, 0.14, 0, 0.42, -0.92);
    makeWheel(0.42, 0.14, 0, 0.42, 0.92);
    return { group, wheels, riderOffset: new THREE.Vector3(0, 0.38, 0.14), riderScale: 0.88, hideRider: false };
  }

  if (transportId === 'bus') {
    // Vibrant yellow-blue City Bus #42
    group.add(box(2.2, 0.4, 4.1, 0x1e293b, 0, 0.56, 0));
    group.add(box(2.24, 1.55, 4.05, 0xf59e0b, 0, 1.48, 0));
    group.add(box(2.26, 0.62, 3.85, 0x2563eb, 0, 1.1, 0)); // blue stripe
    group.add(box(2.28, 0.78, 3.4, 0xbae6fd, 0, 1.82, 0)); // side windows band
    group.add(box(2.02, 0.78, 0.12, 0xbae6fd, 0, 1.82, -2.04)); // windshield
    group.add(box(2.16, 0.22, 4.0, 0xf8fafc, 0, 2.34, 0)); // roof
    // Headlights
    group.add(box(0.36, 0.2, 0.08, 0xfef08a, -0.7, 0.88, -2.04));
    group.add(box(0.36, 0.2, 0.08, 0xfef08a, 0.7, 0.88, -2.04));
    // Taillights
    group.add(box(0.36, 0.22, 0.08, 0xef4444, -0.72, 0.95, 2.04));
    group.add(box(0.36, 0.22, 0.08, 0xef4444, 0.72, 0.95, 2.04));
    // Destination box
    group.add(box(1.1, 0.28, 0.12, 0x0f172a, 0, 2.15, -2.06));
    makeWheel(0.42, 0.26, -1.06, 0.42, -1.28);
    makeWheel(0.42, 0.26, 1.06, 0.42, -1.28);
    makeWheel(0.42, 0.26, -1.06, 0.42, 1.28);
    makeWheel(0.42, 0.26, 1.06, 0.42, 1.28);
    return { group, wheels, riderOffset: new THREE.Vector3(0, 1.0, 0), riderScale: 1, hideRider: true };
  }

  if (transportId === 'auto') {
    // Iconic green & yellow blocky Auto-Rickshaw with tall canopy so student fits comfortably!
    group.add(box(1.88, 0.36, 2.68, 0x16a34a, 0, 0.56, 0.08));
    group.add(box(1.82, 0.92, 1.62, 0x16a34a, 0, 1.12, 0.48));
    group.add(box(1.88, 0.22, 2.62, 0xfacc15, 0, 2.64, 0.02)); // raised yellow canopy roof
    group.add(box(1.76, 0.48, 0.14, 0xfacc15, 0, 1.0, -1.16)); // front cowl
    group.add(box(1.52, 0.92, 0.08, 0xbae6fd, 0, 1.72, -1.06)); // windshield
    // Tall canopy pillars
    group.add(box(0.11, 1.56, 0.11, 0x1e293b, -0.82, 1.86, -1.02));
    group.add(box(0.11, 1.56, 0.11, 0x1e293b, 0.82, 1.86, -1.02));
    group.add(box(0.11, 1.56, 0.11, 0x1e293b, -0.82, 1.86, 1.16));
    group.add(box(0.11, 1.56, 0.11, 0x1e293b, 0.82, 1.86, 1.16));
    // Headlight
    group.add(box(0.36, 0.22, 0.1, 0xfef08a, 0, 0.9, -1.24));
    // Taillights
    group.add(box(0.28, 0.18, 0.08, 0xef4444, -0.64, 0.92, 1.38));
    group.add(box(0.28, 0.18, 0.08, 0xef4444, 0.64, 0.92, 1.38));
    // 3 wheels
    makeWheel(0.34, 0.2, 0, 0.34, -1.04);
    makeWheel(0.34, 0.22, -0.92, 0.34, 0.9);
    makeWheel(0.34, 0.22, 0.92, 0.34, 0.9);
    return { group, wheels, riderOffset: new THREE.Vector3(0, 0.36, 0.28), riderScale: 0.72, hideRider: false };
  }

  // Walk mode: no vehicle mesh
  return { group, wheels, riderOffset: new THREE.Vector3(0, 0, 0), riderScale: 1, hideRider: false };
}

export function buildObstacle(kind) {
  const g = new THREE.Group();
  let halfX = 0.85;
  let halfZ = 1.0;
  let height = 1.5;
  let jumpable = false;
  let speed = 0;

  if (kind === 'car') {
    const palette = [0xef4444, 0x3b82f6, 0x8b5cf6, 0xf97316, 0x14b8a6, 0xe2e8f0];
    const col = palette[Math.floor(Math.random() * palette.length)];
    g.add(box(1.9, 0.62, 3.6, col, 0, 0.62, 0));
    g.add(box(1.66, 0.56, 1.9, 0xf8fafc, 0, 1.18, 0.15));
    g.add(box(1.7, 0.42, 1.48, 0x93c5fd, 0, 1.22, 0.15));
    // Wheels
    const wheelOffsets = [[-0.96, 0.34, -1.05], [0.96, 0.34, -1.05], [-0.96, 0.34, 1.05], [0.96, 0.34, 1.05]];
    wheelOffsets.forEach(([x, y, z]) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
      w.rotation.z = Math.PI / 2;
      w.position.set(x, y, z);
      g.add(shadowOn(w));
    });
    g.add(box(0.34, 0.18, 0.08, 0xef4444, -0.62, 0.72, 1.82));
    g.add(box(0.34, 0.18, 0.08, 0xef4444, 0.62, 0.72, 1.82));
    halfX = 0.92; halfZ = 1.75; height = 1.5; speed = 6 + Math.random() * 5;
  } else if (kind === 'van') {
    g.add(box(2.05, 1.72, 4.0, 0xf1f5f9, 0, 1.16, 0));
    g.add(box(2.08, 0.34, 4.02, 0x0ea5e9, 0, 0.85, 0));
    g.add(box(1.82, 0.56, 0.1, 0x93c5fd, 0, 1.52, -2.02));
    g.add(box(0.36, 0.22, 0.08, 0xef4444, -0.7, 0.78, 2.02));
    g.add(box(0.36, 0.22, 0.08, 0xef4444, 0.7, 0.78, 2.02));
    halfX = 1.0; halfZ = 1.9; height = 2.0; speed = 4 + Math.random() * 3;
  } else if (kind === 'barricade') {
    // Low road barrier — player can dodge OR jump over!
    g.add(box(2.2, 0.26, 0.24, 0xf97316, 0, 0.82, 0));
    g.add(box(2.2, 0.24, 0.24, 0xf8fafc, 0, 0.52, 0));
    g.add(box(0.18, 1.0, 0.36, 0x334155, -0.92, 0.5, 0));
    g.add(box(0.18, 1.0, 0.36, 0x334155, 0.92, 0.5, 0));
    halfX = 1.02; halfZ = 0.42; height = 0.95; jumpable = true;
  } else if (kind === 'cart') {
    // Market fruit/vegetable wooden cart
    g.add(box(1.85, 0.78, 1.35, 0x92400e, 0, 0.76, 0));
    g.add(box(1.9, 0.24, 1.4, 0xfacc15, 0, 1.24, 0)); // goods
    g.add(box(0.1, 1.1, 0.1, 0x78350f, -0.85, 1.5, -0.58));
    g.add(box(0.1, 1.1, 0.1, 0x78350f, 0.85, 1.5, -0.58));
    g.add(box(2.1, 0.16, 1.58, 0xef4444, 0, 2.05, 0)); // canopy
    halfX = 0.92; halfZ = 0.76; height = 2.1;
  } else {
    // Jumpable pothole / water puddle
    const puddle = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.15, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.15, metalness: 0.4 })
    );
    puddle.position.set(0, 0.04, 0);
    g.add(puddle);
    // Warning cones on edges
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.62, 8), coneMat);
    c1.position.set(-0.92, 0.31, 0);
    g.add(shadowOn(c1));
    halfX = 0.95; halfZ = 0.92; height = 0.4; jumpable = true;
  }

  return { mesh: g, halfX, halfZ, height, jumpable, speed, kind, dodged: false };
}

export function buildPickup(kind) {
  const g = new THREE.Group();
  let color = 0x10b981;
  if (kind === 'energy') {
    color = 0x22c55e;
    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.24, 0.68, 12),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x78350f, emissiveIntensity: 0.4 })
    );
    cup.position.y = 0.85;
    g.add(cup);
    const lid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.12, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc })
    );
    lid.position.y = 1.24;
    g.add(lid);
  } else if (kind === 'coin') {
    color = 0xfacc15;
    const coin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.65, roughness: 0.2, emissive: 0x854d0e, emissiveIntensity: 0.35 })
    );
    coin.rotation.x = Math.PI / 2;
    coin.position.y = 0.95;
    g.add(coin);
  } else {
    // Calm / Stress-relief orb
    color = 0x38bdf8;
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0369a1, emissiveIntensity: 0.55 })
    );
    orb.position.y = 0.95;
    g.add(orb);
  }

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.72, 20),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.6 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  g.add(ring);

  return { mesh: g, kind, collected: false };
}

export function buildTree(scale = 1) {
  const g = new THREE.Group();
  g.add(box(0.46 * scale, 2.0 * scale, 0.46 * scale, 0x78350f, 0, 1.0 * scale, 0));
  g.add(box(2.1 * scale, 1.5 * scale, 2.1 * scale, 0x16a34a, 0, 2.6 * scale, 0));
  g.add(box(1.5 * scale, 1.2 * scale, 1.5 * scale, 0x22c55e, 0, 3.6 * scale, 0));
  return g;
}

export function buildAlarmClock() {
  const g = new THREE.Group();
  g.add(box(0.68, 0.58, 0.34, 0xef4444, 0, 0.32, 0));
  g.add(box(0.54, 0.34, 0.06, 0x0f172a, 0, 0.34, 0.19));
  g.add(box(0.42, 0.12, 0.08, 0xfef08a, 0, 0.34, 0.21));
  // Top twin bells
  const bellMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5, roughness: 0.3 });
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), bellMat);
  b1.position.set(-0.24, 0.68, 0);
  const b2 = b1.clone();
  b2.position.set(0.24, 0.68, 0);
  g.add(b1, b2);
  g.add(box(0.16, 0.14, 0.12, 0x1e293b, 0, 0.72, 0));
  return g;
}
