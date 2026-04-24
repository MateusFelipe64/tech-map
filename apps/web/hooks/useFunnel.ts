'use client';

import { useCallback, useEffect, useState } from 'react';
import type { FunnelEvent, FunnelStage, HealthScore } from '@techmap/types';
import {
  trackEvent,
  readEvents,
  checkAndRecordSession,
  deriveStageFromEvents,
  computeHealthScore,
} from '@techmap/funnel';

interface FunnelState {
  stage: FunnelStage;
  events: FunnelEvent[];
  healthScore: HealthScore;
  track: (event: FunnelEvent) => void;
}

export function useFunnel(): FunnelState {
  const [events, setEvents] = useState<FunnelEvent[]>([]);

  useEffect(() => {
    const stored = readEvents();
    setEvents(stored);

    const { isReturn, sessionCount } = checkAndRecordSession();
    if (isReturn) {
      const returnEvent: FunnelEvent = {
        type: 'session_returned',
        sessionCount,
        at: Date.now(),
      };
      trackEvent(returnEvent);
      setEvents((prev) => [...prev, returnEvent]);
    }
  }, []);

  const track = useCallback((event: FunnelEvent) => {
    trackEvent(event);
    setEvents((prev) => [...prev, event]);
  }, []);

  const stage = deriveStageFromEvents(events);
  const healthScore = computeHealthScore(events);

  return { stage, events, healthScore, track };
}
