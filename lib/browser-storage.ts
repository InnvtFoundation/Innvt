// Storage can be unavailable in private browsing or when site data is blocked.
// Keep navigation functional and retain a best-effort copy for this page session.
const memory = new Map<string, string>();

export function readSessionValue(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

export function writeSessionValue(key: string, value: string): void {
  memory.set(key, value);
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // A blocked storage API must not interrupt links or scroll restoration.
  }
}

export function removeSessionValue(key: string): void {
  memory.delete(key);
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // The in-memory copy has already been cleared.
  }
}

export function readScrollPosition(key: string): number {
  const position = Number(readSessionValue(key));
  return Number.isFinite(position) && position >= 0 ? position : 0;
}
