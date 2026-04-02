'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const DESKTOP_CURSOR_QUERY = '(min-width: 1025px) and (pointer: fine)';
const INTERACTIVE_SELECTOR = 'a, button, .button-link, summary, [role="button"]';
const ALTER_SELECTOR = [
  '.button-link',
  '.site-nav__item > a',
  '.quick-access-card',
  '.feature-panel',
  '.service-card',
  '.news-list-item',
  '.gallery-slider__card',
  '.faq-item summary',
  '.news-column__header a',
].join(', ');

type CursorVariant = 'default' | 'alter';

export function MagicCursor() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia(DESKTOP_CURSOR_QUERY).matches) return;

    const cursor = cursorRef.current;
    const ball = ballRef.current;

    if (!cursor || !ball) return;

    const interactiveElements = Array.from(document.querySelectorAll<HTMLElement>(INTERACTIVE_SELECTOR));
    const alterElements = new Set(document.querySelectorAll<HTMLElement>(ALTER_SELECTOR));

    let gsapModule:
      | {
          set: typeof import('gsap').gsap.set;
          to: typeof import('gsap').gsap.to;
          quickTo: typeof import('gsap').gsap.quickTo;
        }
      | undefined;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cleanupFns: Array<() => void> = [];

    const setBallState = (variant: CursorVariant) => {
      if (!gsapModule) return;

      const baseProps = {
        duration: 0.22,
        ease: 'power2.out',
      };

      if (variant === 'alter') {
        gsapModule.to(ball, {
          ...baseProps,
          width: 42,
          height: 42,
          scale: 1,
          opacity: 1,
          borderWidth: 2,
          backgroundColor: 'rgba(204, 235, 45, 0.12)',
          borderColor: 'rgba(15, 67, 61, 0.72)',
          yPercent: -50,
        });
        return;
      }

      gsapModule.to(ball, {
        ...baseProps,
        width: 24,
        height: 24,
        scale: 1,
        opacity: 1,
        borderWidth: 2,
        backgroundColor: 'rgba(204, 235, 45, 0.16)',
        borderColor: 'rgba(15, 67, 61, 0.82)',
        yPercent: -50,
      });
    };

    const addListener = <K extends keyof HTMLElementEventMap>(
      element: HTMLElement | Document,
      type: K,
      handler: (event: HTMLElementEventMap[K]) => void,
      options?: AddEventListenerOptions,
    ) => {
      element.addEventListener(type, handler as EventListener, options);
      cleanupFns.push(() => element.removeEventListener(type, handler as EventListener, options));
    };

    void (async () => {
      const { gsap } = await import('gsap');
      gsapModule = gsap;

      gsap.set(cursor, { autoAlpha: 1 });
      gsap.set(ball, {
        xPercent: -50,
        yPercent: -50,
        x: mouse.x,
        y: mouse.y,
        width: 24,
        height: 24,
        borderWidth: 2,
        scale: 1,
        opacity: 1,
      });

      const moveX = gsap.quickTo(ball, 'x', { duration: 0.14, ease: 'power3.out' });
      const moveY = gsap.quickTo(ball, 'y', { duration: 0.14, ease: 'power3.out' });

      const handleMouseMove = (event: MouseEvent) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        moveX(mouse.x);
        moveY(mouse.y);
        gsap.to(cursor, { duration: 0.16, autoAlpha: 1, ease: 'power2.out' });
      };

      const handleDocumentLeave = () => {
        gsap.to(cursor, { duration: 0.2, autoAlpha: 0, ease: 'power2.out' });
      };

      const handleDocumentEnter = () => {
        gsap.to(cursor, { duration: 0.2, autoAlpha: 1, ease: 'power2.out' });
      };

      addListener(document, 'mousemove', handleMouseMove);
      addListener(document, 'mouseleave', handleDocumentLeave);
      addListener(document, 'mouseenter', handleDocumentEnter);

      interactiveElements.forEach((element) => {
        if (alterElements.has(element)) return;

        const onEnter = () => setBallState('alter');
        const onLeave = () => setBallState('default');
        addListener(element, 'mouseenter', onEnter);
        addListener(element, 'mouseleave', onLeave);
      });

      alterElements.forEach((element) => {
        if (labelElements.has(element)) return;

        const onEnter = () => setBallState('alter');
        const onLeave = () => setBallState('default');
        addListener(element, 'mouseenter', onEnter);
        addListener(element, 'mouseleave', onLeave);
      });

      setBallState('default');
    })();

    return () => {
      cleanupFns.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return (
    <div ref={cursorRef} id="magic-cursor" aria-hidden="true">
      <div ref={ballRef} id="ball" />
    </div>
  );
}
