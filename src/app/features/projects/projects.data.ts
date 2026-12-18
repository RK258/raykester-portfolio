export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
}

export interface PortfolioProject {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly year: number;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly isPlaceholder?: boolean;
  readonly footerNote?: string;
  readonly image?: ProjectImage;
  readonly projectUrl?: string;
  readonly repositoryUrl?: string;
}

/**
 * Centralized portfolio project entries.
 * Expands automatically from 2-column centered layout to 3-column grid when 3+ projects are added.
 */
export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    slug: 'ihrmis-enterprise-system',
    title: 'Integrated Human Resource Management Information System (IHRMIS)',
    category: 'Enterprise Full-Stack',
    year: 2025,
    summary:
      'Full-stack enterprise HRMIS for a Philippine national government agency managing 1,000+ personnel records with reusable Blazor WebAssembly workflows, server-side input validation, role-based access enforcement, and audit-ready SQL Server storage.',
    technologies: ['C#', 'Blazor WebAssembly', 'MudBlazor', 'ASP.NET Core', 'EF Core', 'SQL Server'],
    image: {
      src: '/images/projects/ihrmis-architecture.svg',
      alt: 'Sanitized architecture overview of the Integrated Human Resource Management Information System showing Blazor WebAssembly UI, ASP.NET Core Web API with RBAC and validation, and SQL Server audit storage.',
      width: 800,
      height: 500,
    },
    footerNote: 'Private enterprise system',
  },
  {
    slug: 'secure-developer-portfolio',
    title: 'Secure Developer Portfolio',
    category: 'Web Engineering & Security',
    year: 2026,
    summary:
      'Prerendered Angular 22 portfolio engineered with A+ HTTP security headers, strict self-only CSP (zero inline scripts or styles), WCAG 2.2 AA accessibility, Light/Dark theming, and automated CI security gates.',
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'Vitest', 'Strict CSP', 'WCAG 2.2 AA'],
    image: {
      src: '/images/projects/secure-portfolio-preview.svg',
      alt: 'Architectural preview of the Secure Developer Portfolio showing editorial layout, A+ security headers, strict CSP, and WCAG 2.2 AA accessibility.',
      width: 800,
      height: 500,
    },
    repositoryUrl: 'https://github.com/RK258/raykester-portfolio',
  },
];
