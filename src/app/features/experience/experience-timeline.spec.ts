import { TestBed } from '@angular/core/testing';
import {
  formatExperiencePeriod,
  sortExperiencesReverseChronological,
  toHighlightSegments,
  WorkExperience,
} from './experience.data';
import { ExperienceTimeline } from './experience-timeline';

describe('ExperienceTimeline and data helpers', () => {
  it('sorts experiences in reverse chronological order with ongoing roles first', () => {
    const unsorted: WorkExperience[] = [
      {
        id: 'oldest',
        role: 'Junior Role',
        company: 'Alpha Corp',
        startDate: { year: 2022, month: 3 },
        endDate: { year: 2023, month: 6 },
      },
      {
        id: 'current',
        role: 'Current Role',
        company: 'Gamma Inc',
        startDate: { year: 2025, month: 1 },
        endDate: null,
      },
      {
        id: 'middle',
        role: 'Mid Role',
        company: 'Beta Ltd',
        startDate: { year: 2023, month: 7 },
        endDate: { year: 2024, month: 12 },
      },
    ];

    const sorted = sortExperiencesReverseChronological(unsorted);
    expect(sorted.map((item) => item.id)).toEqual(['current', 'middle', 'oldest']);
    expect(unsorted.map((item) => item.id)).toEqual(['oldest', 'current', 'middle']);
  });

  it('formats employment periods for ongoing, multi-month, and single-month roles', () => {
    expect(
      formatExperiencePeriod({
        id: 'a',
        role: 'Dev',
        company: 'Co',
        startDate: { year: 2025, month: 1 },
        endDate: null,
      }),
    ).toBe('January 2025 – Present');

    expect(
      formatExperiencePeriod({
        id: 'b',
        role: 'Dev',
        company: 'Co',
        startDate: { year: 2024, month: 1 },
        endDate: { year: 2024, month: 12 },
      }),
    ).toBe('January 2024 – December 2024');

    expect(
      formatExperiencePeriod({
        id: 'c',
        role: 'Dev',
        company: 'Co',
        startDate: { year: 2024, month: 5 },
        endDate: { year: 2024, month: 5 },
      }),
    ).toBe('May 2024');
  });

  it('renders reverse-chronological timeline, accent marker for current role, HTTPS-only links, and omits missing optional fields', async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienceTimeline],
    }).compileComponents();

    const fixture = TestBed.createComponent(ExperienceTimeline);
    fixture.componentRef.setInput('entries', [
      {
        id: 'past-unsafe-url',
        role: 'Past Role',
        company: 'Unsafe Co',
        companyUrl: 'javascript:alert(1)',
        startDate: { year: 2023, month: 2 },
        endDate: { year: 2024, month: 4 },
      },
      {
        id: 'current-safe-url',
        role: 'Current Role',
        company: 'Safe Co',
        companyUrl: 'https://example.com',
        location: 'Philippines · On-site',
        employmentType: 'Full-time',
        startDate: { year: 2025, month: 1 },
        endDate: null,
        summary: 'Short role overview.',
        highlights: [
          'Built feature A',
          [{ text: 'Hardened ' }, { text: 'endpoint B', emphasis: true }],
        ],
        technologies: ['C#', 'Blazor WebAssembly'],
      },
    ]);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const items = Array.from(el.querySelectorAll('ol[aria-label="Career timeline"] > li'));
    expect(items).toHaveLength(2);

    // Current role rendered first
    expect(items[0].querySelector('h3')?.textContent?.trim()).toBe('Current Role');
    expect(items[0].querySelector('[data-experience-period]')?.textContent?.trim()).toBe(
      'January 2025 – Present',
    );
    const currentLabel = items[0].querySelector('[data-current-label]');
    expect(currentLabel?.textContent?.trim()).toBe('Present');
    expect(currentLabel?.className).toContain('text-accent');
    expect(items[0].querySelector('[data-experience-type]')?.textContent?.trim()).toBe('Full-time');
    expect(items[0].querySelector('[data-experience-location]')?.textContent?.trim()).toBe(
      'Philippines · On-site',
    );
    const emphasisSpans = items[0].querySelectorAll('[data-highlight-emphasis]');
    expect(emphasisSpans).toHaveLength(1);
    expect(emphasisSpans[0].textContent?.trim()).toBe('endpoint B');
    expect(emphasisSpans[0].className).toContain('font-medium');
    expect(toHighlightSegments('Plain text')).toEqual([{ text: 'Plain text' }]);
    const currentMarker = items[0].querySelector('[data-timeline-marker]');
    expect(currentMarker?.getAttribute('data-current')).toBe('true');
    expect(currentMarker?.className).toContain('bg-accent');
    expect(items[0].querySelector('[data-timeline-connector]')).toBeTruthy();

    // HTTPS company link opens in a new tab with security attributes & accessible advance notice
    const safeLink = items[0].querySelector<HTMLAnchorElement>('[data-company-link]');
    expect(safeLink?.getAttribute('href')).toBe('https://example.com');
    expect(safeLink?.getAttribute('target')).toBe('_blank');
    expect(safeLink?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(safeLink?.className).toContain('text-accent');
    expect(safeLink?.className).toContain('underline');
    expect(safeLink?.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
    expect(safeLink?.textContent).toContain('(opens in a new tab)');

    // Past role rendered second; unsafe URL blocked to plain text; missing optional fields omitted
    expect(items[1].querySelector('h3')?.textContent?.trim()).toBe('Past Role');
    expect(items[1].querySelector('[data-current-label]')).toBeNull();
    expect(items[1].querySelector('[data-company-link]')).toBeNull();
    expect(items[1].querySelector('[data-company-name]')?.textContent?.trim()).toBe('Unsafe Co');
    expect(items[1].querySelector('[data-experience-type]')).toBeNull();
    expect(items[1].querySelector('[data-experience-location]')).toBeNull();
    expect(items[1].querySelector('[data-timeline-marker]')?.getAttribute('data-current')).toBe(
      'false',
    );
    expect(items[1].querySelector('[data-timeline-connector]')).toBeNull();
    expect(items[1].querySelector('[data-experience-summary]')).toBeNull();
    expect(items[1].querySelector('[data-experience-highlights]')).toBeNull();
    expect(items[1].querySelector('ul[aria-label="Technologies used"]')).toBeNull();

    // Resume link removed from Experience timeline
    expect(el.querySelector('[data-resume-link]')).toBeNull();
  });
});
