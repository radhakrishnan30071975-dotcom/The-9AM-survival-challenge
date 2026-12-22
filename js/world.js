// Builds all 3D environments: Bedroom, Showcase Pad, City Corridor, College Gate, and Classroom.
import * as THREE from '../vendor/three/three.module.min.js';
import {
  createRoadTexture,
  createBuildingFacadeTexture,
  createSignTexture,
  createClockTexture,
  createWhiteboardTexture,
} from './textures.js';
import { buildAlarmClock, buildTree, buildStudentCharacter } from './models.js';

function addBox(parent, w, h, d, color, x, y, z, receive = true, cast = true) {
  const mat = typeof color === 'number'
    ? new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.04 })
    : color;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.receiveShadow = receive;
  m.castShadow = cast;
  parent.add(m);
  return m;
}

export function createBedroomScene() {
  const group = new THREE.Group();

  // Warm wooden floor
  addBox(group, 14, 0.3, 12, 0xc29362, 0, -0.15, 0, true, false);
  // Cozy rug
  addBox(group, 6.2, 0.05, 4.4, 0x3b82f6, 0.4, 0.02, 0.8, true, false);
  addBox(group, 5.4, 0.06, 3.6, 0x60a5fa, 0.4, 0.03, 0.8, true, false);

  // Back & side walls
  addBox(group, 14, 7.2, 0.4, 0xfef3c7, 0, 3.5, -5.6, true, false);
  addBox(group, 0.4, 7.2, 12, 0xfde68a, -6.8, 3.5, 0, true, false);
  addBox(group, 0.4, 7.2, 12, 0xfce7a2, 6.8, 3.5, 0, true, false);

  // Morning window with sky view & sun glow
  addBox(group, 3.8, 2.8, 0.25, 0x7dd3fc, -1.8, 4.0, -5.36, false, false);
  addBox(group, 4.1, 0.22, 0.38, 0xffffff, -1.8, 5.42, -5.3);
  addBox(group, 4.1, 0.22, 0.38, 0xffffff, -1.8, 2.58, -5.3);
  addBox(group, 0.18, 2.9, 0.34, 0xffffff, -1.8, 4.0, -5.3);
  addBox(group, 3.9, 0.16, 0.34, 0xffffff, -1.8, 4.0, -5.3);

  // Wall digital clock showing 08:00
  const clockTex = createClockTexture('08:00');
  const clockMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.05, 0.22),
    [
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ map: clockTex, emissive: 0x991b1b, emissiveIntensity: 0.35 }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
    ]
  );
  clockMesh.position.set(2.4, 4.6, -5.3);
  group.add(clockMesh);

  // Posters on wall
  const posterTex = createSignTexture('WAKE UP!', '9:00 AM CLASS', '#1e40af', '#fde047');
  addBox(group, 2.6, 1.3, 0.08, new THREE.MeshStandardMaterial({ map: posterTex }), 2.6, 2.8, -5.34, false, false);

  // Bed
  addBox(group, 3.6, 0.72, 4.8, 0x78350f, -4.3, 0.36, -2.1); // wooden frame
  addBox(group, 3.4, 0.45, 4.6, 0xf8fafc, -4.3, 0.92, -2.1); // mattress
  addBox(group, 3.45, 0.34, 3.1, 0x2563eb, -4.3, 1.18, -1.35); // blue blanket
  addBox(group, 2.2, 0.32, 1.0, 0xf1f5f9, -4.3, 1.28, -3.75); // pillow
  addBox(group, 3.6, 2.2, 0.28, 0x5c2d0c, -4.3, 1.1, -4.55); // headboard

  // Nightstand + ringing retro alarm clock
  addBox(group, 1.3, 1.1, 1.2, 0x92400e, -1.6, 0.55, -3.9);
  const alarmClock = buildAlarmClock();
  alarmClock.position.set(-1.6, 1.12, -3.85);
  group.add(alarmClock);

  // Study desk + laptop + stacked books + mug
  addBox(group, 3.4, 0.2, 1.8, 0x92400e, 4.3, 1.6, -3.6);
  addBox(group, 0.22, 1.6, 0.22, 0x78350f, 2.8, 0.8, -4.3);
  addBox(group, 0.22, 1.6, 0.22, 0x78350f, 5.8, 0.8, -4.3);
  addBox(group, 0.22, 1.6, 0.22, 0x78350f, 2.8, 0.8, -2.9);
  addBox(group, 0.22, 1.6, 0.22, 0x78350f, 5.8, 0.8, -2.9);
  // Laptop
  addBox(group, 1.1, 0.08, 0.78, 0x475569, 4.1, 1.74, -3.5);
  addBox(group, 1.1, 0.76, 0.08, 0x334155, 4.1, 2.12, -3.88);
  addBox(group, 0.96, 0.62, 0.09, 0x38bdf8, 4.1, 2.12, -3.87, false, false);
  // Books
  addBox(group, 0.75, 0.16, 0.56, 0xef4444, 5.2, 1.78, -3.5);
  addBox(group, 0.68, 0.14, 0.52, 0x10b981, 5.2, 1.94, -3.52);

  // Wardrobe
  addBox(group, 2.0, 4.2, 1.3, 0x7c2d12, 5.6, 2.1, 1.4);
  addBox(group, 0.08, 3.8, 0.06, 0x451a03, 4.58, 2.1, 1.4);
  // Bedroom exit door
  addBox(group, 0.2, 4.4, 2.3, 0x9a3412, 6.56, 2.2, -0.9);
  addBox(group, 0.28, 0.16, 0.16, 0xfacc15, 6.45, 2.1, -1.7);

  // Student stand point next to bed
  const characterPos = new THREE.Vector3(-0.2, 0, -0.6);

  return { group, alarmClock, clockMesh, characterPos };
}

export function createShowcaseScene() {
  const group = new THREE.Group();
  // Sunny apartment plaza turntable
  addBox(group, 36, 0.4, 36, 0x86efac, 0, -0.2, 0, true, false);
  addBox(group, 14, 0.35, 14, 0xd1d5db, 0, -0.05, 0, true, false);

  const ring = new THREE.Mesh(
    new THREE.CylinderGeometry(3.8, 4.1, 0.24, 32),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.4, metalness: 0.2 })
  );
  ring.position.set(0, 0.12, 0);
  ring.receiveShadow = true;
  group.add(ring);

  const padTop = new THREE.Mesh(
    new THREE.CylinderGeometry(3.45, 3.45, 0.26, 32),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 })
  );
  padTop.position.set(0, 0.14, 0);
  padTop.receiveShadow = true;
  group.add(padTop);

  // Cute backdrop buildings & trees
  const b1 = new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#fef3c7', '#7dd3fc', 4, 3) });
  const b2 = new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#dbeafe', '#fde68a', 5, 3) });
  addBox(group, 7.5, 12, 5.5, b1, -9, 6, -11);
  addBox(group, 6.5, 15, 5.5, b2, 9.5, 7.5, -12);
  addBox(group, 10, 9, 4.5, b1, 0, 4.5, -14);

  [[-6.5, -4], [6.5, -4.5], [-8.5, 4.5], [8.2, 3.5]].forEach(([x, z]) => {
    const t = buildTree(1.0);
    t.position.set(x, 0, z);
    group.add(t);
  });

  return { group };
}

export function createCityScene(route) {
  const group = new THREE.Group();
  const totalLen = route.distance + 140;

  // Ground / grass strips
  const groundColor = route.theme === 'park' ? 0x4ade80 : route.theme === 'market' ? 0xcbd5e1 : 0x86efac;
  addBox(group, 110, 0.4, totalLen + 80, groundColor, 0, -0.25, -totalLen / 2 + 40, true, false);

  // Road surface
  const roadTex = createRoadTexture(route.theme);
  roadTex.repeat.set(1, Math.round(totalLen / 18));
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.9 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(11.6, totalLen + 40), roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.01, -totalLen / 2 + 25);
  road.receiveShadow = true;
  group.add(road);

  // Sidewalks
  addBox(group, 3.6, 0.24, totalLen + 40, 0xe2e8f0, -7.6, 0.12, -totalLen / 2 + 25, true, false);
  addBox(group, 3.6, 0.24, totalLen + 40, 0xe2e8f0, 7.6, 0.12, -totalLen / 2 + 25, true, false);

  // Pre-cache reusable facade materials per theme (huge GPU/CPU performance optimization)
  const paletteCity = ['#f8fafc', '#fed7aa', '#bfdbfe', '#fde68a', '#fecdd3', '#ddd6fe'];
  const paletteMarket = ['#fca5a5', '#fdba74', '#fcd34d', '#f9a8d4', '#a7f3d0'];
  const palettePark = ['#e2e8f0', '#fef3c7', '#bbf7d0'];
  const palette = route.theme === 'market' ? paletteMarket : route.theme === 'park' ? palettePark : paletteCity;
  const facadeMats = palette.map((col) => new THREE.MeshStandardMaterial({
    map: createBuildingFacadeTexture(col, '#bae6fd', 4, 3),
  }));

  for (let z = -10; z > -route.distance - 20; z -= 22) {
    for (const side of [-1, 1]) {
      if (route.theme === 'park' && Math.random() > 0.35) {
        const t = buildTree(1.25 + Math.random() * 0.45);
        t.position.set(side * (10.5 + Math.random() * 4), 0, z);
        group.add(t);
        const t2 = buildTree(0.95);
        t2.position.set(side * 15.5, 0, z - 10);
        group.add(t2);
      } else {
        const h = route.theme === 'market' ? 7 + Math.random() * 6 : 10 + Math.random() * 14;
        const w = 7 + Math.random() * 3.5;
        const d = 12 + Math.random() * 4;
        const facade = facadeMats[Math.floor(Math.random() * facadeMats.length)];
        addBox(group, w, h, d, facade, side * (13.6 + w / 2 - 4), h / 2, z, true, false);
        if (route.theme === 'market') {
          // Colorful market awnings
          addBox(group, 2.2, 0.28, d - 2, Math.random() > 0.5 ? 0xef4444 : 0x0ea5e9, side * 9.0, 2.8, z, false, false);
        }
      }

      // Streetlamp
      if (Math.abs(z) % 44 < 22) {
        addBox(group, 0.22, 5.2, 0.22, 0x334155, side * 6.4, 2.6, z - 6, false, false);
        addBox(group, 1.4, 0.16, 0.16, 0x334155, side * 5.8, 5.15, z - 6, false, false);
        addBox(group, 0.5, 0.2, 0.35, 0xfef08a, side * 5.2, 5.05, z - 6, false, false);
      }
    }

    // Zebra crossing strips periodically
    if (Math.abs(z) % 110 < 22 && z < -30) {
      for (let x = -4.5; x <= 4.5; x += 1.5) {
        addBox(group, 0.85, 0.03, 3.0, 0xf8fafc, x, 0.025, z + 6, true, false);
      }
    }
  }

  // College Entrance Gate right at z = -route.distance
  const gateZ = -route.distance;
  const gate = new THREE.Group();
  gate.position.set(0, 0, gateZ);

  // Grand stone arch pillars
  addBox(gate, 2.4, 7.6, 2.4, 0xfef3c7, -7.2, 3.8, 0);
  addBox(gate, 2.4, 7.6, 2.4, 0xfef3c7, 7.2, 3.8, 0);
  addBox(gate, 2.8, 0.65, 2.8, 0x1e3a8a, -7.2, 7.8, 0);
  addBox(gate, 2.8, 0.65, 2.8, 0x1e3a8a, 7.2, 7.8, 0);

  // Top banner arch placed cleanly in front of the pillars so full text stays visible
  const gateSign = createSignTexture('APEX ENGINEERING COLLEGE', 'ROOM 204 · ATTENDANCE 9:00 AM', '#1e3a8a', '#facc15');
  addBox(gate, 16.8, 2.5, 0.8, new THREE.MeshStandardMaterial({ map: gateSign }), 0, 7.6, 1.15);

  // Campus main building behind gate
  const campusMat = new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#fef2f2', '#93c5fd', 4, 5) });
  addBox(gate, 28, 13, 10, campusMat, 0, 6.5, -28);
  addBox(gate, 6.4, 5.2, 0.6, 0x0f172a, 0, 2.6, -22.9); // dark grand entrance door
  addBox(gate, 7.6, 0.5, 2.8, 0xfacc15, 0, 5.4, -22.0); // entrance canopy

  // Flags on pillars
  addBox(gate, 0.14, 3.2, 0.14, 0x64748b, -7.2, 9.6, 0);
  addBox(gate, 1.8, 1.0, 0.1, 0xf97316, -6.3, 10.6, 0);
  addBox(gate, 0.14, 3.2, 0.14, 0x64748b, 7.2, 9.6, 0);
  addBox(gate, 1.8, 1.0, 0.1, 0x22c55e, 8.1, 10.6, 0);

  // Campus lawn trees & rushing NPC students
  [[-10, -12], [10, -12], [-14, -20], [14, -20]].forEach(([x, z]) => {
    const t = buildTree(1.2);
    t.position.set(x, 0, z);
    gate.add(t);
  });

  const npcColors = [0xec4899, 0x8b5cf6, 0x10b981, 0xf97316];
  const npcs = [];
  npcColors.forEach((col, i) => {
    const npc = buildStudentCharacter({ shirtColor: col, useHoodieTexture: false, backpackColor: 0x334155 });
    npc.root.position.set((i % 2 === 0 ? -1 : 1) * (3.2 + i * 0.8), 0, -6 - i * 3.5);
    gate.add(npc.root);
    npcs.push(npc);
  });

  group.add(gate);
  return { group, gate, gateZ, npcs };
}

export function createClassroomScene(arrivalLabel = '08:52 AM') {
  const group = new THREE.Group();

  // Floor & walls
  addBox(group, 18, 0.3, 18, 0xe2e8f0, 0, -0.15, 0, true, false);
  addBox(group, 18, 7.6, 0.4, 0xf8fafc, 0, 3.7, -7.8, true, false);
  addBox(group, 0.4, 7.6, 18, 0xf1f5f9, -8.8, 3.7, 0, true, false);
  addBox(group, 0.4, 7.6, 18, 0xf1f5f9, 8.8, 3.7, 0, true, false);

  // Tall sunlit windows on left wall
  [-3.8, 0.6, 4.6].forEach((z) => {
    addBox(group, 0.25, 3.2, 2.8, 0x7dd3fc, -8.6, 4.0, z, false, false);
  });

  // Whiteboard at front
  const wbTex = createWhiteboardTexture(arrivalLabel);
  const wbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(8.6, 3.4, 0.16),
    new THREE.MeshStandardMaterial({ map: wbTex, roughness: 0.35 })
  );
  wbMesh.position.set(0, 3.7, -7.52);
  group.add(wbMesh);

  // Classroom wall clock
  const clockTex = createClockTexture(arrivalLabel.replace(/\s?(AM|PM)/i, ''));
  addBox(group, 1.9, 0.92, 0.18, new THREE.MeshStandardMaterial({ map: clockTex }), 6.2, 5.2, -7.52, false, false);

  // Teacher podium & Professor character
  addBox(group, 1.6, 1.75, 1.1, 0x78350f, -2.8, 0.88, -5.2);
  const prof = buildStudentCharacter({
    shirtColor: 0x0f172a,
    pantsColor: 0x334155,
    hairColor: 0x64748b,
    useHoodieTexture: false,
    withBackpack: false,
  });
  prof.root.rotation.y = Math.PI; // facing students
  prof.root.position.set(-1.3, 0, -5.4);
  group.add(prof.root);

  // Rows of student desks + classmates
  const shirtPool = [0x10b981, 0xf97316, 0x8b5cf6, 0xec4899, 0x0ea5e9];
  let idx = 0;
  for (const rowZ of [-1.4, 1.8, 5.0]) {
    for (const colX of [-4.4, 0, 4.4]) {
      addBox(group, 2.5, 0.16, 1.25, 0xb45309, colX, 1.48, rowZ);
      addBox(group, 0.18, 1.48, 0.18, 0x334155, colX - 1.05, 0.74, rowZ - 0.48);
      addBox(group, 0.18, 1.48, 0.18, 0x334155, colX + 1.05, 0.74, rowZ - 0.48);
      addBox(group, 0.18, 1.48, 0.18, 0x334155, colX - 1.05, 0.74, rowZ + 0.48);
      addBox(group, 0.18, 1.48, 0.18, 0x334155, colX + 1.05, 0.74, rowZ + 0.48);
      // Open notebook on desk
      addBox(group, 0.72, 0.06, 0.52, 0xfef9c3, colX - 0.3, 1.58, rowZ);

      // Leave center front desk (0, -1.4) empty for our player!
      if (!(colX === 0 && rowZ === -1.4)) {
        const mate = buildStudentCharacter({
          shirtColor: shirtPool[idx % shirtPool.length],
          useHoodieTexture: false,
          withBackpack: false,
        });
        mate.root.position.set(colX, 0, rowZ + 1.15);
        group.add(mate.root);
      }
      idx++;
    }
  }

  return { group, wbMesh, prof };
}
