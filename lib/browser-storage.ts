// Storage can be unavailable in private browsing or when site data is blocked.
const memorySession = new Map<string, string>();
const memoryLocal = new Map<string, string>();

export function readSessionValue(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key) ?? memorySession.get(key) ?? null;
  } catch {
    return memorySession.get(key) ?? null;
  }
}

export function writeSessionValue(key: string, value: string): void {
  memorySession.set(key, value);
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Keep the in-memory copy for in-app navigation when browser storage is blocked.
  }
}

export function readLocalValue(key: string): string | null {
  try {
    return window.localStorage.getItem(key) ?? memoryLocal.get(key) ?? null;
  } catch {
    return memoryLocal.get(key) ?? null;
  }
}

export function writeLocalValue(key: string, value: string): void {
  memoryLocal.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Keep the in-memory copy when browser storage is blocked.
  }
}

export function readScrollPosition(key: string): number {
  const raw = readSessionValue(key);
  if (!raw) return 0;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}
