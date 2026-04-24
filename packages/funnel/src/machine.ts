import type { FunnelStage, FunnelEvent } from '@techmap/types';

type EventType = FunnelEvent['type'];

const STAGE_TRANSITIONS: Record<FunnelStage, Partial<Record<EventType, FunnelStage>>> = {
  awareness: {
    cta_clicked: 'consideration',
    painel_opened: 'consideration',
  },
  consideration: {
    filter_applied: 'activation',
    vaga_viewed: 'activation',
    vaga_clicked_external: 'activation',
  },
  activation: {
    session_returned: 'retention',
  },
  retention: {},
};

export function advanceFunnelStage(current: FunnelStage, event: FunnelEvent): FunnelStage {
  const transitions = STAGE_TRANSITIONS[current];
  return transitions[event.type] ?? current;
}

export function deriveStageFromEvents(events: FunnelEvent[]): FunnelStage {
  return events.reduce<FunnelStage>(
    (stage, event) => advanceFunnelStage(stage, event),
    'awareness'
  );
}
