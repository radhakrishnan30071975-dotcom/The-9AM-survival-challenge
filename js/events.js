// Rule-based & weighted-random event scheduler.
// NOTE: No external AI model or LLM API is used. Events are selected by transparent
// deterministic conditions (route, progress checkpoints, prep state, energy/time thresholds)
// combined with weighted random selection to keep every run fresh and testable.

import { UNEXPECTED_EVENTS, GAME_DEADLINE_MINUTES } from './config.js';

export class EventEngine {
  constructor() {
    this.reset();
  }

  reset() {
    this.usedIds = new Set();
    this.triggeredCheckpoints = new Set();
    this.history = [];
  }

  getCheckpoints(route) {
    if (route.eventCount >= 3) return [0.24, 0.52, 0.78];
    if (route.eventCount === 2) return [0.34, 0.72];
    return [0.55];
  }

  checkTrigger(progress, state) {
    const checkpoints = this.getCheckpoints(state.route);
    for (let i = 0; i < checkpoints.length; i++) {
      const cp = checkpoints[i];
      if (!this.triggeredCheckpoints.has(i) && progress >= cp) {
        this.triggeredCheckpoints.add(i);
        return this.pickEvent(progress, state);
      }
    }
    return null;
  }

  pickEvent(progress, state) {
    const candidates = UNEXPECTED_EVENTS.filter((e) => !this.usedIds.has(e.id));
    if (candidates.length === 0) return null;

    const weighted = candidates.map((event) => {
      let weight = event.routeBias[state.route.id] ?? 1.0;

      // Deterministic context rules:
      if (event.triggerCondition === 'gate_approach') {
        weight *= progress >= 0.6 ? 2.4 : 0.25;
      }
      if (event.triggerCondition === 'low_energy_boost') {
        weight *= state.energy < 55 ? 2.2 : 0.7;
      }
      if (event.triggerCondition === 'late_pressure') {
        const left = GAME_DEADLINE_MINUTES - state.timeMinutes;
        weight *= left < 24 ? 2.2 : 0.65;
      }
      return { event, weight };
    });

    const totalWeight = weighted.reduce((acc, item) => acc + item.weight, 0);
    let roll = Math.random() * totalWeight;
    for (const item of weighted) {
      roll -= item.weight;
      if (roll <= 0) {
        this.usedIds.add(item.event.id);
        return item.event;
      }
    }
    const fallback = weighted[0].event;
    this.usedIds.add(fallback.id);
    return fallback;
  }

  resolveChoice(event, choiceIndex, state) {
    const choice = event.choices[choiceIndex];
    if (!choice) return null;

    let time = choice.effects.time;
    let energy = choice.effects.energy;
    let money = choice.effects.money;
    let stress = choice.effects.stress;
    let summary = choice.log;

    // Rule check: Packing ID during morning prep eliminates the security delay!
    if (choice.dynamic === 'id_check_pass') {
      if (state.prepChoices.has('id_notes')) {
        time = 0;
        energy = 0;
        stress = -6;
        summary = 'Breezed past Security using the ID packed during Morning Prep!';
      } else {
        summary = 'Forgot ID card — delayed +4 min by Security check!';
      }
    }

    this.history.push({
      eventTitle: event.title,
      choiceLabel: choice.label,
      summary,
      effects: { time, energy, money, stress },
    });

    return { time, energy, money, stress, summary };
  }
}
