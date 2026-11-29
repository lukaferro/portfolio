import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ScrollFadeDirective } from '../../directives/scroll-fade.directive';
import { MetaService } from '../../services/meta.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { PROJECTS, Project } from '../../data/projects';

interface HomeSkillGroup {
  titleKey: string;
  skills: string[];
}

interface HomeTimelineItem {
  dateKey: string;
  titleKey: string;
  subtitleKey: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterModule, ScrollFadeDirective, TranslatePipe],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private meta = inject(MetaService);

  readonly featuredProjects: Project[] = PROJECTS.filter(project => project.featured).slice(0, 3);

  /** TODO(Luca): confermare la suddivisione uso quotidiano / usato nei progetti. */
  readonly skillGroups: HomeSkillGroup[] = [
    {
      titleKey: 'skills.usage.daily',
      skills: ['Angular', 'TypeScript', 'Blazor (C#)', 'C# / .NET', 'API REST', 'SQL / MySQL', 'skill.html5', 'skill.a11y', 'Git / GitHub']
    },
    {
      titleKey: 'skills.usage.projects',
      skills: ['Vue.js', 'React / Next.js', 'Java (OOP)', 'PHP', 'Python', 'Docker', 'Figma', 'Claude API', 'Model Context Protocol (MCP)', 'skill.nosql']
    }
  ];

  readonly homeExperience: HomeTimelineItem[] = [
    { dateKey: 'esperienze.item1.date', titleKey: 'esperienze.item1.title', subtitleKey: 'esperienze.item1.subtitle' },
    { dateKey: 'esperienze.item2.date', titleKey: 'esperienze.item2.title', subtitleKey: 'esperienze.item2.subtitle' },
    { dateKey: 'esperienze.item3.date', titleKey: 'esperienze.item3.title', subtitleKey: 'esperienze.item3.subtitle' },
    { dateKey: 'esperienze.item4.date', titleKey: 'esperienze.item4.title', subtitleKey: 'esperienze.item4.subtitle' }
  ];

  readonly homeEducation: HomeTimelineItem[] = [
    { dateKey: 'studi.item1.date', titleKey: 'studi.item1.title', subtitleKey: 'studi.item1.subtitle' },
    { dateKey: 'studi.item2.date', titleKey: 'studi.item2.title', subtitleKey: 'studi.item2.subtitle' }
  ];

  ngOnInit(): void {
    this.meta.setPageMeta({
      title: 'Home',
      description: 'Luca Ferro, Frontend Developer con esperienza full-stack: applicazioni Angular e Blazor (C#/.NET), API REST .NET e SQL. Progetti, competenze e attestati.',
      titleKey: 'meta.home.title',
      descKey: 'meta.home.desc'
    });
  }
}
