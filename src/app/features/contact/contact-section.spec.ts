import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { CONTACT_INFO, ContactInfo, isSafeEmail } from './contact.data';
import { ContactSection } from './contact-section';

describe('ContactSection & contact.data', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSection],
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('validates email addresses and rejects whitespace or CRLF header injection', () => {
    expect(isSafeEmail('ray.kester@example.com')).toBe(true);
    expect(isSafeEmail("ray.kester@example.com\r\nBcc:evil@example.com")).toBe(false);
    expect(isSafeEmail('invalid email@example.com')).toBe(false);
    expect(isSafeEmail('missing-domain@')).toBe(false);
  });

  it('renders visible mailto link, pre-rendered live region, and copies email to clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(globalThis.navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(ContactSection);
    await fixture.whenStable();
    vi.useFakeTimers();

    const el = fixture.nativeElement as HTMLElement;
    const mailtoLink = el.querySelector<HTMLAnchorElement>('[data-contact-email-link]');
    expect(mailtoLink?.getAttribute('href')).toBe(`mailto:${CONTACT_INFO.email}`);
    expect(mailtoLink?.textContent).toContain(CONTACT_INFO.email);

    const status = el.querySelector<HTMLElement>('[data-copy-status]')!;
    expect(status.getAttribute('role')).toBe('status');
    expect(status.getAttribute('aria-live')).toBe('polite');
    expect(status.closest('button')).toBeNull();
    expect(status.textContent?.trim()).toBe('');

    const copyBtn = el.querySelector<HTMLButtonElement>('[data-copy-email-btn]')!;
    copyBtn.click();
    await Promise.resolve();
    await vi.advanceTimersByTimeAsync(30);
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith(CONTACT_INFO.email);
    expect(copyBtn.disabled).toBe(false);
    expect(copyBtn.hasAttribute('data-copied')).toBe(true);
    expect(copyBtn.textContent).toContain('Copied');
    expect(status.textContent).toContain('Email copied to clipboard.');

    await vi.advanceTimersByTimeAsync(2500);
    fixture.detectChanges();
    expect(copyBtn.hasAttribute('data-copied')).toBe(false);
    expect(status.textContent?.trim()).toBe('');
  });

  it('announces manual copy fallback when clipboard access fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'));
    Object.defineProperty(globalThis.navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(ContactSection);
    await fixture.whenStable();
    vi.useFakeTimers();

    const el = fixture.nativeElement as HTMLElement;
    const copyBtn = el.querySelector<HTMLButtonElement>('[data-copy-email-btn]')!;
    const status = el.querySelector<HTMLElement>('[data-copy-status]')!;

    copyBtn.click();
    await Promise.resolve();
    await vi.advanceTimersByTimeAsync(30);
    fixture.detectChanges();

    expect(copyBtn.disabled).toBe(false);
    expect(copyBtn.hasAttribute('data-failed')).toBe(true);
    expect(copyBtn.textContent).toContain('Copy failed');
    expect(status.textContent).toContain('Copy failed');
  });

  it('renders HTTPS-validated GitHub, LinkedIn, and Resume links and rejects unsafe URLs', async () => {
    const fixture = TestBed.createComponent(ContactSection);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const github = el.querySelector<HTMLAnchorElement>('[data-contact-github]');
    expect(github?.getAttribute('href')).toBe(CONTACT_INFO.githubUrl);
    expect(github?.getAttribute('target')).toBe('_blank');
    expect(github?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(github?.getAttribute('aria-label')).toMatch(/^GitHub /);

    const linkedin = el.querySelector<HTMLAnchorElement>('[data-contact-linkedin]');
    expect(linkedin?.getAttribute('href')).toBe(CONTACT_INFO.linkedinUrl);
    expect(linkedin?.getAttribute('target')).toBe('_blank');
    expect(linkedin?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(linkedin?.getAttribute('aria-label')).toMatch(/^LinkedIn /);

    const resume = el.querySelector<HTMLAnchorElement>('[data-resume-link="contact"]');
    expect(resume?.getAttribute('href')).toBe('/resume/ray-kester-resume.pdf');
    expect(resume?.getAttribute('target')).toBe('_blank');
    expect(resume?.getAttribute('rel')).toBe('noopener noreferrer');

    const unsafeContact: ContactInfo = {
      email: "bad\r\n@example.com",
      githubUrl: 'http://insecure.example.com',
      linkedinUrl: 'javascript:alert(1)',
      summary: 'Unsafe values test',
    };
    fixture.componentRef.setInput('contact', unsafeContact);
    await fixture.whenStable();

    expect(el.querySelector('[data-contact-email-link]')).toBeNull();
    expect(el.querySelector('[data-contact-github]')).toBeNull();
    expect(el.querySelector('[data-contact-linkedin]')).toBeNull();
  });
});
