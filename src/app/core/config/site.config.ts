export type HomeSectionId = 'about' | 'experience' | 'projects' | 'contact';

export interface NavItem {
  readonly number: string;
  readonly label: string;
  readonly fragment: HomeSectionId;
}

export const SITE_CONFIG = {
  brandName: 'Ray Kester',
  roleTitle: 'Secure Development Engineer',
  baseUrl: 'https://raykester.vercel.app',
  resumeUrl: '/resume/ray-kester-resume.pdf',
  navigation: [
    { number: '01', label: 'About', fragment: 'about' },
    { number: '02', label: 'Experience', fragment: 'experience' },
    { number: '03', label: 'Projects', fragment: 'projects' },
    { number: '04', label: 'Contact', fragment: 'contact' },
  ] as readonly NavItem[],
} as const;

export const HOME_SECTION_IDS: readonly HomeSectionId[] = SITE_CONFIG.navigation.map(
  (item) => item.fragment,
);

/**
 * Validates that an external link uses an allowed HTTPS scheme (ASVS 5.0.0 V1.2/V1.3).
 */
export function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
