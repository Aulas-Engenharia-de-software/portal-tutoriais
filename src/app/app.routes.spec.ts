import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideMarkdown } from 'ngx-markdown';
import { vi } from 'vitest';
import { routes } from './app.routes';
import { ContentService } from './core/content/content.service';

describe('Unavailable content routes', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideMarkdown(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  it('keeps unknown URLs and refreshes the excuse when navigating between them', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    await harness.navigateByUrl('/pagina-em-preparo');
    const firstMessage = harness.routeNativeElement?.querySelector('.excuse')?.textContent;
    expect(firstMessage).toBeTruthy();
    expect(TestBed.inject(Router).url).toBe('/pagina-em-preparo');

    await harness.navigateByUrl('/outra-pagina-em-preparo');
    expect(harness.routeNativeElement?.querySelector('.excuse')?.textContent).not.toBe(
      firstMessage,
    );
    expect(TestBed.inject(Router).url).toBe('/outra-pagina-em-preparo');
  });

  it('returns missing tutorials and materials to their own catalog without fetching unknown files', async () => {
    for (const catalog of ['tutoriais', 'materiais']) {
      await harness.navigateByUrl(`/${catalog}/conteudo-em-preparo`);
      expect(harness.routeNativeElement?.querySelector('app-coming-soon')).toBeTruthy();
      expect(harness.routeNativeElement?.querySelector('.return-link')?.getAttribute('href')).toBe(
        `/${catalog}`,
      );
    }
    http.expectNone(() => true);
  });

  it('distinguishes missing content files from temporary loading failures', async () => {
    const contentService = TestBed.inject(ContentService);
    await harness.navigateByUrl('/tutoriais/criando-iam');
    http
      .expectOne(contentService.findBySlug('criando-iam')!.assetPath)
      .flush('', { status: 404, statusText: 'Not Found' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('app-coming-soon')).toBeTruthy();

    vi.spyOn(console, 'error').mockImplementation(() => {});
    await harness.navigateByUrl('/tutoriais/dlq');
    http
      .expectOne(contentService.findBySlug('dlq')!.assetPath)
      .flush('', { status: 500, statusText: 'Server Error' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('app-coming-soon')).toBeNull();
    expect(harness.routeNativeElement?.textContent).toContain(
      'Não foi possível carregar o conteúdo',
    );
  });

  it('redirects retired tutorials to their canonical steps without duplicate catalog entries', async () => {
    const contentService = TestBed.inject(ContentService);
    for (const [oldPath, slug] of [
      ['/tutoriais/aws-eda', 'criando-iam'],
      ['/tutoriais/env-vars', 'consumer-sqs'],
      ['/materiais/aws-eda', 'criando-iam'],
      ['/materiais/env-vars', 'consumer-sqs'],
    ]) {
      await harness.navigateByUrl(oldPath);
      expect(TestBed.inject(Router).url).toBe(`/tutoriais/${slug}`);
      http.expectOne(contentService.findBySlug(slug)!.assetPath).flush('# Etapa');
      harness.detectChanges();
    }
    expect(contentService.findBySlug('aws-eda')).toBeUndefined();
    expect(contentService.findBySlug('env-vars')).toBeUndefined();
  });

  it('updates the materials collection when navigating between disciplines', async () => {
    await harness.navigateByUrl('/materiais?disciplina=Arquitetura%20de%20Software');
    expect(harness.routeNativeElement?.querySelectorAll('.lesson-card')).toHaveLength(6);
    await harness.navigateByUrl('/materiais?disciplina=Minera%C3%A7%C3%A3o%20de%20Dados');
    expect(harness.routeNativeElement?.querySelectorAll('.material-card')).toHaveLength(0);
    expect(harness.routeNativeElement?.querySelector('app-coming-soon')).toBeTruthy();
  });

  it('loads a study page with its slide link and returns to the discipline materials', async () => {
    const entry = TestBed.inject(ContentService).findBySlug(
      'aula-03-padroes-sufixos-responsabilidades',
    )!;
    await harness.navigateByUrl(`/materiais/${entry.slug}`);
    http.expectOne(entry.assetPath).flush('# Aula 03\n\n## Responsabilidades\n\nTexto de estudo.');
    harness.detectChanges();
    const original = harness.routeNativeElement?.querySelector('.external-resource');
    expect(original?.textContent).toContain('Abrir slides da aula');
    expect(original?.getAttribute('href')).toBe('https://canva.link/je2xbo245qavimj');
    expect(original?.getAttribute('target')).toBe('_blank');
    const back = harness.routeNativeElement?.querySelector('.page-back')?.getAttribute('href');
    expect(back?.split('?')[0]).toBe('/materiais');
    expect(new URLSearchParams(back?.split('?')[1]).get('disciplina')).toBe(
      'Arquitetura de Software',
    );
  });

  it('redirects the old Git guide to concepts and returns to the two topic collection', async () => {
    const entry = TestBed.inject(ContentService).findBySlug('git-conceitos')!;
    expect(entry.resourceType).toBe('guia');
    await harness.navigateByUrl('/materiais/git-github-guia-repositorios');
    expect(TestBed.inject(Router).url).toBe('/materiais/git-conceitos');
    http.expectOne(entry.assetPath).flush('# Git e GitHub\n\n## Branches\n\nGuia de estudo.');
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('.external-resource')).toBeNull();
    const back = harness.routeNativeElement?.querySelector('.page-back')?.getAttribute('href');
    expect(new URLSearchParams(back?.split('?')[1]).get('disciplina')).toBe('Git e GitHub');
    await harness.navigateByUrl(back!);
    expect(harness.routeNativeElement?.querySelectorAll('.guide-card')).toHaveLength(2);
    expect(harness.routeNativeElement?.querySelectorAll('.lesson-card')).toHaveLength(0);
  });
});
