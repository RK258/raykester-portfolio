import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { routes } from '../../app.routes';
import { ActiveSectionService } from '../services/active-section.service';
import { BackToTop } from './back-to-top';

describe('BackToTop', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BackToTop],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });

  it('remains hidden at the top of the page and fades in after scrolling past threshold', async () => {
    const doc = TestBed.inject(DOCUMENT);
    const win = doc.defaultView ?? window;
    Object.defineProperty(win, 'scrollY', { value: 0, configurable: true });

    const fixture = TestBed.createComponent(BackToTop);
    await fixture.whenStable();

    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '[data-back-to-top]',
    )!;
    expect(button.getAttribute('aria-label')).toBe('Back to top');
    expect(button.textContent?.trim()).toBe('Top');
    expect(button.getAttribute('aria-hidden')).toBe('true');
    expect(button.getAttribute('tabindex')).toBe('-1');
    expect(button.className).toContain('opacity-0');

    Object.defineProperty(win, 'scrollY', { value: 700, configurable: true });
    win.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => setTimeout(resolve, 40));
    await fixture.whenStable();

    expect(button.getAttribute('aria-hidden')).toBeNull();
    expect(button.getAttribute('tabindex')).toBeNull();
    expect(button.className).toContain('opacity-100');

    expect(button.getAttribute('aria-hidden')).toBeNull();
    expect(button.getAttribute('tabindex')).toBeNull();
    expect(button.className).toContain('opacity-100');
  });

  it('delegates to ActiveSectionService.requestHeroReturn when clicked', async () => {
    const activeSection = TestBed.inject(ActiveSectionService);
    const heroSpy = vi.spyOn(activeSection, 'requestHeroReturn');

    const fixture = TestBed.createComponent(BackToTop);
    await fixture.whenStable();

    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '[data-back-to-top]',
    )!;
    button.click();

    expect(heroSpy).toHaveBeenCalledWith(true);
  });
});
