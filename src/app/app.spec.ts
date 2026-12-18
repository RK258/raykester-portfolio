import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('creates the root application shell with landmarks', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.querySelector('header')).toBeTruthy();
    expect(compiled.querySelector('main#main-content[tabindex="-1"]')).toBeTruthy();
    expect(compiled.querySelector('footer')).toBeTruthy();
  });

  it('renders skip-to-content link and primary navigation links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const skipLink = compiled.querySelector('a.skip-link');
    expect(skipLink?.getAttribute('href')).toBe('#main-content');

    const brandLink = compiled.querySelector<HTMLAnchorElement>(
      'header a[aria-label="Ray Kester — Home"]',
    );
    expect(brandLink?.textContent?.replace(/\s+/g, '').trim()).toBe('RK.');

    const navItems = Array.from(
      compiled.querySelectorAll('nav[aria-label="Primary"] a'),
    ).map((link) => link.textContent?.replace(/\s+/g, '').trim());
    expect(navItems).toEqual([
      '01.About',
      '02.Experience',
      '03.Projects',
      '04.Contact',
    ]);

    const resumeLink = compiled.querySelector<HTMLAnchorElement>(
      'header a[data-resume-link="header"]',
    );
    expect(resumeLink?.getAttribute('href')).toBe('/resume/ray-kester-resume.pdf');
    expect(resumeLink?.getAttribute('target')).toBe('_blank');
    expect(resumeLink?.getAttribute('rel')).toBe('noopener noreferrer');

    const footer = compiled.querySelector('footer')!;
    expect(footer.textContent).not.toContain('Static SSG');
    expect(footer.querySelector('[data-footer-back-to-top]')).toBeNull();
    const copyright = footer.querySelector('[data-footer-copyright]');
    expect(copyright?.textContent).toContain('Secure Development Engineer');
    expect(copyright?.textContent).toContain('©');
    const footerNavLinks = Array.from(footer.querySelectorAll('nav[aria-label="Footer"] a'));
    expect(footerNavLinks).toHaveLength(5);
    for (const link of footerNavLinks) {
      expect(link.className).toContain('min-h-10');
    }
    expect(compiled.querySelector('[data-back-to-top]')).toBeTruthy();
  });
});
