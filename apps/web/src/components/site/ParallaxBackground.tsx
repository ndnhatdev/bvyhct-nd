'use client';

import { useEffect, useRef } from 'react';

export function ParallaxBackground() {
  const rafId = useRef<number | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }

      rafId.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const body = document.body;
        
        if (!body) return;

        // Parallax nhẹ cho background::before (ảnh)
        const parallaxSpeed = 0.3;
        const offsetY = scrollY * parallaxSpeed;
        
        // Tạo style động để điều chỉnh background-position
        let styleBefore = document.querySelector('style[data-parallax-before]') as HTMLStyleElement;
        if (!styleBefore) {
          styleBefore = document.createElement('style');
          styleBefore.setAttribute('data-parallax-before', 'true');
          document.head.appendChild(styleBefore);
        }
        styleBefore.textContent = `
          body::before {
            background-position: center calc(30% + ${offsetY}px) !important;
          }
        `;

        // Fade overlay điều chỉnh theo scroll
        const fadeEnd = 600;
        const fadeProgress = Math.min(Math.max(scrollY / fadeEnd, 0), 1);
        
        let styleAfter = document.querySelector('style[data-parallax-after]') as HTMLStyleElement;
        if (!styleAfter) {
          styleAfter = document.createElement('style');
          styleAfter.setAttribute('data-parallax-after', 'true');
          document.head.appendChild(styleAfter);
        }
        styleAfter.textContent = `
          body::after {
            opacity: ${0.4 + fadeProgress * 0.5} !important;
          }
        `;

        lastScrollY.current = scrollY;
        rafId.current = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initialize on mount

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      window.removeEventListener('scroll', handleScroll);
      
      // Cleanup dynamic styles
      const styleBefore = document.querySelector('style[data-parallax-before]');
      const styleAfter = document.querySelector('style[data-parallax-after]');
      if (styleBefore) styleBefore.remove();
      if (styleAfter) styleAfter.remove();
    };
  }, []);

  return null;
}
