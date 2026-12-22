// DOM UI controller connecting HTML5 HUD, stages, native <dialog> modals, and SurvivalGame.
import { SurvivalGame } from './game.js';
import { PREP_ACTIONS, TRANSPORTS, ROUTES, clamp } from './config.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);

const canvas = $('game-canvas');
const hud = $('hud');
const touchControls = $('touch-controls');
const toastRegion = $('toast-region');
const pauseDialog = $('pause-dialog');
const helpDialog = $('help-dialog');

const panels = {
  TITLE: $('panel-title'),
  BEDROOM: $('panel-bedroom'),
  PREP: $('panel-prep'),
  TRANSPORT: $('panel-transport'),
  ROUTE: $('panel-route'),
  EVENT: $('panel-event'),
  CAMPUS_GATE: $('panel-gate'),
  CLASSROOM: $('panel-result'),
};

let resultTab = 'outcome'; // 'outcome' | 'score'

function showToast(message, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  toastRegion.appendChild(el);
  setTimeout(() => {
    el.classList.add('toast-out');
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function updateHud(snap) {
  $('hud-clock').textContent = snap.clockText;
  const clockCard = $('hud-clock-card');
  clockCard.classList.toggle('urgent', snap.minutesLeft <= 15 && snap.minutesLeft > 8);
  clockCard.classList.toggle('critical', snap.minutesLeft <= 8);

  $('hud-energy-val').textContent = `${snap.energy}%`;
  $('hud-energy-bar').style.width = `${clamp(snap.energy, 0, 100)}%`;
  $('hud-energy-bar').classList.toggle('low', snap.energy < 30);

  $('hud-money-val').textContent = `₹${snap.money}`;

  $('hud-stress-val').textContent = `${snap.stress}%`;
  $('hud-stress-bar').style.width = `${clamp(snap.stress, 0, 100)}%`;
  $('hud-stress-bar').classList.toggle('high', snap.stress >= 70);

  const pct = Math.round(snap.progress * 100);
  $('hud-progress-fill').style.width = `${pct}%`;
  $('hud-progress-pct').textContent = `${pct}%`;
  $('hud-transport-badge').textContent = `${snap.transport.icon} ${snap.transport.name}`;
  $('hud-speed-val').textContent = `${snap.speedKmh} km/h`;

  const showProgress = ['COMMUTE', 'CAMPUS_GATE'].includes(snap.phase);
  $('hud-progress-wrap').hidden = !showProgress;
  $('btn-pause').hidden = !showProgress;
  $('hud-speed-pill').hidden = snap.phase !== 'COMMUTE';
}

function renderPrepList(snap) {
  const grid = $('prep-grid');
  grid.innerHTML = '';
  for (const action of PREP_ACTIONS) {
    const selected = snap.prepChoices.includes(action.id);
    const affordable = snap.money + action.moneyDelta >= 0 || selected;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `choice-card ${selected ? 'selected' : ''} ${!affordable ? 'disabled' : ''}`;
    btn.setAttribute('aria-pressed', String(selected));
    btn.innerHTML = `
      <div class="choice-head">
        <span class="choice-icon" aria-hidden="true">${action.icon}</span>
        <span class="choice-title">${action.label}</span>
        <span class="badge badge-${action.tagType}">${selected ? 'Selected ✓' : action.tag}</span>
      </div>
      <p class="choice-desc">${action.desc}</p>
      <div class="choice-meta">
        <span>+${action.timeCost} min</span>
        <span>${action.energyDelta >= 0 ? '+' : ''}${action.energyDelta} Energy</span>
        <span>${action.moneyDelta < 0 ? `₹${Math.abs(action.moneyDelta)}` : 'Free'}</span>
        <span>${action.stressDelta >= 0 ? '+' : ''}${action.stressDelta} Stress</span>
      </div>
    `;
    btn.addEventListener('click', () => {
      game.togglePrepAction(action.id);
    });
    grid.appendChild(btn);
  }
  $('prep-summary').textContent = `Departure Clock: ${snap.clockText} · Energy ${snap.energy}% · ₹${snap.money} · Stress ${snap.stress}%`;
}

function renderTransportList(snap) {
  const grid = $('transport-grid');
  grid.innerHTML = '';
  for (const t of TRANSPORTS) {
    const selected = snap.transport.id === t.id;
    const canAfford = snap.money >= t.cost;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `choice-card transport-card ${selected ? 'selected' : ''} ${!canAfford ? 'disabled' : ''}`;
    btn.setAttribute('aria-pressed', String(selected));
    const pips = (n) => '●'.repeat(n) + '○'.repeat(5 - n);
    btn.innerHTML = `
      <div class="choice-head">
        <span class="choice-icon" aria-hidden="true">${t.icon}</span>
        <span class="choice-title">${t.name}</span>
        <span class="badge ${t.cost === 0 ? 'badge-good' : 'badge-info'}">${t.cost === 0 ? 'FREE' : `₹${t.cost}`}</span>
      </div>
      <p class="choice-desc">${t.tagline}</p>
      <div class="stat-pips">
        <div><span>Speed</span><strong>${pips(t.stats.speed)}</strong></div>
        <div><span>Stamina</span><strong>${pips(t.stats.energy)}</strong></div>
        <div><span>Agility</span><strong>${pips(t.stats.agility)}</strong></div>
      </div>
    `;
    btn.addEventListener('click', () => game.selectTransport(t.id));
    grid.appendChild(btn);
  }
  $('transport-selected-label').textContent = `Selected: ${snap.transport.icon} ${snap.transport.name} (${snap.transport.cost === 0 ? 'Free' : `₹${snap.transport.cost}`})`;
}

function renderRouteList(snap) {
  const grid = $('route-grid');
  grid.innerHTML = '';
  for (const r of ROUTES) {
    const selected = snap.route.id === r.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `choice-card route-card ${selected ? 'selected' : ''}`;
    btn.setAttribute('aria-pressed', String(selected));
    btn.innerHTML = `
      <div class="choice-head">
        <span class="choice-icon" aria-hidden="true">${r.icon}</span>
        <span class="choice-title">${r.name}</span>
        <span class="badge ${r.id === 'market' ? 'badge-warn' : r.id === 'park' ? 'badge-good' : 'badge-info'}">${r.difficulty}</span>
      </div>
      <svg class="route-mini-map" viewBox="0 0 300 140" aria-hidden="true">
        <rect width="300" height="140" rx="10" fill="rgba(15,23,42,0.75)"/>
        <polyline points="${r.mapPoints}" fill="none" stroke="${selected ? '#facc15' : '#38bdf8'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 6"/>
        <circle cx="24" cy="116" r="8" fill="#22c55e"/>
        <circle cx="276" cy="28" r="9" fill="#ef4444"/>
        <text x="20" y="135" fill="#cbd5e1" font-size="11">HOME</text>
        <text x="230" y="16" fill="#fde047" font-size="11">COLLEGE</text>
      </svg>
      <p class="choice-desc">${r.desc}</p>
      <div class="choice-meta">
        <span>📏 ${r.distance}m</span>
        <span>⚠️ ${r.riskLabel}</span>
        <span>✨ ${r.bonusLabel}</span>
      </div>
    `;
    btn.addEventListener('click', () => game.selectRoute(r.id));
    grid.appendChild(btn);
  }
}

function renderEventCard(event, snap) {
  $('event-icon').textContent = event.icon;
  $('event-title').textContent = event.title;
  $('event-desc').textContent = event.description;
  const list = $('event-choices');
  list.innerHTML = '';
  event.choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const cantAfford = Boolean(choice.requiresMoney && snap.money < choice.requiresMoney);
    btn.className = `choice-card event-choice-btn ${cantAfford ? 'disabled' : ''}`;
    let hintText = choice.hint;
    if (choice.dynamic === 'id_check_pass' && snap.prepChoices.includes('id_notes')) {
      hintText = '✓ ID Packed! 0 min · -6 Stress · Instant Pass!';
    }
    btn.innerHTML = `
      <span class="choice-title">${choice.label}</span>
      <span class="choice-hint">${hintText}</span>
    `;
    btn.addEventListener('click', () => game.resolveActiveEvent(idx));
    list.appendChild(btn);
  });
  panels.EVENT.hidden = false;
}

function renderResult(snap) {
  const { outcome, scoreData } = snap;
  if (!outcome || !scoreData) return;

  const isOutcome = resultTab === 'outcome';
  $('result-outcome-view').hidden = !isOutcome;
  $('result-score-view').hidden = isOutcome;

  $('tab-outcome').classList.toggle('active', isOutcome);
  $('tab-score').classList.toggle('active', !isOutcome);

  $('result-badge').textContent = outcome.won ? 'PRESENT ✓' : 'ABSENT ✗';
  $('result-badge').className = `result-pill ${outcome.won ? 'win' : 'lose'}`;
  $('result-heading').textContent = outcome.won
    ? 'Victory! You Beat the 9 AM Bell!'
    : outcome.reason === 'LATE'
      ? 'Too Late — Attendance Closed!'
      : outcome.reason === 'BURNOUT'
        ? 'Stress Overload!'
        : 'Ran Out of Energy!';
  $('result-message').textContent = outcome.message;
  $('result-arrival-time').textContent = outcome.arrivalClock;
  $('result-grade-big').textContent = scoreData.grade;
  $('result-grade-title').textContent = scoreData.rankTitle;
  $('result-total-preview').textContent = `${scoreData.total} pts`;

  // Score breakdown tab
  $('score-total-num').textContent = scoreData.total;
  $('score-grade-pill').textContent = `Grade ${scoreData.grade} · ${scoreData.rankTitle}`;
  const tbody = $('score-breakdown-list');
  tbody.innerHTML = '';
  for (const row of scoreData.breakdown) {
    const li = document.createElement('li');
    li.className = row.value >= 0 ? 'pos' : 'neg';
    li.innerHTML = `<span>${row.label}</span><strong>${row.value >= 0 ? '+' : ''}${row.value}</strong>`;
    tbody.appendChild(li);
  }

  const eventLog = $('score-event-log');
  eventLog.innerHTML = '';
  if (snap.eventHistory.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No unexpected road events logged on this run.';
    eventLog.appendChild(li);
  } else {
    snap.eventHistory.forEach((h) => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${h.eventTitle}:</strong> ${h.summary}`;
      eventLog.appendChild(li);
    });
  }
}

function syncPanels(phase, snap) {
  Object.values(panels).forEach((el) => { el.hidden = true; });
  if (phase === 'TITLE') {
    panels.TITLE.hidden = false;
    hud.hidden = true;
    touchControls.hidden = true;
  } else {
    hud.hidden = false;
    touchControls.hidden = phase !== 'COMMUTE';
    if (panels[phase]) panels[phase].hidden = false;
  }

  if (phase === 'PREP') renderPrepList(snap);
  if (phase === 'TRANSPORT') renderTransportList(snap);
  if (phase === 'ROUTE') renderRouteList(snap);
  if (phase === 'CLASSROOM') {
    panels.CLASSROOM.hidden = true;
    $('panel-gate').hidden = false;
    $('panel-gate').querySelector('.stage-kicker').textContent = '🏫 ROOM 204 · CS-204';
    $('panel-gate').querySelector('h2').textContent = snap.outcome && snap.outcome.won
      ? `Checked in at ${snap.outcome.arrivalClock}! Marking PRESENT...`
      : `Arrived at ${snap.outcome ? snap.outcome.arrivalClock : snap.clockText}...`;
    resultTab = 'outcome';
  } else if (phase === 'CAMPUS_GATE') {
    $('panel-gate').querySelector('.stage-kicker').textContent = '🎓 APEX ENGINEERING COLLEGE';
    $('panel-gate').querySelector('h2').textContent = 'Gate Reached! Rushing to Room 204...';
  }
  updateHud(snap);
}

const game = new SurvivalGame(canvas, {
  onPhaseChange: (phase, snap) => syncPanels(phase, snap),
  onStatsUpdate: (snap) => {
    updateHud(snap);
    if (snap.phase === 'PREP') renderPrepList(snap);
    if (snap.phase === 'TRANSPORT') renderTransportList(snap);
    if (snap.phase === 'ROUTE') renderRouteList(snap);
  },
  onToast: (msg, type) => showToast(msg, type),
  onEventTriggered: (event, snap) => renderEventCard(event, snap),
  onEventResolved: (summary) => {
    panels.EVENT.hidden = true;
    showToast(summary, 'info');
  },
  onShowResult: (snap) => {
    $('panel-gate').hidden = true;
    panels.CLASSROOM.hidden = false;
    renderResult(snap);
  },
  onPauseChange: (paused) => {
    if (paused) {
      if (!pauseDialog.open) pauseDialog.showModal();
    } else if (pauseDialog.open) {
      pauseDialog.close();
    }
  },
});

// Wire buttons
$('btn-start').addEventListener('click', () => game.startNewGame());
$('btn-wake').addEventListener('click', () => game.stopAlarmAndWake());
$('btn-to-transport').addEventListener('click', () => game.proceedToTransport());
$('btn-to-route').addEventListener('click', () => game.proceedToRoute());
$('btn-start-commute').addEventListener('click', () => game.startCommute());

$('btn-pause').addEventListener('click', () => game.togglePause());
$('btn-resume').addEventListener('click', () => game.togglePause());
$('btn-restart-pause').addEventListener('click', () => {
  if (pauseDialog.open) pauseDialog.close();
  game.startNewGame();
});
$('btn-title-pause').addEventListener('click', () => {
  if (pauseDialog.open) pauseDialog.close();
  game.enterPhase('TITLE');
});

pauseDialog.addEventListener('close', () => {
  pauseDialog.returnValue = '';
  if (game.paused) game.togglePause();
});

$('btn-help').addEventListener('click', () => {
  if (!helpDialog.open) helpDialog.showModal();
});
$('btn-help-hud').addEventListener('click', () => {
  if (!helpDialog.open) helpDialog.showModal();
});
helpDialog.addEventListener('close', () => {
  helpDialog.returnValue = '';
});

function updateMuteButton() {
  const icon = sound.muted ? '🔇' : '🔊';
  $('btn-mute').textContent = icon;
  $('btn-mute-title').textContent = sound.muted ? '🔇 Sound Off' : '🔊 Sound On';
  $('btn-mute').setAttribute('aria-label', sound.muted ? 'Unmute audio' : 'Mute audio');
}
updateMuteButton();

$('btn-mute').addEventListener('click', () => {
  sound.toggleMute();
  updateMuteButton();
});
$('btn-mute-title').addEventListener('click', () => {
  sound.toggleMute();
  updateMuteButton();
});

// Result screen tabs & actions
$('tab-outcome').addEventListener('click', () => {
  resultTab = 'outcome';
  renderResult(game.getSnapshot());
});
$('tab-score').addEventListener('click', () => {
  resultTab = 'score';
  renderResult(game.getSnapshot());
});
$('btn-view-score').addEventListener('click', () => {
  resultTab = 'score';
  renderResult(game.getSnapshot());
});
$('btn-play-again').addEventListener('click', () => game.startNewGame());
$('btn-play-again-score').addEventListener('click', () => game.startNewGame());
$('btn-back-title').addEventListener('click', () => game.enterPhase('TITLE'));

// Touch/on-screen steering controls
document.querySelectorAll('[data-ctrl]').forEach((btn) => {
  const key = btn.dataset.ctrl;
  const down = (e) => { e.preventDefault(); game.setTouchInput(key, true); };
  const up = () => game.setTouchInput(key, false);
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('pointerup', up);
  btn.addEventListener('pointerleave', up);
  btn.addEventListener('pointercancel', up);
});

// Expose read-only inspection handle for automated QA verification
window.__GAME__ = {
  getState: () => game.getSnapshot(),
  isPaused: () => game.paused,
};
