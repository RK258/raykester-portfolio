import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { LucideArrowUpRight, LucideMenu, LucideX } from '@lucide/angular';
import { filter } from 'rxjs';
import { HomeSectionId, SITE_CONFIG } from '../config/site.config';
import { ActiveSectionService } from '../services/active-section.service';
import { ThemeSwitcher } from './theme-switcher';

@Component({
  selector: 'app-site-header',
  host: { class: 'block' },
  imports: [RouterLink, LucideArrowUpRight, LucideMenu, LucideX, ThemeSwitcher],
  templateUrl: './site-header.html',
})
export class SiteHeader {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private readonly mobileDrawer = viewChild<ElementRef<HTMLDialogElement>>('mobileDrawer');
  private readonly menuTrigger = viewChild<ElementRef<HTMLButtonElement>>('menuTrigger');

  protected readonly site = SITE_CONFIG;
  protected readonly activeSection = inject(ActiveSectionService);
  protected readonly isMenuOpen = signal(false);

  private closedByNavigation = false;
  private pressedOutsideDrawer = false;

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        if (this.isMenuOpen()) {
          this.closeMenu(true);
        }
      });
  }

  protected openMenu(): void {
    const dialog = this.mobileDrawer()?.nativeElement;
    if (!dialog || dialog.open) {
      return;
    }

    this.closedByNavigation = false;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    this.isMenuOpen.set(true);
  }

  protected closeMenu(forNavigation = false): void {
    this.closedByNavigation = forNavigation;
    const dialog = this.mobileDrawer()?.nativeElement;
    if (!dialog || !dialog.open) {
      this.isMenuOpen.set(false);
      return;
    }

    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      this.onDrawerClosed();
    }
  }

  protected onDrawerPointerDown(event: PointerEvent): void {
    if (!this.needsClosedByFallback()) {
      return;
    }
    const dialog = this.mobileDrawer()?.nativeElement;
    this.pressedOutsideDrawer = !!dialog && this.isOutsideDialog(event, dialog);
  }

  protected onDrawerPointerUp(event: PointerEvent): void {
    if (!this.needsClosedByFallback()) {
      return;
    }
    const dialog = this.mobileDrawer()?.nativeElement;
    const shouldClose =
      this.pressedOutsideDrawer && !!dialog && dialog.open && this.isOutsideDialog(event, dialog);
    this.pressedOutsideDrawer = false;

    if (shouldClose) {
      this.closeMenu(false);
    }
  }

  protected onDrawerClosed(): void {
    this.isMenuOpen.set(false);
    this.pressedOutsideDrawer = false;
    const shouldRestoreTrigger = !this.closedByNavigation;
    this.closedByNavigation = false;

    if (shouldRestoreTrigger && isPlatformBrowser(this.platformId)) {
      this.menuTrigger()?.nativeElement.focus();
    }
  }

  private needsClosedByFallback(): boolean {
    return (
      isPlatformBrowser(this.platformId) &&
      typeof HTMLDialogElement !== 'undefined' &&
      !('closedBy' in HTMLDialogElement.prototype)
    );
  }

  private isOutsideDialog(event: PointerEvent, dialog: HTMLDialogElement): boolean {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  protected onHomeClick(): void {
    const isSame = this.isCurrentRouteHomeWithoutFragment();
    this.activeSection.requestHeroReturn(isSame);
  }

  protected onSectionLinkClick(fragment: HomeSectionId): void {
    const isSame = this.isCurrentRouteHomeWithFragment(fragment);
    this.activeSection.requestSectionFocus(fragment, isSame);
  }

  protected onMobileSectionClick(fragment: HomeSectionId): void {
    this.closeMenu(true);
    this.onSectionLinkClick(fragment);
  }

  protected focusMainContent(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const main = this.document.getElementById('main-content');
    main?.focus();
  }

  private isCurrentRouteHomeWithFragment(fragment: HomeSectionId): boolean {
    const tree = this.router.parseUrl(this.router.url);
    const segments = tree.root.children['primary']?.segments ?? [];
    return segments.length === 0 && tree.fragment === fragment;
  }

  private isCurrentRouteHomeWithoutFragment(): boolean {
    const tree = this.router.parseUrl(this.router.url);
    const segments = tree.root.children['primary']?.segments ?? [];
    return segments.length === 0 && !tree.fragment;
  }
}
