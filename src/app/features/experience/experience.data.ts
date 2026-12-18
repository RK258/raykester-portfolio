export type MonthNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface YearMonth {
  readonly year: number;
  readonly month: MonthNumber;
}

export interface ExperienceTextSegment {
  readonly text: string;
  readonly emphasis?: boolean;
}

export type ExperienceHighlight = string | readonly ExperienceTextSegment[];

export function toHighlightSegments(
  highlight: ExperienceHighlight,
): readonly ExperienceTextSegment[] {
  return typeof highlight === 'string' ? [{ text: highlight }] : highlight;
}

export interface WorkExperience {
  readonly id: string;
  readonly role: string;
  readonly company: string;
  readonly companyUrl?: string;
  readonly location?: string;
  readonly employmentType?: string;
  readonly startDate: YearMonth;
  readonly endDate?: YearMonth | null;
  readonly summary?: string;
  readonly highlights?: readonly ExperienceHighlight[];
  readonly technologies?: readonly string[];
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/**
 * Returns true when an experience entry represents an ongoing (current) position.
 */
export function isCurrentRole(entry: WorkExperience): boolean {
  return entry.endDate == null;
}

/**
 * Formats a YearMonth value as "Month YYYY" deterministically for SSR and browser rendering.
 */
export function formatYearMonth(date: YearMonth): string {
  return `${MONTH_NAMES[date.month - 1]} ${date.year}`;
}

/**
 * Formats an employment period as "Month YYYY – Present" or "Month YYYY – Month YYYY".
 */
export function formatExperiencePeriod(entry: WorkExperience): string {
  const startLabel = formatYearMonth(entry.startDate);
  if (entry.endDate == null) {
    return `${startLabel} – Present`;
  }
  if (entry.startDate.year === entry.endDate.year && entry.startDate.month === entry.endDate.month) {
    return startLabel;
  }
  return `${startLabel} – ${formatYearMonth(entry.endDate)}`;
}

function toMonthSerial(date: YearMonth): number {
  return date.year * 12 + date.month;
}

/**
 * Returns a new array of work experiences sorted in reverse chronological order:
 * ongoing ("Present") roles first, then by end date descending, then start date descending.
 */
export function sortExperiencesReverseChronological(
  entries: readonly WorkExperience[],
): readonly WorkExperience[] {
  return [...entries].sort((a, b) => {
    const aCurrent = isCurrentRole(a);
    const bCurrent = isCurrentRole(b);
    if (aCurrent !== bCurrent) {
      return aCurrent ? -1 : 1;
    }

    const endDiff =
      (b.endDate ? toMonthSerial(b.endDate) : 0) - (a.endDate ? toMonthSerial(a.endDate) : 0);
    if (endDiff !== 0) {
      return endDiff;
    }

    const startDiff = toMonthSerial(b.startDate) - toMonthSerial(a.startDate);
    if (startDiff !== 0) {
      return startDiff;
    }

    return a.id.localeCompare(b.id);
  });
}

/**
 * Centralized work experience records.
 * Adding a new experience requires only appending an object to this array.
 */
export const WORK_EXPERIENCE: readonly WorkExperience[] = [
  {
    id: 'sophies-it-secure-development-engineer',
    role: 'Secure Development Engineer',
    company: "Sophie's Information Technology Inc.",
    companyUrl: 'https://www.sitesphil.com/',
    location: 'Philippines · On-site',
    employmentType: 'Full-time',
    startDate: { year: 2025, month: 4 },
    endDate: null,
    summary:
      'Develop end-to-end full-stack modules for an enterprise Integrated Human Resource Management Information System (IHRMIS) serving a Philippine national government agency.',
    highlights: [
      [
        { text: 'Develop and maintain ' },
        { text: 'full-stack, responsive web applications', emphasis: true },
        {
          text: ' using Blazor WebAssembly, MudBlazor, C#, ASP.NET Core Web API, Entity Framework Core, and Microsoft SQL Server.',
        },
      ],
      [
        { text: 'Build and integrate ' },
        {
          text: 'backend REST API endpoints, EF Core data access, and SQL Server queries',
          emphasis: true,
        },
        { text: ' to support complex, multi-office HR workflows.' },
      ],
      [
        { text: 'Implement ' },
        {
          text: 'server-side input validation, role-based access enforcement, and audit-ready data handling',
          emphasis: true,
        },
        { text: ' to safeguard 1,000+ sensitive personnel records.' },
      ],
      [
        { text: 'Apply ' },
        { text: 'OWASP Top 10', emphasis: true },
        { text: ' secure coding standards and perform ' },
        { text: 'SAST and DAST testing using SonarQube and OWASP ZAP', emphasis: true },
        { text: ' to identify, debug, and remediate vulnerabilities.' },
      ],
    ],
    technologies: [
      'C#',
      '.NET',
      'Blazor WebAssembly',
      'MudBlazor',
      'ASP.NET Core',
      'EF Core',
      'SQL Server',
      'OWASP Top 10',
      'SonarQube',
      'OWASP ZAP',
      'Git',
    ],
  },
  {
    id: 'sophies-it-ui-designer-intern',
    role: 'UI / UX Designer',
    company: "Sophie's Information Technology Inc.",
    companyUrl: 'https://www.sitesphil.com/',
    location: 'Philippines · On-site',
    employmentType: 'Internship',
    startDate: { year: 2025, month: 1 },
    endDate: { year: 2025, month: 4 },
    highlights: [
      [
        { text: 'Designed and refined ' },
        { text: 'wireframes, user interface layouts, and application mockups', emphasis: true },
        { text: ' in Figma based on system requirements and user workflows.' },
      ],
      [
        { text: 'Collaborated with developers to ' },
        {
          text: 'translate business processes into clear, consistent, and usable interface designs',
          emphasis: true,
        },
        { text: ' across system modules.' },
      ],
    ],
    technologies: ['Figma', 'UI Design', 'UX Wireframing', 'Prototyping'],
  },
];
