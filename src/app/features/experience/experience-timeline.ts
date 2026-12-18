import { Component, computed, input } from '@angular/core';
import { sortExperiencesReverseChronological, WorkExperience } from './experience.data';
import { ExperienceTimelineItem } from './experience-timeline-item';

@Component({
  selector: 'app-experience-timeline',
  host: { class: 'block' },
  imports: [ExperienceTimelineItem],
  template: `
    <ol class="m-0 list-none p-0" aria-label="Career timeline">
      @for (entry of sortedEntries(); track entry.id; let last = $last) {
        <li>
          <app-experience-timeline-item [entry]="entry" [isLast]="last" />
        </li>
      }
    </ol>
  `,
})
export class ExperienceTimeline {
  readonly entries = input.required<readonly WorkExperience[]>();

  protected readonly sortedEntries = computed(() =>
    sortExperiencesReverseChronological(this.entries()),
  );
}
