import { SHEETS_URL } from '../config';

export const TELEMETRY_ENABLED = Boolean(SHEETS_URL);

function sum(obj = {}) {
  return Object.values(obj).reduce((a, b) => a + b, 0);
}

function classify(choice) {
  const score = sum(choice.effects?.stats) + sum(choice.effects?.relationships);
  if (score > 0) return 'correct';
  if (score < 0) return 'wrong';
  return 'neutral';
}

// Anonymous: sends playerId only, never the player's name.
export function sendResponse(state, event, choice) {
  if (!SHEETS_URL) return;

  const payload = {
    playerId: state.playerId ?? 'unknown',
    day: state.day,
    shift: state.shift,
    category: event.category,
    eventId: event.id,
    eventTitle: event.title,
    choiceId: choice.id,
    result: classify(choice),
    stats: state.stats,
    relationships: state.relationships,
  };

  // text/plain + no-cors avoids a CORS preflight that Apps Script can't answer.
  fetch(SHEETS_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
}
