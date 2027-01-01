import { writeSessionValue } from '@/lib/browser-storage';
import { HOME_SCROLL_STORAGE_KEY } from '@/lib/scroll-keys';

export function rememberHomeScroll(): void {
  if (typeof window !== 'undefined' && window.location.pathname === '/') {
    writeSessionValue(HOME_SCROLL_STORAGE_KEY, String(Math.max(0, window.scrollY)));
  }
}
