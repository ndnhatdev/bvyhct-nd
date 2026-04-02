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
const MAGNETIC_SELECTOR = ['.button-link', '.site-nav__item > a'].join(', ');

type CursorVariant = 'default' | 'alter' | 'label';

export function MagicCursor() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia(DESKTOP_CURSOR_QUERY).matches) return;

    const cursor = cursorRef.current;
    const ball = ballRef.current;
    const label = labelRef.current;

    if (!cursor || !ball || !label) return;

    const root = document.documentElement;
    root.dataset.magicCursor = 'true';

    const interactiveElements = Array.from(document.querySelectorAll<HTMLElement>(INTERACTIVE_SELECTOR));
    const alterElements = new Set(document.querySelectorAll<HTMLElement>(ALTER_SELECTOR));
    const labelElements = new Set(document.querySelectorAll<HTMLElement>('[data-cursor]'));
    const magneticElements = new Set(document.querySelectorAll<HTMLElement>(MAGNETIC_SELECTOR));

    let gsapModule:
      | {
          set: typeof import('gsap').gsap.set;
          to: typeof import('gsap').gsap.to;
          quickTo: typeof import('gsap').gsap.quickTo;
        }
      | undefined;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let activeVariant: CursorVariant = 'default';

    const cleanupFns: Array<() => void> = [];

    const setBallState = (variant: CursorVariant, text = '') => {
      if (!gsapModule) return;
      activeVariant = variant;

      const baseProps = {
        duration: 0.28,
        ease: 'power2.out',
      };

      if (variant === 'alter') {
        gsapModule.to(ball, {
          ...baseProps,
          width: 56,
          height: 56,
          scale: 1,
          opacity: 1,
          borderWidth: 1.5,
          backgroundColor: 'rgba(204, 235, 45, 0.18)',
          borderColor: 'rgba(15, 67, 61, 0.45)',
          color: '#0f433d',
          yPercent: -50,
        });
        gsapModule.to(label, { duration: 0.18, autoAlpha: 0, scale: 0.72, ease: 'power2.out' });
        return;
      }

      if (variant === 'label') {
        label.textContent = text;
        gsapModule.to(ball, {
          ...baseProps,
          width: 88,
          height: 88,
          scale: 1,
          opacity: 1,
          borderWidth: 2,
          backgroundColor: '#cceb2d',
          borderColor: '#0f433d',
          color: '#0f433d',
          yPercent: -58,
        });
        gsapModule.to(label, { duration: 0.2, autoAlpha: 1, scale: 1, ease: 'power2.out' });
        return;
      }

      gsapModule.to(ball, {
        ...baseProps,
        width: 18,
        height: 18,
        scale: 1,
        opacity: 1,
        borderWidth: 2,
        backgroundColor: '#cceb2d',
        borderColor: '#0f433d',
        color: '#0f433d',
        yPercent: -50,
      });
      gsapModule.to(label, { duration: 0.18, autoAlpha: 0, scale: 0.72, ease: 'power2.out' });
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
        width: 18,
        height: 18,
        borderWidth: 2,
        scale: 1,
        opacity: 1,
      });
      gsap.set(label, { autoAlpha: 0, scale: 0.72 });

      const moveX = gsap.quickTo(ball, 'x', { duration: 0.16, ease: 'power3.out' });
      const moveY = gsap.quickTo(ball, 'y', { duration: 0.16, ease: 'power3.out' });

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
        if (alterElements.has(element) || labelElements.has(element)) return;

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

      labelElements.forEach((element) => {
        const onEnter = () => setBallState('label', element.dataset.cursor ?? 'Xem');
        const onLeave = () => setBallState('default');
        addListener(element, 'mouseenter', onEnter);
        addListener(element, 'mouseleave', onLeave);
      });

      magneticElements.forEach((element) => {
        const onMouseMove = (event: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const offsetX = event.clientX - rect.left - rect.width / 2;
          const offsetY = event.clientY - rect.top - rect.height / 2;

          gsap.to(element, {
            duration: 0.28,
            x: offsetX * 0.18,
            y: offsetY * 0.18,
            ease: 'power3.out',
          });

          if (activeVariant !== 'label') {
            gsap.to(ball, {
              duration: 0.28,
              scale: 1.22,
              ease: 'power2.out',
            });
          }
        };

        const onMouseLeave = () => {
          gsap.to(element, {
            duration: 0.28,
            x: 0,
            y: 0,
            clearProps: 'transform',
            ease: 'power3.out',
          });

          if (activeVariant !== 'label') {
            gsap.to(ball, {
              duration: 0.28,
              scale: 1,
              ease: 'power2.out',
            });
          }
        };

        addListener(element, 'mousemove', onMouseMove);
        addListener(element, 'mouseleave', onMouseLeave);
      });

      setBallState('default');
    })();

    return () => {
      delete root.dataset.magicCursor;
      cleanupFns.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return (
    <div ref={cursorRef} id="magic-cursor" aria-hidden="true">
      <div ref={ballRef} id="ball">
        <span ref={labelRef} id="ball-label" />
      </div>
    </div>
  );
}
