import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, afterNextRender, inject, signal, DOCUMENT } from '@angular/core';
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
export class HomeComponent implements OnInit, OnDestroy {
  private meta = inject(MetaService);
  private readonly doc = inject(DOCUMENT);

  readonly featuredProjects: Project[] = PROJECTS.filter(project => project.featured && project.image).slice(0, 3);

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

  /**
   * TODO(Luca): confermare la seconda riga statica dell'hero
   * "Full-Stack Developer · .NET & SQL" (chiave home.role.second).
   * First phrase is also what pre-rendered HTML (and reduced-motion users) shows.
   */
  private readonly phrases: { text: string; highlight: [number, number] }[] = [
    { text: 'FRONTEND DEVELOPER', highlight: [0, 8] },
    { text: 'ANGULAR & BLAZOR', highlight: [0, 7] },
    { text: 'ACCESSIBILITÀ WCAG 2.1', highlight: [0, 13] },
    { text: 'FULL-STACK CON .NET', highlight: [0, 10] }
  ];

  /** Typed text split around the highlighted range, rendered without innerHTML. */
  // Signals, not plain fields: the typing timers start in afterNextRender, which runs outside
  // the Angular zone, so plain field updates would never be rendered.
  readonly typedBefore = signal('');
  readonly typedHighlight = signal('');
  readonly typedAfter = signal('');
  /** Pause control is only offered when the animation actually runs. */
  readonly typewriterEnabled = signal(false);
  readonly typewriterPaused = signal(false);
  private phraseIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private userPaused = false;
  private timeoutId: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    this.meta.setPageMeta({
      title: 'Home',
      description: 'Luca Ferro, Frontend Developer con esperienza full-stack: applicazioni Angular e Blazor (C#/.NET), API REST .NET e SQL. Progetti, competenze e attestati.',
      titleKey: 'meta.home.title',
      descKey: 'meta.home.desc'
    });
  }

  constructor() {
    // Pre-rendered HTML shows the full first phrase; the typing loop runs in the browser only
    // (an endless timer chain would also keep pre-rendering from ever finishing).
    const { text, highlight } = this.phrases[0];
    this.setTyped(text, highlight);

    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.typewriterEnabled.set(true);
      this.charIndex = text.length;
      this.deleting = true;
      this.timeoutId = setTimeout(() => this.tick(), 2000);
      this.doc.addEventListener('visibilitychange', this.onVisibilityChange);
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.timeoutId);
    this.doc.removeEventListener('visibilitychange', this.onVisibilityChange);
  }

  toggleTypewriter(): void {
    if (this.typewriterPaused()) {
      this.userPaused = false;
      this.typewriterPaused.set(false);
      this.timeoutId = setTimeout(() => this.tick(), 200);
      return;
    }
    this.userPaused = true;
    this.typewriterPaused.set(true);
    clearTimeout(this.timeoutId);
  }

  private readonly onVisibilityChange = (): void => {
    if (this.doc.hidden) {
      clearTimeout(this.timeoutId);
      return;
    }
    if (!this.userPaused) {
      this.timeoutId = setTimeout(() => this.tick(), 300);
    }
  };

  private tick(): void {
    if (this.userPaused || this.doc.hidden) return;

    const { text, highlight } = this.phrases[this.phraseIndex];

    if (this.deleting) {
      this.charIndex--;
      if (this.charIndex < 0) {
        this.deleting = false;
        this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
        this.timeoutId = setTimeout(() => this.tick(), 500);
        return;
      }
    } else {
      this.charIndex++;
      if (this.charIndex > text.length) {
        this.deleting = true;
        this.timeoutId = setTimeout(() => this.tick(), 2000);
        return;
      }
    }

    this.setTyped(text.substring(0, this.charIndex), highlight);
    const speed = this.deleting ? 50 : 100;
    this.timeoutId = setTimeout(() => this.tick(), speed);
  }

  private setTyped(visible: string, [start, end]: [number, number]): void {
    this.typedBefore.set(visible.substring(0, start));
    this.typedHighlight.set(visible.substring(start, end));
    this.typedAfter.set(visible.substring(end));
  }
}
