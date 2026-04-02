type FeatureIconName =
  | 'departments'
  | 'hotline'
  | 'price-list'
  | 'drug-info'
  | 'news'
  | 'gallery'
  | 'acupuncture'
  | 'herb'
  | 'massage'
  | 'rehab'
  | 'process'
  | 'contact';

type FeatureIconProps = {
  name: FeatureIconName;
};

const iconStroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 1.75,
};

export function FeatureIcon({ name }: FeatureIconProps) {
  switch (name) {
    case 'departments':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M4 20V8l8-4 8 4v12" />
          <path {...iconStroke} d="M9 20v-5h6v5" />
          <path {...iconStroke} d="M9 10h.01M15 10h.01" />
        </svg>
      );
    case 'hotline':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M6 4h3l1 4-2 2a14 14 0 0 0 6 6l2-2 4 1v3c0 1.1-.9 2-2 2C10.3 20 4 13.7 4 6c0-1.1.9-2 2-2Z" />
        </svg>
      );
    case 'price-list':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M7 4h10l3 3v13H7z" />
          <path {...iconStroke} d="M17 4v4h4" />
          <path {...iconStroke} d="M10 12h7M10 16h7M10 8h3" />
        </svg>
      );
    case 'drug-info':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M7 3h10v4H7z" />
          <path {...iconStroke} d="M9 7v5a5 5 0 1 0 10 0V7" />
          <path {...iconStroke} d="M6 17h12" />
        </svg>
      );
    case 'news':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M5 6h14v12H5z" />
          <path {...iconStroke} d="M8 10h3M8 14h8M12 10h4" />
        </svg>
      );
    case 'gallery':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect {...iconStroke} x="4" y="5" width="16" height="14" rx="0" />
          <path {...iconStroke} d="m7 15 3-3 3 2 4-5 2 3" />
          <circle {...iconStroke} cx="9" cy="9" r="1.25" />
        </svg>
      );
    case 'acupuncture':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M6 19 18 5" />
          <path {...iconStroke} d="M14 4h5v5" />
          <path {...iconStroke} d="M8 20c2-1 4-1 6 0" />
        </svg>
      );
    case 'herb':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M12 20V7" />
          <path {...iconStroke} d="M12 12c-4 0-6-2.5-6-6 4 0 6 2.5 6 6Z" />
          <path {...iconStroke} d="M12 15c4 0 6-2.5 6-6-4 0-6 2.5-6 6Z" />
        </svg>
      );
    case 'massage':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M7 14c1.5-2 3.5-3 6-3 1.5 0 3 .5 4 2" />
          <path {...iconStroke} d="M5 18c1.5-2 4-3 7-3s5.5 1 7 3" />
          <circle {...iconStroke} cx="12" cy="8" r="2" />
        </svg>
      );
    case 'rehab':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M7 20v-5l3-2 2 1 2-1 3 2v5" />
          <path {...iconStroke} d="M12 3v7" />
          <path {...iconStroke} d="m9 6 3-3 3 3" />
        </svg>
      );
    case 'process':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle {...iconStroke} cx="6" cy="12" r="2" />
          <circle {...iconStroke} cx="12" cy="12" r="2" />
          <circle {...iconStroke} cx="18" cy="12" r="2" />
          <path {...iconStroke} d="M8 12h2M14 12h2" />
        </svg>
      );
    case 'contact':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path {...iconStroke} d="M4 6h16v12H4z" />
          <path {...iconStroke} d="m5 7 7 6 7-6" />
        </svg>
      );
    default:
      return null;
  }
}
