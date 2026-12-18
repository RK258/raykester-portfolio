import { Component, computed, input } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { isSafeHttpsUrl } from '../../core/config/site.config';
import { Badge } from '../../shared/ui/badge';
import {
  ExperienceHighlight,
  formatExperiencePeriod,
  formatYearMonth,
  isCurrentRole,
  toHighlightSegments,
  WorkExperience,
} from './experience.data';

@Component({
  selector: 'app-experience-timeline-item',
  host: { class: 'block' },
  imports: [Badge, LucideArrowUpRight],
  template: `
    <div
      class="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-4 sm:gap-x-5 md:grid-cols-[11rem_1rem_minmax(0,1fr)] md:gap-x-5 lg:grid-cols-[11.5rem_1rem_minmax(0,1fr)] lg:gap-x-6"
    >
      <div
        class="col-start-2 row-start-1 pb-2 md:col-start-1 md:row-start-1 md:pb-0 md:pt-[0.375rem]"
      >
        <p
          data-experience-period
          class="m-0 font-sans text-sm font-medium leading-snug text-ink-secondary tabular-nums"
        >
          @if (isCurrent()) {
            {{ startLabel() }} –
            <span data-current-label class="font-medium text-accent">Present</span>
          } @else {
            {{ periodLabel() }}
          }
        </p>

        @if (entry().employmentType || entry().location) {
          <p
            class="m-0 mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-sans text-sm leading-snug text-ink-muted md:flex-col md:gap-y-0.5"
          >
            @if (entry().employmentType; as employmentType) {
              <span data-experience-type>{{ employmentType }}</span>
            }
            @if (entry().employmentType && entry().location) {
              <span class="md:hidden" aria-hidden="true">·</span>
            }
            @if (entry().location; as location) {
              <span data-experience-location>{{ location }}</span>
            }
          </p>
        }
      </div>

      <div
        class="col-start-1 row-start-1 row-span-2 flex flex-col items-center md:col-start-2 md:row-start-1 md:row-span-1"
        aria-hidden="true"
      >
        <span
          data-timeline-marker
          [attr.data-current]="isCurrent()"
          class="mt-1.5 h-3 w-3 shrink-0 rounded-full border md:mt-[0.625rem]"
          [class.border-transparent]="isCurrent()"
          [class.bg-accent]="isCurrent()"
          [class.ring-4]="isCurrent()"
          [class.ring-accent/20]="isCurrent()"
          [class.border-2]="!isCurrent()"
          [class.border-line-strong]="!isCurrent()"
          [class.bg-canvas]="!isCurrent()"
        ></span>
        @if (!isLast()) {
          <span data-timeline-connector class="mt-2 w-px flex-1 bg-line"></span>
        }
      </div>

      <article
        class="col-start-2 row-start-2 flex flex-col gap-3.5 md:col-start-3 md:row-start-1"
        [class.pb-10]="!isLast()"
        [class.sm:pb-12]="!isLast()"
      >
        <div class="flex flex-col gap-1">
          <h3 class="m-0 text-ink">{{ entry().role }}</h3>
          <p class="m-0 text-[0.9375rem] leading-snug sm:text-base">
            @if (safeCompanyUrl(); as url) {
              <a
                [href]="url"
                target="_blank"
                rel="noopener noreferrer"
                data-company-link
                class="link-external inline-flex items-baseline gap-1 font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:text-accent-hover hover:decoration-accent-hover"
              >
                <span>{{ entry().company }}</span>
                <svg
                  lucideArrowUpRight
                  [size]="14"
                  class="shrink-0 self-center"
                  aria-hidden="true"
                ></svg>
                <span class="visually-hidden">(opens in a new tab)</span>
              </a>
            } @else {
              <span data-company-name class="font-medium text-ink-secondary">{{
                entry().company
              }}</span>
            }
          </p>
        </div>

        @if (entry().summary; as summary) {
          <p
            data-experience-summary
            class="prose-measure m-0 text-[0.9375rem] leading-[1.65] text-ink-secondary sm:text-base"
          >
            {{ summary }}
          </p>
        }

        @if (entry().highlights?.length) {
          <ul
            data-experience-highlights
            class="prose-measure m-0 list-disc space-y-2 pl-5 text-[0.9375rem] leading-[1.65] text-ink-secondary marker:text-ink-muted sm:text-base"
          >
            @for (highlight of entry().highlights; track $index) {
              <li>
                @for (segment of segmentsOf(highlight); track $index) {@if (segment.emphasis) {<span data-highlight-emphasis class="font-medium text-ink">{{ segment.text }}</span>}@else {{{ segment.text }}}}
              </li>
            }
          </ul>
        }

        @if (entry().technologies?.length) {
          <ul
            class="m-0 flex list-none flex-wrap gap-2 pt-1.5 p-0"
            aria-label="Technologies used"
          >
            @for (tech of entry().technologies; track tech) {
              <li>
                <app-badge tone="neutral" shape="pill" font="sans">{{ tech }}</app-badge>
              </li>
            }
          </ul>
        }
      </article>
    </div>
  `,
})
export class ExperienceTimelineItem {
  readonly entry = input.required<WorkExperience>();
  readonly isLast = input<boolean>(false);

  protected readonly isCurrent = computed(() => isCurrentRole(this.entry()));
  protected readonly startLabel = computed(() => formatYearMonth(this.entry().startDate));
  protected readonly periodLabel = computed(() => formatExperiencePeriod(this.entry()));
  protected readonly safeCompanyUrl = computed(() => {
    const url = this.entry().companyUrl;
    return typeof url === 'string' && isSafeHttpsUrl(url) ? url : null;
  });

  protected segmentsOf(highlight: ExperienceHighlight) {
    return toHighlightSegments(highlight);
  }
}
