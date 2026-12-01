const GROUPS = ['stats', 'relationships'];

function deltaFor(choice, group, key) {
  return choice.effects?.[group]?.[key] ?? 0;
}

// 0 = worst available choice for this key in the event, 1 = best.
function normalizedScore(event, choice, group, key) {
  const deltas = event.choices.map((c) => deltaFor(c, group, key));
  const best = Math.max(...deltas);
  const worst = Math.min(...deltas);
  if (best === worst) return null;
  return (deltaFor(choice, group, key) - worst) / (best - worst);
}

function touchedKeys(event, group) {
  const keys = new Set();
  for (const c of event.choices) {
    for (const key of Object.keys(c.effects?.[group] ?? {})) keys.add(key);
  }
  return keys;
}

// Each competency/relationship is the average normalized score of the events
// that measure it (0-100), so it can't saturate no matter how many are answered.
function applyScores(state, event, choice) {
  const tally = {};
  const next = {};

  for (const group of GROUPS) {
    tally[group] = { ...(state.tally?.[group] ?? {}) };
    next[group] = { ...state[group] };

    for (const key of touchedKeys(event, group)) {
      const score = normalizedScore(event, choice, group, key);
      if (score === null) continue;

      const prev = tally[group][key] ?? { sum: 0, count: 0 };
      const entry = { sum: prev.sum + score, count: prev.count + 1 };
      tally[group][key] = entry;
      next[group][key] = Math.round((entry.sum / entry.count) * 100);
    }
  }

  return { tally, stats: next.stats, relationships: next.relationships };
}

// Applies a chosen choice's effects to player state and appends a log entry.
export function resolveChoice(state, event, choice) {
  const { tally, stats, relationships } = applyScores(state, event, choice);

  const flags = { ...state.flags };
  for (const flag of choice.setFlags || []) {
    flags[flag] = true;
  }

  const logEntry = {
    day: state.day,
    shift: state.shift,
    eventId: event.id,
    eventTitle: event.title,
    choiceId: choice.id,
    choiceText: choice.text,
    feedback: choice.feedback,
  };

  return {
    ...state,
    stats,
    relationships,
    tally,
    flags,
    log: [...state.log, logEntry],
  };
}
