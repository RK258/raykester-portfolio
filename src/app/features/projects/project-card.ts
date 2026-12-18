import { Component, computed, input, output, signal } from '@angular/core';
import { LucideArrowUpRight, LucideLock, LucideZoomIn } from '@lucide/angular';
import { isSafeHttpsUrl } from '../../core/config/site.config';
import { Badge } from '../../shared/ui/badge';
import { GithubIcon } from '../../shared/ui/github-icon';
import { PortfolioProject } from './projects.data';

@Component({
  selector: 'app-project-card',
  host: { class: 'grid row-span-4 grid-rows-subgrid gap-y-0' },
  imports: [Badge, GithubIcon, LucideArrowUpRight, LucideLock, LucideZoomIn],
  template: `
    <article
      [attr.data-project-slug]="project().slug"
      class="project-card-reveal grid row-span-4 grid-rows-subgrid gap-y-0 overflow-hidden rounded-lg border border-line bg-surface"
    >
      @if (project().image; as img) {
        <figure class="m-0 overflow-hidden border-b border-line bg-surface-subtle">
          <button
            type="button"
            data-project-image-trigger
            (click)="previewImage.emit(project())"
            [attr.aria-label]="'View larger preview of ' + project().title"
            class="group relative block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus"
          >
            <img
              [src]="img.src"
              [alt]="img.alt"
              [attr.width]="img.width ?? 800"
              [attr.height]="img.height ?? 500"
              loading="lazy"
              decoding="async"
              class="aspect-[16/10] h-full w-full object-cover"
            />
            <span
              aria-hidden="true"
              class="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line/80 bg-canvas/85 text-ink-secondary backdrop-blur-xs transition-colors group-hover:border-accent/60 group-hover:text-accent group-focus-visible:border-accent group-focus-visible:text-accent"
            >
              <svg lucideZoomIn [size]="15" aria-hidden="true"></svg>
            </span>
          </button>
        </figure>
      } @else {
        <div aria-hidden="true"></div>
      }

      <div class="flex flex-col gap-2.5 px-5 pt-5 pb-4 sm:px-6 sm:pt-6">
        <span class="font-mono text-xs text-ink-muted">
          {{ project().category }} · {{ project().year }}
        </span>

        @if (safeProjectUrl(); as projectUrl) {
          <h3 class="m-0 text-[1.125rem] leading-snug sm:text-[1.1875rem]">
            <a
              [href]="projectUrl"
              target="_blank"
              rel="noopener noreferrer"
              data-project-url
              [attr.aria-label]="project().title + ' (opens in a new tab)'"
              class="link-external inline text-accent underline decoration-accent/45 underline-offset-4 hover:text-accent-hover hover:decoration-accent-hover"
              ><span>{{ project().title }}</span
              ><svg
                lucideArrowUpRight
                [size]="15"
                class="ml-1 inline-block align-[-0.12em]"
                aria-hidden="true"
              ></svg
            ></a>
          </h3>
        } @else if (project().isPlaceholder) {
          <h3 class="m-0 text-[1.125rem] leading-snug text-ink sm:text-[1.1875rem]">
            <span
              data-project-url-placeholder
              title="Project title will link to the live URL once added"
              class="inline underline decoration-dashed decoration-line-strong/80 underline-offset-4"
              ><span>{{ project().title }}</span
              ><svg
                lucideArrowUpRight
                [size]="15"
                class="ml-1 inline-block align-[-0.12em] text-ink-muted/75"
                aria-hidden="true"
              ></svg
            ></span>
          </h3>
        } @else {
          <h3 class="m-0 text-[1.125rem] leading-snug text-ink sm:text-[1.1875rem]">
            {{ project().title }}
          </h3>
        }

        <p class="m-0 text-[0.9375rem] leading-[1.6] text-ink-secondary">
          {{ project().summary }}
        </p>
      </div>

      <div class="flex items-start px-5 pb-5 sm:px-6">
        <ul class="m-0 flex list-none flex-wrap gap-1.5 p-0" aria-label="Technologies used">
          @for (tech of displayedTechnologies(); track tech) {
            <li>
              <app-badge tone="neutral" shape="pill" font="sans">{{ tech }}</app-badge>
            </li>
          }
          @if (hiddenTechnologies().length > 0) {
            <li>
              <button
                type="button"
                data-project-tech-toggle
                (click)="toggleTechnologies()"
                [attr.aria-expanded]="showAllTechnologies()"
                [attr.title]="
                  showAllTechnologies()
                    ? 'Show fewer technologies'
                    : (hiddenTechnologies().length === 1
                        ? 'Additional technology: '
                        : 'Additional technologies: ') + hiddenTechnologies().join(', ')
                "
                class="inline-flex min-h-6 cursor-pointer items-center rounded-full border border-line bg-surface-subtle px-3 py-1 font-sans text-sm font-medium leading-snug text-accent transition-colors hover:border-accent hover:bg-accent-subtle"
              >
                @if (showAllTechnologies()) {
                  <span>Show less<span class="visually-hidden"> technologies</span></span>
                } @else {
                  <span
                    >+{{ hiddenTechnologies().length
                    }}<span class="visually-hidden">
                      more
                      {{ hiddenTechnologies().length === 1 ? 'technology' : 'technologies' }}:
                      {{ hiddenTechnologies().join(', ') }}</span
                    ></span
                  >
                }
              </button>
            </li>
          }
        </ul>
      </div>

      @if (safeRepositoryUrl(); as repoUrl) {
        <div
          data-project-footer
          class="flex items-center border-t border-line px-5 py-3.5 sm:px-6"
        >
          <a
            [href]="repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            data-project-repo
            [attr.aria-label]="'GitHub repository for ' + project().title + ' (opens in a new tab)'"
            class="link-external inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-ink-secondary no-underline transition-colors hover:text-accent"
          >
            <app-github-icon [size]="16" />
            <span>GitHub</span>
            <svg
              lucideArrowUpRight
              [size]="14"
              class="shrink-0 opacity-75"
              aria-hidden="true"
            ></svg>
          </a>
        </div>
      } @else if (project().footerNote; as note) {
        <div
          data-project-footer
          class="flex items-center border-t border-line px-5 py-3.5 sm:px-6"
        >
          <span
            data-project-footer-note
            class="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-ink-muted"
          >
            <svg lucideLock [size]="15" class="shrink-0 opacity-80" aria-hidden="true"></svg>
            <span>{{ note }}</span>
          </span>
        </div>
      } @else if (project().isPlaceholder) {
        <div
          data-project-footer
          class="flex items-center border-t border-line px-5 py-3.5 sm:px-6"
        >
          <span
            data-project-repo-placeholder
            title="GitHub repository link will activate once a repository URL is added"
            class="inline-flex min-h-10 cursor-default items-center gap-1.5 text-sm font-medium text-ink-muted/75 select-none"
          >
            <app-github-icon [size]="16" />
            <span>GitHub</span>
          </span>
        </div>
      } @else {
        <div aria-hidden="true"></div>
      }
    </article>
  `,
})
export class ProjectCard {
  readonly project = input.required<PortfolioProject>();
  readonly maxVisibleTechnologies = input<number>(4);
  readonly previewImage = output<PortfolioProject>();

  protected readonly showAllTechnologies = signal(false);

  protected readonly hiddenTechnologies = computed(() =>
    this.project().technologies.slice(this.maxVisibleTechnologies()),
  );

  protected readonly displayedTechnologies = computed(() =>
    this.showAllTechnologies()
      ? this.project().technologies
      : this.project().technologies.slice(0, this.maxVisibleTechnologies()),
  );

  protected readonly safeProjectUrl = computed(() => {
    const url = this.project().projectUrl;
    return typeof url === 'string' && isSafeHttpsUrl(url) ? url : null;
  });

  protected readonly safeRepositoryUrl = computed(() => {
    const url = this.project().repositoryUrl;
    return typeof url === 'string' && isSafeHttpsUrl(url) ? url : null;
  });

  protected toggleTechnologies(): void {
    this.showAllTechnologies.update((expanded) => !expanded);
  }
}
