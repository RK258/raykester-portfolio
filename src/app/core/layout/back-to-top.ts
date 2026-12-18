import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { LucideArrowUp } from '@lucide/angular';
import { ActiveSectionService } from '../services/active-section.service';

const SCROLL_THRESHOLD_PX = 500;

@Component({
  selector: 'app-back-to-top',
  host: { class: 'block' },
  imports: [LucideArrowUp],
  template: `
    <button
      type="button"
      data-back-to-top
      aria-label="Back to top"
      title="Back to top"
      (click)="scrollToTop()"
      [attr.tabindex]="isVisible() ? null : -1"
      [attr.aria-hidden]="isVisible() ? null : 'true'"
      class="fixed right-5 bottom-5 z-40 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-surface/90 text-xs font-medium text-ink-secondary shadow-sm backdrop-blur-xs transition-opacity duration-200 hover:border-accent hover:text-accent sm:right-6 sm:bottom-6 sm:px-3.5"
      [class.opacity-100]="isVisible()"
      [class.opacity-0]="!isVisible()"
      [class.pointer-events-none]="!isVisible()"
    >
      <svg lucideArrowUp [size]="16" aria-hidden="true"></svg>
      <span class="hidden sm:inline">Top</span>
    </button>
  `,
})
export class BackToTop {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly activeSection = inject(ActiveSectionService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly isVisible = signal(false);

  private rafId: number | null = null;
  private removeScrollListener: (() => void) | null = null;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const win = this.document.defaultView;
      if (!win) {
        return;
      }

      const updateVisibility = (): void => {
        this.rafId = null;
        this.isVisible.set(win.scrollY > SCROLL_THRESHOLD_PX);
      };

      const onScroll = (): void => {
        if (this.rafId !== null) {
          return;
        }
        this.rafId = win.requestAnimationFrame(updateVisibility);
      };

      if (win.scrollY > SCROLL_THRESHOLD_PX) {
        onScroll();
      }
      win.addEventListener('scroll', onScroll, { passive: true });

      this.removeScrollListener = () => {
        win.removeEventListener('scroll', onScroll);
        if (this.rafId !== null) {
          win.cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
      };
    });

    this.destroyRef.onDestroy(() => {
      this.removeScrollListener?.();
      this.removeScrollListener = null;
    });
  }

  protected scrollToTop(): void {
    const tree = this.router.parseUrl(this.router.url);
    const segments = tree.root.children['primary']?.segments ?? [];
    const isAlreadyAtHomeRoot = segments.length === 0 && !tree.fragment;

    this.activeSection.requestHeroReturn(isAlreadyAtHomeRoot);
    if (!isAlreadyAtHomeRoot) {
      void this.router.navigate(['/']);
    }
  }
}
