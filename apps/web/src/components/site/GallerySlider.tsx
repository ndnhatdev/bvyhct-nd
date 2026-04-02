'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

type GalleryItem = {
  route: string;
  title: string | null;
  date: string;
  displayDate?: string;
  featuredMedia: {
    sourceUrl: string;
    width?: number | null;
    height?: number | null;
  } | null;
};

type GallerySliderProps = {
  items: GalleryItem[];
};

export function GallerySlider({ items }: GallerySliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Tính toán duration dựa trên số lượng ảnh
  const baseDuration = 60;
  const animationDuration = baseDuration * (items.length / 6);

  // Duplicate items để tạo infinite loop
  const allItems = [...items, ...items, ...items];

  return (
    <div
      className="gallery-slider"
      data-cursor="Kéo"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={sliderRef}
        className="gallery-slider__track"
        style={{
          animationDuration: `${animationDuration}s`,
          animationPlayState: isHovered ? 'paused' : 'running',
        }}
      >
        {allItems.map((item, index) => (
          <a
            href={item.route}
            key={`${item.route}-${index}`}
            className="gallery-slider__card"
            data-cursor="Xem"
          >
            <div className="gallery-slider__media" style={{ inset: 0, position: 'absolute' }}>
              {item.featuredMedia ? (
                <Image
                  alt={item.title ?? 'Ảnh thư viện'}
                  fill
                  sizes="(max-width: 768px) 300px, (max-width: 1200px) 400px, 500px"
                  src={item.featuredMedia.sourceUrl}
                  className="gallery-slider__image"
                  priority={index < 6}
                />
              ) : (
                <div className="gallery-slider__placeholder">
                  <span>Không có ảnh</span>
                </div>
              )}
            </div>
            <div className="gallery-slider__overlay">
              <div className="gallery-slider__content">
                <h3 className="gallery-slider__title">{item.title}</h3>
                <p className="gallery-slider__meta">
                  {item.displayDate ? `Cập nhật: ${item.displayDate}` : 'Thư viện ảnh'}
                </p>
                <span className="gallery-slider__link">
                  Xem ảnh <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <style jsx>{`
        .gallery-slider {
          position: relative;
          overflow: hidden;
          width: 100%;
          padding: 1rem 0;
        }

        .gallery-slider__track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: gallerySlide linear infinite;
        }

        @keyframes gallerySlide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-33.333% - 1rem));
          }
        }

        .gallery-slider__card {
          position: relative;
          display: block;
          width: 500px;
          height: 400px;
          border-radius: 1.25rem;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          flex-shrink: 0;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .gallery-slider__card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(18, 60, 54, 0.16);
        }

        .gallery-slider__media {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .gallery-slider__image {
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .gallery-slider__card:hover .gallery-slider__image {
          transform: scale(1.08);
        }

        .gallery-slider__placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-surface-muted);
          color: var(--color-text-secondary);
          font-size: 1rem;
        }

        .gallery-slider__overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            transparent 50%,
            rgba(18, 60, 54, 0.92) 100%
          );
          display: flex;
          align-items: flex-end;
          padding: 1.5rem;
          opacity: 1;
          transition: opacity 0.3s ease;
        }

        .gallery-slider__content {
          color: var(--color-surface);
        }

        .gallery-slider__title {
          margin: 0 0 0.5rem;
          font-family: var(--font-display);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          line-height: 1.2;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .gallery-slider__meta {
          margin: 0 0 1rem;
          font-size: 0.875rem;
          opacity: 0.9;
        }

        .gallery-slider__link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          font-size: 0.9375rem;
          transition: gap 0.2s ease;
        }

        .gallery-slider__card:hover .gallery-slider__link {
          gap: 0.75rem;
        }

        .gallery-slider__link span {
          transition: transform 0.2s ease;
        }

        .gallery-slider__card:hover .gallery-slider__link span {
          transform: translateX(4px);
        }

        @media (max-width: 1024px) {
          .gallery-slider__card {
            width: 400px;
            height: 320px;
          }
        }

        @media (max-width: 768px) {
          .gallery-slider__card {
            width: 300px;
            height: 240px;
          }

          .gallery-slider__overlay {
            padding: 1rem;
          }

          .gallery-slider__title {
            font-size: 1.125rem;
          }
        }
      `}</style>
    </div>
  );
}
