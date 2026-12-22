// Core Three.js engine, state machine, physics, AABB collisions, and camera rig.
import * as THREE from '../vendor/three/three.module.min.js';
import {
  GAME_DEADLINE_MINUTES,
  INITIAL_STATS,
  LANES,
  TRANSPORTS,
  ROUTES,
  PREP_ACTIONS,
  clamp,
  formatClock,
  computeScore,
} from './config.js';
import { buildStudentCharacter, buildVehicleModel, buildObstacle, buildPickup } from './models.js';
import {
  createBedroomScene,
  createShowcaseScene,
  createCityScene,
  createClassroomScene,
} from './world.js';
import { EventEngine } from './events.js';
import { sound } from './audio.js';

export class SurvivalGame {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.cb = callbacks;
    this.eventEngine = new EventEngine();

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87ceeb);
    this.scene.fog = new THREE.Fog(0xcbe6f7, 42, 165);

    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 260);
    this.camera.position.set(0, 6, 12);

    this.setupLights();

    // Persistent scene containers
    this.stageRoot = new THREE.Group();
    this.scene.add(this.stageRoot);

    this.activeSceneRefs = null;
    this.playerGroup = new THREE.Group();
    this.hero = buildStudentCharacter();
    this.playerGroup.add(this.hero.root);
    this.currentVehicleObj = null;

    this.keys = new Set();
    this.touchInput = { left: false, right: false, boost: false, brake: false, jump: false };

    this.state = this.createInitialState();
    this.obstacles = [];
    this.pickups = [];
    this.elapsed = 0;
    this.paused = false;
    this.lastFrameTime = performance.now();
    this.rafId = null;

    // Input & resize listeners
    this.bindEvents();
    this.enterPhase('TITLE');
    this.loop(performance.now());
  }

  createInitialState() {
    return {
      phase: 'TITLE',
      timeMinutes: INITIAL_STATS.timeMinutes,
      energy: INITIAL_STATS.energy,
      money: INITIAL_STATS.money,
      stress: INITIAL_STATS.stress,
      prepChoices: new Set(),
      transport: TRANSPORTS[1], // Default Bicycle
      route: ROUTES[0], // Default Main Avenue
      progress: 0, // 0..1
      playerZ: 0,
      laneIndex: 1, // 0, 1, 2
      playerX: 0,
      playerY: 0,
      velY: 0,
      speed: 0,
      invulnTimer: 0,
      shakeTimer: 0,
      dodges: 0,
      hits: 0,
      pickupsCollected: 0,
      activeEvent: null,
      outcome: null,
      scoreData: null,
      gateTimer: 0,
      classroomTimer: 0,
      alarmStopped: false,
      happyHopTimer: 0,
    };
  }

  setupLights() {
    const hemi = new THREE.HemisphereLight(0xf0f9ff, 0x64748b, 0.95);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff4d6, 1.55);
    sun.position.set(24, 36, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 120;
    sun.shadow.camera.left = -28;
    sun.shadow.camera.right = 28;
    sun.shadow.camera.top = 28;
    sun.shadow.camera.bottom = -28;
    sun.shadow.bias = -0.0005;
    this.sunLight = sun;
    this.scene.add(sun);
    this.scene.add(sun.target);
  }

  clearStage() {
    while (this.stageRoot.children.length > 0) {
      this.stageRoot.remove(this.stageRoot.children[0]);
    }
    this.obstacles = [];
    this.pickups = [];
    this.activeSceneRefs = null;
  }

  attachVehicle(transportId) {
    if (this.currentVehicleObj) {
      this.playerGroup.remove(this.currentVehicleObj.group);
      this.currentVehicleObj = null;
    }
    const v = buildVehicleModel(transportId);
    this.currentVehicleObj = v;
    this.playerGroup.add(v.group);
    this.hero.root.position.copy(v.riderOffset);
    const sc = v.riderScale ?? 1;
    this.hero.root.scale.set(sc, sc, sc);
    this.hero.root.visible = !v.hideRider;
  }

  resetPlayerPose() {
    this.hero.root.visible = true;
    this.hero.root.position.set(0, 0, 0);
    this.hero.root.scale.set(1, 1, 1);
    this.hero.root.rotation.set(0, 0, 0);
    this.hero.parts.head.rotation.set(0, 0, 0);
    this.hero.parts.leftArm.rotation.set(0, 0, 0);
    this.hero.parts.rightArm.rotation.set(0, 0, 0);
    this.hero.parts.leftLeg.rotation.set(0, 0, 0);
    this.hero.parts.rightLeg.rotation.set(0, 0, 0);
    this.playerGroup.visible = true;
    this.playerGroup.position.set(0, 0, 0);
    this.playerGroup.rotation.set(0, 0, 0);
  }

  bindEvents() {
    this._onResize = () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', this._onResize);

    this._onKeyDown = (e) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', ' '].includes(e.key)) {
        if (this.state.phase === 'COMMUTE') e.preventDefault();
      }
      this.keys.add(e.code);

      if (this.state.phase === 'COMMUTE' && !this.paused) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
          this.state.laneIndex = Math.max(0, this.state.laneIndex - 1);
          sound.playClick();
        } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
          this.state.laneIndex = Math.min(2, this.state.laneIndex + 1);
          sound.playClick();
        } else if (e.code === 'Space' && this.state.playerY <= 0.02) {
          this.jump();
        }
      }

      if (this.state.phase === 'BEDROOM' && (e.code === 'Space' || e.code === 'KeyE')) {
        this.stopAlarmAndWake();
      }

      if ((e.code === 'KeyP' || e.code === 'Escape') && ['COMMUTE', 'CAMPUS_GATE'].includes(this.state.phase)) {
        if (!this.state.activeEvent) {
          this.togglePause();
        }
      }
    };

    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  jump() {
    if (this.state.playerY <= 0.04 && this.state.phase === 'COMMUTE' && !this.paused) {
      this.state.velY = this.state.transport.jumpPower;
      sound.playJump();
    }
  }

  enterPhase(phase) {
    this.state.phase = phase;
    this.paused = false;
    sound.stopAlarm();

    if (phase === 'TITLE') {
      this.clearStage();
      this.scene.background = new THREE.Color(0x7dd3fc);
      this.scene.fog = new THREE.Fog(0xdbeafe, 24, 95);
      const showcase = createShowcaseScene();
      this.stageRoot.add(showcase.group);
      this.activeSceneRefs = showcase;
      this.resetPlayerPose();
      this.attachVehicle('walk');
      this.hero.setMood('happy');
      this.hero.root.rotation.y = Math.PI; // face camera
      this.playerGroup.position.set(0, 0.25, 0);
      this.stageRoot.add(this.playerGroup);
      this.sunLight.position.set(24, 36, 22);
      this.sunLight.target.position.set(0, 0, 0);
      this.camera.position.set(0, 4.2, 8.5);
      this.camera.lookAt(0, 1.8, 0);
    }

    if (phase === 'BEDROOM') {
      this.clearStage();
      this.scene.background = new THREE.Color(0xfef3c7);
      this.scene.fog = new THREE.Fog(0xfef3c7, 25, 65);
      const bedroom = createBedroomScene();
      this.stageRoot.add(bedroom.group);
      this.activeSceneRefs = bedroom;
      this.resetPlayerPose();
      this.attachVehicle('walk');
      this.hero.setMood('sleepy');
      this.hero.root.rotation.y = Math.PI * 0.9; // face slightly toward alarm & camera
      this.playerGroup.position.copy(bedroom.characterPos);
      this.stageRoot.add(this.playerGroup);
      this.sunLight.position.set(16, 28, 18);
      this.sunLight.target.position.set(0, 0, -2);
      this.camera.position.set(-0.6, 3.6, 6.7);
      this.camera.lookAt(-0.8, 1.65, -2.5);
      this.state.alarmStopped = false;
      sound.startAlarm();
    }

    if (phase === 'PREP') {
      this.hero.setMood('happy');
      this.state.alarmStopped = true;
      sound.stopAlarm();
    }

    if (phase === 'TRANSPORT') {
      this.clearStage();
      this.scene.background = new THREE.Color(0x87ceeb);
      this.scene.fog = new THREE.Fog(0xcbe6f7, 28, 95);
      const showcase = createShowcaseScene();
      this.stageRoot.add(showcase.group);
      this.activeSceneRefs = showcase;
      this.resetPlayerPose();
      this.playerGroup.position.set(0, 0.25, 0);
      this.attachVehicle(this.state.transport.id);
      this.hero.setMood('happy');
      this.stageRoot.add(this.playerGroup);
      this.sunLight.position.set(22, 34, 20);
      this.sunLight.target.position.set(0, 0, 0);
      this.camera.position.set(0, 3.3, 9.8);
      this.camera.lookAt(0, 0.85, 0);
    }

    if (phase === 'ROUTE') {
      this.buildCommuteWorld(this.state.route);
      this.sunLight.position.set(24, 36, 22);
      this.sunLight.target.position.set(0, 0, -35);
      this.camera.position.set(0, 12.5, 13.5);
      this.camera.lookAt(0, 2.0, -45);
    }

    if (phase === 'COMMUTE') {
      if (!this.activeSceneRefs || !this.activeSceneRefs.gate) {
        this.buildCommuteWorld(this.state.route);
      }
      this.state.playerZ = 0;
      this.state.playerX = 0;
      this.state.laneIndex = 1;
      this.state.playerY = 0;
      this.state.velY = 0;
      this.state.progress = 0;
      this.state.speed = this.state.transport.baseSpeed;
      this.state.invulnTimer = 1.2;
      this.state.shakeTimer = 0;
      this.state.dodges = 0;
      this.state.hits = 0;
      this.state.pickupsCollected = 0;
      this.state.activeEvent = null;
      this.eventEngine.reset();
      this.resetPlayerPose();
      this.attachVehicle(this.state.transport.id);
      this.stageRoot.add(this.playerGroup);
      this.populateRouteEntities(this.state.route);
      this.hero.setMood(this.state.stress > 65 ? 'panic' : 'happy');
      this.camera.position.set(0, 5.2, 11.4);
      this.camera.lookAt(0, 1.8, -12);
    }

    if (phase === 'CAMPUS_GATE') {
      this.state.gateTimer = 0;
      this.state.playerX = 0;
      this.state.playerY = 0;
      this.state.playerZ = -this.state.route.distance + 26;
      this.hero.setMood('happy');
      this.attachVehicle('walk');
      this.playerGroup.visible = true;
      this.playerGroup.position.set(0, 0, this.state.playerZ);
      this.camera.position.set(4.5, 4.8, this.state.playerZ + 14.5);
      this.camera.lookAt(0, 3.6, -this.state.route.distance - 8);
      this.sunLight.position.set(18, 30, this.state.playerZ + 18);
      this.sunLight.target.position.set(0, 0, -this.state.route.distance - 6);
      sound.playPickup();
    }

    if (phase === 'CLASSROOM') {
      this.clearStage();
      this.scene.background = new THREE.Color(0xe0f2fe);
      this.scene.fog = new THREE.Fog(0xe0f2fe, 22, 60);
      const arrivalStr = formatClock(this.state.timeMinutes);
      const classroom = createClassroomScene(arrivalStr);
      this.stageRoot.add(classroom.group);
      this.activeSceneRefs = classroom;
      this.resetPlayerPose();
      this.attachVehicle('walk');
      this.hero.root.rotation.y = Math.PI; // face camera/class
      this.playerGroup.position.set(0, 0, 0.15);
      this.stageRoot.add(this.playerGroup);
      this.sunLight.position.set(12, 24, 16);
      this.sunLight.target.position.set(0, 0, -4);
      this.camera.position.set(2.4, 3.6, 8.2);
      this.camera.lookAt(0, 2.2, -4.5);
      this.state.classroomTimer = 0;
      this.state.resultShown = false;
      const won = this.state.outcome && this.state.outcome.won;
      this.hero.setMood(won ? 'happy' : 'panic');
    }

    this.cb.onPhaseChange(phase, this.getSnapshot());
  }

  buildCommuteWorld(route) {
    this.clearStage();
    this.scene.background = new THREE.Color(route.skyTint);
    this.scene.fog = new THREE.Fog(route.fogColor, 40, 165);
    const city = createCityScene(route);
    this.stageRoot.add(city.group);
    this.activeSceneRefs = city;
    this.resetPlayerPose();
    this.attachVehicle(this.state.transport.id);
    this.playerGroup.position.set(0, 0, 0);
    this.stageRoot.add(this.playerGroup);
  }

  populateRouteEntities(route) {
    // Clear existing dynamic objects
    for (const o of this.obstacles) this.stageRoot.remove(o.mesh);
    for (const p of this.pickups) this.stageRoot.remove(p.mesh);
    this.obstacles = [];
    this.pickups = [];

    const spacing = route.theme === 'market' ? 23 : route.theme === 'park' ? 32 : 26;
    const obstacleKinds = route.theme === 'market'
      ? ['cart', 'barricade', 'puddle', 'car', 'cart']
      : route.theme === 'park'
        ? ['puddle', 'car', 'barricade', 'van']
        : ['car', 'van', 'barricade', 'puddle', 'car'];

    for (let z = -38; z > -route.distance + 45; z -= spacing) {
      if (Math.random() <= route.trafficDensity) {
        const lane = Math.floor(Math.random() * 3);
        const kind = obstacleKinds[Math.floor(Math.random() * obstacleKinds.length)];
        const obs = buildObstacle(kind);
        obs.mesh.position.set(LANES[lane], 0, z);
        this.stageRoot.add(obs.mesh);
        this.obstacles.push({ ...obs, lane, z, x: LANES[lane] });

        // Occasional second obstacle in another lane (always leaves at least 1 clear lane!)
        if (Math.random() < (route.theme === 'market' ? 0.38 : 0.24)) {
          const otherLanes = [0, 1, 2].filter((l) => l !== lane);
          const lane2 = otherLanes[Math.floor(Math.random() * otherLanes.length)];
          const kind2 = obstacleKinds[Math.floor(Math.random() * obstacleKinds.length)];
          const obs2 = buildObstacle(kind2);
          obs2.mesh.position.set(LANES[lane2], 0, z - 4);
          this.stageRoot.add(obs2.mesh);
          this.obstacles.push({ ...obs2, lane: lane2, z: z - 4, x: LANES[lane2] });
        }
      }

      if (Math.random() <= route.pickupRate) {
        const lane = Math.floor(Math.random() * 3);
        const roll = Math.random();
        const kind = roll < 0.4 ? 'energy' : roll < 0.72 ? 'coin' : 'calm';
        const pickup = buildPickup(kind);
        pickup.mesh.position.set(LANES[lane], 0, z + 11);
        this.stageRoot.add(pickup.mesh);
        this.pickups.push({ ...pickup, lane, z: z + 11, x: LANES[lane] });
      }
    }
  }

  startNewGame() {
    sound.playSelect();
    this.state = this.createInitialState();
    this.enterPhase('BEDROOM');
  }

  stopAlarmAndWake() {
    if (this.state.phase !== 'BEDROOM') return;
    sound.stopAlarm();
    sound.playSelect();
    this.state.alarmStopped = true;
    this.state.happyHopTimer = 0.5;
    this.enterPhase('PREP');
  }

  togglePrepAction(actionId) {
    const action = PREP_ACTIONS.find((a) => a.id === actionId);
    if (!action || this.state.phase !== 'PREP') return;

    const has = this.state.prepChoices.has(actionId);
    if (!has) {
      if (this.state.money + action.moneyDelta < 0) {
        this.cb.onToast('Not enough money for that prep item!', 'warn');
        sound.playHit();
        return;
      }
      this.state.prepChoices.add(actionId);
      this.state.timeMinutes += action.timeCost;
      this.state.energy = clamp(this.state.energy + action.energyDelta, 5, 100);
      this.state.money = Math.max(0, this.state.money + action.moneyDelta);
      this.state.stress = clamp(this.state.stress + action.stressDelta, 0, 100);
      this.state.happyHopTimer = 0.35;
      sound.playSelect();
      this.cb.onToast(`${action.icon} ${action.label} (+${action.timeCost} min)`, 'good');
    } else {
      this.state.prepChoices.delete(actionId);
      this.state.timeMinutes -= action.timeCost;
      this.state.energy = clamp(this.state.energy - action.energyDelta, 5, 100);
      this.state.money = Math.max(0, this.state.money - action.moneyDelta);
      this.state.stress = clamp(this.state.stress - action.stressDelta, 0, 100);
      sound.playClick();
    }
    this.cb.onStatsUpdate(this.getSnapshot());
  }

  proceedToTransport() {
    sound.playSelect();
    this.enterPhase('TRANSPORT');
  }

  selectTransport(transportId) {
    const t = TRANSPORTS.find((item) => item.id === transportId);
    if (!t) return;
    if (this.state.money < t.cost) {
      this.cb.onToast(`Need ₹${t.cost} for ${t.name}! Choose another option.`, 'warn');
      sound.playHit();
      return;
    }
    this.state.transport = t;
    sound.playSelect();
    this.attachVehicle(t.id);
    this.cb.onStatsUpdate(this.getSnapshot());
  }

  proceedToRoute() {
    if (this.state.money < this.state.transport.cost) {
      this.cb.onToast(`Insufficient funds for ${this.state.transport.name}.`, 'warn');
      return;
    }
    sound.playSelect();
    this.enterPhase('ROUTE');
  }

  selectRoute(routeId) {
    const r = ROUTES.find((item) => item.id === routeId);
    if (!r) return;
    this.state.route = r;
    sound.playSelect();
    this.buildCommuteWorld(r);
    this.cb.onStatsUpdate(this.getSnapshot());
  }

  startCommute() {
    // Deduct transport fare once when departing
    this.state.money = Math.max(0, this.state.money - this.state.transport.cost);
    sound.playSelect();
    this.enterPhase('COMMUTE');
    this.cb.onToast(`Departing via ${this.state.transport.name} on ${this.state.route.name}!`, 'info');
  }

  resolveActiveEvent(choiceIndex) {
    const event = this.state.activeEvent;
    if (!event) return;
    const choice = event.choices[choiceIndex];
    if (choice.requiresMoney && this.state.money < choice.requiresMoney) {
      this.cb.onToast(`Not enough money (need ₹${choice.requiresMoney}).`, 'warn');
      sound.playHit();
      return;
    }
    const result = this.eventEngine.resolveChoice(event, choiceIndex, this.state);
    this.state.timeMinutes += result.time;
    this.state.energy = clamp(this.state.energy + result.energy, 0, 100);
    this.state.money = Math.max(0, this.state.money + result.money);
    this.state.stress = clamp(this.state.stress + result.stress, 0, 100);
    this.state.activeEvent = null;
    sound.playSelect();
    this.cb.onEventResolved(result.summary);
    this.cb.onStatsUpdate(this.getSnapshot());
    this.checkFailStates();
  }

  togglePause() {
    if (!['COMMUTE', 'CAMPUS_GATE'].includes(this.state.phase)) return;
    this.paused = !this.paused;
    sound.playClick();
    this.cb.onPauseChange(this.paused);
  }

  setTouchInput(key, active) {
    if (key === 'left' && active && !this.touchInput.left && this.state.phase === 'COMMUTE' && !this.paused) {
      this.state.laneIndex = Math.max(0, this.state.laneIndex - 1);
      sound.playClick();
    }
    if (key === 'right' && active && !this.touchInput.right && this.state.phase === 'COMMUTE' && !this.paused) {
      this.state.laneIndex = Math.min(2, this.state.laneIndex + 1);
      sound.playClick();
    }
    if (key === 'jump' && active) {
      this.jump();
    }
    this.touchInput[key] = active;
  }

  checkFailStates() {
    if (this.state.timeMinutes > GAME_DEADLINE_MINUTES) {
      this.finishGame(false, 'LATE', 'Attendance closed at 9:00 AM! Try a faster route or skip the snooze.');
      return true;
    }
    if (this.state.stress >= 100) {
      this.finishGame(false, 'BURNOUT', 'Your stress hit 100%! Take safer decisions and grab calm orbs.');
      return true;
    }
    if (this.state.energy <= 0) {
      this.finishGame(false, 'EXHAUSTED', 'Out of energy before reaching campus! Grab coffee or ride the bus.');
      return true;
    }
    return false;
  }

  finishGame(won, reason, message) {
    this.state.outcome = { won, reason, message, arrivalClock: formatClock(this.state.timeMinutes) };
    this.state.scoreData = computeScore({
      won,
      timeMinutes: this.state.timeMinutes,
      energy: this.state.energy,
      money: this.state.money,
      stress: this.state.stress,
      dodges: this.state.dodges,
      hits: this.state.hits,
      prepCount: this.state.prepChoices.size,
      pickups: this.state.pickupsCollected,
    });
    if (won) sound.playVictory();
    else sound.playDefeat();
    this.enterPhase('CLASSROOM');
  }

  loop(now) {
    this.rafId = requestAnimationFrame((t) => this.loop(t));
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;

    if (!this.paused) {
      this.elapsed += dt;
      this.update(dt);
    }

    this.renderer.render(this.scene, this.camera);
  }

  update(dt) {
    const s = this.state;

    // Update ambient animations per phase
    if (s.phase === 'TITLE') {
      const angle = this.elapsed * 0.25;
      this.camera.position.set(Math.sin(angle) * 8.5, 4.2, Math.cos(angle) * 8.5);
      this.camera.lookAt(0, 1.8, 0);
      this.hero.parts.leftArm.rotation.x = Math.sin(this.elapsed * 2.2) * 0.16;
      this.hero.parts.rightArm.rotation.x = -0.5 + Math.sin(this.elapsed * 4.5) * 0.28; // waving
      this.hero.parts.rightArm.rotation.z = -0.45;
      this.sunLight.target.position.set(0, 0, 0);
    } else if (s.phase === 'BEDROOM' || s.phase === 'PREP') {
      if (this.activeSceneRefs && this.activeSceneRefs.alarmClock && !s.alarmStopped) {
        this.activeSceneRefs.alarmClock.rotation.z = Math.sin(this.elapsed * 42) * 0.22;
        this.activeSceneRefs.alarmClock.position.y = 1.12 + Math.abs(Math.sin(this.elapsed * 22)) * 0.12;
      } else if (this.activeSceneRefs && this.activeSceneRefs.alarmClock) {
        this.activeSceneRefs.alarmClock.rotation.z = 0;
        this.activeSceneRefs.alarmClock.position.y = 1.12;
      }
      if (s.happyHopTimer > 0) {
        s.happyHopTimer = Math.max(0, s.happyHopTimer - dt);
        this.playerGroup.position.y = Math.sin(s.happyHopTimer * Math.PI * 3) * 0.32;
      } else {
        this.playerGroup.position.y = 0;
      }
      const targetPos = s.phase === 'BEDROOM' ? new THREE.Vector3(-0.6, 3.6, 6.7) : new THREE.Vector3(1.8, 3.4, 5.8);
      this.camera.position.lerp(targetPos, Math.min(1, dt * 4));
      this.camera.lookAt(s.phase === 'BEDROOM' ? -0.8 : 0.6, 1.65, -2.5);
      this.hero.parts.leftArm.rotation.x = Math.sin(this.elapsed * 2) * 0.08;
      this.hero.parts.rightArm.rotation.x = -Math.sin(this.elapsed * 2) * 0.08;
    } else if (s.phase === 'TRANSPORT') {
      this.playerGroup.rotation.y = this.elapsed * 0.55;
      if (this.currentVehicleObj) {
        for (const w of this.currentVehicleObj.wheels) w.rotation.x -= dt * 3;
      }
      this.camera.position.lerp(new THREE.Vector3(0, 3.3, 9.8), Math.min(1, dt * 5));
      this.camera.lookAt(0, 0.85, 0);
    } else if (s.phase === 'ROUTE') {
      this.camera.position.lerp(new THREE.Vector3(Math.sin(this.elapsed * 0.35) * 3.5, 13.5, 14), Math.min(1, dt * 3));
      this.camera.lookAt(0, 2.0, -45);
    } else if (s.phase === 'COMMUTE') {
      if (!s.activeEvent) {
        this.updateCommute(dt);
      }
    } else if (s.phase === 'CAMPUS_GATE') {
      this.updateCampusGate(dt);
    } else if (s.phase === 'CLASSROOM') {
      this.updateClassroom(dt);
    }
  }

  updateCommute(dt) {
    const s = this.state;
    const tr = s.transport;
    const boosting = this.keys.has('ArrowUp') || this.keys.has('KeyW') || this.touchInput.boost;
    const braking = this.keys.has('ArrowDown') || this.keys.has('KeyS') || this.touchInput.brake;

    let targetSpeed = tr.baseSpeed;
    if (boosting) targetSpeed = tr.boostSpeed;
    if (braking) targetSpeed = tr.baseSpeed * 0.56;

    s.speed += (targetSpeed - s.speed) * Math.min(1, dt * 5.5);
    s.playerZ -= s.speed * dt;

    // Smooth lane steering
    const targetX = LANES[s.laneIndex];
    s.playerX += (targetX - s.playerX) * Math.min(1, dt * tr.handling);

    // Jump physics
    if (s.playerY > 0 || s.velY > 0) {
      s.playerY += s.velY * dt;
      s.velY -= 26 * dt;
      if (s.playerY <= 0) {
        s.playerY = 0;
        s.velY = 0;
      }
    }

    s.progress = clamp(Math.abs(s.playerZ) / s.route.distance, 0, 1);

    // Time, Energy, Stress progression
    const speedFactor = s.speed / tr.baseSpeed;
    const timeRate = tr.simMinPerSec / (boosting ? 1.18 : braking ? 0.72 : 1.0);
    s.timeMinutes += timeRate * dt;
    s.energy = clamp(s.energy - tr.energyPerSec * (boosting ? 1.55 : braking ? 0.55 : 1.0) * dt, 0, 100);
    s.stress = clamp(s.stress + tr.stressPerSec * (boosting ? 1.35 : braking ? 0.45 : 0.9) * dt, 0, 100);

    // Mood expression
    this.hero.setMood(s.stress > 65 || s.timeMinutes >= GAME_DEADLINE_MINUTES - 10 ? 'panic' : 'happy');

    // Player transform & animation
    this.playerGroup.position.set(s.playerX, s.playerY, s.playerZ);
    const tilt = (targetX - s.playerX) * 0.06;
    this.playerGroup.rotation.z = tilt;

    const animFreq = 6 + s.speed * 0.25;
    if (tr.id === 'walk') {
      this.hero.parts.leftLeg.rotation.x = Math.sin(this.elapsed * animFreq) * 0.72;
      this.hero.parts.rightLeg.rotation.x = -Math.sin(this.elapsed * animFreq) * 0.72;
      this.hero.parts.leftArm.rotation.x = -Math.sin(this.elapsed * animFreq) * 0.65;
      this.hero.parts.rightArm.rotation.x = Math.sin(this.elapsed * animFreq) * 0.65;
      this.hero.parts.rightArm.rotation.z = 0;
    } else if (tr.id === 'bike') {
      this.hero.parts.leftLeg.rotation.x = Math.sin(this.elapsed * animFreq) * 0.42;
      this.hero.parts.rightLeg.rotation.x = -Math.sin(this.elapsed * animFreq) * 0.42;
      this.hero.parts.leftArm.rotation.x = -0.65;
      this.hero.parts.rightArm.rotation.x = -0.65;
    }

    if (this.currentVehicleObj) {
      for (const w of this.currentVehicleObj.wheels) {
        w.rotation.x -= dt * s.speed * 0.42;
      }
    }

    // Subtle wobble during brief invulnerability instead of hiding the character
    this.playerGroup.visible = true;
    if (s.invulnTimer > 0) {
      s.invulnTimer = Math.max(0, s.invulnTimer - dt);
      this.playerGroup.rotation.z = tilt + Math.sin(this.elapsed * 32) * 0.08;
    }
    if (s.shakeTimer > 0) s.shakeTimer = Math.max(0, s.shakeTimer - dt);

    // Move obstacles and run AABB collision detection
    for (const obs of this.obstacles) {
      if (obs.speed > 0 && obs.z > s.playerZ - 140 && obs.z < s.playerZ + 20) {
        obs.z += obs.speed * dt * 0.45; // slight oncoming/slow traffic motion
        obs.mesh.position.z = obs.z;
      }

      if (!obs.dodged && obs.z > s.playerZ + 3.2) {
        obs.dodged = true;
        s.dodges++;
      }

      const dx = Math.abs(obs.x - s.playerX);
      const dz = Math.abs(obs.z - s.playerZ);
      const hitX = dx < obs.halfX + tr.hitRadiusX;
      const hitZ = dz < obs.halfZ + tr.hitHalfZ;
      const clearedByJump = obs.jumpable && s.playerY >= Math.min(0.75, obs.height);

      if (hitX && hitZ && !clearedByJump && s.invulnTimer <= 0) {
        obs.dodged = true;
        s.hits++;
        s.invulnTimer = 1.35;
        s.shakeTimer = 0.35;
        s.speed *= 0.48;
        s.energy = clamp(s.energy - (obs.kind === 'puddle' ? 4 : 7), 0, 100);
        s.stress = clamp(s.stress + (obs.kind === 'puddle' ? 7 : 10), 0, 100);
        s.timeMinutes += obs.kind === 'puddle' ? 1.0 : 1.5;
        sound.playHit();
        this.cb.onToast(
          obs.kind === 'puddle' ? 'Splash! Lost time & energy (+1 min)' : `Bump! Traffic obstacle (+1.5 min, +10 Stress)`,
          'warn'
        );
      }
    }

    // Animate & check pickups
    for (const p of this.pickups) {
      if (p.collected) continue;
      p.mesh.rotation.y += dt * 2.2;
      const dx = Math.abs(p.x - s.playerX);
      const dz = Math.abs(p.z - s.playerZ);
      if (dx < 1.35 && dz < 1.55) {
        p.collected = true;
        p.mesh.visible = false;
        s.pickupsCollected++;
        sound.playPickup();
        if (p.kind === 'energy') {
          s.energy = clamp(s.energy + 18, 0, 100);
          s.stress = clamp(s.stress - 6, 0, 100);
          this.cb.onToast('☕ Chai Pickup! +18 Energy, -6 Stress', 'good');
        } else if (p.kind === 'coin') {
          s.money += 25;
          this.cb.onToast('🪙 Bonus Allowance! +₹25', 'good');
        } else {
          s.stress = clamp(s.stress - 16, 0, 100);
          this.cb.onToast('😌 Deep Breath! -16 Stress', 'info');
        }
      }
    }

    // Update trailing camera
    const shakeX = s.shakeTimer > 0 ? (Math.random() - 0.5) * 0.45 : 0;
    const shakeY = s.shakeTimer > 0 ? (Math.random() - 0.5) * 0.3 : 0;
    this.camera.position.lerp(
      new THREE.Vector3(s.playerX * 0.55 + shakeX, 5.2 + shakeY, s.playerZ + 11.4),
      Math.min(1, dt * 7)
    );
    this.camera.lookAt(s.playerX * 0.4, 1.8, s.playerZ - 12);
    this.sunLight.position.set(s.playerX + 20, 34, s.playerZ + 18);
    this.sunLight.target.position.set(s.playerX, 0, s.playerZ - 15);

    // Trigger rule-based unexpected events
    const evt = this.eventEngine.checkTrigger(s.progress, s);
    if (evt) {
      s.activeEvent = evt;
      sound.playEvent();
      this.cb.onEventTriggered(evt, this.getSnapshot());
      return;
    }

    // Check failure conditions
    if (this.checkFailStates()) return;

    // Check arrival at college gate!
    if (s.progress >= 1) {
      this.enterPhase('CAMPUS_GATE');
      return;
    }

    this.cb.onStatsUpdate(this.getSnapshot());
  }

  updateCampusGate(dt) {
    const s = this.state;
    s.gateTimer += dt;
    s.playerZ -= 9.5 * dt;
    this.playerGroup.position.set(0, 0, s.playerZ);
    this.hero.parts.leftLeg.rotation.x = Math.sin(this.elapsed * 10) * 0.65;
    this.hero.parts.rightLeg.rotation.x = -Math.sin(this.elapsed * 10) * 0.65;
    this.hero.parts.leftArm.rotation.x = -Math.sin(this.elapsed * 10) * 0.55;
    this.hero.parts.rightArm.rotation.x = Math.sin(this.elapsed * 10) * 0.55;

    this.camera.position.lerp(new THREE.Vector3(4.5, 4.8, s.playerZ + 12.5), Math.min(1, dt * 4));
    this.camera.lookAt(0, 3.6, -s.route.distance - 8);

    if (this.activeSceneRefs && this.activeSceneRefs.npcs) {
      this.activeSceneRefs.npcs.forEach((npc, i) => {
        npc.root.position.z -= (3.2 + (i % 2) * 0.7) * dt;
        npc.parts.leftLeg.rotation.x = Math.sin(this.elapsed * 9 + i) * 0.55;
        npc.parts.rightLeg.rotation.x = -Math.sin(this.elapsed * 9 + i) * 0.55;
      });
    }

    if (s.gateTimer >= 3.2) {
      const won = s.timeMinutes <= GAME_DEADLINE_MINUTES && s.energy > 0 && s.stress < 100;
      this.finishGame(
        won,
        won ? 'ON_TIME' : 'LATE',
        won
          ? `Made it to Room 204 at ${formatClock(s.timeMinutes)}! Attendance marked PRESENT.`
          : 'Just missed the 9:00 AM attendance cutoff!'
      );
    }
  }

  updateClassroom(dt) {
    const s = this.state;
    s.classroomTimer += dt;
    const won = s.outcome && s.outcome.won;
    this.camera.position.lerp(new THREE.Vector3(2.8, 3.4, 7.6), Math.min(1, dt * 3));
    this.camera.lookAt(0, 2.2, -4.5);

    if (won) {
      this.hero.parts.leftArm.rotation.z = 0.5 + Math.sin(this.elapsed * 7) * 0.25;
      this.hero.parts.rightArm.rotation.z = -0.5 - Math.sin(this.elapsed * 7) * 0.25;
      this.playerGroup.position.y = Math.abs(Math.sin(this.elapsed * 5.2)) * 0.22;
    } else {
      this.hero.parts.head.rotation.x = 0.28;
      this.hero.parts.leftArm.rotation.x = 0.1;
      this.hero.parts.rightArm.rotation.x = 0.1;
    }

    if (!s.resultShown && s.classroomTimer >= 1.8) {
      s.resultShown = true;
      this.cb.onShowResult(this.getSnapshot());
    }
  }

  getSnapshot() {
    const s = this.state;
    return {
      phase: s.phase,
      paused: this.paused,
      timeMinutes: s.timeMinutes,
      clockText: formatClock(s.timeMinutes),
      minutesLeft: Math.max(0, Math.round(GAME_DEADLINE_MINUTES - s.timeMinutes)),
      energy: Math.round(s.energy),
      money: Math.round(s.money),
      stress: Math.round(s.stress),
      progress: s.progress,
      speedKmh: Math.round(s.speed * 1.1),
      prepChoices: Array.from(s.prepChoices),
      transport: s.transport,
      route: s.route,
      dodges: s.dodges,
      hits: s.hits,
      pickupsCollected: s.pickupsCollected,
      activeEvent: s.activeEvent,
      eventHistory: this.eventEngine.history,
      outcome: s.outcome,
      scoreData: s.scoreData,
      muted: sound.muted,
      laneIndex: s.laneIndex,
    };
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    sound.stopAlarm();
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    this.renderer.dispose();
  }
}
