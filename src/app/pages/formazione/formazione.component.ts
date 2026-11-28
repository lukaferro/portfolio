import { Component, OnInit, ChangeDetectionStrategy, inject, DOCUMENT } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ScrollFadeDirective } from '../../directives/scroll-fade.directive';
import { MetaService } from '../../services/meta.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

interface TimelineItem {
  dateKey: string;
  titleKey: string;
  subtitleKey: string;
  descKey: string;
  pdfUrl?: string;
}

interface SkillCategory {
  labelKey: string;
  color: string;
  /** Skills used on a regular basis */
  daily: string[];
  /** Skills used in specific projects */
  projects: string[];
}

interface CertificationLink {
  label?: string;
  labelKey?: string;
  url: string;
}

interface Certification {
  titleKey: string;
  issuerKey: string;
  dateKey: string;
  descKey: string;
  skills?: string[];
  links?: CertificationLink[];
}

interface ClaudeCourse {
  /** Exact title printed on the PDF certificate */
  title: string;
  url: string;
}

interface SoftSkill {
  icon: string;
  labelKey: string;
  color: string;
}

interface LanguageSkill {
  nameKey: string;
  levelKey: string;
  descKey?: string;
  badge: string;
}

@Component({
  selector: 'app-formazione',
  imports: [ScrollFadeDirective, TranslatePipe],
  templateUrl: './formazione.component.html',
  styleUrl: './formazione.component.css',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class FormazioneComponent implements OnInit {
  private meta = inject(MetaService);
  private route = inject(ActivatedRoute);
  private readonly doc = inject(DOCUMENT);

  showAllCerts = false;

  toggleAllCerts(): void {
    this.showAllCerts = !this.showAllCerts;
  }

  ngOnInit(): void {
    this.meta.setPageMeta({
      title: 'Formazione e Competenze',
      description: 'Formazione e competenze di Luca Ferro: Angular, TypeScript, Blazor (C#), API REST .NET, SQL, accessibilità e attestati Anthropic su Claude API e Model Context Protocol.',
      titleKey: 'meta.formazione.title',
      descKey: 'meta.formazione.desc'
    });

    this.route.fragment.subscribe(fragment => {
      if (fragment && typeof document !== 'undefined') {
        setTimeout(() => {
          this.doc.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    });
  }

  /** `name` is either a literal label or a translation key (the pipe falls back to the key). */
  /** TODO(Luca): confermare la suddivisione uso quotidiano / usato nei progetti. */
  categories: SkillCategory[] = [
    {
      labelKey: 'competenze.cat.frontend',
      color: '#ff9900',
      daily: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'Blazor (C#)', 'skill.html5', 'CSS3 / SASS', 'skill.responsive', 'skill.a11y'],
      projects: ['Vue.js', 'skill.react']
    },
    {
      labelKey: 'competenze.cat.backend',
      color: '#4fc3f7',
      daily: ['C# / .NET', 'API REST'],
      projects: ['Java (OOP)', 'PHP', 'Python']
    },
    {
      labelKey: 'competenze.cat.database',
      color: '#81c784',
      daily: ['skill.sql', 'MySQL'],
      projects: ['skill.nosql']
    },
    {
      labelKey: 'competenze.cat.tools',
      color: '#ce93d8',
      daily: ['Git / GitHub', 'Postman', 'VS Code / Visual Studio', 'npm'],
      projects: ['Docker', 'Claude API', 'Model Context Protocol (MCP)', 'Figma']
    }
  ];

  concepts: string[] = [
    'competenze.concept.responsive',
    'competenze.concept.design_system',
    'competenze.concept.a11y',
    'competenze.concept.state',
    'competenze.concept.rest',
    'competenze.concept.validation',
    'competenze.concept.refactoring',
    'competenze.concept.cybersecurity',
    'competenze.concept.ai'
  ];

  languages: LanguageSkill[] = [
    { nameKey: 'lingue.it', levelKey: 'lingue.it.level', badge: 'IT' },
    { nameKey: 'lingue.en', levelKey: 'lingue.en.level', descKey: 'lingue.en.desc', badge: 'EN' }
  ];

  softSkills: SoftSkill[] = [
    { icon: '🤝', labelKey: 'competenze.teamwork', color: '#ff9900' },
    { icon: '💬', labelKey: 'competenze.communication', color: '#4fc3f7' },
    { icon: '📋', labelKey: 'competenze.organization', color: '#81c784' },
    { icon: '🧠', labelKey: 'competenze.problemsolving', color: '#ce93d8' },
    { icon: '🔄', labelKey: 'competenze.adaptability', color: '#ff8a65' },
    { icon: '📚', labelKey: 'competenze.selflearning', color: '#4dd0e1' },
    { icon: '⚡', labelKey: 'competenze.proactivity', color: '#ffd54f' },
    { icon: '❤️', labelKey: 'competenze.empathy', color: '#f48fb1' }
  ];

  /**
   * Anthropic "Certificate of Completion" attestations.
   * Titles are copied from the PDF certificates in /public/certificazioni/claude.
   * TODO(Luca): completion dates are not printed on the PDFs; add them if available.
   * TODO(Luca): official verification links (the PDFs are local copies only).
   */
  readonly claudeCourses: ClaudeCourse[] = [
    { title: 'Claude with the Anthropic API', url: '/certificazioni/claude/claude-anthropic-api.pdf' },
    { title: 'Model Context Protocol: Advanced Topics', url: '/certificazioni/claude/mcp-advanced-topics.pdf' },
    { title: 'Introduction to subagents', url: '/certificazioni/claude/introduction-to-subagents.pdf' },
    { title: 'Claude Code in Action', url: '/certificazioni/claude/claude-code-in-action.pdf' },
    { title: 'Claude with Amazon Bedrock', url: '/certificazioni/claude/claude-bedrock.pdf' },
    { title: 'Claude with Google Vertex AI', url: '/certificazioni/claude/claude-google-cloud.pdf' },
    { title: 'Claude 101', url: '/certificazioni/claude/claude-101.pdf' },
    { title: 'Claude Platform 101', url: '/certificazioni/claude/claude-platform-101.pdf' },
    { title: 'Claude Code 101', url: '/certificazioni/claude/claude-code-101.pdf' },
    { title: 'Introduction to Claude Cowork', url: '/certificazioni/claude/intro-claude-cowork.pdf' },
    { title: 'Introduction to Model Context Protocol', url: '/certificazioni/claude/intro-mcp.pdf' },
    { title: 'Introduction to agent skills', url: '/certificazioni/claude/introduction-to-agent-skills.pdf' },
    { title: 'AI Fluency: AI Capabilities & Limitations', url: '/certificazioni/claude/ai-capabilities-and-limitations.pdf' },
    { title: 'AI Fluency: Framework & Foundations', url: '/certificazioni/claude/ai-fluency-foundations.pdf' },
    { title: 'AI Fluency for Builders', url: '/certificazioni/claude/ai-fluency-for-builders.pdf' },
    { title: 'AI Fluency for Small Businesses', url: '/certificazioni/claude/ai-fluency-for-small-businesses.pdf' },
    { title: 'AI Fluency for nonprofits', url: '/certificazioni/claude/ai-fluency-for-nonprofits.pdf' },
    { title: 'AI Fluency for educators', url: '/certificazioni/claude/ai-fluency-educators.pdf' },
    { title: 'AI Fluency for students', url: '/certificazioni/claude/ai-fluency-students.pdf' },
    { title: 'AI Fluency for K-12 Educators', url: '/certificazioni/claude/ai-fluency-for-k-12-educators.pdf' },
    { title: 'Teaching the AI Fluency Framework', url: '/certificazioni/claude/teaching-ai-fluency.pdf' }
  ];

  get mainClaudeCourses(): ClaudeCourse[] {
    return this.claudeCourses.slice(0, 6);
  }

  get extraClaudeCourses(): ClaudeCourse[] {
    return this.claudeCourses.slice(6);
  }

  certifications: Certification[] = [
    {
      titleKey: 'certificazioni.item1.title',
      issuerKey: 'certificazioni.item1.issuer',
      dateKey: 'certificazioni.item1.date',
      descKey: 'certificazioni.item1.desc',
      skills: ['Angular', 'TypeScript', 'Java', 'PHP', 'MySQL', 'Docker', 'WCAG 2.1'],
      links: [
        { labelKey: 'certificazioni.view_cert', url: '/certificazioni/its-web-developer.pdf' }
      ]
    },
    {
      titleKey: 'certificazioni.item3.title',
      issuerKey: 'certificazioni.item3.issuer',
      dateKey: 'certificazioni.item3.date',
      descKey: 'certificazioni.item3.desc',
      skills: ['tag.public_comm', 'Privacy', 'tag.web_a11y', 'tag.web_usability'],
      links: [
        { labelKey: 'certificazioni.view_cert', url: '/certificazioni/corso-mosaico.pdf' }
      ]
    },
    {
      titleKey: 'certificazioni.item2.title',
      issuerKey: 'certificazioni.item2.issuer',
      dateKey: 'certificazioni.item2.date',
      descKey: 'certificazioni.item2.desc',
      skills: ['tag.chamber_services', 'tag.digitalization', 'tag.business_relations'],
      links: [
        { labelKey: 'certificazioni.view_cert', url: '/certificazioni/servizio-civile.pdf' }
      ]
    }
  ];

  timeline: TimelineItem[] = [
    {
      dateKey: 'studi.item1.date',
      titleKey: 'studi.item1.title',
      subtitleKey: 'studi.item1.subtitle',
      descKey: 'studi.item1.desc',
      pdfUrl: '/certificazioni/its-web-developer.pdf'
    },
    {
      dateKey: 'studi.item2.date',
      titleKey: 'studi.item2.title',
      subtitleKey: 'studi.item2.subtitle',
      descKey: 'studi.item2.desc',
      pdfUrl: '/certificazioni/diploma-elettricista.pdf'
    }
  ];
}
