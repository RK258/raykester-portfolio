import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideArrowUpRight } from '@lucide/angular';
import { HomeSectionId, SITE_CONFIG } from '../config/site.config';
import { ActiveSectionService } from '../services/active-section.service';

@Component({
  selector: 'app-site-footer',
  host: { class: 'block' },
  imports: [RouterLink, LucideArrowUpRight],
  template: `
    <footer class="border-t border-line bg-canvas">
      <div
        class="layout-full flex flex-col gap-6 pt-8 pb-16 lg:flex-row lg:items-center lg:justify-between lg:py-8"
      >
        <div class="space-y-1">
          <p class="m-0 font-display text-base font-semibold text-ink">
            {{ site.brandName }}
          </p>
          <p data-footer-copyright class="m-0 text-sm text-ink-muted">
            {{ site.roleTitle }} · &copy; {{ currentYear }}
          </p>
        </div>

        <nav aria-label="Footer" class="lg:me-24">
          <ul class="m-0 flex list-none flex-wrap items-center gap-x-3.5 gap-y-2 p-0 sm:gap-x-5">
            @for (item of site.navigation; track item.fragment) {
              <li>
                <a
                  [routerLink]="['/']"
                  [fragment]="item.fragment"
                  (click)="onSectionClick(item.fragment)"
                  class="inline-flex min-h-10 items-center text-sm text-ink-secondary no-underline transition-colors hover:text-accent"
                >
                  {{ item.label }}
                </a>
              </li>
            }
            <li>
              <a
                [href]="site.resumeUrl"
                target="_blank"
                rel="noopener noreferrer"
                data-resume-link="footer"
                class="link-external inline-flex min-h-10 items-center gap-1 text-sm text-ink-secondary no-underline transition-colors hover:text-accent"
              >
                <span>Resume</span>
                <svg lucideArrowUpRight [size]="14" aria-hidden="true"></svg>
                <span class="visually-hidden">(PDF, opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  private readonly router = inject(Router);
  private readonly activeSection = inject(ActiveSectionService);
  protected readonly site = SITE_CONFIG;
  protected readonly currentYear = new Date().getFullYear();

  protected onSectionClick(fragment: HomeSectionId): void {
    const tree = this.router.parseUrl(this.router.url);
    const segments = tree.root.children['primary']?.segments ?? [];
    const isSame = segments.length === 0 && tree.fragment === fragment;
    this.activeSection.requestSectionFocus(fragment, isSame);
  }
}
