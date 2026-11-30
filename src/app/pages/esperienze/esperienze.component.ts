import { Component, OnInit, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ScrollFadeDirective } from '../../directives/scroll-fade.directive';
import { MetaService } from '../../services/meta.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-esperienze',
  imports: [RouterModule, ScrollFadeDirective, TranslatePipe],
  templateUrl: './esperienze.component.html',
  styleUrl: './esperienze.component.css'
})
export class EsperienzeComponent implements OnInit {
  private meta = inject(MetaService);

  ngOnInit(): void {
    this.meta.setPageMeta({
      title: 'Esperienze',
      description: 'Esperienze professionali di Luca Ferro come Frontend Developer (Angular, React) presso FM Group S.r.l. (EasyWebParts, sito vetrina FM Group e Aftersaleshub), Link IT Europe e Camera di Commercio.',
      titleKey: 'meta.esperienze.title',
      descKey: 'meta.esperienze.desc'
    });
  }
}
