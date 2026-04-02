'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

type SplitResult = {
  chars: HTMLSpanElement[];
  revert: () => void;
};

function revealHiddenContent() {
  if (typeof document === 'undefined') return;

  document
    .querySelectorAll<HTMLElement>(
      [
        '.home-hero__content',
        '.home-hero__media',
        '.section-heading .section-heading__eyebrow',
        '.section-heading h2',
        '[data-reveal]',
        '[data-reveal-group] > *',
      ].join(', '),
    )
    .forEach((element) => {
      element.style.opacity = '1';
      element.style.visibility = 'visible';
      element.style.transform = 'none';
      element.style.animation = 'none';
    });
}

function splitHeadingToChars(element: HTMLElement): SplitResult | null {
  const text = element.textContent;
  if (!text || !text.trim()) return null;

  const originalHtml = element.innerHTML;
  const fragment = document.createDocumentFragment();
  const chars: HTMLSpanElement[] = [];

  text.split(/(\s+)/).forEach((segment) => {
    if (!segment) return;

    if (/^\s+$/.test(segment)) {
      fragment.append(document.createTextNode(segment));
      return;
    }

    const word = document.createElement('span');
    word.className = 'split-word';

    Array.from(segment).forEach((character) => {
      const span = document.createElement('span');
      span.className = 'split-char';
      span.textContent = character;
      chars.push(span);
      word.append(span);
    });

    fragment.append(word);
  });

  element.innerHTML = '';
  element.append(fragment);

  return {
    chars,
    revert: () => {
      element.innerHTML = originalHtml;
    },
  };
}

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealHiddenContent();
      return;
    }

    let killed = false;
    const allTriggers: Array<{ kill: () => void }> = [];
    const revertFns: Array<() => void> = [];

    const safetyTimer = window.setTimeout(() => {
      revealHiddenContent();
    }, 2000);

    void (async () => {
      try {
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        if (killed) return;

        gsap.registerPlugin(ScrollTrigger);

        document.querySelectorAll<HTMLElement>('.section-heading').forEach((block) => {
          const eyebrow = block.querySelector<HTMLElement>('.section-heading__eyebrow');
          const heading = block.querySelector<HTMLElement>('h2');
          if (!eyebrow && !heading) return;

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: block,
              start: 'top 85%',
              once: true,
              toggleActions: 'play none none none',
            },
          });

          if (eyebrow) {
            gsap.set(eyebrow, { autoAlpha: 0, y: 12 });
            timeline.to(eyebrow, {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              ease: 'power2.out',
            });
          }

          if (heading) {
            const split = splitHeadingToChars(heading);

            if (split && split.chars.length > 0) {
              revertFns.push(split.revert);
              gsap.set(split.chars, {
                autoAlpha: 0,
                x: 36,
                y: 8,
                rotateX: -70,
                transformOrigin: '50% 50% -24px',
              });
              timeline.to(
                split.chars,
                {
                  autoAlpha: 1,
                  x: 0,
                  y: 0,
                  rotateX: 0,
                  duration: 0.9,
                  ease: 'back.out(1.6)',
                  stagger: 0.02,
                },
                eyebrow ? '-=0.1' : '0',
              );
            } else {
              gsap.set(heading, { autoAlpha: 0, y: 24 });
              timeline.to(
                heading,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.85,
                  ease: 'back.out(1.6)',
                },
                eyebrow ? '-=0.1' : '0',
              );
            }
          }

          const trigger = (timeline as { scrollTrigger?: { kill: () => void } }).scrollTrigger;
          if (trigger) allTriggers.push(trigger);
        });

        document.querySelectorAll<HTMLElement>('[data-reveal="image"]').forEach((container) => {
          const images = Array.from(container.querySelectorAll<HTMLImageElement>('img'));

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: container,
              start: 'top 82%',
              once: true,
              toggleActions: 'play none none none',
            },
          });

          gsap.set(container, { autoAlpha: 1, xPercent: -100 });
          timeline.to(container, {
            xPercent: 0,
            duration: 1,
            ease: 'power2.out',
          });

          if (images.length > 0) {
            gsap.set(images, { xPercent: 100, scale: 1.04 });
            timeline.to(
              images,
              {
                xPercent: 0,
                scale: 1,
                duration: 1,
                ease: 'power2.out',
              },
              '<',
            );
          }

          const trigger = (timeline as { scrollTrigger?: { kill: () => void } }).scrollTrigger;
          if (trigger) allTriggers.push(trigger);
        });

        document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
          const children = Array.from(group.children) as HTMLElement[];
          if (children.length === 0) return;

          gsap.set(children, { autoAlpha: 0, y: 34 });

          const trigger = ScrollTrigger.create({
            trigger: group,
            start: 'top 84%',
            once: true,
            onEnter: (self) => {
              gsap.to(children, {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power2.out',
              });
              self.kill();
            },
          });

          allTriggers.push(trigger);
        });

        document
          .querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="image"])')
          .forEach((element) => {
            gsap.set(element, { autoAlpha: 0, y: 24 });

            const trigger = ScrollTrigger.create({
              trigger: element,
              start: 'top 86%',
              once: true,
              onEnter: (self) => {
                gsap.to(element, {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.7,
                  ease: 'power2.out',
                });
                self.kill();
              },
            });

            allTriggers.push(trigger);
          });

        window.clearTimeout(safetyTimer);
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      } catch (error) {
        console.error('Scroll animations failed to initialize.', error);
        revealHiddenContent();
      }
    })();

    return () => {
      killed = true;
      window.clearTimeout(safetyTimer);
      allTriggers.forEach((trigger) => trigger.kill());
      revertFns.forEach((revert) => revert());
      revealHiddenContent();
    };
  }, [pathname]);

  return null;
}
