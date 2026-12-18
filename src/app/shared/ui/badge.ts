import { Component, input } from '@angular/core';

export type BadgeTone = 'neutral' | 'accent';
export type BadgeShape = 'tag' | 'pill';
export type BadgeFont = 'mono' | 'sans';

@Component({
  selector: 'app-badge',
  template: `
    <span
      class="inline-flex min-h-6 items-center border px-2.5 font-medium leading-snug"
      [class.font-mono]="font() === 'mono'"
      [class.text-xs]="font() === 'mono'"
      [class.py-0.5]="font() === 'mono'"
      [class.font-sans]="font() === 'sans'"
      [class.text-sm]="font() === 'sans'"
      [class.py-1]="font() === 'sans'"
      [class.rounded-sm]="shape() === 'tag'"
      [class.rounded-full]="shape() === 'pill'"
      [class.px-3]="shape() === 'pill'"
      [class.border-line]="tone() === 'neutral'"
      [class.bg-surface-subtle]="tone() === 'neutral'"
      [class.text-ink-secondary]="tone() === 'neutral'"
      [class.border-accent/35]="tone() === 'accent'"
      [class.bg-accent-subtle]="tone() === 'accent'"
      [class.text-accent]="tone() === 'accent'"
    >
      <ng-content />
    </span>
  `,
})
export class Badge {
  readonly tone = input<BadgeTone>('neutral');
  readonly shape = input<BadgeShape>('tag');
  readonly font = input<BadgeFont>('mono');
}
