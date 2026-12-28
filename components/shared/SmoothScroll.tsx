'use client';

import { ReactNode, useEffect, useRef, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOME_SCROLL_STORAGE_KEY } from '@/lib/scroll-keys';
import { readScrollPosition, writeSessionValue } from '@/lib/browser-storage';
import { rememberHomeScroll } from '@/lib/home-scroll';
import { useReducedMotion } from '@/components/shared/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const pointerQuery = '(pointer: fine)';
function subscribePointer(callback: () => void) {
  const media = window.matchMedia(pointerQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function hashPosition(): number | null {
  if (!window.location.hash) return null;
  try {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    return target ? target.getBoundingClientRect().top + window.scrollY : null;
  } catch {
    return null;
  }
}

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribePointer,
    () => window.matchMedia(pointerQuery).matches,
    () => false,
  );
  const previousPath = useRef<string | null>(null);
  const popNavigation = useRef<{ path: string; homeScroll: number } | null>(null);
  const pendingEntry = useRef<{ path: string; position: number } | null>(null);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    const markPopNavigation = () => {
      // Capture before Next.js applies its route-entry scroll behavior.
      popNavigation.current = {
        path: window.location.pathname,
        homeScroll: readScrollPosition(HOME_SCROLL_STORAGE_KEY),
      };
    };
    window.addEventListener('popstate', markPopNavigation);
    window.addEventListener('pagehide', rememberHomeScroll);

    return () => {
      window.history.scrollRestoration = previousRestoration;
      window.removeEventListener('popstate', markPopNavigation);
      window.removeEventListener('pagehide', rememberHomeScroll);
    };
  }, []);

  useEffect(() => {
    const enteringRoute = previousPath.current !== pathname;
    const restoreHome = enteringRoute && pathname === '/' && popNavigation.current?.path === '/'
      ? popNavigation.current.homeScroll
      : null;
    if (enteringRoute) {
      pendingEntry.current = { path: pathname, position: restoreHome ?? hashPosition() ?? 0 };
    }
    previousPath.current = pathname;
    if (enteringRoute) popNavigation.current = null;

    // A preference/input change should retain the reader's current position.
    const retainedPosition = window.scrollY;
    const smooth = pathname === '/' && finePointer && !reducedMotion;
    const lenis = smooth ? new Lenis({
      duration: 0.65,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      infinite: false,
      anchors: true,
      stopInertiaOnNavigate: true,
    }) : null;
    window.__lenis = lenis;

    let saveTimer: ReturnType<typeof setTimeout> | undefined;
    const savePosition = () => {
      if (pathname === '/' && window.location.pathname === '/') {
        writeSessionValue(HOME_SCROLL_STORAGE_KEY, String(Math.max(0, window.scrollY)));
      }
    };
    const onScroll = () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(savePosition, 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const tickerCallback = (time: number) => lenis?.raf(time * 1000);
    // Scroll and entrance durations follow wall time even when rendering is busy,
    // including the native mobile path where GSAP still animates the hero.
    gsap.ticker.lagSmoothing(0);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tickerCallback);
    }

    const entryFrame = requestAnimationFrame(() => {
      // Keep a pending entry across hydration/preference changes that may cancel
      // the first frame before it runs (particularly direct fragment URLs).
      const target = pendingEntry.current?.path === pathname
        ? pendingEntry.current.position
        : retainedPosition;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(target, { immediate: true });
      } else {
        window.scrollTo({ top: target, behavior: 'auto' });
      }
      pendingEntry.current = null;
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event('lenis-ready'));
    });

    return () => {
      cancelAnimationFrame(entryFrame);
      clearTimeout(saveTimer);
      savePosition();
      window.removeEventListener('scroll', onScroll);
      gsap.ticker.remove(tickerCallback);
      if (window.__lenis === lenis) window.__lenis = null;
      lenis?.destroy();
    };
  }, [pathname, reducedMotion, finePointer]);

  return <>{children}</>;
}
