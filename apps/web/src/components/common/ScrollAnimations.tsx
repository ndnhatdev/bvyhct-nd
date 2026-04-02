'use client';

import { useEffect } from 'react';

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
    });
}

export function ScrollAnimations() {
  useEffect(() => {
    const safeMode = true;

    if (safeMode) {
      revealHiddenContent();
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealHiddenContent();
      return;
    }

    // Safety net: if GSAP fails to reveal elements after 3s, force them visible
    const safetyTimer = setTimeout(() => {
      revealHiddenContent();
    }, 3000);

    let killed = false;
    const allTriggers: { kill: () => void }[] = [];

    (async () => {
      try {
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        if (killed) return;

        gsap.registerPlugin(ScrollTrigger);

        if (!ScrollTrigger || typeof document === 'undefined') {
          revealHiddenContent();
          return;
        }

      /* ─── 1. Section heading: eyebrow slides up first, h2 springs in ──
         Matches Medipro at-animation-heading-style-3 (Back.easeOut per word)  */
      document.querySelectorAll<HTMLElement>('.section-heading').forEach((block) => {
        const eyebrow = block.querySelector<HTMLElement>('.section-heading__eyebrow');
        const h2 = block.querySelector<HTMLElement>('h2');
        if (!eyebrow && !h2) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: 'top 84%',
            once: true,
            toggleActions: 'play none none none',
          },
        });

        if (eyebrow) {
          gsap.set(eyebrow, { autoAlpha: 0, y: 10 });
          tl.to(eyebrow, {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
          });
        }

        if (h2) {
          gsap.set(h2, { autoAlpha: 0, y: 24 });
          tl.to(
            h2,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              ease: 'back.out(1.6)',
            },
            eyebrow ? '-=0.15' : '0',
          );
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((tl as any).scrollTrigger) allTriggers.push((tl as any).scrollTrigger);
      });

      /* ─── 2. Image wipe reveal ─────────────────────────────────────────
         Medipro at-animation-image-style-1:
         Container slides from xPercent: -100, image counter-moves xPercent: +100
         Creates the "curtain opens" reveal effect                         */
      document.querySelectorAll<HTMLElement>('[data-reveal="image"]').forEach((container) => {
        const imgs = container.querySelectorAll<HTMLImageElement>('img');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            once: true,
            toggleActions: 'play none none none',
          },
        });

        gsap.set(container, { autoAlpha: 0, xPercent: -8 });
        tl.to(container, {
          autoAlpha: 1,
          xPercent: 0,
          duration: 1,
          ease: 'power2.out',
        });

        if (imgs.length > 0) {
          gsap.set(imgs, { xPercent: 8, scale: 1.06 });
          tl.to(
            Array.from(imgs),
            {
              xPercent: 0,
              scale: 1,
              duration: 1,
              ease: 'power2.out',
            },
            '<',
          );
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((tl as any).scrollTrigger) allTriggers.push((tl as any).scrollTrigger);
      });

      /* ─── 3. Card / grid stagger reveal ────────────────────────────────
         Medipro services boxes: stagger fadeInUp with 100ms between cards  */
        document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
          const children = Array.from(group.children) as HTMLElement[];
          if (children.length === 0) return;

          gsap.set(children, { autoAlpha: 0, y: 30 });

          const st = ScrollTrigger.create({
            trigger: group,
            start: 'top 83%',
            onEnter: (self) => {
              gsap.to(children, {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: 'power2.out',
              });
              self.kill();
            },
          });

          allTriggers.push(st);
        });

      /* ─── 4. Generic block reveal (CTA band, contact banner, etc.) ─────
         Medipro general fadeInUp — Power2.out, no stagger                  */
        document
          .querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="image"])')
          .forEach((el) => {
            gsap.set(el, { autoAlpha: 0, y: 20 });

            const st = ScrollTrigger.create({
              trigger: el,
              start: 'top 86%',
              onEnter: (self) => {
                gsap.to(el, {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.7,
                  ease: 'power2.out',
                });
                self.kill();
              },
            });

            allTriggers.push(st);
          });

      /* ─── 5. Hero content reveal ───────────────────────────────────────
         Hero section content fades in on page load                        */
      // Hero content is handled by CSS keyframe animation in globals.css
      // (heroFadeUp) — no GSAP dependency needed for initial reveal.

      /* ─── 6. Counter animation ─────────────────────────────────────────
         Animate numbers when they come into view                          */
        document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
          const target = el.getAttribute('data-counter');
          if (!target) return;

          const st = ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            onEnter: (self) => {
              gsap.to(el, {
                innerText: target,
                duration: 2,
                snap: { innerText: 1 },
                ease: 'power2.out',
                onUpdate: function () {
                  el.innerText = Math.ceil(parseFloat(this.targets()[0].innerText)).toLocaleString(
                    'vi-VN',
                  );
                },
              });
              self.kill();
            },
          });

          allTriggers.push(st);
        });

        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      } catch (error) {
        console.error('Scroll animations failed to initialize.', error);
        revealHiddenContent();
      }
    })();

    return () => {
      killed = true;
      clearTimeout(safetyTimer);
      allTriggers.forEach((t) => t.kill());
    };
  }, []);

  return null;
}
