import { RenderMode, ServerRoute } from '@angular/ssr';
import { CASE_STUDY_SLUGS } from './data/projects';

/**
 * Static site generation: every real page is pre-rendered to its own HTML file at build time,
 * so crawlers and link previews get full content and per-page meta tags without running JS.
 * Unknown URLs fall back to the client-rendered shell (index.csr.html), which shows the 404 page.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'formazione', renderMode: RenderMode.Prerender },
  { path: 'esperienze', renderMode: RenderMode.Prerender },
  { path: 'progetti', renderMode: RenderMode.Prerender },
  {
    path: 'progetti/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return CASE_STUDY_SLUGS.map(slug => ({ slug }));
    }
  },
  { path: 'contatti', renderMode: RenderMode.Prerender },
  { path: 'card', renderMode: RenderMode.Client },
  { path: 'connect', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Client }
];
