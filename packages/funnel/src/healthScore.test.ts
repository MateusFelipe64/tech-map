import { describe, it, expect } from 'vitest';
import { computeHealthScore } from './healthScore';
import type { FunnelEvent } from '@techmap/types';

const DAY_MS = 24 * 60 * 60_000;
const NOW = 1_700_000_000_000;

function makeFilterEvent(daysAgo: number): FunnelEvent {
  return { type: 'filter_applied', filter: {}, at: NOW - daysAgo * DAY_MS };
}

function makeSessionEvent(count: number): FunnelEvent {
  return { type: 'session_returned', sessionCount: count, at: NOW - DAY_MS };
}

describe('computeHealthScore', () => {
  it('returns "em risco" when no events', () => {
    expect(computeHealthScore([], NOW)).toBe('em risco');
  });

  it('returns "ativo" on first visit within 7 days', () => {
    const events: FunnelEvent[] = [{ type: 'landing_viewed', at: NOW - DAY_MS }];
    expect(computeHealthScore(events, NOW)).toBe('ativo');
  });

  it('returns "engajado" with 3+ sessions and recent filter', () => {
    const events: FunnelEvent[] = [makeSessionEvent(3), makeFilterEvent(3)];
    expect(computeHealthScore(events, NOW)).toBe('engajado');
  });

  it('returns "ativo" with 3+ sessions but no recent filter', () => {
    const events: FunnelEvent[] = [makeSessionEvent(3), makeFilterEvent(10)];
    expect(computeHealthScore(events, NOW)).toBe('ativo');
  });

  it('returns "em risco" when last activity > 7 days', () => {
    const events: FunnelEvent[] = [{ type: 'landing_viewed', at: NOW - 8 * DAY_MS }];
    expect(computeHealthScore(events, NOW)).toBe('em risco');
  });

  it('returns "churn iminente" when last activity > 21 days', () => {
    const events: FunnelEvent[] = [{ type: 'landing_viewed', at: NOW - 22 * DAY_MS }];
    expect(computeHealthScore(events, NOW)).toBe('churn iminente');
  });

  it('churn iminente when last activity > 21 days even with many sessions', () => {
    const events: FunnelEvent[] = [
      { type: 'session_returned', sessionCount: 5, at: NOW - 22 * DAY_MS },
      { type: 'filter_applied', filter: {}, at: NOW - 22 * DAY_MS },
    ];
    expect(computeHealthScore(events, NOW)).toBe('churn iminente');
  });
});
