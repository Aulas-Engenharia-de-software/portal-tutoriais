import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MaterialsComponent } from './materials.component';

describe('MaterialsComponent', () => {
  let component: MaterialsComponent;
  let fixture: ComponentFixture<MaterialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(MaterialsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should expose the supported material formats', () => {
    expect(component.resourceTypes).toHaveLength(6);
    expect(component.resources).toHaveLength(8);
  });

  it('should filter by resource type and clear filters', () => {
    component.selectType('repositorio');
    expect(component.filteredResources.every((entry) => entry.resourceType === 'repositorio')).toBe(
      true,
    );

    component.searchQuery = 'nao-existe';
    expect(component.filteredResources).toHaveLength(0);

    component.clearFilters();
    expect(component.filteredResources.length).toBe(component.resources.length);
  });

  it('should expose the ordered presentation track and filter by module', () => {
    expect(component.presentationResources).toHaveLength(6);

    component.selectedModule = 'Microsserviços';
    expect(component.filteredResources.every((entry) => entry.module === 'Microsserviços')).toBe(
      true,
    );
  });

  it('should open external resources through their internal study page', () => {
    const presentation = component.presentationResources[0];
    expect(component.resourceUrl(presentation)).toBe(`/materiais/${presentation.slug}`);
  });

  it('should render six ordered lessons with separate study and slide links', () => {
    const cards: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.lesson-card'));
    const expectedLinks = [
      'https://canva.link/knz2w9yzbbr1vsv',
      'https://canva.link/49wvf3j4c07ecji',
      'https://canva.link/je2xbo245qavimj',
      'https://canva.link/s626cwmc7gjnpw8',
      'https://canva.link/2erdpn16el1l8j4',
      'https://canva.link/y8kq9eewk98a6ou',
    ];
    expect(cards).toHaveLength(6);
    cards.forEach((card, index) => {
      expect(card.querySelector('h3')?.textContent).toContain(`Aula 0${index + 1}`);
      expect(card.querySelector('.study-link')?.getAttribute('href')).toBe(
        `/materiais/${component.presentationResources[index].slug}`,
      );
      const slides = card.querySelector('.slides-link');
      expect(slides?.getAttribute('href')).toBe(expectedLinks[index]);
      expect(slides?.getAttribute('target')).toBe('_blank');
      expect(slides?.getAttribute('rel')).toBe('noopener noreferrer');
      expect(card.querySelector('a a')).toBeNull();
    });
    expect(fixture.nativeElement.querySelector('.complementary-section')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.material-card')).toHaveLength(8);
    expect(fixture.nativeElement.textContent).not.toContain('Serverless');
    expect(fixture.nativeElement.textContent).not.toContain('Well-Architected');
  });

  it('shows concepts before practice without fabricated slide links', () => {
    component.selectedDiscipline = 'Git e GitHub';
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    const guides: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.guide-card'));
    expect(guides).toHaveLength(2);
    expect(guides.map((guide) => guide.querySelector('.study-link')?.getAttribute('href'))).toEqual(
      ['/materiais/git-conceitos', '/materiais/git-uso-pratico'],
    );
    expect(fixture.nativeElement.querySelector('.slides-link')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.lesson-card')).toHaveLength(0);
  });

  it('should apply accent-insensitive search to lessons', async () => {
    const search: HTMLInputElement = fixture.nativeElement.querySelector('input[type="search"]');
    search.value = 'microsservicos';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.lesson-card')).toHaveLength(1);
    expect(fixture.nativeElement.querySelector('.lesson-card h3').textContent).toContain('Aula 05');
    expect(fixture.nativeElement.querySelector('.complementary-section')).toBeNull();

    search.value = 'nao-existe';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.material-card')).toHaveLength(0);
    expect(fixture.nativeElement.querySelector('.empty-state').textContent).toContain(
      'Nenhum resultado',
    );
  });

  it('should not show another discipline lessons when its collection is empty', () => {
    component.selectedDiscipline = 'Mineração de Dados';
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.material-card')).toHaveLength(0);
    expect(fixture.nativeElement.querySelector('app-coming-soon')).toBeTruthy();
  });
});
