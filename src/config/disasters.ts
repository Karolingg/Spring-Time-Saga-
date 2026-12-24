/**
 * Disaster scenarios that are not open to users yet. Their cards show an
 * "Opening soon" state and simulation routes for them redirect back to the
 * disaster picker. Remove a type from this set to reopen it.
 */
export const COMING_SOON_DISASTERS: ReadonlySet<string> = new Set(['earthquake'])

export function isDisasterOpen(type: string): boolean {
  return !COMING_SOON_DISASTERS.has(type)
}
