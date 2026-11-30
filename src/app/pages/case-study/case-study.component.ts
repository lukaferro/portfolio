import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { MetaService } from '../../services/meta.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { FilterId, Project, findProjectBySlug } from '../../data/projects';

@Component({
  selector: 'app-case-study',
  imports: [RouterModule, TranslatePipe],
  templateUrl: './case-study.component.html',
  styleUrl: './case-study.component.css',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class CaseStudyComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private meta = inject(MetaService);
  private sub?: Subscription;

  project: Project | undefined;

  private readonly accents: Record<FilterId, string> = {
    all: '#ff9900',
    angular: '#ff9900',
    react: '#61dafb',
    blazor: '#ce93d8',
    fullstack: '#4fc3f7',
    vanilla: '#81c784'
  };

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      const found = findProjectBySlug(slug);
      if (!found || !found.caseStudy) {
        this.router.navigate(['/progetti'], { replaceUrl: true });
        return;
      }
      this.project = found;
      this.meta.setPageMeta({
        title: found.caseStudy.slug,
        description: '',
        titleKey: found.caseStudy.titleKey,
        descKey: found.caseStudy.metaDescKey
      });
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  accentOf(project: Project): string {
    return this.accents[project.categories[0]];
  }
}
