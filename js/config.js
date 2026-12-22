// Game configuration and balance parameters for The 9 AM Survival Challenge.
// All tuning values live here so balancing and validation stay transparent.

export const GAME_START_MINUTES = 8 * 60; // 08:00 AM
export const GAME_DEADLINE_MINUTES = 9 * 60; // 09:00 AM
export const LANE_WIDTH = 3.2;
export const LANES = [-LANE_WIDTH, 0, LANE_WIDTH];

export const INITIAL_STATS = {
  timeMinutes: GAME_START_MINUTES,
  energy: 78,
  money: 150,
  stress: 22,
};

export const PREP_ACTIONS = [
  {
    id: 'shower',
    label: 'Quick Shower & Uniform',
    icon: '🚿',
    desc: 'Freshen up fast and feel awake for class.',
    timeCost: 4,
    energyDelta: 10,
    moneyDelta: 0,
    stressDelta: -10,
    tag: 'Recommended',
    tagType: 'good',
  },
  {
    id: 'coffee',
    label: 'Breakfast & Filter Coffee',
    icon: '☕',
    desc: 'Boost energy and steady your nerves before leaving.',
    timeCost: 5,
    energyDelta: 24,
    moneyDelta: -30,
    stressDelta: -12,
    tag: '+Energy',
    tagType: 'good',
  },
  {
    id: 'id_notes',
    label: 'Pack Notes & College ID',
    icon: '🪪',
    desc: 'Prevents the Campus Security ID check penalty!',
    timeCost: 3,
    energyDelta: -2,
    moneyDelta: 0,
    stressDelta: -14,
    tag: 'Smart Prep',
    tagType: 'info',
  },
  {
    id: 'power_nap',
    label: 'Snooze 10 More Minutes',
    icon: '😴',
    desc: 'Tempting comfort — burns precious time and adds panic.',
    timeCost: 10,
    energyDelta: 14,
    moneyDelta: 0,
    stressDelta: 18,
    tag: 'Risky!',
    tagType: 'warn',
  },
];

export const TRANSPORTS = [
  {
    id: 'walk',
    name: 'Walk / Sprint',
    icon: '🏃',
    cost: 0,
    baseSpeed: 21, // world units / sec
    boostSpeed: 30,
    energyPerSec: 1.55,
    stressPerSec: 0.75,
    handling: 11.5,
    jumpPower: 11.5,
    simMinPerSec: 1.2, // in-game minutes elapsed per real second at base cruise
    color: '#3b82f6',
    tagline: 'Free & super nimble — drains stamina fast.',
    stats: { speed: 2, energy: 1, cost: 5, agility: 5 },
    hitRadiusX: 0.72,
    hitHalfZ: 0.55,
  },
  {
    id: 'bike',
    name: 'Campus Bicycle',
    icon: '🚲',
    cost: 0,
    baseSpeed: 28,
    boostSpeed: 38,
    energyPerSec: 0.95,
    stressPerSec: 0.45,
    handling: 10.5,
    jumpPower: 10.2,
    simMinPerSec: 1.05,
    color: '#10b981',
    tagline: 'Balanced speed, low cost, easy weaving.',
    stats: { speed: 3, energy: 3, cost: 5, agility: 4 },
    hitRadiusX: 0.75,
    hitHalfZ: 1.05,
  },
  {
    id: 'bus',
    name: 'City Bus #42',
    icon: '🚌',
    cost: 20,
    baseSpeed: 33,
    boostSpeed: 40,
    energyPerSec: 0.32,
    stressPerSec: 0.65,
    handling: 7.4,
    jumpPower: 8.5,
    simMinPerSec: 0.98,
    color: '#f59e0b',
    tagline: 'Saves energy for ₹20 — heavier steering.',
    stats: { speed: 4, energy: 5, cost: 4, agility: 2 },
    hitRadiusX: 1.05,
    hitHalfZ: 1.85,
  },
  {
    id: 'auto',
    name: 'Auto-Rickshaw',
    icon: '🛺',
    cost: 80,
    baseSpeed: 39,
    boostSpeed: 49,
    energyPerSec: 0.25,
    stressPerSec: 0.55,
    handling: 9.2,
    jumpPower: 9.2,
    simMinPerSec: 0.88,
    color: '#eab308',
    tagline: 'Fastest dash to campus — ₹80 fare.',
    stats: { speed: 5, energy: 5, cost: 2, agility: 3 },
    hitRadiusX: 0.92,
    hitHalfZ: 1.25,
  },
];

export const ROUTES = [
  {
    id: 'main',
    name: 'Main Avenue',
    icon: '🛣️',
    distance: 980,
    trafficDensity: 0.62,
    eventCount: 2,
    pickupRate: 0.52,
    skyTint: 0x87ceeb,
    fogColor: 0xcbe6f7,
    theme: 'city',
    difficulty: 'Balanced',
    desc: 'Wide three-lane avenue with steady traffic, zebra crossings, and clear signals.',
    riskLabel: 'Moderate Traffic',
    bonusLabel: 'Balanced Pickups',
    mapPoints: '24,116 92,102 152,72 224,54 276,28',
  },
  {
    id: 'market',
    name: 'Old Market Shortcut',
    icon: '🏪',
    distance: 780,
    trafficDensity: 0.82,
    eventCount: 3,
    pickupRate: 0.44,
    skyTint: 0x9ec5e6,
    fogColor: 0xe6d6be,
    theme: 'market',
    difficulty: 'High Risk',
    desc: 'Shortest path past buzzing stalls and tight barriers. Great for late runners!',
    riskLabel: 'Heavy Obstacles',
    bonusLabel: 'Shortest Distance',
    mapPoints: '24,116 74,78 138,88 188,42 276,28',
  },
  {
    id: 'park',
    name: 'Parkside Boulevard',
    icon: '🌳',
    distance: 1120,
    trafficDensity: 0.42,
    eventCount: 1,
    pickupRate: 0.72,
    skyTint: 0x7fd4e6,
    fogColor: 0xcdebd9,
    theme: 'park',
    difficulty: 'Scenic',
    desc: 'Tree-lined boulevard with light traffic and extra chai & coin pickups, but longer.',
    riskLabel: 'Low Stress',
    bonusLabel: 'Extra Energy & ₹',
    mapPoints: '24,116 96,120 176,104 236,68 276,28',
  },
];

export const UNEXPECTED_EVENTS = [
  {
    id: 'red_signal',
    title: 'Red Signal at Clock Tower',
    icon: '🚦',
    triggerCondition: 'always',
    routeBias: { main: 1.5, market: 1.0, park: 0.6 },
    description: 'The crossing light just flashed red with honking autos behind you.',
    choices: [
      {
        label: 'Wait for Green Signal',
        hint: '+3 min · -6 Stress · Safe',
        effects: { time: 3, energy: 4, money: 0, stress: -6 },
        log: 'Waited patiently at the red signal.',
      },
      {
        label: 'Take Side Crosswalk Gap',
        hint: '0 min · -8 Energy · +22 Stress',
        effects: { time: 0, energy: -8, money: 0, stress: 22 },
        log: 'Sprinted through a narrow crosswalk gap.',
      },
    ],
  },
  {
    id: 'id_check',
    title: 'Campus Security ID Check',
    icon: '🪪',
    triggerCondition: 'gate_approach',
    routeBias: { main: 1.4, market: 1.2, park: 1.1 },
    description: 'Guards are checking student ID cards near the outer avenue barricade.',
    choices: [
      {
        label: 'Show Packed College ID',
        hint: 'Requires Prep ID · Otherwise +4 min & +18 Stress',
        dynamic: 'id_check_pass',
        effects: { time: 4, energy: -4, money: 0, stress: 18 },
        log: 'ID check encounter.',
      },
      {
        label: 'Show Digital Timetable on Phone',
        hint: '+2 min · +12 Stress',
        effects: { time: 2, energy: -3, money: 0, stress: 12 },
        log: 'Explained with digital timetable on phone.',
      },
    ],
  },
  {
    id: 'sudden_rain',
    title: 'Unexpected Morning Drizzle',
    icon: '🌧️',
    triggerCondition: 'any',
    routeBias: { main: 1.1, market: 1.3, park: 1.2 },
    description: 'Dark clouds rolled in and the road turned slick in seconds!',
    choices: [
      {
        label: 'Buy Quick Rain Poncho (₹40)',
        hint: '₹40 · +1 min · -4 Stress',
        requiresMoney: 40,
        effects: { time: 1, energy: 0, money: -40, stress: -4 },
        log: 'Bought a roadside poncho to stay dry.',
      },
      {
        label: 'Power Through the Rain',
        hint: '0 min · -14 Energy · +18 Stress',
        effects: { time: 0, energy: -14, money: 0, stress: 18 },
        log: 'Powered straight through the morning drizzle.',
      },
    ],
  },
  {
    id: 'chai_stall',
    title: 'Corner Chai & Samosa Stall',
    icon: '🍵',
    triggerCondition: 'low_energy_boost',
    routeBias: { main: 0.9, market: 1.5, park: 1.3 },
    description: 'Fresh ginger chai smells amazing — and your legs feel heavy.',
    choices: [
      {
        label: 'Grab Hot Chai (₹20)',
        hint: '₹20 · +2 min · +26 Energy · -16 Stress',
        requiresMoney: 20,
        effects: { time: 2, energy: 26, money: -20, stress: -16 },
        log: 'Recharged with hot roadside chai.',
      },
      {
        label: 'Stay Focused & Skip',
        hint: '0 min · +4 Stress',
        effects: { time: 0, energy: 0, money: 0, stress: 4 },
        log: 'Skipped chai stall to save time.',
      },
    ],
  },
  {
    id: 'traffic_jam',
    title: 'Delivery Truck Blocking Lane',
    icon: '🚚',
    triggerCondition: 'any',
    routeBias: { main: 1.4, market: 1.6, park: 0.4 },
    description: 'A stalled bakery truck created a sudden morning bottleneck.',
    choices: [
      {
        label: 'Cut Through Narrow Back Alley',
        hint: '0 min · -10 Energy · +16 Stress',
        effects: { time: 0, energy: -10, money: 0, stress: 16 },
        log: 'Detoured quickly through a narrow alley.',
      },
      {
        label: 'Wait for Lane to Clear',
        hint: '+4 min · +4 Stress',
        effects: { time: 4, energy: 2, money: 0, stress: 4 },
        log: 'Waited for the blocked lane to clear.',
      },
    ],
  },
  {
    id: 'friend_lift',
    title: 'Classmate Waves From Scooter!',
    icon: '🛵',
    triggerCondition: 'late_pressure',
    routeBias: { main: 1.2, market: 1.0, park: 1.2 },
    description: 'Your friend Priya spots you rushing toward campus and waves you over!',
    choices: [
      {
        label: 'Hop On for Half a Block',
        hint: '-2 min saved · -8 Stress · Free!',
        effects: { time: -2, energy: 8, money: 0, stress: -8 },
        log: 'Got a clutch quick lift from classmate Priya!',
      },
      {
        label: 'Wave Thanks & Keep Own Pace',
        hint: '+1 min · -2 Stress',
        effects: { time: 1, energy: 0, money: 0, stress: -2 },
        log: 'Kept own pace after greeting Priya.',
      },
    ],
  },
];

export function formatClock(totalMinutes) {
  const clamped = Math.max(0, Math.round(totalMinutes));
  const hours24 = Math.floor(clamped / 60);
  const mins = clamped % 60;
  const suffix = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${String(hours12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${suffix}`;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function computeScore({ won, timeMinutes, energy, money, stress, dodges, hits, prepCount, pickups }) {
  const minutesRemaining = Math.max(0, GAME_DEADLINE_MINUTES - timeMinutes);
  const baseAttendance = won ? 500 : 0;
  const timeBonus = won ? Math.round(minutesRemaining * 25) : 0;
  const energyBonus = Math.round(energy * 3);
  const moneyBonus = Math.round(money * 2);
  const cleanCommuteBonus = Math.max(0, dodges * 12 + pickups * 25 - hits * 40);
  const prepBonus = prepCount * 35;
  const stressPenalty = Math.round(stress * 2);
  const total = Math.max(0, baseAttendance + timeBonus + energyBonus + moneyBonus + cleanCommuteBonus + prepBonus - stressPenalty);

  let grade = 'F';
  let rankTitle = 'Missed Attendance';
  if (won) {
    if (total >= 1350) { grade = 'S'; rankTitle = '9 AM Legend'; }
    else if (total >= 1100) { grade = 'A'; rankTitle = 'Top Scholar'; }
    else if (total >= 860) { grade = 'B'; rankTitle = 'Punctual Pro'; }
    else { grade = 'C'; rankTitle = 'Barely Made It'; }
  }

  return {
    total,
    grade,
    rankTitle,
    minutesRemaining: Math.round(minutesRemaining),
    breakdown: [
      { label: 'On-Time Attendance', value: baseAttendance, positive: true },
      { label: `Time Margin (${Math.round(minutesRemaining)} min left)`, value: timeBonus, positive: true },
      { label: `Energy Saved (${Math.round(energy)}%)`, value: energyBonus, positive: true },
      { label: `Budget Remaining (₹${Math.round(money)})`, value: moneyBonus, positive: true },
      { label: 'Dodges, Pickups & Prep', value: cleanCommuteBonus + prepBonus, positive: true },
      { label: `Stress Penalty (${Math.round(stress)}%)`, value: -stressPenalty, positive: false },
    ],
  };
}
