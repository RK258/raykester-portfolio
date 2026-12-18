import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { LucideArrowUpRight, LucideCheck, LucideCopy, LucideFileText, LucideMail } from '@lucide/angular';
import { isSafeHttpsUrl, SITE_CONFIG } from '../../core/config/site.config';
import { GithubIcon } from '../../shared/ui/github-icon';
import { LinkedinIcon } from '../../shared/ui/linkedin-icon';
import { CONTACT_INFO, ContactInfo, isSafeEmail } from './contact.data';

type CopyState = 'idle' | 'copied' | 'failed';

@Component({
  selector: 'app-contact-section',
  host: { class: 'block' },
  imports: [
    GithubIcon,
    LinkedinIcon,
    LucideMail,
    LucideCopy,
    LucideCheck,
    LucideFileText,
    LucideArrowUpRight,
  ],
  template: `
    <div class="flex flex-col gap-6 sm:gap-8">
      <p
        class="mx-auto m-0 max-w-[36rem] text-center text-base leading-[1.68] text-ink-secondary sm:text-[1.0625rem]"
      >
        {{ contact().summary }}
      </p>

      <div class="rounded-lg border border-line bg-surface p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
            Direct Email
          </span>
          @if (contact().isPlaceholder) {
            <span class="font-mono text-xs text-ink-muted">(Placeholder)</span>
          }
        </div>

        <div class="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          @if (safeEmail(); as email) {
            <a
              id="contact-email-address"
              [href]="'mailto:' + email"
              data-contact-email-link
              class="link-external inline-flex min-h-10 items-center gap-2.5 font-mono text-base font-medium break-all text-accent underline decoration-accent/45 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent-hover sm:text-lg"
            >
              <svg lucideMail [size]="18" class="shrink-0" aria-hidden="true"></svg>
              <span>{{ email }}</span>
            </a>

            <div class="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-copy-email-btn
                (click)="copyEmail()"
                [attr.data-copied]="copyState() === 'copied' ? '' : null"
                [attr.data-failed]="copyState() === 'failed' ? '' : null"
                class="btn-secondary shrink-0"
              >
                @if (copyState() === 'copied') {
                  <svg lucideCheck [size]="16" class="text-accent" aria-hidden="true"></svg>
                  <span>Copied</span>
                } @else if (copyState() === 'failed') {
                  <svg lucideCopy [size]="16" aria-hidden="true"></svg>
                  <span>Copy failed</span>
                } @else {
                  <svg lucideCopy [size]="16" aria-hidden="true"></svg>
                  <span>Copy email</span>
                }
              </button>
            </div>
          }
        </div>

        <p
          role="status"
          aria-live="polite"
          data-copy-status
          class="m-0 mt-3 min-h-[1.25rem] text-xs font-medium transition-opacity duration-150"
          [class.opacity-0]="!statusMessage()"
          [class.opacity-100]="!!statusMessage()"
          [class.text-accent]="copyState() === 'copied'"
          [class.text-ink-secondary]="copyState() !== 'copied'"
        >
          {{ statusMessage() }}
        </p>
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        @if (safeGithubUrl(); as githubUrl) {
          <a
            [href]="githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            data-contact-github
            aria-label="GitHub profile (opens in a new tab)"
            class="link-external flex min-h-12 items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium text-ink no-underline transition-colors hover:border-accent/60 hover:text-accent"
          >
            <span class="inline-flex items-center gap-2.5">
              <app-github-icon [size]="18" />
              <span>GitHub</span>
            </span>
            <svg lucideArrowUpRight [size]="15" class="shrink-0 text-ink-muted" aria-hidden="true"></svg>
          </a>
        }

        @if (safeLinkedinUrl(); as linkedinUrl) {
          <a
            [href]="linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            data-contact-linkedin
            aria-label="LinkedIn profile (opens in a new tab)"
            class="link-external flex min-h-12 items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium text-ink no-underline transition-colors hover:border-accent/60 hover:text-accent"
          >
            <span class="inline-flex items-center gap-2.5">
              <app-linkedin-icon [size]="18" />
              <span>LinkedIn</span>
            </span>
            <svg lucideArrowUpRight [size]="15" class="shrink-0 text-ink-muted" aria-hidden="true"></svg>
          </a>
        }

        <a
          [href]="resumeUrl()"
          target="_blank"
          rel="noopener noreferrer"
          data-resume-link="contact"
          aria-label="Resume (PDF, opens in a new tab)"
          class="link-external flex min-h-12 items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium text-ink no-underline transition-colors hover:border-accent/60 hover:text-accent"
        >
          <span class="inline-flex items-center gap-2.5">
            <svg lucideFileText [size]="18" aria-hidden="true"></svg>
            <span>Resume (PDF)</span>
          </span>
          <svg lucideArrowUpRight [size]="15" class="shrink-0 text-ink-muted" aria-hidden="true"></svg>
        </a>
      </div>
    </div>
  `,
})
export class ContactSection {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly contact = input<ContactInfo>(CONTACT_INFO);
  readonly resumeUrl = input<string>(SITE_CONFIG.resumeUrl);

  protected readonly copyState = signal<CopyState>('idle');
  protected readonly statusMessage = signal<string>('');

  private resetTimer: ReturnType<typeof setTimeout> | null = null;
  private announceTimer: ReturnType<typeof setTimeout> | null = null;
  private lastAnnouncement = '';

  protected readonly safeEmail = computed(() => {
    const email = this.contact().email;
    return isSafeEmail(email) ? email : null;
  });

  protected readonly safeGithubUrl = computed(() => {
    const url = this.contact().githubUrl;
    return typeof url === 'string' && isSafeHttpsUrl(url) ? url : null;
  });

  protected readonly safeLinkedinUrl = computed(() => {
    const url = this.contact().linkedinUrl;
    return typeof url === 'string' && isSafeHttpsUrl(url) ? url : null;
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.clearTimers();
    });
  }

  protected async copyEmail(): Promise<void> {
    const email = this.safeEmail();
    if (!email || !isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      const clipboard = globalThis.navigator?.clipboard;
      if (!clipboard || typeof clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await clipboard.writeText(email);
      this.reportCopyOutcome(true);
    } catch {
      this.reportCopyOutcome(false);
    }
  }

  private reportCopyOutcome(ok: boolean): void {
    this.clearTimers();
    this.copyState.set(ok ? 'copied' : 'failed');

    let message = ok
      ? 'Email copied to clipboard.'
      : 'Copy failed — select and copy the email manually.';
    if (message === this.lastAnnouncement) {
      message += '\u00A0';
    }
    this.lastAnnouncement = message;

    this.statusMessage.set('');
    this.announceTimer = setTimeout(() => {
      this.statusMessage.set(message);
    }, 20);

    this.resetTimer = setTimeout(() => {
      this.copyState.set('idle');
      this.statusMessage.set('');
    }, 2500);
  }

  private clearTimers(): void {
    if (this.resetTimer !== null) {
      clearTimeout(this.resetTimer);
      this.resetTimer = null;
    }
    if (this.announceTimer !== null) {
      clearTimeout(this.announceTimer);
      this.announceTimer = null;
    }
  }
}
