/**
 * Holiday meal pre-orders (turkey / ham / lamb / sides + catering trays).
 * Ordering closes Christmas Eve, Dec 24, 2026 at 9:00 PM America/Chicago (CST = UTC-6).
 */
export const HOLIDAY_MEAL_ORDER_END_MS = Date.parse('2026-12-24T21:00:00-06:00');

export function isHolidayMealInWindow(now = Date.now()): boolean {
  return now < HOLIDAY_MEAL_ORDER_END_MS;
}

/** "9d 04h 12m 33s" style countdown; drops the day part on the last day. */
export function formatHolidayCountdown(msLeft: number): string {
  const total = Math.max(0, Math.floor(msLeft / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return d > 0
    ? `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`
    : `${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}
