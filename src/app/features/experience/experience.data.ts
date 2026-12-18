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
      'Contribute to the development of an enterprise Human Resource Management Information System (HRMIS) for a Philippine national government agency.',
    highlights: [
      [
        { text: 'Develop ' },
        { text: 'responsive user interfaces and reusable components', emphasis: true },
        { text: ' to support HR management workflows.' },
      ],
      [
        { text: 'Integrate ' },
        { text: 'REST APIs', emphasis: true },
        { text: ' and implement form validation, data handling, and application error management.' },
      ],
      [
        { text: 'Integrate ' },
        { text: 'authentication and request security mechanisms', emphasis: true },
        { text: ' while applying secure coding practices informed by the ' },
        { text: 'OWASP Top 10', emphasis: true },
        { text: '.' },
      ],
      [
        { text: 'Maintain a ' },
        { text: 'modular frontend architecture', emphasis: true },
        { text: ' to support code reusability, consistency, and maintainability.' },
      ],
    ],
    technologies: ['C#', '.NET', 'Blazor WebAssembly', 'MudBlazor', 'REST APIs', 'Git'],
  },
  {
    id: 'sophies-it-ui-designer-intern',
    role: 'User Interface Designer',
    company: "Sophie's Information Technology Inc.",
    companyUrl: 'https://www.sitesphil.com/',
    location: 'Philippines · On-site',
    employmentType: 'Internship',
    startDate: { year: 2025, month: 1 },
    endDate: { year: 2025, month: 3 },
    highlights: [
      [
        { text: 'Designed ' },
        { text: 'user interface layouts and interactive prototypes', emphasis: true },
        { text: ' using Figma.' },
      ],
      [
        { text: 'Applied ' },
        { text: 'usability, visual hierarchy, and design consistency principles', emphasis: true },
        { text: ' to create intuitive user interfaces.' },
      ],
    ],
    technologies: ['Figma', 'UI Design', 'UI Prototyping'],
  },
];
