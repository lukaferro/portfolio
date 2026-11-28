export type Visibility = 'public' | 'private' | 'nda';
export type FilterId = 'all' | 'angular' | 'react' | 'blazor' | 'fullstack' | 'vanilla';
export type ProjectRole = 'individual' | 'team';

export interface ProjectLink {
  labelKey: string;
  url: string;
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  altKey: string;
}

export interface Project {
  /** Shown in the card's window bar; defaults to the GitHub "owner/repo" */
  repo?: string;
  titleKey: string;
  /** One-line summary used by the home page cards */
  summaryKey?: string;
  descKey: string;
  techs: string[];
  categories: FilterId[];
  links: ProjectLink[];
  visibility: Visibility;
  featured?: boolean;
  /** Omitted when the role is unknown: see TODO(Luca) notes below. */
  role?: ProjectRole;
  /** Reason shown when the project has no live demo */
  demoNoteKey?: string;
  image?: ProjectImage;
}

export interface FilterOption {
  id: FilterId;
  labelKey: string;
}

export const FILTERS: FilterOption[] = [
  { id: 'all', labelKey: 'progetti.filter.all' },
  { id: 'angular', labelKey: 'progetti.filter.angular' },
  { id: 'react', labelKey: 'progetti.filter.react' },
  { id: 'blazor', labelKey: 'progetti.filter.blazor' },
  { id: 'fullstack', labelKey: 'progetti.filter.fullstack' },
  { id: 'vanilla', labelKey: 'progetti.filter.vanilla' }
];

/**
 * Project data shared by /progetti and the home page.
 * TODO(Luca): ruolo in TaskFlow, Project Work Mona, Clay-Vue, PokeZone,
 * Simulazione Project Work e Sito Ristorante (nessun badge finché non è confermato).
 */
export const PROJECTS: Project[] = [
  {
    titleKey: 'progetti.item9.title',
    summaryKey: 'progetti.item9.summary',
    descKey: 'progetti.item9.desc',
    techs: ['Angular', 'TypeScript', 'PrimeNG', 'Jolpica API', 'OpenF1 API', 'PWA'],
    categories: ['angular'],
    visibility: 'public',
    featured: true,
    role: 'individual',
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/F1' },
      { labelKey: 'progetti.link.demo', url: 'https://f1-dashboard-zeta-brown.vercel.app' }
    ],
    image: {
      src: 'progetti/f1.jpg',
      width: 1280,
      height: 800,
      altKey: 'home.featured.f1.alt'
    }
  },
  {
    titleKey: 'progetti.item14.title',
    summaryKey: 'progetti.item14.summary',
    descKey: 'progetti.item14.desc',
    techs: ['Next.js', 'React', 'TypeScript', 'AniList GraphQL', 'ISR', 'Vercel'],
    categories: ['react'],
    visibility: 'public',
    featured: true,
    role: 'individual',
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/manga' },
      { labelKey: 'progetti.link.demo', url: 'https://manga-sage-phi.vercel.app' }
    ],
    image: {
      src: 'progetti/manga.jpg',
      width: 1280,
      height: 800,
      altKey: 'home.featured.manga.alt'
    }
  },
  {
    titleKey: 'progetti.item8.title',
    summaryKey: 'progetti.item8.summary',
    descKey: 'progetti.item8.desc',
    techs: ['Angular', 'TypeScript', 'TMDB API', 'CSS3', 'Vercel'],
    categories: ['angular'],
    visibility: 'public',
    featured: true,
    role: 'individual',
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/cinema' },
      { labelKey: 'progetti.link.demo', url: 'https://cinema-app-theta.vercel.app' }
    ],
    image: {
      src: 'progetti/cinemahub.jpg',
      width: 1280,
      height: 800,
      altKey: 'home.featured.cinema.alt'
    }
  },
  {
    titleKey: 'progetti.item12.title',
    summaryKey: 'progetti.item12.summary',
    descKey: 'progetti.item12.desc',
    techs: ['Angular', 'Quarkus (Java)', 'MongoDB', 'JWT', 'API REST'],
    categories: ['angular', 'fullstack'],
    visibility: 'public',
    featured: true,
    // TODO(Luca): ruolo nel progetto di team
    // TODO(Luca): screenshot del progetto per la home, se e quando la demo sarà online
    links: [
      { labelKey: 'progetti.link.github_fe', url: 'https://github.com/LucaMimmo05/taskflow-fe' },
      { labelKey: 'progetti.link.github_be', url: 'https://github.com/LucaMimmo05/taskflow-be' }
    ],
    demoNoteKey: 'progetti.demo.taskflow'
  },
  {
    titleKey: 'progetti.item11.title',
    summaryKey: 'progetti.item11.summary',
    descKey: 'progetti.item11.desc',
    techs: ['Angular', 'TypeScript', 'ApexCharts', 'PokéAPI'],
    categories: ['angular'],
    visibility: 'public',
    // TODO(Luca): ruolo nel progetto di team (README con cinque sviluppatori)
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/LucaMimmo05/pokezone' },
      { labelKey: 'progetti.link.demo', url: 'https://pokezone-phi.vercel.app' }
    ]
  },
  {
    titleKey: 'progetti.item13.title',
    summaryKey: 'progetti.item13.summary',
    descKey: 'progetti.item13.desc',
    techs: ['Quarkus (Java)', 'Next.js', 'TypeScript', 'API REST', 'SQL'],
    categories: ['fullstack', 'react'],
    visibility: 'public',
    // TODO(Luca): ruolo nel project work di team
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/MarcoCorradini0/Gruppo_2_PW_3' }
    ],
    demoNoteKey: 'progetti.demo.mona'
  },
  {
    titleKey: 'progetti.item3.title',
    summaryKey: 'progetti.item3.summary',
    descKey: 'progetti.item3.desc',
    techs: ['Vue 3', 'TypeScript', 'SASS', 'Custom Elements', 'Storybook'],
    categories: ['vanilla'],
    visibility: 'public',
    // TODO(Luca): ruolo nel progetto di team (repo Byloth/clay-vue)
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/Byloth/clay-vue' },
      { labelKey: 'progetti.link.demo', url: 'https://byloth.github.io/clay-vue/' }
    ]
  },
  {
    titleKey: 'progetti.item10.title',
    summaryKey: 'progetti.item10.summary',
    descKey: 'progetti.item10.desc',
    techs: ['Angular', 'TypeScript', 'LocalStorage', 'CSS3'],
    categories: ['angular'],
    visibility: 'public',
    role: 'individual',
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/gym' },
      { labelKey: 'progetti.link.demo', url: 'https://gym-app-jade-iota.vercel.app' }
    ]
  },
  {
    titleKey: 'progetti.item4.title',
    summaryKey: 'progetti.item4.summary',
    descKey: 'progetti.item4.desc',
    techs: ['Angular', 'TypeScript', 'SSG', 'Signals', 'i18n'],
    categories: ['angular'],
    visibility: 'public',
    role: 'individual',
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/portfolio' },
      { labelKey: 'progetti.link.demo', url: 'https://portfolio-five-sand-51.vercel.app' }
    ]
  },
  {
    titleKey: 'progetti.item6.title',
    summaryKey: 'progetti.item6.summary',
    descKey: 'progetti.item6.desc',
    techs: ['JavaScript', 'HTML5', 'CSS3'],
    categories: ['vanilla'],
    visibility: 'public',
    role: 'individual',
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/stand-up' },
      { labelKey: 'progetti.link.demo', url: 'https://stand-up-eta.vercel.app' }
    ]
  },
  {
    titleKey: 'progetti.item7.title',
    summaryKey: 'progetti.item7.summary',
    descKey: 'progetti.item7.desc',
    techs: ['HTML5', 'CSS3', 'JavaScript'],
    categories: ['vanilla'],
    visibility: 'public',
    // TODO(Luca): ruolo in "Simulazione Project Work"
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/simulazioneProjetWork' },
      { labelKey: 'progetti.link.demo', url: 'https://simulazione-projet-work.vercel.app' }
    ]
  },
  {
    titleKey: 'progetti.item5.title',
    summaryKey: 'progetti.item5.summary',
    descKey: 'progetti.item5.desc',
    techs: ['HTML5', 'CSS3', 'JavaScript'],
    categories: ['vanilla'],
    visibility: 'public',
    // TODO(Luca): ruolo nel progetto "Sito Ristorante"
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/ristorante' },
      { labelKey: 'progetti.link.demo', url: 'https://ristorante-taupe.vercel.app' }
    ]
  },
  // NDA projects: texts intentionally unchanged (see brief, point 2).
  {
    repo: 'fm-group/aftersaleshub',
    titleKey: 'progetti.item1.title',
    descKey: 'progetti.item1.desc',
    techs: ['Angular', 'TypeScript', 'API REST', 'Figma', 'i18n', 'WCAG 2.1 AA', 'PHP'],
    categories: ['angular'],
    links: [],
    visibility: 'nda'
  },
  {
    repo: 'fm-group/easywebparts',
    titleKey: 'progetti.item2.title',
    descKey: 'progetti.item2.desc',
    techs: ['Blazor', 'C# / .NET', 'API REST', 'SQL', 'UI Components', 'WCAG 2.1 AA'],
    categories: ['blazor'],
    links: [],
    visibility: 'nda'
  }
];
