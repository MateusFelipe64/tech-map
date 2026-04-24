import type { FunnelEvent, HealthScore } from '@techmap/types';
import {
  ENGAGEMENT_WINDOW_MS,
  RISK_THRESHOLD_MS,
  CHURN_THRESHOLD_MS,
} from './constants';

interface SessionSummary {
  sessionCount: number;
  lastActivityAt: number | null;
  hasRecentFilter: boolean;
}

function summariseSessions(events: FunnelEvent[], now: number): SessionSummary {
  let sessionCount = 0;
  let lastActivityAt: number | null = null;
  let hasRecentFilter = false;

  for (const event of events) {
    if (event.type === 'session_returned') {
      sessionCount = Math.max(sessionCount, event.sessionCount);
    }
    if (lastActivityAt === null || event.at > lastActivityAt) {
      lastActivityAt = event.at;
    }
    if (
      event.type === 'filter_applied' &&
      now - event.at <= ENGAGEMENT_WINDOW_MS
    ) {
      hasRecentFilter = true;
    }
  }

  return { sessionCount, lastActivityAt, hasRecentFilter };
}

export function computeHealthScore(events: FunnelEvent[], now: number = Date.now()): HealthScore {
  const { sessionCount, lastActivityAt, hasRecentFilter } = summariseSessions(events, now);

  if (lastActivityAt === null) return 'em risco';

  const daysSinceActivity = now - lastActivityAt;

  if (daysSinceActivity > CHURN_THRESHOLD_MS) return 'churn iminente';
  if (daysSinceActivity > RISK_THRESHOLD_MS) return 'em risco';
  if (sessionCount >= 3 && hasRecentFilter) return 'engajado';

  return 'ativo';
}
