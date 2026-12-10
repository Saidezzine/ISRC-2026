import { DateItem, Phase, Status } from '../models';

/** Same logic as the backend's /api/status, so the static site shows the same banner. */
export function computeStatus(phases: Phase[], dates: DateItem[], programPublished: boolean): Status {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Vienna' });
  const phase = phases.find((p) => p.until === null || today <= p.until) ?? phases[phases.length - 1];
  const next = dates.find((d) => d.date >= today) ?? null;

  let { label, detail } = phase;
  if (phase.id === 'programme' && programPublished) {
    label = 'Programme available';
    detail = 'The final programme is online. See the programme page.';
  }
  return { today, phase: phase.id, label, detail, next };
}
