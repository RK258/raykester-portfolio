import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  host: { class: 'block' },
  template: `
    <div class="space-y-4" [class.text-center]="align() === 'center'">
      @if (eyebrow(); as eyebrowText) {
        <p class="eyebrow-label m-0">{{ eyebrowText }}</p>
      }

      @if (headingLevel() === 'h1') {
        <h1 [attr.id]="headingId()" class="m-0">{{ title() }}</h1>
      } @else {
        <h2 [attr.id]="headingId()" class="m-0">{{ title() }}</h2>
      }

      @if (summary(); as summaryText) {
        <p
          class="prose-measure m-0 text-body-fluid text-ink-secondary"
          [class.mx-auto]="align() === 'center'"
        >
          {{ summaryText }}
        </p>
      }
    </div>
  `,
})
export class SectionHeader {
  readonly title = input.required<string>();
  readonly eyebrow = input<string | null>(null);
  readonly summary = input<string | null>(null);
  readonly headingLevel = input<'h1' | 'h2'>('h2');
  readonly align = input<'start' | 'center'>('start');
  readonly headingId = input<string | null>(null);
}
