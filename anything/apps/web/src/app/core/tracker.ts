// CQAF Core Tracker
// Matches import: from "../core/tracker"

export interface TrackEventPayload {
  sessionId: string;
  mode?: string;
  type: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

/**
 * Wraps an event payload with CQAF metadata before sending.
 * Use this in CQAF mode to enrich events with framework context.
 */
export function cqafEventWrapper(payload: TrackEventPayload): TrackEventPayload {
  return {
    ...payload,
    metadata: {
      ...payload.metadata,
      _cqaf: payload.mode === 'cqaf',
      _wrapped: true,
      _wrappedAt: payload.timestamp,
    },
  };
}

/**
 * Sends a tracking event to the /api/events endpoint.
 * The API will store it in the DB and forward to the Python backend if available.
 */
export async function trackEvent(payload: TrackEventPayload): Promise<void> {
  const res = await fetch('/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`trackEvent failed: ${res.status} ${res.statusText}`);
  }
}
