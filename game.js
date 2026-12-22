// ============================================================================
// THE 9 AM SURVIVAL CHALLENGE — Active Subway Surfers Gameplay Redesign
// Exact Flow:
//   START -> BEDROOM (WAKE UP) -> BRUSH (Interact -> Complete -> Continue)
//   -> BATH -> DRESS -> BREAKFAST -> TRANSPORT (Bicycle/Bus/Auto)
//   -> ROUTE -> BOARDING -> ACTIVE 3-LANE SUBWAY SURFERS CITY GAMEPLAY
//   -> SCHOOL GATE -> CLASSROOM -> SIT DOWN -> ON-TIME/LATE RESULT
// ============================================================================

(() => {
  'use strict';

  const ACTIVITY_ORDER = ['brush', 'bath', 'ready', 'breakfast'];

  const TASKS = {
    brush: {
      id: 'brush', label: 'Brush', room: 'restroom', minutes: 5,
      energyDelta: 0, stressDelta: -2, requiredClicks: 3,
      enterHint: 'Click "Brush" on the side panel to go to the restroom!',
      actionHint: 'Tap "BRUSH TEETH!" (or tap the washbasin) to finish brushing!',
      actionBtn: '🪥 BRUSH TEETH!',
      doneMsg: 'Brush Completed ✓ (+5 min) — Click Continue!'
    },
    bath: {
      id: 'bath', label: 'Bath', room: 'bathroom', minutes: 10,
      energyDelta: 5, stressDelta: -5, requiredClicks: 3,
      enterHint: 'Click "Bath" on the side panel to enter the bathroom!',
      actionHint: 'Tap "SCRUB & RINSE!" (or tap the shower) to finish bathing!',
      actionBtn: '🚿 SCRUB & RINSE!',
      doneMsg: 'Bath Completed ✓ (+10 min) — Click Continue!'
    },
    ready: {
      id: 'ready', label: 'Dress', room: 'bedroom', minutes: 8,
      energyDelta: 0, stressDelta: -3, requiredClicks: 3,
      enterHint: 'Click "Dress" on the side panel to go to the cupboard!',
      actionHint: 'Tap "CHANGE CLOTHES!" (or tap the cupboard) to put on your uniform!',
      actionBtn: '👕 CHANGE CLOTHES!',
      doneMsg: 'Dress Completed ✓ (+8 min) — Click Continue!'
    },
    breakfast: {
      id: 'breakfast', label: 'Breakfast', room: 'kitchen', minutes: 10,
      energyDelta: 20, stressDelta: -8, requiredClicks: 3,
      enterHint: 'Click "Breakfast" on the side panel to walk to the dining room!',
      actionHint: 'Tap "EAT BREAKFAST!" (or tap the plate) to eat & restore energy!',
      actionBtn: '🍳 EAT BREAKFAST!',
      doneMsg: 'Breakfast Completed ✓ (+10 min, Energy +20%) — Click Continue!'
    }
  };

  // ALL 3 transports feature ACTIVE 3-lane Subway Surfers-style player control!
  const TRANSPORTS = [
    {
      id: 'bicycle', name: 'BICYCLE', cost: 10, baseMinutes: 17, energyDrainRate: 0.68,
      estEnergyLabel: 'Medium (-16%)', speed: 1.0, agility: 12.2,
      roleBadge: 'YOU RIDE', desc: 'Agile lane steering, jump & duck!', runnerEmoji: '🚲'
    },
    {
      id: 'bus', name: 'BUS', cost: 15, baseMinutes: 15, energyDrainRate: 0.28,
      estEnergyLabel: 'Low (-8%)', speed: 1.08, agility: 9.6,
      roleBadge: 'GUIDE DRIVER', desc: 'Actively guide lanes, dodge & avoid delays!', runnerEmoji: '🚌'
    },
    {
      id: 'auto', name: 'AUTO', cost: 50, baseMinutes: 11, energyDrainRate: 0.20,
      estEnergyLabel: 'Very Low (-5%)', speed: 1.24, agility: 11.4,
      roleBadge: 'GUIDE DRIVER', desc: 'Fast lane-dodging ride through city traffic!', runnerEmoji: '🛺'
    }
  ];

  const ROUTES = [
    {
      id: 'main', name: 'MAIN ROAD', distanceKm: 2.5, distMeters: 940,
      traffic: 'Heavy Traffic', tagColor: '#ef4444', timeMult: 1.08,
      obstaclesText: 'Cars, Buses, Signals, Roadblocks', spawnRate: 0.96
    },
    {
      id: 'back', name: 'BACK ROAD', distanceKm: 3.8, distMeters: 1200,
      traffic: 'Low Traffic', tagColor: '#10b981', timeMult: 1.24,
      obstaclesText: 'Potholes, Cones, Parked Cars', spawnRate: 1.32
    },
    {
      id: 'market', name: 'MARKET ROAD', distanceKm: 3.1, distMeters: 1060,
      traffic: 'Moderate + Crowded', tagColor: '#f59e0b', timeMult: 1.14,
      obstaclesText: 'Pedestrians, Puddles, Autos, Cones', spawnRate: 1.04
    }
  ];

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;

  const dom = {
    topControls: document.getElementById('top-controls'),
    btnMute: document.getElementById('btn-mute'),
    btnPause: document.getElementById('btn-pause'),
    btnStart: document.getElementById('btn-start'),
    btnWake: document.getElementById('btn-wake-up'),
    bedroomClock: document.getElementById('bedroom-clock'),
    tasksClock: document.getElementById('tasks-clock'),
    tasksLives: document.getElementById('tasks-lives'),
    tasksEnergy: document.getElementById('tasks-energy'),
    tasksMoney: document.getElementById('tasks-money'),
    tasksStress: document.getElementById('tasks-stress'),
    activityInstruction: document.getElementById('activity-instruction'),
    activityProgressWrap: document.getElementById('activity-progress-wrap'),
    activityProgressFill: document.getElementById('activity-progress-fill'),
    activityProgressPct: document.getElementById('activity-progress-pct'),
    btnActivityInteract: document.getElementById('btn-activity-interact'),
    btnActivitySkip: document.getElementById('btn-activity-skip'),
    btnTasksContinue: document.getElementById('btn-tasks-continue'),
    taskToast: document.getElementById('task-toast'),
    transportClock: document.getElementById('transport-clock'),
    transportEnergy: document.getElementById('transport-energy'),
    transportMoney: document.getElementById('transport-money'),
    transportStress: document.getElementById('transport-stress'),
    transportGrid: document.getElementById('transport-grid'),
    transportDetail: document.getElementById('transport-detail'),
    btnConfirmTransport: document.getElementById('btn-confirm-transport'),
    routeClock: document.getElementById('route-clock'),
    routeEnergy: document.getElementById('route-energy'),
    routeMoney: document.getElementById('route-money'),
    routeStress: document.getElementById('route-stress'),
    routeCards: document.getElementById('route-cards'),
    btnConfirmRoute: document.getElementById('btn-confirm-route'),
    boardingCaption: document.getElementById('boarding-caption'),
    hudClock: document.getElementById('hud-clock'),
    hudLives: document.getElementById('hud-lives'),
    hudMoney: document.getElementById('hud-money'),
    hudCoins: document.getElementById('hud-coins'),
    hudShield: document.getElementById('hud-shield'),
    barEnergy: document.getElementById('bar-energy'),
    valEnergy: document.getElementById('val-energy'),
    barStress: document.getElementById('bar-stress'),
    valStress: document.getElementById('val-stress'),
    progFill: document.getElementById('prog-fill'),
    progRunner: document.getElementById('prog-runner'),
    rideDecision: document.getElementById('ride-decision'),
    decisionText: document.getElementById('decision-text'),
    btnDecA: document.getElementById('btn-dec-a'),
    btnDecB: document.getElementById('btn-dec-b'),
    bikeSpeedControls: document.getElementById('bike-speed-controls'),
    btnSpeedSlow: document.getElementById('btn-speed-slow'),
    btnSpeedFast: document.getElementById('btn-speed-fast'),
    controlsHint: document.getElementById('controls-hint'),
    feedbackPopup: document.getElementById('feedback-popup'),
    pauseOverlay: document.getElementById('pause-overlay'),
    btnResume: document.getElementById('btn-resume'),
    btnPauseHome: document.getElementById('btn-pause-home'),
    arrivalBanner: document.getElementById('arrival-banner'),
    arrivalBadge: document.getElementById('arrival-badge'),
    arrivalTimeText: document.getElementById('arrival-time-text'),
    arrivalStepCaption: document.getElementById('arrival-step-caption'),
    arrivalFooter: document.getElementById('arrival-footer'),
    btnSeeResults: document.getElementById('btn-see-results'),
    resOutcome: document.getElementById('res-outcome'),
    resScore: document.getElementById('res-score'),
    resBest: document.getElementById('res-best'),
    rewardsBreakdown: document.getElementById('rewards-breakdown'),
    resultsGrid: document.getElementById('results-grid'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    btnGameoverPlayAgain: document.getElementById('btn-gameover-play-again')
  };

  const sceneEls = {
    start: document.getElementById('scene-start'),
    bedroom: document.getElementById('scene-bedroom'),
    tasks: document.getElementById('scene-tasks'),
    transport: document.getElementById('scene-transport'),
    route: document.getElementById('scene-route'),
    boarding: document.getElementById('scene-boarding'),
    gameplay: document.getElementById('scene-gameplay'),
    gameover: document.getElementById('scene-gameover'),
    arrival: document.getElementById('scene-arrival'),
    results: document.getElementById('scene-results')
  };

  let globalTime = 0;
  let lastFrame = performance.now();
  let state = createFreshState();
  let bedroomHitboxes = null;
  let routeMapPaths = null;
  let transportCanvases = [];

  function createFreshState() {
    return {
      scene: 'start',
      paused: false,
      minutesPast8: 0,
      energy: 100,
      money: 100,
      moneySpent: 0,
      stress: 0,
      coins: 0,
      lives: 2,
      maxLives: 2,
      obstaclesHit: 0,
      obstaclesDodged: 0,
      // Scene 1
      alarmRinging: false,
      waking: false,
      wakeProgress: 0,
      // Scene 2 — STRICT SEQUENTIAL INTERACTIVE ACTIVITIES!
      activityIndex: 0,        // 0=brush, 1=bath, 2=ready, 3=breakfast
      activityPhase: 'select', // 'select' | 'walking' | 'interact' | 'completed'
      activityWalkTimer: 0,
      activityClicks: 0,
      activityPulseTimer: 0,
      completedTasks: [],
      skippedTasks: [],
      currentRoom: 'bedroom',
      isDressed: false,
      // Scene 3 & 4
      selectedTransportId: null,
      selectedRouteId: null,
      // Scene 3.5 — Boarding animation
      boardingTimer: 0,
      boardingDuration: 3.1,
      // Scene 5 — Active 3-Lane Subway Surfers Gameplay (for ALL transports!)
      scrollDist: 0,
      distanceTraveled: 0,
      distanceGoal: 1000,
      userSpeedBias: 1.0,
      targetLane: 0,
      lanePos: 0,
      laneTilt: 0,
      jumpHeight: 0,
      jumpVel: 0,
      isSliding: false,
      slideTimer: 0,
      hasShield: false,
      hitInvuln: 0,
      shakeTimer: 0,
      shakeMag: 0,
      slowdownTimer: 0,
      entities: [],
      particles: [],
      spawnTimer: 1.15,
      coinSpawnTimer: 0.75,
      lastFeedbackAt: -10,
      cleanDodgeStreak: 0,
      shownAlmostThere: false,
      shownRunningLate: false,
      shownHurryUp: false,
      popupTimer: 0,
      // Optional quick decision event mid-ride for Bus & Auto (in addition to active lane steering!)
      eventTriggered: false,
      activeDecision: null,
      // Scene 6 — SCHOOL Gate -> Classroom -> Sit Down -> Result
      arrivalTimer: 0,
      arrivalStage: 'gate',
      outcome: 'on_time',
      gameOverActive: false,
      arrivalMinutesPast8: 0,
      finalScore: 0,
      highScore: readHighScore()
    };
  }

  function readHighScore() {
    try { return parseInt(localStorage.getItem('survival9am_highscore') || '0', 10) || 0; } catch (_) { return 0; }
  }
  function saveHighScore(val) {
    try {
      const prev = readHighScore();
      if (val > prev) { localStorage.setItem('survival9am_highscore', String(val)); return val; }
      return prev;
    } catch (_) { return val; }
  }

  function formatClock(minsPast8) {
    const total = Math.max(0, Math.round(minsPast8));
    const totalMin = 8 * 60 + total;
    const h24 = Math.floor(totalMin / 60) % 24;
    const m = totalMin % 60;
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
  }

  function getSelectedTransport() {
    return TRANSPORTS.find((t) => t.id === state.selectedTransportId) || TRANSPORTS[0];
  }
  function getSelectedRoute() {
    return ROUTES.find((r) => r.id === state.selectedRouteId) || ROUTES[0];
  }
  function getCurrentActivityId() {
    return ACTIVITY_ORDER[state.activityIndex] || null;
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function estimateTravelMinutes(tr, rt) { return Math.round(tr.baseMinutes * rt.timeMult); }

  function handleResize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', handleResize);
  handleResize();

  // ---- SCENE SWITCHING ----
  function setScene(name) {
    state.scene = name;
    Object.entries(sceneEls).forEach(([k, el]) => {
      el.classList.toggle('hidden', k !== name);
      el.classList.toggle('active', k === name);
    });
    dom.topControls.classList.toggle('hidden', name === 'start');
    dom.btnPause.classList.toggle('hidden', name !== 'gameplay');
    dom.pauseOverlay.classList.add('hidden');
    dom.rideDecision.classList.add('hidden');
    state.paused = false;

    if (name === 'start') {
      window.soundEngine.stopAlarm();
      window.soundEngine.stopMorningAmbience();
    } else if (name === 'bedroom') {
      updateMuteIcon();
      dom.bedroomClock.textContent = formatClock(state.minutesPast8);
      dom.btnWake.classList.remove('hidden');
      dom.bedroomClock.classList.add('alarm-pulse');
      state.alarmRinging = true;
      window.soundEngine.startAlarm();
    } else if (name === 'tasks') {
      window.soundEngine.stopAlarm();
      window.soundEngine.startMorningAmbience();
      syncAllHUDs();
      syncActivityUI();
    } else if (name === 'transport') {
      syncAllHUDs();
      renderTransportCards();
    } else if (name === 'route') {
      syncAllHUDs();
      renderRouteCards();
    } else if (name === 'boarding') {
      state.boardingTimer = 0;
      const tr = getSelectedTransport();
      dom.boardingCaption.textContent = tr.id === 'bicycle'
        ? 'Walking to parked bicycle...'
        : tr.id === 'bus'
          ? 'Bus arriving at Bus Stop...'
          : 'Walking to Auto-Rickshaw...';
    } else if (name === 'gameplay') {
      const tr = getSelectedTransport();
      dom.progRunner.textContent = tr.runnerEmoji;
      dom.bikeSpeedControls.classList.remove('hidden');
      const roleTip = tr.id === 'bicycle' ? 'Steer Bicycle' : `Guide ${tr.name} Driver`;
      dom.controlsHint.innerHTML = `<span>← / → / A / D</span> ${roleTip} &nbsp;•&nbsp; <span>↑ / W / SPACE</span> Jump &nbsp;•&nbsp; <span>↓ / S</span> Slide`;
      syncAllHUDs();
    }
  }

  function updateMuteIcon() {
    dom.btnMute.textContent = window.soundEngine.muted ? '🔇' : '🔊';
  }

  function syncAllHUDs() {
    const timeStr = formatClock(state.minutesPast8);
    const energyInt = Math.round(clamp(state.energy, 0, 100));
    const stressInt = Math.round(clamp(state.stress, 0, 100));
    const moneyInt = Math.round(state.money);
    const hearts = '❤️'.repeat(Math.max(0, state.lives)) + '🖤'.repeat(Math.max(0, state.maxLives - state.lives));

    [dom.tasksClock, dom.transportClock, dom.routeClock, dom.hudClock].forEach((el) => {
      el.textContent = timeStr;
      el.classList.toggle('warn', state.minutesPast8 >= 45 && state.minutesPast8 < 55);
      el.classList.toggle('danger', state.minutesPast8 >= 55);
    });

    if (dom.tasksLives) dom.tasksLives.textContent = hearts;
    dom.hudLives.textContent = hearts;

    dom.tasksEnergy.textContent = energyInt;
    dom.transportEnergy.textContent = energyInt;
    dom.routeEnergy.textContent = energyInt;
    dom.tasksMoney.textContent = moneyInt;
    dom.transportMoney.textContent = moneyInt;
    dom.routeMoney.textContent = moneyInt;
    dom.hudMoney.textContent = moneyInt;
    dom.tasksStress.textContent = stressInt;
    dom.transportStress.textContent = stressInt;
    dom.routeStress.textContent = stressInt;
    dom.hudCoins.textContent = state.coins;
    dom.hudShield.classList.toggle('hidden', !state.hasShield);

    dom.barEnergy.style.width = `${energyInt}%`;
    dom.barEnergy.classList.toggle('low', energyInt < 28);
    dom.valEnergy.textContent = `${energyInt}%`;
    dom.barStress.style.width = `${stressInt}%`;
    dom.valStress.textContent = `${stressInt}%`;

    const pct = clamp((state.distanceTraveled / Math.max(1, state.distanceGoal)) * 100, 0, 100);
    dom.progFill.style.width = `${pct}%`;
    dom.progRunner.style.left = `${pct}%`;
  }

  function showPopup(message, kind = 'warn', duration = 2.0) {
    dom.feedbackPopup.textContent = message;
    dom.feedbackPopup.className = `feedback-popup ${kind}`;
    state.popupTimer = duration;
    state.lastFeedbackAt = globalTime;
  }

  function showTaskToast(message) {
    dom.taskToast.textContent = message;
    dom.taskToast.classList.remove('hidden');
    clearTimeout(showTaskToast._t);
    showTaskToast._t = setTimeout(() => dom.taskToast.classList.add('hidden'), 2000);
  }

  // ---- SCENE 1: START -> BEDROOM & CONTINUOUS ALARM ----
  dom.btnStart.addEventListener('click', () => {
    window.soundEngine.ensureContext();
    window.soundEngine.playConfirm();
    state = createFreshState();
    setScene('bedroom');
  });

  function triggerWakeUp() {
    if (state.scene !== 'bedroom' || state.waking) return;
    state.waking = true;
    state.alarmRinging = false;
    state.wakeProgress = 0.05;
    window.soundEngine.stopAlarm();
    dom.btnWake.classList.add('hidden');
    dom.bedroomClock.classList.remove('alarm-pulse');
  }
  dom.btnWake.addEventListener('click', triggerWakeUp);

  // ---- SCENE 2: STRICT SEQUENTIAL INTERACTIVE SIDE PANEL ----
  function syncActivityUI() {
    const curId = getCurrentActivityId();
    const curTask = curId ? TASKS[curId] : null;

    document.querySelectorAll('.side-task-btn').forEach((btn) => {
      const id = btn.dataset.task;
      const idx = ACTIVITY_ORDER.indexOf(id);
      const isDone = state.completedTasks.includes(id);
      const isSkipped = state.skippedTasks.includes(id);
      const isCurrent = idx === state.activityIndex;
      const isLocked = idx > state.activityIndex;

      btn.classList.toggle('completed', isDone);
      btn.classList.toggle('skipped', isSkipped);
      btn.classList.toggle('current', isCurrent);
      btn.classList.toggle('locked', isLocked);
      btn.disabled = !isCurrent || state.activityPhase !== 'select';

      const statusEl = btn.querySelector('.side-status');
      if (statusEl) {
        statusEl.textContent = isDone ? '✓ DONE' : isSkipped ? 'SKIPPED' : isCurrent ? 'ACTIVE' : '🔒 LOCKED';
      }
    });

    if (!curTask) {
      dom.activityInstruction.textContent = 'All morning activities reviewed! Ready to go!';
      dom.activityProgressWrap.classList.add('hidden');
      dom.btnActivityInteract.classList.add('hidden');
      dom.btnActivitySkip.classList.add('hidden');
      dom.btnTasksContinue.classList.remove('hidden');
      return;
    }

    if (state.activityPhase === 'select') {
      dom.activityInstruction.textContent = curTask.enterHint + ' (Or press SKIP)';
      dom.activityProgressWrap.classList.add('hidden');
      dom.btnActivityInteract.classList.add('hidden');
      dom.btnActivitySkip.classList.remove('hidden');
      dom.btnTasksContinue.classList.add('hidden');
    } else if (state.activityPhase === 'walking') {
      dom.activityInstruction.textContent = `Walking to ${curTask.room === 'bedroom' ? 'cupboard' : curTask.room}...`;
      dom.activityProgressWrap.classList.add('hidden');
      dom.btnActivityInteract.classList.add('hidden');
      dom.btnActivitySkip.classList.remove('hidden');
      dom.btnTasksContinue.classList.add('hidden');
    } else if (state.activityPhase === 'interact') {
      const pct = Math.round((state.activityClicks / curTask.requiredClicks) * 100);
      dom.activityInstruction.textContent = curTask.actionHint;
      dom.activityProgressWrap.classList.remove('hidden');
      dom.activityProgressFill.style.width = `${pct}%`;
      dom.activityProgressPct.textContent = `${pct}%`;
      dom.btnActivityInteract.textContent = `${curTask.actionBtn} (${state.activityClicks}/${curTask.requiredClicks})`;
      dom.btnActivityInteract.classList.remove('hidden');
      dom.btnActivitySkip.classList.remove('hidden');
      dom.btnTasksContinue.classList.add('hidden');
    } else if (state.activityPhase === 'completed') {
      dom.activityInstruction.textContent = curTask.doneMsg;
      dom.activityProgressWrap.classList.remove('hidden');
      dom.activityProgressFill.style.width = '100%';
      dom.activityProgressPct.textContent = '100%';
      dom.btnActivityInteract.classList.add('hidden');
      dom.btnActivitySkip.classList.add('hidden');
      dom.btnTasksContinue.classList.remove('hidden');
    }
  }

  // Click current activity button in SIDE panel to walk into its room!
  document.querySelectorAll('.side-task-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.task;
      if (id !== getCurrentActivityId() || state.activityPhase !== 'select') return;
      const task = TASKS[id];
      state.currentRoom = task.room;
      state.activityPhase = 'walking';
      state.activityWalkTimer = 0;
      state.activityClicks = 0;
      window.soundEngine.playClick(580);
      syncActivityUI();
    });
  });

  // Interact with current activity (button click OR canvas click!) — NEVER auto-completes!
  function performActivityInteraction() {
    if (state.scene !== 'tasks' || state.activityPhase !== 'interact') return;
    const id = getCurrentActivityId();
    const task = TASKS[id];
    if (!task) return;

    state.activityClicks++;
    state.activityPulseTimer = 0.72;
    window.soundEngine.playTaskSound(id);

    if (state.activityClicks >= task.requiredClicks) {
      state.completedTasks.push(id);
      state.minutesPast8 += task.minutes;
      state.energy = clamp(state.energy + task.energyDelta, 0, 100);
      state.stress = clamp(state.stress + task.stressDelta, 0, 100);
      if (id === 'ready') state.isDressed = true;
      state.activityPhase = 'completed';
      window.soundEngine.playConfirm();
      showTaskToast(`${task.label} Completed ✓`);
      syncAllHUDs();
    } else {
      window.soundEngine.playClick(640 + state.activityClicks * 60);
    }
    syncActivityUI();
  }

  dom.btnActivityInteract.addEventListener('click', performActivityInteraction);

  // Skip current activity (never grants completion checkmark or reward points!)
  function skipCurrentActivity() {
    if (state.scene !== 'tasks' || state.activityPhase === 'completed') return;
    const id = getCurrentActivityId();
    if (!id) return;
    if (!state.skippedTasks.includes(id) && !state.completedTasks.includes(id)) {
      state.skippedTasks.push(id);
    }
    window.soundEngine.playClick(460);
    showTaskToast(`${TASKS[id].label} skipped`);
    state.activityClicks = 0;
    state.activityPulseTimer = 0;

    if (state.activityIndex < ACTIVITY_ORDER.length - 1) {
      state.activityIndex++;
      state.activityPhase = 'select';
      state.currentRoom = 'bedroom';
      syncActivityUI();
    } else {
      // All 4 activities handled (completed or skipped) -> Transport Selection!
      setScene('transport');
    }
  }
  dom.btnActivitySkip.addEventListener('click', skipCurrentActivity);

  // Continue button advances after completed activity
  dom.btnTasksContinue.addEventListener('click', () => {
    if (state.activityPhase !== 'completed' && state.activityIndex < ACTIVITY_ORDER.length) return;
    window.soundEngine.playConfirm();
    if (state.activityIndex < ACTIVITY_ORDER.length - 1) {
      state.activityIndex++;
      state.activityPhase = 'select';
      state.activityClicks = 0;
      state.activityPulseTimer = 0;
      syncActivityUI();
    } else {
      setScene('transport');
    }
  });

  // Canvas clicks (Wake-up alarm/bed, Activity room object, Route map road curves)
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    if (state.scene === 'bedroom' && state.alarmRinging && bedroomHitboxes) {
      const a = bedroomHitboxes.alarmHitbox;
      const b = bedroomHitboxes.bedHitbox;
      if (Math.hypot(cx - a.x, cy - a.y) <= a.r + 16 || (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h)) {
        triggerWakeUp();
      }
    } else if (state.scene === 'tasks' && state.activityPhase === 'interact') {
      // Clicking the washbasin / shower / cupboard / breakfast table area directly also interacts!
      if (cx < viewW - 170 && cy > 80 && cy < viewH - 120) {
        performActivityInteraction();
      }
    } else if (state.scene === 'route' && routeMapPaths) {
      let bestId = null, bestDist = 44;
      Object.entries(routeMapPaths).forEach(([id, pts]) => {
        for (let i = 0; i <= 24; i++) {
          const u = i / 24, mt = 1 - u;
          const px = mt*mt*mt*pts[0].x + 3*mt*mt*u*pts[1].x + 3*mt*u*u*pts[2].x + u*u*u*pts[3].x;
          const py = mt*mt*mt*pts[0].y + 3*mt*mt*u*pts[1].y + 3*mt*u*u*pts[2].y + u*u*u*pts[3].y;
          const d = Math.hypot(cx - px, cy - py);
          if (d < bestDist) { bestDist = d; bestId = id; }
        }
      });
      if (bestId) selectRoute(bestId);
    }
  });

  // ---- SCENE 3: TRANSPORT SELECTION ----
  function renderTransportCards() {
    dom.transportGrid.innerHTML = '';
    transportCanvases = [];
    TRANSPORTS.forEach((tr) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'transport-card' + (state.selectedTransportId === tr.id ? ' selected' : '');
      card.dataset.transport = tr.id;
      card.innerHTML = `
        <canvas width="170" height="106"></canvas>
        <span class="transport-name">${tr.name}</span>
        <span class="transport-cost">₹${tr.cost} • ${tr.roleBadge}</span>
      `;
      transportCanvases.push({ id: tr.id, canvas: card.querySelector('canvas') });
      card.addEventListener('click', () => {
        window.soundEngine.playClick(540);
        state.selectedTransportId = tr.id;
        updateTransportSelectionUI();
      });
      dom.transportGrid.appendChild(card);
    });
    updateTransportSelectionUI();
  }

  function updateTransportSelectionUI() {
    document.querySelectorAll('.transport-card').forEach((c) => {
      c.classList.toggle('selected', c.dataset.transport === state.selectedTransportId);
    });
    const tr = TRANSPORTS.find((t) => t.id === state.selectedTransportId);
    if (!tr) {
      dom.transportDetail.innerHTML = '<span>Select Bicycle, Bus, or Auto to view details.</span>';
      dom.btnConfirmTransport.disabled = true;
    } else {
      dom.transportDetail.innerHTML = `
        <span>⏱ Est. Time: <b>~${tr.baseMinutes} min</b></span>
        <span>💰 Cost: <b>₹${tr.cost}</b></span>
        <span>⚡ Energy: <b>${tr.estEnergyLabel}</b></span>
        <span>🎮 ${tr.desc}</span>
      `;
      dom.btnConfirmTransport.disabled = false;
    }
  }

  dom.btnConfirmTransport.addEventListener('click', () => {
    if (!state.selectedTransportId) return;
    const tr = getSelectedTransport();
    state.money = Math.max(0, state.money - tr.cost);
    state.moneySpent += tr.cost;
    window.soundEngine.playConfirm();
    setScene('route');
  });

  // ---- SCENE 4: ROUTE SELECTION ----
  function renderRouteCards() {
    dom.routeCards.innerHTML = '';
    const tr = getSelectedTransport();
    ROUTES.forEach((r) => {
      const est = estimateTravelMinutes(tr, r);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'route-card' + (state.selectedRouteId === r.id ? ' selected' : '');
      card.dataset.route = r.id;
      card.innerHTML = `
        <div class="route-head">
          <span class="route-title">${r.name}</span>
          <span class="route-tag" style="background:${r.tagColor}">${r.traffic}</span>
        </div>
        <div class="route-stats">
          <div>📏 Distance: <b>${r.distanceKm} km</b> &nbsp;•&nbsp; ⏱ Est. <b>~${est} min</b></div>
          <div>⚠️ Obstacles: ${r.obstaclesText}</div>
        </div>
      `;
      card.addEventListener('click', () => selectRoute(r.id));
      dom.routeCards.appendChild(card);
    });
    dom.btnConfirmRoute.disabled = !state.selectedRouteId;
  }

  function selectRoute(id) {
    window.soundEngine.playClick(600);
    state.selectedRouteId = id;
    document.querySelectorAll('.route-card').forEach((c) => {
      c.classList.toggle('selected', c.dataset.route === id);
    });
    dom.btnConfirmRoute.disabled = false;
  }

  dom.btnConfirmRoute.addEventListener('click', () => {
    if (!state.selectedRouteId) return;
    window.soundEngine.playConfirm();
    setScene('boarding');
  });

  // ---- SCENE 5: ACTIVE 3-LANE SUBWAY SURFERS GAMEPLAY (ALL TRANSPORTS!) ----
  function startGameplay() {
    const route = getSelectedRoute();
    const tr = getSelectedTransport();
    state.scrollDist = 0;
    state.distanceTraveled = 0;
    state.distanceGoal = route.distMeters;
    state.userSpeedBias = 1.0;
    state.targetLane = 0;
    state.lanePos = 0;
    state.laneTilt = 0;
    state.jumpHeight = 0;
    state.jumpVel = 0;
    state.isSliding = false;
    state.slideTimer = 0;
    state.hasShield = false;
    state.hitInvuln = 0;
    state.shakeTimer = 0;
    state.slowdownTimer = 0;
    state.entities = [];
    state.particles = [];
    state.spawnTimer = 1.05;
    state.coinSpawnTimer = 0.7;
    state.cleanDodgeStreak = 0;
    state.shownAlmostThere = false;
    state.shownRunningLate = false;
    state.shownHurryUp = false;
    state.eventTriggered = false;
    state.activeDecision = null;
    state.popupTimer = 0;
    dom.feedbackPopup.classList.add('hidden');
    setScene('gameplay');

    showPopup(
      tr.id === 'bicycle'
        ? 'Dodge traffic & reach SCHOOL before 9:00 AM!'
        : `Guide the ${tr.name} lanes! Dodge obstacles to reach SCHOOL!`,
      'good',
      2.3
    );
  }

  // Immediate player input on ALL 3 transports!
  function moveLane(dir) {
    if (state.scene !== 'gameplay' || state.paused || state.activeDecision || state.gameOverActive) return;
    const next = clamp(state.targetLane + dir, -1, 1);
    if (next !== state.targetLane) {
      state.targetLane = next;
      window.soundEngine.playLaneSwitch();
    }
  }
  function doJump() {
    if (state.scene !== 'gameplay' || state.paused || state.activeDecision || state.gameOverActive) return;
    if (state.jumpHeight <= 1) {
      state.isSliding = false;
      state.slideTimer = 0;
      state.jumpVel = 610;
      window.soundEngine.playJump();
    }
  }
  function doSlide() {
    if (state.scene !== 'gameplay' || state.paused || state.activeDecision || state.gameOverActive) return;
    if (state.jumpHeight > 12) state.jumpVel = -820;
    state.isSliding = true;
    state.slideTimer = 0.62;
    window.soundEngine.playSlide();
  }

  dom.btnSpeedSlow.addEventListener('click', () => { state.userSpeedBias = 0.74; showPopup('Slowing down!', 'warn', 1.1); });
  dom.btnSpeedFast.addEventListener('click', () => { state.userSpeedBias = 1.28; showPopup('Speed boost!', 'good', 1.1); });

  window.addEventListener('keydown', (e) => {
    if (state.scene === 'bedroom' && state.alarmRinging && (e.code === 'Space' || e.code === 'Enter')) {
      e.preventDefault(); triggerWakeUp(); return;
    }
    if (state.scene === 'tasks' && (e.code === 'Space' || e.code === 'Enter')) {
      if (state.activityPhase === 'interact') { e.preventDefault(); performActivityInteraction(); }
      else if (state.activityPhase === 'completed') { e.preventDefault(); dom.btnTasksContinue.click(); }
      return;
    }
    if (state.scene !== 'gameplay') return;
    if (e.code === 'KeyP' || e.code === 'Escape') { togglePause(); return; }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); moveLane(-1); }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); moveLane(1); }
    else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') { e.preventDefault(); doJump(); }
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); doSlide(); }
    else if (e.code === 'KeyQ') { state.userSpeedBias = 0.74; }
    else if (e.code === 'KeyE') { state.userSpeedBias = 1.28; }
  });

  // Mobile-friendly Swipe Controls on ALL 3 transports!
  let touchStart = null;
  canvas.addEventListener('touchstart', (e) => {
    if (state.scene !== 'gameplay') return;
    touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  canvas.addEventListener('touchend', (e) => {
    if (state.scene !== 'gameplay' || !touchStart) return;
    const dx = e.changedTouches[0].clientX - touchStart.x;
    const dy = e.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) moveLane(dx > 0 ? 1 : -1);
    else if (dy < 0) doJump();
    else doSlide();
  }, { passive: true });

  document.querySelectorAll('.touch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = btn.dataset.act;
      if (a === 'left') moveLane(-1);
      else if (a === 'right') moveLane(1);
      else if (a === 'jump') doJump();
      else if (a === 'slide') doSlide();
    });
  });

  // Mid-journey interactive traffic decision for Bus & Auto (on top of real-time lane steering!)
  function triggerTrafficDecision() {
    const tr = getSelectedTransport();
    const isAuto = tr.id === 'auto';
    state.eventTriggered = true;
    state.activeDecision = {
      onA: () => {
        if (isAuto) {
          const fee = Math.min(10, state.money);
          state.money -= fee; state.moneySpent += fee;
          state.minutesPast8 = Math.max(0, state.minutesPast8 - 2);
          showPopup('Shortcut taken! Saved 2 min!', 'good', 1.8);
        } else {
          state.minutesPast8 += 2;
          showPopup('Stayed safe at signal (+2 min)', 'warn', 1.8);
        }
      },
      onB: () => {
        if (Math.random() < 0.5) {
          registerAccident('Oops! You had an accident!', 14);
        } else {
          state.minutesPast8 = Math.max(0, state.minutesPast8 - 2);
          showPopup('Smart dodge! Saved 2 min!', 'good', 1.8);
        }
      }
    };
    dom.decisionText.textContent = isAuto
      ? 'Traffic jam ahead! Ask Auto driver for shortcut?'
      : 'Bus reached busy junction! Quick decision!';
    dom.btnDecA.textContent = isAuto ? 'Shortcut (-₹10, Save 2m)' : 'Wait Safely (+2m)';
    dom.btnDecB.textContent = isAuto ? 'Squeeze Past (Risky!)' : 'Honk & Rush (Risky!)';
    dom.rideDecision.classList.remove('hidden');
  }

  function resolveDecision(choice) {
    if (!state.activeDecision) return;
    const fn = choice === 'a' ? state.activeDecision.onA : state.activeDecision.onB;
    state.activeDecision = null;
    dom.rideDecision.classList.add('hidden');
    window.soundEngine.playClick(560);
    fn();
    syncAllHUDs();
  }
  dom.btnDecA.addEventListener('click', () => resolveDecision('a'));
  dom.btnDecB.addEventListener('click', () => resolveDecision('b'));

  // Mute / Pause / Replay / Home
  dom.btnMute.addEventListener('click', () => { window.soundEngine.toggleMute(); updateMuteIcon(); });
  function togglePause() {
    if (state.scene !== 'gameplay' || state.activeDecision) return;
    state.paused = !state.paused;
    dom.pauseOverlay.classList.toggle('hidden', !state.paused);
  }
  dom.btnPause.addEventListener('click', togglePause);
  dom.btnResume.addEventListener('click', togglePause);
  dom.btnPauseHome.addEventListener('click', () => { window.soundEngine.playClick(); setScene('start'); });
  dom.btnSeeResults.addEventListener('click', () => { window.soundEngine.playClick(); showResultsScreen(); });
  function restartGame() {
    window.soundEngine.playConfirm();
    state = createFreshState();
    setScene('bedroom');
  }
  dom.btnPlayAgain.addEventListener('click', restartGame);
  dom.btnGameoverPlayAgain.addEventListener('click', restartGame);

  // ---- REAL-TIME OBSTACLE & PICKUP SPAWNER ----
  function spawnObstacleWave(difficulty = 1) {
    const route = getSelectedRoute();
    const lanes = [-1, 0, 1];
    // Difficulty ramp increases chance of 2-lane waves (always leaves 1 lane clear!)
    const doubleChance = Math.min(0.55, (route.id === 'main' ? 0.30 : route.id === 'market' ? 0.22 : 0.14) + (difficulty - 1) * 0.24);
    const count = Math.random() < doubleChance ? 2 : 1;
    const picked = [];
    while (picked.length < count) {
      const l = lanes[Math.floor(Math.random() * lanes.length)];
      if (!picked.includes(l)) picked.push(l);
    }
    const carColors = ['#3B82F6', '#10B981', '#F97316', '#8B5CF6', '#EC4899', '#EF4444'];
    picked.forEach((lane) => {
      const r = Math.random();
      let type = 'car';
      if (route.id === 'main') {
        if (r < 0.24) type = 'car';
        else if (r < 0.38) type = 'bus';
        else if (r < 0.52) type = 'auto';
        else if (r < 0.65) type = 'construction';
        else if (r < 0.77) type = 'barricade_high';
        else if (r < 0.88) type = 'cone';
        else type = 'signal';
      } else if (route.id === 'back') {
        if (r < 0.24) type = 'pothole';
        else if (r < 0.44) type = 'cone';
        else if (r < 0.60) type = 'parked';
        else if (r < 0.74) type = 'puddle';
        else if (r < 0.88) type = 'barricade_high';
        else type = 'car';
      } else {
        if (r < 0.24) type = 'pedestrian';
        else if (r < 0.42) type = 'puddle';
        else if (r < 0.56) type = 'auto';
        else if (r < 0.70) type = 'cone';
        else if (r < 0.84) type = 'barricade_high';
        else type = 'parked';
      }
      state.entities.push({
        kind: 'obstacle', type, lane, z: 0.02,
        speedMult: type === 'car' ? 1.16 : type === 'bus' ? 1.05 : type === 'auto' ? 1.12 : 1.0,
        color: carColors[Math.floor(Math.random() * carColors.length)],
        light: type === 'signal' ? (Math.random() < 0.55 ? 'red' : 'green') : 'red',
        seed: Math.random() * 10, hit: false, dodged: false, honked: false
      });
    });
  }

  function spawnCollectible() {
    const lane = [-1, 0, 1][Math.floor(Math.random() * 3)];
    const r = Math.random();
    const type = r < 0.64 ? 'coin' : r < 0.80 ? 'energy' : r < 0.91 ? 'time' : 'shield';
    const count = type === 'coin' ? (Math.random() < 0.55 ? 3 : 1) : 1;
    for (let i = 0; i < count; i++) {
      state.entities.push({ kind: 'pickup', type, lane, z: 0.02 - i * 0.055, speedMult: 1.0, collected: false });
    }
  }

  function spawnParticles(x, y, color, count = 12, spread = 140) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * spread;
      state.particles.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 60,
        r: 3 + Math.random() * 4.5, life: 0.5 + Math.random() * 0.25, maxLife: 0.75, color
      });
    }
  }

  // ---- TWO-CHANCE ACCIDENT & GAME OVER SYSTEM ----
  function registerAccident(message = 'Oops! You had an accident!', energyLoss = 14, px = viewW / 2, py = viewH * 0.75) {
    state.obstaclesHit++;
    state.lives = Math.max(0, state.lives - 1);
    state.cleanDodgeStreak = 0;
    state.energy = clamp(state.energy - energyLoss, 0, 100);
    state.stress = clamp(state.stress + 18, 0, 100);
    state.minutesPast8 += 2;
    state.hitInvuln = 1.6;
    state.shakeTimer = state.lives <= 0 ? 0.55 : 0.35;
    state.shakeMag = state.lives <= 0 ? 18 : 11;
    state.slowdownTimer = 1.25;

    window.soundEngine.playCollision(state.lives <= 0 ? 'heavy' : 'medium');
    spawnParticles(px, py - 38, '#EF4444', 22, 200);
    syncAllHUDs();

    if (state.lives <= 0) {
      triggerGameOver();
    } else {
      showPopup(`${message}  ❤️ 1 chance remaining!`, 'bad', 2.6);
    }
  }

  function triggerGameOver() {
    window.soundEngine.stopMorningAmbience();
    window.soundEngine.playFailure();
    state.gameOverActive = true;
    state.outcome = 'gameover';
    state.arrivalMinutesPast8 = Math.round(state.minutesPast8);
    // Stop gameplay immediately & show ONLY the flashing GAME OVER screen with PLAY AGAIN!
    setScene('gameover');
    dom.topControls.classList.add('hidden');
  }

  function handleObstacleHit(ent, px, py) {
    ent.hit = true;
    if (ent.type === 'puddle') {
      window.soundEngine.playSplash();
      spawnParticles(px, py - 10, '#38BDF8', 16, 160);
      state.slowdownTimer = 1.3;
      state.energy = clamp(state.energy - 4, 0, 100);
      state.stress = clamp(state.stress + 6, 0, 100);
      state.minutesPast8 += 1;
      showPopup('Splash! Water puddle slowed you down!', 'warn', 1.8);
      syncAllHUDs();
      return;
    }
    if (ent.type === 'signal') {
      if (ent.light === 'red') {
        window.soundEngine.playHorn('car');
        const fine = Math.min(10, state.money);
        state.money -= fine; state.moneySpent += fine;
        state.stress = clamp(state.stress + 12, 0, 100);
        showPopup(fine > 0 ? `Red signal! Fine -₹${fine}!` : 'Watch out! Red traffic signal!', 'bad', 2.0);
        syncAllHUDs();
      }
      return;
    }
    if (state.hasShield) {
      state.hasShield = false;
      window.soundEngine.playShieldBreak();
      spawnParticles(px, py - 45, '#38BDF8', 18, 190);
      showPopup('Shield saved your chance!', 'good', 1.8);
      syncAllHUDs();
      return;
    }
    const loss = ent.type === 'bus' ? 18 : ent.type === 'car' ? 15 : 12;
    registerAccident('Oops! You had an accident!', loss, px, py);
  }

  function handlePickup(ent, px, py) {
    ent.collected = true;
    if (ent.type === 'coin') {
      state.coins += 1; state.money += 5;
      window.soundEngine.playCoin();
      spawnParticles(px, py - 34, '#FACC15', 8, 95);
    } else if (ent.type === 'energy') {
      state.energy = clamp(state.energy + 18, 0, 100);
      state.stress = clamp(state.stress - 6, 0, 100);
      window.soundEngine.playPowerup('energy');
      spawnParticles(px, py - 38, '#34D399', 14, 140);
      showPopup('Great! Energy bonus +18%!', 'good', 1.8);
    } else if (ent.type === 'time') {
      state.minutesPast8 = Math.max(0, state.minutesPast8 - 2);
      window.soundEngine.playPowerup('time');
      spawnParticles(px, py - 38, '#FB923C', 14, 140);
      showPopup('Awesome! Saved 2 minutes!', 'good', 1.8);
    } else if (ent.type === 'shield') {
      state.hasShield = true;
      window.soundEngine.playPowerup('shield');
      spawnParticles(px, py - 42, '#38BDF8', 16, 150);
      showPopup('Shield activated!', 'good', 1.8);
    }
    syncAllHUDs();
  }

  // ---- SCHOOL ARRIVAL SEQUENCE (GATE -> CLASSROOM -> SIT -> RESULT!) ----
  function beginSchoolArrival() {
    window.soundEngine.stopMorningAmbience();
    state.arrivalMinutesPast8 = Math.round(state.minutesPast8);
    state.arrivalTimer = 0;
    state.arrivalStage = 'gate';
    dom.arrivalBanner.classList.add('hidden');
    dom.arrivalFooter.classList.add('hidden');
    dom.arrivalStepCaption.classList.remove('hidden');
    dom.arrivalStepCaption.textContent = 'Entering SCHOOL gate...';
    setScene('arrival');
  }

  function computeRewardBreakdown() {
    const onTimeBonus = state.arrivalMinutesPast8 < 60 ? 500 : 0;
    const activityPoints = state.completedTasks.length * 100;
    const dodgePoints = state.obstaclesDodged * 10;
    const chanceBonus = state.lives >= 2 ? 100 : state.lives === 1 ? 50 : 0;
    const total = onTimeBonus + activityPoints + dodgePoints + chanceBonus;
    return { onTimeBonus, activityPoints, dodgePoints, chanceBonus, total };
  }

  function finalizeSchoolSeatingResult() {
    state.arrivalStage = 'seated';
    const isLate = state.arrivalMinutesPast8 >= 60;
    state.outcome = isLate ? 'late' : 'on_time';
    if (isLate) window.soundEngine.playFailure();
    else window.soundEngine.playVictory(true);

    const rewards = computeRewardBreakdown();
    state.finalScore = rewards.total;
    state.highScore = saveHighScore(state.finalScore);

    dom.arrivalStepCaption.classList.add('hidden');
    dom.arrivalBanner.classList.remove('hidden');
    dom.arrivalFooter.classList.remove('hidden');
    dom.arrivalBadge.textContent = isLate
      ? 'YOU ARE LATE! YOU DID NOT REACH BEFORE 9:00 AM.'
      : 'MISSION COMPLETED!';
    dom.arrivalBadge.className = 'arrival-badge' + (isLate ? ' late' : '');
    dom.arrivalTimeText.textContent = isLate
      ? `Seated in classroom at ${formatClock(state.arrivalMinutesPast8)}`
      : `Reached before 9:00 AM (${formatClock(state.arrivalMinutesPast8)}) • +${state.finalScore} pts!`;
  }

  function showResultsScreen() {
    const isLate = state.outcome === 'late';
    const rewards = computeRewardBreakdown();

    dom.resOutcome.textContent = isLate
      ? '⏰ YOU ARE LATE!'
      : '🏆 MISSION COMPLETED!';
    dom.resOutcome.className = 'result-outcome-tag' + (isLate ? ' late' : ' mission-win');
    dom.resScore.textContent = state.finalScore;
    dom.resBest.textContent = `BEST: ${state.highScore}`;

    dom.rewardsBreakdown.innerHTML = `
      <span class="reward-pill ${rewards.onTimeBonus === 0 ? 'zero' : ''}">On-Time: +${rewards.onTimeBonus}</span>
      <span class="reward-pill ${rewards.activityPoints === 0 ? 'zero' : ''}">Activities (${state.completedTasks.length}): +${rewards.activityPoints}</span>
      <span class="reward-pill ${rewards.dodgePoints === 0 ? 'zero' : ''}">Avoided (${state.obstaclesDodged}): +${rewards.dodgePoints}</span>
      <span class="reward-pill ${rewards.chanceBonus === 0 ? 'zero' : ''}">Chances Bonus: +${rewards.chanceBonus}</span>
    `;

    const tr = getSelectedTransport();
    const taskLabels = state.completedTasks.length > 0
      ? state.completedTasks.map((id) => TASKS[id].label).join(', ')
      : 'None (All Skipped)';

    const rows = [
      ['Total Points Earned', `${state.finalScore} pts`],
      ['Morning Activities Completed', `${state.completedTasks.length}/4 (${taskLabels})`],
      ['Arrival Time', formatClock(state.arrivalMinutesPast8)],
      ['Transport Selected', tr.name],
      ['Accident Chances Remaining', `${state.lives}/${state.maxLives} ${'❤️'.repeat(state.lives)}${'🖤'.repeat(state.maxLives - state.lives)}`]
    ];

    dom.resultsGrid.innerHTML = rows.map(([l, v]) => `
      <div class="res-item"><span class="lbl">${l}</span><span class="val">${v}</span></div>
    `).join('');

    setScene('results');
  }

  // ---- UPDATE LOOP ----
  function update(dt) {
    globalTime += dt;

    if (state.scene === 'bedroom' && state.waking) {
      state.wakeProgress += dt * 0.9;
      if (state.wakeProgress >= 1.15) {
        state.wakeProgress = 1.15;
        state.waking = false;
        state.currentRoom = 'bedroom';
        state.activityIndex = 0;
        state.activityPhase = 'select';
        setScene('tasks');
      }
    }

    if (state.scene === 'tasks') {
      if (state.activityPulseTimer > 0) state.activityPulseTimer -= dt;
      if (state.activityPhase === 'walking') {
        state.activityWalkTimer += dt;
        if (state.activityWalkTimer >= 1.15) {
          state.activityPhase = 'interact';
          syncActivityUI();
        }
      }
    }

    if (state.scene === 'transport') {
      transportCanvases.forEach(({ id, canvas: cvs }) => window.VehiclesArt.renderTransportCardArt(cvs, id, globalTime));
    }

    if (state.scene === 'boarding') {
      state.boardingTimer += dt;
      const p = state.boardingTimer / state.boardingDuration;
      const tr = getSelectedTransport();
      if (tr.id === 'bicycle') {
        dom.boardingCaption.textContent = p < 0.42 ? 'Walking to parked bicycle...' : 'Mounting bicycle & pedaling out!';
      } else if (tr.id === 'bus') {
        dom.boardingCaption.textContent = p < 0.28 ? 'Bus arriving at Bus Stop...' : p < 0.6 ? 'Climbing bus steps...' : 'Boarded! Ready to guide lanes!';
      } else {
        dom.boardingCaption.textContent = p < 0.56 ? 'Walking to Auto-Rickshaw...' : 'Inside Auto! Ready to dodge traffic!';
      }
      if (state.boardingTimer >= state.boardingDuration) startGameplay();
    }

    if (state.scene === 'gameplay' && !state.paused && !state.gameOverActive) {
      updateGameplay(dt);
    }

    if (state.scene === 'arrival' && state.arrivalStage !== 'seated') {
      state.arrivalTimer += dt;
      if (state.arrivalTimer < 2.9) {
        state.arrivalStage = 'gate';
        dom.arrivalStepCaption.textContent = 'Entering SCHOOL gate & walking to classroom...';
      } else if (state.arrivalTimer < 7.2) {
        state.arrivalStage = 'classroom';
        const cp = (state.arrivalTimer - 2.9) / 4.3;
        dom.arrivalStepCaption.textContent = cp < 0.72 ? 'Walking into classroom towards desk...' : 'Sitting down on classroom chair...';
      } else {
        finalizeSchoolSeatingResult();
      }
    }
  }

  // Unified ACTIVE 3-Lane Subway Surfers Loop for ALL 3 TRANSPORTS!
  function updateGameplay(dt) {
    if (state.activeDecision) return;

    const tr = getSelectedTransport();
    const route = getSelectedRoute();
    const progress = clamp(state.distanceTraveled / Math.max(1, state.distanceGoal), 0, 1);

    // Increasing difficulty curve as journey progresses (1.0x -> 1.48x!)
    const difficulty = 1 + progress * 0.48;

    let speedMult = state.userSpeedBias * (1 + progress * 0.22);
    if (state.slowdownTimer > 0) { state.slowdownTimer -= dt; speedMult *= 0.58; }

    const worldSpeed = 24.5 * tr.speed * speedMult;
    state.scrollDist += worldSpeed * dt * 0.22;
    state.distanceTraveled += worldSpeed * dt;

    const expectedTravelMin = estimateTravelMinutes(tr, route);
    const metersPerGameMin = route.distMeters / Math.max(6, expectedTravelMin);
    state.minutesPast8 += (worldSpeed * dt) / metersPerGameMin;
    state.energy = clamp(state.energy - tr.energyDrainRate * dt * (state.userSpeedBias > 1.1 ? 1.3 : 1), 0, 100);

    // Trigger 1 interactive traffic event mid-ride for Bus & Auto (on top of real-time lane steering!)
    if ((tr.id === 'bus' || tr.id === 'auto') && !state.eventTriggered && progress >= 0.48) {
      triggerTrafficDecision();
      return;
    }

    // Smooth responsive lane switching & tilt
    const prevLane = state.lanePos;
    state.lanePos += (state.targetLane - state.lanePos) * Math.min(1, dt * tr.agility);
    state.laneTilt = clamp((state.lanePos - prevLane) * 8.5, -0.32, 0.32);

    // Jump physics
    if (state.jumpHeight > 0 || state.jumpVel > 0) {
      state.jumpHeight += state.jumpVel * dt;
      state.jumpVel -= 1820 * dt;
      if (state.jumpHeight <= 0) { state.jumpHeight = 0; state.jumpVel = 0; }
    }
    if (state.slideTimer > 0) { state.slideTimer -= dt; if (state.slideTimer <= 0) state.isSliding = false; }

    if (state.hitInvuln > 0) state.hitInvuln -= dt;
    if (state.shakeTimer > 0) state.shakeTimer -= dt;
    if (state.popupTimer > 0) {
      state.popupTimer -= dt;
      if (state.popupTimer <= 0) dom.feedbackPopup.classList.add('hidden');
    }

    if (state.jumpHeight <= 1) window.soundEngine.playStep(tr.id);

    if (globalTime - state.lastFeedbackAt > 3.6) {
      if (progress >= 0.78 && !state.shownAlmostThere) {
        state.shownAlmostThere = true; showPopup('Almost at SCHOOL! Keep going!', 'good', 2.0);
      } else if (state.minutesPast8 >= 60 && !state.shownRunningLate) {
        state.shownRunningLate = true; showPopup('Oh no! You are running late!', 'bad', 2.2);
      } else if (state.minutesPast8 >= 50 && state.minutesPast8 < 60 && !state.shownHurryUp) {
        state.shownHurryUp = true; showPopup('Hurry up! Almost 9:00 AM!', 'warn', 2.0);
      }
    }

    // Spawn obstacles & collectibles with increasing difficulty
    if (progress < 0.94) {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        spawnObstacleWave(difficulty);
        state.spawnTimer = (route.spawnRate / difficulty) * (0.85 + Math.random() * 0.3);
      }
      state.coinSpawnTimer -= dt;
      if (state.coinSpawnTimer <= 0) {
        spawnCollectible();
        state.coinSpawnTimer = 1.05 + Math.random() * 0.6;
      }
    }

    const playerZ = 0.89;
    const pProj = window.BackgroundsArt.projectRoad(viewW, viewH, state.lanePos, playerZ);
    const zBaseSpeed = 0.44 * tr.speed * speedMult;

    for (let i = state.entities.length - 1; i >= 0; i--) {
      const ent = state.entities[i];
      ent.z += zBaseSpeed * ent.speedMult * dt;

      if (ent.kind === 'obstacle' && !ent.honked && ent.z > 0.48 && ent.z < 0.72) {
        if (['car', 'bus', 'auto'].includes(ent.type) && Math.abs(ent.lane - state.lanePos) < 0.7) {
          ent.honked = true; window.soundEngine.playHorn(ent.type);
        }
      }

      const zDiff = Math.abs(ent.z - playerZ);
      const laneDiff = Math.abs(ent.lane - state.lanePos);

      if (ent.kind === 'pickup' && !ent.collected) {
        if (zDiff < 0.065 && laneDiff < 0.48 && state.jumpHeight < 95) handlePickup(ent, pProj.x, pProj.y);
      } else if (ent.kind === 'obstacle' && !ent.hit) {
        if (zDiff < 0.048 && laneDiff < 0.46) {
          const canJumpOver = ['pothole', 'puddle', 'cone'].includes(ent.type);
          const canSlideUnder = ent.type === 'barricade_high';
          if (canJumpOver && state.jumpHeight > 34) { ent.dodged = true; state.obstaclesDodged++; }
          else if (canSlideUnder && state.isSliding) { ent.dodged = true; state.obstaclesDodged++; }
          else if (ent.type === 'puddle' || ent.type === 'signal') handleObstacleHit(ent, pProj.x, pProj.y);
          else if (state.hitInvuln <= 0) handleObstacleHit(ent, pProj.x, pProj.y);
        } else if (ent.z > playerZ + 0.06 && !ent.dodged && !ent.hit) {
          ent.dodged = true; state.obstaclesDodged++; state.cleanDodgeStreak++;
          if (state.cleanDodgeStreak === 6 && globalTime - state.lastFeedbackAt > 3.5) {
            showPopup('Excellent! Nice dodging!', 'good', 1.8);
          }
        }
      }

      if (ent.z > 1.18 || ent.collected) state.entities.splice(i, 1);
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 320 * dt; pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }

    syncAllHUDs();
    if (!state.gameOverActive && state.distanceTraveled >= state.distanceGoal) beginSchoolArrival();
  }

  // ---- RENDER LOOP ----
  function render() {
    ctx.save();
    if (state.scene === 'gameplay' && state.shakeTimer > 0) {
      const s = state.shakeMag * (state.shakeTimer / 0.35);
      ctx.translate((Math.random() * 2 - 1) * s, (Math.random() * 2 - 1) * s);
    }

    if (state.scene === 'start') {
      window.BackgroundsArt.drawStartMorning(ctx, viewW, viewH, globalTime);
    } else if (state.scene === 'bedroom') {
      bedroomHitboxes = window.BackgroundsArt.drawBedroom(ctx, viewW, viewH, globalTime, {
        alarmRinging: state.alarmRinging,
        clockText: formatClock(state.minutesPast8),
        wakeProgress: state.wakeProgress,
        isDressed: state.isDressed,
        showBedClickHint: state.alarmRinging
      });
    } else if (state.scene === 'tasks') {
      renderCurrentHouseRoom();
    } else if (state.scene === 'transport') {
      window.BackgroundsArt.drawStartMorning(ctx, viewW, viewH, globalTime * 0.45);
    } else if (state.scene === 'route') {
      routeMapPaths = window.BackgroundsArt.drawRouteMap(ctx, viewW, viewH, globalTime, state.selectedRouteId);
    } else if (state.scene === 'boarding') {
      window.HouseSchoolArt.drawBoardingScene(
        ctx, viewW, viewH, globalTime,
        state.selectedTransportId || 'bicycle',
        clamp(state.boardingTimer / state.boardingDuration, 0, 1),
        state.isDressed
      );
    } else if (state.scene === 'gameplay') {
      renderRunnerGameplayScene();
    } else if (state.scene === 'gameover') {
      window.BackgroundsArt.drawRunnerWorld(ctx, viewW, viewH, globalTime, { scrollDist: state.scrollDist, routeId: state.selectedRouteId || 'main', progress: clamp(state.distanceTraveled / Math.max(1, state.distanceGoal), 0, 1), lateMood: true });
    } else if (state.scene === 'arrival' || state.scene === 'results') {
      const isLate = state.arrivalMinutesPast8 >= 60;
      if (state.arrivalStage === 'gate') {
        window.HouseSchoolArt.drawSchoolGateScene(ctx, viewW, viewH, globalTime, clamp(state.arrivalTimer / 2.9, 0, 1), state.isDressed, isLate);
      } else {
        const cp = clamp((state.arrivalTimer - 2.9) / 4.3, 0, 1);
        window.HouseSchoolArt.drawClassroomScene(ctx, viewW, viewH, globalTime, {
          progress: state.arrivalStage === 'seated' ? 1 : cp,
          clockText: formatClock(state.arrivalMinutesPast8),
          isDressed: state.isDressed,
          isLate,
          seatedDone: state.arrivalStage === 'seated'
        });
      }
    }

    ctx.restore();
  }

  function renderCurrentHouseRoom() {
    const wp = state.activityPhase === 'walking' ? clamp(state.activityWalkTimer / 1.15, 0, 1) : 1;
    const isPulsing = state.activityPulseTimer > 0;
    const clockText = formatClock(state.minutesPast8);

    if (state.currentRoom === 'restroom') {
      const charX = wp < 1 ? 86 + wp * (viewW * 0.46 - 86) : viewW * 0.46;
      window.HouseSchoolArt.drawRestroom(ctx, viewW, viewH, globalTime, {
        charX, walking: wp < 1, facing: 1,
        action: isPulsing ? 'brush' : 'idle',
        isDressed: state.isDressed, clockText
      });
    } else if (state.currentRoom === 'bathroom') {
      const charX = wp < 1 ? 86 + wp * (viewW * 0.52 - 86) : viewW * 0.52;
      window.HouseSchoolArt.drawBathroom(ctx, viewW, viewH, globalTime, {
        charX, walking: wp < 1, facing: 1,
        bathing: isPulsing || (state.activityPhase === 'interact' && state.activityClicks > 0),
        isDressed: state.isDressed, clockText
      });
    } else if (state.currentRoom === 'kitchen') {
      const chairX = viewW * 0.32;
      const seated = state.activityPhase === 'interact' || (state.activityPhase === 'completed' && isPulsing);
      const charX = wp < 1 ? 86 + wp * (chairX - 86) : chairX + 4;
      window.HouseSchoolArt.drawKitchenDining(ctx, viewW, viewH, globalTime, {
        charX, walking: wp < 1, seated, eating: isPulsing,
        facing: 1, isDressed: state.isDressed, clockText
      });
    } else {
      bedroomHitboxes = window.BackgroundsArt.drawBedroom(ctx, viewW, viewH, globalTime, {
        alarmRinging: false, clockText, wakeProgress: 1.2,
        isDressed: state.isDressed,
        taskAction: isPulsing ? 'ready' : 'idle',
        taskProgress: isPulsing ? 0.5 : 0,
        taskPanelOffset: true
      });
    }
  }

  function renderRunnerGameplayScene() {
    const tr = getSelectedTransport();
    const progress = clamp(state.distanceTraveled / Math.max(1, state.distanceGoal), 0, 1);
    window.BackgroundsArt.drawRunnerWorld(ctx, viewW, viewH, globalTime, {
      scrollDist: state.scrollDist,
      routeId: state.selectedRouteId || 'main',
      progress,
      lateMood: state.minutesPast8 >= 55
    });

    const sorted = state.entities.filter((e) => e.z > 0.02 && e.z < 1.15 && !e.collected).sort((a, b) => a.z - b.z);
    const playerZ = 0.89;
    let playerDrawn = false;
    const drawPlayerNow = () => {
      const pProj = window.BackgroundsArt.projectRoad(viewW, viewH, state.lanePos, playerZ);
      window.CharactersArt.drawRunnerPlayer(ctx, pProj.x, pProj.y, pProj.scale * 1.16, globalTime, {
        transport: tr.id, isDressed: state.isDressed,
        jumpHeight: state.jumpHeight, isSliding: state.isSliding,
        tilt: state.laneTilt, hitFlash: state.hitInvuln > 0,
        hasShield: state.hasShield, speedRatio: state.userSpeedBias
      });
      playerDrawn = true;
    };

    sorted.forEach((ent) => {
      if (!playerDrawn && ent.z > playerZ) drawPlayerNow();
      const proj = window.BackgroundsArt.projectRoad(viewW, viewH, ent.lane, ent.z);
      if (ent.kind === 'pickup') {
        const pr = Math.max(6, 22 * proj.scale);
        const py = proj.y - pr * 1.2;
        if (ent.type === 'coin') window.ObjectsArt.drawCoin(ctx, proj.x, py, pr, globalTime + ent.lane);
        else if (ent.type === 'energy') window.ObjectsArt.drawEnergyDrink(ctx, proj.x, py, pr * 1.05, globalTime);
        else if (ent.type === 'time') window.ObjectsArt.drawTimeBonus(ctx, proj.x, py, pr * 1.05, globalTime);
        else if (ent.type === 'shield') window.ObjectsArt.drawShield(ctx, proj.x, py, pr * 1.08, globalTime);
      } else {
        if (ent.type === 'car') window.VehiclesArt.drawCar(ctx, proj.x, proj.y, proj.scale * 1.08, { isFront: true, color: ent.color });
        else if (ent.type === 'parked') window.VehiclesArt.drawCar(ctx, proj.x, proj.y, proj.scale * 1.08, { isFront: false, color: ent.color, parked: true });
        else if (ent.type === 'bus') window.VehiclesArt.drawBus(ctx, proj.x, proj.y, proj.scale * 1.02, { isFront: true, color: '#DC2626' });
        else if (ent.type === 'auto') window.VehiclesArt.drawAuto(ctx, proj.x, proj.y, proj.scale * 1.08, { isFront: true, headlight: true });
        else if (ent.type === 'construction') window.ObstaclesArt.drawConstruction(ctx, proj.x, proj.y, proj.scale * 1.06, globalTime, { isHighBarricade: false });
        else if (ent.type === 'barricade_high') window.ObstaclesArt.drawConstruction(ctx, proj.x, proj.y, proj.scale * 1.12, globalTime, { isHighBarricade: true });
        else if (ent.type === 'cone') window.ObstaclesArt.drawTrafficCone(ctx, proj.x, proj.y, proj.scale * 1.12);
        else if (ent.type === 'pothole') window.ObstaclesArt.drawPothole(ctx, proj.x, proj.y, proj.scale * 1.18);
        else if (ent.type === 'puddle') window.ObstaclesArt.drawWaterPuddle(ctx, proj.x, proj.y, proj.scale * 1.2, globalTime);
        else if (ent.type === 'signal') window.ObstaclesArt.drawTrafficSignal(ctx, proj.x, proj.y, proj.scale * 1.02, ent.light);
        else if (ent.type === 'pedestrian') window.CharactersArt.drawPedestrian(ctx, proj.x, proj.y, proj.scale * 1.18, globalTime, { shirt: ent.color, walking: true, seed: ent.seed });
      }
    });
    if (!playerDrawn) drawPlayerNow();

    state.particles.forEach((pt) => {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (state.hitInvuln > 1.15) {
      ctx.fillStyle = `rgba(239,68,68,${(state.hitInvuln - 1.15) * 0.55})`;
      ctx.fillRect(0, 0, viewW, viewH);
    }
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  setScene('start');
  requestAnimationFrame(loop);
})();
