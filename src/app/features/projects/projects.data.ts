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
  readonly image?: ProjectImage;
  readonly projectUrl?: string;
  readonly repositoryUrl?: string;
}

/**
 * Centralized portfolio project entries.
 * Replace placeholder entries with verified personal projects and add projectUrl / repositoryUrl when ready.
 */
export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    slug: 'enterprise-access-portal-placeholder',
    title: 'Enterprise Access Control Portal (Placeholder)',
    category: 'Application Security',
    year: 2026,
    isPlaceholder: true,
    summary:
      'Synthetic placeholder demonstrating role-based access control, strict server-side authorization boundaries, and an accessible administrative interface.',
    technologies: ['C#', '.NET', 'Blazor WebAssembly', 'ASP.NET Core', 'SQL Server'],
    image: {
      src: '/images/projects/enterprise-access-portal-placeholder.svg',
      alt: 'Placeholder wireframe preview for Enterprise Access Control Portal showing role-based access navigation and security overview.',
      width: 800,
      height: 500,
    },
    projectUrl: 'https://example.com/projects/enterprise-access-portal-placeholder',
    repositoryUrl: 'https://example.com/repos/enterprise-access-portal-placeholder',
  },
  {
    slug: 'rest-api-security-baseline-placeholder',
    title: 'REST API Security Baseline (Placeholder)',
    category: 'Backend & APIs',
    year: 2025,
    isPlaceholder: true,
    summary:
      'Synthetic placeholder for a backend API hardening template covering JWT validation, bounded rate limiting, and structured RFC 9457 error responses.',
    technologies: ['C#', 'ASP.NET Core', 'REST APIs', 'OWASP API Top 10'],
    image: {
      src: '/images/projects/rest-api-security-baseline-placeholder.svg',
      alt: 'Placeholder wireframe preview for REST API Security Baseline illustrating token validation and rate-limiting pipeline.',
      width: 800,
      height: 500,
    },
    projectUrl: 'https://example.com/projects/rest-api-security-baseline-placeholder',
    repositoryUrl: 'https://example.com/repos/rest-api-security-baseline-placeholder',
  },
  {
    slug: 'accessible-enterprise-ui-kit-placeholder',
    title: 'Accessible Enterprise UI Kit (Placeholder)',
    category: 'Frontend & UX',
    year: 2025,
    isPlaceholder: true,
    summary:
      'Synthetic placeholder for a WCAG 2.2 AA component library featuring keyboard-managed dialogs, reduced-motion support, and high-contrast Light/Dark tokens.',
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'WCAG 2.2 AA'],
    image: {
      src: '/images/projects/accessible-enterprise-ui-kit-placeholder.svg',
      alt: 'Placeholder wireframe preview for Accessible Enterprise UI Kit showcasing focus-ring buttons and Light/Dark tokens.',
      width: 800,
      height: 500,
    },
    projectUrl: 'https://example.com/projects/accessible-enterprise-ui-kit-placeholder',
    repositoryUrl: 'https://example.com/repos/accessible-enterprise-ui-kit-placeholder',
  },
];
