import { TestBed } from '@angular/core/testing';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './projects.data';
import { ProjectsShowcase } from './projects-showcase';

describe('ProjectsShowcase & ProjectCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsShowcase],
    }).compileComponents();
  });

  it('renders a centered 2-column grid for 2 real projects (auto-expanding to 3 columns at 3+), expands +N skills, and renders lock note or live links', async () => {
    const fixture = TestBed.createComponent(ProjectsShowcase);
    fixture.componentRef.setInput('projects', PORTFOLIO_PROJECTS);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[role="group"][aria-label="Filter projects by category"]')).toBeNull();

    const grid = el.querySelector('.grid');
    expect(grid?.className).toContain('grid-cols-1');
    expect(grid?.className).toContain('md:grid-cols-2');
    expect(grid?.className).not.toContain('xl:grid-cols-3');

    const cards = Array.from(el.querySelectorAll('article'));
    expect(cards).toHaveLength(2);
    for (const card of cards) {
      expect(card.className).not.toContain('motion-lift');
      expect(card.textContent).not.toContain('Featured');
    }

    const images = Array.from(el.querySelectorAll<HTMLImageElement>('article img'));
    expect(images).toHaveLength(2);
    for (const img of images) {
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(img.getAttribute('decoding')).toBe('async');
      expect(img.getAttribute('width')).toBe('800');
      expect(img.getAttribute('height')).toBe('500');
      expect(img.getAttribute('fetchpriority')).toBeNull();
    }

    expect(el.querySelectorAll('[data-project-case-study]')).toHaveLength(0);
    expect(el.querySelectorAll('[data-project-url-placeholder]')).toHaveLength(0);
    expect(el.querySelectorAll('[data-project-repo-placeholder]')).toHaveLength(0);

    // Card 0 (IHRMIS): 6 technologies -> 4 badges + "+2" toggle, plain h3 title, lock footerNote
    const card0TechList = cards[0].querySelector('ul[aria-label="Technologies used"]')!;
    expect(card0TechList.querySelectorAll('li')).toHaveLength(5);
    expect(card0TechList.querySelectorAll('app-badge')).toHaveLength(4);
    expect(
      Array.from(card0TechList.querySelectorAll('app-badge')).some((badge) =>
        badge.textContent?.includes('SQL Server'),
      ),
    ).toBe(false);

    const toggleBtn = cards[0].querySelector<HTMLButtonElement>('[data-project-tech-toggle]')!;
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    expect(toggleBtn.getAttribute('aria-label')).toBeNull();
    expect(toggleBtn.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      '+2 more technologies: EF Core, SQL Server',
    );

    // Expanding shows EF Core & SQL Server inline and updates aria-expanded
    toggleBtn.click();
    await fixture.whenStable();
    expect(card0TechList.querySelectorAll('li')).toHaveLength(7);
    expect(card0TechList.querySelectorAll('app-badge')).toHaveLength(6);
    expect(
      Array.from(card0TechList.querySelectorAll('app-badge')).some((badge) =>
        badge.textContent?.includes('SQL Server'),
      ),
    ).toBe(true);
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true');
    expect(toggleBtn.textContent?.replace(/\s+/g, ' ').trim()).toBe('Show less technologies');

    // Collapsing returns to 4 + "+2"
    toggleBtn.click();
    await fixture.whenStable();
    expect(card0TechList.querySelectorAll('li')).toHaveLength(5);
    expect(card0TechList.querySelectorAll('app-badge')).toHaveLength(4);
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');

    expect(cards[0].querySelector('h3 a[data-project-url]')).toBeNull();
    expect(cards[0].querySelector('h3')?.textContent?.trim()).toBe(PORTFOLIO_PROJECTS[0].title);
    expect(cards[0].querySelector('[data-project-footer-note]')?.textContent?.trim()).toBe(
      'Private enterprise system',
    );

    // Card 1 (Portfolio): plain h3 title (no circular self-link), GitHub repo link, and +2 toggle
    expect(cards[1].querySelector('h3 a[data-project-url]')).toBeNull();
    expect(cards[1].querySelector('h3')?.textContent?.trim()).toBe(PORTFOLIO_PROJECTS[1].title);

    const repoLink = cards[1].querySelector<HTMLAnchorElement>('a[data-project-repo]')!;
    expect(repoLink.getAttribute('href')).toBe('https://github.com/RK258/raykester-portfolio');
    expect(repoLink.getAttribute('target')).toBe('_blank');
    expect(repoLink.getAttribute('rel')).toBe('noopener noreferrer');
    expect(repoLink.getAttribute('aria-label')).toMatch(/^GitHub /);
    expect(repoLink.querySelector('app-github-icon svg')).toBeTruthy();
    expect(repoLink.querySelector('svg[lucideArrowUpRight]')).toBeTruthy();
    expect(repoLink.textContent).toContain('GitHub');
    expect(cards[1].querySelector('[data-project-tech-toggle]')).toBeTruthy();
  });

  it('opens the native dialog lightbox when a project image is clicked and clears state on close', async () => {
    const fixture = TestBed.createComponent(ProjectsShowcase);
    fixture.componentRef.setInput('projects', PORTFOLIO_PROJECTS);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const dialog = el.querySelector<HTMLDialogElement>('dialog[data-project-lightbox]')!;
    expect(dialog).toBeTruthy();
    expect(dialog.getAttribute('role')).toBeNull();
    expect(dialog.getAttribute('aria-modal')).toBeNull();
    expect(dialog.hasAttribute('open')).toBe(false);

    const firstTrigger = el.querySelector<HTMLButtonElement>('[data-project-image-trigger]')!;
    firstTrigger.click();
    await fixture.whenStable();

    expect(dialog.hasAttribute('open')).toBe(true);
    const title = dialog.querySelector('#project-lightbox-title');
    expect(title?.textContent?.trim()).toBe(PORTFOLIO_PROJECTS[0].title);

    const previewImg = dialog.querySelector<HTMLImageElement>('img');
    expect(previewImg?.getAttribute('src')).toBe(PORTFOLIO_PROJECTS[0].image?.src);
    expect(previewImg?.getAttribute('alt')).toBe(PORTFOLIO_PROJECTS[0].image?.alt);
    expect(dialog.querySelector('[data-project-lightbox-close]')).toBeTruthy();

    dialog.dispatchEvent(new Event('close'));
    await fixture.whenStable();
    expect(dialog.querySelector('#project-lightbox-title')).toBeNull();
  });

  it('renders HTTPS-validated inline projectUrl hyperlinks and GitHub links, and rejects unsafe URLs', async () => {
    const sample: PortfolioProject[] = [
      {
        slug: 'safe-links',
        title: 'Safe Project',
        category: 'Security',
        year: 2026,
        summary: 'Safe HTTPS external links with GitHub icon and live URL.',
        technologies: ['Angular'],
        image: { src: '/assets/preview.png', alt: 'Safe project preview' },
        projectUrl: 'https://example.com',
        repositoryUrl: 'https://github.com/example/repo',
      },
      {
        slug: 'unsafe-links',
        title: 'Unsafe Links Project',
        category: 'Security',
        year: 2025,
        summary: 'Unsafe URLs must be rejected.',
        technologies: ['C#'],
        projectUrl: 'http://insecure.example.com',
        repositoryUrl: 'javascript:alert(1)',
      },
      {
        slug: 'placeholder-without-urls',
        title: 'Placeholder Without URLs',
        category: 'Security',
        year: 2025,
        isPlaceholder: true,
        summary: 'Placeholder without URLs renders non-interactive preview slots.',
        technologies: ['C#'],
      },
    ];

    const fixture = TestBed.createComponent(ProjectsShowcase);
    fixture.componentRef.setInput('projects', sample);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const cards = el.querySelectorAll('article');
    expect(cards).toHaveLength(3);

    const projectLink = cards[0].querySelector<HTMLAnchorElement>('h3 a[data-project-url]');
    expect(projectLink?.getAttribute('href')).toBe('https://example.com');
    expect(projectLink?.getAttribute('target')).toBe('_blank');
    expect(projectLink?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(projectLink?.className).toContain('text-accent');
    expect(projectLink?.className).toContain('underline');
    expect(projectLink?.textContent).toContain('Safe Project');
    expect(projectLink?.querySelector('svg[aria-hidden="true"]')).toBeTruthy();

    const repoLink = cards[0].querySelector<HTMLAnchorElement>('a[data-project-repo]');
    expect(repoLink?.getAttribute('href')).toBe('https://github.com/example/repo');
    expect(repoLink?.getAttribute('target')).toBe('_blank');
    expect(repoLink?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(repoLink?.querySelector('app-github-icon svg')).toBeTruthy();
    expect(repoLink?.textContent).toContain('GitHub');

    expect(cards[0].querySelector('[data-project-url-placeholder]')).toBeNull();
    expect(cards[0].querySelector('[data-project-repo-placeholder]')).toBeNull();

    expect(cards[1].querySelector('[data-project-url]')).toBeNull();
    expect(cards[1].querySelector('[data-project-url-placeholder]')).toBeNull();
    expect(cards[1].querySelector('[data-project-repo]')).toBeNull();
    expect(cards[1].querySelector('[data-project-repo-placeholder]')).toBeNull();

    const placeholderTitle = cards[2].querySelector('h3 [data-project-url-placeholder]');
    expect(placeholderTitle?.querySelector('svg')).toBeTruthy();
    const placeholderRepo = cards[2].querySelector('[data-project-repo-placeholder]');
    expect(placeholderRepo?.getAttribute('aria-disabled')).toBeNull();
    expect(placeholderRepo?.className).not.toContain('cursor-not-allowed');
    expect(placeholderRepo?.querySelector('app-github-icon svg')).toBeTruthy();
    expect(placeholderRepo?.textContent).toContain('GitHub');
  });

  it('activates signal-based category filters at >= 4 projects and loads additional batches of 6 manually', async () => {
    const eightProjects: PortfolioProject[] = Array.from({ length: 8 }, (_, i) => ({
      slug: `project-${i + 1}`,
      title: `Project ${i + 1}`,
      category: i % 2 === 0 ? 'Security' : 'Frontend',
      year: 2026 - (i % 3),
      summary: `Summary for project ${i + 1}.`,
      technologies: ['Angular'],
    }));

    const fixture = TestBed.createComponent(ProjectsShowcase);
    fixture.componentRef.setInput('projects', eightProjects);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const filterGroup = el.querySelector('[role="group"][aria-label="Filter projects by category"]');
    expect(filterGroup).toBeTruthy();

    expect(el.querySelectorAll('article')).toHaveLength(6);
    const loadMoreBtn = el.querySelector<HTMLButtonElement>('[data-projects-load-more]');
    expect(loadMoreBtn?.textContent).toContain('2 more');

    loadMoreBtn!.click();
    await fixture.whenStable();
    expect(el.querySelectorAll('article')).toHaveLength(8);
    expect(el.querySelector('[data-projects-load-more]')).toBeNull();

    const buttons = Array.from(filterGroup!.querySelectorAll('button'));
    buttons[1].click();
    await fixture.whenStable();
    expect(el.querySelectorAll('article')).toHaveLength(4);
  });
});
