import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { THEME_STORAGE_KEY, ThemeService } from './theme.service';

describe('ThemeService', () => {
  let mediaMatches = false;
  let mediaListeners: Array<(event: MediaQueryListEvent) => void> = [];
  let originalMatchMedia: typeof window.matchMedia;

  function installMatchMediaMock(initialDark: boolean): void {
    mediaMatches = initialDark;
    mediaListeners = [];
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: (query: string) => ({
        matches: query.includes('dark') ? mediaMatches : !mediaMatches,
        media: query,
        onchange: null,
        addEventListener: (_event: string, listener: (e: MediaQueryListEvent) => void) => {
          mediaListeners.push(listener);
        },
        removeEventListener: (_event: string, listener: (e: MediaQueryListEvent) => void) => {
          mediaListeners = mediaListeners.filter((l) => l !== listener);
        },
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => true,
      }),
    });
  }

  function ensureColorSchemeMeta(doc: Document): HTMLMetaElement {
    let meta = doc.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (!meta) {
      meta = doc.createElement('meta');
      meta.name = 'color-scheme';
      meta.content = 'light dark';
      doc.head.appendChild(meta);
    } else {
      meta.content = 'light dark';
    }
    return meta;
  }

  beforeEach(() => {
    originalMatchMedia = window.matchMedia;
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    ensureColorSchemeMeta(document);
    installMatchMediaMock(false);
  });

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('defaults to system preference and tracks system theme changes', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);
    const doc = TestBed.inject(DOCUMENT);

    expect(service.preference()).toBe('system');
    expect(service.resolvedTheme()).toBe('light');
    expect(doc.documentElement.getAttribute('data-theme')).toBeNull();
    expect(doc.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'light dark',
    );

    // Simulate OS switching to dark
    mediaMatches = true;
    mediaListeners.forEach((fn) => fn({ matches: true } as MediaQueryListEvent));
    expect(service.systemTheme()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
  });

  it('applies and persists explicit dark and light preferences and clears storage on system', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);
    const doc = TestBed.inject(DOCUMENT);

    service.setPreference('dark');
    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(doc.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(doc.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe('dark');

    service.setPreference('light');
    expect(service.preference()).toBe('light');
    expect(service.resolvedTheme()).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    expect(doc.documentElement.getAttribute('data-theme')).toBe('light');
    expect(doc.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe('light');

    service.setPreference('system');
    expect(service.preference()).toBe('system');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(doc.documentElement.getAttribute('data-theme')).toBeNull();
    expect(doc.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'light dark',
    );
  });

  it('loads previously stored preference on initialization', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
