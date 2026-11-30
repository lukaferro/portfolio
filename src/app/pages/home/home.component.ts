import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, afterNextRender, effect, inject, signal, DOCUMENT } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ScrollFadeDirective } from '../../directives/scroll-fade.directive';
import { MetaService } from '../../services/meta.service';
import { Lang, TranslationService } from '../../services/translation.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { PROJECTS, Project, FilterId } from '../../data/projects';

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
  private ts = inject(TranslationService);
  private readonly doc = inject(DOCUMENT);

  readonly featuredProjects: Project[] = PROJECTS.filter(project => project.homeFeatured);

  private readonly accents: Record<FilterId, string> = {
    all: '#ff9900',
    angular: '#ff9900',
    react: '#61dafb',
    blazor: '#ce93d8',
    fullstack: '#4fc3f7',
    vanilla: '#81c784'
  };

  readonly skillGroups: HomeSkillGroup[] = [
    {
      titleKey: 'skills.usage.daily',
      skills: ['Angular', 'React / Next.js', 'TypeScript', 'Blazor (C#)', 'C# / .NET', 'API REST', 'SQL / MySQL', 'skill.html5', 'skill.a11y', 'Git / GitHub']
    },
    {
      titleKey: 'skills.usage.projects',
      skills: ['Vue.js', 'Java (OOP)', 'PHP', 'Python', 'Docker', 'Figma', 'skill.nosql']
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

  private readonly staticPhrase: { text: string; highlight: [number, number] } = {
    text: 'Frontend Developer',
    highlight: [0, 8]
  };

  private readonly phrasesByLang: Record<Lang, { text: string; highlight: [number, number] }[]> = {
    it: [
      { text: 'Angular', highlight: [0, 7] },
      { text: 'React', highlight: [0, 5] },
      { text: 'Blazor', highlight: [0, 6] },
      { text: 'Accessibilità WCAG', highlight: [0, 13] },
      { text: 'Componenti riutilizzabili', highlight: [0, 10] }
    ],
    en: [
      { text: 'Angular', highlight: [0, 7] },
      { text: 'React', highlight: [0, 5] },
      { text: 'Blazor', highlight: [0, 6] },
      { text: 'WCAG Accessibility', highlight: [0, 4] },
      { text: 'Reusable components', highlight: [0, 8] }
    ]
  };

  /** Typed text split around the highlighted range, rendered without innerHTML. */
  readonly typedBefore = signal('');
  readonly typedHighlight = signal('');
  readonly typedAfter = signal('');
  readonly typewriterEnabled = signal(false);
  readonly typewriterPaused = signal(false);

  private phraseIndex = -1;
  private charIndex = 0;
  private deleting = false;
  private userPaused = false;
  private timeoutId: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    const { text, highlight } = this.staticPhrase;
    this.setTyped(text, highlight);

    effect(() => {
      const lang = this.ts.currentLang();
      if (this.phraseIndex >= 0) {
        const phrase = this.phrasesByLang[lang][this.phraseIndex];
        this.charIndex = Math.min(this.charIndex, phrase.text.length);
        const visible = this.userPaused ? phrase.text : phrase.text.substring(0, this.charIndex);
        this.setTyped(visible, phrase.highlight);
      }
    });

    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.typewriterEnabled.set(true);
      this.charIndex = text.length;
      this.deleting = true;
      this.timeoutId = setTimeout(() => this.tick(), 2000);
      this.doc.addEventListener('visibilitychange', this.onVisibilityChange);
    });
  }

  ngOnInit(): void {
    this.meta.setPageMeta({
      title: 'Frontend Developer (Angular · React)',
      description: 'Luca Ferro — Frontend Developer (Angular, React), disponibile anche per ruoli full-stack. Interfacce web con Angular, React e Blazor, accessibilità, componenti riutilizzabili, API REST, database, PHP e DTO .NET.',
      titleKey: 'meta.home.title',
      descKey: 'meta.home.desc'
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.timeoutId);
    this.doc.removeEventListener('visibilitychange', this.onVisibilityChange);
  }

  accentOf(project: Project): string {
    return this.accents[project.categories[0]];
  }

  repoLabel(project: Project): string {
    if (project.repo) return project.repo;
    const github = project.links.find(l => l.url.startsWith('https://github.com/'));
    return github ? github.url.replace('https://github.com/', '').toLowerCase() : '';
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

    const phrases = this.phrasesByLang[this.ts.currentLang()];
    const { text, highlight } = this.phraseIndex < 0 ? this.staticPhrase : phrases[this.phraseIndex];

    if (this.deleting) {
      this.charIndex--;
      if (this.charIndex < 0) {
        this.deleting = false;
        this.phraseIndex = (this.phraseIndex + 1) % phrases.length;
        this.timeoutId = setTimeout(() => this.tick(), 450);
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
    const speed = this.deleting ? 45 : 90;
    this.timeoutId = setTimeout(() => this.tick(), speed);
  }

  private setTyped(visible: string, [start, end]: [number, number]): void {
    this.typedBefore.set(visible.substring(0, start));
    this.typedHighlight.set(visible.substring(start, end));
    this.typedAfter.set(visible.substring(end));
  }
}
