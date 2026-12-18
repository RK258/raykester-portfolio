import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { HOME_SECTION_IDS, HomeSectionId } from '../config/site.config';

const HOME_SECTION_SET = new Set<string>(HOME_SECTION_IDS);
const READING_LINE_OFFSET_PX = 128;
const NAV_SETTLE_FALLBACK_MS = 700;
const USER_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

@Injectable({ providedIn: 'root' })
export class ActiveSectionService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly activeSectionSignal = signal<HomeSectionId | null>(null);

  private removeScrollListener: (() => void) | null = null;
  private rafId: number | null = null;
  private pendingFocusTargetId: string | null = null;
  private pinnedFragment: HomeSectionId | null = null;
  private isNavigatingToFragment = false;
  private navSettleTimer: ReturnType<typeof setTimeout> | null = null;

  readonly activeSection = this.activeSectionSignal.asReadonly();

  constructor() {
    this.syncFromUrl(this.router.url);

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        this.syncFromUrl(event.urlAfterRedirects);
        this.flushPendingFocus();
      });

    this.destroyRef.onDestroy(() => {
      this.disconnect();
    });
  }

  /**
   * Returns 'location' when the corresponding homepage section is active.
   */
  ariaCurrentFor(fragment: HomeSectionId): 'location' | null {
    return this.activeSectionSignal() === fragment ? 'location' : null;
  }

  isActive(fragment: HomeSectionId): boolean {
    return this.activeSectionSignal() === fragment;
  }

  /**
   * Requests focus handoff to a target element ID after router navigation settles,
   * or immediately scrolls and focuses when already at the same route & fragment.
   */
  requestSectionFocus(targetId: string, isSameLocation: boolean): void {
    if (!this.isBrowser) {
      return;
    }

    if (HOME_SECTION_SET.has(targetId)) {
      this.markFragmentNavigation(targetId as HomeSectionId);
    }

    if (isSameLocation) {
      this.scrollAndFocusElement(targetId);
      return;
    }

    this.pendingFocusTargetId = targetId;
  }

  /**
   * Navigates back to the standalone Hero at the top of the homepage, clearing
   * numbered section highlights and focusing section#hero.
   */
  requestHeroReturn(isAlreadyAtHomeRoot: boolean): void {
    if (!this.isBrowser) {
      return;
    }

    this.markHeroReturn();

    if (isAlreadyAtHomeRoot) {
      this.scrollToHeroAndFocus();
      return;
    }

    this.pendingFocusTargetId = 'hero';
  }

  observeHomeSections(elements: readonly HTMLElement[]): void {
    this.disconnect();

    if (!this.isBrowser || elements.length === 0) {
      return;
    }

    const win = this.document.defaultView;
    if (!win) {
      return;
    }

    const tracked = elements.filter((el) => HOME_SECTION_SET.has(el.id));
    if (tracked.length === 0) {
      return;
    }

    const updateActiveFromScroll = (): void => {
      this.rafId = null;
      if (this.isNavigatingToFragment) {
        return;
      }

      const scrollingEl = this.document.scrollingElement ?? this.document.documentElement;
      const atBottom = win.scrollY + win.innerHeight >= scrollingEl.scrollHeight - 16;

      if (this.pinnedFragment !== null) {
        const pinnedEl = this.document.getElementById(this.pinnedFragment);
        if (pinnedEl) {
          const rect = pinnedEl.getBoundingClientRect();
          const nearReadingLine = rect.top >= 0 && rect.top <= 240;
          const visibleAtClampedBottom =
            atBottom && rect.top >= 0 && rect.top < win.innerHeight - 64;
          if (nearReadingLine || visibleAtClampedBottom) {
            return;
          }
        }
        this.pinnedFragment = null;
      }

      if (win.scrollY <= 16) {
        this.activeSectionSignal.set(null);
        return;
      }

      if (atBottom) {
        this.activeSectionSignal.set(tracked[tracked.length - 1].id as HomeSectionId);
        return;
      }

      let current: HomeSectionId | null = null;
      for (const section of tracked) {
        if (section.getBoundingClientRect().top <= READING_LINE_OFFSET_PX) {
          current = section.id as HomeSectionId;
        } else {
          break;
        }
      }
      this.activeSectionSignal.set(current);
    };

    const onScroll = (): void => {
      if (this.rafId !== null) {
        return;
      }
      this.rafId = win.requestAnimationFrame(updateActiveFromScroll);
    };

    const releaseNavigationGuard = (): void => {
      this.isNavigatingToFragment = false;
      this.clearNavSettleTimer();
    };

    const onUserScrollIntent = (): void => {
      releaseNavigationGuard();
      this.pinnedFragment = null;
    };

    const onScrollKey = (event: KeyboardEvent): void => {
      if (USER_SCROLL_KEYS.has(event.key)) {
        onUserScrollIntent();
      }
    };

    win.addEventListener('scroll', onScroll, { passive: true });
    win.addEventListener('wheel', onUserScrollIntent, { passive: true });
    win.addEventListener('touchstart', onUserScrollIntent, { passive: true });
    win.addEventListener('keydown', onScrollKey);
    this.document.addEventListener('scrollend', releaseNavigationGuard, { passive: true });

    this.removeScrollListener = () => {
      win.removeEventListener('scroll', onScroll);
      win.removeEventListener('wheel', onUserScrollIntent);
      win.removeEventListener('touchstart', onUserScrollIntent);
      win.removeEventListener('keydown', onScrollKey);
      this.document.removeEventListener('scrollend', releaseNavigationGuard);
      if (this.rafId !== null) {
        win.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    };
  }

  disconnect(): void {
    if (this.removeScrollListener) {
      this.removeScrollListener();
      this.removeScrollListener = null;
    }
    this.clearNavSettleTimer();
  }

  private markFragmentNavigation(fragment: HomeSectionId): void {
    this.activeSectionSignal.set(fragment);
    this.pinnedFragment = fragment;
    this.startNavigationGuard();
  }

  private markHeroReturn(): void {
    this.activeSectionSignal.set(null);
    this.pinnedFragment = null;
    this.startNavigationGuard();
  }

  private startNavigationGuard(): void {
    if (!this.isBrowser) {
      return;
    }

    this.isNavigatingToFragment = true;
    this.clearNavSettleTimer();
    this.navSettleTimer = setTimeout(() => {
      this.isNavigatingToFragment = false;
      this.navSettleTimer = null;
    }, NAV_SETTLE_FALLBACK_MS);
  }

  private clearNavSettleTimer(): void {
    if (this.navSettleTimer !== null) {
      clearTimeout(this.navSettleTimer);
      this.navSettleTimer = null;
    }
  }

  private syncFromUrl(url: string): void {
    const tree = this.router.parseUrl(url);
    const fragment = tree.fragment;
    if (fragment && HOME_SECTION_SET.has(fragment)) {
      this.markFragmentNavigation(fragment as HomeSectionId);
    } else {
      this.pinnedFragment = null;
      this.activeSectionSignal.set(null);
    }
  }

  private flushPendingFocus(): void {
    if (!this.isBrowser || !this.pendingFocusTargetId) {
      return;
    }

    const targetId = this.pendingFocusTargetId;
    this.pendingFocusTargetId = null;

    const win = this.document.defaultView;
    const focusTask = (): void => {
      if (targetId === 'hero') {
        win?.scrollTo({ top: 0 });
      }
      const target = this.document.getElementById(targetId);
      target?.focus({ preventScroll: true });
    };

    if (win?.requestAnimationFrame) {
      win.requestAnimationFrame(() => win.requestAnimationFrame(focusTask));
    } else {
      focusTask();
    }
  }

  private scrollToHeroAndFocus(): void {
    this.document.defaultView?.scrollTo({ top: 0 });
    const hero = this.document.getElementById('hero');
    hero?.focus({ preventScroll: true });
  }

  private scrollAndFocusElement(targetId: string): void {
    const target = this.document.getElementById(targetId);
    if (!target) {
      return;
    }

    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'start' });
    }
    target.focus({ preventScroll: true });
  }
}
