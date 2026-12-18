import { Component, computed, inject, input } from '@angular/core';
import { LucideMonitor, LucideMoon, LucideSun } from '@lucide/angular';
import { ThemePreference, ThemeService } from '../services/theme.service';

interface ThemeOption {
  readonly value: ThemePreference;
  readonly label: string;
}

const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

@Component({
  selector: 'app-theme-switcher',
  host: { class: 'block' },
  imports: [LucideSun, LucideMoon, LucideMonitor],
  template: `
    <div
      role="group"
      aria-label="Color theme"
      class="flex items-center rounded-md border border-line bg-surface-subtle p-0.5"
      [class.w-fit]="mode() === 'compact'"
      [class.w-full]="mode() === 'labeled'"
    >
      @for (option of options; track option.value) {
        <button
          type="button"
          (click)="theme.setPreference(option.value)"
          [attr.aria-pressed]="theme.preference() === option.value"
          [attr.aria-label]="optionAriaLabel(option)"
          [attr.title]="optionAriaLabel(option)"
          [attr.data-theme-option]="option.value"
          class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-sm border font-medium transition-colors"
          [class.flex-1]="mode() === 'labeled'"
          [class.min-h-11]="mode() === 'labeled'"
          [class.px-3]="mode() === 'labeled'"
          [class.text-sm]="mode() === 'labeled'"
          [class.min-h-8]="mode() === 'compact'"
          [class.min-w-8]="mode() === 'compact'"
          [class.px-2]="mode() === 'compact'"
          [class.text-xs]="mode() === 'compact'"
          [class.bg-surface]="theme.preference() === option.value"
          [class.text-ink]="theme.preference() === option.value"
          [class.border-line]="theme.preference() === option.value"
          [class.text-ink-muted]="theme.preference() !== option.value"
          [class.hover:text-ink]="theme.preference() !== option.value"
          [class.border-transparent]="theme.preference() !== option.value"
        >
          @switch (option.value) {
            @case ('light') {
              <svg lucideSun [size]="15" aria-hidden="true"></svg>
            }
            @case ('dark') {
              <svg lucideMoon [size]="15" aria-hidden="true"></svg>
            }
            @case ('system') {
              <svg lucideMonitor [size]="15" aria-hidden="true"></svg>
            }
          }
          @if (mode() === 'labeled') {
            <span>{{ option.label }}</span>
          } @else {
            <span class="visually-hidden">{{ option.label }}</span>
          }
        </button>
      }
    </div>
    @if (mode() === 'labeled' && theme.preference() === 'system') {
      <p class="mt-2 font-mono text-xs text-ink-muted">
        {{ systemStatusLabel() }}
      </p>
    }
  `,
})
export class ThemeSwitcher {
  protected readonly theme = inject(ThemeService);
  readonly mode = input<'compact' | 'labeled'>('compact');
  protected readonly options = THEME_OPTIONS;

  protected readonly systemStatusLabel = computed(
    () => `Following system preference (${this.theme.systemTheme()})`,
  );

  protected optionAriaLabel(option: ThemeOption): string {
    if (option.value === 'system') {
      return `System theme (currently ${this.theme.systemTheme()})`;
    }
    return `${option.label} theme`;
  }
}
