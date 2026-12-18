import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChildren,
} from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { LucideArrowRight, LucideArrowUpRight } from '@lucide/angular';
import { isSafeHttpsUrl, SITE_CONFIG } from '../../core/config/site.config';
import { ActiveSectionService } from '../../core/services/active-section.service';
import { Badge } from '../../shared/ui/badge';
import { SectionHeader } from '../../shared/ui/section-header';
import { ContactSection } from '../contact/contact-section';
import { ExperienceTimeline } from '../experience/experience-timeline';
import { WORK_EXPERIENCE } from '../experience/experience.data';
import { PORTFOLIO_PROJECTS } from '../projects/projects.data';
import { ProjectsShowcase } from '../projects/projects-showcase';
import { HeroIllustration } from './hero-illustration';

interface CertificationItem {
  readonly title: string;
  readonly issuer: string;
  readonly issued: string;
  readonly credentialUrl?: string;
}

interface EducationItem {
  readonly degree: string;
  readonly institution: string;
  readonly graduated: string;
}

interface TechStackCategory {
  readonly id: string;
  readonly name: string;
  readonly skills: readonly string[];
}

const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    title: 'Web Development NC III',
    issuer: 'TESDA',
    issued: 'June 2026',
  },
  {
    title: 'CompTIA Tech+ Certification',
    issuer: 'CompTIA',
    issued: 'March 2026',
    credentialUrl: 'https://www.credly.com/badges/6c9e8cf4-203d-432c-a570-dec34bbf0ebd',
  },
  {
    title: 'Web Development Essentials Certificate',
    issuer: 'Linux Professional Institute (LPI)',
    issued: 'December 2025',
    credentialUrl: 'https://www.credly.com/badges/b24e4aa7-9cca-4fce-9081-43c2e4609db1',
  },
];

const EDUCATION: readonly EducationItem[] = [
  {
    degree: 'Bachelor of Science in Computer Engineering',
    institution: 'STI College Lipa',
    graduated: 'July 2025',
  },
];

const TECH_STACK_CATEGORIES: readonly TechStackCategory[] = [
  {
    id: 'about-stack-languages',
    name: 'Languages & web',
    skills: ['C#', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    id: 'about-stack-frameworks',
    name: 'Frameworks & libraries',
    skills: [
      '.NET',
      'ASP.NET Core',
      'Blazor WebAssembly',
      'Angular',
      'MudBlazor',
      'EF Core',
      'Tailwind CSS',
    ],
  },
  {
    id: 'about-stack-security',
    name: 'Security & testing',
    skills: ['OWASP Top 10', 'SonarQube', 'OWASP ZAP'],
  },
  {
    id: 'about-stack-databases-tools',
    name: 'Databases & tools',
    skills: ['SQL Server', 'MySQL', 'SSMS', 'Git', 'GitHub', 'Visual Studio', 'VS Code', 'Figma'],
  },
];

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    Badge,
    SectionHeader,
    ContactSection,
    ExperienceTimeline,
    ProjectsShowcase,
    HeroIllustration,
    LucideArrowRight,
    LucideArrowUpRight,
  ],
  templateUrl: './home.html',
})
export class Home {
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly activeSection = inject(ActiveSectionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly sectionRefs = viewChildren<ElementRef<HTMLElement>>('trackedSection');

  protected readonly site = SITE_CONFIG;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly education = EDUCATION;
  protected readonly techStack = TECH_STACK_CATEGORIES;
  protected readonly workExperience = WORK_EXPERIENCE;
  protected readonly projects = PORTFOLIO_PROJECTS;
  protected readonly isSafeHttpsUrl = isSafeHttpsUrl;

  constructor() {
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    afterNextRender(() => {
      const elements = this.sectionRefs().map((ref) => ref.nativeElement);
      this.activeSection.observeHomeSections(elements);
    });

    this.destroyRef.onDestroy(() => {
      this.activeSection.disconnect();
    });
  }

  protected onProjectsCtaClick(): void {
    const tree = this.router.parseUrl(this.router.url);
    const segments = tree.root.children['primary']?.segments ?? [];
    const isSame = segments.length === 0 && tree.fragment === 'projects';
    this.activeSection.requestSectionFocus('projects', isSame);
  }
}
