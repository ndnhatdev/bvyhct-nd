'use client';

import { useEffect, useRef } from 'react';

const DESKTOP_CURSOR_QUERY = '(min-width: 1025px) and (pointer: fine)';

export function MagicCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia(DESKTOP_CURSOR_QUERY).matches) return;

    const cursor = cursorRef.current;
    const ball = ballRef.current;

    if (!cursor || !ball) return;

    let rafId = 0;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ratio = 0.2;
    let handleMouseMove: ((event: MouseEvent) => void) | undefined;
    let handleDocumentLeave: (() => void) | undefined;
    let handleDocumentEnter: (() => void) | undefined;

    void (async () => {
      const { gsap } = await import('gsap');

      gsap.set(cursor, {
        autoAlpha: 1,
      });

      gsap.set(ball, {
        xPercent: -50,
        yPercent: -50,
        x: pos.x,
        y: pos.y,
        width: 12,
        height: 12,
        scale: 1,
        opacity: 0.95,
      });

      handleMouseMove = (event: MouseEvent) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        gsap.to(cursor, { duration: 0.15, autoAlpha: 1, ease: 'power2.out' });
      };

      handleDocumentLeave = () => {
        gsap.to(cursor, { duration: 0.2, autoAlpha: 0, ease: 'power2.out' });
      };

      handleDocumentEnter = () => {
        gsap.to(cursor, { duration: 0.2, autoAlpha: 1, ease: 'power2.out' });
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseleave', handleDocumentLeave);
      document.addEventListener('mouseenter', handleDocumentEnter);

      const tick = () => {
        pos.x += (mouse.x - pos.x) * ratio;
        pos.y += (mouse.y - pos.y) * ratio;
        gsap.set(ball, { x: pos.x, y: pos.y });
        rafId = window.requestAnimationFrame(tick);
      };

      tick();
    })();

    return () => {
      if (handleMouseMove) document.removeEventListener('mousemove', handleMouseMove);
      if (handleDocumentLeave) document.removeEventListener('mouseleave', handleDocumentLeave);
      if (handleDocumentEnter) document.removeEventListener('mouseenter', handleDocumentEnter);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={cursorRef} id="magic-cursor" aria-hidden="true">
      <div ref={ballRef} id="ball" />
    </div>
  );
}
