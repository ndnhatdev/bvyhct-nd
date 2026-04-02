'use client';

import { useEffect, useState, useCallback } from 'react';

type ThemePresetKey = 'heritage' | 'jade' | 'lotus' | 'ocean' | 'bach-mai' | 'custom';
type FontPresetKey =
  | 'default'
  | 'be-vietnam'
  | 'bach-mai'
  | 'montserrat'
  | 'inter'
  | 'open-sans'
  | 'mulish'
  | 'sarabun';

const THEME_PRESETS: Record<
  ThemePresetKey,
  { label: string; primary: string; accent: string; surface: string; border: string; text: string }
> = {
  heritage: {
    label: 'Cổ truyền mặc định',
    primary: '#3e9e15',
    accent: '#cceb2d',
    surface: '#f7f1e8',
    border: '#dccfbe',
    text: '#1b1b1b',
  },
  jade: {
    label: 'Xanh ngọc',
    primary: '#0f5b52',
    accent: '#5f9f89',
    surface: '#eef7f3',
    border: '#c5ddd3',
    text: '#17302c',
  },
  lotus: {
    label: 'Sen ấm',
    primary: '#7b3b53',
    accent: '#d08b78',
    surface: '#fbf1ef',
    border: '#e8c7bf',
    text: '#2a1e24',
  },
  ocean: {
    label: 'Lam hiện đại',
    primary: '#184c7d',
    accent: '#4ea1d3',
    surface: '#eef5fb',
    border: '#c8daea',
    text: '#132536',
  },
  'bach-mai': {
    label: 'Bạch Mai (tham chiếu)',
    primary: '#0f6b66',
    accent: '#d08a2f',
    surface: '#eef7f6',
    border: '#c6ddd8',
    text: '#163532',
  },
  custom: {
    label: 'Tùy chỉnh',
    primary: '#3e9e15',
    accent: '#cceb2d',
    surface: '#f7f1e8',
    border: '#dccfbe',
    text: '#1b1b1b',
  },
};

const FONT_PRESETS: Record<
  FontPresetKey,
  {
    label: string;
    bodyToken: string;
    displayToken: string;
    group: 'sans-serif' | 'display';
    description: string;
  }
> = {
  default: {
    label: 'Mặc định (Be Vietnam Pro)',
    bodyToken: 'var(--font-be-vietnam)',
    displayToken: 'var(--font-montserrat)',
    group: 'sans-serif',
    description: 'Lựa chọn vàng cho website thuần Việt',
  },
  'be-vietnam': {
    label: 'Be Vietnam Pro',
    bodyToken: 'var(--font-be-vietnam)',
    displayToken: 'var(--font-montserrat)',
    group: 'sans-serif',
    description: 'Tối ưu cho các dấu thanh tiếng Việt',
  },
  'bach-mai': {
    label: 'Bạch Mai (tham chiếu)',
    bodyToken: 'var(--font-inter)',
    displayToken: 'var(--font-montserrat)',
    group: 'sans-serif',
    description: 'Sans-serif hiện đại, sạch và gần hướng website Bạch Mai',
  },
  montserrat: {
    label: 'Montserrat',
    bodyToken: 'var(--font-montserrat)',
    displayToken: 'var(--font-montserrat)',
    group: 'sans-serif',
    description: 'Hình học hiện đại, mạnh mẽ',
  },
  inter: {
    label: 'Inter',
    bodyToken: 'var(--font-inter)',
    displayToken: 'var(--font-inter)',
    group: 'sans-serif',
    description: 'Thiết kế riêng cho màn hình',
  },
  'open-sans': {
    label: 'Open Sans',
    bodyToken: 'var(--font-open-sans)',
    displayToken: 'var(--font-open-sans)',
    group: 'sans-serif',
    description: 'Thân thiện, nhẹ nhàng',
  },
  mulish: {
    label: 'Mulish',
    bodyToken: 'var(--font-mulish)',
    displayToken: 'var(--font-mulish)',
    group: 'sans-serif',
    description: 'Tối giản và thanh lịch',
  },
  sarabun: {
    label: 'Sarabun',
    bodyToken: 'var(--font-sarabun)',
    displayToken: 'var(--font-sarabun)',
    group: 'display',
    description: 'Hiện đại, mang tính công vụ',
  },
};

const DEFAULT_PREFERENCES = {
  themePreset: 'heritage' as ThemePresetKey,
  fontPreset: 'default' as FontPresetKey,
  primaryColor: '#3e9e15',
  accentColor: '#cceb2d',
  surfaceColor: '#ffffff',
  surfaceMutedColor: '#f7f1e8',
  borderColor: '#dccfbe',
  textColor: '#1b1b1b',
};

function ChevronUpIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="m6 14 6-6 6 6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M12 3.75a1.5 1.5 0 0 1 1.45 1.1l.23.82c.15.52.66.84 1.18.75l.84-.14a1.5 1.5 0 0 1 1.54.66l.75 1.3a1.5 1.5 0 0 1-.22 1.66l-.61.6a1.17 1.17 0 0 0-.26 1.35l.38.78c.23.47.75.72 1.27.62l.83-.16a1.5 1.5 0 0 1 1.64.87l.38.92a1.5 1.5 0 0 1-.54 1.8l-.72.49c-.45.31-.62.89-.41 1.4l.3.79a1.5 1.5 0 0 1-.72 1.89l-1.31.63a1.5 1.5 0 0 1-1.66-.22l-.62-.6a1.17 1.17 0 0 0-1.34-.24l-.8.34a1.17 1.17 0 0 0-.7 1.07v.86a1.5 1.5 0 0 1-1.2 1.47l-1.45.28a1.5 1.5 0 0 1-1.74-1.08l-.22-.82a1.17 1.17 0 0 0-1.18-.84l-.86.06a1.5 1.5 0 0 1-1.48-.99l-.47-1.4a1.5 1.5 0 0 1 .43-1.56l.61-.6c.37-.36.47-.93.25-1.4l-.38-.79a1.17 1.17 0 0 0-1.26-.64l-.84.12a1.5 1.5 0 0 1-1.56-.72l-.69-1.25a1.5 1.5 0 0 1 .28-1.76l.62-.59c.38-.36.49-.94.26-1.42l-.34-.75a1.5 1.5 0 0 1 .72-1.94l1.29-.62a1.5 1.5 0 0 1 1.69.26l.57.57c.35.35.9.46 1.37.27l.83-.32c.45-.18.75-.62.75-1.11v-.87A1.5 1.5 0 0 1 10.55 4l1.45-.25Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

type Preferences = {
  themePreset: ThemePresetKey;
  fontPreset: FontPresetKey;
  primaryColor: string;
  accentColor: string;
  surfaceColor: string;
  surfaceMutedColor: string;
  borderColor: string;
  textColor: string;
};

const PREFERENCES_STORAGE_KEY = 'bvyhct-site-preferences-v2';
const LEGACY_PREFERENCES_STORAGE_KEY = 'bvyhct-site-preferences';

function normalizeHexColor(value: string) {
  const trimmed = value.trim();
  const shortHex = /^#([0-9a-fA-F]{3})$/;
  const fullHex = /^#([0-9a-fA-F]{6})$/;

  if (fullHex.test(trimmed)) return trimmed.toLowerCase();
  if (!shortHex.test(trimmed)) return null;

  const [, short] = trimmed.match(shortHex) ?? [];
  if (!short) return null;
  return `#${short
    .split('')
    .map((char) => `${char}${char}`)
    .join('')}`.toLowerCase();
}

function hexToRgb(value: string) {
  const normalized = normalizeHexColor(value);
  if (!normalized) return null;

  const channel = (start: number) => Number.parseInt(normalized.slice(start, start + 2), 16);
  return {
    r: channel(1),
    g: channel(3),
    b: channel(5),
  };
}

function getRelativeLuminance(value: string) {
  const rgb = hexToRgb(value);
  if (!rgb) return null;

  const convert = (channel: number) => {
    const normalized = channel / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  };

  return 0.2126 * convert(rgb.r) + 0.7152 * convert(rgb.g) + 0.0722 * convert(rgb.b);
}

function getContrastRatio(a: string, b: string) {
  const luminanceA = getRelativeLuminance(a);
  const luminanceB = getRelativeLuminance(b);
  if (luminanceA === null || luminanceB === null) return null;

  const lighter = Math.max(luminanceA, luminanceB);
  const darker = Math.min(luminanceA, luminanceB);
  return (lighter + 0.05) / (darker + 0.05);
}

function isSafePreferenceSet(preferences: Preferences) {
  const colors = [
    preferences.primaryColor,
    preferences.accentColor,
    preferences.surfaceColor,
    preferences.surfaceMutedColor,
    preferences.borderColor,
    preferences.textColor,
  ];

  if (colors.some((color) => !normalizeHexColor(color))) {
    return false;
  }

  const textOnSurface = getContrastRatio(preferences.textColor, preferences.surfaceColor);
  const textOnMuted = getContrastRatio(preferences.textColor, preferences.surfaceMutedColor);
  const heroTextOnPrimary = getContrastRatio(preferences.surfaceColor, preferences.primaryColor);

  if (textOnSurface === null || textOnMuted === null || heroTextOnPrimary === null) {
    return false;
  }

  return textOnSurface >= 4.5 && textOnMuted >= 4.5 && heroTextOnPrimary >= 3;
}

function loadPreferencesFromStorage(): Preferences {
  if (typeof window === 'undefined') {
    return DEFAULT_PREFERENCES;
  }
  try {
    const raw = localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Preferences;
      if (
        parsed.themePreset &&
        parsed.fontPreset &&
        parsed.themePreset in THEME_PRESETS &&
        parsed.fontPreset in FONT_PRESETS &&
        parsed.primaryColor &&
        parsed.accentColor &&
        parsed.surfaceColor &&
        parsed.surfaceMutedColor &&
        parsed.borderColor &&
        parsed.textColor
      ) {
        if (isSafePreferenceSet(parsed)) {
          return {
            ...parsed,
            primaryColor:
              normalizeHexColor(parsed.primaryColor) ?? DEFAULT_PREFERENCES.primaryColor,
            accentColor: normalizeHexColor(parsed.accentColor) ?? DEFAULT_PREFERENCES.accentColor,
            surfaceColor:
              normalizeHexColor(parsed.surfaceColor) ?? DEFAULT_PREFERENCES.surfaceColor,
            surfaceMutedColor:
              normalizeHexColor(parsed.surfaceMutedColor) ?? DEFAULT_PREFERENCES.surfaceMutedColor,
            borderColor: normalizeHexColor(parsed.borderColor) ?? DEFAULT_PREFERENCES.borderColor,
            textColor: normalizeHexColor(parsed.textColor) ?? DEFAULT_PREFERENCES.textColor,
          };
        }

        localStorage.removeItem(PREFERENCES_STORAGE_KEY);
        localStorage.removeItem(LEGACY_PREFERENCES_STORAGE_KEY);
      }
    }
  } catch (e) {
    console.error('Failed to load preferences:', e);
  }
  return DEFAULT_PREFERENCES;
}

export function SiteToolsDock() {
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [hasLoadedPreferences, setHasLoadedPreferences] = useState(false);

  const sansFonts = Object.entries(FONT_PRESETS).filter(([, font]) => font.group === 'sans-serif');
  const displayFonts = Object.entries(FONT_PRESETS).filter(([, font]) => font.group === 'display');

  useEffect(() => {
    const nextPreferences = loadPreferencesFromStorage();
    const frameId = window.requestAnimationFrame(() => {
      setPreferences(nextPreferences);
      setHasLoadedPreferences(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  // Apply preferences to document
  useEffect(() => {
    if (!hasLoadedPreferences) {
      return;
    }

    if (!isSafePreferenceSet(preferences)) {
      return;
    }

    const normalizedPreferences = {
      ...preferences,
      primaryColor: normalizeHexColor(preferences.primaryColor) ?? DEFAULT_PREFERENCES.primaryColor,
      accentColor: normalizeHexColor(preferences.accentColor) ?? DEFAULT_PREFERENCES.accentColor,
      surfaceColor: normalizeHexColor(preferences.surfaceColor) ?? DEFAULT_PREFERENCES.surfaceColor,
      surfaceMutedColor:
        normalizeHexColor(preferences.surfaceMutedColor) ?? DEFAULT_PREFERENCES.surfaceMutedColor,
      borderColor: normalizeHexColor(preferences.borderColor) ?? DEFAULT_PREFERENCES.borderColor,
      textColor: normalizeHexColor(preferences.textColor) ?? DEFAULT_PREFERENCES.textColor,
    };
    const font = FONT_PRESETS[preferences.fontPreset] || FONT_PRESETS.default;

    document.documentElement.dataset.themePreset = preferences.themePreset;
    document.documentElement.dataset.fontPreset = preferences.fontPreset;
    document.documentElement.style.setProperty(
      '--color-primary',
      normalizedPreferences.primaryColor,
    );
    document.documentElement.style.setProperty(
      '--color-accent-copper',
      normalizedPreferences.accentColor,
    );
    document.documentElement.style.setProperty(
      '--color-accent-warm',
      normalizedPreferences.accentColor,
    );
    document.documentElement.style.setProperty(
      '--color-surface',
      normalizedPreferences.surfaceColor,
    );
    document.documentElement.style.setProperty(
      '--color-surface-muted',
      normalizedPreferences.surfaceMutedColor,
    );
    document.documentElement.style.setProperty(
      '--color-border-muted',
      normalizedPreferences.borderColor,
    );
    document.documentElement.style.setProperty(
      '--color-text-primary',
      normalizedPreferences.textColor,
    );
    document.documentElement.style.setProperty('--font-body', font.bodyToken);
    document.documentElement.style.setProperty('--font-display', font.displayToken);
    document.documentElement.style.setProperty('--font-heading', font.displayToken);

    // Save to localStorage
    localStorage.removeItem(LEGACY_PREFERENCES_STORAGE_KEY);
    localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(normalizedPreferences));
  }, [hasLoadedPreferences, preferences]);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside to close
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const dock = document.querySelector('.site-tools-dock');
      if (dock && !dock.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleThemeChange = useCallback((themePreset: ThemePresetKey) => {
    const theme = THEME_PRESETS[themePreset];
    setPreferences((prev) => ({
      ...prev,
      themePreset,
      primaryColor: theme.primary,
      accentColor: theme.accent,
      surfaceColor: '#ffffff',
      surfaceMutedColor: theme.surface,
      borderColor: theme.border,
      textColor: theme.text,
      fontPreset: themePreset === 'bach-mai' ? 'bach-mai' : prev.fontPreset,
    }));
  }, []);

  const handleFontChange = useCallback((fontPreset: FontPresetKey) => {
    setPreferences((prev) => ({ ...prev, fontPreset }));
  }, []);

  const handlePrimaryColorChange = useCallback((color: string) => {
    setPreferences((prev) => ({ ...prev, primaryColor: color, themePreset: 'custom' }));
  }, []);

  const handleAccentColorChange = useCallback((color: string) => {
    setPreferences((prev) => ({ ...prev, accentColor: color, themePreset: 'custom' }));
  }, []);

  const handleSurfaceColorChange = useCallback((color: string) => {
    setPreferences((prev) => ({ ...prev, surfaceColor: color, themePreset: 'custom' }));
  }, []);

  const handleSurfaceMutedColorChange = useCallback((color: string) => {
    setPreferences((prev) => ({ ...prev, surfaceMutedColor: color, themePreset: 'custom' }));
  }, []);

  const handleBorderColorChange = useCallback((color: string) => {
    setPreferences((prev) => ({ ...prev, borderColor: color, themePreset: 'custom' }));
  }, []);

  const handleTextColorChange = useCallback((color: string) => {
    setPreferences((prev) => ({ ...prev, textColor: color, themePreset: 'custom' }));
  }, []);

  const handleReset = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
  }, []);

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="site-tools-dock" role="complementary" aria-label="Công cụ giao diện nổi">
      {isOpen && (
        <section className="site-tools-panel" aria-label="Thiết lập giao diện website">
          <div className="site-tools-panel__header">
            <div>
              <p className="site-tools-panel__eyebrow">Thiết lập</p>
              <h2>Tùy chỉnh giao diện</h2>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="site-tools-panel__close"
              aria-label="Đóng panel"
            >
              ✕
            </button>
          </div>

          <div className="site-tools-panel__section">
            <h3>Màu theme</h3>
            <div className="site-tools-panel__preset-grid">
              {Object.entries(THEME_PRESETS).map(([key, theme]) => (
                <button
                  type="button"
                  key={key}
                  className={`site-tools-panel__preset${preferences.themePreset === key ? ' is-active' : ''}`}
                  onClick={() => handleThemeChange(key as ThemePresetKey)}
                >
                  <span className="site-tools-panel__swatches">
                    <span style={{ backgroundColor: theme.primary }} />
                    <span style={{ backgroundColor: theme.accent }} />
                    <span style={{ backgroundColor: theme.surface }} />
                  </span>
                  <span>{theme.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="site-tools-panel__section site-tools-panel__inputs">
            <h4>Tùy chỉnh màu sắc chi tiết</h4>

            <div className="site-tools-panel__color-input-group">
              <label>
                <span>Màu chủ đạo (Primary)</span>
                <div className="site-tools-panel__color-picker-wrapper">
                  <input
                    type="color"
                    value={preferences.primaryColor}
                    onChange={(e) => handlePrimaryColorChange(e.target.value)}
                  />
                  <input
                    type="text"
                    value={preferences.primaryColor}
                    onChange={(e) => handlePrimaryColorChange(e.target.value)}
                    placeholder="#3e9e15"
                    className="site-tools-panel__hex-input"
                  />
                </div>
              </label>

              <label>
                <span>Màu nhấn (Accent)</span>
                <div className="site-tools-panel__color-picker-wrapper">
                  <input
                    type="color"
                    value={preferences.accentColor}
                    onChange={(e) => handleAccentColorChange(e.target.value)}
                  />
                  <input
                    type="text"
                    value={preferences.accentColor}
                    onChange={(e) => handleAccentColorChange(e.target.value)}
                    placeholder="#cceb2d"
                    className="site-tools-panel__hex-input"
                  />
                </div>
              </label>

              <label>
                <span>Màu nền (Surface)</span>
                <div className="site-tools-panel__color-picker-wrapper">
                  <input
                    type="color"
                    value={preferences.surfaceColor}
                    onChange={(e) => handleSurfaceColorChange(e.target.value)}
                  />
                  <input
                    type="text"
                    value={preferences.surfaceColor}
                    onChange={(e) => handleSurfaceColorChange(e.target.value)}
                    placeholder="#f7f1e8"
                    className="site-tools-panel__hex-input"
                  />
                </div>
              </label>

              <label>
                <span>Màu nền phụ (Surface Muted)</span>
                <div className="site-tools-panel__color-picker-wrapper">
                  <input
                    type="color"
                    value={preferences.surfaceMutedColor}
                    onChange={(e) => handleSurfaceMutedColorChange(e.target.value)}
                  />
                  <input
                    type="text"
                    value={preferences.surfaceMutedColor}
                    onChange={(e) => handleSurfaceMutedColorChange(e.target.value)}
                    placeholder="#faf7f2"
                    className="site-tools-panel__hex-input"
                  />
                </div>
              </label>

              <label>
                <span>Màu viền (Border)</span>
                <div className="site-tools-panel__color-picker-wrapper">
                  <input
                    type="color"
                    value={preferences.borderColor}
                    onChange={(e) => handleBorderColorChange(e.target.value)}
                  />
                  <input
                    type="text"
                    value={preferences.borderColor}
                    onChange={(e) => handleBorderColorChange(e.target.value)}
                    placeholder="#dccfbe"
                    className="site-tools-panel__hex-input"
                  />
                </div>
              </label>

              <label>
                <span>Màu chữ (Text)</span>
                <div className="site-tools-panel__color-picker-wrapper">
                  <input
                    type="color"
                    value={preferences.textColor}
                    onChange={(e) => handleTextColorChange(e.target.value)}
                  />
                  <input
                    type="text"
                    value={preferences.textColor}
                    onChange={(e) => handleTextColorChange(e.target.value)}
                    placeholder="#1b1b1b"
                    className="site-tools-panel__hex-input"
                  />
                </div>
              </label>
            </div>
          </div>

          <div className="site-tools-panel__section">
            <h3>Font chữ</h3>

            <div className="site-tools-panel__font-group">
              <h4>Sans-serif (Không chân) - Hiện đại & Dễ đọc</h4>
              <div className="site-tools-panel__font-list">
                {sansFonts.map(([key, font]) => (
                  <button
                    type="button"
                    key={key}
                    className={`site-tools-panel__font-option${preferences.fontPreset === key ? ' is-active' : ''}`}
                    onClick={() => handleFontChange(key as FontPresetKey)}
                    title={font.description}
                  >
                    <span className="site-tools-panel__font-label">{font.label}</span>
                    <span className="site-tools-panel__font-desc">{font.description}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="site-tools-panel__font-group">
              <h4>Display / Sans nổi bật</h4>
              <div className="site-tools-panel__font-list">
                {displayFonts.map(([key, font]) => (
                  <button
                    type="button"
                    key={key}
                    className={`site-tools-panel__font-option${preferences.fontPreset === key ? ' is-active' : ''}`}
                    onClick={() => handleFontChange(key as FontPresetKey)}
                    title={font.description}
                  >
                    <span className="site-tools-panel__font-label">{font.label}</span>
                    <span className="site-tools-panel__font-desc">{font.description}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="site-tools-panel__actions">
            <button type="button" onClick={handleReset} className="site-tools-panel__reset">
              Đặt lại mặc định
            </button>
          </div>
        </section>
      )}

      <div className="site-tools-dock__actions">
        {showScrollTop && (
          <button
            type="button"
            className="site-tools-dock__button"
            onClick={handleScrollToTop}
            aria-label="Cuộn lên đầu trang"
          >
            <ChevronUpIcon />
          </button>
        )}

        <button
          type="button"
          className={`site-tools-dock__button site-tools-dock__button--settings${isOpen ? ' is-open' : ''}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Đóng thiết lập giao diện' : 'Mở thiết lập giao diện'}
          aria-expanded={isOpen}
        >
          <SettingsIcon />
        </button>
      </div>
    </div>
  );
}
