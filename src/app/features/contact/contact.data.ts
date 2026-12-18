export interface ContactInfo {
  readonly email: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly summary: string;
  readonly isPlaceholder?: boolean;
}

const SAFE_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates that an email address contains no whitespace or CRLF header-injection characters.
 */
export function isSafeEmail(rawEmail: string): boolean {
  if (typeof rawEmail !== 'string' || !rawEmail || /[\r\n\s]/.test(rawEmail)) {
    return false;
  }
  return SAFE_EMAIL_PATTERN.test(rawEmail);
}

/**
 * Centralized static contact details.
 */
export const CONTACT_INFO: ContactInfo = {
  email: 'raymartija@gmail.com',
  githubUrl: 'https://github.com/RK258',
  linkedinUrl: 'https://www.linkedin.com/in/raymartija/',
  summary:
    'Open to Secure Development Engineer roles, enterprise web application work, and technical collaborations. Reaching out directly by email is the fastest way to connect.',
};
