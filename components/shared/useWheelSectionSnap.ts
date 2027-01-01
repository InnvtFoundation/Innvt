'use client';

import { useEffect } from 'react';

const sectionIds = [
  'hero',
  'evolution',
  'phase-1',
  'phase-2',
  'phase-3',
  'phase-4',
  'belief-section',
];

/**
 * Gentle desktop wheel section settling. Native touch, keyboard, focus,
 * anchor navigation, and sections taller than the viewport remain free to scroll.
 */
export function useWheelSectionSnap(reducedMotion: boolean) {
  useEffect(() => {
    if (reducedMotion) return;

    const pointer = window.matchMedia('(pointer: fine)');
    let pendingWheel = false;
    let lastWheelTime = 0;
    let frame = 0;
    let settling = false;

    const cancel = () => {
      pendingWheel = false;
      if (settling && window.__lenis) {
        window.__lenis.scrollTo(window.scrollY, { immediate: true });
      }
      settling = false;
    };

    const onWheel = (event: WheelEvent) => {
      if (!pointer.matches || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        cancel();
        return;
      }
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"], [data-lenis-prevent]')
      ) {
        return;
      }
      pendingWheel = true;
      settling = false;
      lastWheelTime = performance.now();
    };

    const tick = (time: number) => {
      const lenis = window.__lenis;
      if (
        pendingWheel &&
        pointer.matches &&
        lenis &&
        time - lastWheelTime > 180 &&
        Math.abs(lenis.velocity) < 0.1
      ) {
        pendingWheel = false;
        const viewport = window.innerHeight;
        const sections = sectionIds
          .map((id) => document.getElementById(id))
          .filter((section): section is HTMLElement => Boolean(section));
        const currentSection = sections.find((section) => {
          const top = section.getBoundingClientRect().top + window.scrollY;
          return window.scrollY >= top && window.scrollY < top + section.offsetHeight;
        });
        const candidates =
          currentSection &&
          (currentSection.offsetHeight > viewport + 2 || currentSection.id === 'belief-section')
            ? []
            : sections.filter((section) => section.offsetHeight <= viewport + 2);
        const nearest = candidates.reduce<{ top: number; distance: number } | null>(
          (best, section) => {
            const top = section.getBoundingClientRect().top + window.scrollY;
            const distance = Math.abs(window.scrollY - top);
            return !best || distance < best.distance ? { top, distance } : best;
          },
          null,
        );

        if (nearest && nearest.distance > 2 && nearest.distance <= viewport * 0.5) {
          settling = true;
          lenis.scrollTo(nearest.top, {
            duration: 0.35,
            onComplete: () => {
              settling = false;
            },
          });
        }
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', cancel);
    window.addEventListener('pointerdown', cancel);
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('focusin', cancel);
    window.addEventListener('hashchange', cancel);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', cancel);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('focusin', cancel);
      window.removeEventListener('hashchange', cancel);
    };
  }, [reducedMotion]);
}
