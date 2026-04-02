'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

interface HeroImage {
  slug: string;
  title: string;
  featuredMedia: {
    sourceUrl: string;
  } | null;
}

interface HeroPillsSlideshowProps {
  images: HeroImage[];
}

/**
 * HeroPillsSlideshow
 * Client component — cycles through hero images with crossfade.
 * Pill 1 shows image[activeIdx], Pill 2 shows image[(activeIdx+1) % n].
 * All images are pre-mounted; opacity transition creates smooth crossfade.
 */
export function HeroPillsSlideshow({ images }: HeroPillsSlideshowProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (count <= 2) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 4500);
    return () => clearInterval(timer);
  }, [count]);

  return (
    <>
      <div className="hero-pill hero-pill--1" style={{ position: 'absolute' }}>
        {images.map((img, i) =>
          img.featuredMedia ? (
            <Image
              key={img.slug}
              alt={img.title}
              className="hero-pill__img"
              fill
              priority={i < 2}
              sizes="(max-width: 767px) 58vw, (max-width: 1180px) 34vw, 24vw"
              src={img.featuredMedia.sourceUrl}
              style={{
                opacity: i === activeIdx % count ? 1 : 0,
                transition: 'opacity 1.2s ease',
              }}
            />
          ) : null,
        )}
      </div>

      <div className="hero-pill hero-pill--2" style={{ position: 'absolute' }}>
        {images.map((img, i) =>
          img.featuredMedia ? (
            <Image
              key={img.slug}
              alt={img.title}
              className="hero-pill__img"
              fill
              priority={i < 2}
              sizes="(max-width: 767px) 48vw, (max-width: 1180px) 30vw, 21vw"
              src={img.featuredMedia.sourceUrl}
              style={{
                opacity: i === (activeIdx + 1) % count ? 1 : 0,
                transition: 'opacity 1.2s ease',
              }}
            />
          ) : null,
        )}
      </div>
    </>
  );
}
