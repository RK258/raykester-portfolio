import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { LucideX } from '@lucide/angular';
import { ProjectCard } from './project-card';
import { PortfolioProject } from './projects.data';

@Component({
  selector: 'app-projects-showcase',
  host: { class: 'block' },
  imports: [ProjectCard, LucideX],
  template: `
    <div class="flex flex-col gap-6 lg:gap-8">
      @if (showFilters()) {
        <div
          role="group"
          aria-label="Filter projects by category"
          class="flex flex-wrap items-center justify-center gap-2"
        >
          @for (category of filterOptions(); track category) {
            <button
              type="button"
              (click)="selectCategory(category)"
              [attr.aria-pressed]="selectedCategory() === category"
              class="inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
              [class.border-accent]="selectedCategory() === category"
              [class.bg-accent-subtle]="selectedCategory() === category"
              [class.text-accent]="selectedCategory() === category"
              [class.border-line]="selectedCategory() !== category"
              [class.bg-surface]="selectedCategory() !== category"
              [class.text-ink-secondary]="selectedCategory() !== category"
              [class.hover:border-line-strong]="selectedCategory() !== category"
              [class.hover:text-ink]="selectedCategory() !== category"
            >
              {{ category }}
            </button>
          }
        </div>
      }

      <div
        [class]="
          isCompactGrid()
            ? 'mx-auto grid w-full max-w-[54rem] grid-cols-1 gap-6 md:grid-cols-2'
            : 'grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'
        "
      >
        @for (project of visibleProjects(); track project.slug) {
          <app-project-card [project]="project" (previewImage)="openImagePreview($event)" />
        }
      </div>

      @if (hasMore()) {
        <div class="flex justify-center pt-2">
          <button
            type="button"
            (click)="loadMore()"
            data-projects-load-more
            class="btn-secondary"
          >
            Show more projects ({{ remainingCount() }} more)
          </button>
        </div>
      }

      @if (extraVisible() > 0) {
        <p class="visually-hidden" aria-live="polite">
          Showing {{ visibleProjects().length }} of {{ filteredProjects().length }} projects.
        </p>
      }
    </div>

    <dialog
      #imageLightbox
      data-project-lightbox
      [attr.closedby]="'any'"
      aria-labelledby="project-lightbox-title"
      class="image-lightbox"
      (close)="onLightboxClosed()"
      (pointerdown)="onLightboxPointerDown($event)"
      (pointerup)="onLightboxPointerUp($event)"
    >
      @if (activePreviewProject(); as preview) {
        @if (preview.image; as img) {
          <div class="flex flex-col">
            <div class="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-6">
              <div class="min-w-0">
                <p class="m-0 font-mono text-xs text-ink-muted">
                  {{ preview.category }} · {{ preview.year }}
                </p>
                <h1
                  id="project-lightbox-title"
                  class="m-0 font-sans text-base font-semibold leading-snug text-ink sm:text-lg"
                >
                  {{ preview.title }}
                </h1>
              </div>

              <form method="dialog" class="m-0 shrink-0">
                <button
                  type="submit"
                  autofocus
                  data-project-lightbox-close
                  aria-label="Close image preview"
                  class="btn-ghost min-h-10 min-w-10 px-2.5"
                >
                  <svg lucideX [size]="18" aria-hidden="true"></svg>
                </button>
              </form>
            </div>

            <div class="flex items-center justify-center bg-surface-subtle p-2 sm:p-6">
              <img
                [src]="img.src"
                [alt]="img.alt"
                [attr.width]="img.width ?? 800"
                [attr.height]="img.height ?? 500"
                decoding="async"
                class="block max-h-[75svh] w-auto max-w-full rounded-md object-contain"
              />
            </div>
          </div>
        }
      }
    </dialog>
  `,
})
export class ProjectsShowcase {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly imageLightbox = viewChild<ElementRef<HTMLDialogElement>>('imageLightbox');

  readonly projects = input.required<readonly PortfolioProject[]>();
  readonly batchSize = input<number>(6);
  readonly loadStep = input<number>(6);

  protected readonly selectedCategory = signal<string>('All');
  protected readonly extraVisible = signal<number>(0);
  protected readonly activePreviewProject = signal<PortfolioProject | null>(null);

  private pressedOutsideLightbox = false;

  protected readonly isCompactGrid = computed(() => this.projects().length <= 2);

  private readonly categories = computed(() =>
    Array.from(new Set(this.projects().map((project) => project.category))),
  );

  protected readonly showFilters = computed(
    () => this.projects().length >= 4 && this.categories().length >= 2,
  );

  protected readonly filterOptions = computed(() => ['All', ...this.categories()]);

  protected readonly filteredProjects = computed(() => {
    const selected = this.selectedCategory();
    if (!this.showFilters() || selected === 'All') {
      return this.projects();
    }
    return this.projects().filter((project) => project.category === selected);
  });

  private readonly visibleLimit = computed(() => this.batchSize() + this.extraVisible());

  protected readonly visibleProjects = computed(() =>
    this.filteredProjects().slice(0, this.visibleLimit()),
  );

  protected readonly remainingCount = computed(() =>
    Math.max(0, this.filteredProjects().length - this.visibleProjects().length),
  );

  protected readonly hasMore = computed(() => this.remainingCount() > 0);

  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
    this.extraVisible.set(0);
  }

  protected loadMore(): void {
    if (!this.hasMore()) {
      return;
    }
    this.extraVisible.update((count) => count + this.loadStep());
  }

  protected openImagePreview(project: PortfolioProject): void {
    if (!project.image) {
      return;
    }

    this.activePreviewProject.set(project);
    const dialog = this.imageLightbox()?.nativeElement;
    if (!dialog || dialog.open) {
      return;
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  protected onLightboxClosed(): void {
    const dialog = this.imageLightbox()?.nativeElement;
    if (dialog) {
      dialog.returnValue = '';
    }
    this.pressedOutsideLightbox = false;
    this.activePreviewProject.set(null);
  }

  protected onLightboxPointerDown(event: PointerEvent): void {
    if (!this.needsClosedByFallback()) {
      return;
    }
    const dialog = this.imageLightbox()?.nativeElement;
    this.pressedOutsideLightbox = !!dialog && this.isOutsideDialog(event, dialog);
  }

  protected onLightboxPointerUp(event: PointerEvent): void {
    if (!this.needsClosedByFallback()) {
      return;
    }
    const dialog = this.imageLightbox()?.nativeElement;
    const shouldClose =
      this.pressedOutsideLightbox && !!dialog && dialog.open && this.isOutsideDialog(event, dialog);
    this.pressedOutsideLightbox = false;

    if (shouldClose) {
      dialog.close();
    }
  }

  private needsClosedByFallback(): boolean {
    return (
      isPlatformBrowser(this.platformId) &&
      typeof HTMLDialogElement !== 'undefined' &&
      !('closedBy' in HTMLDialogElement.prototype)
    );
  }

  private isOutsideDialog(event: PointerEvent, dialog: HTMLDialogElement): boolean {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }
}
