type Fbq = (...args: unknown[]) => void;

/**
 * Sends a standard Meta Pixel event. If the pixel script has not initialised yet,
 * retries once after 2s. `eventId` lets Meta de-duplicate the same event
 * (e.g. a Purchase sent twice, or later the same event from the Conversions API).
 */
export function fbqTrack(event: string, params?: Record<string, unknown>, eventId?: string) {
  const send = () => {
    const fbq = (window as Window & { fbq?: Fbq }).fbq;
    if (typeof fbq !== "function") return false;
    if (eventId) fbq("track", event, params, { eventID: eventId });
    else fbq("track", event, params);
    return true;
  };
  if (!send()) setTimeout(send, 2000);
}

/** Short unique id for an order, used as the Purchase event id. */
export function newOrderId() {
  return `CG-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`.toUpperCase();
}

/** True the first time it is called for a given key on this browser, false afterwards. */
export function firstTimeFor(key: string) {
  try {
    const k = `cg_tracked_${key}`;
    if (localStorage.getItem(k)) return false;
    localStorage.setItem(k, String(Date.now()));
    return true;
  } catch {
    // Storage blocked (private mode etc.) — fall back to sending.
    return true;
  }
}
