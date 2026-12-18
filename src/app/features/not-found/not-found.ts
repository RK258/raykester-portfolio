import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft } from '@lucide/angular';
import { Badge } from '../../shared/ui/badge';
import { SectionHeader } from '../../shared/ui/section-header';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Badge, SectionHeader, LucideArrowLeft],
  template: `
    <div class="layout-container py-16 sm:py-24">
      <div class="max-w-xl space-y-6">
        <app-badge tone="accent" shape="pill">404</app-badge>
        <app-section-header
          headingLevel="h1"
          title="Page not found"
          summary="The requested route does not exist. Return to the homepage to browse all portfolio sections."
        />
        <div>
          <a [routerLink]="['/']" class="btn-primary">
            <svg lucideArrowLeft [size]="16" aria-hidden="true"></svg>
            <span>Return to Home</span>
          </a>
        </div>
      </div>
    </div>
  `,
})
export class NotFound {
  private readonly meta = inject(Meta);

  constructor() {
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
  }
}
