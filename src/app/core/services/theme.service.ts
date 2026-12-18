import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  computed,
  DestroyRef,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from '@angular/core';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'raykester-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly preferenceSignal = signal<ThemePreference>('system');
  private readonly systemDarkSignal = signal<boolean>(false);

  readonly preference = this.preferenceSignal.asReadonly();
  readonly systemTheme = computed<ResolvedTheme>(() =>
    this.systemDarkSignal() ? 'dark' : 'light',
  );
  readonly resolvedTheme = computed<ResolvedTheme>(() => {
    const pref = this.preferenceSignal();
    return pref === 'system' ? this.systemTheme() : pref;
  });

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    const win = this.document.defaultView;
    const mediaQuery = win?.matchMedia?.('(prefers-color-scheme: dark)');

    if (mediaQuery) {
      this.systemDarkSignal.set(mediaQuery.matches);
      const onMediaChange = (event: MediaQueryListEvent): void => {
        this.systemDarkSignal.set(event.matches);
      };
      mediaQuery.addEventListener('change', onMediaChange);
      this.destroyRef.onDestroy(() => {
        mediaQuery.removeEventListener('change', onMediaChange);
      });
    }

    const stored = this.readStoredPreference();
    this.preferenceSignal.set(stored);
    this.applyToDocument(stored);

    if (win) {
      const onStorage = (event: StorageEvent): void => {
        if (event.key !== THEME_STORAGE_KEY) {
          return;
        }
        const next = this.parsePreference(event.newValue);
        this.preferenceSignal.set(next);
        this.applyToDocument(next);
      };
      win.addEventListener('storage', onStorage);
      this.destroyRef.onDestroy(() => {
        win.removeEventListener('storage', onStorage);
      });
    }
  }

  setPreference(preference: ThemePreference): void {
    this.preferenceSignal.set(preference);
    if (!this.isBrowser) {
      return;
    }

    this.writeStoredPreference(preference);
    this.applyToDocument(preference);
  }

  private readStoredPreference(): ThemePreference {
    try {
      const raw = this.document.defaultView?.localStorage.getItem(THEME_STORAGE_KEY);
      return this.parsePreference(raw ?? null);
    } catch {
      return 'system';
    }
  }

  private writeStoredPreference(preference: ThemePreference): void {
    try {
      const storage = this.document.defaultView?.localStorage;
      if (!storage) {
        return;
      }
      if (preference === 'system') {
        storage.removeItem(THEME_STORAGE_KEY);
      } else {
        storage.setItem(THEME_STORAGE_KEY, preference);
      }
    } catch {
      // Ignore storage failures (e.g., restricted privacy mode); theme still applies in DOM.
    }
  }

  private parsePreference(raw: string | null): ThemePreference {
    return raw === 'light' || raw === 'dark' ? raw : 'system';
  }

  private applyToDocument(preference: ThemePreference): void {
    const root = this.document.documentElement;
    const meta = this.document.querySelector('meta[name="color-scheme"]');

    if (preference === 'system') {
      root.removeAttribute('data-theme');
      meta?.setAttribute('content', 'light dark');
    } else {
      root.setAttribute('data-theme', preference);
      meta?.setAttribute('content', preference);
    }
  }
}
