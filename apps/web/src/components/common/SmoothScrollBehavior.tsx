'use client';

import { useEffect } from 'react';

const DESKTOP_SCROLL_QUERY = '(min-width: 1025px) and (pointer: fine)';

function hasScrollableParent(target: EventTarget | null) {
  let element = target instanceof Element ? target : null;

  while (element && element !== document.body) {
    const style = window.getComputedStyle(element);
    const overflowY = style.overflowY;
    if (
      ['auto', 'scroll', 'overlay'].includes(overflowY) &&
      element.scrollHeight > element.clientHeight + 1
    ) {
      return true;
    }
    element = element.parentElement;
  }

  return false;
}

export function SmoothScrollBehavior() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia(DESKTOP_SCROLL_QUERY).matches) return;

    let frameId = 0;
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let internalScroll = false;

    const root = document.documentElement;
    root.dataset.smoothScroll = 'true';

    const getMaxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight);

    const tick = () => {
      const delta = targetY - currentY;

      if (Math.abs(delta) < 0.5) {
        currentY = targetY;
        frameId = 0;
        return;
      }

      currentY += delta * 0.12;
      internalScroll = true;
      window.scrollTo({ top: currentY, behavior: 'auto' });
      internalScroll = false;
      frameId = window.requestAnimationFrame(tick);
    };

    const requestTick = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(tick);
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || Math.abs(event.deltaY) < 1) return;
      if (hasScrollableParent(event.target)) return;

      event.preventDefault();
      targetY = Math.min(Math.max(targetY + event.deltaY, 0), getMaxScroll());
      requestTick();
    };

    const handleScroll = () => {
      if (internalScroll) return;
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const handleResize = () => {
      const maxScroll = getMaxScroll();
      currentY = Math.min(window.scrollY, maxScroll);
      targetY = Math.min(targetY, maxScroll);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      delete root.dataset.smoothScroll;
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return null;
}
