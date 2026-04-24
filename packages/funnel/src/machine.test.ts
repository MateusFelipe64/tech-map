import { describe, it, expect } from 'vitest';
import { advanceFunnelStage, deriveStageFromEvents } from './machine';
import type { FunnelEvent } from '@techmap/types';

const NOW = Date.now();

describe('advanceFunnelStage', () => {
  it('stays at awareness on landing_viewed', () => {
    const event: FunnelEvent = { type: 'landing_viewed', at: NOW };
    expect(advanceFunnelStage('awareness', event)).toBe('awareness');
  });

  it('advances awareness → consideration on cta_clicked', () => {
    const event: FunnelEvent = { type: 'cta_clicked', label: 'Ver vagas', at: NOW };
    expect(advanceFunnelStage('awareness', event)).toBe('consideration');
  });

  it('advances awareness → consideration on painel_opened', () => {
    const event: FunnelEvent = { type: 'painel_opened', at: NOW };
    expect(advanceFunnelStage('awareness', event)).toBe('consideration');
  });

  it('advances consideration → activation on filter_applied', () => {
    const event: FunnelEvent = { type: 'filter_applied', filter: {}, at: NOW };
    expect(advanceFunnelStage('consideration', event)).toBe('activation');
  });

  it('advances consideration → activation on vaga_viewed', () => {
    const event: FunnelEvent = { type: 'vaga_viewed', vagaId: 1, nivel: 'Júnior', at: NOW };
    expect(advanceFunnelStage('consideration', event)).toBe('activation');
  });

  it('advances activation → retention on session_returned', () => {
    const event: FunnelEvent = { type: 'session_returned', sessionCount: 2, at: NOW };
    expect(advanceFunnelStage('activation', event)).toBe('retention');
  });

  it('stays at retention on any event', () => {
    const event: FunnelEvent = { type: 'session_returned', sessionCount: 5, at: NOW };
    expect(advanceFunnelStage('retention', event)).toBe('retention');
  });
});

describe('deriveStageFromEvents', () => {
  it('returns awareness with no events', () => {
    expect(deriveStageFromEvents([])).toBe('awareness');
  });

  it('derives full funnel journey', () => {
    const events: FunnelEvent[] = [
      { type: 'landing_viewed', at: NOW },
      { type: 'cta_clicked', label: 'Ver vagas', at: NOW + 1 },
      { type: 'filter_applied', filter: { nivel: 'Júnior' }, at: NOW + 2 },
      { type: 'session_returned', sessionCount: 2, at: NOW + 3 },
    ];
    expect(deriveStageFromEvents(events)).toBe('retention');
  });
});
