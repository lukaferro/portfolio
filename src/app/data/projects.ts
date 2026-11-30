export type Visibility = 'public' | 'private' | 'nda';
export type FilterId = 'all' | 'angular' | 'react' | 'blazor' | 'fullstack' | 'vanilla';
export type ProjectRole = 'individual' | 'team' | 'company';

export interface ProjectLink {
  labelKey: string;
  url: string;
}

export interface CaseStudySection {
  headingKey: string;
  bodyKey?: string;
  listKeys?: string[];
}

export interface CaseStudy {
  slug: string;
  titleKey: string;
  metaDescKey: string;
  sections: CaseStudySection[];
  statusKey?: string;
  externalLink?: ProjectLink;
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
  /** Shown in the 3-card "Progetti in evidenza" section on the home page */
  homeFeatured?: boolean;
  /** 'individual' for solo projects, 'company' for work projects */
  role?: ProjectRole;
  /** Reason shown when the project has no live demo */
  demoNoteKey?: string;
  /** Dedicated case study detail page (/progetti/:slug) */
  caseStudy?: CaseStudy;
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

/** Project data shared by /progetti, /progetti/:slug and the home page. */
export const PROJECTS: Project[] = [
  {
    repo: 'fm-group/easywebparts',
    titleKey: 'progetti.item2.title',
    summaryKey: 'progetti.item2.summary',
    descKey: 'progetti.item2.desc',
    techs: ['Blazor', '.NET 8', 'C#', 'DTO', 'CSS3', 'UI Components'],
    categories: ['blazor'],
    visibility: 'nda',
    featured: true,
    homeFeatured: true,
    role: 'company',
    links: [],
    caseStudy: {
      slug: 'easywebparts',
      titleKey: 'casestudy.easywebparts.title',
      metaDescKey: 'casestudy.easywebparts.meta_desc',
      sections: [
        {
          headingKey: 'casestudy.section.context',
          bodyKey: 'casestudy.easywebparts.context'
        },
        {
          headingKey: 'casestudy.section.role',
          bodyKey: 'casestudy.easywebparts.role'
        },
        {
          headingKey: 'casestudy.section.built',
          listKeys: [
            'casestudy.easywebparts.built.1',
            'casestudy.easywebparts.built.2',
            'casestudy.easywebparts.built.3',
            'casestudy.easywebparts.built.4',
            'casestudy.easywebparts.built.5',
            'casestudy.easywebparts.built.6'
          ]
        },
        {
          headingKey: 'casestudy.section.evolution',
          listKeys: [
            'casestudy.easywebparts.tech.1',
            'casestudy.easywebparts.tech.2',
            'casestudy.easywebparts.tech.3'
          ]
        }
      ],
      statusKey: 'casestudy.easywebparts.status'
    }
  },
  {
    repo: 'fm-group/fmgsrl.com',
    titleKey: 'progetti.item15.title',
    summaryKey: 'progetti.item15.summary',
    descKey: 'progetti.item15.desc',
    techs: ['Angular', 'TypeScript', 'Figma', 'i18n', 'PHP', 'reCAPTCHA v3'],
    categories: ['angular'],
    visibility: 'public',
    featured: true,
    homeFeatured: true,
    role: 'company',
    links: [
      { labelKey: 'progetti.link.site', url: 'https://www.fmgsrl.com/' }
    ],
    caseStudy: {
      slug: 'fm-group',
      titleKey: 'casestudy.fmgroup.title',
      metaDescKey: 'casestudy.fmgroup.meta_desc',
      sections: [
        {
          headingKey: 'casestudy.section.context',
          bodyKey: 'casestudy.fmgroup.context'
        },
        {
          headingKey: 'casestudy.section.role',
          bodyKey: 'casestudy.fmgroup.role'
        },
        {
          headingKey: 'casestudy.fmgroup.contact.heading',
          bodyKey: 'casestudy.fmgroup.contact.body'
        },
        {
          headingKey: 'casestudy.fmgroup.i18n.heading',
          bodyKey: 'casestudy.fmgroup.i18n.body'
        },
        {
          headingKey: 'casestudy.fmgroup.design.heading',
          bodyKey: 'casestudy.fmgroup.design.body'
        },
        {
          headingKey: 'casestudy.fmgroup.speed.heading',
          bodyKey: 'casestudy.fmgroup.speed.body'
        }
      ],
      externalLink: {
        labelKey: 'progetti.link.site',
        url: 'https://www.fmgsrl.com/'
      }
    }
  },
  {
    repo: 'fm-group/aftersaleshub',
    titleKey: 'progetti.item1.title',
    summaryKey: 'progetti.item1.summary',
    descKey: 'progetti.item1.desc',
    techs: ['Angular', 'TypeScript', 'SSR', 'i18n', 'PHP'],
    categories: ['angular'],
    visibility: 'nda',
    featured: true,
    role: 'company',
    links: [],
    caseStudy: {
      slug: 'aftersaleshub',
      titleKey: 'casestudy.aftersaleshub.title',
      metaDescKey: 'casestudy.aftersaleshub.meta_desc',
      sections: [
        {
          headingKey: 'casestudy.section.context',
          bodyKey: 'casestudy.aftersaleshub.context'
        },
        {
          headingKey: 'casestudy.section.role',
          bodyKey: 'casestudy.aftersaleshub.role'
        },
        {
          headingKey: 'casestudy.section.includes',
          bodyKey: 'casestudy.aftersaleshub.includes'
        },
        {
          headingKey: 'casestudy.section.tech',
          bodyKey: 'casestudy.aftersaleshub.tech'
        }
      ],
      statusKey: 'casestudy.aftersaleshub.status'
    }
  },
  {
    titleKey: 'progetti.item9.title',
    summaryKey: 'progetti.item9.summary',
    descKey: 'progetti.item9.desc',
    techs: ['Angular', 'TypeScript', 'PrimeNG', 'Jolpica API', 'OpenF1 API', 'PWA'],
    categories: ['angular'],
    visibility: 'public',
    featured: true,
    homeFeatured: true,
    role: 'individual',
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/F1' },
      { labelKey: 'progetti.link.demo', url: 'https://f1-dashboard-zeta-brown.vercel.app' }
    ]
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
    ]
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
    ]
  },
  {
    titleKey: 'progetti.item12.title',
    summaryKey: 'progetti.item12.summary',
    descKey: 'progetti.item12.desc',
    techs: ['Angular', 'Quarkus (Java)', 'MongoDB', 'JWT', 'API REST'],
    categories: ['angular', 'fullstack'],
    visibility: 'public',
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
    links: [
      { labelKey: 'progetti.link.github', url: 'https://github.com/lukaferro/ristorante' },
      { labelKey: 'progetti.link.demo', url: 'https://ristorante-taupe.vercel.app' }
    ]
  }
];

export const CASE_STUDY_SLUGS: string[] = PROJECTS
  .map(p => p.caseStudy?.slug)
  .filter((slug): slug is string => Boolean(slug));

export function findProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find(p => p.caseStudy?.slug === slug);
}
