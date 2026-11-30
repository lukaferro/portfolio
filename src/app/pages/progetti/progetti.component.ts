import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ScrollFadeDirective } from '../../directives/scroll-fade.directive';
import { MetaService } from '../../services/meta.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { FILTERS, FilterId, PROJECTS, Project } from '../../data/projects';

interface ProjectGroup {
  id: 'featured' | 'others';
  titleKey: string;
  projects: Project[];
}

@Component({
  selector: 'app-progetti',
  imports: [RouterModule, ScrollFadeDirective, TranslatePipe],
  templateUrl: './progetti.component.html',
  styleUrl: './progetti.component.css',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class ProgettiComponent implements OnInit {
  private meta = inject(MetaService);

  activeFilter: FilterId = 'all';

  readonly filters = FILTERS;
  readonly projects = PROJECTS;

  ngOnInit(): void {
    this.meta.setPageMeta({
      title: 'Progetti',
      description: 'Progetti e case study di Luca Ferro: EasyWebParts (Blazor), sito vetrina FM Group e Aftersaleshub (Angular), dashboard F1, applicazioni Next.js e progetti full-stack.',
      titleKey: 'meta.progetti.title',
      descKey: 'meta.progetti.desc'
    });
  }

  private readonly accents: Record<FilterId, string> = {
    all: '#ff9900',
    angular: '#ff9900',
    react: '#61dafb',
    blazor: '#ce93d8',
    fullstack: '#4fc3f7',
    vanilla: '#81c784'
  };

  accentOf(project: Project): string {
    return this.accents[project.categories[0]];
  }

  repoLabel(project: Project): string {
    if (project.repo) return project.repo;
    const github = project.links.find(l => l.url.startsWith('https://github.com/'));
    return github ? github.url.replace('https://github.com/', '').toLowerCase() : '';
  }

  setFilter(filter: FilterId): void {
    this.activeFilter = filter;
  }

  get filteredProjects(): Project[] {
    if (this.activeFilter === 'all') return this.projects;
    return this.projects.filter(p => p.categories.includes(this.activeFilter));
  }

  get projectGroups(): ProjectGroup[] {
    const visible = this.filteredProjects;
    return [
      {
        id: 'featured',
        titleKey: 'progetti.featured.title',
        projects: visible.filter(p => p.featured)
      },
      {
        id: 'others',
        titleKey: 'progetti.others.title',
        projects: visible.filter(p => !p.featured)
      }
    ].filter(group => group.projects.length > 0) as ProjectGroup[];
  }

  getFilterCount(filterId: FilterId): number {
    if (filterId === 'all') return this.projects.length;
    return this.projects.filter(p => p.categories.includes(filterId)).length;
  }
}
