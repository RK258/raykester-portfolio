import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { SiteHeader } from './site-header';

describe('SiteHeader', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [SiteHeader],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders minimalist RK. monogram and numbered fragment anchor links', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const brand = el.querySelector<HTMLAnchorElement>(
      'header a[aria-label="Ray Kester — Home"]',
    );
    expect(brand?.textContent?.replace(/\s+/g, '').trim()).toBe('RK.');

    const links = Array.from(
      el.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Primary"] a'),
    );
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '/#about',
      '/#experience',
      '/#projects',
      '/#contact',
    ]);
    expect(links.map((a) => a.textContent?.replace(/\s+/g, '').trim())).toEqual([
      '01.About',
      '02.Experience',
      '03.Projects',
      '04.Contact',
    ]);
  });

  it('exposes direct new-tab Resume PDF links in header and mobile drawer', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    for (const selector of [
      'header a[data-resume-link="header"]',
      'dialog#mobile-nav-drawer a[data-resume-link="mobile"]',
    ]) {
      const link = el.querySelector<HTMLAnchorElement>(selector);
      expect(link?.getAttribute('href')).toBe('/resume/ray-kester-resume.pdf');
      expect(link?.getAttribute('target')).toBe('_blank');
      expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
    }

    const mobileResume = el.querySelector<HTMLAnchorElement>(
      'dialog#mobile-nav-drawer a[data-resume-link="mobile"]',
    );
    expect(mobileResume?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Resume (PDF)(opens in a new tab)',
    );
  });

  it('exposes accessible Light, Dark, and System theme buttons', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const lightBtn = el.querySelector<HTMLButtonElement>(
      'header [data-theme-option="light"]',
    );
    const darkBtn = el.querySelector<HTMLButtonElement>(
      'header [data-theme-option="dark"]',
    );
    const systemBtn = el.querySelector<HTMLButtonElement>(
      'header [data-theme-option="system"]',
    );

    expect(lightBtn).toBeTruthy();
    expect(darkBtn).toBeTruthy();
    expect(lightBtn?.className).toContain('cursor-pointer');
    expect(lightBtn?.getAttribute('title')).toBe('Light theme');
    expect(darkBtn?.getAttribute('title')).toBe('Dark theme');
    expect(systemBtn?.getAttribute('title')).toMatch(/^System theme /);
    expect(systemBtn?.getAttribute('aria-pressed')).toBe('true');

    darkBtn?.click();
    await fixture.whenStable();
    expect(darkBtn?.getAttribute('aria-pressed')).toBe('true');
    expect(systemBtn?.getAttribute('aria-pressed')).toBe('false');
  });

  it('links mobile menu trigger to the native dialog drawer', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const trigger = el.querySelector<HTMLButtonElement>(
      'button[aria-controls="mobile-nav-drawer"]',
    );
    const dialog = el.querySelector<HTMLDialogElement>('dialog#mobile-nav-drawer');

    expect(trigger).toBeTruthy();
    expect(dialog).toBeTruthy();
    expect(dialog?.getAttribute('closedby')).toBe('any');
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');

    trigger?.click();
    await fixture.whenStable();
    expect(trigger?.getAttribute('aria-expanded')).toBe('true');
  });
});
