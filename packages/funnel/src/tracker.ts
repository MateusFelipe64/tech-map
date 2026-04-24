import type { FunnelEvent } from '@techmap/types';
import { STORAGE_KEY_EVENTS, STORAGE_KEY_SESSION, MAX_STORED_EVENTS, SESSION_GAP_MS } from './constants';

interface SessionState {
  sessionCount: number;
  lastSeenAt: number;
}

function readEvents(): FunnelEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_EVENTS);
    if (!raw) return [];
    return JSON.parse(raw) as FunnelEvent[];
  } catch {
    return [];
  }
}

function writeEvents(events: FunnelEvent[]): void {
  const trimmed = events.slice(-MAX_STORED_EVENTS);
  localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(trimmed));
}

function readSession(): SessionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SESSION);
    if (!raw) return { sessionCount: 0, lastSeenAt: 0 };
    return JSON.parse(raw) as SessionState;
  } catch {
    return { sessionCount: 0, lastSeenAt: 0 };
  }
}

function writeSession(state: SessionState): void {
  localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(state));
}

export function trackEvent(event: FunnelEvent): void {
  const events = readEvents();
  writeEvents([...events, event]);
}

export function checkAndRecordSession(): { isReturn: boolean; sessionCount: number } {
  const now = Date.now();
  const session = readSession();
  const isReturn = session.lastSeenAt > 0 && now - session.lastSeenAt > SESSION_GAP_MS;

  const nextCount = isReturn ? session.sessionCount + 1 : Math.max(session.sessionCount, 1);
  writeSession({ sessionCount: nextCount, lastSeenAt: now });

  return { isReturn, sessionCount: nextCount };
}

export { readEvents };
